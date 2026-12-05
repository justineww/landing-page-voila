import React from "react";
import { IMAGE_BASE_URL, FONT } from "../../constants/home";
import IndonesianLegalWood from "../../storage/IndonesianLegalWood.png";
import LogoVoila from "../../storage/LogoVoila.png";

const AWARD_COUNT = 5;

/* ─── helpers ─────────────────────────────────────────────── */
const toHref = {
  phone: (v) => `tel:${v.replace(/[^\d+]/g, "")}`,
  email: (v) => `mailto:${v.trim()}`,
  instagram: (v) => `https://instagram.com/${v.trim().replace(/^@/, "")}`,
  web: (v) =>
    /^https?:\/\//i.test(v.trim()) ? v.trim() : `https://${v.trim()}`,
};

const WaIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.676 4.82 1.856 6.82L2 30l7.4-1.822A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.4c-2.22 0-4.3-.6-6.08-1.64l-.44-.26-4.4 1.08 1.1-4.28-.28-.46A11.4 11.4 0 014.6 16C4.6 9.7 9.7 4.6 16 4.6S27.4 9.7 27.4 16 22.3 27.4 16 27.4zm6.28-8.54c-.34-.17-2.02-1-2.34-1.1-.32-.12-.56-.17-.8.17-.24.34-.9 1.1-1.1 1.34-.2.22-.4.25-.74.08-.34-.17-1.44-.53-2.74-1.7-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.7.15-.15.34-.4.52-.6.17-.2.22-.34.34-.56.12-.22.06-.42-.02-.6-.08-.17-.8-1.93-1.1-2.64-.28-.68-.58-.58-.8-.6h-.68c-.22 0-.58.08-.88.4-.3.32-1.16 1.14-1.16 2.78 0 1.64 1.18 3.22 1.36 3.44.18.22 2.34 3.56 5.66 4.98.8.34 1.42.54 1.9.7.8.26 1.52.22 2.1.14.64-.1 1.96-.8 2.24-1.58.28-.78.28-1.44.2-1.58-.08-.14-.3-.22-.64-.4z" />
  </svg>
);

/* ─── satu item kontak: label kecil + isi ─────────────────── */
const Item = ({ label, value, href }) => (
  <div className="cs-item">
    <p className="cs-label">{label}</p>
    {href ? (
      <a
        className="cs-value cs-link"
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {value}
      </a>
    ) : (
      <p className="cs-value">{value}</p>
    )}
  </div>
);

