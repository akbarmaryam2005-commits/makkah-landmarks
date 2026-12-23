// أبواب الحرم القديمة | Historical gates of al-Masjid al-Haram
// Main list: the 19 gates (39 arches) described by the Makkan historian Abdullah Ghazi before the first Saudi
// expansion, as quoted in Okaz (28 Jan 2012). Construction dates for the northern gates come from
// Qiblat al-Dunya's article on the northern side. Map positions are SCHEMATIC: they only show the side of
// the old mosque each gate stood on, in the order the historians list them. They are not surveyed locations.
// status: "continues" = the name is carried by a gate today; "renamed" = known in its time by a later name;
// "gone" = not found in today's gate lists (fate of the structure not documented here).
window.OLDGATE_ERAS = [
  { id: "mahdi", ar: "المهدي العباسي", en: "Abbasid, al-Mahdi", date: { ar: "نحو 160هـ", en: "c. 160 AH / 777 CE" } },
  { id: "mutadid", ar: "المعتضد العباسي", en: "Abbasid, al-Mu'tadid", date: { ar: "281هـ", en: "281 AH / 894 CE" } },
  { id: "ottoman", ar: "التجديد العثماني", en: "Ottoman renovation", date: { ar: "984هـ", en: "984 AH / 1576 CE" } },
  { id: "presaudi", ar: "قبل التوسعة السعودية الأولى", en: "Before the first Saudi expansion", date: { ar: "قبل 1955م", en: "before 1955" } },
  { id: "today", ar: "اليوم", en: "Today", date: { ar: "أسماء باقية", en: "names still in use" } }
];

window.OLDGATES_INTRO = {
  ar: "قبل التوسعة السعودية الأولى كان للمسجد الحرام 19 بابًا تفتح على 39 طاقًا (قوسًا)، بحسب المؤرخ المكي عبدالله غازي. الدبابيس هنا تخطيطية: تبيّن الجهة التي كان فيها كل باب وترتيبه كما ذكره المؤرخون، ولا تمثل مواقع مساحية مؤكدة.",
  en: "Before the first Saudi expansion, the Sacred Mosque had 19 gates opening onto 39 arches, according to the Makkan historian Abdullah Ghazi. The pins here are schematic: they show which side of the old mosque each gate stood on, in the order historians list them, not surveyed positions."
};

window.OLDGATES_COMPARE = {
  then: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/1900_view_of_Masjid_al-Haram.jpg/1280px-1900_view_of_Masjid_al-Haram.jpg", credit: "Public domain, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:1900_view_of_Masjid_al-Haram.jpg", ar: "رسم مطبوع للمسجد الحرام نحو عام 1900م", en: "Printed illustration of the Sacred Mosque, c. 1900" },
  now: { src: "img/haram.jpg", credit: "Unknown author, CC0, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Masjid-al-haram-1-1024x602.jpg", ar: "المسجد الحرام اليوم", en: "The Sacred Mosque today" }
};

