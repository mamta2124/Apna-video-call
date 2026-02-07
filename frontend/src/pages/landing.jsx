import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../App.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`landingPageContainer ${darkMode ? "dark" : ""}`}>
      {/* NAVBAR */}
      <nav className="landingNav">
        <h2>
          Apna <span>Video Call</span>
        </h2>

        <div className="navActions">
          <button className="iconBtn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button className="navBtn" onClick={() => navigate("/auth")}>
            Register
          </button>

          <button className="navBtn filled" onClick={() => navigate("/auth")}>
            Login
          </button>
        </div>
      </nav>

      {/* HERO */}
      <motion.div
        className="landingMainContainer"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="landingText">
          <h1>
            <span>Connect</span> with your loved ones
          </h1>
          <p>Crystal clear, fast & secure video calls</p>

          <div className="ctaButtons">
            <button className="primaryBtn" onClick={() => navigate("/auth")}>
              Get Started
            </button>
            <button className="secondaryBtn" onClick={() => navigate("/auth")}>
              Join as Guest
            </button>
          </div>
        </div>

        <motion.img
          src="/mobile.png"
          alt="video"
          className="heroImg"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        />
      </motion.div>

    </div>
  );
}
