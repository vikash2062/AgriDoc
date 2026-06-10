import React, { useState } from "react";

/* ================= LANGUAGE TEXT ================= */
const TEXT = {
  en: {
    title: "Government Schemes",
    subtitle: "Farmer Welfare & Subsidy Programs",
    eligibility: "Eligibility Check",
    view: "View Details",
    powered: "Powered by AgriDoc",
  },
  hi: {
    title: "सरकारी योजनाएँ",
    subtitle: "किसान कल्याण एवं सब्सिडी योजनाएँ",
    eligibility: "पात्रता जांच",
    view: "विवरण देखें",
    powered: "AgriDoc द्वारा संचालित",
  },
};

/* ================= SCHEMES DATA ================= */
const SCHEMES = [
  {
    id: 1,
    en: "PM-KISAN Samman Nidhi",
    hi: "प्रधानमंत्री किसान सम्मान निधि",
    benefit: "₹6000 / year",
    icon: "💰",
    link: "https://pmkisan.gov.in",
  },
  {
    id: 2,
    en: "PM Fasal Bima Yojana",
    hi: "प्रधानमंत्री फसल बीमा योजना",
    benefit: "Crop Insurance",
    icon: "🌾",
    link: "https://pmfby.gov.in",
  },
  {
    id: 3,
    en: "Soil Health Card",
    hi: "मृदा स्वास्थ्य कार्ड",
    benefit: "Free Soil Test",
    icon: "🧪",
    link: "https://soilhealth.dac.gov.in",
  },
  {
    id: 4,
    en: "Kisan Credit Card",
    hi: "किसान क्रेडिट कार्ड",
    benefit: "Low Interest Loan",
    icon: "💳",
    link: "https://www.myscheme.gov.in/schemes/kcc",
  },
  {
    id: 5,
    en: "PM Krishi Sinchai Yojana",
    hi: "प्रधानमंत्री कृषि सिंचाई योजना",
    benefit: "Irrigation Support",
    icon: "💧",
    link: "https://pmksy.gov.in",
  },
  {
    id: 6,
    en: "Seed Subsidy Scheme",
    hi: "बीज सब्सिडी योजना",
    benefit: "Subsidized Seeds",
    icon: "🌱",
    link: "https://seednet.gov.in",
  },
  {
    id: 7,
    en: "Farm Machinery Subsidy",
    hi: "कृषि यंत्र सब्सिडी",
    benefit: "Machinery Discount",
    icon: "🚜",
    link: "https://agrimachinery.nic.in",
  },
  {
    id: 8,
    en: "Organic Farming Scheme",
    hi: "जैविक खेती योजना",
    benefit: "Organic Incentive",
    icon: "🍀",
    link: "https://organicagriculture.dac.gov.in",
  },
];


/* ================= COMPONENT ================= */
const GovtSchemes = ({ language = "en" }) => {
  const t = TEXT[language];
  const [active, setActive] = useState(null);

  return (
    <div style={page}>
      <div style={card}>
        {/* HEADER */}
        <div style={header}>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        {/* GRID */}
        <div style={grid}>
          {SCHEMES.map((s) => (
            <div key={s.id} style={schemeCard}>
              <div style={icon}>{s.icon}</div>
              <h4>{language === "en" ? s.en : s.hi}</h4>
              <p style={benefit}>{s.benefit}</p>

              <button style={btn} onClick={() => window.open(s.link, "_blank")}>
                Official Website
              </button>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {active && (
          <div style={modalBg} onClick={() => setActive(null)}>
            <div style={modal} onClick={(e) => e.stopPropagation()}>
              <h3>{t.eligibility}</h3>
              <p>{active}</p>
              <button style={btn} onClick={() => setActive(null)}>
                OK
              </button>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div style={footer}>{t.powered}</div>
      </div>
    </div>
  );
};

export default GovtSchemes;

/* ================= STYLES ================= */
const page = {
  minHeight: "100vh",
  marginTop: 50,
  padding: 20,
  background: "linear-gradient(180deg, #eafff2, #ffffff)",
};

const card = {
  maxWidth: 1200,
  margin: "auto",
  background: "linear-gradient(180deg, #eafff2, #ffffff)",
  borderRadius: 20,
  padding: 24,
};

const header = {
  textAlign: "center",
  marginBottom: 20,
  color: "#14532d",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: 18,
};

const schemeCard = {
  background: "#f7faf7",
  padding: 16,
  borderRadius: 16,
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const icon = {
  fontSize: 36,
  marginBottom: 8,
};

const benefit = {
  fontWeight: "bold",
  color: "#166534",
};

const btn = {
  marginTop: 10,
  padding: "8px 16px",
  borderRadius: 999,
  border: "none",
  background: "#16a34a",
  color: "#fff",
  cursor: "pointer",
};

const footer = {
  marginTop: 20,
  textAlign: "center",
  fontWeight: "bold",
  color: "#166534",
};

/* MODAL */
const modalBg = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = {
  background: "#fff",
  padding: 20,
  borderRadius: 16,
  width: "90%",
  maxWidth: 400,
  textAlign: "center",
};
