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

const DESKTOP_QUERY = "(min-width: 1024px)";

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
    // Inline display houdt het menu zichtbaar tijdens de animatie, ook al is
    // "is-active" al verwijderd. Daarna alle inline styles weer opruimen zodat
    // Bulma (en een eventuele resize naar desktop) het overneemt.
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
    <nav
      className={`navbar is-fixed-top py-3 site-nav${
        isScrolled ? " is-scrolled" : ""
      }`}
      aria-label="Hoofdnavigatie"
      onKeyDown={handleKeyDown}
    >
      <div className="container">
        <div className="navbar-brand">
          <Link href="/">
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
            className={`navbar-burger ${isMenuOpen ? "is-active" : ""}`}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={toggleMenu}
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
        </div>
        <div
          id="main-menu"
          ref={menuRef}
          className={`navbar-menu ${isMenuOpen ? "is-active" : ""}`}
        >
          <div className="navbar-start is-justify-content-flex-end is-flex-grow-1">
            {navItems.map(({ href, label }) => (
              <a
                key={href}
                className="navbar-item"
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
