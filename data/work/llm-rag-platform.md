---
title: Self-hosted LLM and RAG platform
summary: A self-hosted LLM on AWS and a retrieval-augmented question-answering service over the 2023 Florida Building Code, behind an internal assistant (SjurGPT).
period: 2025–2026
role: Built the LLM serving stack, the document pipeline, and the RAG service
stack: [vLLM, Qwen2.5-7B-Instruct, LangChain, FAISS, sentence-transformers, FastAPI, pdfplumber, Docker, AWS]
flowTitle: Question to answer
flow:
  - label: Question
    note: Plus recent chat history
  - label: History-aware query
    note: Adds recent questions when it refers back
  - label: FAISS search
    note: Top-k chunks of the Building Code
  - label: Qwen2.5-7B on vLLM
    note: Answers from the retrieved sections
  - label: Streamed answer
    note: FastAPI, token by token
---

## The problem

Building inspection runs on the **Florida Building Code, 8th Edition (2023)**: eight large PDF volumes.
Questions like "what is a cripple wall?" have exact answers in there, but finding them by hand is slow,
and general-purpose chatbots answer from memory, which isn't good enough for code compliance. The goal
was an assistant that answers from the code itself, running on our own infrastructure.

## Serving the model

I run **Qwen2.5-7B-Instruct** on **vLLM**, using its OpenAI-compatible API, behind a small **FastAPI**
proxy, in **Docker on AWS EC2 NVIDIA GPU instances**. Because the API is OpenAI-compatible, the rest of the stack talks to it with
standard client libraries, and the model can be swapped without touching the callers.

## The document pipeline

1. **PDF to Markdown, by chapter.** A `pdfplumber` script converts each volume into one Markdown file per
   chapter, keeping the book title and chapter structure so retrieved text can be traced back to its source.
   It covers all eight volumes: Building, Residential, Existing Building, Energy Conservation, Fuel Gas,
   Mechanical, Plumbing, and the Test Protocols for High-Velocity Hurricane Zones.
2. **Chunking.** LangChain's recursive splitter cuts the chapters into overlapping chunks
   (1,000 characters with 150 of overlap), so a requirement that spans a paragraph break isn't lost.
3. **Embeddings and index.** Chunks are embedded with the `all-MiniLM-L6-v2` sentence-transformer and stored
   in a **FAISS** index on disk.

## Answering questions

The `/ask` endpoint takes a question and how many chunks to retrieve:

- **Follow-up questions work.** The service keeps each user's last 10 questions. When a new question
  refers back ("what about *it* in a hurricane zone?"), it adds those earlier questions to the search query,
  so retrieval knows what "it" means instead of matching nothing useful.
- **Retrieval.** FAISS similarity search returns the top-k chunks of the code.
- **Grounded answer.** The model is told to answer **only** from the retrieved sections and to say it
  doesn't know when the answer isn't there. The response is **streamed** back token by token, so long
  answers start appearing immediately.
