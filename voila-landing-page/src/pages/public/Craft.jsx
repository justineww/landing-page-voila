import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { FONT } from "../../constants/home";

import { API_URL } from "../../constants/api";
const IMAGE_BASE_URL = `${API_URL}/uploads/`;

const Craft = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch produk dari backend, filter category Craft
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const data = await res.json();
        if (data.success) {
          const craftProducts = data.data.filter(
            (p) => p.category?.toLowerCase() === "craft",
          );
          setProducts(craftProducts);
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

        .cr-page {
          width: 100%;
          min-height: 100vh;
          background: #fff;
          font-family: ${FONT};
          color: #8A847D;
          display: flex;
          flex-direction: column;
        }
        .cr-page *, .cr-page *::before, .cr-page *::after { box-sizing: border-box; }

        /* ruang untuk header fixed (h-16 di mobile, h-20 di md+) */
        .cr-main { flex: 1; padding-top: 64px; }
        @media (min-width: 768px) { .cr-main { padding-top: 80px; } }

        .cr-state {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 60vh;
          padding: 0 20px;
          text-align: center;
          font-size: 0.9375rem;
          color: #A39B90;
        }

        .cr-section { padding: clamp(40px, 7vw, 64px) 0 clamp(32px, 6vw, 56px); }

        /* ── Judul dua warna: "Craft" gelap + nama kategori coklat ── */
        .cr-heading {
          margin: 0 0 clamp(28px, 5vw, 48px);
          padding: 0 clamp(20px, 5vw, 80px);
          text-align: center;
          color: #2E2720;            /* warna kata "Craft" */
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: 0.02em;
        }
        .cr-heading-sub {
          color: #7B4724;            /* warna nama kategori (Stool, dst.) */
          font-weight: 300;
        }

        /* ── Grid produk: 2 → 3 → 4 → 5 kolom ── */
        .cr-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(8px, 1.5vw, 14px);
          padding: 0 clamp(16px, 5vw, 80px);
        }
        @media (min-width: 640px)  { .cr-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (min-width: 900px)  { .cr-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        @media (min-width: 1200px) { .cr-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

        .cr-card {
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
        .cr-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .cr-card:hover img { transform: scale(1.05); }
        .cr-card:focus-visible,
        .cr-btn:focus-visible,
        .cr-close:focus-visible { outline: 2px solid #8B5E3C; outline-offset: 3px; }

        /* ── Lightbox ── */
        .cr-overlay {
          position: fixed;
          inset: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          background: rgba(0, 0, 0, 0.85);
        }
        .cr-modal {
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
        .cr-modal-img {
          width: 100%;
          aspect-ratio: 4 / 3;
          flex-shrink: 0;
          background: #f3f3f3;
        }
        .cr-modal-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .cr-modal-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(24px, 5vw, 40px);
        }
        @media (min-width: 768px) {
          .cr-modal { flex-direction: row; max-height: 85vh; overflow: hidden; }
          .cr-modal-img { width: 50%; aspect-ratio: auto; }
          .cr-modal-info { width: 50%; overflow-y: auto; }
        }

        .cr-code { margin: 0 0 6px; font-size: 0.8125rem; font-weight: 500; color: #A8956F; }
        .cr-title {
          margin: 0 0 6px;
          color: #4A453F;
          font-size: clamp(1.5rem, 3vw, 1.8rem);
          font-weight: 400;
          line-height: 1.2;
        }
        .cr-cat { margin: 0 0 20px; font-size: 0.8125rem; color: #A39B90; }
        .cr-divider { height: 1px; margin-bottom: 20px; background: #E5E0D8; }
        .cr-desc { margin: 0; font-size: 0.9375rem; line-height: 1.75; color: #8A847D; white-space: pre-line; }

        .cr-btn {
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
        .cr-btn:hover { background: #C9B99A; color: #fff; }

        .cr-close {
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
          .cr-card img, .cr-btn { transition: none; }
          .cr-card:hover img { transform: none; }
        }
      `}</style>

      <div className="cr-page">
        <Header />

        {/* MAIN CONTENT */}
        <div className="cr-main">
          {loading ? (
            <div className="cr-state">Memuat produk...</div>
          ) : subCategories.length === 0 ? (
            <div className="cr-state">Belum ada produk Craft.</div>
          ) : (
            subCategories.map((subCat) => (
              <section key={subCat} className="cr-section">
                <h2 className="cr-heading">
                  Craft <span className="cr-heading-sub">{subCat}</span>
                </h2>

                <div className="cr-grid">
                  {grouped[subCat].map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      className="cr-card"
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
            className="cr-overlay"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.title}
          >
            <div className="cr-modal" onClick={(e) => e.stopPropagation()}>
              <div className="cr-modal-img">
                <img
                  src={`${IMAGE_BASE_URL}${selectedProduct.image_url}`}
                  alt={selectedProduct.title}
                />
              </div>

              <div className="cr-modal-info">
                <p className="cr-code">{selectedProduct.product_code}</p>
                <h3 className="cr-title">{selectedProduct.title}</h3>
                <p className="cr-cat">
                  {selectedProduct.category} — {selectedProduct.sub_category}
                </p>
                <div className="cr-divider" />
                <p className="cr-desc">
                  {selectedProduct.description || "Tidak ada deskripsi produk."}
                </p>
                <button
                  type="button"
                  className="cr-btn"
                  onClick={() => setSelectedProduct(null)}
                >
                  Tutup
                </button>
              </div>

              <button
                type="button"
                className="cr-close"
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

export default Craft;
