import { getGoogleReviews } from "@/app/lib/googleReviews";
import {
  container,
  ctaButton,
  section,
  sectionSubtitle,
  sectionTitle,
} from "@/app/lib/ui";
import Icon from "@/app/components/Icon";

const ratingFormatter = new Intl.NumberFormat("nl-NL", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function Stars({ rating }) {
  return (
    <span
      className="inline-flex gap-[0.15rem] text-[1.1rem] text-[#f5b301]"
      role="img"
      aria-label={`${ratingFormatter.format(rating)} van de 5 sterren`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        let icon = "star";
        if (rating >= star) icon = "star-fill";
        else if (rating >= star - 0.5) icon = "star-half";
        return <Icon key={star} name={icon} />;
      })}
    </span>
  );
}

function ReviewCard({ review }) {
  const initial = review.author.charAt(0).toUpperCase();

  return (
    <article
      data-reveal
      className="flex w-full flex-col rounded-xl bg-white p-6 shadow-card"
    >
      <div className="mb-4 flex items-start gap-4">
        <div className="shrink-0">
          {review.authorPhoto ? (
            // Google-profielfoto's: direct laden, geen optimalisatie nodig.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="block size-12 rounded-full object-cover"
              src={review.authorPhoto}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand font-display text-xl text-white">
              {initial}
            </span>
          )}
        </div>
        <div className="min-w-0 grow">
          <p className="mb-1 leading-[1.125] font-semibold text-ink-strong">
            {review.authorUrl ? (
              <a
                href={review.authorUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-inherit hover:text-brand focus-visible:text-brand"
              >
                {review.author}
              </a>
            ) : (
              review.author
            )}
          </p>
          <p className="text-xs text-ink-weak">{review.relativeTime}</p>
        </div>
        <div className="shrink-0">
          <Icon name="google" label="Review via Google" className="text-xl text-brand" />
        </div>
      </div>

      <Stars rating={review.rating} />
      <p className="mt-3 line-clamp-6 leading-[1.6]">{review.text}</p>
    </article>
  );
}

export default async function GoogleReviews() {
  const data = await getGoogleReviews();

  // Geen data (geen API-sleutel of fout): sectie niet tonen.
  if (!data || data.reviews.length === 0) {
    return null;
  }

  return (
    <section id="reviews" className={section}>
      <div className={container}>
        <h2 data-reveal className={sectionTitle}>
          Wat zeggen anderen?
        </h2>
        <p data-reveal className={sectionSubtitle}>
          Neem het niet van ons aan, maar van onze klanten
        </p>

        {data.rating !== null && (
          <div data-reveal className="mb-6 flex items-center gap-4">
            <span className="font-display text-[3.5rem] leading-none font-bold text-brand">
              {ratingFormatter.format(data.rating)}
            </span>
            <div>
              <Stars rating={data.rating} />
              <p>Gebaseerd op {data.total} Google reviews</p>
            </div>
          </div>
        )}

        {/* Drie reviews vullen precies één rij op desktop. */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {data.url && (
          <div data-reveal className="mt-6 text-center">
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ctaButton} text-[1.1rem]`}
            >
              <Icon name="google" />
              <span>Bekijk alle reviews op Google</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
