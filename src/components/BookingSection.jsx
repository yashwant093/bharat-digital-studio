import React, { useState, useEffect } from "react";
import { Send, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { MODULES, STUDIO_CONFIG } from "../data/studioData";
import { buildWhatsAppUrl } from "../utils/leadsStorage";

export default function BookingSection({ prefill, onCreateLead }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    shootType: "Wedding Photography & Videography",
    packageName: "",
    eventDate: "",
    location: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        shootType: prefill.shootType || prev.shootType,
        packageName: prefill.packageName ?? prev.packageName,
        message: prefill.message ?? prev.message,
      }));
      setSubmitted(false);
    }
  }, [prefill]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (onCreateLead) {
      await onCreateLead(form);
    }
    setSubmitted(true);
    const waUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, form);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="quotation"
      className="py-14 px-4 sm:px-6 bg-stone-900 text-white border-t border-stone-800"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
            Online Quotation Request
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
            Get a Quotation from {STUDIO_CONFIG.brandName}
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed">
            Share your shoot category, preferred date, and location. Your quotation
            details open directly in WhatsApp for quick response from our Sojat studio.
          </p>

          <div className="pt-2 space-y-2.5 text-sm">
            <a
              href={`tel:${STUDIO_CONFIG.phoneRaw}`}
              className="flex items-center gap-2.5 text-amber-300 hover:text-amber-200 font-medium"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call: {STUDIO_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, {
                name: "Client",
                shootType: "Direct Studio Enquiry",
                message: "Hello Bharat Digital Studio (Since 2003), please share package details.",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 font-medium"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Direct WhatsApp Chat</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white text-stone-900 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Photography / Studio Category *
              </label>
              <select
                name="shootType"
                value={form.shootType}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-amber-800"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.title}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Preferred Date
              </label>
              <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Selected Package (Optional)
              </label>
              <input
                type="text"
                name="packageName"
                value={form.packageName}
                onChange={handleChange}
                placeholder="e.g. Classic Royal Wedding"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Event / Shoot Location
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Sojat, Pali, Jodhpur..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Additional Requirements
            </label>
            <textarea
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about functions, album, framing, or shoot requirements..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-semibold text-sm shadow-md transition"
          >
            <Send className="w-4 h-4" />
            <span>Request Quotation via WhatsApp</span>
          </button>

          {submitted && (
            <p className="flex items-center gap-2 text-xs text-emerald-700 font-medium pt-1">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Quotation details prepared! If WhatsApp did not open automatically, click Direct WhatsApp Chat on the left.
              </span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
