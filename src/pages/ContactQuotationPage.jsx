import React from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from "lucide-react";
import { STUDIO_CONFIG } from "../data/studioData";
import { buildWhatsAppUrl } from "../utils/leadsStorage";

export default function ContactQuotationPage() {
  const waUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, {
    name: "Client",
    shootType: "Studio Visit / Quotation",
    message: "Hello Bharat Digital Studio (Since 2003), I would like to connect.",
  });

  return (
    <div className="pb-12 sm:pb-14 overflow-x-hidden">
      <section className="bg-stone-950 text-white py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
            {STUDIO_CONFIG.established} • {STUDIO_CONFIG.city}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold">
            Contact & Online Quotation
          </h1>
          <p className="text-stone-300 text-xs sm:text-base max-w-2xl leading-relaxed">
            Visit our studio in Sojat main bazar or connect directly via phone, email, or WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm space-y-5">
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            {STUDIO_CONFIG.brandName}
          </h2>

          <div className="space-y-4 text-xs sm:text-sm text-stone-700">
            <a
              href={STUDIO_CONFIG.mapQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-amber-900 transition"
            >
              <MapPin className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">Studio Address</p>
                <p>{STUDIO_CONFIG.address}</p>
                {STUDIO_CONFIG.plusCode && (
                  <p className="text-xs text-stone-500 mt-0.5">
                    Plus Code: {STUDIO_CONFIG.plusCode}
                  </p>
                )}
              </div>
            </a>

            <a
              href={`tel:${STUDIO_CONFIG.phoneRaw}`}
              className="flex items-start gap-3 hover:text-amber-900 transition"
            >
              <Phone className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">Phone / Mobile</p>
                <p>{STUDIO_CONFIG.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="flex items-start gap-3 hover:text-amber-900 transition"
            >
              <Mail className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-semibold text-stone-900">Email</p>
                <p className="break-all">{STUDIO_CONFIG.email}</p>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-stone-900">Studio Hours</p>
                <p>Monday – Sunday: 9:30 AM – 8:30 PM</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Now</span>
            </a>

            <a
              href={STUDIO_CONFIG.mapQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs sm:text-sm font-semibold transition"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm min-h-[260px] sm:min-h-[340px]">
          <iframe
            title="Bharat Digital Studio Sojat Map"
            src={STUDIO_CONFIG.mapEmbedUrl}
            className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
