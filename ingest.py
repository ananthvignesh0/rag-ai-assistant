"""
Ingest deeplearning.pdf into ChromaDB using the same local
HuggingFaceEmbeddings model that api.py uses at query time.
"""
import warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)

from dotenv import load_dotenv
load_dotenv()

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
import shutil, os

PDF_PATH   = r"d:\rag\document\deeplearning.pdf"
CHROMA_DIR = r"d:\rag\chroma_db"
MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

# 1. Wipe old (mis-matched) database
print("Clearing old ChromaDB…")
if os.path.exists(CHROMA_DIR):
    shutil.rmtree(CHROMA_DIR)
os.makedirs(CHROMA_DIR)

# 2. Load PDF
print(f"Loading {PDF_PATH} …")
loader = PyPDFLoader(PDF_PATH)
docs   = loader.load()
print(f"  Loaded {len(docs)} pages.")

# 3. Split into chunks
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
)
chunks = splitter.split_documents(docs)
print(f"  Split into {len(chunks)} chunks.")

# 4. Embed & store with the SAME model used in api.py
print(f"Loading embedding model '{MODEL_NAME}'…")
embedding_model = HuggingFaceEmbeddings(model_name=MODEL_NAME)

print("Embedding chunks and storing in ChromaDB (this may take a few minutes)…")
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embedding_model,
    persist_directory=CHROMA_DIR,
)

print(f"\n✅ Done! {len(chunks)} chunks stored in '{CHROMA_DIR}'.")
