// Landmark data for معالم مكة | Makkah Landmarks
// Coordinates: [longitude, latitude]. Each point was checked against Esri World Imagery.
// Facts are drawn from the sources listed per landmark; nothing here is estimated unless marked "≈".
window.LANDMARKS = [
  {
    id: "haram",
    coords: [39.8262, 21.4225],
    cats: ["religious", "historical", "cultural"],
    view: { zoom: 16.4, pitch: 62, bearing: -20 },
    photo: { src: "img/haram.jpg", credit: "Unknown author, CC0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Masjid-al-haram-1-1024x602.jpg" },
    ar: {
      name: "المسجد الحرام",
      tagline: "أقدس بقاع الأرض وقبلة المسلمين",
      history: "تتوسطه الكعبة المشرفة التي رفع قواعدها إبراهيم وإسماعيل عليهما السلام. بدأت توسعاته في عهد الخليفة عمر بن الخطاب رضي الله عنه، وتتابعت عبر العصور الأموية والعباسية والعثمانية، ثم جاءت التوسعات السعودية الكبرى منذ عام 1955م.",
      significance: "أعظم المساجد وأقدسها في الإسلام، والكعبة قبلة المسلمين في صلاتهم حول العالم. فيه يؤدي الحجاج والمعتمرون الطواف والسعي، وتُضاعف فيه الصلاة.",
      facts: [
        "الكعبة في وسطه، والحجر الأسود في ركنها الشرقي",
        "يضم مقام إبراهيم وبئر زمزم على بعد نحو 20 م شرق الكعبة",
        "يصل المسعى بين الصفا والمروة",
        "بلغت مساحته نحو 356,800 م² عام 2008م، وتستمر التوسعة"
      ],
      location: "قلب مكة المكرمة في وادي إبراهيم، وهو مركز الخريطة."
    },
    en: {
      name: "Al-Masjid Al-Haram",
      tagline: "The Sacred Mosque and qibla of Muslims",
      history: "At its centre stands the Kaaba, whose foundations Islamic tradition attributes to Ibrahim and Ismail. Expansion began under Caliph Umar ibn al-Khattab and continued through the Umayyad, Abbasid and Ottoman eras, followed by major Saudi expansions from 1955.",
      significance: "The holiest mosque in Islam. The Kaaba is the qibla Muslims face in prayer worldwide, and pilgrims perform tawaf and sa'i here during Hajj and Umrah.",
      facts: [
        "The Kaaba sits at its centre, with the Black Stone in its eastern corner",
        "Includes Maqam Ibrahim and the Zamzam well, about 20 m east of the Kaaba",
        "Encloses the Mas'a walkway between Safa and Marwa",
        "Covered about 356,800 m² in 2008, with expansion ongoing"
      ],
      location: "The heart of Makkah, in the valley of Ibrahim, at the centre of the map."
    },
    sources: [
      ["Wikipedia: Masjid al-Haram", "https://en.wikipedia.org/wiki/Masjid_al-Haram"],
      ["Agency for the Two Holy Mosques: interactive maps", "https://alharamain.gov.sa/public/?page=interactive_maps_ar"]
    ]
  },
  {
    id: "hira",
    coords: [39.8594, 21.4575],
    cats: ["religious", "historical"],
    view: { zoom: 16.2, pitch: 66, bearing: 150 },
    photo: { src: "img/hira.jpg", credit: "saudipics, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Hira_Cave.jpg" },
    ar: {
      name: "غار حراء",
      tagline: "موضع نزول الوحي الأول",
      history: "كان النبي ﷺ يخلو فيه للتعبد قبل البعثة، وفيه نزل عليه جبريل عليه السلام بأول آيات القرآن الكريم: ﴿اقرأ باسم ربك الذي خلق﴾، نحو عام 610م.",
      significance: "يرتبط ببداية الرسالة ونزول الوحي، ولذلك يقصده كثير من الزوار للاطلاع على هذا الموضع التاريخي، وليست زيارته من مناسك الحج أو العمرة.",
      facts: [
        "نزلت فيه الآيات الخمس الأولى من سورة العلق",
        "طوله نحو 3.7 م وعرضه نحو 1.6 م",
        "مدخله نحو الشمال، وداخله متجه نحو الكعبة",
        "يتسع لنحو خمسة أشخاص فقط"
      ],
      location: "قرب قمة جبل النور، شمال شرق المسجد الحرام."
    },
    en: {
      name: "Cave of Hira",
      tagline: "Where the first revelation descended",
      history: "Before prophethood, the Prophet ﷺ would retreat here for worship. Here the angel Jibril brought the first verses of the Quran, \"Read in the name of your Lord who created\", around 610 CE.",
      significance: "It marks the beginning of the revelation, and many visitors come to see it. Visiting it is not part of the Hajj or Umrah rites.",
      facts: [
        "The first five verses of Surat al-Alaq were revealed here",
        "About 3.7 m long and 1.6 m wide",
        "Its entrance faces north and its interior points toward the Kaaba",
        "Room for only about five people"
      ],
      location: "Near the summit of Jabal al-Nour, northeast of the Sacred Mosque."
    },
    sources: [
      ["Wikipedia: Jabal al-Nour", "https://en.wikipedia.org/wiki/Jabal_al-Nour"],
      ["Saudipedia: Jabal Al-Nour", "https://saudipedia.com/en/jabal-al-nour"]
    ]
  },
  {
    id: "nour",
    coords: [39.86139, 21.45806],
    cats: ["historical", "cultural"],
    view: { zoom: 14.6, pitch: 68, bearing: 200 },
    photo: { src: "img/nour.jpg", credit: "Kaliper1, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Jabbal_An-Nour_(2024).jpg" },
    ar: {
      name: "جبل النور",
      tagline: "جبل الوحي وحاضن غار حراء",
      history: "عُرف قديمًا بجبل حراء، وسُمّي جبل النور لارتباطه بنزول الوحي في الغار القريب من قمته. ظل معلمًا بارزًا في أفق مكة بقمته الحادة.",
      significance: "من أبرز المعالم التاريخية في مكة، وحوله اليوم حي حراء الثقافي الذي يعرّف الزوار بقصة الوحي.",
      facts: [
        "يرتفع نحو 642 م فوق سطح البحر",
        "يقع شمال شرق المسجد الحرام",
        "حي حراء الثقافي يمتد على أكثر من 67,000 م²",
        "يضم الحي معرض الوحي ومتحف القرآن الكريم"
      ],
      location: "شمال شرق مكة المكرمة، ويقع حي حراء الثقافي عند سفحه."
    },
    en: {
      name: "Jabal Al-Nour",
      tagline: "The Mountain of Light, home of Hira",
      history: "Known historically as Mount Hira, it was named the Mountain of Light for the revelation received in the cave near its summit. Its sharp peak has long been a landmark on Makkah's skyline.",
      significance: "One of Makkah's best-known historic landmarks. The Hira Cultural District at its foot now tells visitors the story of the revelation.",
      facts: [
        "Rises about 642 m above sea level",
        "Northeast of the Sacred Mosque",
        "Hira Cultural District covers more than 67,000 m²",
        "The district includes the Revelation Exhibition and Holy Quran Museum"
      ],
      location: "Northeast Makkah, with the Hira Cultural District at its foot."
    },
    sources: [
      ["Saudipedia: Jabal Al-Nour", "https://saudipedia.com/en/jabal-al-nour"],
      ["Wikipedia: Jabal al-Nour", "https://en.wikipedia.org/wiki/Jabal_al-Nour"]
    ]
  },
  {
    id: "thawr",
    coords: [39.85083, 21.3775],
    cats: ["religious", "historical"],
    view: { zoom: 14.8, pitch: 66, bearing: 20 },
    photo: { src: "img/thawr.jpg", credit: "Public domain, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Sevrmagara.JPG" },
    ar: {
      name: "غار ثور",
      tagline: "ملجأ الهجرة النبوية",
      history: "لجأ إليه النبي ﷺ وصاحبه أبو بكر الصديق رضي الله عنه في بداية الهجرة إلى المدينة عام 622م، ومكثا فيه ثلاث ليالٍ حتى خفّ طلب قريش لهما.",
      significance: "ذكره القرآن الكريم في قوله تعالى: ﴿ثاني اثنين إذ هما في الغار﴾ (التوبة: 40)، والهجرة التي بدأت منه هي مبدأ التقويم الهجري.",
      facts: [
        "يقع في جبل ثور، ويبلغ ارتفاع الجبل نحو 750 م",
        "مكث فيه النبي ﷺ وأبو بكر ثلاث ليالٍ",
        "الهجرة عام 622م بداية التقويم الهجري",
        "ورد ذكره في سورة التوبة، الآية 40"
      ],
      location: "جنوب مكة المكرمة، في جبل ثور."
    },
    en: {
      name: "Cave of Thawr",
      tagline: "Refuge of the Hijrah",
      history: "The Prophet ﷺ and his companion Abu Bakr al-Siddiq sheltered here at the start of the migration to Madinah in 622 CE, staying three nights until the Quraysh search eased.",
      significance: "The Quran refers to it: \"the second of two, when they were in the cave\" (al-Tawbah 9:40). The Hijrah that began here marks the start of the Islamic calendar.",
      facts: [
        "Located on Jabal Thawr, which rises about 750 m",
        "The Prophet ﷺ and Abu Bakr stayed three nights",
        "The Hijrah of 622 CE begins the Hijri calendar",
        "Mentioned in Surat al-Tawbah, verse 40"
      ],
      location: "South of Makkah, on Jabal Thawr."
    },
    sources: [
      ["Wikipedia: Jabal Thawr", "https://en.wikipedia.org/wiki/Jabal_Thawr"],
      ["Quran 9:40", "https://quran.com/9/40"]
    ]
  },
  {
    id: "arafat",
    coords: [39.98389, 21.35472],
    cats: ["religious"],
    view: { zoom: 15.4, pitch: 64, bearing: -40 },
    photo: { src: "img/arafat.jpg", credit: "Fahad Faisal, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Jabal-e-Rehmat_(Mount_of_Mercy)_Mount_Arafat.jpg" },
    ar: {
      name: "جبل عرفات",
      tagline: "جبل الرحمة وموقف يوم عرفة",
      history: "وقف النبي ﷺ بعرفة في حجة الوداع سنة 10هـ (632م)، ومنذ ذلك الحين يجتمع الحجاج في صعيدها كل عام. والجبل المعروف بجبل الرحمة تلّ في شمال السهل.",
      significance: "الوقوف بعرفة ركن الحج الأعظم، لقوله ﷺ: «الحج عرفة». يجتمع فيه الحجاج يوم التاسع من ذي الحجة من الزوال حتى الغروب.",
      facts: [
        "يرتفع جبل الرحمة نحو 65 إلى 70 م عن السهل",
        "عرفات المشعر الوحيد الواقع خارج حدود الحرم",
        "يبعد نحو 20 كم جنوب شرق مكة",
        "يوم عرفة هو التاسع من ذي الحجة"
      ],
      location: "جنوب شرق مكة على الطريق إلى الطائف، بعد مزدلفة."
    },
    en: {
      name: "Mount Arafat",
      tagline: "Jabal al-Rahmah, the standing of Arafah",
      history: "The Prophet ﷺ stood at Arafat during the Farewell Hajj in 10 AH (632 CE), and pilgrims have gathered on its plain every year since. The hill known as Jabal al-Rahmah rises at the north of the plain.",
      significance: "Standing at Arafat is the essential pillar of Hajj, as the Prophet ﷺ said: \"Hajj is Arafah.\" Pilgrims gather here on 9 Dhu al-Hijjah from midday until sunset.",
      facts: [
        "Jabal al-Rahmah rises about 65–70 m above the plain",
        "Arafat is the only Hajj site outside the Haram boundary",
        "About 20 km southeast of Makkah",
        "The Day of Arafah is 9 Dhu al-Hijjah"
      ],
      location: "Southeast of Makkah on the road to Taif, beyond Muzdalifah."
    },
    sources: [
      ["Wikipedia: Mount Arafat", "https://en.wikipedia.org/wiki/Mount_Arafat"],
      ["Saudipedia: Arafat ritual site", "https://saudipedia.com/en/arafat-ritual-site"]
    ]
  },
  {
    id: "namirah",
    coords: [39.9662, 21.3526],
    cats: ["religious", "historical"],
    view: { zoom: 16.2, pitch: 60, bearing: 30 },
    photo: { src: "img/namirah.jpg", credit: "Ilhamnobi, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Masjid_al-Namira.jpg" },
    ar: {
      name: "مسجد نمرة",
      tagline: "منبر خطبة يوم عرفة",
      history: "بُني في منتصف القرن الثاني الهجري في الموضع الذي خطب فيه النبي ﷺ يوم عرفة في حجة الوداع، ثم توالت توسعاته حتى التوسعة السعودية الكبرى.",
      significance: "تُلقى منه خطبة عرفة كل عام، وتُصلّى فيه الظهر والعصر جمعًا وقصرًا يوم التاسع من ذي الحجة.",
      facts: [
        "مساحته نحو 110,000 م²",
        "له ست مآذن بارتفاع نحو 60 م وثلاث قباب",
        "مقدمته في وادي عُرَنة خارج حدود عرفة، وحدّ عرفة معلَّم داخله",
        "سُمّي بجبل نمرة القريب منه غربًا"
      ],
      location: "على الحد الغربي لمشعر عرفات."
    },
    en: {
      name: "Namirah Mosque",
      tagline: "Pulpit of the Arafah sermon",
      history: "Built in the middle of the 2nd century AH where the Prophet ﷺ gave his sermon on the Day of Arafah during the Farewell Hajj, then expanded repeatedly up to the major Saudi expansion.",
      significance: "The Arafah sermon is delivered here every year, and Dhuhr and Asr are prayed together and shortened on 9 Dhu al-Hijjah.",
      facts: [
        "Covers about 110,000 m²",
        "Six minarets about 60 m tall and three domes",
        "Its front lies in Wadi Uranah outside Arafat; the boundary is marked inside",
        "Named after the small Mount Namirah to its west"
      ],
      location: "On the western edge of Arafat."
    },
    sources: [
      ["Saudi General Authority for Awqaf: Namirah Mosque", "https://awqaf.gov.sa/en/endowment-models/nemra-mosque"],
      ["Saudipedia: Arafat ritual site", "https://saudipedia.com/en/arafat-ritual-site"],
      ["Madain Project: Masjid al-Nimrah", "https://madainproject.com/masjid_al_nimrah_(arafat)"]
    ]
  },
  {
    id: "jinn",
    coords: [39.828944, 21.433389],
    cats: ["religious", "historical"],
    view: { zoom: 17, pitch: 60, bearing: -30 },
    photo: { src: "img/jinn.jpg", credit: "Sadrettin, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Mosque_of_the_Jinn_01.jpg" },
    ar: {
      name: "مسجد الجن",
      tagline: "حيث استمع الجن إلى القرآن",
      history: "من أقدم مساجد مكة، ويُعرف أيضًا بمسجد البيعة ومسجد الحَرَس؛ لأن حرس مكة كانوا يطوفون حتى هذا الموضع. آخر تجديداته في عهد الملك فهد عام 2000م.",
      significance: "يرتبط بالموضع الذي استمع فيه نفر من الجن إلى تلاوة النبي ﷺ فآمنوا، وهو ما ورد في سورة الجن.",
      facts: [
        "يُسمى أيضًا مسجد البيعة ومسجد الحرس",
        "ورد خبر الجن في سورة الجن",
        "يقع في حي الغزة على طريق عمر بن الخطاب (الدائري الثاني)",
        "من أقرب المساجد إلى المسجد الحرام"
      ],
      location: "شمال المسجد الحرام، بجوار مقبرة المعلاة."
    },
    en: {
      name: "Masjid Al-Jinn",
      tagline: "Where the jinn listened to the Quran",
      history: "One of Makkah's oldest mosques, also called the Mosque of Allegiance and the Mosque of the Guards, since the city's guards patrolled up to this point. Its latest renovation was under King Fahd in 2000.",
      significance: "It marks where a group of jinn listened to the Prophet's ﷺ recitation and believed, as told in Surat al-Jinn.",
      facts: [
        "Also known as Masjid al-Bay'ah and Masjid al-Haras",
        "The account appears in Surat al-Jinn",
        "In al-Ghazzah district on Umar ibn al-Khattab Road (Second Ring Road)",
        "One of the closest mosques to the Sacred Mosque"
      ],
      location: "North of the Sacred Mosque, beside al-Mu'alla Cemetery."
    },
    sources: [
      ["Wikipedia: Mosque of the Jinn", "https://en.wikipedia.org/wiki/Mosque_of_the_Jinn"],
      ["Saudipedia: Al-Jinn Mosque", "https://saudipedia.com/en/al-jinn-mosque"]
    ]
  },
  {
    id: "taneem",
    coords: [39.8013, 21.4677],
    cats: ["religious"],
    view: { zoom: 16.6, pitch: 60, bearing: 40 },
    photo: { src: "img/taneem.jpg", credit: "GusJuned, CC BY-SA 3.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Al_Ayesha_Mosque,_Taniem,_Mecca,_Saudi_Arabia_-_panoramio.jpg" },
    ar: {
      name: "مسجد التنعيم",
      tagline: "مسجد عائشة وميقات أهل مكة للعمرة",
      history: "يُعرف بمسجد السيدة عائشة رضي الله عنها، إذ أحرمت منه بالعمرة في حجة الوداع بأمر النبي ﷺ، وخرج معها أخوها عبد الرحمن بن أبي بكر. وبناؤه الحالي من عهد الملك فهد.",
      significance: "يقع على حدود الحرم في الحِلّ، وهو أقرب موضع يُحرم منه المقيمون داخل حدود الحرم لأداء العمرة.",
      facts: [
        "يُسمى أيضًا مسجد عائشة",
        "مساحة مبنى الصلاة نحو 6,000 م² ضمن موقع يقارب 84,000 م²",
        "يتسع لنحو 15,000 مصلٍّ",
        "له مئذنتان شاهقتان"
      ],
      location: "شمال غرب مكة على طريق المدينة المنورة."
    },
    en: {
      name: "Al-Taneem Mosque",
      tagline: "Masjid Aisha, where Makkah's residents enter ihram",
      history: "Known as the Mosque of Aisha, since she entered ihram for Umrah here during the Farewell Hajj on the Prophet's ﷺ instruction, accompanied by her brother Abd al-Rahman ibn Abi Bakr. The current building dates from King Fahd's reign.",
      significance: "It lies on the Haram boundary, and it is the nearest place for people inside the Haram to enter ihram for Umrah.",
      facts: [
        "Also called Masjid Aisha",
        "Prayer hall of about 6,000 m² on a site of about 84,000 m²",
        "Holds about 15,000 worshippers",
        "Two tall minarets"
      ],
      location: "Northwest Makkah, on the road to Madinah."
    },
    sources: [
      ["Wikipedia: Masjid at-Taneem", "https://en.wikipedia.org/wiki/Masjid_at-Taneem"],
      ["Madain Project: Masjid al-Taneem", "https://www.madainproject.com/masjid_al_taneem"],
      ["Saudipedia: Masjid al-Taneem", "https://saudipedia.com/en/article/478/religion/mosques/masjid-al-taneem"]
    ]
  },
  {
    id: "mualla",
    coords: [39.829213, 21.436991],
    cats: ["historical", "cultural"],
    view: { zoom: 16.8, pitch: 58, bearing: 10 },
    photo: { src: "img/mualla.jpg", credit: "King Eliot, CC BY-SA 4.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Jannat_al_Mualla_Graveyard_Makkah.jpg" },
    ar: {
      name: "مقبرة المعلاة",
      tagline: "مقبرة أهل مكة التاريخية",
      history: "تُعرف أيضًا بالحَجون، وهي من أقدم مقابر مكة. دُفنت فيها أم المؤمنين خديجة بنت خويلد رضي الله عنها، وعدد من أجداد النبي ﷺ وآل بيته وأصحابه.",
      significance: "ترتبط بتاريخ مكة وأسرة النبي ﷺ، ولا تزال مقبرة رئيسية لأهل مكة حتى اليوم.",
      facts: [
        "فيها قبر خديجة بنت خويلد رضي الله عنها",
        "دُفن فيها عبد مناف وعبد المطلب وأبو طالب",
        "ودُفن فيها القاسم ابن النبي ﷺ، وأسماء بنت أبي بكر، وعبد الله بن الزبير",
        "من أسمائها: جنة المعلاة والحجون"
      ],
      location: "شمال المسجد الحرام، قرب مسجد الجن."
    },
    en: {
      name: "Al-Mu'alla Cemetery",
      tagline: "Makkah's historic cemetery",
      history: "Also known as al-Hajun, it is one of Makkah's oldest cemeteries. Khadijah bint Khuwaylid, Mother of the Believers, is buried here, along with ancestors, family and companions of the Prophet ﷺ.",
      significance: "Closely tied to the history of Makkah and the Prophet's ﷺ family, it remains a main cemetery for Makkah's people today.",
      facts: [
        "Burial place of Khadijah bint Khuwaylid",
        "Abd Manaf, Abd al-Muttalib and Abu Talib are buried here",
        "So are al-Qasim son of the Prophet ﷺ, Asma bint Abi Bakr and Abdullah ibn al-Zubayr",
        "Also called Jannat al-Mu'alla and al-Hajun"
      ],
      location: "North of the Sacred Mosque, near Masjid al-Jinn."
    },
    sources: [
      ["Wikipedia: Jannat al-Mu'alla", "https://en.wikipedia.org/wiki/Jannat_al-Mu%27alla"]
    ]
  },
  {
    id: "mina",
    coords: [39.8930, 21.4130],
    cats: ["religious", "cultural"],
    view: { zoom: 14.6, pitch: 62, bearing: -60 },
    photo: { src: "img/mina.jpg", credit: "Omar Chatriwala / Al Jazeera English, CC BY-SA 2.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Some_perspective_on_Mina_-_Flickr_-_Al_Jazeera_English.jpg" },
    ar: {
      name: "منى",
      tagline: "مدينة الخيام ورمي الجمرات",
      history: "وادٍ بين مكة ومزدلفة ارتبط برمي الجمرات إحياءً لسنة إبراهيم عليه السلام. يضم مسجد الخيف ومنشأة الجمرات متعددة الطوابق.",
      significance: "يبيت فيه الحجاج يوم التروية (8 ذو الحجة) وأيام التشريق، ويرمون فيه الجمرات الثلاث.",
      facts: [
        "أكثر من 100,000 خيمة دائمة مقاس كل منها 8 × 8 م",
        "يتسع لما يصل إلى 3 ملايين حاج",
        "فيه ثلاث جمرات: الصغرى والوسطى والعقبة",
        "مساحة مسجد الخيف نحو 20,000 م²"
      ],
      location: "شرق مكة داخل حدود الحرم، بين المسجد الحرام ومزدلفة."
    },
    en: {
      name: "Mina",
      tagline: "The tent city and the Jamarat",
      history: "A valley between Makkah and Muzdalifah tied to the stoning of the Jamarat, recalling the example of Ibrahim. It holds Masjid al-Khayf and the multi-level Jamarat facility.",
      significance: "Pilgrims stay here on the Day of Tarwiyah (8 Dhu al-Hijjah) and the days of Tashriq, and stone the three Jamarat.",
      facts: [
        "More than 100,000 permanent tents, each 8 × 8 m",
        "Room for up to 3 million pilgrims",
        "Three Jamarat: al-Sughra, al-Wusta and al-Aqabah",
        "Masjid al-Khayf covers about 20,000 m²"
      ],
      location: "East of Makkah inside the Haram boundary, between the Sacred Mosque and Muzdalifah."
    },
    sources: [
      ["Wikipedia: Mina, Saudi Arabia", "https://en.wikipedia.org/wiki/Mina,_Saudi_Arabia"],
      ["RCMC: interactive geospatial maps of Makkah", "https://www.rcmc.gov.sa/e-services/interactive-geospatial-maps-of-makkah"]
    ]
  },
  {
    id: "muzdalifah",
    coords: [39.9095, 21.3832],
    cats: ["religious"],
    view: { zoom: 15.4, pitch: 62, bearing: -50 },
    photo: { src: "img/muzdalifah.jpg", credit: "rachmatwhd, CC BY-SA 2.0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Masy%27aril_Haram_Mosque_in_Muzdalifah;_January_2015.jpg" },
    ar: {
      name: "مزدلفة",
      tagline: "المشعر الحرام ومبيت ليلة النحر",
      history: "سهل مفتوح بين منى وعرفات، وفيه مسجد المشعر الحرام. بات فيه النبي ﷺ في حجة الوداع بعد أن أفاض من عرفات.",
      significance: "قال تعالى: ﴿فإذا أفضتم من عرفات فاذكروا الله عند المشعر الحرام﴾ (البقرة: 198). يبيت فيه الحجاج ليلة العاشر من ذي الحجة ويجمعون المغرب والعشاء.",
      facts: [
        "يصلها الحجاج بعد غروب شمس يوم عرفة",
        "يلتقط فيها كثير من الحجاج حصى الجمار",
        "يغادرها الحجاج إلى منى صباح يوم النحر",
        "تبعد عرفات عنها نحو 6 كم"
      ],
      location: "جنوب شرق منى على الطريق إلى عرفات، داخل حدود الحرم."
    },
    en: {
      name: "Muzdalifah",
      tagline: "Al-Mash'ar al-Haram and the night of Nahr",
      history: "An open plain between Mina and Arafat, home to the al-Mash'ar al-Haram mosque. The Prophet ﷺ spent the night here during the Farewell Hajj after leaving Arafat.",
      significance: "\"When you depart from Arafat, remember Allah at al-Mash'ar al-Haram\" (al-Baqarah 2:198). Pilgrims spend the night of 10 Dhu al-Hijjah here and combine Maghrib and Isha.",
      facts: [
        "Pilgrims arrive after sunset on the Day of Arafah",
        "Many pilgrims collect their pebbles for the Jamarat here",
        "Pilgrims leave for Mina on the morning of Eid al-Adha",
        "Arafat is about 6 km away"
      ],
      location: "Southeast of Mina on the road to Arafat, inside the Haram boundary."
    },
    sources: [
      ["Wikipedia: Muzdalifah", "https://en.wikipedia.org/wiki/Muzdalifah"],
      ["Saudipedia: Arafat ritual site", "https://saudipedia.com/en/arafat-ritual-site"],
      ["Quran 2:198", "https://quran.com/2/198"]
    ]
  }
];
