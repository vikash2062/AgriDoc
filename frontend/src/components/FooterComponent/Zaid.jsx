import React from "react";
import "./Zaid.css";

// ✅ Import crop images (LOCAL)
import watermelonImg from "../../assets/Zaid/watermelon.jpeg";
import cucumberImg from "../../assets/Zaid/cucumber.jpeg";
import muskmelonImg from "../../assets/Zaid/muskmelon.jpeg";
import pumpkinImg from "../../assets/Zaid/pumpkin.jpeg";
import summerMoongImg from "../../assets/Zaid/summermoong.jpeg";

const zaidCrops = [
  {
    name_en: "Watermelon",
    name_hi: "तरबूज",
    rainfall: "20–50 cm",
    soil: "Sandy loam soil",
    season: "March – June",
    fertilizer: "NPK (60:40:40)",
    duration: "80–100 days",
    image: watermelonImg,
  },
  {
    name_en: "Cucumber",
    name_hi: "खीरा",
    rainfall: "20–40 cm",
    soil: "Well-drained loamy soil",
    season: "March – June",
    fertilizer: "NPK (50:30:30)",
    duration: "45–70 days",
    image: cucumberImg,
  },
  {
    name_en: "Muskmelon",
    name_hi: "खरबूजा",
    rainfall: "20–40 cm",
    soil: "Sandy loam soil",
    season: "March – June",
    fertilizer: "NPK (60:40:40)",
    duration: "90–110 days",
    image: muskmelonImg,
  },
  {
    name_en: "Pumpkin",
    name_hi: "कद्दू",
    rainfall: "25–50 cm",
    soil: "Loamy soil",
    season: "March – June",
    fertilizer: "NPK (60:40:40)",
    duration: "90–120 days",
    image: pumpkinImg,
  },
  {
    name_en: "Summer Moong",
    name_hi: "ग्रीष्म मूंग",
    rainfall: "15–30 cm",
    soil: "Sandy loam soil",
    season: "March – May",
    fertilizer: "DAP + Potash",
    duration: "60–70 days",
    image: summerMoongImg,
  },
];

const Zaid = ({ language = "en" }) => {
  return (
    <div className="zaid-page">
      {/* HEADER */}
      <header className="zaid-header">
        <h1>{language === "en" ? "☀️ Zaid Crops Information" : "☀️ जायद फसलों की जानकारी"}</h1>
        <p>
          {language === "en"
            ? "Crops grown in summer season with irrigation support"
            : "गर्मी के मौसम में सिंचाई के साथ उगाई जाने वाली फसलें"}
        </p>
      </header>

      {/* SEASON INFO */}
      <section className="zaid-info">
        <h2>{language === "en" ? "Zaid Season Details" : "जायद मौसम विवरण"}</h2>
        <ul>
          <li>☀️ {language === "en" ? "Summer season crops" : "ग्रीष्म ऋतु की फसलें"}</li>
          <li>📅 {language === "en" ? "Sowing: March – April" : "बुवाई: मार्च – अप्रैल"}</li>
          <li>🌾 {language === "en" ? "Harvest: May – June" : "कटाई: मई – जून"}</li>
          <li>🚿 {language === "en" ? "Irrigation: Required" : "सिंचाई: आवश्यक"}</li>
          <li>🌡️ {language === "en" ? "Temperature: 25–40°C" : "तापमान: 25–40°C"}</li>
        </ul>
      </section>

      {/* CROPS GRID */}
      <section className="zaid-grid">
        {zaidCrops.map((crop, index) => (
          <div className="zaid-card" key={index}>
            <img src={crop.image} alt={crop.name_en} />
            <h3>{language === "en" ? crop.name_en : crop.name_hi}</h3>

            <p>🌧️ {language === "en" ? "Rainfall" : "वर्षा"}: {crop.rainfall}</p>
            <p>🌱 {language === "en" ? "Soil" : "मिट्टी"}: {crop.soil}</p>
            <p>📅 {language === "en" ? "Season" : "मौसम"}: {crop.season}</p>
            <p>🧪 {language === "en" ? "Fertilizer" : "उर्वरक"}: {crop.fertilizer}</p>
            <p>⏳ {language === "en" ? "Duration" : "अवधि"}: {crop.duration}</p>
          </div>
        ))}
      </section>

      {/* FARMING PRACTICES */}
      <section className="zaid-features">
        <h2>{language === "en" ? "Important Farming Practices" : "महत्वपूर्ण कृषि तकनीक"}</h2>

        <div className="zaid-features-grid">
          <div className="feature-box">🚿 Drip Irrigation</div>
          <div className="feature-box">🌾 Mulching for Moisture</div>
          <div className="feature-box">🦠 Disease Control</div>
          <div className="feature-box">🐛 Pest Management</div>
          <div className="feature-box">🌡️ Heat Protection</div>
          <div className="feature-box">📊 Soil Nutrient Testing</div>
        </div>
      </section>
    </div>
  );
};

export default Zaid;
