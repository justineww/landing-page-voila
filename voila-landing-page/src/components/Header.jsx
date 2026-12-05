import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import VoilaHorizontal from "../storage/LogoVoilaHorizontal.png";

const ACCENT = "#C9B99A"; // warna beige khas, dipakai hanya sebagai aksen garis

const navItems = [
  { label: "Home", to: "/" },
  { label: "Indoor", to: "/indoor" },
  { label: "Outdoor", to: "/outdoor" },
  { label: "Craft", to: "/craft" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Deteksi scroll (cek juga saat pertama kali dimuat)
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu mobile setiap pindah halaman
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Kunci scroll body saat menu mobile terbuka + tutup dengan tombol Esc
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  // Tutup menu otomatis jika layar diperbesar ke ukuran desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handleChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Halaman yang selalu memakai header solid
  const isSolidPage = ["/indoor", "/outdoor", "/craft", "/contact"].some((p) =>
    location.pathname.startsWith(p),
  );

  // Header solid: halaman solid, sudah di-scroll, atau menu mobile terbuka
  const isSolid = isSolidPage || isScrolled || menuOpen;

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
        isSolid
          ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12 md:h-20">
        {/* LOGO */}
        <Link to="/" className="flex-shrink-0" aria-label="Beranda">
          <img
            src={VoilaHorizontal}
            alt="Indonesian Legal Wood"
            className="h-auto w-20 sm:w-24"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              if (e.currentTarget.nextSibling) {
                e.currentTarget.nextSibling.style.display = "flex";
              }
            }}
          />
          {/* Fallback logo */}
          <div
            className="h-12 w-12 flex-col items-center justify-center rounded-full bg-green-800 text-center text-[8px] font-bold leading-tight text-white"
            style={{ display: "none" }}
          >
            Indonesian
            <br />
            LEGAL
            <br />
            Wood
          </div>
        </Link>

        {/* NAVIGASI DESKTOP & TABLET */}
        <nav
          className="hidden items-center gap-5 md:flex lg:gap-9"
          aria-label="Navigasi utama"
        >
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 lg:text-sm ${
                  isSolid
                    ? active
                      ? "text-stone-900"
                      : "text-stone-500 hover:text-stone-900"
                    : active
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  style={{ backgroundColor: ACCENT }}
                />
              </Link>
            );
          })}
        </nav>

        {/* TOMBOL HAMBURGER (MOBILE) */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className={`relative flex h-10 w-10 items-center justify-center rounded-sm transition-colors md:hidden ${
            isSolid ? "text-stone-900" : "text-white"
          }`}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
              menuOpen ? "rotate-45" : "-translate-y-[7px]"
            }`}
          />
          <span
            className={`absolute h-px w-6 bg-current transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
              menuOpen ? "-rotate-45" : "translate-y-[7px]"
            }`}
          />
        </button>
      </div>

      {/* MENU MOBILE */}
      <div
        id="mobile-menu"
        className={`overflow-hidden bg-white transition-[max-height] duration-300 ease-in-out md:hidden ${
          menuOpen ? "max-h-[28rem] border-t border-stone-100" : "max-h-0"
        }`}
      >
        <nav
          className="flex flex-col px-5 pb-4 pt-2 sm:px-8"
          aria-label="Navigasi mobile"
        >
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between border-b border-stone-100 py-4 text-sm font-medium tracking-[0.14em] uppercase transition-colors last:border-b-0 ${
                  active
                    ? "text-stone-900"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: ACCENT }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
