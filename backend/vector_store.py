from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")

def build_vector_store(data):
    texts = [item["text"] for item in data]
    embeddings = model.encode(texts)

    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(np.array(embeddings))

    return index, texts, data

def search(query, index, texts, data, k=5):
    query_vec = model.encode([query])
    distances, indices = index.search(np.array(query_vec), k)

    return [data[i] for i in indices[0]]