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
      className={`fixed right-6 bottom-6 z-40 inline-flex size-13 items-center justify-center rounded-full border-2 border-brand bg-brand text-white shadow-[0_10px_25px_rgb(0_0_0/0.18)] transition-[opacity,translate,scale,visibility,background-color,border-color] duration-250 hover:border-brand-dark hover:bg-brand-dark ${
        isVisible
          ? "visible translate-y-0 scale-100 opacity-100 hover:-translate-y-0.5 hover:scale-102 focus:-translate-y-0.5 focus:scale-102"
          : "invisible translate-y-4 scale-90 opacity-0"
      }`}
      onClick={handleClick}
      aria-label="Terug naar boven"
      tabIndex={isVisible ? 0 : -1}
    >
      <span className="inline-flex size-6 items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 5.2 4.5 12.7l1.4 1.4L11 9.8V19h2V9.8l5.1 5.3 1.4-1.4L12 5.2z" />
        </svg>
      </span>
    </button>
  );
}
