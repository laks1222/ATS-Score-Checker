from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

def extract_features(jd_text, resume_text, vectorizer):
    texts = [jd_text, resume_text]
    tfidf = vectorizer.transform(texts)
    print("DEBUG: TF-IDF JD vector sum:", tfidf[0].sum())
    print("DEBUG: TF-IDF Resume vector sum:", tfidf[1].sum())

    similarity = cosine_similarity(tfidf[0:1], tfidf[1:2])[0][0]
    length_ratio = len(resume_text.split()) / max(len(jd_text.split()), 1)

    print("DEBUG: similarity:", similarity, "length_ratio:", length_ratio)
    return [similarity, length_ratio]

