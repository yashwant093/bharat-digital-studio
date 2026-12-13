import React, { useState, useEffect } from "react";
import { Expand, Camera } from "lucide-react";

export default function GalleryGrid({ items, filters = ["All"], onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [brokenIds, setBrokenIds] = useState({});

  useEffect(() => {
    setActiveFilter("All");
  }, [items]);

  const filteredItems =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <div>
      {filters.length > 1 && (
        <div className="flex sm:flex-wrap items-center gap-2 mb-6 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {filters.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 ${
                  selected
                    ? "bg-amber-900 text-white shadow-sm"
                    : "bg-white text-stone-700 border border-stone-300 hover:border-amber-800 hover:-translate-y-0.5"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredItems.map((item) => {
          const isBroken = Boolean(brokenIds[item.id]);
          const cropClass =
            item.moduleId === "modeling" || item.moduleId === "baby"
              ? "object-top"
              : "object-center";

          return (
            <article
              key={item.id}
              onClick={() =>
                !isBroken &&
                onOpenLightbox(
                  filteredItems,
                  filteredItems.findIndex((i) => i.id === item.id)
                )
              }
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-up"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
                {!isBroken ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`w-full h-full object-cover ${cropClass} group-hover:scale-105 transition-transform duration-500 ease-out`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-stone-900 via-amber-950 to-stone-900 flex flex-col items-center justify-center p-6 text-center text-amber-100">
                    <Camera className="w-8 h-8 text-amber-400 mb-2 opacity-80" />
                    <p className="text-xs font-semibold tracking-wider uppercase text-amber-300">
                      {item.category}
                    </p>
                    <p className="text-[11px] text-stone-300 mt-1">{item.title}</p>
                  </div>
                )}

                <span className="absolute top-3 left-3 max-w-[85%] truncate px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium bg-black/75 text-white backdrop-blur-xs">
                  {item.category}
                </span>

                {!isBroken && (
                  <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/95 text-stone-900 opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                    <Expand className="w-4 h-4" />
                  </span>
                )}
              </div>

              <div className="p-4">
                <h3 className="text-sm sm:text-base font-semibold text-stone-900 group-hover:text-amber-900 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{item.location}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
