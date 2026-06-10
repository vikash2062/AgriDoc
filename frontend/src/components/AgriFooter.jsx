import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AgriFooter.css";

const AgriFooter = () => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  // ✅ Change these links to your real links
  const linkedinLink = "https://www.linkedin.com/in/vikash-kumar-maurya-931672234";
  const githubLink = "https://github.com/vikash2062";

  return (
    <>
      {/* ✅ Profile Card Popup */}
      {showProfile && (
        <div className="profile-overlay" onClick={() => setShowProfile(false)}>
          <div
            className="profile-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-top">
              <img
                className="profile-img"
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="profile"
              />
              <div>
                <h3 className="profile-name">Vikash Kumar Maurya</h3>
                <p className="profile-role">MCA Final Year | Web Developer</p>
              </div>
            </div>

            <p className="profile-desc">
              🌾 Building <b>AgriDoc</b> – Smart Farming Assistant using AI & Data
              Analytics. Passionate about React, AI/ML, and modern web apps.
            </p>

            <div className="profile-links">
              <a href={linkedinLink} target="_blank" rel="noreferrer">
                🔗 LinkedIn
              </a>
              <a href={githubLink} target="_blank" rel="noreferrer">
                💻 GitHub
              </a>
            </div>

            <button className="close-btn" onClick={() => setShowProfile(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* ✅ Footer */}
      <footer className="simple-footer">
        <div className="footer-top">
          <button
            className="footer-btn"
            onClick={() => navigate("/architecture")}
          >
            Architecture
          </button>

          <button
            className="footer-profile-btn"
            onClick={() => setShowProfile(true)}
          >
            View Profile
          </button>
        </div>

        {/* ✅ Social Icons */}
        <div className="footer-social">
          <a href={linkedinLink} target="_blank" rel="noreferrer" className="social-icon">
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
              alt="LinkedIn"
            />
          </a>

          <a href={githubLink} target="_blank" rel="noreferrer" className="social-icon">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
              alt="GitHub"
            />
          </a>
        </div>

        <p className="footer-title">🌾 AgriDoc – Smart Farming Solutions</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} AgriDoc. All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default AgriFooter;
