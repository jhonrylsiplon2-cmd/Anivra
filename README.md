# Anivra

Responsive anime discovery and watchlist website. The live catalog uses the public AniList GraphQL API for anime metadata, artwork, and listed streaming-service links.

## Features
- Live trending catalog with posters, banners, descriptions, genres, ratings, and title search
- Responsive anime discovery interface
- Anime detail pages and episode navigation
- Device-local watchlist and recently watched episode history
- Miruro-inspired, original watch experience with no viewer account or manual server URL form
- Official streaming-service links where AniList lists a supported provider

## Run locally
Open `index.html` or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Deploy
GitHub Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Catalog and watching
AniList supplies anime metadata, artwork, and external streaming-service listings; it does not supply video files or streaming rights. Anivra displays links only for a limited set of recognized official streaming services, and opens those services in a new tab. The provider may require its own account or subscription, and catalog availability varies by country.

Anivra does not host, scrape, or embed third-party anime video streams. A direct in-page player requires a video source that is licensed or otherwise authorized for this website to play. No such hosted playback provider is currently configured.

## Limitations
- No backend, user accounts, or cross-device synchronization
- Episode numbers are generated from AniList metadata; provider links may open the anime's title page rather than a specific episode
- No licensed in-page video playback provider is configured
