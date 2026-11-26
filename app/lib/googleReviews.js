import "server-only";
import { cache } from "react";

const PLACES_ENDPOINT = "https://places.googleapis.com/v1/places";
const FIELD_MASK = [
  "rating",
  "userRatingCount",
  "googleMapsUri",
  "reviews",
].join(",");

// Eén keer per dag opnieuw ophalen: houdt de API-kosten laag.
const REVALIDATE_SECONDS = 60 * 60 * 24;
const REQUEST_TIMEOUT_MS = 5000;
// Drie reviews vullen precies één rij van drie kaarten op desktop.
const MAX_REVIEWS = 3;

// Alleen https-links naar Google-domeinen doorlaten in de HTML.
const ALLOWED_HOSTS = [/(^|\.)google\.com$/, /(^|\.)googleusercontent\.com$/];

function safeGoogleUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const allowed =
      url.protocol === "https:" &&
      ALLOWED_HOSTS.some((host) => host.test(url.hostname));
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

function clampRating(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(Math.max(number, 0), 5) : null;
}

/**
 * Haalt de beoordeling en (maximaal 5) reviews op via de Google Places API (New).
 * `cache` zorgt dat meerdere componenten in één render dezelfde aanroep delen.
 * Geeft `null` terug als de configuratie ontbreekt of de aanroep mislukt,
 * zodat de pagina gewoon blijft werken.
 */
export const getGoogleReviews = cache(async () => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    console.warn(
      "Google reviews: GOOGLE_PLACES_API_KEY of GOOGLE_PLACE_ID ontbreekt in .env.local",
    );
    return null;
  }

  try {
    const response = await fetch(
      `${PLACES_ENDPOINT}/${encodeURIComponent(placeId)}?languageCode=nl&regionCode=NL`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": FIELD_MASK,
        },
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    );

    if (!response.ok) {
      // Alleen de status loggen: de response kan details over de sleutel bevatten.
      console.error(`Google reviews: HTTP ${response.status}`);
      return null;
    }

    const place = await response.json();

    return {
      rating: clampRating(place.rating),
      total: Number.isInteger(place.userRatingCount) ? place.userRatingCount : 0,
      url: safeGoogleUrl(place.googleMapsUri),
      reviews: (place.reviews ?? [])
        .map((review) => ({
          id: review.name,
          rating: clampRating(review.rating),
          text: review.text?.text ?? review.originalText?.text ?? "",
          relativeTime: review.relativePublishTimeDescription ?? "",
          author: review.authorAttribution?.displayName || "Google gebruiker",
          authorUrl: safeGoogleUrl(review.authorAttribution?.uri),
          authorPhoto: safeGoogleUrl(review.authorAttribution?.photoUri),
        }))
        .filter((review) => review.id && review.text && review.rating !== null)
        .slice(0, MAX_REVIEWS),
    };
  } catch (error) {
    console.error("Google reviews: ophalen mislukt", error.name);
    return null;
  }
});
