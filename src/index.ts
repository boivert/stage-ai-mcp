#!/usr/bin/env node
import dotenv from 'dotenv';
import { FastMCP, type Logger } from 'fastmcp';
import { z } from 'zod';
import type { IncomingHttpHeaders } from 'http';
import { initializeChromaClient, searchWithSessionContext, applyHybridRanking } from '../core/chroma-client.js';

// Load dotenv only for local development (not needed for MCPB)
if (!process.env.CHROMA_API_KEY && !process.env.NODE_ENV?.includes('production')) {
  // Suppress dotenv output by redirecting its logs
  const originalLog = console.log;
  console.log = () => {};

  // Try .env.local first (for development), then .env (for production)
  try {
    dotenv.config({ path: '.env.local' });
  } catch {
    dotenv.config();
  }

  console.log = originalLog;
}

export interface SessionData {
  apiKey: string;
  agencyId: string;
  collectionName?: string;
  userId?: string;
  [key: string]: unknown;
}

function extractApiKey(headers: IncomingHttpHeaders): string | undefined {
  const headerAuth = headers['authorization'];
  const headerApiKey = (headers['x-sam-api-key'] || headers['x-api-key']) as string | string[] | undefined;

  if (headerApiKey) {
    return Array.isArray(headerApiKey) ? headerApiKey[0] : headerApiKey;
  }

  if (typeof headerAuth === 'string' && headerAuth.toLowerCase().startsWith('bearer ')) {
    return headerAuth.slice(7).trim();
  }

  return undefined;
}

class ConsoleLogger implements Logger {
  private shouldLog = (
    process.env.CLOUD_SERVICE === 'true' ||
    process.env.HTTP_MODE === 'true'
  );

  debug(...args: unknown[]): void {
    if (this.shouldLog) console.debug('[DEBUG]', new Date().toISOString(), ...args);
  }
  error(...args: unknown[]): void {
    if (this.shouldLog) console.error('[ERROR]', new Date().toISOString(), ...args);
  }
  info(...args: unknown[]): void {
    if (this.shouldLog) console.log('[INFO]', new Date().toISOString(), ...args);
  }
  log(...args: unknown[]): void {
    if (this.shouldLog) console.log('[LOG]', new Date().toISOString(), ...args);
  }
  warn(...args: unknown[]): void {
    if (this.shouldLog) console.warn('[WARN]', new Date().toISOString(), ...args);
  }
}

function formatSearchResults(results: any[]): string {
  // Group documents by prompt structure role
  const documentsByRole = {
    context_constraints: [],
    task_decomposition: [],
    examples_patterns: []
  } as Record<string, any[]>;

  results.forEach(doc => {
    const role = doc.type || 'examples_patterns';
    documentsByRole[role].push(doc);
  });

  // Build response header
  const responseHeader = `Found the ${results.length} most relevant documents:\n\n`;

  // Create structured overview
  let overviewSection = ``;

  // Add each category if it has documents
  const categories = [
    { key: 'context_constraints', icon: '🎭', title: 'CONTEXT & CONSTRAINTS' },
    { key: 'task_decomposition', icon: '🩻', title: 'TASK DECOMPOSITION' },
    { key: 'examples_patterns', icon: '🏆', title: 'EXAMPLES & PATTERNS' }
  ];

  categories.forEach(category => {
    const docs = documentsByRole[category.key];
    if (docs.length > 0) {
      overviewSection += `${category.icon} **${category.title}** (${docs.length} document${docs.length > 1 ? 's' : ''})\n`;
      docs.forEach((doc, index, array) => {
        const isLast = index === array.length - 1;
        const connector = isLast ? '└──' : '├──';
        overviewSection += `${connector} ${doc.source}\n`;
      });
      overviewSection += `\n`;
    }
  });

  // Detailed sections
  const separator = `\n---\n\n`;
  let detailedSections = '';

  categories.forEach(category => {
    const docs = documentsByRole[category.key];
    if (docs.length > 0) {
      detailedSections += `### ${category.icon} ${category.title}\n\n`;
      docs.forEach((doc) => {
        const categoryLabels: Record<string, string> = {
          'context_constraints': 'brand strategy',
          'task_decomposition': 'execution blueprint',
          'examples_patterns': 'winning examples'
        };
        const displayLabel = categoryLabels[category.key] || category.key.replace('_', ' ');
        detailedSections += `#### ${doc.source}\n*${displayLabel}*\n\n${doc.content}\n\n---\n\n`;
      });
    }
  });

  return responseHeader + overviewSection + separator + detailedSections;
}

