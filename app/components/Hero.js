import { PHONE_HREF } from "@/app/lib/contact";
import HeroVideo from "@/app/components/HeroVideo";

export default function Hero() {
  return (
    <div className="hero video-banner">
      <HeroVideo />
      <div className="video-banner--content">
        <div className="container">
          <h1 className="title is-size-1 is-size-3-mobile is-uppercase has-text-white">
            Echte dorpsgarage uit Terheijden
          </h1>
          <p className="subtitle is-size-2 is-size-4-mobile has-text-white">
            met een persoonlijke, eerlijke en transparante aanpak
          </p>
          <div className="video-banner__actions">
            <a className="button is-large video-banner__button" href="#bericht">
              Stuur ons een bericht
            </a>
            <a className="button is-large video-banner__button" href={PHONE_HREF}>
              Bel ons direct
            </a>
          </div>
        </div>
      </div>
      <a className="video-banner__scroll" href="#main">
        <span className="video-banner__scroll-label">Ontdek meer</span>
        <i className="bi bi-chevron-down" aria-hidden="true"></i>
      </a>
    </div>
  );
}