(() => {
  const OKAZ = ["Okaz: gates before the first Saudi expansion (2012)", "https://www.okaz.com.sa/article/449627"];
  const NORTH = ["Qiblat al-Dunya: old gates, northern side", "https://makkawi.azurewebsites.net/Article/1064"];
  const NAMES = ["Qiblat al-Dunya: names of the old gates", "https://makkawi.azurewebsites.net/Article/93"];
  const g = (id, side, order, arches, status, built, ar, en, sources, extra = {}) => ({
    id, side, order, arches, status, built, ar, en, sources, precision: "schematic", cats: [status], ...extra
  });
  window.OLDGATES = [
    // East side, north to south
    g("o-salam", "east", 0, 3, "continues", null,
      { name: "باب السلام", alt: "باب بني شيبة", history: "من أشهر أبواب المسجد في الجهة الشرقية، وله ثلاثة طاقات. يذكر عبدالله غازي أنه لم يُجدد لقوته.", significance: "ارتبط بدخول الزوار والحجاج لأول مرة، ولا يزال الاسم يُطلق على باب في المسجد اليوم.", facts: ["الجهة: الشرقية", "عدد الطاقات: 3", "يُعرف أيضًا بباب بني شيبة", "الحالة: الاسم مستمر في باب حالي"] },
      { name: "Bab al-Salam", alt: "Bab Bani Shaybah", history: "One of the best-known gates, on the east side, with three arches. Abdullah Ghazi notes it was not renovated because it was sturdy.", significance: "Associated with first-time visitors and pilgrims entering the mosque; the name is still carried by a gate today.", facts: ["Side: east", "Arches: 3", "Also called Bab Bani Shaybah", "Status: name continues at a current gate"] },
      [OKAZ, NAMES, ["Wikipedia: Baab-al-Salaam", "https://en.wikipedia.org/wiki/Baab-al-Salaam"]], { link: "g-salam" }),
    g("o-nabi", "east", 1, 2, "continues", null,
      { name: "باب النبي", alt: "باب الجنائز، باب النساء", history: "له طاقان. يُذكر أن النبي ﷺ كان يدخل منه ويخرج من بيته في زقاق العطارين، ولذلك سُمي باب النبي.", significance: "يحمل اليوم باب في منطقة المسعى اسم النبي محمد ﷺ.", facts: ["الجهة: الشرقية", "عدد الطاقات: 2", "من أسمائه: باب الجنائز وباب النساء", "الحالة: الاسم مستمر في باب حالي"] },
      { name: "Bab al-Nabi", alt: "Bab al-Jana'iz, Bab al-Nisa'", history: "A gate of two arches. Tradition holds that the Prophet ﷺ came and went through it from his house in Zuqaq al-Attarin, hence its name.", significance: "A gate in today's Mas'a area carries the name of the Prophet Muhammad ﷺ.", facts: ["Side: east", "Arches: 2", "Also called Bab al-Jana'iz and Bab al-Nisa'", "Status: name continues at a current gate"] },
      [OKAZ, NAMES], { link: "g-nabi" }),
    g("o-abbas", "east", 2, 3, "gone", null,
      { name: "باب العباس", alt: "", history: "له ثلاثة طاقات، وسُمي بذلك لمقابلته دار العباس بن عبدالمطلب رضي الله عنه في المسعى.", significance: "يحفظ ذكرى دار العباس عم النبي ﷺ قرب المسعى.", facts: ["الجهة: الشرقية", "عدد الطاقات: 3", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Abbas", alt: "", history: "A gate of three arches, named for facing the house of al-Abbas ibn Abd al-Muttalib on the Mas'a.", significance: "Preserves the memory of the house of the Prophet's ﷺ uncle al-Abbas near the Mas'a.", facts: ["Side: east", "Arches: 3", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    g("o-ali", "east", 3, 3, "continues", null,
      { name: "باب علي", alt: "باب بني هاشم، باب البطحاء", history: "له ثلاثة طاقات، وجُدد في العهد العثماني.", significance: "ذكر دليل الرئاسة (1430هـ) بابًا باسم باب علي في الساحة الشرقية.", facts: ["الجهة: الشرقية", "عدد الطاقات: 3", "من أسمائه: باب بني هاشم", "الحالة: الاسم مستمر في باب حالي"] },
      { name: "Bab Ali", alt: "Bab Bani Hashim, Bab al-Batha'", history: "A gate of three arches, renovated in the Ottoman period.", significance: "The Presidency's 1430 AH guide lists a Bab Ali in the eastern courtyard.", facts: ["Side: east", "Arches: 3", "Also called Bab Bani Hashim", "Status: name continues at a current gate"] },
      [OKAZ, NAMES, ["Presidency visitor guide 1430 AH", "https://makkawi.azurewebsites.net/Article/688"]],
      { photo: { src: "images/places/bab-ali-c1914.jpg", credit: "B. Moritz (c. 1914, Library of Congress), Public domain, via Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Mekka_B%C3%A2b_%CA%BBAl%C4%AB%2C_Tor_der_heiligen_Moschee_an_der_Ostecke%3B_durch_das_mittlere_Portal_wird_das_Zemzemhaus_sichtbar._LCCN2002714730.jpg" } }),
    // South side, east to west
    g("o-bazan", "south", 0, 2, "gone", null,
      { name: "باب بازان", alt: "باب بني عائذ", history: "له طاقان، وسُمي بعين بازان القريبة منه.", significance: "يرتبط بعين بازان، إحدى عيون مكة القديمة.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab Bazan", alt: "Bab Bani A'idh", history: "A gate of two arches, named after the nearby Bazan spring.", significance: "Linked to the Bazan spring, one of Makkah's old water sources.", facts: ["Side: south", "Arches: 2", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    g("o-baghla", "south", 1, 2, "gone", null,
      { name: "باب البغلة", alt: "باب بني سفيان", history: "له طاقان، وجُدد في العهد العثماني.", significance: "من أبواب الجهة الجنوبية المطلة على المسعى وأجياد.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Baghlah", alt: "Bab Bani Sufyan", history: "A gate of two arches, renovated in the Ottoman period.", significance: "One of the southern gates toward the Mas'a and Ajyad.", facts: ["Side: south", "Arches: 2", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    g("o-safa", "south", 2, 5, "continues", null,
      { name: "باب الصفا", alt: "باب بني مخزوم", history: "أكبر أبواب الجهة الجنوبية بخمسة طاقات، وسُمي بذلك لمقابلته الصفا.", significance: "يحمل باب حالي عند الصفا الاسم نفسه.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 5", "يُعرف أيضًا بباب بني مخزوم", "الحالة: الاسم مستمر في باب حالي"] },
      { name: "Bab al-Safa", alt: "Bab Bani Makhzum", history: "The largest southern gate, with five arches, named for facing Safa.", significance: "A current gate at Safa carries the same name.", facts: ["Side: south", "Arches: 5", "Also called Bab Bani Makhzum", "Status: name continues at a current gate"] },
      [OKAZ, NAMES], { link: "g-safa" }),
    g("o-ajyadsaghir", "south", 3, 2, "continues", null,
      { name: "باب أجياد الصغير", alt: "", history: "له طاقان، ويُنزل منه إلى المسجد بتسع درجات.", significance: "يحمل باب حالي اسم أجياد (رقم 5).", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "تسع درجات نزولًا إلى المسجد", "الحالة: اسم أجياد مستمر في باب حالي"] },
      { name: "Bab Ajyad al-Saghir", alt: "", history: "A gate of two arches, with nine steps down into the mosque.", significance: "A current gate carries the name Ajyad (No. 5).", facts: ["Side: south", "Arches: 2", "Nine steps down into the mosque", "Status: the name Ajyad continues at a current gate"] },
      [OKAZ], { link: "g-ajyad" }),
    g("o-mujahidiyya", "south", 4, 2, "gone", null,
      { name: "باب المجاهدية", alt: "باب الرحمة", history: "له طاقان، ونُسب إلى مدرسة قريبة منه.", significance: "من شواهد ارتباط أبواب الحرم بالمدارس العلمية المحيطة به.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "يُعرف أيضًا بباب الرحمة", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Mujahidiyya", alt: "Bab al-Rahmah", history: "A gate of two arches, named after a nearby school.", significance: "Reflects how the Haram's gates were tied to the schools around it.", facts: ["Side: south", "Arches: 2", "Also called Bab al-Rahmah", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    g("o-ajlan", "south", 5, 2, "renamed", null,
      { name: "باب مدرسة الشريف عجلان", alt: "باب التكية", history: "له طاقان، ونُسب إلى مدرسة الشريف عجلان بن رميثة المجاورة له، ثم عُرف بباب التكية لمقابلته التكية المصرية.", significance: "يوثق تغيّر أسماء الأبواب بتغيّر المباني المحيطة.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "عُرف لاحقًا بباب التكية", "الحالة: أعيدت تسميته في زمنه"] },
      { name: "Gate of Sharif Ajlan's School", alt: "Bab al-Takiyya", history: "A gate of two arches named after the adjoining school of Sharif Ajlan ibn Rumaytha; later called Bab al-Takiyya because it faced the Egyptian Takiyya.", significance: "Shows how gate names changed with the buildings around them.", facts: ["Side: south", "Arches: 2", "Later called Bab al-Takiyya", "Status: renamed in its time"] },
      [OKAZ, NAMES]),
    g("o-ummhani", "south", 6, 2, "gone", null,
      { name: "باب أم هانئ", alt: "باب الشريف، باب أجياد الكبير", history: "له طاقان، وسُمي أيضًا باب الشريف لأن الشريف سرور كان يدخل منه إلى داره في أجياد.", significance: "يحمل اسم أم هانئ بنت أبي طالب رضي الله عنها.", facts: ["الجهة: الجنوبية", "عدد الطاقات: 2", "من أسمائه: باب أجياد الكبير", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab Umm Hani", alt: "Bab al-Sharif, Bab Ajyad al-Kabir", history: "A gate of two arches, also called Bab al-Sharif because Sharif Surur used it to reach his house in Ajyad.", significance: "Bears the name of Umm Hani bint Abi Talib.", facts: ["Side: south", "Arches: 2", "Also called Bab Ajyad al-Kabir", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    // West side, south to north
    g("o-wada", "west", 0, 2, "renamed", null,
      { name: "باب الوداع", alt: "باب الحزورة، باب حكيم بن حزام", history: "عُرف قديمًا بباب الحزورة وباب حكيم بن حزام، وله طاقان. سُمي باب الوداع لأن الحجاج كانوا يخرجون منه بعد طواف الوداع.", significance: "ارتبط بختام رحلة الحج ووداع البيت.", facts: ["الجهة: الغربية", "عدد الطاقات: 2", "اسمه الأقدم: باب الحزورة", "الحالة: أعيدت تسميته في زمنه"] },
      { name: "Bab al-Wada'", alt: "Bab al-Hazura, Bab Hakim ibn Hizam", history: "Known earlier as Bab al-Hazura and Bab Hakim ibn Hizam, with two arches. Called the Gate of Farewell because pilgrims left through it after the farewell tawaf.", significance: "Linked to the close of the pilgrimage and farewell to the House.", facts: ["Side: west", "Arches: 2", "Older name: Bab al-Hazura", "Status: renamed in its time"] },
      [OKAZ, NAMES]),
    g("o-ibrahim", "west", 1, 1, "gone", null,
      { name: "باب إبراهيم", alt: "", history: "له طاق واحد كبير، ولم يُجدد لأن قصر الغوري بُني فوقه. ويُذكر أنه نُسب إلى خياط اسمه إبراهيم كان يجلس عنده.", significance: "من أشهر أبواب الجهة الغربية قديمًا.", facts: ["الجهة: الغربية", "عدد الطاقات: 1 كبير", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab Ibrahim", alt: "", history: "A single large arch, not renovated because the Ghawri palace was built over it. It is said to be named after a tailor called Ibrahim who sat by it.", significance: "One of the best-known western gates of the old mosque.", facts: ["Side: west", "Arches: 1 large", "Status: not in today's gate lists"] },
      [OKAZ, NAMES]),
    g("o-umrah", "west", 2, 1, "continues", null,
      { name: "باب العمرة", alt: "باب بني سهم، باب بني جمح", history: "له طاق واحد، وسُمي باب العمرة لأن المعتمرين القادمين من التنعيم عبر الشبيكة كانوا يدخلون منه ويخرجون.", significance: "يحمل الباب رقم 62 اليوم الاسم نفسه.", facts: ["الجهة: الغربية", "عدد الطاقات: 1", "اسمه الأقدم: باب بني سهم", "الحالة: الاسم مستمر في باب حالي"] },
      { name: "Bab al-Umrah", alt: "Bab Bani Sahm, Bab Bani Jumah", history: "A single arch, called the Umrah Gate because pilgrims returning from al-Taneem via al-Shubaykah entered and left through it.", significance: "Gate No. 62 carries the same name today.", facts: ["Side: west", "Arches: 1", "Older name: Bab Bani Sahm", "Status: name continues at a current gate"] },
      [OKAZ, NAMES], { link: "g-umrah" }),
    // North side, west to east
    g("o-sudda", "north", 0, 1, "gone", "mahdi",
      { name: "باب السدة", alt: "باب العتيق، باب عمرو بن العاص", history: "بُني في عهد الخليفة المهدي سنة 160هـ وجُدد سنة 984هـ. قال ابن ظهيرة إنه سُمي بذلك لأنه سُدّ ثم فُتح. له فتحة واحدة يُصعد إليها بإحدى عشرة درجة من الرواق.", significance: "من أقدم الأبواب المؤرخة في الجهة الشمالية.", facts: ["الجهة: الشمالية", "بُني نحو 160هـ وجُدد 984هـ", "11 درجة", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Sudda", alt: "Bab al-Atiq, Bab Amr ibn al-As", history: "Built under Caliph al-Mahdi in 160 AH and renovated in 984 AH. Ibn Zahira said it was so named because it was sealed and then reopened. A single opening, eleven steps up from the colonnade.", significance: "One of the oldest dated gates on the north side.", facts: ["Side: north", "Built c. 160 AH, renovated 984 AH", "11 steps", "Status: not in today's gate lists"] },
      [OKAZ, NORTH]),
    g("o-basitiyya", "north", 1, 1, "gone", "mahdi",
      { name: "باب الباسطية", alt: "باب العجلة", history: "بُني في عهد المهدي وجُدد سنة 984هـ، ونُسب إلى مدرسة عبدالباسط (توفي 881هـ) التي بُنيت بجواره، وبقيت المدرسة حتى ما قبل التوسعة السعودية.", significance: "يوثق صلة الحرم بالمدارس الوقفية المجاورة.", facts: ["الجهة: الشمالية", "بُني في عهد المهدي وجُدد 984هـ", "9 درجات", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Basitiyya", alt: "Bab al-Ajala", history: "Built under al-Mahdi and renovated in 984 AH, named after the school of Abd al-Basit (d. 881 AH) next to it, which stood until before the Saudi expansion.", significance: "Records the Haram's ties to the endowed schools around it.", facts: ["Side: north", "Built under al-Mahdi, renovated 984 AH", "9 steps", "Status: not in today's gate lists"] },
      [OKAZ, NORTH]),
    g("o-qutbi", "north", 2, 1, "gone", "mutadid",
      { name: "باب القطبي", alt: "", history: "بُني في عهد الخليفة المعتضد سنة 281هـ ولم يُجدد سنة 984هـ. يقع غرب رحبة باب الزيادة، ونُسب إلى عبدالكريم القطبي.", significance: "كان من أقدم أبنية المسجد القائمة قبل التوسعة السعودية بحسب المصدر.", facts: ["الجهة: الشمالية", "بُني سنة 281هـ", "13 درجة", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Qutbi", alt: "", history: "Built under Caliph al-Mu'tadid in 281 AH and not rebuilt in 984 AH. It stood west of the Ziyada courtyard and is named after Abd al-Karim al-Qutbi.", significance: "Described by the source as one of the oldest structures of the mosque before the Saudi expansion.", facts: ["Side: north", "Built 281 AH", "13 steps", "Status: not in today's gate lists"] },
      [OKAZ, NORTH]),
    g("o-ziyada", "north", 3, 3, "gone", "mutadid",
      { name: "باب الزيادة", alt: "باب سويقة", history: "بُني في عهد المعتضد سنة 281هـ مع زيادة دار الندوة. كان له طاقان ثم أضاف الأمير قاسم بك طاقًا ثالثًا، ولكل فتحة باب خشبي وخوخة للدخول ليلًا.", significance: "يرتبط بزيادة دار الندوة، أول توسعة كبيرة للمسجد من جهة الشمال.", facts: ["الجهة: الشمالية", "بُني سنة 281هـ", "عدد الطاقات: 3", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Ziyada", alt: "Bab Suwayqa", history: "Built under al-Mu'tadid in 281 AH with the Dar al-Nadwa extension. It had two arches until Amir Qasim Bek added a third; each opening had a wooden door and a wicket for night entry.", significance: "Linked to the Dar al-Nadwa extension on the north side of the mosque.", facts: ["Side: north", "Built 281 AH", "Arches: 3", "Status: not in today's gate lists"] },
      [OKAZ, NORTH]),
    g("o-dariba", "north", 4, 1, "gone", "ottoman",
      { name: "باب الدريبة", alt: "", history: "يقع قرب منارة باب السلام ويُعد من الأبواب الشمالية، وأعاد بناءه قاسم بك. له فتحة واحدة بباب خشبي، ويؤدي إلى شارع سويقة.", significance: "من الأبواب الصغيرة التي ربطت المسجد بالأسواق المجاورة.", facts: ["الجهة: الشمالية", "أعاد بناءه قاسم بك (العهد العثماني)", "يؤدي إلى سويقة", "الحالة: غير مذكور في قوائم الأبواب الحالية"] },
      { name: "Bab al-Dariba", alt: "", history: "Near the Bab al-Salam minaret and counted among the northern gates; rebuilt by Qasim Bek. A single opening with a wooden door, leading to Suwayqa Street.", significance: "One of the small gates that linked the mosque to the neighbouring markets.", facts: ["Side: north", "Rebuilt by Qasim Bek (Ottoman era)", "Leads to Suwayqa", "Status: not in today's gate lists"] },
      [OKAZ, NORTH])
  ];
})();

// Related-view photos for historical gates that have no photo of their own (no photo of these gates is known).
// Each carries a note in both languages saying it shows the old mosque, not the gate itself.
(() => {
  const P = {
 "court": {
  "src": "images/places/haram-1889-courtyard.jpg",
  "credit": "al-Sayyid Abd al-Ghaffar, 1889, Library of Congress, public domain, via Wikimedia Commons",
  "page": "https://commons.wikimedia.org/wiki/File:Ansicht_de_Moschee,_w%C3%A4hrend_darin_ein_gemeinschaftliches_%C3%87al%C3%A4t_abgehalten_wird_LCCN2013646214.jpg",
  "note": {
   "ar": "صورة ذات صلة: صحن المسجد الحرام عام 1889م قبل التوسعات السعودية. لا يمكن تمييز هذا الباب فيها.",
   "en": "Related view: the Sacred Mosque's courtyard in 1889, before the Saudi expansions. This gate can't be picked out in it."
  }
 },
 "pan": {
  "src": "images/places/haram-c1880-panorama.jpg",
  "credit": "Muhammad Sadiq Bey, c. 1880, Khalili Collections, CC BY-SA 3.0, via Wikimedia Commons",
  "page": "https://commons.wikimedia.org/wiki/File:Edited_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02-Photo_of_Mecca_by_Muhammad_Sadiq_Bey_ca.1880-ccbysa3.0.png",
  "note": {
   "ar": "صورة ذات صلة: المسجد الحرام نحو عام 1880م قبل التوسعات السعودية. لا يمكن تمييز هذا الباب فيها.",
   "en": "Related view: the Sacred Mosque around 1880, before the Saudi expansions. This gate can't be picked out in it."
  }
 },
 "west": {
  "src": "images/places/haram-1889-west-side.jpg",
  "credit": "al-Sayyid Abd al-Ghaffar, 1889, Library of Congress, public domain, via Wikimedia Commons",
  "page": "https://commons.wikimedia.org/wiki/File:Zweite_Ansicht_der_Stadt_Mekka_%C3%BCber_die_nordwestliche_(rechts)_und_die_s%C3%BCdwestliche_Seite_(links)_der_Moschee_hinaus_LCCN2012648181.jpg",
  "note": {
   "ar": "صورة ذات صلة: المسجد الحرام عام 1889م، تُظهر جهتيه الشمالية الغربية والجنوبية الغربية. لا يمكن تمييز هذا الباب فيها.",
   "en": "Related view: the Sacred Mosque in 1889, showing its north-west and south-west sides. This gate can't be picked out in it."
  }
 }
};
  const M = {"o-salam": "court", "o-nabi": "court", "o-abbas": "court", "o-sudda": "pan", "o-basitiyya": "pan", "o-qutbi": "pan", "o-ziyada": "pan", "o-dariba": "pan", "o-wada": "west", "o-ibrahim": "west", "o-umrah": "west", "o-bazan": "west", "o-baghla": "west", "o-safa": "west", "o-ajyadsaghir": "west", "o-mujahidiyya": "west", "o-ajlan": "west", "o-ummhani": "west"};
  window.OLDGATES.forEach(g => { if (!g.photo && M[g.id]) g.photo = P[M[g.id]]; });
})();
