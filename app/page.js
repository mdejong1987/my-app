import GoogleReviews from "@/app/components/GoogleReviews";
import CompanyStats from "@/app/components/CompanyStats";
import Services from "@/app/components/Services";
import Team from "@/app/components/Team";
import Faq from "@/app/components/Faq";
import ContactForm from "@/app/components/ContactForm";
import Image from "next/image";
import {
  ADDRESS,
  BUSINESS_NAME,
  EMAIL,
  PHONE_HREF,
  PHONE_DISPLAY_SHORT,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/app/lib/contact";
import { getGoogleReviews } from "@/app/lib/googleReviews";
import {
  container,
  ctaButton,
  section,
  sectionSubtitle,
  sectionTitle,
} from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

// Gestructureerde bedrijfsgegevens voor Google (lokale zoekresultaten / Maps).
function businessJsonLd(google) {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image.jpg`,
    logo: `${SITE_URL}/images/gvr-logo.jpg`,
    telephone: PHONE_HREF.replace("tel:", ""),
    email: EMAIL,
    foundingDate: "1913",
    areaServed: ["Terheijden", "Breda", "Drimmelen", "Made", "Wagenberg"],
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressCountry: "NL",
    },
    openingHoursSpecification: [
      { opens: "08:00", closes: "12:15" },
      { opens: "13:00", closes: "18:00" },
    ].map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      ...hours,
    })),
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  };

  if (google?.url) data.hasMap = google.url;

  // "<" escapen zodat de JSON nooit uit de <script>-tag kan breken.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function Home() {
  // Zelfde (gecachete) aanroep als in GoogleReviews: Google wordt maar één keer bevraagd.
  const google = await getGoogleReviews();

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: businessJsonLd(google) }}
      />
      <CompanyStats
        googleRating={google?.rating}
        googleReviewCount={google?.total}
      />

      <section id="about" className={section}>
        <div className={`${container} text-xl`}>
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div data-reveal className="md:col-span-5">
              <figure className="relative aspect-3/2">
                <Image
                  src="/images/over_ons.jpg"
                  alt="Garagebedrijf Van Riel"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-contain"
                />
              </figure>
            </div>
            <div data-reveal className="md:col-span-7">
              <h2 className={sectionTitle}>Over ons</h2>
              <p className="mb-[1em]">
                Al sinds 1913 is Garagebedrijf Van Riel een vertrouwd gezicht.
                Inmiddels staat de vierde generatie aan het roer, met nog steeds
                dezelfde kernwaarden: eerlijke service, persoonlijk contact en
                een klantvriendelijke aanpak. Als universeel autobedrijf
                onderhouden en repareren wij alle merken auto’s.
              </p>
              <h3 className="mt-[1.3333em] mb-[0.6666em] text-xl/[1.125]">
                Waarom kiezen voor Van Riel?
              </h3>
              <ul className="mt-[1em] ml-[2em] list-outside list-disc space-y-[0.25em]">
                <li>
                  <strong>Familiebedrijf sinds 1913:</strong> Vier generaties
                  aan ervaring en passie voor het vak.
                </li>
                <li>
                  <strong>BOVAG-gecertificeerd:</strong> Sinds 1938 lid van
                  BOVAG, wat staat voor bewezen kwaliteit, garantie en
                  betrouwbaarheid.
                </li>
                <li>
                  <strong>Universele service:</strong> Onderhoud en reparatie
                  voor elk automerk.
                </li>
                <li>
                  <strong>Snelle service zonder afspraak:</strong> Kom gerust
                  langs voor het vervangen van een lampje, bandenspanning of
                  vloeistofcontrole.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Team />

      <Services />

      <GoogleReviews />

      <section className={`bg-muted ${section}`}>
        <div className={`${container} text-center`}>
          <h2 data-reveal className={sectionTitle}>
            Neem contact op
          </h2>
          <p data-reveal className={sectionSubtitle}>
            Wilt u een afspraak maken of heeft u direct een vraag? Bel ons
            gerust!
          </p>
          <div data-reveal>
            <a
              href={PHONE_HREF}
              className={`${ctaButton} text-2xl max-[480px]:text-xl`}
            >
              <Icon name="telephone-fill" />
              <span>{PHONE_DISPLAY_SHORT}</span>
            </a>
          </div>
          <div data-reveal id="bericht" className="mx-auto mt-10 max-w-[720px]">
            <p className="mb-6 flex items-center gap-4 font-display text-lg text-[#4a4a4a] uppercase before:h-px before:flex-1 before:bg-black/12 after:h-px after:flex-1 after:bg-black/12">
              <span>of stuur ons een bericht</span>
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <Faq />
    </main>
  );
}
