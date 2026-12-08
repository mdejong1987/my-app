"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Blokken die bij het scrollen subtiel omhoog in beeld komen: alles met een
// data-reveal-attribuut (koppen, kolommen en kaarten in de secties en footer).
const REVEAL_SELECTOR = "[data-reveal]";

export default function ScrollReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Alleen voor bezoekers die geen "minder beweging" hebben ingesteld.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Wat bij het laden al in beeld staat, laten we met rust:
      // anders zou het eerst verdwijnen en dan opnieuw verschijnen.
      const targets = gsap.utils
        .toArray(REVEAL_SELECTOR)
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

      if (!targets.length) return;

      gsap.set(targets, { autoAlpha: 0, y: 40 });

      // batch: blokken die tegelijk in beeld komen, verschijnen kort na
      // elkaar (stagger) in plaats van allemaal tegelijk.
      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
            // Transform weer opruimen, zodat niets anders (zoals de
            // dienstenslider) last heeft van een achtergebleven transform.
            clearProps: "transform",
          }),
      });
    });

    return () => mm.revert();
  });

  return null;
}
