import React from "react";
import { IMAGE_BASE_URL, FONT } from "../../constants/home";
import LogoVoila from "../../storage/LogoVoila.png";

const HeroSection = ({ sliders }) => (
  <>
    <style>{`
      .hero-section {
        /* Margin kiri/kanan: 5vw di layar biasa, mengikuti kontainer 1600px di layar besar */
        --gutter: max(clamp(20px, 5vw, 80px), calc((100vw - 1600px) / 2));
        position: relative;
        width: 100%;
        height: 55vh;
        min-height: 280px;
        max-height: 760px;
        overflow: hidden;
      }

      .hero-fade-left {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.70) 38%, rgba(255,255,255,0.10) 65%, transparent 100%);
      }

      .hero-content {
        position: relative;
        z-index: 10;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: clamp(16px, 3vw, 32px) var(--gutter) 0 var(--gutter);
      }

      .hero-logo {
        height: clamp(80px, 18vw, 200px);
        width: auto;
        max-width: 100%;
        object-fit: contain;
      }

      /* Tablet & mobile: logo rata tengah */
      @media (max-width: 768px) {
        .hero-content {
          justify-content: center;
          padding: 0 20px;
        }
        .hero-fade-left {
          background: rgba(255,255,255,0.6);
        }
      }

      @media (max-width: 480px) {
        .hero-section {
          height: 45vh;
          min-height: 220px;
        }
      }
    `}</style>

    <section className="hero-section">
      {/* Background image */}
      <div style={{ position: "absolute", inset: 0 }}>
        {sliders.hero.length > 0 ? (
          <img
            src={`${IMAGE_BASE_URL}${sliders.hero[0].image_url}`}
            alt="Hero"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        ) : (
          <div
            style={{ width: "100%", height: "100%", background: "#e8e0d5" }}
          />
        )}

        {/* Fade kiri (di mobile jadi lapisan putih rata) */}
        <div className="hero-fade-left" />

        {/* Fade bawah */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, transparent 55%, rgba(255,255,255,0.90) 100%)",
          }}
        />
      </div>

      {/* Logo */}
      <div className="hero-content">
        <img src={LogoVoila} alt="Voila Living" className="hero-logo" />
      </div>
    </section>
  </>
);

export default HeroSection;
