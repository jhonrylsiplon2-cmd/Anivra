# Anivra

Responsive anime discovery and watchlist website. The live catalog uses the public AniList GraphQL API for anime metadata and artwork.

## Features
- Live trending catalog with posters, banners, descriptions, genres, ratings, and title search
- Responsive image-led anime discovery interface
- Anime detail pages and episode navigation
- Device-local watchlist and recently watched episode history
- Cinematic watch page with episode sidebar, theater mode, and lights-off mode
- HTML5 playback for direct MP4/WebM files the site owner is authorized to use

## Run locally
Open `index.html` or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Deploy
GitHub Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Catalog and streaming
AniList supplies metadata and artwork, not video files or streaming rights. Anivra does not host copyrighted episodes or connect to unofficial stream aggregators. Add a direct MP4/WebM URL only when you own the video or have permission to distribute it. Video URLs and progress are stored in the current browser only.

## Limitations
- No backend, user accounts, or cross-device synchronization
- Episode numbers are generated from metadata; episode-specific names and air dates are not included
- No licensed streaming-provider integration is configured
- Playback depends on the video host allowing browser access
