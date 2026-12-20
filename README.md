معالم مكة | Makkah Landmarks
================================

How to open
-----------
Option 1 (simplest): double-click index.html. It opens in your browser.
Option 2 (recommended for sharing): upload this whole folder to any static host
(GitHub Pages, Netlify, Cloudflare Pages, Vercel). No build step and no API keys.

An internet connection is needed: the map streams terrain, aerial imagery,
buildings and roads from free public tile services.

Files
-----
index.html   page structure
styles.css   design (sandstone / cream / olive / brown, Alexandria + IBM Plex Sans Arabic)
app.js       map, pins, camera, search, filters, panel, language switch
data.js      the 11 landmarks: coordinates, bilingual text, photo credits, sources
img/         landmark photos from Wikimedia Commons (credits shown in each panel)
lib/         MapLibre GL JS 4.7.1 (BSD-3-Clause)

Tips
----
- Link straight to a landmark with a hash, e.g. index.html#hira
- Open in English with index.html?lang=en
- Keyboard: "/" focuses search, Esc closes, arrow keys move between landmarks

Data
----
Terrain: AWS Terrain Tiles (Mapzen, SRTM). Imagery: Esri World Imagery.
Buildings and roads: OpenStreetMap contributors via OpenFreeMap.
