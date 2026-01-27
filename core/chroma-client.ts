#!/usr/bin/env node

/**
 * SAM AI MCP Server - ChromaDB Integration
 * Handles ChromaDB client, search, query expansion, and hybrid ranking
 */

import { CloudClient } from 'chromadb';
import { OpenAIEmbeddingFunction } from '@chroma-core/openai';
import MiniSearch from 'minisearch';
import { expandQuery } from './lib/query-expander';
import type { SessionData } from '../src/index';

export interface EnhancedDocument {
  content: string;
  source: string;
  type: 'context_constraints' | 'task_decomposition' | 'examples_patterns';
  similarity: number;
  fileId?: string;
  chunkIndex?: number;
  contextualContent?: string;
  bm25Score?: number;
  hybridScore?: number;
  combinedScore?: number;
}

export interface SearchResult {
  documents: EnhancedDocument[];
  totalFound: number;
  deduplicatedFrom: number;
}

export interface ChromaClientConfig {
  apiKey: string;
  tenant: string;
  database: string;
}

export interface HybridSearchConfig {
  semanticWeight: number;
  bm25Weight: number;
  rrfConstant: number;
}

/**
 * Initializes ChromaDB cloud client with authentication
 * Returns configured client for agency knowledge base access
 */
export async function initializeChromaClient(config: ChromaClientConfig): Promise<CloudClient> {
  return new CloudClient({
    apiKey: config.apiKey,
    tenant: config.tenant,
    database: config.database
  });
}

/**
 * MECE categorization function for prompt structure
 * Classifies documents by role: context/constraints, task decomposition, examples/patterns
 * Uses exact filename mapping for 100% accuracy on known documents
 */
export function inferPromptStructureType(filename: string, content: string = ''): string {
  // Remove chunk indicators like "(Part 1/3)" for clean matching
  const cleanFilename = filename.replace(/ \(Part \d+\/\d+\)$/, '').trim();

  // Exact filename mapping based on manual categorization
  const filenameToCategory: Record<string, string> = {
    "12 Great Copywriting Examples (Plus a Ton of Copywriting Tips)": "examples_patterns",
    "25 Video Ad Hooks that Convert in 2025": "examples_patterns",
    "Brand Perception & Value Biases": "task_decomposition",
    "Brand Storytelling & Emotional Connection Biases": "task_decomposition",
    "Cadence": "examples_patterns",
    "Comprehensive analysis of the top 3 performing video ads for Manual TRT": "examples_patterns",
    "Core Persuasion & Purchase Decision Biases": "task_decomposition",
    "Creating Effective UGC Ads: A Step-by-Step Playbook": "task_decomposition",
    "Customer Psychology & Behavior Biases": "task_decomposition",
    "Decision-Making & Choice Architecture Biases": "task_decomposition",
    "Eight Sleep": "examples_patterns",
    "Free Soul Brand Context": "context_constraints",
    "Free Soul UK: Top 5 Performing Static Ads Analysis": "examples_patterns",
    "Hint Water": "examples_patterns",
    "How to Do Creative Strategy in 2025": "task_decomposition",
    "How to Use Psychology to Make WINNING Facebook Ads (with Sarah Levinger)": "task_decomposition",
    "How to use social proof in facebook ads": "task_decomposition",
    "Manual Brand Context": "context_constraints",
    "Manual TRT (Testosterone Replacement Therapy) Top 2 Performing Static Ads Analysis": "examples_patterns",
    "PureSport Brand Context": "context_constraints",
    "Puresport Ultra Electrolytes Top 3 Performing Static Ads Analysis": "examples_patterns",
    "Scriptwriting Mastermind": "task_decomposition",
    "Social Proof & Authority Biases": "task_decomposition",
    "Soylent": "examples_patterns",
    "SpaceGoods Brand Context Document": "context_constraints",
    "SpaceGoods Hydro Dust (Electrolytes) Top 5 Performing Static Ads Analysis": "examples_patterns",
    "SpaceGoods Mushroom Coffee Top 5 Performing Static Ads Examples & Analysis": "examples_patterns",
    "The 2025 Facebook Ads Creative Playbook: Formats, Strategies, and Messaging That Convert": "task_decomposition",
    "The AI-Powered Creative Performance Playbook: Scaling DTC Brands Through Volume, Variety, and Viral Frameworks": "task_decomposition",
    "The Community-First Brand Blueprint with Puresport: Building Authentic Connection Over Quick Wins": "context_constraints",
    "The DTC Wellness Brand Playbook: Lessons from FreeSoul Founder's Journey to Success": "context_constraints",
    "The Modern DTC Scaling Playbook: Creative Formats, Platform Arbitrage, and Operational Excellence": "task_decomposition",
    "The Spacegoods Founder's Guide: Building, Failing, and Scaling DTC Brands": "context_constraints",
    "The ULTIMATE Guide to Facebook Image Ads": "task_decomposition",
    "Trust & Credibility Building Biases": "task_decomposition",
    "UGC briefing: How to create winning, data-driven creator briefs": "task_decomposition",
    "Urgency & Scarcity Biases": "task_decomposition",
    "Watch Me Write a Facebook Ads Creative Script": "task_decomposition"
  };

  // Check for exact filename match first
  if (filenameToCategory[cleanFilename]) {
    return filenameToCategory[cleanFilename];
  }

  // ==========================================
  // FALLBACK PATTERNS for new documents
  // ==========================================

  const filenameLower = cleanFilename.toLowerCase();

  // Context & Constraints patterns
  if (filenameLower.includes('brand context') ||
      filenameLower.includes('brand blueprint') ||
      filenameLower.includes("founder's guide") ||
      filenameLower.includes('founders guide')) {
    return 'context_constraints';
  }

  // Examples & Patterns patterns
  if (filenameLower.includes('examples') ||
      filenameLower.includes('top performing') ||
      filenameLower.includes('performing static ads') ||
      filenameLower.includes('performing video ads') ||
      filenameLower.includes('analysis') ||
      filenameLower.includes('case study')) {
    return 'examples_patterns';
  }

  // Task Decomposition patterns
  if (filenameLower.includes('how to') ||
      filenameLower.includes('playbook') ||
      filenameLower.includes('guide') ||
      filenameLower.includes('biases') ||
      filenameLower.includes('psychology') ||
      filenameLower.includes('briefing') ||
      filenameLower.includes('strategy')) {
    return 'task_decomposition';
  }

  // Default fallback
  return 'examples_patterns';
}

