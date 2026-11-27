import { Oswald } from "next/font/google";
import "bulma/css/bulma.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./globals.css";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import BackToTopButton from "./components/BackToTopButton";
import ScrollReveal from "./components/ScrollReveal";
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
    // data-theme="light": Bulma schakelt anders automatisch naar donker
    // bij dark mode, terwijl de site daar niet op ontworpen is.
    <html lang="nl" className={oswald.variable} data-theme="light">
      <body>
        {/* Voor toetsenbord- en schermlezergebruikers: menu overslaan. */}
        <a href="#main" className="skip-link">
          Direct naar de inhoud
        </a>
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
