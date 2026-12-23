// حدود الحرم | Haram boundaries
// The six boundary points recorded by al-Nawawi (al-Majmu' 7/463). Only points whose position could be
// verified are placed on the map; the others are listed with "coords: null" and shown as pending.
// No boundary polygon is drawn: no open, surveyed boundary dataset was available to verify one.
window.BOUNDARY_INTRO = {
  ar: {
    title: "الفرق بين حدود الحرم والمواقيت",
    body: [
      "حدود الحرم هي المنطقة المحيطة بمكة المكرمة التي لها أحكام خاصة، مثل تحريم الصيد وقطع الشجر، وتُعرف بأعلام منصوبة على مداخل الطرق.",
      "أما المواقيت فهي مواضع أبعد بكثير يُحرم منها القادمون للحج أو العمرة قبل دخول مكة. ويُحرم من كان داخل الحرم للعمرة من أقرب نقطة خارج حدوده، مثل التنعيم.",
      "وثّق الإمام النووي ست جهات لحدود الحرم بالأميال. ونعرض على الخريطة المواضع التي أمكن التحقق من موقعها فقط، ولا نرسم خطًا للحدود لعدم توفر بيانات مساحية رسمية مفتوحة يمكن التحقق منها؛ والحدود المساحية المعتمدة تصدرها الهيئة الملكية لمدينة مكة المكرمة والمشاعر المقدسة."
    ]
  },
  en: {
    title: "Haram boundaries vs Miqat locations",
    body: [
      "The Haram boundary encloses the sacred area around Makkah, where special rulings apply, such as the ban on hunting and cutting trees. It is marked by boundary markers at the road entrances.",
      "Miqat locations are much farther out: pilgrims coming for Hajj or Umrah enter ihram there before reaching Makkah. People already inside the Haram enter ihram for Umrah at the nearest point outside its boundary, such as al-Taneem.",
      "Al-Nawawi recorded six boundary points, measured in miles. The map shows only the points whose location could be verified. No boundary line is drawn, because no open, verifiable survey of it was available; the official surveyed boundary is published by the Royal Commission for Makkah City and Holy Sites."
    ]
  }
};

