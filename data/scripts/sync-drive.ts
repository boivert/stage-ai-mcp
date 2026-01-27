console.log('🔧 Script starting - loading environment variables...');

import 'dotenv/config';
console.log('✅ Environment variables loaded');

// Debug: Check if all required env vars are loaded
console.log('📋 Environment Check:');
console.log(`   - CHROMA_API_KEY: ${process.env.CHROMA_API_KEY ? 'Present' : 'Missing'}`);
console.log(`   - CHROMA_TENANT: ${process.env.CHROMA_TENANT ? 'Present' : 'Missing'}`);
console.log(`   - CHROMA_DATABASE: ${process.env.CHROMA_DATABASE ? 'Present' : 'Missing'}`);
console.log(`   - OPENAI_API_KEY: ${process.env.OPENAI_API_KEY ? 'Present' : 'Missing'}`);
console.log(`   - GOOGLE_SERVICE_ACCOUNT_KEY: ${process.env.GOOGLE_SERVICE_ACCOUNT_KEY ? 'Present' : 'Missing'}`);

console.log('🔧 Loading modules...');

import { CloudClient } from 'chromadb';
import { OpenAIEmbeddingFunction } from '@chroma-core/openai';
import { GoogleDriveClient } from '../../core/lib/google-drive.js';
import { ContextualEmbeddings } from '../../core/lib/contextual-embeddings.js';
console.log('✅ All modules loaded');

