// Gedeelde Tailwind-classes voor onderdelen die op meerdere plekken terugkomen.

// Gecentreerde inhoud, even breed als voorheen (960 / 1152 / 1344px).
export const container =
  "mx-auto w-full lg:max-w-[960px] widescreen:max-w-[1152px] fullhd:max-w-[1344px]";

// Ruimte rondom elke sectie van de pagina.
export const section = "px-6 py-27";

// Typografie: één schaal voor alle secties, schaalt mee op mobiel.
const sectionTitleBase =
  "mb-[0.5em] text-[length:clamp(1.75rem,1.25rem+2vw,2.5rem)] leading-[1.2] uppercase";

export const sectionTitle = `${sectionTitleBase} text-brand`;

// Voor op een donkere (blauwe) achtergrond.
export const sectionTitleLight = `${sectionTitleBase} text-white`;

export const sectionSubtitle =
  "mb-8 font-display text-[length:clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-[1.4]";

// Blauwe, ronde actieknop (bellen, versturen, reviews). Lettergrootte per plek.
export const ctaButton =
  "inline-flex max-w-full items-center justify-center gap-2 rounded-full border-2 border-brand bg-brand px-5 py-4 text-center font-bold text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:border-brand-dark hover:bg-brand-dark hover:text-white hover:shadow-cta-hover focus-visible:-translate-y-0.5 focus-visible:border-brand-dark focus-visible:bg-brand-dark focus-visible:shadow-cta-hover max-[480px]:px-4 max-[480px]:py-3";