window.BOUNDARY = [
  {
    id: "b-taneem",
    coords: [39.8013, 21.4677],
    precision: "verified",
    cats: ["north"],
    view: { zoom: 15.6, pitch: 55, bearing: 40 },
    photo: { src: "img/taneem.jpg", credit: "GusJuned, CC BY-SA 3.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Al_Ayesha_Mosque,_Taniem,_Mecca,_Saudi_Arabia_-_panoramio.jpg" },
    ar: {
      name: "التنعيم",
      tagline: "حد الحرم من جهة المدينة المنورة",
      history: "ذكر النووي أن حد الحرم من طريق المدينة دون التنعيم عند بيوت بني نِفار، على ثلاثة أميال من مكة. وفي الموضع اليوم مسجد التنعيم (مسجد عائشة).",
      significance: "أقرب حدود الحرم إلى المسجد الحرام، ومنه يُحرم أهل مكة والمقيمون فيها للعمرة.",
      facts: ["المسافة عند النووي: 3 أميال", "نحو 7 كم من الكعبة بحسب إسلام أون لاين", "يقع على طريق المدينة المنورة"],
      location: "شمال غرب مكة المكرمة."
    },
    en: {
      name: "Al-Taneem",
      tagline: "The Haram boundary on the Madinah road",
      history: "Al-Nawawi placed the boundary on the Madinah road just before al-Taneem, by the houses of Banu Nifar, three miles from Makkah. Al-Taneem Mosque (Masjid Aisha) stands here today.",
      significance: "The closest boundary point to the Sacred Mosque, where Makkah's residents enter ihram for Umrah.",
      facts: ["Al-Nawawi's distance: 3 miles", "About 7 km from the Kaaba per IslamOnline", "On the Madinah road"],
      location: "Northwest of Makkah."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi, al-Majmu' 7/463)", "https://islamqa.info/en/answers/177189"], ["IslamOnline: Haram boundaries", "https://islamonline.net/archive/%D8%AD%D8%AF%D9%88%D8%AF-%D8%A7%D9%84%D8%AD%D8%B1%D9%85-%D8%A7%D9%84%D9%85%D9%83%D9%8A-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D8%B2%D9%85%D8%A7%D9%86-%D9%88%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%86/"]]
  },
  {
    id: "b-arafat",
    coords: [39.9662, 21.3526],
    precision: "approx",
    cats: ["east"],
    view: { zoom: 15.2, pitch: 55, bearing: 30 },
    photo: { src: "img/namirah.jpg", credit: "Ilhamnobi, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Masjid_al-Namira.jpg" },
    ar: {
      name: "جهة عرفات (نمرة)",
      tagline: "حد الحرم من جهة الطائف",
      history: "ذكر النووي أن حد الحرم من طريق الطائف على عرفات من بطن نمرة، على سبعة أميال. والدبوس على الخريطة عند مسجد نمرة للدلالة على المنطقة، وليس على علَم الحد نفسه.",
      significance: "عرفات تقع خارج حدود الحرم، ولذلك فهي المشعر الوحيد خارج الحرم، بينما تقع مزدلفة ومنى داخله.",
      facts: ["المسافة عند النووي: 7 أميال", "نحو 20 كم بحسب إسلام أون لاين", "موقع العلَم الدقيق: بانتظار التحقق"],
      location: "جنوب شرق مكة المكرمة، بين مزدلفة وعرفات."
    },
    en: {
      name: "Arafat side (Namirah)",
      tagline: "The Haram boundary on the Taif road",
      history: "Al-Nawawi placed the boundary on the Taif road at Arafat, at the bottom of Namirah, seven miles away. The pin marks Namirah Mosque to show the area, not the boundary marker itself.",
      significance: "Arafat lies outside the Haram, which is why it is the only Hajj site outside it, while Muzdalifah and Mina are inside.",
      facts: ["Al-Nawawi's distance: 7 miles", "About 20 km per IslamOnline", "Exact marker position: pending verification"],
      location: "Southeast of Makkah, between Muzdalifah and Arafat."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi)", "https://islamqa.info/en/answers/177189"], ["Saudipedia: Arafat ritual site", "https://saudipedia.com/en/arafat-ritual-site"]]
  },
  {
    id: "b-jiranah",
    coords: [39.95, 21.567],
    precision: "approx",
    cats: ["east"],
    view: { zoom: 14.6, pitch: 55, bearing: 0 },
    photo: {"src": "images/places/jiranah-mosque.jpg", "credit": "saudipics, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Al_-_Jaranah_Mosque.jpg"},
    ar: {
      name: "الجعرانة",
      tagline: "حد الحرم من جهة الجعرانة",
      history: "ذكر النووي أن حد الحرم من جهة الجعرانة عند شِعب آل عبد الله بن خالد، على تسعة أميال. وفي الجعرانة نزل النبي ﷺ بعد غزوة حنين وقسم الغنائم، وأحرم منها بالعمرة سنة 8هـ.",
      significance: "تقع الجعرانة خارج حدود الحرم، ويُحرم منها كثير من أهل مكة للعمرة.",
      facts: ["المسافة عند النووي: 9 أميال", "نحو 14.5 كم بحسب إسلام أون لاين", "مسجد الجعرانة الحديث نحو 16,000 م²", "الموقع على الخريطة: قرية الجعرانة (تقريبي)"],
      location: "شمال شرق مكة المكرمة."
    },
    en: {
      name: "Al-Ji'ranah",
      tagline: "The Haram boundary toward al-Ji'ranah",
      history: "Al-Nawawi placed the boundary toward al-Ji'ranah at the pass of Al Abdullah ibn Khalid, nine miles away. The Prophet ﷺ camped at al-Ji'ranah after the Battle of Hunayn, divided the spoils there, and entered ihram for Umrah from it in 8 AH.",
      significance: "Al-Ji'ranah lies outside the Haram, and many Makkah residents enter ihram for Umrah there.",
      facts: ["Al-Nawawi's distance: 9 miles", "About 14.5 km per IslamOnline", "Modern Ji'ranah Mosque: about 16,000 m²", "Map position: al-Ji'ranah village (approximate)"],
      location: "Northeast of Makkah."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi)", "https://islamqa.info/en/answers/177189"], ["Saudipedia: Al-Ji'ranah Mosque", "https://saudipedia.com/en/al-ji%22ranah-mosque"], ["Wikipedia: Al-Ji'rana (coordinates)", "https://en.wikipedia.org/wiki/Al-Ji%27rana"]]
  },
  {
    id: "b-hudaybiyah",
    coords: null,
    precision: "pending",
    cats: ["west"],
    photo: {"src": "images/places/hudaybiyah-mosque.jpg", "credit": "Sadrettin, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Masjid_al-Hudaibiyah_03.jpg"},
    ar: {
      name: "الحديبية (الشميسي)",
      tagline: "حد الحرم من جهة جدة",
      history: "ذكر النووي أن حد الحرم من طريق جدة عند منقطع الأعشاش، على عشرة أميال، عند آخر الحديبية. وفي الحديبية عُقد صلح الحديبية سنة 6هـ، ويُعرف الموضع اليوم بالشميسي.",
      significance: "أبعد حدود الحرم المذكورة عن الكعبة.",
      facts: ["المسافة عند النووي: 10 أميال", "نحو 18 كم بحسب إسلام أون لاين", "الموقع: بانتظار التحقق، ولذلك لم يوضع على الخريطة"],
      location: "غرب مكة المكرمة على طريق جدة."
    },
    en: {
      name: "Al-Hudaybiyah (al-Shumaisi)",
      tagline: "The Haram boundary on the Jeddah road",
      history: "Al-Nawawi placed the boundary on the Jeddah road at Munqata' al-A'shash, ten miles away, at the far end of al-Hudaybiyah. The Treaty of Hudaybiyah was agreed here in 6 AH; the area is known today as al-Shumaisi.",
      significance: "The farthest of the recorded boundary points from the Kaaba.",
      facts: ["Al-Nawawi's distance: 10 miles", "About 18 km per IslamOnline", "Position: pending verification, so not placed on the map"],
      location: "West of Makkah on the Jeddah road."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi)", "https://islamqa.info/en/answers/177189"], ["IslamOnline: Haram boundaries", "https://islamonline.net/archive/%D8%AD%D8%AF%D9%88%D8%AF-%D8%A7%D9%84%D8%AD%D8%B1%D9%85-%D8%A7%D9%84%D9%85%D9%83%D9%8A-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D8%B2%D9%85%D8%A7%D9%86-%D9%88%D8%A7%D9%84%D9%85%D9%83%D8%A7%D9%86/"]]
  },
  {
    id: "b-adat",
    coords: null,
    precision: "pending",
    cats: ["south"],
    photo: {"src": "images/places/makkah-hills.jpg", "credit": "Yousefmadari, Public domain, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Makkah_hills.jpg", "note": {"ar": "صورة ذات صلة: جبال قريبة من مكة المكرمة، وليست صورة لموضع هذا الحد نفسه.", "en": "Related view: hills near Makkah. This is not a photo of this boundary point itself."}},
    ar: {
      name: "أضاة لِبْن",
      tagline: "حد الحرم من جهة اليمن",
      history: "ذكر النووي أن حد الحرم من طريق اليمن عند طرف أضاة لِبْن، على سبعة أميال من مكة.",
      significance: "يحدد طرف الحرم الجنوبي على طريق اليمن.",
      facts: ["المسافة عند النووي: 7 أميال", "الموقع: بانتظار التحقق، ولذلك لم يوضع على الخريطة"],
      location: "جنوب مكة المكرمة على طريق اليمن."
    },
    en: {
      name: "Adat Libn",
      tagline: "The Haram boundary on the Yemen road",
      history: "Al-Nawawi placed the boundary on the Yemen road at the edge of Adat Libn, seven miles from Makkah.",
      significance: "Marks the southern edge of the Haram on the Yemen road.",
      facts: ["Al-Nawawi's distance: 7 miles", "Position: pending verification, so not placed on the map"],
      location: "South of Makkah on the Yemen road."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi)", "https://islamqa.info/en/answers/177189"]]
  },
  {
    id: "b-muqatta",
    coords: null,
    precision: "pending",
    cats: ["east"],
    photo: {"src": "images/places/makkah-hills.jpg", "credit": "Yousefmadari, Public domain, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Makkah_hills.jpg", "note": {"ar": "صورة ذات صلة: جبال قريبة من مكة المكرمة، وليست صورة لموضع هذا الحد نفسه.", "en": "Related view: hills near Makkah. This is not a photo of this boundary point itself."}},
    ar: {
      name: "ثنية جبل المقطّع",
      tagline: "حد الحرم من جهة العراق",
      history: "ذكر النووي أن حد الحرم من طريق العراق على ثنية جبل بالمقطّع، على سبعة أميال.",
      significance: "يحدد طرف الحرم على طريق العراق القديم.",
      facts: ["المسافة عند النووي: 7 أميال", "الموقع: بانتظار التحقق، ولذلك لم يوضع على الخريطة"],
      location: "شمال شرق مكة المكرمة على طريق العراق."
    },
    en: {
      name: "Pass of al-Muqatta'",
      tagline: "The Haram boundary on the Iraq road",
      history: "Al-Nawawi placed the boundary on the Iraq road at the mountain pass of al-Muqatta', seven miles away.",
      significance: "Marks the edge of the Haram on the old Iraq road.",
      facts: ["Al-Nawawi's distance: 7 miles", "Position: pending verification, so not placed on the map"],
      location: "Northeast of Makkah on the Iraq road."
    },
    sources: [["IslamQA 177189 (citing al-Nawawi)", "https://islamqa.info/en/answers/177189"]]
  }
];
