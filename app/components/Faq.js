"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { container, section, sectionTitle } from "@/app/lib/ui";

const faqData = [
  {
    question: "Hoe kan ik een afspraak maken voor onderhoud of APK?",
    answer:
      "U kunt eenvoudig telefonisch een afspraak maken via ons telefoonnummer of een e-mail sturen. Wij nemen dan zo snel mogelijk contact met u op om een geschikte datum en tijd in te plannen.",
  },
  {
    question: "Bieden jullie ook vervangend vervoer aan?",
    answer:
      "Ja, wij hebben leenauto's en leenfietsen beschikbaar wanneer uw auto bij ons staat voor onderhoud of reparatie. Vraag naar de mogelijkheden bij het maken van uw afspraak.",
  },
  {
    question: "Wat is het verschil tussen een kleine en een grote beurt?",
    answer:
      "Bij een kleine beurt worden essentiële punten gecontroleerd zoals olie, oliefilter en vloeistoffen. Een grote beurt is uitgebreider en controleert ook de remmen, bougies, filters en diverse overige slijtagedelen.",
  },
  {
    question: "Kan ik bij jullie terecht met een elektrische of hybride auto?",
    answer:
      "Absoluut! Wij zijn gecertificeerd EV- en hybridespecialist. Onze monteurs volgen continue bijscholing om veilig en vakkundig te werken aan alle merken elektrische voertuigen.",
  },
  {
    question: "Wat moet ik doen als ik met pech langs de weg sta?",
    answer:
      "Bent u in de regio? Bel ons direct en wij kijken of we u direct kunnen helpen. Voor onderweg in Nederland of Europa kunt u via ons ook BOVAG Pechhulp afsluiten.",
  },
];

export default function FaqSection() {
  const answerRefs = useRef([]);
  const iconRefs = useRef([]);
  const [openIndex, setOpenIndex] = useState(null);

  const animate = (index, open) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reduceMotion ? 0 : open ? 0.4 : 0.3;

    gsap.to(answerRefs.current[index], {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration,
      ease: open ? "power2.out" : "power2.inOut",
      overwrite: true,
    });
    gsap.to(iconRefs.current[index], {
      rotate: open ? 180 : 0,
      duration: reduceMotion ? 0 : 0.3,
      ease: "power2.inOut",
      overwrite: true,
    });
  };

  const toggleFaq = (index) => {
    const isOpening = openIndex !== index;

    if (openIndex !== null) animate(openIndex, false);
    if (isOpening) animate(index, true);

    setOpenIndex(isOpening ? index : null);
  };

  return (
    <section id="faq" className={section}>
      <div className={container}>
        <div data-reveal className="mx-auto lg:w-2/3">
          <h2 className={`${sectionTitle} mb-12! text-center`}>
            Veelgestelde Vragen
          </h2>

          <div>
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={item.question}
                  className="mb-4 overflow-hidden rounded-[10px] border border-[#f0f0f0] bg-white shadow-[0_4px_12px_rgb(0_0_0/0.03)]"
                >
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between p-4 text-left"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >
                      <span className="text-xl/[1.125] text-ink-strong">
                        {item.question}
                      </span>
                      <span
                        ref={(el) => {
                          iconRefs.current[index] = el;
                        }}
                        className="ml-3 inline-flex size-8 shrink-0 items-center justify-center"
                        aria-hidden="true"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </span>
                    </button>
                  </h3>

                  {/* Dicht bij het laden; GSAP animeert hoogte en opacity. */}
                  <div
                    id={answerId}
                    ref={(el) => {
                      answerRefs.current[index] = el;
                    }}
                    className="h-0 overflow-hidden opacity-0"
                    role="region"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className="px-4 pb-6 text-ink-weak">
                      <p className="leading-[1.6]">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
