"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { container, section, sectionTitleLight } from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

const services = [
  {
    title: "ACCU's",
    image: "/images/services/services.jpg",
    description:
      "Kapotte accu’s: u heeft er vast al eens mee te maken gehad. Maar wat kunt u doen om het zo lang mogelijk uit te stellen? En wist u dat wij uw accu gratis voor u willen testen?",
  },
  {
    title: "AIRCO",
    image: "/images/services/services.jpg",
    description:
      "Wij bieden zowel service als reparaties aan het aircosysteem van uw auto. Voor het maken van een afspraak of het aanvragen van een prijsopgave kunt u ons bellen of mailen.",
  },
  {
    title: "APK",
    image: "/images/services/services.jpg",
    description:
      "Door onze RDW erkenning mogen wij auto’s, campers en lichte bedrijfswagens (tot 3.500 kilo) keuren. Wat zijn de kosten voor een keuring en hoe zit het nu met die regels en termen?",
  },
  {
    title: "Banden en Wielen",
    image: "/images/services/services.jpg",
    description:
      "Waarom zijn banden zo belangrijk, wat zijn de kosten en voordelen van zomer-, winter- en vierseizoenenbanden? En wist u ook dat u bij ons uw wielen gratis* kunt opslaan?",
  },
  {
    title: "Distributieriem en Ketting",
    image: "/images/services/services.jpg",
    description:
      "Wat is het verschil tussen een distributieriem en ketting en waarom zou ik het vervangen? Hier leggen we uit hoe de vork in de steel steekt en wat u zelf kunt doen of merken aan uw auto.",
  },
  {
    title: "EV & Hybride Specialist",
    image: "/images/services/services.jpg",
    description:
      "Wij zijn EV- en hybridespecialist, wat betekent dat wij: gecertificeerd zijn, op de hoogte blijven door cursussen te volgen, laadoplossingen en EV private lease aanbieden.",
  },
  {
    title: "Onderhoudsbeurten",
    image: "/images/services/services.jpg",
    description:
      "Waarom is onderhoud zo belangrijk en wat is nu het verschil tussen een kleine en grote beurt? En wanneer heeft mijn auto welk onderhoud nodig? Wij zetten het graag voor u op een rij.",
  },
  {
    title: "Pechhulp",
    image: "/images/services/services.jpg",
    description:
      "Staat u met pech in Terheijden of omstreken? Dan komen wij u zo snel mogelijk helpen. En wist u dat u bij ons ook BOVAG Pechhulp kunt afsluiten voor als u verder weg staat in NL of EU?",
  },
  {
    title: "Remmen",
    image: "/images/services/services.jpg",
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

    if (
      Math.abs(deltaX) > SWIPE_THRESHOLD &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const activeDot = index % count;

  return (
    // Blauw verloop in de huisstijl, met witte kaarten erop. overflow-hidden
    // kapt de kaarten af die rechts buiten beeld doorlopen.
    <section
      id="services"
      className={`relative overflow-hidden bg-linear-120 from-brand-dark to-brand-deep ${section}`}
    >
      <div className={container}>
        <div className="grid items-center gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Vaste tekstkolom links; alleen de kaarten rechts schuiven. */}
          <div data-reveal className="text-white">
            <h2 className={sectionTitleLight}>Diensten</h2>
            <p className="mb-4 text-lg leading-[1.75]">
              Van APK en onderhoud tot banden, airco en EV-service: bij ons is
              uw auto in vertrouwde handen. Wij werken aan alle merken en leggen
              altijd eerlijk uit wat er nodig is. Benieuwd wat wij voor u kunnen
              betekenen? Neem gerust contact met ons op.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-5 rounded-full bg-[#14171a] py-[0.85rem] pr-[0.85rem] pl-7 font-display text-lg font-semibold text-white uppercase transition duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-white focus-visible:-translate-y-0.5 focus-visible:bg-black"
            >
              Maak een afspraak
              <span
                className="inline-flex size-9 items-center justify-center rounded-full bg-white/15"
                aria-hidden="true"
              >
                <Icon name="arrow-right" />
              </span>
            </a>
          </div>

          {/* Rechterkolom: kaarten met daaronder de bolletjes. */}
          <div
            data-reveal
            className="flex min-w-0 flex-col lg:col-span-2"
            role="region"
            aria-roledescription="carousel"
            aria-label="Onze diensten"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Links afgekapt op de kolomrand, zodat weggeschoven kaarten niet
                over de tekst schuiven; rechts loopt de track door tot de
                schermrand. Boven/onder ruimte voor de schaduw van de kaarten.
                --per-view: aantal zichtbare kaarten. */}
            <div
              className="w-full touch-pan-y [--gap:1.5rem] [--per-view:1.15] [clip-path:inset(-2rem_-100vw_-2rem_0)] md:[--per-view:2]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className={`flex gap-(--gap) ${
                  isAnimated
                    ? "transition-transform duration-600 ease-[cubic-bezier(0.22,0.61,0.36,1)] motion-reduce:transition-none"
                    : ""
                }`}
                // Eén stap = één kaart + de tussenruimte.
                style={{
                  transform: `translateX(calc(${index} * -1 * (100% + var(--gap)) / var(--per-view)))`,
                }}
                onTransitionEnd={handleTransitionEnd}
                aria-live={isPaused ? "polite" : "off"}
              >
                {slides.map((service, slideIndex) => {
                  const isCopy = slideIndex >= count;
                  // Alleen de echte kaarten krijgen een kop; de kopieën voor het
                  // doorlopen niet, zodat zoekmachines elke dienst één keer zien.
                  const Title = isCopy ? "p" : "h3";
                  return (
                    // Alle kaarten even breed; flex rekt ze even hoog.
                    <div
                      key={slideIndex}
                      className="flex shrink-0 grow-0 basis-[calc((100%-(var(--per-view)-1)*var(--gap))/var(--per-view))]"
                      aria-hidden={isCopy ? true : undefined}
                    >
                      <div className="w-full overflow-hidden rounded-xl bg-white shadow-card">
                        <figure className="relative aspect-video">
                          <Image
                            src={service.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 90vw, 380px"
                            className="object-cover"
                          />
                        </figure>
                        <div className="p-6">
                          <Title className="mb-3 font-display text-2xl/[1.125] font-semibold text-brand uppercase">
                            {service.title}
                          </Title>
                          <p>{service.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-1">
              {services.map((service, dotIndex) => (
                // Grote klikbare knop, klein zichtbaar bolletje (via ::before).
                <button
                  key={service.title}
                  type="button"
                  className={`inline-flex size-7 items-center justify-center rounded-full before:rounded-full before:transition-all before:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    dotIndex === activeDot
                      ? "before:size-3 before:bg-transparent before:shadow-[inset_0_0_0_2px_#fff]"
                      : "before:size-1.5 before:bg-white/50 hover:before:bg-white"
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
