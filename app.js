/* معالم مكة | Makkah Landmarks — interactive 3D guide
   Map: MapLibre GL JS with AWS Terrain Tiles (elevation), Esri World Imagery,
   and OpenStreetMap buildings and roads served by OpenFreeMap. */
(() => {
  "use strict";

  const L = window.LANDMARKS;
  const byId = Object.fromEntries(L.map(l => [l.id, l]));
  const HARAM = byId.haram.coords;
  const $ = id => document.getElementById(id);
  const isMobile = () => window.matchMedia("(max-width:700px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Text ---------- */
  const T = {
    ar: {
      loading: "جارٍ تحميل التضاريس والصور الجوية…", searchPh: "ابحث عن معلم…", list: "قائمة المعالم", about: "عن الدليل",
      all: "الكل", religious: "ديني", historical: "تاريخي", cultural: "ثقافي", close: "إغلاق",
      history: "نبذة تاريخية", significance: "المكانة الدينية والثقافية", facts: "حقائق مهمة", location: "الموقع الجغرافي",
      coords: "الإحداثيات", distance: "المسافة من المسجد الحرام", sources: "المصادر", prev: "السابق", next: "التالي",
      back: "العودة إلى الخريطة", zoomIn: "تكبير", zoomOut: "تصغير", north: "اتجاه الشمال", tilt: "ثنائي/ثلاثي الأبعاد",
      style: "تبديل نمط الخريطة", reset: "إعادة ضبط العرض", route: "مسار المشاعر (تخطيطي)",
      hint: "اسحب للتحريك • اسحب بالزر الأيمن للتدوير والإمالة • مرّر للتكبير",
      hintTouch: "اسحب للتحريك • استخدم إصبعين للتكبير والتدوير والإمالة",
      noResults: "لا توجد نتائج", center: "مركز الخريطة", km: "كم", aboutTitle: "عن الدليل", ok: "حسنًا",
      styleSat: "صور جوية", styleTer: "تضاريس",
      aboutHtml: `
        <p>دليل ثقافي تفاعلي يتيح استكشاف أبرز المعالم الدينية والتاريخية والثقافية في مكة المكرمة على خريطة ثلاثية الأبعاد حقيقية للتضاريس والمباني.</p>
        <p><b>البيانات الجغرافية</b></p>
        <ul>
          <li>التضاريس: AWS Terrain Tiles (مشتقة من بيانات SRTM وغيرها)</li>
          <li>الصور الجوية: Esri World Imagery</li>
          <li>المباني والطرق: OpenStreetMap عبر OpenFreeMap</li>
          <li>إحداثيات المعالم مأخوذة من المصادر الموثقة ومطابقة على الصور الجوية</li>
        </ul>
        <p><b>مراجع رسمية</b></p>
        <ul>
          <li><a href="https://alharamain.gov.sa/public/?page=interactive_maps_ar" target="_blank" rel="noopener">الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي: الخرائط التفاعلية</a></li>
          <li><a href="https://www.rcmc.gov.sa/e-services/interactive-geospatial-maps-of-makkah" target="_blank" rel="noopener">الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة: الخرائط الجيومكانية التفاعلية</a></li>
        </ul>
        <p>المعلومات التاريخية موثقة من المصادر المذكورة في كل بطاقة، والصور من Wikimedia Commons مع ذكر أصحابها وتراخيصها. خط مسار المشاعر توضيحي يبين ترتيب المشاعر ولا يمثل الطرق الفعلية.</p>`
    },
    en: {
      loading: "Loading terrain and aerial imagery…", searchPh: "Search landmarks…", list: "Landmarks", about: "About this guide",
      all: "All", religious: "Religious", historical: "Historical", cultural: "Cultural", close: "Close",
      history: "Historical background", significance: "Religious & cultural significance", facts: "Key facts", location: "Geographical location",
      coords: "Coordinates", distance: "Distance from the Sacred Mosque", sources: "Sources", prev: "Previous", next: "Next",
      back: "Back to the map", zoomIn: "Zoom in", zoomOut: "Zoom out", north: "Reset north", tilt: "2D / 3D",
      style: "Switch map style", reset: "Reset view", route: "Hajj sites sequence (schematic)",
      hint: "Drag to pan • Right-drag to rotate and tilt • Scroll to zoom",
      hintTouch: "Drag to pan • Use two fingers to zoom, rotate and tilt",
      noResults: "No results", center: "Map centre", km: "km", aboutTitle: "About this guide", ok: "OK",
      styleSat: "Aerial", styleTer: "Terrain",
      aboutHtml: `
        <p>An interactive cultural guide for exploring the main religious, historical and cultural landmarks of Makkah on a real 3D model of its terrain and buildings.</p>
        <p><b>Geographic data</b></p>
        <ul>
          <li>Terrain: AWS Terrain Tiles (derived from SRTM and other sources)</li>
          <li>Aerial imagery: Esri World Imagery</li>
          <li>Buildings and roads: OpenStreetMap via OpenFreeMap</li>
          <li>Landmark coordinates come from documented sources and were checked against aerial imagery</li>
        </ul>
        <p><b>Official references</b></p>
        <ul>
          <li><a href="https://alharamain.gov.sa/public/?page=interactive_maps_ar" target="_blank" rel="noopener">General Authority for the Affairs of the Two Holy Mosques: interactive maps</a></li>
          <li><a href="https://www.rcmc.gov.sa/e-services/interactive-geospatial-maps-of-makkah" target="_blank" rel="noopener">Royal Commission for Makkah City and Holy Sites: interactive geospatial maps</a></li>
        </ul>
        <p>Historical information is referenced on each card, and photos come from Wikimedia Commons with their authors and licences. The Hajj route line is schematic: it shows the order of the sites, not the actual roads.</p>`
    }
  };
  const ALIASES = {
    haram: "الكعبة الحرم kaaba grand mosque haram sacred",
    hira: "حراء hiraa hira cave revelation الوحي",
    nour: "حراء النور nur noor light hira mountain",
    thawr: "ثور thor thaur hijra الهجرة",
    arafat: "عرفه الرحمة rahmah rahma mercy arafah",
    namirah: "نمره نمرة nimrah namira",
    jinn: "الجن البيعة الحرس jinn bayah haras",
    taneem: "التنعيم عائشة tanim tan'im aisha ayesha aysha",
    mualla: "المعلاة الحجون mualla maala hajun jannat cemetery",
    mina: "منى الجمرات الخيف jamarat khayf tents",
    muzdalifah: "مزدلفه المشعر الحرام muzdalifa mashar"
  };

  let lang = "ar";
  try { const saved = localStorage.getItem("mk-lang"); if (saved === "en" || saved === "ar") lang = saved; } catch (e) {}
  const qs = new URLSearchParams(location.search);
  if (qs.get("lang") === "en" || qs.get("lang") === "ar") lang = qs.get("lang");

  let filter = "all";
  let activeId = null;
  let styleMode = "satellite";
  const t = k => T[lang][k] ?? k;

  /* ---------- Geometry helpers ---------- */
  const toRad = d => d * Math.PI / 180;
  function distKm(a, b) {
    const R = 6371, dLat = toRad(b[1] - a[1]), dLon = toRad(b[0] - a[0]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtDist(l) {
    if (l.id === "haram") return t("center");
    const d = distKm(HARAM, l.coords);
    return `≈ ${d < 10 ? d.toFixed(1) : Math.round(d)} ${t("km")}`;
  }
  function fmtCoords(c) {
    const f = (v, p, n) => `${Math.abs(v).toFixed(4)}° ${v >= 0 ? p : n}`;
    return `${f(c[1], "N", "S")}, ${f(c[0], "E", "W")}`;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Map style ---------- */
  const DEM_TILES = ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"];
  const ROUTE = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [byId.haram.coords, [39.8737, 21.4214], byId.mina.coords, byId.muzdalifah.coords, byId.namirah.coords, byId.arafat.coords] } };

  function buildStyle(mode) {
    const sat = mode === "satellite";
    const roadW = (a, b) => ["interpolate", ["exponential", 1.6], ["zoom"], 10, a, 18, b];
    const layers = [
      { id: "bg", type: "background", paint: { "background-color": sat ? "#5b4a37" : "#eadcc1" } }
    ];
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
        paint: { "line-color": sat ? "rgba(40,28,18,.0)" : "#c8ad86", "line-width": roadW(1.6, 16), "line-opacity": sat ? 0 : 1 } },
      { id: "road", type: "line", source: "omt", "source-layer": "transportation", minzoom: sat ? 13 : 9,
        filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": sat ? "rgba(255,244,220,.55)" : ["match", ["get", "class"], ["motorway", "trunk"], "#fbf3e2", "#fffaf0"],
          "line-width": ["interpolate", ["exponential", 1.6], ["zoom"],
            10, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 1, ["secondary", "tertiary"], 0.6, 0.2],
            18, ["match", ["get", "class"], ["motorway", "trunk", "primary"], 11, ["secondary", "tertiary"], 8, 4]],
          "line-opacity": sat ? ["interpolate", ["linear"], ["zoom"], 13, 0, 15, 0.7] : 1
        } },
      { id: "route-glow", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#fff2d6", "line-width": ["interpolate", ["linear"], ["zoom"], 10, 5, 15, 10], "line-opacity": 0.35, "line-blur": 3 } },
      { id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#c39a4e", "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2, 15, 4], "line-dasharray": [2, 1.6] } },
      { id: "buildings", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 13,
        paint: {
          "fill-extrusion-color": ["interpolate", ["linear"], ["coalesce", ["get", "render_height"], 6], 0, "#efe4cf", 20, "#e0caa4", 60, "#c9a77c", 200, "#a98258", 450, "#8a6a4a"],
          "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, ["coalesce", ["get", "render_height"], 6]],
          "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
          "fill-extrusion-opacity": sat ? 0.88 : 0.95,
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
        route: { type: "geojson", data: ROUTE }
      },
      terrain: { source: "dem", exaggeration: 1.2 },
      sky: { "sky-color": "#cdb791", "sky-horizon-blend": 0.7, "horizon-color": "#efe1c4", "horizon-fog-blend": 0.75, "fog-color": sat ? "#d9c7a5" : "#eadcc1", "fog-ground-blend": 0.35, "atmosphere-blend": 0.6 },
      layers
    };
  }

  /* ---------- Map ---------- */
  const allBounds = L.reduce((b, l) => b.extend(l.coords), new maplibregl.LngLatBounds(L[0].coords, L[0].coords));
  const map = new maplibregl.Map({
    container: "map",
    style: buildStyle(styleMode),
    center: [39.875, 21.41],
    zoom: 10.6,
    pitch: 20,
    bearing: 0,
    maxPitch: 78,
    minZoom: 9,
    maxZoom: 18.5,
    maxBounds: [[39.45, 21.05], [40.35, 21.75]],
    attributionControl: { compact: true },
    antialias: true,
    fadeDuration: 200
  });
  map.touchZoomRotate.enableRotation();
  map.on("error", e => console.warn("Map error:", e && e.error && e.error.message));

  function homeCamera() {
    const pad = isMobile() ? { top: 170, bottom: 90, left: 30, right: 30 } : { top: 140, bottom: 90, left: 90, right: 90 };
    const cam = map.cameraForBounds(allBounds, { padding: pad, bearing: -18 }) || { center: [39.89, 21.41], zoom: 11.3 };
    return { center: cam.center, zoom: Math.min(cam.zoom, 12.2) + 0.1, pitch: 44, bearing: -18 };
  }
  function resetView() {
    closePanel(false);
    map.flyTo({ ...homeCamera(), duration: reduceMotion ? 0 : 2200, essential: true });
  }

  /* ---------- Markers ---------- */
  const ICONS = {
    religious: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c.6 1.6 2.3 2.4 2.3 4.2 0 1-.7 1.8-1.6 2.1h4.8v1.6c0 .5-.4.9-.9.9H17v8.7h-3.3v-3.3a1.7 1.7 0 0 0-3.4 0v3.3H7v-8.7h-.6a.9.9 0 0 1-.9-.9V9.3h4.8a2.2 2.2 0 0 1-1.6-2.1C8.7 5.4 11.4 4.6 12 3z"/></svg>',
    historical: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 9.2 8.8l3.2 5.1 2.2-3.2 6.4 9.8H3z"/><circle cx="16.5" cy="5.5" r="2"/></svg>',
    cultural: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.4 4.2L19 5l-1.2 4.6L22 12l-4.2 2.4L19 19l-4.6-1.2L12 22l-2.4-4.2L5 19l1.2-4.6L2 12l4.2-2.4L5 5l4.6 1.2z"/></svg>',
    kaaba: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 7.5 12 4l8 3.5v10L12 21l-8-3.5z" opacity=".95"/><path d="M4 9.6 12 13l8-3.4v1.5L12 14.5 4 11.1z" fill="#c39a4e"/></svg>'
  };
  const COLORS = { religious: "#5f6b3a", historical: "#9a5b34", cultural: "#c39a4e" };
  const markers = {};

  L.forEach(l => {
    const cat = l.cats[0];
    const el = document.createElement("div");
    el.className = "pin" + (l.id === "haram" ? " major" : "");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.dataset.id = l.id;
    el.innerHTML = `
      <div class="pin-body">
        <svg viewBox="0 0 34 44" aria-hidden="true"><path d="M17 43s14-14.6 14-26A14 14 0 0 0 3 17c0 11.4 14 26 14 26z" fill="${COLORS[cat]}" stroke="#f6efe2" stroke-width="2"/></svg>
        <span class="pin-icon">${l.id === "haram" ? ICONS.kaaba : ICONS[cat]}</span>
      </div>
      <span class="pin-label"></span>`;
    el.addEventListener("click", e => { e.stopPropagation(); select(l.id); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(l.id); } });
    el.addEventListener("mouseenter", () => setHover(l.id, true));
    el.addEventListener("mouseleave", () => setHover(l.id, false));
    markers[l.id] = { el, marker: new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat(l.coords).addTo(map) };
  });

  function setHover(id, on) {
    const m = markers[id]; if (!m) return;
    m.el.classList.toggle("hover", on);
    document.querySelectorAll(`#listItems button[data-id="${id}"]`).forEach(b => b.classList.toggle("on", on || id === activeId));
  }
  function updateLabels() {
    const show = map.getZoom() >= 14;
    L.forEach(l => markers[l.id].el.classList.toggle("show-label", show));
  }
  map.on("zoom", updateLabels);

  /* ---------- Filters ---------- */
  function applyFilter() {
    document.querySelectorAll(".chip").forEach(c => {
      const on = c.dataset.filter === filter;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", on);
    });
    L.forEach(l => {
      const hide = filter !== "all" && !l.cats.includes(filter) && l.id !== activeId;
      markers[l.id].el.classList.toggle("filtered", hide);
    });
    renderList();
  }
  document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => { filter = c.dataset.filter; applyFilter(); }));
  ["all", "religious", "historical", "cultural"].forEach(k => {
    $("count-" + k).textContent = k === "all" ? L.length : L.filter(l => l.cats.includes(k)).length;
  });

  /* ---------- List ---------- */
  function sortedLandmarks() {
    return [...L].sort((a, b) => distKm(HARAM, a.coords) - distKm(HARAM, b.coords));
  }
  function renderList() {
    $("listItems").innerHTML = sortedLandmarks().map(l => {
      const dim = filter !== "all" && !l.cats.includes(filter);
      return `<li class="${dim ? "dim" : ""}"><button type="button" data-id="${l.id}" class="${l.id === activeId ? "on" : ""}">
        <i class="dot ${l.cats[0]}"></i>
        <span><span class="l-name">${esc(l[lang].name)}</span><span class="l-sub">${esc(l[lang === "ar" ? "en" : "ar"].name)}</span></span>
        <span class="l-dist">${esc(fmtDist(l))}</span></button></li>`;
    }).join("");
    $("listItems").querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => { select(b.dataset.id); if (isMobile()) toggleList(false); });
      b.addEventListener("mouseenter", () => setHover(b.dataset.id, true));
      b.addEventListener("mouseleave", () => setHover(b.dataset.id, false));
    });
  }
  function toggleList(force) {
    const list = $("list");
    const open = force ?? list.hidden;
    list.hidden = !open;
    $("listToggle").setAttribute("aria-expanded", open);
    $("listToggle").classList.toggle("on", open);
  }
  $("listToggle").addEventListener("click", () => toggleList());
  $("listClose").addEventListener("click", () => toggleList(false));

  /* ---------- Search ---------- */
  const norm = s => String(s).toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[''`ʿʾ-]/g, "").replace(/\s+/g, " ").trim();
  const index = L.map(l => ({ id: l.id, text: norm([l.ar.name, l.en.name, l.ar.tagline, l.en.tagline, ALIASES[l.id] || ""].join(" ")) }));
  let results = [], cursor = -1;
  function runSearch() {
    const q = norm($("search").value);
    const box = $("searchResults");
    if (!q) { box.hidden = true; $("search").setAttribute("aria-expanded", "false"); results = []; return; }
    const qNoAl = q.replace(/^ال/, "");
    results = index.filter(i => i.text.includes(q) || (qNoAl.length > 1 && i.text.includes(qNoAl))).map(i => byId[i.id]);
    cursor = results.length ? 0 : -1;
    box.innerHTML = results.length
      ? results.map((l, i) => `<li role="option" data-id="${l.id}" aria-selected="${i === cursor}"><i class="dot ${l.cats[0]}"></i><span>${esc(l[lang].name)}</span><span class="r-en">${esc(l[lang === "ar" ? "en" : "ar"].name)}</span></li>`).join("")
      : `<li class="empty">${esc(t("noResults"))}</li>`;
    box.hidden = false;
    $("search").setAttribute("aria-expanded", "true");
    box.querySelectorAll("li[data-id]").forEach(li => {
      li.addEventListener("mousedown", e => { e.preventDefault(); pick(li.dataset.id); });
      li.addEventListener("mouseenter", () => setHover(li.dataset.id, true));
      li.addEventListener("mouseleave", () => setHover(li.dataset.id, false));
    });
  }
  function pick(id) {
    $("search").value = "";
    runSearch();
    $("search").blur();
    select(id);
  }
  $("search").addEventListener("input", runSearch);
  $("search").addEventListener("keydown", e => {
    const items = [...$("searchResults").querySelectorAll("li[data-id]")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!items.length) return;
      e.preventDefault();
      cursor = (cursor + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((li, i) => li.setAttribute("aria-selected", i === cursor));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[cursor]) pick(results[cursor].id);
    } else if (e.key === "Escape") {
      $("search").value = ""; runSearch(); $("search").blur();
    }
  });
  $("search").addEventListener("blur", () => setTimeout(() => { $("searchResults").hidden = true; }, 120));
  $("search").addEventListener("focus", () => { if ($("search").value) runSearch(); });

  /* ---------- Panel ---------- */
  function panelPadding() {
    if (isMobile()) return { top: 150, bottom: Math.round($("panel").offsetHeight || window.innerHeight * 0.64), left: 20, right: 20 };
    const w = $("panel").offsetWidth + 28;
    return lang === "ar" ? { top: 80, bottom: 60, left: w, right: 80 } : { top: 80, bottom: 60, left: 80, right: w };
  }
  function fillPanel(l) {
    const c = l[lang], other = l[lang === "ar" ? "en" : "ar"];
    const img = $("pPhoto");
    img.classList.remove("loaded");
    img.onload = () => img.classList.add("loaded");
    img.onerror = () => img.classList.add("loaded");
    img.src = l.photo.src;
    img.alt = c.name;
    $("pCredit").textContent = "📷 " + l.photo.credit;
    $("pCredit").href = l.photo.page;
    $("pTags").innerHTML = l.cats.map(k => `<span class="tag"><i class="dot ${k}"></i>${esc(t(k))}</span>`).join("");
    $("pName").textContent = c.name;
    $("pAlt").textContent = other.name;
    $("pAlt").lang = lang === "ar" ? "en" : "ar";
    $("pTagline").textContent = c.tagline;
    $("pHistory").textContent = c.history;
    $("pSignificance").textContent = c.significance;
    $("pFacts").innerHTML = c.facts.map(f => `<li>${esc(f)}</li>`).join("");
    $("pLocation").textContent = c.location;
    $("pCoords").textContent = fmtCoords(l.coords);
    $("pDist").textContent = fmtDist(l);
    $("pSources").innerHTML = l.sources.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
    $("panel").querySelector(".panel-body").scrollTop = 0;
  }
  function select(id, opts = {}) {
    const l = byId[id]; if (!l) return;
    if (activeId && markers[activeId]) markers[activeId].el.classList.remove("active");
    activeId = id;
    markers[id].el.classList.add("active");
    markers[id].el.classList.remove("filtered");
    fillPanel(l);
    const panel = $("panel");
    panel.hidden = false;
    document.body.classList.add("panel-open");
    renderList();
    applyFilter();
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    const v = l.view;
    map.flyTo({
      center: l.coords, zoom: v.zoom, pitch: v.pitch, bearing: v.bearing,
      padding: panelPadding(), duration: reduceMotion || opts.instant ? 0 : 3000, curve: 1.6, essential: true
    });
    if (!opts.keepFocus && !isMobile()) setTimeout(() => $("panelClose").focus({ preventScroll: true }), 50);
  }
  function closePanel(fly = true) {
    if (!activeId && $("panel").hidden) return;
    const prev = activeId;
    $("panel").hidden = true;
    document.body.classList.remove("panel-open");
    if (prev && markers[prev]) markers[prev].el.classList.remove("active");
    activeId = null;
    applyFilter();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (fly) map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, zoom: Math.max(map.getZoom() - 1.2, 11), pitch: Math.min(map.getPitch(), 58), duration: reduceMotion ? 0 : 1200 });
    if (prev && markers[prev]) markers[prev].el.focus({ preventScroll: true });
  }
  function step(dir) {
    const order = sortedLandmarks().filter(l => filter === "all" || l.cats.includes(filter));
    const list = order.length ? order : sortedLandmarks();
    let i = list.findIndex(l => l.id === activeId);
    i = (i + dir + list.length) % list.length;
    select(list[i].id, { keepFocus: true });
  }
  $("panelClose").addEventListener("click", () => closePanel());
  $("backBtn").addEventListener("click", () => closePanel());
  $("prevBtn").addEventListener("click", () => step(-1));
  $("nextBtn").addEventListener("click", () => step(1));

  /* ---------- Controls ---------- */
  $("zoomIn").addEventListener("click", () => map.zoomIn({ duration: 400 }));
  $("zoomOut").addEventListener("click", () => map.zoomOut({ duration: 400 }));
  $("compass").addEventListener("click", () => map.easeTo({ bearing: 0, duration: 700 }));
  $("tilt").addEventListener("click", () => {
    const flat = map.getPitch() > 5;
    map.easeTo({ pitch: flat ? 0 : 60, duration: 900 });
  });
  $("resetBtn").addEventListener("click", resetView);
  $("brandLink").addEventListener("click", e => { e.preventDefault(); resetView(); });
  $("styleBtn").addEventListener("click", () => {
    styleMode = styleMode === "satellite" ? "terrain" : "satellite";
    map.setStyle(buildStyle(styleMode), { diff: false });
    $("styleBtn").classList.toggle("on", styleMode === "terrain");
    $("styleBtn").title = `${t("style")}: ${styleMode === "satellite" ? t("styleTer") : t("styleSat")}`;
    try { localStorage.setItem("mk-style", styleMode); } catch (e) {}
  });
  function syncControls() {
    $("compassIcon").style.transform = `rotate(${-map.getBearing()}deg)`;
    $("tiltLabel").textContent = map.getPitch() > 5 ? "2D" : "3D";
  }
  map.on("rotate", syncControls);
  map.on("pitch", syncControls);

  /* ---------- About ---------- */
  $("aboutBtn").addEventListener("click", () => {
    $("aboutBody").innerHTML = T[lang].aboutHtml;
    const d = $("about");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  });

  /* ---------- Language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "معالم مكة | Makkah Landmarks" : "Makkah Landmarks | معالم مكة";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", t(el.dataset.i18nTitle)); });
    $("hint").textContent = t(matchMedia("(pointer:coarse)").matches ? "hintTouch" : "hint");
    $("langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    $("langBtn").setAttribute("lang", lang === "ar" ? "en" : "ar");
    $("map").setAttribute("aria-label", lang === "ar" ? "خريطة مكة ثلاثية الأبعاد" : "3D map of Makkah");
    $("prevBtn").firstElementChild.textContent = lang === "ar" ? "→" : "←";
    $("nextBtn").lastElementChild.textContent = lang === "ar" ? "←" : "→";
    L.forEach(l => {
      markers[l.id].el.querySelector(".pin-label").innerHTML = `${esc(l[lang].name)}`;
      markers[l.id].el.setAttribute("aria-label", l[lang].name);
    });
    renderList();
    if (activeId) fillPanel(byId[activeId]);
    if ($("about").open) $("aboutBody").innerHTML = T[lang].aboutHtml;
    if ($("search").value) runSearch();
  }
  $("langBtn").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("mk-lang", lang); } catch (e) {}
    applyLang();
    if (activeId) map.easeTo({ padding: panelPadding(), duration: 600 });
  });

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "Escape") {
      if (!$("panel").hidden) closePanel();
      else if (!$("list").hidden) toggleList(false);
    } else if (!$("panel").hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const forward = (e.key === "ArrowLeft") === (lang === "ar");
      step(forward ? 1 : -1);
    } else if (e.key === "/" ) {
      e.preventDefault(); $("search").focus();
    }
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (byId[id] && id !== activeId) select(id);
  });

  /* ---------- Loading + intro ---------- */
  let progress = 8, introDone = false;
  const fill = $("loaderFill");
  map.on("sourcedata", () => { progress = Math.min(progress + 3, 92); fill.style.width = progress + "%"; });
  function finishLoading() {
    if (introDone) return;
    introDone = true;
    fill.style.width = "100%";
    setTimeout(() => $("loader").classList.add("done"), 250);
    const hashId = location.hash.slice(1);
    if (byId[hashId]) {
      map.jumpTo(homeCamera());
      setTimeout(() => select(hashId, { keepFocus: true }), 500);
    } else {
      map.flyTo({ ...homeCamera(), duration: reduceMotion ? 0 : 4200, curve: 1.2, essential: true });
    }
    setTimeout(() => $("hint").classList.add("gone"), 9000);
  }
  map.once("idle", finishLoading);
  setTimeout(finishLoading, 9000);
  map.once("load", () => {
    try {
      const saved = localStorage.getItem("mk-style");
      if (saved === "terrain") $("styleBtn").click();
    } catch (e) {}
  });
  ["mousedown", "touchstart", "wheel"].forEach(ev => map.getCanvas().addEventListener(ev, () => $("hint").classList.add("gone"), { once: true, passive: true }));
  map.on("click", () => { if (!$("searchResults").hidden) $("searchResults").hidden = true; });

  window.addEventListener("resize", () => { if (activeId) map.easeTo({ padding: panelPadding(), duration: 300 }); });

  applyLang();
  applyFilter();
  updateLabels();
  syncControls();
  window.__mk = { map, select, closePanel };
})();
