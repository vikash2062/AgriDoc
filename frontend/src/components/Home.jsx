import "./Home.css";
import { useNavigate } from "react-router-dom";
import CropGallery from "./NovbarComponents/CropGallery";

const Home = ({ language }) => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <h1>
          {language === "en"
            ? "Welcome to AgriDoc 🌾"
            : "एग्रीडॉक में आपका स्वागत है 🌾"}
        </h1>

        <p>
          {language === "en"
            ? "Smart farming solutions using AI & real-time data"
            : "एआई और रियल-टाइम डेटा के साथ स्मार्ट खेती समाधान"}
        </p>
      </div>

      {/* ===== CORE FEATURES ===== */}
      <div className="section">
        <h2>{language === "en" ? " Smart Farming" : " स्मार्ट खेती"}</h2>

        <div className="card-container">
          <div className="agri-card">
            <h3>
              {language === "en" ? "🦠 Disease Detection" : "🦠 रोग पहचान"}
            </h3>
            <p>
              {language === "en"
                ? "Detect plant diseases using AI image analysis."
                : "एआई की मदद से पौधों की बीमारियों की पहचान करें।"}
            </p>
            <button onClick={() => navigate("/disease")}>
              {language === "en" ? "Check Disease" : "रोग जांचें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>
              {language === "en" ? "🌱 Crop Recommendation" : "🌱 फसल सुझाव"}
            </h3>
            <p>
              {language === "en"
                ? "Get best crop suggestions based on soil & weather."
                : "मिट्टी और मौसम के अनुसार सही फसल पाएं।"}
            </p>
            <button onClick={() => navigate("/crop")}>
              {language === "en" ? "Recommend Crop" : "फसल सुझाएं"}
            </button>
          </div>

          <div className="agri-card">
            <h3>
              {language === "en" ? "🌦 Weather & Alerts" : "🌦 मौसम और अलर्ट"}
            </h3>
            <p>
              {language === "en"
                ? "Live weather updates and farming alerts."
                : "लाइव मौसम जानकारी और खेती अलर्ट।"}
            </p>
            <button onClick={() => navigate("/weather")}>
              {language === "en" ? "View Weather" : "मौसम देखें"}
            </button>
          </div>
        </div>
      </div>

      <CropGallery />

      {/* ===== FARMER SERVICES ===== */}
      <div className="section light">
        <h2>{language === "en" ? " Farmer Services" : "👨‍🌾 किसान सेवाएं"}</h2>

        <div className="card-container">
          <div className="agri-card">
            <h3>{language === "en" ? "💰 Mandi Price" : "💰 मंडी भाव"}</h3>
            <p>
              {language === "en"
                ? "Check live mandi prices across India."
                : "भारत भर की लाइव मंडी कीमतें देखें।"}
            </p>
            <button onClick={() => navigate("/mandi-prices")}>
              {language === "en" ? "View Prices" : "भाव देखें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>
              {language === "en"
                ? "👨‍🌾 Ask Agri Expert"
                : "👨‍🌾 कृषि विशेषज्ञ से पूछें"}
            </h3>
            <p>
              {language === "en"
                ? "Get expert guidance for farming problems."
                : "खेती से जुड़ी समस्याओं का समाधान पाएं।"}
            </p>
            <button onClick={() => navigate("/AskAgriExpert")}>
              {language === "en" ? "Ask Expert" : "पूछें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>
              {language === "en" ? "🏛 Government Schemes" : "🏛 सरकारी योजनाएं"}
            </h3>
            <p>
              {language === "en"
                ? "Latest farmer welfare schemes & subsidies."
                : "किसानों के लिए नवीनतम योजनाएं और सब्सिडी।"}
            </p>
            <button onClick={() => navigate("/govt-schemes")}>
              {language === "en" ? "View Schemes" : "योजनाएं देखें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>{language === "en" ? "❄️ Rabi Crops" : "❄️ रबी फसलें"}</h3>
            <p>
              {language === "en"
                ? "Winter season crop information."
                : "सर्दियों की फसलों की जानकारी।"}
            </p>
            <button onClick={() => navigate("/rabi")}>
              {language === "en" ? "Explore Rabi" : "रबी देखें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>{language === "en" ? "🌧 Kharif Crops" : "🌧 खरीफ फसलें"}</h3>
            <p>
              {language === "en"
                ? "Monsoon season crop guidance."
                : "बरसात की फसलों के लिए मार्गदर्शन।"}
            </p>
            <button onClick={() => navigate("/kharif")}>
              {language === "en" ? "Explore Kharif" : "खरीफ देखें"}
            </button>
          </div>

          <div className="agri-card">
            <h3>{language === "en" ? "☀️ Zaid Crops" : "☀️ जायद फसलें"}</h3>

            <p>
              {language === "en"
                ? "Summer season crop information."
                : "गर्मी की फसलों की जानकारी।"}
            </p>

            <button onClick={() => navigate("/zaid")}>
              {language === "en" ? "Explore Zaid" : "जायद देखें"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
