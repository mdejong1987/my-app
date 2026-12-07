import Image from "next/image";
import OpeningHours from "@/app/components/OpeningHours";
import CookieSettingsButton from "@/app/components/CookieSettingsButton";
import {
  ADDRESS,
  BUSINESS_NAME,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIAL_LINKS,
} from "@/app/lib/contact";

const partners = [
  {
    src: "/images/partners/logo_bovag_liggend_0-300x134.jpg",
    alt: "BOVAG",
    width: 300,
    height: 134,
  },
  {
    src: "/images/partners/rdw_erkend_bedrijf-300x171.jpg",
    alt: "RDW erkend bedrijf",
    width: 300,
    height: 171,
  },
  {
    src: "/images/partners/bwp-300x148.png",
    alt: "BWP",
    width: 300,
    height: 148,
  },
  {
    src: "/images/partners/fource-300x150.jpg",
    alt: "Fource",
    width: 300,
    height: 150,
  },
  {
    src: "/images/partners/logo_mpm-300x212.png",
    alt: "MPM",
    width: 300,
    height: 212,
  },
  {
    src: "/images/partners/article_OP_750px-300x208.jpg",
    alt: "Original Parts",
    width: 300,
    height: 208,
  },
];

// Opent de route naar de garage in Google Maps (app op mobiel).
const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${BUSINESS_NAME}, ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`,
)}`;

const legalLinks = [
  { href: "/docs/privacy-verklaring.pdf", label: "Privacyverklaring" },
  { href: "/docs/wettelijke-garantie.png", label: "Wettelijke garantie" },
  { href: "/docs/algemene-voorwaarden.pdf", label: "Algemene voorwaarden" },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="content columns">
          <div className="column">
            <div className="py-5">
              <h2 className="footer-title">Garage van Riel</h2>
              <p className="is-size-5">
                Sinds 1913 uw vertrouwde universele autobedrijf. Eerlijke
                service, persoonlijk contact en een klantvriendelijke aanpak
                voor alle merken.
              </p>
              <div className="social-links">
                {SOCIAL_LINKS.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="is-size-4 has-text-dark"
                  >
                    <i className={`bi ${icon}`} aria-hidden="true"></i>
                  </a>
                ))}
              </div>
            </div>
            <div className="py-5">
              <h2 className="footer-title">Contact</h2>
              <address className="is-size-5">
                <div className="py-2">
                  <i className="bi bi-geo mr-2" aria-hidden="true"></i>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city} (route in Google Maps, opent in nieuw venster)`}
                  >
                    {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}
                  </a>
                </div>
                <div className="py-2">
                  <i className="bi bi-telephone mr-2" aria-hidden="true"></i>
                  <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                </div>
                <div className="py-2">
                  <i className="bi bi-envelope mr-2" aria-hidden="true"></i>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </address>
            </div>
          </div>
          <div className="column">
            <div className="py-5">
              <h2 className="footer-title">Openingstijden</h2>
              <OpeningHours />
            </div>
            <div className="py-5">
              <h2 className="footer-title">Wij werken samen met</h2>
              <div className="partner-grid">
                {partners.map((partner) => (
                  <div key={partner.src} className="partner-logo">
                    <Image
                      src={partner.src}
                      alt={partner.alt}
                      width={partner.width}
                      height={partner.height}
                      sizes="(max-width: 768px) 25vw, 150px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="content has-text-centered">
          &copy; garagevanriel.nl {new Date().getFullYear()}
          <nav className="legal-links" aria-label="Juridische informatie">
            {legalLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
            <CookieSettingsButton />
          </nav>
          <p className="site-credit">
            Website gemaakt door{" "}
            <a
              href="https://dejongmichael.nl"
              target="_blank"
              rel="noopener"
            >
              Michael de Jong
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
