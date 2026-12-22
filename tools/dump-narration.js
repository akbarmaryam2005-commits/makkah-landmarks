// Writes tools/narration-en.json (the English text the voice reads) from the live site.
// Serve the site first (e.g. python3 -m http.server 8081), then: node tools/dump-narration.js http://localhost:8081/
const puppeteer = require("puppeteer-core"), fs = require("fs"), path = require("path");
(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
  const p = await b.newPage(); await p.goto(process.argv[2] || "http://localhost:8081/", { waitUntil: "domcontentloaded" });
  await p.waitForFunction(() => window.__mk && window.__mk.narrationFor, { timeout: 30000 });
  const en = await p.evaluate(() => Object.fromEntries(Object.keys(__mk.byId).map(id => [id, Narrator.speakable(__mk.narrationFor(id, "en"), "en")])));
  fs.writeFileSync(path.join(__dirname, "narration-en.json"), JSON.stringify(en, null, 1));
  console.log(Object.keys(en).length, "places"); await b.close();
})();
