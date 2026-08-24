from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.documents import Document

docs = [
    Document(page_content="Python is widely used in Artificial Intelligence.", metadata={"source": "AI_book"}),
    Document(page_content="Pandas is used for data analysis in Python.", metadata={"source": "DataScience_book"}),
    Document(page_content="Neural networks are used in deep learning.", metadata={"source": "DL_book"})
]

embed = HuggingFaceEmbeddings()

print("Creating vectorstore...")
vectorstore = Chroma.from_documents(documents=docs, embedding=embed, persist_directory="chroma_db")
print("Vectorstore created.")
    
result=vectorstore.similarity_search("what is used for data analytics",k=2)
print("Result:", result)
for r in result:
    print(r)
