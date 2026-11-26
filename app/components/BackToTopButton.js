"use client";

import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // "smooth" volgt de scroll-behavior uit globals.css, die al rekening houdt
  // met prefers-reduced-motion.
  const handleClick = () => window.scrollTo({ top: 0 });

  return (
    <button
      type="button"
      className={`back-to-top button is-primary is-rounded ${
        isVisible ? "is-visible" : ""
      }`}
      onClick={handleClick}
      aria-label="Terug naar boven"
      tabIndex={isVisible ? 0 : -1}
    >
      <span className="icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 5.2 4.5 12.7l1.4 1.4L11 9.8V19h2V9.8l5.1 5.3 1.4-1.4L12 5.2z" />
        </svg>
      </span>
    </button>
  );
}
