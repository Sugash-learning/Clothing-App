// src/components/Hero.jsx
import heroTee from "../assets/hero-tee.jpg";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-pill">
          <span className="hero-pill-dot" />
          New drop · FW 2025
        </div>
        <h1 className="hero-title">
          Discover Your
          <br />
          <span className="hero-highlight">Style</span> with Our Tees
        </h1>
        <p className="hero-subtitle">
          Oversized, minimal and graphic tees crafted for late-night code sessions and daytime adventures.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate("/shop")}>
            Shop Now
          </button>
          <button className="btn-ghost">View Lookbook</button>
        </div>

        <div className="hero-badge-row">
          <div>
            <div className="hero-stat-label">Delivered</div>
            <div className="hero-stat-value">1,250+ orders</div>
          </div>
          <div>
            <div className="hero-stat-label">Rating</div>
            <div className="hero-stat-value">4.9 ★</div>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroTee} alt="Model wearing tee" />
        <div className="hero-tag">
          <span>🔥 Best seller</span>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#35ff6b", marginLeft: 4 }} />
        </div>
      </div>
    </section>
  );
}
