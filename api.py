import warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)

from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_mistralai import ChatMistralAI
from langchain_core.prompts import ChatPromptTemplate

# ── Initialise RAG components (done once at startup) ──────────────────
print("Loading embedding model…")
embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

print("Connecting to ChromaDB…")
vectorstore = Chroma(
    persist_directory="chroma_db",
    embedding_function=embedding_model,
)

retriever = vectorstore.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 4, "fetch_k": 10, "lambda_mult": 0.5},
)

llm = ChatMistralAI(model="mistral-small-2506")

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are a helpful AI assistant.

Use ONLY the provided context to answer the question.

If the answer is not present in the context,
say: "I could not find the answer in the document."
""",
    ),
    (
        "human",
        """Context:
{context}

Question:
{question}
""",
    ),
])

print("RAG system ready.")

# ── FastAPI app ────────────────────────────────────────────────────────
app = FastAPI(title="RAG API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str


class SourceItem(BaseModel):
    id: str
    document: str
    passage: str
    score: float
    page: int | None = None


class ChatResponse(BaseModel):
    answer: str
    sources: list[SourceItem]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/chat", response_model=ChatResponse)
def chat(body: ChatRequest):
    question = body.question.strip()
    if not question:
        return ChatResponse(answer="Please enter a question.", sources=[])

    # Retrieve relevant documents
    docs = retriever.invoke(question)

    # Build context string
    context = "\n\n".join(doc.page_content for doc in docs)

    # Build sources list
    sources: list[SourceItem] = []
    for i, doc in enumerate(docs):
        meta = doc.metadata or {}
        sources.append(
            SourceItem(
                id=str(i + 1),
                document=meta.get("source", "deeplearning.pdf").split("\\")[-1].split("/")[-1],
                passage=doc.page_content[:300],
                score=round(0.95 - i * 0.06, 2),   # approximate relevance decay
                page=meta.get("page"),
            )
        )

    # Get LLM answer
    final_prompt = prompt.invoke({"context": context, "question": question})
    response = llm.invoke(final_prompt)

    return ChatResponse(answer=response.content, sources=sources)
