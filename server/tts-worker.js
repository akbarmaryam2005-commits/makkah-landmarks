/* Optional neural voice proxy for the Makkah Landmarks voice guide (Cloudflare Worker).
   Keeps the Azure Speech key on the server. The site calls it with {text, lang} and gets MP3 back.

   Deploy:
     1. npm create cloudflare@latest makkah-tts   (choose "Hello World" Worker), replace src/index.js with this file
     2. npx wrangler secret put AZURE_SPEECH_KEY     (your Azure Speech resource key)
        npx wrangler secret put AZURE_SPEECH_REGION  (e.g. "uaenorth" or "westeurope")
        npx wrangler secret put ALLOWED_ORIGIN       (e.g. "https://<user>.github.io")
     3. npx wrangler deploy, then put the Worker URL in config.js as ttsEndpoint.

   Voices: ar-SA-HamedNeural (Modern Standard Arabic, Saudi) and en-GB-RyanNeural. */
const VOICES = { ar: { lang: "ar-SA", name: "ar-SA-HamedNeural" }, en: { lang: "en-GB", name: "en-GB-RyanNeural" } };
const MAX_CHARS = 4000;

const esc = s => s.replace(/[<>&'"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

    let body;
    try { body = await request.json(); } catch { return new Response("Bad JSON", { status: 400, headers: cors }); }
    const voice = VOICES[body.lang];
    const text = String(body.text || "").slice(0, MAX_CHARS);
    if (!voice || !text) return new Response("Missing text or unsupported language", { status: 400, headers: cors });

    const ssml = `<speak version="1.0" xml:lang="${voice.lang}"><voice name="${voice.name}"><prosody rate="-6%">${esc(text)}</prosody></voice></speak>`;
    const res = await fetch(`https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": env.AZURE_SPEECH_KEY,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
        "User-Agent": "makkah-landmarks-tts"
      },
      body: ssml
    });
    if (!res.ok) return new Response("TTS provider error " + res.status, { status: 502, headers: cors });
    return new Response(res.body, { headers: { ...cors, "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=86400" } });
  }
};
