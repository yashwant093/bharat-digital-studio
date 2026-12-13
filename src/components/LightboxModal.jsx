import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

export default function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onBookSimilar,
}) {
  const isOpen = currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-stone-950 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-black transition"
          aria-label="Close Preview"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
          <img
            src={currentItem.image}
            alt={currentItem.title}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + items.length) % items.length)
                }
                className="absolute left-3 p-2.5 rounded-full bg-black/70 text-white hover:bg-black transition"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                className="absolute right-3 p-2.5 rounded-full bg-black/70 text-white hover:bg-black transition"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white bg-stone-950">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {currentItem.category}
            </span>
            <h3 className="text-lg font-bold mt-0.5">{currentItem.title}</h3>
            <p className="text-xs text-stone-400">{currentItem.location}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookSimilar(currentItem);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request Quotation for Similar Shoot</span>
          </button>
        </div>
      </div>
    </div>
  );
}
