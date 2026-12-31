# Pooch Parlor (poochparlor.ca)

Static site with no dependencies. Railway builds the `Dockerfile` and serves it with Caddy.

- `site.config.json`: town, phone, hours, address, booking link, story, photos. `null` shows as a yellow placeholder. `town` is the hero headline; `locality` is the postal town. Set `addressConfirmed` once Hannah agrees to show the street address.
- `src/prices.mjs`: the price list. Pages, estimator and structured data all read it.
- `src/areas.mjs`: the service area pages. Local dog rules in here need a recheck each spring.
- `src/dogs.mjs`: original dog illustrations.
- `npm run build` writes the draft site to `dist/` (hidden from search engines).
- `npm run build:launch` writes the live version and refuses while required details are missing.

To launch: fill in `site.config.json`, then set `LAUNCH=true` on the Railway service and redeploy.

Formats: `hours` takes `{"days":"Tue to Fri","time":"9–5","schema":"Tu-Fr 09:00-17:00"}`; `photos` takes
`{"file":"dogs/bella.webp","alt":"...","name":"Bella","big":true}` with the file in `assets/`. Crop to 0.91:1 (640x703, or 1100x1209 for `big`) and strip metadata. Two `big` plus eight others fills the grid evenly. Use genuine customer photos, with the owner's permission.

## Logo
`assets/logo.svg` and `assets/icon.svg` are the client's artwork, recoloured from red to baby blue at her request (the red originals are in git history at d2c85fd). `logo-wide*.svg` are the same artwork laid out sideways for the header (the phone one drops the tagline). `icon-96.png`, `apple-touch-icon.png`, `logo.png` and `share.png` are rendered from them. If the logo changes, regenerate all of these.

## Colours
Navy `#1e2d4c`; `--sky` is the baby blue of her business card, for panels; `--blue` is one step deeper in the same hue so bows, buttons and the logo show on white. Blue never carries white text.
`about` is a list of paragraphs in Hannah's words; `groomerPhoto` is a file name in `assets/`.

## Services page
`/services` holds every service, what's in it and its price, with the price calculator at the bottom (its only home). Single-service descriptions, their groups and what a groom already covers are in `src/prices.mjs`.

## Dog photos
The dogs are cut from Hannah's real photos and are not redrawn. The grooming room around them is AI-generated, with the wallpaper pattern laid on its wall. The untouched crops are in git history at 30f30fe. Photos are cached for a month, so give a changed photo a new file name.
