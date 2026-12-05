import React, { useState, useEffect } from "react";
import { FONT } from "../../constants/home";

import HeroSection from "../../components/home/HeroSection";
import WelcomeSection from "../../components/home/WelcomeSection";
import AboutSection from "../../components/home/AboutSection";
import ProjectSection from "../../components/home/ProjectSection";
import ContactSection from "../../components/home/ContactSection";

import { API_URL } from "../../constants/api";

/* ─────────────────────────────────────────────────────────────
   GLOBAL / SKELETON STYLES
   - shimmer animation
   - class layout responsif (menggantikan ukuran fixed)
───────────────────────────────────────────────────────────── */
const PAGE_STYLE = `
  *, *::before, *::after { box-sizing: border-box; }

  @keyframes shimmer {
    0%   { background-position: -800px 0; }
    100% { background-position:  800px 0; }
  }
  .sk {
    background: linear-gradient(90deg, #f0ece6 25%, #e8e2da 50%, #f0ece6 75%);
    background-size: 800px 100%;
    animation: shimmer 1.4s infinite linear;
    border-radius: 6px;
    max-width: 100%;
  }
  @media (prefers-reduced-motion: reduce) {
    .sk { animation: none; }
  }

  .lp-page {
    width: 100%;
    max-width: 100%;
    min-height: 100vh;
    background: white;
    overflow-x: hidden;
  }

  .lp-pad { padding: clamp(32px, 6vw, 56px) clamp(16px, 5vw, 80px); }

  .lp-row { display: flex; flex-wrap: wrap; gap: clamp(20px, 4vw, 40px); }
  .lp-col { flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 14px; }
  .lp-col-wide { flex: 2 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 14px; justify-content: center; }

  .lp-grid-2   { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
  .lp-grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 20px; }
  .lp-grid-info  { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 20px 40px; }

  .lp-circles { display: flex; flex-wrap: wrap; gap: 12px; }

  .lp-contact-top { display: flex; flex-wrap: wrap; min-height: 280px; }
  .lp-contact-top > .left  { flex: 1 1 320px; min-width: 0; padding: clamp(24px, 5vw, 48px) clamp(16px, 5vw, 56px); display: flex; flex-direction: column; gap: 28px; }
  .lp-contact-top > .right { flex: 1 1 320px; min-width: 0; min-height: 220px; }

  .lp-contact-bottom { display: flex; flex-wrap: wrap; border-top: 1px solid #f0ebe3; }
  .lp-contact-bottom > .map  { flex: 1 1 280px; min-width: 0; min-height: 260px; }
  .lp-contact-bottom > .info { flex: 2 1 320px; min-width: 0; padding: clamp(24px, 5vw, 40px) clamp(16px, 5vw, 56px); display: flex; flex-direction: column; gap: 20px; }
`;

/* ─────────────────────────────────────────────────────────────
   SKELETON BLOCK helper
───────────────────────────────────────────────────────────── */
const Sk = ({ w = "100%", h = "16px", mb = "0", style = {} }) => (
  <div
    className="sk"
    style={{
      width: w,
      height: h,
      marginBottom: mb,
      ...style,
    }}
  />
);

