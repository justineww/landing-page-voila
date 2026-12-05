import React, { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IMAGE_BASE_URL, FONT } from "../../constants/home";

// Swiper loop mode butuh jumlah slide yang cukup. Dengan slidesPerView 1.9 +
// centeredSlides, kalau slide-nya sedikit, loop berhenti di sisi kanan.
// Maka daftar slide diduplikasi sampai minimal jumlah ini.
const MIN_LOOP_SLIDES = 8;

const WelcomeSection = ({ texts, sliders }) => {
  const images = sliders?.categoryGallery || [];

  // Duplikasi slide (dengan key unik) agar loop berjalan mulus ke dua arah
  const loopImages = useMemo(() => {
    if (images.length === 0) return [];
    const repeat = Math.ceil(MIN_LOOP_SLIDES / images.length);
    return Array.from({ length: repeat }, (_, round) =>
      images.map((img) => ({ ...img, _key: `${img.id}-${round}` })),
    ).flat();
  }, [images]);

  return (
    <>
      <style>{`
        .welcome-section {
          --gutter: max(clamp(20px, 5vw, 80px), calc((100vw - 1600px) / 2));
          width: 100%;
          background: #FFFFFF;
          padding: 48px 0 32px 0;
          overflow: hidden;
        }

        .welcome-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
        }

        .welcome-text {
          flex: 1 1 45%;
          padding: 0 40px 0 var(--gutter);
          box-sizing: border-box;
          min-width: 260px;
        }

        .welcome-heading {
          color: #7C7669;
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: 0.06em;
          margin: 0 0 20px 0;
        }

        .welcome-para {
          color: #8A847D;
          line-height: 1.75;
          font-size: 0.875rem;
          text-align: justify;
          font-family: ${FONT};
          max-width: 480px;
          margin: 0;
        }

        .welcome-slider {
          flex: 1 1 53%;
          height: 280px;
          position: relative;
          min-width: 300px;
        }

        .welcome-card {
          width: min(340px, 80vw);
          height: min(240px, calc(100% - 40px));
          position: relative;
          flex-shrink: 0;
        }

        .swiper-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(180,170,158,0.75);
          color: white;
          border: none;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.10);
        }

        /* Layar sangat lebar: slider sedikit lebih tinggi agar proporsional */
        @media (min-width: 1921px) {
          .welcome-slider { height: 320px; }
          .welcome-card {
            width: min(400px, 80vw);
            height: min(280px, calc(100% - 40px));
          }
        }

        /* TABLET & MOBILE: semua rata tengah */
        @media (max-width: 768px) {
          .welcome-section {
            padding: 36px 0 24px 0;
          }

          .welcome-text {
            flex: 1 1 100%;
            padding: 0 24px;
            margin-bottom: 28px;
            text-align: center;
          }

          .welcome-para {
            text-align: center;
            margin: 0 auto;
          }

          .welcome-slider {
            flex: 1 1 100%;
            min-width: 0;
            height: 220px;
          }
        }

        @media (max-width: 480px) {
          .welcome-text {
            padding: 0 16px;
          }

          .welcome-slider {
            height: 200px;
          }
        }
      `}</style>

      <section className="welcome-section">
        <div className="welcome-inner">
          {/* TEXT */}
          <div className="welcome-text">
            <h2 className="welcome-heading">
              {texts.welcome_heading || "WELCOME TO VOILA LIVING"}
            </h2>
            <p className="welcome-para">
              {texts.welcome_paragraph || "Menunggu teks dari database..."}
            </p>
          </div>

          {/* SWIPER */}
          <div className="welcome-slider">
            {loopImages.length > 0 && (
              <Swiper
                // key memaksa Swiper dibuat ulang jika jumlah slide berubah
                key={loopImages.length}
                modules={[Navigation, Autoplay]}
                navigation={{
                  nextEl: ".welcome-next",
                  prevEl: ".welcome-prev",
                }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                slidesPerView={1.9}
                centeredSlides
                spaceBetween={-200}
                loop
                loopAdditionalSlides={3}
                style={{ height: "100%" }}
              >
                {loopImages.map((img) => (
                  <SwiperSlide
                    key={img._key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                    }}
                  >
                    {({ isActive }) => (
                      <div className="welcome-card">
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "20px",
                            background: "#EDE8E2",
                            overflow: "hidden",
                            transform: isActive ? "scale(1)" : "scale(0.82)",
                            transformOrigin: "center center",
                            transition:
                              "transform 0.45s ease, opacity 0.45s ease, box-shadow 0.45s ease",
                            opacity: isActive ? 1 : 0.3,
                            boxShadow: isActive
                              ? "0 8px 28px rgba(0,0,0,0.10)"
                              : "none",
                            willChange: "transform, opacity",
                          }}
                        >
                          <img
                            src={`${IMAGE_BASE_URL}${img.image_url}`}
                            alt="Category"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                              boxSizing: "border-box",
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            <button
              type="button"
              aria-label="Slide sebelumnya"
              className="swiper-nav-btn welcome-prev"
              style={{ left: "8px" }}
            >
              ❮
            </button>
            <button
              type="button"
              aria-label="Slide berikutnya"
              className="swiper-nav-btn welcome-next"
              style={{ right: "8px" }}
            >
              ❯
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default WelcomeSection;
