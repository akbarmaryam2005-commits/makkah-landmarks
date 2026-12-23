معالم مكة | Makkah Landmarks
================================

An interactive 3D guide to Makkah in Arabic and English, with five sections.

How to open
-----------
Option 1 (simplest): double-click index.html. It opens in your browser.
Option 2 (for sharing): upload this whole folder to any static host
(GitHub Pages, Netlify, Cloudflare Pages, Vercel). No build step and no API keys.

An internet connection is needed: the map streams terrain, aerial imagery,
buildings and roads from free public tile services.

Sections
--------
1. Makkah Landmarks (معالم مكة): the 11 original landmarks.
2. Miqat Locations (المواقيت): the five miqats, with whom each serves and its distance from Makkah.
3. Haram Boundaries (حدود الحرم): the boundary points recorded by al-Nawawi. Only points with a
   documented position are pinned. No boundary line or shaded area is drawn, because no verified
   open boundary dataset was available; the panel explains this and links to the official source.
4. Grand Mosque Gates (أبواب الحرم): current gates with their official numbers. Pin positions are
   approximate and marked as such.
5. Historical Gates (أبواب الحرم القديمة): the 19 gates of the mosque before the first Saudi
   expansion, with a timeline, a then-and-now comparison, and each gate's status. Their pins are
   schematic (side and order only), not surveyed positions.

Every panel shows how precise its location is and lists its sources.

Voice guide: removed at the owner's request (December 2026). The recordings and tools are in the git
history before this change if it is ever wanted again.

Files
-----
index.html         page structure
styles.css         design (sandstone / cream / olive / brown, Alexandria + IBM Plex Sans Arabic)
app.js             map, sections, pins, labels, search, filters, panel, timeline, language switch
data.js            the 11 landmarks
data-miqat.js      the five miqats
data-boundary.js   Haram boundary points
data-gates.js      current gates
data-oldgates.js   historical gates, eras and comparison images
img/               landmark photos from Wikimedia Commons (credits in each panel)
images/gates/      gate photos supplied for the site (Bab al-Salam photo: Saudi Press Agency)
images/places/     Commons photos for boundary points, gates and historical gates (credits and "related view" notes in each panel)
lib/               MapLibre GL JS 4.7.1 (BSD-3-Clause)

Tips
----
- Link to a place with a hash, e.g. index.html#hira, or to a section, e.g. index.html#s-miqat
- Open in English with index.html?lang=en (the choice is remembered)
- Keyboard: "/" focuses search, Esc closes, arrow keys move between places

Data
----
Terrain: AWS Terrain Tiles (Mapzen, SRTM). Imagery: Esri World Imagery.
Buildings and roads: OpenStreetMap contributors via OpenFreeMap.
