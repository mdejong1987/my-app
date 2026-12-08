"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const navItems = [
  { href: "/", label: "Home" },
  { href: "#about", label: "Over ons" },
  { href: "#team", label: "Ons team" },
  { href: "#services", label: "Diensten" },
  { href: "#contact", label: "Contact" },
];

// Gelijk aan Tailwinds lg-breakpoint: vanaf hier is het menu altijd zichtbaar.
const DESKTOP_QUERY = "(min-width: 1024px)";

const burgerLine =
  "absolute left-[calc(50%-10px)] block h-0.5 w-5 origin-center bg-current transition duration-200";

// Bovenaan de pagina zweeft de navigatie als afgeronde balk;
// na SCROLL_THRESHOLD pixels scrollen wordt hij weer full width.
const SCROLL_THRESHOLD = 40;
const subscribeToScroll = (callback) => {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
};
const getIsScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getIsScrolledOnServer = () => false;

export default function Navigation() {
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getIsScrolled,
    getIsScrolledOnServer,
  );

  const openMenu = () => {
    setIsMenuOpen(true);
    gsap.killTweensOf(menuRef.current);
    gsap.fromTo(
      menuRef.current,
      { display: "block", overflow: "hidden", height: 0, opacity: 0 },
      {
        height: "auto",
        opacity: 1,
        duration: 0.22,
        ease: "power2.out",
        clearProps: "height,overflow",
      },
    );
  };

  const closeMenu = () => {
    setIsMenuOpen(false);

    // Op desktop is het menu altijd zichtbaar: geen animatie nodig.
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      gsap.set(menuRef.current, { clearProps: "all" });
      return;
    }

    gsap.killTweensOf(menuRef.current);
    // Inline display houdt het menu zichtbaar tijdens de animatie, ook al staat
    // de class al op "hidden". Daarna alle inline styles weer opruimen zodat de
    // classes (en een eventuele resize naar desktop) het overnemen.
    gsap.to(menuRef.current, {
      display: "block",
      overflow: "hidden",
      height: 0,
      opacity: 0,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => gsap.set(menuRef.current, { clearProps: "all" }),
    });
  };

  const toggleMenu = () => (isMenuOpen ? closeMenu() : openMenu());

  // Escape sluit het mobiele menu en zet de focus terug op de menuknop.
  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      burgerRef.current?.focus();
    }
  };

  // Ankers scrollen via CSS (scroll-behavior + scroll-padding-top);
  // hier hoeven we alleen het menu te sluiten.
  const handleNavClick = () => {
    if (isMenuOpen) closeMenu();
  };

  return (
    // De nav is altijd full width met vaste padding, zodat logo en links op
    // hun plek blijven. Alleen de witte achtergrond (::before) groeit mee:
    // bovenaan een zwevende, afgeronde balk; na scrollen full width.
    <nav
      className={`fixed inset-x-0 top-0 z-30 px-10 pt-7 pb-3 before:absolute before:-z-1 before:mx-auto before:bg-white before:transition-all before:duration-300 motion-reduce:before:transition-none ${
        isScrolled
          ? "before:inset-0 before:max-w-screen before:rounded-none before:shadow-[0_2px_6px_rgb(0_0_0/0.1)]"
          : "before:inset-x-4 before:top-4 before:bottom-0 before:max-w-[1152px] before:rounded-2xl before:shadow-[0_8px_24px_rgb(0_0_0/0.12)]"
      }`}
      aria-label="Hoofdnavigatie"
      onKeyDown={handleKeyDown}
    >
      {/* Even breed als de inhoud van de zwevende balk (1152px − 2 × 1.5rem). */}
      <div className="mx-auto max-w-[calc(1152px-3rem)] lg:flex lg:min-h-13 lg:items-stretch">
        <div className="flex min-h-13 shrink-0 items-stretch">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/gvr-logo.jpg"
              alt="Garage van Riel"
              width={150}
              height={68}
              preload
            />
          </Link>
          <button
            ref={burgerRef}
            type="button"
            className="relative ms-auto me-1.5 size-10 shrink-0 self-center rounded-lg text-ink hover:bg-ink/10 active:bg-ink/20 lg:hidden"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={toggleMenu}
          >
            {/* Drie streepjes; open: de middelste twee draaien tot een kruis. */}
            <span
              aria-hidden="true"
              className={`${burgerLine} top-[calc(50%-1px)] ${isMenuOpen ? "rotate-45" : ""}`}
            ></span>
            <span
              aria-hidden="true"
              className={`${burgerLine} top-[calc(50%-1px)] ${isMenuOpen ? "-rotate-45" : ""}`}
            ></span>
            <span
              aria-hidden="true"
              className={`${burgerLine} bottom-[calc(50%+5px)] ${isMenuOpen ? "opacity-0" : ""}`}
            ></span>
            <span
              aria-hidden="true"
              className={`${burgerLine} top-[calc(50%+5px)] ${isMenuOpen ? "opacity-0" : ""}`}
            ></span>
          </button>
        </div>
        <div
          id="main-menu"
          ref={menuRef}
          className={`${isMenuOpen ? "block" : "hidden"} bg-white py-2 shadow-[0_8px_16px_rgb(10_10_10/0.1)] lg:flex lg:shrink-0 lg:grow lg:items-stretch lg:bg-transparent lg:py-0 lg:shadow-none ${
            // Uitgeklapt mobiel menu volgt de ronde hoeken van de balk.
            isScrolled ? "" : "rounded-b-2xl"
          }`}
        >
          <div className="lg:flex lg:grow lg:items-stretch lg:justify-end">
            {navItems.map(({ href, label }) => (
              <a
                key={href}
                className="block px-3 py-2 text-ink hover:bg-ink/5 hover:text-ink lg:flex lg:items-center"
                href={href}
                onClick={handleNavClick}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
