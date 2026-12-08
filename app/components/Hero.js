import { PHONE_HREF } from "@/app/lib/contact";
import { container } from "@/app/lib/ui";
import HeroVideo from "@/app/components/HeroVideo";
import Icon from "@/app/components/Icon";

const heroButton =
  "inline-flex min-h-14 w-[min(100%,22rem)] min-w-52 items-center justify-center rounded-full border-2 border-brand bg-brand px-6 py-3 text-2xl font-bold text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:border-brand-dark hover:bg-brand-dark hover:text-white hover:shadow-cta-hover focus-visible:-translate-y-0.5 focus-visible:border-brand-dark focus-visible:bg-brand-dark focus-visible:shadow-cta-hover md:w-auto";

export default function Hero() {
  return (
    // min-h-svh: op mobiel niet hoger dan het zichtbare deel (adresbalk meegerekend).
    // pt-28: de navigatie ligt over de video heen. pb-24: ruimte voor de scroll-indicator.
    // De donkere achtergrond is zichtbaar tot de video geladen is; ::after dimt de video.
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#1d2b34] pt-28 pb-24 after:absolute after:inset-0 after:z-1 after:bg-black/45">
      <HeroVideo />
      <div className="relative z-2 w-full p-8 text-center">
        <div className={container}>
          <h1 className="text-[2rem] font-extrabold text-white uppercase md:text-5xl/[1.125]">
            Echte dorpsgarage uit Terheijden
          </h1>
          <p className="text-2xl/tight text-white md:text-[2.5rem]/tight">
            met een persoonlijke, eerlijke en transparante aanpak
          </p>
          <div className="mt-6 flex flex-col flex-wrap items-center justify-center gap-3 md:flex-row">
            <a className={heroButton} href="#bericht">
              Stuur ons een bericht
            </a>
            <a className={heroButton} href={PHONE_HREF}>
              Bel ons direct
            </a>
          </div>
        </div>
      </div>
      <a
        className="absolute bottom-6 left-1/2 z-3 flex -translate-x-1/2 flex-col items-center gap-0.5 text-[0.7rem] tracking-[0.15em] text-white uppercase opacity-60 transition-opacity hover:text-white hover:opacity-100 focus-visible:opacity-100"
        href="#main"
      >
        <span>Ontdek meer</span>
        <Icon
          name="chevron-down"
          className="text-base motion-safe:animate-nudge"
        />
      </a>
    </div>
  );
}
