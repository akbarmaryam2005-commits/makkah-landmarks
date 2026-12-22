"""Record the voice guide with open-source voices, no API key needed.

Arabic: Piper, voice ar_JO-kareem-medium (from the k2-fsa/sherpa-onnx "tts-models" GitHub release).
English: Kokoro v1.0, voice bm_george (from the thewh1teagle/kokoro-onnx GitHub release).
Arabic text comes from narration-ar.js (fully vowelled). English text comes from narration-en.json,
which tools/dump-narration.js writes from the live panel text.

  pip install piper-tts kokoro-onnx soundfile ; ffmpeg must be installed
  python3 tools/record_local.py --models /path/to/models            # every place
  python3 tools/record_local.py --models /path/to/models mina hira  # only these places
"""
import argparse, json, os, re, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def load_js_object(path, var):
    s = open(path, encoding="utf8").read()
    return json.loads(s[s.index("{", s.index(var)): s.rindex("}") + 1])

def to_mp3(wav, mp3):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", mp3], check=True)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--models", required=True); ap.add_argument("--lang", default="ar,en"); ap.add_argument("ids", nargs="*")
    a = ap.parse_args()
    ar = load_js_object(os.path.join(ROOT, "narration-ar.js"), "MK_AR_SPOKEN")
    en = json.load(open(os.path.join(ROOT, "tools", "narration-en.json"), encoding="utf8"))
    ids = a.ids or list(ar.keys())
    langs = a.lang.split(",")
    kok = None
    for i in ids:
        for lang in langs:
            out = os.path.join(ROOT, "audio", lang, i + ".mp3"); os.makedirs(os.path.dirname(out), exist_ok=True)
            with tempfile.NamedTemporaryFile(suffix=".wav") as w:
                if lang == "ar":
                    subprocess.run([sys.executable, "-m", "piper", "-m", os.path.join(a.models, "ar_JO-kareem-medium.onnx"),
                                    "-f", w.name, "--sentence-silence", "0.35", "--length-scale", "1.05"], input=ar[i].encode("utf8"), check=True,
                                   stderr=subprocess.DEVNULL)
                else:
                    import soundfile as sf
                    from kokoro_onnx import Kokoro
                    kok = kok or Kokoro(os.path.join(a.models, "kokoro-v1.0.onnx"), os.path.join(a.models, "voices-v1.0.bin"))
                    samples, sr = kok.create(en[i], voice="bm_george", speed=0.95, lang="en-gb")
                    sf.write(w.name, samples, sr)
                to_mp3(w.name, out)
            print("recorded", os.path.relpath(out, ROOT), flush=True)
    # Rebuild the manifest from the files that exist.
    M = {"version": int(os.path.getmtime(out)) % 100000 if ids else 1, "ar": {}, "en": {}}
    for lang in ("ar", "en"):
        d = os.path.join(ROOT, "audio", lang)
        for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            if f.endswith(".mp3"): M[lang][f[:-4]] = True
    open(os.path.join(ROOT, "audio", "manifest.js"), "w").write(
        "// Recorded narration (tools/record_local.py). Places listed here play the recording; others use the browser voice.\nwindow.MK_AUDIO = " + json.dumps(M) + ";\n")
    print("manifest:", len(M["ar"]), "Arabic,", len(M["en"]), "English")

if __name__ == "__main__":
    main()
