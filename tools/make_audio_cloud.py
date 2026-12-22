"""Record Arabic narration with a cloud voice: Google Cloud Text-to-Speech or Microsoft Azure Speech.

The voice name picks the service: Azure names end in "Neural" (ar-SA-HamedNeural, ar-SA-ZariyahNeural);
anything else is Google (ar-XA-Chirp3-HD-Charon, ar-XA-Wavenet-B).
Keys are read from the environment and only used on the machine that runs this script. They are never
written into the website.
  Google: GOOGLE_TTS_KEY
  Azure:  AZURE_SPEECH_KEY, and AZURE_SPEECH_REGION (default eastus)

Arabic text: tools/narration-ar-full.json (every word vowelled, with normal case endings; written for
human-like voices). narration-ar.js keeps the pausal spellings tuned for the open-source Piper voice.

  python3 tools/make_audio_cloud.py --voice ar-XA-Chirp3-HD-Charon mina              # one place
  python3 tools/make_audio_cloud.py --voice ar-SA-HamedNeural --out samples mina      # a sample to compare
  python3 tools/make_audio_cloud.py --voice ar-XA-Chirp3-HD-Charon                    # every place
"""
import argparse, html, base64, json, os, re, sys, urllib.request, urllib.error
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://texttospeech.googleapis.com/v1/text:synthesize"

def chunks(text, limit=1400):
    parts, cur = [], ""
    for s in re.findall(r"[^.!؟]+[.!؟]?", text):
        s = s.strip()
        if not s: continue
        if cur and len(cur) + len(s) + 1 > limit: parts.append(cur); cur = s
        else: cur = (cur + " " + s).strip()
    if cur: parts.append(cur)
    return parts

def synth(text, voice, key, rate):
    lang = "-".join(voice.split("-")[:2])
    body = {"input": {"text": text}, "voice": {"languageCode": lang, "name": voice},
            "audioConfig": {"audioEncoding": "MP3", "speakingRate": rate, "sampleRateHertz": 24000}}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), method="POST",
                                 headers={"Content-Type": "application/json", "X-Goog-Api-Key": key})
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return base64.b64decode(json.load(r)["audioContent"])
    except urllib.error.HTTPError as e:
        sys.exit(f"Google TTS error {e.code}: {e.read().decode()[:500]}")

def synth_azure(text, voice, key, region, rate):
    lang = "-".join(voice.split("-")[:2])
    pct = f"{round((rate - 1) * 100):+d}%"
    ssml = (f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="{lang}">'
            f'<voice name="{voice}"><prosody rate="{pct}">{html.escape(text, quote=False)}</prosody></voice></speak>')
    req = urllib.request.Request(f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1",
                                 data=ssml.encode("utf8"), method="POST",
                                 headers={"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml",
                                          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
                                          "User-Agent": "makkah-landmarks-recorder"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r: return r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"Azure TTS error {e.code}: {e.read().decode(errors='replace')[:500]}")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="ar-XA-Chirp3-HD-Charon"); ap.add_argument("--rate", type=float, default=0.95)
    ap.add_argument("--out", default=None, help="folder for samples; default is the site's audio/ar folder")
    ap.add_argument("ids", nargs="*")
    a = ap.parse_args()
    if a.voice.endswith("Neural"):
        key = os.environ.get("AZURE_SPEECH_KEY"); region = os.environ.get("AZURE_SPEECH_REGION", "eastus")
        if not key: sys.exit("Set AZURE_SPEECH_KEY first.")
        say = lambda t: synth_azure(t, a.voice, key, region, a.rate)
    else:
        key = os.environ.get("GOOGLE_TTS_KEY")
        if not key: sys.exit("Set GOOGLE_TTS_KEY first.")
        say = lambda t: synth(t, a.voice, key, a.rate)
    texts = json.load(open(os.path.join(ROOT, "tools", "narration-ar-full.json"), encoding="utf8"))
    out_dir = a.out or os.path.join(ROOT, "audio", "ar"); os.makedirs(out_dir, exist_ok=True)
    for i in a.ids or list(texts):
        audio = b"".join(say(c) for c in chunks(texts[i]))   # MP3 frames join cleanly
        name = f"{i}.mp3" if not a.out else f"{i}-{a.voice.split('-')[-1]}.mp3"
        open(os.path.join(out_dir, name), "wb").write(audio)
        print("recorded", os.path.join(out_dir, name), flush=True)

if __name__ == "__main__":
    main()
