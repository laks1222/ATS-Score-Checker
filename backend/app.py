from flask import Flask, request, jsonify
from inference_api import get_ats_score
from PyPDF2 import PdfReader
from docx import Document
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from frontend

@app.route("/api/ats_score", methods=["POST"])
def ats_score():
    try:
        # Get job description text from form
        jd_text = request.form.get("jd_text")
        resume_file = request.files.get("resume")  # Single file upload

        if not jd_text:
            return jsonify({"error": "Job description missing"}), 400
        if not resume_file:
            return jsonify({"error": "Resume file missing"}), 400

        # Extract text from resume file
        filename = resume_file.filename.lower()
        resume_text = ""

        if filename.endswith(".pdf"):
            pdf_reader = PdfReader(resume_file)
            resume_text = "".join([page.extract_text() or "" for page in pdf_reader.pages])

        elif filename.endswith(".docx"):
            doc = Document(resume_file)
            resume_text = "\n".join([para.text for para in doc.paragraphs])

        elif filename.endswith(".txt"):
            resume_text = resume_file.read().decode("utf-8", errors="ignore")

        else:
            return jsonify({"error": "Unsupported file format"}), 400

        if not resume_text.strip():
            return jsonify({"error": "Resume file is empty"}), 400

        # Call ATS scoring function
        result = get_ats_score(jd_text, resume_text)
        print("DEBUG RESULT:",result)
        return jsonify({
            "filename": filename,
            "ats_score": result.get("ats_score"),
            "feedback": result.get("feedback")
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
