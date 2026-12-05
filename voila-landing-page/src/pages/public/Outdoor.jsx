import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { FONT } from "../../constants/home";

import { API_URL } from "../../constants/api";
const IMAGE_BASE_URL = `${API_URL}/uploads/`;

const Outdoor = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch produk dari backend, filter category Outdoor
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const data = await res.json();
        if (data.success) {
          const outdoorProducts = data.data.filter(
            (p) => p.category?.toLowerCase() === "outdoor",
          );
          setProducts(outdoorProducts);
        }
      } catch (err) {
        console.error("Gagal mengambil produk:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Kelompokkan produk berdasarkan sub_category
  const grouped = products.reduce((acc, product) => {
    const key = product.sub_category || "Lainnya";
    if (!acc[key]) acc[key] = [];
    acc[key].push(product);
    return acc;
  }, {});

  const subCategories = Object.keys(grouped);

  // Tutup lightbox dengan Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Kunci scroll halaman saat lightbox terbuka
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  return (
    <>
      <style>{`
        /* ── Skala tipografi (satu keluarga font, 4 ukuran) ──
           heading : clamp(2rem, 5vw, 3.4rem)
           judul   : clamp(1.5rem, 3vw, 1.8rem) / 400  (nama produk di lightbox)
           isi     : 0.9375rem / 400
           kecil   : 0.8125rem / 400–500 (kode, kategori, tombol)          */

        .out-page {
          width: 100%;
          min-height: 100vh;
          background: #fff;
          font-family: ${FONT};
          color: #8A847D;
          display: flex;
          flex-direction: column;
        }
        .out-page *, .out-page *::before, .out-page *::after { box-sizing: border-box; }

        /* ruang untuk header fixed (h-16 di mobile, h-20 di md+) */
        .out-main { flex: 1; padding-top: 64px; }
        @media (min-width: 768px) { .out-main { padding-top: 80px; } }

        .out-state {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 60vh;
          padding: 0 20px;
          text-align: center;
          font-size: 0.9375rem;
          color: #A39B90;
        }

        .out-section { padding: clamp(40px, 7vw, 64px) 0 clamp(32px, 6vw, 56px); }

        /* ── Judul dua warna: "Outdoor" gelap + nama kategori coklat ── */
        .out-heading {
          margin: 0 0 clamp(28px, 5vw, 48px);
          padding: 0 clamp(20px, 5vw, 80px);
          text-align: center;
          color: #2E2720;            /* warna kata "Outdoor" */
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: 0.02em;
        }
        .out-heading-sub {
          color: #7B4724;            /* warna nama kategori (Stool, dst.) */
          font-weight: 300;
        }

        /* ── Grid produk: 2 → 3 → 4 → 5 kolom ── */
        .out-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(8px, 1.5vw, 14px);
          padding: 0 clamp(16px, 5vw, 80px);
        }
        @media (min-width: 640px)  { .out-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (min-width: 900px)  { .out-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        @media (min-width: 1200px) { .out-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

        .out-card {
          display: block;
          width: 100%;
          padding: 0;
          border: none;
          border-radius: 20px;
          overflow: hidden;
          background: #F0EBE3;
          aspect-ratio: 1 / 1;
          cursor: pointer;
        }
        .out-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .out-card:hover img { transform: scale(1.05); }
        .out-card:focus-visible,
        .out-btn:focus-visible,
        .out-close:focus-visible { outline: 2px solid #8B5E3C; outline-offset: 3px; }

        /* ── Lightbox ── */
        .out-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          background: rgba(0, 0, 0, 0.85);
        }
        .out-modal {
          position: relative;
          display: flex;
          flex-direction: column;
          width: 100%;
          max-width: 900px;
          max-height: 90vh;
          overflow-y: auto;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
        }
        .out-modal-img {
          width: 100%;
          aspect-ratio: 4 / 3;
          flex-shrink: 0;
          background: #f3f3f3;
        }
        .out-modal-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .out-modal-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(24px, 5vw, 40px);
        }
        @media (min-width: 768px) {
          .out-modal { flex-direction: row; max-height: 85vh; overflow: hidden; }
          .out-modal-img { width: 50%; aspect-ratio: auto; }
          .out-modal-info { width: 50%; overflow-y: auto; }
        }

        .out-code { margin: 0 0 6px; font-size: 0.8125rem; font-weight: 500; color: #A8956F; }
        .out-title {
          margin: 0 0 6px;
          color: #4A453F;
          font-size: clamp(1.5rem, 3vw, 1.8rem);
          font-weight: 400;
          line-height: 1.2;
        }
        .out-cat { margin: 0 0 20px; font-size: 0.8125rem; color: #A39B90; }
        .out-divider { height: 1px; margin-bottom: 20px; background: #E5E0D8; }
        .out-desc { margin: 0; font-size: 0.9375rem; line-height: 1.75; color: #8A847D; white-space: pre-line; }

        .out-btn {
          align-self: flex-start;
          margin-top: 28px;
          padding: 10px 28px;
          border: 1px solid #C9B99A;
          border-radius: 4px;
          background: transparent;
          color: #8A7A5E;
          font-family: ${FONT};
          font-size: 0.8125rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .out-btn:hover { background: #C9B99A; color: #fff; }

        .out-close {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.85);
          color: #6B655C;
          font-size: 1.5rem;
          line-height: 1;
          cursor: pointer;
          z-index: 2;
        }

        @media (prefers-reduced-motion: reduce) {
          .out-card img, .out-btn { transition: none; }
          .out-card:hover img { transform: none; }
        }
      `}</style>

      <div className="out-page">
        <Header />

        {/* MAIN CONTENT */}
        <div className="out-main">
          {loading ? (
            <div className="out-state">Memuat produk...</div>
          ) : subCategories.length === 0 ? (
            <div className="out-state">Belum ada produk Outdoor.</div>
          ) : (
            subCategories.map((subCat) => (
              <section key={subCat} className="out-section">
                <h2 className="out-heading">
                  Outdoor <span className="out-heading-sub">{subCat}</span>
                </h2>

                <div className="out-grid">
                  {grouped[subCat].map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      className="out-card"
                      onClick={() => setSelectedProduct(product)}
                      aria-label={`Lihat detail ${product.title}`}
                    >
                      <img
                        src={`${IMAGE_BASE_URL}${product.image_url}`}
                        alt={product.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </button>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* ============ LIGHTBOX ============ */}
        {selectedProduct && (
          <div
            className="out-overlay"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.title}
          >
            <div className="out-modal" onClick={(e) => e.stopPropagation()}>
              <div className="out-modal-img">
                <img
                  src={`${IMAGE_BASE_URL}${selectedProduct.image_url}`}
                  alt={selectedProduct.title}
                />
              </div>

              <div className="out-modal-info">
                <p className="out-code">{selectedProduct.product_code}</p>
                <h3 className="out-title">{selectedProduct.title}</h3>
                <p className="out-cat">
                  {selectedProduct.category} — {selectedProduct.sub_category}
                </p>
                <div className="out-divider" />
                <p className="out-desc">
                  {selectedProduct.description || "Tidak ada deskripsi produk."}
                </p>
                <button
                  type="button"
                  className="out-btn"
                  onClick={() => setSelectedProduct(null)}
                >
                  Tutup
                </button>
              </div>

              <button
                type="button"
                className="out-close"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Outdoor;
