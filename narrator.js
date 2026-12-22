/* Narrator: bilingual voice guide.
   Engine 1 (optional): a server-side neural TTS endpoint set in config.js (MK_CONFIG.ttsEndpoint).
     The API key lives only on that server (see server/tts-worker.js). The browser never sees it.
   Engine 2 (default and fallback): the browser's Web Speech API (speechSynthesis), choosing the most
     natural installed voice for the page language (neural/online/premium voices are preferred).
   Exposes: window.Narrator */
(() => {
  "use strict";
  const synth = window.speechSynthesis || null;
  const CONFIG = window.MK_CONFIG || {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // Words that are written as symbols in the panel but must be spoken in full.
  const SPOKEN = {
    ar: [[/ﷺ/g, "صلى الله عليه وسلم"], [/[﴿﴾«»]/g, ""], [/م²/g, " متر مربع"], [/(\d)\s*كم/g, "$1 كيلومتر"], [/(\d)\s+م(?=[\s،.]|$)/g, "$1 متر"], [/≈/g, "نحو "], [/(\d),(\d{3})/g, "$1$2"], [/–/g, " إلى "], [/(\d+)هـ/g, "$1 للهجرة"], [/(\d{3,4})م(?=[\s،.)]|$)/g, "$1 ميلادية"]],
    en: [[/ﷺ/g, ", peace be upon him,"], [/["«»]/g, ""], [/m²/g, " square metres"], [/(\d)\s*km\b/g, "$1 kilometres"], [/(\d)\s*m\b/g, "$1 metres"], [/≈/g, "about "], [/(\d)–(\d)/g, "$1 to $2"], [/\bAH\b/g, "A H"], [/\bCE\b/g, "C E"], [/\bc\. /g, "around "]]
  };
  // Arabic voices often read Western digits digit by digit or in English, so numbers are spoken as Arabic words.
  const AR_ONES = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة",
    "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
  const AR_TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
  const AR_HUNDREDS = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
  function arBelow1000(n) {
    const parts = [];
    const h = Math.floor(n / 100), r = n % 100;
    if (h) parts.push(AR_HUNDREDS[h]);
    if (r) {
      if (r < 20) parts.push(AR_ONES[r]);
      else { const o = r % 10, t = Math.floor(r / 10); parts.push(o ? AR_ONES[o] + " و" + AR_TENS[t] : AR_TENS[t]); }
    }
    return parts.join(" و");
  }
  function arNumber(n) {
    if (n === 0) return AR_ONES[0];
    if (n >= 1e9) return String(n);
    const parts = [];
    const mil = Math.floor(n / 1e6), th = Math.floor((n % 1e6) / 1000), rest = n % 1000;
    if (mil) parts.push(mil === 1 ? "مليون" : mil === 2 ? "مليونان" : mil <= 10 ? arBelow1000(mil) + " ملايين" : arBelow1000(mil) + " مليون");
    if (th) parts.push(th === 1 ? "ألف" : th === 2 ? "ألفان" : th <= 10 ? arBelow1000(th) + " آلاف" : arBelow1000(th) + " ألف");
    if (rest) parts.push(arBelow1000(rest));
    return parts.join(" و");
  }
  function arDigitsToWords(s) {
    s = s.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660));
    s = s.replace(/(\d+)\.(\d+)/g, (_, a, b) => arNumber(+a) + " فاصلة " + arNumber(+b));
    return s.replace(/\d+/g, d => arNumber(+d));
  }
  // Apply the pronunciation list (pronounce.js) to the spoken text only.
  let sayRules = null;
  function sayList(lang) {
    if (!sayRules) {
      const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const L = window.MK_SAY || { ar: [], en: [] };
      sayRules = {
        // Arabic: whole words, optionally after the prefixes و ف ب ل (e.g. بمنى, وعرفات).
        ar: (L.ar || []).map(([a, b]) => [new RegExp("(^|[^\\u0621-\\u064A])([وفبل]{0,2})" + esc(a) + "(?![\\u0621-\\u064A])", "g"), "$1$2" + b]),
        en: (L.en || []).map(([a, b]) => [new RegExp("(^|[^A-Za-z'])" + esc(a) + "(?![A-Za-z])", "gi"), "$1" + b])
      };
    }
    return sayRules[lang] || [];
  }
  function speakable(text, lang) {
    let s = String(text);
    for (const [re, rep] of sayList(lang)) s = s.replace(re, rep);
    if (lang === "en") s = s.replace(/(\w)['ʻ’](\w)/g, "$1$2").replace(/(\w)['ʻ’]/g, "$1");
    // Asides in brackets (alternative figures, citations, list numbers) are not read; date ranges are kept.
    s = s.replace(/\s*\(([^)]*)\)/g, (m, inner) => /\d{3,4}\s*(م|هـ|CE|AH)|–/.test(inner) ? (lang === "ar" ? "، " + inner + "،" : ", " + inner + ",") : "");
    s = s.replace(/&[#a-z0-9]+;/gi, " ");
    for (const [re, rep] of SPOKEN[lang] || []) s = s.replace(re, rep);
    if (lang === "ar") s = arDigitsToWords(s);
    else s = s.replace(/\s&\s/g, " and ");
    s = s.replace(/([،,])\s*[،,]/g, "$1");
    return s.replace(/\s+([،.,])/g, "$1").replace(/\s+/g, " ").trim();
  }
  // Split into sentence-sized chunks: Chrome stops long utterances, and chunks give real progress.
  function chunk(text, max = 190) {
    const parts = text.match(/(?:[^.!?؟،;:\n]|(?<=\d)[.,:](?=\d))+[.!?؟،;:]?/g) || [text];
    const out = []; let cur = "";
    for (const p of parts.map(x => x.trim()).filter(Boolean)) {
      if ((cur + " " + p).length > max && cur) { out.push(cur); cur = p; } else cur = cur ? cur + " " + p : p;
    }
    if (cur) out.push(cur);
    return out;
  }

  function scoreVoice(v, lang) {
    const n = (v.name + " " + v.voiceURI).toLowerCase();
    let s = 0;
    if (/natural|neural|online|premium|enhanced|siri/.test(n)) s += 6;
    if (/google/.test(n)) s += 3;
    if (/microsoft/.test(n)) s += 1;
    if (lang === "ar" && /^ar-sa/i.test(v.lang)) s += 2;
    if (lang === "en" && /^en-(gb|us)/i.test(v.lang)) s += 1;
    if (/compact|espeak/.test(n)) s -= 5;
    return s;
  }
  // Chrome fills the voice list a moment after the page loads, so wait for it (at most 2.5 s).
  let voicesPromise = null;
  function voicesReady() {
    if (!synth) return Promise.resolve();
    if (synth.getVoices().length) return Promise.resolve();
    if (!voicesPromise) voicesPromise = new Promise(res => {
      const done = () => { clearInterval(iv); clearTimeout(to); res(); };
      const iv = setInterval(() => { if (synth.getVoices().length) done(); }, 100);
      const to = setTimeout(done, 2500);
      if (synth.addEventListener) synth.addEventListener("voiceschanged", () => { if (synth.getVoices().length) done(); });
    });
    return voicesPromise;
  }
  // A voice only counts if it really speaks the language: a Spanish or English voice reading Arabic letters
  // produces nonsense, so it is never used as a stand-in.
  function pickVoice(lang) {
    if (!synth) return null;
    const vs = synth.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    vs.sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
    return vs[0] || null;
  }

  class Narrator {
    constructor(onState) {
      this.onState = onState || (() => {});
      this.muted = store.get("mk-muted", false);
      this.auto = store.get("mk-auto", true);
      this.state = "idle";            // idle | playing | paused | ended | error
      this.message = "";
      this.lang = "ar";
      this.chunks = []; this.index = 0; this.doneChars = 0; this.total = 1;
      this.chunkStart = 0; this.boundary = 0; this.token = 0;
      this.audio = null;              // used by the server engine
      this.engine = CONFIG.ttsEndpoint ? "server" : "browser";
      if (synth) synth.onvoiceschanged = () => this.emit();
      this.tick = this.tick.bind(this);
    }
    get supported() { return !!synth || this.engine === "server" || this.recorded; }
    get recorded() { return !!this.fileSrc; }
    voiceName() { if (this.fileSrc) return this.lang === "ar" ? "تسجيل صوتي" : "Recorded voice"; const v = pickVoice(this.lang); return v ? v.name : ""; }
    hasVoice(lang) { return this.engine === "server" || !!pickVoice(lang); }
    emit() { this.onState(this); }
    progress() {
      if (this.state === "ended") return 1;
      if (this.audio && this.audio.duration) return Math.min(1, this.audio.currentTime / this.audio.duration);
      if (!this.chunks.length) return 0;
      const cur = this.chunks[this.index] || "";
      let within = this.boundary;
      if (this.state === "playing") {
        const est = (performance.now() - this.chunkStart) / 1000 * (this.lang === "ar" ? 13 : 15);
        within = Math.max(within, Math.min(cur.length, est));
      }
      return Math.min(1, (this.doneChars + within) / this.total);
    }
    tick() {
      if (this.ticking) return;
      this.ticking = true;
      const loop = () => {
        if (this.state !== "playing") { this.ticking = false; return; }
        this.emit();
        setTimeout(loop, 250);   // a few updates a second is enough for the progress bar
      };
      loop();
    }

    /* Load new text and, unless told otherwise, start speaking it. */
    load(text, lang, { autoplay = true, id = null } = {}) {
      this.stop(false);
      this.lang = lang;
      // Recorded narration (audio/<lang>/<id>.mp3, listed in audio/manifest.js) is used first when it exists.
      const M = window.MK_AUDIO || {};
      this.fileSrc = id && M[lang] && M[lang][id] ? `audio/${lang}/${encodeURIComponent(id)}.mp3?v=${M.version || 1}` : null;
      // Arabic uses the fully vowelled text from narration-ar.js when this place has one.
      const voc = lang === "ar" && id && window.MK_AR_SPOKEN && window.MK_AR_SPOKEN[id];
      this.text = voc ? String(voc) : speakable(text, lang);
      this.chunks = chunk(this.text);
      this.total = Math.max(1, this.chunks.reduce((n, c) => n + c.length, 0));
      this.index = 0; this.doneChars = 0; this.boundary = 0;
      this.state = "idle"; this.message = "";
      if (this.audio) { this.audio.pause(); this.audio = null; }
      if (autoplay && this.auto && !this.muted) this.play(); else this.emit();
    }
    play() {
      if (!this.chunks.length) return;
      if (this.muted) { this.muted = false; store.set("mk-muted", false); }
      if (this.state === "ended") { this.index = 0; this.doneChars = 0; }
      if (this.fileSrc) return this.playFile();
      if (this.engine === "server") return this.playServer();
      this.playBrowser();
    }
    async playFile() {
      const token = ++this.token;
      if (synth) synth.cancel();
      if (!this.audio) {
        this.audio = new Audio(this.fileSrc);
        this.audio.onended = () => { if (token === this.token || this.audio) { this.state = "ended"; this.emit(); } };
        this.audio.ontimeupdate = () => this.emit();
        this.audio.onerror = () => { this.fileSrc = null; this.audio = null; this.playBrowser(); };
      }
      if (this.state === "ended") this.audio.currentTime = 0;
      this.audio.muted = false;
      this.state = "playing"; this.message = ""; this.emit();
      try { await this.audio.play(); }
      catch (err) {
        if (token !== this.token) return;
        this.state = "idle"; this.message = err && err.name === "NotAllowedError" ? "blocked" : "";
        if (this.message) this.state = "error";
        this.emit();
      }
    }
    async playBrowser() {
      if (!synth) { this.fail("unsupported"); return; }
      const token = ++this.token;
      this.state = "playing"; this.message = ""; this.emit();
      await voicesReady();
      if (token !== this.token) return;
      const voice = pickVoice(this.lang);
      if (!voice) { this.fail("novoice"); return; }
      const wasBusy = synth.speaking || synth.pending;
      synth.cancel();
      this.state = "playing"; this.message = "";
      // Queue every remaining sentence at once, so the engine moves straight on with no gap between them.
      const queue = () => {
        if (token !== this.token) return;
        const startAt = this.index;
        this.chunks.slice(startAt).forEach((text, k) => {
          const i = startAt + k;
          const u = new SpeechSynthesisUtterance(text);
          u.lang = voice.lang;
          u.voice = voice;
          u.rate = 1;
          u.pitch = 1;
          u.onstart = () => {
            if (token !== this.token) return;
            this.index = i; this.doneChars = this.chunks.slice(0, i).reduce((n, c) => n + c.length, 0);
            this.chunkStart = performance.now(); this.boundary = 0;
          };
          u.onboundary = e => { if (token === this.token && typeof e.charIndex === "number") this.boundary = e.charIndex; };
          u.onend = () => {
            if (token !== this.token || i !== this.chunks.length - 1) return;
            this.index = this.chunks.length; this.doneChars = this.total; this.state = "ended"; this.emit();
          };
          u.onerror = e => {
            if (token !== this.token) return;
            if (e.error === "interrupted" || e.error === "canceled") return;
            this.fail(e.error === "not-allowed" ? "blocked" : "error");
          };
          synth.speak(u);
        });
        this.chunkStart = performance.now();
      };
      // Chrome can drop an utterance queued in the same moment as cancel(), so wait a beat if it was busy.
      if (wasBusy) setTimeout(queue, 60); else queue();
      this.emit();
      this.tick();
    }
    async playServer() {
      const token = ++this.token;
      this.state = "playing"; this.message = ""; this.emit();
      try {
        if (!this.audio) {
          const res = await fetch(CONFIG.ttsEndpoint, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: this.text, lang: this.lang })
          });
          if (!res.ok) throw new Error("tts " + res.status);
          const url = URL.createObjectURL(await res.blob());
          if (token !== this.token) return;
          this.audio = new Audio(url);
          this.audio.onended = () => { this.state = "ended"; this.emit(); };
          this.audio.ontimeupdate = () => this.emit();
        }
        if (this.state === "ended") this.audio.currentTime = 0;
        await this.audio.play();
        this.state = "playing"; this.emit();
      } catch (err) {
        if (token !== this.token) return;
        // Fall back to the browser voice if the server is unreachable.
        console.warn("Server TTS failed, using browser voice:", err);
        this.engine = "browser"; this.audio = null;
        this.playBrowser();
      }
    }
    pause() {
      if (this.state !== "playing") return;
      this.token++;
      if (this.audio) this.audio.pause(); else if (synth) synth.cancel();
      this.state = "paused"; this.emit();   // resumes from the start of the current sentence
    }
    toggle() {
      if (this.state === "playing") this.pause(); else this.play();
    }
    replay() {
      this.stop(false);
      this.index = 0; this.doneChars = 0; this.boundary = 0;
      if (this.audio) this.audio.currentTime = 0;
      this.play();
    }
    stop(emit = true) {
      this.token++;
      if (synth) synth.cancel();
      if (this.audio) this.audio.pause();
      if (this.state === "playing" || this.state === "paused") this.state = "idle";
      if (emit) this.emit();
    }
    setMuted(m) {
      this.muted = m; store.set("mk-muted", m);
      if (m) { if (this.state === "playing") this.pause(); } else if (this.state === "paused") { this.emit(); this.play(); return; }
      this.emit();
    }
    setAuto(a) { this.auto = a; store.set("mk-auto", a); this.emit(); }
    fail(code) { this.token++; this.state = "error"; this.message = code; this.emit(); }
  }
  Narrator.speakable = speakable; Narrator.chunk = chunk;
  window.Narrator = Narrator;
})();
