# Kineframes Studio

Responsive React and Vite website for Kineframes Studio. Project descriptions, categories, pricing, and process steps are in `src/data.js` so they can be edited in one place.

## Run locally

1. Install Node.js, then run `npm install`.
2. Copy `.env.example` to `.env`.
3. Add the public HubSpot portal ID and form ID to `.env` (see below). Add a WhatsApp business number if you want the WhatsApp link enabled.
4. Run `npm run dev`, then open the local address printed by Vite.

The `npm run dev` command starts Vite and the small Express API together. `npm run build` creates the production frontend. Set `NODE_ENV=production` and run `npm start` to serve the built site and API from Express.

## HubSpot form setup

Create a HubSpot form that includes the matching internal field names below, then copy its portal ID and form ID into `.env`. These are public form identifiers, not secret API keys. The server forwards valid submissions to HubSpot and returns clear success or error messages to the page.

| Website field | HubSpot internal name |
| --- | --- |
| Your name | `firstname` |
| Email address | `email` |
| Business or product | `company` |
| What do you need? | `service_interest` |
| Budget | `budget` |
| Project note | `message` |

HubSpot must have each field on the form, including custom fields `service_interest` and `budget`, or it may reject a submission. Use internal names exactly as shown.

## Optional settings

- `VITE_WHATSAPP_NUMBER`: international phone digits only (for example, country code followed by the number; no plus sign or spaces). Leave blank to show a setup note in the footer.
- `VITE_META_PIXEL_ENABLED`: `false` by default. Set to `true` and supply `VITE_META_PIXEL_ID` to load Meta Pixel.
- `API_PORT`: Express API port, defaults to `3001`.

Portfolio entries currently use clearly marked concept visuals. Replace their content and image URLs in `src/data.js` when real project materials are ready.
