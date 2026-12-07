"use client";

import { CATEGORIES, openCookieSettings } from "@/app/lib/cookieConsent";

// Link in de footer om een eerder gemaakte cookiekeuze te wijzigen.
export default function CookieSettingsButton() {
  if (CATEGORIES.length === 0) return null;

  return (
    <button type="button" className="legal-links__button" onClick={openCookieSettings}>
      Cookie-instellingen
    </button>
  );
}
