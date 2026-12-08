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
import Icon from "@/app/components/Icon";

const consentButton =
  "inline-flex items-center justify-center rounded-full border-2 border-brand px-4 py-[0.65rem] font-bold transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark hover:text-white focus-visible:border-brand-dark focus-visible:bg-brand-dark focus-visible:text-white";

// Schuifje: grijs = uit, merkblauw = aan. De echte checkbox is onzichtbaar
// maar blijft bedienbaar; het schuifje volgt zijn status via "peer".
function CookieSwitch({ title, description, ...inputProps }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-muted p-3 has-disabled:cursor-default">
      <input
        type="checkbox"
        className="peer pointer-events-none absolute opacity-0"
        {...inputProps}
      />
      <span
        className="relative mt-0.5 h-[1.4rem] w-10 shrink-0 rounded-full bg-[#b5b5b5] transition-colors duration-200 after:absolute after:top-[0.2rem] after:left-[0.2rem] after:size-4 after:rounded-full after:bg-white after:transition-transform after:duration-200 peer-checked:bg-brand peer-checked:after:translate-x-[1.1rem] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-dark peer-disabled:opacity-55"
        aria-hidden="true"
      ></span>
      <span className="flex flex-col text-sm/[1.4]">
        <strong className="text-[0.95rem]">{title}</strong>
        <span>{description}</span>
      </span>
    </label>
  );
}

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
        // Witte kaart in de huisstijl, boven de terug-naar-boven-knop.
        <section
          className="fixed right-6 bottom-6 z-50 max-h-[calc(100svh-3rem)] w-[min(28rem,calc(100vw-3rem))] overflow-y-auto rounded-xl border-t-4 border-brand bg-white p-6 text-[#363636] shadow-[0_12px_40px_rgb(0_0_0/0.22)] max-[480px]:right-3 max-[480px]:bottom-3 max-[480px]:w-[calc(100vw-1.5rem)] max-[480px]:p-5"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={textId}
        >
          <div className="mb-3 flex items-center gap-3">
            <span
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-[1.35rem] text-brand"
              aria-hidden="true"
            >
              <Icon name="cookie" />
            </span>
            <h2
              id={titleId}
              ref={titleRef}
              tabIndex={-1}
              className="text-2xl/[1.2] text-inherit uppercase focus:outline-none"
            >
              {showSettings ? "Cookie-instellingen" : "Wij gebruiken cookies"}
            </h2>
          </div>

          <p id={textId} className="mb-4 text-[0.95rem]">
            Met uw toestemming gebruiken we cookies om te zien hoe bezoekers
            onze website gebruiken, zodat we hem kunnen verbeteren. Lees meer
            in onze{" "}
            <a
              href="/docs/privacy-verklaring.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline"
            >
              privacyverklaring
            </a>
            .
          </p>

          {showSettings && (
            <ul className="mb-5 space-y-2">
              <li>
                <CookieSwitch
                  title="Noodzakelijke cookies"
                  description="Nodig om de website te laten werken en uw keuze te onthouden. Altijd aan."
                  checked
                  disabled
                />
              </li>
              {CATEGORIES.map(({ key, title, description }) => (
                <li key={key}>
                  <CookieSwitch
                    title={title}
                    description={description}
                    checked={choices[key]}
                    onChange={(event) =>
                      setChoices({ ...choices, [key]: event.target.checked })
                    }
                  />
                </li>
              ))}
            </ul>
          )}

          {/* Weigeren is even groot en even makkelijk als accepteren (eis van de AP). */}
          <div className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1">
            <button
              type="button"
              className={`${consentButton} bg-brand text-white`}
              onClick={() => decide(allChoices(true))}
            >
              Alles accepteren
            </button>
            {showSettings ? (
              <button
                type="button"
                className={`${consentButton} bg-white text-brand`}
                onClick={() => decide(choices)}
              >
                Keuze opslaan
              </button>
            ) : (
              <button
                type="button"
                className={`${consentButton} bg-white text-brand`}
                onClick={() => decide(allChoices(false))}
              >
                Alleen noodzakelijk
              </button>
            )}
          </div>
          {!showSettings && (
            <button
              type="button"
              className="mx-auto mt-3 block text-[0.9rem] text-[#4a4a4a] underline hover:text-brand-dark focus-visible:text-brand-dark"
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
