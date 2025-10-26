# Optional – use for semantic similarity instead of TF-IDF
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer("all-MiniLM-L6-v2")

def get_embedding_similarity(jd_text, resume_text):
    embeddings = model.encode([jd_text, resume_text])
    return cosine_similarity([embeddings[0]], [embeddings[1]])[0][0]
