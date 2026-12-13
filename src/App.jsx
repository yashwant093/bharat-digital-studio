import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { MODULES } from "./data/studioData";
import { saveLead } from "./utils/leadsStorage";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LightboxModal from "./components/LightboxModal";
import BookingSection from "./components/BookingSection";
import HomePage from "./pages/HomePage";
import ModulePage from "./pages/ModulePage";
import ContactQuotationPage from "./pages/ContactQuotationPage";

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: -1,
  });

  const handleOpenLightbox = (items, index) => {
    setLightboxState({ items, index });
  };

  const handleCloseLightbox = () => {
    setLightboxState({ items: [], index: -1 });
  };

  const handleNavigateLightbox = (nextIndex) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  };

  const handleBookSimilar = (item) => {
    const matchedModule = MODULES.find((m) => m.id === item.moduleId);
    setBookingPrefill({
      shootType: matchedModule
        ? matchedModule.title
        : "Wedding Photography & Videography",
      packageName: "",
      message: `Quotation reference: ${item.title} (${item.category} -${item.location})`,
    });
    const el = document.getElementById("quotation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCreateLead = async (leadData) => {
    const { lead } = await saveLead(leadData);
    return lead;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-stone-900">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1 pt-[68px] sm:pt-[74px]">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenLightbox={handleOpenLightbox}
                onSelectPackage={setBookingPrefill}
              />
            }
          />
          {MODULES.map((mod) => (
            <Route
              key={mod.id}
              path={mod.path}
              element={
                <ModulePage
                  moduleConfig={mod}
                  onOpenLightbox={handleOpenLightbox}
                  onSelectPackage={setBookingPrefill}
                />
              }
            />
          ))}
          <Route path="/contact-quotation" element={<ContactQuotationPage />} />
          <Route
            path="*"
            element={
              <HomePage
                onOpenLightbox={handleOpenLightbox}
                onSelectPackage={setBookingPrefill}
              />
            }
          />
        </Routes>

        <BookingSection prefill={bookingPrefill} onCreateLead={handleCreateLead} />
      </main>

      <Footer />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
        onBookSimilar={handleBookSimilar}
      />
    </div>
  );
}
