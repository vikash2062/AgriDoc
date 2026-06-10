import React, { useState } from "react";
import "./DiseaseDetection.css";

function DiseaseDetection({ lang = "hi" }) {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) {
      alert(lang === "hi" ? "पत्ते की फोटो चुनें" : "Please select leaf image");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      alert("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="disease-page">
      {/* HEADER */}
      <header className="disease-header">
        <h1>🍃 Kisan AI – Plant Disease Detection</h1>
        <p>
          {lang === "hi"
            ? "पत्ते की फोटो अपलोड करें और रोग की जानकारी पाएं"
            : "Upload leaf image and get disease details"}
        </p>
      </header>

      {/* MAIN GRID */}
      <div className="disease-grid">
        {/* UPLOAD CARD */}
        <div className="disease-card">
          <h2>📷 {lang === "hi" ? "पत्ते की फोटो" : "Leaf Image"}</h2>

          <label className="upload-box">
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />

            {!image ? (
              <div className="upload-placeholder">
                <div className="upload-icon">🌿</div>
                <p className="upload-title">
                  {lang === "hi"
                    ? "यहां क्लिक करें या फोटो चुनें"
                    : "Click or choose leaf image"}
                </p>
                <span className="upload-sub">
                  JPG / PNG (Max 5MB)
                </span>
              </div>
            ) : (
              <div className="preview-wrapper">
                <img
                  src={URL.createObjectURL(image)}
                  alt="Leaf Preview"
                  className="preview-img"
                />
                <p className="change-text">
                  {lang === "hi"
                    ? "फोटो बदलें"
                    : "Change image"}
                </p>
              </div>
            )}
          </label>

          <button
            className="detect-btn"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading
              ? lang === "hi"
                ? "जांच हो रही है..."
                : "Analyzing..."
              : lang === "hi"
              ? "रोग जांचें"
              : "Detect Disease"}
          </button>
        </div>

        {/* RESULT CARD */}
        <div className="disease-card">
          <h2>🧪 {lang === "hi" ? "परिणाम" : "Result"}</h2>

          {!result ? (
            <p className="empty-text">
              {lang === "hi"
                ? "परिणाम यहां दिखाई देगा"
                : "Result will appear here"}
            </p>
          ) : (
            <div className="result-content">
              <h3>🦠 {result.disease}</h3>

              <p>
                <b>{lang === "hi" ? "प्रकार" : "Type"}:</b>{" "}
                {lang === "hi" ? result.rog_type_hi : result.rog_type_en}
              </p>

              <p>📊 Confidence: {result.confidence}%</p>

              <p>
                💊 <b>{lang === "hi" ? "उपचार" : "Treatment"}:</b>{" "}
                {result[`treatment_${lang}`]}
              </p>

              <p>
                🛡️ <b>{lang === "hi" ? "बचाव" : "Prevention"}:</b>{" "}
                {result[`prevention_${lang}`]}
              </p>

              <p>
                📖 <b>{lang === "hi" ? "विवरण" : "Description"}:</b>{" "}
                {result[`description_${lang}`]}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DiseaseDetection;
