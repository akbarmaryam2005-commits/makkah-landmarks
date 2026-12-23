// أبواب الحرم | Current gates of al-Masjid al-Haram
// Gate numbers come from the General Authority for the Care of the Two Holy Mosques as reported by Saudi Gazette
// (March 2025) and from the Presidency's 1430 AH visitor guide (via makkawi.azurewebsites.net).
// Pin positions are placed from aerial imagery on the side of the mosque that the sources give; the exact
// door is not surveyed, so every gate is marked "approximate". Gates whose side could not be confirmed have no pin.
window.GATES = [
  {
    id: "g-kabdulaziz", number: "1", main: true, coords: [39.82599, 21.42095], precision: "approx", cats: ["main"],
    view: { zoom: 18, pitch: 50, bearing: 0 }, photo: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Main_door_haram.jpg/1280px-Main_door_haram.jpg", credit: "yousefmadari, Public domain, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Main_door_haram.jpg" },
    ar: {
      name: "باب الملك عبدالعزيز", tagline: "أحد الأبواب الرئيسية، يُستدل عليه بمئذنتيه",
      history: "من أبواب التوسعة السعودية، ويحمل اسم الملك عبدالعزيز آل سعود.",
      significance: "من الأبواب الرئيسية التي حددتها الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي للدخول والخروج.",
      access: "حددت الهيئة مسارات خاصة لذوي الإعاقة وكبار السن ضمن تنظيم الدخول والخروج. ولمعرفة أقرب مدخل مهيأ يُنصح بسؤال المنظمين أو استخدام تطبيق نسك.",
      facts: ["رقم الباب: 1", "يقع في الجهة الجنوبية مقابل أبراج البيت", "من الأبواب الرئيسية المميزة بالمآذن"],
      location: "الجهة الجنوبية من المسجد الحرام."
    },
    en: {
      name: "King Abdulaziz Gate", tagline: "A main gate, recognisable by its two minarets",
      history: "A gate of the Saudi expansions, named after King Abdulaziz Al Saud.",
      significance: "One of the main entry and exit gates designated by the General Authority for the Care of the Two Holy Mosques.",
      access: "The Authority designates separate routes for people with disabilities and the elderly. Ask the stewards or use the Nusuk app for the nearest accessible entrance.",
      facts: ["Gate number: 1", "On the south side, facing the Abraj Al-Bait towers", "One of the main gates marked by minarets"],
      location: "South side of the Sacred Mosque."
    },
    sources: [["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"], ["Dalil Saudi, 30 Apr 2025", "https://dalylsaudi.com/news448345.html"]]
  },
  {
    id: "g-ajyad", number: "5", main: false, coords: [39.82679, 21.4211], precision: "approx", cats: ["other"],
    view: { zoom: 18, pitch: 50, bearing: 20 }, photo: { src: "images/gates/bab-ajyad.jpg", pos: "center 30%", credit: "Photo supplied for this site; original source unknown", page: "" },
    ar: {
      name: "باب أجياد", tagline: "مدخل من جهة حي أجياد",
      history: "يحمل اسم حي أجياد جنوب المسجد الحرام، وكان للمسجد قديمًا أبواب تحمل الاسم نفسه.",
      significance: "من الممرات الفرعية إلى المسجد، وعنده سلالم كهربائية.",
      access: "ذكر دليل الرئاسة (1430هـ) وجود سلالم كهربائية عند باب أجياد (5)، ومدخلًا من القبو.",
      facts: ["رقم الباب: 5", "سلالم كهربائية بحسب دليل 1430هـ", "جسر أجياد من مداخل صحن المطاف (2025)"],
      location: "الجهة الجنوبية، جهة أجياد."
    },
    en: {
      name: "Ajyad Gate", tagline: "An entrance from the Ajyad district",
      history: "Named after the Ajyad district south of the mosque; the old mosque also had gates of this name.",
      significance: "A secondary passage into the mosque, with escalators.",
      access: "The Presidency's 1430 AH guide lists escalators at Ajyad Gate (5) and a basement entrance.",
      facts: ["Gate number: 5", "Escalators per the 1430 AH guide", "Ajyad Bridge leads to the mataf (2025)"],
      location: "South side, toward Ajyad."
    },
    sources: [["Presidency visitor guide 1430 AH (via Qiblat al-Dunya)", "https://makkawi.azurewebsites.net/Article/688"], ["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"]]
  },
  {
    id: "g-safa", number: "13", main: false, coords: [39.82743, 21.42165], precision: "approx", cats: ["masa"],
    view: { zoom: 18, pitch: 50, bearing: 60 }, photo: { src: "images/gates/bab-al-safa.jpg", credit: "Photo supplied for this site; original source unknown", page: "" },
    ar: {
      name: "باب الصفا", tagline: "عند طرف المسعى من جهة الصفا",
      history: "يحمل اسم جبل الصفا، وكان للمسجد قبل التوسعات السعودية باب بالاسم نفسه يُعرف أيضًا بباب بني مخزوم.",
      significance: "من أبواب الخروج من منطقة المسعى في الدورين الأرضي والأول بحسب تنظيم 2025.",
      access: "يقود إلى جهة الصفا. وذكر دليل 1430هـ مصاعد عند الباب 11 المؤدي إلى الصفا.",
      facts: ["رقم الباب: 13 (سعودي جازيت 2025)", "ورد برقم 11 في دليل 1430هـ", "مخرج من المسعى"],
      location: "الجهة الشرقية الجنوبية عند الصفا."
    },
    en: {
      name: "Al-Safa Gate", tagline: "At the Safa end of the Mas'a",
      history: "Named after Mount Safa. Before the Saudi expansions, the mosque had a gate of the same name, also called Bab Bani Makhzum.",
      significance: "An exit from the Mas'a on the ground and first floors under the 2025 arrangements.",
      access: "Leads to the Safa side. The 1430 AH guide lists lifts at gate 11 toward Safa.",
      facts: ["Gate number: 13 (Saudi Gazette, 2025)", "Listed as 11 in the 1430 AH guide", "An exit from the Mas'a"],
      location: "Southeast side, at Safa."
    },
    sources: [["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"], ["Presidency visitor guide 1430 AH (via Qiblat al-Dunya)", "https://makkawi.azurewebsites.net/Article/688"]]
  },
  {
    id: "g-salam", number: null, main: false, coords: [39.82776, 21.4242], precision: "approx", cats: ["masa"],
    view: { zoom: 18, pitch: 50, bearing: 80 }, photo: { src: "images/gates/bab-al-salam.jpg", pos: "center top", credit: "Saudi Press Agency (SPA)", page: "" },
    ar: {
      name: "باب السلام", tagline: "باب الدخول التقليدي للقادمين أول مرة",
      history: "يحمل اسم باب السلام التاريخي الذي عُرف أيضًا بباب بني شيبة، وجدده السلطان سليمان القانوني.",
      significance: "اعتاد الزوار القادمون أول مرة الدخول منه، ويدخل منه الحجاج لطواف القدوم.",
      access: "ذكر دليل 1430هـ مدخلًا للقبو عند باب السلام.",
      facts: ["رقم الباب: غير متحقق منه", "يقع بين الصفا والمروة، أقرب إلى المروة", "مدخل للقبو بحسب دليل 1430هـ"],
      location: "الجهة الشرقية على المسعى."
    },
    en: {
      name: "Bab al-Salam", tagline: "The traditional gate for first-time visitors",
      history: "Carries the name of the historic Bab al-Salam, also known as Bab Bani Shaybah, renewed by Sultan Suleiman the Magnificent.",
      significance: "First-time visitors traditionally enter here, and pilgrims use it for the Tawaf of Arrival.",
      access: "The 1430 AH guide lists a basement entrance at Bab al-Salam.",
      facts: ["Gate number: not verified", "Between Safa and Marwah, closer to Marwah", "Basement entrance per the 1430 AH guide"],
      location: "East side, on the Mas'a."
    },
    sources: [["Wikipedia: Baab-al-Salaam", "https://en.wikipedia.org/wiki/Baab-al-Salaam"], ["Presidency visitor guide 1430 AH (via Qiblat al-Dunya)", "https://makkawi.azurewebsites.net/Article/688"]]
  },
  {
    id: "g-marwah", number: null, main: false, coords: [39.82717, 21.42518], precision: "approx", cats: ["masa"],
    view: { zoom: 18, pitch: 50, bearing: 60 }, photo: {"src": "images/places/masa-1.jpg", "credit": "Tahir mq, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mas%27aa2.jpg", "note": {"ar": "صورة ذات صلة: المسعى من الداخل، وليست صورة للباب نفسه.", "en": "Related view: inside the Mas'a. This is not a photo of the gate itself."}},
    ar: {
      name: "باب المروة", tagline: "عند طرف المسعى من جهة المروة",
      history: "يحمل اسم جبل المروة الذي ينتهي عنده السعي.",
      significance: "من مخارج المسعى بحسب تنظيم 2025، وبقربه جسر المروة وجسر المروة لعربات ذوي الإعاقة.",
      access: "جسر المروة المخصص للعربات من مخارج المسعى (2025).",
      facts: ["رقم الباب: غير متحقق منه", "مخرج من المسعى", "بجوار جسر المروة للعربات"],
      location: "الجهة الشمالية الشرقية عند المروة."
    },
    en: {
      name: "Al-Marwah Gate", tagline: "At the Marwah end of the Mas'a",
      history: "Named after Mount Marwah, where the sa'i ends.",
      significance: "An exit from the Mas'a under the 2025 arrangements, beside the Marwah Bridge and the Marwah Wheelchair Bridge.",
      access: "The Al-Marwah Wheelchair Bridge is a designated exit from the Mas'a (2025).",
      facts: ["Gate number: not verified", "An exit from the Mas'a", "Next to the Marwah Wheelchair Bridge"],
      location: "Northeast side, at Marwah."
    },
    sources: [["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"]]
  },
  {
    id: "g-fath", number: "45", main: true, coords: [39.82647, 21.4255], precision: "approx", cats: ["main"],
    view: { zoom: 18, pitch: 50, bearing: 180 }, photo: {"src": "images/places/haram-main-gate-night.jpg", "pos": "center 30%", "credit": "Md iet, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:One_of_main_entrance_Grand_mosque_of_Kaaba.jpg", "note": {"ar": "صورة ذات صلة: أحد الأبواب الرئيسية للمسجد الحرام، ولم يُحدَّد اسمه في مصدر الصورة. ليست صورة مؤكدة لهذا الباب.", "en": "Related view: one of the Sacred Mosque's main gates; the photo's source doesn't say which. It is not a confirmed photo of this gate."}},
    ar: {
      name: "باب الفتح", tagline: "أحد الأبواب الخمسة الرئيسية",
      history: "من أبواب التوسعة السعودية في الجهة الشمالية.",
      significance: "من الأبواب الخمسة الرئيسية المميزة بالمآذن.",
      access: "حددت الهيئة مسارات خاصة لذوي الإعاقة وكبار السن ضمن تنظيم الأبواب.",
      facts: ["رقم الباب: 45", "في الساحة الشمالية", "من الأبواب الخمسة الرئيسية"],
      location: "الجهة الشمالية من المسجد الحرام."
    },
    en: {
      name: "Al-Fath Gate", tagline: "One of the five main gates",
      history: "A gate of the Saudi expansions on the north side.",
      significance: "One of the five main gates marked by minarets.",
      access: "The Authority designates separate routes for people with disabilities and the elderly.",
      facts: ["Gate number: 45", "In the northern courtyard", "One of the five main gates"],
      location: "North side of the Sacred Mosque."
    },
    sources: [["Dalil Saudi, 30 Apr 2025", "https://dalylsaudi.com/news448345.html"], ["Presidency visitor guide 1430 AH (via Qiblat al-Dunya)", "https://makkawi.azurewebsites.net/Article/688"]]
  },
  {
    id: "g-umrah", number: "62", main: true, coords: [39.82443, 21.4255], precision: "approx", cats: ["main"],
    view: { zoom: 18, pitch: 50, bearing: 150 }, photo: {"src": "images/places/haram-main-gate-day.jpg", "pos": "center 40%", "credit": "Tevfik Teker, CC BY 3.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Al_Masjid_Al_Haram_-_panoramio.jpg", "note": {"ar": "صورة ذات صلة: أحد الأبواب الرئيسية للمسجد الحرام، ولم يُحدَّد اسمه في مصدر الصورة. ليست صورة مؤكدة لهذا الباب.", "en": "Related view: one of the Sacred Mosque's main gates; the photo's source doesn't say which. It is not a confirmed photo of this gate."}},
    ar: {
      name: "باب العمرة", tagline: "أحد الأبواب الخمسة الرئيسية",
      history: "يحمل اسم باب العمرة التاريخي الذي عُرف قديمًا بباب بني سهم، وسُمي كذلك لأن المعتمرين القادمين من التنعيم كانوا يدخلون منه.",
      significance: "من الأبواب الخمسة الرئيسية المميزة بالمآذن.",
      access: "ذكر دليل 1430هـ سلالم كهربائية عند الباب 74 في الساحة الشمالية الغربية قرب باب العمرة.",
      facts: ["رقم الباب: 62", "في الجهة الشمالية الغربية", "من الأبواب الخمسة الرئيسية"],
      location: "الجهة الشمالية الغربية من المسجد الحرام."
    },
    en: {
      name: "Al-Umrah Gate", tagline: "One of the five main gates",
      history: "Carries the name of the historic Bab al-Umrah, formerly Bab Bani Sahm, so called because Umrah pilgrims coming from al-Taneem entered through it.",
      significance: "One of the five main gates marked by minarets.",
      access: "The 1430 AH guide lists escalators at gate 74 in the northwest courtyard near Al-Umrah Gate.",
      facts: ["Gate number: 62", "On the northwest side", "One of the five main gates"],
      location: "Northwest side of the Sacred Mosque."
    },
    sources: [["Dalil Saudi, 30 Apr 2025", "https://dalylsaudi.com/news448345.html"], ["Okaz, 28 Jan 2012 (historic name)", "https://www.okaz.com.sa/article/449627"]]
  },
  {
    id: "g-kfahd", number: "79", main: true, coords: [39.82287, 21.4233], precision: "approx", cats: ["main"],
    view: { zoom: 18, pitch: 50, bearing: 90 }, photo: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/King_Fahd_Gate_Haram.jpg/1280px-King_Fahd_Gate_Haram.jpg", credit: "King Eliot, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:King_Fahd_Gate_Haram.jpg" },
    ar: {
      name: "باب الملك فهد", tagline: "مدخل توسعة الملك فهد",
      history: "أُنشئ ضمن توسعة الملك فهد (1986–1994م) التي أضافت جناحًا جديدًا وساحات للصلاة، ويُدخل منه إلى الجناح الجديد.",
      significance: "من الأبواب الرئيسية التي حددتها الهيئة للدخول والخروج.",
      access: "ذكر دليل 1430هـ سلالم كهربائية عند باب الملك فهد (92) ومدخلًا للقبو باسم باب الملك فهد.",
      facts: ["رقم الباب: 79", "في الجهة الغربية", "أُضيف ضمن توسعة الملك فهد"],
      location: "الجهة الغربية من المسجد الحرام."
    },
    en: {
      name: "King Fahd Gate", tagline: "Entrance to the King Fahd expansion",
      history: "Built as part of King Fahd's expansion (1986–1994), which added a new wing and outdoor prayer areas; the new wing is entered through this gate.",
      significance: "One of the main entry and exit gates designated by the Authority.",
      access: "The 1430 AH guide lists escalators at King Fahd (92) and a King Fahd basement entrance.",
      facts: ["Gate number: 79", "On the west side", "Added in the King Fahd expansion"],
      location: "West side of the Sacred Mosque."
    },
    sources: [["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"], ["Wikipedia: Masjid al-Haram", "https://en.wikipedia.org/wiki/Masjid_al-Haram"]]
  },
  {
    id: "g-kabdullah", number: "100", main: true, coords: [39.8262, 21.4284], precision: "approx", cats: ["main"],
    view: { zoom: 17.4, pitch: 50, bearing: 180 }, photo: {"src": "images/places/king-abdullah-expansion-interior.jpg", "credit": "BlackHole360, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Interior_of_the_Third_Expansion.jpg", "note": {"ar": "صورة ذات صلة: من داخل توسعة الملك عبدالله، وليست صورة للباب نفسه.", "en": "Related view: inside the King Abdullah expansion. This is not a photo of the gate itself."}},
    video: "https://x.com/SulimanXl/status/1816015542592979254?s=08",
    ar: {
      name: "باب الملك عبدالله", tagline: "مدخل توسعة الملك عبدالله الشمالية",
      history: "يقع في التوسعة الشمالية التي أُعلن عنها في عهد الملك عبدالله بن عبدالعزيز عام 2008م، وسُمي باسمه.",
      significance: "من الأبواب الرئيسية التي حددتها الهيئة للدخول والخروج، ويُستدل عليه بمئذنتيه.",
      access: "حددت الهيئة مسارات خاصة لذوي الإعاقة وكبار السن ضمن تنظيم الأبواب.",
      more: [
        "يعدّ باب الملك عبدالله بن عبدالعزيز أعلى أبواب المسجد الحرام والأكبر على مستوى العالم بحسب الهيئة العامة للعناية بالمسجد الحرام والمسجد النبوي.",
        "وأبانت الهيئة أن عدد أبواب المسجد الحرام يبلغ 210 بوابات، زُوِّدت بلوحات رقمية إرشادية تضيء باللون الأخضر حال وجود إمكانية لدخول المصلين، وتضيء باللون الأحمر حال اكتمال الطاقة الاستيعابية للمسجد الحرام."
      ],
      facts: ["رقم الباب: 100", "في التوسعة الشمالية", "من الأبواب الرئيسية المميزة بالمآذن"],
      location: "الجهة الشمالية، في توسعة الملك عبدالله."
    },
    en: {
      name: "King Abdullah Gate", tagline: "Entrance to the King Abdullah northern expansion",
      history: "In the northern expansion announced under King Abdullah bin Abdulaziz in 2008, and named after him.",
      significance: "One of the main entry and exit gates designated by the Authority, recognisable by its minarets.",
      access: "The Authority designates separate routes for people with disabilities and the elderly.",
      more: [
        "According to the General Authority for the Care of the Grand Mosque and the Prophet\u2019s Mosque, King Abdullah bin Abdulaziz Gate is the tallest gate of the Grand Mosque and the largest gate in the world.",
        "The authority also stated that the Grand Mosque has 210 gates equipped with digital guidance signs. These signs illuminate green when worshippers can enter and red when the mosque has reached its maximum capacity."
      ],
      facts: ["Gate number: 100", "In the northern expansion", "One of the main gates marked by minarets"],
      location: "North side, in the King Abdullah expansion."
    },
    sources: [["General Authority for the Care of the Grand Mosque and the Prophet\u2019s Mosque", "https://alharamain.gov.sa/"], ["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"], ["Wikipedia: Masjid al-Haram", "https://en.wikipedia.org/wiki/Masjid_al-Haram"]]
  },
  {
    id: "g-nabi", number: null, main: false, coords: null, precision: "pending", cats: ["masa"], photo: {"src": "images/places/masa-2.jpg", "credit": "Tahir mq, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Mas%27aa3.jpg", "note": {"ar": "صورة ذات صلة: المسعى من الداخل، وليست صورة للباب نفسه.", "en": "Related view: inside the Mas'a. This is not a photo of the gate itself."}},
    ar: {
      name: "باب النبي محمد ﷺ", tagline: "من مخارج منطقة المسعى",
      history: "يحمل اسم باب النبي التاريخي، الذي ذُكر أن النبي ﷺ كان يدخل منه ويخرج من بيته في زقاق العطارين.",
      significance: "من مخارج المسعى في الدورين الأرضي والأول بحسب تنظيم 2025.",
      access: "لم نتحقق من معلومات الوصول لهذا الباب.",
      facts: ["رقم الباب: غير متحقق منه", "الموقع الدقيق: بانتظار التحقق", "مخرج من المسعى"],
      location: "منطقة المسعى."
    },
    en: {
      name: "Prophet Muhammad ﷺ Gate", tagline: "An exit from the Mas'a area",
      history: "Carries the name of the historic Bab al-Nabi, through which, according to tradition, the Prophet ﷺ came and went from his house in Zuqaq al-Attarin.",
      significance: "An exit from the Mas'a on the ground and first floors under the 2025 arrangements.",
      access: "Accessibility details for this gate are not verified.",
      facts: ["Gate number: not verified", "Exact position: pending verification", "An exit from the Mas'a"],
      location: "The Mas'a area."
    },
    sources: [["Saudi Gazette, 21 Mar 2025", "https://saudigazette.com.sa/article/650342/SAUDI-ARABIA/Key-gates-and-bridges-designated-at-Grand-Mosque-to-manage-Ramadan-crowds"], ["Qiblat al-Dunya: old gates", "https://makkawi.azurewebsites.net/Article/93"]]
  }
];
