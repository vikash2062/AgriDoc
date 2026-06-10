import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./components/Home";
import AgriNavbar from "./components/AgriNavbar";
import AgriFooter from "./components/AgriFooter";

// Navbar Components
import DiseaseDetection from "./components/NovbarComponents/DiseaseDetection";
import CropRecommendation from "./components/NovbarComponents/CropRecommendation";
import WeatherAlerts from "./components/NovbarComponents/WeatherAlerts";

// Footer Components
import MandiPrices from "./components/FooterComponent/MandiPrices";
import Kharif from "./components/FooterComponent/Kharif";
import Rabi from "./components/FooterComponent/Rabi";
import Zaid from "./components/FooterComponent/Zaid";
import GovtSchemes from "./components/FooterComponent/GovtSchemes";
import AskAgriExpert from "./components/FooterComponent/AskAgriExpert";

// ✅ Architecture Page
import Architecture from "./components/Architecture";

function App() {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <BrowserRouter>
      {/* Navbar */}
      <AgriNavbar language={language} toggleLanguage={toggleLanguage} />

      {/* Routes */}
      <Routes>
        {/* Default Page */}
        <Route path="/" element={<Home language={language} />} />

        {/* Feature Pages */}
        <Route path="/disease" element={<DiseaseDetection language={language} />} />
        <Route path="/crop" element={<CropRecommendation language={language} />} />
        <Route path="/weather" element={<WeatherAlerts language={language} />} />

        {/* Footer Pages */}
        <Route path="/mandi-prices" element={<MandiPrices language={language} />} />
        <Route path="/kharif" element={<Kharif language={language} />} />
        <Route path="/rabi" element={<Rabi language={language} />} />
        <Route path="/zaid" element={<Zaid language={language} />} />
        <Route path="/govt-schemes" element={<GovtSchemes language={language} />} />

        {/* ✅ fixed path lowercase */}
        <Route path="/askagriexpert" element={<AskAgriExpert language={language} />} />

        {/* ✅ Architecture Page */}
        <Route path="/architecture" element={<Architecture />} />
      </Routes>

      {/* Footer */}
      <AgriFooter language={language} />
    </BrowserRouter>
  );
}

export default App;
