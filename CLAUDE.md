# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SAM AI is a lightweight MCP (Model Context Protocol) server built with FastMCP that enables creative agencies to connect their Google Drive knowledge base directly to LLMs. The system uses ChromaDB for vector storage, implements hybrid search with BM25 + semantic ranking, and provides query expansion via Claude 3.5 Haiku for comprehensive content discovery.

## Development Commands

```bash
# Build and Run
npm run build              # Compile TypeScript to dist/
npm start                  # Run compiled MCP server
npm run mcp:dev            # Run MCP server in development (stdio)
npm run mcp:http           # Run MCP server with HTTP transport
npm run mcp:cloud          # Run in cloud service mode

# Data Pipeline
npm run sync-drive        # Sync Google Drive to ChromaDB

# Machine Learning
npm run ml:train          # Generate adapted ML results
npm run ml:apply          # Apply saved ML adaptor
npm run ml:monitor        # Monitor training progress
npm run ml:analyze        # Analyze training labels
```

## Architecture

The system implements a sophisticated multi-query retrieval pipeline with hybrid search capabilities:

```
┌─────────────┐  Query   ┌─────────────────┐  Expanded   ┌─────────────┐
│   FastMCP   │─────────▶│ Claude 3.5 Haiku│ Queries    ▶│  ChromaDB   │
│   Server    │          │ Query Expansion │             │   Search    │
└─────────────┘          └─────────────────┘             └─────────────┘
                                                                 │
                                                        Semantic Results
                                                                 ▼
┌─────────────┐ Ranked    ┌─────────────────────────────────────────┐
│   Response  │◀──────────│  Hybrid BM25 + Semantic Fusion         │
│ (Structured)│           │  with RRF (Reciprocal Rank Fusion)     │
└─────────────┘           └─────────────────────────────────────────┘
```

**Core Components:**
1. **Query Expansion** (core/lib/query-expander.ts): Claude 3.5 Haiku generates semantically related queries
2. **Vector Search** (core/chroma-client.ts): ChromaDB performs semantic similarity matching
3. **Hybrid Ranking** (core/chroma-client.ts): RRF fusion combines semantic + BM25 scores
4. **MECE Categorization**: Documents classified by role (Context/Task/Examples)

## Key File Structure

```
samai/
├── src/
│   ├── index.ts                    # Main FastMCP server entry point
│   └── types/
│       └── fastmcp.d.ts           # FastMCP module type declarations
├── core/
│   ├── chroma-client.ts           # ChromaDB integration with hybrid search
│   └── lib/
│       ├── query-expander.ts      # Claude 3.5 Haiku query expansion
│       ├── google-drive.ts        # Google Drive document integration
│       ├── semantic-chunker.ts    # Document chunking for embeddings
│       ├── contextual-embeddings.ts # Enhanced embedding generation
│       └── document-processor.ts  # Document processing utilities
├── data/
│   └── scripts/
│       └── sync-drive.ts          # Google Drive synchronization
├── ml/                            # Machine learning components
│   ├── training/                  # ML training scripts
│   └── evaluation/                # ML evaluation tools
└── tsconfig.json                  # TypeScript ES2022 configuration
```

## FastMCP Implementation

The system uses FastMCP framework for streamlined MCP server development following the Firecrawl pattern:

**Core FastMCP Features:**
- **Single Entry Point** (src/index.ts): Complete MCP server with tool registration and session management
- **Transport Selection**: Automatically chooses stdio or HTTP based on environment variables
- **Type Safety**: Full TypeScript integration with Zod validation for tool parameters
- **Session Management**: Agency-scoped authentication with API key validation

**Key Patterns:**
- ES modules with `.js` extensions in imports (required for TypeScript compilation)
- Environment-based transport selection (CLOUD_SERVICE/HTTP_MODE flags)
- Inline tool definitions with Zod schemas for type-safe parameter validation

## Environment Variables