/**
 * Retrieves agency-specific ChromaDB collection with fallback
 * Uses session data for agency context instead of environment variables
 */
export async function getAgencyCollectionFromSession(client: CloudClient, session: SessionData) {
  // Use explicit collection name from session if provided (from API key config)
  const collectionName = session.collectionName || `agency_${session.agencyId}_knowledge`;

  try {
    const collection = await client.getCollection({
      name: collectionName,
      embeddingFunction: new OpenAIEmbeddingFunction({
        apiKey: process.env.OPENAI_API_KEY!,
        modelName: "text-embedding-3-large"
      })
    });
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`✅ Using agency collection: ${collectionName}`);
    }
    return collection;
  } catch {
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`⚠️ Using default collection: synthetic_evaluation_soarwithus`);
    }
    return await client.getOrCreateCollection({
      name: "synthetic_evaluation_soarwithus",
      embeddingFunction: new OpenAIEmbeddingFunction({
        apiKey: process.env.OPENAI_API_KEY!,
        modelName: "text-embedding-3-large"
      })
    });
  }
}

/**
 * Retrieves agency-specific ChromaDB collection with fallback (legacy)
 * @deprecated Use getAgencyCollectionFromSession instead
 */
export async function getAgencyCollection(client: CloudClient, orgId: string) {
  const collectionName = `agency_${orgId}_knowledge`;

  try {
    const collection = await client.getCollection({
      name: collectionName,
      embeddingFunction: new OpenAIEmbeddingFunction({
        apiKey: process.env.OPENAI_API_KEY!,
        modelName: "text-embedding-3-large"
      })
    });
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`✅ Using agency collection: ${collectionName}`);
    }
    return collection;
  } catch {
    if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
      console.error(`⚠️ Using default collection: synthetic_evaluation_soarwithus`);
    }
    return await client.getOrCreateCollection({
      name: "synthetic_evaluation_soarwithus",
      embeddingFunction: new OpenAIEmbeddingFunction({
        apiKey: process.env.OPENAI_API_KEY!,
        modelName: "text-embedding-3-large"
      })
    });
  }
}

/**
 * Executes search with Claude 3.5 Haiku query expansion using session context
 * Returns enhanced documents with similarity scores and metadata
 */
