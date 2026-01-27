interface ChunkBoundary {
  start: number;
  end: number;
}

interface ChunkedDocument {
  content: string;
  metadata: {
    source: string;
    chunkIndex: number;
    totalChunks: number;
    semanticCoherence: number;
  };
}

interface ProcessedChunk {
  content: string;
  source: string;
  chunkIndex: number;
  totalChunks: number;
  semanticCoherence: number;
}

export class ClusterSemanticChunker {
  private embeddingFunction: any;
  private maxChunkSize: number;
  private minChunkSize: number;

  constructor(embeddingFunction: any, maxChunkSize: number = 1000, minChunkSize: number = 100) {
    this.embeddingFunction = embeddingFunction;
    this.maxChunkSize = maxChunkSize;
    this.minChunkSize = minChunkSize;
  }

  async chunkDocuments(documents: string[]): Promise<ChunkedDocument[]> {
    const results: ChunkedDocument[] = [];
    
    for (const document of documents) {
      const chunks = await this.chunkSingleDocument(document);
      results.push(...chunks);
    }
    
    return results;
  }

  async chunkSingleDocument(text: string, source: string = 'unknown'): Promise<ChunkedDocument[]> {
    if (!text || text.trim().length < this.minChunkSize) {
      return [];
    }

    // Split into sentences for initial segmentation
    const sentences = this._splitIntoSentences(text);
    
    if (sentences.length <= 1) {
      return [{
        content: text.trim(),
        metadata: {
          source,
          chunkIndex: 0,
          totalChunks: 1,
          semanticCoherence: 1.0
        }
      }];
    }

    // Generate similarity matrix between sentences
    const similarityMatrix = await this._generateSimilarityMatrix(sentences);
    
    // Find optimal chunk boundaries using dynamic programming
    const boundaries = this._optimalSegmentation(similarityMatrix, sentences);
    
    // Create chunks from boundaries
    const chunks: ChunkedDocument[] = [];
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i];
      const chunkSentences = sentences.slice(boundary.start, boundary.end + 1);
      const chunkContent = chunkSentences.join(' ').trim();
      
      if (chunkContent.length >= this.minChunkSize) {
        const coherence = this._calculateReward(boundary.start, boundary.end, similarityMatrix);
        
        chunks.push({
          content: chunkContent,
          metadata: {
            source,
            chunkIndex: i,
            totalChunks: boundaries.length,
            semanticCoherence: coherence
          }
        });
      }
    }
    
    return chunks;
  }

  private _splitIntoSentences(text: string): string[] {
    // Simple sentence boundary detection
    const sentenceEnders = /[.!?]+/g;
    const sentences = text.split(sentenceEnders)
      .map(s => s.trim())
      .filter(s => s.length > 10); // Filter out very short segments
    
    return sentences;
  }

  private async _generateSimilarityMatrix(sentences: string[]): Promise<number[][]> {
    const n = sentences.length;
    const matrix: number[][] = Array(n).fill(null).map(() => Array(n).fill(0));
    
    // Generate embeddings for all sentences
    const embeddings: number[][] = [];
    
    for (const sentence of sentences) {
      try {
        const embedding = await this._getEmbedding(sentence);
        embeddings.push(embedding);
      } catch (error) {
        console.error('Failed to generate embedding for sentence:', sentence.substring(0, 50));
        // Use zero vector as fallback
        embeddings.push(new Array(1536).fill(0)); // text-embedding-3-large dimension
      }
    }
    
    // Calculate cosine similarities
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === j) {
          matrix[i][j] = 1.0;
        } else {
          matrix[i][j] = this._cosineSimilarity(embeddings[i], embeddings[j]);
        }
      }
    }
    
    // Normalize by subtracting mean (as in original implementation)
    const mean = this._calculateMatrixMean(matrix);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        matrix[i][j] -= mean;
      }
    }
    
    return matrix;
  }

  private async _getEmbedding(text: string): Promise<number[]> {
    // Use the provided embedding function
    const result = await this.embeddingFunction.generate([text]);
    return result[0];
  }

  private _cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) {
      return 0;
    }
    
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    
    normA = Math.sqrt(normA);
    normB = Math.sqrt(normB);
    
    if (normA === 0 || normB === 0) {
      return 0;
    }
    
    return dotProduct / (normA * normB);
  }

  private _calculateMatrixMean(matrix: number[][]): number {
    let sum = 0;
    let count = 0;
    
    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix[i].length; j++) {
        if (i !== j) { // Exclude diagonal
          sum += matrix[i][j];
          count++;
        }
      }
    }
    
    return count > 0 ? sum / count : 0;
  }

  private _optimalSegmentation(similarityMatrix: number[][], sentences: string[]): ChunkBoundary[] {
    const n = sentences.length;
    const boundaries: ChunkBoundary[] = [];
    
    // Dynamic programming approach to find optimal segmentation
    const dp: number[] = new Array(n + 1).fill(-Infinity);
    const parent: number[] = new Array(n + 1).fill(-1);
    dp[0] = 0;
    
    for (let i = 1; i <= n; i++) {
      for (let j = 0; j < i; j++) {
        // Check if chunk size constraints are met
        const chunkText = sentences.slice(j, i).join(' ');
        if (chunkText.length >= this.minChunkSize && chunkText.length <= this.maxChunkSize) {
          const reward = this._calculateReward(j, i - 1, similarityMatrix);
          const score = dp[j] + reward;
          
          if (score > dp[i]) {
            dp[i] = score;
            parent[i] = j;
          }
        }
      }
    }
    
    // Backtrack to find optimal boundaries
    let current = n;
    const optimalBoundaries: ChunkBoundary[] = [];
    
    while (current > 0 && parent[current] !== -1) {
      const start = parent[current];
      const end = current - 1;
      optimalBoundaries.unshift({ start, end });
      current = start;
    }
    
    // If no optimal solution found, create single chunk or fallback
    if (optimalBoundaries.length === 0 && sentences.length > 0) {
      optimalBoundaries.push({ start: 0, end: sentences.length - 1 });
    }
    
    return optimalBoundaries;
  }

  private _calculateReward(startIdx: number, endIdx: number, similarityMatrix: number[][]): number {
    if (startIdx >= endIdx) {
      return 0;
    }
    
    let sum = 0;
    let count = 0;
    
    // Calculate average similarity within the chunk
    for (let i = startIdx; i <= endIdx; i++) {
      for (let j = startIdx; j <= endIdx; j++) {
        if (i !== j) {
          sum += similarityMatrix[i][j];
          count++;
        }
      }
    }
    
    return count > 0 ? sum / count : 0;
  }
}

// Helper function for processing documents with file metadata
export async function processDocumentWithSemanticChunking(
  content: string, 
  file: { name: string; id: string; mimeType: string },
  embeddingFunction: any
): Promise<ProcessedChunk[]> {
  const chunker = new ClusterSemanticChunker(embeddingFunction, 15000, 100);
  const chunks = await chunker.chunkSingleDocument(content, file.name);
  
  return chunks.map(chunk => ({
    content: chunk.content,
    source: chunk.metadata.source,
    chunkIndex: chunk.metadata.chunkIndex,
    totalChunks: chunk.metadata.totalChunks,
    semanticCoherence: chunk.metadata.semanticCoherence
  }));
}