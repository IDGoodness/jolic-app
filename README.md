# JOLiC 2026 Lyrics PWA

1. `npm install`
2. `npm run dev` to test locally, or `npm run build` for a production build in `dist/`.
3. Deploy: push to GitHub and import the repo in Vercel (framework: Vite), or run `npx vercel --prod`.
4. Offline test: open the deployed site, load it once, then in DevTools > Network choose "Offline" and reload.

Rounded PWA icons and favicon are in `public/` (`favicon.ico`, `pwa-192x192.png`, `pwa-512x512.png`, `apple-touch-icon.png`).

To enable in-app audio for a song, set its `youtubeId` in `src/data/songs.json` to the 11-character video ID from the YouTube URL's `v=` parameter. Empty IDs leave the offline lyrics experience unchanged.

Song cover thumbnails are stored in `public/song-covers/`, shown on the song cards, and precached with the app for offline browsing.
