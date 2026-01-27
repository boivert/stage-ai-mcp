/**
 * Document Processing Pipeline with Contextual Embedding Generation
 */

import { ContextualEmbeddings, ContextualChunk } from './contextual-embeddings.js';

export interface DocumentMetadata {
  source: string;
  type: string;
  fileId?: string;
  processedAt: string;
}

export interface ProcessedDocument {
  originalContent: string;
  contextualChunks: ContextualChunk[];
  metadata: DocumentMetadata;
  processingStats: {
    originalLength: number;
    chunkCount: number;
    totalContextLength: number;
    averageContextLength: number;
  };
}

export interface ChunkProcessingResult {
  documents: string[];
  metadatas: any[];
  ids: string[];
  totalChunks: number;
}

export class DocumentProcessor {
  private contextualEmbeddings: ContextualEmbeddings;

  constructor(anthropicApiKey: string) {
    this.contextualEmbeddings = new ContextualEmbeddings(anthropicApiKey);
  }

  /**
   * Takes a full document, chunks it, and generates contextual embeddings for each chunk
   */
  async processDocumentWithContextualChunks(
    document: string, 
    metadata: DocumentMetadata
  ): Promise<ProcessedDocument> {
    console.log(`📄 Processing: ${metadata.source} (${document.length} chars)`);

    // Chunk the document
    const chunks = this.chunkDocument(document, 6000);
    console.log(`   📝 Created ${chunks.length} chunks`);

    // Generate contextual embeddings for all chunks
    const contextualChunks = await this.contextualEmbeddings.processDocument(document, chunks);

    // Calculate statistics
    const totalContextLength = contextualChunks.reduce((sum, chunk) => sum + chunk.context.length, 0);
    const averageContextLength = totalContextLength / contextualChunks.length;

    const processingStats = {
      originalLength: document.length,
      chunkCount: contextualChunks.length,
      totalContextLength,
      averageContextLength
    };

    console.log(`   ✅ Generated ${contextualChunks.length} contextual chunks`);
    console.log(`   📊 Avg context length: ${Math.round(averageContextLength)} chars`);

    return {
      originalContent: document,
      contextualChunks,
      metadata,
      processingStats
    };
  }

  /**
   * Splits document into semantic chunks while preserving sentence boundaries
   */
  chunkDocument(text: string, maxChunkSize: number = 6000): string[] {
    // Simple chunking by sentences to avoid breaking mid-sentence
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const chunks: string[] = [];
    let currentChunk = '';

    for (const sentence of sentences) {
      const trimmed = sentence.trim();
      if (!trimmed) continue;

      // If adding this sentence would exceed max size, start new chunk
      if (currentChunk.length + trimmed.length > maxChunkSize && currentChunk.length > 0) {
        chunks.push(currentChunk.trim());
        currentChunk = trimmed;
      } else {
        currentChunk += (currentChunk ? '. ' : '') + trimmed;
      }
    }

    // Add the last chunk if it exists
    if (currentChunk.trim()) {
      chunks.push(currentChunk.trim());
    }

    // If no sentences found, split by paragraphs or characters
    if (chunks.length === 0) {
      const paragraphs = text.split('\n\n');
      for (const paragraph of paragraphs) {
        if (paragraph.trim().length > maxChunkSize) {
          // Split large paragraphs by character count
          for (let i = 0; i < paragraph.length; i += maxChunkSize) {
            chunks.push(paragraph.substring(i, i + maxChunkSize));
          }
        } else if (paragraph.trim()) {
          chunks.push(paragraph.trim());
        }
      }
    }

    return chunks.length > 0 ? chunks : [text]; // Fallback to whole document
  }

  /**
   * Processes multiple documents in parallel batches to optimize API usage and cost
   */
  async batchProcessDocuments(
    documents: Array<{ content: string; metadata: DocumentMetadata }>,
    batchSize: number = 3
  ): Promise<ProcessedDocument[]> {
    const processedDocuments: ProcessedDocument[] = [];
    const totalDocs = documents.length;

    console.log(`🔄 Processing ${totalDocs} documents in batches of ${batchSize}`);

    for (let i = 0; i < documents.length; i += batchSize) {
      const batch = documents.slice(i, i + batchSize);
      const batchNum = Math.floor(i / batchSize) + 1;
      const totalBatches = Math.ceil(documents.length / batchSize);

      console.log(`\n📦 Batch ${batchNum}/${totalBatches} (${batch.length} documents)`);

      // Process batch in parallel
      const batchPromises = batch.map(doc => 
        this.processDocumentWithContextualChunks(doc.content, doc.metadata)
      );

      const batchResults = await Promise.all(batchPromises);
      processedDocuments.push(...batchResults);

      console.log(`   ✅ Batch ${batchNum} completed: ${batchResults.length} documents processed`);
    }

    return processedDocuments;
  }

  /**
   * Converts processed documents into ChromaDB format
   */
  prepareForChromaDB(processedDocuments: ProcessedDocument[]): ChunkProcessingResult {
    const documents: string[] = [];
    const metadatas: any[] = [];
    const ids: string[] = [];
    let totalChunks = 0;

    for (let docIndex = 0; docIndex < processedDocuments.length; docIndex++) {
      const processedDoc = processedDocuments[docIndex];
      
      for (let chunkIndex = 0; chunkIndex < processedDoc.contextualChunks.length; chunkIndex++) {
        const contextualChunk = processedDoc.contextualChunks[chunkIndex];
        
        // Use combined text (original chunk + context) for embedding
        documents.push(contextualChunk.combinedText);
        
        // Create comprehensive metadata
        metadatas.push({
          source: `${processedDoc.metadata.source} (Part ${chunkIndex + 1}/${processedDoc.contextualChunks.length})`,
          fileId: processedDoc.metadata.fileId || `doc_${docIndex}`,
          type: processedDoc.metadata.type,
          chunkIndex: chunkIndex,
          totalChunks: processedDoc.contextualChunks.length,
          originalContent: contextualChunk.content,
          contextualContent: contextualChunk.context,
          processedAt: processedDoc.metadata.processedAt,
          embeddingModel: 'text-embedding-3-large',
          contextualEmbedding: true
        });
        
        ids.push(`${processedDoc.metadata.fileId || `doc_${docIndex}`}_chunk_${chunkIndex}`);
        totalChunks++;
      }
    }

    return {
      documents,
      metadatas,
      ids,
      totalChunks
    };
  }

  /**
   * Get processing statistics from contextual embeddings
   */
  getProcessingStatistics() {
    return this.contextualEmbeddings.getTokenUsage();
  }

  /**
   * Reset token counters for fresh statistics
   */
  resetStatistics() {
    this.contextualEmbeddings.resetTokenCounts();
  }
}