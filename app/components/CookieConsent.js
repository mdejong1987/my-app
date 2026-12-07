"use client";

import { useEffect, useId, useRef, useState } from "react";
import Script from "next/script";
import {
  CATEGORIES,
  CONTENTSQUARE_ID,
  GA_ID,
  onOpenCookieSettings,
  saveConsent,
  useConsent,
} from "@/app/lib/cookieConsent";

const allChoices = (value) =>
  Object.fromEntries(CATEGORIES.map(({ key }) => [key, value]));

// Laadt de meetscripts pas nadat de bezoeker daar toestemming voor gaf.
function TrackingScripts({ consent }) {
  return (
    <>
      {GA_ID && consent?.analytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      {CONTENTSQUARE_ID && consent?.behavior && (
        <Script
          src={`https://t.contentsquare.net/uxa/${CONTENTSQUARE_ID}.js`}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}

export default function CookieConsent() {
  const consent = useConsent();
  const [forcedOpen, setForcedOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [choices, setChoices] = useState(() => allChoices(false));
  const titleRef = useRef(null);
  const titleId = useId();
  const textId = useId();

  // Geopend via "Cookie-instellingen" in de footer: direct de keuzes tonen.
  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setChoices({ ...allChoices(false), ...readChoices(consent) });
        setShowSettings(true);
        setForcedOpen(true);
      }),
    [consent],
  );

  useEffect(() => {
    if (forcedOpen) titleRef.current?.focus();
  }, [forcedOpen]);

  // Niets om toestemming voor te vragen (nog geen ID's ingesteld): geen banner.
  if (CATEGORIES.length === 0) return null;

  const isOpen = forcedOpen || consent === null;

  const decide = (decision) => {
    saveConsent(decision);
    setForcedOpen(false);
    setShowSettings(false);
  };

  return (
    <>
      <TrackingScripts consent={consent} />
      {isOpen && (
        <section
          className="cookie-consent"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={textId}
        >
          <div className="cookie-consent__header">
            <span className="cookie-consent__icon" aria-hidden="true">
              <i className="bi bi-cookie"></i>
            </span>
            <h2
              id={titleId}
              ref={titleRef}
              tabIndex={-1}
              className="cookie-consent__title"
            >
              {showSettings ? "Cookie-instellingen" : "Wij gebruiken cookies"}
            </h2>
          </div>

          <p id={textId} className="cookie-consent__text">
            Met uw toestemming gebruiken we cookies om te zien hoe bezoekers
            onze website gebruiken, zodat we hem kunnen verbeteren. Lees meer
            in onze{" "}
            <a
              href="/docs/privacy-verklaring.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacyverklaring
            </a>
            .
          </p>

          {showSettings && (
            <ul className="cookie-consent__options">
              <li className="cookie-consent__option">
                <label className="cookie-switch">
                  <input type="checkbox" checked disabled />
                  <span className="cookie-switch__track" aria-hidden="true"></span>
                  <span className="cookie-switch__label">
                    <strong>Noodzakelijke cookies</strong>
                    <span>
                      Nodig om de website te laten werken en uw keuze te
                      onthouden. Altijd aan.
                    </span>
                  </span>
                </label>
              </li>
              {CATEGORIES.map(({ key, title, description }) => (
                <li key={key} className="cookie-consent__option">
                  <label className="cookie-switch">
                    <input
                      type="checkbox"
                      checked={choices[key]}
                      onChange={(event) =>
                        setChoices({ ...choices, [key]: event.target.checked })
                      }
                    />
                    <span className="cookie-switch__track" aria-hidden="true"></span>
                    <span className="cookie-switch__label">
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}

          {/* Weigeren is even groot en even makkelijk als accepteren (eis van de AP). */}
          <div className="cookie-consent__actions">
            <button
              type="button"
              className="button cookie-consent__button is-primary-brand"
              onClick={() => decide(allChoices(true))}
            >
              Alles accepteren
            </button>
            {showSettings ? (
              <button
                type="button"
                className="button cookie-consent__button"
                onClick={() => decide(choices)}
              >
                Keuze opslaan
              </button>
            ) : (
              <button
                type="button"
                className="button cookie-consent__button"
                onClick={() => decide(allChoices(false))}
              >
                Alleen noodzakelijk
              </button>
            )}
          </div>
          {!showSettings && (
            <button
              type="button"
              className="cookie-consent__settings-link"
              onClick={() => {
                setChoices({ ...allChoices(false), ...readChoices(consent) });
                setShowSettings(true);
              }}
            >
              Zelf kiezen
            </button>
          )}
        </section>
      )}
    </>
  );
}

function readChoices(consent) {
  if (!consent) return {};
  return Object.fromEntries(CATEGORIES.map(({ key }) => [key, Boolean(consent[key])]));
}
