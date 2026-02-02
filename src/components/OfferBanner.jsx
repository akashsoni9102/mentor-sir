import React, { useEffect, useState } from "react";
import "./offerBanner.css";

export default function OfferBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const bannerHeight = visible ? 50 : 0;
    document.documentElement.style.setProperty("--banner-height", `${bannerHeight}px`);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="offer-banner">
      <div className="banner-text">
        {/* 🎉 100% <b>MONEY BACK GUARANTEE</b> on MTP 2.0 */}
         <b>You focus on preparation, we guide you smartly towards prelims 2026 success</b>
      </div>
      <button onClick={() => setVisible(false)} className="close-btn" aria-label="Close offer">
        ✖
      </button>
    </div>
  );
}
