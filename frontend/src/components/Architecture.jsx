import React from "react";
import "./Architecture.css";

const architectureFlow = [
  { title: "👨‍🌾 Farmer (User)", desc: "Farmer uses AgriDoc in browser/mobile" },
  { title: "🌐 Web Interface (React UI)", desc: "Easy farmer-friendly UI dashboard" },
  { title: "⚙️ Backend API", desc: "FastAPI / Flask handles requests securely" },
  { title: "🤖 ML / DL Models", desc: "Crop recommendation + disease detection" },
  { title: "🗃️ Database", desc: "Stores datasets, mandi prices, schemes info" },
  { title: "✅ Results", desc: "Crop suggestion, weather, disease, price output" },
];

const modules = [
  {
    icon: "🌱",
    title: "Crop Recommendation",
    info: "Suggests best crop based on soil & climate (NPK, pH, rainfall).",
  },
  {
    icon: "⛅",
    title: "Weather Alert System",
    info: "Real-time weather forecasts + farming suitability indicator.",
  },
  {
    icon: "🦠",
    title: "Plant Disease Detection",
    info: "Upload leaf image → CNN model → disease + prevention tips.",
  },
  {
    icon: "🌾",
    title: "Rabi & Kharif Info",
    info: "Seasonal crop data with soil, fertilizer and rainfall requirements.",
  },
  {
    icon: "💰",
    title: "Mandi Price Analysis",
    info: "Live mandi price vs MSP + profit/loss status for farmers.",
  },
  {
    icon: "🏛️",
    title: "Government Schemes",
    info: "PM-KISAN, Fasal Bima, Soil Health Card, Subsidies and more.",
  },
  {
    icon: "📞",
    title: "Ask Agri Expert",
    info: "Helplines for e-NAM, PM-KUSUM, KCC, crop support etc.",
  },
];

const technologies = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { title: "Backend", items: ["Python", "FastAPI / Flask"] },
  { title: "Machine Learning", items: ["Scikit-learn", "TensorFlow / Keras"] },
  { title: "APIs & Data", items: ["Weather API", "Govt Mandi Price Data"] },
  { title: "Database", items: ["CSV / JSON", "MongoDB / MySQL (Optional)"] },
];

export default function Architecture() {
  return (
    <div className="arch-page">
      {/* Header */}
      <div className="arch-hero">
        <div className="arch-hero-overlay" />
        <div className="arch-hero-content">
          <h1 className="arch-title">AgriDoc System Architecture</h1>
          <p className="arch-subtitle">
            Smart Farming Assistant using AI & Data Analytics 🌾🤖
          </p>

          <div className="arch-tags">
            <span className="tag">AI Crop Recommendation</span>
            <span className="tag">Disease Detection</span>
            <span className="tag">Weather + Mandi</span>
            <span className="tag">Govt Schemes</span>
          </div>
        </div>
      </div>

      {/* Architecture Flow */}
      <section className="arch-section">
        <h2 className="section-title">📌 Flow Architecture</h2>
        <p className="section-desc">
          User → Web Interface → Backend APIs → ML/DL Models → Database → Output
        </p>

        <div className="flow-wrap">
          {architectureFlow.map((step, index) => (
            <div key={index} className="flow-card fadeUp">
              <div className="flow-index">{index + 1}</div>
              <h3 className="flow-title">{step.title}</h3>
              <p className="flow-desc">{step.desc}</p>

              {index !== architectureFlow.length - 1 && (
                <div className="flow-line">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="arch-section">
        <h2 className="section-title">🧩 Main Modules</h2>
        <p className="section-desc">
          AgriDoc integrates all farmer services in a single platform.
        </p>

        <div className="module-grid">
          {modules.map((m, idx) => (
            <div key={idx} className="module-card popIn">
              <div className="module-icon">{m.icon}</div>
              <h3 className="module-title">{m.title}</h3>
              <p className="module-info">{m.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="arch-section">
        <h2 className="section-title">⚡ Technologies Used</h2>
        <p className="section-desc">
          Modern tech stack to support AI-based smart farming decisions.
        </p>

        <div className="tech-grid">
          {technologies.map((t, idx) => (
            <div key={idx} className="tech-card slideIn">
              <h3 className="tech-title">{t.title}</h3>
              <ul className="tech-list">
                {t.items.map((item, i) => (
                  <li key={i}>✅ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <div className="arch-footer-note">
        <p>
          ✅ AgriDoc improves productivity, reduces loss & helps farmers with
          data-driven decisions.
        </p>
      </div>
    </div>
  );
}
