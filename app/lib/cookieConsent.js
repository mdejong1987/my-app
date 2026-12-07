"use client";

import { useSyncExternalStore } from "react";

// Meet-ID's komen uit de omgeving (Netlify → Environment variables).
// Alleen veilige tekens doorlaten: ze komen in een <script> terecht.
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
const csId = process.env.NEXT_PUBLIC_CONTENTSQUARE_ID?.trim();
export const GA_ID = /^G-[A-Z0-9]+$/.test(gaId ?? "") ? gaId : null;
export const CONTENTSQUARE_ID = /^[a-z0-9]+$/i.test(csId ?? "") ? csId : null;

// Categorieën waarvoor toestemming nodig is. Alleen tonen wat geconfigureerd is.
export const CATEGORIES = [
  {
    key: "analytics",
    enabled: Boolean(GA_ID),
    title: "Analytische cookies",
    description:
      "Google Analytics: anonieme statistieken over bezoeken, zoals welke pagina's het meest bekeken worden.",
  },
  {
    key: "behavior",
    enabled: Boolean(CONTENTSQUARE_ID),
    title: "Gebruiksonderzoek",
    description:
      "Contentsquare (voorheen Hotjar): heatmaps en opnames van hoe bezoekers de site gebruiken, zodat we hem kunnen verbeteren.",
  },
].filter((category) => category.enabled);

// Verhoog dit als er een nieuwe categorie bijkomt: iedereen krijgt de vraag dan opnieuw.
const VERSION = 1;
const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";
const OPEN_EVENT = "cookie-settings-open";

// Cookies die deze diensten zetten; worden opgeruimd bij intrekken van toestemming.
const COOKIE_PREFIXES = {
  analytics: ["_ga", "_gid", "_gat"],
  behavior: ["_cs_", "_hj"],
};

let cachedRaw;
let cachedValue = null;
// Terugval als localStorage geblokkeerd is: keuze geldt dan alleen dit bezoek.
let memoryValue = null;

function readConsent() {
  let raw;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryValue;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    const parsed = JSON.parse(raw);
    cachedValue = parsed?.version === VERSION ? parsed : null;
  } catch {
    cachedValue = null;
  }
  return cachedValue;
}

function subscribe(callback) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/**
 * Huidige keuze: `undefined` op de server (nog onbekend), `null` als de
 * bezoeker nog niet gekozen heeft, anders `{ analytics, behavior }`.
 */
export function useConsent() {
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}

function deleteCookies(prefixes) {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!prefixes.some((prefix) => name.startsWith(prefix))) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function saveConsent(choices) {
  const previous = readConsent();
  const consent = { version: VERSION, date: new Date().toISOString() };
  for (const { key } of CATEGORIES) consent[key] = Boolean(choices[key]);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    memoryValue = consent;
  }

  // Ingetrokken toestemming: cookies weg en herladen, want een eenmaal
  // geladen script valt niet meer uit te zetten.
  const revoked = CATEGORIES.filter(
    ({ key }) => previous?.[key] && !consent[key],
  );
  if (revoked.length > 0) {
    deleteCookies(revoked.flatMap(({ key }) => COOKIE_PREFIXES[key]));
    window.location.reload();
    return;
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(callback) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
