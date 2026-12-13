import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { MODULES, STUDIO_CONFIG } from "../data/studioData";
import { buildWhatsAppUrl } from "../utils/leadsStorage";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  const waUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, {
    name: "Client",
    shootType: "Studio Enquiry",
    message: "Hello Bharat Digital Studio (Since 2003), I visited your website.",
  });

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-stone-950 text-stone-300 border-t border-stone-800 pb-16 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center space-y-3">
          <Link
            to="/"
            onClick={handleScrollTop}
            aria-label={`${STUDIO_CONFIG.brandName} - Back to Home`}
            className="inline-flex items-center justify-center focus:outline-none hover:opacity-90 active:scale-95 transition"
          >
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt={STUDIO_CONFIG.brandName}
                onError={() => setLogoError(true)}
                className="h-20 sm:h-24 w-auto max-w-[300px] sm:max-w-[360px] object-contain invert brightness-0 mx-auto select-none"
              />
            ) : (
              <h3 className="text-xl font-bold text-white">{STUDIO_CONFIG.brandName}</h3>
            )}
          </Link>

          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            {STUDIO_CONFIG.established} • {STUDIO_CONFIG.city}
          </p>
          <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
            {STUDIO_CONFIG.tagline}
          </p>
          <div className="flex items-center justify-center gap-3 pt-1">
            {STUDIO_CONFIG.socialLinks.instagram && (
              <a
                href={STUDIO_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg bg-white/5 hover:bg-amber-700 text-stone-200 transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {STUDIO_CONFIG.socialLinks.facebook && (
              <a
                href={STUDIO_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-lg bg-white/5 hover:bg-amber-700 text-stone-200 transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
            )}
            {STUDIO_CONFIG.socialLinks.youtube && (
              <a
                href={STUDIO_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-lg bg-white/5 hover:bg-amber-700 text-stone-200 transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
            Photography & Studio Modules
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <Link to="/" onClick={handleScrollTop} className="hover:text-amber-300 transition">
                Home
              </Link>
            </li>
            {MODULES.map((mod) => (
              <li key={mod.id}>
                <Link to={mod.path} onClick={handleScrollTop} className="hover:text-amber-300 transition">
                  {mod.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact-quotation" onClick={handleScrollTop} className="hover:text-amber-300 transition">
                Contact & Quotation
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
            Visit & Contact Studio
          </h4>
          <a
            href={STUDIO_CONFIG.mapQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2.5 hover:text-amber-300 transition"
          >
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{STUDIO_CONFIG.address}</span>
          </a>
          <a
            href={`tel:${STUDIO_CONFIG.phoneRaw}`}
            className="flex items-center gap-2.5 hover:text-amber-300 transition"
          >
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{STUDIO_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${STUDIO_CONFIG.email}`}
            className="flex items-center gap-2.5 hover:text-amber-300 transition break-all"
          >
            <Mail className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{STUDIO_CONFIG.email}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-stone-900 py-4 px-4 sm:px-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {STUDIO_CONFIG.brandName} ({STUDIO_CONFIG.established}). All rights reserved.
      </div>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 p-3.5 sm:px-4 sm:py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs sm:text-sm font-semibold shadow-lg transition"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </footer>
  );
}
