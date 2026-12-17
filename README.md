# Anivra

Responsive anime discovery website with an original in-page player interface.

## Features
- Live anime catalog and metadata from AniList
- Responsive discovery, search, and genre filtering
- Anime detail pages and episode navigation
- Device-local watchlist and viewing history
- Anivra-branded HTML5 video player with native controls
- MP4, WebM, HLS playback support and optional WebVTT subtitles
- No Crunchyroll, YouTube, or third-party streaming-service links in the viewing interface

## Run locally
Open `index.html` or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Video source configuration
The `VIDEO_LIBRARY` object in `app.js` is intentionally empty until authorized video sources are available. Add sources by AniList media ID and episode number using the example beside that object. Supported formats are MP4, WebM, and HLS. Subtitle tracks can be supplied as WebVTT files.

Only add video files or streams Anivra is authorized to play. Until a source is configured for an episode, Anivra displays its own in-app player placeholder instead of redirecting viewers to another service. AniList provides metadata and artwork, not video files or streaming rights.

## Deploy
GitHub Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Limitations
- No authorized video library or hosting backend is connected yet.
- No user accounts or cross-device synchronization.
