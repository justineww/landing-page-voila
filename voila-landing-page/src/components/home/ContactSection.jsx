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

/* ─── ikon kecil (stroke, mengikuti warna teks) ───────────── */
const Icon = ({ children }) => (
  <svg
    className="cs-icon"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS = {
  phone: (
    <Icon>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </Icon>
  ),
  email: (
    <Icon>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,6 12,13 2,6" />
    </Icon>
  ),
  instagram: (
    <Icon>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </Icon>
  ),
  web: (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Icon>
  ),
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

/* ─── satu item kontak: label kecil (+ikon) + isi ─────────── */
const Item = ({ label, value, href, icon }) => (
  <div className="cs-item">
    <p className="cs-label">
      {icon && ICONS[icon]}
      {label}
    </p>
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
const ContactSection = ({
  texts: textsProp,
  contactImage: contactImageProp,
}) => {
  const texts = textsProp ?? {};
  const contactImage = Array.isArray(contactImageProp) ? contactImageProp : [];

  const phone = texts.contact_phone || "+62 813 2657 7242";
  const email = texts.contact_email || "opsvoilaliving@gmail.com";
  const ig = texts.contact_ig || "@voilaliving_living_indonesia";
  const web = texts.contact_web || "www.voilaliving.com";

  const waLink = `https://wa.me/${phone.replace(/\D/g, "")}`;
  const heroImage = contactImage[0]?.image_url;

  return (
    <>
      <style>{`
        /* ── Skala tipografi (satu keluarga font) ──
           heading : clamp(2rem, 5vw, 3.4rem) / 300  → sama dengan "Welcome"
           label   : 0.8125rem / 600
           isi     : 0.9375rem / 400
           tombol  : 0.9375rem / 600                                     */
        .cs {
          /* Teks sejajar dengan kontainer 1600px di layar besar; foto & peta tetap full-bleed */
          --gutter: max(clamp(20px, 5vw, 80px), calc((100vw - 1600px) / 2));
          width: 100%;
          background: #fff;
          font-family: ${FONT};
          color: #7E7768;
          overflow: hidden;
        }
        .cs *, .cs *::before, .cs *::after { box-sizing: border-box; }

        /* ═════ BARIS ATAS: logo + penghargaan | foto ═════ */
        .cs-top {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
        }

        .cs-brand {
          padding: clamp(32px, 6vw, 64px) var(--gutter);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: clamp(24px, 4vw, 40px);
          text-align: center;
        }
        .cs-logo {
          width: clamp(200px, 36vw, 380px);
          height: auto;
          display: block;
        }
        .cs-awards {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: clamp(10px, 2vw, 18px);
        }
        .cs-awards img {
          width: clamp(52px, 12vw, 80px);
          height: clamp(52px, 12vw, 80px);
          object-fit: contain;
          display: block;
        }

        /* Foto + tombol WhatsApp */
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
          left: 0;
          right: 0;
          margin-inline: auto;
          width: fit-content;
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

        /* ═════ BARIS BAWAH: peta | contact us ═════ */
        .cs-bottom {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          border-top: 1px solid #f0ebe3;
        }

        .cs-map {
          order: 2;
          height: clamp(260px, 55vw, 360px);
          background: #f0ebe3;
        }
        .cs-map iframe { width: 100%; height: 100%; border: 0; display: block; }

        .cs-info {
          order: 1;
          padding: clamp(32px, 6vw, 56px) var(--gutter);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          gap: clamp(24px, 4vw, 36px);
        }
        .cs-heading {
          margin: 0;
          color: #7C7669;
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: 0.06em;
        }

        /* Dua kolom: alamat | kontak (otomatis jadi 1 kolom jika sempit) */
        .cs-cols {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          gap: 28px clamp(24px, 4vw, 56px);
        }
        .cs-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
          min-width: 0;
        }

        .cs-item { min-width: 0; }
        .cs-label {
          margin: 0 0 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.8125rem;
          font-weight: 600;
          color: #4A4640;
        }
        .cs-icon { flex-shrink: 0; color: #7E7768; }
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

        /* ═════ DESKTOP (≥ 900px) ═════ */
        @media (min-width: 900px) {
          .cs-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }

          .cs-brand {
            align-items: flex-start;
            text-align: left;
          }
          .cs-awards { justify-content: flex-start; }
          .cs-awards img {
            width: clamp(56px, 5.5vw, 96px);
            height: clamp(56px, 5.5vw, 96px);
          }

          .cs-photo { min-height: 400px; }
          .cs-wa {
            left: auto;
            right: clamp(16px, 3vw, 32px);
            margin-inline: 0;
          }

          .cs-bottom { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
          .cs-map { order: 1; height: auto; min-height: 360px; }
          .cs-info {
            order: 2;
            align-items: flex-start;
            text-align: left;
            padding-left: clamp(32px, 4vw, 64px);
          }
          .cs-label { justify-content: flex-start; }
        }

        /* ═════ LAYAR SANGAT LEBAR (> 1920px) ═════ */
        @media (min-width: 1921px) {
          .cs-photo { min-height: 480px; }
          .cs-map { min-height: 420px; }
          .cs-value { font-size: 1rem; }
          .cs-logo { width: 440px; }
          .cs-awards img { width: 112px; height: 112px; }
        }

        /* ═════ MOBILE KECIL ═════ */
        @media (max-width: 380px) {
          .cs-wa { padding: 10px 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-wa, .cs-link { transition: none; }
          .cs-wa:hover { transform: none; }
        }
      `}</style>

      <section className="cs">
        {/* ══ ATAS: Logo + penghargaan | Foto ══ */}
        <div className="cs-top">
          <div className="cs-brand">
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

        {/* ══ BAWAH: Peta | Contact us ══ */}
        <div className="cs-bottom">
          <div className="cs-map">
            <iframe
              title="Voila Living Location"
              src="https://maps.google.com/maps?q=VOILA%20LIVING%20%2F%20TEAK%20IS%20BEAUTIFUL%2C%20Sekarpetak%20RT.02%20Bangunjiwo%20Kasihan%20Bantul%20Yogyakarta&output=embed"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="cs-info">
            <h2 className="cs-heading">CONTACT US</h2>

            <div className="cs-cols">
              {/* Kolom alamat */}
              <div className="cs-col">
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
              </div>

              {/* Kolom kontak */}
              <div className="cs-col">
                <Item
                  icon="phone"
                  label="Phone"
                  value={phone}
                  href={toHref.phone(phone)}
                />
                <Item
                  icon="email"
                  label="Email"
                  value={email}
                  href={toHref.email(email)}
                />
                <Item
                  icon="instagram"
                  label="Instagram"
                  value={ig}
                  href={toHref.instagram(ig)}
                />
                <Item
                  icon="web"
                  label="Website"
                  value={web}
                  href={toHref.web(web)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