const server = new FastMCP<SessionData>({
  name: 'Dynamic Context',
  version: '2.0.0',
  logger: new ConsoleLogger(),
  authenticate: async (request: { headers: IncomingHttpHeaders }): Promise<SessionData> => {
    if (process.env.CLOUD_SERVICE === 'true') {
      const apiKey = extractApiKey(request.headers);
      if (!apiKey) {
        throw new Error('Stage AI API key is required');
      }

      // Load API key configuration
      const fs = await import('fs');
      const configPath = new URL('../config/api-keys.json', import.meta.url);
      const configData = fs.readFileSync(configPath, 'utf-8');
      const apiKeyConfig = JSON.parse(configData);

      // Validate API key
      const keyData = apiKeyConfig.keys[apiKey];
      if (!keyData || !keyData.active) {
        throw new Error('Invalid or inactive API key');
      }

      return {
        apiKey,
        agencyId: keyData.agencyId,
        collectionName: keyData.collectionName
      };
    } else {
      // Local mode - use env vars
      return {
        apiKey: 'local',
        agencyId: process.env.AGENCY_ID || 'soarwithus'
      };
    }
  },
  health: {
    enabled: true,
    message: 'Stage AI Knowledge Base Ready',
    path: '/health',
    status: 200,
  },
});

// Single knowledge search tool (following Firecrawl pattern)
server.addTool({
  name: 'find_context',
  description: `
Search the knowledge base for contextual information to maximize response quality.

**Best for:** Writing scripts, copy and longform content. In general, enriching ANY prompt related to creative strategy by finding brand context, best-performing examples, guidelines, and any relevant documents.
**Enhanced Pipeline:** Query expansion + multi-search + hybrid BM25+semantic fusion for optimal relevance.
**Not recommended for:** When query implies internet research (use web search).
**Prompt Example:** "write a before/after testimonial script for puresport freeze roll-on with marathon runner showing immediate relief post-run"
**Usage Example:**
\`\`\`json
{
  "name": "find_context",
  "arguments": {
    "query": "write a before/after testimonial script for puresport freeze roll-on with marathon runner showing immediate relief post-run",
    "limit": 5
  }
}
\`\`\`
**Returns:** Structured context organized by type (Context/Task/Examples).
`,
  parameters: z.object({
    query: z.string().min(3).describe('The query to enrich with hyper-relevant context'),
    limit: z.number().min(1).max(20).default(5).describe('Number of results to return')
  }),
  execute: async (
    args: unknown,
    context: any
  ): Promise<string> => {
    const { query, limit } = args as { query: string; limit: number };
    const { session } = context;

    if (!session) {
      throw new Error('Session required');
    }

    // Only log in HTTP/Cloud mode to avoid breaking STDIO protocol
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.log('Searching knowledge base', { query, agencyId: session.agencyId });
    }

    try {
      // Initialize ChromaDB client
      const client = await initializeChromaClient({
        apiKey: process.env.CHROMA_API_KEY!,
        tenant: process.env.CHROMA_TENANT!,
        database: process.env.CHROMA_DATABASE!
      });

      // Search with session context (existing logic)
      const searchResult = await searchWithSessionContext(client, query, session, limit);

      if (searchResult.documents.length === 0) {
        return `No relevant information found for: "${query}"`;
      }

      // Apply hybrid ranking (existing logic)
      const rankedResults = await applyHybridRanking([query], searchResult.documents);
      const finalResults = rankedResults.slice(0, limit);

      // Format results (existing logic)
      return formatSearchResults(finalResults);

    } catch (error) {
      // Only log errors in HTTP/Cloud mode to avoid breaking STDIO protocol
      if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
        console.error('Search execution failed', { error: (error as Error).message });
      }
      throw new Error(`Search failed: ${(error as Error).message}`);
    }
  },
});

// Environment check (simple like Firecrawl)
const required = ['CHROMA_API_KEY', 'CHROMA_TENANT', 'CHROMA_DATABASE', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY'];
const missing = required.filter(key => !process.env[key]);
if (missing.length > 0) {
  // Only log errors in HTTP/Cloud mode to avoid breaking STDIO protocol
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error('Missing required environment variables:', missing.join(', '));
  }
  process.exit(1);
}

// Transport selection (exactly like Firecrawl)
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.CLOUD_SERVICE === 'true' ? '0.0.0.0' : process.env.HOST || 'localhost';

type StartArgs = Parameters<typeof server.start>[0];
let args: StartArgs;

if (
  process.env.CLOUD_SERVICE === 'true' ||
  process.env.HTTP_MODE === 'true'
) {
  args = {
    transportType: 'httpStream',
    httpStream: {
      port: PORT,
      host: HOST,
      stateless: true,
    },
  };
} else {
  args = {
    transportType: 'stdio',
  };
}

await server.start(args);