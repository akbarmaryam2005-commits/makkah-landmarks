/* معالم مكة | Makkah Landmarks — bilingual interactive guide
   Five sections share one MapLibre map, one information panel, one search, one language system
   and one voice guide (narrator.js).
   Map data: AWS Terrain Tiles, Esri World Imagery, OpenStreetMap via OpenFreeMap. */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const isMobile = () => window.matchMedia("(max-width:700px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KAABA = [39.82620, 21.42250];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Text ---------- */
  const T = {
    ar: {
      loading: "جارٍ تحميل التضاريس والصور الجوية…", searchPh: "ابحث عن معلم أو ميقات أو باب…", list: "القائمة", about: "عن الدليل",
      all: "الكل", close: "إغلاق",
      s_landmarks: "معالم مكة", s_miqat: "المواقيت", s_boundary: "حدود الحرم", s_gates: "أبواب الحرم", s_oldgates: "أبواب الحرم القديمة",
      religious: "ديني", historical: "تاريخي", cultural: "ثقافي",
      prophetic: "وقّته النبي ﷺ", umar: "يُنسب إلى عهد عمر",
      north: "الشمال", east: "الشرق", south: "الجنوب", west: "الغرب",
      main: "أبواب رئيسية", masa: "جهة المسعى", other: "أبواب أخرى",
      continues: "الاسم باقٍ", renamed: "أعيدت تسميته", gone: "لم يعد في قوائم اليوم",
      history: "نبذة تاريخية", significance: "المكانة والأهمية", facts: "حقائق مهمة", location: "الموقع الجغرافي",
      serves: "الحجاج الذين يُحرمون منه", access: "معلومات الوصول وذوي الإعاقة",
      coords: "الإحداثيات", distance: "المسافة من المسجد الحرام", distKaaba: "المسافة المستقيمة من الكعبة",
      sources: "المصادر", prev: "السابق", next: "التالي", back: "العودة إلى الخريطة",
      zoomIn: "تكبير", zoomOut: "تصغير", north_btn: "اتجاه الشمال", tilt: "ثنائي/ثلاثي الأبعاد",
      style: "تبديل نمط الخريطة", reset: "إعادة ضبط العرض", route: "مسار المشاعر (تخطيطي)",
      hint: "اسحب للتحريك • اسحب بالزر الأيمن للتدوير والإمالة • مرّر للتكبير",
      hintTouch: "اسحب للتحريك • استخدم إصبعين للتكبير والتدوير والإمالة",
      noResults: "لا توجد نتائج", center: "مركز الخريطة", km: "كم", m: "م", aboutTitle: "عن الدليل", ok: "حسنًا",
      styleSat: "صور جوية", styleTer: "تضاريس", noPhoto: "لا تتوفر صورة موثقة بعد", gateNo: "باب",
      notOnMap: "ليس على الخريطة",
      p_verified: "الموقع مطابق على الصور الجوية.",
      p_approx: "الموقع تقريبي: وُضع من الصور الجوية في الجهة التي تذكرها المصادر.",
      p_pending: "الموقع بانتظار التحقق، ولذلك لا يظهر على الخريطة.",
      p_schematic: "موقع تخطيطي: يبيّن جهة الباب في المسجد القديم وترتيبه، وليس موقعًا مساحيًا مؤكدًا.",
      play: "تشغيل", pause: "إيقاف مؤقت", replay: "إعادة من البداية", mute: "كتم الصوت", unmute: "إلغاء الكتم", auto: "تلقائي",
      autoTitle: "تشغيل الشرح الصوتي تلقائيًا عند اختيار موقع",
      listen: "استمع إلى المرشد الصوتي", playing: "يُقرأ الآن…", paused: "متوقف مؤقتًا", ended: "انتهت القراءة", muted: "الصوت مكتوم",
      a_novoice: "لا يوجد صوت عربي على هذا الجهاز، لذلك لن يقرأ المرشد النص العربي بصوت غير عربي. للاستماع: افتح الموقع في متصفح Edge، أو أضف صوتًا عربيًا من إعدادات النظام (ويندوز: الإعدادات ← الوقت واللغة ← الكلام؛ ماك وآيفون: تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات).",
      a_blocked: "منع المتصفح التشغيل التلقائي. اضغط زر التشغيل للاستماع.",
      a_error: "تعذّر تشغيل الصوت على هذا المتصفح.", a_unsupported: "هذا المتصفح لا يدعم تحويل النص إلى كلام.",
      viewToday: "عرض الباب الحالي بهذا الاسم", compare: "قارن بين الأمس واليوم", compareTitle: "المسجد الحرام بين الأمس واليوم",
      compareNote: "اسحب المؤشر للمقارنة. الصورتان من زاويتين مختلفتين، فالمقارنة عامة وليست مطابقة نقطة بنقطة.",
      compareSlider: "مؤشر المقارنة", photoFail: "تعذّر تحميل الصورة",
      tlNote: "تظهر الأبواب الموثق وجودها في الفترة المختارة. الأبواب التي لا يُعرف تاريخ إنشائها تظهر في فترة ما قبل التوسعة السعودية فقط.",
      l_miqatLine: "خط مستقيم إلى الكعبة", l_kaaba: "الكعبة المشرفة", l_markerLine: "المسافة المستقيمة من الكعبة",
      l_verified: "موقع متحقق منه", l_approx: "موقع تقريبي", l_outline: "حدود المسجد القديم (تخطيطية)",
      l_labels: "تظهر أسماء أبواب أكثر عند التكبير",
      kaaba: "الكعبة"
    },
    en: {
      loading: "Loading terrain and aerial imagery…", searchPh: "Search landmarks, miqats, gates…", list: "List", about: "About this guide",
      all: "All", close: "Close",
      s_landmarks: "Makkah Landmarks", s_miqat: "Miqat Locations", s_boundary: "Haram Boundaries", s_gates: "Grand Mosque Gates", s_oldgates: "Historical Gates",
      religious: "Religious", historical: "Historical", cultural: "Cultural",
      prophetic: "Set by the Prophet ﷺ", umar: "Attributed to Umar's era",
      north: "North", east: "East", south: "South", west: "West",
      main: "Main gates", masa: "Mas'a side", other: "Other gates",
      continues: "Name continues", renamed: "Renamed", gone: "Not in today's lists",
      history: "Historical background", significance: "Significance", facts: "Key facts", location: "Geographical location",
      serves: "Pilgrims who enter ihram here", access: "Access & accessibility",
      coords: "Coordinates", distance: "Distance from the Sacred Mosque", distKaaba: "Straight-line distance from the Kaaba",
      sources: "Sources", prev: "Previous", next: "Next", back: "Back to the map",
      zoomIn: "Zoom in", zoomOut: "Zoom out", north_btn: "Reset north", tilt: "2D / 3D",
      style: "Switch map style", reset: "Reset view", route: "Hajj sites sequence (schematic)",
      hint: "Drag to pan • Right-drag to rotate and tilt • Scroll to zoom",
      hintTouch: "Drag to pan • Use two fingers to zoom, rotate and tilt",
      noResults: "No results", center: "Map centre", km: "km", m: "m", aboutTitle: "About this guide", ok: "OK",
      styleSat: "Aerial", styleTer: "Terrain", noPhoto: "No verified photo available yet", gateNo: "Gate",
      notOnMap: "Not on map",
      p_verified: "Position checked against aerial imagery.",
      p_approx: "Approximate position: placed from aerial imagery on the side given by the sources.",
      p_pending: "Position pending verification, so it is not shown on the map.",
      p_schematic: "Schematic position: shows the side and order of the gate in the old mosque, not a surveyed location.",
      play: "Play", pause: "Pause", replay: "Replay from start", mute: "Mute", unmute: "Unmute", auto: "Auto",
      autoTitle: "Read automatically when a place is selected",
      listen: "Listen to the voice guide", playing: "Reading…", paused: "Paused", ended: "Finished", muted: "Muted",
      a_novoice: "This device has no English voice, so the guide won't read English with a voice for another language. To listen, open the site in Edge, or add an English voice in your system settings (Windows: Settings → Time & language → Speech; Mac and iPhone: Accessibility → Spoken Content → Voices).",
      a_blocked: "The browser blocked autoplay. Press play to listen.",
      a_error: "Couldn't play audio in this browser.", a_unsupported: "This browser doesn't support text-to-speech.",
      viewToday: "See today's gate with this name", compare: "Compare then and now", compareTitle: "The Sacred Mosque, then and now",
      compareNote: "Drag the slider to compare. The two photos are taken from different viewpoints, so this is a general comparison, not a point-by-point match.",
      compareSlider: "Comparison slider", photoFail: "Couldn't load the photo",
      tlNote: "Shows the gates documented in the selected period. Gates with no recorded construction date appear only in the 'before the first Saudi expansion' view.",
      l_miqatLine: "Straight line to the Kaaba", l_kaaba: "The Kaaba", l_markerLine: "Straight-line distance from the Kaaba",
      l_verified: "Verified position", l_approx: "Approximate position", l_outline: "Old mosque outline (schematic)",
      l_labels: "More gate names appear as you zoom in",
      kaaba: "Kaaba"
    }
  };

  const ALIASES = {
    haram: "الكعبة الحرم kaaba grand mosque haram sacred", hira: "حراء hiraa hira cave revelation الوحي",
    nour: "حراء النور nur noor light hira mountain", thawr: "ثور thor thaur hijra الهجرة",
    arafat: "عرفه الرحمة rahmah rahma mercy arafah", namirah: "نمره نمرة nimrah namira",
    jinn: "الجن البيعة الحرس jinn bayah haras", taneem: "التنعيم عائشة tanim tan'im aisha ayesha aysha",
    mualla: "المعلاة الحجون mualla maala hajun jannat cemetery", mina: "منى الجمرات الخيف jamarat khayf tents",
    muzdalifah: "مزدلفه المشعر الحرام muzdalifa mashar",
    dhulhulayfah: "ابيار علي الشجره abyar ali madinah zul hulaifa dhu al-hulayfah", juhfah: "رابغ rabigh juhfa",
    qarn: "السيل الكبير قرن الثعالب sayl kabir qarn manazil", yalamlam: "السعديه yalamlam sadiyah sa'diyyah",
    dhatirq: "الضريبه ذات عرق dhat irq dariba", "b-jiranah": "الجعرانه jirana jiranah juranah",
    "b-hudaybiyah": "الشميسي hudaybiya shumaisi", "b-taneem": "عائشه aisha tanim",
    "g-kfahd": "fahad 79", "g-kabdulaziz": "abdul aziz 1", "g-kabdullah": "abdallah 100", "g-umrah": "umra 62", "g-fath": "fath 45", "g-safa": "safa 13 11", "g-ajyad": "ajyad 5"
  };

  /* ---------- Sections ---------- */
  const OLD_BOX = { hw: 80, hh: 100 }; // schematic half-width / half-height in metres
  function offset(lonlat, dxm, dym) {
    const lat = lonlat[1];
    return [lonlat[0] + dxm / (111320 * Math.cos(lat * Math.PI / 180)), lat + dym / 111320];
  }
  // Place historical gates on the schematic outline by side and order.
  (function placeOldGates() {
    const bySide = {};
    window.OLDGATES.forEach(g => (bySide[g.side] = bySide[g.side] || []).push(g));
    const { hw, hh } = OLD_BOX;
    Object.entries(bySide).forEach(([side, list]) => {
      list.sort((a, b) => a.order - b.order);
      list.forEach((g, i) => {
        const t = list.length === 1 ? 0.5 : i / (list.length - 1);
        const s = -0.72 + t * 1.44;
        let dx = 0, dy = 0;
        if (side === "east") { dx = hw; dy = -s * hh; }
        if (side === "south") { dy = -hh; dx = -s * hw; }
        if (side === "west") { dx = -hw; dy = s * hh; }
        if (side === "north") { dy = hh; dx = s * hw; }
        g.coords = offset(KAABA, dx, dy);
        g.view = { zoom: 17.6, pitch: 30, bearing: 0 };
      });
    });
  })();

  const SECTIONS = {
    landmarks: { items: window.LANDMARKS, filters: ["religious", "historical", "cultural"], labelZoom: 14, kaabaRef: false,
      home: { pitch: 44, bearing: -18, maxZoom: 12.2 }, bounds: [[39.45, 21.05], [40.35, 21.75]], minZoom: 9, layers: ["route", "route-glow"],
      icon: l => (l.id === "haram" ? "kaaba" : l.cats[0]), color: l => l.cats[0], distLabel: "distance" },
    miqat: { items: window.MIQAT, filters: null, labelZoom: 0, kaabaRef: true,
      home: { pitch: 30, bearing: 0, maxZoom: 7.6, extra: [KAABA] }, bounds: null, minZoom: 4, layers: ["miqat-lines"],
      icon: () => "miqat", color: l => (l.cats[0] === "umar" ? "historical" : "religious"), distLabel: "distKaaba" },
    boundary: { items: window.BOUNDARY, filters: null, labelZoom: 0, kaabaRef: true,
      home: { pitch: 40, bearing: 0, maxZoom: 11, extra: [KAABA, [39.9, 21.36]] }, bounds: [[39.3, 21.0], [40.4, 21.9]], minZoom: 8, layers: ["bnd-lines"],
      icon: () => "marker", color: l => (l.precision === "verified" ? "religious" : "cultural"), distLabel: "distKaaba" },
    gates: { items: window.GATES, filters: ["main", "masa", "other"], labelZoom: 16.6, kaabaRef: true,
      home: { pitch: 15, bearing: 0, center: [39.8262, 21.4248], zoom: 16.1 }, bounds: [[39.80, 21.40], [39.85, 21.45]], minZoom: 14, layers: [],
      icon: () => "gate", color: l => (l.main ? "religious" : l.cats[0] === "masa" ? "cultural" : "historical"), distLabel: "distKaaba" },
    oldgates: { items: window.OLDGATES, filters: ["continues", "renamed", "gone"], labelZoom: 18.6, kaabaRef: true,
      home: { pitch: 20, bearing: 0, center: KAABA, zoom: 17.6 }, bounds: [[39.80, 21.40], [39.85, 21.45]], minZoom: 15, layers: ["old-outline", "old-outline-fill"],
      icon: () => "arch", color: l => (l.status === "continues" ? "religious" : l.status === "renamed" ? "cultural" : "historical"), distLabel: "distKaaba" }
  };
  const ORDER = ["landmarks", "miqat", "boundary", "gates", "oldgates"];
  const ALL = [];
  ORDER.forEach(sk => SECTIONS[sk].items.forEach(it => { it.section = sk; ALL.push(it); }));
  const byId = Object.fromEntries(ALL.map(i => [i.id, i]));

  /* ---------- State ---------- */
  let lang = store.get("mk-lang", "ar");
  const qs = new URLSearchParams(location.search);
  if (qs.get("lang") === "en" || qs.get("lang") === "ar") lang = qs.get("lang");
  if (lang !== "ar" && lang !== "en") lang = "ar";
  let section = "landmarks";
  let filter = "all";
  let era = "presaudi";
  let activeId = null;
  let styleMode = "satellite";
  const t = k => T[lang][k] ?? k;
  const tx = (item, field) => item[lang][field];

  /* ---------- Helpers ---------- */
  const toRad = d => d * Math.PI / 180;
  function distKm(a, b) {
    const R = 6371, dLat = toRad(b[1] - a[1]), dLon = toRad(b[0] - a[0]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtDist(l) {
    if (!l.coords) return "—";
    if (l.id === "haram") return t("center");
    const d = distKm(KAABA, l.coords);
    if (d < 1) return `≈ ${Math.round(d * 1000 / 10) * 10} ${t("m")}`;
    return `≈ ${d < 10 ? d.toFixed(1) : Math.round(d)} ${t("km")}`;
  }
  function fmtCoords(c) {
    if (!c) return "—";
    const f = (v, p, n) => `${Math.abs(v).toFixed(4)}° ${v >= 0 ? p : n}`;
    return `${f(c[1], "N", "S")}, ${f(c[0], "E", "W")}`;
  }
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(msg, ms = 2600) {
    const el = $("toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, ms);
  }

  /* ---------- Map style ---------- */
  const DEM_TILES = ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"];
  const fc = features => ({ type: "FeatureCollection", features });
  const line = (a, b, props = {}) => ({ type: "Feature", properties: props, geometry: { type: "LineString", coordinates: [a, b] } });
  const LM = Object.fromEntries(window.LANDMARKS.map(l => [l.id, l]));
  const ROUTE = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [LM.haram.coords, [39.8737, 21.4214], LM.mina.coords, LM.muzdalifah.coords, LM.namirah.coords, LM.arafat.coords] } };
  const MIQAT_LINES = fc(window.MIQAT.filter(m => m.coords).map(m => line(m.coords, KAABA, { id: m.id })));
  const BND_LINES = fc(window.BOUNDARY.filter(m => m.coords).map(m => line(KAABA, m.coords, { id: m.id })));
  const { hw, hh } = OLD_BOX;
  const OLD_OUTLINE = { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[offset(KAABA, -hw, -hh), offset(KAABA, hw, -hh), offset(KAABA, hw, hh), offset(KAABA, -hw, hh), offset(KAABA, -hw, -hh)]] } };

  function buildStyle(mode) {
    const sat = mode === "satellite";
    const roadW = (a, b) => ["interpolate", ["exponential", 1.6], ["zoom"], 10, a, 18, b];
    const vis = id => (SECTIONS[section].layers.includes(id) ? "visible" : "none");
    const layers = [{ id: "bg", type: "background", paint: { "background-color": sat ? "#5b4a37" : "#eadcc1" } }];
    if (sat) {
      layers.push({ id: "imagery", type: "raster", source: "imagery", paint: { "raster-saturation": -0.12, "raster-contrast": 0.06, "raster-brightness-max": 0.96, "raster-fade-duration": 200 } });
    } else {
      layers.push(
        { id: "landcover", type: "fill", source: "omt", "source-layer": "landcover", paint: { "fill-color": "#e2d0b0", "fill-opacity": 0.5 } },
        { id: "landuse", type: "fill", source: "omt", "source-layer": "landuse", filter: ["in", ["get", "class"], ["literal", ["residential", "commercial", "retail", "industrial"]]], paint: { "fill-color": "#e6d6b9", "fill-opacity": 0.8 } },
        { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": "#b9bf8f", "fill-opacity": 0.45 } },
        { id: "hillshade", type: "hillshade", source: "hillshade", paint: { "hillshade-shadow-color": "#5d4530", "hillshade-highlight-color": "#fff8ea", "hillshade-accent-color": "#8e7150", "hillshade-exaggeration": 0.6, "hillshade-illumination-direction": 315 } },
        { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": "#a9bba6" } }
      );
    }
    layers.push(
      { id: "road-casing", type: "line", source: "omt", "source-layer": "transportation", minzoom: sat ? 13 : 9,
        filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#c8ad86", "line-width": roadW(1.6, 16), "line-opacity": sat ? 0 : 1 } },
      { id: "road", type: "line", source: "omt", "source-layer": "transportation", minzoom: sat ? 13 : 7,
        filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": sat ? "rgba(255,244,220,.55)" : ["match", ["get", "class"], ["motorway", "trunk"], "#fbf3e2", "#fffaf0"],
          "line-width": ["interpolate", ["exponential", 1.6], ["zoom"],
            10, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 1, ["secondary", "tertiary"], 0.6, 0.2],
            18, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 11, ["secondary", "tertiary"], 8, 4]],
          "line-opacity": sat ? ["interpolate", ["linear"], ["zoom"], 13, 0, 15, 0.7] : 1
        } },
      { id: "old-outline-fill", type: "fill", source: "oldOutline", layout: { visibility: vis("old-outline-fill") }, paint: { "fill-color": "#f6efe2", "fill-opacity": 0.12 } },
      { id: "old-outline", type: "line", source: "oldOutline", layout: { visibility: vis("old-outline"), "line-join": "round" }, paint: { "line-color": "#f6efe2", "line-width": 2.5, "line-dasharray": [2, 1.5], "line-opacity": 0.9 } },
      { id: "route-glow", type: "line", source: "route", layout: { visibility: vis("route-glow"), "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#fff2d6", "line-width": ["interpolate", ["linear"], ["zoom"], 10, 5, 15, 10], "line-opacity": 0.35, "line-blur": 3 } },
      { id: "route", type: "line", source: "route", layout: { visibility: vis("route"), "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#c39a4e", "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2, 15, 4], "line-dasharray": [2, 1.6] } },
      { id: "miqat-lines", type: "line", source: "miqatLines", layout: { visibility: vis("miqat-lines"), "line-cap": "round" },
        paint: { "line-color": "#c39a4e", "line-width": 2, "line-dasharray": [2, 2], "line-opacity": 0.9 } },
      { id: "bnd-lines", type: "line", source: "bndLines", layout: { visibility: vis("bnd-lines"), "line-cap": "round" },
        paint: { "line-color": "#f6efe2", "line-width": 1.8, "line-dasharray": [1, 2], "line-opacity": 0.85 } },
      { id: "buildings", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 13,
        paint: {
          "fill-extrusion-color": ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, "#efe4cf", 20, "#e0caa4", 60, "#c9a77c", 200, "#a98258", 450, "#8a6a4a"],
          "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, ["coalesce", ["get", "render_height"], 6]],
          "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
          "fill-extrusion-opacity": sat ? 0.86 : 0.95,
          "fill-extrusion-vertical-gradient": true
        } }
    );
    return {
      version: 8,
      sources: {
        imagery: { type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, maxzoom: 19, attribution: "Imagery © Esri, Maxar, Earthstar Geographics" },
        dem: { type: "raster-dem", tiles: DEM_TILES, encoding: "terrarium", tileSize: 256, maxzoom: 15, attribution: "Terrain: AWS Terrain Tiles (Mapzen, SRTM)" },
        hillshade: { type: "raster-dem", tiles: DEM_TILES, encoding: "terrarium", tileSize: 256, maxzoom: 15 },
        omt: { type: "vector", url: "https://tiles.openfreemap.org/planet", attribution: "<a href=\"https://openfreemap.org\" target=\"_blank\">OpenFreeMap</a> © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\">OpenStreetMap</a> contributors" },
        route: { type: "geojson", data: ROUTE },
        miqatLines: { type: "geojson", data: MIQAT_LINES },
        bndLines: { type: "geojson", data: BND_LINES },
        oldOutline: { type: "geojson", data: OLD_OUTLINE }
      },
      terrain: { source: "dem", exaggeration: 1.2 },
      sky: { "sky-color": "#cdb791", "sky-horizon-blend": 0.7, "horizon-color": "#efe1c4", "horizon-fog-blend": 0.75, "fog-color": sat ? "#d9c7a5" : "#eadcc1", "fog-ground-blend": 0.35, "atmosphere-blend": 0.6 },
      layers
    };
  }

  /* ---------- Map ---------- */
  const map = new maplibregl.Map({
    container: "map", style: buildStyle(styleMode),
    center: [39.875, 21.41], zoom: 10.6, pitch: 20, bearing: 0,
    maxPitch: 78, minZoom: 4, maxZoom: 19.2,
    attributionControl: { compact: true }, antialias: true, fadeDuration: 200
  });
  map.touchZoomRotate.enableRotation();
  map.on("error", e => console.warn("Map error:", e && e.error && e.error.message));

  function homeCamera(sk = section) {
    const S = SECTIONS[sk], H = S.home;
    if (H.center) return { center: H.center, zoom: H.zoom - (isMobile() ? 0.6 : 0), pitch: H.pitch, bearing: H.bearing };
    const pts = S.items.filter(i => i.coords).map(i => i.coords).concat(H.extra || []);
    const b = pts.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0]));
    const pad = isMobile() ? { top: 230, bottom: 110, left: 30, right: 30 } : { top: 200, bottom: 120, left: 110, right: 110 };
    const cam = map.cameraForBounds(b, { padding: pad, bearing: H.bearing }) || { center: b.getCenter(), zoom: 10 };
    return { center: cam.center, zoom: Math.min(cam.zoom, H.maxZoom), pitch: H.pitch, bearing: H.bearing };
  }
  function applyConstraints() {
    const S = SECTIONS[section];
    map.setMinZoom(S.minZoom);
    map.setMaxBounds(S.bounds || null);
  }
  function resetView() {
    closePanel(false);
    map.stop(); map.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
    map.flyTo({ ...homeCamera(), duration: reduceMotion ? 0 : 2000, essential: true });
  }

  /* ---------- Markers ---------- */
  const ICONS = {
    religious: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c.6 1.6 2.3 2.4 2.3 4.2 0 1-.7 1.8-1.6 2.1h4.8v1.6c0 .5-.4.9-.9.9H17v8.7h-3.3v-3.3a1.7 1.7 0 0 0-3.4 0v3.3H7v-8.7h-.6a.9.9 0 0 1-.9-.9V9.3h4.8a2.2 2.2 0 0 1-1.6-2.1C8.7 5.4 11.4 4.6 12 3z"/></svg>',
    historical: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 9.2 8.8l3.2 5.1 2.2-3.2 6.4 9.8H3z"/><circle cx="16.5" cy="5.5" r="2"/></svg>',
    cultural: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.4 4.2L19 5l-1.2 4.6L22 12l-4.2 2.4L19 19l-4.6-1.2L12 22l-2.4-4.2L5 19l1.2-4.6L2 12l4.2-2.4L5 5l4.6 1.2z"/></svg>',
    kaaba: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 7.5 12 4l8 3.5v10L12 21l-8-3.5z" opacity=".95"/><path d="M4 9.6 12 13l8-3.4v1.5L12 14.5 4 11.1z" fill="#c39a4e"/></svg>',
    miqat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c.6 1.6 2.3 2.4 2.3 4.2 0 1-.7 1.8-1.6 2.1h4.8v1.6c0 .5-.4.9-.9.9H17v8.7h-3.3v-3.3a1.7 1.7 0 0 0-3.4 0v3.3H7v-8.7h-.6a.9.9 0 0 1-.9-.9V9.3h4.8a2.2 2.2 0 0 1-1.6-2.1C8.7 5.4 11.4 4.6 12 3z"/></svg>',
    marker: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 3h4l1 3v15H9V6z"/><path d="M7 21h10v1.5H7z"/></svg>',
    gate: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 21V10a7 7 0 0 1 14 0v11h-3.5v-9a3.5 3.5 0 0 0-7 0v9z"/></svg>',
    arch: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 21V11a8 8 0 0 1 16 0v10h-3v-9a5 5 0 0 0-10 0v9z" opacity=".9"/><path d="M3 21h18v1.5H3z"/></svg>'
  };
  const COLORS = { religious: "#5f6b3a", historical: "#9a5b34", cultural: "#c39a4e" };
  let markers = {};
  let kaabaMarker = null;

  function makePin(item, S) {
    const el = document.createElement("div");
    const colorKey = S.color(item);
    el.className = "pin" + (item.id === "haram" || item.main ? " major" : "");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.dataset.id = item.id;
    const inner = item.number ? `<span class="pin-num">${esc(item.number)}</span>` : `<span class="pin-icon">${ICONS[S.icon(item)]}</span>`;
    el.innerHTML = `<div class="pin-body"><svg viewBox="0 0 34 44" aria-hidden="true"><path d="M17 43s14-14.6 14-26A14 14 0 0 0 3 17c0 11.4 14 26 14 26z" fill="${COLORS[colorKey]}" stroke="#f6efe2" stroke-width="2"/></svg>${inner}</div><span class="pin-label"></span>`;
    el.addEventListener("click", e => { e.stopPropagation(); select(item.id); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(item.id); } });
    el.addEventListener("mouseenter", () => setHover(item.id, true));
    el.addEventListener("mouseleave", () => setHover(item.id, false));
    return el;
  }
  function buildMarkers() {
    Object.values(markers).forEach(m => m.marker.remove());
    markers = {};
    const S = SECTIONS[section];
    S.items.filter(i => i.coords).forEach(item => {
      const el = makePin(item, S);
      markers[item.id] = { el, item, marker: new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat(item.coords).addTo(map) };
    });
    if (kaabaMarker) { kaabaMarker.remove(); kaabaMarker = null; }
    if (S.kaabaRef) {
      const el = document.createElement("div");
      el.className = "pin kaaba-ref show-label";
      el.innerHTML = `<div class="pin-body"></div><span class="pin-label">${esc(t("kaaba"))}</span>`;
      el.setAttribute("aria-hidden", "true");
      kaabaMarker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(KAABA).addTo(map);
    }
    applyLabelsText();
    applyFilter();
    scheduleLabels();
  }
  function applyLabelsText() {
    Object.values(markers).forEach(({ el, item }) => {
      const name = tx(item, "name");
      el.querySelector(".pin-label").textContent = item.number ? `${name} · ${item.number}` : name;
      el.setAttribute("aria-label", item.number ? `${name}, ${t("gateNo")} ${item.number}` : name);
    });
    if (kaabaMarker) kaabaMarker.getElement().querySelector(".pin-label").textContent = t("kaaba");
  }
  function setHover(id, on) {
    const m = markers[id]; if (m) m.el.classList.toggle("hover", on);
    document.querySelectorAll(`#listItems button[data-id="${CSS.escape(id)}"]`).forEach(b => b.classList.toggle("on", on || id === activeId));
  }

  /* Labels: shown by zoom tier, then thinned so they never overlap (active and main items win). */
  let labelTimer = null;
  function scheduleLabels() { clearTimeout(labelTimer); labelTimer = setTimeout(layoutLabels, 60); }
  function layoutLabels() {
    const S = SECTIONS[section];
    const z = map.getZoom();
    const placed = [];
    const entries = Object.values(markers).filter(m => !m.el.classList.contains("filtered"));
    const prio = m => (m.item.id === activeId ? 0 : m.item.main || m.item.id === "haram" ? 1 : m.item.precision === "verified" ? 2 : 3);
    entries.sort((a, b) => prio(a) - prio(b));
    const pins = entries.map(m => { const p = map.project(m.item.coords), ph = m.el.offsetHeight || 44; return { id: m.item.id, x1: p.x - 16, x2: p.x + 16, y1: p.y - ph, y2: p.y }; });
    entries.forEach(m => {
      const minZ = m.item.main ? S.labelZoom - 0.6 : S.labelZoom;
      let show = m.item.id === activeId || z >= minZ;
      if (show) {
        const p = map.project(m.item.coords);
        const text = m.el.querySelector(".pin-label").textContent;
        const w = text.length * 7.2 + 24, h = 26, ph = m.el.offsetHeight || 44;
        const r = { x1: p.x - w / 2, x2: p.x + w / 2, y1: p.y - ph - h - 6, y2: p.y - ph - 6 };
        const ov = q => r.x1 < q.x2 && r.x2 > q.x1 && r.y1 < q.y2 && r.y2 > q.y1;
        const hit = placed.some(ov) || pins.some(q => q.id !== m.item.id && ov(q));
        if (hit && m.item.id !== activeId) show = false; else placed.push(r);
      }
      m.el.classList.toggle("show-label", show);
    });
  }
  map.on("zoomend", scheduleLabels);
  map.on("moveend", scheduleLabels);
  map.on("rotateend", scheduleLabels);

  /* ---------- Filters, legend, info card, timeline ---------- */
  function renderFilters() {
    const S = SECTIONS[section];
    const box = $("filters");
    if (!S.filters) { box.innerHTML = ""; return; }
    const count = k => (k === "all" ? S.items.length : S.items.filter(i => i.cats.includes(k)).length);
    box.innerHTML = ["all", ...S.filters].map(k => {
      const dotKey = k === "all" ? "" : S.color({ cats: [k], main: k === "main", status: k, id: "" });
      return `<button type="button" class="chip${filter === k ? " active" : ""}" data-filter="${k}" aria-pressed="${filter === k}">${dotKey ? `<i class="dot ${dotKey}"></i>` : ""}<span>${esc(t(k))}</span><em>${count(k)}</em></button>`;
    }).join("");
    box.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => { filter = c.dataset.filter; renderFilters(); applyFilter(); }));
  }
  function inEra(g) {
    const order = OLDGATE_ERAS.map(e => e.id);
    if (era === "today") return g.status === "continues";
    if (g.built) return order.indexOf(g.built) <= order.indexOf(era);
    return era === "presaudi";
  }
  function applyFilter() {
    Object.values(markers).forEach(({ el, item }) => {
      const hide = filter !== "all" && !item.cats.includes(filter) && item.id !== activeId;
      el.classList.toggle("filtered", hide);
      el.classList.toggle("dim", section === "oldgates" && !inEra(item) && item.id !== activeId);
    });
    renderList();
    scheduleLabels();
  }
  function renderLegend() {
    const L = { landmarks: [["dot religious", "religious"], ["dot historical", "historical"], ["dot cultural", "cultural"], ["k-line", "route"]],
      miqat: [["dot religious", "prophetic"], ["dot historical", "umar"], ["k-line", "l_miqatLine"]],
      boundary: [["dot religious", "l_verified"], ["dot cultural", "l_approx"], ["k-line", "l_markerLine"]],
      gates: [["dot religious", "main"], ["dot cultural", "masa"], ["dot historical", "other"], ["", "l_labels"]],
      oldgates: [["dot religious", "continues"], ["dot cultural", "renamed"], ["dot historical", "gone"], ["k-sq", "l_outline"]] }[section];
    $("legend").innerHTML = L.map(([cls, k]) => `<span>${cls ? `<i class="${cls}"></i>` : ""}<span>${esc(t(k))}</span></span>`).join("");
  }
  function renderInfoCard() {
    const card = $("infoCard");
    if (section === "boundary") {
      const I = window.BOUNDARY_INTRO[lang];
      $("infoTitle").textContent = I.title;
      $("infoBody").innerHTML = I.body.map(p => `<p>${esc(p)}</p>`).join("");
      card.hidden = false;
    } else if (section === "oldgates") {
      $("infoTitle").textContent = t("s_oldgates");
      $("infoBody").innerHTML = `<p>${esc(window.OLDGATES_INTRO[lang])}</p><button type="button" class="nav-btn primary" id="openCompare">${esc(t("compare"))}</button>`;
      $("openCompare").addEventListener("click", openCompare);
      card.hidden = false;
    } else card.hidden = true;
    if (isMobile() && !card.dataset.touched) card.classList.add("collapsed");
    $("infoToggle").setAttribute("aria-expanded", !card.classList.contains("collapsed"));
  }
  $("infoToggle").addEventListener("click", () => {
    const c = $("infoCard"); c.dataset.touched = "1";
    c.classList.toggle("collapsed");
    $("infoToggle").setAttribute("aria-expanded", !c.classList.contains("collapsed"));
  });
  function renderTimeline() {
    const show = section === "oldgates";
    $("timeline").hidden = !show;
    document.body.classList.toggle("has-timeline", show);
    if (!show) return;
    $("tlTrack").innerHTML = OLDGATE_ERAS.map(e => `<button type="button" class="tl-step" data-era="${e.id}" aria-pressed="${e.id === era}"><b>${esc(e[lang])}</b><small>${esc(e.date[lang])}</small></button>`).join("");
    $("tlTrack").querySelectorAll(".tl-step").forEach(b => b.addEventListener("click", () => { era = b.dataset.era; renderTimeline(); applyFilter(); }));
    $("tlNote").textContent = t("tlNote");
  }

  /* ---------- List ---------- */
  function sortedItems() {
    const S = SECTIONS[section];
    const items = [...S.items];
    if (section === "landmarks" || section === "miqat" || section === "boundary")
      items.sort((a, b) => (a.coords ? distKm(KAABA, a.coords) : 1e9) - (b.coords ? distKm(KAABA, b.coords) : 1e9));
    if (section === "gates") items.sort((a, b) => (+a.number || 999) - (+b.number || 999));
    return items;
  }
  function renderList() {
    const other = lang === "ar" ? "en" : "ar";
    $("listTitle").textContent = t("s_" + section);
    $("listItems").innerHTML = sortedItems().map(l => {
      const dim = (filter !== "all" && !l.cats.includes(filter)) || (section === "oldgates" && !inEra(l));
      const badge = l.number ? `<span class="l-badge">${esc(t("gateNo"))} ${esc(l.number)}</span>` : !l.coords ? `<span class="l-badge">${esc(t("notOnMap"))}</span>` : "";
      const right = section === "oldgates" ? esc(t(l.side)) : esc(fmtDist(l));
      return `<li class="${dim ? "dim" : ""}"><button type="button" data-id="${esc(l.id)}" class="${l.id === activeId ? "on" : ""}">
        <i class="dot ${SECTIONS[section].color(l)}"></i>
        <span><span class="l-name">${esc(l[lang].name)}</span>${badge}<span class="l-sub">${esc(l[other].name)}</span></span>
        <span class="l-dist">${right}</span></button></li>`;
    }).join("");
    $("listItems").querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => { select(b.dataset.id); if (isMobile()) toggleList(false); });
      b.addEventListener("mouseenter", () => setHover(b.dataset.id, true));
      b.addEventListener("mouseleave", () => setHover(b.dataset.id, false));
    });
  }
  function toggleList(force) {
    const open = force ?? $("list").hidden;
    $("list").hidden = !open;
    $("listToggle").setAttribute("aria-expanded", open);
  }
  $("listToggle").addEventListener("click", () => toggleList());
  $("listClose").addEventListener("click", () => toggleList(false));

  /* ---------- Search (all sections) ---------- */
  const norm = s => String(s).toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/['`ʿʾ’-]/g, "").replace(/\s+/g, " ").trim();
  const index = ALL.map(l => ({ id: l.id, text: norm([l.ar.name, l.en.name, l.ar.alt, l.en.alt, l.ar.tagline, l.en.tagline, l.number ? "باب " + l.number + " gate " + l.number : "", ALIASES[l.id] || ""].join(" ")) }));
  let results = [], cursor = -1;
  function runSearch() {
    const q = norm($("search").value);
    const box = $("searchResults");
    if (!q) { box.hidden = true; $("search").setAttribute("aria-expanded", "false"); results = []; return; }
    const qNoAl = q.replace(/^ال/, "");
    results = index.filter(i => i.text.includes(q) || (qNoAl.length > 1 && i.text.includes(qNoAl))).map(i => byId[i.id]);
    results.sort((a, b) => (a.section === section ? 0 : 1) - (b.section === section ? 0 : 1));
    results = results.slice(0, 12);
    cursor = results.length ? 0 : -1;
    box.innerHTML = results.length
      ? results.map((l, i) => `<li role="option" data-id="${esc(l.id)}" aria-selected="${i === cursor}"><i class="dot ${SECTIONS[l.section].color(l)}"></i><span>${esc(l[lang].name)}${l.number ? ` <b>${esc(l.number)}</b>` : ""}</span><span class="r-sec">${esc(t("s_" + l.section))}</span></li>`).join("")
      : `<li class="empty">${esc(t("noResults"))}</li>`;
    box.hidden = false;
    $("search").setAttribute("aria-expanded", "true");
    box.querySelectorAll("li[data-id]").forEach(li => {
      li.addEventListener("mousedown", e => { e.preventDefault(); pick(li.dataset.id); });
      li.addEventListener("mouseenter", () => setHover(li.dataset.id, true));
      li.addEventListener("mouseleave", () => setHover(li.dataset.id, false));
    });
  }
  function pick(id) { $("search").value = ""; runSearch(); $("search").blur(); select(id); }
  $("search").addEventListener("input", runSearch);
  $("search").addEventListener("keydown", e => {
    const items = [...$("searchResults").querySelectorAll("li[data-id]")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!items.length) return;
      e.preventDefault();
      cursor = (cursor + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((li, i) => li.setAttribute("aria-selected", i === cursor));
    } else if (e.key === "Enter") { e.preventDefault(); if (results[cursor]) pick(results[cursor].id); }
    else if (e.key === "Escape") { $("search").value = ""; runSearch(); $("search").blur(); }
  });
  $("search").addEventListener("blur", () => setTimeout(() => { $("searchResults").hidden = true; }, 120));
  $("search").addEventListener("focus", () => { if ($("search").value) runSearch(); });

  /* ---------- Voice guide ---------- */
  const narrator = new Narrator(updateAudioUI);
  function narrationText(item) {
    const c = item[lang];
    const parts = [c.name + (item.number ? (lang === "ar" ? `، رقم ${item.number}.` : `, number ${item.number}.`) : ".")];
    if (c.tagline) parts.push(c.tagline + ".");
    [["history"], ["significance"], ["serves"], ["access"]].forEach(([k]) => { if (c[k]) parts.push(`${t(k)}. ${c[k]}`); });
    // Key facts are read too, minus citations ("per Saudipedia"), bracketed asides and the gate number already said.
    const cleanFact = f => f.replace(/\s*\([^)]*\)/g, "").replace(/[،,]?\s*(بحسب|حسب|وفق|per|according to)\s+[^،,.;]+/gi, "").replace(/[.،]\s*$/, "").trim();
    const facts = (c.facts || []).filter(f => !(item.number && /رقم الباب|Gate number/i.test(f))).map(cleanFact).filter(f => f.length > 2);
    if (facts.length) parts.push(`${t("facts")}. ` + facts.join(". ") + ".");
    if (c.location) parts.push(`${t("location")}. ${c.location}`);
    if (item.section === "miqat" && item.coords && item.precision === "verified") parts.push(`${t("distKaaba")}: ${fmtDist(item)}.`);
    return parts.join(" ");
  }
  function updateAudioUI(n) {
    const box = $("audio");
    box.classList.toggle("playing", n.state === "playing");
    box.classList.toggle("muted", n.muted);
    const pct = Math.round(n.progress() * 100);
    $("aFill").style.width = pct + "%";
    $("aBar").setAttribute("aria-valuenow", pct);
    const status = n.muted ? t("muted") : n.state === "playing" ? t("playing") : n.state === "paused" ? t("paused") : n.state === "ended" ? t("ended") : t("listen");
    $("aStatus").textContent = status;
    $("aPlay").title = n.state === "playing" ? t("pause") : t("play");
    $("aPlay").setAttribute("aria-label", $("aPlay").title);
    $("aMute").title = n.muted ? t("unmute") : t("mute");
    $("aMute").setAttribute("aria-label", $("aMute").title);
    $("aMute").setAttribute("aria-pressed", n.muted);
    $("aAuto").checked = n.auto;
    $("aVoice").textContent = n.engine === "browser" ? n.voiceName() : "";
    const msg = !n.supported ? t("a_unsupported") : n.state === "error" ? t("a_" + (n.message || "error")) : "";
    $("aMsg").textContent = msg; $("aMsg").hidden = !msg;
  }
  $("aPlay").addEventListener("click", () => narrator.toggle());
  $("aReplay").addEventListener("click", () => narrator.replay());
  $("aMute").addEventListener("click", () => narrator.setMuted(!narrator.muted));
  $("aAuto").addEventListener("change", e => narrator.setAuto(e.target.checked));

  /* ---------- Panel ---------- */
  function panelPadding() {
    if (isMobile()) return { top: 170, bottom: Math.round($("panel").offsetHeight || window.innerHeight * 0.64), left: 20, right: 20 };
    const w = $("panel").offsetWidth + 28;
    return lang === "ar" ? { top: 160, bottom: 60, left: w, right: 80 } : { top: 160, bottom: 60, left: 80, right: w };
  }
  function fillPanel(item) {
    const c = item[lang], other = item[lang === "ar" ? "en" : "ar"];
    const img = $("pPhoto");
    img.classList.remove("loaded");
    if (item.photo) {
      img.hidden = false; $("pNoPhoto").hidden = true;
      img.onload = () => img.classList.add("loaded");
      img.onerror = () => { img.hidden = true; $("pNoPhoto").hidden = false; $("pCredit").hidden = true; };
      img.src = item.photo.src; img.alt = c.name;
      $("pCredit").textContent = "📷 " + item.photo.credit; $("pCredit").href = item.photo.page; $("pCredit").hidden = false;
    } else {
      img.hidden = true; img.removeAttribute("src"); $("pNoPhoto").hidden = false; $("pCredit").hidden = true;
    }
    $("pNumber").hidden = !item.number;
    $("pNumber").innerHTML = item.number ? `<span><small>${esc(t("gateNo"))}</small>${esc(item.number)}</span>` : "";
    const S = SECTIONS[item.section];
    $("pTags").innerHTML = [`<span class="tag">${esc(t("s_" + item.section))}</span>`]
      .concat(item.cats.map(k => `<span class="tag"><i class="dot ${S.color({ ...item, cats: [k] })}"></i>${esc(t(k))}</span>`)).join("");
    $("pName").textContent = c.name;
    $("pAlt").textContent = [other.name, c.alt].filter(Boolean).join(" · ");
    $("pTagline").textContent = c.tagline || "";
    $("pTagline").hidden = !c.tagline;
    const prec = item.precision && item.section !== "landmarks" ? item.precision : "";
    $("pPrecision").className = "precision " + prec;
    $("pPrecision").textContent = prec ? t("p_" + prec) : "";
    $("pSections").innerHTML = ["history", "significance", "serves", "access"].filter(k => c[k])
      .map(k => `<section><h3>${esc(t(k))}</h3><p>${esc(c[k])}</p></section>`).join("")
      + (c.facts && c.facts.length ? `<section><h3>${esc(t("facts"))}</h3><ul class="facts">${c.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul></section>` : "");
    $("pLocation").textContent = c.location || "";
    $("pCoords").textContent = fmtCoords(item.section === "oldgates" ? null : item.coords);
    $("pDistLabel").textContent = t(S.distLabel);
    $("pDist").textContent = item.section === "oldgates" ? "—" : fmtDist(item);
    $("pLink").innerHTML = item.link && byId[item.link] ? `<button type="button" class="nav-btn link-btn" id="todayLink">${esc(t("viewToday"))}: ${esc(byId[item.link][lang].name)}</button>` : "";
    if (item.link && byId[item.link]) $("todayLink").addEventListener("click", () => select(item.link));
    $("pSources").innerHTML = item.sources.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
    $("panel").querySelector(".panel-body").scrollTop = 0;
  }
  function select(id, opts = {}) {
    const item = byId[id]; if (!item) return;
    if (item.section !== section) switchSection(item.section, { keepCamera: true });
    if (activeId && markers[activeId]) markers[activeId].el.classList.remove("active");
    activeId = id;
    if (markers[id]) { markers[id].el.classList.add("active"); markers[id].el.classList.remove("filtered", "dim"); }
    fillPanel(item);
    $("panel").hidden = false;
    document.body.classList.add("panel-open");
    applyFilter();
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    if (item.coords) {
      const v = item.view;
      map.flyTo({ center: item.coords, zoom: v.zoom, pitch: v.pitch, bearing: v.bearing, padding: panelPadding(),
        duration: reduceMotion || opts.instant ? 0 : (item.section === "miqat" ? 3600 : 2600), curve: 1.6, essential: true });
    } else {
      toast(t("p_pending"));
    }
    narrator.load(narrationText(item), lang, { autoplay: !opts.noAudio, id: item.id });
    if (!opts.keepFocus && !isMobile()) setTimeout(() => $("aPlay").focus({ preventScroll: true }), 60);
  }
  function closePanel(fly = true) {
    narrator.stop();
    if (!activeId && $("panel").hidden) return;
    const prev = activeId;
    $("panel").hidden = true;
    document.body.classList.remove("panel-open");
    if (prev && markers[prev]) markers[prev].el.classList.remove("active");
    activeId = null;
    applyFilter();
    try { history.replaceState(null, "", location.pathname + location.search + "#s-" + section); } catch (e) {}
    if (fly) map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, zoom: Math.max(map.getZoom() - 1, SECTIONS[section].minZoom + 1), pitch: Math.min(map.getPitch(), 58), duration: reduceMotion ? 0 : 1100 });
    if (prev && markers[prev]) markers[prev].el.focus({ preventScroll: true });
  }
  function step(dir) {
    let list = sortedItems().filter(l => (filter === "all" || l.cats.includes(filter)));
    if (!list.length) list = sortedItems();
    let i = list.findIndex(l => l.id === activeId);
    i = (i + dir + list.length) % list.length;
    select(list[i].id, { keepFocus: true });
  }
  $("panelClose").addEventListener("click", () => closePanel());
  $("backBtn").addEventListener("click", () => closePanel());
  $("prevBtn").addEventListener("click", () => step(-1));
  $("nextBtn").addEventListener("click", () => step(1));

  /* ---------- Section switching ---------- */
  function switchSection(sk, opts = {}) {
    if (!SECTIONS[sk]) return;
    const changed = sk !== section;
    if (changed && !opts.keepCamera) closePanel(false);
    if (changed) { narrator.stop(); activeId = null; $("panel").hidden = true; document.body.classList.remove("panel-open"); }
    section = sk; filter = "all";
    document.querySelectorAll("#sections .tab").forEach(b => b.setAttribute("aria-current", b.dataset.section === sk));
    ["route", "route-glow", "miqat-lines", "bnd-lines", "old-outline", "old-outline-fill"].forEach(id => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", SECTIONS[sk].layers.includes(id) ? "visible" : "none");
    });
    applyConstraints();
    buildMarkers();
    renderFilters(); renderLegend(); renderInfoCard(); renderTimeline(); renderList();
    store.set("mk-section", sk);
    if (!opts.keepCamera) {
      try { history.replaceState(null, "", location.pathname + location.search + "#s-" + sk); } catch (e) {}
      map.stop(); map.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
      map.flyTo({ ...homeCamera(sk), padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: reduceMotion || opts.instant ? 0 : 2600, curve: 1.4, essential: true });
    }
  }
  document.querySelectorAll("#sections .tab").forEach(b => b.addEventListener("click", () => switchSection(b.dataset.section)));

  /* ---------- Controls ---------- */
  $("zoomIn").addEventListener("click", () => map.zoomIn({ duration: 400 }));
  $("zoomOut").addEventListener("click", () => map.zoomOut({ duration: 400 }));
  $("compass").addEventListener("click", () => map.easeTo({ bearing: 0, duration: 700 }));
  $("tilt").addEventListener("click", () => map.easeTo({ pitch: map.getPitch() > 5 ? 0 : 60, duration: 900 }));
  $("resetBtn").addEventListener("click", resetView);
  $("brandLink").addEventListener("click", e => { e.preventDefault(); switchSection("landmarks"); });
  $("styleBtn").addEventListener("click", () => {
    styleMode = styleMode === "satellite" ? "terrain" : "satellite";
    map.setStyle(buildStyle(styleMode), { diff: false });
    $("styleBtn").classList.toggle("on", styleMode === "terrain");
    store.set("mk-style", styleMode);
  });
  function syncControls() {
    $("compassIcon").style.transform = `rotate(${-map.getBearing()}deg)`;
    $("tiltLabel").textContent = map.getPitch() > 5 ? "2D" : "3D";
  }
  map.on("rotate", syncControls);
  map.on("pitch", syncControls);

  /* ---------- About ---------- */
  const ABOUT = {
    ar: `<p>دليل رقمي تفاعلي لمكة المكرمة والمسجد الحرام في خمسة أقسام: المعالم، والمواقيت، وحدود الحرم، وأبواب الحرم الحالية، وأبواب الحرم القديمة، مع مرشد صوتي يقرأ المعلومات المعروضة.</p>
      <p><b>الدقة</b></p><ul><li>كل موقع مُعلَّم بدرجة دقته: متحقق منه، أو تقريبي، أو تخطيطي، أو بانتظار التحقق.</li><li>أرقام الأبواب من الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي كما نشرتها سعودي جازيت (2025)، ومن دليل الرئاسة لعام 1430هـ.</li><li>لا يُرسم خط لحدود الحرم لعدم توفر بيانات مساحية مفتوحة يمكن التحقق منها.</li></ul>
      <p><b>المرشد الصوتي</b></p><ul><li>يستخدم أصوات المتصفح والنظام (Web Speech)، ويفضل الأصوات الطبيعية المتاحة. ويمكن ربطه بخدمة صوت عصبي عبر خادم يحفظ المفتاح السري.</li></ul>
      <p><b>البيانات</b></p><ul><li>التضاريس: AWS Terrain Tiles. الصور الجوية: Esri World Imagery. المباني والطرق: OpenStreetMap عبر OpenFreeMap. الصور: Wikimedia Commons.</li></ul>
      <p><b>مراجع رسمية</b></p><ul><li><a href="https://alharamain.gov.sa/" target="_blank" rel="noopener">الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي</a></li><li><a href="https://www.rcmc.gov.sa/e-services/interactive-geospatial-maps-of-makkah" target="_blank" rel="noopener">الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة: الخرائط الجيومكانية</a></li></ul>`,
    en: `<p>An interactive digital guide to Makkah and the Sacred Mosque in five sections: Landmarks, Miqat Locations, Haram Boundaries, current Gates and Historical Gates, with a voice guide that reads the information shown.</p>
      <p><b>Accuracy</b></p><ul><li>Every position is labelled with its precision: verified, approximate, schematic or pending verification.</li><li>Gate numbers come from the General Authority for the Care of the Two Holy Mosques as reported by Saudi Gazette (2025), and from the Presidency's 1430 AH guide.</li><li>No Haram boundary line is drawn, because no open, verifiable survey of it was available.</li></ul>
      <p><b>Voice guide</b></p><ul><li>Uses the browser and system voices (Web Speech), preferring natural voices where installed. It can be connected to a neural voice service through a server that keeps the secret key.</li></ul>
      <p><b>Data</b></p><ul><li>Terrain: AWS Terrain Tiles. Imagery: Esri World Imagery. Buildings and roads: OpenStreetMap via OpenFreeMap. Photos: Wikimedia Commons.</li></ul>
      <p><b>Official references</b></p><ul><li><a href="https://alharamain.gov.sa/" target="_blank" rel="noopener">General Authority for the Care of the Two Holy Mosques</a></li><li><a href="https://www.rcmc.gov.sa/e-services/interactive-geospatial-maps-of-makkah" target="_blank" rel="noopener">Royal Commission for Makkah City and Holy Sites: geospatial maps</a></li></ul>`
  };
  $("aboutBtn").addEventListener("click", () => {
    $("aboutBody").innerHTML = ABOUT[lang];
    const d = $("about"); if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  });

  /* ---------- Compare ---------- */
  function openCompare() {
    const C = window.OLDGATES_COMPARE;
    const thenImg = $("cmpThen"), nowImg = $("cmpNow");
    thenImg.src = C.then.src; nowImg.src = C.now.src;
    thenImg.alt = C.then[lang]; nowImg.alt = C.now[lang];
    thenImg.onerror = () => { $("cmpNote").textContent = t("photoFail"); };
    $("cmpThenTag").textContent = C.then[lang]; $("cmpNowTag").textContent = C.now[lang];
    $("cmpNote").textContent = t("compareNote");
    $("cmpCredits").innerHTML = `<a href="${esc(C.then.page)}" target="_blank" rel="noopener">${esc(C.then[lang])}: ${esc(C.then.credit)}</a> · <a href="${esc(C.now.page)}" target="_blank" rel="noopener">${esc(C.now[lang])}: ${esc(C.now.credit)}</a>`;
    setCompare(50); $("cmpRange").value = 50;
    const d = $("compare"); if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  function setCompare(v) {
    $("cmpThenWrap").style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    $("cmpHandle").style.left = v + "%";
  }
  $("cmpRange").addEventListener("input", e => setCompare(+e.target.value));
  $("cmpClose").addEventListener("click", () => $("compare").close());
  (() => {
    const stage = $("cmpStage"); let drag = false;
    const at = e => { const r = stage.getBoundingClientRect(); const v = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); setCompare(v); $("cmpRange").value = v; };
    stage.addEventListener("pointerdown", e => { drag = true; stage.setPointerCapture(e.pointerId); at(e); });
    stage.addEventListener("pointermove", e => { if (drag) at(e); });
    stage.addEventListener("pointerup", () => { drag = false; });
  })();

  /* ---------- Language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "معالم مكة | Makkah Landmarks" : "Makkah Landmarks | معالم مكة";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-title]").forEach(el => { const k = el.dataset.i18nTitle === "north" ? "north_btn" : el.dataset.i18nTitle; el.title = t(k); el.setAttribute("aria-label", t(k)); });
    document.querySelectorAll(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("hint").textContent = t(matchMedia("(pointer:coarse)").matches ? "hintTouch" : "hint");
    $("map").setAttribute("aria-label", lang === "ar" ? "خريطة مكة ثلاثية الأبعاد" : "3D map of Makkah");
    $("prevBtn").firstElementChild.textContent = lang === "ar" ? "→" : "←";
    $("nextBtn").lastElementChild.textContent = lang === "ar" ? "←" : "→";
    $("aAuto").parentElement.title = t("autoTitle");
    applyLabelsText();
    renderFilters(); renderLegend(); renderInfoCard(); renderTimeline(); renderList();
    if (activeId) fillPanel(byId[activeId]);
    if ($("about").open) $("aboutBody").innerHTML = ABOUT[lang];
    if ($("search").value) runSearch();
    updateAudioUI(narrator);
    scheduleLabels();
  }
  document.querySelectorAll(".lang-switch button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.set("mk-lang", lang);
    applyLang();
    // Stop the old narration; read the open panel again in the new language.
    if (activeId) {
      narrator.load(narrationText(byId[activeId]), lang, { id: activeId });
      map.easeTo({ padding: panelPadding(), duration: 500 });
    } else narrator.stop();
  }));

  /* ---------- Keyboard + hash ---------- */
  document.addEventListener("keydown", e => {
    if (e.target.matches("input[type=search], textarea")) return;
    if (e.key === "Escape") {
      if ($("compare").open || $("about").open) return;
      if (!$("panel").hidden) closePanel(); else if (!$("list").hidden) toggleList(false);
    } else if (!$("panel").hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !e.target.matches("input")) {
      step(((e.key === "ArrowLeft") === (lang === "ar")) ? 1 : -1);
    } else if (e.key === "/") { e.preventDefault(); $("search").focus(); }
  });
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("s-") && SECTIONS[h.slice(2)]) { if (h.slice(2) !== section) switchSection(h.slice(2)); return true; }
    if (byId[h] && h !== activeId) { select(h, { noAudio: true, keepFocus: true }); return true; }
    return false;
  }
  window.addEventListener("hashchange", fromHash);

  /* ---------- Loading + intro ---------- */
  let progress = 8, introDone = false;
  map.on("sourcedata", () => { progress = Math.min(progress + 3, 92); $("loaderFill").style.width = progress + "%"; });
  function finishLoading() {
    if (introDone) return;
    introDone = true;
    $("loaderFill").style.width = "100%";
    setTimeout(() => $("loader").classList.add("done"), 250);
    if (activeId) return;   // the visitor already opened a place while tiles were loading
    const h = decodeURIComponent(location.hash.slice(1));
    const target = byId[h] ? byId[h].section : h.startsWith("s-") && SECTIONS[h.slice(2)] ? h.slice(2) : "landmarks";
    if (target !== section) switchSection(target, { instant: true, keepCamera: true });
    if (byId[h]) {
      map.jumpTo(homeCamera());
      setTimeout(() => select(h, { noAudio: true, keepFocus: true }), 500);
    } else map.flyTo({ ...homeCamera(), duration: reduceMotion ? 0 : 4000, curve: 1.2, essential: true });
    setTimeout(() => $("hint").classList.add("gone"), 9000);
  }
  map.once("idle", finishLoading);
  setTimeout(finishLoading, 9000);
  map.once("load", () => { if (store.get("mk-style", "satellite") === "terrain") $("styleBtn").click(); });
  ["mousedown", "touchstart", "wheel"].forEach(ev => map.getCanvas().addEventListener(ev, () => $("hint").classList.add("gone"), { once: true, passive: true }));
  map.on("click", () => { if (!$("searchResults").hidden) $("searchResults").hidden = true; });
  window.addEventListener("resize", () => { if (activeId) map.easeTo({ padding: panelPadding(), duration: 300 }); scheduleLabels(); });

  // First paint
  applyConstraints();
  document.querySelectorAll("#sections .tab").forEach(b => b.setAttribute("aria-current", b.dataset.section === section));
  buildMarkers();
  applyLang();
  syncControls();
  window.__mk = { map, select, closePanel, switchSection, narrator, byId, narrationFor: (id, l) => { const keep = lang; lang = l; const s = narrationText(byId[id]); lang = keep; return s; }, get section() { return section; } };
})();
