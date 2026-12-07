# Garage van Riel – website

Next.js-site, gehost op **Netlify**.

## Lokaal ontwikkelen

```bash
npm install
npm run dev      # http://localhost:3000
```

## Instellingen

Kopieer `.env.example` naar `.env.local` en vul in:

- `GOOGLE_PLACES_API_KEY`: sleutel uit Google Cloud. Beperk deze tot de Places API.
- `GOOGLE_PLACE_ID`: Place ID van Garage van Riel.

Zonder deze gegevens werkt de site nog steeds, maar dan zonder de reviewsectie.
De cijfers tonen dan de vaste terugvalwaarden.

Het websiteadres, de contactgegevens en de socials staan in `app/lib/contact.js`.

## Online zetten (Netlify)

Netlify bouwt de site automatisch bij elke push naar `main`.

- Zet `GOOGLE_PLACES_API_KEY` en `GOOGLE_PLACE_ID` bij Netlify onder
  *Site configuration → Environment variables*.
- Het contactformulier gebruikt Netlify Forms. Inzendingen staan onder *Forms*;
  stel daar een e-mailmelding in naar het adres van de garage.
- Beveiligingsheaders en caching staan in `next.config.mjs`.

## Google-reviews

De reviews en de beoordeling worden één keer per dag automatisch opnieuw
opgehaald (zie `REVALIDATE_SECONDS` in `app/lib/googleReviews.js`).
Opnieuw deployen is daarvoor niet nodig.
