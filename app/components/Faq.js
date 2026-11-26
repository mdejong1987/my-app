"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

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
    <section
      id="faq"
      className="section content-main content-main--faq"
    >
      <div className="container">
        <div className="columns is-centered">
          <div className="column is-8-desktop">
            <h2 className="title is-2 mb-6 has-text-centered">
              Veelgestelde Vragen
            </h2>

            <div className="faq-list">
              {faqData.map((item, index) => {
                const isOpen = openIndex === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <div key={item.question} className="card mb-4 faq-item">
                    <h3 className="m-0">
                      <button
                        type="button"
                        className="faq-question card-header p-4 is-flex is-justify-content-space-between is-align-items-center"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                      >
                        <span className="title is-5 mb-0 has-text-dark">
                          {item.question}
                        </span>
                        <span
                          ref={(el) => {
                            iconRefs.current[index] = el;
                          }}
                          className="icon is-medium ml-3 faq-icon"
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

                    <div
                      id={answerId}
                      ref={(el) => {
                        answerRefs.current[index] = el;
                      }}
                      className="faq-answer"
                      role="region"
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="card-content pt-0 pb-5 px-4 has-text-grey">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