/* ─── main component ──────────────────────────────────────── */
const ContactSection = ({ texts = {}, contactImage = [] }) => {
  const phone = texts.contact_phone || "+62 813 2657 7242";
  const email = texts.contact_email || "opsvoilaliving@gmail.com";
  const ig = texts.contact_ig || "@voilaliving_living_indonesia";
  const web = texts.contact_web || "www.voilaliving.com";

  const waLink = `https://wa.me/${phone.replace(/\D/g, "")}`;
  const heroImage = contactImage?.[0]?.image_url;

  return (
    <>
      <style>{`
        /* ── Skala tipografi (satu keluarga font, 4 ukuran) ──
           heading : clamp(2rem, 5vw, 3.4rem) / 300  → sama dengan "Welcome"
           label   : 0.8125rem / 600
           isi     : 0.9375rem / 400
           tombol  : 0.9375rem / 600                                     */
        .cs {
          width: 100%;
          background: #fff;
          font-family: ${FONT};
          color: #7E7768;
          overflow: hidden;
        }
        .cs *, .cs *::before, .cs *::after { box-sizing: border-box; }

        /* ── Blok atas: detail | foto ── */
        .cs-top {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
        }
        .cs-info {
          padding: clamp(32px, 6vw, 72px) clamp(20px, 5vw, 80px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(24px, 4vw, 40px);
        }
        .cs-heading {
          margin: 0;
          color: #7C7669;
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: 0.06em;
        }
        .cs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
          gap: 28px 40px;
        }
        .cs-item { min-width: 0; }
        .cs-label {
          margin: 0 0 4px;
          font-size: 0.8125rem;
          font-weight: 600;
          color: #4A4640;
        }
        .cs-value {
          margin: 0;
          font-size: 0.9375rem;
          font-weight: 400;
          line-height: 1.7;
          color: #7E7768;
          white-space: pre-line;
          overflow-wrap: anywhere;
        }
        .cs-link {
          display: inline-block;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .cs-link:hover { color: #4A4640; text-decoration: underline; text-underline-offset: 3px; }
        .cs-link:focus-visible,
        .cs-wa:focus-visible { outline: 2px solid #8B5E3C; outline-offset: 3px; }

        /* ── Foto + tombol WhatsApp ── */
        .cs-photo {
          position: relative;
          min-height: clamp(220px, 55vw, 340px);
          background: #f0ebe3;
          overflow: hidden;
        }
        .cs-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .cs-wa {
          position: absolute;
          right: clamp(16px, 3vw, 32px);
          bottom: clamp(16px, 3vw, 32px);
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 22px;
          border-radius: 999px;
          background: #25D366;
          color: #fff;
          font-family: ${FONT};
          font-size: 0.9375rem;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.3);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .cs-wa:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4); }

        /* ── Peta ── */
        .cs-map {
          border-top: 1px solid #f0ebe3;
          height: clamp(240px, 40vw, 360px);
        }
        .cs-map iframe { width: 100%; height: 100%; border: 0; display: block; }

        /* ── Footer: logo + penghargaan ── */
        .cs-foot {
          border-top: 1px solid #f0ebe3;
          padding: clamp(24px, 4vw, 40px) clamp(20px, 5vw, 80px);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px 32px;
        }
        .cs-logo { width: clamp(120px, 18vw, 170px); height: auto; display: block; }
        .cs-awards { display: flex; flex-wrap: wrap; align-items: center; gap: clamp(10px, 2vw, 18px); }
        .cs-awards img {
          width: clamp(40px, 6vw, 56px);
          height: clamp(40px, 6vw, 56px);
          object-fit: contain;
          display: block;
        }

        /* ── Desktop: detail kiri, foto kanan setinggi blok ── */
        @media (min-width: 900px) {
          .cs-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
          .cs-photo { min-height: 420px; }
        }

        /* ── Mobile kecil: tombol WA tetap muat ── */
        @media (max-width: 380px) {
          .cs-wa { padding: 10px 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-wa, .cs-link { transition: none; }
          .cs-wa:hover { transform: none; }
        }
      `}</style>

      <section className="cs">
        {/* ══ ATAS: Detail kontak | Foto ══ */}
        <div className="cs-top">
          <div className="cs-info">
            <h2 className="cs-heading">CONTACT US</h2>

            <div className="cs-grid">
              <Item
                label="Office"
                value={
                  texts.contact_office ||
                  "Sekarpetak RT.02,\nBangunjiwo, Kasihan,\nBantul, Yogyakarta"
                }
              />
              <Item
                label="Factory"
                value={
                  texts.contact_factory ||
                  "Jl. Solo–Purwodadi,\nDusun II, Karangjati,\nKec. Kalijambe, Kabupaten Sragen,\nJateng"
                }
              />
              <Item label="Phone" value={phone} href={toHref.phone(phone)} />
              <Item label="Email" value={email} href={toHref.email(email)} />
              <Item label="Instagram" value={ig} href={toHref.instagram(ig)} />
              <Item label="Website" value={web} href={toHref.web(web)} />
            </div>
          </div>

          <div className="cs-photo">
            {heroImage && (
              <img src={`${IMAGE_BASE_URL}${heroImage}`} alt="Voila Living" />
            )}
            <a className="cs-wa" href={waLink} target="_blank" rel="noreferrer">
              <WaIcon />
              Chat with us
            </a>
          </div>
        </div>

        {/* ══ TENGAH: Peta ══ */}
        <div className="cs-map">
          <iframe
            title="Voila Living Location"
            src="https://maps.google.com/maps?q=VOILA%20LIVING%20%2F%20TEAK%20IS%20BEAUTIFUL%2C%20Sekarpetak%20RT.02%20Bangunjiwo%20Kasihan%20Bantul%20Yogyakarta&output=embed"
            allowFullScreen
            loading="lazy"
          />
        </div>

        {/* ══ BAWAH: Logo + penghargaan ══ */}
        <div className="cs-foot">
          <img className="cs-logo" src={LogoVoila} alt="Voila Living" />
          <div className="cs-awards">
            {Array.from({ length: AWARD_COUNT }).map((_, i) => (
              <img
                key={i}
                src={IndonesianLegalWood}
                alt="Indonesian Legal Wood"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
