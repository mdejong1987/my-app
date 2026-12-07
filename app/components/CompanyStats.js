"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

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
    { label: "Jaar ervaring", icon: "bi-award", value: 25, decimals: 0, suffix: "+" },
    {
      label: "Auto's onderhouden per jaar",
      icon: "bi-car-front",
      value: 1200,
      decimals: 0,
      suffix: "+",
    },
    {
      label: "Google Beoordeling",
      icon: "bi-star",
      value: hasGoogleData ? googleRating : FALLBACK_RATING,
      decimals: 1,
      suffix: "/5",
    },
    {
      label: "Google Reviews",
      icon: "bi-chat-quote",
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
    <section
      ref={containerRef}
      className="section content-main content-main--numbers"
    >
      <div className="content container">
        <div className="level">
          {statistics.map(({ label, icon, value, decimals, suffix }, index) => (
            <div key={label} className="level-item has-text-centered">
              <div>
                <span className="company-stat__icon" aria-hidden="true">
                  <i className={`bi ${icon}`}></i>
                </span>
                <p
                  ref={(el) => {
                    valueRefs.current[index] = el;
                  }}
                  className="title is-size-1"
                >
                  {formatStat(value, decimals, suffix)}
                </p>
                <p className="heading is-size-5">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
