import os
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEndpointEmbeddings
from langchain_core.documents import Document
from dotenv import load_dotenv

# Load .env from the correct location
load_dotenv(dotenv_path=r"D:\rag\venv\.env")

# Uses HuggingFace API - no local model loading, no RAM issues
embed = HuggingFaceEndpointEmbeddings(
    model="sentence-transformers/all-MiniLM-L6-v2"
)

docs = [
    Document(page_content="Python is widely used in Artificial Intelligence.", metadata={"source": "AI_book"}),
    Document(page_content="Pandas is used for data analysis in Python.", metadata={"source": "DataScience_book"}),
    Document(page_content="Neural networks are used in deep learning.", metadata={"source": "DL_book"}),
]

vectorstore = Chroma.from_documents(
    documents=docs,
    embedding=embed,
    persist_directory="chroma_db"
)

# Similarity search
result = vectorstore.similarity_search("what is used for data analysis?", k=2)
print("--- Similarity Search Results ---")
for r in result:
    print(r.page_content)
    print(r.metadata)

# Retriever
retriever = vectorstore.as_retriever()
retrieved_docs = retriever.invoke("Explain deep learning")
print("\n--- Retriever Results ---")
for d in retrieved_docs:
    print(d.page_content)
    print(d.metadata)