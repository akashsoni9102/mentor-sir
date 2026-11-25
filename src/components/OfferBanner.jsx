import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./offerBanner.css";

export default function OfferBanner() {
  const [visible, setVisible] = useState(true);
  const bannerRef = useRef(null);

  useEffect(() => {
    const updateHeight = () => {
      // Measure the banner's real rendered height instead of assuming a
      // fixed number — the CSS has different heights per breakpoint
      // (60px default, 50px tablet, 45px mobile), and a hardcoded value
      // here was drifting out of sync with those, leaving a few pixels
      // of gap or overlap depending on screen size.
      const height =
        visible && bannerRef.current ? bannerRef.current.offsetHeight : 0;
      document.documentElement.style.setProperty(
        "--banner-height",
        `${height}px`,
      );
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="offer-banner" ref={bannerRef}>
      <div className="banner-text">
        {/* 🎉 100% <b>MONEY BACK GUARANTEE</b> on MTP 2.0 */}
        <b>
          Multidimensional Integral Mentorship covering Academics, Productivity,
          Health and Wellness
        </b>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="close-btn"
        aria-label="Close offer"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
