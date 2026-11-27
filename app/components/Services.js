"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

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


const AUTOPLAY_DELAY = 5000; // ms per kaart
const SWIPE_THRESHOLD = 50; // px

// De lijst staat twee keer achter elkaar in de track. Zo staan er rechts
// altijd kaarten "buiten beeld", en kan de slider oneindig doorlopen:
// na de laatste kaart schuiven we door naar de kopie van de eerste en
// springen daarna onzichtbaar terug naar het origineel.
const slides = [...services, ...services];
const count = services.length;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function ServicesSection() {
  const [index, setIndex] = useState(0);
  // false = verschuiven zonder animatie (voor de onzichtbare sprong).
  const [isAnimated, setIsAnimated] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef(null);

  const goNext = () => {
    setIsAnimated(true);
    setIndex((current) => Math.min(current + 1, slides.length - 1));
  };

  const goPrev = () => {
    if (index === 0) {
      // Eerst onzichtbaar naar de kopie springen, dan één terug animeren.
      setIsAnimated(false);
      setIndex(count);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setIsAnimated(true);
          setIndex(count - 1);
        }),
      );
      return;
    }
    setIsAnimated(true);
    setIndex((current) => current - 1);
  };

  const goTo = (target) => {
    setIsAnimated(true);
    setIndex(target);
  };

  // Aangekomen op een kopie: onzichtbaar terug naar het origineel.
  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (index >= count) {
      setIsAnimated(false);
      setIndex(index - count);
    }
  };

  // Na een sprong zonder animatie de animatie weer aanzetten.
  useEffect(() => {
    if (isAnimated) return;
    const frame = requestAnimationFrame(() => setIsAnimated(true));
    return () => cancelAnimationFrame(frame);
  }, [isAnimated]);

  // Zonder animatie (reduced motion) is er geen transitionend: direct terug.
  useEffect(() => {
    if (index < count || !prefersReducedMotion()) return;
    const frame = requestAnimationFrame(() => {
      setIsAnimated(false);
      setIndex((current) => current - count);
    });
    return () => cancelAnimationFrame(frame);
  }, [index]);

  // Automatisch doorlopen. Een nieuwe timer per kaart, dus na klikken of
  // swipen begint de wachttijd opnieuw. Pauzeert bij hover of focus en staat
  // uit voor bezoekers die minder beweging willen.
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;
    const timer = setTimeout(() => {
      setIsAnimated(true);
      setIndex((current) => Math.min(current + 1, slides.length - 1));
    }, AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [index, isPaused]);

  // Swipe: alleen horizontale vegen boven de drempel tellen,
  // zodat verticaal scrollen van de pagina gewoon blijft werken.
  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const activeDot = index % count;

  return (
    <section
      id="services"
      className="section content-main content-main--services"
    >
      <div className="content container">
        <div className="columns is-variable is-6 is-vcentered">
          {/* Vaste tekstkolom links; alleen de kaarten rechts schuiven. */}
          <div className="column is-4-desktop services-intro">
            <h2 className="section-title">Diensten</h2>
            <p className="services-intro__text">
              Van APK en onderhoud tot banden, airco en EV-service: bij ons is
              uw auto in vertrouwde handen. Wij werken aan alle merken en
              leggen altijd eerlijk uit wat er nodig is. Benieuwd wat wij voor
              u kunnen betekenen? Neem gerust contact met ons op.
            </p>
            <a href="#contact" className="services-intro__button">
              Maak een afspraak
              <span className="services-intro__button-icon" aria-hidden="true">
                <i className="bi bi-arrow-right"></i>
              </span>
            </a>
          </div>

          <div
            className="column is-8-desktop services-slider"
            role="region"
            aria-roledescription="carousel"
            aria-label="Onze diensten"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Links afgekapt, rechts loopt de track door tot de schermrand. */}
            <div
              className="services-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className={`services-track${isAnimated ? "" : " no-transition"}`}
                style={{ "--index": index }}
                onTransitionEnd={handleTransitionEnd}
                aria-live={isPaused ? "polite" : "off"}
              >
                {slides.map((service, slideIndex) => (
                  <div
                    key={slideIndex}
                    className="services-slide"
                    aria-hidden={slideIndex >= count ? true : undefined}
                  >
                    <div className="card">
                      <div className="card-image">
                        <figure className="image is-16by9">
                          <Image
                            src={service.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 90vw, 380px"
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
            </div>

            <div className="services-dots">
              {services.map((service, dotIndex) => (
                <button
                  key={service.title}
                  type="button"
                  className={`services-dot${
                    dotIndex === activeDot ? " is-active" : ""
                  }`}
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Toon ${service.title}`}
                  aria-current={dotIndex === activeDot ? "true" : undefined}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
