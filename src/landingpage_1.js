import React from "react";
import "./landing page(1).css";

// Import Assets
import aventadorOrange from "./assets/aventador_orange.png";
import aventadorGreen from "./assets/aventador_green.png";
import aventadorYellow from "./assets/aventador_yellow.png";
import aventadorPurple from "./assets/aventador_purple.png";
import aventadorInterior from "./assets/aventador_interior.png";

function LandingPage() {
  return (
    <div className="landing-page-container">
      {/* Navbar Section */}
      <nav className="navbar">
        <div className="logo">AVENTADOR</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#showroom">Showroom</a>
          <a href="#specs">Specs</a>
          <a href="#reserve">Reserve</a>
        </div>
      </nav>

      {/* Hero Showcase Section */}
      <section className="main-section" id="home">
        <div className="hero-content">
          <h1 className="main-heading">
            AVENTADOR <br />
            <span className="subtitle">EXCELLENCE ON WHEELS</span>
          </h1>
          <p className="hero-tagline">
            Experience the raw power of a V12 engine and state-of-the-art Italian design.
          </p>
          <div className="hero-cta-group">
            <a href="#showroom" className="cta-btn primary">View Showroom</a>
            <a href="#reserve" className="cta-btn secondary">Book Test Drive</a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="glow-effect"></div>
          <img src={aventadorOrange} alt="Orange Aventador" className="car-image" />
        </div>
      </section>

      {/* Showroom Section */}
      <section className="showroom-section" id="showroom">
        <h2 className="section-title">THE SHOWROOM</h2>
        <div className="showroom-grid">
          {/* Card 1: Orange */}
          <div className="showroom-card">
            <img src={aventadorOrange} alt="Aventador Orange" className="showroom-image" />
            <div className="showroom-details">
              <h3>Arancio Argos (Orange)</h3>
              <p>Classic racing signature finish with electric orange brake calipers.</p>
              <span className="price-tag">MSRP $507,000</span>
            </div>
          </div>

          {/* Card 2: Green */}
          <div className="showroom-card">
            <img src={aventadorGreen} alt="Aventador Green" className="showroom-image" />
            <div className="showroom-details">
              <h3>Verde Mantis (Green)</h3>
              <p>SVJ track-focused pearl paint with active aerodynamic spoilers.</p>
              <span className="price-tag">MSRP $519,000</span>
            </div>
          </div>

          {/* Card 3: Yellow */}
          <div className="showroom-card">
            <img src={aventadorYellow} alt="Aventador Yellow" className="showroom-image" />
            <div className="showroom-details">
              <h3>Giallo Orion (Yellow)</h3>
              <p>Vibrant double-coat metallic finish with speed yellow calipers.</p>
              <span className="price-tag">MSRP $513,000</span>
            </div>
          </div>

          {/* Card 4: Purple */}
          <div className="showroom-card">
            <img src={aventadorPurple} alt="Aventador Purple" className="showroom-image" />
            <div className="showroom-details">
              <h3>Viola Parsifae (Purple)</h3>
              <p>Exclusive metallic violet finish with active carbon aerodynamics.</p>
              <span className="price-tag">MSRP $522,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Specs Section */}
      <section className="about" id="specs">
        <div className="specs-layout">
          <div className="specs-info">
            <span className="category-tag">THE LEGACY</span>
            <h2 className="main-heading2">Pinnacle Performance</h2>
            <p className="specs-desc">
              The Aventador SVJ is designed to push the boundaries of materials, technology, and aerodynamics. Equipped with an iconic naturally-aspirated V12 powerhouse, it is the ultimate expression of Italian automotive lineage.
            </p>
            <div className="meters-grid">
              <div className="meter-box">
                <div className="meter-info">
                  <span>V12 Aerodynamics Efficiency</span>
                  <span>98%</span>
                </div>
                <div className="meter-bar"><div className="meter-fill" style={{ width: "98%" }}></div></div>
              </div>
              <div className="meter-box">
                <div className="meter-info">
                  <span>Carbon Fiber Chassis Rigidity</span>
                  <span>100%</span>
                </div>
                <div className="meter-bar"><div className="meter-fill" style={{ width: "100%" }}></div></div>
              </div>
              <div className="meter-box">
                <div className="meter-info">
                  <span>Track Stability Control</span>
                  <span>95%</span>
                </div>
                <div className="meter-bar"><div className="meter-fill" style={{ width: "95%" }}></div></div>
              </div>
            </div>
          </div>
          <div className="specs-visual">
            <div className="glow-effect-visual"></div>
            <img src={aventadorInterior} alt="Car Interior" className="interior-image" />
          </div>
        </div>
      </section>

      {/* Booking Form Section (Inline) */}
      <section className="reserve-section" id="reserve">
        <h2 className="section-title">SCHEDULE A PRIVATE TEST DRIVE</h2>
        <div className="form-container">
          <p className="form-tagline">
            Reserve your slot to experience the Aventador V12. Our sales director will coordinate your reservation details.
          </p>
          <form className="reserve-form">
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="e.g. John Doe" required />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="name@luxury.com" required />
            </div>
            <div className="input-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" placeholder="+1 (555) 019-2834" required />
            </div>
            <div className="input-group">
              <label htmlFor="date">Preferred Date</label>
              <input type="date" id="date" required />
            </div>
            <button type="submit" className="form-submit-btn">Reserve Allocation</button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-glow"></div>
        <p className="footer-title">JOIN THE ELITE</p>
        <div className="footer_inside">
          <div className="f1">
            <div>GLOBAL HEADQUARTERS</div>
            Luxury Avenue, Innovation District, 90210
          </div>
          <a href="#reserve" className="footer-cta-link">Contact Sales</a>
        </div>
        <div className="end">
          <p>© 2026 AVENTADOR AUTOMOTIVE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
