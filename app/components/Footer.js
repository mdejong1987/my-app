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
import { container } from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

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

const footerTitle = "mb-[0.75em] text-2xl/[1.125] uppercase";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[hsl(221_14%_98%)] px-6 pt-12 pb-24">
      <div className={container}>
        <div className="grid gap-x-6 py-15 md:grid-cols-2">
          <div data-reveal>
            <div className="py-6">
              <h2 className={footerTitle}>Garage van Riel</h2>
              <p className="mb-[1em] text-xl">
                Sinds 1913 uw vertrouwde universele autobedrijf. Eerlijke
                service, persoonlijk contact en een klantvriendelijke aanpak
                voor alle merken.
              </p>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-2xl text-ink-strong"
                  >
                    <Icon name={icon} />
                  </a>
                ))}
              </div>
            </div>
            <div className="py-6">
              <h2 className={footerTitle}>Contact</h2>
              <address className="text-xl">
                <div className="py-2">
                  <Icon name="geo" className="mr-2" />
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
                  <Icon name="telephone" className="mr-2" />
                  <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                </div>
                <div className="py-2">
                  <Icon name="envelope" className="mr-2" />
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </address>
            </div>
          </div>
          <div data-reveal>
            <div className="py-6">
              <h2 className={footerTitle}>Openingstijden</h2>
              <OpeningHours />
            </div>
            <div className="py-6">
              <h2 className={footerTitle}>Wij werken samen met</h2>
              <div className="grid w-full grid-cols-4 gap-4">
                {partners.map((partner) => (
                  <div
                    key={partner.src}
                    className="flex h-20 items-center justify-center rounded-lg bg-white p-3 shadow-[0_2px_8px_rgb(0_0_0/0.06)]"
                  >
                    <Image
                      src={partner.src}
                      alt={partner.alt}
                      width={partner.width}
                      height={partner.height}
                      sizes="(max-width: 768px) 25vw, 150px"
                      className="h-auto max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div data-reveal className="py-15 text-center">
          &copy; garagevanriel.nl {new Date().getFullYear()}
          <nav
            className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm opacity-70"
            aria-label="Juridische informatie"
          >
            {legalLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-inherit hover:underline focus-visible:underline"
              >
                {label}
              </a>
            ))}
            <CookieSettingsButton />
          </nav>
          <p className="mt-3 text-[0.8125rem] opacity-60">
            Website gemaakt door{" "}
            <a
              href="https://dejongmichael.nl"
              target="_blank"
              rel="noopener"
              className="font-semibold text-inherit hover:text-brand hover:underline focus-visible:text-brand focus-visible:underline"
            >
              Michael de Jong
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
