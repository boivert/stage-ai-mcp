/**
 * Contextual Embeddings Module
 * Generates context for document chunks using Claude Haiku 4.5 with prompt caching
 */

import Anthropic from '@anthropic-ai/sdk';

export interface ContextUsage {
  input: number;
  output: number;
  cacheRead: number;
  cacheCreation: number;
}

export interface ContextualChunk {
  content: string;
  context: string;
  combinedText: string;
}

export class ContextualEmbeddings {
  private anthropic: Anthropic;
  private tokenCounts: ContextUsage;

  constructor(apiKey: string) {
    this.anthropic = new Anthropic({ apiKey });
    this.tokenCounts = {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheCreation: 0
    };
  }

  /**
   * Generate contextual description for a chunk using the full document
   * Uses prompt caching for 90% cost savings on subsequent chunks
   */
  async situateChunkContext(fullDocument: string, chunk: string): Promise<{ context: string; usage: any }> {
    const response = await this.anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1000,
      temperature: 0.0,
      messages: [
        {
          role: "user",
          content: `<document>\n${fullDocument}\n</document>\n\nHere is the chunk we want to situate within the whole document\n<chunk>\n${chunk}\n</chunk>\n\nPlease give a short succinct context to situate this chunk within the overall document for the purposes of improving search retrieval of the chunk. Answer only with the succinct context and nothing else.`
        }
      ]
    });

    // Track token usage
    const usage = response.usage;
    this.tokenCounts.input += usage.input_tokens || 0;
    this.tokenCounts.output += usage.output_tokens || 0;
    this.tokenCounts.cacheRead += usage.cache_read_input_tokens || 0;
    this.tokenCounts.cacheCreation += usage.cache_creation_input_tokens || 0;

    return {
      context: response.content[0].type === 'text' ? response.content[0].text : '',
      usage
    };
  }

  /**
   * Process a document into contextualized chunks
   */
  async processDocument(fullDocument: string, chunks: string[]): Promise<ContextualChunk[]> {
    const contextualChunks: ContextualChunk[] = [];

    console.log(`      🧠 Generating context for ${chunks.length} chunks...`);

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      
      try {
        const { context } = await this.situateChunkContext(fullDocument, chunk);
        
        // Combine chunk with context for embedding
        const combinedText = `${chunk}\n\n${context}`;
        
        contextualChunks.push({
          content: chunk,
          context: context.trim(),
          combinedText
        });

        console.log(`         - Chunk ${i + 1}/${chunks.length}: Generated ${context.length} char context`);
        
      } catch (error) {
        console.error(`         ❌ Failed to generate context for chunk ${i + 1}: ${(error as Error).message}`);
        
        // Fallback: use original chunk without context
        contextualChunks.push({
          content: chunk,
          context: '',
          combinedText: chunk
        });
      }
    }

    return contextualChunks;
  }

  /**
   * Process multiple documents in parallel following Python ContextualVectorDB pattern
   */
  async processDocumentBatch(
    documents: Array<{ content: string; chunks: string[] }>,
    parallelThreads: number = 3
  ): Promise<Array<{ document: string; contextualChunks: ContextualChunk[] }>> {
    const results: Array<{ document: string; contextualChunks: ContextualChunk[] }> = [];
    
    console.log(`🔄 Processing ${documents.length} documents with ${parallelThreads} parallel threads`);
    
    // Process documents in parallel batches
    for (let i = 0; i < documents.length; i += parallelThreads) {
      const batch = documents.slice(i, i + parallelThreads);
      
      const batchPromises = batch.map(async (doc) => {
        const contextualChunks = await this.processDocument(doc.content, doc.chunks);
        return {
          document: doc.content,
          contextualChunks
        };
      });
      
      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
    }
    
    return results;
  }

  /**
   * Returns detailed token usage, cost estimates, and performance metrics for monitoring
   */
  getProcessingStatistics(): ContextUsage & { 
    totalSavingsPercentage: number;
    estimatedCost: number;
    efficiency: {
      tokensPerContext: number;
      avgContextLength: number;
      cacheHitRate: number;
    };
  } {
    const totalTokens = this.tokenCounts.input + this.tokenCounts.cacheRead + this.tokenCounts.cacheCreation;
    const savingsPercentage = totalTokens > 0 ? (this.tokenCounts.cacheRead / totalTokens) * 100 : 0;
    
    const estimatedCost = (
      (this.tokenCounts.input + this.tokenCounts.cacheCreation) * 0.30 / 1000000 +
      this.tokenCounts.cacheRead * 0.03 / 1000000 +
      this.tokenCounts.output * 1.25 / 1000000
    );

    const cacheHitRate = totalTokens > 0 ? (this.tokenCounts.cacheRead / totalTokens) : 0;
    
    return {
      ...this.tokenCounts,
      totalSavingsPercentage: savingsPercentage,
      estimatedCost,
      efficiency: {
        tokensPerContext: this.tokenCounts.output > 0 ? this.tokenCounts.input / this.tokenCounts.output : 0,
        avgContextLength: this.tokenCounts.output * 4, // Rough estimate: 4 chars per token
        cacheHitRate
      }
    };
  }

  /**
   * Get token usage statistics
   */
  getTokenUsage(): ContextUsage & { totalSavingsPercentage: number } {
    const totalTokens = this.tokenCounts.input + this.tokenCounts.cacheRead + this.tokenCounts.cacheCreation;
    const savingsPercentage = totalTokens > 0 ? (this.tokenCounts.cacheRead / totalTokens) * 100 : 0;
    
    return {
      ...this.tokenCounts,
      totalSavingsPercentage: savingsPercentage
    };
  }

  /**
   * Reset token counters
   */
  resetTokenCounts(): void {
    this.tokenCounts = {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheCreation: 0
    };
  }
}