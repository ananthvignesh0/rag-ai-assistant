from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter


data = PyPDFLoader(r"d:\rag\document\GRU.pdf")

docs = data.load()
splitter= RecursiveCharacterTextSplitter(
   chunk_size=1000,
    chunk_overlap=1
)
print(docs)
print(len(docs))
splitter_docs=splitter.split_documents(docs)
print(len(splitter_docs))
print(splitter_docs[0].page_content)