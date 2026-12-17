# Anivra

A responsive anime discovery and watchlist web app built with vanilla HTML, CSS, and JavaScript. Designed for phones, tablets, and desktop browsers.

## Features
- Responsive dark interface and mobile navigation
- Anime discovery catalog, detail pages, and episode navigation
- Search by title or genre, genre filters, and sorting
- Device-local watchlist and recently viewed episode history
- Watch page placeholder ready for a licensed video provider

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Deploy with GitHub Pages
1. Open repository **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/(root)`, then save.
4. Wait for GitHub Pages to publish the site.

## Streaming note
Anivra does not host episodes or include unauthorized stream links. The player area is an integration placeholder. Connect a licensed streaming provider or video files you own or are authorized to distribute before enabling playback.

## Current limitations
- No real accounts or cross-device sync yet; watchlist data stays in the current browser.
- Catalog entries are starter demo metadata.
- No streaming provider or backend/database is configured.

## Files
- `index.html` — page structure
- `styles.css` — responsive styling
- `app.js` — catalog, search, navigation, and watchlist logic
