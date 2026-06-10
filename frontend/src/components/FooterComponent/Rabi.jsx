import "./Rabi.css";




const rabiCrops = [
  {
    name_en: "Wheat",
    name_hi: "गेहूं",
    rainfall: "50–75 cm",
    soil: "Well-drained loamy soil",
    season: "October – April",
    fertilizer: "NPK (120:60:40)",
    image: "/Rabi/wheat.jpeg",
  },
  {
    name_en: "Mustard",
    name_hi: "सरसों",
    rainfall: "25–40 cm",
    soil: "Alluvial & loamy soil",
    season: "October – March",
    fertilizer: "NPK (80:40:40)",
    image: "/Rabi/mustard.jpeg",
  },
  {
    name_en: "Gram (Chickpea)",
    name_hi: "चना",
    rainfall: "30–50 cm",
    soil: "Sandy loam soil",
    season: "October – March",
    fertilizer: "NPK (20:40:0)",
    image: "/Rabi/gram.jpeg",
  },
  {
    name_en: "Barley",
    name_hi: "जौ",
    rainfall: "40–60 cm",
    soil: "Light loamy soil",
    season: "October – April",
    fertilizer: "NPK (60:30:30)",
    image: "/Rabi/barley.jpeg",
  },
  {
    name_en: "Peas",
    name_hi: "मटर",
    rainfall: "40–60 cm",
    soil: "Loamy soil",
    season: "October – February",
    fertilizer: "NPK (25:50:50)",
    image: "/Rabi/peas.jpeg",
  },
];

const Rabi = ({ language }) => {
  return (
    <div className="rabi-page">
      {/* HEADER */}
      <header className="rabi-header">
        <h1>
          {language === "en"
            ? "Rabi Crops Information"
            : "रबी फसलों की जानकारी"}
        </h1>
        <p>
          {language === "en"
            ? "Crops grown during winter season with low rainfall"
            : "सर्दियों में उगाई जाने वाली प्रमुख फसलें"}
        </p>
      </header>

      {/* SEASON INFO */}
      <section className="rabi-info">
        <h2>{language === "en" ? "Rabi Season" : "रबी मौसम"}</h2>
        <ul>
          <li>❄️ {language === "en" ? "Winter season crops" : "सर्दी की फसलें"}</li>
          <li>📅 {language === "en" ? "Sowing: Oct–Nov" : "बुवाई: अक्टूबर–नवंबर"}</li>
          <li>🌾 {language === "en" ? "Harvest: March–April" : "कटाई: मार्च–अप्रैल"}</li>
          <li>🌡️ {language === "en" ? "Temperature: 10–25°C" : "तापमान: 10–25°C"}</li>
        </ul>
      </section>

      {/* CROPS GRID */}
      <section className="rabi-grid">
        {rabiCrops.map((crop, index) => (
          <div className="crop-card" key={index}>
            <img src={crop.image} alt={crop.name_en} />
            <h3>{language === "en" ? crop.name_en : crop.name_hi}</h3>
            <p>🌧️ Rainfall: {crop.rainfall}</p>
            <p>🌱 Soil: {crop.soil}</p>
            <p>📅 Season: {crop.season}</p>
            <p>🧪 Fertilizer: {crop.fertilizer}</p>
          </div>
        ))}
      </section>

      {/* FARMING PRACTICES */}
      <section className="rabi-features">
        <h2>
          {language === "en"
            ? "Important Farming Practices"
            : "महत्वपूर्ण कृषि तकनीक"}
        </h2>

        <div className="features-grid">
          <div className="feature-box">🚿 Irrigation Management</div>
          <div className="feature-box">🦠 Disease & Pest Control</div>
          <div className="feature-box">📊 Soil Testing (NPK)</div>
          <div className="feature-box">🌦️ Weather Forecasting</div>
          <div className="feature-box">📱 Digital Farming Tools</div>
          <div className="feature-box">🏛️ Govt Schemes (PMFBY, PM-KISAN)</div>
        </div>
      </section>
    </div>
  );
};

export default Rabi;
