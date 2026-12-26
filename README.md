# Kineframes Studio

Responsive React and Vite website for Kineframes Studio. Portfolio entries, pricing, and process steps are in `src/data.js`.

## Run locally

1. Install Node.js, then run `npm install`.
2. Copy `.env.example` to `.env` and set your Apps Script web app URL and WhatsApp number.
3. Run `npm run dev`, then open the local address printed by Vite.

`npm run build` creates the production frontend. Set `NODE_ENV=production` and run `npm start` to serve the built site from Express.

## Google Apps Script leads form

Deploy your Apps Script as a web app and put its deployment URL in `VITE_LEADS_URL`. The form sends URL-encoded `name`, `email`, `business`, `service`, `budget`, and `message` fields, plus a hidden `website` spam-trap field. The browser shows success only when the response body is exactly `ok`.

## Optional settings

- `VITE_WHATSAPP_NUMBER`: international phone digits only, with country code and no plus sign or spaces.
- `VITE_META_PIXEL_ENABLED`: `false` by default. Set to `true` and supply `VITE_META_PIXEL_ID` to load Meta Pixel.
- `API_PORT`: production Express server port, defaults to `3001`.