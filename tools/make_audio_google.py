"""Record Arabic narration with Google Cloud Text-to-Speech.

The API key is read from the environment (GOOGLE_TTS_KEY) and only used on the machine that runs this
script. It is never written into the website.

Arabic text: tools/narration-ar-full.json (every word vowelled, with normal case endings; written for
human-like voices). narration-ar.js keeps the pausal spellings tuned for the open-source Piper voice.

  python3 tools/make_audio_google.py --voice ar-XA-Chirp3-HD-Charon mina              # one place
  python3 tools/make_audio_google.py --voice ar-XA-Chirp3-HD-Charon --out samples mina
  python3 tools/make_audio_google.py --voice ar-XA-Chirp3-HD-Charon                    # every place
"""
import argparse, base64, json, os, re, sys, urllib.request, urllib.error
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

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="ar-XA-Chirp3-HD-Charon"); ap.add_argument("--rate", type=float, default=0.95)
    ap.add_argument("--out", default=None, help="folder for samples; default is the site's audio/ar folder")
    ap.add_argument("ids", nargs="*")
    a = ap.parse_args()
    key = os.environ.get("GOOGLE_TTS_KEY")
    if not key: sys.exit("Set GOOGLE_TTS_KEY first.")
    texts = json.load(open(os.path.join(ROOT, "tools", "narration-ar-full.json"), encoding="utf8"))
    out_dir = a.out or os.path.join(ROOT, "audio", "ar"); os.makedirs(out_dir, exist_ok=True)
    for i in a.ids or list(texts):
        audio = b"".join(synth(c, a.voice, key, a.rate) for c in chunks(texts[i]))   # MP3 frames join cleanly
        name = f"{i}.mp3" if not a.out else f"{i}-{a.voice.split('-')[-1]}.mp3"
        open(os.path.join(out_dir, name), "wb").write(audio)
        print("recorded", os.path.join(out_dir, name), flush=True)

if __name__ == "__main__":
    main()
