import { Oswald } from "next/font/google";
import "bulma/css/bulma.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./globals.css";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import BackToTopButton from "./components/BackToTopButton";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata = {
  title:
    "Garage van Riel - Echte dorpsgarage uit Terheijden met een persoonlijke, eerlijke en transparante aanpak",
  description:
    "Garage van Riel in Terheijden: sinds 1913 uw BOVAG-erkende universele autobedrijf voor APK, onderhoud, reparatie en EV & hybride service.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={`has-navbar-fixed-top ${oswald.variable}`}>
      <body>
        <header>
          <Navigation />
          <Hero />
        </header>

        {children}

        <BackToTopButton />
        <Footer />
      </body>
    </html>
  );
}
