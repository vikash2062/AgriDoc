import React from "react";

/* ================= LANGUAGE TEXT ================= */
const TEXT = {
  en: {
    title: "Ask Agri Expert",
    subtitle: "Government Agriculture Support & Helplines",
    call: "Call Now",
    visit: "Visit Website",
    powered: "Powered by AgriDoc",
  },
  hi: {
    title: "कृषि विशेषज्ञ से पूछें",
    subtitle: "सरकारी कृषि सहायता और हेल्पलाइन",
    call: "कॉल करें",
    visit: "वेबसाइट देखें",
    powered: "AgriDoc द्वारा संचालित",
  },
};

/* ================= HELPLINE DATA ================= */
const HELPLINES = [
  {
    id: 1,
    nameEn: "Kisan Call Center",
    nameHi: "किसान कॉल सेंटर",
    phone: "1800-180-1551",
    descEn: "24x7 farmer advisory service",
    descHi: "24x7 किसान सलाह सेवा",
    website: "https://agricoop.gov.in",
    icon: "📞",
  },
  {
    id: 2,
    nameEn: "PM Fasal Bima Helpline",
    nameHi: "प्रधानमंत्री फसल बीमा हेल्पलाइन",
    phone: "14447",
    descEn: "Crop insurance related support",
    descHi: "फसल बीमा से जुड़ी सहायता",
    website: "https://pmfby.gov.in",
    icon: "🌾",
  },
  {
    id: 3,
    nameEn: "Soil Health Card Support",
    nameHi: "मृदा स्वास्थ्य कार्ड सहायता",
    phone: "011-24305591",
    descEn: "Soil testing & nutrient advice",
    descHi: "मिट्टी परीक्षण और पोषक सलाह",
    website: "https://soilhealth.dac.gov.in",
    icon: "🧪",
  },
  {
    id: 4,
    nameEn: "e-NAM Support",
    nameHi: "ई-नाम सहायता",
    phone: "1800-270-0224",
    descEn: "Online mandi & market prices",
    descHi: "ऑनलाइन मंडी और बाजार मूल्य",
    website: "https://www.enam.gov.in",
    icon: "🏪",
  },
  {
    id: 5,
    nameEn: "PM-KUSUM Helpline",
    nameHi: "प्रधानमंत्री कुसुम हेल्पलाइन",
    phone: "1800-180-3333",
    descEn: "Solar pump & energy support",
    descHi: "सोलर पंप और ऊर्जा सहायता",
    website: "https://pmkusum.mnre.gov.in",
    icon: "☀️",
  },
];

/* ================= COMPONENT ================= */
const AskAgriExpert = ({ language = "en" }) => {
  const t = TEXT[language];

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
          {HELPLINES.map((h) => (
            <div key={h.id} style={helpCard}>
              <div style={icon}>{h.icon}</div>

              <h4>{language === "en" ? h.nameEn : h.nameHi}</h4>
              <p style={desc}>
                {language === "en" ? h.descEn : h.descHi}
              </p>

              <p style={phone}>📱 {h.phone}</p>

              <div style={btnRow}>
                <a href={`tel:${h.phone}`} style={btn}>
                  {t.call}
                </a>

                <a
                  href={h.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={btnOutline}
                >
                  {t.visit}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
      
      </div>
    </div>
  );
};

export default AskAgriExpert;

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
  marginBottom: 24,
  color: "#14532d",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
  gap: 18,
};

const helpCard = {
  background: "#f7faf7",
  padding: 18,
  borderRadius: 16,
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const icon = {
  fontSize: 36,
  marginBottom: 6,
};

const desc = {
  fontSize: 14,
  marginBottom: 8,
};

const phone = {
  fontWeight: "bold",
  color: "#14532d",
  marginBottom: 10,
};

const btnRow = {
  display: "flex",
  gap: 10,
  justifyContent: "center",
  flexWrap: "wrap",
};

const btn = {
  padding: "8px 16px",
  borderRadius: 999,
  background: "#16a34a",
  color: "#fff",
  textDecoration: "none",
};

const btnOutline = {
  padding: "8px 16px",
  borderRadius: 999,
  border: "2px solid #16a34a",
  color: "#14532d",
  textDecoration: "none",
};

// const footer = {
//   marginTop: 24,
//   textAlign: "center",
//   fontWeight: "bold",
//   color: "#166534",
// };