/* ─────────────────────────────────────────────────────────────
   LANDING PAGE SKELETON — meniru struktur setiap section
───────────────────────────────────────────────────────────── */
const LandingPageSkeleton = () => (
  <div className="lp-page" style={{ fontFamily: FONT }}>
    {/* Hero skeleton — full-width banner */}
    <div style={{ width: "100%", height: "clamp(240px, 55vw, 620px)" }}>
      <Sk w="100%" h="100%" style={{ borderRadius: 0 }} />
    </div>

    {/* Welcome / Category section */}
    <div className="lp-pad">
      <div className="lp-row">
        <div className="lp-col">
          <Sk w="40%" h="14px" />
          <Sk w="60%" h="36px" />
          <Sk w="90%" h="14px" />
          <Sk w="75%" h="14px" />
          <Sk w="50%" h="14px" />
          <Sk
            w="120px"
            h="44px"
            style={{ marginTop: "12px", borderRadius: "50px" }}
          />
        </div>
        <div className="lp-col">
          <div className="lp-grid-2">
            {[...Array(4)].map((_, i) => (
              <Sk
                key={i}
                h="clamp(110px, 22vw, 160px)"
                style={{ borderRadius: "8px" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* About section */}
    <div className="lp-pad" style={{ background: "#faf8f5" }}>
      <div className="lp-row">
        <div className="lp-col" style={{ flex: "1 1 240px" }}>
          <Sk
            w="100%"
            h="clamp(220px, 45vw, 340px)"
            style={{ borderRadius: "10px" }}
          />
        </div>
        <div className="lp-col-wide">
          <Sk w="30%" h="13px" />
          <Sk w="55%" h="38px" />
          <Sk w="100%" h="13px" />
          <Sk w="95%" h="13px" />
          <Sk w="80%" h="13px" />
          <Sk w="100%" h="13px" />
          <Sk w="70%" h="13px" />
        </div>
      </div>
    </div>

    {/* Project section */}
    <div className="lp-pad">
      <Sk w="35%" h="13px" mb="12px" />
      <Sk w="50%" h="36px" mb="32px" />
      <div className="lp-grid-cards">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <Sk h="clamp(160px, 40vw, 200px)" style={{ borderRadius: "8px" }} />
            <Sk w="70%" h="14px" />
            <Sk w="50%" h="12px" />
          </div>
        ))}
      </div>
    </div>

    {/* Contact section */}
    <div style={{ borderTop: "1px solid #f0ebe3" }}>
      {/* Top: logo area | hero image */}
      <div className="lp-contact-top">
        <div className="left">
          <Sk w="220px" h="48px" style={{ borderRadius: "4px" }} />
          <div className="lp-circles">
            {[...Array(5)].map((_, i) => (
              <Sk key={i} w="56px" h="56px" style={{ borderRadius: "50%" }} />
            ))}
          </div>
        </div>
        <div className="right">
          <Sk
            w="100%"
            h="100%"
            style={{ minHeight: "220px", borderRadius: 0 }}
          />
        </div>
      </div>

      {/* Bottom: map | contact details */}
      <div className="lp-contact-bottom">
        <div className="map">
          <Sk
            w="100%"
            h="100%"
            style={{ minHeight: "260px", borderRadius: 0 }}
          />
        </div>
        <div className="info">
          <Sk w="45%" h="44px" mb="8px" />
          <div className="lp-grid-info">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <Sk w="40%" h="12px" />
                <Sk w="80%" h="12px" />
                <Sk w="65%" h="12px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   DATA CONSTANTS
───────────────────────────────────────────────────────────── */
const SLIDER_TYPE_MAP = {
  hero_banner: "hero",
  side_image: "categoryGallery",
  about_gallery: "aboutGallery",
  about_side_image: "aboutSideImage",
  contact_image: "contactImage",
};

// Fungsi (bukan objek konstan) supaya array selalu baru
// dan data tidak menumpuk/duplikat saat fetch dijalankan ulang.
const createInitialSliders = () => ({
  hero: [],
  categoryGallery: [],
  aboutGallery: [],
  aboutSideImage: [],
  contactImage: [],
});

/* ─────────────────────────────────────────────────────────────
   LANDING PAGE
───────────────────────────────────────────────────────────── */
const LandingPage = () => {
  const [texts, setTexts] = useState({});
  const [sliders, setSliders] = useState(createInitialSliders);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Text Content
        const resTexts = await fetch(`${API_URL}/api/home-contents`);
        if (!resTexts.ok)
          throw new Error(`home-contents gagal: ${resTexts.status}`);
        const { success: okTexts, data: textData } = await resTexts.json();
        if (okTexts) {
          const textObj = {};
          textData.forEach(({ content_type, text_value }) => {
            textObj[content_type] = text_value;
          });
          setTexts(textObj);
        }

        // Fetch Slider Data
        const resSliders = await fetch(`${API_URL}/api/home-sliders`);
        if (!resSliders.ok)
          throw new Error(`home-sliders gagal: ${resSliders.status}`);
        const { success: okSliders, data: sliderData } =
          await resSliders.json();
        if (okSliders) {
          const sliderObj = createInitialSliders();
          sliderData.forEach((item) => {
            const key = SLIDER_TYPE_MAP[item.slider_type];
            if (key) sliderObj[key].push(item);
          });
          setSliders(sliderObj);
        }

        // Fetch Projects
        const resProjects = await fetch(`${API_URL}/api/projects`);
        if (!resProjects.ok)
          throw new Error(`projects gagal: ${resProjects.status}`);
        const { success: okProjects, data: projectData } =
          await resProjects.json();
        if (okProjects) setProjects(projectData);
      } catch (err) {
        console.error("Error fetching data:", err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  /* Tampilkan skeleton selama data belum siap */
  if (isLoading) {
    return (
      <>
        <style>{PAGE_STYLE}</style>
        <LandingPageSkeleton />
      </>
    );
  }

  return (
    <>
      <style>{PAGE_STYLE}</style>
      <div className="lp-page" style={{ fontFamily: FONT }}>
        <div style={{ marginBottom: "-32px" }}>
          <HeroSection sliders={sliders} />
        </div>

        <WelcomeSection texts={texts} sliders={sliders} />

        <AboutSection
          texts={texts}
          aboutGallery={sliders.aboutGallery}
          aboutSideImage={sliders.aboutSideImage}
        />

        <ProjectSection texts={texts} projects={projects} />

        <ContactSection texts={texts} contactImage={sliders.contactImage} />
      </div>
    </>
  );
};

export default LandingPage;
