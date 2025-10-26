import React, { useState } from "react";
import axios from "axios";

function App() {
  const [jdText, setJdText] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0] || null);
  };

  const handleSubmit = async () => {
    if (!jdText || !resumeFile) {
      setError("Please provide both job description and resume file.");
      return;
    }
    setError("");
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("jd_text", jdText);
      formData.append("resume", resumeFile);

      const response = await axios.post(
        "http://127.0.0.1:5000/api/ats_score",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch ATS score.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    setJdText("");
    setResumeFile(null);
    setResult(null);
    setError("");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        :root {
          --neon-green: #22c55e;
          --dark-bg: #000;
          --primary-text: #e5e7eb;
          --secondary-text: #9ca3af;
          --card-bg: #111827;
          --error-text: #fca5a5;
          --error-bg: rgba(239, 68, 68, 0.2);
          --error-border: #ef4444;
        }

        body {
          font-family: 'Poppins', sans-serif;
          background-color: var(--dark-bg);
          color: var(--primary-text);
          margin: 0;
        }

        .container {
          max-width: 80rem; 
          margin-left: auto;
          margin-right: auto;
          padding: 1rem;
        }

        .main-title {
          text-align: center;
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--neon-green);
          margin-bottom: 0.5rem;
          text-shadow: 0 0 10px rgba(34, 197, 94, 0.7);
        }

        .subtitle {
          text-align: center;
          color: var(--secondary-text);
          margin-bottom: 2rem;
        }

        .card {
          background-color: var(--card-bg);
          padding: 1.5rem;
          border: 1px solid rgba(34, 197, 94, 0.3);
          margin-bottom: 1.5rem;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
        }

        .card-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--neon-green);
          margin-bottom: 1rem;
        }

        textarea {
          width: 95%;
          min-height: 120px;
          padding: 0.75rem;
          background-color: #1f2937;
          border: 1px solid #4b5563;
          border-radius: 0.5rem;
          color: var(--primary-text);
          resize: vertical;
        }

        textarea:focus {
          outline: none;
          border-color: var(--neon-green);
          box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.4);
        }

        .btn {
          display: inline-block;
          padding: 0.75rem 2rem;
          font-weight: 700;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background-color: var(--neon-green);
          color: var(--dark-bg);
        }

        .btn-primary:hover {
          background-color: #16a34a;
        }

        .btn-secondary {
          margin-left: 1rem;
          background-color: transparent;
          border: 1px solid var(--neon-green);
          color: var(--neon-green);
        }

        .btn-secondary:hover {
          background-color: var(--neon-green);
          color: var(--dark-bg);
        }

        .error-alert {
          background-color: var(--error-bg);
          border: 1px solid var(--error-border);
          color: var(--error-text);
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .result-box {
          margin-top: 1.5rem;
          background-color: #1f2937;
          padding: 1.5rem;
          border-radius: 0.5rem;
          border: 1px solid rgba(34, 197, 94, 0.3);
        }

        .score {
          font-size: 1.5rem;
          color: var(--neon-green);
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .feedback {
          color: #d1d5db;
          white-space: pre-wrap;
          line-height: 1.6;
        }

        /* Resume upload specific */
        .dropzone-container {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .dropzone-label {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 12rem;
          background-color: rgba(31, 41, 55, 0.5);
          border-radius: 0.5rem;
          border: 2px dashed #4b5563;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        .dropzone-label:hover {
          background-color: #1f2937;
        }
        .dropzone-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding-top: 1.25rem;
          padding-bottom: 1.5rem;
        }
        .dropzone-icon {
          width: 2.5rem;
          height: 2.5rem;
          margin-bottom: 0.75rem;
          color: #6b7280;
        }
        .dropzone-text-main {
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: #9ca3af;
        }
        .dropzone-text-main span {
          color: var(--neon-green);
          font-weight: 600;
        }
        .dropzone-text-sub {
          font-size: 0.75rem;
          color: #6b7280;
        }
        .hidden-input {
          display: none;
        }
        .file-list-container {
          margin-top: 1rem;
        }
        .file-list-title {
          font-weight: 600;
          color: var(--primary-text);
        }
        .file-list {
          margin-top: 0.5rem;
          list-style-type: disc;
          list-style-position: inside;
          color: var(--neon-green);
        }
        .file-list-item {
          color: var(--primary-text);
          margin-left: 0.5rem;
        }
        .feedback ul {
          padding-left: 1.25rem;
          margin-top: 0.5rem;
        }

        .feedback li {
          margin-bottom: 0.75rem;
          color: var(--primary-text);
          line-height: 1.6;
        }
      `}</style>

      <div className="container">
        <h1 className="main-title">ATS Score Checker</h1>
        <p className="subtitle">Analyze your resume against a job description with AI-powered feedback</p>

        {error && <div className="error-alert">{error}</div>}

        <div className="card">
          <h2 className="card-title">1. Job Description</h2>
          <textarea
            placeholder="Paste the job description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
          />
        </div>

        <div className="card">
  <h2 className="card-title">2. Upload Resume</h2>

  <div
    className="dropzone-container"
    onDragOver={(e) => e.preventDefault()}
    onDrop={(e) => {
      e.preventDefault();
      if (e.dataTransfer.files.length > 0) {
        setResumeFile(e.dataTransfer.files[0]);
      }
    }}
  >
    <label htmlFor="resumeUpload" className="dropzone-label">
      <div className="dropzone-content">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="dropzone-icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
        <p className="dropzone-text-main">
          Drag and drop your resume here, or <span>browse</span>
        </p>
        <p className="dropzone-text-sub">Supports PDF, DOCX, and TXT</p>
      </div>
      <input
        id="resumeUpload"
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleFileChange}
        className="hidden-input"
      />
    </label>
  </div>

  {resumeFile && (
    <div className="file-list-container">
      <h3 className="file-list-title">Selected file:</h3>
      <ul className="file-list">
        <li className="file-list-item">{resumeFile.name}</li>
      </ul>
    </div>
  )}
</div>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Checking..." : "Check ATS Score"}
          </button>
          {(jdText || resumeFile) && (
            <button className="btn btn-secondary" onClick={clearAll}>Clear</button>
          )}
        </div>

      {result && (
        <div className="result-box">
          <div className="score">ATS Score: {result.ats_score ?? "N/A"}%</div>
          
          {result.feedback && (
            <div className="feedback">
              <p>Here are some actionable feedback points to improve your resume:</p>
              <ul>
                {result.feedback
                  .split('\n')             // split by newlines
                  .filter(line => line.trim())  // remove empty lines
                  .map((line, idx) => (
                    <li key={idx}>➤ {line.replace(/^\*+\s*/, '')}</li> // remove leading stars if any
                  ))}
              </ul>
            </div>
          )}
        </div>
      )}

      </div>
    </>
  );
}

export default App;
