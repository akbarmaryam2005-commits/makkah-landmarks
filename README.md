معالم مكة | Makkah Landmarks
================================

An interactive 3D guide to Makkah in Arabic and English, with five sections and a voice guide.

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

Voice guide
-----------
By default the guide uses the browser's own speech engine (Web Speech API). It picks the most
natural installed voice for the page language (Edge and Safari have the best Arabic voices).
It reads only the text shown in the panel.

Recorded voice (included): every place has an Arabic and an English recording in audio/, made with
open-source voices (Piper ar_JO-kareem for Arabic, Kokoro for English) by tools/record_local.py.
The Arabic text the voice reads is fully vowelled in narration-ar.js. To fix a word, edit it there and
re-record just that place: python3 tools/record_local.py --models <models folder> <place id>

Google voice (optional): with GOOGLE_TTS_KEY set, tools/make_audio_google.py records the Arabic from
tools/narration-ar-full.json with a Google voice (default ar-XA-Chirp3-HD-Charon). The key is used only
by the script and never goes into the website.

Alternative recorded voice: tools/make-audio.js reads every panel's narration and saves it as
audio/ar/<id>.mp3 and audio/en/<id>.mp3 using Google Cloud Text-to-Speech, then updates
audio/manifest.js. Places with a recording play it; others use the browser voice.
  GOOGLE_TTS_KEY=... node tools/make-audio.js      (the key is used only on your machine)
If a device has no voice for the page language, the guide says so instead of reading the text
with a voice for another language.

Optional live neural voice: server/tts-worker.js is a Cloudflare Worker that calls Azure Neural TTS.
The Azure key stays in the Worker's secrets and never reaches the browser.
  1. npx wrangler deploy server/tts-worker.js --name makkah-tts
  2. npx wrangler secret put AZURE_SPEECH_KEY      (and AZURE_SPEECH_REGION, ALLOWED_ORIGIN)
  3. Put the Worker URL in config.js: ttsEndpoint: "https://makkah-tts.<you>.workers.dev"
If the Worker fails, the site falls back to the browser voice.

Files
-----
index.html         page structure
styles.css         design (sandstone / cream / olive / brown, Alexandria + IBM Plex Sans Arabic)
app.js             map, sections, pins, labels, search, filters, panel, timeline, language switch
narrator.js        voice guide
config.js          optional voice server URL (no keys)
data.js            the 11 landmarks
data-miqat.js      the five miqats
data-boundary.js   Haram boundary points
data-gates.js      current gates
data-oldgates.js   historical gates, eras and comparison images
server/            optional voice proxy (not part of the static site)
img/               landmark photos from Wikimedia Commons (credits in each panel)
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
