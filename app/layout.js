import { Oswald } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import BackToTopButton from "./components/BackToTopButton";
import ScrollReveal from "./components/ScrollReveal";
import CookieConsent from "./components/CookieConsent";
import { BUSINESS_NAME, SITE_URL } from "./lib/contact";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const title = "Garage van Riel Terheijden | APK, onderhoud & reparatie";
const description =
  "Garage van Riel in Terheijden: sinds 1913 uw BOVAG-erkende universele autobedrijf voor APK, onderhoud, reparatie en EV & hybride service.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "/",
    siteName: BUSINESS_NAME,
    title,
    description,
  },
  // Grote preview bij delen op X/LinkedIn e.d. (gebruikt opengraph-image.jpg).
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  // Google Search Console: alleen nodig bij verificatie via HTML-tag (niet via DNS).
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() },
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
};

// Kleurt de adresbalk van mobiele browsers in de huisstijl.
export const viewport = {
  themeColor: "#0184c8",
};

export default function RootLayout({ children }) {
  return (
    // scroll-pt: ankers niet onder de vaste navigatie laten vallen.
    <html
      lang="nl"
      className={`${oswald.variable} scroll-pt-[106px] motion-safe:scroll-smooth`}
    >
      <body>
        {/* Voor toetsenbord- en schermlezergebruikers: menu overslaan.
            Alleen zichtbaar bij focus met het toetsenbord (Tab). */}
        <a
          href="#main"
          className="fixed top-3 left-3 z-100 -translate-y-[200%] rounded-lg bg-brand-dark px-5 py-3 font-semibold text-white transition-transform duration-200 focus:translate-y-0"
        >
          Direct naar de inhoud
        </a>
        {/* Vroeg in de HTML, zodat toetsenbordgebruikers de banner snel bereiken. */}
        <CookieConsent />
        <header>
          <Navigation />
          <Hero />
        </header>

        {children}

        <BackToTopButton />
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
