from langchain_community.retrievers import ArxivRetriever
import arxiv
import sys

# Fix Unicode printing issues on Windows terminal
if sys.platform == 'win32' and hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

# Monkey-patch arxiv to support langchain-community
if not hasattr(arxiv.Search, 'results'):
    arxiv.Search.results = lambda self: arxiv.Client().results(self)

# create the retriever
retriever = ArxivRetriever(
    load_max_docs=2,      # number of papers to retrieve
    load_all_available_meta=True
)

# query arxiv
docs = retriever.invoke("large language models")

# print results
for i, doc in enumerate(docs):
    print(f"\nResult {i+1}")
    print("Title:", doc.metadata.get("Title"))
    print("Authors:", doc.metadata.get("Authors"))
    print("Summary:", doc.page_content[:500])  