export async function searchWithSessionContext(
  client: CloudClient,
  query: string,
  session: SessionData,
  limit: number = 5
): Promise<SearchResult> {
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`🔍 Searching knowledge for agency: ${session.agencyId}, query: "${query}"`);
  }

  // Expand the query using Claude 3.5 Haiku
  const expandedQueries = await expandQuery(query, process.env.ANTHROPIC_API_KEY!);
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`📝 Using ${expandedQueries.length} queries (original + expansions)`);
  }

  // Get agency collection using session context
  const collection = await getAgencyCollectionFromSession(client, session);

  // Query with all expanded queries
  const results = await collection.query({
    queryTexts: expandedQueries,
    nResults: Math.min(limit * 2, 10), // Get more results per query for better coverage
    include: ["documents", "metadatas", "distances"]
  });

  // Collect all results from all queries
  const allDocuments: EnhancedDocument[][] = [];

  // Process results from each query
  for (let queryIdx = 0; queryIdx < results.documents.length; queryIdx++) {
    const queryResults: EnhancedDocument[] = [];
    if (results.documents[queryIdx] && results.metadatas[queryIdx]) {
      for (let i = 0; i < results.documents[queryIdx].length; i++) {
        const document = results.documents[queryIdx][i];
        const metadata = results.metadatas[queryIdx][i];

        if (document && metadata) {
          // Use enhanced MECE categorization
          const promptStructureType = inferPromptStructureType(
            String(metadata.source || 'Unknown'),
            document.substring(0, 500) // First 500 chars for content analysis
          );

          queryResults.push({
            content: document,
            source: String(metadata.source || 'Unknown'),
            type: promptStructureType as 'context_constraints' | 'task_decomposition' | 'examples_patterns',
            similarity: 1 - (results.distances?.[queryIdx]?.[i] || 0),
            fileId: metadata.fileId as string | undefined,
            chunkIndex: metadata.chunkIndex as number | undefined
          });
        }
      }
    }
    allDocuments.push(queryResults);
  }

  // Deduplicate and get results
  const deduplicatedResults = deduplicateEnhancedDocuments(allDocuments);
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`📊 Found ${deduplicatedResults.length} unique results after deduplication`);
  }

  return {
    documents: deduplicatedResults,
    totalFound: deduplicatedResults.length,
    deduplicatedFrom: allDocuments.flat().length
  };
}

/**
 * Executes search with Claude 3.5 Haiku query expansion (legacy)
 * @deprecated Use searchWithSessionContext instead
 */
export async function searchWithExpansion(
  client: CloudClient,
  query: string,
  orgId: string,
  limit: number = 5
): Promise<SearchResult> {
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`🔍 Searching knowledge for org: ${orgId}, query: "${query}"`);
  }

  // Expand the query using Claude 3.5 Haiku
  const expandedQueries = await expandQuery(query, process.env.ANTHROPIC_API_KEY!);
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`📝 Using ${expandedQueries.length} queries (original + expansions)`);
  }

  // Get agency collection
  const collection = await getAgencyCollection(client, orgId);

  // Query with all expanded queries
  const results = await collection.query({
    queryTexts: expandedQueries,
    nResults: Math.min(limit * 2, 10), // Get more results per query for better coverage
    include: ["documents", "metadatas", "distances"]
  });

  // Collect all results from all queries
  const allDocuments: EnhancedDocument[][] = [];

  // Process results from each query
  for (let queryIdx = 0; queryIdx < results.documents.length; queryIdx++) {
    const queryResults: EnhancedDocument[] = [];
    if (results.documents[queryIdx] && results.metadatas[queryIdx]) {
      for (let i = 0; i < results.documents[queryIdx].length; i++) {
        const document = results.documents[queryIdx][i];
        const metadata = results.metadatas[queryIdx][i];

        if (document && metadata) {
          // Use enhanced MECE categorization
          const promptStructureType = inferPromptStructureType(
            String(metadata.source || 'Unknown'),
            document.substring(0, 500) // First 500 chars for content analysis
          );

          queryResults.push({
            content: document,
            source: String(metadata.source || 'Unknown'),
            type: promptStructureType as 'context_constraints' | 'task_decomposition' | 'examples_patterns',
            similarity: 1 - (results.distances?.[queryIdx]?.[i] || 0),
            fileId: metadata.fileId as string | undefined,
            chunkIndex: metadata.chunkIndex as number | undefined
          });
        }
      }
    }
    allDocuments.push(queryResults);
  }

  // Deduplicate and get results
  const deduplicatedResults = deduplicateEnhancedDocuments(allDocuments);
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`📊 Found ${deduplicatedResults.length} unique results after deduplication`);
  }

  return {
    documents: deduplicatedResults,
    totalFound: deduplicatedResults.length,
    deduplicatedFrom: allDocuments.flat().length
  };
}

/**
 * Applies hybrid BM25 + semantic search with RRF fusion
 * Combines keyword and semantic similarity for optimal relevance
 */