async function syncGoogleDrive(): Promise<void> {
  console.log('🎯 syncGoogleDrive function called');
  try {
    console.log('🚀 Starting Google Drive sync...');
    
    // Verify environment variables
    const requiredVars = ['CHROMA_API_KEY', 'CHROMA_TENANT', 'CHROMA_DATABASE', 'OPENAI_API_KEY', 'GOOGLE_SERVICE_ACCOUNT_KEY'];
    const missing = requiredVars.filter(varName => !process.env[varName]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
    
    console.log('📡 Connecting to Chroma Cloud...');
    const chromaClient = new CloudClient({
      apiKey: process.env.CHROMA_API_KEY!,
      tenant: process.env.CHROMA_TENANT!,
      database: process.env.CHROMA_DATABASE!
    });
    
    console.log('🔐 Initializing Google Drive client...');
    const driveClient = new GoogleDriveClient(process.env.GOOGLE_SERVICE_ACCOUNT_KEY!);
    console.log('✅ Google Drive client initialized');
    
    console.log('🧠 Initializing contextual embeddings...');
    const contextualEmbeddings = new ContextualEmbeddings(process.env.ANTHROPIC_API_KEY!);
    console.log('✅ Contextual embeddings initialized');
    
    // Check if collection exists and get count
    const collectionName = "synthetic_evaluation_soarwithus";
    console.log(`\n📚 Managing collection "${collectionName}"...`);
    
    try {
      const existingCollection = await chromaClient.getCollection({ name: collectionName });
      const existingCount = await existingCollection.count();
      console.log(`   - Existing collection found with ${existingCount} documents`);
      
      if (existingCount >= 0) { // Always recreate for fresh sync
        console.log('   - Deleting existing collection to start fresh...');
        await chromaClient.deleteCollection({ name: collectionName });
        console.log('   - ✅ Existing collection deleted');
      }
    } catch (error) {
      console.log('   - No existing collection found (this is fine)');
    }
    
    console.log('   - Creating fresh collection with text-embedding-3-large...');
    const embeddingFunction = new OpenAIEmbeddingFunction({
      apiKey: process.env.OPENAI_API_KEY!,
      modelName: "text-embedding-3-large"
    });
    
    const collection = await chromaClient.getOrCreateCollection({
      name: collectionName,
      embeddingFunction
    });
    console.log('✅ Fresh collection created successfully');
    
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
    if (!folderId) {
      throw new Error('Missing required environment variable: GOOGLE_DRIVE_FOLDER_ID');
    }
    console.log(`\n📂 Scanning Google Drive folder recursively: ${folderId}`);
    
    // Get all files recursively from all subfolders
    const allFiles = await getAllFilesRecursive(driveClient, folderId);
    console.log(`📁 Found ${allFiles.length} total files in Google Drive`);
    
    if (allFiles.length === 0) {
      console.log('⚠️  No files found - check folder ID and permissions');
      return;
    }
    
    // Filter to processable files (Google Docs and Sheets)
    const processableFiles = allFiles.filter((file: any) => 
      file.mimeType === 'application/vnd.google-apps.document' || 
      file.mimeType === 'application/vnd.google-apps.spreadsheet'
    );
    
    console.log(`📋 ${processableFiles.length} files can be processed (Google Docs/Sheets)`);
    
    const documents: string[] = [];
    const metadatas: any[] = [];
    const ids: string[] = [];
    
    console.log('\n📄 Processing files:');
    
    for (let i = 0; i < processableFiles.length; i++) {
      const file = processableFiles[i];
      console.log(`\n   [${i + 1}/${processableFiles.length}] ${file.name}`);
      console.log(`      - Type: ${file.mimeType}`);
      console.log(`      - ID: ${file.id}`);
      
      try {
        const content = await driveClient.getFileContent(file.id, file.mimeType);
        
        if (!content) {
          console.log(`      ❌ No content extracted (unsupported file type)`);
          continue;
        }
        
        if (typeof content !== 'string') {
          console.log(`      ❌ Content is not string (type: ${typeof content})`);
          continue;
        }
        
        const trimmedContent = content.trim();
        console.log(`      - Content length: ${trimmedContent.length} characters`);
        console.log(`      - Preview: "${trimmedContent.substring(0, 100)}..."`);
        
        if (trimmedContent.length > 50) {
          // Apply chunking for large documents to handle OpenAI token limits
          const chunks = chunkDocument(trimmedContent, 6000); // Conservative chunk size
          console.log(`      📝 Created ${chunks.length} chunks`);
          
          // Generate contextual embeddings for all chunks
          const contextualChunks = await contextualEmbeddings.processDocument(trimmedContent, chunks);
          
          for (let chunkIndex = 0; chunkIndex < contextualChunks.length; chunkIndex++) {
            const contextualChunk = contextualChunks[chunkIndex];
            // Use the combined text (original chunk + context) for embedding
            documents.push(contextualChunk.combinedText);
            metadatas.push({
              source: `${file.name} (Part ${chunkIndex + 1}/${contextualChunks.length})`,
              fileId: file.id,
              mimeType: file.mimeType,
              type: inferDocumentType(file.name),
              chunkIndex: chunkIndex,
              totalChunks: contextualChunks.length,
              contextualContent: contextualChunk.context,
              processedAt: new Date().toISOString(),
              embeddingModel: 'text-embedding-3-large'
            });
            ids.push(`${file.id}_chunk_${chunkIndex}`);
          }
          
          console.log(`      ✅ Added ${contextualChunks.length} contextualized chunks to upload queue`);
        } else {
          console.log(`      ❌ Content too short (< 50 characters)`);
        }
        
      } catch (fileError) {
        console.error(`      ❌ Failed to process file: ${(fileError as Error).message}`);
      }
    }
  
    console.log(`\n📊 Processing Summary:`);
    console.log(`   - Total files scanned: ${allFiles.length}`);
    console.log(`   - Processable files: ${processableFiles.length}`);
    console.log(`   - Documents ready for upload: ${documents.length}`);
    
    if (documents.length > 0) {
      console.log(`\n⬆️  Uploading ${documents.length} documents to Chroma Cloud...`);
      console.log(`   - Batch size: ${documents.length} documents`);
      console.log(`   - Using text-embedding-3-large embeddings`);
      
      try {
        console.log('   - Calling collection.add()...');
        await collection.add({
          ids,
          documents,
          metadatas
        });
        
        console.log(`✅ Successfully uploaded ${documents.length} documents to Chroma!`);
        
        // Verify upload by checking collection count
        console.log('\n📊 Verifying upload...');
        const finalCount = await collection.count();
        console.log(`   - Collection now contains ${finalCount} total documents`);
        
        if (finalCount === 0) {
          console.log('⚠️  Collection is still empty after upload - something went wrong');
        } else {
          // Test search functionality
          console.log('\n🔍 Testing search functionality...');
          const testResults = await collection.query({
            queryTexts: ["marketing strategies"],
            nResults: 3,
            include: ["documents", "metadatas", "distances"]
          });
          
          const resultCount = testResults.documents?.[0]?.length || 0;
          console.log(`   - Search returned ${resultCount} results`);
          
          if (resultCount > 0) {
            for (let i = 0; i < resultCount; i++) {
              const meta = testResults.metadatas?.[0]?.[i] as any;
              const distance = testResults.distances?.[0]?.[i] || 0;
              const similarity = (1 - distance).toFixed(4);
              
              console.log(`   - Result ${i + 1}:`);
              console.log(`     Source: ${meta?.source || 'unknown'}`);
              console.log(`     Similarity: ${similarity}`);
              console.log(`     Preview: "${testResults.documents?.[0]?.[i]?.substring(0, 100)}..."`);
            }
            
            console.log(`\n🎉 SYNC COMPLETED SUCCESSFULLY!`);
            console.log(`✅ Collection upgraded to text-embedding-3-large`);
            console.log(`✅ ${finalCount} documents processed and searchable`);
            
            // Log contextual embeddings statistics
            const tokenUsage = contextualEmbeddings.getTokenUsage();
            console.log(`\n📊 Contextual Embeddings Statistics:`);
            console.log(`   - Total input tokens: ${tokenUsage.input.toLocaleString()}`);
            console.log(`   - Total output tokens: ${tokenUsage.output.toLocaleString()}`);
            console.log(`   - Cache creation tokens: ${tokenUsage.cacheCreation.toLocaleString()}`);
            console.log(`   - Cache read tokens: ${tokenUsage.cacheRead.toLocaleString()}`);
            console.log(`   - Cache savings: ${tokenUsage.totalSavingsPercentage.toFixed(1)}%`);
            console.log(`   - Estimated cost: $${((tokenUsage.input + tokenUsage.cacheCreation) * 0.30 / 1000000 + tokenUsage.cacheRead * 0.03 / 1000000 + tokenUsage.output * 1.25 / 1000000).toFixed(3)}`);
          } else {
            console.log('   - No search results returned');
          }
        }
        
      } catch (uploadError) {
        console.error('❌ Failed to upload to Chroma:', uploadError);
        throw uploadError;
      }
      
    } else {
      console.log('\n❌ No documents to upload!');
      console.log('   This could mean:');
      console.log('   - No Google Docs/Sheets found in the folder');
      console.log('   - All files are unsupported formats');
      console.log('   - All document content is too short (< 50 characters)');
    }
    
  } catch (error) {
    console.error('\n💥 Sync failed with error:', error);
    process.exit(1);
  }
}

// Recursive function to get ALL files from ALL subfolders
async function getAllFilesRecursive(driveClient: GoogleDriveClient, folderId: string): Promise<any[]> {
  const allFiles: any[] = [];
  await listAllFiles(driveClient, folderId, allFiles);
  return allFiles;
}

async function listAllFiles(driveClient: GoogleDriveClient, folderId: string, allFiles: any[]): Promise<void> {
  const files = await driveClient.listFiles(folderId);
  
  for (const file of files) {
    if (file.mimeType === 'application/vnd.google-apps.folder') {
      // Recursively process subfolders
      await listAllFiles(driveClient, file.id, allFiles);
    } else {
      allFiles.push(file);
    }
  }
}

function chunkDocument(text: string, maxChunkSize: number): string[] {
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
  
  // Add final chunk
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks.length > 0 ? chunks : [text]; // Fallback to original text if no sentences found
}

function inferDocumentType(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.includes('email')) return 'email';
  if (lower.includes('ad') || lower.includes('copy')) return 'advertising';
  if (lower.includes('product')) return 'product';
  if (lower.includes('checkout') || lower.includes('conversion')) return 'optimization';
  if (lower.includes('landing')) return 'landing_page';
  return 'general';
}

console.log('🏃 Calling syncGoogleDrive function...');
syncGoogleDrive()
  .then(() => {
    console.log('🎉 Sync completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💀 Sync failed:', error);
    process.exit(1);
  });