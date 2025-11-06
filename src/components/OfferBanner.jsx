import React, { useEffect, useState } from "react";
import './offerBanner.css';
export default function OfferBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const bannerHeight = visible ? 50 : 0; // height in px
    document.documentElement.style.setProperty(
      "--banner-height",
      `${bannerHeight}px`
    );
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="offer-banner fixed top-0 left-0 w-full z-[1000]">
      <div className="flex items-center justify-center relative text-white py-2 font-semibold">
        🎉 100% <b className="mx-1">MONEY BACK GUARANTEE</b> on MTP 2.0
        <button
          onClick={() => setVisible(false)}
          className="absolute right-4 top-1 text-white text-lg hover:text-gray-200 transition"
        >
          ✖
        </button>
      </div>
    </div>
  );
}
