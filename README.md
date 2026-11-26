# Garage van Riel – website

Next.js-site, gebouwd als **statische export** voor shared hosting (Apache).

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

## Online zetten

```bash
npm run build    # maakt de map out/
```

Upload de **inhoud** van `out/` (inclusief het verborgen bestand `.htaccess`)
naar de webroot (meestal `public_html/`).

`.htaccess` regelt de https-redirect, de beveiligingsheaders, caching en de 404-pagina.

## Google-reviews bijwerken

De reviews worden opgehaald tijdens `npm run build`. Wil je nieuwe reviews tonen?
Bouw dan opnieuw en upload `out/` opnieuw, bijvoorbeeld één keer per maand.