export async function applyHybridRanking(
  queries: string[], 
  documents: EnhancedDocument[],
  config: HybridSearchConfig = {
    semanticWeight: 0.8,
    bm25Weight: 0.2, 
    rrfConstant: 60
  }
): Promise<EnhancedDocument[]> {
  // Build BM25 index
  const bm25Index = new MiniSearch({
    fields: ['content', 'contextualContent', 'source'],
    storeFields: ['id', 'content', 'source', 'type'],
    searchOptions: {
      boost: { 
        content: 2,               // Original content gets higher weight
        contextualContent: 1,     // Context helps but secondary
        source: 0.5              // File names for exact matches
      },
      fuzzy: 0.2,               // Allow typos
      prefix: true              // Match prefixes
    }
  });
  
  // Map documents with IDs
  const documentMap = new Map();
  const indexDocs = documents.map((doc, idx) => {
    const id = `doc_${idx}`;
    documentMap.set(id, doc);
    
    return {
      id,
      content: doc.content,
      contextualContent: doc.contextualContent || '',
      source: doc.source,
      type: doc.type
    };
  });
  
  // Build index
  bm25Index.addAll(indexDocs);
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`🔍 Built BM25 index with ${documents.length} documents`);
  }
  
  // Search BM25 with all queries
  const bm25Results = new Map();
  queries.forEach(query => {
    const results = bm25Index.search(query, {
      combineWith: 'OR'
    });
    
    results.forEach((result) => {
      const doc = documentMap.get(result.id);
      if (!doc) return;
      
      const key = getDocumentKey(doc);
      if (!bm25Results.has(key)) {
        bm25Results.set(key, {
          ...doc,
          bm25Score: result.score / 10 // Normalize BM25 score
        });
      }
    });
  });
  
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`📊 BM25 found ${bm25Results.size} unique results`);
  }
  
  // Apply Reciprocal Rank Fusion (RRF)
  const fusedScores = new Map();
  const docMap = new Map();
  
  // Score semantic results
  documents.forEach((doc, rank) => {
    const key = getDocumentKey(doc);
    const rrfScore = config.semanticWeight * (1 / (config.rrfConstant + rank + 1));
    fusedScores.set(key, rrfScore);
    docMap.set(key, doc);
  });
  
  // Add BM25 scores
  Array.from(bm25Results.values()).forEach((doc: any, rank) => {
    const key = getDocumentKey(doc);
    const rrfScore = config.bm25Weight * (1 / (config.rrfConstant + rank + 1));
    const existingScore = fusedScores.get(key) || 0;
    fusedScores.set(key, existingScore + rrfScore);
    
    if (!docMap.has(key)) {
      docMap.set(key, doc);
    }
  });
  
  // Sort by fused score
  const sortedResults = Array.from(fusedScores.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([key, hybridScore]) => {
      const doc = docMap.get(key);
      const bm25Doc = bm25Results.get(key);
      return {
        ...doc,
        hybridScore,
        bm25Score: bm25Doc?.bm25Score || 0,
        combinedScore: hybridScore
      };
    });
  
  if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
    console.error(`🔄 RRF combined ${documents.length} semantic + ${bm25Results.size} BM25 → ${sortedResults.length} results`);
  }
  return sortedResults;
}

/**
 * Deduplicates enhanced documents from multiple queries using simple set logic
 * Uses content as unique key to preserve diversity in discovery order
 */
function deduplicateEnhancedDocuments(allResults: EnhancedDocument[][]): EnhancedDocument[] {
  const uniqueContents = new Set<string>();
  const uniqueResults: EnhancedDocument[] = [];
  
  for (const results of allResults) {
    for (const result of results) {
      // Use content as the unique key for simple deduplication
      if (!uniqueContents.has(result.content)) {
        uniqueContents.add(result.content);
        uniqueResults.push(result);
      }
    }
  }
  
  return uniqueResults;
}

/**
 * Generates unique key for document deduplication
 * Uses fileId+chunkIndex or content hash for uniqueness
 */
function getDocumentKey(doc: EnhancedDocument): string {
  return doc.fileId && doc.chunkIndex !== undefined
    ? `${doc.fileId}_${doc.chunkIndex}`
    : simpleHash(doc.content);
}

/**
 * Simple content hash for deduplication when fileId unavailable
 * Uses first 100 characters of content for hash generation
 */
function simpleHash(content: string): string {
  let hash = 0;
  for (let i = 0; i < Math.min(content.length, 100); i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return `content_${hash}`;
}