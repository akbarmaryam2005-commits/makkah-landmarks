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
  function speakable(text, lang) {
    let s = String(text);
    for (const [re, rep] of SPOKEN[lang] || []) s = s.replace(re, rep);
    return s.replace(/\s+/g, " ").trim();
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
    get supported() { return !!synth || this.engine === "server"; }
    voiceName() { const v = pickVoice(this.lang); return v ? v.name : ""; }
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
      if (this.state !== "playing") return;
      this.emit();
      requestAnimationFrame(this.tick);
    }

    /* Load new text and, unless told otherwise, start speaking it. */
    load(text, lang, { autoplay = true } = {}) {
      this.stop(false);
      this.lang = lang;
      this.text = speakable(text, lang);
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
      if (this.engine === "server") return this.playServer();
      this.playBrowser();
    }
    playBrowser() {
      if (!synth) { this.fail("unsupported"); return; }
      const voice = pickVoice(this.lang);
      const token = ++this.token;
      synth.cancel();
      this.state = "playing"; this.message = voice ? "" : "novoice";
      const speakNext = () => {
        if (token !== this.token) return;
        if (this.index >= this.chunks.length) { this.state = "ended"; this.emit(); return; }
        const text = this.chunks[this.index];
        const u = new SpeechSynthesisUtterance(text);
        u.lang = voice ? voice.lang : (this.lang === "ar" ? "ar-SA" : "en-GB");
        if (voice) u.voice = voice;
        u.rate = this.lang === "ar" ? 0.92 : 0.96;
        u.pitch = 1;
        u.onstart = () => { if (token === this.token) { this.chunkStart = performance.now(); this.boundary = 0; } };
        u.onboundary = e => { if (token === this.token && typeof e.charIndex === "number") this.boundary = e.charIndex; };
        u.onend = () => {
          if (token !== this.token) return;
          this.doneChars += text.length; this.boundary = 0; this.index++;
          speakNext();
        };
        u.onerror = e => {
          if (token !== this.token) return;
          if (e.error === "interrupted" || e.error === "canceled") return;
          this.fail(e.error === "not-allowed" ? "blocked" : "error");
        };
        this.chunkStart = performance.now();
        synth.speak(u);
      };
      speakNext();
      this.emit();
      requestAnimationFrame(this.tick);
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
  window.Narrator = Narrator;
})();
