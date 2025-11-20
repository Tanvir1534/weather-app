# Weather PWA — Simple offline-capable weather app

## Features
- Uses Open-Meteo (no API key) for current + hourly weather.
- Local `cities.json` for city search (no external geocoding required).
- Geolocation support.
- PWA installable + service worker caching.
- Offline: shows last cached weather.

## How to run locally
1. Clone or copy files to a folder `weather-app`.
2. Run a simple static server (recommended):
   - Python 3: `python -m http.server 8000`
   - Node (http-server): `npx http-server -c-1 . -p 8000`
3. Open `http://localhost:8000` in browser.
   > Note: service workers work only on HTTPS or localhost.

## Deploy for free

### GitHub Pages
1. Create a GitHub repo and push this folder.
2. In repository → Settings → Pages → Branch: `main` (root) → Save.
3. Visit `https://tanvir1534.github.io/<repo>/`.

### Netlify (drag & drop)
1. Go to netlify.com → New site → Deploy site → Drag & drop the folder.
2. Netlify will publish a URL.

## Expand city DB
- Replace `cities.json` with a larger JSON (fields: name, lat, lon, country).
- Ensure the file remains in root.

## Credits
Open-Meteo (https://open-meteo.com) — free weather API.
