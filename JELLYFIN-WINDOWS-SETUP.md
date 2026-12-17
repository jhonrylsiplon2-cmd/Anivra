# Anivra + Jellyfin (Windows setup)

Anivra uses AniList for catalog metadata and a Jellyfin server you control for video playback. The website does not host video files. Add only videos you own or are authorized to stream.

## 1. Install Jellyfin on Windows

1. Download the official Windows installer: https://jellyfin.org/downloads/
2. Run the installer using the standard installation option.
3. Open http://localhost:8096 in the browser on the Windows PC.
4. Complete the first-run wizard and create a strong administrator password.
5. Keep Jellyfin running while watching. The PC must remain powered on and connected to the network.

Official instructions: https://jellyfin.org/docs/general/installation/windows/

## 2. Create an anime-only library

1. Create a folder on the PC, for example D:\\Media\\Anime.
2. Put your authorized anime video files in that folder. A recommended structure is:
   Anime/
     Series Name (Year)/
       Season 01/
         Series Name - S01E01.ext
         Series Name - S01E02.ext
3. In Jellyfin, open Dashboard → Libraries → Add Media Library.
4. Set Content type to Shows and Display name to exactly Anime.
5. Add only the D:\\Media\\Anime folder as its media path and save.
6. Wait for the library scan to finish.

Anivra intentionally searches only the Jellyfin library whose display name is exactly Anime. It will not search other Jellyfin libraries.

Official library guide: https://jellyfin.org/docs/general/server/libraries/

## 3. Connect Anivra

1. Open https://jhonrylsiplon2-cmd.github.io/Anivra/
2. Open an anime, choose an episode, and use the Jellyfin connection form.
3. On the Windows PC itself, use http://localhost:8096 as the server address. On another device on the same home Wi-Fi, use http://YOUR-WINDOWS-PC-LAN-IP:8096 (find the PC's LAN IPv4 address with ipconfig).
4. Enter your Jellyfin username and password. Anivra uses the password for sign-in and stores the returned session token in that browser on that device.
5. Once connected, Anivra searches only the Anime library and displays the available episodes.

## 4. Network and browser notes

- First test from the Windows PC itself. Other devices need network access to the Windows PC.
- For access from another device, Windows Firewall may need to allow Jellyfin on a private home network. Do not expose port 8096 directly to the public internet.
- GitHub Pages is HTTPS. Some browsers restrict an HTTPS page from calling an HTTP server (mixed content), and browser cross-origin rules may also block requests. If the browser reports a mixed-content or CORS error, use a properly configured HTTPS reverse proxy for Jellyfin; do not disable browser security.
- For remote access away from home, use a properly secured VPN or HTTPS reverse proxy. Avoid direct public port forwarding.
- A media file may need Jellyfin transcoding if the browser cannot play its format.

## Current limitations

- The Jellyfin server must be installed and running on your Windows PC; a GitHub Pages deployment cannot install or host it.
- Anivra does not include anime video files, public stream links, or a hosted media service.
- Catalog titles must match the series names in your Anime library closely. If a title does not match, adjust the folder/series name in Jellyfin or the search title.
- The Jellyfin server address must be reachable from the browser. A local address such as localhost only works on the same PC.
