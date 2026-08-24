#loadpdf
#split into chunks
#get embeddings
#store into chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_mistralai import ChatMistralAI
from langchain_huggingface import HuggingFaceEndpointEmbeddings
from langchain_community.vectorstores import Chroma


from dotenv import load_dotenv
load_dotenv()

data = PyPDFLoader(r"d:\rag\document\\deeplearning.pdf")
docs = data.load()

splitter=RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
chunks=splitter.split_documents(docs)
print(len(chunks))

emb=HuggingFaceEndpointEmbeddings(
    model="sentence-transformers/all-MiniLM-L6-v2"
)
vectorstore=Chroma.from_documents(
    documents=chunks,
    embedding=emb,
    persist_directory="chroma_db"
    
)