**Required for MCP Operations:**
```bash
# ChromaDB Cloud Configuration
CHROMA_API_KEY=your_chroma_cloud_api_key
CHROMA_TENANT=your_tenant_name
CHROMA_DATABASE=your_database_name

# AI Model APIs
OPENAI_API_KEY=your_openai_key          # For text-embedding-3-large
ANTHROPIC_API_KEY=your_anthropic_key    # For Claude 3.5 Haiku query expansion

# Google Drive Integration
GOOGLE_SERVICE_ACCOUNT_KEY=your_service_account_json

# MCP Server Configuration
AGENCY_ID=your_agency_id                # Default agency identifier
PORT=3000                               # HTTP server port (cloud/http mode)
HOST=localhost                          # HTTP server host

# Transport Mode Control
CLOUD_SERVICE=true                      # Enable cloud service mode
HTTP_MODE=true                          # Enable HTTP transport for local dev
```

## ChromaDB Integration

**Embedding Configuration:**
- **Model**: OpenAI text-embedding-3-large for high-quality semantic search
- **Collection Strategy**: `agency_${orgId}_knowledge` per organization
- **Fallback**: `ecommerce_knowledge` collection when agency collection unavailable
- **Query Strategy**: Multi-query search with 6 expanded queries, 5 results per query

**Search Pipeline:**
1. Query expansion generates 6 total queries (1 original + 5 expanded)
2. Each query retrieves exactly 5 results from ChromaDB
3. Simple set deduplication removes exact content duplicates
4. First 5 unique documents returned (no sorting, preserves discovery order)
5. Typical yield: 10-15 unique documents from 30 potential results

## MCP Tool: find_context

The server exposes a single, comprehensive knowledge search tool:

```typescript
{
  name: 'find_context',
  description: `Search the knowledge base for contextual information to maximize response quality.
                **Best for:** Finding brand context, best-performing examples, guidelines, strategy documents.
                **Enhanced Pipeline:** Query expansion + multi-search + hybrid BM25+semantic fusion for optimal relevance.`,
  parameters: z.object({
    query: z.string().min(3).describe('The query to enrich with hyper-relevant context'),
    limit: z.number().min(1).max(20).default(5).describe('Number of results to return')
  })
}
```

**Response Format:**
The tool returns structured context organized by MECE categories:

```
Found the 5 most relevant documents:

🎭 **CONTEXT & CONSTRAINTS** (2 documents)
├── Brand_Voice_Guidelines.pdf
└── Target_Audience_Profile.md

🏆 **EXAMPLES & PATTERNS** (3 documents)
├── High_Converting_Ads.md
├── Successful_Campaign_Case_Study.pdf
└── Best_Practice_Templates.md

---

### 🎭 CONTEXT & CONSTRAINTS
#### Brand_Voice_Guidelines.pdf
*brand strategy*

[Document content with brand voice, tone, constraints...]

### 🏆 EXAMPLES & PATTERNS
#### High_Converting_Ads.md
*winning examples*

[High-performing examples and patterns...]
```

## Search Pipeline Details

**Query Expansion** (core/lib/query-expander.ts):
- Claude 3.5 Haiku generates semantically related queries for comprehensive coverage
- Optimized for creative agency knowledge bases
- Focuses on finding complementary angles (brand context, examples, frameworks)

**Hybrid Search** (core/chroma-client.ts):
- Combines semantic similarity with BM25 keyword matching
- Uses Reciprocal Rank Fusion (RRF) to merge ranking signals
- MiniSearch integration for fast BM25 indexing and search

**MECE Categorization**:
- 🎭 **Context & Constraints**: Brand guidelines, voice, restrictions
- 🩻 **Task Decomposition**: Templates, frameworks, processes
- 🏆 **Examples & Patterns**: High-performing content, case studies

## Build System Notes

**TypeScript Configuration:**
- Target: ES2022 with ESNext modules
- Output: `dist/src/index.js` (not `dist/index.js`)
- Import Extensions: Must use `.js` extensions for ES modules
- Type Declarations: Generated with source maps for debugging

**Transport Selection Logic:**
```typescript
// Automatically chooses transport based on environment
if (process.env.CLOUD_SERVICE === 'true' || process.env.HTTP_MODE === 'true') {
  // HTTP transport with configurable host/port
  args = { transportType: 'httpStream', httpStream: { port, host, stateless: true } };
} else {
  // Stdio transport for local MCP client connections
  args = { transportType: 'stdio' };
}
```