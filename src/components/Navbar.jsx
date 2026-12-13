import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
// import { Bookmark, Menu, X } from "lucide-react";
import { Menu, X } from "lucide-react";
import { MODULES, STUDIO_CONFIG } from "../data/studioData";

export default function Navbar({ leadsCount, onOpenLeads }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const navItemClass = ({ isActive }) =>
    `px-2.5 py-1.5 rounded-lg text-xs lg:text-sm font-medium whitespace-nowrap transition ${
      isActive
        ? "bg-amber-900 text-white shadow-xs"
        : "text-stone-700 hover:bg-amber-900/10 hover:text-stone-950"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 border-stone-300 shadow-sm"
          : "bg-[#faf7f2]/95 border-stone-200"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-3 transition-all duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link
          to="/"
          onClick={handleNavClick}
          className="flex items-center shrink-0 focus:outline-none"
          aria-label={STUDIO_CONFIG.brandName}
        >
          <svg
            viewBox="0 0 330 56"
            className={`w-auto max-w-[180px] sm:max-w-[230px] lg:max-w-[260px] select-none transition-all duration-300 ${
              scrolled ? "h-8 sm:h-9 lg:h-10" : "h-9 sm:h-11 lg:h-12"
            }`}
            role="img"
            aria-label="Bharat Digital Studio"
          >
            <text
              x="2"
              y="26"
              fill="#78350f"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="700"
              fontSize="23"
              letterSpacing="0.6"
            >
              BHARAT
            </text>
            <text
              x="114"
              y="26"
              fill="#1c1917"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="700"
              fontSize="20"
              letterSpacing="0.8"
            >
              DIGITAL STUDIO
            </text>
            <line
              x1="2"
              y1="34"
              x2="324"
              y2="34"
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <text
              x="2"
              y="48"
              fill="#92400e"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="600"
              fontSize="10.5"
              letterSpacing="2"
            >
              ESTABLISHED SINCE 2003 • SOJAT CITY
            </text>
          </svg>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end onClick={handleNavClick} className={navItemClass}>
            Home
          </NavLink>
          {MODULES.map((mod) => (
            <NavLink
              key={mod.id}
              to={mod.path}
              onClick={handleNavClick}
              className={navItemClass}
            >
              {mod.navLabel}
            </NavLink>
          ))}
          <NavLink
            to="/contact-quotation"
            onClick={handleNavClick}
            className={navItemClass}
          >
            Contact & Quotation
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Saved Leads button temporarily hidden — uncomment when ready to use */}
          {/*
          <button
            type="button"
            onClick={onOpenLeads}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-stone-100 hover:bg-stone-200 active:scale-95 text-stone-800 border border-stone-200 whitespace-nowrap transition"
          >
            <Bookmark className="w-4 h-4 text-amber-800 shrink-0" />
            <span className="hidden sm:inline">Saved Leads</span>
            <span className="px-1.5 py-0.5 text-xs rounded-full bg-amber-900 text-white leading-none">
              {leadsCount}
            </span>
          </button>
          */}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 active:scale-95 transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-stone-200/60">
        <div
          className="h-full bg-amber-700 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1 animate-fade-up">
          <NavLink
            to="/"
            end
            onClick={handleNavClick}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium ${
                isActive ? "bg-amber-900 text-white" : "text-stone-700 hover:bg-stone-100"
              }`
            }
          >
            Home
          </NavLink>
          {MODULES.map((mod) => (
            <NavLink
              key={mod.id}
              to={mod.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive ? "bg-amber-900 text-white" : "text-stone-700 hover:bg-stone-100"
                }`
              }
            >
              {mod.title}
            </NavLink>
          ))}
          <NavLink
            to="/contact-quotation"
            onClick={handleNavClick}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium ${
                isActive ? "bg-amber-900 text-white" : "text-stone-700 hover:bg-stone-100"
              }`
            }
          >
            Contact & Quotation
          </NavLink>
        </div>
      )}
    </header>
  );
}
