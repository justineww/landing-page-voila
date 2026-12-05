import { useState } from "react";
import { FONT } from "../../constants/home";

import { API_URL } from "../../constants/api";
import catalogPdf from "../../storage/VoilaKatalog2026.pdf";

// Palet sama dengan WelcomeSection / ContactSection / Header
const COLORS = {
  heading: "#7C7669", // judul & tombol
  body: "#7A746C", // teks isi (sedikit lebih tua agar terbaca di atas glass)
  label: "#4A453F", // label & teks input
  line: "rgba(124, 118, 105, 0.35)", // garis input di atas glass
  lineFocus: "#7C7669",
  placeholder: "#A39B90",
  accent: "#8B5E3C", // fokus (coklat kayu, sama dengan header)
  error: "#B85C38",
  errorBg: "rgba(253, 240, 236, 0.85)",
  errorBorder: "#F5C6B5",
};

const EMPTY_FORM = { name: "", email: "", message: "" };

/* Picu unduhan PDF tanpa kena popup-blocker (dipanggil setelah await) */
const triggerDownload = (url) => {
  const a = document.createElement("a");
  a.href = url;
  a.download = "Voila-Katalog-2026.pdf";
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const FileIcon = () => (
  <svg
    width="20"
    height="24"
    viewBox="0 0 20 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 1h9l6 6v15a1 1 0 01-1 1H3a1 1 0 01-1-1V2a1 1 0 011-1z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 1v6h6M6 13h8M6 17h6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const DownloadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Nama wajib diisi";
    if (!form.email.trim()) {
      next.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Format email tidak valid";
    }
    if (!form.message.trim()) next.message = "Pesan wajib diisi";
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(`${API_URL}/api/catalog-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        triggerDownload(catalogPdf);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
  };

  /* Satu field (label + input/textarea + pesan error).
     Dipanggil sebagai fungsi, bukan komponen, agar input tidak kehilangan fokus. */
  const Field = ({
    name,
    label,
    type = "text",
    placeholder,
    autoComplete,
    multiline,
  }) => {
    const hasError = Boolean(errors[name]);
    const common = {
      id: name,
      name,
      value: form[name],
      onChange: handleChange,
      placeholder,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `${name}-error` : undefined,
      className: `ct-input${hasError ? " ct-input--error" : ""}`,
    };
    return (
      <div className="ct-field">
        <label className="ct-label" htmlFor={name}>
          {label}
        </label>
        {multiline ? (
          <textarea {...common} rows={4} />
        ) : (
          <input {...common} type={type} autoComplete={autoComplete} />
        )}
        {hasError && (
          <p className="ct-error" id={`${name}-error`}>
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');

        /* ── Skala tipografi (satu keluarga font, 4 ukuran) ──
           heading : clamp(2rem, 5vw, 3.4rem) / 300  → sama dengan "Welcome"
           label   : 0.8125rem / 600
           isi     : 0.9375rem / 400
           kecil   : 0.8125rem / 400 (catatan & error)                    */

        .ct-page {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          overflow: hidden;
          font-family: ${FONT};
          color: ${COLORS.body};
          /* latar hangat: krem -> pasir -> krem */
          background: linear-gradient(160deg, #F8F4EC 0%, #EFE6D6 48%, #F6F1E7 100%);
          /* ruang untuk header fixed (h-16 di mobile, h-20 di md+) */
          padding: calc(64px + clamp(32px, 6vw, 72px)) clamp(20px, 5vw, 80px) clamp(48px, 8vw, 96px);
        }
        .ct-page *, .ct-page *::before, .ct-page *::after { box-sizing: border-box; }

        /* ── Blob warna di belakang (ini yang "ditembus" oleh glass) ── */
        .ct-blob {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
        }
        .ct-blob--wood {   /* coklat kayu, kanan atas */
          top: -8%;
          right: -10%;
          width: clamp(280px, 48vw, 620px);
          height: clamp(280px, 48vw, 620px);
          background: radial-gradient(circle, rgba(201, 160, 112, 0.75) 0%, rgba(201, 160, 112, 0) 70%);
        }
        .ct-blob--sage {   /* hijau lembut senada logo, kiri bawah */
          bottom: -12%;
          left: -12%;
          width: clamp(260px, 44vw, 560px);
          height: clamp(260px, 44vw, 560px);
          background: radial-gradient(circle, rgba(163, 190, 128, 0.6) 0%, rgba(163, 190, 128, 0) 70%);
        }
        .ct-blob--sand {   /* pasir terang, tengah */
          top: 38%;
          left: 34%;
          width: clamp(200px, 30vw, 400px);
          height: clamp(200px, 30vw, 400px);
          background: radial-gradient(circle, rgba(255, 244, 222, 0.9) 0%, rgba(255, 244, 222, 0) 70%);
        }

        .ct-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(32px, 6vw, 56px);
        }

        /* ── Kolom kiri: judul + penjelasan ── */
        .ct-intro { display: flex; flex-direction: column; gap: 20px; }
        .ct-heading {
          margin: 0;
          color: ${COLORS.heading};
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: 0.06em;
        }
        .ct-lead {
          margin: 0;
          max-width: 420px;
          font-size: 0.9375rem;
          line-height: 1.75;
        }

        /* Elemen kaca (kartu form & chip file) */
        .ct-glass {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.32));
          -webkit-backdrop-filter: blur(22px) saturate(160%);
          backdrop-filter: blur(22px) saturate(160%);
          border: 1px solid rgba(255, 255, 255, 0.7);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.8),
            0 20px 50px -20px rgba(90, 62, 38, 0.3);
        }

        .ct-file {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          align-self: flex-start;
          margin-top: 4px;
          padding: 12px 18px;
          border-radius: 14px;
          color: ${COLORS.heading};
        }
        .ct-file-text { margin: 0; font-size: 0.9375rem; font-weight: 500; color: ${COLORS.label}; }
        .ct-file-sub  { margin: 0; font-size: 0.8125rem; color: ${COLORS.body}; }

        /* ── Kolom kanan: kartu glass berisi form ── */
        .ct-form {
          width: 100%;
          max-width: 540px;
          padding: clamp(24px, 5vw, 44px);
          border-radius: 24px;
        }

        .ct-field { margin-bottom: 28px; }
        .ct-label {
          display: block;
          margin-bottom: 6px;
          font-size: 0.8125rem;
          font-weight: 600;
          color: ${COLORS.label};
        }
        .ct-input {
          display: block;
          width: 100%;
          border: none;
          border-bottom: 1px solid ${COLORS.line};
          border-radius: 0;
          background: transparent;
          padding: 8px 0 12px;
          font-family: ${FONT};
          font-size: 0.9375rem;
          font-weight: 400;
          color: ${COLORS.label};
          outline: none;
          transition: border-color 0.25s ease;
          resize: none;
        }
        textarea.ct-input { min-height: 96px; }
        .ct-input::placeholder { color: ${COLORS.placeholder}; }
        .ct-input:focus { border-bottom-color: ${COLORS.lineFocus}; }
        .ct-input--error, .ct-input--error:focus { border-bottom-color: ${COLORS.error}; }
        .ct-error {
          margin: 6px 0 0;
          font-size: 0.8125rem;
          color: ${COLORS.error};
        }

        .ct-actions {
          margin-top: 36px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px 20px;
        }
        .ct-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 32px;
          border: none;
          border-radius: 999px;
          background: ${COLORS.heading};
          color: #fff;
          font-family: ${FONT};
          font-size: 0.9375rem;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          box-shadow: 0 8px 20px -8px rgba(90, 62, 38, 0.5);
          transition: background 0.25s ease, transform 0.2s ease;
        }
        .ct-btn:hover { background: #6A6458; transform: translateY(-1px); }
        .ct-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .ct-btn:focus-visible,
        .ct-link-btn:focus-visible { outline: 2px solid ${COLORS.accent}; outline-offset: 3px; }
        .ct-note { margin: 0; font-size: 0.8125rem; line-height: 1.5; }

        .ct-banner {
          margin-top: 20px;
          padding: 12px 16px;
          border: 1px solid ${COLORS.errorBorder};
          border-radius: 12px;
          background: ${COLORS.errorBg};
          color: ${COLORS.error};
          font-size: 0.875rem;
          line-height: 1.5;
        }

        /* ── Tampilan sukses ── */
        .ct-success { animation: ctFade 0.4s ease; }
        .ct-success-title {
          margin: 0 0 12px;
          color: ${COLORS.heading};
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 300;
          letter-spacing: 0.04em;
        }
        .ct-success-text { margin: 0 0 28px; font-size: 0.9375rem; line-height: 1.75; }
        .ct-link-btn {
          display: block;
          margin-top: 16px;
          padding: 0;
          border: none;
          background: none;
          font-family: ${FONT};
          font-size: 0.8125rem;
          color: ${COLORS.body};
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }
        .ct-link-btn:hover { color: ${COLORS.label}; }
        @keyframes ctFade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

        /* ── Tablet & desktop ── */
        @media (min-width: 768px) {
          .ct-page { padding-top: calc(80px + clamp(32px, 6vw, 72px)); }
        }
        @media (min-width: 900px) {
          .ct-inner {
            grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
            gap: clamp(48px, 7vw, 96px);
            align-items: center;
          }
          .ct-form { justify-self: end; }
        }

        /* ── Mobile: blur lebih ringan agar tetap mulus ── */
        @media (max-width: 767px) {
          .ct-blob { filter: blur(50px); }
        }
        @media (max-width: 480px) {
          .ct-actions { flex-direction: column; align-items: stretch; }
          .ct-btn { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ct-success { animation: none; }
          .ct-input, .ct-btn { transition: none; }
          .ct-btn:hover { transform: none; }
        }
      `}</style>

      <main className="ct-page">
        {/* Blob warna latar */}
        <span className="ct-blob ct-blob--wood" aria-hidden="true" />
        <span className="ct-blob ct-blob--sage" aria-hidden="true" />
        <span className="ct-blob ct-blob--sand" aria-hidden="true" />

        <div className="ct-inner">
          {/* ── KIRI: judul & penjelasan ── */}
          <div className="ct-intro">
            <h1 className="ct-heading">
              Download Our
              <br />
              Catalogue
            </h1>
            <p className="ct-lead">
              Temukan koleksi furnitur outdoor eksklusif kami. Isi formulir
              singkat untuk mendapatkan katalog lengkap 2026.
            </p>
            <div className="ct-file ct-glass">
              <FileIcon />
              <div>
                <p className="ct-file-text">Catalogue 2026</p>
                <p className="ct-file-sub">File PDF</p>
              </div>
            </div>
          </div>

          {/* ── KANAN: kartu glass (form / sukses) ── */}
          <div className="ct-form ct-glass">
            {status === "success" ? (
              <div className="ct-success" role="status">
                <h2 className="ct-success-title">Terima kasih!</h2>
                <p className="ct-success-text">
                  Data Anda sudah kami terima dan katalog sedang diunduh. Jika
                  unduhan tidak dimulai, klik tombol di bawah.
                </p>
                <a
                  className="ct-btn"
                  href={catalogPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DownloadIcon />
                  Unduh katalog PDF
                </a>
                <button
                  type="button"
                  className="ct-link-btn"
                  onClick={handleReset}
                >
                  Kembali ke formulir
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {Field({
                  name: "name",
                  label: "Nama lengkap",
                  placeholder: "Masukkan nama Anda",
                  autoComplete: "name",
                })}
                {Field({
                  name: "email",
                  label: "Alamat email",
                  type: "email",
                  placeholder: "contoh@email.com",
                  autoComplete: "email",
                })}
                {Field({
                  name: "message",
                  label: "Pesan",
                  placeholder: "Ceritakan kebutuhan atau pertanyaan Anda",
                  multiline: true,
                })}

                <div className="ct-actions">
                  <button
                    type="submit"
                    className="ct-btn"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? "Mengirim..." : "Unduh katalog"}
                  </button>
                  <p className="ct-note">
                    PDF terunduh otomatis
                    <br />
                    setelah formulir terkirim.
                  </p>
                </div>

                {status === "error" && (
                  <div className="ct-banner" role="alert">
                    Terjadi kesalahan saat mengirim. Periksa koneksi Anda lalu
                    coba lagi.
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
