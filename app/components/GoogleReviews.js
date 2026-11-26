import { getGoogleReviews } from "@/app/lib/googleReviews";

const ratingFormatter = new Intl.NumberFormat("nl-NL", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function Stars({ rating }) {
  return (
    <span
      className="review-stars"
      role="img"
      aria-label={`${ratingFormatter.format(rating)} van de 5 sterren`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        let icon = "bi-star";
        if (rating >= star) icon = "bi-star-fill";
        else if (rating >= star - 0.5) icon = "bi-star-half";
        return <i key={star} className={`bi ${icon}`} aria-hidden="true"></i>;
      })}
    </span>
  );
}

function ReviewCard({ review }) {
  const initial = review.author.charAt(0).toUpperCase();

  return (
    <div className="column is-half-tablet is-one-third-desktop">
      <article className="card review-card">
        <div className="card-content">
          <div className="media mb-4">
            <div className="media-left">
              {review.authorPhoto ? (
                // Google-profielfoto's: direct laden, geen optimalisatie nodig.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="review-avatar"
                  src={review.authorPhoto}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="review-avatar review-avatar--initial">
                  {initial}
                </span>
              )}
            </div>
            <div className="media-content">
              <p className="title is-6 mb-1">
                {review.authorUrl ? (
                  <a
                    href={review.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    {review.author}
                  </a>
                ) : (
                  review.author
                )}
              </p>
              <p className="is-size-7 has-text-grey">{review.relativeTime}</p>
            </div>
            <div className="media-right">
              <i
                className="bi bi-google review-google-icon"
                aria-label="Review via Google"
              ></i>
            </div>
          </div>

          <Stars rating={review.rating} />
          <p className="review-text mt-3">{review.text}</p>
        </div>
      </article>
    </div>
  );
}

export default async function GoogleReviews() {
  const data = await getGoogleReviews();

  // Geen data (geen API-sleutel of fout): sectie niet tonen.
  if (!data || data.reviews.length === 0) {
    return null;
  }

  return (
    <section
      id="reviews"
      className="section content-main content-main--reviews"
    >
      <div className="content container">
        <h2 className="section-title">Wat zeggen anderen?</h2>
        <p className="section-subtitle">
          Neem het niet van ons aan, maar van onze klanten
        </p>

        {data.rating !== null && (
          <div className="review-summary mb-5">
            <span className="review-summary__score">
              {ratingFormatter.format(data.rating)}
            </span>
            <div>
              <Stars rating={data.rating} />
              <p className="mb-0">Gebaseerd op {data.total} Google reviews</p>
            </div>
          </div>
        )}

        <div className="columns is-multiline">
          {data.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {data.url && (
          <div className="has-text-centered mt-5">
            <a
              href={data.url}
              target="_blank"
              rel="noopener noreferrer"
              className="button phone-cta-button review-cta-button"
            >
              <span className="icon mr-2" aria-hidden="true">
                <i className="bi bi-google"></i>
              </span>
              <span>Bekijk alle reviews op Google</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
