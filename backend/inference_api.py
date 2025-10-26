import pickle
import os
from utils.text_cleaner import clean_text
from utils.features_and_parsing import extract_features
from utils.rule_based_scorer import rule_based_adjustments
from utils.rag_feedback import get_rag_feedback

# Paths to your pre-trained models
MODEL_PATH = os.path.join("models", "ats_model.pkl")
VECTORIZER_PATH = os.path.join("models", "vectorizer.pkl")

# Load the trained RandomForest model
with open(MODEL_PATH, "rb") as f:
    ats_model = pickle.load(f)

# Load the trained TF-IDF vectorizer
with open(VECTORIZER_PATH, "rb") as f:
    vectorizer = pickle.load(f)

def get_ats_score(jd_text: str, resume_text: str):
    """
    Compute ATS score and generate RAG feedback.
    Returns a dictionary with score and feedback list.
    """

    # Clean text
    jd_clean = clean_text(jd_text)
    resume_clean = clean_text(resume_text)

    # Extract features (2 features to match trained model)
    features = extract_features(jd_clean, resume_clean, vectorizer)
    print("Features:", features)

    # Ensure features length matches model expectation
    if len(features) != ats_model.n_features_in_:
        raise ValueError(
            f"Feature mismatch: model expects {ats_model.n_features_in_} features, "
            f"but got {len(features)} features from extract_features."
        )
    
    print("Model n_features_in_:", ats_model.n_features_in_)


    # Predict raw ATS score
    raw_score = ats_model.predict([features])[0]

    # Apply rule-based adjustments
    adjusted_score = rule_based_adjustments(resume_clean, raw_score)

    print("raw_score:", raw_score)
    print("Adjusted score after rules:", adjusted_score)
    # Generate RAG feedback
    feedback = get_rag_feedback(jd_clean, resume_clean)

    return {
        "ats_score": round(adjusted_score, 2),
        "feedback": feedback
    }
