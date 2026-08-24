# RAG AI Assistant 🤖

A production-ready **Retrieval-Augmented Generation (RAG)** chatbot that lets you ask questions about your PDF documents and get precise, sourced answers powered by **Mistral AI**.

![RAG Chat UI](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?style=flat-square&logo=react)
![Python](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Python-009688?style=flat-square&logo=fastapi)
![LangChain](https://img.shields.io/badge/RAG-LangChain-1C3C3C?style=flat-square)
![Mistral AI](https://img.shields.io/badge/LLM-Mistral%20AI-FF6B35?style=flat-square)

---

## ✨ Features

- 🔍 **Semantic search** over your documents with MMR retrieval
- 🤖 **Mistral AI** for high-quality, context-grounded answers
- 🧩 **ChromaDB** vector store for fast similarity search
- 🪄 **HuggingFace embeddings** (`all-MiniLM-L6-v2`) — runs locally, no GPU needed
- 💬 **Modern chat UI** — glassmorphism, 3D effects, Framer Motion animations
- 📄 **Source cards** — see which document passages were used to answer
- 🌙 **Dark mode** by default with light mode toggle
- 📤 **Export conversations** as text files
- ⚡ **Streaming responses** with typing animation

---

## 🏗️ Architecture

```
User Question
     │
     ▼
┌─────────────┐     ┌──────────────────┐     ┌─────────────┐
│  React UI   │────▶│  FastAPI Backend │────▶│  ChromaDB   │
│ (port 5173) │◀────│   (port 8000)    │◀────│  Retriever  │
└─────────────┘     └──────────────────┘     └─────────────┘
                            │
                            ▼
                    ┌──────────────┐
                    │  Mistral AI  │
                    │    (LLM)     │
                    └──────────────┘
```

---

## 📁 Project Structure

```
rag/
├── api.py                  # FastAPI backend — POST /chat endpoint
├── main.py                 # CLI version of the RAG pipeline
├── ingest.py               # PDF → ChromaDB ingestion script
├── .env.example            # Template for environment variables
├── document/
│   └── deeplearning.pdf    # Your source PDF (add your own)
├── vectorstore/
│   └── createdatabase.py   # Original ingestion experiment
├── retrivers/              # Retrieval experiments
└── frontend/               # React + TypeScript + Tailwind CSS UI
    ├── src/
    │   ├── App.tsx
    │   ├── components/
    │   │   ├── Sidebar.tsx
    │   │   ├── Header.tsx
    │   │   ├── ChatWindow.tsx
    │   │   ├── ChatInput.tsx
    │   │   ├── MessageBubble.tsx
    │   │   ├── WelcomeScreen.tsx
    │   │   └── SettingsModal.tsx
    │   ├── hooks/useChat.ts
    │   ├── lib/api.ts
    │   └── store/chatStore.ts
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- A [Mistral AI](https://console.mistral.ai/) API key
- (Optional) A [HuggingFace](https://huggingface.co/settings/tokens) token for higher rate limits

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/rag-ai-assistant.git
cd rag-ai-assistant
```

### 2. Set Up Python Environment

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
# Edit .env and add your API keys
```

```env
MISTRAL_API_KEY="your_mistral_api_key_here"
HUGGINGFACEHUB_API_TOKEN="your_huggingface_token_here"   # optional
```

### 4. Add Your PDF Document

Place your PDF inside the `document/` folder:

```bash
cp /path/to/your/document.pdf document/deeplearning.pdf
```

Or edit the `PDF_PATH` variable in `ingest.py` to point to your file.

### 5. Ingest the Document into ChromaDB

```bash
python ingest.py
```

This will:
- Load and split the PDF into chunks
- Embed each chunk using `all-MiniLM-L6-v2` (runs locally)
- Store vectors in `chroma_db/`

> ⏱️ A 500-page PDF takes ~2–5 minutes depending on your CPU.

### 6. Start the Backend API

```bash
uvicorn api:app --host 0.0.0.0 --port 8000 --reload
```

Backend is now at **http://localhost:8000**  
API docs available at **http://localhost:8000/docs**

### 7. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend is now at **http://localhost:5173** 🎉

---

## 🔌 API Reference

### `POST /chat`

Send a question and get an answer with sources.

**Request:**
```json
{
  "question": "What is deep learning?"
}
```

**Response:**
```json
{
  "answer": "Deep learning is a subset of machine learning...",
  "sources": [
    {
      "id": "1",
      "document": "deeplearning.pdf",
      "passage": "Deep learning models consist of multiple layers...",
      "score": 0.95,
      "page": 12
    }
  ]
}
```

### `GET /health`

Returns `{"status": "ok"}` — use for health checks.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **LLM** | Mistral AI (`mistral-small-2506`) |
| **Embeddings** | HuggingFace `all-MiniLM-L6-v2` (local) |
| **Vector Store** | ChromaDB |
| **RAG Framework** | LangChain |
| **Backend** | FastAPI + Uvicorn |
| **Frontend** | React + TypeScript + Vite |
| **Styling** | Tailwind CSS v4 + Framer Motion |
| **State** | Zustand |

---

## ⚙️ Configuration

| Variable | Description | Required |
|----------|-------------|----------|
| `MISTRAL_API_KEY` | Mistral AI API key | ✅ Yes |
| `HUGGINGFACEHUB_API_TOKEN` | HuggingFace token (for higher rate limits) | ❌ Optional |

---

## 🔒 Security

- `.env` is **git-ignored** — your API keys are never committed
- Use `.env.example` as a template for new deployments
- `chroma_db/` and `venv/` are excluded from the repository

---

## 📝 License

MIT License — feel free to use, modify and distribute.

---

## 🙏 Acknowledgements

- [LangChain](https://www.langchain.com/) — RAG pipeline framework
- [Mistral AI](https://mistral.ai/) — LLM provider
- [ChromaDB](https://www.trychroma.com/) — vector database
- [HuggingFace](https://huggingface.co/) — open-source embeddings
