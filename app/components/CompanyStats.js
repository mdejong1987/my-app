"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { container, section } from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const formatters = {
  0: new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 }),
  1: new Intl.NumberFormat("nl-NL", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
};

const formatStat = (value, decimals, suffix) =>
  `${formatters[decimals].format(value)}${suffix}`;

// Terugvalwaarden als de Google-gegevens niet opgehaald kunnen worden.
const FALLBACK_RATING = 4.8;
const FALLBACK_REVIEW_COUNT = 80;

export default function CompanyStats({ googleRating, googleReviewCount }) {
  const hasGoogleData = googleRating != null && googleReviewCount > 0;

  const statistics = [
    { label: "Jaar ervaring", icon: "award", value: 25, decimals: 0, suffix: "+" },
    {
      label: "Auto's onderhouden per jaar",
      icon: "car-front",
      value: 1200,
      decimals: 0,
      suffix: "+",
    },
    {
      label: "Google Beoordeling",
      icon: "star",
      value: hasGoogleData ? googleRating : FALLBACK_RATING,
      decimals: 1,
      suffix: "/5",
    },
    {
      label: "Google Reviews",
      icon: "chat-quote",
      value: hasGoogleData ? googleReviewCount : FALLBACK_REVIEW_COUNT,
      decimals: 0,
      suffix: hasGoogleData ? "" : "+",
    },
  ];

  const containerRef = useRef(null);
  const valueRefs = useRef([]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      statistics.forEach(({ value, decimals, suffix }, index) => {
        const element = valueRefs.current[index];
        const counter = { value: 0 };

        gsap.to(counter, {
          value,
          duration: 1.8,
          ease: "power1.out",
          snap: { value: decimals === 0 ? 1 : 0.1 },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            element.textContent = formatStat(counter.value, decimals, suffix);
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className={`bg-muted ${section}`}>
      <div className={container}>
        <div
          data-reveal
          className="flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between"
        >
          {statistics.map(({ label, icon, value, decimals, suffix }, index) => (
            <div key={label} className="flex justify-center md:flex-1">
              <div>
                {/* Rond icoon in de merkkleur boven elk getal. */}
                <span
                  className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-white text-[2rem] text-brand shadow-[0_4px_14px_rgb(1_132_200/0.15)]"
                  aria-hidden="true"
                >
                  <Icon name={icon} />
                </span>
                <p
                  ref={(el) => {
                    valueRefs.current[index] = el;
                  }}
                  className="mb-2 text-5xl/[1.125] font-extrabold text-ink-strong"
                >
                  {formatStat(value, decimals, suffix)}
                </p>
                <p className="text-xl">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
