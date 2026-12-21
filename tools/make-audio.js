// Generates recorded narration for every place, in Arabic and English, with Google Cloud Text-to-Speech.
// Run on a computer (not in the browser):  GOOGLE_TTS_KEY=... node tools/make-audio.js
// Needs: Node 18+, and puppeteer-core with a Chrome/Chromium path in CHROME (used to read the exact panel text).
// The key is only used here, on your machine. It is never written into the site.
const fs = require("fs"), path = require("path"), http = require("http");
const puppeteer = require("puppeteer-core");
const ROOT = path.resolve(__dirname, "..");
const KEY = process.env.GOOGLE_TTS_KEY || "";
const VOICES = { ar: { languageCode: "ar-XA", name: process.env.AR_VOICE || "ar-XA-Wavenet-B" },
                 en: { languageCode: "en-GB", name: process.env.EN_VOICE || "en-GB-Wavenet-B" } };
const ONLY = process.argv[2] ? process.argv[2].split(",") : null;

function serve() {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".json": "application/json" };
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/^\/$/, "/index.html"));
      if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
    }).listen(0, () => res(srv));
  });
}
async function texts() {
  const srv = await serve();
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.goto(`http://localhost:${srv.address().port}/`, { waitUntil: "domcontentloaded" });
  await p.waitForFunction(() => window.__mk && window.__mk.narrationFor, { timeout: 30000 });
  const out = await p.evaluate(() => Object.keys(__mk.byId).map(id => ({ id,
    ar: Narrator.chunk(Narrator.speakable(__mk.narrationFor(id, "ar"), "ar"), 1400),
    en: Narrator.chunk(Narrator.speakable(__mk.narrationFor(id, "en"), "en"), 2500) })));
  await b.close(); srv.close();
  return out;
}
async function synth(text, lang) {
  const res = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
    method: "POST", headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY },
    body: JSON.stringify({ input: { text }, voice: VOICES[lang], audioConfig: { audioEncoding: "MP3", speakingRate: lang === "ar" ? 0.95 : 1 } })
  });
  if (!res.ok) throw new Error(`TTS ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return Buffer.from((await res.json()).audioContent, "base64");
}
(async () => {
  if (!KEY) { console.error("Set GOOGLE_TTS_KEY first."); process.exit(1); }
  const items = await texts();
  const manifestPath = path.join(ROOT, "audio", "manifest.js");
  const M = { version: Date.now() % 100000, ar: {}, en: {} };
  for (const it of items) {
    for (const lang of ["ar", "en"]) {
      const file = path.join(ROOT, "audio", lang, it.id + ".mp3");
      if (!ONLY || ONLY.includes(it.id)) {
        const parts = [];
        for (const c of it[lang]) parts.push(await synth(c, lang));   // MP3 frames can be joined directly
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, Buffer.concat(parts));
        console.log("wrote", path.relative(ROOT, file));
      }
      if (fs.existsSync(file)) M[lang][it.id] = true;
    }
  }
  fs.writeFileSync(manifestPath, "// Recorded narration made by tools/make-audio.js. Places listed here play the recording.\nwindow.MK_AUDIO = " + JSON.stringify(M) + ";\n");
  console.log("manifest updated:", Object.keys(M.ar).length, "Arabic,", Object.keys(M.en).length, "English");
})().catch(e => { console.error(e); process.exit(1); });
