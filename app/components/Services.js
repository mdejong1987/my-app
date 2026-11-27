"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const services = [
  {
    title: "ACCU's",
    image: "/images/services/accus.svg",
    description:
      "Kapotte accu’s: u heeft er vast al eens mee te maken gehad. Maar wat kunt u doen om het zo lang mogelijk uit te stellen? En wist u dat wij uw accu gratis voor u willen testen?",
  },
  {
    title: "AIRCO",
    image: "/images/services/airco.svg",
    description:
      "Wij bieden zowel service als reparaties aan het aircosysteem van uw auto. Voor het maken van een afspraak of het aanvragen van een prijsopgave kunt u ons bellen of mailen.",
  },
  {
    title: "APK",
    image: "/images/services/apk.svg",
    description:
      "Door onze RDW erkenning mogen wij auto’s, campers en lichte bedrijfswagens (tot 3.500 kilo) keuren. Wat zijn de kosten voor een keuring en hoe zit het nu met die regels en termen?",
  },
  {
    title: "Banden en Wielen",
    image: "/images/services/banden-en-wielen.svg",
    description:
      "Waarom zijn banden zo belangrijk, wat zijn de kosten en voordelen van zomer-, winter- en vierseizoenenbanden? En wist u ook dat u bij ons uw wielen gratis* kunt opslaan?",
  },
  {
    title: "Distributieriem en Ketting",
    image: "/images/services/distributieriem-en-ketting.svg",
    description:
      "Wat is het verschil tussen een distributieriem en ketting en waarom zou ik het vervangen? Hier leggen we uit hoe de vork in de steel steekt en wat u zelf kunt doen of merken aan uw auto.",
  },
  {
    title: "EV & Hybride Specialist",
    image: "/images/services/ev-hybride.svg",
    description:
      "Wij zijn EV- en hybridespecialist, wat betekent dat wij: gecertificeerd zijn, op de hoogte blijven door cursussen te volgen, laadoplossingen en EV private lease aanbieden.",
  },
  {
    title: "Onderhoudsbeurten",
    image: "/images/services/onderhoudsbeurten.svg",
    description:
      "Waarom is onderhoud zo belangrijk en wat is nu het verschil tussen een kleine en grote beurt? En wanneer heeft mijn auto welk onderhoud nodig? Wij zetten het graag voor u op een rij.",
  },
  {
    title: "Pechhulp",
    image: "/images/services/pechhulp.svg",
    description:
      "Staat u met pech in Terheijden of omstreken? Dan komen wij u zo snel mogelijk helpen. En wist u dat u bij ons ook BOVAG Pechhulp kunt afsluiten voor als u verder weg staat in NL of EU?",
  },
  {
    title: "Remmen",
    image: "/images/services/remmen.svg",
    description:
      "Dat remmen belangrijk zijn, weet u. Maar wat doen alle onderdelen precies, waar kunt u op letten en wat als u een geluid hoort bij het remmen? Dit alles leggen wij u graag uit.",
  },
];

const MOBILE_QUERY = "(max-width: 768px)";
const PAGE_SIZE_DESKTOP = 3;
const PAGE_SIZE_MOBILE = 1;

export default function ServicesSection() {
  const containerRef = useRef(null);
  const pageRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_DESKTOP);
  const pageCount = Math.ceil(services.length / pageSize);

  // matchMedia vuurt alleen bij het passeren van het breakpoint,
  // i.p.v. bij elke pixel resize.
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const update = () => {
      setPageSize(mediaQuery.matches ? PAGE_SIZE_MOBILE : PAGE_SIZE_DESKTOP);
      setCurrentPage(0);
    };

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, x: 16 },
        { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" },
      );
    },
    { scope: containerRef, dependencies: [currentPage, pageSize] },
  );

  const goToPage = (direction) => {
    setCurrentPage((page) => (page + direction + pageCount) % pageCount);
  };

  // Swipe: alleen horizontale vegen boven de drempel tellen,
  // zodat verticaal scrollen van de pagina gewoon blijft werken.
  const touchStart = useRef(null);
  const SWIPE_THRESHOLD = 50;

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current || pageCount <= 1) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
      goToPage(deltaX < 0 ? 1 : -1);
    }
  };

  // Alle pagina's worden gerenderd en op elkaar gestapeld (zie .services-pages).
  // Zo is de hoogte altijd die van de hoogste pagina en verspringt niets.
  const pages = Array.from({ length: pageCount }, (_, index) =>
    services.slice(index * pageSize, (index + 1) * pageSize),
  );

  return (
    <section
      id="services"
      className="section content-main content-main--services"
      ref={containerRef}
    >
      <div className="content container">
        <div className="is-flex is-justify-content-space-between is-align-items-center mb-5">
          <h2 className="section-title mb-0">Diensten</h2>

          {pageCount > 1 && (
            <div className="buttons">
              <button
                type="button"
                className="button is-outlined is-dark"
                onClick={() => goToPage(-1)}
                aria-label="Vorige pagina met services"
              >
                ←
              </button>
              <button
                type="button"
                className="button is-outlined is-dark"
                onClick={() => goToPage(1)}
                aria-label="Volgende pagina met services"
              >
                →
              </button>
            </div>
          )}
        </div>

        <div
          className="services-pages"
          aria-live="polite"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ touchAction: "pan-y" }}
        >
          {pages.map((pageServices, index) => {
            const isActive = index === currentPage;
            return (
              <div
                key={index}
                ref={isActive ? pageRef : undefined}
                className={`columns services-page${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                {pageServices.map((service) => (
                  <div key={service.title} className="column is-one-third-tablet">
                    <div className="card">
                      <div className="card-image">
                        <figure className="image is-16by9">
                          <Image
                            src={service.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="service-image"
                          />
                        </figure>
                      </div>
                      <div className="card-content">
                        <h3 className="service-title">{service.title}</h3>
                        <p>{service.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
