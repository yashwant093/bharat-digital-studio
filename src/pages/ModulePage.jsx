import React from "react";
import { Check, MessageCircle } from "lucide-react";
import { GALLERY_ITEMS } from "../data/studioData";
import GalleryGrid from "../components/GalleryGrid";

export default function ModulePage({
  moduleConfig,
  onOpenLightbox,
  onSelectPackage,
}) {
  const moduleItems = GALLERY_ITEMS.filter(
    (item) => item.moduleId === moduleConfig.id
  );

  const handleChoosePackage = (pkg) => {
    onSelectPackage({
      shootType: moduleConfig.title,
      packageName: `${pkg.name} (${pkg.price})`,
      message: `Interested in ${pkg.name} (${pkg.price}) under ${moduleConfig.title}.`,
    });
    const el = document.getElementById("quotation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pb-16">
      <section className="bg-stone-950 text-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
            Bharat Digital Studio • Sojat
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">{moduleConfig.title}</h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {moduleConfig.shortDesc}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <GalleryGrid
          items={moduleItems}
          filters={moduleConfig.filters}
          onOpenLightbox={onOpenLightbox}
        />
      </section>

      {moduleConfig.packages && moduleConfig.packages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              Packages & Starting Estimates
            </span>
            <h2 className="text-2xl font-bold text-stone-900 mt-1">
              {moduleConfig.navLabel} Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moduleConfig.packages.map((pkg) => (
              <div
                key={pkg.name}
                className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-stone-900">{pkg.name}</h3>
                    <span className="text-sm font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
                      {pkg.price}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {pkg.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-stone-700"
                      >
                        <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoosePackage(pkg)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Quotation for {pkg.name}</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
