import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaGlobeAmericas } from "react-icons/fa";
import "./AgriNavbar.css";

const AgriNavbar = ({ language, toggleLanguage }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`agri-navbar ${scrolled ? "scrolled" : ""} ${open ? "menu-is-open" : ""}`}>
      <div className="nav-wrapper">
        <div className="nav-logo">
          🌱 <span>AgriDoc</span>
        </div>

        {/* Hamburger Icon */}
        <div className="menu-toggle" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>

        {/* Nav Links Container */}
        <div className={`nav-menu ${open ? "open" : ""}`}>
          <NavLink to="/" className="nav-item" onClick={() => setOpen(false)}>
            {language === "en" ? "Home" : "होम"}
          </NavLink>
          <NavLink to="/disease" className="nav-item" onClick={() => setOpen(false)}>
            {language === "en" ? "Disease Detection" : "रोग पहचान"}
          </NavLink>
          <NavLink to="/crop" className="nav-item" onClick={() => setOpen(false)}>
            {language === "en" ? "Crop Recommendation" : "फसल सुझाव"}
          </NavLink>
          <NavLink to="/weather" className="nav-item" onClick={() => setOpen(false)}>
            {language === "en" ? "Weather" : "मौसम"}
          </NavLink>
          
          {/* Action button inside menu for mobile mobile-view */}
          <div className="mobile-actions lg:hidden">
            <button className="lang-btn" onClick={toggleLanguage}>
              <FaGlobeAmericas /> {language === "en" ? "हिंदी" : "English"}
            </button>
          </div>
        </div>

        {/* Action button for Desktop */}
        <div className="nav-actions hidden lg:flex">
          <button className="lang-btn" onClick={toggleLanguage}>
            <FaGlobeAmericas /> {language === "en" ? "हिंदी" : "English"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AgriNavbar;