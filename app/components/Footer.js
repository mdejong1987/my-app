import Image from "next/image";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/app/lib/contact";

// TODO: vervang door de echte partnerlogo's
const partners = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  src: "/images/bovag-logo.webp",
  alt: "BOVAG Logo",
}));

const socialLinks = [
  {
    href: "https://www.instagram.com/garage.van.riel.terheijden/",
    label: "Instagram",
    icon: "bi-instagram",
  },
  {
    href: "https://www.facebook.com/garagevanriel/",
    label: "Facebook",
    icon: "bi-facebook",
  },
];

const legalLinks = [
  { href: "/privacyverklaring.pdf", label: "Privacyverklaring" },
  { href: "/wettelijke-garantie.pdf", label: "Wettelijke garantie" },
  { href: "/algemene-voorwaarden.pdf", label: "Algemene voorwaarden" },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="content columns">
        <div className="column py-5">
          <h2 className="is-uppercase">Wij werken samen met</h2>
          <div className="grid">
            {partners.map((partner) => (
              <div key={partner.id} className="cell">
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={65}
                  height={103}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="column">
          <div className="py-5">
            <h2 className="is-uppercase">Garage van Riel</h2>
            <p className="is-size-4">
              Sinds 1913 uw vertrouwde universele autobedrijf. Eerlijke service,
              persoonlijk contact en een klantvriendelijke aanpak voor alle
              merken.
            </p>
            <div className="social-links">
              {socialLinks.map(({ href, label, icon }) => (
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
            <h2 className="is-uppercase">Contact</h2>
            <address className="is-size-4 is-not-italic">
              <div className="py-2">
                <i className="bi bi-geo mr-2" aria-hidden="true"></i>
                Hoofdstraat 72, 4844 CG Terheijden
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
          <div className="py-5">
            <h2 className="is-uppercase">Openingstijden</h2>
            <div className="is-size-4">
              <div className="opening-hours">
                <div>Maandag - Vrijdag | 08:00 - 18:00</div>
                <div className="opening-hours-break">
                  Gesloten tijdens lunchpauze:
                  <strong> 12:15 - 13:00</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content has-text-centered">
        &copy; garagevanriel.nl {new Date().getFullYear()}
        <nav className="legal-links" aria-label="Juridische informatie">
          {legalLinks.map(({ href, label }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
