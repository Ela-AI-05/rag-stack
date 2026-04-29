# Production Grade RAG - Domain Specific "Ask My Docs" System

A production-grade Retrieval-Augmented Generation system that ingests domain-specific documents (e.g., OTT/Uplynk docs), retrieves relevant information, and answers questions with proper citations.

## Architecture Overview

```mermaid
flowchart TB
    subgraph inputSources [Input Sources]
        PDF[PDF Documents]
        Markdown[Markdown Files]
        WebPages[Web Pages]
    end

    subgraph nextjsFrontend [Next.js Frontend]
        UploadUI[Document Upload UI]
        ChatUI[Chat Interface]
    end

    subgraph nextjsAPI [Next.js API - Middle Layer]
        BFF[BFF API Routes]
    end

    subgraph fastAPIBackend [FastAPI Backend]
        subgraph ingestionPipeline [Ingestion Pipeline]
            DocLoader[Document Loader]
            Chunker["Chunker (500-800 tokens, 100 overlap)"]
            Embedder[Embedding Generator]
        end

        subgraph retrievalPipeline [Retrieval Pipeline]
            subgraph phase2Retrieval [Hybrid Retrieval - Phase 2]
                BM25[BM25 Keyword Search]
                VectorSearch[Vector Semantic Search]
                ReRanker["Cross-Encoder Re-ranker"]
            end
            CitationEngine[Citation Enforcer]
        end

        subgraph generation [Generation]
            PromptManager["Prompt Manager (version controlled)"]
            LLMCall[LLM Response Generator]
            CitationFormatter[Citation Formatter]
        end
    end

    subgraph storage [Storage]
        VectorDB["Vector Store (ChromaDB / Weaviate)"]
        BM25Index[BM25 Index]
    end

    subgraph evaluation [Evaluation - Phase 3]
        GoldenDataset["Golden Dataset (50-200 QA pairs)"]
        EvalScript[Offline Evaluation Script]
        RAGAS[RAGAS Framework]
        CICD[CI/CD Quality Gate]
    end

    LLM[LLM Provider]

    PDF --> UploadUI
    Markdown --> UploadUI
    WebPages --> UploadUI
    UploadUI --> BFF
    ChatUI --> BFF

    BFF --> DocLoader
    DocLoader --> Chunker
    Chunker --> Embedder
    Embedder --> VectorDB

    BFF --> BM25
    BFF --> VectorSearch
    BM25 --> BM25Index
    VectorSearch --> VectorDB
    BM25 --> ReRanker
    VectorSearch --> ReRanker
    ReRanker --> CitationEngine
    CitationEngine --> PromptManager
    PromptManager --> LLMCall
    LLMCall --> LLM
    LLM --> LLMCall
    LLMCall --> CitationFormatter
    CitationFormatter --> BFF

    GoldenDataset --> EvalScript
    EvalScript --> RAGAS
    RAGAS --> CICD
```

## Phase 1: Getting Fundamentals Working

**Goal**: End-to-end pipeline from document ingestion to cited answers.

### Ingestion

- Support 3 input types: PDF, Markdown, Web pages
- Parse and extract clean text from each format
- Chunk into pieces of **500-800 tokens** with **~100 tokens overlap**
- Generate embeddings and store in vector store

### Retrieval and Generation

- For a given query, embed the question and perform similarity search
- Pull **top-K most relevant chunks**
- Send chunks + query to LLM
- Generate answer that **cites where the information comes from** (chunk source, page number, URL)

### Deliverables

- `POST /ingest` -- accepts documents (PDF/MD/URL), chunks, embeds, stores
- `POST /query` -- accepts a question, retrieves chunks, returns cited answer
- Next.js API routes as middle layer for both endpoints
- Basic chat UI to ask questions and see cited answers

## Phase 2: Graduating from Demo to Production Quality

**Goal**: Improve retrieval accuracy, add guardrails, version prompts.

### Hybrid Retrieval

- Combine **BM25 keyword search** with **vector-based semantic search**
- Merge results from both retrieval methods before re-ranking

### Cross-Encoder Re-ranker

- Take initial retrieved chunks and re-score using a cross-encoder model
- Model evaluates query + chunk **as a pair** for more accurate relevance scoring
- Use **Cohere re-ranker** or **cross-encoder models from Sentence Transformers**

### Citation Enforcement

- System must **explicitly decline to answer** if retrieved chunks do not support a response
- No hallucinated answers -- if the docs don't contain the answer, say so

### Prompt Version Control

- Store all prompts in version-controlled files (not hardcoded in code)
- Prompts are part of system architecture and should be tracked like code

### Deliverables

- Hybrid retrieval replacing pure vector search
- Re-ranker integrated into retrieval pipeline
- Citation enforcement logic in generation step
- `prompts/` directory with versioned prompt templates

## Phase 3: Measurement of Faithfulness

**Goal**: Quantify system quality and prevent regressions.

### Golden Evaluation Dataset

- Curate **50-200 question-answer pairs** manually verified for correctness
- Cover edge cases, multi-hop questions, and "unanswerable" questions

### Offline Evaluation

- Write evaluation script measuring **faithfulness**: are claims in generated answers actually supported by retrieved chunks?
- Use **RAGAS framework** for evaluation metrics

### CI/CD Integration

- Connect evaluation to CI/CD pipeline
- Every pull request triggers an evaluation run
- If quality metrics drop below threshold, **build fails**

### Deliverables

- `eval/golden_dataset.json` -- curated QA pairs
- `eval/evaluate.py` -- offline evaluation script using RAGAS
- CI/CD pipeline config with quality gate

## Tech Stack

- **Orchestration**: LangChain / LangGraph
- **Vector Store**: ChromaDB / Weaviate
- **Re-rankers**: Cohere / cross-encoder models from Sentence Transformers
- **Evaluation**: RAGAS
- **Backend**: Python, FastAPI
- **Frontend**: TypeScript, Next.js (App Router)
- **Middle Layer**: Next.js API Routes (BFF pattern)

## Project Structure (Target)

```
rag-stack/
├── backend-fastapi/
│   ├── app.py                    # FastAPI app entry point
│   ├── routers/
│   │   ├── ingest.py             # Ingestion endpoints
│   │   └── query.py              # Query endpoints
│   ├── services/
│   │   ├── scraper.py            # Web scraping logic
│   │   ├── doc_parser.py         # PDF/MD parsing
│   │   ├── chunker.py            # Chunking logic
│   │   ├── embedder.py           # Embedding generation
│   │   ├── retriever.py          # Hybrid retrieval (Phase 2)
│   │   ├── reranker.py           # Cross-encoder re-ranking (Phase 2)
│   │   └── generator.py          # LLM response generation
│   ├── prompts/                  # Version controlled prompts (Phase 2)
│   ├── eval/                     # Evaluation suite (Phase 3)
│   │   ├── golden_dataset.json
│   │   └── evaluate.py
│   ├── config.py                 # App configuration
│   ├── requirements.txt
│   └── .env
├── frontend-nextjs/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ingest/route.ts   # BFF -> FastAPI /ingest
│   │   │   └── query/route.ts    # BFF -> FastAPI /query
│   │   ├── page.tsx              # Chat UI
│   │   └── upload/page.tsx       # Document upload UI
│   └── .env.local
├── practise-backend-fastapi/
├── practise-frontend-nextjs/
└── README.md
```
