"use client";

import { CATEGORIES, openCookieSettings } from "@/app/lib/cookieConsent";

// Link in de footer om een eerder gemaakte cookiekeuze te wijzigen.
export default function CookieSettingsButton() {
  if (CATEGORIES.length === 0) return null;

  return (
    // Een knop, maar oogt als de andere juridische links.
    <button
      type="button"
      className="hover:underline focus-visible:underline"
      onClick={openCookieSettings}
    >
      Cookie-instellingen
    </button>
  );
}
