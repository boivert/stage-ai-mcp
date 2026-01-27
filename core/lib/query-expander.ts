/**
 * Query Expansion Module using Claude Haiku 4.5
 * Expands user queries into multiple related queries for better retrieval
 */

import Anthropic from '@anthropic-ai/sdk';

/**
 * Expands a single query into multiple related queries using Claude 3.5 Haiku
 * @param query - Original user query
 * @param apiKey - Anthropic API key
 * @returns Array of queries including the original
 */
export async function expandQuery(query: string, apiKey: string): Promise<string[]> {
  if (!query || !apiKey) {
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error('⚠️ Query expansion failed: missing query or API key');
    }
    return [query || ''];
  }

  try {
    const anthropic = new Anthropic({ apiKey });
    
    const systemPrompt = createExpansionPrompt();
    
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`🧠 Expanding query: "${query}"`);
    }
    
    const response = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 300,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: query
        }
      ]
    });

    const expandedQueries = parseExpansionResponse(
      response.content[0].type === 'text' ? response.content[0].text : ''
    );
    
    // Always include original query first
    const allQueries = [query, ...expandedQueries];
    
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`✅ Generated ${expandedQueries.length} additional queries`);
      expandedQueries.forEach((q, i) => {
        console.error(`   ${i + 1}. ${q}`);
      });
    }
    
    return allQueries;
    
  } catch (error) {
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error('❌ Query expansion error:', (error as Error).message);
    }
    // Fallback to original query only
    return [query];
  }
}

/**
 * Creates the system prompt for query expansion tailored to creative agency context
 * @returns System prompt for Claude
 */
function createExpansionPrompt(): string {
  return `You are a helpful expert creative research assistant for a direct-to-consumer creative growth agency serving ecommerce brands. Your users are executing important tasks such as writing copy, scripts or longform content for specific ecommerce brands. 
  
Your goal is to help them find relevant context documents from the agency's knowledge base in google drive to maximise the quality of the task they are executing.

Suggest up to five documents that the creative strategist would be looking. Examples of documents include:
- Brand context
- Best-performing examples
- Brand & audience tone of voice
- Positioning
- Best practices

Make sure they are documents a world-class creative strategist would search for themselves, and that they enrich the user query in a way that ultimately significantly improves output quality.

Output documents to search for per line. Do not number the search queries.`;
}

/**
 * Parses Claude's response into individual queries
 * @param response - Claude's raw response
 * @returns Array of parsed queries
 */
function parseExpansionResponse(response: string): string[] {
  if (!response) return [];
  
  // Split by newlines and filter out empty lines
  const queries = response
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .filter(line => !line.startsWith('#')) // Remove any headers
    .filter(line => !line.match(/^\d+\./)); // Remove numbered items
  
  // Limit to 5 additional queries (as specified in prompt)
  return queries.slice(0, 5);
}

/**
 * Result from a single query to ChromaDB
 */
export interface QueryResult {
  content: string;
  source: string;
  type: string;
  similarity: number;
  fileId?: string;
  chunkIndex?: number;
}

/**
 * Deduplicates results from multiple queries using simple set logic
 * @param allResults - Array of result arrays from multiple queries  
 * @returns Deduplicated results (unsorted, like Python example)
 */
export function deduplicateResults(allResults: QueryResult[][]): QueryResult[] {
  // Simple set deduplication matching Python example
  const uniqueContents = new Set<string>();
  const uniqueResults: QueryResult[] = [];
  
  for (const results of allResults) {
    for (const result of results) {
      // Use content as the unique key (matching Python: unique_documents.add(document))
      if (!uniqueContents.has(result.content)) {
        uniqueContents.add(result.content);
        uniqueResults.push(result);
      }
    }
  }
  
  // Return in order found (no sorting, matching Python example)
  return uniqueResults;
}

/**
 * Deduplicates results keeping highest similarity (our original smart approach)
 * @param allResults - Array of result arrays from multiple queries
 * @returns Deduplicated results sorted by highest similarity
 */
export function deduplicateResultsSmart(allResults: QueryResult[][]): QueryResult[] {
  const resultMap = new Map<string, QueryResult>();
  
  for (const results of allResults) {
    for (const result of results) {
      // Create unique key based on fileId and chunkIndex, or content hash
      const key = result.fileId && result.chunkIndex !== undefined
        ? `${result.fileId}_${result.chunkIndex}`
        : hashContent(result.content);
      
      const existing = resultMap.get(key);
      
      // Keep the result with highest similarity score
      if (!existing || result.similarity > existing.similarity) {
        resultMap.set(key, result);
      }
    }
  }
  
  // Sort by similarity descending
  return Array.from(resultMap.values())
    .sort((a, b) => b.similarity - a.similarity);
}

/**
 * Simple hash function for content deduplication
 * @param content - Document content
 * @returns Hash string
 */
function hashContent(content: string): string {
  // Simple hash for deduplication - in production might use crypto
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return `content_${hash}`;
}

export { createExpansionPrompt, parseExpansionResponse };