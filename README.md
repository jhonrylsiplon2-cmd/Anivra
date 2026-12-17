# Anivra

Responsive anime discovery and watchlist website. The live catalog uses the public AniList GraphQL API for anime metadata and artwork.

## Features
- Live trending catalog with posters, banners, descriptions, genres, ratings, and title search
- Responsive image-led anime discovery interface
- Anime detail pages and episode navigation
- Device-local watchlist and recently watched episode history
- Cinematic watch page with episode sidebar, theater mode, and lights-off mode
- Jellyfin server connection and library-based episode lookup
- HTML5 playback from the user's own Jellyfin media library

## Run locally
Open `index.html` or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Deploy
GitHub Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Catalog and streaming
AniList supplies metadata and artwork, not video files or streaming rights. Playback connects to a Jellyfin server that the user controls and is authorized to access. The server address and session token are stored in the current browser; the password is used only for sign-in and is not saved. The Jellyfin server must be reachable from the browser and permit cross-origin requests from the Anivra website (CORS). A compatible HTTPS setup is recommended.

## Limitations
- No backend, user accounts, or cross-device synchronization
- Episode numbers are generated from metadata; episode-specific names and air dates are not included
- No public streaming catalog or third-party licensed streaming-provider integration is configured
- Jellyfin must be installed and populated with media the user is authorized to stream
- Playback depends on the video host allowing browser access


## Windows Jellyfin setup
See [JELLYFIN-WINDOWS-SETUP.md](./JELLYFIN-WINDOWS-SETUP.md) for the Windows installation, anime-only library, and Anivra connection steps.
