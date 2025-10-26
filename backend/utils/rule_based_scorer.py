def rule_based_adjustments(resume_text, base_score):
    score = base_score
    if len(resume_text.split()) < 150:
        score -= 10
    if "education" not in resume_text:
        score -= 5
    if "experience" not in resume_text:
        score -= 5
    if "skills" not in resume_text:
        score -= 5
    return max(0, min(score, 100))
