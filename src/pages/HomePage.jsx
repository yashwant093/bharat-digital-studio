import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, MessageCircle, Award } from "lucide-react";
import { MODULES, GALLERY_ITEMS, STUDIO_CONFIG } from "../data/studioData";
import { buildWhatsAppUrl } from "../utils/leadsStorage";
import { useScrollReveal, useCountUp } from "../hooks/useScrollReveal";

// 1. Main Hero Background Image
const HERO_BG_IMAGE =
  "https://image.wedmegood.com/resized-nw/800X400/wp-content/uploads/2024/02/Collage_Fotor2.jpg";

// 2. Two Showcase Images Overlaid on Hero
const HERO_CARD_1 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2C_79oL3eBH6BBU_86bG6PDu0gEn8Npq5No4g_feREQ&s=10";
const HERO_CARD_2 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ZVODCtEAf5J2g8Io21wZW78bxX1eMptjC4CO_NiuJg&s=10";

function AnimatedCategoryCard({ mod, previewPhoto }) {
  const { ref, isVisible } = useScrollReveal();
  const cropClass =
    mod.id === "modeling" || mod.id === "baby" ? "object-top" : "object-center";

  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between reveal-card ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div>
        {previewPhoto && (
          <div className="overflow-hidden h-44 sm:h-48 bg-stone-200">
            <img
              src={previewPhoto.image}
              alt={mod.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${cropClass} hover:scale-105 transition-transform duration-500`}
            />
          </div>
        )}
        <div className="p-4 sm:p-5">
          <h3 className="text-base sm:text-lg font-bold text-stone-900">
            {mod.title}
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
            {mod.shortDesc}
          </p>
        </div>
      </div>
      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
        <Link
          to={mod.path}
          className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-amber-900 hover:text-white text-stone-900 font-semibold text-xs sm:text-sm transition"
        >
          <span>Open {mod.navLabel} Gallery</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}

export default function HomePage({ onSelectPackage }) {
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal();
  const yearsCount = useCountUp(23, 1200, statsVisible);

  const waEnquiryUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, {
    name: "Client",
    phone: "",
    shootType: "Quotation Enquiry",
    message: "Hello Bharat Digital Studio (Since 2003), please share quotation details.",
  });

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section with Main Hero Background + 2 Showcase Images */}
      <section className="relative bg-stone-950 text-white py-10 sm:py-20 lg:py-24 px-4 sm:px-6 overflow-hidden">
        <img
          src={HERO_BG_IMAGE}
          alt="Bharat Digital Studio Wedding Hero"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 animate-ken-burns pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/85 to-stone-950/60 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-2 animate-fade-up">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30 backdrop-blur-xs">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>{STUDIO_CONFIG.established}</span>
              </span>
              <a
                href={STUDIO_CONFIG.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start sm:items-center gap-1.5 px-3 py-1 rounded-2xl sm:rounded-full text-[11px] sm:text-xs font-medium bg-white/10 text-stone-200 hover:bg-white/20 backdrop-blur-xs transition leading-snug"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
                <span>{STUDIO_CONFIG.address}</span>
              </a>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight animate-fade-up-delay-1">
              {STUDIO_CONFIG.brandName}
            </h1>

            <p className="text-stone-200 text-sm sm:text-lg max-w-2xl leading-relaxed animate-fade-up-delay-2">
              Classic, clean, and dependable photography & studio services in Sojat—covering{" "}
              <strong className="text-white">Weddings</strong>,{" "}
              <strong className="text-white">Pre-Wedding Films</strong>,{" "}
              <strong className="text-white">Studio Services</strong>,{" "}
              <strong className="text-white">Modeling</strong>, and{" "}
              <strong className="text-white">Baby & Kids Shoots</strong>.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1 animate-fade-up-delay-2">
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-amber-600 hover:bg-amber-500 active:scale-95 text-white font-semibold text-xs sm:text-sm whitespace-nowrap shadow-md transition"
              >
                <span>Explore Galleries</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </a>

              <a
                href={`tel:${STUDIO_CONFIG.phoneRaw}`}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-xs whitespace-nowrap transition"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Call Studio</span>
              </a>

              <a
                href={waEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-xs sm:text-sm whitespace-nowrap shadow-md transition"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="#quotation"
                onClick={() =>
                  onSelectPackage({
                    shootType: "Wedding Photography & Videography",
                    packageName: "",
                    message: "",
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white text-stone-900 hover:bg-stone-100 active:scale-95 font-semibold text-xs sm:text-sm whitespace-nowrap shadow-md transition"
              >
                <span>Get Quotation</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto lg:max-w-none w-full">
            <div className="rounded-2xl aspect-[3/4] overflow-hidden bg-stone-900 border-2 border-white/25 shadow-2xl">
              <img
                src={HERO_CARD_1}
                alt="Bharat Digital Studio Showcase 1"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl aspect-[3/4] overflow-hidden bg-stone-900 border-2 border-white/25 shadow-2xl sm:mt-6">
              <img
                src={HERO_CARD_2}
                alt="Bharat Digital Studio Showcase 2"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        ref={statsRef}
        className={`bg-amber-950 text-amber-50 py-7 sm:py-8 px-4 sm:px-6 border-y border-amber-900/60 reveal-card ${
          statsVisible ? "is-visible" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 text-center">
          <div>
            <p className="text-xl sm:text-3xl font-bold text-amber-300">2003</p>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-0.5">Established Year</p>
          </div>
          <div>
            <p className="text-xl sm:text-3xl font-bold text-amber-300">{yearsCount}+</p>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-0.5">Years of Experience</p>
          </div>
          <div>
            <p className="text-xl sm:text-3xl font-bold text-amber-300">5</p>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-0.5">Dedicated Galleries</p>
          </div>
          <div>
            <p className="text-xl sm:text-3xl font-bold text-amber-300">Sojat</p>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-0.5">Rajpol Gate, Main Bazar</p>
          </div>
        </div>
      </section>

      <section id="categories" className="py-10 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Separate Category Galleries
          </span>
          <h2 className="text-xl sm:text-3xl font-bold text-stone-900 mt-1">
            Photography & Studio Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {MODULES.map((mod) => {
            const previewPhoto = GALLERY_ITEMS.find((g) => g.moduleId === mod.id);
            return (
              <AnimatedCategoryCard
                key={mod.id}
                mod={mod}
                previewPhoto={previewPhoto}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
