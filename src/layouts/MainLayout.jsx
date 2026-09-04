import React from "react";
import OfferBanner from "../components/OfferBanner";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children, currentUser, setCurrentUser, showOffer = true }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {showOffer && <OfferBanner />}
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <main className="flex-1 pt-16 sm:pt-18 md:pt-20 lg:pt-22 transition-all duration-500 ease-out">
        {children}
      </main>
      <Footer />
    </div>
  );
}
