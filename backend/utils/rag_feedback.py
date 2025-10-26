import google.generativeai as genai

# 🔐 Directly set your Gemini API key here
GEMINI_API_KEY = "AIzaSyCIrCYD8iUJ_axlqdwHmi5Ug9Z8WBgsAnA"

# Configure Gemini with your API key
genai.configure(api_key=GEMINI_API_KEY)


def get_rag_feedback(jd_text, resume_text):
    """
    Uses Google's Gemini API to provide intelligent feedback 
    comparing the resume against the job description.
    """

    prompt = f"""
    You are an expert ATS reviewer.
    Compare the following resume with the job description and give 3–5 
    actionable feedback points on how to improve the resume for better ATS matching.
    (i dont need "here are your 3-5 points" kinda stuff).
    
    Job Description:
    {jd_text}

    Resume:
    {resume_text}

    Return clear and concise bullet points.
    """

    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)
        return response.text.strip()

    except Exception as e:
        return f"⚠️ Gemini API Error: {str(e)}"
