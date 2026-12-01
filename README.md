# RAG Study

A personal study project for learning how **Retrieval-Augmented Generation (RAG)** works by building a simple, end-to-end example in Node.js.

> This repository is for learning purposes only. It is not production code.

## What it does

The project walks through the retrieval side of a RAG pipeline:

1. **Scrape**: download web articles (listed in `src/urls.json`) as Markdown using [Firecrawl](https://firecrawl.dev).
2. **Chunk**: split each article into overlapping chunks with LangChain's `RecursiveCharacterTextSplitter`.
3. **Embed**: turn each chunk into a vector with OpenAI's `text-embedding-3-large` model.
4. **Store**: save the chunks and their embeddings in a [libSQL / Turso](https://turso.tech) database.
5. **Search**: embed a query and find the most similar content using cosine similarity (`vector_distance_cos`).

```
URLs ──► Firecrawl ──► Markdown ──► Chunks ──► OpenAI embeddings ──► libSQL
                                                                       │
Query ──► OpenAI embedding ──────────── cosine similarity search ◄─────┘
```

## Project structure

```
src/
├── .content/   # Scraped articles saved as Markdown
├── urls.json   # Source URLs to scrape and index
├── scrape.js   # Scrapes the URLs into .content/
├── lib.js      # File helpers, chunking and embedding (with rate-limit retries)
├── db.js       # libSQL client, insert and vector search
└── index.js    # Vectorizes the content and runs a sample search
```

## Requirements

- Node.js (ES modules)
- [pnpm](https://pnpm.io)
- API keys for OpenAI and Firecrawl
- A libSQL / Turso database

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a `.env` file in the project root:

   ```env
   FIRECRAWL_API_KEY=...
   OPENAI_API_KEY=...
   LIBSQL_URL=...
   LIBSQL_AUTH_TOKEN=...
   ```

3. Create the `content` table in your database:

   ```sql
   CREATE TABLE content (
       id        INTEGER PRIMARY KEY AUTOINCREMENT,
       content   TEXT,
       url       TEXT,
       embedding F32_BLOB(3072)  -- text-embedding-3-large dimensions
   );
   ```

## Usage

- **Scrape**: call `scrape()` from `src/scrape.js` to download the articles into `src/.content/`.
- **Index**: call `vectorizeContent()` from `src/index.js` to chunk, embed and store the content.
- **Search**: run the sample query:

  ```bash
  node src/index.js
  ```

  It prints the URLs most similar to the query, with their similarity scores (threshold `> 0.4`, top 2).

## Next steps

- Add the **generation** step: send the retrieved chunks to an LLM as context to answer questions.
- Add CLI scripts for the scrape and index steps.
- Experiment with different chunk sizes, overlap and embedding models.
