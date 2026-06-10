import "./Kharif.css";
import riceImg from "../../assets/Kharif/rise.jpeg";
import maizeImg from "../../assets/Kharif/maize.jpeg";
import cottonImg from "../../assets/Kharif/cotton.jpeg";
import soybeanImg from "../../assets/Kharif/soybean.jpeg";
import bajraImg from "../../assets/Kharif/bajara.webp";

const kharifCrops = [
  {
    name_en: "Rice",
    name_hi: "धान",
    rainfall: "100–200 cm",
    soil: "Clayey & Loamy soil",
    season: "June – October",
    fertilizer: "NPK (120:60:40)",
    image: riceImg,
  },
  {
    name_en: "Maize",
    name_hi: "मक्का",
    rainfall: "50–100 cm",
    soil: "Well-drained loamy soil",
    season: "June – September",
    fertilizer: "NPK (120:60:40)",
    image: maizeImg,
  },
  {
    name_en: "Cotton",
    name_hi: "कपास",
    rainfall: "50–100 cm",
    soil: "Black soil",
    season: "April – October",
    fertilizer: "NPK (100:50:50)",
    image: cottonImg,
  },
  {
    name_en: "Soybean",
    name_hi: "सोयाबीन",
    rainfall: "60–90 cm",
    soil: "Well-drained loamy soil",
    season: "June – September",
    fertilizer: "NPK (30:60:40)",
    image: soybeanImg,
  },
  {
    name_en: "Bajra",
    name_hi: "बाजरा",
    rainfall: "40–60 cm",
    soil: "Sandy loam soil",
    season: "July – October",
    fertilizer: "NPK (60:30:30)",
    image: bajraImg,
  },
];

const Kharif = ({ language }) => {
  return (
    <div className="kharif-page">
      {/* HEADER */}
      <header className="kharif-header">
        <h1>
          {language === "en"
            ? "Kharif Crops Information"
            : "खरीफ फसलों की जानकारी"}
        </h1>
        <p>
          {language === "en"
            ? "Crops grown during monsoon season with high rainfall"
            : "मानसून में उगाई जाने वाली प्रमुख फसलें"}
        </p>
      </header>

      {/* SEASON INFO */}
      <section className="kharif-info">
        <h2>
          {language === "en" ? "Kharif Season" : "खरीफ मौसम"}
        </h2>
        <ul>
          <li>🌧️ {language === "en" ? "Monsoon based farming" : "मानसून आधारित खेती"}</li>
          <li>📅 {language === "en" ? "Sowing: June–July" : "बुवाई: जून–जुलाई"}</li>
          <li>🌾 {language === "en" ? "Harvest: September–October" : "कटाई: सितंबर–अक्टूबर"}</li>
          <li>🌡️ {language === "en" ? "Temperature: 25–35°C" : "तापमान: 25–35°C"}</li>
        </ul>
      </section>

      {/* CROPS GRID */}
      <section className="kharif-grid">
        {kharifCrops.map((crop, index) => (
          <div className="crop-card" key={index}>
            <img src={crop.image} alt={crop.name_en} />
            <h3>
              {language === "en" ? crop.name_en : crop.name_hi}
            </h3>
            <p>🌧️ Rainfall: {crop.rainfall}</p>
            <p>🌱 Soil: {crop.soil}</p>
            <p>📅 Season: {crop.season}</p>
            <p>🧪 Fertilizer: {crop.fertilizer}</p>
          </div>
        ))}
      </section>

      {/* FARMING FEATURES */}
      <section className="kharif-features">
        <h2>
          {language === "en"
            ? "Important Farming Practices"
            : "महत्वपूर्ण कृषि तकनीक"}
        </h2>

        <div className="features-grid">
          <div className="feature-box">🚿 Drip & Flood Irrigation</div>
          <div className="feature-box">🦠 Pest & Disease Management</div>
          <div className="feature-box">📊 Soil Testing (NPK)</div>
          <div className="feature-box">🌦️ Weather Alerts</div>
          <div className="feature-box">📱 Digital Advisory Apps</div>
          <div className="feature-box">🏛️ Govt Schemes (PMFBY, PM-KISAN)</div>
        </div>
      </section>
    </div>
  );
};

export default Kharif;
