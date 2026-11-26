import { PHONE_HREF } from "@/app/lib/contact";

export default function Hero() {
  return (
    <div className="hero video-banner">
      <video autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src="/videos/video-banner.mp4" type="video/mp4" />
      </video>
      <div className="video-banner--content">
        <div className="container">
          <h1 className="title is-size-1 is-size-3-mobile is-uppercase has-text-white">
            Echte dorpsgarage uit Terheijden
          </h1>
          <p className="subtitle is-size-2 is-size-4-mobile has-text-white">
            met een persoonlijke, eerlijke en transparante aanpak
          </p>
          <div className="video-banner__actions">
            <a className="button is-large video-banner__button" href="#contact">
              Maak een afspraak
            </a>
            <a className="button is-large video-banner__button" href={PHONE_HREF}>
              Bel ons direct
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
