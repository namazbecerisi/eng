(function () {
  'use strict';

  const I18N = window.NAMAZ_I18N || {};
  const CURRENT_LANG = I18N.lang || 'tr';
  const LOCALE = I18N.locale || CURRENT_LANG;
  const SPEECH_LANG = I18N.speechLang || LOCALE;
  const IS_ROOT_PAGE = I18N.isRootPage === true;
  const ASSET_BASE = (typeof I18N.assetBase === 'string') ? I18N.assetBase : (IS_ROOT_PAGE ? '' : '../');

  const SUPPORTED_LANGUAGES = [
    { code: 'tr', label: 'Türkçe', rootFile: 'tr.html', subFile: '../tr.html' },
    { code: 'en', label: 'İngilizce', rootFile: 'eng.html', subFile: '../eng.html' },
    { code: 'ru', label: 'Rusça', rootFile: 'langs/rus.html', subFile: 'rus.html' },
    { code: 'ar', label: 'Arapça', rootFile: 'langs/ara.html', subFile: 'ara.html' },
    { code: 'de', label: 'Almanca', rootFile: 'langs/deu.html', subFile: 'deu.html' },
    { code: 'fr', label: 'Fransızca', rootFile: 'langs/fra.html', subFile: 'fra.html' },
    { code: 'es', label: 'İspanyolca', rootFile: 'langs/spa.html', subFile: 'spa.html' },
    { code: 'pt', label: 'Portekizce', rootFile: 'langs/por.html', subFile: 'por.html' },
    { code: 'zh', label: 'Çince', rootFile: 'langs/zho.html', subFile: 'zho.html' },
    { code: 'ku', label: 'Kürtçe (Kurmancî)', rootFile: 'langs/kur.html', subFile: 'kur.html' },
    { code: 'hi', label: 'Hintçe', rootFile: 'langs/hin.html', subFile: 'hin.html' },
    { code: 'ur', label: 'Urduca', rootFile: 'langs/urd.html', subFile: 'urd.html' },
    { code: 'bn', label: 'Bengalce', rootFile: 'langs/ben.html', subFile: 'ben.html' },
    { code: 'id', label: 'Endonezce', rootFile: 'langs/ind.html', subFile: 'ind.html' },
    { code: 'ko', label: 'Korece', rootFile: 'langs/kor.html', subFile: 'kor.html' },
    { code: 'sq', label: "Arnavutça", rootFile: 'langs/sqi.html', subFile: 'sqi.html' },
    { code: 'az', label: "Azerbaycan dili", rootFile: 'langs/aze.html', subFile: 'aze.html' },
    { code: 'bg', label: "Bulgarca", rootFile: 'langs/bul.html', subFile: 'bul.html' },
    { code: 'fa', label: "Farsça", rootFile: 'langs/fas.html', subFile: 'fas.html' },
    { code: 'fil', label: "Filipince (Tagalog)", rootFile: 'langs/fil.html', subFile: 'fil.html' },
    { code: 'hr', label: "Hırvatça", rootFile: 'langs/hrv.html', subFile: 'hrv.html' },
    { code: 'he', label: "İbranice", rootFile: 'langs/heb.html', subFile: 'heb.html' },
    { code: 'it', label: "İtalyanca", rootFile: 'langs/ita.html', subFile: 'ita.html' },
    { code: 'ja', label: "Japonca", rootFile: 'langs/jpn.html', subFile: 'jpn.html' },
    { code: 'ky', label: "Kırgızca", rootFile: 'langs/kir.html', subFile: 'kir.html' },
    { code: 'ms', label: "Malayca", rootFile: 'langs/msa.html', subFile: 'msa.html' },
    { code: 'uz', label: "Özbekçe", rootFile: 'langs/uzb.html', subFile: 'uzb.html' },
    { code: 'ps', label: "Peştuca", rootFile: 'langs/pus.html', subFile: 'pus.html' },
    { code: 'sw', label: "Swahili dili", rootFile: 'langs/swa.html', subFile: 'swa.html' },
    { code: 'el', label: "Yunanca", rootFile: 'langs/ell.html', subFile: 'ell.html' }
  ];

  const LOCALIZED_LANG_LABELS = {
    tr: { tr: "Türkçe", en: "İngilizce", ru: "Rusça", ar: "Arapça", de: "Almanca", fr: "Fransızca", es: "İspanyolca", pt: "Portekizce", zh: "Çince", ku: "Kürtçe (Kurmancî)", hi: "Hintçe", ur: "Urduca", bn: "Bengalce", id: "Endonezce", ko: "Korece", sq: "Arnavutça", az: "Azerbaycan dili", bg: "Bulgarca", fa: "Farsça", fil: "Filipince (Tagalog)", hr: "Hırvatça", he: "İbranice", it: "İtalyanca", ja: "Japonca", ky: "Kırgızca", ms: "Malayca", uz: "Özbekçe", ps: "Peştuca", sw: "Swahili dili", el: "Yunanca" },
    en: { tr: "Turkish", en: "English", ru: "Russian", ar: "Arabic", de: "German", fr: "French", es: "Spanish", pt: "Portuguese", zh: "Chinese", ku: "Kurdish (Kurmanji)", hi: "Hindi", ur: "Urdu", bn: "Bengali", id: "Indonesian", ko: "Korean", sq: "Albanian", az: "Azerbaijani", bg: "Bulgarian", fa: "Persian", fil: "Filipino (Tagalog)", hr: "Croatian", he: "Hebrew", it: "Italian", ja: "Japanese", ky: "Kyrgyz", ms: "Malay", uz: "Uzbek", ps: "Pashto", sw: "Swahili", el: "Greek" },
    ru: { tr: "Турецкий", en: "Английский", ru: "Русский", ar: "Арабский", de: "Немецкий", fr: "Французский", es: "Испанский", pt: "Португальский", zh: "Китайский", ku: "Курдский (курманджи)", hi: "Хинди", ur: "Урду", bn: "Бенгальский", id: "Индонезийский", ko: "Корейский", sq: "Албанский", az: "Азербайджанский", bg: "Болгарский", fa: "Персидский", fil: "Филиппинский (тагальский)", hr: "Хорватский", he: "Иврит", it: "Итальянский", ja: "Японский", ky: "Киргизский", ms: "Малайский", uz: "Узбекский", ps: "Пушту", sw: "Суахили", el: "Греческий" },
    ar: { tr: "التركية", en: "الإنجليزية", ru: "الروسية", ar: "العربية", de: "الألمانية", fr: "الفرنسية", es: "الإسبانية", pt: "البرتغالية", zh: "الصينية", ku: "الكردية (الكرمانجية)", hi: "الهندية", ur: "الأردية", bn: "البنغالية", id: "الإندونيسية", ko: "الكورية", sq: "الألبانية", az: "الأذربيجانية", bg: "البلغارية", fa: "الفارسية", fil: "الفلبينية (التاغالوغ)", hr: "الكرواتية", he: "العبرية", it: "الإيطالية", ja: "اليابانية", ky: "القيرغيزية", ms: "الملايوية", uz: "الأوزبكية", ps: "البشتوية", sw: "السواحيلية", el: "اليونانية" },
    de: { tr: "Türkisch", en: "Englisch", ru: "Russisch", ar: "Arabisch", de: "Deutsch", fr: "Französisch", es: "Spanisch", pt: "Portugiesisch", zh: "Chinesisch", ku: "Kurdisch (Kurmandschi)", hi: "Hindi", ur: "Urdu", bn: "Bengalisch", id: "Indonesisch", ko: "Koreanisch", sq: "Albanisch", az: "Aserbaidschanisch", bg: "Bulgarisch", fa: "Persisch", fil: "Filipino (Tagalog)", hr: "Kroatisch", he: "Hebräisch", it: "Italienisch", ja: "Japanisch", ky: "Kirgisisch", ms: "Malaiisch", uz: "Usbekisch", ps: "Paschtu", sw: "Swahili", el: "Griechisch" },
    fr: { tr: "Turc", en: "Anglais", ru: "Russe", ar: "Arabe", de: "Allemand", fr: "Français", es: "Espagnol", pt: "Portugais", zh: "Chinois", ku: "Kurde (Kurmandji)", hi: "Hindi", ur: "Ourdou", bn: "Bengali", id: "Indonésien", ko: "Coréen", sq: "Albanais", az: "Azéri", bg: "Bulgare", fa: "Persan", fil: "Filipino (Tagalog)", hr: "Croate", he: "Hébreu", it: "Italien", ja: "Japonais", ky: "Kirghize", ms: "Malais", uz: "Ouzbek", ps: "Pachto", sw: "Swahili", el: "Grec" },
    es: { tr: "Turco", en: "Inglés", ru: "Ruso", ar: "Árabe", de: "Alemán", fr: "Francés", es: "Español", pt: "Portugués", zh: "Chino", ku: "Kurdo (Kurmanji)", hi: "Hindi", ur: "Urdu", bn: "Bengalí", id: "Indonesio", ko: "Coreano", sq: "Albanés", az: "Azerbaiyano", bg: "Búlgaro", fa: "Persa", fil: "Filipino (Tagalo)", hr: "Croata", he: "Hebreo", it: "Italiano", ja: "Japonés", ky: "Kirguís", ms: "Malayo", uz: "Uzbeko", ps: "Pastún", sw: "Suajili", el: "Griego" },
    pt: { tr: "Turco", en: "Inglês", ru: "Russo", ar: "Árabe", de: "Alemão", fr: "Francês", es: "Espanhol", pt: "Português", zh: "Chinês", ku: "Curdo (Kurmanji)", hi: "Hindi", ur: "Urdu", bn: "Bengali", id: "Indonésio", ko: "Coreano", sq: "Albanês", az: "Azerbaijano", bg: "Búlgaro", fa: "Persa", fil: "Filipino (Tagalo)", hr: "Croata", he: "Hebraico", it: "Italiano", ja: "Japonês", ky: "Quirguiz", ms: "Malaio", uz: "Uzbeque", ps: "Pachto", sw: "Suaíli", el: "Grego" },
    zh: { tr: "土耳其语", en: "英语", ru: "俄语", ar: "阿拉伯语", de: "德语", fr: "法语", es: "西班牙语", pt: "葡萄牙语", zh: "中文", ku: "库尔德语（库尔曼吉语）", hi: "印地语", ur: "乌尔都语", bn: "孟加拉语", id: "印度尼西亚语", ko: "韩语", sq: "阿尔巴尼亚语", az: "阿塞拜疆语", bg: "保加利亚语", fa: "波斯语", fil: "菲律宾语（他加禄语）", hr: "克罗地亚语", he: "希伯来语", it: "意大利语", ja: "日语", ky: "吉尔吉斯语", ms: "马来语", uz: "乌兹别克语", ps: "普什图语", sw: "斯瓦希里语", el: "希腊语" },
    ku: { tr: "Tirkî", en: "Îngilîzî", ru: "Rûsî", ar: "Erebî", de: "Almanî", fr: "Fransî", es: "Spanî", pt: "Portekîzî", zh: "Çînî", ku: "Kurdî (Kurmancî)", hi: "Hindî", ur: "Urdûyî", bn: "Bengalî", id: "Îndonezî", ko: "Koreyî", sq: "Albanî", az: "Azerbaycanî", bg: "Bulgarî", fa: "Farisî", fil: "Fîlîpînî (Tagalog)", hr: "Xirwatî", he: "Îbranî", it: "Îtalî", ja: "Japonî", ky: "Qirxizî", ms: "Malayî", uz: "Ozbekî", ps: "Peştûyî", sw: "Swahîlî", el: "Yewnanî" },
    hi: { tr: "तुर्की", en: "अंग्रेज़ी", ru: "रूसी", ar: "अरबी", de: "जर्मन", fr: "फ़्रेंच", es: "स्पेनिश", pt: "पुर्तगाली", zh: "चीनी", ku: "कुर्द (कुर्मंजी)", hi: "हिन्दी", ur: "उर्दू", bn: "बंगाली", id: "इंडोनेशियाई", ko: "कोरियाई", sq: "अल्बानियाई", az: "अज़रबैजानी", bg: "बल्गेरियाई", fa: "फ़ारसी", fil: "फ़िलिपीनो (तागालोग)", hr: "क्रोएशियाई", he: "हिब्रू", it: "इतालवी", ja: "जापानी", ky: "किरगिज़", ms: "मलय", uz: "उज़्बेक", ps: "पश्तो", sw: "स्वाहिली", el: "यूनानी" },
    ur: { tr: "ترکی", en: "انگریزی", ru: "روسی", ar: "عربی", de: "جرمن", fr: "فرانسیسی", es: "ہسپانوی", pt: "پرتگالی", zh: "چینی", ku: "کردی (کرمانجی)", hi: "ہندی", ur: "اردو", bn: "بنگالی", id: "انڈونیشیائی", ko: "کوریائی", sq: "البانوی", az: "آذربائیجانی", bg: "بلغاری", fa: "فارسی", fil: "فلپائنی (ٹیگالوگ)", hr: "کروشین", he: "عبرانی", it: "اطالوی", ja: "جاپانی", ky: "کرغیز", ms: "مالے", uz: "ازبک", ps: "پشتو", sw: "سواحلی", el: "یونانی" },
    bn: { tr: "তুর্কি", en: "ইংরেজি", ru: "রুশ", ar: "আরবি", de: "জার্মান", fr: "ফরাসি", es: "স্প্যানিশ", pt: "পর্তুগিজ", zh: "চীনা", ku: "কুর্দি (কুরমানজি)", hi: "হিন্দি", ur: "উর্দু", bn: "বাংলা", id: "ইন্দোনেশীয়", ko: "কোরীয়", sq: "আলবেনীয়", az: "আজারবাইজানি", bg: "বুলগেরীয়", fa: "ফার্সি", fil: "ফিলিপিনো (তাগালগ)", hr: "ক্রোয়েশীয়", he: "হিব্রু", it: "ইতালীয়", ja: "জাপানি", ky: "কিরগিজ", ms: "মালয়", uz: "উজবেক", ps: "পশতু", sw: "সোয়াহিলি", el: "গ্রিক" },
    id: { tr: "Bahasa Turki", en: "Bahasa Inggris", ru: "Bahasa Rusia", ar: "Bahasa Arab", de: "Bahasa Jerman", fr: "Bahasa Prancis", es: "Bahasa Spanyol", pt: "Bahasa Portugis", zh: "Bahasa Mandarin", ku: "Bahasa Kurdi (Kurmanji)", hi: "Bahasa Hindi", ur: "Bahasa Urdu", bn: "Bahasa Bengali", id: "Bahasa Indonesia", ko: "Bahasa Korea", sq: "Bahasa Albania", az: "Bahasa Azerbaijan", bg: "Bahasa Bulgaria", fa: "Bahasa Persia", fil: "Bahasa Filipina (Tagalog)", hr: "Bahasa Kroasia", he: "Bahasa Ibrani", it: "Bahasa Italia", ja: "Bahasa Jepang", ky: "Bahasa Kirgiz", ms: "Bahasa Melayu", uz: "Bahasa Uzbek", ps: "Bahasa Pashto", sw: "Bahasa Swahili", el: "Bahasa Yunani" },
    ko: { tr: "튀르키예어", en: "영어", ru: "러시아어", ar: "아랍어", de: "독일어", fr: "프랑스어", es: "스페인어", pt: "포르투갈어", zh: "중국어", ku: "쿠르드어 (쿠르만지어)", hi: "힌디어", ur: "우르두어", bn: "벵골어", id: "인도네시아어", ko: "한국어", sq: "알바니아어", az: "아제르바이잔어", bg: "불가리아어", fa: "페르시아어", fil: "필리핀어 (타갈로그어)", hr: "크로아티아어", he: "히브리어", it: "이탈리아어", ja: "일본어", ky: "키르기스어", ms: "말레이어", uz: "우즈베크어", ps: "파슈토어", sw: "스와힐리어", el: "그리스어" },
    sq: { tr: "Turqisht", en: "Anglisht", ru: "Rusisht", ar: "Arabisht", de: "Gjermanisht", fr: "Frëngjisht", es: "Spanjisht", pt: "Portugalisht", zh: "Kinezisht", ku: "Kurdisht (Kurmancî)", hi: "Hindisht", ur: "Urduisht", bn: "Bengalisht", id: "Indonezisht", ko: "Koreanisht", sq: "Shqip", az: "Azerbajxhanisht", bg: "Bullgarisht", fa: "Persisht", fil: "Filipinisht (Tagalog)", hr: "Kroatisht", he: "Hebraisht", it: "Italisht", ja: "Japonisht", ky: "Kirgizisht", ms: "Malajisht", uz: "Uzbekisht", ps: "Pashtoisht", sw: "Suahilisht", el: "Greqisht" },
    az: { tr: "Türk dili", en: "İngilis dili", ru: "Rus dili", ar: "Ərəb dili", de: "Alman dili", fr: "Fransız dili", es: "İspan dili", pt: "Portuqal dili", zh: "Çin dili", ku: "Kürd dili (Kurmanci)", hi: "Hind dili", ur: "Urdu dili", bn: "Benqal dili", id: "İndoneziya dili", ko: "Koreya dili", sq: "Alban dili", az: "Azərbaycan dili", bg: "Bolqar dili", fa: "Fars dili", fil: "Filippin dili (Taqaloq)", hr: "Xorvat dili", he: "İvrit dili", it: "İtalyan dili", ja: "Yapon dili", ky: "Qırğız dili", ms: "Malay dili", uz: "Özbək dili", ps: "Puştu dili", sw: "Suahili dili", el: "Yunan dili" },
    bg: { tr: "Турски", en: "Английски", ru: "Руски", ar: "Арабски", de: "Немски", fr: "Френски", es: "Испански", pt: "Португалски", zh: "Китайски", ku: "Кюрдски (Курманджи)", hi: "Хинди", ur: "Урду", bn: "Бенгалски", id: "Индонезийски", ko: "Корейски", sq: "Албански", az: "Азербайджански", bg: "Български", fa: "Персийски", fil: "Филипински (Тагалог)", hr: "Хърватски", he: "Иврит", it: "Италиански", ja: "Японски", ky: "Киргизки", ms: "Малайски", uz: "Узбекски", ps: "Пущу", sw: "Суахили", el: "Гръцки" },
    fa: { tr: "ترکی", en: "انگلیسی", ru: "روسی", ar: "عربی", de: "آلمانی", fr: "فرانسوی", es: "اسپانیایی", pt: "پرتغالی", zh: "چینی", ku: "کردی (کرمانجی)", hi: "هندی", ur: "اردو", bn: "بنگالی", id: "اندونزیایی", ko: "کره‌ای", sq: "آلبانیایی", az: "آذربایجانی", bg: "بلغاری", fa: "فارسی", fil: "فیلیپینی (تاگالوگ)", hr: "کرواتی", he: "عبری", it: "ایتالیایی", ja: "ژاپنی", ky: "قرقیزی", ms: "مالایی", uz: "ازبکی", ps: "پشتو", sw: "سواحلی", el: "یونانی" },
    fil: { tr: "Turko", en: "Ingles", ru: "Ruso", ar: "Arabe", de: "Aleman", fr: "Pranses", es: "Espanyol", pt: "Portuges", zh: "Tsino", ku: "Kurdish (Kurmanji)", hi: "Hindi", ur: "Urdu", bn: "Bengali", id: "Indones", ko: "Koreano", sq: "Albanes", az: "Azerbaijani", bg: "Bulgaro", fa: "Persyano", fil: "Filipino (Tagalog)", hr: "Kroato", he: "Hebreo", it: "Italyano", ja: "Hapones", ky: "Kyrgyz", ms: "Malay", uz: "Uzbek", ps: "Pashto", sw: "Swahili", el: "Griyego" },
    hr: { tr: "Turski", en: "Engleski", ru: "Ruski", ar: "Arapski", de: "Njemački", fr: "Francuski", es: "Španjolski", pt: "Portugalski", zh: "Kineski", ku: "Kurdski (Kurmanji)", hi: "Hindski", ur: "Urdski", bn: "Bengalski", id: "Indonezijski", ko: "Korejski", sq: "Albanski", az: "Azerbajdžanski", bg: "Bugarski", fa: "Perzijski", fil: "Filipinski (Tagalog)", hr: "Hrvatski", he: "Hebrejski", it: "Talijanski", ja: "Japanski", ky: "Kirgiski", ms: "Malajski", uz: "Uzbečki", ps: "Paštunski", sw: "Svahili", el: "Grčki" },
    he: { tr: "טורקית", en: "אנגלית", ru: "רוסית", ar: "ערבית", de: "גרמנית", fr: "צרפתית", es: "ספרדית", pt: "פורטוגזית", zh: "סינית", ku: "כורדית (כורמאנג׳י)", hi: "הינדית", ur: "אורדו", bn: "בנגלית", id: "אינדונזית", ko: "קוריאנית", sq: "אלבנית", az: "אזרית", bg: "בולגרית", fa: "פרסית", fil: "פיליפינית (טגאלוג)", hr: "קרואטית", he: "עברית", it: "איטלקית", ja: "יפנית", ky: "קירגיזית", ms: "מלאית", uz: "אוזבקית", ps: "פשטו", sw: "סווהילית", el: "יוונית" },
    it: { tr: "Turco", en: "Inglese", ru: "Russo", ar: "Arabo", de: "Tedesco", fr: "Francese", es: "Spagnolo", pt: "Portoghese", zh: "Cinese", ku: "Curdo (Kurmanji)", hi: "Hindi", ur: "Urdu", bn: "Bengalese", id: "Indonesiano", ko: "Coreano", sq: "Albanese", az: "Azero", bg: "Bulgaro", fa: "Persiano", fil: "Filippino (Tagalog)", hr: "Croato", he: "Ebraico", it: "Italiano", ja: "Giapponese", ky: "Kirghiso", ms: "Malese", uz: "Uzbeco", ps: "Pashtu", sw: "Swahili", el: "Greco" },
    ja: { tr: "トルコ語", en: "英語", ru: "ロシア語", ar: "アラビア語", de: "ドイツ語", fr: "フランス語", es: "スペイン語", pt: "ポルトガル語", zh: "中国語", ku: "クルド語（クルマンジー）", hi: "ヒンディー語", ur: "ウルドゥー語", bn: "ベンガル語", id: "インドネシア語", ko: "韓国語", sq: "アルバニア語", az: "アゼルバイジャン語", bg: "ブルガリア語", fa: "ペルシア語", fil: "フィリピン語（タガログ語）", hr: "クロアチア語", he: "ヘブライ語", it: "イタリア語", ja: "日本語", ky: "キルギス語", ms: "マレー語", uz: "ウズベク語", ps: "パシュトー語", sw: "スワヒリ語", el: "ギリシャ語" },
    ky: { tr: "Түркчө", en: "Англисче", ru: "Орусча", ar: "Арабча", de: "Немисче", fr: "Французча", es: "Испанча", pt: "Португалча", zh: "Кытайча", ku: "Күртчө (Курманжи)", hi: "Хиндиче", ur: "Урдуча", bn: "Бенгалча", id: "Индонезияча", ko: "Корейче", sq: "Албанча", az: "Азербайжанча", bg: "Болгарча", fa: "Фарсча", fil: "Филиппинче (Тагалог)", hr: "Хорватча", he: "Ивритче", it: "Италиянча", ja: "Жапончо", ky: "Кыргызча", ms: "Малайча", uz: "Өзбекче", ps: "Пуштуча", sw: "Суахили тили", el: "Грекче" },
    ms: { tr: "Bahasa Turki", en: "Bahasa Inggeris", ru: "Bahasa Rusia", ar: "Bahasa Arab", de: "Bahasa Jerman", fr: "Bahasa Perancis", es: "Bahasa Sepanyol", pt: "Bahasa Portugis", zh: "Bahasa Cina", ku: "Bahasa Kurdi (Kurmanji)", hi: "Bahasa Hindi", ur: "Bahasa Urdu", bn: "Bahasa Benggali", id: "Bahasa Indonesia", ko: "Bahasa Korea", sq: "Bahasa Albania", az: "Bahasa Azerbaijan", bg: "Bahasa Bulgaria", fa: "Bahasa Parsi", fil: "Bahasa Filipina (Tagalog)", hr: "Bahasa Croatia", he: "Bahasa Ibrani", it: "Bahasa Itali", ja: "Bahasa Jepun", ky: "Bahasa Kyrgyz", ms: "Bahasa Melayu", uz: "Bahasa Uzbek", ps: "Bahasa Pashto", sw: "Bahasa Swahili", el: "Bahasa Yunani" },
    uz: { tr: "Turkcha", en: "Inglizcha", ru: "Ruscha", ar: "Arabcha", de: "Nemischa", fr: "Fransuzcha", es: "Ispancha", pt: "Portugalcha", zh: "Xitoycha", ku: "Kurdcha (Kurmanji)", hi: "Hindcha", ur: "Urducha", bn: "Bengalcha", id: "Indonezcha", ko: "Koreyscha", sq: "Albancha", az: "Ozarbayjoncha", bg: "Bolgarcha", fa: "Forscha", fil: "Filippincha (Tagalog)", hr: "Xorvatcha", he: "Ivritcha", it: "Italyancha", ja: "Yaponcha", ky: "Qirgʻizcha", ms: "Malaycha", uz: "Oʻzbekcha", ps: "Pushtucha", sw: "Suaxili tili", el: "Grekcha" },
    ps: { tr: "ترکي", en: "انګلیسي", ru: "روسي", ar: "عربي", de: "الماني", fr: "فرانسوي", es: "هسپانوي", pt: "پرتګالي", zh: "چینایي", ku: "کردي (کرمانجي)", hi: "هندي", ur: "اردو", bn: "بنګالي", id: "اندونیزیايي", ko: "کوریایي", sq: "البانیايي", az: "اذربایجاني", bg: "بلغاریايي", fa: "فارسي", fil: "فلیپیني (تاګالوګ)", hr: "کرواسي", he: "عبري", it: "ایټالوي", ja: "جاپاني", ky: "قرغیزي", ms: "ملایايي", uz: "ازبکي", ps: "پښتو", sw: "سواحلي", el: "یوناني" },
    sw: { tr: "Kituruki", en: "Kiingereza", ru: "Kirusi", ar: "Kiarabu", de: "Kijerumani", fr: "Kifaransa", es: "Kihispania", pt: "Kireno", zh: "Kichina", ku: "Kikurdi (Kurmanji)", hi: "Kihindi", ur: "Kiurdu", bn: "Kibengali", id: "Kiindonesia", ko: "Kikorea", sq: "Kialbania", az: "Kiazerbaijani", bg: "Kibulgaria", fa: "Kiajemi", fil: "Kifilipino (Tagalog)", hr: "Kikroeshia", he: "Kiebrania", it: "Kiitaliano", ja: "Kijapani", ky: "Kikirgizi", ms: "Kimalei", uz: "Kiuzbeki", ps: "Kipashto", sw: "Kiswahili", el: "Kigiriki" },
    el: { tr: "Τουρκικά", en: "Αγγλικά", ru: "Ρωσικά", ar: "Αραβικά", de: "Γερμανικά", fr: "Γαλλικά", es: "Ισπανικά", pt: "Πορτογαλικά", zh: "Κινεζικά", ku: "Κουρδικά (Κουρμαντζί)", hi: "Χίντι", ur: "Ούρντου", bn: "Βεγγαλικά", id: "Ινδονησιακά", ko: "Κορεατικά", sq: "Αλβανικά", az: "Αζερικά", bg: "Βουλγαρικά", fa: "Περσικά", fil: "Φιλιππινέζικα (Ταγκαλόγκ)", hr: "Κροατικά", he: "Εβραϊκά", it: "Ιταλικά", ja: "Ιαπωνικά", ky: "Κιργιζικά", ms: "Μαλαισιακά", uz: "Ουζμπεκικά", ps: "Πάστο", sw: "Σουαχίλι", el: "Ελληνικά" }
  };

  const LOCATION_PROMPT_I18N = {
    tr: {
      title: 'Konum ve Saat Dilimi Seçimi',
      desc: 'Doğru namaz vakitleri ve puanlama için lütfen önce konumunuzu ve vakit hesaplama standardınızı seçin. Seçiminiz kalıcı olarak kaydedilecek ve ardından Namazımı Kaydet işlemine devam edilecektir.',
      country: 'Ülke',
      province: 'İl / Bölge',
      district: 'İlçe / Şehir',
      method: 'Vakit Hesaplama Standardı',
      confirm: 'Kaydet ve Devam Et',
      cancel: 'İptal',
      errIncomplete: 'Lütfen ülke, il/bölge, ilçe/şehir ve vakit hesaplama standardını seçin.'
    },
    en: {
      title: 'Location & Time Zone Setup',
      desc: 'For accurate prayer times and scoring, please select your location and prayer time calculation standard first. Your selection will be saved permanently and you will continue to Save My Prayer automatically.',
      country: 'Country',
      province: 'Province / Region',
      district: 'District / City',
      method: 'Calculation Standard',
      confirm: 'Save & Continue',
      cancel: 'Cancel',
      errIncomplete: 'Please select country, province/region, district/city, and calculation standard.'
    },
    ru: {
      title: 'Выбор местоположения и часового пояса',
      desc: 'Для точного расчёта времени намазов и баллов сначала выберите ваше местоположение и стандарт расчёта времени. Выбор сохранится навсегда, после чего автоматически продолжится сохранение намаза.',
      country: 'Страна',
      province: 'Область / Регион',
      district: 'Район / Город',
      method: 'Стандарт расчёта времени',
      confirm: 'Сохранить и продолжить',
      cancel: 'Отмена',
      errIncomplete: 'Пожалуйста, выберите страну, область/регион, район/город и стандарт расчёта времени.'
    },
    ar: {
      title: 'تحديد الموقع والمنطقة الزمنية',
      desc: 'لحساب مواقيت الصلاة والنقاط بدقة، يرجى اختيار موقعك ومعيار حساب المواقيت أولاً. سيتم حفظ اختيارك بشكل دائم ثم المتابعة تلقائياً إلى حفظ الصلاة.',
      country: 'الدولة',
      province: 'المحافظة / المنطقة',
      district: 'المديرية / المدينة',
      method: 'معيار حساب المواقيت',
      confirm: 'حفظ والمتابعة',
      cancel: 'إلغاء',
      errIncomplete: 'يرجى اختيار الدولة والمحافظة/المنطقة والمديرية/المدينة ومعيار حساب المواقيت.'
    },
    de: {
      title: 'Standort & Zeitzone wählen',
      desc: 'Für genaue Gebetszeiten und Punkte wählen Sie bitte zuerst Ihren Standort und den Berechnungsstandard aus. Ihre Auswahl wird dauerhaft gespeichert und danach automatisch mit dem Speichern des Gebets fortgefahren.',
      country: 'Land',
      province: 'Provinz / Region',
      district: 'Bezirk / Stadt',
      method: 'Berechnungsstandard',
      confirm: 'Speichern & Fortfahren',
      cancel: 'Abbrechen',
      errIncomplete: 'Bitte wählen Sie Land, Provinz/Region, Bezirk/Stadt und Berechnungsstandard aus.'
    },
    fr: {
      title: 'Emplacement et fuseau horaire',
      desc: 'Pour des horaires de prière et un score exacts, veuillez d\'abord choisir votre emplacement et votre méthode de calcul. Votre choix sera enregistré de façon permanente, puis l\'enregistrement de la prière continuera automatiquement.',
      country: 'Pays',
      province: 'Province / Région',
      district: 'District / Ville',
      method: 'Méthode de calcul',
      confirm: 'Enregistrer et continuer',
      cancel: 'Annuler',
      errIncomplete: 'Veuillez sélectionner le pays, la province/région, le district/ville et la méthode de calcul.'
    },
    es: {
      title: 'Ubicación y zona horaria',
      desc: 'Para obtener horarios de oración y puntuación precisos, seleccione primero su ubicación y el método de cálculo. Su selección se guardará de forma permanente y continuará automáticamente con el registro de la oración.',
      country: 'País',
      province: 'Provincia / Región',
      district: 'Distrito / Ciudad',
      method: 'Método de cálculo',
      confirm: 'Guardar y continuar',
      cancel: 'Cancelar',
      errIncomplete: 'Por favor, seleccione país, provincia/región, distrito/ciudad y método de cálculo.'
    },
    pt: {
      title: 'Localização e fuso horário',
      desc: 'Para horários de oração e pontuação precisos, selecione primeiro sua localização e o padrão de cálculo. Sua escolha será salva permanentemente e o registro da oração continuará automaticamente.',
      country: 'País',
      province: 'Estado / Região',
      district: 'Distrito / Cidade',
      method: 'Padrão de cálculo',
      confirm: 'Salvar e continuar',
      cancel: 'Cancelar',
      errIncomplete: 'Por favor, selecione país, estado/região, distrito/cidade e padrão de cálculo.'
    },
    zh: {
      title: '位置与时区设置',
      desc: '为了准确计算礼拜时间和积分，请先选择您所在的位置和礼拜时间计算标准。您的选择将被永久保存，并自动继续记录礼拜。',
      country: '国家',
      province: '省 / 地区',
      district: '市 / 区县',
      method: '礼拜时间计算标准',
      confirm: '保存并继续',
      cancel: '取消',
      errIncomplete: '请选择国家、省/地区、市/区县以及礼拜时间计算标准。'
    },
    ku: {
      title: 'Hilbijartina Cih û Demê',
      desc: 'Ji bo demên nimêjê û xalên rast, ji kerema xwe pêşî cihê xwe û standarda hesabkirina deman hilbijêrin. Hilbijartina we dê bi domdarî were tomarkirin û dû re tomarkirina nimêjê bixweber bidome.',
      country: 'Welat',
      province: 'Parêzgeh / Herêm',
      district: 'Navçe / Bajar',
      method: 'Standarda Hesabkirina Deman',
      confirm: 'Tomar Bike û Bidome',
      cancel: 'Betal Bike',
      errIncomplete: 'Ji kerema xwe welat, parêzgeh/herêm, navçe/bajar û standarda hesabkirina deman hilbijêrin.'
    },
    hi: {
      title: 'स्थान और समय क्षेत्र चुनें',
      desc: 'सटीक नमाज़ के समय और अंकों के लिए कृपया पहले अपना स्थान और गणना मानक चुनें। आपका चयन स्थायी रूप से सहेजा जाएगा और फिर नमाज़ दर्ज करने की प्रक्रिया अपने आप आगे बढ़ेगी।',
      country: 'देश',
      province: 'राज्य / क्षेत्र',
      district: 'ज़िला / शहर',
      method: 'समय गणना मानक',
      confirm: 'सहेजें और आगे बढ़ें',
      cancel: 'रद्द करें',
      errIncomplete: 'कृपया देश, राज्य/क्षेत्र, ज़िला/शहर और समय गणना मानक चुनें।'
    },
    ur: {
      title: 'مقام اور ٹائم زون کا انتخاب',
      desc: 'درست اوقاتِ نماز اور پوائنٹس کے لیے براہِ کرم پہلے اپنا مقام اور اوقاتِ نماز کا حسابی معیار منتخب کریں۔ آپ کا انتخاب مستقل محفوظ ہو جائے گا اور پھر نماز محفوظ کرنے کا عمل خودکار طور پر جاری رہے گا۔',
      country: 'ملک',
      province: 'صوبہ / علاقہ',
      district: 'ضلع / شہر',
      method: 'اوقاتِ نماز کا حسابی معیار',
      confirm: 'محفوظ کریں اور آگے بڑھیں',
      cancel: 'منسوخ کریں',
      errIncomplete: 'براہِ کرم ملک، صوبہ/علاقہ، ضلع/شہر اور حسابی معیار منتخب کریں۔'
    },
    bn: {
      title: 'অবস্থান ও সময় অঞ্চল নির্বাচন',
      desc: 'সঠিক নামাজের সময় এবং পয়েন্টের জন্য অনুগ্রহ করে প্রথমে আপনার অবস্থান ও সময় গণনার মানদণ্ড নির্বাচন করুন। আপনার নির্বাচন স্থায়ীভাবে সংরক্ষিত হবে এবং এরপর স্বয়ংক্রিয়ভাবে নামাজ সংরক্ষণ চালিয়ে যাওয়া হবে।',
      country: 'দেশ',
      province: 'বিভাগ / অঞ্চল',
      district: 'জেলা / শহর',
      method: 'সময় গণনার মানদণ্ড',
      confirm: 'সংরক্ষণ করুন ও এগিয়ে যান',
      cancel: 'বাতিল করুন',
      errIncomplete: 'অনুগ্রহ করে দেশ, বিভাগ/অঞ্চল, জেলা/শহর এবং সময় গণনার মানদণ্ড নির্বাচন করুন।'
    },
    id: {
      title: 'Pilih Lokasi & Zona Waktu',
      desc: 'Untuk jadwal shalat dan poin yang akurat, silakan pilih lokasi dan standar perhitungan waktu shalat terlebih dahulu. Pilihan Anda akan disimpan permanen lalu proses pencatatan shalat dilanjutkan otomatis.',
      country: 'Negara',
      province: 'Provinsi / Wilayah',
      district: 'Kabupaten / Kota',
      method: 'Standar Perhitungan Waktu',
      confirm: 'Simpan & Lanjutkan',
      cancel: 'Batal',
      errIncomplete: 'Silakan pilih negara, provinsi/wilayah, kabupaten/kota, dan standar perhitungan waktu.'
    },
    ko: {
      title: '위치 및 시간대 설정',
      desc: '정확한 예배 시간과 점수 계산을 위해 먼저 위치와 예배 시간 계산 기준을 선택해 주세요. 선택 사항은 영구 저장되며 이후 예배 기록 단계로 자동 진행됩니다.',
      country: '국가',
      province: '주 / 지역',
      district: '시 / 군 / 구',
      method: '예배 시간 계산 기준',
      confirm: '저장하고 계속하기',
      cancel: '취소',
      errIncomplete: '국가, 주/지역, 시/군/구 및 예배 시간 계산 기준을 모두 선택해 주세요.'
    },
    sq: {
      title: "Zgjedhja e Vendndodhjes dhe Zonës Kohore",
      desc: "Për kohë të sakta të namazit dhe pikëzim të drejtë, ju lutemi zgjidhni fillimisht vendndodhjen tuaj dhe standardin e llogaritjes. Zgjedhja juaj do të ruhet përgjithmonë dhe më pas do të vazhdojë regjistrimi i namazit.",
      country: "Shteti",
      province: "Qarku / Rajoni",
      district: "Rrethi / Qyteti",
      method: "Standardi i Llogaritjes së Kohëve",
      confirm: "Ruaj dhe Vazhdo",
      cancel: "Anulo",
      errIncomplete: "Ju lutemi zgjidhni shtetin, qarkun/rajonin, rrethin/qytetin dhe standardin e llogaritjes së kohëve."
    },
    az: {
      title: "Məkan və Saat Qurşağı Seçimi",
      desc: "Dəqiq namaz vaxtları və xallandırma üçün zəhmət olmasa əvvəlcə məkanınızı və vaxt hesablama standartınızı seçin. Seçiminiz daimi olaraq yadda saxlanılacaq və bundan sonra Namazımı Qeyd Et əməliyyatına davam ediləcək.",
      country: "Ölkə",
      province: "Bölgə / Vilayət",
      district: "Şəhər / Rayon",
      method: "Vaxt Hesablama Standartı",
      confirm: "Yadda Saxla və Davam Et",
      cancel: "Ləğv et",
      errIncomplete: "Zəhmət olmasa ölkə, bölgə/vilayət, şəhər/rayon və vaxt hesablama standartını seçin."
    },
    bg: {
      title: "Избор на местоположение и часова зона",
      desc: "За точни времена за намаз и коректно точкуване, моля първо изберете местоположението си и метода за изчисление. Изборът ви ще бъде запазен за постоянно, след което ще продължите към „Запиши моя намаз“.",
      country: "Държава",
      province: "Област / Регион",
      district: "Община / Град",
      method: "Метод на изчисление",
      confirm: "Запази и продължи",
      cancel: "Отказ",
      errIncomplete: "Моля, изберете държава, област/регион, община/град и метод на изчисление."
    },
    fa: {
      title: "انتخاب موقعیت مکانی و منطقه زمانی",
      desc: "برای محاسبه دقیق اوقات نماز و امتیازدهی، لطفاً ابتدا موقعیت مکانی و روش محاسبه اوقات را انتخاب کنید. انتخاب شما به‌صورت دائمی ذخیره شده و سپس فرآیند «ثبت نماز من» ادامه خواهد یافت.",
      country: "کشور",
      province: "استان / منطقه",
      district: "شهرستان / شهر",
      method: "روش محاسبه اوقات",
      confirm: "ذخیره و ادامه",
      cancel: "انصراف",
      errIncomplete: "لطفاً کشور، استان/منطقه، شهرستان/شهر و روش محاسبه اوقات را انتخاب کنید."
    },
    fil: {
      title: "Pagpili ng Lokasyon at Time Zone",
      desc: "Para sa tumpak na mga oras ng salah at pagpupuntos, mangyaring piliin muna ang iyong lokasyon at pamantayan sa pagkalkula ng oras. Permanenteng ise-save ang iyong napili bago magpatuloy sa I-save ang Aking Salah.",
      country: "Bansa",
      province: "Lalawigan / Rehiyon",
      district: "Distrito / Lungsod",
      method: "Pamantayan sa Pagkalkula ng Oras",
      confirm: "I-save at Magpatuloy",
      cancel: "Kanselahin",
      errIncomplete: "Mangyaring piliin ang bansa, lalawigan/rehiyon, distrito/lungsod, at pamantayan sa pagkalkula ng oras."
    },
    hr: {
      title: "Odabir lokacije i vremenske zone",
      desc: "Za točna namaska vremena i bodovanje najprije odaberite svoju lokaciju i metodu izračuna. Vaš će odabir biti trajno spremljen, a zatim će se nastaviti spremanje namaza.",
      country: "Država",
      province: "Županija / Regija",
      district: "Grad / Općina",
      method: "Metoda izračuna namaskih vremena",
      confirm: "Spremi i nastavi",
      cancel: "Odustani",
      errIncomplete: "Odaberite državu, županiju/regiju, grad/općinu i metodu izračuna namaskih vremena."
    },
    he: {
      title: "בחירת מיקום ואזור זמן",
      desc: "לקבלת זמני תפילה וניקוד מדויקים, אנא בחרו תחילה את המיקום ואת שיטת חישוב זמני התפילה שלכם. הבחירה תישמר לצמיתות ולאחר מכן תוכלו להמשיך בתיעוד התפילה.",
      country: "מדינה",
      province: "מחוז / אזור",
      district: "נפה / עיר",
      method: "שיטת חישוב זמני תפילה",
      confirm: "שמור והמשך",
      cancel: "ביטול",
      errIncomplete: "אנא בחרו מדינה, מחוז/אזור, נפה/עיר ושיטת חישוב זמני תפילה."
    },
    it: {
      title: "Scelta di Posizione e Fuso Orario",
      desc: "Per orari di preghiera e punteggi accurati, seleziona prima la tua posizione e il metodo di calcolo degli orari. La scelta verrà salvata in modo permanente, dopodiché potrai continuare con Registra la mia Preghiera.",
      country: "Paese",
      province: "Regione / Provincia",
      district: "Città / Comune",
      method: "Metodo di Calcolo degli Orari",
      confirm: "Salva e Continua",
      cancel: "Annulla",
      errIncomplete: "Seleziona paese, regione/provincia, città/comune e metodo di calcolo degli orari."
    },
    ja: {
      title: "地域とタイムゾーンの選択",
      desc: "正確な礼拝時間とスコア計算のため、まずお住まいの地域と計算基準を選択してください。選択内容は保存され、そのまま「礼拝を記録する」に進みます。",
      country: "国",
      province: "都道府県 / 州・地域",
      district: "市区町村 / 都市",
      method: "計算基準",
      confirm: "保存して続ける",
      cancel: "キャンセル",
      errIncomplete: "国、都道府県/地域、市区町村/都市、および計算基準をすべて選択してください。"
    },
    ky: {
      title: "Жайгашкан жерди жана убакыт алкагын тандоо",
      desc: "Так намаз убакыттары жана упайлоо үчүн алгач жайгашкан жериңизди жана убакыт эсептөө стандартын тандаңыз. Тандооңуз туруктуу сакталып, андан соң «Намазымды сактоо» аракети улантылат.",
      country: "Өлкө",
      province: "Облус / Аймак",
      district: "Район / Шаар",
      method: "Убакыт эсептөө стандарты",
      confirm: "Сактоо жана улантуу",
      cancel: "Жокко чыгаруу",
      errIncomplete: "Өлкөнү, облусту/аймакты, районду/шаарды жана убакыт эсептөө стандартын тандаңыз."
    },
    ms: {
      title: "Pilihan Lokasi dan Zon Masa",
      desc: "Untuk waktu solat dan pemarkahan yang tepat, sila pilih lokasi serta kaedah kiraan waktu solat anda terlebih dahulu. Pilihan anda akan disimpan secara kekal sebelum meneruskan proses Rekodkan Solat Saya.",
      country: "Negara",
      province: "Negeri / Wilayah",
      district: "Daerah / Bandar",
      method: "Kaedah Kiraan Waktu Solat",
      confirm: "Simpan dan Teruskan",
      cancel: "Batal",
      errIncomplete: "Sila pilih negara, negeri/wilayah, daerah/bandar dan kaedah kiraan waktu solat."
    },
    uz: {
      title: "Joylashuv va vaqt mintaqasini tanlash",
      desc: "Toʻgʻri namoz vaqtlari va baholash uchun iltimos, avval joylashuvingiz hamda vaqtni hisoblash standartini tanlang. Tanlovingiz doimiy saqlanadi va shundan soʻng Namozimni qayd etish jarayoni davom etadi.",
      country: "Davlat",
      province: "Viloyat / Hudud",
      district: "Tuman / Shahar",
      method: "Vaqtni hisoblash standarti",
      confirm: "Saqlash va davom etish",
      cancel: "Bekor qilish",
      errIncomplete: "Iltimos, davlat, viloyat/hudud, tuman/shahar va vaqtni hisoblash standartini tanlang."
    },
    ps: {
      title: "د موقعیت او وخت سیمې ټاکل",
      desc: "د لمانځه د دقیقو وختونو او نمرو محاسبې لپاره، مهرباني وکړئ لومړی خپل موقعیت او د وخت د محاسبې معیار وټاکئ. ستاسو انتخاب به په دایمي ډول خوندي شي او بیا به د «خپل لمونځ ثبت کړئ» پروسې ته دوام ورکړل شي.",
      country: "هېواد",
      province: "ولایت / سیمه",
      district: "ولسوالي / ښار",
      method: "د وخت د محاسبې معیار",
      confirm: "خوندي کړئ او دوام ورکړئ",
      cancel: "لغوه کول",
      errIncomplete: "مهرباني وکړئ هېواد، ولایت/سیمه، ولسوالي/ښار او د وخت د محاسبې معیار وټاکئ."
    },
    sw: {
      title: "Uchaguzi wa Eneo na Saa za Eneo",
      desc: "Kwa nyakati sahihi za swala na alama, tafadhali chagua kwanza eneo lako na njia ya kukokotoa nyakati. Chaguo lako litahifadhiwa moja kwa moja kisha utaendelea na hatua ya Hifadhi Swala Yangu.",
      country: "Nchi",
      province: "Mkoa / Jimbo",
      district: "Wilaya / Mji",
      method: "Njia ya Kukokotoa Nyakati",
      confirm: "Hifadhi na Endelea",
      cancel: "Ghairi",
      errIncomplete: "Tafadhali chagua nchi, mkoa/jimbo, wilaya/mji na njia ya kukokotoa nyakati."
    },
    el: {
      title: "Επιλογή Τοποθεσίας & Ζώνης Ώρας",
      desc: "Για ακριβείς ώρες προσευχής και βαθμολόγηση, επιλέξτε πρώτα την τοποθεσία σας και τη μέθοδο υπολογισμού. Η επιλογή σας θα αποθηκευτεί μόνιμα και έπειτα θα συνεχίσετε στην Καταγραφή Προσευχής.",
      country: "Χώρα",
      province: "Περιφέρεια / Νομός",
      district: "Πόλη / Δήμος",
      method: "Μέθοδος Υπολογισμού",
      confirm: "Αποθήκευση & Συνέχεια",
      cancel: "Ακύρωση",
      errIncomplete: "Παρακαλούμε επιλέξτε χώρα, περιφέρεια/νομό, πόλη/δήμο και μέθοδο υπολογισμού."
    }
  };

  const VAKIT_ACTIVE_I18N = {
    tr: { badge: 'VAKİT GİRDİ', pending: 'Kılınmayı Bekliyor' },
    en: { badge: 'TIME ENTERED', pending: 'Waiting to Pray' },
    ru: { badge: 'ВРЕМЯ НАСТУПИЛО', pending: 'Ожидает намаза' },
    ar: { badge: 'دخل الوقت', pending: 'بانتظار الصلاة' },
    de: { badge: 'ZEIT BEGONNEN', pending: 'Wartet auf Gebet' },
    fr: { badge: 'HEURE ENTRÉE', pending: 'En attente de prière' },
    es: { badge: 'HORA ACTUAL', pending: 'Pendiente de rezar' },
    pt: { badge: 'HORA ATUAL', pending: 'Aguardando oração' },
    zh: { badge: '时间已到', pending: '等待礼拜' },
    ku: { badge: 'DEM HAT', pending: 'Li benda nimêjê' },
    hi: { badge: 'वक़्त हो गया', pending: 'नमाज़ बाकी है' },
    ur: { badge: 'وقت ہو گیا', pending: 'نماز کا انتظار' },
    bn: { badge: 'ওয়াক্ত হয়েছে', pending: 'নামাজের অপেক্ষায়' },
    id: { badge: 'WAKTU TIBA', pending: 'Menunggu Shalat' },
    ko: { badge: '예배 시간', pending: '예배 대기 중' },
    sq: { badge: "KOHA HYRI", pending: "Në pritje të faljes" },
    az: { badge: "VAXT DAXİL OLDU", pending: "Qılınmağı Gözləyir" },
    bg: { badge: "ВРЕМЕТО НАСТЪПИ", pending: "Очаква отслужване" },
    fa: { badge: "وقت داخل شد", pending: "در انتظار اقامه" },
    fil: { badge: "ORAS NA NG SALAH", pending: "Naghihintay na Isagawa" },
    hr: { badge: "VRIJEME NASTUPILO", pending: "Čeka klanjanje" },
    he: { badge: "הזמן נכנס", pending: "ממתינה לתפילה" },
    it: { badge: "ORARIO ATTIVO", pending: "In attesa di preghiera" },
    ja: { badge: "時間内", pending: "未記録" },
    ky: { badge: "УБАКЫТ КИРДИ", pending: "Окулууну күтүүдө" },
    ms: { badge: "MASUK WAKTU", pending: "Menunggu Ditunaikan" },
    uz: { badge: "VAQT KIRDI", pending: "Oʻqilishini kutmoqda" },
    ps: { badge: "وخت داخل شو", pending: "ادا کېدو ته منتظر" },
    sw: { badge: "WAKATI UMEINGIA", pending: "Inasubiri Kuswaliwa" },
    el: { badge: "ΕΝΕΡΓΗ ΩΡΑ", pending: "Αναμένει Προσευχή" }
  };

  function fmt(tpl, vars) {
    let out = String(tpl || '');
    if (!vars) return out;
    Object.keys(vars).forEach(function (k) {
      out = out.split('{' + k + '}').join(String(vars[k] === undefined || vars[k] === null ? '' : vars[k]));
    });
    return out;
  }

  function mergeParts(baseParts, locParts) {
    return baseParts.map(function (base, idx) {
      const loc = (locParts && locParts[idx]) || {};
      return {
        arabic: base.arabic,
        trans: loc.trans || base.arabic,
        meaning: loc.meaning || '',
        audio: base.audio.map(function (a) { return ASSET_BASE + a; }),
        duration: base.duration
      };
    });
  }

  function mergeSingle(base, loc) {
    const l = loc || {};
    return {
      arabic: base.arabic,
      trans: l.trans || base.arabic,
      meaning: l.meaning || '',
      audio: base.audio.map(function (a) { return ASSET_BASE + a; }),
      duration: base.duration
    };
  }

  const T = I18N.texts || {};
  const TEXTS = {
    tekbir: mergeSingle(
      { arabic: 'اَللّٰهُ اَكْبَرُ', audio: ['ses/ses_e/tekbir_giris.mp3'] },
      T.tekbir
    ),
    subhanekeParts: mergeParts([
      { arabic: 'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ', audio: ['ses/ses_e/subhaneke_1.mp3'], duration: 3500 },
      { arabic: 'وَتَبَارَكَ اسْمُكَ', audio: ['ses/ses_e/subhaneke_2.mp3'], duration: 2000 },
      { arabic: 'وَتَعَالٰى جَدُّكَ', audio: ['ses/ses_e/subhaneke_3.mp3'], duration: 2000 },
      { arabic: 'وَلَا اِلٰهَ غَيْرُكَ', audio: ['ses/ses_e/subhaneke_4.mp3'], duration: 2500 }
    ], T.subhanekeParts),
    euzu: mergeSingle(
      { arabic: 'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', audio: ['ses/ses_e/euzu.mp3'], duration: 4500 },
      T.euzu
    ),
    besmele: mergeSingle(
      { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', audio: ['ses/ses_e/besmele.mp3'], duration: 3500 },
      T.besmele
    ),
    fatihaParts: mergeParts([
      { arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ', audio: ['ses/ses_e/fatiha_1.mp3'], duration: 3500 },
      { arabic: 'اَلرَّحْمٰنِ الرَّحِيمِ', audio: ['ses/ses_e/fatiha_2.mp3'], duration: 2500 },
      { arabic: 'مَالِكِ يَوْمِ الدِّينِ', audio: ['ses/ses_e/fatiha_3.mp3'], duration: 3500 },
      { arabic: 'اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِينُ', audio: ['ses/ses_e/fatiha_4.mp3'], duration: 4500 },
      { arabic: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', audio: ['ses/ses_e/fatiha_5.mp3'], duration: 3500 },
      { arabic: 'صِرَاطَ الَّذِينَ اَنْعَمْتَ عَلَيْهِمْ', audio: ['ses/ses_e/fatiha_6.mp3'], duration: 4500 },
      { arabic: 'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', audio: ['ses/ses_e/fatiha_7.mp3'], duration: 10500 },
      { arabic: 'اٰمِينَ', audio: ['ses/ses_e/fatiha_8.mp3'], duration: 1800 }
    ], T.fatihaParts),
    kevserParts: mergeParts([
      { arabic: 'اِنَّا اَعْطَيْنَاكَ الْكَوْثَرَ', audio: ['ses/ses_e/kevser_1.mp3'], duration: 4500 },
      { arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', audio: ['ses/ses_e/kevser_2.mp3'], duration: 2500 },
      { arabic: 'اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ', audio: ['ses/ses_e/kevser_3.mp3'], duration: 4500 }
    ], T.kevserParts),
    ihlasParts: mergeParts([
      { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدٌ', audio: ['ses/ses_e/ihlas_1.mp3'], duration: 2500 },
      { arabic: 'اَللّٰهُ الصَّمَدُ', audio: ['ses/ses_e/ihlas_2.mp3'], duration: 2500 },
      { arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', audio: ['ses/ses_e/ihlas_3.mp3'], duration: 3500 },
      { arabic: 'وَلَمْ يَكُنْ لَهُ كُفُوًا اَحَدٌ', audio: ['ses/ses_e/ihlas_4.mp3'], duration: 3500 }
    ], T.ihlasParts),
    ruku: mergeSingle(
      { arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', audio: ['ses/ses_e/ruku_1.mp3', 'ses/ses_e/ruku_2.mp3', 'ses/ses_e/ruku_3.mp3'] },
      T.ruku
    ),
    kavme: mergeSingle(
      { arabic: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا لَكَ الْحَمْدُ', audio: ['ses/ses_e/semiallahu.mp3', 'ses/ses_e/rabbenalekelhamd.mp3'] },
      T.kavme
    ),
    secde: mergeSingle(
      { arabic: 'سُبْحَانَ رَبِّيَ الْاَعْلٰى', audio: ['ses/ses_e/subhanerabbiyelala_1.mp3', 'ses/ses_e/subhanerabbiyelala_2.mp3', 'ses/ses_e/subhanerabbiyelala_3.mp3'] },
      T.secde
    ),
    celse: mergeSingle(
      { arabic: 'اَللّٰهُ اَكْبَرُ', audio: ['ses/ses_e/tekbir_genel.mp3'] },
      T.celse
    ),
    tahiyyatParts: mergeParts([
      { arabic: 'اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ', audio: ['ses/ses_e/tahiyyat_1.mp3'], duration: 4500 },
      { arabic: 'اَلسَّلَامُ عَلَيْكَ اَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ', audio: ['ses/ses_e/tahiyyat_2.mp3'], duration: 5500 },
      { arabic: 'اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِينَ', audio: ['ses/ses_e/tahiyyat_3.mp3'], duration: 5500 },
      { arabic: 'اَشْهَدُ اَنْ لَا اِلٰهَ اِلَّا اللّٰهُ', audio: ['ses/ses_e/tahiyyat_4.mp3'], duration: 3500 },
      { arabic: 'وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', audio: ['ses/ses_e/tahiyyat_5.mp3'], duration: 4500 }
    ], T.tahiyyatParts),
    salliParts: mergeParts([
      { arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ', audio: ['ses/ses_e/salli_1.mp3'], duration: 6500 },
      { arabic: 'كَمَا صَلَّيْتَ عَلٰى اِبْرَاهِيمَ وَعَلٰى اٰلِ اِبْرَاهِيمَ', audio: ['ses/ses_e/salli_2.mp3'], duration: 5500 },
      { arabic: 'اِنَّكَ حَمِيدٌ مَجِيدٌ', audio: ['ses/ses_e/salli_3.mp3'], duration: 3500 }
    ], T.salliParts),
    barikParts: mergeParts([
      { arabic: 'اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى اٰلِ مُحَمَّدٍ', audio: ['ses/ses_e/barik_1.mp3'], duration: 6500 },
      { arabic: 'كَمَا بَارَكْتَ عَلٰى اِبْرَاهِيمَ وَعَلٰى اٰلِ اِبْرَاهِيمَ', audio: ['ses/ses_e/barik_2.mp3'], duration: 6500 },
      { arabic: 'اِنَّكَ حَمِيدٌ مَجِيدٌ', audio: ['ses/ses_e/barik_3.mp3'], duration: 3500 }
    ], T.barikParts),
    selamSag: mergeSingle(
      { arabic: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ', audio: ['ses/ses_e/salam_1.mp3'], duration: 4500 },
      T.selamSag
    ),
    selamSol: mergeSingle(
      { arabic: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ', audio: ['ses/ses_e/salam_2.mp3'], duration: 4500 },
      T.selamSol
    )
  };

  const V = I18N.vakitler || {};
  const VAKITLER = {
    sabah: {
      name: V.sabah.name, sub: V.sabah.sub, summary: V.sabah.summary,
      iconSvg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"></path><path d="m4.93 10.93 1.41 1.41"></path><path d="M2 18h2"></path><path d="M20 18h2"></path><path d="m19.07 10.93-1.41 1.41"></path><path d="M22 22H2"></path><path d="m8 6 4-4 4 4"></path><path d="M16 18a4 4 0 0 0-8 0"></path></svg>',
      rekats: [{ id: 'farz', label: V.sabah.rekatLabel, count: 2, kind: 'farz', niyet: V.sabah.niyet }]
    },
    ogle: {
      name: V.ogle.name, sub: V.ogle.sub, summary: V.ogle.summary,
      iconSvg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
      rekats: [{ id: 'farz', label: V.ogle.rekatLabel, count: 4, kind: 'farz', niyet: V.ogle.niyet }]
    },
    ikindi: {
      name: V.ikindi.name, sub: V.ikindi.sub, summary: V.ikindi.summary,
      iconSvg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="M20 12h2"></path><path d="m19.07 4.93-1.41 1.41"></path><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"></path><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"></path></svg>',
      rekats: [{ id: 'farz', label: V.ikindi.rekatLabel, count: 4, kind: 'farz', niyet: V.ikindi.niyet }]
    },
    aksam: {
      name: V.aksam.name, sub: V.aksam.sub, summary: V.aksam.summary,
      iconSvg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"></path><path d="m4.93 10.93 1.41 1.41"></path><path d="M2 18h2"></path><path d="M20 18h2"></path><path d="m19.07 10.93-1.41 1.41"></path><path d="M22 22H2"></path><path d="m16 6-4 4-4-4"></path><path d="M16 18a4 4 0 0 0-8 0"></path></svg>',
      rekats: [{ id: 'farz', label: V.aksam.rekatLabel, count: 3, kind: 'farz', niyet: V.aksam.niyet }]
    },
    yatsi: {
      name: V.yatsi.name, sub: V.yatsi.sub, summary: V.yatsi.summary,
      iconSvg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
      rekats: [{ id: 'farz', label: V.yatsi.rekatLabel, count: 4, kind: 'farz', niyet: V.yatsi.niyet }]
    }
  };

  function buildAbdestSteps(genderCode) {
    return (I18N.abdestSteps || []).map(function (item, idx) {
      const num = String(idx + 1).padStart(2, '0');
      return {
        title: item.title,
        farz: !!item.farz,
        badge: item.badge,
        desc: item.desc,
        img: ASSET_BASE + 'abdest/' + genderCode + '_' + num + '.png'
      };
    });
  }

  const ABDEST_STEPS_E = buildAbdestSteps('e');
  const ABDEST_STEPS_K = buildAbdestSteps('k');

  function buildSartlarData(genderCode) {
    const S = I18N.sartlar || { dis: [], ic: [] };
    return {
      dis: (S.dis || []).map(function (item, idx) {
        const num = String(idx + 1).padStart(2, '0');
        return { name: item.name, desc: item.desc, img: ASSET_BASE + 'sartlar/' + genderCode + '_' + num + '.png' };
      }),
      ic: (S.ic || []).map(function (item, idx) {
        const num = String(idx + 7).padStart(2, '0');
        return { name: item.name, desc: item.desc, img: ASSET_BASE + 'sartlar/' + genderCode + '_' + num + '.png' };
      })
    };
  }

  const SARTLAR_DATA_E = buildSartlarData('e');
  const SARTLAR_DATA_K = buildSartlarData('k');

  const POSE_IMAGES = {
    niyet:     { e: ASSET_BASE + 'namaz/01.niyet_e.png',    k: ASSET_BASE + 'namaz/01.niyet_k.png' },
    tekbir:    { e: ASSET_BASE + 'namaz/02.tekbir_e.png',   k: ASSET_BASE + 'namaz/02.tekbir_k.png' },
    kiyam:     { e: ASSET_BASE + 'namaz/03.kiyam_e.png',    k: ASSET_BASE + 'namaz/03.kiyam_k.png' },
    ruku:      { e: ASSET_BASE + 'namaz/04.ruku_e.png',     k: ASSET_BASE + 'namaz/04.ruku_k.png' },
    kavme:     { e: ASSET_BASE + 'namaz/05.kiyam_e.png',    k: ASSET_BASE + 'namaz/05.kiyam_k.png' },
    secde:     { e: ASSET_BASE + 'namaz/06.secde_e.png',    k: ASSET_BASE + 'namaz/06.secde_k.png' },
    celse:     { e: ASSET_BASE + 'namaz/07.secdeara_e.png', k: ASSET_BASE + 'namaz/07.secdeara_k.png' },
    oturus:    { e: ASSET_BASE + 'namaz/08.oturus_e.png',   k: ASSET_BASE + 'namaz/08.oturus_k.png' },
    selam_sag: { e: ASSET_BASE + 'namaz/09.selam1_e.png',   k: ASSET_BASE + 'namaz/09.selam1_k.png' },
    selam_sol: { e: ASSET_BASE + 'namaz/10.selam1_e.png',   k: ASSET_BASE + 'namaz/10.selam1_k.png' }
  };

  const POSE_META = I18N.poseMeta || {};

  function getPoseHtml(pose) {
    const gender = appState.gender === 'k' ? 'k' : 'e';
    const entry = POSE_IMAGES[pose] || POSE_IMAGES.kiyam;
    const src = entry[gender] || entry.e;
    const meta = POSE_META[pose] || POSE_META.kiyam || { title: '' };
    const extraClass = (pose === 'celse' || pose === 'oturus') ? ' pose-img-compact' : '';
    return '<img class="pose-img' + extraClass + '" src="' + src + '" alt="' + escapeHtml(meta.title) + '">';
  }

  function pushSentenceSteps(steps, pose, rekatLabel, bannerPrefix, parts) {
    parts.forEach(function (part, idx) {
      steps.push({
        pose: pose,
        rekatLabel: rekatLabel,
        banner: bannerPrefix + ' (' + (idx + 1) + '/' + parts.length + ')',
        arabic: part.arabic,
        trans: part.trans,
        meaning: part.meaning,
        audio: part.audio,
        duration: part.duration || 4000
      });
    });
  }

  function buildPrayerSteps(vakitKey, rekatObj) {
    const ST = I18N.steps || {};
    const steps = [];
    const total = rekatObj.count;
    const NIYET_AUDIO = [ASSET_BASE + 'ses/ses_e/niyet.mp3'];
    const TEKBIR_GIRIS = [ASSET_BASE + 'ses/ses_e/tekbir_giris.mp3'];
    const TEKBIR_TAHIYYAT = [ASSET_BASE + 'ses/ses_e/tekbir_tahiyyat.mp3'];
    const TEKBIR_GENEL = [ASSET_BASE + 'ses/ses_e/tekbir_genel.mp3'];

    steps.push({ pose: 'niyet', rekatLabel: ST.prepLabel, banner: ST.niyetBanner, arabic: '', trans: rekatObj.niyet, meaning: ST.niyetMeaning, audio: NIYET_AUDIO, duration: 8100 });
    steps.push({ pose: 'tekbir', rekatLabel: ST.startLabel, banner: ST.iftitahBanner, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: TEXTS.tekbir.meaning, audio: TEKBIR_GIRIS, duration: 5500 });

    for (let r = 1; r <= total; r += 1) {
      const rLabel = fmt(ST.rekatLabelTpl, { r: r });

      if (r === 1) {
        pushSentenceSteps(steps, 'kiyam', rLabel, ST.subhaneke, TEXTS.subhanekeParts);
        steps.push({ pose: 'kiyam', rekatLabel: rLabel, banner: ST.euzu, arabic: TEXTS.euzu.arabic, trans: TEXTS.euzu.trans, meaning: TEXTS.euzu.meaning, audio: TEXTS.euzu.audio, duration: TEXTS.euzu.duration });
        steps.push({ pose: 'kiyam', rekatLabel: rLabel, banner: ST.besmele, arabic: TEXTS.besmele.arabic, trans: TEXTS.besmele.trans, meaning: TEXTS.besmele.meaning, audio: TEXTS.besmele.audio, duration: TEXTS.besmele.duration });
      } else {
        steps.push({ pose: 'kiyam', rekatLabel: rLabel, banner: ST.besmele, arabic: TEXTS.besmele.arabic, trans: TEXTS.besmele.trans, meaning: TEXTS.besmele.meaning, audio: TEXTS.besmele.audio, duration: TEXTS.besmele.duration });
      }

      const fatihaVerses = TEXTS.fatihaParts.slice(0, 7);
      pushSentenceSteps(steps, 'kiyam', rLabel, ST.fatiha, fatihaVerses);
      if (TEXTS.fatihaParts.length > 7) {
        const aminPart = TEXTS.fatihaParts[7];
        steps.push({
          pose: 'kiyam',
          rekatLabel: rLabel,
          banner: ST.amin || (aminPart && aminPart.trans) || 'Âmîn',
          arabic: aminPart.arabic,
          trans: aminPart.trans,
          meaning: aminPart.meaning,
          audio: aminPart.audio,
          duration: aminPart.duration || 1800
        });
      }

      if (r === 1) {
        pushSentenceSteps(steps, 'kiyam', rLabel, ST.kevser, TEXTS.kevserParts);
      } else if (r === 2) {
        pushSentenceSteps(steps, 'kiyam', rLabel, ST.ihlas, TEXTS.ihlasParts);
      }

      steps.push({ pose: 'ruku', rekatLabel: rLabel, banner: ST.rukuTekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.rukuTekbirMeaning, audio: TEKBIR_GENEL, duration: 4400 });
      steps.push({ pose: 'ruku', rekatLabel: rLabel, banner: ST.ruku, arabic: TEXTS.ruku.arabic, trans: TEXTS.ruku.trans, meaning: TEXTS.ruku.meaning, audio: TEXTS.ruku.audio, duration: 7500 });
      steps.push({ pose: 'kavme', rekatLabel: rLabel, banner: ST.kavme, arabic: TEXTS.kavme.arabic, trans: TEXTS.kavme.trans, meaning: TEXTS.kavme.meaning, audio: TEXTS.kavme.audio, duration: 7000 });
      steps.push({ pose: 'secde', rekatLabel: rLabel, banner: ST.secde1Tekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.secde1TekbirMeaning, audio: TEKBIR_GENEL, duration: 4400 });
      steps.push({ pose: 'secde', rekatLabel: rLabel, banner: ST.secde1, arabic: TEXTS.secde.arabic, trans: TEXTS.secde.trans, meaning: TEXTS.secde.meaning, audio: TEXTS.secde.audio, duration: 7500 });
      steps.push({ pose: 'celse', rekatLabel: rLabel, banner: ST.celseTekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.celseTekbirMeaning, audio: TEKBIR_GENEL, duration: 4400 });
      steps.push({ pose: 'secde', rekatLabel: rLabel, banner: ST.secde2Tekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.secde2TekbirMeaning, audio: TEKBIR_GENEL, duration: 4400 });
      steps.push({ pose: 'secde', rekatLabel: rLabel, banner: ST.secde2, arabic: TEXTS.secde.arabic, trans: TEXTS.secde.trans, meaning: TEXTS.secde.meaning, audio: TEXTS.secde.audio, duration: 7500 });

      if (r === 2 && total > 2) {
        steps.push({ pose: 'oturus', rekatLabel: ST.rekat2End, banner: ST.firstSitTekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.sitTekbirMeaning, audio: TEKBIR_TAHIYYAT, duration: 3800 });
        pushSentenceSteps(steps, 'oturus', ST.rekat2End, ST.firstSitTahiyyat, TEXTS.tahiyyatParts);
      }

      if (r === total) {
        steps.push({ pose: 'oturus', rekatLabel: ST.lastSitLabel, banner: ST.lastSitTekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.sitTekbirMeaning, audio: TEKBIR_TAHIYYAT, duration: 3800 });
        pushSentenceSteps(steps, 'oturus', ST.lastSitLabel, ST.lastSitTahiyyat, TEXTS.tahiyyatParts);
        pushSentenceSteps(steps, 'oturus', ST.lastSitLabel, ST.salli, TEXTS.salliParts);
        pushSentenceSteps(steps, 'oturus', ST.lastSitLabel, ST.barik, TEXTS.barikParts);
        steps.push({ pose: 'selam_sag', rekatLabel: ST.finishLabel, banner: ST.selamSag, arabic: TEXTS.selamSag.arabic, trans: TEXTS.selamSag.trans, meaning: TEXTS.selamSag.meaning, audio: TEXTS.selamSag.audio, duration: TEXTS.selamSag.duration });
        steps.push({ pose: 'selam_sol', rekatLabel: ST.finishLabel, banner: ST.selamSol, arabic: TEXTS.selamSol.arabic, trans: TEXTS.selamSol.trans, meaning: TEXTS.selamSol.meaning, audio: TEXTS.selamSol.audio, duration: TEXTS.selamSol.duration });
      } else if (!(r === 2 && total > 2)) {
        steps.push({ pose: 'kiyam', rekatLabel: fmt(ST.standNextLabelTpl, { r: r + 1 }), banner: fmt(ST.standNextTekbirTpl, { r: r + 1 }), arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: fmt(ST.standNextMeaningTpl, { r: r + 1 }), audio: TEKBIR_GENEL, duration: 4400 });
      } else {
        steps.push({ pose: 'kiyam', rekatLabel: ST.stand3Label, banner: ST.stand3Tekbir, arabic: TEXTS.tekbir.arabic, trans: TEXTS.tekbir.trans, meaning: ST.stand3Meaning, audio: TEKBIR_GENEL, duration: 4400 });
      }
    }
    return steps;
  }

  const appState = {
    currentView: 'homeView',
    prevView: 'homeView',
    selectedVakit: null,
    selectedRekat: null,
    steps: [],
    stepIndex: 0,
    isPlaying: false,
    gender: 'e',
    fontScale: 1,
    speed: 1,
    audioMode: 'voice',
    showTrans: true,
    showMeaning: true,
    showArabic: false,
    darkMode: false,
    completedRekats: [],
    abdestChecked: [],
    sartTab: 'dis',
    sartlarMainTab: 'abdest',
    lastPrayer: null,
    drawerOpen: false,
    skippedViaShortcut: false
  };

  let autoPlayTimer = null;
  let timerAnimFrame = null;
  let stepStartTime = 0;
  let audioCtx = null;
  let activeAudio = null;
  let sharedAudioPlayer = null;
  let audioQueueToken = 0;
  let audioStallTimer = null;
  const STORAGE_KEY = 'namaz_becerisi_state_v1';

  function getSharedAudioPlayer() {
    if (!sharedAudioPlayer) {
      sharedAudioPlayer = new Audio();
      sharedAudioPlayer.preload = 'auto';
    }
    return sharedAudioPlayer;
  }

  function playChime(pose) {
    if (appState.audioMode !== 'chime') return;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx || audioCtx.state === 'closed') audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') {
        const res = audioCtx.resume();
        if (res && typeof res.catch === 'function') res.catch(function () {});
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const freqMap = { niyet: 440, tekbir: 523.25, kiyam: 493.88, ruku: 392.0, kavme: 440, secde: 349.23, celse: 370.0, oturus: 392.0, selam_sag: 587.33, selam_sol: 659.25 };
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqMap[pose] || 440, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.onended = function () {
        try { osc.disconnect(); gain.disconnect(); } catch (e) {}
      };
      osc.start(now);
      osc.stop(now + 0.45);
    } catch (err) {}
  }

  function clearAudioStallTimer() {
    if (audioStallTimer) {
      clearTimeout(audioStallTimer);
      audioStallTimer = null;
    }
  }

  function stopSpeech() {
    audioQueueToken += 1;
    clearAudioStallTimer();
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.ontimeupdate = null;
        activeAudio.pause();
        activeAudio.removeAttribute('src');
        activeAudio.load();
      } catch (err) {}
      activeAudio = null;
    }
    try {
      if ('speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (err) {}
  }

  function resolveAudioSrc(rawPath, forceMale) {
    const p = String(rawPath || '').trim();
    if (!p) return '';
    const targetDir = (!forceMale && appState.gender === 'k') ? 'ses/ses_k/' : 'ses/ses_e/';
    return p.replace(/ses\/(?:ses_[ek]\/)?/, targetDir);
  }

  function speakStep(step, onComplete, onFallback) {
    stopSpeech();
    if (appState.audioMode !== 'voice' || !step) return false;

    if (step.audio && step.audio.length > 0) {
      const token = audioQueueToken;
      const files = step.audio.slice();
      let fileIdx = 0;
      let anyFilePlayed = false;
      let stepSettled = false;

      function finishStepAudio() {
        if (stepSettled || token !== audioQueueToken) return;
        stepSettled = true;
        clearAudioStallTimer();
        activeAudio = null;
        if (anyFilePlayed) {
          if (typeof onComplete === 'function') onComplete();
        } else if (typeof onFallback === 'function') {
          onFallback();
        } else if (typeof onComplete === 'function') {
          onComplete();
        }
      }

      function clearSharedPlayer(audio) {
        clearAudioStallTimer();
        if (!audio) return;
        try {
          audio.onended = null;
          audio.onerror = null;
          audio.ontimeupdate = null;
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        } catch (e) {}
        if (activeAudio === audio) activeAudio = null;
      }

      function playFileAt(rawPath, allowMaleFallback) {
        if (stepSettled || token !== audioQueueToken || appState.audioMode !== 'voice') return;
        const resolved = resolveAudioSrc(rawPath, !allowMaleFallback);
        if (!resolved) {
          playNextFile();
          return;
        }
        const src = encodeURI(resolved);
        let fallbackTried = !allowMaleFallback;
        let fileSettled = false;

        function handleFileFailure(audio) {
          if (fileSettled || stepSettled || token !== audioQueueToken) return;
          fileSettled = true;
          clearAudioStallTimer();
          if (!fallbackTried && appState.gender === 'k') {
            const maleFallback = resolveAudioSrc(rawPath, true);
            if (maleFallback && maleFallback !== resolved) {
              fallbackTried = true;
              clearSharedPlayer(audio);
              playFileAt(rawPath, false);
              return;
            }
          }
          clearSharedPlayer(audio);
          playNextFile();
        }

        try {
          const audio = getSharedAudioPlayer();
          audio.onended = null;
          audio.onerror = null;
          audio.ontimeupdate = null;
          try { audio.pause(); } catch (e) {}
          activeAudio = audio;
          audio.src = src;
          audio.playbackRate = appState.speed;

          let progressed = false;
          audio.ontimeupdate = function () {
            if (fileSettled || stepSettled || token !== audioQueueToken) return;
            if (audio.currentTime > 0.05) {
              progressed = true;
              clearAudioStallTimer();
            }
            if (!appState.isPlaying) return;
            const timerFill = el('stepTimerFill');
            if (timerFill && audio.duration > 0) {
              const fileProgress = audio.currentTime / audio.duration;
              const overall = ((fileIdx - 1 + fileProgress) / files.length) * 100;
              timerFill.style.width = Math.min(100, overall) + '%';
            }
          };

          audio.onended = function () {
            if (fileSettled || stepSettled || token !== audioQueueToken) return;
            fileSettled = true;
            clearAudioStallTimer();
            anyFilePlayed = true;
            playNextFile();
          };

          audio.onerror = function () {
            handleFileFailure(audio);
          };

          clearAudioStallTimer();
          audioStallTimer = setTimeout(function () {
            if (fileSettled || stepSettled || token !== audioQueueToken) return;
            if (!progressed && (!audio.currentTime || audio.currentTime <= 0.05)) {
              handleFileFailure(audio);
            }
          }, 3000);

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
              handleFileFailure(audio);
            });
          }
        } catch (err) {
          handleFileFailure(activeAudio);
        }
      }

      function playNextFile() {
        if (stepSettled || token !== audioQueueToken || appState.audioMode !== 'voice') return;
        if (fileIdx >= files.length) {
          finishStepAudio();
          return;
        }
        const rawPath = files[fileIdx];
        fileIdx += 1;
        playFileAt(rawPath, true);
      }

      playNextFile();
      return true;
    }

    try {
      if ('speechSynthesis' in window && window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function') {
        const textToSpeak = step.trans ? (step.banner + '. ' + step.trans) : step.banner;
        const utter = new window.SpeechSynthesisUtterance(textToSpeak);
        utter.lang = SPEECH_LANG;
        utter.rate = Math.min(1.5, Math.max(0.7, appState.speed));
        utter.onerror = function () {};
        window.speechSynthesis.speak(utter);
      }
    } catch (err) {}
    return false;
  }

  function syncCompletedVakitsToNative() {
    if (!window.NamazAndroid || typeof window.NamazAndroid.syncCompletedVakits !== 'function') return;
    try {
      const doneVakits = Object.keys(VAKITLER).filter(function (key) {
        const v = VAKITLER[key];
        return v && Array.isArray(v.rekats) && v.rekats.length > 0 && v.rekats.every(function (r) {
          return appState.completedRekats.indexOf(key + ':' + r.id) !== -1;
        });
      });
      const info = typeof getTodayFajrInfo === 'function' ? getTodayFajrInfo() : null;
      const cycleIso = info && info.cycleDateIso ? info.cycleDateIso : '';
      window.NamazAndroid.syncCompletedVakits(doneVakits.join(','), cycleIso);
    } catch (e) {}
  }

  function persistState() {
    try {
      const data = {
        gender: appState.gender,
        fontScale: appState.fontScale,
        speed: appState.speed,
        audioMode: appState.audioMode,
        showTrans: appState.showTrans,
        showMeaning: appState.showMeaning,
        showArabic: appState.showArabic,
        darkMode: appState.darkMode,
        completedRekats: appState.completedRekats,
        abdestChecked: appState.abdestChecked,
        lastPrayer: appState.lastPrayer
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {}
    syncCompletedVakitsToNative();
  }

  function restoreState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return;
      if (saved.gender === 'e' || saved.gender === 'k') appState.gender = saved.gender;
      if (typeof saved.fontScale === 'number') {
        appState.fontScale = Math.abs(saved.fontScale - 1.15) < 0.01 ? 1.2 : saved.fontScale;
      }
      if (typeof saved.speed === 'number') appState.speed = saved.speed;
      if (typeof saved.audioMode === 'string') appState.audioMode = saved.audioMode;
      if (typeof saved.showTrans === 'boolean') appState.showTrans = saved.showTrans;
      if (typeof saved.showMeaning === 'boolean') appState.showMeaning = saved.showMeaning;
      if (typeof saved.showArabic === 'boolean') appState.showArabic = saved.showArabic;
      if (typeof saved.darkMode === 'boolean') appState.darkMode = saved.darkMode;
      if (Array.isArray(saved.completedRekats)) appState.completedRekats = saved.completedRekats;
      if (Array.isArray(saved.abdestChecked)) appState.abdestChecked = saved.abdestChecked;
      if (saved.lastPrayer && saved.lastPrayer.vakit && saved.lastPrayer.rekatId) {
        appState.lastPrayer = saved.lastPrayer;
      }
    } catch (err) {}
  }

  function applyTheme(isDark) {
    appState.darkMode = !!isDark;
    document.documentElement.classList.toggle('theme-dark', appState.darkMode);
    document.querySelectorAll('#themeRow .pill-btn').forEach(function (btn) {
      const dt = btn.getAttribute('data-theme');
      const isActive = (dt === 'dark') === appState.darkMode;
      btn.classList.toggle('active', isActive);
    });
    __lastWidgetPushSignature = '';
    const snap = fetchNextVakitSnapshot(false);
    if (snap) pushPrayerWidgetDataToIos(snap);
  }

  function applyGender(gender) {
    const nextGender = gender === 'k' ? 'k' : 'e';
    const changed = appState.gender !== nextGender;
    appState.gender = nextGender;
    const isFemaleTheme = appState.gender === 'k';
    document.documentElement.classList.toggle('theme-female', isFemaleTheme);
    const infoCard = el('resumeBanner');
    if (infoCard) {
      infoCard.classList.add('prayer-info-card');
      infoCard.classList.toggle('female-theme', isFemaleTheme);
    }
    document.querySelectorAll('#genderRow .pill-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-gender') === appState.gender);
    });
    if (window.NamazAndroid && typeof window.NamazAndroid.syncWidgetAppearance === 'function') {
      try { window.NamazAndroid.syncWidgetAppearance(appState.gender); } catch (e) {}
    }
    __lastWidgetPushSignature = '';
    const snap = fetchNextVakitSnapshot(false);
    if (snap) pushPrayerWidgetDataToIos(snap);
    if (changed) {
      stopSpeech();
      if (appState.currentView === 'prayerView') {
        renderPrayerStep(appState.isPlaying);
      }
    }
    if (appState.currentView === 'abdestView' || appState.currentView === 'sartlarView') renderSartlarCombined();
  }

  function el(id) { return document.getElementById(id); }

  function applyFontScale(scale) {
    appState.fontScale = scale;
    document.documentElement.style.setProperty('--font-scale', String(scale));
    document.querySelectorAll('#fontScaleRow .pill-btn').forEach(function (btn) {
      const val = parseFloat(btn.getAttribute('data-scale') || '1');
      btn.classList.toggle('active', Math.abs(val - scale) < 0.01);
    });
    const cycleBtn = el('fontCycleBtn');
    if (cycleBtn) cycleBtn.textContent = scale < 1 ? 'A-' : (scale > 1 ? 'A+' : 'Aa');
  }

  function applyAudioMode(mode) {
    const UI = I18N.ui || {};
    appState.audioMode = mode;
    document.querySelectorAll('#audioModeRow .pill-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-audio') === mode);
    });
    const quickLabel = el('audioQuickLabel');
    const quickBtn = el('audioModeQuickBtn');
    if (quickLabel) quickLabel.textContent = mode === 'voice' ? UI.audioVoice : (mode === 'chime' ? UI.audioChime : UI.audioSilent);
    if (quickBtn) quickBtn.classList.toggle('is-on', mode !== 'silent');
    if (mode !== 'voice') stopSpeech();
  }

  function applySpeed(speed) {
    appState.speed = speed;
    const speedBtn = el('speedBtn');
    if (speedBtn) speedBtn.textContent = speed.toFixed(speed === 0.75 || speed === 1.25 ? 2 : 1) + 'x';
    document.querySelectorAll('#speedSettingRow .pill-btn').forEach(function (btn) {
      const val = parseFloat(btn.getAttribute('data-speed') || '1');
      btn.classList.toggle('active', Math.abs(val - speed) < 0.01);
    });
  }

  function applyLayerToggles() {
    const arabicBtn = el('toggleArabicBtn');
    const transBtn = el('toggleTransBtn');
    const meanBtn = el('toggleMeaningBtn');
    if (arabicBtn) arabicBtn.setAttribute('aria-checked', String(appState.showArabic));
    if (transBtn) transBtn.setAttribute('aria-checked', String(appState.showTrans));
    if (meanBtn) meanBtn.setAttribute('aria-checked', String(appState.showMeaning));

    const arabicLine = el('arabicLine');
    const transLine = el('transLine');
    const meanLine = el('meaningLine');
    if (arabicLine) arabicLine.classList.toggle('hidden', !appState.showArabic);
    if (transLine) transLine.classList.toggle('hidden', !appState.showTrans);
    if (meanLine) meanLine.classList.toggle('hidden', !appState.showMeaning);
  }

  function updateTopbar(eyebrow, title, showBack) {
    const topbarEl = document.querySelector('.topbar');
    const eb = el('topbarEyebrow');
    const tt = el('topbarTitle');
    const bb = el('backBtn');
    const tv = el('topVakitlerBtn');
    const te = el('topEgitimciBtn');
    const ts = el('topSartlarBtn');
    const sb = el('settingsBtn');
    if (topbarEl) topbarEl.classList.toggle('is-home-topbar', !showBack);
    if (eb) eb.textContent = eyebrow;
    if (tt) tt.textContent = title;
    if (bb) bb.classList.toggle('hidden', !showBack);
    if (tv) tv.classList.toggle('is-active', appState.currentView === 'vakitlerView');
    if (te) te.classList.toggle('is-active', appState.currentView === 'egitimciView');
    if (ts) ts.classList.toggle('is-active', appState.currentView === 'sartlarView');
    if (sb) sb.classList.toggle('is-active', appState.currentView === 'settingsView');
  }

  function showView(viewId) {
    if (typeof isTrAlarmRingLocked === 'function' && isTrAlarmRingLocked()) return;
    const TB = I18N.topbar || {};
    if (appState.currentView !== 'settingsView' && viewId === 'settingsView') {
      appState.prevView = appState.currentView;
    }
    if (appState.currentView === 'prayerView' && viewId !== 'prayerView') {
      pausePlayback();
      __lastAutoScrolledSolaSelamKey = '';
      cancelSolaSelamAutoScroll();
    }
    if (appState.currentView === 'vakitlerView' && viewId !== 'vakitlerView') {
      stopVakitCalendarTimer();
      stopQiblaCompass();
      closeAlarmEditorPage();
      if (typeof closeAlarmQuickActionModal === 'function') closeAlarmQuickActionModal();
      if (typeof closeAlarmInfoModal === 'function') closeAlarmInfoModal();
    }
    appState.currentView = viewId;

    ['homeView', 'prayerView', 'sartlarView', 'egitimciView', 'vakitlerView', 'namazKayitView', 'settingsView'].forEach(function (id) {
      const node = el(id);
      if (node) node.classList.toggle('hidden', id !== viewId);
    });

    const playerBar = el('playerBar');
    if (playerBar) playerBar.classList.toggle('hidden', viewId !== 'prayerView');

    const main = el('mainContent');
    if (main) main.scrollTop = 0;

    if (viewId !== 'settingsView') {
      stopAlertSoundPreview();
    }
    if (viewId === 'homeView') {
      updateTopbar(TB.homeEyebrow, TB.homeTitle, false);
      renderHomeState();
    } else {
      stopHomeCountdownTimer();
      closeHomeVakitTimesModal();
      if (viewId === 'prayerView' && appState.selectedVakit && appState.selectedRekat) {
        const v = VAKITLER[appState.selectedVakit];
        updateTopbar(fmt(TB.prayerEyebrowTpl, { sub: v.sub, name: v.name }), appState.selectedRekat.label, true);
        renderPrayerStep(false);
      } else if (viewId === 'sartlarView') {
        updateTopbar(TB.sartlarEyebrow, TB.sartlarTitle, true);
        renderSartlarCombined();
      } else if (viewId === 'egitimciView') {
        updateTopbar(TB.egitimciEyebrow, TB.egitimciTitle, true);
        hideEduRecentDropdown();
      } else if (viewId === 'vakitlerView') {
        updateTopbar(TB.vakitlerEyebrow, TB.vakitlerTitle, true);
        initVakitlerView();
      } else if (viewId === 'namazKayitView') {
        updateTopbar(TB.kayitEyebrow, TB.kayitTitle, true);
        initNamazKayitView();
      } else if (viewId === 'settingsView') {
        updateTopbar(TB.settingsEyebrow, TB.settingsTitle, true);
        refreshPersistentNotifToggleUi();
      }
    }
    if (typeof syncAlarmFabVisibility === 'function') {
      syncAlarmFabVisibility();
    }
    persistNavState();
  }

  function ensureUnifiedSartlarTabBar() {
    const container = document.querySelector('#sartlarView .sartlar-tab-container');
    if (!container || container.dataset.unifiedTabs === '1') return;
    container.dataset.unifiedTabs = '1';
    container.classList.add('vakit-tabs-bar');
    container.setAttribute('role', 'tablist');

    const tabAbdest = el('sartlarMainTabAbdest');
    const tabSartlar = el('sartlarMainTabSartlar');
    const tabBilgiler = el('sartlarMainTabBilgiler');
    const ordered = [tabAbdest, tabSartlar, tabBilgiler].filter(Boolean);
    ordered.forEach(function (btn) {
      btn.classList.add('vakit-tab-btn');
      btn.setAttribute('role', 'tab');
      container.appendChild(btn);
    });
    container.querySelectorAll('.sartlar-sub-tab-bar, .sartlar-main-tab-bar').forEach(function (wrap) {
      if (wrap && wrap.parentNode === container && wrap.children.length === 0) {
        wrap.parentNode.removeChild(wrap);
      }
    });
  }

  function renderSartlarCombined() {
    ensureUnifiedSartlarTabBar();
    const tab = appState.sartlarMainTab || 'abdest';
    const tabAbdest = el('sartlarMainTabAbdest');
    const tabSartlar = el('sartlarMainTabSartlar');
    const tabBilgiler = el('sartlarMainTabBilgiler');

    const contentAbdest = el('sartlarAbdestContent');
    const contentNamaz = el('sartlarNamazContent');
    const contentBilgiler = el('sartlarBilgilerContent');

    if (tabAbdest) {
      tabAbdest.classList.toggle('active', tab === 'abdest');
      tabAbdest.setAttribute('aria-selected', tab === 'abdest' ? 'true' : 'false');
    }
    if (tabSartlar) {
      tabSartlar.classList.toggle('active', tab === 'sartlar');
      tabSartlar.setAttribute('aria-selected', tab === 'sartlar' ? 'true' : 'false');
    }
    if (tabBilgiler) {
      tabBilgiler.classList.toggle('active', tab === 'bilgiler');
      tabBilgiler.setAttribute('aria-selected', tab === 'bilgiler' ? 'true' : 'false');
    }

    if (contentAbdest) contentAbdest.classList.toggle('hidden', tab !== 'abdest');
    if (contentNamaz) contentNamaz.classList.toggle('hidden', tab !== 'sartlar');
    if (contentBilgiler) contentBilgiler.classList.toggle('hidden', tab !== 'bilgiler');

    if (tab === 'abdest') {
      renderAbdest();
    } else if (tab === 'sartlar') {
      renderSartlar();
    }
    persistNavState();
  }

  const ACTIVE_CLOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><polyline points="12 9 12 13 14.8 14.6"></polyline><path d="M5 3L2 6"></path><path d="M22 6L19 3"></path></svg>';
  const ACTIVE_MOSQUE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.5 5.5L5.5 2.5L6.5 5.5V20H4.5V5.5ZM13.5 6.5C15.8 8.2 17.5 10.2 17.5 12.6V20H9.5V12.6C9.5 10.2 11.2 8.2 13.5 6.5ZM13.5 4.2C13.8 4.8 14.2 5.3 14.2 5.9C14.2 6.3 13.9 6.6 13.5 6.6C13.1 6.6 12.8 6.3 12.8 5.9C12.8 5.3 13.2 4.8 13.5 4.2ZM19 11.5L19.8 9.2L20.6 11.5V20H19V11.5ZM3 19.5H21.5V21H3V19.5Z"/></svg>';

  function getCurrentActiveVakitKey() {
    if (window.NamazAndroid && typeof window.NamazAndroid.getPrayerEligibilityJson === 'function') {
      try {
        const elig = JSON.parse(window.NamazAndroid.getPrayerEligibilityJson(''));
        if (elig && elig.ok) return elig.currentVakit || '';
      } catch (e) {}
    }
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return '';
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (!res || !res.ok || !res.times) return '';
      const t = res.times;
      const nowMs = Date.now();
      if (typeof t.imsakMillis === 'number' && typeof t.gunesMillis === 'number' &&
          typeof t.ogleMillis === 'number' && typeof t.ikindiMillis === 'number' &&
          typeof t.aksamMillis === 'number' && typeof t.yatsiMillis === 'number') {
        if (nowMs >= t.imsakMillis && nowMs < t.gunesMillis) return 'sabah';
        if (nowMs >= t.ogleMillis && nowMs < t.ikindiMillis) return 'ogle';
        if (nowMs >= t.ikindiMillis && nowMs < t.aksamMillis) return 'ikindi';
        if (nowMs >= t.aksamMillis && nowMs < t.yatsiMillis) return 'aksam';
        if (nowMs >= t.yatsiMillis || nowMs < t.imsakMillis) return 'yatsi';
        return '';
      }
      return '';
    } catch (e) {
      return '';
    }
  }

  const ACTIVE_ELAPSED_MAX_MS = 30 * 60 * 1000;

  function formatElapsedMinSec(elapsedMs) {
    const totalSec = Math.max(0, Math.floor(elapsedMs / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    const p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return '+' + p2(m) + ':' + p2(s);
  }

  function getActiveVakitStartMillis(vakitKey, snap, nowMs) {
    if (!vakitKey || !snap || !snap.times) return 0;
    const t = snap.times;
    const imsakMs = Number(t.imsakMillis) || 0;
    if (vakitKey === 'sabah') return imsakMs;
    if (vakitKey === 'ogle') return Number(t.ogleMillis) || 0;
    if (vakitKey === 'ikindi') return Number(t.ikindiMillis) || 0;
    if (vakitKey === 'aksam') {
      if (nowMs < imsakMs && snap.prevAksamMillis) return snap.prevAksamMillis;
      return Number(t.aksamMillis) || 0;
    }
    if (vakitKey === 'yatsi') {
      if (nowMs < imsakMs && snap.prevYatsiMillis) return snap.prevYatsiMillis;
      return Number(t.yatsiMillis) || 0;
    }
    return 0;
  }

  function getActiveVakitElapsedText(vakitKey, snap, nowMs) {
    const startMs = getActiveVakitStartMillis(vakitKey, snap, nowMs);
    if (!startMs) return '';
    const elapsedMs = nowMs - startMs;
    if (elapsedMs < 0 || elapsedMs >= ACTIVE_ELAPSED_MAX_MS) return '';
    return formatElapsedMinSec(elapsedMs);
  }

  function syncCardActiveIndicators(card, isCurrentPending, elapsedText) {
    let badge = card.querySelector('.vakit-active-badge');
    let pill = card.querySelector('.vakit-pending-pill');
    if (isCurrentPending) {
      const labels = VAKIT_ACTIVE_I18N[CURRENT_LANG] || VAKIT_ACTIVE_I18N.tr;
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'vakit-active-badge';
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML = ACTIVE_CLOCK_SVG + '<span>' + escapeHtml(labels.badge) + '</span><span class="vakit-active-dot"></span>';
        card.insertBefore(badge, card.firstChild);
      }
      if (elapsedText) {
        if (!pill) {
          pill = document.createElement('div');
          pill.className = 'vakit-pending-pill';
          pill.setAttribute('aria-hidden', 'true');
          pill.innerHTML = '<span class="vakit-pending-text" dir="ltr"></span>';
          card.appendChild(pill);
        }
        const textEl = pill.querySelector('.vakit-pending-text');
        if (textEl && textEl.textContent !== elapsedText) {
          textEl.textContent = elapsedText;
        }
      } else if (pill && pill.parentNode) {
        pill.parentNode.removeChild(pill);
      }
    } else {
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
    }
  }

  const HOME_VAKIT_MODAL_I18N = {
    tr: { title: 'Günlük Namaz Vakitleri', closeBtn: 'Kapat', stripAria: 'Günlük namaz vakitlerini göster', notifToggle: 'Vakit Bildirimi' },
    en: { title: 'Daily Prayer Times', closeBtn: 'Close', stripAria: 'Show daily prayer times', notifToggle: 'Prayer Alert' },
    ru: { title: 'Ежедневное время намазов', closeBtn: 'Закрыть', stripAria: 'Показать время намазов на сегодня', notifToggle: 'Уведомление' },
    ar: { title: 'مواقيت الصلاة اليومية', closeBtn: 'إغلاق', stripAria: 'عرض مواقيت الصلاة اليومية', notifToggle: 'إشعار الوقت' },
    de: { title: 'Tägliche Gebetszeiten', closeBtn: 'Schließen', stripAria: 'Heutige Gebetszeiten anzeigen', notifToggle: 'Gebetsanzeige' },
    fr: { title: 'Horaires de prière du jour', closeBtn: 'Fermer', stripAria: 'Afficher les horaires de prière', notifToggle: 'Notification' },
    es: { title: 'Horarios diarios de oración', closeBtn: 'Cerrar', stripAria: 'Mostrar los horarios de oración', notifToggle: 'Notificación' },
    pt: { title: 'Horários Diários de Oração', closeBtn: 'Fechar', stripAria: 'Mostrar horários de oração de hoje', notifToggle: 'Notificação' },
    zh: { title: '每日礼拜时间', closeBtn: '关闭', stripAria: '查看今日礼拜时间', notifToggle: '礼拜通知' },
    ku: { title: 'Demên Nimêjê yên Rojane', closeBtn: 'Bigire', stripAria: 'Demên nimêjê yên îro nîşan bide', notifToggle: 'Agahdariya Demê' },
    hi: { title: 'दैनिक नमाज़ का समय', closeBtn: 'बंद करें', stripAria: 'आज के नमाज़ के समय देखें', notifToggle: 'नमाज़ सूचना' },
    ur: { title: 'روزانہ اوقاتِ نماز', closeBtn: 'بند کریں', stripAria: 'آج کے اوقاتِ نماز دیکھیں', notifToggle: 'اوقات اطلاع' },
    bn: { title: 'দৈনিক নামাজের সময়সূচি', closeBtn: 'বন্ধ করুন', stripAria: 'আজকের নামাজের সময় দেখুন', notifToggle: 'নামাজ বিজ্ঞপ্তি' },
    id: { title: 'Jadwal Waktu Salat Harian', closeBtn: 'Tutup', stripAria: 'Tampilkan jadwal salat hari ini', notifToggle: 'Notifikasi Waktu' },
    ko: { title: '일일 예배 시간', closeBtn: '닫기', stripAria: '오늘의 예배 시간 보기', notifToggle: '예배 알림' },
    sq: { title: "Kohët Ditore të Namazit", closeBtn: "Mbyll", stripAria: "Shfaq kohët ditore të namazit", notifToggle: "Njoftimi i Kohëve" },
    az: { title: "Gündəlik Namaz Vaxtları", closeBtn: "Bağla", stripAria: "Gündəlik namaz vaxtlarını göstər", notifToggle: "Vaxt Bildirişi" },
    bg: { title: "Дневни времена за намаз", closeBtn: "Затвори", stripAria: "Покажи дневните времена за намаз", notifToggle: "Известие за време" },
    fa: { title: "اوقات نماز روزانه", closeBtn: "بستن", stripAria: "نمایش اوقات نماز روزانه", notifToggle: "اعلان اوقات نماز" },
    fil: { title: "Araw-araw na Oras ng Salah", closeBtn: "Isara", stripAria: "Ipakita ang araw-araw na oras ng salah", notifToggle: "Abiso ng Oras ng Salah" },
    hr: { title: "Dnevna namaska vremena", closeBtn: "Zatvori", stripAria: "Prikaži dnevna namaska vremena", notifToggle: "Obavijest za namaze" },
    he: { title: "זמני תפילה יומיים", closeBtn: "סגור", stripAria: "הצג זמני תפילה יומיים", notifToggle: "התראת זמני תפילה" },
    it: { title: "Orari di Preghiera Giornalieri", closeBtn: "Chiudi", stripAria: "Mostra gli orari di preghiera giornalieri", notifToggle: "Notifica Orari" },
    ja: { title: "本日の礼拝時間", closeBtn: "閉じる", stripAria: "本日の礼拝時間を表示", notifToggle: "礼拝時間の通知" },
    ky: { title: "Күнүмдүк намаз убакыттары", closeBtn: "Жабуу", stripAria: "Күнүмдүк намаз убакыттарын көрсөтүү", notifToggle: "Убакыт билдирүүсү" },
    ms: { title: "Waktu Solat Harian", closeBtn: "Tutup", stripAria: "Papar waktu solat harian", notifToggle: "Pemberitahuan Waktu Solat" },
    uz: { title: "Kunlik namoz vaqtlari", closeBtn: "Yopish", stripAria: "Kunlik namoz vaqtlarini koʻrsatish", notifToggle: "Vaqt bildirishnomasi" },
    ps: { title: "د ورځې د لمانځه وختونه", closeBtn: "تړل", stripAria: "د ورځې د لمانځه وختونه وښایاست", notifToggle: "د وخت خبرتیا" },
    sw: { title: "Nyakati za Swala za Kila Siku", closeBtn: "Funga", stripAria: "Onyesha nyakati za swala za kila siku", notifToggle: "Arifa ya Wakati wa Swala" },
    el: { title: "Ημερήσιες Ώρες Προσευχής", closeBtn: "Κλείσιμο", stripAria: "Εμφάνιση ημερήσιων ωρών προσευχής", notifToggle: "Ειδοποίηση Ωρών" }
  };

  let __homeCountdownTimer = null;
  let __nextVakitCache = null;

  function invalidateNextVakitCache() {
    __nextVakitCache = null;
  }

  function stopHomeCountdownTimer() {
    if (__homeCountdownTimer) {
      clearInterval(__homeCountdownTimer);
      __homeCountdownTimer = null;
    }
  }

  function shiftIsoDateDays(dateIso, deltaDays) {
    try {
      const parts = String(dateIso || '').split('-').map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return '';
      const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + deltaDays));
      const y = dt.getUTCFullYear();
      const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
      const d = String(dt.getUTCDate()).padStart(2, '0');
      return y + '-' + m + '-' + d;
    } catch (e) {
      return '';
    }
  }

  function truncateLocationLabel(raw, maxLen) {
    const s = String(raw || '').trim();
    if (!s) return '-';
    const chars = Array.from(s);
    if (chars.length <= maxLen) return s;
    return chars.slice(0, Math.max(1, maxLen - 1)).join('').trimEnd() + '…';
  }

  function formatCountdownDiff(diffMs) {
    const totalSec = Math.max(0, Math.floor(diffMs / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return '- ' + p2(h) + ' : ' + p2(m) + ' : ' + p2(s);
  }

  function fetchNextVakitSnapshot(forceRefresh) {
    const nowMs = Date.now();
    if (!forceRefresh && __nextVakitCache && (nowMs - __nextVakitCache.fetchedAt) < 45000) {
      return __nextVakitCache;
    }
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') {
      return null;
    }
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (!res || !res.ok || !res.times || !res.location) return null;
      const t = res.times;
      const loc = res.location;
      const TR = I18N.timeRows || {};
      const rows = [
        { key: 'imsak', label: TR.imsak || 'İmsak', time: t.imsak, millis: Number(t.imsakMillis) || 0 },
        { key: 'gunes', label: TR.gunes || 'Güneş', time: t.gunes, millis: Number(t.gunesMillis) || 0 },
        { key: 'ogle', label: TR.ogle || 'Öğle', time: t.ogle, millis: Number(t.ogleMillis) || 0 },
        { key: 'ikindi', label: TR.ikindi || 'İkindi', time: t.ikindi, millis: Number(t.ikindiMillis) || 0 },
        { key: 'aksam', label: TR.aksam || 'Akşam', time: t.aksam, millis: Number(t.aksamMillis) || 0 },
        { key: 'yatsi', label: TR.yatsi || 'Yatsı', time: t.yatsi, millis: Number(t.yatsiMillis) || 0 }
      ];

      let nextEntry = null;
      for (let i = 0; i < rows.length; i += 1) {
        if (rows[i].millis > nowMs) {
          nextEntry = rows[i];
          break;
        }
      }

      if (!nextEntry) {
        let tomorrowImsakTime = t.imsak;
        let tomorrowImsakMillis = (Number(t.imsakMillis) || nowMs) + 86400000;
        const tomorrowIso = shiftIsoDateDays(t.dateIso, 1);
        if (tomorrowIso) {
          try {
            const tmrRes = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(tomorrowIso));
            if (tmrRes && tmrRes.ok && tmrRes.times && Number(tmrRes.times.imsakMillis) > nowMs) {
              tomorrowImsakTime = tmrRes.times.imsak || tomorrowImsakTime;
              tomorrowImsakMillis = Number(tmrRes.times.imsakMillis);
            }
          } catch (e) {}
        }
        nextEntry = {
          key: 'imsak',
          label: TR.imsak || 'İmsak',
          time: tomorrowImsakTime,
          millis: tomorrowImsakMillis
        };
      }

      let prevAksamMillis = 0;
      let prevYatsiMillis = 0;
      if (nowMs < (Number(t.imsakMillis) || 0)) {
        const prevIso = shiftIsoDateDays(t.dateIso, -1);
        if (prevIso) {
          try {
            const prevRes = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(prevIso));
            if (prevRes && prevRes.ok && prevRes.times) {
              prevAksamMillis = Number(prevRes.times.aksamMillis) || 0;
              prevYatsiMillis = Number(prevRes.times.yatsiMillis) || 0;
            }
          } catch (e) {}
        }
      }

      __nextVakitCache = {
        fetchedAt: nowMs,
        location: loc,
        times: t,
        rows: rows,
        next: nextEntry,
        prevAksamMillis: prevAksamMillis,
        prevYatsiMillis: prevYatsiMillis
      };
      return __nextVakitCache;
    } catch (e) {
      return null;
    }
  }

  function stripParentheticalLabel(raw) {
    return String(raw || '').replace(/\s*(?:\([^)]*\)|（[^）]*）)/g, '').trim();
  }

  function hasNativePersistentNotifSupport() {
    return Boolean(
      window.NamazAndroid &&
      typeof window.NamazAndroid.setPersistentNotificationEnabled === 'function' &&
      typeof window.NamazAndroid.isPersistentNotificationEnabled === 'function'
    );
  }

  function applyPersistentNotifToggleUi(enabled) {
    const isOn = Boolean(enabled);
    const toggleWrap = el('nvNotifToggleWrap');
    if (toggleWrap) {
      toggleWrap.classList.toggle('is-on', isOn);
      toggleWrap.setAttribute('aria-checked', isOn ? 'true' : 'false');
    }
  }

  function refreshPersistentNotifToggleUi() {
    if (!hasNativePersistentNotifSupport()) return;
    try {
      applyPersistentNotifToggleUi(Boolean(window.NamazAndroid.isPersistentNotificationEnabled()));
    } catch (e) {}
  }

  window.__namazOnPersistentNotifChanged = function (enabled) {
    __prayerSoundAlertsCache = null;
    applyPersistentNotifToggleUi(Boolean(enabled));
  };

  const HOME_HADITH_I18N = {
    tr: { text: 'Namaz dinin direğidir.', source: '(Hadis-i Şerif)' },
    en: { text: 'Prayer is the pillar of religion.', source: '(Hadith)' },
    ar: { text: 'الصلاة عماد الدين.', source: '(حديث شريف)' },
    ru: { text: 'Намаз — опора религии.', source: '(Хадис)' },
    de: { text: 'Das Gebet ist die Säule der Religion.', source: '(Hadith)' },
    fr: { text: 'La prière est le pilier de la religion.', source: '(Hadith)' },
    es: { text: 'La oración es el pilar de la religión.', source: '(Hadiz)' },
    pt: { text: 'A oração é o pilar da religião.', source: '(Hadith)' },
    zh: { text: '礼拜是宗教的支柱。', source: '（圣训）' },
    ku: { text: 'Nimêj stûna dîn e.', source: '(Hedîsa Şerîf)' },
    hi: { text: 'नमाज़ दीन का स्तंभ है।', source: '(हदीस शरीफ़)' },
    ur: { text: 'نماز دین کا ستون ہے۔', source: '(حدیثِ شریف)' },
    bn: { text: 'নামাজ দ্বীনের খুঁটি।', source: '(হাদিস শরিফ)' },
    id: { text: 'Salat adalah tiang agama.', source: '(Hadis)' },
    ko: { text: '예배는 종교의 기둥입니다.', source: '(하디스)' },
    sq: { text: 'Namazi është shtylla e fesë.', source: '(Hadith)' },
    az: { text: 'Namaz dinin dirəyidir.', source: '(Hədisi-Şərif)' },
    bg: { text: 'Намазът е стълбът на религията.', source: '(Хадис)' },
    fa: { text: 'نماز ستون دین است.', source: '(حدیث شریف)' },
    fil: { text: 'Ang salah ang haligi ng relihiyon.', source: '(Hadith)' },
    hr: { text: 'Namaz je stub vjere.', source: '(Hadis)' },
    he: { text: 'התפילה היא עמוד התווך של הדת.', source: '(חדית׳)' },
    it: { text: 'La preghiera è il pilastro della religione.', source: '(Hadith)' },
    ja: { text: '礼拝は宗教の柱です。', source: '（ハディース）' },
    ky: { text: 'Намаз — диндин тиреги.', source: '(Хадис)' },
    ms: { text: 'Solat adalah tiang agama.', source: '(Hadis)' },
    uz: { text: 'Namoz dinning ustunidir.', source: '(Hadisi Sharif)' },
    ps: { text: 'لمونځ د دین ستن ده.', source: '(حدیث شریف)' },
    sw: { text: 'Swala ni nguzo ya dini.', source: '(Hadithi)' },
    el: { text: 'Η προσευχή είναι ο στύλος της θρησκείας.', source: '(Χαντίθ)' }
  };

  function ensureHomeHadithDom() {
    const homeIntro = document.querySelector('#homeView .home-intro');
    if (!homeIntro) return;
    homeIntro.classList.add('hadith-card');
    if (!homeIntro.querySelector('.hadith-card-star')) {
      const star = document.createElement('span');
      star.className = 'hadith-card-star';
      star.setAttribute('aria-hidden', 'true');
      star.innerHTML =
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round">' +
          '<rect x="5" y="5" width="14" height="14" rx="0.5"/>' +
          '<rect x="5" y="5" width="14" height="14" rx="0.5" transform="rotate(45 12 12)"/>' +
          '<circle cx="12" cy="12" r="2.2"/>' +
        '</svg>';
      homeIntro.insertBefore(star, homeIntro.firstChild);
    }
    const H = HOME_HADITH_I18N[CURRENT_LANG] || HOME_HADITH_I18N.tr;
    const hEl = homeIntro.querySelector('.home-heading');
    const lEl = homeIntro.querySelector('.home-lede');
    if (hEl) hEl.textContent = H.text;
    if (lEl) lEl.textContent = H.source;
  }

  function ensureHomeNotifToggleDom() {
    ensureHomeHadithDom();
    if (!hasNativePersistentNotifSupport()) return;
    const homeIntro = document.querySelector('#homeView .home-intro');
    if (!homeIntro) return;
    let toggleWrap = el('nvNotifToggleWrap');
    if (!toggleWrap) {
      const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
      toggleWrap = document.createElement('button');
      toggleWrap.id = 'nvNotifToggleWrap';
      toggleWrap.type = 'button';
      toggleWrap.className = 'nv-notif-toggle';
      toggleWrap.setAttribute('role', 'switch');
      toggleWrap.setAttribute('aria-checked', 'false');
      toggleWrap.setAttribute('aria-label', M.notifToggle || 'Vakit Bildirimi');
      toggleWrap.setAttribute('title', M.notifToggle || 'Vakit Bildirimi');
      toggleWrap.innerHTML =
        '<svg class="nv-notif-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>' +
          '<path d="M13.73 21a2 2 0 0 1-3.46 0"/>' +
        '</svg>' +
        '<span class="nv-notif-track" aria-hidden="true"><span class="nv-notif-thumb"></span></span>';
      toggleWrap.addEventListener('click', function (ev) {
        if (ev) {
          ev.stopPropagation();
          ev.preventDefault();
        }
        const nextEnabled = !toggleWrap.classList.contains('is-on');
        applyPersistentNotifToggleUi(nextEnabled);
        try {
          window.NamazAndroid.setPersistentNotificationEnabled(nextEnabled);
        } catch (e) {}
      });
      homeIntro.appendChild(toggleWrap);
    }
    refreshPersistentNotifToggleUi();
  }

  function ensureNextVakitBannerStructure(bannerEl) {
    if (!bannerEl) return;
    bannerEl.classList.add('next-vakit-banner', 'prayer-info-card');
    bannerEl.classList.toggle('female-theme', appState.gender === 'k');
    if (bannerEl.dataset && bannerEl.dataset.nvReady === '1') return;
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
    bannerEl.setAttribute('aria-label', M.stripAria);
    bannerEl.innerHTML =
      '<div class="nv-left">' +
        '<span id="nvPrayerName" class="nv-prayer-name"></span>' +
        '<span id="nvPrayerTime" class="nv-prayer-time"></span>' +
      '</div>' +
      '<div class="nv-right-group">' +
        '<div class="nv-right">' +
          '<span class="nv-loc-row">' +
            '<svg class="nv-pin-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
              '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>' +
            '</svg>' +
            '<span id="nvLocationName" class="nv-location-name"></span>' +
          '</span>' +
          '<span id="nvCountdown" class="nv-countdown" dir="ltr">- 00 : 00 : 00</span>' +
        '</div>' +
        '<svg class="nv-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="9 6 15 12 9 18"></polyline>' +
        '</svg>' +
      '</div>';

    if (bannerEl.dataset) bannerEl.dataset.nvReady = '1';
  }

  const TAKDIM_STORAGE_KEY = 'nb_last_seen_version';
  const TAKDIM_FONT_STEP_KEY = 'nb_takdim_font_step';
  const TAKDIM_PENDING_LANG_KEY = 'nb_takdim_pending_lang';
  const TAKDIM_FALLBACK_VERSION = '1.17-17';
  const TAKDIM_RTL_LANGS = { ar: true, ur: true, fa: true, he: true, ps: true };
  let takdimCurrentFontStep = 1;
  let takdimActiveLang = CURRENT_LANG;

  const TAKDIM_FALLBACK_TR = {
    heading: 'TAKDÎM',
    cards: [
      {
        title: '1. Hiç Bilmeyenler İçin Namaz Öğrenimi',
        desc: 'Sadece farz namazlarla başlayan sade sistemle Başlat\'a basıp ses ve görüntüyü takip edin; kablosuz kulaklıkla kimse duymadan çalışın. Çocuklar telefonu seccadeye bırakıp tekrar ettikçe en geç 20 günde namazı tek başına kılabilir.'
      },
      {
        title: '2. Namaz Puanlama Sistemi',
        desc: 'Ertelemeyi bitiren oto-kontrol yöntemi! Erken kılana 100, geciktikçe 80 ve 50 puana düşen sistemle düzenli alışkanlık kazanın. Ebeveynler çocuklara hedef puan ve ödül belirleyerek motivasyonu zirveye taşıyabilir.'
      },
      {
        title: '3. Sabah Namazına Uyandıran Alarm',
        desc: 'Görev bitmeden susmayan akıllı alarm! Susturma tuşunun çalışmadığı bu sistemde seçtiğiniz matematik işlemlerini çözene ya da metni yazana kadar ses devam eder; uykunuz açılır, sabaha rahatça uyanırsınız.'
      },
      {
        title: '4. Akıllı Namaz Bildirimleri',
        desc: 'Bildirim çubuğunda Hicri ay bilgisiyle vakte kalan süreyi (−), vakit girdikten sonraki ilk 30 dakikayı (+) sayaçla görün. Son 15 dakikada üst satır ve kilit ekranında ikon içinde canlı geri sayım (15 → 0 dk) başlar; Hicri–Miladi çevirici, ezan, ses ve titreşim ayarlarını tek sayfadan yönetin.'
      }
    ],
    bullets: [
      { label: '30 Farklı Dil Desteği:', desc: 'Dünyanın her yerinden kullanıcılar için 30 farklı dil seçeneğiyle kolay erişim.' },
      { label: 'Kişiselleştirilebilir Okuma & Ses:', desc: 'Arapça metin, Türkçe okunuş ve meal katmanları ile ses hızı ve yazı boyutu ayarları.' },
      { label: 'Öğretmen ve Veli Takibi:', desc: '10 haneli kodla öğrenci gelişimini takip etme ve toplu PDF raporlama.' },
      { label: 'Görsel Rehber:', desc: 'Abdest ve namazın şartları için sade ve anlaşılır görsel anlatım.' }
    ],
    videoBtn: 'Video İzle',
    videoSoon: 'Yakında yüklenecektir.',
    okBtn: 'Tamam',
    startBtn: 'Uygulamaya Başla',
    miniSub: 'Takdîm & Uygulama Bilgisi',
    miniAria: 'Takdîm ve uygulama bilgilerini aç',
    closeAria: 'Kapat',
    fontAria: 'Yazı boyutunu değiştir',
    fontTitle: 'Yazı boyutu'
  };

  function isTakdimRtlLang(code) {
    return !!TAKDIM_RTL_LANGS[String(code || '').trim().toLowerCase()];
  }

  function normalizeSupportedLangCode(raw) {
    const clean = String(raw || '').trim().toLowerCase().replace(/_/g, '-');
    if (!clean) return '';
    const primary = clean.split('-')[0];
    const aliasMap = { iw: 'he', in: 'id', tl: 'fil', cmn: 'zh', yue: 'zh', kmr: 'ku', ckb: 'ku', prs: 'fa', pes: 'fa', zsm: 'ms', swh: 'sw' };
    const mapped = aliasMap[primary] || primary;
    const found = SUPPORTED_LANGUAGES.find(function (l) { return l.code === mapped; });
    return found ? found.code : '';
  }

  function getDeviceSystemSupportedLang() {
    const candidates = [];
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.getDeviceLanguage === 'function') {
        const nativeLocale = String(window.NamazAndroid.getDeviceLanguage() || '').trim();
        if (nativeLocale) candidates.push(nativeLocale);
      }
    } catch (e) {}
    try {
      if (navigator && Array.isArray(navigator.languages)) {
        navigator.languages.forEach(function (tag) {
          if (tag) candidates.push(String(tag));
        });
      }
      if (navigator && navigator.language) {
        candidates.push(String(navigator.language));
      }
    } catch (e) {}
    for (let i = 0; i < candidates.length; i += 1) {
      const code = normalizeSupportedLangCode(candidates[i]);
      if (code) return code;
    }
    return '';
  }

  function getTakdimCopy(langCode) {
    const dict = window.NAMAZ_TAKDIM_I18N || {};
    const code = normalizeSupportedLangCode(langCode) || CURRENT_LANG || 'tr';
    return dict[code] || dict[CURRENT_LANG] || dict.tr || TAKDIM_FALLBACK_TR;
  }

  function getCurrentTakdimVersion() {
    try {
      if (window.NamazAndroid) {
        const vCode = (typeof window.NamazAndroid.getAppVersionCode === 'function')
          ? String(window.NamazAndroid.getAppVersionCode() || '').trim()
          : '';
        const vName = (typeof window.NamazAndroid.getAppVersionName === 'function')
          ? String(window.NamazAndroid.getAppVersionName() || '').trim()
          : '';
        if (vName && vCode) return vName + '-' + vCode;
        if (vCode) return 'vc-' + vCode;
        if (vName) return vName;
      }
    } catch (e) {}
    return TAKDIM_FALLBACK_VERSION;
  }

  function applyTakdimFontStep(step) {
    const clamped = (step >= 1 && step <= 3) ? step : 1;
    takdimCurrentFontStep = clamped;
    const modalCard = el('takdimModalCard');
    if (modalCard) modalCard.setAttribute('data-font-step', String(clamped));
    const fontStepLabel = el('fontStepLabel');
    if (fontStepLabel) {
      fontStepLabel.textContent = 'Aa';
      fontStepLabel.style.fontSize = clamped === 1 ? '12.5px' : (clamped === 2 ? '14.5px' : '16.5px');
    }
    try {
      localStorage.setItem(TAKDIM_FONT_STEP_KEY, String(clamped));
    } catch (e) {}
  }

  function showTakdimVideoPopup(msg) {
    const popup = el('videoPopup');
    const msgEl = el('videoPopupMsg');
    const copy = getTakdimCopy(takdimActiveLang);
    if (msgEl) msgEl.textContent = msg || copy.videoSoon;
    if (popup) popup.classList.add('show');
  }

  function hideTakdimVideoPopup() {
    const popup = el('videoPopup');
    if (popup) popup.classList.remove('show');
  }

  function openTakdimVideoUrl(url) {
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.openExternalUrl === 'function') {
        window.NamazAndroid.openExternalUrl(url);
        return;
      }
    } catch (e) {}
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (e) {}
  }

  function buildTakdimListHtml(copy) {
    const playSvg =
      '<svg class="takdim-video-btn-icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/>' +
      '</svg>';
    const cardsHtml = (copy.cards || []).map(function (c, idx) {
      return (
        '<li class="takdim-highlight-card">' +
          '<div class="takdim-title-text">' + escapeHtml(c.title) + '</div>' +
          '<div class="takdim-body-text takdim-highlight-desc takdim-justify">' + escapeHtml(c.desc) + '</div>' +
          '<div class="takdim-video-row">' +
            '<button type="button" class="takdim-video-btn" data-video-index="' + idx + '" data-video-url="">' +
              playSvg + '<span>' + escapeHtml(copy.videoBtn) + '</span>' +
            '</button>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    const bulletsHtml = (copy.bullets || []).map(function (b, idx) {
      return (
        '<li class="takdim-bullet-item' + (idx === 0 ? ' is-first' : '') + '">' +
          '<span class="takdim-bullet-dot" aria-hidden="true"></span>' +
          '<span class="takdim-body-text takdim-bullet-text takdim-justify"><strong>' + escapeHtml(b.label) + '</strong> ' + escapeHtml(b.desc) + '</span>' +
        '</li>'
      );
    }).join('');

    return cardsHtml + bulletsHtml;
  }

  function bindTakdimVideoButtons(modal) {
    if (!modal) return;
    modal.querySelectorAll('.takdim-video-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const url = (btn.getAttribute('data-video-url') || '').trim();
        if (url) {
          openTakdimVideoUrl(url);
        } else {
          showTakdimVideoPopup(getTakdimCopy(takdimActiveLang).videoSoon);
        }
      });
    });
  }

  function renderTakdimModalContent(langCode) {
    const resolvedLang = normalizeSupportedLangCode(langCode) || CURRENT_LANG || 'tr';
    takdimActiveLang = resolvedLang;
    const copy = getTakdimCopy(resolvedLang);
    const dir = isTakdimRtlLang(resolvedLang) ? 'rtl' : 'ltr';

    const modalCard = el('takdimModalCard');
    if (modalCard) {
      modalCard.setAttribute('dir', dir);
      modalCard.setAttribute('lang', resolvedLang);
    }
    const closeBtn = el('btnCloseModal');
    if (closeBtn) closeBtn.setAttribute('aria-label', copy.closeAria);

    const titleEl = el('takdimTitle');
    if (titleEl) titleEl.textContent = copy.heading;

    const fontScaleBtn = el('btnFontScale');
    if (fontScaleBtn) {
      fontScaleBtn.setAttribute('aria-label', copy.fontAria);
      fontScaleBtn.setAttribute('title', copy.fontTitle);
    }

    const listEl = el('takdimFeatureList');
    if (listEl) {
      listEl.innerHTML = buildTakdimListHtml(copy);
      bindTakdimVideoButtons(el('takdimModal'));
    }

    const startBtn = el('btnStartApp');
    if (startBtn) startBtn.textContent = copy.startBtn;

    const popupCard = el('videoPopupCard');
    if (popupCard) {
      popupCard.setAttribute('dir', dir);
      popupCard.setAttribute('lang', resolvedLang);
    }
    const popupMsg = el('videoPopupMsg');
    if (popupMsg) popupMsg.textContent = copy.videoSoon;

    const popupOk = el('btnCloseVideoPopup');
    if (popupOk) popupOk.textContent = copy.okBtn;
  }

  function ensureTakdimModalDom(langCode) {
    let modal = el('takdimModal');
    if (modal) {
      if (langCode) renderTakdimModalContent(langCode);
      return modal;
    }

    const resolvedLang = normalizeSupportedLangCode(langCode) || CURRENT_LANG || 'tr';
    takdimActiveLang = resolvedLang;
    const copy = getTakdimCopy(resolvedLang);
    const dir = isTakdimRtlLang(resolvedLang) ? 'rtl' : 'ltr';
    const iconSrc = ASSET_BASE + 'ikon/app_icon_takdim.png';

    modal = document.createElement('div');
    modal.id = 'takdimModal';
    modal.className = 'takdim-modal-backdrop hidden-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'takdimTitle');
    modal.innerHTML =
      '<div id="takdimModalCard" class="takdim-modal-card" data-font-step="1" dir="' + dir + '" lang="' + escapeHtml(resolvedLang) + '">' +
        '<button id="btnCloseModal" type="button" aria-label="' + escapeHtml(copy.closeAria) + '" class="takdim-close-btn">' +
          '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />' +
          '</svg>' +
        '</button>' +
        '<div class="takdim-modal-scroll">' +
          '<div class="takdim-arabic-dua">' +
            '<div>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>' +
            '<div class="takdim-arabic-dua-mt">اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ وَ الصَّلَاةُ وَ السَّلَامُ</div>' +
            '<div>عَلَى سَيِّدِنَا مُحَمَّدٍ وَ عَلَى آلِهِ وَ صَحْبِهِ</div>' +
            '<div>أَجْمَعِينَ</div>' +
          '</div>' +
          '<div class="takdim-brand-head">' +
            '<img src="' + escapeHtml(iconSrc) + '" alt="Namaz Becerisi" class="takdim-squircle-icon takdim-brand-icon" />' +
            '<div class="takdim-brand-wordmark">namaz becerisi</div>' +
          '</div>' +
          '<div class="takdim-divider" aria-hidden="true"></div>' +
          '<div class="takdim-heading-row">' +
            '<h2 id="takdimTitle" class="takdim-heading">' + escapeHtml(copy.heading) + '</h2>' +
            '<button id="btnFontScale" type="button" aria-label="' + escapeHtml(copy.fontAria) + '" title="' + escapeHtml(copy.fontTitle) + '" class="takdim-font-step-btn">' +
              '<span id="fontStepLabel">Aa</span>' +
            '</button>' +
          '</div>' +
          '<ul id="takdimFeatureList" class="takdim-list">' +
            buildTakdimListHtml(copy) +
          '</ul>' +
        '</div>' +
        '<div class="takdim-footer">' +
          '<button id="btnStartApp" type="button" class="takdim-start-btn">' + escapeHtml(copy.startBtn) + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    if (!el('videoPopup')) {
      const videoPopup = document.createElement('div');
      videoPopup.id = 'videoPopup';
      videoPopup.className = 'takdim-video-popup-backdrop';
      videoPopup.setAttribute('role', 'alertdialog');
      videoPopup.setAttribute('aria-modal', 'true');
      videoPopup.setAttribute('aria-labelledby', 'videoPopupMsg');
      videoPopup.innerHTML =
        '<div id="videoPopupCard" class="takdim-video-popup-card" dir="' + dir + '" lang="' + escapeHtml(resolvedLang) + '">' +
          '<div class="takdim-video-popup-icon" aria-hidden="true">' +
            '<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">' +
              '<path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/>' +
            '</svg>' +
          '</div>' +
          '<p id="videoPopupMsg" class="takdim-video-popup-msg">' + escapeHtml(copy.videoSoon) + '</p>' +
          '<button id="btnCloseVideoPopup" type="button" class="takdim-video-popup-ok">' + escapeHtml(copy.okBtn) + '</button>' +
        '</div>';
      document.body.appendChild(videoPopup);

      const closePopupBtn = el('btnCloseVideoPopup');
      if (closePopupBtn) closePopupBtn.addEventListener('click', hideTakdimVideoPopup);
      videoPopup.addEventListener('click', function (ev) {
        if (ev.target === videoPopup) hideTakdimVideoPopup();
      });
    }

    const closeBtn = el('btnCloseModal');
    const startBtn = el('btnStartApp');
    const fontScaleBtn = el('btnFontScale');
    if (closeBtn) closeBtn.addEventListener('click', closeTakdimModal);
    if (startBtn) startBtn.addEventListener('click', closeTakdimModal);
    if (fontScaleBtn) {
      fontScaleBtn.addEventListener('click', function () {
        const nextStep = takdimCurrentFontStep >= 3 ? 1 : takdimCurrentFontStep + 1;
        applyTakdimFontStep(nextStep);
      });
    }
    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) closeTakdimModal();
    });

    bindTakdimVideoButtons(modal);

    try {
      const savedStep = Number(localStorage.getItem(TAKDIM_FONT_STEP_KEY));
      applyTakdimFontStep((savedStep >= 1 && savedStep <= 3) ? savedStep : 1);
    } catch (e) {
      applyTakdimFontStep(1);
    }

    return modal;
  }

  function openTakdimModal(langCode) {
    const targetLang = normalizeSupportedLangCode(langCode) || CURRENT_LANG || 'tr';
    const modal = ensureTakdimModalDom(targetLang);
    if (!modal) return;
    renderTakdimModalContent(targetLang);
    const scroller = modal.querySelector('.takdim-modal-scroll');
    if (scroller) scroller.scrollTop = 0;
    modal.classList.remove('hidden-modal');
  }

  function closeTakdimModal() {
    hideTakdimVideoPopup();
    const modal = el('takdimModal');
    if (modal) modal.classList.add('hidden-modal');
    try {
      localStorage.setItem(TAKDIM_STORAGE_KEY, getCurrentTakdimVersion());
    } catch (e) {}
  }

  function ensureHomeTakdimButtonDom() {
    if (el('btnOpenTakdim')) return;
    const homeView = el('homeView');
    if (!homeView) return;
    const vakitGrid = homeView.querySelector('.vakit-grid');
    if (!vakitGrid || !vakitGrid.parentNode) return;

    const copy = getTakdimCopy(CURRENT_LANG);
    const dir = isTakdimRtlLang(CURRENT_LANG) ? 'rtl' : 'ltr';
    const iconSrc = ASSET_BASE + 'ikon/app_icon_takdim.png';
    const wrap = document.createElement('div');
    wrap.id = 'homeTakdimWrap';
    wrap.className = 'mini-takdim-wrap';
    wrap.innerHTML =
      '<button id="btnOpenTakdim" type="button" class="mini-takdim-btn" dir="' + dir + '" aria-label="' + escapeHtml(copy.miniAria) + '">' +
        '<span class="mini-takdim-icon-wrap">' +
          '<img src="' + escapeHtml(iconSrc) + '" alt="Namaz Becerisi" class="takdim-squircle-icon mini-takdim-icon" />' +
        '</span>' +
        '<div class="mini-takdim-texts">' +
          '<div class="mini-takdim-title">Namaz Becerisi</div>' +
          '<div class="mini-takdim-sub">' + escapeHtml(copy.miniSub) + '</div>' +
        '</div>' +
        '<span class="mini-takdim-chevron" aria-hidden="true">' +
          '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">' +
            '<path stroke-linecap="round" stroke-linejoin="round" d="m9 18 6-6-6-6"/>' +
          '</svg>' +
        '</span>' +
      '</button>';

    vakitGrid.parentNode.insertBefore(wrap, vakitGrid.nextSibling);
    const btn = el('btnOpenTakdim');
    if (btn) {
      btn.addEventListener('click', function () {
        openTakdimModal(CURRENT_LANG);
      });
    }
  }

  function consumePendingLangSwitchTakdimFlag() {
    let triggered = false;
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('showTakdim') === '1') {
        triggered = true;
        urlParams.delete('showTakdim');
        if (window.history && typeof window.history.replaceState === 'function') {
          const qs = urlParams.toString();
          const cleanUrl = window.location.pathname + (qs ? '?' + qs : '') + (window.location.hash || '');
          window.history.replaceState(null, '', cleanUrl);
        }
      }
    } catch (e) {}
    try {
      const pendingLang = localStorage.getItem(TAKDIM_PENDING_LANG_KEY);
      if (pendingLang) {
        if (normalizeSupportedLangCode(pendingLang) === CURRENT_LANG) {
          triggered = true;
        }
        localStorage.removeItem(TAKDIM_PENDING_LANG_KEY);
      }
    } catch (e) {}
    return triggered;
  }

  function maybeShowTakdimOnStartup() {
    ensureHomeTakdimButtonDom();
    if (consumePendingLangSwitchTakdimFlag()) {
      openTakdimModal(CURRENT_LANG);
      return;
    }
    try {
      const currentVer = getCurrentTakdimVersion();
      const seen = localStorage.getItem(TAKDIM_STORAGE_KEY);
      if (seen !== currentVer) {
        const startupLang = getDeviceSystemSupportedLang() || CURRENT_LANG;
        openTakdimModal(startupLang);
      }
    } catch (e) {
      const startupLang = getDeviceSystemSupportedLang() || CURRENT_LANG;
      openTakdimModal(startupLang);
    }
  }

  function updateHomeCountdownBanner(forceRefresh, suppressCountdown, preloadedSnap) {
    const bannerEl = el('resumeBanner');
    if (!bannerEl) return;
    const snap = preloadedSnap || fetchNextVakitSnapshot(forceRefresh);
    if (!snap || !snap.next) {
      bannerEl.classList.add('hidden');
      return;
    }
    ensureNextVakitBannerStructure(bannerEl);
    const nowMs = Date.now();
    if (snap.next.millis <= nowMs && !forceRefresh && !preloadedSnap) {
      invalidateNextVakitCache();
      renderHomeState();
      return;
    }
    const nameEl = el('nvPrayerName');
    const timeEl = el('nvPrayerTime');
    const locEl = el('nvLocationName');
    const cdEl = el('nvCountdown');
    const rawLoc = (snap.location && (snap.location.district || snap.location.province)) || '-';
    if (nameEl) nameEl.textContent = stripParentheticalLabel(snap.next.label || '');
    if (timeEl) timeEl.textContent = snap.next.time || '';
    if (locEl) locEl.textContent = truncateLocationLabel(rawLoc, 12);
    if (cdEl) {
      if (suppressCountdown) {
        cdEl.classList.add('hidden');
      } else {
        cdEl.classList.remove('hidden');
        cdEl.textContent = formatCountdownDiff(snap.next.millis - nowMs);
      }
    }
    if (forceRefresh || preloadedSnap) {
      refreshPersistentNotifToggleUi();
    }
    pushPrayerWidgetDataToIos(snap);
    bannerEl.classList.remove('hidden');
  }

  let __lastWidgetPushSignature = '';

  function pushPrayerWidgetDataToIos(snap) {
    if (!snap || !snap.next || !snap.times || !snap.location) return;
    if (!window.NamazAndroid || typeof window.NamazAndroid.updatePrayerWidgetData !== 'function') return;
    try {
      const city = String(snap.location.district || snap.location.province || 'İstanbul').trim();
      const hijriDate = formatHijriDateForIso(snap.times.dateIso, snap.times.timeZoneId);
      const nextPrayerName = stripParentheticalLabel(snap.next.label || '');
      const nextPrayerTime = String(snap.next.time || '');
      const nextPrayerTimestampMillis = Number(snap.next.millis) || 0;
      const accentTheme = appState.gender === 'k' ? 'female' : 'male';
      const completedVakits = Object.keys(VAKITLER).filter(function (k) { return isVakitCompleted(k); });
      const sig = [city, hijriDate, nextPrayerName, nextPrayerTime, nextPrayerTimestampMillis, accentTheme, completedVakits.join(','), CURRENT_LANG].join('|');
      if (sig === __lastWidgetPushSignature) return;
      __lastWidgetPushSignature = sig;

      const todayPrayers = (snap.rows || []).map(function (r) {
        return {
          key: String(r.key || ''),
          name: stripParentheticalLabel(r.label || ''),
          time: String(r.time || ''),
          timestampMillis: Number(r.millis) || 0
        };
      });

      const upcomingPrayers = todayPrayers.slice();
      const tomorrowIso = shiftIsoDateDays(snap.times.dateIso, 1);
      if (tomorrowIso && typeof window.NamazAndroid.getPrayerTimesForDate === 'function') {
        try {
          const tmrRes = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(tomorrowIso));
          if (tmrRes && tmrRes.ok && tmrRes.times) {
            const TR = I18N.timeRows || {};
            const tt = tmrRes.times;
            const tmrRows = [
              { key: 'imsak', label: TR.imsak || 'İmsak', time: tt.imsak, millis: Number(tt.imsakMillis) || 0 },
              { key: 'gunes', label: TR.gunes || 'Güneş', time: tt.gunes, millis: Number(tt.gunesMillis) || 0 },
              { key: 'ogle', label: TR.ogle || 'Öğle', time: tt.ogle, millis: Number(tt.ogleMillis) || 0 },
              { key: 'ikindi', label: TR.ikindi || 'İkindi', time: tt.ikindi, millis: Number(tt.ikindiMillis) || 0 },
              { key: 'aksam', label: TR.aksam || 'Akşam', time: tt.aksam, millis: Number(tt.aksamMillis) || 0 },
              { key: 'yatsi', label: TR.yatsi || 'Yatsı', time: tt.yatsi, millis: Number(tt.yatsiMillis) || 0 }
            ];
            tmrRows.forEach(function (r) {
              if (r.millis > 0) {
                upcomingPrayers.push({
                  key: r.key,
                  name: stripParentheticalLabel(r.label || ''),
                  time: String(r.time || ''),
                  timestampMillis: r.millis
                });
              }
            });
          }
        } catch (e) {}
      }

      window.NamazAndroid.updatePrayerWidgetData(JSON.stringify({
        city: city,
        hijriDate: hijriDate,
        accentTheme: accentTheme,
        completedVakits: completedVakits,
        nextPrayerName: nextPrayerName,
        nextPrayerTime: nextPrayerTime,
        nextPrayerTimestampMillis: nextPrayerTimestampMillis,
        todayPrayers: todayPrayers,
        upcomingPrayers: upcomingPrayers
      }));
    } catch (e) {}
  }

  function isVakitCompleted(vakitKey) {
    const v = VAKITLER[vakitKey];
    if (!v || !Array.isArray(v.rekats) || !v.rekats.length) return false;
    return v.rekats.every(function (r) {
      return appState.completedRekats.indexOf(vakitKey + ':' + r.id) !== -1;
    });
  }

  function updateActiveVakitElapsedPill() {
    const activeCard = document.querySelector('.vakit-card.is-current-vakit');
    if (!activeCard) return false;
    const key = activeCard.getAttribute('data-vakit') || '';
    if (!key) return false;
    if (isVakitCompleted(key)) {
      activeCard.classList.add('is-done');
      activeCard.classList.remove('is-current-vakit');
      syncCardActiveIndicators(activeCard, false, '');
      return false;
    }
    const snap = fetchNextVakitSnapshot(false);
    const elapsedText = getActiveVakitElapsedText(key, snap, Date.now());
    syncCardActiveIndicators(activeCard, true, elapsedText);
    return Boolean(elapsedText);
  }

  function ensureHomeCountdownTimer() {
    if (__homeCountdownTimer) return;
    __homeCountdownTimer = setInterval(function () {
      if (appState.currentView !== 'homeView') {
        stopHomeCountdownTimer();
        return;
      }
      const isElapsedActive = updateActiveVakitElapsedPill();
      updateHomeCountdownBanner(false, isElapsedActive);
    }, 1000);
  }

  function closeHomeVakitTimesModal() {
    const modal = el('homeVakitTimesModal');
    if (modal) modal.classList.add('hidden');
  }

  function openHomeVakitTimesModal() {
    const snap = fetchNextVakitSnapshot(true);
    if (!snap || !snap.times || !snap.location) return;
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
    const TR = I18N.timeRows || {};
    const UI = I18N.ui || {};

    let modal = el('homeVakitTimesModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'homeVakitTimesModal';
      modal.className = 'home-vakit-modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'homeVakitModalTitle');
      modal.innerHTML =
        '<div class="home-vakit-modal-card">' +
          '<div class="home-vakit-modal-header">' +
            '<div class="home-vakit-modal-title-wrap">' +
              '<h3 id="homeVakitModalTitle" class="home-vakit-modal-title"></h3>' +
              '<p id="homeVakitModalSub" class="home-vakit-modal-sub"></p>' +
            '</div>' +
            '<button id="homeVakitModalCloseX" class="home-vakit-modal-close-x" type="button" aria-label="' + escapeHtml(M.closeBtn) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div id="homeVakitModalList" class="vakit-times-list"></div>' +
          '<div class="home-vakit-modal-footer">' +
            '<button id="homeVakitModalCloseBtn" class="btn-secondary" type="button"></button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeHomeVakitTimesModal();
      });
      const closeX = el('homeVakitModalCloseX');
      const closeBtn = el('homeVakitModalCloseBtn');
      if (closeX) closeX.addEventListener('click', closeHomeVakitTimesModal);
      if (closeBtn) closeBtn.addEventListener('click', closeHomeVakitTimesModal);
    }

    const titleEl = el('homeVakitModalTitle');
    const subEl = el('homeVakitModalSub');
    const listEl = el('homeVakitModalList');
    const closeBtn = el('homeVakitModalCloseBtn');

    const loc = snap.location;
    const t = snap.times;
    const countryLabel = getCountryLabel(loc.countryCode, loc.countryNameEn, loc.countryNameTr);
    let displayDate = (t.dateIso || '').split('-').reverse().join('.');
    let nowHm = '';
    try {
      const now = new Date();
      nowHm = formatTimeH23(now, t.timeZoneId);
      displayDate = new Intl.DateTimeFormat(LOCALE, {
        timeZone: t.timeZoneId,
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }).format(now);
    } catch (e) {}

    if (titleEl) titleEl.textContent = (loc.province && loc.district) ? (loc.province + ' / ' + loc.district) : M.title;
    if (subEl) {
      const subParts = [displayDate];
      if (nowHm && UI.localTimeTpl) subParts.push(fmt(UI.localTimeTpl, { hm: nowHm }));
      if (countryLabel) subParts.push(countryLabel);
      subEl.textContent = subParts.filter(Boolean).join(' · ');
    }
    if (closeBtn) closeBtn.textContent = M.closeBtn;

    if (listEl) {
      listEl.innerHTML = '';
      const activeKey = snap.next ? snap.next.key : '';
      snap.rows.forEach(function (row) {
        const isNext = row.key === activeKey;
        const div = document.createElement('div');
        div.className = isNext ? 'vakit-time-row is-active-vakit' : 'vakit-time-row';
        div.innerHTML =
          '<span class="vakit-time-name">' +
            '<span>' + escapeHtml(row.label) + '</span>' +
            (isNext && TR.nextBadge ? '<span class="vakit-time-badge">' + escapeHtml(TR.nextBadge) + '</span>' : '') +
          '</span>' +
          '<span class="vakit-time-val">' + escapeHtml(row.time) + '</span>';
        listEl.appendChild(div);
      });
    }

    modal.classList.remove('hidden');
  }

  function renderHomeState() {
    ensureHomeNotifToggleDom();
    const vakitKeys = Object.keys(VAKITLER);

    const snap = fetchNextVakitSnapshot(true);
    const nowMs = Date.now();
    const activeVakitKey = getCurrentActiveVakitKey();
    const activeElapsedText = activeVakitKey ? getActiveVakitElapsedText(activeVakitKey, snap, nowMs) : '';
    let isElapsedActive = false;
    vakitKeys.forEach(function (key) {
      const v = VAKITLER[key];
      const card = document.querySelector('.vakit-card[data-vakit="' + key + '"]');
      if (!card) return;
      const allDone = v.rekats.every(function (r) {
        return appState.completedRekats.indexOf(key + ':' + r.id) !== -1;
      });
      const isCurrentPending = !allDone && activeVakitKey === key;
      if (isCurrentPending && activeElapsedText) isElapsedActive = true;
      card.classList.toggle('is-done', allDone);
      card.classList.toggle('is-current-vakit', isCurrentPending);
      syncCardActiveIndicators(card, isCurrentPending, isCurrentPending ? activeElapsedText : '');
    });

    updateHomeCountdownBanner(false, isElapsedActive, snap);
    if (appState.currentView === 'homeView') {
      ensureHomeCountdownTimer();
    }
  }

  function openVakit(vakitKey) {
    const v = VAKITLER[vakitKey];
    if (!v || !v.rekats.length) return;
    startPrayer(vakitKey, v.rekats[0]);
  }

  function startPrayer(vakitKey, rekatObj) {
    if (window.NamazAndroid && typeof window.NamazAndroid.markPrayerStart === 'function') {
      try {
        window.NamazAndroid.markPrayerStart(vakitKey);
      } catch (e) {}
    }
    appState.selectedVakit = vakitKey;
    appState.selectedRekat = rekatObj;
    appState.steps = buildPrayerSteps(vakitKey, rekatObj);
    appState.stepIndex = 0;
    appState.drawerOpen = false;
    appState.skippedViaShortcut = false;
    appState.lastPrayer = { vakit: vakitKey, rekatId: rekatObj.id };
    persistState();

    const drawer = el('stepDrawer');
    if (drawer) drawer.classList.add('hidden');
    const drawerBtn = el('stepListToggleBtn');
    if (drawerBtn) drawerBtn.setAttribute('aria-expanded', 'false');

    renderStepDrawer();
    showView('prayerView');
    renderPrayerStep(false, false);
  }

  function renderStepDrawer() {
    const list = el('stepDrawerList');
    if (!list) return;
    list.innerHTML = '';
    appState.steps.forEach(function (st, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = idx === appState.stepIndex ? 'step-jump-item is-current' : 'step-jump-item';
      btn.innerHTML = '<span>' + (idx + 1) + '. ' + escapeHtml(st.banner) + '</span><span style="color:var(--on-surface-variant);">' + escapeHtml(st.rekatLabel) + '</span>';
      btn.addEventListener('click', function () {
        if (idx > appState.stepIndex + 1) {
          appState.skippedViaShortcut = true;
        }
        appState.stepIndex = idx;
        toggleDrawer(false);
        renderPrayerStep(appState.isPlaying, false);
        if (appState.isPlaying) scheduleNextStep();
      });
      list.appendChild(btn);
    });
  }

  function toggleDrawer(force) {
    appState.drawerOpen = typeof force === 'boolean' ? force : !appState.drawerOpen;
    const drawer = el('stepDrawer');
    const btn = el('stepListToggleBtn');
    if (drawer) drawer.classList.toggle('hidden', !appState.drawerOpen);
    if (btn) btn.setAttribute('aria-expanded', String(appState.drawerOpen));
    if (appState.drawerOpen) renderStepDrawer();
    persistNavState();
  }

  function jumpToLastPrayerStep() {
    if (!appState.steps || !appState.steps.length) return;
    appState.skippedViaShortcut = true;
    appState.stepIndex = appState.steps.length - 1;
    toggleDrawer(false);
    renderPrayerStep(appState.isPlaying, false);
    if (appState.isPlaying) scheduleNextStep();
  }

  function markVakitCompleted(vakitKey) {
    const v = VAKITLER[vakitKey];
    if (!v || !Array.isArray(v.rekats)) return;
    let changed = false;
    v.rekats.forEach(function (r) {
      const key = vakitKey + ':' + r.id;
      if (appState.completedRekats.indexOf(key) === -1) {
        appState.completedRekats.push(key);
        changed = true;
      }
    });
    if (changed) {
      persistState();
    }
    renderHomeState();
  }

  function unmarkVakitCompleted(vakitKey) {
    const prefix = String(vakitKey || '') + ':';
    if (prefix === ':') return;
    const before = appState.completedRekats.length;
    appState.completedRekats = appState.completedRekats.filter(function (k) {
      return String(k || '').indexOf(prefix) !== 0;
    });
    if (appState.completedRekats.length !== before) {
      persistState();
      renderHomeState();
    }
  }

  function renderPrayerStep(triggerAudio, allowAutoComplete) {
    const UI = I18N.ui || {};
    const steps = appState.steps;
    if (!steps.length) return;

    const idx = Math.max(0, Math.min(appState.stepIndex, steps.length - 1));
    appState.stepIndex = idx;
    persistNavState();
    const st = steps[idx];
    const isLast = idx === steps.length - 1;

    const vakitObj = VAKITLER[appState.selectedVakit];
    const ctxChip = el('prayerContextChip');
    if (ctxChip && vakitObj && appState.selectedRekat) {
      ctxChip.textContent = vakitObj.name + ' · ' + appState.selectedRekat.label;
    }

    const pct = Math.round(((idx + 1) / steps.length) * 100);
    const fill = el('progressFill');
    const bar = el('progressBar');
    if (fill) fill.style.width = pct + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(pct));

    const poseMeta = POSE_META[st.pose] || POSE_META.kiyam || { title: '', cue: '' };
    const poseWrap = el('poseSvgWrap');
    const poseTag = el('poseRekatTag');
    const poseTitle = el('poseTitle');
    const poseCue = el('poseCue');
    if (poseWrap) poseWrap.innerHTML = getPoseHtml(st.pose);
    if (poseTag) poseTag.textContent = st.rekatLabel;
    if (poseTitle) poseTitle.textContent = poseMeta.title;
    if (poseCue) poseCue.textContent = poseMeta.cue;

    const bannerEl = el('stepBanner');
    const arabicEl = el('arabicLine');
    const transEl = el('transLine');
    const meanEl = el('meaningLine');
    const metaEl = el('stepMeta');

    if (bannerEl) bannerEl.textContent = st.banner;
    if (arabicEl) {
      arabicEl.textContent = st.arabic || '';
      arabicEl.classList.toggle('hidden', !appState.showArabic || !st.arabic);
    }
    if (transEl) {
      transEl.textContent = st.trans || '';
      transEl.classList.toggle('hidden', !appState.showTrans || !st.trans);
    }
    if (meanEl) {
      meanEl.textContent = st.meaning || '';
      meanEl.classList.toggle('hidden', !appState.showMeaning || !st.meaning);
    }
    if (metaEl) metaEl.textContent = fmt(UI.stepMetaTpl, { idx: idx + 1, total: steps.length });

    const prevBtn = el('prevStepBtn');
    const nextBtn = el('nextStepBtn');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = isLast;

    const completeCard = el('completeCard');
    if (completeCard) completeCard.classList.toggle('hidden', !isLast);

    const isSolaSelamStep = isLast || st.pose === 'selam_sol';
    if (isSolaSelamStep && appState.currentView === 'prayerView') {
      const stepKey = (appState.selectedVakit || '') + ':' + (appState.selectedRekat ? appState.selectedRekat.id : '') + ':' + idx;
      if (__lastAutoScrolledSolaSelamKey !== stepKey) {
        __lastAutoScrolledSolaSelamKey = stepKey;
        scrollSolaSelamToBottom();
      }
    } else {
      __lastAutoScrolledSolaSelamKey = '';
      cancelSolaSelamAutoScroll();
    }

    if (isLast && allowAutoComplete === true && !appState.skippedViaShortcut && appState.selectedVakit && appState.selectedRekat) {
      const doneKey = appState.selectedVakit + ':' + appState.selectedRekat.id;
      if (appState.completedRekats.indexOf(doneKey) === -1) {
        appState.completedRekats.push(doneKey);
        persistState();
      }
    }

    if (appState.drawerOpen) renderStepDrawer();

    const timerFill = el('stepTimerFill');
    if (timerFill) timerFill.style.width = '0%';

    if (triggerAudio) {
      let hasMp3 = false;
      try { playChime(st.pose); } catch (e) {}
      try {
        hasMp3 = speakStep(
          st,
          function () {
            if (appState.isPlaying) advanceFromAudio();
          },
          function () {
            if (appState.isPlaying) scheduleTimerForStep(st);
          }
        );
      } catch (e) {
        hasMp3 = false;
      }
      if (appState.isPlaying && !hasMp3) {
        scheduleTimerForStep(st);
      }
    } else if (appState.isPlaying) {
      scheduleNextStep();
    }
  }

  let __lastAutoScrolledSolaSelamKey = '';
  let __solaSelamScrollTimer = null;
  let __solaSelamCleanupListeners = null;

  function cancelSolaSelamAutoScroll() {
    if (__solaSelamScrollTimer) {
      clearTimeout(__solaSelamScrollTimer);
      __solaSelamScrollTimer = null;
    }
    if (typeof __solaSelamCleanupListeners === 'function') {
      try { __solaSelamCleanupListeners(); } catch (e) {}
      __solaSelamCleanupListeners = null;
    }
  }

  function scrollSolaSelamToBottom() {
    cancelSolaSelamAutoScroll();
    let userInterrupted = false;
    const onUserScrollIntent = function () {
      userInterrupted = true;
      cancelSolaSelamAutoScroll();
    };

    const container = el('mainContent');
    const targets = [];
    if (container && typeof container.addEventListener === 'function') targets.push(container);
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') targets.push(window);
    const events = ['wheel', 'touchstart', 'pointerdown'];
    targets.forEach(function (t) {
      events.forEach(function (ev) {
        try { t.addEventListener(ev, onUserScrollIntent, { passive: true, once: true }); } catch (e) {}
      });
    });
    __solaSelamCleanupListeners = function () {
      targets.forEach(function (t) {
        events.forEach(function (ev) {
          try { t.removeEventListener(ev, onUserScrollIntent); } catch (e) {}
        });
      });
    };

    const performBottomScroll = function () {
      if (userInterrupted || appState.currentView !== 'prayerView') return;
      try {
        const mainEl = el('mainContent');
        const mainScrollable = Boolean(mainEl && mainEl.scrollHeight > mainEl.clientHeight + 2);
        if (mainScrollable) {
          const targetTop = Math.max(0, mainEl.scrollHeight - mainEl.clientHeight);
          if (typeof mainEl.scrollTo === 'function') {
            mainEl.scrollTo({ top: targetTop, behavior: 'smooth' });
          } else {
            mainEl.scrollTop = targetTop;
          }
        }
        const docEl = (typeof document !== 'undefined') ? (document.scrollingElement || document.documentElement) : null;
        const winH = (typeof window !== 'undefined' && typeof window.innerHeight === 'number') ? window.innerHeight : 0;
        if (docEl && docEl.scrollHeight > winH + 2 && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
          window.scrollTo({ top: docEl.scrollHeight, behavior: 'smooth' });
        } else if (!mainScrollable) {
          const card = el('completeCard');
          if (card && typeof card.scrollIntoView === 'function') {
            card.scrollIntoView({ behavior: 'smooth', block: 'end' });
          }
        }
      } catch (e) {}
    };

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        requestAnimationFrame(performBottomScroll);
      });
    } else {
      performBottomScroll();
    }

    __solaSelamScrollTimer = setTimeout(function () {
      performBottomScroll();
      cancelSolaSelamAutoScroll();
    }, 160);
  }

  function clearPlaybackTimers() {
    if (autoPlayTimer) { clearTimeout(autoPlayTimer); autoPlayTimer = null; }
    if (timerAnimFrame) { cancelAnimationFrame(timerAnimFrame); timerAnimFrame = null; }
  }

  function updatePlayButtonVisual() {
    const UI = I18N.ui || {};
    const svg = el('playIconSvg');
    const btn = el('playToggleBtn');
    if (!svg || !btn) return;
    if (appState.isPlaying) {
      btn.setAttribute('aria-label', UI.pauseAria || 'Pause');
      svg.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
    } else {
      btn.setAttribute('aria-label', UI.playAria || 'Play');
      svg.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
    }
  }

  function advanceFromAudio() {
    clearPlaybackTimers();
    if (!appState.isPlaying) return;
    if (appState.stepIndex >= appState.steps.length - 1) {
      pausePlayback();
      return;
    }
    autoPlayTimer = setTimeout(function () {
      if (!appState.isPlaying) return;
      if (appState.stepIndex < appState.steps.length - 1) {
        appState.stepIndex += 1;
        renderPrayerStep(true, true);
      } else {
        pausePlayback();
      }
    }, 350);
  }

  function scheduleTimerForStep(currentStep) {
    clearPlaybackTimers();
    if (!appState.isPlaying || !currentStep) return;
    if (appState.stepIndex >= appState.steps.length - 1) {
      pausePlayback();
      return;
    }
    const durationMs = Math.max(1500, Math.round((currentStep.duration || 6000) / appState.speed));
    stepStartTime = performance.now();
    const timerFill = el('stepTimerFill');

    function animateBar(now) {
      if (!appState.isPlaying) return;
      const elapsed = now - stepStartTime;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      if (timerFill) timerFill.style.width = pct + '%';
      if (elapsed < durationMs) timerAnimFrame = requestAnimationFrame(animateBar);
    }
    timerAnimFrame = requestAnimationFrame(animateBar);

    autoPlayTimer = setTimeout(function () {
      if (!appState.isPlaying) return;
      if (appState.stepIndex < appState.steps.length - 1) {
        appState.stepIndex += 1;
        renderPrayerStep(true, true);
      } else {
        pausePlayback();
      }
    }, durationMs);
  }

  function scheduleNextStep() {
    clearPlaybackTimers();
    if (!appState.isPlaying) return;
    const currentStep = appState.steps[appState.stepIndex];
    if (!currentStep) {
      pausePlayback();
      return;
    }
    const mp3Active = Boolean(appState.audioMode === 'voice' && activeAudio && !activeAudio.paused && !activeAudio.ended);
    if (!mp3Active) {
      scheduleTimerForStep(currentStep);
    }
  }

  function notifyNativePlaybackState(active) {
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.setPlaybackActive === 'function') {
        window.NamazAndroid.setPlaybackActive(Boolean(active));
      }
    } catch (e) {}
  }

  function startPlayback() {
    if (!appState.steps.length) return;
    if (appState.stepIndex >= appState.steps.length - 1) {
      appState.stepIndex = 0;
      appState.skippedViaShortcut = false;
      renderPrayerStep(false, false);
    }
    appState.isPlaying = true;
    notifyNativePlaybackState(true);
    updatePlayButtonVisual();
    const st = appState.steps[appState.stepIndex];
    let hasMp3 = false;
    try { playChime(st.pose); } catch (e) {}
    try {
      hasMp3 = speakStep(
        st,
        function () {
          if (appState.isPlaying) advanceFromAudio();
        },
        function () {
          if (appState.isPlaying) scheduleTimerForStep(st);
        }
      );
    } catch (e) {
      hasMp3 = false;
    }
    if (appState.isPlaying && !hasMp3) {
      scheduleTimerForStep(st);
    }
  }

  function pausePlayback() {
    appState.isPlaying = false;
    notifyNativePlaybackState(false);
    clearPlaybackTimers();
    stopSpeech();
    const timerFill = el('stepTimerFill');
    if (timerFill) timerFill.style.width = '0%';
    updatePlayButtonVisual();
  }

  window.pausePlayback = pausePlayback;

  function renderAbdest() {
    const UI = I18N.ui || {};
    const list = el('abdestStepsList');
    const headerPill = el('abdestGenderPill');
    if (!list) return;

    const isErkek = appState.gender === 'e';
    if (headerPill) {
      headerPill.className = isErkek ? 'gender-pill pill-e' : 'gender-pill pill-k';
      headerPill.textContent = isErkek ? UI.genderMalePill : UI.genderFemalePill;
    }

    const stepsData = isErkek ? ABDEST_STEPS_E : ABDEST_STEPS_K;
    const sheetClass = isErkek ? 'sheet-e' : 'sheet-k';

    list.className = 'abdest-steps-list ' + sheetClass;
    list.innerHTML = '';

    stepsData.forEach(function (item, idx) {
      const card = document.createElement('div');
      card.className = 'abdest-step-card';
      const badgeClass = item.farz ? 'badge-farz' : 'badge-sunnet';
      card.innerHTML =
        '<div class="abdest-step-img-wrap">' +
          '<img src="' + item.img + '" alt="' + escapeHtml(item.title) + '" loading="lazy">' +
        '</div>' +
        '<div class="abdest-step-num">' + (idx + 1) + '</div>' +
        '<div class="abdest-step-body">' +
          '<div class="abdest-step-title-row">' +
            '<span class="abdest-step-title">' + escapeHtml(item.title) + '</span>' +
            '<span class="' + badgeClass + '">[' + escapeHtml(item.badge) + ']</span>' +
          '</div>' +
          '<p class="abdest-step-desc">' + escapeHtml(item.desc) + '</p>' +
        '</div>';
      list.appendChild(card);
    });
  }

  function renderSartlar() {
    const UI = I18N.ui || {};
    const S = I18N.sartlar || {};
    const list = el('sartlarList');
    const headerPill = el('sartlarGenderPill');
    if (!list) return;

    const isErkek = appState.gender === 'e';
    if (headerPill) {
      headerPill.className = isErkek ? 'gender-pill pill-e' : 'gender-pill pill-k';
      headerPill.textContent = isErkek ? UI.genderMalePill : UI.genderFemalePill;
    }

    const data = isErkek ? SARTLAR_DATA_E : SARTLAR_DATA_K;
    const sheetClass = isErkek ? 'sheet-e' : 'sheet-k';

    list.className = 'abdest-steps-list ' + sheetClass;
    list.innerHTML = '';

    const sec1 = document.createElement('div');
    sec1.className = 'section-bar-title';
    sec1.textContent = S.disTitle || '';
    list.appendChild(sec1);

    data.dis.forEach(function (item, idx) {
      const card = document.createElement('div');
      card.className = 'abdest-step-card';
      card.innerHTML =
        '<div class="abdest-step-img-wrap">' +
          '<img src="' + item.img + '" alt="' + escapeHtml(item.name) + '" loading="lazy">' +
        '</div>' +
        '<div class="abdest-step-num">' + (idx + 1) + '</div>' +
        '<div class="abdest-step-body">' +
          '<div class="abdest-step-title-row">' +
            '<span class="abdest-step-title">' + escapeHtml(item.name) + '</span>' +
          '</div>' +
          '<p class="abdest-step-desc">' + escapeHtml(item.desc) + '</p>' +
        '</div>';
      list.appendChild(card);
    });

    const sec2 = document.createElement('div');
    sec2.className = 'section-bar-title';
    sec2.style.marginTop = 'var(--space-md)';
    sec2.textContent = S.icTitle || '';
    list.appendChild(sec2);

    data.ic.forEach(function (item, idx) {
      const card = document.createElement('div');
      card.className = 'abdest-step-card';
      card.innerHTML =
        '<div class="abdest-step-img-wrap">' +
          '<img src="' + item.img + '" alt="' + escapeHtml(item.name) + '" loading="lazy">' +
        '</div>' +
        '<div class="abdest-step-num">' + (idx + 1) + '</div>' +
        '<div class="abdest-step-body">' +
          '<div class="abdest-step-title-row">' +
            '<span class="abdest-step-title">' + escapeHtml(item.name) + '</span>' +
          '</div>' +
          '<p class="abdest-step-desc">' + escapeHtml(item.desc) + '</p>' +
        '</div>';
      list.appendChild(card);
    });
  }

  function handleBackNavigation() {
    if (typeof isTrAlarmRingLocked === 'function' && isTrAlarmRingLocked()) {
      return true;
    }
    const updateModal = el('appUpdateModal');
    if (updateModal && !updateModal.classList.contains('hidden')) {
      if (updateModal.dataset.forceUpdate === '1') {
        return true;
      }
      const laterBtn = updateModal.querySelector('.btn-secondary');
      if (laterBtn) laterBtn.click();
      return true;
    }
    const homeVakitModal = el('homeVakitTimesModal');
    if (homeVakitModal && !homeVakitModal.classList.contains('hidden')) {
      closeHomeVakitTimesModal();
      return true;
    }
    const repeatWarnModal = el('regRepeatWarnModal');
    if (repeatWarnModal && !repeatWarnModal.classList.contains('hidden') && repeatWarnModal.style.display !== 'none') {
      const okBtn = el('regRepeatWarnOkBtn');
      if (okBtn) okBtn.click();
      return true;
    }
    if (isLocationPromptOpen()) {
      closeLocationPromptModal();
      return true;
    }
    const cloudDelBox = el('cloudDeleteConfirmBox');
    if (cloudDelBox && !cloudDelBox.classList.contains('hidden')) {
      const cloudNoBtn = el('cloudDeleteConfirmNoBtn');
      if (cloudNoBtn) cloudNoBtn.click();
      else cloudDelBox.classList.add('hidden');
      return true;
    }
    const kayitDelBox = el('kayitDeleteConfirmBox');
    if (kayitDelBox && !kayitDelBox.classList.contains('hidden')) {
      hideKayitDeleteConfirm();
      return true;
    }
    const alarmRinging = el('alarmRingingOverlay');
    if (alarmRinging && !alarmRinging.classList.contains('hidden')) {
      const hadithStage = el('alarmRingHadithStage');
      const mathStage = el('alarmRingMathStage');
      if (
        (hadithStage && !hadithStage.classList.contains('hidden')) ||
        (mathStage && !mathStage.classList.contains('hidden'))
      ) {
        showAlarmRingMainStage();
      }
      return true;
    }
    const alarmEditor = el('alarmEditorPage');
    if (alarmEditor && !alarmEditor.classList.contains('hidden')) {
      closeAlarmEditorPage();
      return true;
    }
    const alarmQuickModal = el('alarmQuickActionModal');
    if (alarmQuickModal && !alarmQuickModal.classList.contains('hidden')) {
      closeAlarmQuickActionModal();
      return true;
    }
    const alarmInfoModal = el('alarmInfoModal');
    if (alarmInfoModal && !alarmInfoModal.classList.contains('hidden')) {
      closeAlarmInfoModal();
      return true;
    }
    const convTimesModal = el('vakitConvTimesModal');
    if (convTimesModal && !convTimesModal.classList.contains('hidden')) {
      closeConvertedDatePrayerTimesModal();
      return true;
    }
    const dateConvModal = el('vakitDateConverterModal');
    if (dateConvModal && !dateConvModal.classList.contains('hidden')) {
      closeDateConverterModal();
      return true;
    }
    const soundModal = el('vakitSoundPickerModal');
    if (soundModal && !soundModal.classList.contains('hidden')) {
      closePrayerSoundPickerModal();
      return true;
    }
    const takdimVideoPopup = el('videoPopup');
    if (takdimVideoPopup && takdimVideoPopup.classList.contains('show')) {
      hideTakdimVideoPopup();
      return true;
    }
    const takdimModal = el('takdimModal');
    if (takdimModal && !takdimModal.classList.contains('hidden-modal')) {
      closeTakdimModal();
      return true;
    }
    const ezanModal = el('vakitEzanModal');
    if (ezanModal && !ezanModal.classList.contains('hidden')) {
      closeEzanSettingsModal();
      return true;
    }
    const kayitUserDelBox = el('kayitUserDeleteConfirmBox');
    if (kayitUserDelBox && !kayitUserDelBox.classList.contains('hidden')) {
      hideKayitUserDeleteConfirm();
      return true;
    }
    if (appState.currentView === 'settingsView') {
      showView(appState.prevView || 'homeView');
      return true;
    } else if (appState.currentView === 'namazKayitView') {
      if (appState.selectedVakit && appState.selectedRekat) showView('prayerView');
      else showView('homeView');
      return true;
    } else if (appState.currentView === 'prayerView') {
      if (appState.drawerOpen) {
        toggleDrawer(false);
        return true;
      }
      showView('homeView');
      return true;
    } else if (appState.currentView !== 'homeView') {
      showView('homeView');
      return true;
    }
    return false;
  }

  window.onAndroidBackPressed = handleBackNavigation;

  function bindEvents() {
    const UI = I18N.ui || {};
    const backBtn = el('backBtn');
    if (backBtn) backBtn.addEventListener('click', handleBackNavigation);

    const settingsBtn = el('settingsBtn');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function () {
        if (appState.currentView === 'settingsView') showView(appState.prevView || 'homeView');
        else showView('settingsView');
      });
    }

    document.querySelectorAll('.vakit-card[data-vakit]').forEach(function (card) {
      card.addEventListener('click', function () {
        const vk = card.getAttribute('data-vakit');
        if (vk) openVakit(vk);
      });
    });

    const resumeBtn = el('resumeBanner');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', function (ev) {
        if (ev && ev.target && ev.target.closest && ev.target.closest('.nv-notif-toggle')) {
          return;
        }
        openHomeVakitTimesModal();
      });
    }

    const topVakitlerBtn = el('topVakitlerBtn');
    if (topVakitlerBtn) topVakitlerBtn.addEventListener('click', function () { showView('vakitlerView'); });

    const topEgitimciBtn = el('topEgitimciBtn');
    if (topEgitimciBtn) topEgitimciBtn.addEventListener('click', function () { showView('egitimciView'); });

    const countrySel = el('vakitCountrySelect');
    const provinceSel = el('vakitProvinceSelect');
    const districtSel = el('vakitDistrictSelect');
    const methodSel = el('vakitMethodSelect');
    const vakitSearchInput = el('vakitSearchInput');
    const vakitSearchOnlineBtn = el('vakitSearchOnlineBtn');
    if (countrySel) {
      countrySel.addEventListener('change', function () {
        onCountryChanged(countrySel.value);
      });
    }
    if (provinceSel) {
      provinceSel.addEventListener('change', function () {
        onProvinceChanged(countrySel.value, provinceSel.value);
      });
    }
    if (districtSel) {
      districtSel.addEventListener('change', function () {
        saveAndRenderVakitler(countrySel.value, provinceSel.value, districtSel.value);
      });
    }
    if (methodSel) {
      methodSel.addEventListener('change', function () {
        onCalcMethodChanged(methodSel.value);
      });
    }
    if (vakitSearchInput) {
      vakitSearchInput.addEventListener('input', function () {
        runOfflineLocationSearch(vakitSearchInput.value);
      });
      vakitSearchInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          runOnlineLocationSearch();
        }
      });
    }
    if (vakitSearchOnlineBtn) {
      vakitSearchOnlineBtn.addEventListener('click', runOnlineLocationSearch);
    }

    const abdestTabE = el('abdestTabE');
    if (abdestTabE) {
      abdestTabE.addEventListener('click', function () {
        appState.abdestTab = 'e';
        renderAbdest();
      });
    }
    const abdestTabK = el('abdestTabK');
    if (abdestTabK) {
      abdestTabK.addEventListener('click', function () {
        appState.abdestTab = 'k';
        renderAbdest();
      });
    }

    const topSartlarBtn = el('topSartlarBtn');
    if (topSartlarBtn) {
      topSartlarBtn.addEventListener('click', function () {
        appState.sartlarMainTab = 'abdest';
        showView('sartlarView');
      });
    }

    const sartlarMainTabAbdest = el('sartlarMainTabAbdest');
    if (sartlarMainTabAbdest) {
      sartlarMainTabAbdest.addEventListener('click', function () {
        appState.sartlarMainTab = 'abdest';
        renderSartlarCombined();
      });
    }

    const sartlarMainTabSartlar = el('sartlarMainTabSartlar');
    if (sartlarMainTabSartlar) {
      sartlarMainTabSartlar.addEventListener('click', function () {
        appState.sartlarMainTab = 'sartlar';
        renderSartlarCombined();
      });
    }

    const sartlarMainTabBilgiler = el('sartlarMainTabBilgiler');
    if (sartlarMainTabBilgiler) {
      sartlarMainTabBilgiler.addEventListener('click', function () {
        appState.sartlarMainTab = 'bilgiler';
        renderSartlarCombined();
      });
    }

    const sartlarTabE = el('sartlarTabE');
    if (sartlarTabE) {
      sartlarTabE.addEventListener('click', function () {
        appState.sartlarTab = 'e';
        renderSartlar();
      });
    }
    const sartlarTabK = el('sartlarTabK');
    if (sartlarTabK) {
      sartlarTabK.addEventListener('click', function () {
        appState.sartlarTab = 'k';
        renderSartlar();
      });
    }

    const resetAbdestBtn = el('resetAbdestBtn');
    if (resetAbdestBtn) {
      resetAbdestBtn.addEventListener('click', function () {
        appState.abdestChecked = [];
        persistState();
        renderAbdest();
      });
    }

    const tabDis = el('tabDis');
    const tabIc = el('tabIc');
    if (tabDis) tabDis.addEventListener('click', function () { appState.sartTab = 'dis'; renderSartlar(); });
    if (tabIc) tabIc.addEventListener('click', function () { appState.sartTab = 'ic'; renderSartlar(); });

    const playToggleBtn = el('playToggleBtn');
    if (playToggleBtn) {
      playToggleBtn.addEventListener('click', function () {
        if (appState.isPlaying) pausePlayback();
        else startPlayback();
      });
    }

    const prevStepBtn = el('prevStepBtn');
    if (prevStepBtn) {
      prevStepBtn.addEventListener('click', function () {
        if (appState.stepIndex > 0) {
          clearPlaybackTimers();
          appState.stepIndex -= 1;
          renderPrayerStep(appState.isPlaying, false);
        }
      });
    }

    const nextStepBtn = el('nextStepBtn');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', function () {
        if (appState.stepIndex < appState.steps.length - 1) {
          clearPlaybackTimers();
          appState.stepIndex += 1;
          renderPrayerStep(appState.isPlaying, true);
        }
      });
    }

    const speedBtn = el('speedBtn');
    if (speedBtn) {
      const speedOrder = [0.75, 1, 1.25, 1.5];
      speedBtn.addEventListener('click', function () {
        const idx = speedOrder.findIndex(function (s) { return Math.abs(s - appState.speed) < 0.01; });
        const nextSpeed = speedOrder[(idx + 1) % speedOrder.length];
        applySpeed(nextSpeed);
        if (activeAudio) activeAudio.playbackRate = nextSpeed;
        persistState();
        if (appState.isPlaying) scheduleNextStep();
      });
    }

    const fontCycleBtn = el('fontCycleBtn');
    if (fontCycleBtn) {
      const scales = [0.9, 1, 1.2];
      fontCycleBtn.addEventListener('click', function () {
        const idx = scales.findIndex(function (s) { return Math.abs(s - appState.fontScale) < 0.01; });
        const nextScale = scales[(idx + 1) % scales.length];
        applyFontScale(nextScale);
        persistState();
      });
    }

    const stepListToggleBtn = el('stepListToggleBtn');
    if (stepListToggleBtn) stepListToggleBtn.addEventListener('click', function () { toggleDrawer(); });

    const closeDrawerBtn = el('closeDrawerBtn');
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', function () { toggleDrawer(false); });

    const jumpToScoreStepBtn = el('jumpToScoreStepBtn');
    if (jumpToScoreStepBtn) jumpToScoreStepBtn.addEventListener('click', function () { jumpToLastPrayerStep(); });

    const restartPrayerBtn = el('restartPrayerBtn');
    if (restartPrayerBtn) {
      restartPrayerBtn.addEventListener('click', function () {
        clearPlaybackTimers();
        stopSpeech();
        appState.stepIndex = 0;
        appState.skippedViaShortcut = false;
        renderPrayerStep(false, false);
      });
    }

    const backToRekatBtn = el('backToRekatBtn');
    if (backToRekatBtn) backToRekatBtn.addEventListener('click', function () { showView('homeView'); });

    const openNamazKayitBtn = el('openNamazKayitBtn');
    if (openNamazKayitBtn) {
      openNamazKayitBtn.addEventListener('click', function () {
        ensureLocationConfiguredBeforeAction(function () {
          showView('namazKayitView');
        });
      });
    }

    const kayitUserDeleteBtn = el('kayitUserDeleteBtn');
    if (kayitUserDeleteBtn) {
      kayitUserDeleteBtn.addEventListener('click', function () {
        requestDeleteActiveKayitUser();
      });
    }

    const kayitUserDeleteCancelBtn = el('kayitUserDeleteCancelBtn');
    if (kayitUserDeleteCancelBtn) {
      kayitUserDeleteCancelBtn.addEventListener('click', function () {
        hideKayitUserDeleteConfirm();
      });
    }

    const kayitUserDeleteConfirmBtn = el('kayitUserDeleteConfirmBtn');
    if (kayitUserDeleteConfirmBtn) {
      kayitUserDeleteConfirmBtn.addEventListener('click', function () {
        executeDeleteActiveKayitUser();
      });
    }

    const kayitDeleteBtn = el('kayitDeleteBtn');
    if (kayitDeleteBtn) {
      kayitDeleteBtn.addEventListener('click', function () {
        requestDeleteSelectedKayitRecord();
      });
    }

    const kayitDeleteCancelBtn = el('kayitDeleteCancelBtn');
    if (kayitDeleteCancelBtn) {
      kayitDeleteCancelBtn.addEventListener('click', function () {
        hideKayitDeleteConfirm();
      });
    }

    const kayitDeleteConfirmBtn = el('kayitDeleteConfirmBtn');
    if (kayitDeleteConfirmBtn) {
      kayitDeleteConfirmBtn.addEventListener('click', function () {
        executeDeleteSelectedKayitRecord();
      });
    }

    const kayitCodeSelect = el('kayitCodeSelect');
    if (kayitCodeSelect) {
      kayitCodeSelect.addEventListener('change', function () {
        const val = kayitCodeSelect.value.trim();
        const statusEl = el('kayitSaveStatus');
        if (statusEl) statusEl.textContent = '';
        clearKayitRecordFeedback();
        hideKayitUserDeleteConfirm();
        hideKayitDeleteConfirm();
        kayitState.selectedKey = '';
        kayitState.pageIndex = 0;
        if (/^\d{10}$/.test(val)) {
          const selOpt = kayitCodeSelect.options[kayitCodeSelect.selectedIndex];
          kayitState.activeUserCode = val;
          kayitState.activeUserLabel = selOpt ? selOpt.textContent : val;
          updateKayitUserDeleteButtonState();
          updateKayitActiveTargetUi();
          loadKayitProfileAndRecords(true);
        } else {
          kayitState.activeUserCode = '';
          kayitState.activeUserLabel = '';
          updateKayitUserDeleteButtonState();
          updateKayitActiveTargetUi();
          const card = el('kayitReportCard');
          const errEl = el('kayitSaveError');
          kayitState.report = null;
          if (card) card.classList.add('hidden');
          if (errEl) errEl.textContent = '';
          refreshKayitEligibility();
        }
      });
    }

    const regAccordionToggleBtn = el('regAccordionToggleBtn');
    if (regAccordionToggleBtn) {
      regAccordionToggleBtn.addEventListener('click', function () {
        toggleRegAccordionPanel();
      });
    }

    enhanceKayitScreenUx();

    const kayitSaveBtn = el('kayitSaveBtn');
    if (kayitSaveBtn) {
      kayitSaveBtn.addEventListener('click', function () {
        ensureLocationConfiguredBeforeAction(function () {
          refreshKayitLocationBadge();
          submitPrayerRecord();
        });
      });
    }

    const regCreateBtn = el('regCreateBtn');
    if (regCreateBtn) {
      regCreateBtn.addEventListener('click', function () {
        handleRegCreateBtnClick();
      });
    }

    const regCopyCodeBtn = el('regCopyCodeBtn');
    if (regCopyCodeBtn) {
      regCopyCodeBtn.addEventListener('click', function () {
        const codeEl = el('regGeneratedCode');
        const codeVal = codeEl ? codeEl.textContent.trim() : '';
        if (!codeVal) return;
        const markCopied = function () {
          regCopyCodeBtn.textContent = UI.copiedBtn;
          setTimeout(function () { regCopyCodeBtn.textContent = UI.copyBtn; }, 1800);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(codeVal).then(markCopied).catch(function () {});
        } else {
          try {
            const ta = document.createElement('textarea');
            ta.value = codeVal;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            markCopied();
          } catch (e) {}
        }
      });
    }

    const eduSearchBtn = el('eduSearchBtn');
    if (eduSearchBtn) {
      eduSearchBtn.addEventListener('click', function () {
        hideEduRecentDropdown();
        queryEducatorReport(false);
      });
    }

    const eduCodeInput = el('eduCodeInput');
    if (eduCodeInput) {
      ensureEduRecentDropdown();
      eduCodeInput.addEventListener('focus', function () {
        renderEduRecentDropdown(eduCodeInput.value);
      });
      eduCodeInput.addEventListener('click', function () {
        renderEduRecentDropdown(eduCodeInput.value);
      });
      eduCodeInput.addEventListener('input', function () {
        const digits = eduCodeInput.value.replace(/\D/g, '').slice(0, 10);
        if (eduCodeInput.value !== digits) eduCodeInput.value = digits;
        if (digits.length >= 10) {
          hideEduRecentDropdown();
        } else {
          renderEduRecentDropdown(digits);
        }
      });
      eduCodeInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') hideEduRecentDropdown();
      });
      eduCodeInput.addEventListener('blur', function () {
        setTimeout(hideEduRecentDropdown, 150);
      });
      document.addEventListener('click', function (ev) {
        const wrap = eduCodeInput.closest('.edu-code-wrap');
        if (wrap && !wrap.contains(ev.target)) {
          hideEduRecentDropdown();
        }
      });
    }

    const eduPdfBtn = el('eduPdfBtn');
    if (eduPdfBtn) {
      eduPdfBtn.addEventListener('click', function () {
        exportEducatorPdf();
      });
    }

    ensureBatchEducatorSection();

    document.querySelectorAll('[data-edu-accordion]').forEach(function (card) {
      const trigger = card.querySelector('.edu-accordion-trigger');
      const panel = card.querySelector('.edu-accordion-panel');
      if (!trigger || !panel || trigger.dataset.accBound === '1') return;
      trigger.dataset.accBound = '1';
      trigger.addEventListener('click', function () {
        const nextOpen = !card.classList.contains('is-open');
        card.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        panel.setAttribute('aria-hidden', nextOpen ? 'false' : 'true');
      });
    });

    renderLanguageSelector();

    document.querySelectorAll('#themeRow .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dt = btn.getAttribute('data-theme') === 'dark';
        applyTheme(dt);
        persistState();
      });
    });

    document.querySelectorAll('#genderRow .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyGender(btn.getAttribute('data-gender') || 'e');
        persistState();
      });
    });

    document.querySelectorAll('#fontScaleRow .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFontScale(parseFloat(btn.getAttribute('data-scale') || '1'));
        persistState();
      });
    });

    document.querySelectorAll('#audioModeRow .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyAudioMode(btn.getAttribute('data-audio') || 'voice');
        persistState();
      });
    });

    document.querySelectorAll('#speedSettingRow .pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applySpeed(parseFloat(btn.getAttribute('data-speed') || '1'));
        if (activeAudio) activeAudio.playbackRate = appState.speed;
        persistState();
      });
    });

    const toggleArabicBtn = el('toggleArabicBtn');
    if (toggleArabicBtn) {
      toggleArabicBtn.addEventListener('click', function () {
        appState.showArabic = !appState.showArabic;
        applyLayerToggles();
        persistState();
      });
    }

    const toggleTransBtn = el('toggleTransBtn');
    if (toggleTransBtn) {
      toggleTransBtn.addEventListener('click', function () {
        appState.showTrans = !appState.showTrans;
        applyLayerToggles();
        persistState();
      });
    }

    const toggleMeaningBtn = el('toggleMeaningBtn');
    if (toggleMeaningBtn) {
      toggleMeaningBtn.addEventListener('click', function () {
        appState.showMeaning = !appState.showMeaning;
        applyLayerToggles();
        persistState();
      });
    }

    initSettingsPrayerAlertsSection();
    initFeedbackSection();
    initPrivacyAndAccountSection();
  }

  const SETTINGS_ALERTS_I18N = {
    tr: { cardTitle: 'Namaz Vakti Bildirimleri', calendarHint: 'Bildirim ve ses ayarları için Takvim sayfasına gidin' },
    en: { cardTitle: 'Prayer Time Notifications', calendarHint: 'Go to the Calendar page for notification and sound settings' },
    ru: { cardTitle: 'Уведомления о времени намаза', calendarHint: 'Перейдите в раздел «Календарь» для настройки уведомлений и звука' },
    ar: { cardTitle: 'إشعارات أوقات الصلاة', calendarHint: 'انتقل إلى صفحة التقويم لإعدادات الإشعارات والصوت' },
    de: { cardTitle: 'Gebetszeiten-Benachrichtigungen', calendarHint: 'Für Benachrichtigungs- und Toneinstellungen zur Kalenderseite gehen' },
    fr: { cardTitle: 'Notifications des horaires de prière', calendarHint: 'Accédez à la page Calendrier pour les paramètres de notification et de son' },
    es: { cardTitle: 'Notificaciones de horarios de oración', calendarHint: 'Ve a la página Calendario para configurar notificaciones y sonidos' },
    pt: { cardTitle: 'Notificações de horários de oração', calendarHint: 'Vá para a página Calendário para configurações de notificação e som' },
    zh: { cardTitle: '礼拜时间通知', calendarHint: '前往日历页面设置通知和提示音' },
    ku: { cardTitle: 'Agahdariyên Demên Nimêjê', calendarHint: 'Ji bo mîhengên agahdarî û dengî herin rûpela Salnameyê' },
    hi: { cardTitle: 'नमाज़ समय सूचनाएं', calendarHint: 'सूचना और ध्वनि सेटिंग्स के लिए कैलेंडर पृष्ठ पर जाएं' },
    ur: { cardTitle: 'اوقاتِ نماز کی اطلاعات', calendarHint: 'اطلاعات اور آواز کی ترتیبات کے لیے کیلنڈر صفحے پر جائیں' },
    bn: { cardTitle: 'নামাজের সময় বিজ্ঞপ্তি', calendarHint: 'বিজ্ঞপ্তি ও সাউন্ড সেটিংসের জন্য ক্যালেন্ডার পৃষ্ঠায় যান' },
    id: { cardTitle: 'Notifikasi Waktu Salat', calendarHint: 'Buka halaman Kalender untuk pengaturan notifikasi dan suara' },
    ko: { cardTitle: '예배 시간 알림', calendarHint: '알림 및 소리 설정은 달력 페이지에서 관리하세요' },
    sq: { cardTitle: 'Njoftimet e Kohëve të Namazit', calendarHint: 'Shkoni te faqja Kalendari për cilësimet e njoftimeve dhe tingujve' },
    az: { cardTitle: 'Namaz Vaxtı Bildirişləri', calendarHint: 'Bildiriş və səs tənzimləmələri üçün Təqvim səhifəsinə keçin' },
    bg: { cardTitle: 'Известия за времена за намаз', calendarHint: 'Отидете на страницата Календар за настройки на известия и звук' },
    fa: { cardTitle: 'اعلان‌های اوقات نماز', calendarHint: 'برای تنظیمات اعلان و صدا به صفحه تقویم بروید' },
    fil: { cardTitle: 'Mga Abiso sa Oras ng Salah', calendarHint: 'Pumunta sa pahina ng Kalendaryo para sa mga setting ng abiso at tunog' },
    hr: { cardTitle: 'Obavijesti o namaskim vremenima', calendarHint: 'Idite na stranicu Kalendar za postavke obavijesti i zvuka' },
    he: { cardTitle: 'התראות זמני תפילה', calendarHint: 'עבור לדף לוח השנה להגדרות התראות וצלילים' },
    it: { cardTitle: 'Notifiche Orari di Preghiera', calendarHint: 'Vai alla pagina Calendario per le impostazioni di notifica e suono' },
    ja: { cardTitle: '礼拝時間の通知', calendarHint: '通知と音声の設定はカレンダーページで行えます' },
    ky: { cardTitle: 'Намаз убактысы билдирүүлөрү', calendarHint: 'Билдирүү жана үн жөндөөлөрү үчүн Жылнаама бетине өтүңүз' },
    ms: { cardTitle: 'Notifikasi Waktu Solat', calendarHint: 'Pergi ke halaman Kalendar untuk tetapan notifikasi dan bunyi' },
    uz: { cardTitle: 'Namoz vaqti bildirishnomalari', calendarHint: 'Bildirishnoma va ovoz sozlamalari uchun Taqvim sahifasiga oʻting' },
    ps: { cardTitle: 'د لمانځه وخت خبرتیاوې', calendarHint: 'د خبرتیاوو او غږ ترتیباتو لپاره د کليزې پاڼې ته لاړ شئ' },
    sw: { cardTitle: 'Arifa za Nyakati za Swala', calendarHint: 'Nenda kwenye ukurasa wa Kalenda kwa mipangilio ya arifa na sauti' },
    el: { cardTitle: 'Ειδοποιήσεις Ωρών Προσευχής', calendarHint: 'Μεταβείτε στη σελίδα Ημερολόγιο για ρυθμίσεις ειδοποιήσεων και ήχου' }
  };

  function initSettingsPrayerAlertsSection() {
    const settingsView = el('settingsView');
    if (!settingsView || el('settingsPrayerAlertsBox')) return;

    const S = SETTINGS_ALERTS_I18N[CURRENT_LANG] || SETTINGS_ALERTS_I18N.tr;

    const box = document.createElement('div');
    box.id = 'settingsPrayerAlertsBox';
    box.className = 'info-box settings-notif-link-box';
    box.innerHTML =
      '<button id="settingsNotifCalendarBtn" type="button" class="settings-notif-link-btn">' +
        '<span class="settings-notif-link-icon" aria-hidden="true">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>' +
            '<path d="M13.73 21a2 2 0 0 1-3.46 0"/>' +
          '</svg>' +
        '</span>' +
        '<span class="settings-notif-link-body">' +
          '<span class="settings-notif-link-title">' + escapeHtml(S.cardTitle) + '</span>' +
        '</span>' +
        '<svg class="settings-notif-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="9 6 15 12 9 18"></polyline>' +
        '</svg>' +
      '</button>';

    settingsView.insertBefore(box, settingsView.firstChild);

    const navBtn = el('settingsNotifCalendarBtn');
    if (navBtn) {
      navBtn.addEventListener('click', function () {
        openVakitTabFromExternal('calendar');
      });
    }

    if (!el('settingsAlarmLinkBox')) {
      const A = getAlarmI18n();
      const alarmBox = document.createElement('div');
      alarmBox.id = 'settingsAlarmLinkBox';
      alarmBox.className = 'info-box settings-alarm-link-box';
      alarmBox.innerHTML =
        '<button id="settingsAlarmLinkBtn" type="button" class="settings-notif-link-btn">' +
          '<span class="settings-notif-link-icon" aria-hidden="true">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<circle cx="12" cy="13" r="8"/>' +
              '<polyline points="12 9 12 13 15 15"/>' +
              '<path d="M5 3 2 6"/>' +
              '<path d="m22 6-3-3"/>' +
            '</svg>' +
          '</span>' +
          '<span class="settings-notif-link-body">' +
            '<span class="settings-notif-link-title">' + escapeHtml(A.settingsTitle) + '</span>' +
          '</span>' +
          '<svg class="settings-notif-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="9 6 15 12 9 18"></polyline>' +
          '</svg>' +
        '</button>';
      box.insertAdjacentElement('afterend', alarmBox);

      const alarmNavBtn = el('settingsAlarmLinkBtn');
      if (alarmNavBtn) {
        alarmNavBtn.addEventListener('click', function () {
          openVakitTabFromExternal('alarm');
        });
      }
    }
  }

  const FEEDBACK_I18N = {
    tr: {
      title: 'Görüş ve Öneri',
      placeholder: 'Görüş, öneri veya karşılaştığınız bir durumu buraya yazabilirsiniz...',
      send: 'Gönder',
      sending: 'Gönderiliyor...',
      emptyErr: 'Lütfen göndermeden önce bir mesaj yazınız.',
      success: 'Görüş ve öneriniz başarıyla gönderildi. Teşekkür ederiz.',
      errOffline: 'İnternet bağlantısı kurulamadı. Lütfen bağlantınızı kontrol edip tekrar deneyin.',
      errGeneric: 'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.'
    },
    en: {
      title: 'Feedback & Suggestions',
      placeholder: 'Write your feedback, suggestions, or any issue you noticed here...',
      send: 'Send',
      sending: 'Sending...',
      emptyErr: 'Please enter a message before sending.',
      success: 'Your feedback has been sent successfully. Thank you.',
      errOffline: 'Could not connect to the internet. Please check your connection and try again.',
      errGeneric: 'Could not send your message. Please try again later.'
    },
    ru: {
      title: 'Отзывы и предложения',
      placeholder: 'Напишите здесь свой отзыв, предложение или сообщите о проблеме...',
      send: 'Отправить',
      sending: 'Отправка...',
      emptyErr: 'Пожалуйста, введите сообщение перед отправкой.',
      success: 'Ваш отзыв успешно отправлен. Спасибо!',
      errOffline: 'Нет подключения к интернету. Проверьте соединение и попробуйте снова.',
      errGeneric: 'Не удалось отправить сообщение. Пожалуйста, попробуйте позже.'
    },
    ar: {
      title: 'الآراء والمقترحات',
      placeholder: 'يمكنك كتابة رأيك أو اقتراحك أو أي ملاحظة هنا...',
      send: 'إرسال',
      sending: 'جارٍ الإرسال...',
      emptyErr: 'يرجى كتابة رسالة قبل الإرسال.',
      success: 'تم إرسال رأيك واقتراحك بنجاح. شكرًا لك.',
      errOffline: 'تعذر الاتصال بالإنترنت. يرجى التحقق من اتصالك والمحاولة مرة أخرى.',
      errGeneric: 'تعذر إرسال الرسالة. يرجى المحاولة لاحقًا.'
    },
    de: {
      title: 'Feedback & Vorschläge',
      placeholder: 'Schreiben Sie hier Ihr Feedback, Ihre Vorschläge oder eine Rückmeldung...',
      send: 'Senden',
      sending: 'Wird gesendet...',
      emptyErr: 'Bitte geben Sie vor dem Senden eine Nachricht ein.',
      success: 'Ihr Feedback wurde erfolgreich gesendet. Vielen Dank.',
      errOffline: 'Keine Internetverbindung. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
      errGeneric: 'Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.'
    },
    fr: {
      title: 'Avis et suggestions',
      placeholder: 'Écrivez ici votre avis, vos suggestions ou tout problème rencontré...',
      send: 'Envoyer',
      sending: 'Envoi en cours...',
      emptyErr: 'Veuillez saisir un message avant d\'envoyer.',
      success: 'Votre avis a bien été envoyé. Merci beaucoup.',
      errOffline: 'Connexion Internet impossible. Vérifiez votre connexion et réessayez.',
      errGeneric: 'Impossible d\'envoyer le message. Veuillez réessayayer plus tard.'
    },
    es: {
      title: 'Comentarios y sugerencias',
      placeholder: 'Escribe aquí tus comentarios, sugerencias o cualquier inconveniente...',
      send: 'Enviar',
      sending: 'Enviando...',
      emptyErr: 'Por favor, escribe un mensaje antes de enviar.',
      success: 'Tu comentario se ha enviado correctamente. ¡Gracias!',
      errOffline: 'No se pudo conectar a internet. Comprueba tu conexión e inténtalo de nuevo.',
      errGeneric: 'No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.'
    },
    pt: {
      title: 'Opiniões e Sugestões',
      placeholder: 'Escreva aqui sua opinião, sugestão ou qualquer observação...',
      send: 'Enviar',
      sending: 'Enviando...',
      emptyErr: 'Por favor, escreva uma mensagem antes de enviar.',
      success: 'Sua mensagem foi enviada com sucesso. Obrigado!',
      errOffline: 'Não foi possível conectar à internet. Verifique sua conexão e tente novamente.',
      errGeneric: 'Não foi possível enviar a mensagem. Tente novamente mais tarde.'
    },
    zh: {
      title: '意见与建议',
      placeholder: '请在此填写您的意见、建议或遇到的问题...',
      send: '发送',
      sending: '正在发送...',
      emptyErr: '发送前请先输入内容。',
      success: '您的意见与建议已成功发送，非常感谢！',
      errOffline: '无法连接网络，请检查网络连接后重试。',
      errGeneric: '发送失败，请稍后再试。'
    },
    ku: {
      title: 'Nêrîn û Pêşniyar',
      placeholder: 'Hûn dikarin nêrîn, pêşniyar an jî pirsgirêkekê li vir binivîsin...',
      send: 'Bişîne',
      sending: 'Tê şandin...',
      emptyErr: 'Ji kerema xwe berî şandinê peyamekê binivîsin.',
      success: 'Nêrîn û pêşniyara we bi serkeftî hat şandin. Spas dikin.',
      errOffline: 'Girêdana înternetê çênebû. Ji kerema xwe girêdana xwe kontrol bikin û dîsa biceribînin.',
      errGeneric: 'Peyam nehat şandin. Ji kerema xwe paşê dîsa biceribînin.'
    },
    hi: {
      title: 'सुझाव और प्रतिक्रिया',
      placeholder: 'अपनी राय, सुझाव या कोई समस्या यहाँ लिखें...',
      send: 'भेजें',
      sending: 'भेजा जा रहा है...',
      emptyErr: 'कृपया भेजने से पहले संदेश लिखें।',
      success: 'आपका सुझाव सफलतापूर्वक भेज दिया गया है। धन्यवाद।',
      errOffline: 'इंटरनेट से कनेक्ट नहीं हो सका। कृपया अपना कनेक्शन जाँचें और पुनः प्रयास करें।',
      errGeneric: 'संदेश भेजा नहीं जा सका। कृपया बाद में पुनः प्रयास करें।'
    },
    ur: {
      title: 'آراء اور تجاویز',
      placeholder: 'اپنی رائے، تجویز یا کوئی مسئلہ یہاں تحریر کریں...',
      send: 'بھیجیں',
      sending: 'بھیجا جا رہا ہے...',
      emptyErr: 'براہِ کرم بھیجنے سے پہلے پیغام تحریر کریں۔',
      success: 'آپ کی رائے اور تجویز کامیابی سے بھیج دی گئی ہے۔ شکریہ۔',
      errOffline: 'انٹرنیٹ سے رابطہ نہیں ہو سکا۔ براہِ کرم کنکشن چیک کر کے دوبارہ کوشش کریں۔',
      errGeneric: 'پیغام نہیں بھیجا جا سکا۔ براہِ کرم بعد میں دوبارہ کوشش کریں۔'
    },
    bn: {
      title: 'মতামত ও পরামর্শ',
      placeholder: 'আপনার মতামত, পরামর্শ বা যেকোনো সমস্যার কথা এখানে লিখুন...',
      send: 'পাঠান',
      sending: 'পাঠানো হচ্ছে...',
      emptyErr: 'পাঠানোর আগে অনুগ্রহ করে একটি বার্তা লিখুন।',
      success: 'আপনার মতামত ও পরামর্শ সফলভাবে পাঠানো হয়েছে। ধন্যবাদ।',
      errOffline: 'ইন্টারনেট সংযোগ পাওয়া যায়নি। অনুগ্রহ করে সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
      errGeneric: 'বার্তা পাঠানো যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
    },
    id: {
      title: 'Saran dan Masukan',
      placeholder: 'Tulis saran, masukan, atau kendala yang Anda temui di sini...',
      send: 'Kirim',
      sending: 'Mengirim...',
      emptyErr: 'Harap tulis pesan terlebih dahulu sebelum mengirim.',
      success: 'Saran dan masukan Anda berhasil dikirim. Terima kasih.',
      errOffline: 'Tidak dapat terhubung ke internet. Periksa koneksi Anda lalu coba lagi.',
      errGeneric: 'Pesan gagal dikirim. Silakan coba lagi nanti.'
    },
    ko: {
      title: '의견 및 제안',
      placeholder: '의견, 제안 또는 불편한 점을 여기에 입력해 주세요...',
      send: '보내기',
      sending: '전송 중...',
      emptyErr: '보내기 전에 메시지를 입력해 주세요.',
      success: '의견 및 제안이 성공적으로 전송되었습니다. 감사합니다.',
      errOffline: '인터넷에 연결할 수 없습니다. 연결을 확인한 후 다시 시도해 주세요.',
      errGeneric: '메시지를 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.'
    },
    sq: {
      title: "Mendime dhe Sugjerime",
      placeholder: "Këtu mund të shkruani mendimet, sugjerimet ose ndonjë situatë me të cilën jeni hasur...",
      send: "Dërgo",
      sending: "Duke dërguar...",
      emptyErr: "Ju lutemi shkruani një mesazh para se ta dërgoni.",
      success: "Mendimi dhe sugjerimi juaj u dërgua me sukses. Ju faleminderit.",
      errOffline: "Nuk u vendos lidhja e internetit. Ju lutemi kontrolloni lidhjen dhe provoni përsëri.",
      errGeneric: "Mesazhi nuk u dërgua dot. Ju lutemi provoni përsëri më vonë."
    },
    az: {
      title: "Rəy və Təklif",
      placeholder: "Rəy, təklif və ya qarşılaşdığınız bir vəziyyəti buraya yaza bilərsiniz...",
      send: "Göndər",
      sending: "Göndərilir...",
      emptyErr: "Zəhmət olmasa göndərməzdən əvvəl bir mesaj yazın.",
      success: "Rəy və təklifiniz uğurla göndərildi. Təşəkkür edirik.",
      errOffline: "İnternet bağlantısı qurula bilmədi. Zəhmət olmasa bağlantınızı yoxlayıb yenidən cəhd edin.",
      errGeneric: "Mesaj göndərilə bilmədi. Zəhmət olmasa daha sonra yenidən cəhd edin."
    },
    bg: {
      title: "Мнения и предложения",
      placeholder: "Тук можете да напишете своето мнение, предложение или проблем, който сте срещнали...",
      send: "Изпрати",
      sending: "Изпращане...",
      emptyErr: "Моля, напишете съобщение преди изпращане.",
      success: "Вашето мнение и предложение беше изпратено успешно. Благодарим ви!",
      errOffline: "Няма интернет връзка. Проверете връзката си и опитайте отново.",
      errGeneric: "Съобщението не можа да бъде изпратено. Моля, опитайте отново по-късно."
    },
    fa: {
      title: "نظرات و پیشنهادها",
      placeholder: "نظر، پیشنهاد یا مشکلی را که با آن روبه‌رو شده‌اید اینجا بنویسید...",
      send: "ارسال",
      sending: "در حال ارسال...",
      emptyErr: "لطفاً پیش از ارسال پیامی بنویسید.",
      success: "نظر و پیشنهاد شما با موفقیت ارسال شد. سپاسگزاریم.",
      errOffline: "اتصال به اینترنت برقرار نشد. لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.",
      errGeneric: "ارسال پیام ناموفق بود. لطفاً بعداً دوباره تلاش کنید."
    },
    fil: {
      title: "Komento at Mungkahi",
      placeholder: "Maaari mong isulat dito ang iyong komento, mungkahi, o anumang problemang naranasan...",
      send: "Ipadala",
      sending: "Ipinapadala...",
      emptyErr: "Mangyaring magsulat ng mensahe bago ipadala.",
      success: "Matagumpay na naipadala ang iyong komento at mungkahi. Maraming salamat.",
      errOffline: "Hindi makakonekta sa internet. Suriin ang iyong koneksyon at subukan muli.",
      errGeneric: "Hindi naipadala ang mensahe. Pakisubukan muli sa ibang pagkakataon."
    },
    hr: {
      title: "Mišljenja i prijedlozi",
      placeholder: "Ovdje možete napisati svoje mišljenje, prijedlog ili poteškoću na koju ste naišli...",
      send: "Pošalji",
      sending: "Slanje...",
      emptyErr: "Napišite poruku prije slanja.",
      success: "Vaše mišljenje i prijedlog uspješno su poslani. Hvala vam.",
      errOffline: "Nije moguće uspostaviti internetsku vezu. Provjerite vezu i pokušajte ponovno.",
      errGeneric: "Slanje poruke nije uspjelo. Pokušajte ponovno kasnije."
    },
    he: {
      title: "משוב והצעות",
      placeholder: "כאן תוכלו לכתוב הערות, הצעות לשיפור או תקלה שנתקלתם בה...",
      send: "שלח",
      sending: "שולח...",
      emptyErr: "אנא כתבו הודעה לפני השליחה.",
      success: "המשוב וההצעה שלכם נשלחו בהצלחה. תודה רבה.",
      errOffline: "לא ניתן להתחבר לאינטרנט. בדקו את החיבור ונסו שוב.",
      errGeneric: "לא ניתן לשלוח את ההודעה. אנא נסו שוב מאוחר יותר."
    },
    it: {
      title: "Commenti e Suggerimenti",
      placeholder: "Scrivi qui i tuoi commenti, suggerimenti o eventuali segnalazioni...",
      send: "Invia",
      sending: "Invio in corso...",
      emptyErr: "Scrivi un messaggio prima di inviare.",
      success: "Il tuo messaggio è stato inviato con successo. Grazie!",
      errOffline: "Connessione Internet assente. Controlla la connessione e riprova.",
      errGeneric: "Impossibile inviare il messaggio. Riprova più tardi."
    },
    ja: {
      title: "ご意見・ご要望",
      placeholder: "ご意見・ご提案や不具合などがありましたらこちらにご記入ください...",
      send: "送信",
      sending: "送信中...",
      emptyErr: "送信する前にメッセージを入力してください。",
      success: "ご意見・ご要望を送信しました。ありがとうございます。",
      errOffline: "インターネットに接続できませんでした。接続を確認して再試行してください。",
      errGeneric: "メッセージを送信できませんでした。しばらくしてから再度お試しください。"
    },
    ky: {
      title: "Пикир жана сунуш",
      placeholder: "Пикириңизди, сунушуңузду же байкаган көйгөйдү бул жерге жазсаңыз болот...",
      send: "Жөнөтүү",
      sending: "Жөнөтүлүүдө...",
      emptyErr: "Жөнөтөрдөн мурун билдирүү жазыңыз.",
      success: "Пикириңиз жана сунушуңуз ийгиликтүү жөнөтүлдү. Ыраазычылык билдиребиз.",
      errOffline: "Интернет байланышы орногон жок. Байланышыңызды текшерип кайра аракет кылыңыз.",
      errGeneric: "Билдирүү жөнөтүлгөн жок. Кийинчерээк кайра аракет кылыңыз."
    },
    ms: {
      title: "Maklum Balas & Cadangan",
      placeholder: "Anda boleh menulis pendapat, cadangan atau sebarang isu yang ditemui di sini...",
      send: "Hantar",
      sending: "Sedang menghantar...",
      emptyErr: "Sila tulis mesej terlebih dahulu sebelum menghantar.",
      success: "Maklum balas dan cadangan anda telah berjaya dihantar. Terima kasih.",
      errOffline: "Tiada sambungan internet. Sila semak sambungan anda dan cuba lagi.",
      errGeneric: "Mesej gagal dihantar. Sila cuba lagi sebentar nanti."
    },
    uz: {
      title: "Fikr va takliflar",
      placeholder: "Fikr, taklif yoki duch kelgan biror holatni shu yerga yozishingiz mumkin...",
      send: "Yuborish",
      sending: "Yuborilmoqda...",
      emptyErr: "Iltimos, yuborishdan oldin xabar yozing.",
      success: "Fikr va taklifingiz muvaffaqiyatli yuborildi. Rahmat!",
      errOffline: "Internet aloqasi oʻrnatilmadi. Iltimos, aloqangizni tekshirib qayta urinib koʻring.",
      errGeneric: "Xabar yuborilmadi. Iltimos, keyinroq qayta urinib koʻring."
    },
    ps: {
      title: "نظر او وړاندیز",
      placeholder: "خپل نظر، وړاندیز یا کومه ستونزه چې ورسره مخ شوي یاست دلته ولیکئ...",
      send: "لېږل",
      sending: "لېږل کېږي...",
      emptyErr: "مهرباني وکړئ له لېږلو مخکې یو پیغام ولیکئ.",
      success: "ستاسو نظر او وړاندیز په بریالیتوب سره ولېږل شو. مننه.",
      errOffline: "انټرنېټ اړیکه ونه نیول شوه. مهرباني وکړئ خپل انټرنېټ وګورئ او بیا هڅه وکړئ.",
      errGeneric: "پیغام ونه لېږل شو. مهرباني وکړئ وروسته بیا هڅه وکړئ."
    },
    sw: {
      title: "Maoni na Mapendekezo",
      placeholder: "Unaweza kuandika maoni, mapendekezo, au tatizo lolote ulilokutana nalo hapa...",
      send: "Tuma",
      sending: "Inatuma...",
      emptyErr: "Tafadhali andika ujumbe kabla ya kutuma.",
      success: "Maoni na mapendekezo yako yametumwa kwa mafanikio. Asante.",
      errOffline: "Haikuwezekana kuunganisha na intaneti. Tafadhali angalia muunganisho wako na ujaribu tena.",
      errGeneric: "Ujumbe haukutumwa. Tafadhali jaribu tena baadaye."
    },
    el: {
      title: "Σχόλια & Προτάσεις",
      placeholder: "Μπορείτε να γράψετε εδώ τα σχόλια, τις προτάσεις σας ή κάποιο ζήτημα που συναντήσατε...",
      send: "Αποστολή",
      sending: "Αποστολή...",
      emptyErr: "Παρακαλούμε γράψτε ένα μήνυμα πριν την αποστολή.",
      success: "Το μήνυμά σας στάλθηκε επιτυχώς. Σας ευχαριστούμε.",
      errOffline: "Δεν υπάρχει σύνδεση στο διαδίκτυο. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.",
      errGeneric: "Δεν ήταν δυνατή η αποστολή του μηνύματος. Δοκιμάστε ξανά αργότερα."
    }
  };

  function initFeedbackSection() {
    const settingsView = el('settingsView');
    if (!settingsView) return;
    const fb = FEEDBACK_I18N[CURRENT_LANG] || FEEDBACK_I18N.tr;

    if (!el('feedbackToggleBtn')) {
      const box = document.createElement('div');
      box.className = 'info-box feedback-box';
      box.innerHTML =
        '<button id="feedbackToggleBtn" class="feedback-toggle-btn" type="button" aria-expanded="false" aria-controls="feedbackBody">' +
          '<span class="feedback-toggle-main">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>' +
            '</svg>' +
            '<span>' + escapeHtml(fb.title) + '</span>' +
          '</span>' +
          '<svg class="feedback-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="6 9 12 15 18 9"></polyline>' +
          '</svg>' +
        '</button>' +
        '<div id="feedbackBody" class="feedback-collapse" aria-hidden="true">' +
          '<div class="feedback-collapse-inner">' +
            '<textarea id="feedbackInput" class="form-input feedback-textarea" rows="4" maxlength="2000" aria-label="' + escapeHtml(fb.title) + '" placeholder="' + escapeHtml(fb.placeholder) + '"></textarea>' +
            '<button id="feedbackSendBtn" class="btn-primary feedback-send-btn" type="button">' + escapeHtml(fb.send) + '</button>' +
            '<div id="feedbackError" class="error-toast" aria-live="polite"></div>' +
          '</div>' +
        '</div>' +
        '<div id="feedbackStatus" class="status-toast" aria-live="polite"></div>';
      const anchorInfoBox = el('mezhepInfoBox');
      if (anchorInfoBox && anchorInfoBox.parentNode) {
        anchorInfoBox.parentNode.insertBefore(box, anchorInfoBox.nextSibling);
      } else {
        settingsView.appendChild(box);
      }
    }

    const toggleBtn = el('feedbackToggleBtn');
    const bodyEl = el('feedbackBody');
    const inputEl = el('feedbackInput');
    const sendBtn = el('feedbackSendBtn');
    const errEl = el('feedbackError');
    const statusEl = el('feedbackStatus');
    if (!toggleBtn || !bodyEl || !inputEl || !sendBtn) return;

    function setOpen(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      bodyEl.classList.toggle('is-open', open);
      bodyEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    toggleBtn.addEventListener('click', function () {
      const nextOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
      setOpen(nextOpen);
      if (nextOpen) {
        if (errEl) errEl.textContent = '';
        if (statusEl) statusEl.textContent = '';
        setTimeout(function () {
          try { inputEl.focus(); } catch (e) {}
        }, 160);
      }
    });

    sendBtn.addEventListener('click', async function () {
      if (errEl) errEl.textContent = '';
      if (statusEl) statusEl.textContent = '';
      const msg = (inputEl.value || '').trim();
      if (!msg) {
        if (errEl) errEl.textContent = fb.emptyErr;
        try { inputEl.focus(); } catch (e) {}
        return;
      }

      if (!window.NamazAndroid || typeof window.NamazAndroid.submitFeedbackAsync !== 'function') {
        if (errEl) errEl.textContent = fb.errOffline;
        return;
      }

      const activeCode = (typeof kayitState !== 'undefined' && kayitState && kayitState.activeUserCode)
        ? String(kayitState.activeUserCode)
        : (el('kayitCodeSelect') ? String(el('kayitCodeSelect').value || '').trim() : '');
      const pageFile = (window.location && window.location.pathname)
        ? window.location.pathname.split('/').slice(-2).join('/')
        : ('langs/' + CURRENT_LANG + '.html');
      const sourceLabel = ('settings:' + pageFile).slice(0, 60);

      sendBtn.disabled = true;
      inputEl.disabled = true;
      sendBtn.textContent = fb.sending;
      try {
        const res = await callAndroidAsync('submitFeedbackAsync', [msg, CURRENT_LANG, sourceLabel, activeCode], null, null);
        if (res && res.ok) {
          inputEl.value = '';
          setOpen(false);
          if (statusEl) statusEl.textContent = fb.success;
        } else {
          const errCode = res ? res.error : '';
          if (errCode === 'EMPTY_MESSAGE') {
            if (errEl) errEl.textContent = fb.emptyErr;
          } else if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT') {
            if (errEl) errEl.textContent = fb.errOffline;
          } else {
            if (errEl) errEl.textContent = fb.errGeneric;
          }
        }
      } catch (e) {
        if (errEl) errEl.textContent = fb.errGeneric;
      } finally {
        sendBtn.disabled = false;
        inputEl.disabled = false;
        sendBtn.textContent = fb.send;
      }
    });
  }

  const PRIVACY_DELETE_I18N = {
    tr: {
      privacyTitle: 'Gizlilik Politikası',
      privacyDesc: 'Hangi verilerin saklandığını, nasıl korunduğunu ve silme haklarınızı görüntüleyin.',
      privacyBtn: 'Gizlilik Politikasını Görüntüle',
      delTitle: 'Bulut Profilimi ve Kayıtlarımı Kalıcı Sil',
      delWarning: 'Dikkat: Bu işlem yalnızca yerel listeden kaldırma değildir. Seçilen 10 haneli profil ve buna bağlı TÜM bulut namaz kayıtları kalıcı olarak silinir ve geri alınamaz.',
      delSelectLabel: 'Kayıtlı profil seçin',
      delSelectPlaceholder: 'Profil seçiniz…',
      delStartBtn: 'Kalıcı Olarak Sil',
      delConfirmTpl: '"{profile}" profilini ve bu profile bağlı tüm bulut kayıtlarını kalıcı olarak silmek istediğinize emin misiniz?',
      delConfirmYes: 'Evet, Kalıcı Sil',
      delConfirmNo: 'Vazgeç',
      delDeleting: 'Buluttan ve cihazdan kalıcı olarak siliniyor…',
      delDoneCloudTpl: '{code} profili ve buluttaki {n} kayıt kalıcı olarak silindi.',
      delDoneNotFoundTpl: '{code} profili bulutta bulunamadı; bu cihazdaki yerel veriler temizlendi.',
      delErrCode: 'Lütfen listeden silmek istediğiniz profili seçiniz.',
      delErrOffline: 'Kalıcı bulut silme için internet bağlantısı gerekiyor. Bağlantınızı kontrol edip tekrar deneyin.',
      delErrPerm: 'Bulut silme yetkisi reddedildi. Bu profil başka bir cihaza veya oturuma bağlı olabilir; namazbecerisi@gmail.com adresine yazabilirsiniz.',
      delErrGeneric: 'Kalıcı silme işlemi tamamlanamadı. Lütfen daha sonra tekrar deneyin.'
    },
    en: {
      privacyTitle: 'Privacy Policy',
      privacyDesc: 'Review what data is stored, how it is protected, and your deletion rights.',
      privacyBtn: 'View Privacy Policy',
      delTitle: 'Permanently Delete Cloud Profile & Records',
      delWarning: 'Warning: This is NOT just hiding a local entry. The selected 10-digit profile and ALL associated cloud prayer records will be permanently erased and cannot be recovered.',
      delSelectLabel: 'Select saved profile',
      delSelectPlaceholder: 'Select profile…',
      delStartBtn: 'Delete Permanently',
      delConfirmTpl: 'Are you sure you want to permanently delete profile "{profile}" and all of its cloud records?',
      delConfirmYes: 'Yes, Delete Permanently',
      delConfirmNo: 'Cancel',
      delDeleting: 'Permanently deleting from cloud and device…',
      delDoneCloudTpl: 'Profile {code} and {n} cloud record(s) have been permanently deleted.',
      delDoneNotFoundTpl: 'Profile {code} was not found in the cloud; local data on this device has been cleared.',
      delErrCode: 'Please select a saved profile from the list.',
      delErrOffline: 'An internet connection is required to permanently delete cloud data. Check your connection and try again.',
      delErrPerm: 'Cloud deletion permission was denied. This profile may belong to another device or session; contact namazbecerisi@gmail.com.',
      delErrGeneric: 'Could not complete permanent deletion. Please try again later.'
    },
    ru: {
      privacyTitle: 'Политика конфиденциальности',
      privacyDesc: 'Узнайте, какие данные хранятся, как они защищены и как их удалить.',
      privacyBtn: 'Открыть политику конфиденциальности',
      delTitle: 'Навсегда удалить облачный профиль и записи',
      delWarning: 'Внимание: это НЕ просто удаление из локального списка. Выбранный 10-значный профиль и ВСЕ связанные облачные записи намазов будут удалены безвозвратно.',
      delSelectLabel: 'Выберите сохранённый профиль',
      delSelectPlaceholder: 'Выберите профиль…',
      delStartBtn: 'Удалить навсегда',
      delConfirmTpl: 'Вы уверены, что хотите навсегда удалить профиль «{profile}» и все его облачные записи?',
      delConfirmYes: 'Да, удалить навсегда',
      delConfirmNo: 'Отмена',
      delDeleting: 'Безвозвратное удаление из облака и устройства…',
      delDoneCloudTpl: 'Профиль {code} и облачные записи ({n}) навсегда удалены.',
      delDoneNotFoundTpl: 'Профиль {code} не найден в облаке; локальные данные очищены.',
      delErrCode: 'Пожалуйста, выберите сохранённый профиль из списка.',
      delErrOffline: 'Для безвозвратного удаления требуется интернет-соединение.',
      delErrPerm: 'Отказано в доступе на удаление из облака. Возможно, профиль привязан к другому устройству; напишите на namazbecerisi@gmail.com.',
      delErrGeneric: 'Не удалось выполнить удаление. Попробуйте позже.'
    },
    ar: {
      privacyTitle: 'سياسة الخصوصية',
      privacyDesc: 'اطّلع على البيانات المخزنة وكيفية حمايتها وحقوق الحذف الخاصة بك.',
      privacyBtn: 'عرض سياسة الخصوصية',
      delTitle: 'حذف الملف السحابي وسجلاتي نهائيًا',
      delWarning: 'تنبيه: هذا الإجراء ليس مجرد إزالة محلية. سيتم حذف الملف ذي الـ10 أرقام وجميع سجلات الصلاة السحابية نهائيًا دون إمكانية الاسترجاع.',
      delSelectLabel: 'اختر الملف المحفوظ',
      delSelectPlaceholder: 'اختر ملفًا…',
      delStartBtn: 'حذف نهائي',
      delConfirmTpl: 'هل أنت متأكد من حذف الملف «{profile}» وجميع سجلاته السحابية نهائيًا؟',
      delConfirmYes: 'نعم، احذف نهائيًا',
      delConfirmNo: 'إلغاء',
      delDeleting: 'جارٍ الحذف النهائي من السحابة والجهاز…',
      delDoneCloudTpl: 'تم حذف الملف {code} وعدد {n} من السجلات السحابية نهائيًا.',
      delDoneNotFoundTpl: 'لم يُعثر على الملف {code} في السحابة؛ تم مسح البيانات المحلية.',
      delErrCode: 'يرجى اختيار ملف محفوظ من القائمة.',
      delErrOffline: 'يلزم توفر اتصال بالإنترنت للحذف السحابي النهائي.',
      delErrPerm: 'تم رفض صلاحية الحذف السحابي. قد يكون الملف مرتبطًا بجهاز آخر؛ تواصل عبر namazbecerisi@gmail.com.',
      delErrGeneric: 'تعذر إكمال الحذف النهائي. يرجى المحاولة لاحقًا.'
    },
    de: {
      privacyTitle: 'Datenschutzerklärung',
      privacyDesc: 'Erfahren Sie, welche Daten gespeichert werden, wie sie geschützt sind und wie Sie sie löschen können.',
      privacyBtn: 'Datenschutzerklärung öffnen',
      delTitle: 'Cloud-Profil und Einträge dauerhaft löschen',
      delWarning: 'Achtung: Dies entfernt nicht nur den lokalen Eintrag. Das gewählte 10-stellige Profil und ALLE zugehörigen Cloud-Einträge werden unwiderruflich gelöscht.',
      delSelectLabel: 'Gespeichertes Profil wählen',
      delSelectPlaceholder: 'Profil wählen…',
      delStartBtn: 'Dauerhaft löschen',
      delConfirmTpl: 'Möchten Sie das Profil „{profile}“ und alle zugehörigen Cloud-Einträge wirklich dauerhaft löschen?',
      delConfirmYes: 'Ja, dauerhaft löschen',
      delConfirmNo: 'Abbrechen',
      delDeleting: 'Wird dauerhaft aus der Cloud und vom Gerät gelöscht…',
      delDoneCloudTpl: 'Profil {code} und {n} Cloud-Einträge wurden dauerhaft gelöscht.',
      delDoneNotFoundTpl: 'Profil {code} wurde in der Cloud nicht gefunden; lokale Daten wurden entfernt.',
      delErrCode: 'Bitte wählen Sie ein gespeichertes Profil aus der Liste.',
      delErrOffline: 'Für das dauerhafte Löschen in der Cloud ist eine Internetverbindung erforderlich.',
      delErrPerm: 'Löschberechtigung verweigert. Dieses Profil gehört ggf. einem anderen Gerät; kontaktieren Sie namazbecerisi@gmail.com.',
      delErrGeneric: 'Dauerhaftes Löschen fehlgeschlagen. Bitte versuchen Sie es später erneut.'
    },
    fr: {
      privacyTitle: 'Politique de confidentialité',
      privacyDesc: 'Consultez les données enregistrées, leur protection et vos droits de suppression.',
      privacyBtn: 'Voir la politique de confidentialité',
      delTitle: 'Supprimer définitivement mon profil et mes données cloud',
      delWarning: 'Attention : cela ne retire pas seulement le profil en local. Le profil à 10 chiffres et TOUS ses enregistrements cloud seront définitivement supprimés.',
      delSelectLabel: 'Choisir un profil enregistré',
      delSelectPlaceholder: 'Sélectionner…',
      delStartBtn: 'Supprimer définitivement',
      delConfirmTpl: 'Voulez-vous vraiment supprimer définitivement le profil « {profile} » et toutes ses données cloud ?',
      delConfirmYes: 'Oui, supprimer',
      delConfirmNo: 'Annuler',
      delDeleting: 'Suppression définitive du cloud et de l’appareil…',
      delDoneCloudTpl: 'Le profil {code} et {n} enregistrement(s) cloud ont été définitivement supprimés.',
      delDoneNotFoundTpl: 'Profil {code} introuvable dans le cloud ; les données locales ont été effacées.',
      delErrCode: 'Veuillez sélectionner un profil enregistré dans la liste.',
      delErrOffline: 'Une connexion Internet est nécessaire pour la suppression cloud définitive.',
      delErrPerm: 'Suppression cloud refusée. Ce profil peut être lié à un autre appareil ; écrivez à namazbecerisi@gmail.com.',
      delErrGeneric: 'Impossible de terminer la suppression définitive. Réessayez plus tard.'
    },
    es: {
      privacyTitle: 'Política de privacidad',
      privacyDesc: 'Consulta qué datos se guardan, cómo se protegen y tus derechos de eliminación.',
      privacyBtn: 'Ver política de privacidad',
      delTitle: 'Eliminar permanentemente perfil y registros en la nube',
      delWarning: 'Atención: esto NO solo oculta el perfil local. El perfil de 10 dígitos y TODOS sus registros en la nube se borrarán de forma permanente e irreversible.',
      delSelectLabel: 'Seleccionar perfil guardado',
      delSelectPlaceholder: 'Seleccionar perfil…',
      delStartBtn: 'Eliminar permanentemente',
      delConfirmTpl: '¿Seguro que deseas eliminar permanentemente el perfil "{profile}" y todos sus registros en la nube?',
      delConfirmYes: 'Sí, eliminar',
      delConfirmNo: 'Cancelar',
      delDeleting: 'Eliminando permanentemente de la nube y del dispositivo…',
      delDoneCloudTpl: 'El perfil {code} y {n} registro(s) en la nube fueron eliminados permanentemente.',
      delDoneNotFoundTpl: 'El perfil {code} no se encontró en la nube; se limpiaron los datos locales.',
      delErrCode: 'Por favor, selecciona un perfil guardado de la lista.',
      delErrOffline: 'Se requiere conexión a Internet para eliminar permanentemente datos en la nube.',
      delErrPerm: 'Permiso denegado en la nube. Este perfil puede pertenecer a otro dispositivo; escribe a namazbecerisi@gmail.com.',
      delErrGeneric: 'No se pudo completar la eliminación permanente. Inténtalo más tarde.'
    },
    pt: {
      privacyTitle: 'Política de Privacidade',
      privacyDesc: 'Veja quais dados são armazenados, como são protegidos e seus direitos de exclusão.',
      privacyBtn: 'Ver Política de Privacidade',
      delTitle: 'Excluir permanentemente perfil e registros na nuvem',
      delWarning: 'Atenção: isto NÃO remove apenas da lista local. O perfil de 10 dígitos e TODOS os registros na nuvem serão apagados permanentemente.',
      delSelectLabel: 'Selecionar perfil salvo',
      delSelectPlaceholder: 'Selecionar perfil…',
      delStartBtn: 'Excluir permanentemente',
      delConfirmTpl: 'Tem certeza de que deseja excluir permanentemente o perfil "{profile}" e todos os registros na nuvem?',
      delConfirmYes: 'Sim, excluir',
      delConfirmNo: 'Cancelar',
      delDeleting: 'Excluindo permanentemente da nuvem e do dispositivo…',
      delDoneCloudTpl: 'Perfil {code} e {n} registro(s) na nuvem foram excluídos permanentemente.',
      delDoneNotFoundTpl: 'Perfil {code} não encontrado na nuvem; os dados locais foram limpos.',
      delErrCode: 'Selecione um perfil salvo na lista.',
      delErrOffline: 'É necessária conexão com a Internet para a exclusão permanente na nuvem.',
      delErrPerm: 'Permissão negada na nuvem. Este perfil pode estar vinculado a outro dispositivo; contate namazbecerisi@gmail.com.',
      delErrGeneric: 'Não foi possível concluir a exclusão permanente. Tente novamente mais tarde.'
    },
    zh: {
      privacyTitle: '隐私政策',
      privacyDesc: '查看保存的数据内容、保护方式以及您的数据删除权利。',
      privacyBtn: '查看隐私政策',
      delTitle: '永久删除云端资料与全部记录',
      delWarning: '注意：此操作不只是从本地列表移除。所选10位代码资料及其全部云端礼拜记录将被永久删除，无法恢复。',
      delSelectLabel: '选择已保存的资料',
      delSelectPlaceholder: '请选择资料…',
      delStartBtn: '永久删除',
      delConfirmTpl: '确定要永久删除资料“{profile}”及其全部云端记录吗？',
      delConfirmYes: '确认永久删除',
      delConfirmNo: '取消',
      delDeleting: '正在从云端和本设备永久删除…',
      delDoneCloudTpl: '资料 {code} 及 {n} 条云端记录已永久删除。',
      delDoneNotFoundTpl: '云端未找到资料 {code}；已清除本设备数据。',
      delErrCode: '请从列表中选择已保存的资料。',
      delErrOffline: '永久删除云端数据需要网络连接，请检查网络后重试。',
      delErrPerm: '云端删除权限被拒绝。该资料可能绑定在其他设备上，请联系 namazbecerisi@gmail.com。',
      delErrGeneric: '无法完成永久删除，请稍后重试。'
    },
    ku: {
      privacyTitle: 'Siyaseta Nepenîtiyê',
      privacyDesc: 'Binêre ka kîjan dane tên parastin û mafên xwe yên jêbirinê bizane.',
      privacyBtn: 'Siyaseta Nepenîtiyê Veke',
      delTitle: 'Profîla Ewr û Tomarên Xwe bi Temamî Jê Bibe',
      delWarning: 'Hişyarî: Ev tenê jêbirina ji lîsteya xwecihî nîne. Profîla 10-hejmarî û HEMÛ tomarên ewr ên girêdayî dê bi temamî û bê veger bên jêbirin.',
      delSelectLabel: 'Profîla tomarkirî hilbijêre',
      delSelectPlaceholder: 'Profîl hilbijêre…',
      delStartBtn: 'Bi Temamî Jê Bibe',
      delConfirmTpl: 'Tu piştrast î ku dixwazî profîla "{profile}" û hemû tomarên wê yên ewr bi temamî jê bibî?',
      delConfirmYes: 'Erê, Bi Temamî Jê Bibe',
      delConfirmNo: 'Betal bike',
      delDeleting: 'Ji ewr û cîhazê bi temamî tê jêbirin…',
      delDoneCloudTpl: 'Profîla {code} û {n} tomarên ewr bi temamî hatin jêbirin.',
      delDoneNotFoundTpl: 'Profîla {code} li ewr nehat dîtin; daneyên xwecihî hatin paqijkirin.',
      delErrCode: 'Ji kerema xwe ji lîsteyê profîlekê hilbijêre.',
      delErrOffline: 'Ji bo jêbirina ewr girêdana înternetê pêwîst e.',
      delErrPerm: 'Destûra jêbirina ewr hat redkirin. Dibe ku ev profîl bi cîhazeke din ve girêdayî be; binivîse namazbecerisi@gmail.com.',
      delErrGeneric: 'Jêbirina dawîn bi ser neket. Paşê dîsa biceribîne.'
    },
    hi: {
      privacyTitle: 'गोपनीयता नीति',
      privacyDesc: 'जानें कि कौन-सा डेटा सहेजा जाता है, उसकी सुरक्षा कैसे होती है और डेटा हटाने के आपके अधिकार क्या हैं।',
      privacyBtn: 'गोपनीयता नीति देखें',
      delTitle: 'क्लाउड प्रोफ़ाइल और सभी रिकॉर्ड स्थायी रूप से हटाएँ',
      delWarning: 'चेतावनी: यह केवल स्थानीय सूची से हटाना नहीं है। चुनी गई 10-अंकीय प्रोफ़ाइल और उससे जुड़े सभी क्लाउड रिकॉर्ड स्थायी रूप से मिट जाएँगे।',
      delSelectLabel: 'सहेजी गई प्रोफ़ाइल चुनें',
      delSelectPlaceholder: 'प्रोफ़ाइल चुनें…',
      delStartBtn: 'स्थायी रूप से हटाएँ',
      delConfirmTpl: 'क्या आप वाकई प्रोफ़ाइल "{profile}" और उसके सभी क्लाउड रिकॉर्ड स्थायी रूप से हटाना चाहते हैं?',
      delConfirmYes: 'हाँ, स्थायी रूप से हटाएँ',
      delConfirmNo: 'रद्द करें',
      delDeleting: 'क्लाउड और डिवाइस से स्थायी रूप से हटाया जा रहा है…',
      delDoneCloudTpl: 'प्रोफ़ाइल {code} और {n} क्लाउड रिकॉर्ड स्थायी रूप से हटा दिए गए।',
      delDoneNotFoundTpl: 'क्लाउड में प्रोफ़ाइल {code} नहीं मिली; स्थानीय डेटा साफ़ कर दिया गया।',
      delErrCode: 'कृपया सूची से एक सहेजी गई प्रोफ़ाइल चुनें।',
      delErrOffline: 'क्लाउड डेटा स्थायी रूप से हटाने के लिए इंटरनेट कनेक्शन आवश्यक है।',
      delErrPerm: 'क्लाउड हटाने की अनुमति अस्वीकृत हुई। यह प्रोफ़ाइल किसी अन्य डिवाइस से जुड़ी हो सकती है; namazbecerisi@gmail.com पर संपर्क करें।',
      delErrGeneric: 'स्थायी रूप से हटाने की प्रक्रिया पूरी नहीं हो सकी। बाद में फिर प्रयास करें।'
    },
    ur: {
      privacyTitle: 'رازداری کی پالیسی',
      privacyDesc: 'دیکھیں کہ کون سا ڈیٹا محفوظ ہوتا ہے، کیسے محفوظ رکھا جاتا ہے اور حذف کرنے کے آپ کے حقوق کیا ہیں۔',
      privacyBtn: 'رازداری کی پالیسی دیکھیں',
      delTitle: 'کلاؤڈ پروفائل اور تمام ریکارڈ مستقل طور پر حذف کریں',
      delWarning: 'انتباہ: یہ محض مقامی فہرست سے ہٹانا نہیں ہے۔ منتخب کردہ 10 ہندسوں کی پروفائل اور اس کے تمام کلاؤڈ ریکارڈ مستقل طور پر مٹ جائیں گے۔',
      delSelectLabel: 'محفوظ شدہ پروفائل منتخب کریں',
      delSelectPlaceholder: 'پروفائل منتخب کریں…',
      delStartBtn: 'مستقل طور پر حذف کریں',
      delConfirmTpl: 'کیا آپ واقعی پروفائل "{profile}" اور اس کے تمام کلاؤڈ ریکارڈ مستقل طور پر حذف کرنا چاہتے ہیں؟',
      delConfirmYes: 'ہاں، مستقل حذف کریں',
      delConfirmNo: 'منسوخ کریں',
      delDeleting: 'کلاؤڈ اور ڈیوائس سے مستقل طور پر حذف کیا جا رہا ہے…',
      delDoneCloudTpl: 'پروفائل {code} اور {n} کلاؤڈ ریکارڈ مستقل طور پر حذف ہو گئے۔',
      delDoneNotFoundTpl: 'کلاؤڈ میں پروفائل {code} نہیں ملی؛ مقامی ڈیٹا صاف کر دیا گیا۔',
      delErrCode: 'براہ کرم فہرست سے محفوظ شدہ پروفائل منتخب کریں۔',
      delErrOffline: 'کلاؤڈ ڈیٹا مستقل حذف کرنے کے لیے انٹرنیٹ کنکشن ضروری ہے۔',
      delErrPerm: 'کلاؤڈ حذف کرنے کی اجازت نہیں ملی۔ ممکن ہے یہ پروفائل کسی دوسرے آلے سے منسلک ہو؛ namazbecerisi@gmail.com پر رابطہ کریں۔',
      delErrGeneric: 'مستقل حذف مکمل نہیں ہو سکا۔ براہ کرم بعد میں دوبارہ کوشش کریں۔'
    },
    bn: {
      privacyTitle: 'গোপনীয়তা নীতি',
      privacyDesc: 'কী কী তথ্য সংরক্ষিত হয়, কীভাবে সুরক্ষিত রাখা হয় এবং মুছে ফেলার অধিকার দেখুন।',
      privacyBtn: 'গোপনীয়তা নীতি দেখুন',
      delTitle: 'ক্লাউড প্রোফাইল ও সব রেকর্ড স্থায়ীভাবে মুছে ফেলুন',
      delWarning: 'সতর্কতা: এটি শুধু স্থানীয় তালিকা থেকে সরানো নয়। নির্বাচিত ১০-অঙ্কের প্রোফাইল ও এর সব ক্লাউড রেকর্ড স্থায়ীভাবে মুছে যাবে।',
      delSelectLabel: 'সংরক্ষিত প্রোফাইল নির্বাচন করুন',
      delSelectPlaceholder: 'প্রোফাইল নির্বাচন করুন…',
      delStartBtn: 'স্থায়ীভাবে মুছুন',
      delConfirmTpl: 'আপনি কি নিশ্চিত যে প্রোফাইল "{profile}" এবং এর সব ক্লাউড রেকর্ড স্থায়ীভাবে মুছতে চান?',
      delConfirmYes: 'হ্যাঁ, স্থায়ীভাবে মুছুন',
      delConfirmNo: 'বাতিল',
      delDeleting: 'ক্লাউড ও ডিভাইস থেকে স্থায়ীভাবে মুছে ফেলা হচ্ছে…',
      delDoneCloudTpl: 'প্রোফাইল {code} এবং {n}টি ক্লাউড রেকর্ড স্থায়ীভাবে মুছে ফেলা হয়েছে।',
      delDoneNotFoundTpl: 'ক্লাউডে প্রোফাইল {code} পাওয়া যায়নি; স্থানীয় তথ্য পরিষ্কার করা হয়েছে।',
      delErrCode: 'অনুগ্রহ করে তালিকা থেকে একটি সংরক্ষিত প্রোফাইল নির্বাচন করুন।',
      delErrOffline: 'ক্লাউড থেকে স্থায়ীভাবে মুছে ফেলতে ইন্টারনেট সংযোগ প্রয়োজন।',
      delErrPerm: 'ক্লাউড মুছে ফেলার অনুমতি প্রত্যাখ্যাত হয়েছে। প্রোফাইলটি অন্য ডিভাইসে যুক্ত থাকতে পারে; namazbecerisi@gmail.com-এ যোগাযোগ করুন।',
      delErrGeneric: 'স্থায়ীভাবে মুছে ফেলা সম্পন্ন করা যায়নি। পরে আবার চেষ্টা করুন।'
    },
    id: {
      privacyTitle: 'Kebijakan Privasi',
      privacyDesc: 'Lihat data apa saja yang disimpan, cara perlindungannya, dan hak penghapusan Anda.',
      privacyBtn: 'Lihat Kebijakan Privasi',
      delTitle: 'Hapus Permanen Profil & Catatan Cloud',
      delWarning: 'Peringatan: Ini BUKAN sekadar menghapus dari daftar lokal. Profil 10 digit yang dipilih dan SEMUA catatan cloud terkait akan dihapus permanen dan tidak dapat dipulihkan.',
      delSelectLabel: 'Pilih profil tersimpan',
      delSelectPlaceholder: 'Pilih profil…',
      delStartBtn: 'Hapus Permanen',
      delConfirmTpl: 'Yakin ingin menghapus permanen profil "{profile}" beserta seluruh catatan cloud-nya?',
      delConfirmYes: 'Ya, Hapus Permanen',
      delConfirmNo: 'Batal',
      delDeleting: 'Menghapus permanen dari cloud dan perangkat…',
      delDoneCloudTpl: 'Profil {code} dan {n} catatan cloud telah dihapus permanen.',
      delDoneNotFoundTpl: 'Profil {code} tidak ditemukan di cloud; data lokal telah dibersihkan.',
      delErrCode: 'Silakan pilih profil tersimpan dari daftar.',
      delErrOffline: 'Koneksi internet diperlukan untuk menghapus data cloud secara permanen.',
      delErrPerm: 'Izin penghapusan cloud ditolak. Profil ini mungkin terhubung ke perangkat lain; hubungi namazbecerisi@gmail.com.',
      delErrGeneric: 'Penghapusan permanen gagal diselesaikan. Coba lagi nanti.'
    },
    ko: {
      privacyTitle: '개인정보처리방침',
      privacyDesc: '저장되는 데이터, 보호 방식 및 데이터 삭제 권리를 확인하세요.',
      privacyBtn: '개인정보처리방침 보기',
      delTitle: '클라우드 프로필 및 기록 영구 삭제',
      delWarning: '주의: 기기 목록에서만 숨기는 작업이 아닙니다. 선택한 10자리 프로필과 연결된 모든 클라우드 예배 기록이 영구 삭제되며 복구할 수 없습니다.',
      delSelectLabel: '저장된 프로필 선택',
      delSelectPlaceholder: '프로필 선택…',
      delStartBtn: '영구 삭제',
      delConfirmTpl: '프로필 "{profile}"와(과) 모든 클라우드 기록을 영구적으로 삭제하시겠습니까?',
      delConfirmYes: '예, 영구 삭제',
      delConfirmNo: '취소',
      delDeleting: '클라우드 및 기기에서 영구 삭제하는 중…',
      delDoneCloudTpl: '프로필 {code}와(과) 클라우드 기록 {n}건이 영구 삭제되었습니다.',
      delDoneNotFoundTpl: '클라우드에서 프로필 {code}를 찾을 수 없어 기기 데이터를 정리했습니다.',
      delErrCode: '목록에서 저장된 프로필을 선택해 주세요.',
      delErrOffline: '클라우드 영구 삭제에는 인터넷 연결이 필요합니다.',
      delErrPerm: '클라우드 삭제 권한이 거부되었습니다. 다른 기기에 연결된 프로필일 수 있습니다. namazbecerisi@gmail.com으로 문의하세요.',
      delErrGeneric: '영구 삭제를 완료하지 못했습니다. 나중에 다시 시도해 주세요.'
    },
    sq: {
      privacyTitle: "Politika e Privatësisë",
      privacyDesc: "Shihni cilat të dhëna ruhen, si mbrohen dhe të drejtat tuaja për fshirje.",
      privacyBtn: "Shiko Politikën e Privatësisë",
      delTitle: "Fshi Përgjithmonë Profilin dhe Regjistrimet e Mia në Re",
      delWarning: "Kujdes: Ky veprim nuk është thjesht heqje nga lista lokale. Profili i zgjedhur 10-shifror dhe TË GJITHA regjistrimet e namazeve në re të lidhura me të fshihen përgjithmonë dhe nuk mund të rikthehen.",
      delSelectLabel: "Zgjidhni profilin e regjistruar",
      delSelectPlaceholder: "Zgjidhni profilin…",
      delStartBtn: "Fshi Përgjithmonë",
      delConfirmTpl: "A jeni i sigurt që dëshironi të fshini përgjithmonë profilin \"{profile}\" dhe të gjitha regjistrimet në re të lidhura me të?",
      delConfirmYes: "Po, Fshi Përgjithmonë",
      delConfirmNo: "Hiq dorë",
      delDeleting: "Duke u fshirë përgjithmonë nga reja dhe pajisja…",
      delDoneCloudTpl: "Profili {code} dhe {n} regjistrimet në re u fshinë përgjithmonë.",
      delDoneNotFoundTpl: "Profili {code} nuk u gjet në re; të dhënat lokale në këtë pajisje u pastruan.",
      delErrCode: "Ju lutemi zgjidhni nga lista profilin që dëshironi të fshini.",
      delErrOffline: "Për fshirjen e përhershme në re nevojitet lidhje interneti. Kontrolloni lidhjen dhe provoni përsëri.",
      delErrPerm: "Leja për fshirjen në re u refuzua. Ky profil mund të jetë i lidhur me një pajisje ose sesion tjetër; mund të na shkruani në namazbecerisi@gmail.com.",
      delErrGeneric: "Fshirja e përhershme nuk u përfundua dot. Ju lutemi provoni përsëri më vonë."
    },
    az: {
      privacyTitle: "Məxfilik Siyasəti",
      privacyDesc: "Hansı məlumatların saxlanıldığını, necə qorunduğunu və silmə hüquqlarınızı görüntüləyin.",
      privacyBtn: "Məxfilik Siyasətinə Bax",
      delTitle: "Bulud Profilimi və Qeydlərimi Həmişəlik Sil",
      delWarning: "Diqqət: Bu əməliyyat yalnız yerli siyahıdan silmək deyil. Seçilmiş 10 rəqəmli profil və ona bağlı BÜTÜN bulud namaz qeydləri həmişəlik silinir və geri qaytarıla bilməz.",
      delSelectLabel: "Qeydiyyatlı profil seçin",
      delSelectPlaceholder: "Profil seçin…",
      delStartBtn: "Həmişəlik Sil",
      delConfirmTpl: "\"{profile}\" profilini və bu profilə bağlı bütün bulud qeydlərini həmişəlik silmək istədiyinizə əminsinizmi?",
      delConfirmYes: "Bəli, Həmişəlik Sil",
      delConfirmNo: "Vaz keç",
      delDeleting: "Buluddan və cihazdan həmişəlik silinir…",
      delDoneCloudTpl: "{code} profili və buluddakı {n} qeyd həmişəlik silindi.",
      delDoneNotFoundTpl: "{code} profili buludda tapılmadı; bu cihazdakı yerli məlumatlar təmizləndi.",
      delErrCode: "Zəhmət olmasa siyahıdan silmək istədiyiniz profili seçin.",
      delErrOffline: "Həmişəlik bulud silməsi üçün internet bağlantısı tələb olunur. Bağlantınızı yoxlayıb yenidən cəhd edin.",
      delErrPerm: "Bulud silmə icazəsi rədd edildi. Bu profil başqa bir cihaza və ya sessiyaya bağlı ola bilər; namazbecerisi@gmail.com ünvanına yaza bilərsiniz.",
      delErrGeneric: "Həmişəlik silmə əməliyyatı tamamlana bilmədi. Zəhmət olmasa daha sonra yenidən cəhd edin."
    },
    bg: {
      privacyTitle: "Политика за поверителност",
      privacyDesc: "Вижте какви данни се съхраняват, как се защитават и какви са правата ви за изтриване.",
      privacyBtn: "Преглед на политиката за поверителност",
      delTitle: "Трайно изтриване на облачния ми профил и записи",
      delWarning: "Внимание: Това действие не премахва профила само от локалния списък. Избраният 10-цифрен профил и ВСИЧКИ свързани с него облачни записи на намази ще бъдат изтрити трайно и необратимо.",
      delSelectLabel: "Изберете запазен профил",
      delSelectPlaceholder: "Изберете профил…",
      delStartBtn: "Изтрий трайно",
      delConfirmTpl: "Сигурни ли сте, че искате трайно да изтриете профила „{profile}“ и всички облачни записи, свързани с него?",
      delConfirmYes: "Да, изтрий трайно",
      delConfirmNo: "Отказ",
      delDeleting: "Трайно изтриване от облака и устройството…",
      delDoneCloudTpl: "Профилът {code} и {n} записа в облака бяха трайно изтрити.",
      delDoneNotFoundTpl: "Профилът {code} не беше намерен в облака; локалните данни на това устройство бяха изчистени.",
      delErrCode: "Моля, изберете от списъка профила, който искате да изтриете.",
      delErrOffline: "За трайно изтриване от облака е необходима интернет връзка. Проверете връзката си и опитайте отново.",
      delErrPerm: "Отказано разрешение за изтриване в облака. Този профил може да е свързан с друго устройство или сесия; можете да пишете на namazbecerisi@gmail.com.",
      delErrGeneric: "Трайното изтриване не можа да бъде завършено. Моля, опитайте отново по-късно."
    },
    fa: {
      privacyTitle: "سیاست حفظ حریم خصوصی",
      privacyDesc: "مشاهده کنید چه داده‌هایی ذخیره می‌شوند، چگونه محافظت می‌شوند و حقوق حذف داده‌های شما چیست.",
      privacyBtn: "مشاهده سیاست حفظ حریم خصوصی",
      delTitle: "حذف دائمی پروفایل ابری و سوابق من",
      delWarning: "هشدار: این عملیات تنها حذف از فهرست محلی دستگاه نیست. پروفایل 10 رقمی انتخاب‌شده و تمامی سوابق نماز ابری مرتبط با آن برای همیشه حذف می‌شوند و قابل بازگشت نیستند.",
      delSelectLabel: "انتخاب پروفایل ثبت‌شده",
      delSelectPlaceholder: "پروفایل را انتخاب کنید…",
      delStartBtn: "حذف دائمی",
      delConfirmTpl: "آیا مطمئن هستید که می‌خواهید پروفایل «{profile}» و تمامی سوابق ابری مرتبط با آن را برای همیشه حذف کنید؟",
      delConfirmYes: "بله، حذف دائمی",
      delConfirmNo: "انصراف",
      delDeleting: "در حال حذف دائمی از فضای ابری و دستگاه…",
      delDoneCloudTpl: "پروفایل {code} و {n} رکورد موجود در فضای ابری برای همیشه حذف شدند.",
      delDoneNotFoundTpl: "پروفایل {code} در فضای ابری یافت نشد؛ داده‌های محلی این دستگاه پاک‌سازی شدند.",
      delErrCode: "لطفاً پروفایلی را که می‌خواهید حذف کنید از فهرست انتخاب نمایید.",
      delErrOffline: "برای حذف دائمی از فضای ابری به اتصال اینترنت نیاز است. اتصال خود را بررسی کرده و دوباره تلاش کنید.",
      delErrPerm: "مجوز حذف ابری رد شد. ممکن است این پروفایل به دستگاه یا نشست دیگری متصل باشد؛ می‌توانید به نشانی namazbecerisi@gmail.com ایمیل بزنید.",
      delErrGeneric: "عملیات حذف دائمی تکمیل نشد. لطفاً بعداً دوباره تلاش کنید."
    },
    fil: {
      privacyTitle: "Patakaran sa Privacy",
      privacyDesc: "Tingnan kung aling datos ang iniimbak, paano ito pinoprotektahan, at ang iyong mga karapatan sa pagbura.",
      privacyBtn: "Tingnan ang Patakaran sa Privacy",
      delTitle: "Permanenteng Burahin ang Aking Cloud Profile at Mga Tala",
      delWarning: "Paalala: Hindi lamang ito pag-alis mula sa lokal na listahan. Ang napiling 10-digit na profile at LAHAT ng naka-link na tala ng salah sa cloud ay permanenteng mabubura at hindi na maibabalik.",
      delSelectLabel: "Pumili ng naka-save na profile",
      delSelectPlaceholder: "Pumili ng profile…",
      delStartBtn: "Permanenteng Burahin",
      delConfirmTpl: "Sigurado ka bang nais mong permanenteng burahin ang profile na \"{profile}\" at ang lahat ng tala nito sa cloud?",
      delConfirmYes: "Oo, Permanenteng Burahin",
      delConfirmNo: "Kanselahin",
      delDeleting: "Permanenteng binubura mula sa cloud at device…",
      delDoneCloudTpl: "Permanenteng nabura ang profile na {code} at ang {n} tala sa cloud.",
      delDoneNotFoundTpl: "Hindi nahanap sa cloud ang profile na {code}; nilinis na ang lokal na datos sa device na ito.",
      delErrCode: "Mangyaring pumili mula sa listahan ng profile na nais mong burahin.",
      delErrOffline: "Kinakailangan ang koneksyon sa internet para sa permanenteng pagbura sa cloud. Suriin ang iyong koneksyon at subukan muli.",
      delErrPerm: "Tinanggihan ang pahintulot na magbura sa cloud. Maaaring naka-link ang profile na ito sa ibang device o session; maaari kang mag-email sa namazbecerisi@gmail.com.",
      delErrGeneric: "Hindi nakumpleto ang permanenteng pagbura. Pakisubukan muli sa ibang pagkakataon."
    },
    hr: {
      privacyTitle: "Pravila privatnosti",
      privacyDesc: "Pogledajte koji se podaci pohranjuju, kako su zaštićeni i koja su vaša prava na brisanje.",
      privacyBtn: "Prikaži pravila privatnosti",
      delTitle: "Trajno izbriši moj profil u oblaku i zapise",
      delWarning: "Pozor: Ova radnja ne uklanja profil samo s lokalnog popisa. Odabrani 10-znamenkasti profil i SVI povezani zapisi namaza u oblaku bit će trajno izbrisani i ne mogu se vratiti.",
      delSelectLabel: "Odaberite spremljeni profil",
      delSelectPlaceholder: "Odaberite profil…",
      delStartBtn: "Trajno izbriši",
      delConfirmTpl: "Jeste li sigurni da želite trajno izbrisati profil \"{profile}\" i sve povezane zapise u oblaku?",
      delConfirmYes: "Da, trajno izbriši",
      delConfirmNo: "Odustani",
      delDeleting: "Trajno brisanje iz oblaka i s uređaja…",
      delDoneCloudTpl: "Profil {code} i {n} zapisa u oblaku trajno su izbrisani.",
      delDoneNotFoundTpl: "Profil {code} nije pronađen u oblaku; lokalni podaci na ovom uređaju su očišćeni.",
      delErrCode: "Odaberite profil s popisa koji želite izbrisati.",
      delErrOffline: "Za trajno brisanje u oblaku potrebna je internetska veza. Provjerite vezu i pokušajte ponovno.",
      delErrPerm: "Dopuštenje za brisanje u oblaku je odbijeno. Ovaj profil može biti povezan s drugim uređajem ili sesijom; možete pisati na namazbecerisi@gmail.com.",
      delErrGeneric: "Trajno brisanje nije dovršeno. Pokušajte ponovno kasnije."
    },
    he: {
      privacyTitle: "מדיניות פרטיות",
      privacyDesc: "צפו במידע הנשמר, באופן ההגנה עליו ובזכויות המחיקה שלכם.",
      privacyBtn: "צפה במדיניות הפרטיות",
      delTitle: "מחיקה לצמיתות של פרופיל הענן והרישומים שלי",
      delWarning: "אזהרה: פעולה זו אינה רק הסרה מהרשימה המקומית. הפרופיל בן 10 הספרות שנבחר וכל רישומי התפילה המשויכים אליו בענן יימחקו לצמיתות ללא אפשרות שחזור.",
      delSelectLabel: "בחרו פרופיל שמור",
      delSelectPlaceholder: "בחרו פרופיל…",
      delStartBtn: "מחק לצמיתות",
      delConfirmTpl: "האם אתם בטוחים שברצונכם למחוק לצמיתות את הפרופיל \"{profile}\" ואת כל רישומי הענן המשויכים אליו?",
      delConfirmYes: "כן, מחק לצמיתות",
      delConfirmNo: "ביטול",
      delDeleting: "מוחק לצמיתות מהענן ומהמכשיר…",
      delDoneCloudTpl: "הפרופיל {code} ו-{n} רישומים בענן נמחקו לצמיתות.",
      delDoneNotFoundTpl: "הפרופיל {code} לא נמצא בענן; הנתונים המקומיים במכשיר זה נוקו.",
      delErrCode: "אנא בחרו מהרשימה את הפרופיל שברצונכם למחוק.",
      delErrOffline: "נדרש חיבור לאינטרנט לצורך מחיקה קבועה בענן. בדקו את החיבור ונסו שוב.",
      delErrPerm: "הרשאת המחיקה בענן נדחתה. ייתכן שפרופיל זה משויך למכשיר או להפעלה אחרת; ניתן לפנות אל namazbecerisi@gmail.com.",
      delErrGeneric: "לא ניתן להשלים את המחיקה לצמיתות. אנא נסו שוב מאוחר יותר."
    },
    it: {
      privacyTitle: "Informativa sulla Privacy",
      privacyDesc: "Scopri quali dati vengono salvati, come sono protetti e quali sono i tuoi diritti di eliminazione.",
      privacyBtn: "Visualizza Informativa sulla Privacy",
      delTitle: "Elimina definitivamente il mio profilo cloud e le registrazioni",
      delWarning: "Attenzione: questa operazione non rimuove solo il profilo dall'elenco locale. Il profilo a 10 cifre selezionato e TUTTE le registrazioni di preghiera nel cloud ad esso collegate saranno eliminati in modo permanente e irreversibile.",
      delSelectLabel: "Seleziona un profilo salvato",
      delSelectPlaceholder: "Seleziona un profilo…",
      delStartBtn: "Elimina Definitivamente",
      delConfirmTpl: "Sei sicuro di voler eliminare definitivamente il profilo \"{profile}\" e tutte le registrazioni cloud collegate?",
      delConfirmYes: "Sì, Elimina Definitivamente",
      delConfirmNo: "Annulla",
      delDeleting: "Eliminazione permanente dal cloud e dal dispositivo…",
      delDoneCloudTpl: "Il profilo {code} e {n} registrazioni nel cloud sono stati eliminati definitivamente.",
      delDoneNotFoundTpl: "Il profilo {code} non è stato trovato nel cloud; i dati locali su questo dispositivo sono stati rimossi.",
      delErrCode: "Seleziona dall'elenco il profilo che desideri eliminare.",
      delErrOffline: "Per l'eliminazione permanente dal cloud è necessaria una connessione Internet. Controlla la connessione e riprova.",
      delErrPerm: "Autorizzazione di eliminazione cloud negata. Questo profilo potrebbe essere collegato a un altro dispositivo o sessione; puoi scrivere a namazbecerisi@gmail.com.",
      delErrGeneric: "Impossibile completare l'eliminazione definitiva. Riprova più tardi."
    },
    ja: {
      privacyTitle: "プライバシーポリシー",
      privacyDesc: "保存されるデータの種類、保護方法、削除に関する権利をご確認いただけます。",
      privacyBtn: "プライバシーポリシーを見る",
      delTitle: "クラウドプロフィールと記録を完全削除",
      delWarning: "注意：この操作は端末リストからの削除だけではありません。選択した10桁のプロフィールと、それに紐づくすべてのクラウド上の礼拝記録が完全に削除され、元に戻すことはできません。",
      delSelectLabel: "登録済みプロフィールを選択",
      delSelectPlaceholder: "プロフィールを選択…",
      delStartBtn: "完全に削除する",
      delConfirmTpl: "プロフィール「{profile}」と、これに紐づくすべてのクラウド記録を完全に削除してもよろしいですか？",
      delConfirmYes: "はい、完全削除",
      delConfirmNo: "やめる",
      delDeleting: "クラウドと端末から完全に削除しています…",
      delDoneCloudTpl: "プロフィール {code} とクラウド上の {n} 件の記録を完全に削除しました。",
      delDoneNotFoundTpl: "プロフィール {code} はクラウドに見つかりませんでした。この端末のローカルデータを消去しました。",
      delErrCode: "削除したいプロフィールをリストから選択してください。",
      delErrOffline: "クラウドからの完全削除にはインターネット接続が必要です。接続を確認して再試行してください。",
      delErrPerm: "クラウド削除の権限が拒否されました。このプロフィールは別の端末またはセッションに紐づいている可能性があります。namazbecerisi@gmail.com までご連絡ください。",
      delErrGeneric: "完全削除を完了できませんでした。しばらくしてから再度お試しください。"
    },
    ky: {
      privacyTitle: "Купуялуулук саясаты",
      privacyDesc: "Кайсы маалыматтар сакталарын, кантип корголорун жана өчүрүү укуктарыңызды көрүңүз.",
      privacyBtn: "Купуялуулук саясатын көрүү",
      delTitle: "Булут профилимди жана жазууларымды биротоло өчүрүү",
      delWarning: "Көңүл буруңуз: Бул аракет жергиликтүү тизмеден гана алып салуу эмес. Тандалган 10 орундуу профиль жана ага байланган БАРДЫК булут намаз жазуулары биротоло өчүрүлөт жана кайра калыбына келтирилбейт.",
      delSelectLabel: "Катталган профилди тандаңыз",
      delSelectPlaceholder: "Профиль тандаңыз…",
      delStartBtn: "Биротоло өчүрүү",
      delConfirmTpl: "«{profile}» профилин жана ага байланган бардык булут жазууларын биротоло өчүргүңүз келгенине ишенимдүүсүзбү?",
      delConfirmYes: "Ооба, биротоло өчүрүү",
      delConfirmNo: "Баш тартуу",
      delDeleting: "Булуттан жана түзмөктөн биротоло өчүрүлүүдө…",
      delDoneCloudTpl: "{code} профили жана булуттагы {n} жазуу биротоло өчүрүлдү.",
      delDoneNotFoundTpl: "{code} профили булуттан табылган жок; бул түзмөктөгү жергиликтүү маалыматтар тазаланды.",
      delErrCode: "Тизмеден өчүргүңүз келген профилди тандаңыз.",
      delErrOffline: "Булуттан биротоло өчүрүү үчүн интернет байланышы талап кылынат. Байланышыңызды текшерип кайра аракет кылыңыз.",
      delErrPerm: "Булуттан өчүрүү укугу четке кагылды. Бул профиль башка түзмөккө же сессияга байланган болушу мүмкүн; namazbecerisi@gmail.com дарегине жазсаңыз болот.",
      delErrGeneric: "Биротоло өчүрүү аяктаган жок. Кийинчерээк кайра аракет кылыңыз."
    },
    ms: {
      privacyTitle: "Dasar Privasi",
      privacyDesc: "Lihat data yang disimpan, cara ia dilindungi dan hak anda untuk memadam data.",
      privacyBtn: "Lihat Dasar Privasi",
      delTitle: "Padam Kekal Profil Awan & Rekod Saya",
      delWarning: "Perhatian: Tindakan ini bukan sekadar mengalih keluar daripada senarai tempatan. Profil 10 digit yang dipilih dan SEMUA rekod solat awan yang berkaitan akan dipadam secara kekal dan tidak boleh dikembalikan.",
      delSelectLabel: "Pilih profil berdaftar",
      delSelectPlaceholder: "Sila pilih profil…",
      delStartBtn: "Padam Secara Kekal",
      delConfirmTpl: "Adakah anda pasti mahu memadam profil \"{profile}\" serta semua rekod awan yang berkaitan secara kekal?",
      delConfirmYes: "Ya, Padam Kekal",
      delConfirmNo: "Batal",
      delDeleting: "Sedang memadam secara kekal daripada awan dan peranti…",
      delDoneCloudTpl: "Profil {code} dan {n} rekod di awan telah dipadam secara kekal.",
      delDoneNotFoundTpl: "Profil {code} tidak ditemui di awan; data tempatan pada peranti ini telah dibersihkan.",
      delErrCode: "Sila pilih profil yang ingin dipadam daripada senarai.",
      delErrOffline: "Sambungan internet diperlukan untuk pemadaman kekal di awan. Sila semak sambungan anda dan cuba lagi.",
      delErrPerm: "Kebenaran pemadaman awan ditolak. Profil ini mungkin terikat dengan peranti atau sesi lain; anda boleh menghubungi namazbecerisi@gmail.com.",
      delErrGeneric: "Proses pemadaman kekal gagal diselesaikan. Sila cuba lagi sebentar nanti."
    },
    uz: {
      privacyTitle: "Maxfiylik siyosati",
      privacyDesc: "Qanday maʼlumotlar saqlanishi, qanday himoyalanishi va oʻchirish huquqlaringiz bilan tanishing.",
      privacyBtn: "Maxfiylik siyosatini koʻrish",
      delTitle: "Bulut profilim va qaydlarimni butunlay oʻchirish",
      delWarning: "Diqqat: Bu amal faqat mahalliy roʻyxatdan olib tashlash emas. Tanlangan 10 xonali profil va unga bogʻliq BARCHA bulut namoz qaydlari butunlay oʻchiriladi va qayta tiklab boʻlmaydi.",
      delSelectLabel: "Saqlangan profilni tanlang",
      delSelectPlaceholder: "Profilni tanlang…",
      delStartBtn: "Butunlay oʻchirish",
      delConfirmTpl: "\"{profile}\" profilini va unga bogʻliq barcha bulut qaydlarini butunlay oʻchirishga ishonchingiz komilmi?",
      delConfirmYes: "Ha, butunlay oʻchirish",
      delConfirmNo: "Bekor qilish",
      delDeleting: "Bulutdan va qurilmadan butunlay oʻchirilmoqda…",
      delDoneCloudTpl: "{code} profili va bulutdagi {n} ta qayd butunlay oʻchirildi.",
      delDoneNotFoundTpl: "{code} profili bulutda topilmadi; ushbu qurilmadagi mahalliy maʼlumotlar tozalandi.",
      delErrCode: "Iltimos, roʻyxatdan oʻchirmoqchi boʻlgan profilni tanlang.",
      delErrOffline: "Bulutdan butunlay oʻchirish uchun internet aloqasi kerak. Aloqangizni tekshirib qayta urinib koʻring.",
      delErrPerm: "Bulutdan oʻchirish ruxsati rad etildi. Bu profil boshqa qurilma yoki seansga bogʻlangan boʻlishi mumkin; namazbecerisi@gmail.com manziliga yozishingiz mumkin.",
      delErrGeneric: "Butunlay oʻchirish amalini yakunlab boʻlmadi. Iltimos, keyinroq qayta urinib koʻring."
    },
    ps: {
      privacyTitle: "د محرمیت تګلاره",
      privacyDesc: "وګورئ چې کوم معلومات ساتل کېږي، څنګه خوندي کېږي او د پاکولو حقونه مو څه دي.",
      privacyBtn: "د محرمیت تګلاره وګورئ",
      delTitle: "زما د کلاوډ پروفایل او ثبتونه د تل لپاره پاک کړئ",
      delWarning: "پاملرنه: دا عمل یوازې له سیمه‌ییز لېست څخه لرې کول نه دي. ټاکل شوی 10 عددي پروفایل او ورپورې تړلي ټول د کلاوډ د لمانځه ثبتونه د تل لپاره پاکېږي او بېرته نه شي راګرځول کېدای.",
      delSelectLabel: "ثبت شوی پروفایل وټاکئ",
      delSelectPlaceholder: "پروفایل وټاکئ…",
      delStartBtn: "د تل لپاره پاکول",
      delConfirmTpl: "ایا ډاډه یاست چې د «{profile}» پروفایل او ورپورې تړلي ټول د کلاوډ ثبتونه د تل لپاره پاک کړئ؟",
      delConfirmYes: "هو، د تل لپاره یې پاک کړه",
      delConfirmNo: "شاته کېدل",
      delDeleting: "له کلاوډ او آلې څخه د تل لپاره پاکېږي…",
      delDoneCloudTpl: "د {code} پروفایل او په کلاوډ کې {n} ثبتونه د تل لپاره پاک شول.",
      delDoneNotFoundTpl: "د {code} پروفایل په کلاوډ کې ونه موندل شو؛ په دې آله کې سیمه‌ییز معلومات پاک شول.",
      delErrCode: "مهرباني وکړئ له لېست څخه هغه پروفایل وټاکئ چې پاکول یې غواړئ.",
      delErrOffline: "له کلاوډ څخه د دایمي پاکولو لپاره انټرنېټ اړین دی. خپل انټرنېټ وګورئ او بیا هڅه وکړئ.",
      delErrPerm: "د کلاوډ د پاکولو اجازه رد شوه. کېدای شي دا پروفایل بلې آلې یا ناستې پورې تړلی وي؛ تاسو کولی شئ namazbecerisi@gmail.com ته ولیکئ.",
      delErrGeneric: "د دایمي پاکولو عمل بشپړ نه شو. مهرباني وکړئ وروسته بیا هڅه وکړئ."
    },
    sw: {
      privacyTitle: "Sera ya Faragha",
      privacyDesc: "Tazama data inayohifadhiwa, jinsi inavyolindwa, na haki zako za kufuta data.",
      privacyBtn: "Tazama Sera ya Faragha",
      delTitle: "Futa Kabisa Wasifu Wangu wa Wingu na Kumbukumbu",
      delWarning: "Tahadhari: Hatua hii si kuondoa tu kwenye orodha ya kifaa. Wasifu wa tarakimu 10 uliochaguliwa na kumbukumbu ZOTE za swala zilizo kwenye wingu zitafutwa kabisa na haziwezi kurejeshwa.",
      delSelectLabel: "Chagua wasifu uliosajiliwa",
      delSelectPlaceholder: "Chagua wasifu…",
      delStartBtn: "Futa Kabisa",
      delConfirmTpl: "Una uhakika unataka kufuta kabisa wasifu wa \"{profile}\" pamoja na kumbukumbu zote za wingu zilizounganishwa nao?",
      delConfirmYes: "Ndiyo, Futa Kabisa",
      delConfirmNo: "Ghairi",
      delDeleting: "Inafuta kabisa kutoka wingu na kifaa…",
      delDoneCloudTpl: "Wasifu {code} na kumbukumbu {n} za wingu zimefutwa kabisa.",
      delDoneNotFoundTpl: "Wasifu {code} haukupatikana wingu; data ya kifaa hiki imefutwa.",
      delErrCode: "Tafadhali chagua wasifu unaotaka kufuta kutoka kwenye orodha.",
      delErrOffline: "Muunganisho wa intaneti unahitajika ili kufuta kabisa wingu. Angalia muunganisho wako na ujaribu tena.",
      delErrPerm: "Ruhusa ya kufuta wingu imekataliwa. Huenda wasifu huu umeunganishwa na kifaa au kikao kingine; unaweza kuandika kwa namazbecerisi@gmail.com.",
      delErrGeneric: "Hatua ya kufuta kabisa haikukamilika. Tafadhali jaribu tena baadaye."
    },
    el: {
      privacyTitle: "Πολιτική Απορρήτου",
      privacyDesc: "Δείτε ποια δεδομένα αποθηκεύονται, πώς προστατεύονται και τα δικαιώματα διαγραφής σας.",
      privacyBtn: "Προβολή Πολιτικής Απορρήτου",
      delTitle: "Οριστική Διαγραφή Προφίλ & Καταγραφών Cloud",
      delWarning: "Προσοχή: Αυτή η ενέργεια δεν αφαιρεί απλώς το προφίλ από την τοπική λίστα. Το επιλεγμένο 10ψήφιο προφίλ και ΟΛΕΣ οι συνδεδεμένες καταγραφές προσευχών στο cloud διαγράφονται οριστικά και δεν ανακτώνται.",
      delSelectLabel: "Επιλέξτε αποθηκευμένο προφίλ",
      delSelectPlaceholder: "Επιλέξτε προφίλ…",
      delStartBtn: "Οριστική Διαγραφή",
      delConfirmTpl: "Είστε σίγουροι ότι θέλετε να διαγράψετε οριστικά το προφίλ \"{profile}\" και όλες τις συνδεδεμένες καταγραφές του στο cloud;",
      delConfirmYes: "Ναι, Οριστική Διαγραφή",
      delConfirmNo: "Ακύρωση",
      delDeleting: "Οριστική διαγραφή από το cloud και τη συσκευή…",
      delDoneCloudTpl: "Το προφίλ {code} και {n} καταγραφές στο cloud διαγράφηκαν οριστικά.",
      delDoneNotFoundTpl: "Το προφίλ {code} δεν βρέθηκε στο cloud· τα τοπικά δεδομένα σε αυτή τη συσκευή καθαρίστηκαν.",
      delErrCode: "Παρακαλούμε επιλέξτε από τη λίστα το προφίλ που θέλετε να διαγράψετε.",
      delErrOffline: "Απαιτείται σύνδεση στο διαδίκτυο για την οριστική διαγραφή στο cloud. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.",
      delErrPerm: "Απορρίφθηκε η άδεια διαγραφής στο cloud. Αυτό το προφίλ ενδέχεται να ανήκει σε άλλη συσκευή ή συνεδρία· μπορείτε να επικοινωνήσετε στο namazbecerisi@gmail.com.",
      delErrGeneric: "Δεν ήταν δυνατή η ολοκλήρωση της οριστικής διαγραφής. Δοκιμάστε ξανά αργότερα."
    }
  };

  function refreshCloudDeleteProfiles() {
    const sel = el('cloudDeleteProfileSelect');
    if (!sel) return;
    const L = PRIVACY_DELETE_I18N[CURRENT_LANG] || PRIVACY_DELETE_I18N.tr;
    const prevVal = sel.value || '';
    sel.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = L.delSelectPlaceholder;
    sel.appendChild(placeholder);
    if (window.NamazAndroid && typeof window.NamazAndroid.getProfilesJson === 'function') {
      try {
        const res = JSON.parse(window.NamazAndroid.getProfilesJson());
        if (res && res.ok && Array.isArray(res.profiles)) {
          res.profiles.forEach(function (profile) {
            const code = profile && profile.code ? String(profile.code).trim() : '';
            if (/^\d{10}$/.test(code)) {
              const fullName = typeof profile.fullName === 'string' ? profile.fullName.trim() : '';
              const opt = document.createElement('option');
              opt.value = code;
              opt.dataset.profileName = fullName;
              opt.textContent = fullName ? (fullName + ' (' + code + ')') : code;
              sel.appendChild(opt);
            }
          });
        }
      } catch (e) {}
    }
    if (prevVal && Array.from(sel.options).some(function (o) { return o.value === prevVal; })) {
      sel.value = prevVal;
    } else {
      sel.value = '';
    }
  }

  function removeEduRecentCodeLocal(codeRaw) {
    const code = String(codeRaw || '').replace(/\D/g, '').trim();
    if (!/^\d{10}$/.test(code)) return;
    try {
      const list = loadEduRecentCodes().filter(function (entry) { return entry.code !== code; });
      localStorage.setItem(EDU_RECENT_CODES_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function initPrivacyAndAccountSection() {
    const settingsView = el('settingsView');
    if (!settingsView) return;
    const L = PRIVACY_DELETE_I18N[CURRENT_LANG] || PRIVACY_DELETE_I18N.tr;
    const anchorBox = el('feedbackToggleBtn')
      ? el('feedbackToggleBtn').closest('.info-box')
      : el('mezhepInfoBox');

    if (!el('privacyPolicyBox')) {
      const pBox = document.createElement('div');
      pBox.id = 'privacyPolicyBox';
      pBox.className = 'info-box privacy-policy-box';
      const localUrl = ASSET_BASE + 'privacy.html?lang=' + encodeURIComponent(CURRENT_LANG);
      pBox.innerHTML =
        '<span class="setting-label">' + escapeHtml(L.privacyTitle) + '</span>' +
        '<p>' + escapeHtml(L.privacyDesc) + '</p>' +
        '<a id="privacyPolicyLinkBtn" class="btn-secondary privacy-link-btn" href="' + escapeHtml(localUrl) + '">' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
          '</svg>' +
          '<span>' + escapeHtml(L.privacyBtn) + '</span>' +
        '</a>';
      if (anchorBox && anchorBox.parentNode) {
        anchorBox.parentNode.insertBefore(pBox, anchorBox.nextSibling);
      } else {
        settingsView.appendChild(pBox);
      }
    }

    if (!el('cloudDeleteBox')) {
      const dBox = document.createElement('div');
      dBox.id = 'cloudDeleteBox';
      dBox.className = 'info-box cloud-delete-box';
      dBox.innerHTML =
        '<button id="cloudDeleteToggleBtn" class="cloud-delete-toggle-btn" type="button" aria-expanded="false" aria-controls="cloudDeleteBody">' +
          '<span class="cloud-delete-toggle-main">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<polyline points="3 6 5 6 21 6"></polyline>' +
              '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
              '<path d="M10 11v6"></path><path d="M14 11v6"></path>' +
              '<path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>' +
            '</svg>' +
            '<span>' + escapeHtml(L.delTitle) + '</span>' +
          '</span>' +
          '<svg class="feedback-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="6 9 12 15 18 9"></polyline>' +
          '</svg>' +
        '</button>' +
        '<div id="cloudDeleteBody" class="feedback-collapse" aria-hidden="true">' +
          '<div class="feedback-collapse-inner">' +
            '<div class="cloud-delete-warning">' + escapeHtml(L.delWarning) + '</div>' +
            '<div class="form-grid">' +
              '<div class="form-field">' +
                '<label class="form-label" for="cloudDeleteProfileSelect">' + escapeHtml(L.delSelectLabel) + '</label>' +
                '<select id="cloudDeleteProfileSelect" class="form-select"></select>' +
              '</div>' +
            '</div>' +
            '<button id="cloudDeleteStartBtn" class="btn-danger-solid" type="button">' + escapeHtml(L.delStartBtn) + '</button>' +
            '<div id="cloudDeleteConfirmBox" class="cloud-delete-confirm-box hidden" role="alertdialog" aria-live="polite">' +
              '<div id="cloudDeleteConfirmText" class="cloud-delete-confirm-text"></div>' +
              '<div class="cloud-delete-confirm-actions">' +
                '<button id="cloudDeleteConfirmNoBtn" class="btn-secondary" type="button">' + escapeHtml(L.delConfirmNo) + '</button>' +
                '<button id="cloudDeleteConfirmYesBtn" class="btn-danger-solid" type="button">' + escapeHtml(L.delConfirmYes) + '</button>' +
              '</div>' +
            '</div>' +
            '<div id="cloudDeleteError" class="error-toast" aria-live="polite"></div>' +
          '</div>' +
        '</div>' +
        '<div id="cloudDeleteStatus" class="status-toast" aria-live="polite"></div>';
      const pRef = el('privacyPolicyBox');
      if (pRef && pRef.parentNode) {
        pRef.parentNode.insertBefore(dBox, pRef.nextSibling);
      } else {
        settingsView.appendChild(dBox);
      }
    }

    const privacyBtn = el('privacyPolicyLinkBtn');
    if (privacyBtn) {
      privacyBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        const targetUrl = privacyBtn.getAttribute('href') || (ASSET_BASE + 'privacy.html?lang=' + encodeURIComponent(CURRENT_LANG));
        try { persistNavState(true); } catch (e) {}
        try {
          if (typeof window.location !== 'undefined' && typeof window.location.assign === 'function') {
            window.location.assign(targetUrl);
          } else if (typeof window.location !== 'undefined') {
            window.location.href = targetUrl;
          }
        } catch (e) {
          try { window.location.href = targetUrl; } catch (_) {}
        }
      });
    }

    const toggleBtn = el('cloudDeleteToggleBtn');
    const bodyEl = el('cloudDeleteBody');
    const profSel = el('cloudDeleteProfileSelect');
    const startBtn = el('cloudDeleteStartBtn');
    const confirmBox = el('cloudDeleteConfirmBox');
    const confirmText = el('cloudDeleteConfirmText');
    const yesBtn = el('cloudDeleteConfirmYesBtn');
    const noBtn = el('cloudDeleteConfirmNoBtn');
    const errEl = el('cloudDeleteError');
    const statusEl = el('cloudDeleteStatus');
    if (!toggleBtn || !bodyEl || !profSel || !startBtn || !confirmBox || !yesBtn || !noBtn) return;

    refreshCloudDeleteProfiles();

    function getSelectedCloudDeleteProfile() {
      const code = String(profSel.value || '').trim();
      if (!/^\d{10}$/.test(code)) return null;
      const matchedOpt = Array.from(profSel.options || []).find(function (o) { return o.value === code; });
      if (!matchedOpt) return null;
      const fullName = (matchedOpt.dataset && matchedOpt.dataset.profileName)
        ? String(matchedOpt.dataset.profileName).trim()
        : '';
      const displayLabel = fullName ? (fullName + ' (' + code + ')') : code;
      return { code: code, fullName: fullName, displayLabel: displayLabel };
    }

    function setDelOpen(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      bodyEl.classList.toggle('is-open', open);
      bodyEl.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        refreshCloudDeleteProfiles();
      } else {
        confirmBox.classList.add('hidden');
      }
    }

    toggleBtn.addEventListener('click', function () {
      const nextOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
      if (nextOpen && errEl) errEl.textContent = '';
      if (nextOpen && statusEl) statusEl.textContent = '';
      setDelOpen(nextOpen);
    });

    profSel.addEventListener('change', function () {
      confirmBox.classList.add('hidden');
      if (errEl) errEl.textContent = '';
    });

    startBtn.addEventListener('click', function () {
      if (errEl) errEl.textContent = '';
      if (statusEl) statusEl.textContent = '';
      const selected = getSelectedCloudDeleteProfile();
      if (!selected) {
        if (errEl) errEl.textContent = L.delErrCode;
        try { profSel.focus(); } catch (e) {}
        return;
      }
      if (confirmText) {
        confirmText.textContent = fmt(L.delConfirmTpl, {
          profile: selected.displayLabel,
          code: selected.code,
          name: selected.fullName
        });
      }
      confirmBox.classList.remove('hidden');
    });

    noBtn.addEventListener('click', function () {
      confirmBox.classList.add('hidden');
    });

    yesBtn.addEventListener('click', async function () {
      const selected = getSelectedCloudDeleteProfile();
      if (!selected) {
        confirmBox.classList.add('hidden');
        if (errEl) errEl.textContent = L.delErrCode;
        return;
      }
      const code = selected.code;
      if (!window.NamazAndroid || typeof window.NamazAndroid.deleteCloudProfilePermanentlyAsync !== 'function') {
        if (errEl) errEl.textContent = L.delErrOffline;
        confirmBox.classList.add('hidden');
        return;
      }
      if (errEl) errEl.textContent = '';
      if (statusEl) statusEl.textContent = L.delDeleting;
      startBtn.disabled = true;
      yesBtn.disabled = true;
      noBtn.disabled = true;
      profSel.disabled = true;
      try {
        const res = await callAndroidAsync('deleteCloudProfilePermanentlyAsync', [code], null, null);
        if (res && res.ok) {
          removeEduRecentCodeLocal(code);
          if (typeof kayitState !== 'undefined' && kayitState && kayitState.activeUserCode === code) {
            kayitState.activeUserCode = '';
            kayitState.activeUserLabel = '';
            kayitState.report = null;
            kayitState.selectedKey = '';
            const card = el('kayitReportCard');
            if (card) card.classList.add('hidden');
          }
          if (typeof refreshKayitProfilesDropdown === 'function') {
            refreshKayitProfilesDropdown();
          }
          refreshCloudDeleteProfiles();
          profSel.value = '';
          confirmBox.classList.add('hidden');
          setDelOpen(false);
          if (statusEl) {
            statusEl.textContent = res.profileExistedInCloud
              ? fmt(L.delDoneCloudTpl, { code: selected.displayLabel, n: Number(res.deletedRecordsCount || 0) })
              : fmt(L.delDoneNotFoundTpl, { code: selected.displayLabel });
          }
        } else {
          if (typeof console !== 'undefined' && console.error) {
            console.error('[NamazCloudDelete] Permanent delete failed:', res && (res.firebaseCode || res.error), res && (res.firebaseMessage || ''), res);
          }
          if (statusEl) statusEl.textContent = '';
          confirmBox.classList.add('hidden');
          const errCode = res ? res.error : '';
          if (errEl) {
            if (errCode === 'INVALID_CODE_FORMAT') errEl.textContent = L.delErrCode;
            else if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT') errEl.textContent = L.delErrOffline;
            else if (errCode === 'CLOUD_PERMISSION_DENIED') errEl.textContent = L.delErrPerm;
            else errEl.textContent = L.delErrGeneric;
          }
        }
      } catch (e) {
        if (typeof console !== 'undefined' && console.error) {
          console.error('[NamazCloudDelete] Permanent delete exception:', e && e.code, e && e.message, e);
        }
        if (statusEl) statusEl.textContent = '';
        confirmBox.classList.add('hidden');
        if (errEl) errEl.textContent = L.delErrGeneric;
      } finally {
        startBtn.disabled = false;
        yesBtn.disabled = false;
        noBtn.disabled = false;
        profSel.disabled = false;
      }
    });
  }

  function renderLanguageSelector() {
    const langRow = el('langRow');
    if (!langRow) return;
    langRow.innerHTML = '';
    const select = document.createElement('select');
    select.id = 'langSelect';
    select.className = 'form-select';
    select.setAttribute('aria-label', I18N.langSelectAria || 'Language');
    const localizedMap = LOCALIZED_LANG_LABELS[CURRENT_LANG] || {};
    SUPPORTED_LANGUAGES.forEach(function (lang) {
      const opt = document.createElement('option');
      opt.value = lang.code;
      opt.textContent = localizedMap[lang.code] || lang.label;
      if (lang.code === CURRENT_LANG) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () {
      switchLanguageByCode(select.value);
    });
    langRow.appendChild(select);
  }

  function resolveLanguageTargetFile(langCode) {
    const entry = SUPPORTED_LANGUAGES.find(function (l) { return l.code === langCode; });
    if (!entry) return null;
    return IS_ROOT_PAGE ? entry.rootFile : entry.subFile;
  }

  const PREFERRED_LANG_KEY = 'namaz_preferred_lang';
  const NAV_STATE_KEY = 'namaz_nav_state';
  let navStateReady = false;

  function savePreferredLanguageLocal(langCode) {
    const code = String(langCode || '').trim().toLowerCase();
    if (!code) return;
    try {
      localStorage.setItem(PREFERRED_LANG_KEY, code);
    } catch (e) {}
  }

  function buildCurrentNavState() {
    const eduCodeVal = el('eduCodeInput') ? el('eduCodeInput').value.trim() : '';
    return {
      view: appState.currentView || 'homeView',
      prevView: appState.prevView || 'homeView',
      vakit: appState.selectedVakit || '',
      rekat: appState.selectedRekat ? appState.selectedRekat.id : '',
      step: appState.stepIndex || 0,
      drawerOpen: appState.drawerOpen ? '1' : '0',
      abdestTab: appState.abdestTab || 'e',
      sartlarTab: appState.sartlarTab || 'e',
      sartTab: appState.sartTab || 'dis',
      sartlarMainTab: appState.sartlarMainTab || 'abdest',
      kayitVakit: el('kayitVakitSelect') ? el('kayitVakitSelect').value : '',
      kayitTime: el('kayitTimeInput') ? el('kayitTimeInput').value : '',
      regFullName: el('regFullNameInput') ? el('regFullNameInput').value : '',
      regBirthDay: el('regBirthDay') ? el('regBirthDay').value : '',
      regBirthMonth: el('regBirthMonth') ? el('regBirthMonth').value : '',
      regBirthYear: el('regBirthYear') ? el('regBirthYear').value : '',
      eduCode: eduCodeVal,
      eduTab: (typeof eduState !== 'undefined' && eduState.activeTab) ? eduState.activeTab : 'all',
      eduPage: (typeof eduState !== 'undefined' && typeof eduState.pageIndex === 'number') ? eduState.pageIndex : 0,
      vakitSearch: el('vakitSearchInput') ? el('vakitSearchInput').value : '',
      ts: Date.now()
    };
  }

  function persistNavState(force) {
    if (!navStateReady && !force) return null;
    const navState = buildCurrentNavState();
    try {
      sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(navState));
    } catch (e) {}
    return navState;
  }

  function switchLanguageByCode(langCode) {
    const entry = SUPPORTED_LANGUAGES.find(function (l) { return l.code === langCode; });
    if (!entry || entry.code === CURRENT_LANG) return;
    const targetFile = resolveLanguageTargetFile(entry.code);
    if (!targetFile) return;

    savePreferredLanguageLocal(entry.code);
    if (window.NamazAndroid && typeof window.NamazAndroid.setPreferredLanguage === 'function') {
      try {
        window.NamazAndroid.setPreferredLanguage(entry.code);
      } catch (e) {}
    }

    const navState = persistNavState(true);
    try {
      localStorage.setItem(TAKDIM_PENDING_LANG_KEY, entry.code);
    } catch (e) {}
    const params = new URLSearchParams();
    Object.keys(navState).forEach(function (k) {
      const val = navState[k];
      if (val !== '' && val !== null && val !== undefined) {
        params.set(k, String(val));
      }
    });
    params.set('showTakdim', '1');
    const queryStr = params.toString();
    window.location.href = targetFile + (queryStr ? '?' + queryStr : '');
  }

  function restoreNavState() {
    let sessionNav = null;
    try {
      const raw = sessionStorage.getItem(NAV_STATE_KEY);
      if (raw) sessionNav = JSON.parse(raw);
    } catch (e) {}

    let urlNav = null;
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('view')) {
        urlNav = {
          view: urlParams.get('view'),
          prevView: urlParams.get('prevView') || 'homeView',
          vakit: urlParams.get('vakit') || '',
          rekat: urlParams.get('rekat') || '',
          step: parseInt(urlParams.get('step') || '0', 10),
          drawerOpen: urlParams.get('drawerOpen') || '0',
          abdestTab: urlParams.get('abdestTab') || 'e',
          sartlarTab: urlParams.get('sartlarTab') || 'e',
          sartTab: urlParams.get('sartTab') || 'dis',
          sartlarMainTab: urlParams.get('sartlarMainTab') || 'abdest',
          kayitVakit: urlParams.get('kayitVakit') || '',
          kayitTime: urlParams.get('kayitTime') || '',
          regFullName: urlParams.get('regFullName') || '',
          regBirthDay: urlParams.get('regBirthDay') || '',
          regBirthMonth: urlParams.get('regBirthMonth') || '',
          regBirthYear: urlParams.get('regBirthYear') || '',
          eduCode: urlParams.get('eduCode') || '',
          eduTab: urlParams.get('eduTab') || 'all',
          eduPage: parseInt(urlParams.get('eduPage') || '0', 10),
          vakitSearch: urlParams.get('vakitSearch') || '',
          ts: parseInt(urlParams.get('ts') || '0', 10)
        };
      }
    } catch (e) {}

    let nav = null;
    if (urlNav && (!sessionNav || (urlNav.ts || 0) >= (sessionNav.ts || 0))) {
      nav = urlNav;
    } else {
      nav = sessionNav || urlNav;
    }

    if (urlNav) {
      try {
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', window.location.pathname + (window.location.hash || ''));
        }
      } catch (e) {}
    }

    if (!nav || !nav.view) return false;

    if (nav.regFullName && el('regFullNameInput')) el('regFullNameInput').value = nav.regFullName;
    if (nav.regBirthDay && el('regBirthDay')) {
      const bd = String(nav.regBirthDay).trim();
      el('regBirthDay').value = /^\d{1,2}$/.test(bd) ? bd.padStart(2, '0') : bd;
    }
    if (nav.regBirthMonth && el('regBirthMonth')) el('regBirthMonth').value = nav.regBirthMonth;
    if (nav.regBirthYear && el('regBirthYear')) el('regBirthYear').value = nav.regBirthYear;
    if (nav.eduCode && el('eduCodeInput')) el('eduCodeInput').value = nav.eduCode;
    if (nav.vakitSearch && el('vakitSearchInput')) el('vakitSearchInput').value = nav.vakitSearch;

    if (nav.abdestTab === 'e' || nav.abdestTab === 'k') appState.abdestTab = nav.abdestTab;
    if (nav.sartlarMainTab === 'abdest' || nav.sartlarMainTab === 'sartlar' || nav.sartlarMainTab === 'bilgiler') {
      appState.sartlarMainTab = nav.sartlarMainTab;
    }
    if (nav.sartlarTab === 'e' || nav.sartlarTab === 'k') appState.sartlarTab = nav.sartlarTab;
    if (nav.sartTab === 'dis' || nav.sartTab === 'ic') appState.sartTab = nav.sartTab;

    const rekatId = nav.rekat || nav.rekatId;
    if (nav.vakit && VAKITLER[nav.vakit]) {
      appState.selectedVakit = nav.vakit;
      if (rekatId) {
        const rk = VAKITLER[nav.vakit].rekats.find(function (r) { return r.id === rekatId; });
        if (rk) {
          appState.selectedRekat = rk;
          appState.steps = buildPrayerSteps(nav.vakit, rk);
          appState.stepIndex = (typeof nav.step === 'number' && !isNaN(nav.step) && nav.step >= 0 && nav.step < appState.steps.length)
            ? nav.step
            : 0;
          appState.drawerOpen = false;
          renderStepDrawer();
        }
      }
    }

    if (nav.view === 'prayerView' && appState.selectedVakit && appState.selectedRekat) {
      showView('prayerView');
      renderPrayerStep(false);
      if (nav.drawerOpen === '1') toggleDrawer(true);
      return true;
    } else if (nav.view === 'abdestView') {
      showView('abdestView');
      return true;
    } else if (nav.view === 'sartlarView') {
      showView('sartlarView');
      renderSartlarCombined();
      return true;
    } else if (nav.view === 'egitimciView') {
      showView('egitimciView');
      if (typeof eduState !== 'undefined' && eduState.report) {
        eduState.activeTab = nav.eduTab || 'all';
        eduState.pageIndex = (typeof nav.eduPage === 'number' && !isNaN(nav.eduPage) && nav.eduPage >= 0) ? nav.eduPage : 0;
        renderEducatorReport();
      }
      return true;
    } else if (nav.view === 'vakitlerView') {
      showView('vakitlerView');
      if (nav.vakitSearch) runOfflineLocationSearch(nav.vakitSearch);
      return true;
    } else if (nav.view === 'namazKayitView') {
      showView('namazKayitView');
      if (nav.kayitVakit && el('kayitVakitSelect')) {
        const opt = Array.from(el('kayitVakitSelect').options).find(function (o) { return o.value === nav.kayitVakit && !o.disabled; });
        if (opt) el('kayitVakitSelect').value = nav.kayitVakit;
      }
      syncKayitClockInputsToDeviceNow(true);
      return true;
    } else if (nav.view === 'settingsView') {
      appState.prevView = (nav.prevView && nav.prevView !== 'settingsView') ? nav.prevView : 'homeView';
      showView('settingsView');
      appState.prevView = (nav.prevView && nav.prevView !== 'settingsView') ? nav.prevView : 'homeView';
      return true;
    } else if (nav.view === 'rekatView') {
      if (appState.selectedVakit && VAKITLER[appState.selectedVakit]) {
        openVakit(appState.selectedVakit);
      } else {
        showView('homeView');
      }
      return true;
    } else if (nav.view === 'homeView') {
      showView('homeView');
      return true;
    }
    return false;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTimeH23(date, tzId) {
    let hm = new Intl.DateTimeFormat('en-GB', {
      timeZone: tzId,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).format(date);
    if (hm.indexOf('24:') === 0) hm = '00:' + hm.slice(3);
    return hm;
  }

  let cachedCatalog = null;

  function getLocationsCatalog() {
    if (cachedCatalog) return cachedCatalog;
    if (window.NamazAndroid && typeof window.NamazAndroid.getLocationsCatalogJson === 'function') {
      try {
        cachedCatalog = JSON.parse(window.NamazAndroid.getLocationsCatalogJson());
      } catch (e) {}
    }
    return cachedCatalog || { countries: [] };
  }

  function populateSelect(selectEl, items, selectedVal) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    items.forEach(function (item) {
      const opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.label;
      if (item.value === selectedVal) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  let regionNames = null;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      regionNames = new Intl.DisplayNames([LOCALE], { type: 'region' });
    }
  } catch (e) {}

  function getCountryLabel(code, fallbackEn, fallbackTr) {
    if (CURRENT_LANG === 'tr' && fallbackTr) return fallbackTr;
    if (CURRENT_LANG === 'en' && fallbackEn) return fallbackEn;
    if (regionNames && code && /^[A-Z]{2}$/i.test(code)) {
      try {
        const localized = regionNames.of(code.toUpperCase());
        if (localized) return localized;
      } catch (e) {}
    }
    return fallbackEn || fallbackTr || code || '';
  }

  function getSortedCountries(countries) {
    return countries.slice().sort(function (a, b) {
      if (a.code === 'TR') return -1;
      if (b.code === 'TR') return 1;
      if (a.code === 'CY') return -1;
      if (b.code === 'CY') return 1;
      const la = getCountryLabel(a.code, a.nameEn, a.nameTr);
      const lb = getCountryLabel(b.code, b.nameEn, b.nameTr);
      return la.localeCompare(lb, LOCALE);
    });
  }

  const METHOD_SHORT = I18N.methodShort || {};
  const METHOD_FULL = I18N.methodFull || {};
  const DEFAULT_METHOD_IDS = ['DIYANET', 'MWL', 'ISNA', 'UMM_AL_QURA', 'EGYPTIAN', 'KARACHI', 'SINGAPORE', 'DUBAI', 'KUWAIT', 'QATAR', 'TEHRAN'];

  function initMethodSelector() {
    const methodSel = el('vakitMethodSelect');
    if (!methodSel) return;
    let mode = 'DIYANET';
    let methods = DEFAULT_METHOD_IDS.map(function (id) { return { id: id }; });
    if (window.NamazAndroid && typeof window.NamazAndroid.getCalcMethodsJson === 'function') {
      try {
        const data = JSON.parse(window.NamazAndroid.getCalcMethodsJson());
        if (data && data.mode) mode = data.mode;
        if (data && Array.isArray(data.methods) && data.methods.length) methods = data.methods;
      } catch (e) {}
    }
    const items = methods.map(function (m) {
      return { value: m.id, label: METHOD_FULL[m.id] || m.labelEn || m.labelTr || m.id };
    }).concat([{ value: 'AUTO', label: METHOD_FULL.AUTO || 'AUTO' }]);
    methodSel.disabled = false;
    populateSelect(methodSel, items, mode || 'DIYANET');
  }

  function onCalcMethodChanged(mode) {
    if (!window.NamazAndroid || typeof window.NamazAndroid.setCalcMethodMode !== 'function') return;
    try {
      const res = JSON.parse(window.NamazAndroid.setCalcMethodMode(mode));
      if (res && res.ok) {
        renderVakitTimesResult(res.location, res.times);
      }
    } catch (e) {}
  }

  const GPS_LOCATION_I18N = {
    tr: {
      btn: 'Konumumu Bul',
      searching: 'Konum aranıyor...',
      foundTpl: 'Konum bulundu: {prov} / {dist}',
      denied: 'Konum izni reddedildi. Şehir ve ilçeyi manuel seçebilirsiniz.',
      servicesOff: 'Konum servisi (GPS) kapalı. Açabilir veya manuel seçim yapabilirsiniz.',
      unavailable: 'Konum alınamadı. Tekrar deneyebilir veya manuel seçim yapabilirsiniz.'
    },
    en: {
      btn: 'Find My Location',
      searching: 'Finding your location...',
      foundTpl: 'Location found: {prov} / {dist}',
      denied: 'Location permission denied. You can select your city manually.',
      servicesOff: 'Location services (GPS) are off. Turn them on or select manually.',
      unavailable: 'Could not get location. Please try again or select manually.'
    },
    ru: {
      btn: 'Определить местоположение',
      searching: 'Определение местоположения...',
      foundTpl: 'Местоположение найдено: {prov} / {dist}',
      denied: 'Доступ к геолокации запрещён. Вы можете выбрать город вручную.',
      servicesOff: 'Служба геолокации (GPS) отключена. Включите её или выберите вручную.',
      unavailable: 'Не удалось определить местоположение. Попробуйте снова или выберите вручную.'
    },
    ar: {
      btn: 'تحديد موقعي',
      searching: 'جارٍ تحديد الموقع...',
      foundTpl: 'تم تحديد الموقع: {prov} / {dist}',
      denied: 'تم رفض إذن الموقع. يمكنك اختيار المدينة يدوياً.',
      servicesOff: 'خدمة الموقع (GPS) متوقفة. يمكنك تفعيلها أو الاختيار يدوياً.',
      unavailable: 'تعذّر تحديد الموقع. يرجى المحاولة مرة أخرى أو الاختيار يدوياً.'
    },
    de: {
      btn: 'Meinen Standort finden',
      searching: 'Standort wird ermittelt...',
      foundTpl: 'Standort gefunden: {prov} / {dist}',
      denied: 'Standortberechtigung verweigert. Sie können die Stadt manuell auswählen.',
      servicesOff: 'Standortdienste (GPS) sind deaktiviert. Aktivieren Sie sie oder wählen Sie manuell.',
      unavailable: 'Standort konnte nicht ermittelt werden. Bitte erneut versuchen oder manuell wählen.'
    },
    fr: {
      btn: 'Trouver ma position',
      searching: 'Recherche de votre position...',
      foundTpl: 'Position trouvée : {prov} / {dist}',
      denied: 'Autorisation de localisation refusée. Vous pouvez choisir la ville manuellement.',
      servicesOff: 'La localisation (GPS) est désactivée. Activez-la ou choisissez manuellement.',
      unavailable: 'Impossible d\'obtenir la position. Réessayez ou choisissez manuellement.'
    },
    es: {
      btn: 'Encontrar mi ubicación',
      searching: 'Buscando ubicación...',
      foundTpl: 'Ubicación encontrada: {prov} / {dist}',
      denied: 'Permiso de ubicación denegado. Puede elegir la ciudad manualmente.',
      servicesOff: 'El servicio de ubicación (GPS) está desactivado. Actívelo o elija manualmente.',
      unavailable: 'No se pudo obtener la ubicación. Inténtelo de nuevo o elija manualmente.'
    },
    pt: {
      btn: 'Encontrar minha localização',
      searching: 'Buscando localização...',
      foundTpl: 'Localização encontrada: {prov} / {dist}',
      denied: 'Permissão de localização negada. Você pode escolher a cidade manualmente.',
      servicesOff: 'O serviço de localização (GPS) está desativado. Ative-o ou escolha manualmente.',
      unavailable: 'Não foi possível obter a localização. Tente novamente ou escolha manualmente.'
    },
    zh: {
      btn: '定位我的位置',
      searching: '正在获取位置...',
      foundTpl: '已找到位置：{prov} / {dist}',
      denied: '位置权限被拒绝。您可以手动选择城市。',
      servicesOff: '定位服务 (GPS) 已关闭。请开启或手动选择城市。',
      unavailable: '无法获取位置。请重试或手动选择城市。'
    },
    ku: {
      btn: 'Cihê Min Bibîne',
      searching: 'Cih tê gerandin...',
      foundTpl: 'Cih hat dîtin: {prov} / {dist}',
      denied: 'Destûra cihê hat redkirin. Hûn dikarin bajar bi destan hilbijêrin.',
      servicesOff: 'Xizmeta cihê (GPS) girtî ye. Vekin an jî bi destan hilbijêrin.',
      unavailable: 'Cih nehat wergirtin. Dîsa biceribînin an bi destan hilbijêrin.'
    },
    hi: {
      btn: 'मेरा स्थान खोजें',
      searching: 'स्थान खोजा जा रहा है...',
      foundTpl: 'स्थान मिला: {prov} / {dist}',
      denied: 'स्थान अनुमति अस्वीकृत। आप शहर मैन्युअल रूप से चुन सकते हैं।',
      servicesOff: 'लोकेशन सेवा (GPS) बंद है। इसे चालू करें या मैन्युअल रूप से चुनें।',
      unavailable: 'स्थान प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें या मैन्युअल चुनें।'
    },
    ur: {
      btn: 'میرا مقام تلاش کریں',
      searching: 'مقام تلاش کیا جا رہا ہے...',
      foundTpl: 'مقام مل گیا: {prov} / {dist}',
      denied: 'مقام کی اجازت مسترد کر دی گئی۔ آپ شہر دستی طور پر منتخب کر سکتے ہیں۔',
      servicesOff: 'لوکیشن سروس (GPS) بند ہے۔ اسے آن کریں یا دستی انتخاب کریں۔',
      unavailable: 'مقام حاصل نہیں ہو سکا۔ دوبارہ کوشش کریں یا دستی انتخاب کریں۔'
    },
    bn: {
      btn: 'আমার অবস্থান খুঁজুন',
      searching: 'অবস্থান খোঁজা হচ্ছে...',
      foundTpl: 'অবস্থান পাওয়া গেছে: {prov} / {dist}',
      denied: 'অবস্থানের অনুমতি প্রত্যাখ্যাত হয়েছে। আপনি নিজে শহর নির্বাচন করতে পারেন।',
      servicesOff: 'লোকেশন সার্ভিস (GPS) বন্ধ আছে। চালু করুন অথবা নিজে নির্বাচন করুন।',
      unavailable: 'অবস্থান পাওয়া যায়নি। আবার চেষ্টা করুন অথবা নিজে নির্বাচন করুন।'
    },
    id: {
      btn: 'Temukan Lokasi Saya',
      searching: 'Mencari lokasi Anda...',
      foundTpl: 'Lokasi ditemukan: {prov} / {dist}',
      denied: 'Izin lokasi ditolak. Anda dapat memilih kota secara manual.',
      servicesOff: 'Layanan lokasi (GPS) mati. Aktifkan atau pilih kota secara manual.',
      unavailable: 'Gagal mendapatkan lokasi. Coba lagi atau pilih secara manual.'
    },
    ko: {
      btn: '내 위치 찾기',
      searching: '위치를 찾는 중...',
      foundTpl: '위치 확인됨: {prov} / {dist}',
      denied: '위치 권한이 거부되었습니다. 도시를 수동으로 선택할 수 있습니다.',
      servicesOff: '위치 서비스(GPS)가 꺼져 있습니다. 켜거나 수동으로 선택해 주세요.',
      unavailable: '위치를 가져올 수 없습니다. 다시 시도하거나 수동으로 선택해 주세요.'
    },
    sq: {
      btn: "Gjej Vendndodhjen Time",
      searching: "Duke kërkuar vendndodhjen...",
      foundTpl: "Vendndodhja u gjet: {prov} / {dist}",
      denied: "Leja e vendndodhjes u refuzua. Qytetin dhe rrethin mund t'i zgjidhni manualisht.",
      servicesOff: "Shërbimi i vendndodhjes (GPS) është i fikur. Mund ta ndizni ose të zgjidhni manualisht.",
      unavailable: "Vendndodhja nuk u mor dot. Mund të provoni përsëri ose të zgjidhni manualisht."
    },
    az: {
      btn: "Məkanımı Tap",
      searching: "Məkan axtarılır...",
      foundTpl: "Məkan tapıldı: {prov} / {dist}",
      denied: "Məkan icazəsi rədd edildi. Şəhər və rayonu əllə seçə bilərsiniz.",
      servicesOff: "Məkan xidməti (GPS) bağlıdır. Onu aça və ya əllə seçim edə bilərsiniz.",
      unavailable: "Məkan əldə edilə bilmədi. Yenidən cəhd edə və ya əllə seçim edə bilərsiniz."
    },
    bg: {
      btn: "Намери местоположението ми",
      searching: "Търсене на местоположение...",
      foundTpl: "Местоположението е намерено: {prov} / {dist}",
      denied: "Разрешението за местоположение е отказано. Можете да изберете областта и града ръчно.",
      servicesOff: "Услугата за местоположение (GPS) е изключена. Можете да я включите или да изберете ръчно.",
      unavailable: "Местоположението не можа да бъде определено. Можете да опитате отново или да изберете ръчно."
    },
    fa: {
      btn: "یافتن موقعیت من",
      searching: "در حال یافتن موقعیت...",
      foundTpl: "موقعیت یافت شد: {prov} / {dist}",
      denied: "مجوز دسترسی به موقعیت مکانی رد شد. می‌توانید شهر را به‌صورت دستی انتخاب کنید.",
      servicesOff: "سرویس موقعیت مکانی (GPS) خاموش است. می‌توانید آن را روشن کنید یا به‌صورت دستی انتخاب نمایید.",
      unavailable: "دریافت موقعیت مکانی ممکن نشد. می‌توانید دوباره تلاش کنید یا به‌صورت دستی انتخاب نمایید."
    },
    fil: {
      btn: "Hanapin ang Aking Lokasyon",
      searching: "Hinahanap ang lokasyon...",
      foundTpl: "Nahanap ang lokasyon: {prov} / {dist}",
      denied: "Tinanggihan ang pahintulot sa lokasyon. Maaari mong piliin nang manu-mano ang lalawigan at lungsod.",
      servicesOff: "Naka-off ang serbisyo ng lokasyon (GPS). Maaari mo itong i-on o pumili nang manu-mano.",
      unavailable: "Hindi makuha ang lokasyon. Maaari kang sumubok muli o pumili nang manu-mano."
    },
    hr: {
      btn: "Pronađi moju lokaciju",
      searching: "Traženje lokacije...",
      foundTpl: "Lokacija pronađena: {prov} / {dist}",
      denied: "Dopuštenje za lokaciju je odbijeno. Grad i općinu možete odabrati ručno.",
      servicesOff: "Usluga lokacije (GPS) je isključena. Možete je uključiti ili odabrati ručno.",
      unavailable: "Nije moguće dohvatiti lokaciju. Možete pokušati ponovno ili odabrati ručno."
    },
    he: {
      btn: "אתר את מיקומי",
      searching: "מאתר מיקום...",
      foundTpl: "המיקום נמצא: {prov} / {dist}",
      denied: "הרשאת המיקום נדחתה. ניתן לבחור עיר ואזור באופן ידני.",
      servicesOff: "שירותי המיקום (GPS) כבויים. ניתן להפעיל אותם או לבחור ידנית.",
      unavailable: "לא ניתן לקבל את המיקום. ניתן לנסות שוב או לבחור ידנית."
    },
    it: {
      btn: "Trova la mia Posizione",
      searching: "Ricerca posizione...",
      foundTpl: "Posizione trovata: {prov} / {dist}",
      denied: "Autorizzazione alla posizione negata. Puoi scegliere manualmente città e comune.",
      servicesOff: "Il servizio di localizzazione (GPS) è disattivato. Puoi attivarlo o selezionare la posizione manualmente.",
      unavailable: "Impossibile ottenere la posizione. Puoi riprovare o selezionarla manualmente."
    },
    ja: {
      btn: "現在地を取得",
      searching: "現在地を検索しています...",
      foundTpl: "現在地を取得しました: {prov} / {dist}",
      denied: "位置情報の許可が拒否されました。地域を手動で選択できます。",
      servicesOff: "位置情報サービス（GPS）がオフになっています。オンにするか、手動で選択してください。",
      unavailable: "現在地を取得できませんでした。再試行するか、手動で選択してください。"
    },
    ky: {
      btn: "Жайгашкан жеримди табуу",
      searching: "Жайгашкан жер изделүүдө...",
      foundTpl: "Жайгашкан жер табылды: {prov} / {dist}",
      denied: "Жайгашкан жерге уруксат четке кагылды. Шаарды жана районду кол менен тандай аласыз.",
      servicesOff: "Жайгашкан жер кызматы (GPS) өчүрүлгөн. Күйгүзсөңүз же кол менен тандасаңыз болот.",
      unavailable: "Жайгашкан жер алынган жок. Кайра аракет кылып же кол менен тандай аласыз."
    },
    ms: {
      btn: "Cari Lokasi Saya",
      searching: "Sedang mencari lokasi...",
      foundTpl: "Lokasi ditemui: {prov} / {dist}",
      denied: "Kebenaran lokasi ditolak. Anda boleh memilih negeri dan bandar secara manual.",
      servicesOff: "Perkhidmatan lokasi (GPS) dimatikan. Anda boleh mengaktifkannya atau memilih secara manual.",
      unavailable: "Lokasi tidak dapat diperoleh. Anda boleh cuba lagi atau memilih secara manual."
    },
    uz: {
      btn: "Joylashuvimni topish",
      searching: "Joylashuv qidirilmoqda...",
      foundTpl: "Joylashuv topildi: {prov} / {dist}",
      denied: "Joylashuv ruxsati rad etildi. Shahar va tumanni qoʻlda tanlashingiz mumkin.",
      servicesOff: "Joylashuv xizmati (GPS) oʻchiq. Uni yoqishingiz yoki qoʻlda tanlashingiz mumkin.",
      unavailable: "Joylashuvni aniqlab boʻlmadi. Qayta urinib koʻrishingiz yoki qoʻlda tanlashingiz mumkin."
    },
    ps: {
      btn: "زما موقعیت ومومئ",
      searching: "موقعیت پلټل کېږي...",
      foundTpl: "موقعیت وموندل شو: {prov} / {dist}",
      denied: "د موقعیت اجازه رد شوه. تاسو کولی شئ ښار او ولسوالي په لاسي ډول وټاکئ.",
      servicesOff: "د موقعیت خدمت (GPS) بند دی. تاسو کولی شئ فعال یې کړئ یا په لاسي ډول انتخاب وکړئ.",
      unavailable: "موقعیت ترلاسه نه شو. تاسو کولی شئ بیا هڅه وکړئ یا په لاسي ډول انتخاب وکړئ."
    },
    sw: {
      btn: "Tafuta Eneo Langu",
      searching: "Inatafuta eneo...",
      foundTpl: "Eneo limepatikana: {prov} / {dist}",
      denied: "Ruhusa ya eneo imekataliwa. Unaweza kuchagua mkoa na wilaya mwenyewe.",
      servicesOff: "Huduma ya eneo (GPS) imezimwa. Unaweza kuiwasha au kuchagua mwenyewe.",
      unavailable: "Eneo halikupatikana. Unaweza kujaribu tena au kuchagua mwenyewe."
    },
    el: {
      btn: "Εύρεση Τοποθεσίας",
      searching: "Αναζήτηση τοποθεσίας...",
      foundTpl: "Βρέθηκε τοποθεσία: {prov} / {dist}",
      denied: "Απορρίφθηκε η άδεια τοποθεσίας. Μπορείτε να επιλέξετε πόλη και περιοχή χειροκίνητα.",
      servicesOff: "Η υπηρεσία τοποθεσίας (GPS) είναι απενεργοποιημένη. Ενεργοποιήστε την ή επιλέξτε χειροκίνητα.",
      unavailable: "Δεν ήταν δυνατή η λήψη τοποθεσίας. Δοκιμάστε ξανά ή επιλέξτε χειροκίνητα."
    }
  };

  function ensureVakitGpsControlDom() {
    if (el('vakitGpsWrap')) return;
    const vakitlerView = el('vakitlerView');
    if (!vakitlerView) return;
    const searchWrap = vakitlerView.querySelector('.vakit-search-wrap');
    if (!searchWrap || !searchWrap.parentNode) return;
    const G = GPS_LOCATION_I18N[CURRENT_LANG] || GPS_LOCATION_I18N.tr;
    const wrap = document.createElement('div');
    wrap.id = 'vakitGpsWrap';
    wrap.className = 'vakit-gps-wrap';
    wrap.innerHTML =
      '<button id="vakitGpsBtn" class="vakit-gps-btn" type="button">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="3"></circle>' +
          '<circle cx="12" cy="12" r="7"></circle>' +
          '<line x1="12" y1="2" x2="12" y2="5"></line>' +
          '<line x1="12" y1="19" x2="12" y2="22"></line>' +
          '<line x1="2" y1="12" x2="5" y2="12"></line>' +
          '<line x1="19" y1="12" x2="22" y2="12"></line>' +
        '</svg>' +
        '<span id="vakitGpsBtnLabel">' + escapeHtml(G.btn) + '</span>' +
      '</button>' +
      '<div id="vakitGpsStatus" class="vakit-gps-status" aria-live="polite"></div>';
    searchWrap.parentNode.insertBefore(wrap, searchWrap);
    const gpsBtn = el('vakitGpsBtn');
    if (gpsBtn) {
      gpsBtn.addEventListener('click', detectCurrentLocationByGps);
    }
  }

  let __gpsDetectInFlight = false;

  async function detectCurrentLocationByGps() {
    if (__gpsDetectInFlight) return;
    const G = GPS_LOCATION_I18N[CURRENT_LANG] || GPS_LOCATION_I18N.tr;
    const btn = el('vakitGpsBtn');
    const statusEl = el('vakitGpsStatus');
    const setStatus = function (msg, kind) {
      if (!statusEl) return;
      statusEl.textContent = msg || '';
      statusEl.classList.toggle('is-error', kind === 'error');
      statusEl.classList.toggle('is-success', kind === 'success');
    };

    if (!window.NamazAndroid || typeof window.NamazAndroid.detectCurrentLocationAsync !== 'function') {
      setStatus(G.unavailable, 'error');
      return;
    }

    __gpsDetectInFlight = true;
    if (btn) btn.disabled = true;
    setStatus(G.searching, '');

    try {
      const res = await callAndroidAsync('detectCurrentLocationAsync', [], null, []);
      if (res && res.ok && res.location && res.times) {
        const loc = res.location;
        const catalog = getLocationsCatalog();
        const countries = getSortedCountries(catalog.countries || []);
        const countryObj = countries.find(function (c) { return c.code === loc.countryCode; });
        if (countryObj) {
          const provinces = countryObj.provinces || [];
          const provinceObj = provinces.find(function (p) { return p.name === loc.province; }) || provinces[0];
          const districts = (provinceObj && provinceObj.districts) ? provinceObj.districts : [];
          populateSelect(
            el('vakitCountrySelect'),
            countries.map(function (c) { return { value: c.code, label: getCountryLabel(c.code, c.nameEn, c.nameTr) }; }),
            countryObj.code
          );
          populateSelect(
            el('vakitProvinceSelect'),
            provinces.map(function (p) { return { value: p.name, label: p.name }; }),
            provinceObj ? provinceObj.name : ''
          );
          populateSelect(
            el('vakitDistrictSelect'),
            districts.map(function (d) { return { value: d.name, label: d.name }; }),
            loc.district
          );
        }
        try { localStorage.setItem(LOCATION_CONFIGURED_KEY, '1'); } catch (e) {}
        renderVakitTimesResult(loc, res.times);
        renderHomeState();
        const searchStatusEl = el('vakitSearchStatus');
        const searchResultsEl = el('vakitSearchResults');
        if (searchStatusEl) searchStatusEl.textContent = '';
        if (searchResultsEl) searchResultsEl.classList.add('hidden');
        setStatus(fmt(G.foundTpl, { prov: loc.province || '', dist: loc.district || '' }), 'success');
      } else {
        const errCode = res && res.error ? String(res.error) : '';
        if (errCode === 'PERMISSION_DENIED') {
          setStatus(G.denied, 'error');
        } else if (errCode === 'LOCATION_SERVICES_OFF') {
          setStatus(G.servicesOff, 'error');
        } else {
          setStatus(G.unavailable, 'error');
        }
      }
    } catch (e) {
      setStatus(G.unavailable, 'error');
    } finally {
      __gpsDetectInFlight = false;
      if (btn) btn.disabled = false;
    }
  }

  const VAKIT_TABS_I18N = {
    tr: {
      tabLocation: 'Konum\nSeçimi',
      tabCalendar: 'Vakit\nBildirimi',
      tabCompass: 'Kıble\nPusulası',
      tabAlarm: 'Namaz\nAlarmı',
      backToday: 'Bugüne Dön',
      prevDay: 'Önceki gün',
      nextDay: 'Sonraki gün',
      qiblaAngle: 'Kıble Açısı',
      aligned: 'Kıbleye hizalandı',
      turnRightTpl: 'Sağa dönün · {deg}°',
      turnLeftTpl: 'Sola dönün · {deg}°',
      waitingSensor: 'Pusula sensörü bekleniyor...',
      noSensorTpl: 'Pusula sensörü kullanılamıyor. Kıble açısı: {deg}°',
      enableCompass: 'Pusulayı Etkinleştir',
      holdFlat: 'En doğru sonuç için telefonu yere paralel (düz/yatay) tutun ve metal nesnelerden uzaklaştırın.',
      tiltWarn: 'Lütfen telefonu yere paralel (yatay/düz) tutun.',
      north: 'K', east: 'D', south: 'G', west: 'B'
    },
    en: {
      tabLocation: 'Location\nSelection',
      tabCalendar: 'Prayer\nAlerts',
      tabCompass: 'Qibla\nCompass',
      tabAlarm: 'Prayer\nAlarm',
      backToday: 'Back to Today',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      qiblaAngle: 'Qibla Angle',
      aligned: 'Aligned with Qibla',
      turnRightTpl: 'Turn right · {deg}°',
      turnLeftTpl: 'Turn left · {deg}°',
      waitingSensor: 'Waiting for compass sensor...',
      noSensorTpl: 'Compass sensor unavailable. Qibla angle: {deg}°',
      enableCompass: 'Enable Compass',
      holdFlat: 'For best accuracy, hold your phone flat (parallel to the ground) away from metal objects.',
      tiltWarn: 'Please hold your phone flat and level.',
      north: 'N', east: 'E', south: 'S', west: 'W'
    },
    ru: {
      tabLocation: 'Выбор\nместа',
      tabCalendar: 'Сигнал\nвремён',
      tabCompass: 'Компас\nКиблы',
      tabAlarm: 'Будильник\nнамаза',
      backToday: 'К сегодняшнему дню',
      prevDay: 'Предыдущий день',
      nextDay: 'Следующий день',
      qiblaAngle: 'Угол Киблы',
      aligned: 'Направлено на Киблу',
      turnRightTpl: 'Поверните вправо · {deg}°',
      turnLeftTpl: 'Поверните влево · {deg}°',
      waitingSensor: 'Ожидание датчика компаса...',
      noSensorTpl: 'Датчик компаса недоступен. Угол Киблы: {deg}°',
      enableCompass: 'Включить компас',
      holdFlat: 'Для точного измерения держите телефон ровно (горизонтально) вдали от металла.',
      tiltWarn: 'Держите телефон ровно в горизонтальном положении.',
      north: 'С', east: 'В', south: 'Ю', west: 'З'
    },
    ar: {
      tabLocation: 'اختيار\nالموقع',
      tabCalendar: 'تنبيهات\nالأوقات',
      tabCompass: 'بوصلة\nالقبلة',
      tabAlarm: 'منبه\nالصلاة',
      backToday: 'العودة لليوم',
      prevDay: 'اليوم السابق',
      nextDay: 'اليوم التالي',
      qiblaAngle: 'زاوية القبلة',
      aligned: 'متجه نحو القبلة',
      turnRightTpl: 'أدر لليمين · {deg}°',
      turnLeftTpl: 'أدر لليسار · {deg}°',
      waitingSensor: 'جارٍ انتظار مستشعر البوصلة...',
      noSensorTpl: 'مستشعر البوصلة غير متوفر. زاوية القبلة: {deg}°',
      enableCompass: 'تفعيل البوصلة',
      holdFlat: 'لأفضل دقة، ضع الهاتف بشكل مسطح (موازٍ للأرض) وبعيداً عن المعادن.',
      tiltWarn: 'يرجى إمساك الهاتف بشكل أفقي ومسطح.',
      north: 'ش', east: 'ق', south: 'ج', west: 'غ'
    },
    de: {
      tabLocation: 'Standort\nAuswahl',
      tabCalendar: 'Zeit-\nHinweise',
      tabCompass: 'Qibla\nKompass',
      tabAlarm: 'Gebets-\nwecker',
      backToday: 'Zurück zu heute',
      prevDay: 'Vorheriger Tag',
      nextDay: 'Nächster Tag',
      qiblaAngle: 'Qibla-Winkel',
      aligned: 'Auf die Qibla ausgerichtet',
      turnRightTpl: 'Nach rechts drehen · {deg}°',
      turnLeftTpl: 'Nach links drehen · {deg}°',
      waitingSensor: 'Warte auf Kompasssensor...',
      noSensorTpl: 'Kompasssensor nicht verfügbar. Qibla-Winkel: {deg}°',
      enableCompass: 'Kompass aktivieren',
      holdFlat: 'Für höchste Genauigkeit das Telefon flach (waagerecht) und fern von Metall halten.',
      tiltWarn: 'Bitte halten Sie das Telefon flach und waagerecht.',
      north: 'N', east: 'O', south: 'S', west: 'W'
    },
    fr: {
      tabLocation: 'Choix du\nLieu',
      tabCalendar: 'Alertes\nHoraires',
      tabCompass: 'Boussole\nQibla',
      tabAlarm: 'Alarme\nPrière',
      backToday: 'Revenir à aujourd\'hui',
      prevDay: 'Jour précédent',
      nextDay: 'Jour suivant',
      qiblaAngle: 'Angle de la Qibla',
      aligned: 'Aligné sur la Qibla',
      turnRightTpl: 'Tournez à droite · {deg}°',
      turnLeftTpl: 'Tournez à gauche · {deg}°',
      waitingSensor: 'En attente du capteur de boussole...',
      noSensorTpl: 'Capteur de boussole indisponible. Angle Qibla : {deg}°',
      enableCompass: 'Activer la boussole',
      holdFlat: 'Pour une précision optimale, tenez le téléphone à plat (parallèle au sol) loin du métal.',
      tiltWarn: 'Veuillez tenir le téléphone bien à plat.',
      north: 'N', east: 'E', south: 'S', west: 'O'
    },
    es: {
      tabLocation: 'Elegir\nLugar',
      tabCalendar: 'Avisos de\nHorario',
      tabCompass: 'Brújula\nQibla',
      tabAlarm: 'Alarma\nOración',
      backToday: 'Volver a hoy',
      prevDay: 'Día anterior',
      nextDay: 'Día siguiente',
      qiblaAngle: 'Ángulo de la Qibla',
      aligned: 'Alineado con la Qibla',
      turnRightTpl: 'Gire a la derecha · {deg}°',
      turnLeftTpl: 'Gire a la izquierda · {deg}°',
      waitingSensor: 'Esperando sensor de brújula...',
      noSensorTpl: 'Sensor de brújula no disponible. Ángulo Qibla: {deg}°',
      enableCompass: 'Activar brújula',
      holdFlat: 'Para mayor precisión, mantenga el teléfono plano (paralelo al suelo) lejos de metales.',
      tiltWarn: 'Por favor, mantenga el teléfono plano y horizontal.',
      north: 'N', east: 'E', south: 'S', west: 'O'
    },
    pt: {
      tabLocation: 'Escolher\nLocal',
      tabCalendar: 'Alertas de\nHorário',
      tabCompass: 'Bússola\nQibla',
      tabAlarm: 'Alarme\nOração',
      backToday: 'Voltar para hoje',
      prevDay: 'Dia anterior',
      nextDay: 'Próximo dia',
      qiblaAngle: 'Ângulo da Qibla',
      aligned: 'Alinhado com a Qibla',
      turnRightTpl: 'Vire à direita · {deg}°',
      turnLeftTpl: 'Vire à esquerda · {deg}°',
      waitingSensor: 'Aguardando sensor da bússola...',
      noSensorTpl: 'Sensor de bússola indisponível. Ângulo Qibla: {deg}°',
      enableCompass: 'Ativar bússola',
      holdFlat: 'Para maior precisão, segure o telefone na horizontal (paralelo ao chão) longe de metais.',
      tiltWarn: 'Por favor, mantenha o telefone plano na horizontal.',
      north: 'N', east: 'L', south: 'S', west: 'O'
    },
    zh: {
      tabLocation: '位置\n选择',
      tabCalendar: '礼拜\n提醒',
      tabCompass: '朝向\n指南针',
      tabAlarm: '礼拜\n闹钟',
      backToday: '返回今天',
      prevDay: '前一天',
      nextDay: '后一天',
      qiblaAngle: '朝向角度',
      aligned: '已对准朝向',
      turnRightTpl: '向右转 · {deg}°',
      turnLeftTpl: '向左转 · {deg}°',
      waitingSensor: '正在等待指南针传感器...',
      noSensorTpl: '指南针传感器不可用。朝向角度：{deg}°',
      enableCompass: '启用指南针',
      holdFlat: '为获得最准确结果，请将手机水平放平并远离金属物品。',
      tiltWarn: '请保持手机水平放平。',
      north: '北', east: '东', south: '南', west: '西'
    },
    ku: {
      tabLocation: 'Cih\nHilbijêre',
      tabCalendar: 'Agahiya\nDeman',
      tabCompass: 'Pûsulaya\nQibleyê',
      tabAlarm: 'Alarma\nNimêjê',
      backToday: 'Vegere Îro',
      prevDay: 'Roja berê',
      nextDay: 'Roja din',
      qiblaAngle: 'Goşeya Qibleyê',
      aligned: 'Ber bi Qibleyê ye',
      turnRightTpl: 'Bizivire rastê · {deg}°',
      turnLeftTpl: 'Bizivire çepê · {deg}°',
      waitingSensor: 'Li benda sensora qiblenameyê ye...',
      noSensorTpl: 'Sensora qiblenameyê tune ye. Goşeya Qibleyê: {deg}°',
      enableCompass: 'Qiblenameyê Çalak Bike',
      holdFlat: 'Ji bo encama herî rast, telefonê bi awayekî rast û paralelî erdê bigirin.',
      tiltWarn: 'Ji kerema xwe telefonê rast û paralelî erdê bigirin.',
      north: 'B', east: 'R', south: 'Baş', west: 'Ro'
    },
    hi: {
      tabLocation: 'स्थान\nचयन',
      tabCalendar: 'समय\nसूचना',
      tabCompass: 'क़िबला\nकंपास',
      tabAlarm: 'नमाज़\nअलार्म',
      backToday: 'आज पर लौटें',
      prevDay: 'पिछला दिन',
      nextDay: 'अगला दिन',
      qiblaAngle: 'क़िबला कोण',
      aligned: 'क़िबला की दिशा में',
      turnRightTpl: 'दाएँ मुड़ें · {deg}°',
      turnLeftTpl: 'बाएँ मुड़ें · {deg}°',
      waitingSensor: 'कंपास सेंसर की प्रतीक्षा है...',
      noSensorTpl: 'कंपास सेंसर उपलब्ध नहीं है। क़िबला कोण: {deg}°',
      enableCompass: 'कंपास चालू करें',
      holdFlat: 'सटीक दिशा के लिए फोन को ज़मीन के समानांतर (समतल) रखें और धातु से दूर रखें।',
      tiltWarn: 'कृपया फोन को समतल (क्षैतिज) रखें।',
      north: 'उ', east: 'पू', south: 'द', west: 'प'
    },
    ur: {
      tabLocation: 'مقام کا\nانتخاب',
      tabCalendar: 'اوقات کی\nاطلاع',
      tabCompass: 'قبلہ\nنما',
      tabAlarm: 'نماز\nالارم',
      backToday: 'آج پر واپس جائیں',
      prevDay: 'پچھلا دن',
      nextDay: 'اگلا دن',
      qiblaAngle: 'زاویہ قبلہ',
      aligned: 'قبلہ کی سمت درست ہے',
      turnRightTpl: 'دائیں مڑیں · {deg}°',
      turnLeftTpl: 'بائیں مڑیں · {deg}°',
      waitingSensor: 'کمپاس سینسر کا انتظار ہے...',
      noSensorTpl: 'کمپاس سینسر دستیاب نہیں ہے۔ زاویہ قبلہ: {deg}°',
      enableCompass: 'قبلہ نما فعال کریں',
      holdFlat: 'درست سمت کے لیے فون کو زمین کے متوازی (سیدھا/ہموار) رکھیں اور دھات سے دور رکھیں۔',
      tiltWarn: 'براہ کرم فون کو زمین کے متوازی سیدھا رکھیں۔',
      north: 'ش', east: 'م', south: 'ج', west: 'غ'
    },
    bn: {
      tabLocation: 'অবস্থান\nনির্বাচন',
      tabCalendar: 'ওয়াক্ত\nসতর্কতা',
      tabCompass: 'কিবলা\nকম্পাস',
      tabAlarm: 'নামাজ\nঅ্যালার্ম',
      backToday: 'আজে ফিরে যান',
      prevDay: 'আগের দিন',
      nextDay: 'পরের দিন',
      qiblaAngle: 'কিবলা কোণ',
      aligned: 'কিবলার দিকে সঠিক',
      turnRightTpl: 'ডানে ঘুরুন · {deg}°',
      turnLeftTpl: 'বামে ঘুরুন · {deg}°',
      waitingSensor: 'কম্পাস সেন্সরের জন্য অপেক্ষা করা হচ্ছে...',
      noSensorTpl: 'কম্পাস সেন্সর পাওয়া যায়নি। কিবলা কোণ: {deg}°',
      enableCompass: 'কম্পাস চালু করুন',
      holdFlat: 'সঠিক দিক পেতে ফোনটি মাটির সমান্তরালে সমতল রাখুন এবং ধাতু থেকে দূরে রাখুন।',
      tiltWarn: 'অনুগ্রহ করে ফোনটি সমতল (অনুভূমিক) রাখুন।',
      north: 'উ', east: 'পূ', south: 'দ', west: 'প'
    },
    id: {
      tabLocation: 'Pilih\nLokasi',
      tabCalendar: 'Notifikasi\nWaktu',
      tabCompass: 'Kompas\nKiblat',
      tabAlarm: 'Alarm\nSalat',
      backToday: 'Kembali ke Hari Ini',
      prevDay: 'Hari sebelumnya',
      nextDay: 'Hari berikutnya',
      qiblaAngle: 'Arah Kiblat',
      aligned: 'Menghadap Kiblat',
      turnRightTpl: 'Putar ke kanan · {deg}°',
      turnLeftTpl: 'Putar ke kiri · {deg}°',
      waitingSensor: 'Menunggu sensor kompas...',
      noSensorTpl: 'Sensor kompas tidak tersedia. Sudut Kiblat: {deg}°',
      enableCompass: 'Aktifkan Kompas',
      holdFlat: 'Untuk hasil akurat, pegang ponsel mendatar (sejajar tanah) jauh dari logam.',
      tiltWarn: 'Harap pegang ponsel dalam posisi mendatar.',
      north: 'U', east: 'T', south: 'S', west: 'B'
    },
    ko: {
      tabLocation: '위치\n선택',
      tabCalendar: '예배시간\n알림',
      tabCompass: '키블라\n나침반',
      tabAlarm: '예배\n알람',
      backToday: '오늘로 돌아가기',
      prevDay: '이전 날',
      nextDay: '다음 날',
      qiblaAngle: '키블라 각도',
      aligned: '키블라 방향 일치',
      turnRightTpl: '오른쪽으로 회전 · {deg}°',
      turnLeftTpl: '왼쪽으로 회전 · {deg}°',
      waitingSensor: '나침반 센서 대기 중...',
      noSensorTpl: '나침반 센서를 사용할 수 없습니다. 키블라 각도: {deg}°',
      enableCompass: '나침반 활성화',
      holdFlat: '정확한 측정을 위해 휴대폰을 바닥과 평행(수평)하게 들고 금속에서 멀리하세요.',
      tiltWarn: '휴대폰을 수평으로 평평하게 들어주세요.',
      north: '북', east: '동', south: '남', west: '서'
    },
    sq: {
      tabLocation: "Zgjedhja e\nVendit",
      tabCalendar: "Njoftimi i\nKohëve",
      tabCompass: "Busulla e\nKibles",
      tabAlarm: "Alarmi i\nNamazit",
      backToday: "Kthehu te Sot",
      prevDay: "Dita e mëparshme",
      nextDay: "Dita tjetër",
      qiblaAngle: "Këndi i Kibles",
      aligned: "Drejtuar kah Kibla",
      turnRightTpl: "Kthehuni djathtas · {deg}°",
      turnLeftTpl: "Kthehuni majtas · {deg}°",
      waitingSensor: "Duke pritur sensorin e busullës...",
      noSensorTpl: "Sensori i busullës nuk disponohet. Këndi i Kibles: {deg}°",
      enableCompass: "Aktivizo Busullën",
      holdFlat: "Për rezultatin më të saktë mbajeni telefonin paralel me tokën (shtrirë/horizontal) dhe larg objekteve metalike.",
      tiltWarn: "Ju lutemi mbajeni telefonin paralel me tokën (horizontal/shtrirë).",
      north: "V", east: "L", south: "J", west: "P"
    },
    az: {
      tabLocation: "Məkan\nSeçimi",
      tabCalendar: "Vaxt\nBildirişi",
      tabCompass: "Qiblə\nKompası",
      tabAlarm: "Namaz\nZəngi",
      backToday: "Bu Günə Qayıt",
      prevDay: "Əvvəlki gün",
      nextDay: "Növbəti gün",
      qiblaAngle: "Qiblə Bucağı",
      aligned: "Qibləyə yönəldi",
      turnRightTpl: "Sağa dönün · {deg}°",
      turnLeftTpl: "Sola dönün · {deg}°",
      waitingSensor: "Kompas sensoru gözlənilir...",
      noSensorTpl: "Kompas sensoru əlçatan deyil. Qiblə bucağı: {deg}°",
      enableCompass: "Kompası Aktivləşdir",
      holdFlat: "Ən dəqiq nəticə üçün telefonu yerə paralel (düz/üfüqi) tutun və metal əşyalardan uzaqlaşdırın.",
      tiltWarn: "Zəhmət olmasa telefonu yerə paralel (üfüqi/düz) tutun.",
      north: "Ş", east: "Şq", south: "C", west: "Q"
    },
    bg: {
      tabLocation: "Избор на\nмясто",
      tabCalendar: "Сигнал за\nвреме",
      tabCompass: "Компас за\nКибла",
      tabAlarm: "Аларма за\nнамаз",
      backToday: "Към днес",
      prevDay: "Предишен ден",
      nextDay: "Следващ ден",
      qiblaAngle: "Ъгъл към Киблата",
      aligned: "Подравнено към Киблата",
      turnRightTpl: "Завъртете надясно · {deg}°",
      turnLeftTpl: "Завъртете наляво · {deg}°",
      waitingSensor: "Изчакване на сензора на компаса...",
      noSensorTpl: "Сензорът на компаса не е наличен. Ъгъл към Киблата: {deg}°",
      enableCompass: "Активирай компаса",
      holdFlat: "За най-точен резултат дръжте телефона хоризонтално (успоредно на земята) и далеч от метални предмети.",
      tiltWarn: "Моля, дръжте телефона хоризонтално (успоредно на земята).",
      north: "С", east: "И", south: "Ю", west: "З"
    },
    fa: {
      tabLocation: "انتخاب\nموقعیت",
      tabCalendar: "اعلان\nاوقات",
      tabCompass: "قطب‌نمای\nقبله",
      tabAlarm: "زنگ\nنماز",
      backToday: "بازگشت به امروز",
      prevDay: "روز قبل",
      nextDay: "روز بعد",
      qiblaAngle: "زاویه قبله",
      aligned: "هم‌راستا با قبله",
      turnRightTpl: "به راست بچرخید · {deg}°",
      turnLeftTpl: "به چپ بچرخید · {deg}°",
      waitingSensor: "در انتظار حسگر قطب‌نما...",
      noSensorTpl: "حسگر قطب‌نما در دسترس نیست. زاویه قبله: {deg}°",
      enableCompass: "فعال‌سازی قبله‌نما",
      holdFlat: "برای دقیق‌ترین نتیجه، گوشی را به‌صورت افقی (موازی زمین) و دور از اجسام فلزی نگه دارید.",
      tiltWarn: "لطفاً گوشی را به‌صورت افقی و هم‌تراز زمین نگه دارید.",
      north: "ش", east: "خ", south: "ج", west: "غ"
    },
    fil: {
      tabLocation: "Piliin ang\nLokasyon",
      tabCalendar: "Abiso sa\nOras",
      tabCompass: "Kumpas ng\nQibla",
      tabAlarm: "Alarm sa\nSalah",
      backToday: "Bumalik sa Ngayon",
      prevDay: "Nakaraang araw",
      nextDay: "Susunod na araw",
      qiblaAngle: "Anggulo ng Qibla",
      aligned: "Nakatutok na sa Qibla",
      turnRightTpl: "Lumingon sa kanan · {deg}°",
      turnLeftTpl: "Lumingon sa kaliwa · {deg}°",
      waitingSensor: "Naghihintay ng sensor ng kumpas...",
      noSensorTpl: "Hindi magagamit ang sensor ng kumpas. Anggulo ng Qibla: {deg}°",
      enableCompass: "I-enable ang Kumpas",
      holdFlat: "Para sa pinakatumpak na resulta, hawakan ang telepono nang patag (kapantay ng sahig) at ilayo sa mga metal na bagay.",
      tiltWarn: "Mangyaring hawakan ang telepono nang patag (pahalang).",
      north: "H", east: "S", south: "T", west: "K"
    },
    hr: {
      tabLocation: "Odabir\nlokacije",
      tabCalendar: "Obavijest\nvremena",
      tabCompass: "Kompas\nKible",
      tabAlarm: "Alarm za\nnamaz",
      backToday: "Natrag na danas",
      prevDay: "Prethodni dan",
      nextDay: "Sljedeći dan",
      qiblaAngle: "Kut Kible",
      aligned: "Poravnato s Kiblom",
      turnRightTpl: "Okrenite se udesno · {deg}°",
      turnLeftTpl: "Okrenite se ulijevo · {deg}°",
      waitingSensor: "Čekanje senzora kompasa...",
      noSensorTpl: "Senzor kompasa nije dostupan. Kut Kible: {deg}°",
      enableCompass: "Omogući kompas",
      holdFlat: "Za najtočniji rezultat držite telefon vodoravno (ravno) i podalje od metalnih predmeta.",
      tiltWarn: "Držite telefon vodoravno (ravno paralelno s tlom).",
      north: "S", east: "I", south: "J", west: "Z"
    },
    he: {
      tabLocation: "בחירת\nמיקום",
      tabCalendar: "התראות\nזמנים",
      tabCompass: "מצפן\nקיבלה",
      tabAlarm: "שעון\nתפילה",
      backToday: "חזרה להיום",
      prevDay: "היום הקודם",
      nextDay: "היום הבא",
      qiblaAngle: "זווית הקיבלה",
      aligned: "מיושר לכיוון הקיבלה",
      turnRightTpl: "פנו ימינה · {deg}°",
      turnLeftTpl: "פנו שמאלה · {deg}°",
      waitingSensor: "ממתין לחיישן המצפן...",
      noSensorTpl: "חיישן המצפן אינו זמין. זווית הקיבלה: {deg}°",
      enableCompass: "הפעל מצפן",
      holdFlat: "לקבלת תוצאה מדויקת ביותר, החזיקו את הטלפון מאוזן (במקביל לקרקע) והרחיקו אותו מחפצי מתכת.",
      tiltWarn: "אנא החזיקו את הטלפון מאוזן (במקביל לקרקע).",
      north: "צ", east: "מז", south: "ד", west: "מע"
    },
    it: {
      tabLocation: "Scelta\nLuogo",
      tabCalendar: "Avvisi\nOrari",
      tabCompass: "Bussola\nQibla",
      tabAlarm: "Sveglia\nPreghiera",
      backToday: "Torna a Oggi",
      prevDay: "Giorno precedente",
      nextDay: "Giorno successivo",
      qiblaAngle: "Angolo della Qibla",
      aligned: "Allineato alla Qibla",
      turnRightTpl: "Gira a destra · {deg}°",
      turnLeftTpl: "Gira a sinistra · {deg}°",
      waitingSensor: "In attesa del sensore bussola...",
      noSensorTpl: "Sensore bussola non disponibile. Angolo della Qibla: {deg}°",
      enableCompass: "Attiva Bussola",
      holdFlat: "Per la massima precisione tieni il telefono parallelo al suolo (in piano) e lontano da oggetti metallici.",
      tiltWarn: "Tieni il telefono parallelo al suolo (in posizione piana).",
      north: "N", east: "E", south: "S", west: "O"
    },
    ja: {
      tabLocation: "地域\n選択",
      tabCalendar: "礼拝時間\n通知",
      tabCompass: "キブラ\nコンパス",
      tabAlarm: "礼拝\nアラーム",
      backToday: "今日に戻る",
      prevDay: "前日",
      nextDay: "翌日",
      qiblaAngle: "キブラの方角",
      aligned: "キブラに向いています",
      turnRightTpl: "右へ回してください · {deg}°",
      turnLeftTpl: "左へ回してください · {deg}°",
      waitingSensor: "コンパスセンサーを待機しています...",
      noSensorTpl: "コンパスセンサーを使用できません。キブラの方角: {deg}°",
      enableCompass: "コンパスを有効にする",
      holdFlat: "正確な計測のため、スマートフォンを地面と水平（平ら）に持ち、金属から離してください。",
      tiltWarn: "スマートフォンを水平（平ら）に保ってください。",
      north: "北", east: "東", south: "南", west: "西"
    },
    ky: {
      tabLocation: "Жайгашуу\nтандоо",
      tabCalendar: "Убакыт\nэскертүү",
      tabCompass: "Кыбыла\nкомпасы",
      tabAlarm: "Намаз\nойготкуч",
      backToday: "Бүгүнгө кайтуу",
      prevDay: "Мурунку күн",
      nextDay: "Кийинки күн",
      qiblaAngle: "Кыбыла бурчу",
      aligned: "Кыбылага түздөлдү",
      turnRightTpl: "Оңго бурулуңуз · {deg}°",
      turnLeftTpl: "Солго бурулуңуз · {deg}°",
      waitingSensor: "Компас сенсору күтүлүүдө...",
      noSensorTpl: "Компас сенсору жеткиликтүү эмес. Кыбыла бурчу: {deg}°",
      enableCompass: "Компасты иштетүү",
      holdFlat: "Эң так натыйжа үчүн телефонду жерге параллель (түз/горизонталдуу) кармаңыз жана металл буюмдардан алыс болуңуз.",
      tiltWarn: "Телефонду жерге параллель (түз/горизонталдуу) кармаңыз.",
      north: "Тн", east: "Ч", south: "Тш", west: "Б"
    },
    ms: {
      tabLocation: "Pilihan\nLokasi",
      tabCalendar: "Notifikasi\nWaktu",
      tabCompass: "Kompas\nKiblat",
      tabAlarm: "Penggera\nSolat",
      backToday: "Kembali ke Hari Ini",
      prevDay: "Hari sebelumnya",
      nextDay: "Hari berikutnya",
      qiblaAngle: "Sudut Kiblat",
      aligned: "Tepat ke arah Kiblat",
      turnRightTpl: "Pusing ke kanan · {deg}°",
      turnLeftTpl: "Pusing ke kiri · {deg}°",
      waitingSensor: "Menunggu penderia kompas...",
      noSensorTpl: "Penderia kompas tidak tersedia. Sudut Kiblat: {deg}°",
      enableCompass: "Aktifkan Kompas",
      holdFlat: "Untuk ketepatan terbaik, pegang telefon secara rata (selari dengan lantai) dan jauhkan daripada objek logam.",
      tiltWarn: "Sila pegang telefon secara rata (mendatar/selari dengan lantai).",
      north: "U", east: "T", south: "S", west: "B"
    },
    uz: {
      tabLocation: "Joylashuv\ntanlash",
      tabCalendar: "Vaqt\nbildirish",
      tabCompass: "Qibla\nkompasi",
      tabAlarm: "Namoz\nbudilnigi",
      backToday: "Bugunga qaytish",
      prevDay: "Oldingi kun",
      nextDay: "Keyingi kun",
      qiblaAngle: "Qibla burchagi",
      aligned: "Qiblaga toʻgʻrilandi",
      turnRightTpl: "Oʻngga buriling · {deg}°",
      turnLeftTpl: "Chapga buriling · {deg}°",
      waitingSensor: "Kompas datchigi kutilmoqda...",
      noSensorTpl: "Kompas datchigidan foydalanib boʻlmaydi. Qibla burchagi: {deg}°",
      enableCompass: "Kompasni yoqish",
      holdFlat: "Eng aniq natija uchun telefonni yerga parallel (tekis/gorizontal) tuting va metall buyumlardan uzoqlashtiring.",
      tiltWarn: "Iltimos, telefonni yerga parallel (gorizontal/tekis) tuting.",
      north: "Shm", east: "Shq", south: "J", west: "Gʻ"
    },
    ps: {
      tabLocation: "موقعیت\nټاکل",
      tabCalendar: "د وختونو\nخبرتیا",
      tabCompass: "د قبلې\nقطب‌نما",
      tabAlarm: "د لمانځه\nالارم",
      backToday: "نن ته ستنېدل",
      prevDay: "تېره ورځ",
      nextDay: "سبا ورځ",
      qiblaAngle: "د قبلې زاویه",
      aligned: "قبلې ته برابر شو",
      turnRightTpl: "ښي لوري ته وګرځئ · {deg}°",
      turnLeftTpl: "کیڼ لوري ته وګرځئ · {deg}°",
      waitingSensor: "د قبله‌نما سنسور ته انتظار...",
      noSensorTpl: "د قبله‌نما سنسور نشته. د قبلې زاویه: {deg}°",
      enableCompass: "قبله‌نما فعاله کړئ",
      holdFlat: "د دقیقې پایلې لپاره موبایل له ځمکې سره موازي (هوار) ونیسئ او له فلزي شیانو یې لرې وساتئ.",
      tiltWarn: "مهرباني وکړئ موبایل له ځمکې سره موازي (هوار) ونیسئ.",
      north: "ش", east: "خ", south: "س", west: "ل"
    },
    sw: {
      tabLocation: "Chagua\nEneo",
      tabCalendar: "Taarifa\nNyakati",
      tabCompass: "Dira ya\nKibla",
      tabAlarm: "Kengele\nSwala",
      backToday: "Rudi Leo",
      prevDay: "Siku iliyotangulia",
      nextDay: "Siku inayofuata",
      qiblaAngle: "Pembe ya Kibla",
      aligned: "Imelingana na Kibla",
      turnRightTpl: "Geuka kulia · {deg}°",
      turnLeftTpl: "Geuka kushoto · {deg}°",
      waitingSensor: "Inasubiri kihisi cha dira...",
      noSensorTpl: "Kihisi cha dira hakipatikani. Pembe ya Kibla: {deg}°",
      enableCompass: "Washa Dira",
      holdFlat: "Kwa matokeo sahihi zaidi, shika simu ikiwa tambarare (sawa na ardhi) na uiepushe na vitu vya chuma.",
      tiltWarn: "Tafadhali shika simu ikiwa tambarare (mlalo/sawa na ardhi).",
      north: "Ks", east: "Ms", south: "Ku", west: "Mg"
    },
    el: {
      tabLocation: "Επιλογή\nΘέσης",
      tabCalendar: "Ειδοποίηση\nΩρών",
      tabCompass: "Πυξίδα\nΚίμπλα",
      tabAlarm: "Ξυπνητήρι\nΠροσευχής",
      backToday: "Επιστροφή στο Σήμερα",
      prevDay: "Προηγούμενη ημέρα",
      nextDay: "Επόμενη ημέρα",
      qiblaAngle: "Γωνία Κίμπλα",
      aligned: "Ευθυγραμμίστηκε με την Κίμπλα",
      turnRightTpl: "Στρίψτε δεξιά · {deg}°",
      turnLeftTpl: "Στρίψτε αριστερά · {deg}°",
      waitingSensor: "Αναμονή αισθητήρα πυξίδας...",
      noSensorTpl: "Ο αισθητήρας πυξίδας δεν είναι διαθέσιμος. Γωνία Κίμπλα: {deg}°",
      enableCompass: "Ενεργοποίηση Πυξίδας",
      holdFlat: "Για μεγαλύτερη ακρίβεια κρατήστε το τηλέφωνο παράλληλα με το έδαφος (οριζόντια) και μακριά από μεταλλικά αντικείμενα.",
      tiltWarn: "Παρακαλούμε κρατήστε το τηλέφωνο οριζόντια (παράλληλα με το έδαφος).",
      north: "Β", east: "Α", south: "Ν", west: "Δ"
    }
  };

  const HIJRI_MONTHS_15 = {
    tr: ['Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir', 'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban', 'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'],
    en: ['Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani", 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'],
    ru: ['Мухаррам', 'Сафар', 'Раби аль-авваль', 'Раби ас-сани', 'Джумада аль-уля', 'Джумада ас-сани', 'Раджаб', 'Шаабан', 'Рамадан', 'Шавваль', 'Зуль-каада', 'Зуль-хиджа'],
    ar: ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'],
    de: ['Muharram', 'Safar', "Rabi' al-awwal", "Rabi' ath-thani", 'Dschumada l-ula', 'Dschumada th-thaniya', 'Radschab', "Scha'ban", 'Ramadan', 'Schawwal', "Dhu l-qa'da", 'Dhu l-hiddscha'],
    fr: ['Mouharram', 'Safar', 'Rabia al-awal', 'Rabia ath-thani', 'Joumada al-oula', 'Joumada ath-thania', 'Rajab', 'Chaabane', 'Ramadan', 'Chawwal', "Dhou al-qi'da", 'Dhou al-hijja'],
    es: ['Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani", 'Yumada al-Ula', 'Yumada al-Ajira', 'Rayab', "Sha'ban", 'Ramadán', 'Shawwal', "Dhu al-Qa'da", 'Dhu al-Hiyya'],
    pt: ['Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani", 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadã', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'],
    zh: ['穆哈兰姆月', '色法尔月', '赖比尔·敖外鲁月', '赖比尔·阿色尼月', '主马达·敖外鲁月', '主马达·阿色尼月', '莱哲卜月', '舍尔邦月', '莱麦丹月', '闪瓦鲁月', '都尔喀尔德月', '都尔黑哲月'],
    ku: ['Muherem', 'Sefer', 'Rebîulewel', 'Rebîulaxir', 'Cemazîyelewel', 'Cemazîyelaxir', 'Receb', 'Şeban', 'Remezan', 'Şewal', 'Zîlqede', 'Zîlhice'],
    hi: ['मुहर्रम', 'सफर', 'रबीउल अव्वल', 'रबीउल आखिर', 'जमादिउल अव्वल', 'जमादिउल आखिर', 'रजब', 'शाबान', 'रमज़ान', 'शव्वाल', 'ज़िलकादा', 'ज़िलहिज्जा'],
    ur: ['محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاول', 'جمادی الثانی', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'],
    bn: ['মুহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'],
    id: ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir', 'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah'],
    ko: ['무하람', '사파르', '라비 알아왈', '라비 알타니', '주마다 알울라', '주마다 알아키라', '라잡', '샤반', '라마단', '샤왈', '둘카다', '둘히자'],
    sq: ["Muharrem", "Safer", "Rebiul-evvel", "Rebiul-ahir", "Xhemaziul-evvel", "Xhemaziul-ahir", "Rexhep", "Shaban", "Ramazan", "Sheval", "Dhul-kade", "Dhul-hixhe"],
    az: ["Məhərrəm", "Səfər", "Rəbiüləvvəl", "Rəbiülaxır", "Cəmadiyələvvəl", "Cəmadiyəlaxır", "Rəcəb", "Şaban", "Ramazan", "Şəvval", "Zilqədə", "Zilhiccə"],
    bg: ["Мухаррем", "Сафер", "Ребиул-еввел", "Ребиул-ахир", "Джемазиел-еввел", "Джемазиел-ахир", "Реджеб", "Шабан", "Рамазан", "Шеввал", "Зилкаде", "Зилхидже"],
    fa: ["محرم", "صفر", "ربیع‌الاول", "ربیع‌الثانی", "جمادی‌الاول", "جمادی‌الثانی", "رجب", "شعبان", "رمضان", "شوال", "ذی‌القعده", "ذی‌الحجه"],
    fil: ["Muharram", "Safar", "Rabi'ul-Awwal", "Rabi'ul-Akhir", "Jumadal-Ula", "Jumadal-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhul-Qa'dah", "Dhul-Hijjah"],
    hr: ["Muharrem", "Safer", "Rebiul-evvel", "Rebiul-ahir", "Džumadel-ula", "Džumadel-uhra", "Redžeb", "Šaban", "Ramazan", "Ševval", "Zul-kade", "Zul-hidže"],
    he: ["מוחרם", "צפר", "רביע אל-אוול", "רביע א-ת׳אני", "ג׳ומאדא אל-אולא", "ג׳ומאדא א-ת׳אניה", "רג׳ב", "שעבאן", "רמדאן", "שוואל", "ד׳ו אל-קעדה", "ד׳ו אל-חיג׳ה"],
    it: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhira", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'da", "Dhu al-Hijja"],
    ja: ["ムハッラム", "サファル", "ラビー・アル＝アッワル", "ラビー・アッ＝サーニー", "ジュマーダー・アル＝ウーラー", "ジュマーダー・アル＝アーヒラ", "ラジャブ", "シャアバーン", "ラマダーン", "シャッワール", "ズー・アル＝カアダ", "ズー・アル＝ヒッジャ"],
    ky: ["Мухаррам", "Сафар", "Рабиул-аввал", "Рабиул-ахир", "Жумадал-ула", "Жумадал-ахира", "Ражаб", "Шаабан", "Рамазан", "Шаввал", "Зулкаада", "Зулхижжа"],
    ms: ["Muharam", "Safar", "Rabiulawal", "Rabiulakhir", "Jamadilawal", "Jamadilakhir", "Rejab", "Syaaban", "Ramadan", "Syawal", "Zulkaedah", "Zulhijah"],
    uz: ["Muharram", "Safar", "Rabiul avval", "Rabiul oxir", "Jumodul avval", "Jumodul oxir", "Rajab", "Shaʼbon", "Ramazon", "Shavvol", "Zulqaʼda", "Zulhijja"],
    ps: ["محرم", "صفر", "ربیع الاول", "ربیع الثاني", "جمادي الاول", "جمادي الثاني", "رجب", "شعبان", "رمضان", "شوال", "ذوالقعده", "ذوالحجه"],
    sw: ["Muharram", "Safar", "Rabiul-Awwal", "Rabiul-Akhir", "Jumadal-Ula", "Jumadal-Akhira", "Rajab", "Shaaban", "Ramadhani", "Shawwal", "Dhul-Qaada", "Dhul-Hijja"],
    el: ["Μουχαράμ", "Σαφάρ", "Ραμπί αλ-Αουάλ", "Ραμπί αλ-Θάνι", "Τζουμάντα αλ-Ούλα", "Τζουμάντα αλ-Θάνια", "Ρατζάμπ", "Σαμπάν", "Ραμαζάνι", "Σαουάλ", "Δουλ Κάαντα", "Δουλ Χίτζα"]
  };

  const TAKVIM_ALERT_I18N = {
    tr: { minShort: 'dk', convTitle: 'Tarih Dönüştürücü', convGregToHijri: 'Miladi → Hicri', convHijriToGreg: 'Hicri → Miladi', convDay: 'Gün', convMonth: 'Ay', convYear: 'Yıl', convResult: 'Karşılığı', convAria: 'Tarih Dönüştürücü', alertOnAria: 'Sesli uyarı açık', alertOffAria: 'Sesli uyarı kapalı', offsetAria: 'Uyarı süresi', soundPickerTitle: 'Bildirim Sesi', soundBtnAria: 'Bildirim sesi seç', soundNames: ['Bildirim Sesi 1', 'Bildirim Sesi 2', 'Bildirim Sesi 3', 'Bildirim Sesi 4', 'Bildirim Sesi 5'], previewPlay: 'Dinle', previewStop: 'Durdur' },
    en: { minShort: 'min', convTitle: 'Date Converter', convGregToHijri: 'Gregorian → Hijri', convHijriToGreg: 'Hijri → Gregorian', convDay: 'Day', convMonth: 'Month', convYear: 'Year', convResult: 'Converted Date', convAria: 'Date Converter', alertOnAria: 'Sound alert on', alertOffAria: 'Sound alert off', offsetAria: 'Alert offset', soundPickerTitle: 'Alert Sound', soundBtnAria: 'Choose alert sound', soundNames: ['Notification Sound 1', 'Notification Sound 2', 'Notification Sound 3', 'Notification Sound 4', 'Notification Sound 5'], previewPlay: 'Play', previewStop: 'Stop' },
    ru: { minShort: 'мин', convTitle: 'Конвертер дат', convGregToHijri: 'Григор. → Хиджра', convHijriToGreg: 'Хиджра → Григор.', convDay: 'День', convMonth: 'Месяц', convYear: 'Год', convResult: 'Результат', convAria: 'Конвертер дат', alertOnAria: 'Звуковой сигнал включён', alertOffAria: 'Звуковой сигнал выключен', offsetAria: 'Время сигнала', soundPickerTitle: 'Звук уведомления', soundBtnAria: 'Выбрать звук', soundNames: ['Звук уведомления 1', 'Звук уведомления 2', 'Звук уведомления 3', 'Звук уведомления 4', 'Звук уведомления 5'], previewPlay: 'Слушать', previewStop: 'Стоп' },
    ar: { minShort: 'د', convTitle: 'محوّل التاريخ', convGregToHijri: 'ميلادي ← هجري', convHijriToGreg: 'هجري ← ميلادي', convDay: 'اليوم', convMonth: 'الشهر', convYear: 'السنة', convResult: 'التاريخ المقابل', convAria: 'محوّل التاريخ', alertOnAria: 'التنبيه الصوتي مفعّل', alertOffAria: 'التنبيه الصوتي متوقف', offsetAria: 'وقت التنبيه', soundPickerTitle: 'صوت التنبيه', soundBtnAria: 'اختر صوت التنبيه', soundNames: ['صوت التنبيه 1', 'صوت التنبيه 2', 'صوت التنبيه 3', 'صوت التنبيه 4', 'صوت التنبيه 5'], previewPlay: 'استماع', previewStop: 'إيقاف' },
    de: { minShort: 'Min', convTitle: 'Datumsumrechner', convGregToHijri: 'Gregorian. → Hidschri', convHijriToGreg: 'Hidschri → Gregorian.', convDay: 'Tag', convMonth: 'Monat', convYear: 'Jahr', convResult: 'Ergebnis', convAria: 'Datumsumrechner', alertOnAria: 'Tonhinweis ein', alertOffAria: 'Tonhinweis aus', offsetAria: 'Vorlaufzeit', soundPickerTitle: 'Hinweiston', soundBtnAria: 'Ton wählen', soundNames: ['Hinweiston 1', 'Hinweiston 2', 'Hinweiston 3', 'Hinweiston 4', 'Hinweiston 5'], previewPlay: 'Anhören', previewStop: 'Stopp' },
    fr: { minShort: 'min', convTitle: 'Convertisseur de date', convGregToHijri: 'Grégorien → Hégirien', convHijriToGreg: 'Hégirien → Grégorien', convDay: 'Jour', convMonth: 'Mois', convYear: 'Année', convResult: 'Équivalent', convAria: 'Convertisseur de date', alertOnAria: 'Alerte sonore activée', alertOffAria: 'Alerte sonore désactivée', offsetAria: 'Délai avant l’heure', soundPickerTitle: 'Son de notification', soundBtnAria: 'Choisir le son', soundNames: ['Son de notification 1', 'Son de notification 2', 'Son de notification 3', 'Son de notification 4', 'Son de notification 5'], previewPlay: 'Écouter', previewStop: 'Arrêter' },
    es: { minShort: 'min', convTitle: 'Conversor de fechas', convGregToHijri: 'Gregoriano → Hégira', convHijriToGreg: 'Hégira → Gregoriano', convDay: 'Día', convMonth: 'Mes', convYear: 'Año', convResult: 'Equivalente', convAria: 'Conversor de fechas', alertOnAria: 'Aviso sonoro activado', alertOffAria: 'Aviso sonoro desactivado', offsetAria: 'Antelación', soundPickerTitle: 'Sonido de aviso', soundBtnAria: 'Elegir sonido', soundNames: ['Sonido de aviso 1', 'Sonido de aviso 2', 'Sonido de aviso 3', 'Sonido de aviso 4', 'Sonido de aviso 5'], previewPlay: 'Escuchar', previewStop: 'Detener' },
    pt: { minShort: 'min', convTitle: 'Conversor de datas', convGregToHijri: 'Gregoriano → Islâmico', convHijriToGreg: 'Islâmico → Gregoriano', convDay: 'Dia', convMonth: 'Mês', convYear: 'Ano', convResult: 'Equivalente', convAria: 'Conversor de datas', alertOnAria: 'Alerta sonoro ativado', alertOffAria: 'Alerta sonoro desativado', offsetAria: 'Antecedência', soundPickerTitle: 'Som do alerta', soundBtnAria: 'Escolher som', soundNames: ['Som de alerta 1', 'Som de alerta 2', 'Som de alerta 3', 'Som de alerta 4', 'Som de alerta 5'], previewPlay: 'Ouvir', previewStop: 'Parar' },
    zh: { minShort: '分', convTitle: '日期转换器', convGregToHijri: '公历 → 伊历', convHijriToGreg: '伊历 → 公历', convDay: '日', convMonth: '月', convYear: '年', convResult: '转换结果', convAria: '日期转换器', alertOnAria: '声音提醒已开启', alertOffAria: '声音提醒已关闭', offsetAria: '提前时间', soundPickerTitle: '提示音', soundBtnAria: '选择提示音', soundNames: ['提示音 1', '提示音 2', '提示音 3', '提示音 4', '提示音 5'], previewPlay: '试听', previewStop: '停止' },
    ku: { minShort: 'dq', convTitle: 'Veguherînera Dîrokê', convGregToHijri: 'Mîladî → Hicrî', convHijriToGreg: 'Hicrî → Mîladî', convDay: 'Roj', convMonth: 'Meh', convYear: 'Sal', convResult: 'Hemberî', convAria: 'Veguherînera Dîrokê', alertOnAria: 'Hişyariya deng vekirî ye', alertOffAria: 'Hişyariya deng girtî ye', offsetAria: 'Dema hişyariyê', soundPickerTitle: 'Dengê Hişyariyê', soundBtnAria: 'Deng hilbijêre', soundNames: ['Dengê Hişyariyê 1', 'Dengê Hişyariyê 2', 'Dengê Hişyariyê 3', 'Dengê Hişyariyê 4', 'Dengê Hişyariyê 5'], previewPlay: 'Guhdarî bike', previewStop: 'Raweste' },
    hi: { minShort: 'मि', convTitle: 'तिथि परिवर्तक', convGregToHijri: 'ग्रेगोरियन → हिजरी', convHijriToGreg: 'हिजरी → ग्रेगोरियन', convDay: 'दिन', convMonth: 'महीना', convYear: 'वर्ष', convResult: 'परिवर्तित तिथि', convAria: 'तिथि परिवर्तक', alertOnAria: 'ध्वनि अलर्ट चालू', alertOffAria: 'ध्वनि अलर्ट बंद', offsetAria: 'अलर्ट समय', soundPickerTitle: 'अलर्ट ध्वनि', soundBtnAria: 'ध्वनि चुनें', soundNames: ['अलर्ट ध्वनि 1', 'अलर्ट ध्वनि 2', 'अलर्ट ध्वनि 3', 'अलर्ट ध्वनि 4', 'अलर्ट ध्वनि 5'], previewPlay: 'सुनें', previewStop: 'रोकें' },
    ur: { minShort: 'من', convTitle: 'تاریخ کنورٹر', convGregToHijri: 'عیسوی ← ہجری', convHijriToGreg: 'ہجری ← عیسوی', convDay: 'دن', convMonth: 'مہینہ', convYear: 'سال', convResult: 'متبادل تاریخ', convAria: 'تاریخ کنورٹر', alertOnAria: 'آواز الرٹ آن ہے', alertOffAria: 'آواز الرٹ بند ہے', offsetAria: 'الرٹ وقت', soundPickerTitle: 'اطلاع کی آواز', soundBtnAria: 'آواز منتخب کریں', soundNames: ['اطلاع کی آواز 1', 'اطلاع کی آواز 2', 'اطلاع کی آواز 3', 'اطلاع کی آواز 4', 'اطلاع کی آواز 5'], previewPlay: 'سنیں', previewStop: 'روکیں' },
    bn: { minShort: 'মি', convTitle: 'তারিখ রূপান্তরকারী', convGregToHijri: 'গ্রেগরিয়ান → হিজরি', convHijriToGreg: 'হিজরি → গ্রেগরিয়ান', convDay: 'দিন', convMonth: 'মাস', convYear: 'বছর', convResult: 'রূপান্তরিত তারিখ', convAria: 'তারিখ রূপান্তরকারী', alertOnAria: 'সাউন্ড অ্যালার্ট চালু', alertOffAria: 'সাউন্ড অ্যালার্ট বন্ধ', offsetAria: 'অ্যালার্ট সময়', soundPickerTitle: 'নোটিফিকেশন সাউন্ড', soundBtnAria: 'সাউন্ড বেছে নিন', soundNames: ['নোটিফিকেশন সাউন্ড ১', 'নোটিফিকেশন সাউন্ড ২', 'নোটিফিকেশন সাউন্ড ৩', 'নোটিফিকেশন সাউন্ড ৪', 'নোটিফিকেশন সাউন্ড ৫'], previewPlay: 'শুনুন', previewStop: 'থামান' },
    id: { minShort: 'mnt', convTitle: 'Konverter Tanggal', convGregToHijri: 'Masehi → Hijriah', convHijriToGreg: 'Hijriah → Masehi', convDay: 'Hari', convMonth: 'Bulan', convYear: 'Tahun', convResult: 'Hasil', convAria: 'Konverter Tanggal', alertOnAria: 'Peringatan suara aktif', alertOffAria: 'Peringatan suara nonaktif', offsetAria: 'Waktu pengingat', soundPickerTitle: 'Suara Peringatan', soundBtnAria: 'Pilih suara', soundNames: ['Suara Notifikasi 1', 'Suara Notifikasi 2', 'Suara Notifikasi 3', 'Suara Notifikasi 4', 'Suara Notifikasi 5'], previewPlay: 'Putar', previewStop: 'Hentikan' },
    ko: { minShort: '분', convTitle: '날짜 변환기', convGregToHijri: '양력 → 히즈라력', convHijriToGreg: '히즈라력 → 양력', convDay: '일', convMonth: '월', convYear: '년', convResult: '변환 결과', convAria: '날짜 변환기', alertOnAria: '소리 알림 켜짐', alertOffAria: '소리 알림 꺼짐', offsetAria: '알림 시간', soundPickerTitle: '알림음', soundBtnAria: '알림음 선택', soundNames: ['알림음 1', '알림음 2', '알림음 3', '알림음 4', '알림음 5'], previewPlay: '듣기', previewStop: '정지' },
    sq: { minShort: 'min', convTitle: 'Konvertuesi i Datave', convGregToHijri: 'Gregorian → Hixhri', convHijriToGreg: 'Hixhri → Gregorian', convDay: 'Dita', convMonth: 'Muaji', convYear: 'Viti', convResult: 'Rezultati', convAria: 'Konvertuesi i Datave', alertOnAria: 'Sinjali zanor aktiv', alertOffAria: 'Sinjali zanor joaktiv', offsetAria: 'Koha e sinjalit', soundPickerTitle: 'Tingulli i Njoftimit', soundBtnAria: 'Zgjidh tingullin', soundNames: ['Tingulli i Njoftimit 1', 'Tingulli i Njoftimit 2', 'Tingulli i Njoftimit 3', 'Tingulli i Njoftimit 4', 'Tingulli i Njoftimit 5'], previewPlay: 'Dëgjo', previewStop: 'Ndalo' },
    az: { minShort: 'dəq', convTitle: 'Tarix Çevirici', convGregToHijri: 'Miladi → Hicri', convHijriToGreg: 'Hicri → Miladi', convDay: 'Gün', convMonth: 'Ay', convYear: 'İl', convResult: 'Qarşılığı', convAria: 'Tarix Çevirici', alertOnAria: 'Səsli xəbərdarlıq açıqdır', alertOffAria: 'Səsli xəbərdarlıq bağlıdır', offsetAria: 'Xəbərdarlıq vaxtı', soundPickerTitle: 'Bildiriş Səsi', soundBtnAria: 'Bildiriş səsi seç', soundNames: ['Bildiriş Səsi 1', 'Bildiriş Səsi 2', 'Bildiriş Səsi 3', 'Bildiriş Səsi 4', 'Bildiriş Səsi 5'], previewPlay: 'Dinlə', previewStop: 'Dayandır' },
    bg: { minShort: 'мин', convTitle: 'Конвертор на дати', convGregToHijri: 'Григор. → Хиджра', convHijriToGreg: 'Хиджра → Григор.', convDay: 'Ден', convMonth: 'Месец', convYear: 'Година', convResult: 'Резултат', convAria: 'Конвертор на дати', alertOnAria: 'Звуков сигнал включен', alertOffAria: 'Звуков сигнал изключен', offsetAria: 'Време преди часа', soundPickerTitle: 'Звук за известие', soundBtnAria: 'Избери звук', soundNames: ['Звук за известие 1', 'Звук за известие 2', 'Звук за известие 3', 'Звук за известие 4', 'Звук за известие 5'], previewPlay: 'Слушай', previewStop: 'Стоп' },
    fa: { minShort: 'دق', convTitle: 'تبدیل تاریخ', convGregToHijri: 'میلادی ← قمری', convHijriToGreg: 'قمری ← میلادی', convDay: 'روز', convMonth: 'ماه', convYear: 'سال', convResult: 'تاریخ معادل', convAria: 'تبدیل تاریخ', alertOnAria: 'هشدار صوتی روشن است', alertOffAria: 'هشدار صوتی خاموش است', offsetAria: 'زمان هشدار', soundPickerTitle: 'صدای اعلان', soundBtnAria: 'انتخاب صدای اعلان', soundNames: ['صدای اعلان 1', 'صدای اعلان 2', 'صدای اعلان 3', 'صدای اعلان 4', 'صدای اعلان 5'], previewPlay: 'پخش', previewStop: 'توقف' },
    fil: { minShort: 'min', convTitle: 'Tagapagpalit ng Petsa', convGregToHijri: 'Gregorian → Hijri', convHijriToGreg: 'Hijri → Gregorian', convDay: 'Araw', convMonth: 'Buwan', convYear: 'Taon', convResult: 'Katumbas', convAria: 'Tagapagpalit ng Petsa', alertOnAria: 'Bukas ang tunog ng alerto', alertOffAria: 'Sarado ang tunog ng alerto', offsetAria: 'Oras ng alerto', soundPickerTitle: 'Tunog ng Alerto', soundBtnAria: 'Pumili ng tunog', soundNames: ['Tunog ng Abiso 1', 'Tunog ng Abiso 2', 'Tunog ng Abiso 3', 'Tunog ng Abiso 4', 'Tunog ng Abiso 5'], previewPlay: 'Pakinggan', previewStop: 'Ihinto' },
    hr: { minShort: 'min', convTitle: 'Pretvarač datuma', convGregToHijri: 'Gregorijanski → Hidžretski', convHijriToGreg: 'Hidžretski → Gregorijanski', convDay: 'Dan', convMonth: 'Mjesec', convYear: 'Godina', convResult: 'Rezultat', convAria: 'Pretvarač datuma', alertOnAria: 'Zvučno upozorenje uključeno', alertOffAria: 'Zvučno upozorenje isključeno', offsetAria: 'Vrijeme upozorenja', soundPickerTitle: 'Zvuk obavijesti', soundBtnAria: 'Odaberi zvuk', soundNames: ['Zvuk obavijesti 1', 'Zvuk obavijesti 2', 'Zvuk obavijesti 3', 'Zvuk obavijesti 4', 'Zvuk obavijesti 5'], previewPlay: 'Poslušaj', previewStop: 'Zaustavi' },
    he: { minShort: 'דק׳', convTitle: 'ממיר תאריכים', convGregToHijri: 'לועזי ← היג׳רי', convHijriToGreg: 'היג׳רי ← לועזי', convDay: 'יום', convMonth: 'חודש', convYear: 'שנה', convResult: 'תאריך מקביל', convAria: 'ממיר תאריכים', alertOnAria: 'התראה קולית פעילה', alertOffAria: 'התראה קולית כבויה', offsetAria: 'זמן התראה', soundPickerTitle: 'צליל התראה', soundBtnAria: 'בחר צליל התראה', soundNames: ['צליל התראה 1', 'צליל התראה 2', 'צליל התראה 3', 'צליל התראה 4', 'צליל התראה 5'], previewPlay: 'השמע', previewStop: 'עצור' },
    it: { minShort: 'min', convTitle: 'Convertitore di date', convGregToHijri: 'Gregoriano → Egira', convHijriToGreg: 'Egira → Gregoriano', convDay: 'Giorno', convMonth: 'Mese', convYear: 'Anno', convResult: 'Equivalente', convAria: 'Convertitore di date', alertOnAria: 'Avviso sonoro attivo', alertOffAria: 'Avviso sonoro disattivo', offsetAria: 'Anticipo avviso', soundPickerTitle: 'Suono di avviso', soundBtnAria: 'Scegli suono', soundNames: ['Suono di notifica 1', 'Suono di notifica 2', 'Suono di notifica 3', 'Suono di notifica 4', 'Suono di notifica 5'], previewPlay: 'Ascolta', previewStop: 'Ferma' },
    ja: { minShort: '分', convTitle: '日付変換', convGregToHijri: '西暦 → ヒジュラ暦', convHijriToGreg: 'ヒジュラ暦 → 西暦', convDay: '日', convMonth: '月', convYear: '年', convResult: '変換結果', convAria: '日付変換', alertOnAria: '音声通知オン', alertOffAria: '音声通知オフ', offsetAria: '通知タイミング', soundPickerTitle: '通知音', soundBtnAria: '通知音を選択', soundNames: ['通知音 1', '通知音 2', '通知音 3', '通知音 4', '通知音 5'], previewPlay: '試聴', previewStop: '停止' },
    ky: { minShort: 'мүн', convTitle: 'Дата алмаштыргыч', convGregToHijri: 'Миладий → Хижрий', convHijriToGreg: 'Хижрий → Миладий', convDay: 'Күн', convMonth: 'Ай', convYear: 'Жыл', convResult: 'Натыйжа', convAria: 'Дата алмаштыргыч', alertOnAria: 'Үн эскертүү күйүк', alertOffAria: 'Үн эскертүү өчүк', offsetAria: 'Эскертүү убактысы', soundPickerTitle: 'Билдирме үнү', soundBtnAria: 'Үн тандоо', soundNames: ['Билдирме үнү 1', 'Билдирме үнү 2', 'Билдирме үнү 3', 'Билдирме үнү 4', 'Билдирме үнү 5'], previewPlay: 'Угуу', previewStop: 'Токтотуу' },
    ms: { minShort: 'min', convTitle: 'Penukar Tarikh', convGregToHijri: 'Masihi → Hijrah', convHijriToGreg: 'Hijrah → Masihi', convDay: 'Hari', convMonth: 'Bulan', convYear: 'Tahun', convResult: 'Padanan Tarikh', convAria: 'Penukar Tarikh', alertOnAria: 'Amaran bunyi aktif', alertOffAria: 'Amaran bunyi tidak aktif', offsetAria: 'Masa amaran', soundPickerTitle: 'Bunyi Notifikasi', soundBtnAria: 'Pilih bunyi', soundNames: ['Bunyi Notifikasi 1', 'Bunyi Notifikasi 2', 'Bunyi Notifikasi 3', 'Bunyi Notifikasi 4', 'Bunyi Notifikasi 5'], previewPlay: 'Dengar', previewStop: 'Henti' },
    uz: { minShort: 'daq', convTitle: 'Sana aylantirgich', convGregToHijri: 'Milodiy → Hijriy', convHijriToGreg: 'Hijriy → Milodiy', convDay: 'Kun', convMonth: 'Oy', convYear: 'Yil', convResult: 'Natija', convAria: 'Sana aylantirgich', alertOnAria: 'Ovozli ogohlantirish yoqilgan', alertOffAria: 'Ovozli ogohlantirish oʻchirilgan', offsetAria: 'Ogohlantirish vaqti', soundPickerTitle: 'Bildirishnoma ovozi', soundBtnAria: 'Ovoz tanlash', soundNames: ['Bildirishnoma ovozi 1', 'Bildirishnoma ovozi 2', 'Bildirishnoma ovozi 3', 'Bildirishnoma ovozi 4', 'Bildirishnoma ovozi 5'], previewPlay: 'Tinglash', previewStop: 'Toʻxtatish' },
    ps: { minShort: 'دق', convTitle: 'د نېټې اړوونکی', convGregToHijri: 'میلادي ← هجري', convHijriToGreg: 'هجري ← میلادي', convDay: 'ورځ', convMonth: 'میاشت', convYear: 'کال', convResult: 'معادله نېټه', convAria: 'د نېټې اړوونکی', alertOnAria: 'غږیز خبرتیا فعاله ده', alertOffAria: 'غږیز خبرتیا بنده ده', offsetAria: 'د خبرتیا وخت', soundPickerTitle: 'د خبرتیا غږ', soundBtnAria: 'د خبرتیا غږ وټاکئ', soundNames: ['د خبرتیا غږ 1', 'د خبرتیا غږ 2', 'د خبرتیا غږ 3', 'د خبرتیا غږ 4', 'د خبرتیا غږ 5'], previewPlay: 'واورئ', previewStop: 'ودروئ' },
    sw: { minShort: 'dak', convTitle: 'Kibadilishaji Tarehe', convGregToHijri: 'Miladi → Hijri', convHijriToGreg: 'Hijri → Miladi', convDay: 'Siku', convMonth: 'Mwezi', convYear: 'Mwaka', convResult: 'Matokeo', convAria: 'Kibadilishaji Tarehe', alertOnAria: 'Tahadhari ya sauti imewashwa', alertOffAria: 'Tahadhari ya sauti imezimwa', offsetAria: 'Muda wa tahadhari', soundPickerTitle: 'Sauti ya Arifa', soundBtnAria: 'Chagua sauti', soundNames: ['Sauti ya Arifa 1', 'Sauti ya Arifa 2', 'Sauti ya Arifa 3', 'Sauti ya Arifa 4', 'Sauti ya Arifa 5'], previewPlay: 'Sikiliza', previewStop: 'Simamisha' },
    el: { minShort: 'λ', convTitle: 'Μετατροπέας Ημερομηνίας', convGregToHijri: 'Γρηγοριανό → Χίτζρι', convHijriToGreg: 'Χίτζρι → Γρηγοριανό', convDay: 'Ημέρα', convMonth: 'Μήνας', convYear: 'Έτος', convResult: 'Αντίστοιχη ημερομηνία', convAria: 'Μετατροπέας Ημερομηνίας', alertOnAria: 'Ηχητική ειδοποίηση ενεργή', alertOffAria: 'Ηχητική ειδοποίηση ανενεργή', offsetAria: 'Χρόνος ειδοποίησης', soundPickerTitle: 'Ήχος Ειδοποίησης', soundBtnAria: 'Επιλογή ήχου', soundNames: ['Ήχος Ειδοποίησης 1', 'Ήχος Ειδοποίησης 2', 'Ήχος Ειδοποίησης 3', 'Ήχος Ειδοποίησης 4', 'Ήχος Ειδοποίησης 5'], previewPlay: 'Ακρόαση', previewStop: 'Διακοπή' }
  };

  const TAKVIM_EXTRA_I18N = {
    tr: { vibrateOnAria: 'Titreşim açık', vibrateOffAria: 'Titreşim kapalı', convGoBtn: 'Git', convTimesTitle: 'Namaz Vakitleri' },
    en: { vibrateOnAria: 'Vibration on', vibrateOffAria: 'Vibration off', convGoBtn: 'Go', convTimesTitle: 'Prayer Times' },
    ru: { vibrateOnAria: 'Вибрация включена', vibrateOffAria: 'Вибрация выключена', convGoBtn: 'Перейти', convTimesTitle: 'Время намаза' },
    ar: { vibrateOnAria: 'الاهتزاز مفعل', vibrateOffAria: 'الاهتزاز متوقف', convGoBtn: 'انتقال', convTimesTitle: 'أوقات الصلاة' },
    de: { vibrateOnAria: 'Vibration ein', vibrateOffAria: 'Vibration aus', convGoBtn: 'Anzeigen', convTimesTitle: 'Gebetszeiten' },
    fr: { vibrateOnAria: 'Vibration activée', vibrateOffAria: 'Vibration désactivée', convGoBtn: 'Aller', convTimesTitle: 'Horaires de prière' },
    es: { vibrateOnAria: 'Vibración activada', vibrateOffAria: 'Vibración desactivada', convGoBtn: 'Ir', convTimesTitle: 'Horarios de oración' },
    pt: { vibrateOnAria: 'Vibração ativada', vibrateOffAria: 'Vibração desativada', convGoBtn: 'Ir', convTimesTitle: 'Horários de oração' },
    zh: { vibrateOnAria: '振动已开启', vibrateOffAria: '振动已关闭', convGoBtn: '前往', convTimesTitle: '礼拜时间' },
    ku: { vibrateOnAria: 'Lerizîn vekirî ye', vibrateOffAria: 'Lerizîn girtî ye', convGoBtn: 'Biçe', convTimesTitle: 'Demên Nimêjê' },
    hi: { vibrateOnAria: 'कंपन चालू', vibrateOffAria: 'कंपन बंद', convGoBtn: 'जाएं', convTimesTitle: 'नमाज़ के समय' },
    ur: { vibrateOnAria: 'وائبریشن آن ہے', vibrateOffAria: 'وائبریشن بند ہے', convGoBtn: 'جائیں', convTimesTitle: 'اوقاتِ نماز' },
    bn: { vibrateOnAria: 'ভাইব্রেশন চালু', vibrateOffAria: 'ভাইব্রেশন বন্ধ', convGoBtn: 'যান', convTimesTitle: 'নামাজের সময়সূচি' },
    id: { vibrateOnAria: 'Getaran aktif', vibrateOffAria: 'Getaran nonaktif', convGoBtn: 'Buka', convTimesTitle: 'Waktu Salat' },
    ko: { vibrateOnAria: '진동 켜짐', vibrateOffAria: '진동 꺼짐', convGoBtn: '이동', convTimesTitle: '예배 시간' },
    sq: { vibrateOnAria: 'Dridhja aktive', vibrateOffAria: 'Dridhja joaktive', convGoBtn: 'Shko', convTimesTitle: 'Kohët e Namazit' },
    az: { vibrateOnAria: 'Vibrasiya açıqdır', vibrateOffAria: 'Vibrasiya bağlıdır', convGoBtn: 'Keç', convTimesTitle: 'Namaz Vaxtları' },
    bg: { vibrateOnAria: 'Вибрацията е включена', vibrateOffAria: 'Вибрацията е изключена', convGoBtn: 'Отиди', convTimesTitle: 'Времена за намаз' },
    fa: { vibrateOnAria: 'لرزش فعال است', vibrateOffAria: 'لرزش غیرفعال است', convGoBtn: 'برو', convTimesTitle: 'اوقات نماز' },
    fil: { vibrateOnAria: 'Naka-on ang vibration', vibrateOffAria: 'Naka-off ang vibration', convGoBtn: 'Pumunta', convTimesTitle: 'Mga Oras ng Salah' },
    hr: { vibrateOnAria: 'Vibracija uključena', vibrateOffAria: 'Vibracija isključena', convGoBtn: 'Idi', convTimesTitle: 'Namaska vremena' },
    he: { vibrateOnAria: 'רטט פעיל', vibrateOffAria: 'רטט כבוי', convGoBtn: 'עבור', convTimesTitle: 'זמני תפילה' },
    it: { vibrateOnAria: 'Vibrazione attiva', vibrateOffAria: 'Vibrazione disattiva', convGoBtn: 'Vai', convTimesTitle: 'Orari di preghiera' },
    ja: { vibrateOnAria: 'バイブレーションオン', vibrateOffAria: 'バイブレーションオフ', convGoBtn: '移動', convTimesTitle: '礼拝時間' },
    ky: { vibrateOnAria: 'Титирөө күйүк', vibrateOffAria: 'Титирөө өчүк', convGoBtn: 'Өтүү', convTimesTitle: 'Намаз убактылары' },
    ms: { vibrateOnAria: 'Getaran aktif', vibrateOffAria: 'Getaran tidak aktif', convGoBtn: 'Pergi', convTimesTitle: 'Waktu Solat' },
    uz: { vibrateOnAria: 'Tebranish yoqilgan', vibrateOffAria: 'Tebranish oʻchirilgan', convGoBtn: 'Oʻtish', convTimesTitle: 'Namoz vaqtlari' },
    ps: { vibrateOnAria: 'لړزه فعاله ده', vibrateOffAria: 'لړزه بنده ده', convGoBtn: 'لاړ شه', convTimesTitle: 'د لمانځه وختونه' },
    sw: { vibrateOnAria: 'Mtetemo umewashwa', vibrateOffAria: 'Mtetemo umezimwa', convGoBtn: 'Nenda', convTimesTitle: 'Nyakati za Swala' },
    el: { vibrateOnAria: 'Δόνηση ενεργή', vibrateOffAria: 'Δόνηση ανενεργή', convGoBtn: 'Μετάβαση', convTimesTitle: 'Ώρες Προσευχής' }
  };

  const PRAYER_ALERT_STORAGE_KEY = 'namaz_vakit_sound_alerts_v1';
  const PRAYER_ALERT_VAKIT_KEYS = ['imsak', 'gunes', 'ogle', 'ikindi', 'aksam', 'yatsi'];
  const PRAYER_ALERT_OFFSETS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45];
  const PRAYER_ALERT_SOUNDS = ['Bildirimsesi1.mp3', 'Bildirimsesi2.mp3', 'Bildirimsesi3.mp3', 'Bildirimsesi4.mp3', 'Bildirimsesi5.mp3'];

  const EZAN_STORAGE_KEY = 'namaz_vakit_ezan_settings_v1';
  const EZAN_VAKIT_KEYS = ['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'];
  const EZAN_SOUND_FILES = ['ezan_1.mp3', 'ezan_2.m4a'];
  const EZAN_DUASI_FILE = 'ezan_duasi.m4a';

  const EZAN_I18N = {
    tr: { openBtn: 'Ezanı Aç', title: 'Ezan Ayarları', sub: 'Vakit girdiğinde seçili ezan okunur, ardından Ezan Duası otomatik çalar.', off: 'Kapalı', sounds: ['Ezan Sesi 1', 'Ezan Sesi 2'] },
    en: { openBtn: 'Open Adhan', title: 'Adhan Settings', sub: 'Selected Adhan plays at prayer time, followed automatically by Adhan Dua.', off: 'Off', sounds: ['Adhan Sound 1', 'Adhan Sound 2'] },
    ru: { openBtn: 'Открыть азан', title: 'Настройки азана', sub: 'В назначенное время звучит азан, затем автоматически — дуа после азана.', off: 'Выкл.', sounds: ['Звук азана 1', 'Звук азана 2'] },
    ar: { openBtn: 'فتح الأذان', title: 'إعدادات الأذان', sub: 'يُرفع الأذان المختار في وقت الصلاة، ويتبعه دعاء الأذان تلقائياً.', off: 'مغلق', sounds: ['صوت الأذان 1', 'صوت الأذان 2'] },
    de: { openBtn: 'Adhan öffnen', title: 'Adhan-Einstellungen', sub: 'Der gewählte Adhan ertönt zur Gebetszeit, danach automatisch das Adhan-Bittgebet.', off: 'Aus', sounds: ['Adhan-Ton 1', 'Adhan-Ton 2'] },
    fr: { openBtn: 'Ouvrir l’Adhan', title: 'Paramètres de l’Adhan', sub: 'L’Adhan choisi est lu à l’heure de la prière, suivi automatiquement de l’invocation.', off: 'Désactivé', sounds: ['Son d’Adhan 1', 'Son d’Adhan 2'] },
    es: { openBtn: 'Abrir Adhan', title: 'Ajustes de Adhan', sub: 'El Adhan elegido suena a la hora de oración, seguido automáticamente por su súplica.', off: 'Desactivado', sounds: ['Sonido de Adhan 1', 'Sonido de Adhan 2'] },
    pt: { openBtn: 'Abrir Adhan', title: 'Configurações do Adhan', sub: 'O Adhan escolhido toca no horário da oração, seguido automaticamente pela súplica.', off: 'Desativado', sounds: ['Som do Adhan 1', 'Som do Adhan 2'] },
    zh: { openBtn: '开启宣礼', title: '宣礼设置', sub: '礼拜时间到时播放所选宣礼，随后自动播放宣礼祈祷词。', off: '关闭', sounds: ['宣礼声 1', '宣礼声 2'] },
    ku: { openBtn: 'Ezanê Veke', title: 'Mîhengên Ezanê', sub: 'Di dema nimêjê de ezana hilbijartî tê xwendin û piştî wê Duaya Ezanê bixweber lê dide.', off: 'Girtî', sounds: ['Dengê Ezanê 1', 'Dengê Ezanê 2'] },
    hi: { openBtn: 'अज़ान खोलें', title: 'अज़ान सेटिंग्स', sub: 'नमाज़ के समय चुनी हुई अज़ान बजेगी और उसके बाद अज़ान की दुआ अपने-आप चलेगी।', off: 'बंद', sounds: ['अज़ान ध्वनि 1', 'अज़ान ध्वनि 2'] },
    ur: { openBtn: 'اذان کھولیں', title: 'اذان کی ترتیبات', sub: 'نماز کے وقت منتخب اذان چلے گی اور اس کے فوراً بعد اذان کی دعا خودکار چلے گی۔', off: 'بند', sounds: ['اذان کی آواز 1', 'اذان کی آواز 2'] },
    bn: { openBtn: 'আজান খুলুন', title: 'আজান সেটিংস', sub: 'নামাজের সময় নির্বাচিত আজান বাজবে এবং এরপর স্বয়ংক্রিয়ভাবে আজানের দোয়া বাজবে।', off: 'বন্ধ', sounds: ['আজান সাউন্ড ১', 'আজান সাউন্ড ২'] },
    id: { openBtn: 'Buka Azan', title: 'Pengaturan Azan', sub: 'Azan terpilih diputar tepat waktu salat, lalu Doa Setelah Azan diputar otomatis.', off: 'Mati', sounds: ['Suara Azan 1', 'Suara Azan 2'] },
    ko: { openBtn: '아잔 열기', title: '아잔 설정', sub: '예배 시간에 선택한 아잔이 재생되고 이어서 아잔 기도가 자동으로 재생됩니다.', off: '꺼짐', sounds: ['아잔 소리 1', '아잔 소리 2'] },
    sq: { openBtn: 'Hap Ezanin', title: 'Cilësimet e Ezanit', sub: 'Në kohën e namazit këndohet ezani i zgjedhur, pastaj automatikisht Duaja e Ezanit.', off: 'Fikur', sounds: ['Zëri i Ezanit 1', 'Zëri i Ezanit 2'] },
    az: { openBtn: 'Azanı Aç', title: 'Azan Ayarları', sub: 'Namaz vaxtı seçilmiş azan oxunur, ardınca Azan Duası avtomatik səslənir.', off: 'Bağlı', sounds: ['Azan Səsi 1', 'Azan Səsi 2'] },
    bg: { openBtn: 'Отвори езан', title: 'Настройки на езан', sub: 'В точния час звучи избраният езан, след което автоматично дуата след езан.', off: 'Изкл.', sounds: ['Езан звук 1', 'Езан звук 2'] },
    fa: { openBtn: 'باز کردن اذان', title: 'تنظیمات اذان', sub: 'در وقت نماز اذان انتخاب‌شده پخش می‌شود و پس از آن دعای اذان به‌صورت خودکار پخش می‌گردد.', off: 'خاموش', sounds: ['صدای اذان 1', 'صدای اذان 2'] },
    fil: { openBtn: 'Buksan ang Adhan', title: 'Mga Setting ng Adhan', sub: 'Tutugtog ang napiling Adhan sa oras ng salah at susundan agad ng Dua ng Adhan.', off: 'Naka-off', sounds: ['Tunog ng Adhan 1', 'Tunog ng Adhan 2'] },
    hr: { openBtn: 'Otvori ezan', title: 'Postavke ezana', sub: 'U vrijeme namaza uči se odabrani ezan, a zatim automatski dova poslije ezana.', off: 'Isključeno', sounds: ['Zvuk ezana 1', 'Zvuk ezana 2'] },
    he: { openBtn: 'פתח אד׳אן', title: 'הגדרות אד׳אן', sub: 'האד׳אן שנבחר מושמע בזמן התפילה ומיד אחריו תפילת האד׳אן באופן אוטומטי.', off: 'כבוי', sounds: ['קול אד׳אן 1', 'קול אד׳אן 2'] },
    it: { openBtn: 'Apri Adhan', title: 'Impostazioni Adhan', sub: 'L’Adhan scelto suona all’ora di preghiera, seguito automaticamente dalla supplica.', off: 'Spento', sounds: ['Suono Adhan 1', 'Suono Adhan 2'] },
    ja: { openBtn: 'アザーンを開く', title: 'アザーン設定', sub: '礼拝時刻に選択したアザーンが鳴り、続けてアザーンのドゥアーが自動再生されます。', off: 'オフ', sounds: ['アザーン音 1', 'アザーン音 2'] },
    ky: { openBtn: 'Азанды ачуу', title: 'Азан жөндөөлөрү', sub: 'Намаз убактысында тандалган азан окулуп, артынан Азан дубасы автоматтык коюлат.', off: 'Өчүк', sounds: ['Азан үнү 1', 'Азан үнү 2'] },
    ms: { openBtn: 'Buka Azan', title: 'Tetapan Azan', sub: 'Azan pilihan dimainkan tepat waktu solat, diikuti Doa Selepas Azan secara automatik.', off: 'Tutup', sounds: ['Bunyi Azan 1', 'Bunyi Azan 2'] },
    uz: { openBtn: 'Azonni ochish', title: 'Azon sozlamalari', sub: 'Namoz vaqtida tanlangan azon aytiladi, ortidan Azon duosi avtomatik yangraydi.', off: 'Oʻchiq', sounds: ['Azon ovozi 1', 'Azon ovozi 2'] },
    ps: { openBtn: 'اذان خلاص کړئ', title: 'د اذان تنظیمات', sub: 'د لمانځه پر وخت ټاکل شوی اذان غږېږي او ورپسې د اذان دعا په اتومات ډول غږېږي.', off: 'بند', sounds: ['د اذان غږ 1', 'د اذان غږ 2'] },
    sw: { openBtn: 'Fungua Adhana', title: 'Mipangilio ya Adhana', sub: 'Adhana iliyochaguliwa hucheza wakati wa swala, kisha Dua ya Adhana hucheza kiotomatiki.', off: 'Imezimwa', sounds: ['Sauti ya Adhana 1', 'Sauti ya Adhana 2'] },
    el: { openBtn: 'Άνοιγμα Αζάν', title: 'Ρυθμίσεις Αζάν', sub: 'Το επιλεγμένο Αζάν ακούγεται στην ώρα της προσευχής και ακολουθεί αυτόματα η δέηση.', off: 'Κλειστό', sounds: ['Ήχος Αζάν 1', 'Ήχος Αζάν 2'] }
  };

  function getEzanI18n() {
    return EZAN_I18N[CURRENT_LANG] || EZAN_I18N.en || EZAN_I18N.tr;
  }

  let __prayerSoundAlertsCache = null;
  let __alertPreviewAudio = null;
  let __alertPreviewFile = '';
  let __soundPickerActiveVakit = '';
  let __ezanSettingsCache = null;
  let __ezanPreviewAudio = null;
  let __ezanPreviewVakit = '';
  let __dateConvMode = 'g2h';

  function createDefaultPrayerAlerts() {
    const out = {};
    PRAYER_ALERT_VAKIT_KEYS.forEach(function (k) {
      out[k] = { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0], vibrate: false };
    });
    return out;
  }

  function normalizeAlertEntry(raw) {
    const enabled = Boolean(raw && raw.enabled);
    const parsedMin = parseInt(raw && raw.offsetMinutes, 10);
    const offsetMinutes = PRAYER_ALERT_OFFSETS.indexOf(parsedMin) !== -1 ? parsedMin : 0;
    const rawSound = String((raw && raw.soundFile) || '');
    const soundFile = PRAYER_ALERT_SOUNDS.indexOf(rawSound) !== -1 ? rawSound : PRAYER_ALERT_SOUNDS[0];
    const vibrate = Boolean(raw && raw.vibrate);
    return { enabled: enabled, offsetMinutes: offsetMinutes, soundFile: soundFile, vibrate: vibrate };
  }

  function loadPrayerSoundAlerts(forceReload) {
    if (__prayerSoundAlertsCache && !forceReload) return __prayerSoundAlertsCache;
    const merged = createDefaultPrayerAlerts();
    try {
      const savedStr = localStorage.getItem(PRAYER_ALERT_STORAGE_KEY);
      if (savedStr) {
        const parsed = JSON.parse(savedStr);
        if (parsed && typeof parsed === 'object') {
          PRAYER_ALERT_VAKIT_KEYS.forEach(function (k) {
            if (parsed[k]) merged[k] = normalizeAlertEntry(parsed[k]);
          });
        }
      }
    } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.getPrayerSoundAlertsJson === 'function') {
      try {
        const nativeRes = JSON.parse(window.NamazAndroid.getPrayerSoundAlertsJson());
        if (nativeRes && nativeRes.ok && nativeRes.alerts) {
          PRAYER_ALERT_VAKIT_KEYS.forEach(function (k) {
            if (nativeRes.alerts[k]) merged[k] = normalizeAlertEntry(nativeRes.alerts[k]);
          });
          try { localStorage.setItem(PRAYER_ALERT_STORAGE_KEY, JSON.stringify(merged)); } catch (e) {}
        }
      } catch (e) {}
    }
    __prayerSoundAlertsCache = merged;
    return merged;
  }

  function savePrayerSoundAlert(vakitKey, enabled, offsetMinutes, soundFile) {
    if (PRAYER_ALERT_VAKIT_KEYS.indexOf(vakitKey) === -1) return;
    const alerts = loadPrayerSoundAlerts(false);
    const prevVibrate = Boolean(alerts[vakitKey] && alerts[vakitKey].vibrate);
    const entry = normalizeAlertEntry({ enabled: enabled, offsetMinutes: offsetMinutes, soundFile: soundFile, vibrate: prevVibrate });
    alerts[vakitKey] = entry;
    __prayerSoundAlertsCache = alerts;
    try { localStorage.setItem(PRAYER_ALERT_STORAGE_KEY, JSON.stringify(alerts)); } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.setPrayerSoundAlert === 'function') {
      try {
        window.NamazAndroid.setPrayerSoundAlert(vakitKey, entry.enabled, entry.offsetMinutes, entry.soundFile);
      } catch (e) {}
    }
  }

  function savePrayerAlertVibrate(vakitKey, vibrate) {
    if (PRAYER_ALERT_VAKIT_KEYS.indexOf(vakitKey) === -1) return;
    const alerts = loadPrayerSoundAlerts(false);
    const cur = alerts[vakitKey] || { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0], vibrate: false };
    const entry = normalizeAlertEntry({
      enabled: cur.enabled,
      offsetMinutes: cur.offsetMinutes,
      soundFile: cur.soundFile,
      vibrate: Boolean(vibrate)
    });
    alerts[vakitKey] = entry;
    __prayerSoundAlertsCache = alerts;
    try { localStorage.setItem(PRAYER_ALERT_STORAGE_KEY, JSON.stringify(alerts)); } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.setPrayerAlertVibrate === 'function') {
      try {
        window.NamazAndroid.setPrayerAlertVibrate(vakitKey, entry.vibrate);
      } catch (e) {}
    }
  }

  function createDefaultEzanSettings() {
    const out = {};
    EZAN_VAKIT_KEYS.forEach(function (k) {
      out[k] = '';
    });
    return out;
  }

  function normalizeEzanFile(raw) {
    const s = String(raw || '').trim();
    return EZAN_SOUND_FILES.indexOf(s) !== -1 ? s : '';
  }

  function loadEzanSettings(forceReload) {
    if (__ezanSettingsCache && !forceReload) return __ezanSettingsCache;
    const merged = createDefaultEzanSettings();
    try {
      const savedStr = localStorage.getItem(EZAN_STORAGE_KEY);
      if (savedStr) {
        const parsed = JSON.parse(savedStr);
        if (parsed && typeof parsed === 'object') {
          EZAN_VAKIT_KEYS.forEach(function (k) {
            if (typeof parsed[k] === 'string') {
              merged[k] = normalizeEzanFile(parsed[k]);
            }
          });
        }
      }
    } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.getEzanSettingsJson === 'function') {
      try {
        const nativeRes = JSON.parse(window.NamazAndroid.getEzanSettingsJson());
        if (nativeRes && nativeRes.ok && nativeRes.selections) {
          EZAN_VAKIT_KEYS.forEach(function (k) {
            if (typeof nativeRes.selections[k] === 'string') {
              merged[k] = normalizeEzanFile(nativeRes.selections[k]);
            }
          });
          try { localStorage.setItem(EZAN_STORAGE_KEY, JSON.stringify(merged)); } catch (e) {}
        }
      } catch (e) {}
    }
    __ezanSettingsCache = merged;
    return merged;
  }

  function saveEzanSelection(vakitKey, ezanFile) {
    if (EZAN_VAKIT_KEYS.indexOf(vakitKey) === -1) return;
    const settings = loadEzanSettings(false);
    const safeFile = normalizeEzanFile(ezanFile);
    settings[vakitKey] = safeFile;
    __ezanSettingsCache = settings;
    try { localStorage.setItem(EZAN_STORAGE_KEY, JSON.stringify(settings)); } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.setEzanForVakit === 'function') {
      try {
        window.NamazAndroid.setEzanForVakit(vakitKey, safeFile);
      } catch (e) {}
    }
    updateEzanTriggerButtonUi();
  }

  function updateEzanTriggerButtonUi() {
    const btn = el('vakitCalEzanOpenBtn');
    if (!btn) return;
    const settings = loadEzanSettings(false);
    const anyActive = EZAN_VAKIT_KEYS.some(function (k) { return Boolean(settings[k]); });
    btn.classList.toggle('is-active', anyActive);
  }

  function getHijriPartsForGregorian(year, month, day, timeZoneId) {
    try {
      const noonUtc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
      const fmtParts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        timeZone: timeZoneId || 'UTC'
      }).formatToParts(noonUtc);
      let d = 0, m = 0, y = 0;
      fmtParts.forEach(function (p) {
        if (p.type === 'day') d = parseInt(p.value, 10) || 0;
        else if (p.type === 'month') m = parseInt(p.value, 10) || 0;
        else if (p.type === 'year') y = parseInt(p.value, 10) || 0;
      });
      if (y > 1200 && m >= 1 && m <= 12 && d >= 1 && d <= 30) {
        return { day: d, month: m, year: y };
      }
    } catch (e) {}
    return gregorianToHijriTabularJs(year, month, day);
  }

  function hijriToJulianDayJs(hy, hm, hd) {
    return Math.floor((11 * hy + 3) / 30) + 354 * hy + 30 * hm - Math.floor((hm - 1) / 2) + hd + 1948440 - 385;
  }

  function julianDayToGregorianJs(jd) {
    let l = jd + 68569;
    const n = Math.floor((4 * l) / 146097);
    l = l - Math.floor((146097 * n + 3) / 4);
    const i = Math.floor((4000 * (l + 1)) / 1461001);
    l = l - Math.floor((1461 * i) / 4) + 31;
    const j = Math.floor((80 * l) / 2447);
    const day = l - Math.floor((2447 * j) / 80);
    l = Math.floor(j / 11);
    const month = j + 2 - 12 * l;
    const year = 100 * (n - 49) + i + l;
    return { year: year, month: month, day: day };
  }

  function hijriToGregorianExactJs(hy, hm, hd) {
    const baseJd = hijriToJulianDayJs(hy, hm, hd);
    const offsets = [0, -1, 1, -2, 2, -3, 3];
    let bestFallback = null;
    for (let idx = 0; idx < offsets.length; idx += 1) {
      const g = julianDayToGregorianJs(baseJd + offsets[idx]);
      const h = getHijriPartsForGregorian(g.year, g.month, g.day, 'UTC');
      if (h.year === hy && h.month === hm && h.day === hd) {
        return g;
      }
      if (!bestFallback && h.year === hy && h.month === hm && hd === 30 && h.day === 29) {
        bestFallback = g;
      }
    }
    return bestFallback || julianDayToGregorianJs(baseJd);
  }

  function getLocalizedGregorianMonths() {
    const out = [];
    for (let m = 0; m < 12; m += 1) {
      let label = String(m + 1);
      try {
        const dt = new Date(Date.UTC(2026, m, 15, 12, 0, 0));
        const raw = new Intl.DateTimeFormat(LOCALE, { month: 'long', timeZone: 'UTC' }).format(dt);
        if (raw) label = raw.charAt(0).toLocaleUpperCase(LOCALE) + raw.slice(1);
      } catch (e) {}
      out.push(label);
    }
    return out;
  }

  function daysInGregorianMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function closeDateConverterModal() {
    const modal = el('vakitDateConverterModal');
    if (modal) modal.classList.add('hidden');
  }

  function closeConvertedDatePrayerTimesModal() {
    const modal = el('vakitConvTimesModal');
    if (modal) modal.classList.add('hidden');
  }

  function getDateConverterSelection() {
    const daySel = el('convDaySelect');
    const monthSel = el('convMonthSelect');
    const yearSel = el('convYearSelect');
    if (!daySel || !monthSel || !yearSel) return null;

    const d = parseInt(daySel.value, 10) || 1;
    const m = parseInt(monthSel.value, 10) || 1;
    const y = parseInt(yearSel.value, 10) || 2026;
    const hijriMonths = HIJRI_MONTHS_15[CURRENT_LANG] || HIJRI_MONTHS_15.tr;

    let gy = y;
    let gm = m;
    let gd = d;
    let hijriStr = '';

    if (__dateConvMode === 'g2h') {
      const maxD = daysInGregorianMonth(y, m);
      gd = Math.min(d, maxD);
      const hijri = getHijriPartsForGregorian(gy, gm, gd, 'UTC');
      const hMonthName = hijriMonths[hijri.month - 1] || hijriMonths[0];
      hijriStr = hijri.day + ' ' + hMonthName + ' ' + hijri.year;
    } else {
      const greg = hijriToGregorianExactJs(y, m, d);
      gy = greg.year;
      gm = greg.month;
      gd = greg.day;
      const hMonthName = hijriMonths[Math.max(0, Math.min(11, m - 1))] || hijriMonths[0];
      hijriStr = d + ' ' + hMonthName + ' ' + y;
    }

    const pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
    const dateIso = gy + '-' + pad2(gm) + '-' + pad2(gd);
    const noonUtc = new Date(Date.UTC(gy, gm - 1, gd, 12, 0, 0));
    let gregStr = gd + '.' + gm + '.' + gy;
    let weekday = '';
    try {
      gregStr = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(noonUtc);
      const rawWd = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', timeZone: 'UTC' }).format(noonUtc);
      if (rawWd) weekday = rawWd.charAt(0).toLocaleUpperCase(LOCALE) + rawWd.slice(1);
    } catch (e) {}

    return {
      dateIso: dateIso,
      gregStr: gregStr,
      hijriStr: hijriStr,
      weekday: weekday
    };
  }

  function openConvertedDatePrayerTimesModal(info) {
    if (!info || !info.dateIso) return;
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return;

    let parsed = null;
    try {
      parsed = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(info.dateIso));
    } catch (e) {}
    if (!parsed || !parsed.ok || !parsed.times) return;

    const E = TAKVIM_EXTRA_I18N[CURRENT_LANG] || TAKVIM_EXTRA_I18N.tr;
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
    const TR = I18N.timeRows || {};
    const t = parsed.times;
    const loc = parsed.location || getSelectedLocationSafe() || {};
    const locMain = String(loc.district || loc.province || '').trim();
    const locProv = String(loc.province || '').trim();
    const locHeader = (locMain && locProv && locMain !== locProv)
      ? (locMain + ' · ' + locProv)
      : (locMain || locProv);

    let modal = el('vakitConvTimesModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'vakitConvTimesModal';
      modal.className = 'home-vakit-modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'vakitConvTimesTitle');
      modal.innerHTML =
        '<div class="home-vakit-modal-card">' +
          '<div class="home-vakit-modal-header">' +
            '<div class="home-vakit-modal-title-wrap">' +
              '<h3 id="vakitConvTimesTitle" class="home-vakit-modal-title"></h3>' +
              '<p id="vakitConvTimesLoc" class="conv-times-meta-loc"></p>' +
              '<p id="vakitConvTimesGreg" class="conv-times-meta-date"></p>' +
              '<p id="vakitConvTimesHijri" class="conv-times-meta-hijri"></p>' +
            '</div>' +
            '<button id="vakitConvTimesCloseX" class="home-vakit-modal-close-x" type="button" aria-label="Close">×</button>' +
          '</div>' +
          '<div id="vakitConvTimesList" class="conv-times-list"></div>' +
          '<div class="home-vakit-modal-footer">' +
            '<button id="vakitConvTimesCloseBtn" class="btn-secondary" type="button"></button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeConvertedDatePrayerTimesModal();
      });
      const closeX = el('vakitConvTimesCloseX');
      const closeBtn = el('vakitConvTimesCloseBtn');
      if (closeX) closeX.addEventListener('click', closeConvertedDatePrayerTimesModal);
      if (closeBtn) closeBtn.addEventListener('click', closeConvertedDatePrayerTimesModal);
    }

    const titleEl = el('vakitConvTimesTitle');
    const locEl = el('vakitConvTimesLoc');
    const gregEl = el('vakitConvTimesGreg');
    const hijriEl = el('vakitConvTimesHijri');
    const listEl = el('vakitConvTimesList');
    const closeBtn = el('vakitConvTimesCloseBtn');

    if (titleEl) titleEl.textContent = E.convTimesTitle;
    if (locEl) {
      locEl.textContent = locHeader;
      locEl.style.display = locHeader ? '' : 'none';
    }
    if (gregEl) gregEl.textContent = info.weekday ? (info.gregStr + ' · ' + info.weekday) : info.gregStr;
    if (hijriEl) hijriEl.textContent = info.hijriStr;
    if (closeBtn) closeBtn.textContent = M.closeBtn;

    const rows = [
      { label: stripParentheticalLabel(TR.imsak || 'İmsak'), time: t.imsak || '--:--' },
      { label: stripParentheticalLabel(TR.gunes || 'Güneş'), time: t.gunes || '--:--' },
      { label: stripParentheticalLabel(TR.ogle || 'Öğle'), time: t.ogle || '--:--' },
      { label: stripParentheticalLabel(TR.ikindi || 'İkindi'), time: t.ikindi || '--:--' },
      { label: stripParentheticalLabel(TR.aksam || 'Akşam'), time: t.aksam || '--:--' },
      { label: stripParentheticalLabel(TR.yatsi || 'Yatsı'), time: t.yatsi || '--:--' }
    ];

    if (listEl) {
      listEl.innerHTML = '';
      rows.forEach(function (r) {
        const rowEl = document.createElement('div');
        rowEl.className = 'conv-times-row';
        rowEl.innerHTML =
          '<span class="conv-times-name">' + escapeHtml(r.label) + '</span>' +
          '<span class="conv-times-val" dir="ltr">' + escapeHtml(r.time) + '</span>';
        listEl.appendChild(rowEl);
      });
    }

    modal.classList.remove('hidden');
  }

  function updateDateConverterResult() {
    const resVal = el('convResultValue');
    const resSub = el('convResultSub');
    if (!resVal) return;
    const info = getDateConverterSelection();
    if (!info) return;

    if (__dateConvMode === 'g2h') {
      resVal.textContent = info.hijriStr;
    } else {
      resVal.textContent = info.gregStr;
    }
    if (resSub) resSub.textContent = info.weekday;
  }

  function populateDateConverterSelects(initDay, initMonth, initYear) {
    const daySel = el('convDaySelect');
    const monthSel = el('convMonthSelect');
    const yearSel = el('convYearSelect');
    if (!daySel || !monthSel || !yearSel) return;

    const isG2H = __dateConvMode === 'g2h';
    const minY = isG2H ? 1900 : 1318;
    const maxY = isG2H ? 2100 : 1524;
    const selYear = Math.max(minY, Math.min(maxY, initYear));
    const selMonth = Math.max(1, Math.min(12, initMonth));
    const maxDay = isG2H ? daysInGregorianMonth(selYear, selMonth) : 30;
    const selDay = Math.max(1, Math.min(maxDay, initDay));

    yearSel.innerHTML = '';
    for (let y = minY; y <= maxY; y += 1) {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      if (y === selYear) opt.selected = true;
      yearSel.appendChild(opt);
    }

    const months = isG2H ? getLocalizedGregorianMonths() : (HIJRI_MONTHS_15[CURRENT_LANG] || HIJRI_MONTHS_15.tr);
    monthSel.innerHTML = '';
    for (let m = 1; m <= 12; m += 1) {
      const opt = document.createElement('option');
      opt.value = String(m);
      opt.textContent = months[m - 1] || String(m);
      if (m === selMonth) opt.selected = true;
      monthSel.appendChild(opt);
    }

    daySel.innerHTML = '';
    for (let d = 1; d <= maxDay; d += 1) {
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = String(d);
      if (d === selDay) opt.selected = true;
      daySel.appendChild(opt);
    }

    updateDateConverterResult();
  }

  function refreshDateConverterDayCountIfNeeded() {
    if (__dateConvMode !== 'g2h') return;
    const daySel = el('convDaySelect');
    const monthSel = el('convMonthSelect');
    const yearSel = el('convYearSelect');
    if (!daySel || !monthSel || !yearSel) return;
    const y = parseInt(yearSel.value, 10) || 2026;
    const m = parseInt(monthSel.value, 10) || 1;
    const curD = parseInt(daySel.value, 10) || 1;
    const maxD = daysInGregorianMonth(y, m);
    if (daySel.options.length !== maxD) {
      daySel.innerHTML = '';
      const clamped = Math.min(curD, maxD);
      for (let d = 1; d <= maxD; d += 1) {
        const opt = document.createElement('option');
        opt.value = String(d);
        opt.textContent = String(d);
        if (d === clamped) opt.selected = true;
        daySel.appendChild(opt);
      }
    }
  }

  function openDateConverterModal() {
    const T = TAKVIM_ALERT_I18N[CURRENT_LANG] || TAKVIM_ALERT_I18N.tr;
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;

    let modal = el('vakitDateConverterModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'vakitDateConverterModal';
      modal.className = 'home-vakit-modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'vakitDateConvTitle');
      modal.innerHTML =
        '<div class="home-vakit-modal-card">' +
          '<div class="home-vakit-modal-header">' +
            '<div class="home-vakit-modal-title-wrap">' +
              '<h3 id="vakitDateConvTitle" class="home-vakit-modal-title"></h3>' +
            '</div>' +
            '<button id="vakitDateConvCloseX" class="home-vakit-modal-close-x" type="button" aria-label="' + escapeHtml(M.closeBtn) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div class="conv-mode-bar" role="tablist">' +
            '<button id="convModeG2HBtn" class="conv-mode-btn active" type="button" role="tab" aria-selected="true"></button>' +
            '<button id="convModeH2GBtn" class="conv-mode-btn" type="button" role="tab" aria-selected="false"></button>' +
          '</div>' +
          '<div class="conv-fields-grid">' +
            '<label class="conv-field"><span id="convDayLbl" class="conv-field-label"></span><select id="convDaySelect" class="conv-select"></select></label>' +
            '<label class="conv-field"><span id="convMonthLbl" class="conv-field-label"></span><select id="convMonthSelect" class="conv-select"></select></label>' +
            '<label class="conv-field"><span id="convYearLbl" class="conv-field-label"></span><select id="convYearSelect" class="conv-select"></select></label>' +
          '</div>' +
          '<div class="conv-result-box">' +
            '<span id="convResultLbl" class="conv-result-label"></span>' +
            '<div id="convResultValue" class="conv-result-value">-</div>' +
            '<div id="convResultSub" class="conv-result-sub"></div>' +
          '</div>' +
          '<div class="home-vakit-modal-footer conv-modal-footer">' +
            '<button id="vakitDateConvGoBtn" class="btn-primary" type="button"></button>' +
            '<button id="vakitDateConvCloseBtn" class="btn-secondary" type="button"></button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeDateConverterModal();
      });
      const closeX = el('vakitDateConvCloseX');
      const goBtn = el('vakitDateConvGoBtn');
      const closeBtn = el('vakitDateConvCloseBtn');
      if (closeX) closeX.addEventListener('click', closeDateConverterModal);
      if (goBtn) {
        goBtn.addEventListener('click', function () {
          const info = getDateConverterSelection();
          if (info) openConvertedDatePrayerTimesModal(info);
        });
      }
      if (closeBtn) closeBtn.addEventListener('click', closeDateConverterModal);

      const g2hBtn = el('convModeG2HBtn');
      const h2gBtn = el('convModeH2GBtn');
      const setMode = function (mode) {
        __dateConvMode = mode;
        if (g2hBtn) {
          g2hBtn.classList.toggle('active', mode === 'g2h');
          g2hBtn.setAttribute('aria-selected', mode === 'g2h' ? 'true' : 'false');
        }
        if (h2gBtn) {
          h2gBtn.classList.toggle('active', mode === 'h2g');
          h2gBtn.setAttribute('aria-selected', mode === 'h2g' ? 'true' : 'false');
        }
        const parts = String(__vakitCalTodayIso || '').split('-').map(Number);
        const now = new Date();
        const gy = (parts.length === 3 && !isNaN(parts[0])) ? parts[0] : now.getFullYear();
        const gm = (parts.length === 3 && !isNaN(parts[1])) ? parts[1] : (now.getMonth() + 1);
        const gd = (parts.length === 3 && !isNaN(parts[2])) ? parts[2] : now.getDate();
        if (mode === 'g2h') {
          populateDateConverterSelects(gd, gm, gy);
        } else {
          const h = getHijriPartsForGregorian(gy, gm, gd, 'UTC');
          populateDateConverterSelects(h.day, h.month, h.year);
        }
      };
      if (g2hBtn) g2hBtn.addEventListener('click', function () { setMode('g2h'); });
      if (h2gBtn) h2gBtn.addEventListener('click', function () { setMode('h2g'); });

      const daySel = el('convDaySelect');
      const monthSel = el('convMonthSelect');
      const yearSel = el('convYearSelect');
      if (daySel) daySel.addEventListener('change', updateDateConverterResult);
      if (monthSel) monthSel.addEventListener('change', function () {
        refreshDateConverterDayCountIfNeeded();
        updateDateConverterResult();
      });
      if (yearSel) yearSel.addEventListener('change', function () {
        refreshDateConverterDayCountIfNeeded();
        updateDateConverterResult();
      });
    }

    const E = TAKVIM_EXTRA_I18N[CURRENT_LANG] || TAKVIM_EXTRA_I18N.tr;
    const titleEl = el('vakitDateConvTitle');
    const g2hBtn = el('convModeG2HBtn');
    const h2gBtn = el('convModeH2GBtn');
    const dayLbl = el('convDayLbl');
    const monthLbl = el('convMonthLbl');
    const yearLbl = el('convYearLbl');
    const resLbl = el('convResultLbl');
    const goBtn = el('vakitDateConvGoBtn');
    const closeBtn = el('vakitDateConvCloseBtn');
    if (titleEl) titleEl.textContent = T.convTitle;
    if (g2hBtn) g2hBtn.textContent = T.convGregToHijri;
    if (h2gBtn) h2gBtn.textContent = T.convHijriToGreg;
    if (dayLbl) dayLbl.textContent = T.convDay;
    if (monthLbl) monthLbl.textContent = T.convMonth;
    if (yearLbl) yearLbl.textContent = T.convYear;
    if (resLbl) resLbl.textContent = T.convResult;
    if (goBtn) goBtn.textContent = E.convGoBtn;
    if (closeBtn) closeBtn.textContent = M.closeBtn;

    __dateConvMode = 'g2h';
    if (g2hBtn) { g2hBtn.classList.add('active'); g2hBtn.setAttribute('aria-selected', 'true'); }
    if (h2gBtn) { h2gBtn.classList.remove('active'); h2gBtn.setAttribute('aria-selected', 'false'); }

    const parts = String(__vakitCalTodayIso || '').split('-').map(Number);
    const now = new Date();
    const gy = (parts.length === 3 && !isNaN(parts[0])) ? parts[0] : now.getFullYear();
    const gm = (parts.length === 3 && !isNaN(parts[1])) ? parts[1] : (now.getMonth() + 1);
    const gd = (parts.length === 3 && !isNaN(parts[2])) ? parts[2] : now.getDate();
    populateDateConverterSelects(gd, gm, gy);

    modal.classList.remove('hidden');
  }

  function updateSoundPreviewButtonsUi() {
    const T = TAKVIM_ALERT_I18N[CURRENT_LANG] || TAKVIM_ALERT_I18N.tr;
    document.querySelectorAll('#vakitSoundPickerList .sound-preview-btn').forEach(function (btn) {
      const file = btn.getAttribute('data-sound-file') || '';
      const isPlaying = Boolean(__alertPreviewFile && __alertPreviewFile === file);
      btn.classList.toggle('is-playing', isPlaying);
      btn.innerHTML = isPlaying
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg><span>' + escapeHtml(T.previewStop) + '</span>'
        : '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + escapeHtml(T.previewPlay) + '</span>';
    });
  }

  window.__namazOnPreviewSoundFinished = function () {
    __alertPreviewFile = '';
    updateSoundPreviewButtonsUi();
  };

  function stopAlertSoundPreview() {
    if (__alertPreviewAudio) {
      try {
        __alertPreviewAudio.pause();
        __alertPreviewAudio.currentTime = 0;
      } catch (e) {}
      __alertPreviewAudio = null;
    }
    if (window.NamazAndroid && typeof window.NamazAndroid.stopPrayerAlertSoundPreview === 'function') {
      try { window.NamazAndroid.stopPrayerAlertSoundPreview(); } catch (e) {}
    }
    __alertPreviewFile = '';
    updateSoundPreviewButtonsUi();
  }

  function playAlertSoundPreview(soundFile) {
    stopEzanSoundPreview();
    if (__alertPreviewFile && __alertPreviewFile === soundFile) {
      stopAlertSoundPreview();
      return;
    }
    stopAlertSoundPreview();
    __alertPreviewFile = soundFile;
    updateSoundPreviewButtonsUi();

    // On native iOS WKWebView, prefer Swift AVAudioPlayer via namazNative bridge
    if (window.NamazAndroid &&
        typeof window.NamazAndroid.isNativeIosApp === 'function' &&
        window.NamazAndroid.isNativeIosApp() === true &&
        typeof window.NamazAndroid.previewPrayerAlertSound === 'function') {
      try {
        if (window.NamazAndroid.previewPrayerAlertSound(soundFile)) {
          return;
        }
      } catch (e) {}
    }

    try {
      const audio = new Audio(ASSET_BASE + 'ses/bildirim/' + soundFile);
      __alertPreviewAudio = audio;
      audio.onended = function () {
        if (__alertPreviewAudio === audio) {
          __alertPreviewAudio = null;
          __alertPreviewFile = '';
          updateSoundPreviewButtonsUi();
        }
      };
      audio.onerror = function () {
        if (__alertPreviewAudio === audio) {
          __alertPreviewAudio = null;
          if (window.NamazAndroid && typeof window.NamazAndroid.previewPrayerAlertSound === 'function') {
            try { window.NamazAndroid.previewPrayerAlertSound(soundFile); } catch (e) {}
          }
          __alertPreviewFile = '';
          updateSoundPreviewButtonsUi();
        }
      };
      const playProm = audio.play();
      if (playProm && typeof playProm.catch === 'function') {
        playProm.catch(function () {
          if (window.NamazAndroid && typeof window.NamazAndroid.previewPrayerAlertSound === 'function') {
            try { window.NamazAndroid.previewPrayerAlertSound(soundFile); } catch (e) {}
          }
          __alertPreviewAudio = null;
          __alertPreviewFile = '';
          updateSoundPreviewButtonsUi();
        });
      }
    } catch (e) {
      if (window.NamazAndroid && typeof window.NamazAndroid.previewPrayerAlertSound === 'function') {
        try { window.NamazAndroid.previewPrayerAlertSound(soundFile); } catch (err) {}
      }
      __alertPreviewFile = '';
      updateSoundPreviewButtonsUi();
    }
  }

  function closePrayerSoundPickerModal() {
    stopAlertSoundPreview();
    const modal = el('vakitSoundPickerModal');
    if (modal) modal.classList.add('hidden');
    __soundPickerActiveVakit = '';
  }

  function openPrayerSoundPickerModal(vakitKey, vakitLabel) {
    const T = TAKVIM_ALERT_I18N[CURRENT_LANG] || TAKVIM_ALERT_I18N.tr;
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
    __soundPickerActiveVakit = vakitKey;
    stopAlertSoundPreview();

    let modal = el('vakitSoundPickerModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'vakitSoundPickerModal';
      modal.className = 'home-vakit-modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'vakitSoundPickerTitle');
      modal.innerHTML =
        '<div class="home-vakit-modal-card">' +
          '<div class="home-vakit-modal-header">' +
            '<div class="home-vakit-modal-title-wrap">' +
              '<h3 id="vakitSoundPickerTitle" class="home-vakit-modal-title"></h3>' +
              '<p id="vakitSoundPickerSub" class="home-vakit-modal-sub"></p>' +
            '</div>' +
            '<button id="vakitSoundPickerCloseX" class="home-vakit-modal-close-x" type="button" aria-label="' + escapeHtml(M.closeBtn) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div id="vakitSoundPickerList" class="sound-picker-list"></div>' +
          '<div class="home-vakit-modal-footer">' +
            '<button id="vakitSoundPickerCloseBtn" class="btn-secondary" type="button"></button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closePrayerSoundPickerModal();
      });
      const closeX = el('vakitSoundPickerCloseX');
      const closeBtn = el('vakitSoundPickerCloseBtn');
      if (closeX) closeX.addEventListener('click', closePrayerSoundPickerModal);
      if (closeBtn) closeBtn.addEventListener('click', closePrayerSoundPickerModal);
    }

    const titleEl = el('vakitSoundPickerTitle');
    const subEl = el('vakitSoundPickerSub');
    const listEl = el('vakitSoundPickerList');
    const closeBtn = el('vakitSoundPickerCloseBtn');
    if (titleEl) titleEl.textContent = T.soundPickerTitle;
    if (subEl) subEl.textContent = vakitLabel || '';
    if (closeBtn) closeBtn.textContent = M.closeBtn;

    const alerts = loadPrayerSoundAlerts(false);
    const curCfg = alerts[vakitKey] || { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0] };

    if (listEl) {
      listEl.innerHTML = '';
      PRAYER_ALERT_SOUNDS.forEach(function (file, idx) {
        const isSel = curCfg.soundFile === file;
        const soundLabel = (T.soundNames && T.soundNames[idx]) || ('Bildirim Sesi ' + (idx + 1));
        const row = document.createElement('div');
        row.className = isSel ? 'sound-picker-row is-selected' : 'sound-picker-row';
        row.setAttribute('role', 'radio');
        row.setAttribute('aria-checked', isSel ? 'true' : 'false');
        row.innerHTML =
          '<div class="sound-picker-main">' +
            '<span class="sound-picker-radio" aria-hidden="true"></span>' +
            '<span class="sound-picker-name">' + escapeHtml(soundLabel) + '</span>' +
          '</div>' +
          '<button type="button" class="sound-preview-btn" data-sound-file="' + escapeHtml(file) + '"></button>';

        row.addEventListener('click', function (ev) {
          if (ev && ev.target && ev.target.closest && ev.target.closest('.sound-preview-btn')) return;
          const latest = loadPrayerSoundAlerts(false)[vakitKey] || curCfg;
          savePrayerSoundAlert(vakitKey, latest.enabled, latest.offsetMinutes, file);
          listEl.querySelectorAll('.sound-picker-row').forEach(function (r, rIdx) {
            const active = rIdx === idx;
            r.classList.toggle('is-selected', active);
            r.setAttribute('aria-checked', active ? 'true' : 'false');
          });
        });

        const prevBtn = row.querySelector('.sound-preview-btn');
        if (prevBtn) {
          prevBtn.addEventListener('click', function (ev) {
            if (ev) ev.stopPropagation();
            playAlertSoundPreview(file);
          });
        }
        listEl.appendChild(row);
      });
      updateSoundPreviewButtonsUi();
    }

    modal.classList.remove('hidden');
  }

  function updateEzanPreviewButtonsUi() {
    const T = TAKVIM_ALERT_I18N[CURRENT_LANG] || TAKVIM_ALERT_I18N.tr;
    const settings = loadEzanSettings(false);
    document.querySelectorAll('#vakitEzanList .ezan-preview-btn').forEach(function (btn) {
      const vakitKey = btn.getAttribute('data-ezan-vakit') || '';
      const selectedFile = settings[vakitKey] || '';
      const isPlaying = Boolean(__ezanPreviewVakit && __ezanPreviewVakit === vakitKey && selectedFile);
      btn.disabled = !selectedFile;
      btn.classList.toggle('is-playing', isPlaying);
      btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      btn.innerHTML = isPlaying
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg><span>' + escapeHtml(T.previewStop) + '</span>'
        : '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + escapeHtml(T.previewPlay) + '</span>';
    });
  }

  window.__namazOnEzanPreviewFinished = function () {
    __ezanPreviewVakit = '';
    updateEzanPreviewButtonsUi();
  };

  function stopEzanSoundPreview() {
    if (__ezanPreviewAudio) {
      try {
        __ezanPreviewAudio.pause();
        __ezanPreviewAudio.currentTime = 0;
      } catch (e) {}
      __ezanPreviewAudio = null;
    }
    if (window.NamazAndroid && typeof window.NamazAndroid.stopEzanSoundPreview === 'function') {
      try { window.NamazAndroid.stopEzanSoundPreview(); } catch (e) {}
    }
    __ezanPreviewVakit = '';
    updateEzanPreviewButtonsUi();
  }

  function playEzanSoundPreview(vakitKey, ezanFile) {
    const safeFile = normalizeEzanFile(ezanFile);
    if (!safeFile) {
      stopEzanSoundPreview();
      return;
    }
    if (__ezanPreviewVakit && __ezanPreviewVakit === vakitKey) {
      stopEzanSoundPreview();
      return;
    }
    stopAlertSoundPreview();
    stopAlarmRingtonePreview();
    stopEzanSoundPreview();
    __ezanPreviewVakit = vakitKey;
    updateEzanPreviewButtonsUi();

    if (window.NamazAndroid &&
        typeof window.NamazAndroid.isNativeIosApp === 'function' &&
        window.NamazAndroid.isNativeIosApp() === true &&
        typeof window.NamazAndroid.previewEzanSound === 'function') {
      try {
        if (window.NamazAndroid.previewEzanSound(safeFile)) {
          return;
        }
      } catch (e) {}
    }

    try {
      const audio = new Audio(ASSET_BASE + 'ses/ezan/' + safeFile);
      __ezanPreviewAudio = audio;
      audio.onended = function () {
        if (__ezanPreviewAudio === audio) {
          __ezanPreviewAudio = null;
          __ezanPreviewVakit = '';
          updateEzanPreviewButtonsUi();
        }
      };
      audio.onerror = function () {
        if (__ezanPreviewAudio === audio) {
          __ezanPreviewAudio = null;
          if (window.NamazAndroid && typeof window.NamazAndroid.previewEzanSound === 'function') {
            try { window.NamazAndroid.previewEzanSound(safeFile); } catch (e) {}
          }
          __ezanPreviewVakit = '';
          updateEzanPreviewButtonsUi();
        }
      };
      const playProm = audio.play();
      if (playProm && typeof playProm.catch === 'function') {
        playProm.catch(function () {
          if (window.NamazAndroid && typeof window.NamazAndroid.previewEzanSound === 'function') {
            try { window.NamazAndroid.previewEzanSound(safeFile); } catch (e) {}
          }
          __ezanPreviewAudio = null;
          __ezanPreviewVakit = '';
          updateEzanPreviewButtonsUi();
        });
      }
    } catch (e) {
      if (window.NamazAndroid && typeof window.NamazAndroid.previewEzanSound === 'function') {
        try { window.NamazAndroid.previewEzanSound(safeFile); } catch (err) {}
      }
      __ezanPreviewVakit = '';
      updateEzanPreviewButtonsUi();
    }
  }

  function closeEzanSettingsModal() {
    stopEzanSoundPreview();
    const modal = el('vakitEzanModal');
    if (modal) modal.classList.add('hidden');
  }

  function openEzanSettingsModal() {
    const E = getEzanI18n();
    const M = HOME_VAKIT_MODAL_I18N[CURRENT_LANG] || HOME_VAKIT_MODAL_I18N.tr;
    const TR = I18N.timeRows || {};
    stopAlertSoundPreview();
    stopAlarmRingtonePreview();
    stopEzanSoundPreview();

    let modal = el('vakitEzanModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'vakitEzanModal';
      modal.className = 'home-vakit-modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'vakitEzanModalTitle');
      modal.innerHTML =
        '<div class="home-vakit-modal-card">' +
          '<div class="home-vakit-modal-header">' +
            '<div class="home-vakit-modal-title-wrap">' +
              '<h3 id="vakitEzanModalTitle" class="home-vakit-modal-title"></h3>' +
              '<p id="vakitEzanModalSub" class="home-vakit-modal-sub"></p>' +
            '</div>' +
            '<button id="vakitEzanModalCloseX" class="home-vakit-modal-close-x" type="button" aria-label="' + escapeHtml(M.closeBtn) + '">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div id="vakitEzanList" class="ezan-vakit-list"></div>' +
          '<div class="home-vakit-modal-footer">' +
            '<button id="vakitEzanModalCloseBtn" class="btn-secondary" type="button"></button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeEzanSettingsModal();
      });
      const closeX = el('vakitEzanModalCloseX');
      const closeBtn = el('vakitEzanModalCloseBtn');
      if (closeX) closeX.addEventListener('click', closeEzanSettingsModal);
      if (closeBtn) closeBtn.addEventListener('click', closeEzanSettingsModal);
    }

    const titleEl = el('vakitEzanModalTitle');
    const subEl = el('vakitEzanModalSub');
    const listEl = el('vakitEzanList');
    const closeBtn = el('vakitEzanModalCloseBtn');
    if (titleEl) titleEl.textContent = E.title;
    if (subEl) subEl.textContent = E.sub;
    if (closeBtn) closeBtn.textContent = M.closeBtn;

    const settings = loadEzanSettings(true);
    const vakitDefs = [
      { key: 'sabah', label: (VAKITLER.sabah && VAKITLER.sabah.name) || stripParentheticalLabel(TR.imsak || 'Sabah') },
      { key: 'ogle', label: (VAKITLER.ogle && VAKITLER.ogle.name) || TR.ogle || 'Öğle' },
      { key: 'ikindi', label: (VAKITLER.ikindi && VAKITLER.ikindi.name) || TR.ikindi || 'İkindi' },
      { key: 'aksam', label: (VAKITLER.aksam && VAKITLER.aksam.name) || TR.aksam || 'Akşam' },
      { key: 'yatsi', label: (VAKITLER.yatsi && VAKITLER.yatsi.name) || TR.yatsi || 'Yatsı' }
    ];

    if (listEl) {
      listEl.innerHTML = '';
      vakitDefs.forEach(function (item) {
        const curFile = settings[item.key] || '';
        const row = document.createElement('div');
        row.className = 'ezan-vakit-row';

        let optsHtml = '<option value="">' + escapeHtml(E.off) + '</option>';
        EZAN_SOUND_FILES.forEach(function (file, idx) {
          const sLabel = (E.sounds && E.sounds[idx]) || ('Ezan ' + (idx + 1));
          optsHtml += '<option value="' + escapeHtml(file) + '"' + (curFile === file ? ' selected' : '') + '>' + escapeHtml(sLabel) + '</option>';
        });

        row.innerHTML =
          '<span class="ezan-vakit-name">' + escapeHtml(item.label) + '</span>' +
          '<div class="ezan-vakit-controls">' +
            '<select class="form-select ezan-vakit-select" data-ezan-vakit="' + escapeHtml(item.key) + '" aria-label="' + escapeHtml(item.label) + '">' +
              optsHtml +
            '</select>' +
            '<button type="button" class="sound-preview-btn ezan-preview-btn" data-ezan-vakit="' + escapeHtml(item.key) + '"></button>' +
          '</div>';

        const sel = row.querySelector('.ezan-vakit-select');
        const prevBtn = row.querySelector('.ezan-preview-btn');
        if (sel) {
          sel.addEventListener('change', function () {
            const chosen = normalizeEzanFile(sel.value);
            if (__ezanPreviewVakit === item.key) {
              stopEzanSoundPreview();
            }
            saveEzanSelection(item.key, chosen);
            updateEzanPreviewButtonsUi();
          });
        }
        if (prevBtn) {
          prevBtn.addEventListener('click', function (ev) {
            if (ev) ev.stopPropagation();
            const chosen = sel ? normalizeEzanFile(sel.value) : (loadEzanSettings(false)[item.key] || '');
            if (!chosen) return;
            playEzanSoundPreview(item.key, chosen);
          });
        }
        listEl.appendChild(row);
      });
      updateEzanPreviewButtonsUi();
    }

    modal.classList.remove('hidden');
  }

  function buildAlertBellSvg(isOn) {
    if (isOn) {
      return '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 22a2.2 2.2 0 0 0 2.15-1.75h-4.3A2.2 2.2 0 0 0 12 22zm6.4-6v-4.6c0-3.05-1.63-5.6-4.5-6.28V4.4a1.9 1.9 0 0 0-3.8 0v.72C7.22 5.8 5.6 8.34 5.6 11.4V16l-1.5 1.5a.8.8 0 0 0 .56 1.37h14.68a.8.8 0 0 0 .56-1.37L18.4 16z"/>' +
        '<path d="M4.2 7.2a.85.85 0 0 1 1.15.32 6.8 6.8 0 0 0-.65 2.18.85.85 0 1 1-1.68-.26 8.4 8.4 0 0 1 .86-2.74.85.85 0 0 1 .32-.5zm15.6 0a.85.85 0 0 1 .32.5 8.4 8.4 0 0 1 .86 2.74.85.85 0 1 1-1.68.26 6.8 6.8 0 0 0-.65-2.18.85.85 0 0 1 1.15-.32z" opacity="0.85"/>' +
      '</svg>';
    }
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 22a2.2 2.2 0 0 0 2.15-1.75h-4.3A2.2 2.2 0 0 0 12 22zm6.4-6v-4.6c0-3.05-1.63-5.6-4.5-6.28V4.4a1.9 1.9 0 0 0-3.8 0v.72C7.22 5.8 5.6 8.34 5.6 11.4V16l-1.5 1.5a.8.8 0 0 0 .56 1.37h14.68a.8.8 0 0 0 .56-1.37L18.4 16z"/>' +
    '</svg>';
  }

  function buildAlertSpeakerSvg() {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M3 9v6h4l5 4.5V4.5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.49 4.49 0 0 0 16.5 12zm-2.5-8.77v2.06A7 7 0 0 1 14 18.7v2.06a9 9 0 0 0 0-17.53z"/>' +
    '</svg>';
  }

  function buildAlertVibrateSvg() {
    return '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M0 15h2V9H0v6zm3 2h2V7H3v10zm19-8v6h2V9h-2zm-3 8h2V7h-2v10zM16.5 3h-9C6.67 3 6 3.67 6 4.5v15c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5zM16 19H8V5h8v14z"/>' +
    '</svg>';
  }

  const VAKIT_CAL_MAX_OFFSET = 90;
  let __vakitActiveTab = 'location';
  let __vakitCalOffsetDays = 0;
  let __vakitCalTimer = null;
  let __vakitCalCurrentTimes = null;
  let __vakitCalTodayIso = '';

  const QIBLA_MODERN_I18N = {
    tr: { modeUpright: 'Dik Görünüm', modeClassic: 'Klasik Pusula', locPrefix: 'Seçili Konum', srcHighAcc: 'Yüksek Hassasiyet', srcOnlineCity: 'Seçili Şehir', srcOfflineCity: 'Çevrimdışı • Seçili Şehir', uprightHint: 'Telefonu karşınızda dik tutarak yavaşça dönün', calibWarn: 'Telefonu 8 şeklinde çevirerek kalibre edin', staticNorthTpl: 'Pusula sensörü yok. Kuzeyden {deg}° saat yönünde' },
    en: { modeUpright: 'Upright View', modeClassic: 'Classic Compass', locPrefix: 'Selected Location', srcHighAcc: 'High Accuracy', srcOnlineCity: 'Selected City', srcOfflineCity: 'Offline • Selected City', uprightHint: 'Hold your phone upright in front of you and turn slowly', calibWarn: 'Move phone in a figure-8 motion to calibrate', staticNorthTpl: 'Compass sensor unavailable. {deg}° clockwise from North' },
    ru: { modeUpright: 'Вертикально', modeClassic: 'Классический', locPrefix: 'Выбранный город', srcHighAcc: 'Высокая точность', srcOnlineCity: 'Выбранный город', srcOfflineCity: 'Офлайн • Выбранный город', uprightHint: 'Держите телефон вертикально перед собой и плавно поворачивайтесь', calibWarn: 'Опишите телефоном восьмёрку для калибровки', staticNorthTpl: 'Датчик компаса недоступен. {deg}° по часовой от Севера' },
    ar: { modeUpright: 'الوضع العمودي', modeClassic: 'البوصلة الكلاسيكية', locPrefix: 'الموقع المحدد', srcHighAcc: 'دقة عالية', srcOnlineCity: 'المدينة المحددة', srcOfflineCity: 'دون إنترنت • المدينة المحددة', uprightHint: 'أمسك الهاتف عمودياً أمامك واستدر ببطء نحو القبلة', calibWarn: 'حرّك الهاتف بشكل الرقم 8 للمعايرة', staticNorthTpl: 'مستشعر البوصلة غير متوفر. {deg}° باتجاه عقارب الساعة من الشمال' },
    de: { modeUpright: 'Aufrecht', modeClassic: 'Klassisch', locPrefix: 'Ausgewählter Ort', srcHighAcc: 'Hohe Genauigkeit', srcOnlineCity: 'Ausgewählte Stadt', srcOfflineCity: 'Offline • Ausgewählte Stadt', uprightHint: 'Halten Sie das Telefon aufrecht vor sich und drehen Sie sich langsam', calibWarn: 'Telefon zur Kalibrierung in einer 8 bewegen', staticNorthTpl: 'Kein Kompasssensor. {deg}° im Uhrzeigersinn von Norden' },
    fr: { modeUpright: 'Vue verticale', modeClassic: 'Boussole classique', locPrefix: 'Lieu sélectionné', srcHighAcc: 'Haute précision', srcOnlineCity: 'Ville sélectionnée', srcOfflineCity: 'Hors ligne • Ville sélectionnée', uprightHint: 'Tenez le téléphone droit devant vous et tournez lentement', calibWarn: 'Faites un mouvement en 8 pour calibrer', staticNorthTpl: 'Capteur indisponible. {deg}° dans le sens horaire depuis le Nord' },
    es: { modeUpright: 'Vista vertical', modeClassic: 'Brújula clásica', locPrefix: 'Ubicación seleccionada', srcHighAcc: 'Alta precisión', srcOnlineCity: 'Ciudad seleccionada', srcOfflineCity: 'Sin conexión • Ciudad seleccionada', uprightHint: 'Sostenga el teléfono vertical frente a usted y gire suavemente', calibWarn: 'Mueva el teléfono en forma de 8 para calibrar', staticNorthTpl: 'Sin sensor de brújula. {deg}° en sentido horario desde el Norte' },
    pt: { modeUpright: 'Modo Vertical', modeClassic: 'Bússola Clássica', locPrefix: 'Local selecionado', srcHighAcc: 'Alta precisão', srcOnlineCity: 'Cidade selecionada', srcOfflineCity: 'Offline • Cidade selecionada', uprightHint: 'Segure o telefone na vertical à sua frente e gire devagar', calibWarn: 'Mova o telefone em formato de 8 para calibrar', staticNorthTpl: 'Sensor indisponível. {deg}° no sentido horário a partir do Norte' },
    zh: { modeUpright: '竖直视图', modeClassic: '经典指南针', locPrefix: '已选位置', srcHighAcc: '高精度', srcOnlineCity: '已选城市', srcOfflineCity: '离线 • 已选城市', uprightHint: '请将手机竖直举在身前并缓慢转身', calibWarn: '请将手机画“8”字进行校准', staticNorthTpl: '无指南针传感器。从正北顺时针 {deg}°' },
    ku: { modeUpright: 'Dîtina Tîk', modeClassic: 'Pûsulaya Klasîk', locPrefix: 'Cihê Hilbijartî', srcHighAcc: 'Hestiyariya Bilind', srcOnlineCity: 'Bajarê Hilbijartî', srcOfflineCity: 'Bê înternet • Bajarê Hilbijartî', uprightHint: 'Telefonê li ber xwe tîk bigirin û hêdî bizivirin', calibWarn: 'Ji bo kalîbrasyonê telefonê bi şiklê 8 bizivirînin', staticNorthTpl: 'Sensora pûsulayê tune. Ji Bakur {deg}° bi aliyê saetê ve' },
    hi: { modeUpright: 'सीधा दृश्य', modeClassic: 'क्लासिक कंपास', locPrefix: 'चयनित स्थान', srcHighAcc: 'उच्च सटीकता', srcOnlineCity: 'चयनित शहर', srcOfflineCity: 'ऑफ़लाइन • चयनित शहर', uprightHint: 'फ़ोन को अपने सामने सीधा पकड़ें और धीरे-धीरे घूमें', calibWarn: 'कैलिब्रेट करने के लिए फ़ोन को 8 के आकार में घुमाएँ', staticNorthTpl: 'कंपास सेंसर उपलब्ध नहीं। उत्तर से दक्षिणावर्त {deg}°' },
    ur: { modeUpright: 'عمودی منظر', modeClassic: 'کلاسک قبلہ نما', locPrefix: 'منتخب مقام', srcHighAcc: 'اعلیٰ درستگی', srcOnlineCity: 'منتخب شہر', srcOfflineCity: 'آف لائن • منتخب شہر', uprightHint: 'فون کو اپنے سامنے سیدھا پکڑیں اور آہستہ گھومیں', calibWarn: 'کیلیبریشن کے لیے فون کو 8 کی شکل میں گھمائیں', staticNorthTpl: 'کمپاس سینسر دستیاب نہیں۔ شمال سے گھڑی کی سمت {deg}°' },
    bn: { modeUpright: 'সোজা ভিউ', modeClassic: 'ক্লাসিক কম্পাস', locPrefix: 'নির্বাচিত অবস্থান', srcHighAcc: 'উচ্চ নির্ভুলতা', srcOnlineCity: 'নির্বাচিত শহর', srcOfflineCity: 'অফলাইন • নির্বাচিত শহর', uprightHint: 'ফোনটি আপনার সামনে সোজা ধরে ধীরে ধীরে ঘুরুন', calibWarn: 'ক্যালিব্রেট করতে ফোনটি ৮-এর মতো ঘোরান', staticNorthTpl: 'কম্পাস সেন্সর নেই। উত্তর থেকে ঘড়ির কাঁটার দিকে {deg}°' },
    id: { modeUpright: 'Mode Tegak', modeClassic: 'Kompas Klasik', locPrefix: 'Lokasi Terpilih', srcHighAcc: 'Akurasi Tinggi', srcOnlineCity: 'Kota Terpilih', srcOfflineCity: 'Offline • Kota Terpilih', uprightHint: 'Pegang ponsel tegak di depan Anda lalu putar perlahan', calibWarn: 'Gerakkan ponsel membentuk angka 8 untuk kalibrasi', staticNorthTpl: 'Sensor kompas tidak tersedia. {deg}° searah jarum jam dari Utara' },
    ko: { modeUpright: '세로 보기', modeClassic: '클래식 나침반', locPrefix: '선택된 위치', srcHighAcc: '높은 정확도', srcOnlineCity: '선택된 도시', srcOfflineCity: '오프라인 • 선택된 도시', uprightHint: '휴대폰을 눈높이로 세워 들고 천천히 회전하세요', calibWarn: '휴대폰을 8자 모양으로 흔들어 보정하세요', staticNorthTpl: '나침반 센서 없음. 북쪽에서 시계 방향 {deg}°' },
    sq: { modeUpright: 'Pamje vertikale', modeClassic: 'Busull klasike', locPrefix: 'Vendndodhja', srcHighAcc: 'Saktësi e lartë', srcOnlineCity: 'Qyteti i zgjedhur', srcOfflineCity: 'Offline • Qyteti i zgjedhur', uprightHint: 'Mbajeni telefonin drejt para vetes dhe rrotullohuni ngadalë', calibWarn: 'Lëvizeni telefonin në formë 8 për kalibrim', staticNorthTpl: 'Pa sensor busulle. {deg}° në drejtim orar nga Veriu' },
    az: { modeUpright: 'Dik Görünüş', modeClassic: 'Klassik Kompas', locPrefix: 'Seçilmiş Məkan', srcHighAcc: 'Yüksək Dəqiqlik', srcOnlineCity: 'Seçilmiş Şəhər', srcOfflineCity: 'Oflayn • Seçilmiş Şəhər', uprightHint: 'Telefonu qarşınızda dik tutaraq yavaşca dönün', calibWarn: 'Kalibrasiya üçün telefonu 8 şəklində çevirin', staticNorthTpl: 'Kompas sensoru yoxdur. Şimaldan saat əqrəbi yönündə {deg}°' },
    bg: { modeUpright: 'Изправен изглед', modeClassic: 'Класически', locPrefix: 'Избрано място', srcHighAcc: 'Висока точност', srcOnlineCity: 'Избран град', srcOfflineCity: 'Офлайн • Избран град', uprightHint: 'Дръжте телефона изправен пред себе си и се завъртете бавно', calibWarn: 'Движете телефона във форма на 8 за калибриране', staticNorthTpl: 'Няма компасен сензор. {deg}° по часовника от Север' },
    fa: { modeUpright: 'نمای عمودی', modeClassic: 'قطب‌نمای کلاسیک', locPrefix: 'مکان انتخاب‌شده', srcHighAcc: 'دقت بالا', srcOnlineCity: 'شهر انتخاب‌شده', srcOfflineCity: 'آفلاین • شهر انتخاب‌شده', uprightHint: 'گوشی را به‌صورت عمودی مقابل خود بگیرید و آرام بچرخید', calibWarn: 'برای کالیبراسیون گوشی را به شکل ۸ حرکت دهید', staticNorthTpl: 'حسگر قطب‌نما موجود نیست. {deg}° ساعت‌گرد از شمال' },
    fil: { modeUpright: 'Patayong View', modeClassic: 'Klasikong Kumpas', locPrefix: 'Napiling Lokasyon', srcHighAcc: 'Mataas na Katumpakan', srcOnlineCity: 'Napiling Lungsod', srcOfflineCity: 'Offline • Napiling Lungsod', uprightHint: 'Hawakan nang patayo ang telepono sa harap mo at umikot nang dahan-dahan', calibWarn: 'Igalaw ang telepono nang hugis-8 para ma-calibrate', staticNorthTpl: 'Walang sensor ng kumpas. {deg}° pakanan mula sa Hilaga' },
    hr: { modeUpright: 'Uspravni prikaz', modeClassic: 'Klasični kompas', locPrefix: 'Odabrana lokacija', srcHighAcc: 'Visoka preciznost', srcOnlineCity: 'Odabrani grad', srcOfflineCity: 'Offline • Odabrani grad', uprightHint: 'Držite telefon uspravno ispred sebe i polako se okrećite', calibWarn: 'Pomičite telefon u obliku broja 8 za kalibraciju', staticNorthTpl: 'Nema senzora kompasa. {deg}° u smjeru kazaljke od Sjevera' },
    he: { modeUpright: 'תצוגה אנכית', modeClassic: 'מצפן קלאסי', locPrefix: 'מיקום נבחר', srcHighAcc: 'דיוק גבוה', srcOnlineCity: 'עיר נבחרת', srcOfflineCity: 'ללא אינטרנט • עיר נבחרת', uprightHint: 'החזק את הטלפון זקוף מולך והסתובב לאט', calibWarn: 'הזז את הטלפון בתנועת הספרה 8 לכיול', staticNorthTpl: 'חיישן מצפן אינו זמין. {deg}° בכיוון השעון מהצפון' },
    it: { modeUpright: 'Vista Verticale', modeClassic: 'Bussola Classica', locPrefix: 'Posizione scelta', srcHighAcc: 'Alta precisione', srcOnlineCity: 'Città scelta', srcOfflineCity: 'Offline • Città scelta', uprightHint: 'Tieni il telefono in verticale davanti a te e ruota lentamente', calibWarn: 'Muovi il telefono a forma di 8 per calibrare', staticNorthTpl: 'Sensore bussola assente. {deg}° in senso orario da Nord' },
    ja: { modeUpright: '縦持ちビュー', modeClassic: 'クラシック', locPrefix: '選択中の場所', srcHighAcc: '高精度', srcOnlineCity: '選択した都市', srcOfflineCity: 'オフライン • 選択都市', uprightHint: 'スマホを目の前に縦に構えてゆっくり回ってください', calibWarn: 'スマホを8の字に動かして調整してください', staticNorthTpl: 'コンパスセンサーなし。北から時計回りに {deg}°' },
    ky: { modeUpright: 'Тик көрүнүш', modeClassic: 'Классикалык', locPrefix: 'Тандалган жай', srcHighAcc: 'Жогорку тактык', srcOnlineCity: 'Тандалган шаар', srcOfflineCity: 'Офлайн • Тандалган шаар', uprightHint: 'Телефонду алдыңызда тик кармап акырын бурулуңуз', calibWarn: 'Калибрлөө үчүн телефонду 8 түрүндө айлантыңыз', staticNorthTpl: 'Компас сенсору жок. Түндүктөн саат жебеси боюнча {deg}°' },
    ms: { modeUpright: 'Mod Tegak', modeClassic: 'Kompas Klasik', locPrefix: 'Lokasi Dipilih', srcHighAcc: 'Ketepatan Tinggi', srcOnlineCity: 'Bandar Dipilih', srcOfflineCity: 'Luar Talian • Bandar Dipilih', uprightHint: 'Pegang telefon secara tegak di hadapan anda dan pusing perlahan', calibWarn: 'Gerakkan telefon dalam bentuk angka 8 untuk kalibrasi', staticNorthTpl: 'Tiada penderia kompas. {deg}° ikut arah jam dari Utara' },
    uz: { modeUpright: 'Tik koʻrinish', modeClassic: 'Klassik kompas', locPrefix: 'Tanlangan joy', srcHighAcc: 'Yuqori aniqlik', srcOnlineCity: 'Tanlangan shahar', srcOfflineCity: 'Oflayn • Tanlangan shahar', uprightHint: 'Telefonni oldingizda tik ushlab asta buriling', calibWarn: 'Kalibrlash uchun telefonni 8 shaklida harakatlantiring', staticNorthTpl: 'Kompas datchigi yoʻq. Shimoldan soat strelkasi boʻyicha {deg}°' },
    ps: { modeUpright: 'عمودي بڼه', modeClassic: 'کلاسیکه قبله‌نما', locPrefix: 'ټاکل شوی ځای', srcHighAcc: 'لوړ دقت', srcOnlineCity: 'ټاکل شوی ښار', srcOfflineCity: 'آفلاین • ټاکل شوی ښار', uprightHint: 'ټیلیفون خپل مخې ته مستقیم ونیسئ او ورو وګرځئ', calibWarn: 'د تنظیم لپاره ټیلیفون د ۸ په بڼه وګرځوئ', staticNorthTpl: 'د قطب‌نما سینسر نشته. له شمال څخه {deg}° د ساعت په لور' },
    sw: { modeUpright: 'Mwonekano Wima', modeClassic: 'Dira ya Kawaida', locPrefix: 'Eneo Lililochaguliwa', srcHighAcc: 'Usahihi wa Juu', srcOnlineCity: 'Mji Uliochaguliwa', srcOfflineCity: 'Nje ya Mtandao • Mji Uliochaguliwa', uprightHint: 'Shika simu wima mbele yako na ugeuke polepole', calibWarn: 'Sogeza simu kwa umbo la 8 ili kurekebisha', staticNorthTpl: 'Hakuna sensa ya dira. {deg}° kwenda kulia kutoka Kaskazini' },
    el: { modeUpright: 'Όρθια προβολή', modeClassic: 'Κλασική πυξίδα', locPrefix: 'Επιλεγμένη πόλη', srcHighAcc: 'Υψηλή ακρίβεια', srcOnlineCity: 'Επιλεγμένη πόλη', srcOfflineCity: 'Εκτός σύνδεσης • Πόλη', uprightHint: 'Κρατήστε το τηλέφωνο όρθιο μπροστά σας και περιστραφείτε αργά', calibWarn: 'Κινήστε το τηλέφωνο σε σχήμα 8 για βαθμονόμηση', staticNorthTpl: 'Χωρίς αισθητήρα πυξίδας. {deg}° δεξιόστροφα από τον Βορρά' }
  };

  function getQiblaModernI18n() {
    return QIBLA_MODERN_I18N[CURRENT_LANG] || QIBLA_MODERN_I18N.en || QIBLA_MODERN_I18N.tr;
  }

  let __qiblaCompassActive = false;
  let __qiblaTargetDeg = 0;
  let __qiblaSmoothedHeading = null;
  let __qiblaSmoothedUpright = null;
  let __qiblaViewMode = 'upright';
  let __qiblaWasAligned = false;
  let __qiblaSensorUnavailable = false;
  let __qiblaContextMeta = null;
  let __qiblaHasReading = false;
  let __qiblaNativeMode = false;
  let __qiblaWebListener = null;
  let __qiblaWebAbsListener = null;

  function stopVakitCalendarTimer() {
    if (__vakitCalTimer) {
      clearInterval(__vakitCalTimer);
      __vakitCalTimer = null;
    }
    stopAlertSoundPreview();
  }

  function gregorianToHijriTabularJs(year, month, day) {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    const jd = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    const l0 = jd - 1948439 + 10632;
    const n = Math.floor((l0 - 1) / 10631);
    const l1 = l0 - 10631 * n + 354;
    const j = (Math.floor((10985 - l1) / 5316) * Math.floor((50 * l1) / 17719)) +
      (Math.floor(l1 / 5670) * Math.floor((43 * l1) / 15238));
    const l2 = l1 -
      (Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)) -
      (Math.floor(j / 16) * Math.floor((15238 * j) / 43)) + 29;
    const hMonth = Math.max(1, Math.min(12, Math.floor((24 * l2) / 709)));
    const hDay = Math.max(1, Math.min(30, l2 - Math.floor((709 * hMonth) / 24)));
    const hYear = 30 * n + j - 30;
    return { day: hDay, month: hMonth, year: hYear };
  }

  function formatHijriDateForIso(dateIso, timeZoneId) {
    const parts = String(dateIso || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return '';
    const months = HIJRI_MONTHS_15[CURRENT_LANG] || HIJRI_MONTHS_15.tr;
    let hijri = null;
    try {
      const noonUtc = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
      const fmtParts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        timeZone: timeZoneId || 'UTC'
      }).formatToParts(noonUtc);
      let d = 0, m = 0, y = 0;
      fmtParts.forEach(function (p) {
        if (p.type === 'day') d = parseInt(p.value, 10) || 0;
        else if (p.type === 'month') m = parseInt(p.value, 10) || 0;
        else if (p.type === 'year') y = parseInt(p.value, 10) || 0;
      });
      if (y > 1300 && m >= 1 && m <= 12 && d >= 1 && d <= 30) {
        hijri = { day: d, month: m, year: y };
      }
    } catch (e) {}
    if (!hijri) {
      hijri = gregorianToHijriTabularJs(parts[0], parts[1], parts[2]);
    }
    const monthName = months[hijri.month - 1] || months[0];
    return hijri.day + ' ' + monthName + ' ' + hijri.year;
  }

  function computeQiblaBearing(latDeg, lngDeg) {
    const toRad = Math.PI / 180;
    const phi1 = Number(latDeg) * toRad;
    const phi2 = 21.4225 * toRad;
    const dLambda = (39.8262 - Number(lngDeg)) * toRad;
    const y = Math.sin(dLambda);
    const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dLambda);
    const brng = Math.atan2(y, x) * (180 / Math.PI);
    return ((brng % 360) + 360) % 360;
  }

  function ensureVakitTabsDom() {
    const view = el('vakitlerView');
    if (!view || el('vakitTabsBar')) return;
    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;

    const existingChildren = Array.from(view.children);
    const locPanel = document.createElement('div');
    locPanel.id = 'vakitTabPanelLocation';
    locPanel.className = 'vakit-tab-panel';
    existingChildren.forEach(function (child) {
      locPanel.appendChild(child);
    });

    const tabBar = document.createElement('div');
    tabBar.id = 'vakitTabsBar';
    tabBar.className = 'vakit-tabs-bar';
    tabBar.setAttribute('role', 'tablist');
    const formatTabLabelHtml = function (text) {
      return escapeHtml(String(text || '')).replace(/\n/g, '<br>');
    };
    const alarmTabHtml = isAlarmTabEnabled()
      ? '<button id="vakitTabBtnAlarm" class="vakit-tab-btn" type="button" role="tab" aria-selected="false" data-vakit-tab="alarm">' +
          '<span>' + formatTabLabelHtml(TABS.tabAlarm || getAlarmI18n().tab) + '</span>' +
        '</button>'
      : '';
    tabBar.innerHTML =
      '<button id="vakitTabBtnLocation" class="vakit-tab-btn active" type="button" role="tab" aria-selected="true" data-vakit-tab="location">' +
        '<span>' + formatTabLabelHtml(TABS.tabLocation) + '</span>' +
      '</button>' +
      '<button id="vakitTabBtnCalendar" class="vakit-tab-btn" type="button" role="tab" aria-selected="false" data-vakit-tab="calendar">' +
        '<span>' + formatTabLabelHtml(TABS.tabCalendar) + '</span>' +
      '</button>' +
      '<button id="vakitTabBtnCompass" class="vakit-tab-btn" type="button" role="tab" aria-selected="false" data-vakit-tab="compass">' +
        '<span>' + formatTabLabelHtml(TABS.tabCompass) + '</span>' +
      '</button>' +
      alarmTabHtml;

    const E_EZAN = getEzanI18n();
    const calPanel = document.createElement('div');
    calPanel.id = 'vakitTabPanelCalendar';
    calPanel.className = 'vakit-tab-panel hidden';
    calPanel.innerHTML =
      '<div class="info-box vakit-cal-card">' +
        '<div class="vakit-cal-loc-header">' +
          '<svg class="vakit-cal-pin-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
            '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>' +
          '</svg>' +
          '<div class="vakit-cal-loc-texts">' +
            '<div id="vakitCalLocName" class="vakit-cal-loc-name">-</div>' +
            '<div id="vakitCalLocSub" class="vakit-cal-loc-sub"></div>' +
          '</div>' +
          '<button id="vakitCalEzanOpenBtn" class="vakit-cal-ezan-btn" type="button">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
              '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
              '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' +
            '</svg>' +
            '<span>' + escapeHtml(E_EZAN.openBtn) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="vakit-cal-nav-row">' +
          '<button id="vakitCalTodayBtn" class="vakit-cal-today-btn" type="button" aria-label="' + escapeHtml(TABS.backToday) + '" title="' + escapeHtml(TABS.backToday) + '">' +
            '<span id="vakitCalLeftIconWrap"></span>' +
          '</button>' +
          '<div class="vakit-cal-date-stack">' +
            '<div id="vakitCalWeekday" class="vakit-cal-weekday"></div>' +
            '<div id="vakitCalHijri" class="vakit-cal-hijri"></div>' +
            '<div id="vakitCalGregorian" class="vakit-cal-gregorian"></div>' +
          '</div>' +
          '<div class="vakit-cal-arrows">' +
            '<button id="vakitCalPrevBtn" class="vakit-cal-arrow-btn" type="button" aria-label="' + escapeHtml(TABS.prevDay) + '">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
            '</button>' +
            '<button id="vakitCalNextBtn" class="vakit-cal-arrow-btn" type="button" aria-label="' + escapeHtml(TABS.nextDay) + '">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="vakit-cal-divider"></div>' +
        '<div id="vakitCalList" class="vakit-cal-list"></div>' +
      '</div>';

    const tickMarks = [];
    for (let deg = 0; deg < 360; deg += 10) {
      const isMajor = deg % 90 === 0;
      const isMid = deg % 30 === 0 && !isMajor;
      const r1 = isMajor ? 88 : (isMid ? 92 : 96);
      const r2 = 104;
      const rad = (deg - 90) * Math.PI / 180;
      const x1 = (120 + r1 * Math.cos(rad)).toFixed(1);
      const y1 = (120 + r1 * Math.sin(rad)).toFixed(1);
      const x2 = (120 + r2 * Math.cos(rad)).toFixed(1);
      const y2 = (120 + r2 * Math.sin(rad)).toFixed(1);
      const cls = isMajor ? 'qibla-tick-major' : (isMid ? 'qibla-tick-mid' : 'qibla-tick-minor');
      tickMarks.push('<line class="' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>');
    }

    const QM = getQiblaModernI18n();
    const rulerTicks = [];
    for (let deg = -45; deg <= 45; deg += 5) {
      const isCenter = deg === 0;
      const isMajor = deg % 15 === 0;
      rulerTicks.push(
        '<span class="qibla-ruler-tick' + (isCenter ? ' is-center' : (isMajor ? ' is-major' : '')) + '"></span>'
      );
    }

    const compassPanel = document.createElement('div');
    compassPanel.id = 'vakitTabPanelCompass';
    compassPanel.className = 'vakit-tab-panel hidden';
    compassPanel.innerHTML =
      '<div class="info-box qibla-card">' +
        '<div class="qibla-meta-bar">' +
          '<div class="qibla-loc-badge">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>' +
            '<span id="qiblaLocLabel">-</span>' +
          '</div>' +
          '<div id="qiblaSourcePill" class="qibla-source-pill">' +
            '<span class="qibla-source-dot" aria-hidden="true"></span>' +
            '<span id="qiblaSourceText">' + escapeHtml(QM.srcOfflineCity) + '</span>' +
          '</div>' +
        '</div>' +

        '<div id="qiblaModeSwitch" class="qibla-mode-switch" role="tablist">' +
          '<button id="qiblaModeUprightBtn" type="button" class="qibla-mode-btn is-active" role="tab" aria-selected="true">' + escapeHtml(QM.modeUpright) + '</button>' +
          '<button id="qiblaModeClassicBtn" type="button" class="qibla-mode-btn" role="tab" aria-selected="false">' + escapeHtml(QM.modeClassic) + '</button>' +
        '</div>' +

        '<div id="qiblaUprightStage" class="qibla-upright-stage" dir="ltr">' +
          '<div class="qibla-upright-ruler" aria-hidden="true">' + rulerTicks.join('') + '</div>' +
          '<div class="qibla-upright-crosshair" aria-hidden="true">' +
            '<div class="qibla-target-reticle"></div>' +
          '</div>' +
          '<div id="qiblaArrowLeft" class="qibla-side-arrow is-left hidden" aria-hidden="true">&#9668;</div>' +
          '<div id="qiblaArrowRight" class="qibla-side-arrow is-right hidden" aria-hidden="true">&#9658;</div>' +
          '<div id="qiblaUprightKaaba" class="qibla-upright-kaaba" aria-hidden="true">' +
            '<svg width="62" height="62" viewBox="0 0 64 64" fill="none">' +
              '<rect x="10" y="14" width="44" height="42" rx="6" fill="#18181b" stroke="#f59e0b" stroke-width="2.4"/>' +
              '<rect x="11.2" y="23" width="41.6" height="5.4" fill="#f59e0b"/>' +
              '<path d="M16 25.7h6M26 25.7h12M42 25.7h6" stroke="#18181b" stroke-width="1.3" stroke-linecap="round"/>' +
              '<rect x="35" y="34" width="9.5" height="16.5" rx="1.6" fill="#fbbf24" stroke="#92400e" stroke-width="1"/>' +
              '<rect x="16" y="35" width="12" height="10" rx="1.4" fill="#27272a" stroke="#f59e0b" stroke-width="1" stroke-opacity="0.55"/>' +
              '<path d="M10 20c0-3.3 2.7-6 6-6h32c3.3 0 6 2.7 6 6v2H10v-2z" fill="#27272a" fill-opacity="0.65"/>' +
            '</svg>' +
          '</div>' +
          '<div class="qibla-upright-footer">' +
            '<span id="qiblaUprightBearingVal">--°</span>' +
          '</div>' +
        '</div>' +

        '<div id="qiblaStage" class="qibla-stage hidden">' +
          '<div class="qibla-top-pointer" aria-hidden="true">' +
            '<svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor"><path d="M10 0L19 13H1L10 0Z"/></svg>' +
          '</div>' +
          '<svg id="qiblaCompassSvg" class="qibla-svg" viewBox="0 0 240 240" aria-hidden="true">' +
            '<circle class="qibla-outer-ring" cx="120" cy="120" r="112"/>' +
            '<g id="qiblaDialGroup">' +
              '<circle class="qibla-inner-circle" cx="120" cy="120" r="106"/>' +
              tickMarks.join('') +
              '<text class="qibla-cardinal qibla-cardinal-n" x="120" y="34" text-anchor="middle">' + escapeHtml(TABS.north) + '</text>' +
              '<text class="qibla-cardinal" x="208" y="125" text-anchor="middle">' + escapeHtml(TABS.east) + '</text>' +
              '<text class="qibla-cardinal" x="120" y="216" text-anchor="middle">' + escapeHtml(TABS.south) + '</text>' +
              '<text class="qibla-cardinal" x="32" y="125" text-anchor="middle">' + escapeHtml(TABS.west) + '</text>' +
              '<g id="qiblaNeedleGroup">' +
                '<line class="qibla-needle-shaft" x1="120" y1="120" x2="120" y2="44"/>' +
                '<polygon class="qibla-needle-head" points="120,26 111,48 120,43 129,48"/>' +
                '<g transform="translate(110, 50)">' +
                  '<rect x="2" y="3" width="16" height="16" rx="2.5" fill="#18181b" stroke="#f59e0b" stroke-width="1.5"/>' +
                  '<rect x="2.75" y="7" width="14.5" height="2.4" fill="#f59e0b"/>' +
                  '<rect x="11.5" y="12.2" width="3.2" height="5.5" rx="0.6" fill="#fbbf24"/>' +
                '</g>' +
              '</g>' +
            '</g>' +
            '<circle class="qibla-center-hub" cx="120" cy="120" r="6"/>' +
          '</svg>' +
        '</div>' +

        '<div id="qiblaStatusPill" class="qibla-status-pill" aria-live="polite">' + escapeHtml(TABS.waitingSensor) + '</div>' +
        '<div id="qiblaCalibWarn" class="qibla-calib-warn hidden" role="status">' +
          '<span aria-hidden="true">&#8734;</span>' +
          '<span>' + escapeHtml(QM.calibWarn) + '</span>' +
        '</div>' +
        '<button id="qiblaEnableBtn" class="btn-primary qibla-enable-btn hidden" type="button">' + escapeHtml(TABS.enableCompass) + '</button>' +
        '<p id="qiblaFlatHint" class="qibla-flat-hint">' + escapeHtml(QM.uprightHint) + '</p>' +
      '</div>';

    view.appendChild(tabBar);
    view.appendChild(locPanel);
    view.appendChild(calPanel);
    view.appendChild(compassPanel);

    if (isAlarmTabEnabled()) {
      const A = getAlarmI18n();
      const E = getAlarmExtI18n();
      const alarmPanel = document.createElement('div');
      alarmPanel.id = 'vakitTabPanelAlarm';
      alarmPanel.className = 'vakit-tab-panel alarm-tab-panel hidden';
      alarmPanel.innerHTML =
        '<div class="alarm-list-top-row">' +
          '<button id="alarmInfoModalOpenBtn" type="button" class="alarm-info-icon-btn" aria-label="' + escapeHtml(E.infoBtnAria) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<line x1="12" y1="16" x2="12" y2="12"/>' +
              '<line x1="12" y1="8" x2="12.01" y2="8"/>' +
            '</svg>' +
          '</button>' +
          '<button id="alarmAddTopBtn" type="button" class="alarm-add-icon-btn" aria-label="' + escapeHtml(A.addAria) + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<line x1="12" y1="5" x2="12" y2="19"/>' +
              '<line x1="5" y1="12" x2="19" y2="12"/>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div id="alarmListContainer" class="alarm-list"></div>';
      view.appendChild(alarmPanel);
      const infoOpenBtn = el('alarmInfoModalOpenBtn');
      if (infoOpenBtn) {
        infoOpenBtn.addEventListener('click', openAlarmInfoModal);
      }
      const addTopBtn = el('alarmAddTopBtn');
      if (addTopBtn) {
        addTopBtn.addEventListener('click', function () {
          openAlarmEditorPage(null);
        });
      }
      ensureAlarmFabAndEditorDom();
    }

    tabBar.querySelectorAll('.vakit-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-vakit-tab') || 'location';
        switchVakitTab(target);
      });
    });

    const ezanOpenBtn = el('vakitCalEzanOpenBtn');
    if (ezanOpenBtn) {
      ezanOpenBtn.addEventListener('click', openEzanSettingsModal);
    }
    updateEzanTriggerButtonUi();

    const prevBtn = el('vakitCalPrevBtn');
    const nextBtn = el('vakitCalNextBtn');
    const todayBtn = el('vakitCalTodayBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (__vakitCalOffsetDays > -VAKIT_CAL_MAX_OFFSET) {
          __vakitCalOffsetDays -= 1;
          renderVakitCalendar();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (__vakitCalOffsetDays < VAKIT_CAL_MAX_OFFSET) {
          __vakitCalOffsetDays += 1;
          renderVakitCalendar();
        }
      });
    }
    if (todayBtn) {
      todayBtn.addEventListener('click', function () {
        if (__vakitCalOffsetDays !== 0) {
          __vakitCalOffsetDays = 0;
          renderVakitCalendar();
        } else {
          openDateConverterModal();
        }
      });
    }

    const enableBtn = el('qiblaEnableBtn');
    if (enableBtn) {
      enableBtn.addEventListener('click', requestWebCompassPermission);
    }
    const modeUprightBtn = el('qiblaModeUprightBtn');
    const modeClassicBtn = el('qiblaModeClassicBtn');
    if (modeUprightBtn) {
      modeUprightBtn.addEventListener('click', function () {
        setQiblaViewMode('upright');
      });
    }
    if (modeClassicBtn) {
      modeClassicBtn.addEventListener('click', function () {
        setQiblaViewMode('classic');
      });
    }
  }

  const CUSTOM_ALARMS_STORAGE_KEY = 'namaz_custom_alarms_v2';
  const ALARM_I18N = {
    tr: {
      tab: 'Alarm', settingsTitle: 'Alarmlar', settingsSub: 'Özel alarmlar, zil sesleri ve kapatma yöntemleri',
      addAria: 'Yeni alarm ekle', empty: 'Henüz kurulu alarm yok. + butonuna dokunarak yeni alarm ekleyin.',
      defaultLabel: 'Alarm', sampleFajr: 'Sabah Namazı', sampleTahajjud: 'Teheccüd', sampleWork: 'İş / Okul',
      days: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
      once: 'Tek seferlik', everyDay: 'Her gün', weekdays: 'Hafta içi', weekends: 'Hafta sonu',
      newTitle: 'Yeni Alarm', editTitle: 'Alarmı Düzenle', save: 'Kaydet', cancel: 'İptal', backAria: 'İptal ve geri', deleteBtn: 'Alarmı Sil',
      hour: 'Saat', minute: 'Dakika', daysLabel: 'Günler',
      dismissLabel: 'Alarm Kapatma Yöntemi',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Tek dokunuşla kapat',
      dismissHadith: 'Yazı', dismissHadithDesc: 'Kısa Hadis-i Şerif yazarak kapat',
      dismissMath: 'Matematik', dismissMathDesc: 'İşlem çözerek kapat',
      mathDiffLabel: 'Zorluk Seviyesi', mathEasy: 'Kolay', mathMedium: 'Orta', mathHard: 'Zor', mathCountLabel: 'Problem Sayısı',
      ringtoneLabel: 'Zil Sesi', ringtones: ['Seher Melodisi', 'Huzur Çanı', 'Sabah Esintisi', 'Klasik Alarm', 'Kristal Ziller'],
      previewPlay: 'Dinle', previewStop: 'Durdur', volumeLabel: 'Ses Seviyesi', vibrateLabel: 'Titreşim',
      snoozeLabel: 'Ertele', snoozeOff: 'Kapalı', minUnit: 'dk',
      labelField: 'Etiket', labelPlaceholder: 'Örn. Sabah Namazı, Teheccüd, İş / Okul',
      ringingAria: 'Alarm Çalıyor', snoozedBadge: 'Ertelenen Alarm', dismissBtn: 'Kapat',
      hadithPrefix: 'Rasulullah (sav) buyurdu ki:',
      hadiths: [
        'Ameller niyetlere göredir.',
        'Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.',
        'Temizlik imanın yarısıdır.',
        'Namaz dinin direğidir.',
        "Sizin en hayırlınız, Kur'an'ı öğrenen ve öğretendir.",
        'Hayra vesile olan, hayrı yapan gibidir.',
        'Güzel söz sadakadır.',
        'Müslüman, elinden ve dilinden diğer Müslümanların güvende olduğu kimsedir.',
        'Merhamet etmeyene merhamet olunmaz.',
        'Din nasihattir.'
      ],
      hadithPlaceholder: 'Hadis-i şerifi buraya yazın...', hadithPrompt: 'Yukarıdaki hadis-i şerifi harf, boşluk ve noktalama işaretleriyle birebir yazın.',
      hadithProgressTpl: 'Doğru gidiyorsunuz ({done} / {total})', hadithError: 'Hatalı karakter var (kırmızı alanları silip düzeltin).',
      hadithComplete: 'Hadis-i şerif eksiksiz yazıldı. Alarmı durdurabilirsiniz.', hadithCompleteBtn: 'Durdur / Tamamla',
      mathProgressTpl: 'Soru {cur} / {total}', mathPlaceholder: 'Cevabı yazın', mathSubmitBtn: 'Kontrol Et / Onayla', mathTryAgain: 'Tekrar dene'
    },
    en: {
      tab: 'Alarm', settingsTitle: 'Alarms', settingsSub: 'Manage custom alarms, ringtones and dismiss methods',
      addAria: 'Add new alarm', empty: 'No alarms set yet. Tap the + button to add a new alarm.',
      defaultLabel: 'Alarm', sampleFajr: 'Fajr Prayer', sampleTahajjud: 'Tahajjud', sampleWork: 'Work / School',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      once: 'Once', everyDay: 'Every day', weekdays: 'Weekdays', weekends: 'Weekends',
      newTitle: 'New Alarm', editTitle: 'Edit Alarm', save: 'Save', cancel: 'Cancel', backAria: 'Cancel and go back', deleteBtn: 'Delete Alarm',
      hour: 'Hour', minute: 'Minute', daysLabel: 'Days',
      dismissLabel: 'Dismiss Method',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Dismiss with a single tap',
      dismissHadith: 'Writing', dismissHadithDesc: 'Dismiss by typing a short Hadith',
      dismissMath: 'Math', dismissMathDesc: 'Dismiss by solving math problems',
      mathDiffLabel: 'Difficulty', mathEasy: 'Easy', mathMedium: 'Medium', mathHard: 'Hard', mathCountLabel: 'Number of Problems',
      ringtoneLabel: 'Ringtone', ringtones: ['Dawn Melody', 'Peace Chime', 'Morning Breeze', 'Classic Alarm', 'Crystal Bells'],
      previewPlay: 'Preview', previewStop: 'Stop', volumeLabel: 'Volume', vibrateLabel: 'Vibration',
      snoozeLabel: 'Snooze', snoozeOff: 'Off', minUnit: 'min',
      labelField: 'Label', labelPlaceholder: 'e.g. Fajr Prayer, Tahajjud, Work / School',
      ringingAria: 'Alarm Ringing', snoozedBadge: 'Snoozed Alarm', dismissBtn: 'Dismiss',
      hadithPrefix: 'The Messenger of Allah (pbuh) said:',
      hadiths: [
        'Actions are judged by intentions.',
        'Make things easy and do not make them difficult; give glad tidings and do not repel people.',
        'Cleanliness is half of faith.',
        'Prayer is the pillar of religion.',
        'The best among you are those who learn the Quran and teach it.',
        'Whoever guides to goodness has a reward like the one who does it.',
        'A good word is charity.',
        'A Muslim is one from whose tongue and hand other Muslims are safe.',
        'Whoever does not show mercy will not be shown mercy.',
        'Religion is sincere advice.'
      ],
      hadithPlaceholder: 'Type the Hadith here...', hadithPrompt: 'Type the Hadith above exactly, including letters, spaces, and punctuation.',
      hadithProgressTpl: 'Looking good ({done} / {total})', hadithError: 'There is a mistake (delete and fix the red characters).',
      hadithComplete: 'Hadith typed accurately. You can stop the alarm now.', hadithCompleteBtn: 'Stop / Complete',
      mathProgressTpl: 'Question {cur} / {total}', mathPlaceholder: 'Enter answer', mathSubmitBtn: 'Check / Confirm', mathTryAgain: 'Try again'
    },
    ru: {
      tab: 'Будильник', settingsTitle: 'Будильники', settingsSub: 'Настройка будильников, мелодий и способов отключения',
      addAria: 'Добавить будильник', empty: 'Будильников пока нет. Нажмите +, чтобы добавить новый будильник.',
      defaultLabel: 'Будильник', sampleFajr: 'Утренний намаз', sampleTahajjud: 'Тахаджуд', sampleWork: 'Работа / Учёба',
      days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      once: 'Один раз', everyDay: 'Каждый день', weekdays: 'Будни', weekends: 'Выходные',
      newTitle: 'Новый будильник', editTitle: 'Изменить будильник', save: 'Сохранить', cancel: 'Отмена', backAria: 'Отменить и вернуться', deleteBtn: 'Удалить будильник',
      hour: 'Часы', minute: 'Минуты', daysLabel: 'Дни',
      dismissLabel: 'Способ отключения',
      dismissDefault: 'Обычный', dismissDefaultDesc: 'Отключить одним нажатием',
      dismissHadith: 'Текст', dismissHadithDesc: 'Отключить, введя короткий хадис',
      dismissMath: 'Математика', dismissMathDesc: 'Отключить, решив примеры',
      mathDiffLabel: 'Сложность', mathEasy: 'Лёгкий', mathMedium: 'Средний', mathHard: 'Сложный', mathCountLabel: 'Количество задач',
      ringtoneLabel: 'Мелодия', ringtones: ['Мелодия рассвета', 'Колокол покоя', 'Утренний бриз', 'Классический звонок', 'Хрустальный звон'],
      previewPlay: 'Прослушать', previewStop: 'Стоп', volumeLabel: 'Громкость', vibrateLabel: 'Вибрация',
      snoozeLabel: 'Отложить', snoozeOff: 'Выкл.', minUnit: 'мин',
      labelField: 'Название', labelPlaceholder: 'Напр.: Утренний намаз, Тахаджуд, Работа',
      ringingAria: 'Звонит будильник', snoozedBadge: 'Отложенный будильник', dismissBtn: 'Отключить',
      hadithPrefix: 'Посланник Аллаха (мир ему и благословение) сказал:',
      hadiths: [
        'Дела оцениваются по намерениям.',
        'Облегчайте, а не усложняйте; радуйте, а не отталкивайте.',
        'Чистота — половина веры.',
        'Намаз — опора религии.',
        'Лучший из вас тот, кто изучает Коран и обучает ему других.',
        'Указавший на благое подобен совершившему его.',
        'Доброе слово — это милостыня.',
        'Мусульманин — тот, от языка и рук которого защищены другие мусульмане.',
        'Не будет помилован тот, кто сам не проявляет милосердия.',
        'Религия — это искренность.'
      ],
      hadithPlaceholder: 'Введите хадис здесь...', hadithPrompt: 'Введите хадис точно так же, включая буквы, пробелы и знаки препинания.',
      hadithProgressTpl: 'Всё верно ({done} / {total})', hadithError: 'Есть ошибка (удалите и исправьте красные символы).',
      hadithComplete: 'Хадис введён верно. Можно отключить будильник.', hadithCompleteBtn: 'Остановить / Готово',
      mathProgressTpl: 'Вопрос {cur} / {total}', mathPlaceholder: 'Введите ответ', mathSubmitBtn: 'Проверить / Подтвердить', mathTryAgain: 'Попробуйте ещё раз'
    },
    ar: {
      tab: 'المنبه', settingsTitle: 'المنبهات', settingsSub: 'إدارة المنبهات المخصصة والنغمات وطرق الإيقاف',
      addAria: 'إضافة منبه جديد', empty: 'لا توجد منبهات حالياً. اضغط على زر + لإضافة منبه جديد.',
      defaultLabel: 'منبه', sampleFajr: 'صلاة الفجر', sampleTahajjud: 'التهجد', sampleWork: 'العمل / الدراسة',
      days: ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'],
      once: 'مرة واحدة', everyDay: 'كل يوم', weekdays: 'أيام العمل', weekends: 'نهاية الأسبوع',
      newTitle: 'منبه جديد', editTitle: 'تعديل المنبه', save: 'حفظ', cancel: 'إلغاء', backAria: 'إلغاء والعودة', deleteBtn: 'حذف المنبه',
      hour: 'الساعة', minute: 'الدقيقة', daysLabel: 'الأيام',
      dismissLabel: 'طريقة إيقاف المنبه',
      dismissDefault: 'عادي', dismissDefaultDesc: 'إيقاف بضغطة واحدة',
      dismissHadith: 'الكتابة', dismissHadithDesc: 'إيقاف بكتابة حديث شريف قصير',
      dismissMath: 'الرياضيات', dismissMathDesc: 'إيقاف بحل مسائل حسابية',
      mathDiffLabel: 'مستوى الصعوبة', mathEasy: 'سهل', mathMedium: 'متوسط', mathHard: 'صعب', mathCountLabel: 'عدد المسائل',
      ringtoneLabel: 'نغمة الرنين', ringtones: ['لحن السحر', 'جرس السكينة', 'نسيم الصباح', 'منبه كلاسيكي', 'أجراس الكريستال'],
      previewPlay: 'استماع', previewStop: 'إيقاف', volumeLabel: 'مستوى الصوت', vibrateLabel: 'الاهتزاز',
      snoozeLabel: 'غفوة', snoozeOff: 'إيقاف', minUnit: 'د',
      labelField: 'التسمية', labelPlaceholder: 'مثال: صلاة الفجر، التهجد، العمل',
      ringingAria: 'المنبه يرن', snoozedBadge: 'منبه مؤجل', dismissBtn: 'إيقاف',
      hadithPrefix: 'قال رسول الله ﷺ:',
      hadiths: [
        'إنما الأعمال بالنيات.',
        'يسروا ولا تعسروا، وبشروا ولا تنفروا.',
        'الطهور شطر الإيمان.',
        'الصلاة عماد الدين.',
        'خيركم من تعلم القرآن وعلمه.',
        'الدال على الخير كفاعله.',
        'الكلمة الطيبة صدقة.',
        'المسلم من سلم المسلمون من لسانه ويده.',
        'من لا يرحم لا يرحم.',
        'الدين النصيحة.'
      ],
      hadithPlaceholder: 'اكتب الحديث الشريف هنا...', hadithPrompt: 'اكتب الحديث الشريف أعلاه بدقة شاملة الحروف والمسافات وعلامات الترقيم.',
      hadithProgressTpl: 'أحسنت، استمر ({done} / {total})', hadithError: 'يوجد خطأ (احذف الأحرف الحمراء وصححها).',
      hadithComplete: 'تمت كتابة الحديث بدقة. يمكنك إيقاف المنبه الآن.', hadithCompleteBtn: 'إيقاف / إتمام',
      mathProgressTpl: 'سؤال {cur} / {total}', mathPlaceholder: 'أدخل الإجابة', mathSubmitBtn: 'تحقق / تأكيد', mathTryAgain: 'حاول مرة أخرى'
    },
    de: {
      tab: 'Wecker', settingsTitle: 'Wecker', settingsSub: 'Eigene Wecker, Klingeltöne und Ausschaltmethoden verwalten',
      addAria: 'Neuen Wecker hinzufügen', empty: 'Noch kein Wecker eingerichtet. Tippe auf +, um einen Wecker hinzuzufügen.',
      defaultLabel: 'Wecker', sampleFajr: 'Fadschr-Gebet', sampleTahajjud: 'Tahaddschud', sampleWork: 'Arbeit / Schule',
      days: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      once: 'Einmalig', everyDay: 'Täglich', weekdays: 'Werktags', weekends: 'Wochenende',
      newTitle: 'Neuer Wecker', editTitle: 'Wecker bearbeiten', save: 'Speichern', cancel: 'Abbrechen', backAria: 'Abbrechen und zurück', deleteBtn: 'Wecker löschen',
      hour: 'Stunde', minute: 'Minute', daysLabel: 'Tage',
      dismissLabel: 'Ausschaltmethode',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Mit einem Tippen ausschalten',
      dismissHadith: 'Schreiben', dismissHadithDesc: 'Durch Eingabe eines kurzen Hadiths ausschalten',
      dismissMath: 'Mathematik', dismissMathDesc: 'Durch Lösen von Rechenaufgaben ausschalten',
      mathDiffLabel: 'Schwierigkeitsgrad', mathEasy: 'Leicht', mathMedium: 'Mittel', mathHard: 'Schwer', mathCountLabel: 'Anzahl der Aufgaben',
      ringtoneLabel: 'Klingelton', ringtones: ['Morgenmelodie', 'Friedensglocke', 'Morgenbrise', 'Klassischer Wecker', 'Kristallglocken'],
      previewPlay: 'Anhören', previewStop: 'Stopp', volumeLabel: 'Lautstärke', vibrateLabel: 'Vibration',
      snoozeLabel: 'Schlummern', snoozeOff: 'Aus', minUnit: 'Min',
      labelField: 'Bezeichnung', labelPlaceholder: 'z. B. Fadschr-Gebet, Tahaddschud, Arbeit',
      ringingAria: 'Wecker klingelt', snoozedBadge: 'Geschlummerter Wecker', dismissBtn: 'Ausschalten',
      hadithPrefix: 'Der Gesandte Allahs (Friede sei mit ihm) sagte:',
      hadiths: [
        'Die Taten sind entsprechend den Absichten.',
        'Macht es leicht und nicht schwer; überbringt frohe Botschaft und schreckt nicht ab.',
        'Reinheit ist die Hälfte des Glaubens.',
        'Das Gebet ist die Säule der Religion.',
        'Die Besten unter euch sind jene, die den Koran lernen und lehren.',
        'Wer zum Guten anleitet, erhält denselben Lohn wie derjenige, der es tut.',
        'Ein gutes Wort ist eine Wohltat.',
        'Ein Muslim ist derjenige, vor dessen Zunge und Hand andere Muslime sicher sind.',
        'Wer keine Barmherzigkeit zeigt, dem wird keine Barmherzigkeit erwiesen.',
        'Die Religion ist aufrichtiger Rat.'
      ],
      hadithPlaceholder: 'Hadith hier eingeben...', hadithPrompt: 'Gib den obigen Hadith exakt ein, einschließlich Buchstaben, Leerzeichen und Satzzeichen.',
      hadithProgressTpl: 'Sehr gut ({done} / {total})', hadithError: 'Es gibt einen Fehler (rote Zeichen löschen und korrigieren).',
      hadithComplete: 'Hadith vollständig richtig eingegeben. Du kannst den Wecker stoppen.', hadithCompleteBtn: 'Stoppen / Abschließen',
      mathProgressTpl: 'Aufgabe {cur} / {total}', mathPlaceholder: 'Antwort eingeben', mathSubmitBtn: 'Prüfen / Bestätigen', mathTryAgain: 'Erneut versuchen'
    },
    fr: {
      tab: 'Alarme', settingsTitle: 'Alarmes', settingsSub: 'Gérer les alarmes personnalisées, sonneries et modes d’arrêt',
      addAria: 'Ajouter une alarme', empty: 'Aucune alarme définie. Appuyez sur + pour ajouter une nouvelle alarme.',
      defaultLabel: 'Alarme', sampleFajr: 'Prière du Fajr', sampleTahajjud: 'Tahajjud', sampleWork: 'Travail / École',
      days: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
      once: 'Une seule fois', everyDay: 'Tous les jours', weekdays: 'Jours ouvrés', weekends: 'Week-end',
      newTitle: 'Nouvelle alarme', editTitle: 'Modifier l’alarme', save: 'Enregistrer', cancel: 'Annuler', backAria: 'Annuler et retour', deleteBtn: 'Supprimer l’alarme',
      hour: 'Heure', minute: 'Minute', daysLabel: 'Jours',
      dismissLabel: 'Méthode d’arrêt',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Arrêter d’un seul geste',
      dismissHadith: 'Écriture', dismissHadithDesc: 'Arrêter en saisissant un court Hadith',
      dismissMath: 'Maths', dismissMathDesc: 'Arrêter en résolvant des calculs',
      mathDiffLabel: 'Difficulté', mathEasy: 'Facile', mathMedium: 'Moyen', mathHard: 'Difficile', mathCountLabel: 'Nombre de problèmes',
      ringtoneLabel: 'Sonnerie', ringtones: ['Mélodie de l’aube', 'Cloche de paix', 'Brise matinale', 'Alarme classique', 'Cloches de cristal'],
      previewPlay: 'Écouter', previewStop: 'Arrêter', volumeLabel: 'Volume', vibrateLabel: 'Vibration',
      snoozeLabel: 'Répéter', snoozeOff: 'Désactivé', minUnit: 'min',
      labelField: 'Libellé', labelPlaceholder: 'Ex. Prière du Fajr, Tahajjud, Travail',
      ringingAria: 'L’alarme sonne', snoozedBadge: 'Alarme reportée', dismissBtn: 'Arrêter',
      hadithPrefix: 'Le Messager d’Allah (paix et salut sur lui) a dit :',
      hadiths: [
        'Les actes ne valent que par leurs intentions.',
        'Facilitez et ne rendez pas les choses difficiles; annoncez la bonne nouvelle et ne faites pas fuir.',
        'La pureté est la moitié de la foi.',
        'La prière est le pilier de la religion.',
        'Les meilleurs d’entre vous sont ceux qui apprennent le Coran et l’enseignent.',
        'Celui qui indique un bien a la même récompense que celui qui l’accomplit.',
        'La bonne parole est une aumône.',
        'Le musulman est celui dont les autres musulmans sont à l’abri de sa langue et de sa main.',
        'Celui qui ne fait pas preuve de miséricorde ne recevra pas de miséricorde.',
        'La religion est le bon conseil.'
      ],
      hadithPlaceholder: 'Saisissez le Hadith ici...', hadithPrompt: 'Recopiez le Hadith ci-dessus à l’identique (lettres, espaces et ponctuation).',
      hadithProgressTpl: 'Très bien ({done} / {total})', hadithError: 'Il y a une erreur (corrigez les caractères en rouge).',
      hadithComplete: 'Hadith saisi sans erreur. Vous pouvez arrêter l’alarme.', hadithCompleteBtn: 'Arrêter / Terminer',
      mathProgressTpl: 'Question {cur} / {total}', mathPlaceholder: 'Entrez la réponse', mathSubmitBtn: 'Vérifier / Valider', mathTryAgain: 'Réessayez'
    },
    es: {
      tab: 'Alarma', settingsTitle: 'Alarmas', settingsSub: 'Administra alarmas personalizadas, tonos y métodos de apagado',
      addAria: 'Añadir nueva alarma', empty: 'Aún no hay alarmas. Pulsa + para añadir una nueva alarma.',
      defaultLabel: 'Alarma', sampleFajr: 'Oración del Fajr', sampleTahajjud: 'Tahayyud', sampleWork: 'Trabajo / Estudio',
      days: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
      once: 'Una vez', everyDay: 'Todos los días', weekdays: 'Entre semana', weekends: 'Fin de semana',
      newTitle: 'Nueva alarma', editTitle: 'Editar alarma', save: 'Guardar', cancel: 'Cancelar', backAria: 'Cancelar y volver', deleteBtn: 'Eliminar alarma',
      hour: 'Hora', minute: 'Minuto', daysLabel: 'Días',
      dismissLabel: 'Método de apagado',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Apagar con un toque',
      dismissHadith: 'Escritura', dismissHadithDesc: 'Apagar escribiendo un Hadiz corto',
      dismissMath: 'Matemáticas', dismissMathDesc: 'Apagar resolviendo operaciones',
      mathDiffLabel: 'Dificultad', mathEasy: 'Fácil', mathMedium: 'Media', mathHard: 'Difícil', mathCountLabel: 'Número de problemas',
      ringtoneLabel: 'Tono', ringtones: ['Melodía del alba', 'Campana de paz', 'Brisa matinal', 'Alarma clásica', 'Campanas de cristal'],
      previewPlay: 'Escuchar', previewStop: 'Detener', volumeLabel: 'Volumen', vibrateLabel: 'Vibración',
      snoozeLabel: 'Posponer', snoozeOff: 'Desactivado', minUnit: 'min',
      labelField: 'Etiqueta', labelPlaceholder: 'Ej. Oración del Fajr, Tahayyud, Trabajo',
      ringingAria: 'Alarma sonando', snoozedBadge: 'Alarma pospuesta', dismissBtn: 'Apagar',
      hadithPrefix: 'El Mensajero de Allah (la paz sea con él) dijo:',
      hadiths: [
        'Las acciones se juzgan según las intenciones.',
        'Facilitad las cosas y no las dificultéis; dad buenas nuevas y no ahuyentéis.',
        'La pureza es la mitad de la fe.',
        'La oración es el pilar de la religión.',
        'Los mejores de vosotros son quienes aprenden el Corán y lo enseñan.',
        'Quien guía hacia el bien tiene la misma recompensa que quien lo realiza.',
        'Una buena palabra es caridad.',
        'El musulmán es aquel de cuya lengua y mano están a salvo los demás musulmanes.',
        'Quien no muestra misericordia no recibirá misericordia.',
        'La religión es consejo sincero.'
      ],
      hadithPlaceholder: 'Escribe el Hadiz aquí...', hadithPrompt: 'Escribe el Hadiz de arriba exactamente igual, incluyendo letras, espacios y puntuación.',
      hadithProgressTpl: 'Vas muy bien ({done} / {total})', hadithError: 'Hay un error (borra y corrige los caracteres en rojo).',
      hadithComplete: 'Hadiz escrito correctamente. Ya puedes detener la alarma.', hadithCompleteBtn: 'Detener / Completar',
      mathProgressTpl: 'Pregunta {cur} / {total}', mathPlaceholder: 'Escribe la respuesta', mathSubmitBtn: 'Comprobar / Confirmar', mathTryAgain: 'Inténtalo de nuevo'
    },
    pt: {
      tab: 'Alarme', settingsTitle: 'Alarmes', settingsSub: 'Gerencie alarmes personalizados, toques e métodos de desligamento',
      addAria: 'Adicionar novo alarme', empty: 'Nenhum alarme configurado. Toque em + para adicionar um novo alarme.',
      defaultLabel: 'Alarme', sampleFajr: 'Oração do Fajr', sampleTahajjud: 'Tahajjud', sampleWork: 'Trabalho / Escola',
      days: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
      once: 'Uma vez', everyDay: 'Todos os dias', weekdays: 'Dias úteis', weekends: 'Fim de semana',
      newTitle: 'Novo Alarme', editTitle: 'Editar Alarme', save: 'Salvar', cancel: 'Cancelar', backAria: 'Cancelar e voltar', deleteBtn: 'Excluir Alarme',
      hour: 'Hora', minute: 'Minuto', daysLabel: 'Dias',
      dismissLabel: 'Método para desligar',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Desligar com um toque',
      dismissHadith: 'Escrita', dismissHadithDesc: 'Desligar digitando um Hadith curto',
      dismissMath: 'Matemática', dismissMathDesc: 'Desligar resolvendo cálculos',
      mathDiffLabel: 'Dificuldade', mathEasy: 'Fácil', mathMedium: 'Médio', mathHard: 'Difícil', mathCountLabel: 'Número de problemas',
      ringtoneLabel: 'Toque', ringtones: ['Melodia da Aurora', 'Sino da Paz', 'Brisa da Manhã', 'Alarme Clássico', 'Sinos de Cristal'],
      previewPlay: 'Ouvir', previewStop: 'Parar', volumeLabel: 'Volume', vibrateLabel: 'Vibração',
      snoozeLabel: 'Soneca', snoozeOff: 'Desativado', minUnit: 'min',
      labelField: 'Rótulo', labelPlaceholder: 'Ex.: Oração do Fajr, Tahajjud, Trabalho',
      ringingAria: 'Alarme tocando', snoozedBadge: 'Alarme adiado', dismissBtn: 'Desligar',
      hadithPrefix: 'O Mensageiro de Allah (que a paz esteja com ele) disse:',
      hadiths: [
        'As ações são julgadas pelas intenções.',
        'Facilitem e não dificultem; deem boas novas e não afastem as pessoas.',
        'A pureza é metade da fé.',
        'A oração é o pilar da religião.',
        'Os melhores entre vocês são os que aprendem o Alcorão e o ensinam.',
        'Quem orienta para o bem tem recompensa igual à de quem o pratica.',
        'Uma boa palavra é caridade.',
        'O muçulmano é aquele de cuja língua e mão os outros muçulmanos estão seguros.',
        'Quem não mostra misericórdia não receberá misericórdia.',
        'A religião é conselho sincero.'
      ],
      hadithPlaceholder: 'Digite o Hadith aqui...', hadithPrompt: 'Digite o Hadith acima exatamente igual, incluindo letras, espaços e pontuação.',
      hadithProgressTpl: 'Muito bem ({done} / {total})', hadithError: 'Há um erro (apague e corrija os caracteres em vermelho).',
      hadithComplete: 'Hadith digitado corretamente. Você pode parar o alarme.', hadithCompleteBtn: 'Parar / Concluir',
      mathProgressTpl: 'Pergunta {cur} / {total}', mathPlaceholder: 'Digite a resposta', mathSubmitBtn: 'Verificar / Confirmar', mathTryAgain: 'Tente novamente'
    },
    zh: {
      tab: '闹钟', settingsTitle: '闹钟', settingsSub: '管理自定义闹钟、铃声和关闭方式',
      addAria: '添加新闹钟', empty: '暂无闹钟。点击 + 按钮添加新闹钟。',
      defaultLabel: '闹钟', sampleFajr: '晨礼', sampleTahajjud: '夜间拜', sampleWork: '工作 / 学习',
      days: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
      once: '仅一次', everyDay: '每天', weekdays: '工作日', weekends: '周末',
      newTitle: '新建闹钟', editTitle: '编辑闹钟', save: '保存', cancel: '取消', backAria: '取消并返回', deleteBtn: '删除闹钟',
      hour: '时', minute: '分', daysLabel: '重复日期',
      dismissLabel: '闹钟关闭方式',
      dismissDefault: '普通', dismissDefaultDesc: '一键关闭闹钟',
      dismissHadith: '书写', dismissHadithDesc: '输入一段简短圣训以关闭闹钟',
      dismissMath: '数学', dismissMathDesc: '解答算术题以关闭闹钟',
      mathDiffLabel: '难度等级', mathEasy: '简单', mathMedium: '中等', mathHard: '困难', mathCountLabel: '题目数量',
      ringtoneLabel: '铃声', ringtones: ['黎明旋律', '宁静钟声', '晨风轻吟', '经典闹铃', '水晶铃音'],
      previewPlay: '试听', previewStop: '停止', volumeLabel: '音量', vibrateLabel: '振动',
      snoozeLabel: '稍后提醒', snoozeOff: '关闭', minUnit: '分钟',
      labelField: '标签', labelPlaceholder: '例如：晨礼、夜间拜、工作',
      ringingAria: '闹钟响铃中', snoozedBadge: '稍后提醒闹钟', dismissBtn: '关闭',
      hadithPrefix: '安拉的使者（愿主福安之）说：',
      hadiths: [
        '一切工作全凭举意。',
        '你们当使人容易，不要使人困难；当给人报喜，不要使人厌恶。',
        '洁净是信仰的一半。',
        '礼拜是宗教的支柱。',
        '你们中最优秀的人是学习《古兰经》并教授他人的人。',
        '指引行善者，犹如行善者本人。',
        '良言即是施舍。',
        '穆斯林是使其他穆斯林免受其口舌与双手伤害的人。',
        '不怜悯他人者，必不受怜悯。',
        '宗教就是忠告。'
      ],
      hadithPlaceholder: '请在此输入圣训...', hadithPrompt: '请按上面的圣训逐字输入，包括标点符号。',
      hadithProgressTpl: '输入正确（{done} / {total}）', hadithError: '有输入错误（请删除并更正红色字符）。',
      hadithComplete: '圣训已准确输入，现在可以关闭闹钟。', hadithCompleteBtn: '停止 / 完成',
      mathProgressTpl: '第 {cur} / {total} 题', mathPlaceholder: '输入答案', mathSubmitBtn: '检查 / 确认', mathTryAgain: '请重试'
    },
    ku: {
      tab: 'Alarm', settingsTitle: 'Alarm', settingsSub: 'Alarmên taybet, zengil û rêbazên girtinê bi rê ve bibin',
      addAria: 'Alarma nû zêde bike', empty: 'Hêj tu alarm nehatiye danîn. Ji bo alarmek nû pêl bişkoka + bikin.',
      defaultLabel: 'Alarm', sampleFajr: 'Nimêja Sibehê', sampleTahajjud: 'Teheccud', sampleWork: 'Kar / Dibistan',
      days: ['Yek', 'Duş', 'Sêş', 'Çar', 'Pên', 'În', 'Şem'],
      once: 'Tenê carekê', everyDay: 'Her roj', weekdays: 'Rojên kar', weekends: 'Dawiya hefteyê',
      newTitle: 'Alarma Nû', editTitle: 'Alarmê Biguherîne', save: 'Tomar bike', cancel: 'Betal bike', backAria: 'Betal bike û vegere', deleteBtn: 'Alarmê Jê Bibe',
      hour: 'Saet', minute: 'Deqe', daysLabel: 'Roj',
      dismissLabel: 'Rêbaza Girtina Alarmê',
      dismissDefault: 'Asayî', dismissDefaultDesc: 'Bi yek destlêdanê bigire',
      dismissHadith: 'Nivîs', dismissHadithDesc: 'Bi nivîsandina hedîseke kurt bigire',
      dismissMath: 'Matematîk', dismissMathDesc: 'Bi çareserkirina pirsa matematîkê bigire',
      mathDiffLabel: 'Asta Zehmetiyê', mathEasy: 'Hêsan', mathMedium: 'Navîn', mathHard: 'Zehmet', mathCountLabel: 'Hejmara Pirsan',
      ringtoneLabel: 'Dengê Zengilê', ringtones: ['Awaza Seherê', 'Zengilê Aramî', 'Bayê Sibehê', 'Alarma Klasîk', 'Zengilên Krîstal'],
      previewPlay: 'Guhdarî bike', previewStop: 'Rawestîne', volumeLabel: 'Asta Dengî', vibrateLabel: 'Lerizîn',
      snoozeLabel: 'Paşbixe', snoozeOff: 'Girtî', minUnit: 'dq',
      labelField: 'Navnîşan', labelPlaceholder: 'Mînak: Nimêja Sibehê, Teheccud, Kar',
      ringingAria: 'Alarm lê dide', snoozedBadge: 'Alarma paşxistî', dismissBtn: 'Bigire',
      hadithPrefix: 'Pêxemberê Xwedê (silavên Xwedê lê bin) got:',
      hadiths: [
        'Kirin li gorî niyetan in.',
        'Hêsan bikin, zehmet nekin; mizgîniyê bidin, nefretê nedin çêkirin.',
        'Paqijî nîvê îmanê ye.',
        'Nimêj stûna dîn e.',
        'Yê herî qenc ji we ew e ku Quranê fêr dibe û hîn dike.',
        'Yê ku bibe sedema xêrê wek yê ku xêrê dike ye.',
        'Gotina xweş sedeqe ye.',
        'Misilman ew kes e ku misilmanên din ji dest û zimanê wî di ewlehiyê de ne.',
        'Yê ku rehmê neke rehm lê nayê kirin.',
        'Dîn şîret e.'
      ],
      hadithPlaceholder: 'Hedîsê li vir binivîse...', hadithPrompt: 'Hedîsa li jor bi hemû tîp, valahî û xalbendiyê ve rast binivîse.',
      hadithProgressTpl: 'Rast diçe ({done} / {total})', hadithError: 'Şaşî heye (tîpên sor jê bibe û rast bike).',
      hadithComplete: 'Hedîs bi temamî rast hat nivîsandin. Hûn dikarin alarmê rawestînin.', hadithCompleteBtn: 'Rawestîne / Temam bike',
      mathProgressTpl: 'Pirs {cur} / {total}', mathPlaceholder: 'Bersivê binivîse', mathSubmitBtn: 'Kontrol bike / Erê bike', mathTryAgain: 'Dîsa biceribîne'
    },
    hi: {
      tab: 'अलार्म', settingsTitle: 'अलार्म', settingsSub: 'कस्टम अलार्म, रिंगटोन और बंद करने के तरीके प्रबंधित करें',
      addAria: 'नया अलार्म जोड़ें', empty: 'अभी कोई अलार्म सेट नहीं है। नया अलार्म जोड़ने के लिए + बटन दबाएं।',
      defaultLabel: 'अलार्म', sampleFajr: 'फ़ज्र की नमाज़', sampleTahajjud: 'तहज्जुद', sampleWork: 'काम / स्कूल',
      days: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
      once: 'एक बार', everyDay: 'प्रतिदिन', weekdays: 'कार्यदिवस', weekends: 'सप्ताहांत',
      newTitle: 'नया अलार्म', editTitle: 'अलार्म संपादित करें', save: 'सहेजें', cancel: 'रद्द करें', backAria: 'रद्द करें और वापस जाएं', deleteBtn: 'अलार्म हटाएं',
      hour: 'घंटा', minute: 'मिनट', daysLabel: 'दिन',
      dismissLabel: 'अलार्म बंद करने का तरीका',
      dismissDefault: 'सामान्य', dismissDefaultDesc: 'एक टैप से बंद करें',
      dismissHadith: 'लेखन', dismissHadithDesc: 'छोटी हदीस लिखकर बंद करें',
      dismissMath: 'गणित', dismissMathDesc: 'सवाल हल करके बंद करें',
      mathDiffLabel: 'कठिनाई स्तर', mathEasy: 'आसान', mathMedium: 'मध्यम', mathHard: 'कठिन', mathCountLabel: 'प्रश्नों की संख्या',
      ringtoneLabel: 'रिंगटोन', ringtones: ['सहर धुन', 'शांति घंटी', 'सुबह की बयार', 'क्लासिक अलार्म', 'क्रिस्टल घंटी'],
      previewPlay: 'सुनें', previewStop: 'रोकें', volumeLabel: 'आवाज़ स्तर', vibrateLabel: 'कंपन',
      snoozeLabel: 'स्नूज़', snoozeOff: 'बंद', minUnit: 'मिनट',
      labelField: 'लेबल', labelPlaceholder: 'जैसे: फ़ज्र की नमाज़, तहज्जुद, काम',
      ringingAria: 'अलार्म बज रहा है', snoozedBadge: 'स्नूज़ किया गया अलार्म', dismissBtn: 'बंद करें',
      hadithPrefix: 'अल्लाह के रसूल (सल्लल्लाहु अलैहि वसल्लम) ने फ़रमाया:',
      hadiths: [
        'अमल का दारोमदार नीयतों पर है।',
        'आसानी पैदा करो और मुश्किल न बनाओ; खुशखबरी दो और नफरत न फैलाओ।',
        'पाकी ईमान का आधा हिस्सा है।',
        'नमाज़ दीन का स्तंभ है।',
        'तुममें सबसे बेहतर वह है जो कुरआन सीखे और सिखाए।',
        'भलाई की राह दिखाने वाला भलाई करने वाले के बराबर है।',
        'अच्छी बात कहना सदक़ा है।',
        'मुसलमान वह है जिसकी ज़ुबान और हाथ से दूसरे मुसलमान सुरक्षित रहें।',
        'जो रहम नहीं करता उस पर रहम नहीं किया जाता।',
        'दीन ख़ैरख़्वाही है।'
      ],
      hadithPlaceholder: 'हदीस यहाँ लिखें...', hadithPrompt: 'ऊपर लिखी हदीस को अक्षर, स्पेस और विराम चिह्न सहित हूबहू लिखें।',
      hadithProgressTpl: 'बिल्कुल सही ({done} / {total})', hadithError: 'गलती है (लाल अक्षर मिटाकर सुधारें)।',
      hadithComplete: 'हदीस सही लिखी गई है। अब आप अलार्म बंद कर सकते हैं।', hadithCompleteBtn: 'रोकें / पूरा करें',
      mathProgressTpl: 'प्रश्न {cur} / {total}', mathPlaceholder: 'उत्तर लिखें', mathSubmitBtn: 'जांचें / पुष्टि करें', mathTryAgain: 'फिर से प्रयास करें'
    },
    ur: {
      tab: 'الارم', settingsTitle: 'الارم', settingsSub: 'اپنے الارم، رنگ ٹونز اور بند کرنے کے طریقے ترتیب دیں',
      addAria: 'نیا الارم شامل کریں', empty: 'ابھی کوئی الارم مقرر نہیں ہے۔ نیا الارم شامل کرنے کے لیے + بٹن دبائیں۔',
      defaultLabel: 'الارم', sampleFajr: 'نمازِ فجر', sampleTahajjud: 'تہجد', sampleWork: 'کام / اسکول',
      days: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
      once: 'ایک بار', everyDay: 'ہر روز', weekdays: 'کام کے دن', weekends: 'ہفتے کا اختتام',
      newTitle: 'نیا الارم', editTitle: 'الارم میں ترمیم کریں', save: 'محفوظ کریں', cancel: 'منسوخ کریں', backAria: 'منسوخ کریں اور واپس جائیں', deleteBtn: 'الارم حذف کریں',
      hour: 'گھنٹہ', minute: 'منٹ', daysLabel: 'دن',
      dismissLabel: 'الارم بند کرنے کا طریقہ',
      dismissDefault: 'عام', dismissDefaultDesc: 'ایک کلک سے بند کریں',
      dismissHadith: 'تحریر', dismissHadithDesc: 'مختصر حدیث لکھ کر بند کریں',
      dismissMath: 'ریاضی', dismissMathDesc: 'سوال حل کر کے بند کریں',
      mathDiffLabel: 'مشکل کی سطح', mathEasy: 'آسان', mathMedium: 'درمیانہ', mathHard: 'مشکل', mathCountLabel: 'سوالات کی تعداد',
      ringtoneLabel: 'رنگ ٹون', ringtones: ['سحر کی دھن', 'سکون کی گھنٹی', 'صبح کی ہوا', 'کلاسک الارم', 'کرسٹل گھنٹیاں'],
      previewPlay: 'سنیں', previewStop: 'روکیں', volumeLabel: 'آواز کی سطح', vibrateLabel: 'وائبریشن',
      snoozeLabel: 'اسنوز', snoozeOff: 'بند', minUnit: 'منٹ',
      labelField: 'عنوان', labelPlaceholder: 'مثلاً نمازِ فجر، تہجد، کام',
      ringingAria: 'الارم بج رہا ہے', snoozedBadge: 'مؤخر شدہ الارم', dismissBtn: 'بند کریں',
      hadithPrefix: 'رسول اللہ ﷺ نے فرمایا:',
      hadiths: [
        'اعمال کا دارومدار نیتوں پر ہے۔',
        'آسانی پیدا کرو اور مشکل میں نہ ڈالو، خوشخبری دو اور نفرت نہ پھیلاؤ۔',
        'پاکیزگی نصف ایمان ہے۔',
        'نماز دین کا ستون ہے۔',
        'تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔',
        'نیکی کی رہنمائی کرنے والا نیکی کرنے والے کی طرح ہے۔',
        'اچھی بات صدقہ ہے۔',
        'مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔',
        'جو رحم نہیں کرتا اس پر رحم نہیں کیا جاتا۔',
        'دین خیرخواہی ہے۔'
      ],
      hadithPlaceholder: 'حدیث شریف یہاں لکھیں...', hadithPrompt: 'اوپر دی گئی حدیث کو حروف، وقفے اور رموز سمیت ہو بہو لکھیں۔',
      hadithProgressTpl: 'بہت خوب ({done} / {total})', hadithError: 'غلطی ہے (سرخ حروف مٹا کر درست کریں)۔',
      hadithComplete: 'حدیث درست لکھی گئی ہے۔ اب آپ الارم بند کر سکتے ہیں۔', hadithCompleteBtn: 'روکیں / مکمل کریں',
      mathProgressTpl: 'سوال {cur} / {total}', mathPlaceholder: 'جواب لکھیں', mathSubmitBtn: 'جانچیں / تصدیق کریں', mathTryAgain: 'دوبارہ کوشش کریں'
    },
    bn: {
      tab: 'অ্যালার্ম', settingsTitle: 'অ্যালার্ম', settingsSub: 'কাস্টম অ্যালার্ম, রিংটোন ও বন্ধ করার পদ্ধতি পরিচালনা করুন',
      addAria: 'নতুন অ্যালার্ম যোগ করুন', empty: 'এখনও কোনো অ্যালার্ম নেই। নতুন অ্যালার্ম যোগ করতে + বোতামে ট্যাপ করুন।',
      defaultLabel: 'অ্যালার্ম', sampleFajr: 'ফজরের নামাজ', sampleTahajjud: 'তাহাজ্জুদ', sampleWork: 'কাজ / স্কুল',
      days: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'],
      once: 'একবার', everyDay: 'প্রতিদিন', weekdays: 'কর্মদিবস', weekends: 'সাপ্তাহিক ছুটি',
      newTitle: 'নতুন অ্যালার্ম', editTitle: 'অ্যালার্ম সম্পাদনা', save: 'সংরক্ষণ', cancel: 'বাতিল', backAria: 'বাতিল করে ফিরে যান', deleteBtn: 'অ্যালার্ম মুছুন',
      hour: 'ঘণ্টা', minute: 'মিনিট', daysLabel: 'দিনসমূহ',
      dismissLabel: 'অ্যালার্ম বন্ধ করার পদ্ধতি',
      dismissDefault: 'সাধারণ', dismissDefaultDesc: 'এক ট্যাপে বন্ধ করুন',
      dismissHadith: 'লেখা', dismissHadithDesc: 'ছোট হাদিস লিখে বন্ধ করুন',
      dismissMath: 'গণিত', dismissMathDesc: 'অঙ্ক সমাধান করে বন্ধ করুন',
      mathDiffLabel: 'কঠিনতার স্তর', mathEasy: 'সহজ', mathMedium: 'মাঝারি', mathHard: 'কঠিন', mathCountLabel: 'প্রশ্নের সংখ্যা',
      ringtoneLabel: 'রিংটোন', ringtones: ['ভোরের সুর', 'শান্তির ঘণ্টা', 'সকালের হাওয়া', 'ক্লাসিক অ্যালার্ম', 'ক্রিস্টাল বেল'],
      previewPlay: 'শুনুন', previewStop: 'থামান', volumeLabel: 'শব্দের মাত্রা', vibrateLabel: 'ভাইব্রেশন',
      snoozeLabel: 'স্নুজ', snoozeOff: 'বন্ধ', minUnit: 'মি.',
      labelField: 'লেবেল', labelPlaceholder: 'যেমন: ফজরের নামাজ, তাহাজ্জুদ, কাজ',
      ringingAria: 'অ্যালার্ম বাজছে', snoozedBadge: 'বিলম্বিত অ্যালার্ম', dismissBtn: 'বন্ধ করুন',
      hadithPrefix: 'রাসূলুল্লাহ (সা.) বলেছেন:',
      hadiths: [
        'সকল আমল নিয়তের উপর নির্ভরশীল।',
        'সহজ করো, কঠিন করো না; সুসংবাদ দাও, বিমুখ করো না।',
        'পবিত্রতা ঈমানের অর্ধেক।',
        'নামাজ দ্বীনের খুঁটি।',
        'তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি যে কুরআন শেখে এবং শেখায়।',
        'যে ব্যক্তি ভালো কাজের পথ দেখায় সে তা পালনকারীর সমান সওয়াব পায়।',
        'উত্তম কথা সদকা।',
        'মুসলিম সেই ব্যক্তি যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে।',
        'যে দয়া করে না তার প্রতি দয়া করা হয় না।',
        'দ্বীন হলো কল্যাণকামিতা।'
      ],
      hadithPlaceholder: 'হাদিসটি এখানে লিখুন...', hadithPrompt: 'উপরের হাদিসটি অক্ষর, স্পেস ও বিরামচিহ্নসহ হুবহু লিখুন।',
      hadithProgressTpl: 'সঠিক হচ্ছে ({done} / {total})', hadithError: 'ভুল হয়েছে (লাল অক্ষর মুছে ঠিক করুন)।',
      hadithComplete: 'হাদিসটি নির্ভুলভাবে লেখা হয়েছে। এখন অ্যালার্ম বন্ধ করতে পারেন।', hadithCompleteBtn: 'থামান / সম্পূর্ণ',
      mathProgressTpl: 'প্রশ্ন {cur} / {total}', mathPlaceholder: 'উত্তর লিখুন', mathSubmitBtn: 'যাচাই / নিশ্চিত করুন', mathTryAgain: 'আবার চেষ্টা করুন'
    },
    id: {
      tab: 'Alarm', settingsTitle: 'Alarm', settingsSub: 'Kelola alarm khusus, nada dering, dan metode mematikan',
      addAria: 'Tambah alarm baru', empty: 'Belum ada alarm. Ketuk tombol + untuk menambah alarm baru.',
      defaultLabel: 'Alarm', sampleFajr: 'Salat Subuh', sampleTahajjud: 'Tahajud', sampleWork: 'Kerja / Sekolah',
      days: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
      once: 'Sekali', everyDay: 'Setiap hari', weekdays: 'Hari kerja', weekends: 'Akhir pekan',
      newTitle: 'Alarm Baru', editTitle: 'Edit Alarm', save: 'Simpan', cancel: 'Batal', backAria: 'Batal dan kembali', deleteBtn: 'Hapus Alarm',
      hour: 'Jam', minute: 'Menit', daysLabel: 'Hari',
      dismissLabel: 'Metode Mematikan Alarm',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Matikan dengan satu ketukan',
      dismissHadith: 'Tulisan', dismissHadithDesc: 'Matikan dengan mengetik Hadis singkat',
      dismissMath: 'Matematika', dismissMathDesc: 'Matikan dengan menyelesaikan hitungan',
      mathDiffLabel: 'Tingkat Kesulitan', mathEasy: 'Mudah', mathMedium: 'Sedang', mathHard: 'Sulit', mathCountLabel: 'Jumlah Soal',
      ringtoneLabel: 'Nada Dering', ringtones: ['Melodi Sahur', 'Lonceng Damai', 'Semilir Pagi', 'Alarm Klasik', 'Lonceng Kristal'],
      previewPlay: 'Dengar', previewStop: 'Hentikan', volumeLabel: 'Volume', vibrateLabel: 'Getar',
      snoozeLabel: 'Tunda', snoozeOff: 'Mati', minUnit: 'mnt',
      labelField: 'Label', labelPlaceholder: 'Mis. Salat Subuh, Tahajud, Kerja',
      ringingAria: 'Alarm Berbunyi', snoozedBadge: 'Alarm Ditunda', dismissBtn: 'Matikan',
      hadithPrefix: 'Rasulullah SAW bersabda:',
      hadiths: [
        'Sesungguhnya amal itu tergantung pada niatnya.',
        'Permudahlah dan jangan mempersulit; berilah kabar gembira dan jangan membuat orang lari.',
        'Kebersihan adalah sebagian dari iman.',
        'Salat adalah tiang agama.',
        'Sebaik-baik kalian adalah yang mempelajari Al-Quran dan mengajarkannya.',
        'Barang siapa menunjukkan kebaikan, baginya pahala seperti orang yang melakukannya.',
        'Perkataan yang baik adalah sedekah.',
        'Seorang Muslim adalah yang membuat Muslim lainnya selamat dari lisan dan tangannya.',
        'Barang siapa tidak menyayangi, maka ia tidak akan disayangi.',
        'Agama adalah nasihat.'
      ],
      hadithPlaceholder: 'Ketik Hadis di sini...', hadithPrompt: 'Ketik Hadis di atas persis sama, termasuk huruf, spasi, dan tanda baca.',
      hadithProgressTpl: 'Sudah tepat ({done} / {total})', hadithError: 'Ada kesalahan (hapus dan perbaiki karakter merah).',
      hadithComplete: 'Hadis diketik dengan benar. Anda dapat mematikan alarm.', hadithCompleteBtn: 'Hentikan / Selesai',
      mathProgressTpl: 'Soal {cur} / {total}', mathPlaceholder: 'Masukkan jawaban', mathSubmitBtn: 'Periksa / Konfirmasi', mathTryAgain: 'Coba lagi'
    },
    ko: {
      tab: '알람', settingsTitle: '알람', settingsSub: '사용자 지정 알람, 벨소리 및 해제 방법 관리',
      addAria: '새 알람 추가', empty: '설정된 알람이 없습니다. + 버튼을 눌러 새 알람을 추가하세요.',
      defaultLabel: '알람', sampleFajr: '새벽 예배', sampleTahajjud: '타하주드', sampleWork: '직장 / 학교',
      days: ['일', '월', '화', '수', '목', '금', '토'],
      once: '한 번만', everyDay: '매일', weekdays: '평일', weekends: '주말',
      newTitle: '새 알람', editTitle: '알람 편집', save: '저장', cancel: '취소', backAria: '취소하고 돌아가기', deleteBtn: '알람 삭제',
      hour: '시', minute: '분', daysLabel: '요일',
      dismissLabel: '알람 해제 방법',
      dismissDefault: '일반', dismissDefaultDesc: '한 번 탭하여 해제',
      dismissHadith: '쓰기', dismissHadithDesc: '짧은 하디스를 입력하여 해제',
      dismissMath: '수학', dismissMathDesc: '계산 문제를 풀어 해제',
      mathDiffLabel: '난이도', mathEasy: '쉬움', mathMedium: '보통', mathHard: '어려움', mathCountLabel: '문제 수',
      ringtoneLabel: '벨소리', ringtones: ['새벽 멜로디', '평온의 종', '아침 산들바람', '클래식 알람', '크리스탈 벨'],
      previewPlay: '미리듣기', previewStop: '정지', volumeLabel: '음량', vibrateLabel: '진동',
      snoozeLabel: '다시 울림', snoozeOff: '끄기', minUnit: '분',
      labelField: '이름', labelPlaceholder: '예: 새벽 예배, 타하주드, 직장',
      ringingAria: '알람 울리는 중', snoozedBadge: '다시 울림 알람', dismissBtn: '끄기',
      hadithPrefix: '알라의 사도(평화가 있기를)께서 말씀하셨습니다:',
      hadiths: [
        '행위는 의도에 따라 평가됩니다.',
        '쉽게 하고 어렵게 하지 말며, 기쁜 소식을 전하고 멀어지게 하지 마십시오.',
        '청결은 믿음의 절반입니다.',
        '예배는 종교의 기둥입니다.',
        '여러분 가운데 가장 훌륭한 사람은 꾸란을 배우고 가르치는 사람입니다.',
        '선으로 인도하는 사람은 선을 행하는 사람과 같은 보상을 받습니다.',
        '선한 말은 자선입니다.',
        '무슬림은 자신의 혀와 손으로부터 다른 무슬림이 안전한 사람입니다.',
        '자비를 베풀지 않는 사람은 자비를 받지 못합니다.',
        '종교는 진심 어린 조언입니다.'
      ],
      hadithPlaceholder: '여기에 하디스를 입력하세요...', hadithPrompt: '위의 하디스를 글자, 띄어쓰기, 문장부호까지 정확히 입력하세요.',
      hadithProgressTpl: '정확합니다 ({done} / {total})', hadithError: '오타가 있습니다 (빨간 글자를 지우고 수정하세요).',
      hadithComplete: '하디스를 정확히 입력했습니다. 알람을 끌 수 있습니다.', hadithCompleteBtn: '중지 / 완료',
      mathProgressTpl: '문제 {cur} / {total}', mathPlaceholder: '정답 입력', mathSubmitBtn: '확인 / 제출', mathTryAgain: '다시 시도하세요'
    },
    sq: {
      tab: 'Alarmi', settingsTitle: 'Alarmet', settingsSub: 'Menaxho alarmet, zilet dhe metodat e ndaljes',
      addAria: 'Shto alarm të ri', empty: 'Ende nuk ka alarme. Prek butonin + për të shtuar një alarm të ri.',
      defaultLabel: 'Alarmi', sampleFajr: 'Namazi i Sabahut', sampleTahajjud: 'Tehexhud', sampleWork: 'Punë / Shkollë',
      days: ['Die', 'Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht'],
      once: 'Një herë', everyDay: 'Çdo ditë', weekdays: 'Ditët e punës', weekends: 'Fundjavë',
      newTitle: 'Alarm i ri', editTitle: 'Ndrysho alarmin', save: 'Ruaj', cancel: 'Anulo', backAria: 'Anulo dhe kthehu', deleteBtn: 'Fshi alarmin',
      hour: 'Ora', minute: 'Minuta', daysLabel: 'Ditët',
      dismissLabel: 'Metoda e ndaljes',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Ndal me një prekje',
      dismissHadith: 'Shkrim', dismissHadithDesc: 'Ndal duke shkruar një Hadith të shkurtër',
      dismissMath: 'Matematikë', dismissMathDesc: 'Ndal duke zgjidhur ushtrime',
      mathDiffLabel: 'Vështirësia', mathEasy: 'Lehtë', mathMedium: 'Mesatare', mathHard: 'Vështirë', mathCountLabel: 'Numri i pyetjeve',
      ringtoneLabel: 'Zilja', ringtones: ['Melodia e Agimit', 'Këmbana e Paqes', 'Flladi i Mëngjesit', 'Alarm Klasik', 'Këmbana Kristali'],
      previewPlay: 'Dëgjo', previewStop: 'Ndalo', volumeLabel: 'Volumi', vibrateLabel: 'Dridhja',
      snoozeLabel: 'Shtyje', snoozeOff: 'Joaktiv', minUnit: 'min',
      labelField: 'Etiketa', labelPlaceholder: 'p.sh. Namazi i Sabahut, Tehexhud, Punë',
      ringingAria: 'Alarmi po bie', snoozedBadge: 'Alarm i shtyrë', dismissBtn: 'Ndalo',
      hadithPrefix: 'I Dërguari i Allahut (paqja qoftë mbi të) ka thënë:',
      hadiths: [
        'Veprat vlerësohen sipas qëllimeve.',
        'Lehtësoni e mos vështirësoni; përgëzoni e mos largoni.',
        'Pastërtia është gjysma e besimit.',
        'Namazi është shtylla e fesë.',
        'Më i miri prej jush është ai që mëson Kuranin dhe ua mëson të tjerëve.',
        'Ai që udhëzon në të mirë ka shpërblimin e atij që e bën atë.',
        'Fjala e mirë është sadaka.',
        'Musliman është ai nga gjuha dhe dora e të cilit janë të sigurt muslimanët e tjerë.',
        'Kush nuk mëshiron, nuk do të mëshirohet.',
        'Feja është këshillë e sinqertë.'
      ],
      hadithPlaceholder: 'Shkruani Hadithin këtu...', hadithPrompt: 'Shkruani Hadithin më sipër saktësisht, përfshirë shkronjat, hapësirat dhe shenjat e pikësimit.',
      hadithProgressTpl: 'Shumë mirë ({done} / {total})', hadithError: 'Ka gabim (fshini dhe korrigjoni shkronjat e kuqe).',
      hadithComplete: 'Hadithi u shkrua saktë. Tani mund ta ndalni alarmin.', hadithCompleteBtn: 'Ndalo / Përfundo',
      mathProgressTpl: 'Pyetja {cur} / {total}', mathPlaceholder: 'Shkruani përgjigjen', mathSubmitBtn: 'Kontrollo / Konfirmo', mathTryAgain: 'Provo përsëri'
    },
    az: {
      tab: 'Zəngli saat', settingsTitle: 'Zəngli saatlar', settingsSub: 'Xüsusi zəngli saatlar, melodiyalar və söndürmə üsulları',
      addAria: 'Yeni zəngli saat əlavə et', empty: 'Hələ qurulmuş zəngli saat yoxdur. Yenisini əlavə etmək üçün + düyməsinə toxunun.',
      defaultLabel: 'Zəngli saat', sampleFajr: 'Sübh namazı', sampleTahajjud: 'Təhəccüd', sampleWork: 'İş / Məktəb',
      days: ['Baz', 'B.e', 'Ç.a', 'Çər', 'C.a', 'Cüm', 'Şən'],
      once: 'Bir dəfəlik', everyDay: 'Hər gün', weekdays: 'İş günləri', weekends: 'Həftə sonu',
      newTitle: 'Yeni zəngli saat', editTitle: 'Zəngli saatı redaktə et', save: 'Yadda saxla', cancel: 'Ləğv et', backAria: 'Ləğv et və qayıt', deleteBtn: 'Zəngli saatı sil',
      hour: 'Saat', minute: 'Dəqiqə', daysLabel: 'Günlər',
      dismissLabel: 'Söndürmə üsulu',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Bir toxunuşla söndür',
      dismissHadith: 'Yazı', dismissHadithDesc: 'Qısa hədis yazaraq söndür',
      dismissMath: 'Riyaziyyat', dismissMathDesc: 'Məsələ həll edərək söndür',
      mathDiffLabel: 'Çətinlik səviyyəsi', mathEasy: 'Asan', mathMedium: 'Orta', mathHard: 'Çətin', mathCountLabel: 'Sual sayı',
      ringtoneLabel: 'Zəng səsi', ringtones: ['Səhər melodiyası', 'Hüzur zəngi', 'Səhər mehi', 'Klassik zəng', 'Kristal zənglər'],
      previewPlay: 'Dinlə', previewStop: 'Dayandır', volumeLabel: 'Səs səviyyəsi', vibrateLabel: 'Titrəşim',
      snoozeLabel: 'Təxirə sal', snoozeOff: 'Bağlı', minUnit: 'dəq',
      labelField: 'Ad', labelPlaceholder: 'Məs: Sübh namazı, Təhəccüd, İş',
      ringingAria: 'Zəngli saat çalır', snoozedBadge: 'Təxirə salınmış zəng', dismissBtn: 'Söndür',
      hadithPrefix: 'Rəsulullah (s.ə.s.) buyurdu ki:',
      hadiths: [
        'Əməllər niyyətlərə görədir.',
        'Asanlaşdırın, çətinləşdirməyin; müjdələyin, nifrət etdirməyin.',
        'Təmizlik imanın yarısıdır.',
        'Namaz dinin dirəyidir.',
        'Sizin ən xeyirliniz Quranı öyrənən və öyrədəndir.',
        'Xeyrə vəsilə olan xeyri edən kimidir.',
        'Gözəl söz sədəqədir.',
        'Müsəlman əlindən və dilindən digər müsəlmanların əmin olduğu kəsdir.',
        'Mərhəmət etməyənə mərhəmət olunmaz.',
        'Din nəsihətdir.'
      ],
      hadithPlaceholder: 'Hədisi-şərifi bura yazın...', hadithPrompt: 'Yuxarıdakı hədisi hərf, boşluq və durğu işarələri ilə eynilə yazın.',
      hadithProgressTpl: 'Doğru gedirsiniz ({done} / {total})', hadithError: 'Səhv simvol var (qırmızı yerləri silib düzəldin).',
      hadithComplete: 'Hədis tam doğru yazıldı. İndi zəngi dayandıra bilərsiniz.', hadithCompleteBtn: 'Dayandır / Tamamla',
      mathProgressTpl: 'Sual {cur} / {total}', mathPlaceholder: 'Cavabı yazın', mathSubmitBtn: 'Yoxla / Təsdiqlə', mathTryAgain: 'Yenidən cəhd et'
    },
    bg: {
      tab: 'Аларма', settingsTitle: 'Аларми', settingsSub: 'Управлявайте аларми, мелодии и начини за спиране',
      addAria: 'Добави нова аларма', empty: 'Все още няма зададени аларми. Докоснете +, за да добавите нова.',
      defaultLabel: 'Аларма', sampleFajr: 'Сутрешен намаз', sampleTahajjud: 'Тахаджуд', sampleWork: 'Работа / Училище',
      days: ['Нед', 'Пон', 'Вто', 'Сря', 'Чет', 'Пет', 'Съб'],
      once: 'Еднократно', everyDay: 'Всеки ден', weekdays: 'Делници', weekends: 'Уикенд',
      newTitle: 'Нова аларма', editTitle: 'Редактиране на аларма', save: 'Запази', cancel: 'Отказ', backAria: 'Отказ и назад', deleteBtn: 'Изтрий алармата',
      hour: 'Час', minute: 'Минута', daysLabel: 'Дни',
      dismissLabel: 'Начин за спиране',
      dismissDefault: 'Нормален', dismissDefaultDesc: 'Спиране с едно докосване',
      dismissHadith: 'Писане', dismissHadithDesc: 'Спиране чрез изписване на кратък хадис',
      dismissMath: 'Математика', dismissMathDesc: 'Спиране чрез решаване на задачи',
      mathDiffLabel: 'Трудност', mathEasy: 'Лесно', mathMedium: 'Средно', mathHard: 'Трудно', mathCountLabel: 'Брой задачи',
      ringtoneLabel: 'Мелодия', ringtones: ['Утринна мелодия', 'Камбана на мира', 'Утринен бриз', 'Класическа аларма', 'Кристални камбанки'],
      previewPlay: 'Чуй', previewStop: 'Спри', volumeLabel: 'Сила на звука', vibrateLabel: 'Вибрация',
      snoozeLabel: 'Отлагане', snoozeOff: 'Изкл.', minUnit: 'мин',
      labelField: 'Етикет', labelPlaceholder: 'Напр. Сутрешен намаз, Тахаджуд, Работа',
      ringingAria: 'Алармата звъни', snoozedBadge: 'Отложена аларма', dismissBtn: 'Спри',
      hadithPrefix: 'Пратеникът на Аллах (мир нему) каза:',
      hadiths: [
        'Делата се оценяват според намеренията.',
        'Улеснявайте, а не затруднявайте; радвайте, а не отблъсквайте.',
        'Чистотата е половината от вярата.',
        'Намазът е стълбът на религията.',
        'Най-добрите сред вас са онези, които учат Корана и го преподават.',
        'Който насочи към добро, има наградата на извършилия го.',
        'Добрата дума е милостиня.',
        'Мюсюлманин е този, от чийто език и ръка другите мюсюлмани са в безопасност.',
        'На онзи, който не проявява милост, няма да бъде оказана милост.',
        'Религията е искрен съвет.'
      ],
      hadithPlaceholder: 'Напишете хадиса тук...', hadithPrompt: 'Препишете хадиса по-горе точно, включително букви, интервали и пунктуация.',
      hadithProgressTpl: 'Отлично ({done} / {total})', hadithError: 'Има грешка (изтрийте и поправете червените знаци).',
      hadithComplete: 'Хадисът е написан точно. Вече можете да спрете алармата.', hadithCompleteBtn: 'Спри / Завърши',
      mathProgressTpl: 'Въпрос {cur} / {total}', mathPlaceholder: 'Въведете отговор', mathSubmitBtn: 'Провери / Потвърди', mathTryAgain: 'Опитайте отново'
    },
    fa: {
      tab: 'زنگ هشدار', settingsTitle: 'زنگ‌های هشدار', settingsSub: 'مدیریت زنگ‌های هشدار، آهنگ‌ها و روش‌های خاموش کردن',
      addAria: 'افزودن زنگ جدید', empty: 'هنوز زنگی تنظیم نشده است. برای افزودن زنگ جدید دکمه + را لمس کنید.',
      defaultLabel: 'زنگ هشدار', sampleFajr: 'نماز صبح', sampleTahajjud: 'نماز شب', sampleWork: 'کار / مدرسه',
      days: ['یکش', 'دوش', 'سه‌ش', 'چها', 'پنج', 'جمع', 'شنب'],
      once: 'یک بار', everyDay: 'هر روز', weekdays: 'روزهای کاری', weekends: 'آخر هفته',
      newTitle: 'زنگ جدید', editTitle: 'ویرایش زنگ', save: 'ذخیره', cancel: 'انصراف', backAria: 'انصراف و بازگشت', deleteBtn: 'حذف زنگ',
      hour: 'ساعت', minute: 'دقیقه', daysLabel: 'روزها',
      dismissLabel: 'روش خاموش کردن زنگ',
      dismissDefault: 'عادی', dismissDefaultDesc: 'خاموش کردن با یک لمس',
      dismissHadith: 'نوشتن', dismissHadithDesc: 'خاموش کردن با نوشتن یک حدیث کوتاه',
      dismissMath: 'ریاضی', dismissMathDesc: 'خاموش کردن با حل مسئله ریاضی',
      mathDiffLabel: 'سطح دشواری', mathEasy: 'آسان', mathMedium: 'متوسط', mathHard: 'سخت', mathCountLabel: 'تعداد مسائل',
      ringtoneLabel: 'آهنگ زنگ', ringtones: ['نوای سحر', 'زنگ آرامش', 'نسیم صبح', 'زنگ کلاسیک', 'زنگ‌های بلورین'],
      previewPlay: 'پخش', previewStop: 'توقف', volumeLabel: 'میزان صدا', vibrateLabel: 'لرزش',
      snoozeLabel: 'تعویق', snoozeOff: 'خاموش', minUnit: 'دقیقه',
      labelField: 'برچسب', labelPlaceholder: 'مثلاً نماز صبح، نماز شب، کار',
      ringingAria: 'زنگ در حال نواختن است', snoozedBadge: 'زنگ به تعویق افتاده', dismissBtn: 'خاموش کردن',
      hadithPrefix: 'رسول خدا (ص) فرمودند:',
      hadiths: [
        'اعمال به نیت‌ها بستگی دارد.',
        'آسان بگیرید و سخت نگیرید، مژده دهید و بیزار نکنید.',
        'پاکیزگی نیمی از ایمان است.',
        'نماز ستون دین است.',
        'بهترین شما کسی است که قرآن را بیاموزد و به دیگران بیاموزد.',
        'راهنمای کار نیک مانند انجام‌دهنده آن است.',
        'سخن نیکو صدقه است.',
        'مسلمان کسی است که دیگر مسلمانان از دست و زبان او در امان باشند.',
        'کسی که رحم نکند به او رحم نمی‌شود.',
        'دین خیرخواهی است.'
      ],
      hadithPlaceholder: 'حدیث شریف را اینجا بنویسید...', hadithPrompt: 'حدیث بالا را با حروف، فاصله‌ها و نشانه‌گذاری دقیقاً بنویسید.',
      hadithProgressTpl: 'آفرین، درست است ({done} / {total})', hadithError: 'خطا وجود دارد (حروف قرمز را پاک و اصلاح کنید).',
      hadithComplete: 'حدیث دقیق نوشته شد. اکنون می‌توانید زنگ را خاموش کنید.', hadithCompleteBtn: 'توقف / تکمیل',
      mathProgressTpl: 'سوال {cur} / {total}', mathPlaceholder: 'پاسخ را بنویسید', mathSubmitBtn: 'بررسی / تایید', mathTryAgain: 'دوباره تلاش کنید'
    },
    fil: {
      tab: 'Alarm', settingsTitle: 'Mga Alarm', settingsSub: 'Pamahalaan ang mga alarm, ringtone at paraan ng pagpatay',
      addAria: 'Magdagdag ng bagong alarm', empty: 'Wala pang nakatakdang alarm. Pindutin ang + upang magdagdag.',
      defaultLabel: 'Alarm', sampleFajr: 'Dasal sa Fajr', sampleTahajjud: 'Tahajjud', sampleWork: 'Trabaho / Paaralan',
      days: ['Lin', 'Lun', 'Mar', 'Miy', 'Huw', 'Biy', 'Sab'],
      once: 'Isang beses', everyDay: 'Araw-araw', weekdays: 'Araw ng trabaho', weekends: 'Sabado at Linggo',
      newTitle: 'Bagong Alarm', editTitle: 'I-edit ang Alarm', save: 'I-save', cancel: 'Kanselahin', backAria: 'Kanselahin at bumalik', deleteBtn: 'Burahin ang Alarm',
      hour: 'Oras', minute: 'Minuto', daysLabel: 'Mga Araw',
      dismissLabel: 'Paraan ng Pagpatay ng Alarm',
      dismissDefault: 'Normal', dismissDefaultDesc: 'Patayin sa isang pindot',
      dismissHadith: 'Pagsulat', dismissHadithDesc: 'Patayin sa pag-type ng maikling Hadith',
      dismissMath: 'Matematika', dismissMathDesc: 'Patayin sa pagsagot ng problema sa math',
      mathDiffLabel: 'Antas ng Hirap', mathEasy: 'Madali', mathMedium: 'Katamtaman', mathHard: 'Mahirap', mathCountLabel: 'Bilang ng Problema',
      ringtoneLabel: 'Ringtone', ringtones: ['Himig ng Madaling-Araw', 'Kampana ng Kapayapaan', 'Simoy ng Umaga', 'Klasikong Alarm', 'Kristal na Kampana'],
      previewPlay: 'Pakinggan', previewStop: 'Itigil', volumeLabel: 'Lakas ng Tunog', vibrateLabel: 'Panginginig',
      snoozeLabel: 'I-snooze', snoozeOff: 'Naka-off', minUnit: 'min',
      labelField: 'Pangalan', labelPlaceholder: 'Hal. Dasal sa Fajr, Tahajjud, Trabaho',
      ringingAria: 'Tumutunog ang Alarm', snoozedBadge: 'Na-snooze na Alarm', dismissBtn: 'Patayin',
      hadithPrefix: 'Sinabi ng Sugo ng Allah (sumakanya nawa ang kapayapaan):',
      hadiths: [
        'Ang mga gawa ay hinuhusgahan ayon sa intensyon.',
        'Gawing madali at huwag gawing mahirap; magbigay ng magandang balita at huwag magtaboy.',
        'Ang kalinisan ay kalahati ng pananampalataya.',
        'Ang salah ay ang haligi ng relihiyon.',
        'Ang pinakamabuti sa inyo ay ang nag-aaral ng Quran at nagtuturo nito.',
        'Ang nagtuturo sa kabutihan ay may gantimpalang katulad ng gumagawa nito.',
        'Ang mabuting salita ay kawanggawa.',
        'Ang Muslim ay ang taong ligtas ang ibang Muslim mula sa kanyang dila at kamay.',
        'Ang hindi nagpapakita ng awa ay hindi kaaawaan.',
        'Ang relihiyon ay tapat na payo.'
      ],
      hadithPlaceholder: 'I-type ang Hadith dito...', hadithPrompt: 'I-type nang eksakto ang Hadith sa itaas kasama ang mga titik, puwang, at bantas.',
      hadithProgressTpl: 'Tama ang takbo ({done} / {total})', hadithError: 'May mali (burahin at ayusin ang pulang titik).',
      hadithComplete: 'Tama ang pagka-type ng Hadith. Maaari mo nang patayin ang alarm.', hadithCompleteBtn: 'Itigil / Tapusin',
      mathProgressTpl: 'Tanong {cur} / {total}', mathPlaceholder: 'Ilagay ang sagot', mathSubmitBtn: 'Suriin / Kumpirmahin', mathTryAgain: 'Subukan muli'
    },
    hr: {
      tab: 'Alarm', settingsTitle: 'Alarmi', settingsSub: 'Upravljajte alarmima, melodijama i načinima isključivanja',
      addAria: 'Dodaj novi alarm', empty: 'Još nema postavljenih alarma. Dodirnite + za dodavanje novog alarma.',
      defaultLabel: 'Alarm', sampleFajr: 'Sabah-namaz', sampleTahajjud: 'Noćni namaz', sampleWork: 'Posao / Škola',
      days: ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'],
      once: 'Jednokratno', everyDay: 'Svaki dan', weekdays: 'Radnim danima', weekends: 'Vikendom',
      newTitle: 'Novi alarm', editTitle: 'Uredi alarm', save: 'Spremi', cancel: 'Odustani', backAria: 'Odustani i natrag', deleteBtn: 'Obriši alarm',
      hour: 'Sat', minute: 'Minuta', daysLabel: 'Dani',
      dismissLabel: 'Način isključivanja alarma',
      dismissDefault: 'Normalno', dismissDefaultDesc: 'Isključi jednim dodirom',
      dismissHadith: 'Pisanje', dismissHadithDesc: 'Isključi upisivanjem kratkog hadisa',
      dismissMath: 'Matematika', dismissMathDesc: 'Isključi rješavanjem zadataka',
      mathDiffLabel: 'Težina', mathEasy: 'Lako', mathMedium: 'Srednje', mathHard: 'Teško', mathCountLabel: 'Broj zadataka',
      ringtoneLabel: 'Melodija', ringtones: ['Melodija zore', 'Zvono mira', 'Jutarnji povjetarac', 'Klasični alarm', 'Kristalna zvona'],
      previewPlay: 'Poslušaj', previewStop: 'Zaustavi', volumeLabel: 'Glasnoća', vibrateLabel: 'Vibracija',
      snoozeLabel: 'Odgoda', snoozeOff: 'Isklj.', minUnit: 'min',
      labelField: 'Naziv', labelPlaceholder: 'Npr. Sabah-namaz, Noćni namaz, Posao',
      ringingAria: 'Alarm zvoni', snoozedBadge: 'Odgođeni alarm', dismissBtn: 'Isključi',
      hadithPrefix: 'Allahov Poslanik (mir neka je s njim) je rekao:',
      hadiths: [
        'Djela se vrjednuju prema namjerama.',
        'Olakšavajte, a ne otežavajte; obradujte, a ne odbijajte.',
        'Čistoća je pola vjere.',
        'Namaz je stup vjere.',
        'Najbolji među vama su oni koji uče Kuran i druge podučavaju.',
        'Onaj ko uputi na dobro ima nagradu kao onaj ko ga učini.',
        'Lijepa riječ je sadaka.',
        'Musliman je onaj od čijeg su jezika i ruku sigurni drugi muslimani.',
        'Ko nema milosti, neće mu biti ukazana milost.',
        'Vjera je iskren savjet.'
      ],
      hadithPlaceholder: 'Upišite hadis ovdje...', hadithPrompt: 'Prepišite gornji hadis točno, uključujući slova, razmake i interpunkciju.',
      hadithProgressTpl: 'Odlično ({done} / {total})', hadithError: 'Postoji greška (obrišite i ispravite crvene znakove).',
      hadithComplete: 'Hadis je točno upisan. Sada možete isključiti alarm.', hadithCompleteBtn: 'Zaustavi / Završi',
      mathProgressTpl: 'Zadatak {cur} / {total}', mathPlaceholder: 'Unesite odgovor', mathSubmitBtn: 'Provjeri / Potvrdi', mathTryAgain: 'Pokušaj ponovno'
    },
    he: {
      tab: 'שעון מעורר', settingsTitle: 'התראות שעון', settingsSub: 'ניהול שעונים מעוררים, צלצולים ושיטות כיבוי',
      addAria: 'הוסף שעון מעורר חדש', empty: 'אין עדיין שעונים מוגדרים. הקש על + כדי להוסיף שעון חדש.',
      defaultLabel: 'שעון מעורר', sampleFajr: 'תפילת שחר', sampleTahajjud: 'תפילת לילה', sampleWork: 'עבודה / לימודים',
      days: ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'],
      once: 'פעם אחת', everyDay: 'כל יום', weekdays: 'ימי חול', weekends: 'סוף שבוע',
      newTitle: 'שעון חדש', editTitle: 'עריכת שעון', save: 'שמור', cancel: 'ביטול', backAria: 'ביטול וחזרה', deleteBtn: 'מחק שעון',
      hour: 'שעה', minute: 'דקה', daysLabel: 'ימים',
      dismissLabel: 'שיטת כיבוי',
      dismissDefault: 'רגיל', dismissDefaultDesc: 'כיבוי בלחיצה אחת',
      dismissHadith: 'כתיבה', dismissHadithDesc: 'כיבוי על ידי הקלדת חדית׳ קצר',
      dismissMath: 'מתמטיקה', dismissMathDesc: 'כיבוי על ידי פתרון תרגילים',
      mathDiffLabel: 'רמת קושי', mathEasy: 'קל', mathMedium: 'בינוני', mathHard: 'קשה', mathCountLabel: 'מספר תרגילים',
      ringtoneLabel: 'צלצול', ringtones: ['מנגינת שחר', 'פעמון שלווה', 'רוח בוקר', 'שעון קלאסי', 'פעמוני קריסטל'],
      previewPlay: 'האזן', previewStop: 'עצור', volumeLabel: 'עוצמת שמע', vibrateLabel: 'רטט',
      snoozeLabel: 'נודניק', snoozeOff: 'כבוי', minUnit: 'דק׳',
      labelField: 'תווית', labelPlaceholder: 'לדוגמה: תפילת שחר, תפילת לילה, עבודה',
      ringingAria: 'השעון מצלצל', snoozedBadge: 'שעון מושהה', dismissBtn: 'כבה',
      hadithPrefix: 'שליח האל (עליו השלום) אמר:',
      hadiths: [
        'המעשים נמדדים לפי הכוונות.',
        'הקלו ואל תקשו; בשרו טוב ואל תרחיקו.',
        'הטהרה היא חצי מהאמונה.',
        'התפילה היא עמוד הדת.',
        'הטובים שבכם הם הלומדים את הקוראן ומלמדים אותו.',
        'המכוון למעשה טוב שכרו כשכר העושה אותו.',
        'מילה טובה היא צדקה.',
        'המוסלמי הוא מי שמוסלמים אחרים בטוחים מלשונו וממעשיו.',
        'מי שאינו מרחם לא ירחמו עליו.',
        'הדת היא עצה כנה.'
      ],
      hadithPlaceholder: 'הקלד את החדית׳ כאן...', hadithPrompt: 'הקלד את הטקסט למעלה במדויק, כולל אותיות, רווחים וסימני פיסוק.',
      hadithProgressTpl: 'נכון עד כה ({done} / {total})', hadithError: 'יש שגיאה (מחק ותקן את התווים באדום).',
      hadithComplete: 'הטקסט הוקלד במדויק. ניתן לכבות את השעון.', hadithCompleteBtn: 'עצור / סיים',
      mathProgressTpl: 'שאלה {cur} / {total}', mathPlaceholder: 'הזן תשובה', mathSubmitBtn: 'בדוק / אשר', mathTryAgain: 'נסה שוב'
    },
    it: {
      tab: 'Sveglia', settingsTitle: 'Sveglie', settingsSub: 'Gestisci sveglie personalizzate, suonerie e metodi di disattivazione',
      addAria: 'Aggiungi nuova sveglia', empty: 'Nessuna sveglia impostata. Tocca + per aggiungere una nuova sveglia.',
      defaultLabel: 'Sveglia', sampleFajr: 'Preghiera del Fajr', sampleTahajjud: 'Tahajjud', sampleWork: 'Lavoro / Scuola',
      days: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
      once: 'Una volta', everyDay: 'Ogni giorno', weekdays: 'Giorni feriali', weekends: 'Fine settimana',
      newTitle: 'Nuova sveglia', editTitle: 'Modifica sveglia', save: 'Salva', cancel: 'Annulla', backAria: 'Annulla e torna indietro', deleteBtn: 'Elimina sveglia',
      hour: 'Ora', minute: 'Minuto', daysLabel: 'Giorni',
      dismissLabel: 'Metodo di disattivazione',
      dismissDefault: 'Normale', dismissDefaultDesc: 'Spegni con un tocco',
      dismissHadith: 'Scrittura', dismissHadithDesc: 'Spegni scrivendo un breve Hadith',
      dismissMath: 'Matematica', dismissMathDesc: 'Spegni risolvendo operazioni',
      mathDiffLabel: 'Difficoltà', mathEasy: 'Facile', mathMedium: 'Media', mathHard: 'Difficile', mathCountLabel: 'Numero di problemi',
      ringtoneLabel: 'Suoneria', ringtones: ['Melodia dell’alba', 'Campana di pace', 'Brezza mattutina', 'Sveglia classica', 'Campane di cristallo'],
      previewPlay: 'Ascolta', previewStop: 'Ferma', volumeLabel: 'Volume', vibrateLabel: 'Vibrazione',
      snoozeLabel: 'Posticipa', snoozeOff: 'Disattivo', minUnit: 'min',
      labelField: 'Etichetta', labelPlaceholder: 'Es. Preghiera del Fajr, Tahajjud, Lavoro',
      ringingAria: 'Sveglia in corso', snoozedBadge: 'Sveglia posticipata', dismissBtn: 'Spegni',
      hadithPrefix: 'Il Messaggero di Allah (pace su di lui) disse:',
      hadiths: [
        'Le azioni sono giudicate in base alle intenzioni.',
        'Rendete le cose facili e non difficili; portate buone notizie e non allontanate le persone.',
        'La purezza è metà della fede.',
        'La preghiera è il pilastro della religione.',
        'I migliori tra voi sono coloro che imparano il Corano e lo insegnano.',
        'Chi guida verso il bene ha la stessa ricompensa di chi lo compie.',
        'Una buona parola è carità.',
        'Il musulmano è colui dalla cui lingua e mano gli altri musulmani sono al sicuro.',
        'Chi non mostra misericordia non riceverà misericordia.',
        'La religione è consiglio sincero.'
      ],
      hadithPlaceholder: 'Scrivi qui l’Hadith...', hadithPrompt: 'Trascrivi esattamente l’Hadith sopra, incluse lettere, spazi e punteggiatura.',
      hadithProgressTpl: 'Ottimo ({done} / {total})', hadithError: 'C’è un errore (cancella e correggi i caratteri in rosso).',
      hadithComplete: 'Hadith scritto correttamente. Puoi fermare la sveglia.', hadithCompleteBtn: 'Ferma / Completa',
      mathProgressTpl: 'Domanda {cur} / {total}', mathPlaceholder: 'Inserisci risposta', mathSubmitBtn: 'Verifica / Conferma', mathTryAgain: 'Riprova'
    },
    ja: {
      tab: 'アラーム', settingsTitle: 'アラーム', settingsSub: 'カスタムアラーム、着信音、解除方法を管理',
      addAria: '新しいアラームを追加', empty: 'アラームはまだありません。+ ボタンをタップして追加してください。',
      defaultLabel: 'アラーム', sampleFajr: 'ファジュル礼拝', sampleTahajjud: 'タハッジュド', sampleWork: '仕事 / 学校',
      days: ['日', '月', '火', '水', '木', '金', '土'],
      once: '1回のみ', everyDay: '毎日', weekdays: '平日', weekends: '週末',
      newTitle: '新しいアラーム', editTitle: 'アラームを編集', save: '保存', cancel: 'キャンセル', backAria: 'キャンセルして戻る', deleteBtn: 'アラームを削除',
      hour: '時', minute: '分', daysLabel: '曜日',
      dismissLabel: 'アラーム解除方法',
      dismissDefault: '通常', dismissDefaultDesc: 'ワンタップで停止',
      dismissHadith: '入力', dismissHadithDesc: '短いハディースを入力して停止',
      dismissMath: '算数', dismissMathDesc: '計算問題を解いて停止',
      mathDiffLabel: '難易度', mathEasy: 'かんたん', mathMedium: 'ふつう', mathHard: 'むずかしい', mathCountLabel: '問題数',
      ringtoneLabel: '着信音', ringtones: ['夜明けの旋律', '安らぎの鐘', '朝のそよ風', 'クラシックアラーム', 'クリスタルベル'],
      previewPlay: '試聴', previewStop: '停止', volumeLabel: '音量', vibrateLabel: 'バイブレーション',
      snoozeLabel: 'スヌーズ', snoozeOff: 'オフ', minUnit: '分',
      labelField: 'ラベル', labelPlaceholder: '例：ファジュル礼拝、タハッジュド、仕事',
      ringingAria: 'アラーム鳴動中', snoozedBadge: 'スヌーズ中のアラーム', dismissBtn: '停止',
      hadithPrefix: 'アッラーの使徒（彼に平安あれ）は言われました：',
      hadiths: [
        '行いは意図によって決まります。',
        '容易にし、困難にしてはなりません。吉報を伝え、遠ざけてはなりません。',
        '清浄は信仰の半分です。',
        '礼拝は宗教の柱です。',
        'あなたがたの中で最も優れた者は、クルアーンを学び、教える者です。',
        '善へ導く者は、それを行う者と同じ報いを得ます。',
        '良い言葉は施しです。',
        'ムスリムとは、その舌と手から他のムスリムが安全である者のことです。',
        '慈悲を示さない者は、慈悲を受けられません。',
        '宗教とは誠実な助言です。'
      ],
      hadithPlaceholder: 'ここにハディースを入力...', hadithPrompt: '上のハディースを句読点を含めて正確に入力してください。',
      hadithProgressTpl: '順調です（{done} / {total}）', hadithError: '誤りがあります（赤い文字を消して修正してください）。',
      hadithComplete: '正確に入力されました。アラームを停止できます。', hadithCompleteBtn: '停止 / 完了',
      mathProgressTpl: '問題 {cur} / {total}', mathPlaceholder: '答えを入力', mathSubmitBtn: '確認 / 決定', mathTryAgain: 'もう一度お試しください'
    },
    ky: {
      tab: 'Ойготкуч', settingsTitle: 'Ойготкучтар', settingsSub: 'Ыңгайлаштырылган ойготкучтар, үндөр жана өчүрүү ыкмалары',
      addAria: 'Жаңы ойготкуч кошуу', empty: 'Азырынча ойготкуч жок. Жаңы ойготкуч кошуу үчүн + баскычын басыңыз.',
      defaultLabel: 'Ойготкуч', sampleFajr: 'Багымдат намазы', sampleTahajjud: 'Тахажжуд', sampleWork: 'Жумуш / Мектеп',
      days: ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'],
      once: 'Бир жолу', everyDay: 'Күн сайын', weekdays: 'Иш күндөрү', weekends: 'Дем алыш',
      newTitle: 'Жаңы ойготкуч', editTitle: 'Ойготкучту түзөтүү', save: 'Сактоо', cancel: 'Жокко чыгаруу', backAria: 'Жокко чыгарып кайтуу', deleteBtn: 'Ойготкучту өчүрүү',
      hour: 'Саат', minute: 'Мүнөт', daysLabel: 'Күндөр',
      dismissLabel: 'Өчүрүү ыкмасы',
      dismissDefault: 'Кадимки', dismissDefaultDesc: 'Бир басуу менен өчүрүү',
      dismissHadith: 'Жазуу', dismissHadithDesc: 'Кыска хадис жазып өчүрүү',
      dismissMath: 'Математика', dismissMathDesc: 'Эсеп чыгарып өчүрүү',
      mathDiffLabel: 'Татаалдыгы', mathEasy: 'Оңой', mathMedium: 'Орточо', mathHard: 'Кыйын', mathCountLabel: 'Суроолор саны',
      ringtoneLabel: 'Обон', ringtones: ['Таң обону', 'Тынчтык коңгуроосу', 'Таңкы жел', 'Классикалык коңгуроо', 'Хрусталь коңгуроо'],
      previewPlay: 'Угуу', previewStop: 'Токтотуу', volumeLabel: 'Үн деңгээли', vibrateLabel: 'Титирөө',
      snoozeLabel: 'Кийинкиге калтыруу', snoozeOff: 'Өчүк', minUnit: 'мүн',
      labelField: 'Аталышы', labelPlaceholder: 'Мис.: Багымдат намазы, Тахажжуд, Жумуш',
      ringingAria: 'Ойготкуч шыңгырап жатат', snoozedBadge: 'Кийинкиге жылдырылган ойготкуч', dismissBtn: 'Өчүрүү',
      hadithPrefix: 'Аллахтын Элчиси (ага тынчтык болсун) айтты:',
      hadiths: [
        'Амалдар ниеттерге жараша бааланат.',
        'Жеңилдеткиле, кыйындатпагыла; сүйүндүргүлө, бездирбегиле.',
        'Тазалык — ыймандын жарымы.',
        'Намаз — диндин түркүгү.',
        'Силердин эң жакшыңар — Куранды үйрөнгөн жана үйрөткөн адам.',
        'Жакшылыкка себепчи болгон аны жасаган сыяктуу.',
        'Жакшы сөз — садака.',
        'Мусулман — тилинен жана колунан башка мусулмандар зыян көрбөгөн адам.',
        'Мээримдүүлүк кылбаганга мээримдүүлүк кылынбайт.',
        'Дин — бул насаат.'
      ],
      hadithPlaceholder: 'Хадисти ушул жерге жазыңыз...', hadithPrompt: 'Жогорудагы хадисти тамга, боштук жана тыныш белгилери менен так жазыңыз.',
      hadithProgressTpl: 'Туура баратасыз ({done} / {total})', hadithError: 'Ката бар (кызыл белгилерди өчүрүп оңдоңуз).',
      hadithComplete: 'Хадис так жазылды. Эми ойготкучту өчүрө аласыз.', hadithCompleteBtn: 'Токтотуу / Бүтүрүү',
      mathProgressTpl: 'Суроо {cur} / {total}', mathPlaceholder: 'Жообун жазыңыз', mathSubmitBtn: 'Текшерүү / Ырастоо', mathTryAgain: 'Кайра аракет кылыңыз'
    },
    ms: {
      tab: 'Penggera', settingsTitle: 'Penggera', settingsSub: 'Urus penggera tersuai, nada dering dan kaedah matikan',
      addAria: 'Tambah penggera baharu', empty: 'Tiada penggera ditetapkan lagi. Ketik butang + untuk menambah penggera baharu.',
      defaultLabel: 'Penggera', sampleFajr: 'Solat Subuh', sampleTahajjud: 'Tahajud', sampleWork: 'Kerja / Sekolah',
      days: ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'],
      once: 'Sekali', everyDay: 'Setiap hari', weekdays: 'Hari bekerja', weekends: 'Hujung minggu',
      newTitle: 'Penggera Baharu', editTitle: 'Edit Penggera', save: 'Simpan', cancel: 'Batal', backAria: 'Batal dan kembali', deleteBtn: 'Padam Penggera',
      hour: 'Jam', minute: 'Minit', daysLabel: 'Hari',
      dismissLabel: 'Kaedah Matikan Penggera',
      dismissDefault: 'Biasa', dismissDefaultDesc: 'Matikan dengan satu ketikan',
      dismissHadith: 'Tulisan', dismissHadithDesc: 'Matikan dengan menaip Hadis ringkas',
      dismissMath: 'Matematik', dismissMathDesc: 'Matikan dengan menyelesaikan soalan',
      mathDiffLabel: 'Tahap Kesukaran', mathEasy: 'Mudah', mathMedium: 'Sederhana', mathHard: 'Sukar', mathCountLabel: 'Bilangan Soalan',
      ringtoneLabel: 'Nada Dering', ringtones: ['Melodi Sahur', 'Loceng Damai', 'Bayu Pagi', 'Penggera Klasik', 'Loceng Kristal'],
      previewPlay: 'Dengar', previewStop: 'Henti', volumeLabel: 'Kelantangan', vibrateLabel: 'Getaran',
      snoozeLabel: 'Tunda', snoozeOff: 'Mati', minUnit: 'min',
      labelField: 'Label', labelPlaceholder: 'Cth. Solat Subuh, Tahajud, Kerja',
      ringingAria: 'Penggera Berbunyi', snoozedBadge: 'Penggera Ditunda', dismissBtn: 'Matikan',
      hadithPrefix: 'Rasulullah SAW bersabda:',
      hadiths: [
        'Sesungguhnya setiap amalan bergantung pada niatnya.',
        'Permudahkanlah dan jangan menyulitkan; berilah khabar gembira dan jangan menjauhkan.',
        'Kebersihan adalah sebahagian daripada iman.',
        'Solat adalah tiang agama.',
        'Sebaik-baik kamu ialah orang yang belajar Al-Quran dan mengajarkannya.',
        'Orang yang menunjukkan kebaikan mendapat pahala seperti orang yang melakukannya.',
        'Kata-kata yang baik adalah sedekah.',
        'Seorang Muslim ialah orang yang menyelamatkan Muslim lain daripada lidah dan tangannya.',
        'Sesiapa yang tidak mengasihani tidak akan dikasihani.',
        'Agama itu adalah nasihat.'
      ],
      hadithPlaceholder: 'Taip Hadis di sini...', hadithPrompt: 'Taip Hadis di atas dengan tepat termasuk huruf, jarak dan tanda baca.',
      hadithProgressTpl: 'Tepat sekali ({done} / {total})', hadithError: 'Terdapat kesilapan (padam dan betulkan aksara merah).',
      hadithComplete: 'Hadis ditaip dengan betul. Anda boleh mematikan penggera sekarang.', hadithCompleteBtn: 'Henti / Selesai',
      mathProgressTpl: 'Soalan {cur} / {total}', mathPlaceholder: 'Masukkan jawapan', mathSubmitBtn: 'Semak / Sahkan', mathTryAgain: 'Cuba lagi'
    },
    uz: {
      tab: 'Budilnik', settingsTitle: 'Budilniklar', settingsSub: 'Maxsus budilniklar, kuylar va oʻchirish usullarini boshqaring',
      addAria: 'Yangi budilnik qoʻshish', empty: 'Hali budilnik oʻrnatilmagan. Yangi budilnik qoʻshish uchun + tugmasini bosing.',
      defaultLabel: 'Budilnik', sampleFajr: 'Bomdod namozi', sampleTahajjud: 'Tahajjud', sampleWork: 'Ish / Maktab',
      days: ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'],
      once: 'Bir marta', everyDay: 'Har kuni', weekdays: 'Ish kunlari', weekends: 'Dam olish',
      newTitle: 'Yangi budilnik', editTitle: 'Budilnikni tahrirlash', save: 'Saqlash', cancel: 'Bekor qilish', backAria: 'Bekor qilish va qaytish', deleteBtn: 'Budilnikni oʻchirish',
      hour: 'Soat', minute: 'Daqiqa', daysLabel: 'Kunlar',
      dismissLabel: 'Oʻchirish usuli',
      dismissDefault: 'Oddiy', dismissDefaultDesc: 'Bir bosishda oʻchirish',
      dismissHadith: 'Yozuv', dismissHadithDesc: 'Qisqa hadis yozib oʻchirish',
      dismissMath: 'Matematika', dismissMathDesc: 'Misol yechib oʻchirish',
      mathDiffLabel: 'Qiyinlik darajasi', mathEasy: 'Oson', mathMedium: 'Oʻrtacha', mathHard: 'Qiyin', mathCountLabel: 'Misollar soni',
      ringtoneLabel: 'Qoʻngʻiroq ovozi', ringtones: ['Sahar ohangi', 'Osuda qoʻngʻiroq', 'Tonggi shabada', 'Klassik budilnik', 'Billur qoʻngʻiroq'],
      previewPlay: 'Tinglash', previewStop: 'Toʻxtatish', volumeLabel: 'Ovoz balandligi', vibrateLabel: 'Tebranish',
      snoozeLabel: 'Kechiktirish', snoozeOff: 'Oʻchiq', minUnit: 'daq',
      labelField: 'Nomi', labelPlaceholder: 'Masalan: Bomdod namozi, Tahajjud, Ish',
      ringingAria: 'Budilnik chalinmoqda', snoozedBadge: 'Kechiktirilgan budilnik', dismissBtn: 'Oʻchirish',
      hadithPrefix: 'Rasululloh (s.a.v.) dedilar:',
      hadiths: [
        'Amallar niyatlarga bogʻliqdir.',
        'Osonlashtiring, qiyinlashtirmang; xushxabar bering, bezdirmang.',
        'Poklik imonning yarmidir.',
        'Namoz dinning ustunidir.',
        'Sizlarning eng yaxshilaringiz Qur’onni oʻrganib, boshqalarga oʻrgatganlaringizdir.',
        'Yaxshilikka dalolat qiluvchi uni qilgan kabidir.',
        'Yaxshi soʻz sadaqadir.',
        'Musulmon tili va qoʻlidan boshqa musulmonlar omon boʻlgan kishidir.',
        'Rahm qilmaganga rahm qilinmaydi.',
        'Din nasihatdir.'
      ],
      hadithPlaceholder: 'Hadisni shu yerga yozing...', hadithPrompt: 'Yuqoridagi hadisni harf, boʻsh joy va tinish belgilari bilan aynan yozing.',
      hadithProgressTpl: 'Toʻgʻri ketyapsiz ({done} / {total})', hadithError: 'Xato bor (qizil belgilarni oʻchirib tuzating).',
      hadithComplete: 'Hadis toʻliq toʻgʻri yozildi. Endi budilnikni toʻxtatishingiz mumkin.', hadithCompleteBtn: 'Toʻxtatish / Yakunlash',
      mathProgressTpl: 'Savol {cur} / {total}', mathPlaceholder: 'Javobni yozing', mathSubmitBtn: 'Tekshirish / Tasdiqlash', mathTryAgain: 'Qayta urining'
    },
    ps: {
      tab: 'الارم', settingsTitle: 'الارمونه', settingsSub: 'ځانګړي الارمونه، غږونه او د بندولو لارې تنظیم کړئ',
      addAria: 'نوی الارم زیات کړئ', empty: 'تر اوسه کوم الارم نشته. د نوي الارم لپاره + تڼۍ کېکاږئ.',
      defaultLabel: 'الارم', sampleFajr: 'د سهار لمونځ', sampleTahajjud: 'تهجد', sampleWork: 'کار / ښوونځی',
      days: ['یکش', 'دوش', 'سه‌ش', 'چها', 'پنج', 'جمع', 'شنب'],
      once: 'یو ځل', everyDay: 'هر ورځ', weekdays: 'کاري ورځې', weekends: 'د اونۍ پای',
      newTitle: 'نوی الارم', editTitle: 'الارم سمول', save: 'خوندي کول', cancel: 'لغوه کول', backAria: 'لغوه کول او بېرته تګ', deleteBtn: 'الارم لرې کول',
      hour: 'ساعت', minute: 'دقیقه', daysLabel: 'ورځې',
      dismissLabel: 'د الارم بندولو طریقه',
      dismissDefault: 'عادي', dismissDefaultDesc: 'په یو ځل لمس بندول',
      dismissHadith: 'لیکل', dismissHadithDesc: 'د لنډ حدیث په لیکلو بندول',
      dismissMath: 'ریاضي', dismissMathDesc: 'د حسابي پوښتنو په حل کولو بندول',
      mathDiffLabel: 'د سختۍ کچه', mathEasy: 'اسانه', mathMedium: 'منځنی', mathHard: 'سخت', mathCountLabel: 'د پوښتنو شمېر',
      ringtoneLabel: 'زنګ غږ', ringtones: ['د سهار نغمه', 'د سکون زنګ', 'د سهار نسیم', 'کلاسیک الارم', 'بلوري زنګونه'],
      previewPlay: 'اورېدل', previewStop: 'درول', volumeLabel: 'د غږ کچه', vibrateLabel: 'لړزه',
      snoozeLabel: 'ځنډول', snoozeOff: 'بند', minUnit: 'دقیقې',
      labelField: 'نوم', labelPlaceholder: 'لکه: د سهار لمونځ، تهجد، کار',
      ringingAria: 'الارم غږېږي', snoozedBadge: 'ځنډول شوی الارم', dismissBtn: 'بندول',
      hadithPrefix: 'رسول الله ﷺ فرمایلي دي:',
      hadiths: [
        'اعمال په نیتونو پورې اړه لري.',
        'اساني کوئ او سختي مه کوئ، زیری ورکوئ او کرکه مه خپروئ.',
        'پاکي د ایمان نیمایي ده.',
        'لمونځ د دین ستنه ده.',
        'ستاسو تر ټولو غوره هغه څوک دی چې قرآن زده کړي او نورو ته یې وښيي.',
        'د نېکۍ لارښود د نېکۍ کوونکي په شان دی.',
        'ښه خبره صدقه ده.',
        'مسلمان هغه څوک دی چې نور مسلمانان یې له ژبې او لاس څخه خوندي وي.',
        'څوک چې رحم ونه کړي، پر هغه رحم نه کېږي.',
        'دین نصیحت دی.'
      ],
      hadithPlaceholder: 'حدیث شریف دلته ولیکئ...', hadithPrompt: 'پورتنی حدیث له تورو، تشو او نښو سره سم ولیکئ.',
      hadithProgressTpl: 'سم روان یاست ({done} / {total})', hadithError: 'تېروتنه ده (سره توري پاک او سم کړئ).',
      hadithComplete: 'حدیث سم ولیکل شو. اوس کولای شئ الارم بند کړئ.', hadithCompleteBtn: 'درول / بشپړول',
      mathProgressTpl: 'پوښتنه {cur} / {total}', mathPlaceholder: 'ځواب ولیکئ', mathSubmitBtn: 'کتل / تاییدول', mathTryAgain: 'بیا هڅه وکړئ'
    },
    sw: {
      tab: 'Kengele', settingsTitle: 'Kengele', settingsSub: 'Dhibiti kengele maalum, milio na njia za kuzima',
      addAria: 'Ongeza kengele mpya', empty: 'Hakuna kengele iliyowekwa bado. Gusa kitufe cha + kuongeza kengele mpya.',
      defaultLabel: 'Kengele', sampleFajr: 'Swala ya Alfajiri', sampleTahajjud: 'Tahajjud', sampleWork: 'Kazi / Shule',
      days: ['Jpi', 'Jtt', 'Jnn', 'Jtn', 'Alh', 'Iju', 'Jmo'],
      once: 'Mara moja', everyDay: 'Kila siku', weekdays: 'Siku za kazi', weekends: 'Wikendi',
      newTitle: 'Kengele Mpya', editTitle: 'Hariri Kengele', save: 'Hifadhi', cancel: 'Ghairi', backAria: 'Ghairi na urudi', deleteBtn: 'Futa Kengele',
      hour: 'Saa', minute: 'Dakika', daysLabel: 'Siku',
      dismissLabel: 'Njia ya Kuzima Kengele',
      dismissDefault: 'Kawaida', dismissDefaultDesc: 'Zima kwa mguso mmoja',
      dismissHadith: 'Kuandika', dismissHadithDesc: 'Zima kwa kuandika Hadithi fupi',
      dismissMath: 'Hisabati', dismissMathDesc: 'Zima kwa kutatua hesabu',
      mathDiffLabel: 'Kiwango cha Ugumu', mathEasy: 'Rahisi', mathMedium: 'Wastani', mathHard: 'Ngumu', mathCountLabel: 'Idadi ya Maswali',
      ringtoneLabel: 'Mlio', ringtones: ['Wimbo wa Alfajiri', 'Kengele ya Amani', 'Upepo wa Asubuhi', 'Kengele ya Kawaida', 'Kengele za Kioo'],
      previewPlay: 'Sikiliza', previewStop: 'Simamisha', volumeLabel: 'Sauti', vibrateLabel: 'Mtetemo',
      snoozeLabel: 'Ahirisha', snoozeOff: 'Zima', minUnit: 'dak',
      labelField: 'Jina', labelPlaceholder: 'Mf. Swala ya Alfajiri, Tahajjud, Kazi',
      ringingAria: 'Kengele inalia', snoozedBadge: 'Kengele iliyoahirishwa', dismissBtn: 'Zima',
      hadithPrefix: 'Mtume wa Allah (rehema na amani zimshukie) amesema:',
      hadiths: [
        'Matendo hulipwa kulingana na nia.',
        'Rahisisheni wala msifanye ugumu; toeni bishara njema wala msifukuze watu.',
        'Usafi ni nusu ya imani.',
        'Swala ni nguzo ya dini.',
        'Mbora wenu ni yule anayejifunza Qurani na kuifundisha.',
        'Anayeelekeza katika wema ana malipo sawa na mwenye kuufanya.',
        'Neno zuri ni sadaka.',
        'Muislamu ni yule ambaye Waislamu wengine wako salama kutokana na ulimi wake na mkono wake.',
        'Asiyehurumia hatahurumiwa.',
        'Dini ni nasaha njema.'
      ],
      hadithPlaceholder: 'Andika Hadithi hapa...', hadithPrompt: 'Andika Hadithi hapo juu kama ilivyo, pamoja na herufi, nafasi na alama za uakifishaji.',
      hadithProgressTpl: 'Vizuri sana ({done} / {total})', hadithError: 'Kuna kosa (futa na urekebishe herufi nyekundu).',
      hadithComplete: 'Hadithi imeandikwa kwa usahihi. Unaweza kuzima kengele sasa.', hadithCompleteBtn: 'Simamisha / Kamilisha',
      mathProgressTpl: 'Swali {cur} / {total}', mathPlaceholder: 'Ingiza jibu', mathSubmitBtn: 'Kagua / Thibitisha', mathTryAgain: 'Jaribu tena'
    },
    el: {
      tab: 'Ξυπνητήρι', settingsTitle: 'Ξυπνητήρια', settingsSub: 'Διαχειριστείτε ξυπνητήρια, ήχους και τρόπους απενεργοποίησης',
      addAria: 'Προσθήκη νέου ξυπνητηριού', empty: 'Δεν υπάρχουν ακόμη ξυπνητήρια. Πατήστε + για να προσθέσετε ένα νέο.',
      defaultLabel: 'Ξυπνητήρι', sampleFajr: 'Πρωινή προσευχή', sampleTahajjud: 'Ταχατζούντ', sampleWork: 'Εργασία / Σχολείο',
      days: ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'],
      once: 'Μία φορά', everyDay: 'Κάθε μέρα', weekdays: 'Καθημερινές', weekends: 'Σαββατοκύριακο',
      newTitle: 'Νέο ξυπνητήρι', editTitle: 'Επεξεργασία ξυπνητηριού', save: 'Αποθήκευση', cancel: 'Ακύρωση', backAria: 'Ακύρωση και επιστροφή', deleteBtn: 'Διαγραφή ξυπνητηριού',
      hour: 'Ώρα', minute: 'Λεπτό', daysLabel: 'Ημέρες',
      dismissLabel: 'Τρόπος απενεργοποίησης',
      dismissDefault: 'Κανονικό', dismissDefaultDesc: 'Κλείσιμο με ένα άγγιγμα',
      dismissHadith: 'Γραφή', dismissHadithDesc: 'Κλείσιμο γράφοντας ένα σύντομο Χαντίθ',
      dismissMath: 'Μαθηματικά', dismissMathDesc: 'Κλείσιμο λύνοντας πράξεις',
      mathDiffLabel: 'Δυσκολία', mathEasy: 'Εύκολο', mathMedium: 'Μέτριο', mathHard: 'Δύσκολο', mathCountLabel: 'Αριθμός πράξεων',
      ringtoneLabel: 'Ήχος κλήσης', ringtones: ['Μελωδία αυγής', 'Καμπάνα γαλήνης', 'Πρωινή αύρα', 'Κλασικό ξυπνητήρι', 'Κρυστάλλινα καμπανάκια'],
      previewPlay: 'Ακρόαση', previewStop: 'Διακοπή', volumeLabel: 'Ένταση ήχου', vibrateLabel: 'Δόνηση',
      snoozeLabel: 'Αναβολή', snoozeOff: 'Ανενεργό', minUnit: 'λεπ',
      labelField: 'Ετικέτα', labelPlaceholder: 'Π.χ. Πρωινή προσευχή, Ταχατζούντ, Εργασία',
      ringingAria: 'Το ξυπνητήρι χτυπά', snoozedBadge: 'Αναβληθέν ξυπνητήρι', dismissBtn: 'Κλείσιμο',
      hadithPrefix: 'Ο Αγγελιοφόρος του Αλλάχ (ειρήνη σ’ αυτόν) είπε:',
      hadiths: [
        'Οι πράξεις κρίνονται από τις προθέσεις.',
        'Κάνετε τα πράγματα εύκολα και όχι δύσκολα; δίνετε καλά νέα και μην απομακρύνετε.',
        'Η καθαριότητα είναι το μισό της πίστης.',
        'Η προσευχή είναι ο στύλος της θρησκείας.',
        'Οι καλύτεροι από εσάς είναι όσοι μαθαίνουν το Κοράνι και το διδάσκουν.',
        'Όποιος οδηγεί στο καλό έχει την ίδια ανταμοιβή με εκείνον που το πράττει.',
        'Ο καλός λόγος είναι ελεημοσύνη.',
        'Μουσουλμάνος είναι εκείνος από τη γλώσσα και το χέρι του οποίου είναι ασφαλείς οι άλλοι μουσουλμάνοι.',
        'Όποιος δεν δείχνει έλεος δεν θα λάβει έλεος.',
        'Η θρησκεία είναι ειλικρινής συμβουλή.'
      ],
      hadithPlaceholder: 'Γράψτε το Χαντίθ εδώ...', hadithPrompt: 'Γράψτε το παραπάνω Χαντίθ ακριβώς, συμπεριλαμβανομένων γραμμάτων, κενών και στίξης.',
      hadithProgressTpl: 'Πολύ καλά ({done} / {total})', hadithError: 'Υπάρχει λάθος (διαγράψτε και διορθώστε τα κόκκινα γράμματα).',
      hadithComplete: 'Το Χαντίθ γράφτηκε σωστά. Μπορείτε να κλείσετε το ξυπνητήρι.', hadithCompleteBtn: 'Διακοπή / Ολοκλήρωση',
      mathProgressTpl: 'Ερώτηση {cur} / {total}', mathPlaceholder: 'Εισάγετε απάντηση', mathSubmitBtn: 'Έλεγχος / Επιβεβαίωση', mathTryAgain: 'Δοκιμάστε ξανά'
    }
  };

  function getAlarmI18n() {
    return ALARM_I18N[CURRENT_LANG] || ALARM_I18N.en || ALARM_I18N.tr;
  }

  const ALARM_EXT_I18N = {
    tr: {
      ringtones5: ['1 - Seher Melodisi', '2 - Geri Sayım (Tik-Tak)', '3 - Klasik Alarm', '4 - Güçlü Siren / Acil Uyarı', '5 - Çok Yüksek Metalik Çan / Gürültülü Alarm'],
      listTopTitle: 'Kurulu Alarmlar', infoBtnAria: 'Alarm özellikleri hakkında bilgi', infoTitle: 'Namaz Alarmı Hakkında',
      infoStrongWakeTitle: 'Güçlü Uyandırma:', infoStrongWakeBody: 'Alarm çalarken geri tuşu ve ses kısma tuşları kilitlidir; telefon sessizde olsa bile ses çalar.',
      infoAutoStopTitle: 'Otomatik Durma:', infoAutoStopBody: 'Telefon sizden uzakta kalırsa alarm 15 dakika sonra kendiliğinden susar; titreşim en fazla 1 dakika sürer.',
      infoEmergencyTitle: 'Acil Kapatma:', infoEmergencyBody: 'Görevi çözemezseniz veya acil bir durumda kalırsanız, alarm ekranındaki "Acil Kapat" butonuna 30 saniye kesintisiz basılı tutarak alarmı susturabilirsiniz.',
      infoOkBtn: 'Anladım', testBtn: 'Test', testBadge: 'Test Provası',
      copyBtn: 'Kopyala', deleteShortBtn: 'Sil', copiedToast: 'Alarm kopyalandı', deletedToast: 'Alarm silindi',
      emergencyBtn: 'Acil Kapat', emergencyAria: 'Acil kapatmak için 30 saniye basılı tutun', emergencyHoldTpl: 'Basılı tutun ({sec} sn)', emergencyHint: '30 sn basılı tutun',
      hadithZoomAria: 'Hadis yazı boyutunu büyüt', hadithZoomSizePrefix: 'Yazı boyutu:',
      keypadAria: 'Sayısal tuş takımı', keypadBackAria: 'Sil', keypadSubmit: 'Onayla',
      hadithCountLabel: 'Hadis Sayısı', hadithNextBtn: 'Sonraki',
      tempMuteLabel: 'Sessiz', tempMuteAria: 'Geçici sessiz kalan süre'
    },
    en: {
      ringtones5: ['1 - Dawn Melody', '2 - Countdown (Tick-Tock)', '3 - Classic Alarm', '4 - Loud Siren / Emergency Alert', '5 - Extra Loud Metallic Bell / Heavy Alarm'],
      listTopTitle: 'Scheduled Alarms', infoBtnAria: 'About alarm features', infoTitle: 'About Prayer Alarm',
      infoStrongWakeTitle: 'Strong Wake-Up:', infoStrongWakeBody: 'Back and volume-down keys are locked while ringing; alarm audio plays even if your phone is on silent.',
      infoAutoStopTitle: 'Auto Stop:', infoAutoStopBody: 'If left unattended, the alarm stops automatically after 15 minutes; vibration runs for at most 1 minute.',
      infoEmergencyTitle: 'Emergency Stop:', infoEmergencyBody: 'If you cannot solve the challenge or have an emergency, press and hold the "Emergency Stop" button continuously for 30 seconds to silence the alarm.',
      infoOkBtn: 'Got it', testBtn: 'Test', testBadge: 'Test Preview',
      copyBtn: 'Duplicate', deleteShortBtn: 'Delete', copiedToast: 'Alarm duplicated', deletedToast: 'Alarm deleted',
      emergencyBtn: 'Emergency Stop', emergencyAria: 'Hold for 30 seconds for emergency stop', emergencyHoldTpl: 'Hold ({sec}s)', emergencyHint: 'Hold for 30s',
      hadithZoomAria: 'Increase Hadith font size', hadithZoomSizePrefix: 'Font size:',
      keypadAria: 'Numeric keypad', keypadBackAria: 'Backspace', keypadSubmit: 'Confirm',
      hadithCountLabel: 'Sentence Count', hadithNextBtn: 'Next',
      tempMuteLabel: 'Muted', tempMuteAria: 'Temporary mute remaining time'
    },
    ru: {
      ringtones5: ['1 - Мелодия рассвета', '2 - Обратный отсчёт (Тик-так)', '3 - Классический будильник', '4 - Громкая сирена / Тревога', '5 - Очень громкий металлический звон'],
      listTopTitle: 'Установленные будильники', infoBtnAria: 'О функциях будильника', infoTitle: 'О будильнике намаза',
      infoStrongWakeTitle: 'Надёжное пробуждение:', infoStrongWakeBody: 'Во время звонка кнопки «Назад» и уменьшения громкости заблокированы; звук играет даже в беззвучном режиме.',
      infoAutoStopTitle: 'Автоотключение:', infoAutoStopBody: 'Если телефон оставлен без внимания, будильник автоматически остановится через 15 минут; вибрация длится не более 1 минуты.',
      infoEmergencyTitle: 'Экстренная остановка:', infoEmergencyBody: 'Если вы не можете выполнить задание или возникла срочная ситуация, удерживайте кнопку «Экстренно» непрерывно 30 секунд.',
      infoOkBtn: 'Понятно', testBtn: 'Тест', testBadge: 'Пробный запуск',
      copyBtn: 'Дублировать', deleteShortBtn: 'Удалить', copiedToast: 'Будильник скопирован', deletedToast: 'Будильник удалён',
      emergencyBtn: 'Экстренно', emergencyAria: 'Удерживайте 30 секунд для экстренной остановки', emergencyHoldTpl: 'Удерживайте ({sec} с)', emergencyHint: 'Удерживайте 30 с',
      hadithZoomAria: 'Увеличить шрифт хадиса', hadithZoomSizePrefix: 'Размер шрифта:',
      keypadAria: 'Цифровая клавиатура', keypadBackAria: 'Стереть', keypadSubmit: 'ОК',
      hadithCountLabel: 'Количество хадисов', hadithNextBtn: 'Далее',
      tempMuteLabel: 'Тихо', tempMuteAria: 'Оставшееся время паузы звука'
    },
    ar: {
      ringtones5: ['1 - لحن السحر', '2 - العد التنازلي (تيك تاك)', '3 - منبه كلاسيكي', '4 - صفارة قوية / تنبيه طارئ', '5 - جرس معدني مرتفع جداً'],
      listTopTitle: 'المنبهات المضبوطة', infoBtnAria: 'معلومات حول ميزات المنبه', infoTitle: 'حول منبه الصلاة',
      infoStrongWakeTitle: 'إيقاظ قوي:', infoStrongWakeBody: 'أثناء رنين المنبه يتم قفل زر الرجوع وزر خفض الصوت؛ ويعمل صوت المنبه حتى لو كان الهاتف صامتاً.',
      infoAutoStopTitle: 'إيقاف تلقائي:', infoAutoStopBody: 'إذا بقي الهاتف بعيداً عنك يتوقف المنبه تلقائياً بعد 15 دقيقة؛ ويستمر الاهتزاز دقيقة واحدة كحد أقصى.',
      infoEmergencyTitle: 'إيقاف طارئ:', infoEmergencyBody: 'إذا تعذّر عليك حل المهمة أو طرأت حالة طارئة، اضغط مطولاً على زر «إيقاف طارئ» لمدة 30 ثانية متواصلة لإسكات المنبه.',
      infoOkBtn: 'فهمت', testBtn: 'تجربة', testBadge: 'معاينة تجريبية',
      copyBtn: 'نسخ', deleteShortBtn: 'حذف', copiedToast: 'تم نسخ المنبه', deletedToast: 'تم حذف المنبه',
      emergencyBtn: 'إيقاف طارئ', emergencyAria: 'اضغط مطولاً لمدة 30 ثانية للإيقاف الطارئ', emergencyHoldTpl: 'اضغط مطولاً ({sec} ث)', emergencyHint: 'اضغط 30 ثانية',
      hadithZoomAria: 'تكبير خط الحديث', hadithZoomSizePrefix: 'حجم الخط:',
      keypadAria: 'لوحة الأرقام', keypadBackAria: 'مسح', keypadSubmit: 'تأكيد',
      hadithCountLabel: 'عدد الجمل', hadithNextBtn: 'التالي',
      tempMuteLabel: 'صامت', tempMuteAria: 'الوقت المتبقي للوضع الصامت المؤقت'
    },
    de: {
      ringtones5: ['1 - Morgenmelodie', '2 - Countdown (Tick-Tack)', '3 - Klassischer Wecker', '4 - Laute Sirene / Notfallton', '5 - Sehr laute Metallglocke'],
      listTopTitle: 'Eingerichtete Wecker', infoBtnAria: 'Infos zu Weckerfunktionen', infoTitle: 'Über den Gebetswecker',
      infoStrongWakeTitle: 'Starkes Wecken:', infoStrongWakeBody: 'Während des Klingelns sind Zurück- und Leiser-Taste gesperrt; der Ton erklingt auch im Lautlos-Modus.',
      infoAutoStopTitle: 'Automatischer Stopp:', infoAutoStopBody: 'Bleibt das Telefon unbeachtet, stoppt der Wecker nach 15 Minuten automatisch; Vibration dauert maximal 1 Minute.',
      infoEmergencyTitle: 'Not-Aus:', infoEmergencyBody: 'Wenn Sie die Aufgabe nicht lösen können oder ein Notfall vorliegt, halten Sie die Taste „Not-Aus“ 30 Sekunden lang gedrückt.',
      infoOkBtn: 'Verstanden', testBtn: 'Test', testBadge: 'Testvorschau',
      copyBtn: 'Kopieren', deleteShortBtn: 'Löschen', copiedToast: 'Wecker kopiert', deletedToast: 'Wecker gelöscht',
      emergencyBtn: 'Not-Aus', emergencyAria: '30 Sekunden gedrückt halten für Not-Aus', emergencyHoldTpl: 'Halten ({sec} s)', emergencyHint: '30 s halten',
      hadithZoomAria: 'Hadith-Schrift vergrößern', hadithZoomSizePrefix: 'Schriftgröße:',
      keypadAria: 'Ziffernblock', keypadBackAria: 'Löschen', keypadSubmit: 'OK',
      hadithCountLabel: 'Anzahl der Sätze', hadithNextBtn: 'Weiter',
      tempMuteLabel: 'Stumm', tempMuteAria: 'Verbleibende Stummschaltzeit'
    },
    fr: {
      ringtones5: ['1 - Mélodie de l’aube', '2 - Compte à rebours (Tic-Tac)', '3 - Alarme classique', '4 - Sirène puissante / Alerte', '5 - Cloche métallique très forte'],
      listTopTitle: 'Alarmes configurées', infoBtnAria: 'Informations sur l’alarme', infoTitle: 'À propos de l’alarme de prière',
      infoStrongWakeTitle: 'Réveil puissant :', infoStrongWakeBody: 'Les touches Retour et Volume bas sont verrouillées pendant la sonnerie ; le son retentit même en mode silencieux.',
      infoAutoStopTitle: 'Arrêt automatique :', infoAutoStopBody: 'Si le téléphone reste sans surveillance, l’alarme s’arrête après 15 minutes ; la vibration dure 1 minute maximum.',
      infoEmergencyTitle: 'Arrêt d’urgence :', infoEmergencyBody: 'En cas d’urgence ou d’impossibilité de résoudre le défi, maintenez le bouton « Arrêt d’urgence » pendant 30 secondes sans relâcher.',
      infoOkBtn: 'Compris', testBtn: 'Test', testBadge: 'Essai',
      copyBtn: 'Copier', deleteShortBtn: 'Supprimer', copiedToast: 'Alarme copiée', deletedToast: 'Alarme supprimée',
      emergencyBtn: 'Arrêt d’urgence', emergencyAria: 'Maintenir 30 secondes pour arrêt d’urgence', emergencyHoldTpl: 'Maintenir ({sec} s)', emergencyHint: 'Maintenir 30 s',
      hadithZoomAria: 'Agrandir le texte du Hadith', hadithZoomSizePrefix: 'Taille du texte :',
      keypadAria: 'Pavé numérique', keypadBackAria: 'Effacer', keypadSubmit: 'Valider',
      hadithCountLabel: 'Nombre de phrases', hadithNextBtn: 'Suivant',
      tempMuteLabel: 'Muet', tempMuteAria: 'Temps restant en sourdine'
    },
    es: {
      ringtones5: ['1 - Melodía del alba', '2 - Cuenta regresiva (Tic-Tac)', '3 - Alarma clásica', '4 - Sirena potente / Alerta', '5 - Campana metálica muy fuerte'],
      listTopTitle: 'Alarmas configuradas', infoBtnAria: 'Información sobre la alarma', infoTitle: 'Acerca de la alarma de oración',
      infoStrongWakeTitle: 'Despertar potente:', infoStrongWakeBody: 'Los botones de atrás y bajar volumen quedan bloqueados al sonar; el sonido reproduce incluso en modo silencio.',
      infoAutoStopTitle: 'Detención automática:', infoAutoStopBody: 'Si nadie atiende el teléfono, la alarma se detiene sola tras 15 minutos; la vibración dura como máximo 1 minuto.',
      infoEmergencyTitle: 'Cierre de emergencia:', infoEmergencyBody: 'Si no puede completar la tarea o surge una urgencia, mantenga pulsado «Emergencia» durante 30 segundos sin soltar.',
      infoOkBtn: 'Entendido', testBtn: 'Probar', testBadge: 'Prueba',
      copyBtn: 'Copiar', deleteShortBtn: 'Eliminar', copiedToast: 'Alarma copiada', deletedToast: 'Alarma eliminada',
      emergencyBtn: 'Emergencia', emergencyAria: 'Mantener 30 segundos para cierre de emergencia', emergencyHoldTpl: 'Mantener ({sec} s)', emergencyHint: 'Mantener 30 s',
      hadithZoomAria: 'Aumentar tamaño del Hadiz', hadithZoomSizePrefix: 'Tamaño de letra:',
      keypadAria: 'Teclado numérico', keypadBackAria: 'Borrar', keypadSubmit: 'Confirmar',
      hadithCountLabel: 'Número de frases', hadithNextBtn: 'Siguiente',
      tempMuteLabel: 'Silencio', tempMuteAria: 'Tiempo restante en silencio'
    },
    pt: {
      ringtones5: ['1 - Melodia da Aurora', '2 - Contagem regressiva (Tic-Tac)', '3 - Alarme Clássico', '4 - Sirene Forte / Alerta', '5 - Sino Metálico Muito Alto'],
      listTopTitle: 'Alarmes configurados', infoBtnAria: 'Informações do alarme', infoTitle: 'Sobre o Alarme de Oração',
      infoStrongWakeTitle: 'Despertar forte:', infoStrongWakeBody: 'Os botões Voltar e Diminuir volume ficam bloqueados enquanto toca; o som toca mesmo no modo silencioso.',
      infoAutoStopTitle: 'Parada automática:', infoAutoStopBody: 'Se o telefone ficar sem atenção, o alarme para automaticamente após 15 minutos; a vibração dura no máximo 1 minuto.',
      infoEmergencyTitle: 'Parada de emergência:', infoEmergencyBody: 'Se não conseguir resolver a tarefa ou houver urgência, mantenha pressionado «Emergência» por 30 segundos contínuos.',
      infoOkBtn: 'Entendi', testBtn: 'Testar', testBadge: 'Teste',
      copyBtn: 'Copiar', deleteShortBtn: 'Excluir', copiedToast: 'Alarme copiado', deletedToast: 'Alarme excluído',
      emergencyBtn: 'Emergência', emergencyAria: 'Segure por 30 segundos para parada de emergência', emergencyHoldTpl: 'Segure ({sec} s)', emergencyHint: 'Segure 30 s',
      hadithZoomAria: 'Aumentar fonte do Hadith', hadithZoomSizePrefix: 'Tamanho da fonte:',
      keypadAria: 'Teclado numérico', keypadBackAria: 'Apagar', keypadSubmit: 'Confirmar',
      hadithCountLabel: 'Número de frases', hadithNextBtn: 'Próximo',
      tempMuteLabel: 'Mudo', tempMuteAria: 'Tempo restante em silêncio'
    },
    zh: {
      ringtones5: ['1 - 黎明旋律', '2 - 倒计时（滴答）', '3 - 经典闹铃', '4 - 强力警报 / 紧急提示', '5 - 超响金属双铃闹钟'],
      listTopTitle: '已设闹钟', infoBtnAria: '闹钟功能说明', infoTitle: '关于礼拜闹钟',
      infoStrongWakeTitle: '强力唤醒：', infoStrongWakeBody: '响铃期间返回键和音量减键会被锁定；即使手机静音也会响铃。',
      infoAutoStopTitle: '自动停止：', infoAutoStopBody: '若无人操作，闹钟将在15分钟后自动停止；振动最长持续1分钟。',
      infoEmergencyTitle: '紧急关闭：', infoEmergencyBody: '若无法完成任务或遇紧急情况，请持续按住“紧急关闭”按钮30秒即可静音。',
      infoOkBtn: '知道了', testBtn: '测试', testBadge: '试听测试',
      copyBtn: '复制', deleteShortBtn: '删除', copiedToast: '已复制闹钟', deletedToast: '已删除闹钟',
      emergencyBtn: '紧急关闭', emergencyAria: '长按30秒紧急关闭闹钟', emergencyHoldTpl: '长按 ({sec}秒)', emergencyHint: '长按30秒',
      hadithZoomAria: '放大圣训字体', hadithZoomSizePrefix: '字体大小：',
      keypadAria: '数字键盘', keypadBackAria: '退格', keypadSubmit: '确认',
      hadithCountLabel: '句子数量', hadithNextBtn: '下一句',
      tempMuteLabel: '静音', tempMuteAria: '临时静音剩余时间'
    },
    ku: {
      ringtones5: ['1 - Awaza Seherê', '2 - Jimartina Paşve (Tîk-Tak)', '3 - Alarma Klasîk', '4 - Sîrena Bihêz / Hişyariya Lezgîn', '5 - Zengilê Metalî yê Pir Bilind'],
      listTopTitle: 'Alarmên Sazkirî', infoBtnAria: 'Agahî li ser taybetmendiyên alarmê', infoTitle: 'Derbarê Alarma Nimêjê de',
      infoStrongWakeTitle: 'Hişyarkirina Bihêz:', infoStrongWakeBody: 'Dema alarm lêdide bişkojka vegera paş û kêmkirina deng têne kilîtkirin; heta telefon bêdeng be jî deng lêdide.',
      infoAutoStopTitle: 'Rawestandina Xweber:', infoAutoStopBody: 'Heke telefon dûrî we bimîne, alarm piştî 15 deqîqeyan bixweber disekine; lerizîn herî zêde 1 deqîqe didome.',
      infoEmergencyTitle: 'Girtina Lezgîn:', infoEmergencyBody: 'Heke hûn nikaribin peywirê çareser bikin an rewşeke lezgîn hebe, bişkojka «Girtina Lezgîn» 30 çirke bênavber bigirin.',
      infoOkBtn: 'Fêm kir', testBtn: 'Ceribandin', testBadge: 'Ceribandin',
      copyBtn: 'Kopî bike', deleteShortBtn: 'Jê bibe', copiedToast: 'Alarm hate kopîkirin', deletedToast: 'Alarm hate jêbirin',
      emergencyBtn: 'Girtina Lezgîn', emergencyAria: 'Ji bo girtina lezgîn 30 çirke bigirin', emergencyHoldTpl: 'Bigirin ({sec} ç)', emergencyHint: '30 çirke bigirin',
      hadithZoomAria: 'Mezinkirina nivîsa hedîsê', hadithZoomSizePrefix: 'Mezinahiya nivîsê:',
      keypadAria: 'Klavyeya hejmaran', keypadBackAria: 'Jê bibe', keypadSubmit: 'Bipejirîne',
      hadithCountLabel: 'Hejmara Hevokan', hadithNextBtn: 'Pêşve',
      tempMuteLabel: 'Bêdeng', tempMuteAria: 'Dema mayî ya bêdengiya demkî'
    },
    hi: {
      ringtones5: ['1 - सहर धुन', '2 - काउंटडाउन (टिक-टॉक)', '3 - क्लासिक अलार्म', '4 - तेज़ सायरन / आपातकालीन अलर्ट', '5 - अति तीव्र धातु घंटी'],
      listTopTitle: 'सेट किए गए अलार्म', infoBtnAria: 'अलार्म सुविधाओं की जानकारी', infoTitle: 'नमाज़ अलार्म के बारे में',
      infoStrongWakeTitle: 'मज़बूत अलार्म:', infoStrongWakeBody: 'अलार्म बजते समय बैक और वॉल्यूम-डाउन बटन लॉक रहते हैं; फोन साइलेंट होने पर भी आवाज़ बजती है।',
      infoAutoStopTitle: 'स्वतः बंद:', infoAutoStopBody: 'फोन दूर रहने पर अलार्म 15 मिनट बाद अपने आप बंद हो जाता है; कंपन अधिकतम 1 मिनट चलता है।',
      infoEmergencyTitle: 'आपातकालीन बंद:', infoEmergencyBody: 'यदि आप कार्य हल न कर पाएँ या आपात स्थिति हो, तो "आपात बंद" बटन को लगातार 30 सेकंड दबाए रखें।',
      infoOkBtn: 'समझ गया', testBtn: 'टेस्ट', testBadge: 'टेस्ट पूर्वावलोकन',
      copyBtn: 'कॉपी करें', deleteShortBtn: 'हटाएँ', copiedToast: 'अलार्म कॉपी हो गया', deletedToast: 'अलार्म हटा दिया गया',
      emergencyBtn: 'आपात बंद', emergencyAria: 'आपातकालीन बंद के लिए 30 सेकंड दबाए रखें', emergencyHoldTpl: 'दबाए रखें ({sec} से.)', emergencyHint: '30 सेकंड दबाए रखें',
      hadithZoomAria: 'हदीस का फ़ॉन्ट बढ़ाएँ', hadithZoomSizePrefix: 'फ़ॉन्ट आकार:',
      keypadAria: 'संख्यात्मक कीपैड', keypadBackAria: 'मिटाएँ', keypadSubmit: 'पुष्टि',
      hadithCountLabel: 'वाक्यों की संख्या', hadithNextBtn: 'अगला',
      tempMuteLabel: 'म्यूट', tempMuteAria: 'अस्थायी म्यूट शेष समय'
    },
    ur: {
      ringtones5: ['1 - سحر کی دھن', '2 - الٹی گنتی (ٹک ٹاک)', '3 - کلاسک الارم', '4 - تیز سائرن / ہنگامی الرٹ', '5 - انتہائی بلند دھاتی گھنٹی'],
      listTopTitle: 'مقررہ الارم', infoBtnAria: 'الارم کی خصوصیات کے بارے میں', infoTitle: 'نماز الارم کے بارے میں',
      infoStrongWakeTitle: 'مضبوط بیداری:', infoStrongWakeBody: 'الارم بجتے وقت بیک اور والیوم کم کرنے کے بٹن لاک رہتے ہیں؛ فون سائلنٹ ہونے پر بھی آواز بجتی ہے۔',
      infoAutoStopTitle: 'خودکار بندش:', infoAutoStopBody: 'اگر فون آپ سے دور رہ جائے تو الارم 15 منٹ بعد خود بخود بند ہو جاتا ہے؛ وائبریشن زیادہ سے زیادہ 1 منٹ چلتی ہے۔',
      infoEmergencyTitle: 'ہنگامی بندش:', infoEmergencyBody: 'اگر آپ سوال حل نہ کر سکیں یا ہنگامی صورتحال ہو تو «ہنگامی بند» بٹن کو مسلسل 30 سیکنڈ دبائے رکھیں۔',
      infoOkBtn: 'سمجھ گیا', testBtn: 'ٹیسٹ', testBadge: 'ٹیسٹ پیش نظارہ',
      copyBtn: 'نقل کریں', deleteShortBtn: 'حذف کریں', copiedToast: 'الارم نقل ہو گیا', deletedToast: 'الارم حذف ہو گیا',
      emergencyBtn: 'ہنگامی بند', emergencyAria: 'ہنگامی بندش کے لیے 30 سیکنڈ دبائے رکھیں', emergencyHoldTpl: 'دبائے رکھیں ({sec} س)', emergencyHint: '30 سیکنڈ دبائے رکھیں',
      hadithZoomAria: 'حدیث کا فونٹ بڑا کریں', hadithZoomSizePrefix: 'فونٹ سائز:',
      keypadAria: 'عددی کی پیڈ', keypadBackAria: 'مٹائیں', keypadSubmit: 'تصدیق',
      hadithCountLabel: 'جملوں کی تعداد', hadithNextBtn: 'اگلا',
      tempMuteLabel: 'خاموش', tempMuteAria: 'عارضی خاموشی کا بقیہ وقت'
    },
    bn: {
      ringtones5: ['1 - ভোরের সুর', '2 - কাউন্টডাউন (টিক-টক)', '3 - ক্লাসিক অ্যালার্ম', '4 - জোরালো সাইরেন / জরুরি সতর্কতা', '5 - অতি উচ্চ ধাতব ঘণ্টা'],
      listTopTitle: 'সেট করা অ্যালার্ম', infoBtnAria: 'অ্যালার্মের বৈশিষ্ট্য সম্পর্কে তথ্য', infoTitle: 'নামাজ অ্যালার্ম সম্পর্কে',
      infoStrongWakeTitle: 'শক্তিশালী জাগরণ:', infoStrongWakeBody: 'অ্যালার্ম বাজার সময় ব্যাক ও ভলিউম কমানোর বোতাম লক থাকে; ফোন সাইলেন্ট থাকলেও শব্দ বাজে।',
      infoAutoStopTitle: 'স্বয়ংক্রিয় বন্ধ:', infoAutoStopBody: 'ফোন দূরে থাকলে ১৫ মিনিট পর অ্যালার্ম নিজেই বন্ধ হয়ে যায়; ভাইব্রেশন সর্বোচ্চ ১ মিনিট চলে।',
      infoEmergencyTitle: 'জরুরি বন্ধ:', infoEmergencyBody: 'কাজটি সমাধান করতে না পারলে বা জরুরি প্রয়োজনে «জরুরি বন্ধ» বোতামটি একটানা ৩০ সেকেন্ড চেপে ধরে রাখুন।',
      infoOkBtn: 'বুঝেছি', testBtn: 'টেস্ট', testBadge: 'টেস্ট প্রিভিউ',
      copyBtn: 'কপি', deleteShortBtn: 'মুছুন', copiedToast: 'অ্যালার্ম কপি হয়েছে', deletedToast: 'অ্যালার্ম মুছে ফেলা হয়েছে',
      emergencyBtn: 'জরুরি বন্ধ', emergencyAria: 'জরুরি বন্ধ করতে ৩০ সেকেন্ড চেপে রাখুন', emergencyHoldTpl: 'চেপে রাখুন ({sec} সে.)', emergencyHint: '৩০ সেকেন্ড চেপে রাখুন',
      hadithZoomAria: 'হাদিসের ফন্ট বড় করুন', hadithZoomSizePrefix: 'ফন্ট সাইজ:',
      keypadAria: 'সংখ্যার কিপ্যাড', keypadBackAria: 'মুছুন', keypadSubmit: 'নিশ্চিত',
      hadithCountLabel: 'বাক্যের সংখ্যা', hadithNextBtn: 'পরবর্তী',
      tempMuteLabel: 'নীরব', tempMuteAria: 'সাময়িক নীরব থাকার অবশিষ্ট সময়'
    },
    id: {
      ringtones5: ['1 - Melodi Sahur', '2 - Hitung Mundur (Tik-Tak)', '3 - Alarm Klasik', '4 - Sirene Keras / Peringatan Darurat', '5 - Lonceng Logam Sangat Keras'],
      listTopTitle: 'Alarm Terpasang', infoBtnAria: 'Info fitur alarm', infoTitle: 'Tentang Alarm Salat',
      infoStrongWakeTitle: 'Bangun Kuat:', infoStrongWakeBody: 'Tombol kembali dan volume turun dikunci saat berbunyi; suara tetap berbunyi meski ponsel dalam mode senyap.',
      infoAutoStopTitle: 'Berhenti Otomatis:', infoAutoStopBody: 'Jika ponsel ditinggalkan, alarm berhenti otomatis setelah 15 menit; getaran berlangsung maksimal 1 menit.',
      infoEmergencyTitle: 'Tutup Darurat:', infoEmergencyBody: 'Jika tidak bisa menyelesaikan tantangan atau ada keadaan darurat, tekan dan tahan tombol "Darurat" terus-menerus selama 30 detik.',
      infoOkBtn: 'Mengerti', testBtn: 'Uji', testBadge: 'Uji Coba',
      copyBtn: 'Salin', deleteShortBtn: 'Hapus', copiedToast: 'Alarm disalin', deletedToast: 'Alarm dihapus',
      emergencyBtn: 'Darurat', emergencyAria: 'Tahan 30 detik untuk tutup darurat', emergencyHoldTpl: 'Tahan ({sec} dtk)', emergencyHint: 'Tahan 30 dtk',
      hadithZoomAria: 'Perbesar huruf Hadis', hadithZoomSizePrefix: 'Ukuran huruf:',
      keypadAria: 'Tombol angka', keypadBackAria: 'Hapus', keypadSubmit: 'OK',
      hadithCountLabel: 'Jumlah Kalimat', hadithNextBtn: 'Berikutnya',
      tempMuteLabel: 'Senyap', tempMuteAria: 'Sisa waktu senyap sementara'
    },
    ko: {
      ringtones5: ['1 - 새벽 멜로디', '2 - 카운트다운 (똑딱)', '3 - 클래식 알람', '4 - 강력 사이렌 / 긴급 경보', '5 - 초강력 금속 자명종'],
      listTopTitle: '설정된 알람', infoBtnAria: '알람 기능 안내', infoTitle: '예배 알람 안내',
      infoStrongWakeTitle: '강력한 기상:', infoStrongWakeBody: '알람이 울리는 동안 뒤로가기 및 음량 줄이기 버튼이 잠기며 무음 모드에서도 소리가 울립니다.',
      infoAutoStopTitle: '자동 중지:', infoAutoStopBody: '휴대폰을 조작하지 않으면 15분 후 자동으로 멈추며 진동은 최대 1분간 작동합니다.',
      infoEmergencyTitle: '긴급 종료:', infoEmergencyBody: '문제를 풀 수 없거나 긴급한 경우 «긴급 종료» 버튼을 30초 동안 계속 누르고 있으면 알람이 꺼집니다.',
      infoOkBtn: '확인', testBtn: '테스트', testBadge: '테스트 미리보기',
      copyBtn: '복사', deleteShortBtn: '삭제', copiedToast: '알람이 복사되었습니다', deletedToast: '알람이 삭제되었습니다',
      emergencyBtn: '긴급 종료', emergencyAria: '긴급 종료하려면 30초 동안 길게 누르세요', emergencyHoldTpl: '누르고 있기 ({sec}초)', emergencyHint: '30초간 누르세요',
      hadithZoomAria: '하디스 글자 크기 확대', hadithZoomSizePrefix: '글자 크기:',
      keypadAria: '숫자 키패드', keypadBackAria: '지우기', keypadSubmit: '확인',
      hadithCountLabel: '문장 수', hadithNextBtn: '다음',
      tempMuteLabel: '음소거', tempMuteAria: '임시 음소거 남은 시간'
    },
    sq: {
      ringtones5: ['1 - Melodia e Agimit', '2 - Numërim mbrapsht (Tik-Tak)', '3 - Alarm Klasik', '4 - Sirenë e Fortë / Alarm Emergjent', '5 - Këmbanë Metalike Shumë e Zhurmshme'],
      listTopTitle: 'Alarmet e vendosura', infoBtnAria: 'Informacion mbi alarmin', infoTitle: 'Rreth Alarmit të Namazit',
      infoStrongWakeTitle: 'Zgjim i fortë:', infoStrongWakeBody: 'Gjatë rënies së alarmit butonat e kthimit dhe uljes së zërit bllokohen; zëri bie edhe në modalitetin pa zë.',
      infoAutoStopTitle: 'Ndalim automatik:', infoAutoStopBody: 'Nëse telefoni mbetet larg jush, alarmi ndalet automatikisht pas 15 minutash; dridhja zgjat maksimumi 1 minutë.',
      infoEmergencyTitle: 'Ndalim emergjent:', infoEmergencyBody: 'Nëse nuk mund ta zgjidhni detyrën ose keni emergjencë, mbani shtypur «Ndalim emergjent» pa ndërprerje për 30 sekonda.',
      infoOkBtn: 'Kuptova', testBtn: 'Testo', testBadge: 'Provë',
      copyBtn: 'Kopjo', deleteShortBtn: 'Fshi', copiedToast: 'Alarmi u kopjua', deletedToast: 'Alarmi u fshi',
      emergencyBtn: 'Emergjencë', emergencyAria: 'Mbajeni 30 sekonda për ndalim emergjent', emergencyHoldTpl: 'Mbajeni ({sec} s)', emergencyHint: 'Mbajeni 30 s',
      hadithZoomAria: 'Zmadho shkronjat e Hadithit', hadithZoomSizePrefix: 'Madhësia e shkrimit:',
      keypadAria: 'Tastiera numerike', keypadBackAria: 'Fshi', keypadSubmit: 'Konfirmo',
      hadithCountLabel: 'Numri i fjalive', hadithNextBtn: 'Tjetra',
      tempMuteLabel: 'Pa zë', tempMuteAria: 'Koha e mbetur pa zë'
    },
    az: {
      ringtones5: ['1 - Səhər melodiyası', '2 - Geri sayım (Tik-Tak)', '3 - Klassik zəng', '4 - Güclü sirena / Təcili xəbərdarlıq', '5 - Çox yüksək metal zəng'],
      listTopTitle: 'Qurulmuş zəngli saatlar', infoBtnAria: 'Zəngli saat xüsusiyyətləri haqqında', infoTitle: 'Namaz Zəngli Saatı Haqqında',
      infoStrongWakeTitle: 'Güclü oyatma:', infoStrongWakeBody: 'Zəng çalarkən geri və səsi azaltma düymələri kilidlənir; telefon səssiz rejimdə olsa belə səs çalır.',
      infoAutoStopTitle: 'Avtomatik dayanma:', infoAutoStopBody: 'Telefon sizdən uzaqda qalarsa zəng 15 dəqiqə sonra öz-özünə susar; titrəşim ən çox 1 dəqiqə davam edər.',
      infoEmergencyTitle: 'Təcili söndürmə:', infoEmergencyBody: 'Tapşırığı həll edə bilməsəniz və ya təcili hal yaransa, «Təcili söndür» düyməsini fasiləsiz 30 saniyə basılı saxlayın.',
      infoOkBtn: 'Anladım', testBtn: 'Test', testBadge: 'Test sınağı',
      copyBtn: 'Kopyala', deleteShortBtn: 'Sil', copiedToast: 'Zəngli saat kopyalandı', deletedToast: 'Zəngli saat silindi',
      emergencyBtn: 'Təcili söndür', emergencyAria: 'Təcili söndürmək üçün 30 saniyə basılı saxlayın', emergencyHoldTpl: 'Basılı saxlayın ({sec} san)', emergencyHint: '30 san basılı saxlayın',
      hadithZoomAria: 'Hədis şriftini böyüt', hadithZoomSizePrefix: 'Yazı ölçüsü:',
      keypadAria: 'Rəqəmli klaviatura', keypadBackAria: 'Sil', keypadSubmit: 'Təsdiqlə',
      hadithCountLabel: 'Hədis sayı', hadithNextBtn: 'Növbəti',
      tempMuteLabel: 'Səssiz', tempMuteAria: 'Müvəqqəti səssizlik qalan vaxt'
    },
    bg: {
      ringtones5: ['1 - Утринна мелодия', '2 - Обратно броене (Тик-так)', '3 - Класическа аларма', '4 - Силна сирена / Спешен сигнал', '5 - Много силен метален звънец'],
      listTopTitle: 'Зададени аларми', infoBtnAria: 'Информация за алармата', infoTitle: 'За алармата за намаз',
      infoStrongWakeTitle: 'Силно събуждане:', infoStrongWakeBody: 'Докато звъни, бутоните Назад и Намаляване на звука са заключени; звукът свири дори в безшумен режим.',
      infoAutoStopTitle: 'Автоматично спиране:', infoAutoStopBody: 'Ако телефонът остане без надзор, алармата спира сама след 15 минути; вибрацията трае най-много 1 минута.',
      infoEmergencyTitle: 'Спешно спиране:', infoEmergencyBody: 'Ако не можете да решите задачата или има спешен случай, задръжте бутона «Спешно» непрекъснато за 30 секунди.',
      infoOkBtn: 'Разбрах', testBtn: 'Тест', testBadge: 'Тестово пускане',
      copyBtn: 'Копирай', deleteShortBtn: 'Изтрий', copiedToast: 'Алармата е копирана', deletedToast: 'Алармата е изтрита',
      emergencyBtn: 'Спешно', emergencyAria: 'Задръжте 30 секунди за спешно спиране', emergencyHoldTpl: 'Задръжте ({sec} с)', emergencyHint: 'Задръжте 30 с',
      hadithZoomAria: 'Увеличи шрифта на хадиса', hadithZoomSizePrefix: 'Размер на шрифта:',
      keypadAria: 'Цифрова клавиатура', keypadBackAria: 'Изтрий', keypadSubmit: 'Потвърди',
      hadithCountLabel: 'Брой изречения', hadithNextBtn: 'Напред',
      tempMuteLabel: 'Заглушено', tempMuteAria: 'Оставащо време без звук'
    },
    fa: {
      ringtones5: ['1 - نوای سحر', '2 - شمارش معکوس (تیک‌تاک)', '3 - زنگ کلاسیک', '4 - آژیر قوی / هشدار اضطراری', '5 - زنگ فلزی بسیار بلند'],
      listTopTitle: 'زنگ‌های تنظیم‌شده', infoBtnAria: 'اطلاعات درباره امکانات زنگ', infoTitle: 'درباره زنگ نماز',
      infoStrongWakeTitle: 'بیدارباش قوی:', infoStrongWakeBody: 'هنگام نواختن زنگ، دکمه‌های بازگشت و کاهش صدا قفل می‌شوند؛ حتی در حالت بی‌صدا نیز زنگ به صدا درمی‌آید.',
      infoAutoStopTitle: 'توقف خودکار:', infoAutoStopBody: 'اگر گوشی در دسترس نباشد، زنگ پس از ۱۵ دقیقه به‌طور خودکار قطع می‌شود؛ لرزش حداکثر ۱ دقیقه ادامه دارد.',
      infoEmergencyTitle: 'قطع اضطراری:', infoEmergencyBody: 'اگر نتوانستید تکلیف را حل کنید یا شرایط اضطراری پیش آمد، دکمه «قطع اضطراری» را به مدت ۳۰ ثانیه پیوسته نگه دارید.',
      infoOkBtn: 'متوجه شدم', testBtn: 'آزمایش', testBadge: 'پیش‌نمایش آزمایشی',
      copyBtn: 'کپی', deleteShortBtn: 'حذف', copiedToast: 'زنگ کپی شد', deletedToast: 'زنگ حذف شد',
      emergencyBtn: 'قطع اضطراری', emergencyAria: 'برای قطع اضطراری ۳۰ ثانیه نگه دارید', emergencyHoldTpl: 'نگه دارید ({sec} ثانیه)', emergencyHint: '۳۰ ثانیه نگه دارید',
      hadithZoomAria: 'بزرگ‌نمایی متن حدیث', hadithZoomSizePrefix: 'اندازه قلم:',
      keypadAria: 'صفحه‌کلید عددی', keypadBackAria: 'پاک کردن', keypadSubmit: 'تأیید',
      hadithCountLabel: 'تعداد جملات', hadithNextBtn: 'بعدی',
      tempMuteLabel: 'بی‌صدا', tempMuteAria: 'زمان باقی‌مانده بی‌صدایی موقت'
    },
    fil: {
      ringtones5: ['1 - Himig ng Madaling-Araw', '2 - Countdown (Tik-Tak)', '3 - Klasikong Alarm', '4 - Malakas na Sirena / Alerto', '5 - Sobrang Lakas na Kampanang Metal'],
      listTopTitle: 'Mga Nakatakdang Alarm', infoBtnAria: 'Impormasyon tungkol sa alarm', infoTitle: 'Tungkol sa Alarm ng Dasal',
      infoStrongWakeTitle: 'Malakas na Paggising:', infoStrongWakeBody: 'Naka-lock ang Back at Volume-down habang tumutunog; tumutunog pa rin kahit naka-silent ang telepono.',
      infoAutoStopTitle: 'Awtomatikong Pagtigil:', infoAutoStopBody: 'Kung walang gumagalaw sa telepono, kusang titigil ang alarm makalipas ang 15 minuto; hanggang 1 minuto lang ang vibration.',
      infoEmergencyTitle: 'Emergency na Pagpatay:', infoEmergencyBody: 'Kung hindi masagot ang gawain o may emergency, pindutin nang tuloy-tuloy ang "Emergency" nang 30 segundo upang patahimikin.',
      infoOkBtn: 'Naintindihan', testBtn: 'Subukan', testBadge: 'Pagsubok',
      copyBtn: 'Kopyahin', deleteShortBtn: 'Burahin', copiedToast: 'Nakopya ang alarm', deletedToast: 'Nabura ang alarm',
      emergencyBtn: 'Emergency', emergencyAria: 'Pindutin nang 30 segundo para sa emergency stop', emergencyHoldTpl: 'Hawakan ({sec}s)', emergencyHint: 'Hawakan nang 30s',
      hadithZoomAria: 'Palakihin ang teksto ng Hadith', hadithZoomSizePrefix: 'Laki ng teksto:',
      keypadAria: 'Numerikong keypad', keypadBackAria: 'Bura', keypadSubmit: 'OK',
      hadithCountLabel: 'Bilang ng Pangungusap', hadithNextBtn: 'Susunod',
      tempMuteLabel: 'Tahimik', tempMuteAria: 'Natitirang oras na naka-mute'
    },
    hr: {
      ringtones5: ['1 - Melodija zore', '2 - Odbrojavanje (Tik-Tak)', '3 - Klasični alarm', '4 - Glasna sirena / Hitno upozorenje', '5 - Vrlo glasno metalno zvono'],
      listTopTitle: 'Postavljeni alarmi', infoBtnAria: 'Informacije o alarmu', infoTitle: 'O namaskom alarmu',
      infoStrongWakeTitle: 'Snažno buđenje:', infoStrongWakeBody: 'Tipke Natrag i Smanji glasnoću su zaključane dok zvoni; zvuk svira i kada je telefon utišan.',
      infoAutoStopTitle: 'Automatsko zaustavljanje:', infoAutoStopBody: 'Ako se telefon ne koristi, alarm se automatski gasi nakon 15 minuta; vibracija traje najviše 1 minutu.',
      infoEmergencyTitle: 'Hitno gašenje:', infoEmergencyBody: 'Ako ne možete riješiti zadatak ili je hitno, držite gumb «Hitno» neprekidno 30 sekundi za gašenje alarma.',
      infoOkBtn: 'Razumijem', testBtn: 'Test', testBadge: 'Probni prikaz',
      copyBtn: 'Kopiraj', deleteShortBtn: 'Obriši', copiedToast: 'Alarm kopiran', deletedToast: 'Alarm obrisan',
      emergencyBtn: 'Hitno', emergencyAria: 'Držite 30 sekundi za hitno gašenje', emergencyHoldTpl: 'Držite ({sec} s)', emergencyHint: 'Držite 30 s',
      hadithZoomAria: 'Povećaj font hadisa', hadithZoomSizePrefix: 'Veličina fonta:',
      keypadAria: 'Brojčana tipkovnica', keypadBackAria: 'Obriši', keypadSubmit: 'Potvrdi',
      hadithCountLabel: 'Broj rečenica', hadithNextBtn: 'Dalje',
      tempMuteLabel: 'Utišano', tempMuteAria: 'Preostalo vrijeme utišavanja'
    },
    he: {
      ringtones5: ['1 - מנגינת שחר', '2 - ספירה לאחור (טיק-טק)', '3 - שעון קלאסי', '4 - סירנה חזקה / התרעת חירום', '5 - פעמון מתכת חזק במיוחד'],
      listTopTitle: 'התראות מוגדרות', infoBtnAria: 'מידע על תכונות השעון המעורר', infoTitle: 'אודות שעון התפילה',
      infoStrongWakeTitle: 'השכמה חזקה:', infoStrongWakeBody: 'בזמן הצלצול כפתורי החזרה והנמכת העוצמה נעולים; הצליל נשמע גם במצב שקט.',
      infoAutoStopTitle: 'עצירה אוטומטית:', infoAutoStopBody: 'אם המכשיר נותר ללא מענה, השעון נעצר אוטומטית לאחר 15 דקות; הרטט נמשך דקה אחת לכל היותר.',
      infoEmergencyTitle: 'כיבוי חירום:', infoEmergencyBody: 'אם אינך מצליח לפתור את המשימה או במקרה חירום, לחץ והחזק את כפתור «כיבוי חירום» ברציפות למשך 30 שניות.',
      infoOkBtn: 'הבנתי', testBtn: 'בדיקה', testBadge: 'תצוגת בדיקה',
      copyBtn: 'שכפל', deleteShortBtn: 'מחק', copiedToast: 'ההתראה שוכפלה', deletedToast: 'ההתראה נמחקה',
      emergencyBtn: 'כיבוי חירום', emergencyAria: 'החזק 30 שניות לכיבוי חירום', emergencyHoldTpl: 'החזק ({sec} שנ׳)', emergencyHint: 'החזק 30 שניות',
      hadithZoomAria: 'הגדל גופן חדית׳', hadithZoomSizePrefix: 'גודל גופן:',
      keypadAria: 'מקלדת מספרים', keypadBackAria: 'מחק', keypadSubmit: 'אישור',
      hadithCountLabel: 'מספר משפטים', hadithNextBtn: 'הבא',
      tempMuteLabel: 'מושקט', tempMuteAria: 'זמן נותר להשתקה זמנית'
    },
    it: {
      ringtones5: ['1 - Melodia dell’alba', '2 - Conto alla rovescia (Tic-Tac)', '3 - Sveglia classica', '4 - Sirena forte / Emergenza', '5 - Campana metallica fortissima'],
      listTopTitle: 'Sveglie impostate', infoBtnAria: 'Informazioni sulla sveglia', infoTitle: 'Informazioni sulla sveglia',
      infoStrongWakeTitle: 'Risveglio potente:', infoStrongWakeBody: 'Mentre suona, i tasti Indietro e Volume giù sono bloccati; l’audio suona anche in modalità silenziosa.',
      infoAutoStopTitle: 'Arresto automatico:', infoAutoStopBody: 'Se il telefono resta incustodito, la sveglia si ferma automaticamente dopo 15 minuti; la vibrazione dura al massimo 1 minuto.',
      infoEmergencyTitle: 'Arresto di emergenza:', infoEmergencyBody: 'In caso di emergenza o impossibilità di risolvere la prova, tieni premuto «Emergenza» per 30 secondi senza rilasciare.',
      infoOkBtn: 'Ho capito', testBtn: 'Test', testBadge: 'Prova',
      copyBtn: 'Copia', deleteShortBtn: 'Elimina', copiedToast: 'Sveglia copiata', deletedToast: 'Sveglia eliminata',
      emergencyBtn: 'Emergenza', emergencyAria: 'Tieni premuto 30 secondi per arresto di emergenza', emergencyHoldTpl: 'Tieni ({sec} s)', emergencyHint: 'Tieni 30 s',
      hadithZoomAria: 'Ingrandisci testo Hadith', hadithZoomSizePrefix: 'Dimensione testo:',
      keypadAria: 'Tastierino numerico', keypadBackAria: 'Cancella', keypadSubmit: 'OK',
      hadithCountLabel: 'Numero di frasi', hadithNextBtn: 'Avanti',
      tempMuteLabel: 'Muto', tempMuteAria: 'Tempo residuo in silenzioso'
    },
    ja: {
      ringtones5: ['1 - 夜明けの旋律', '2 - カウントダウン（チクタク）', '3 - クラシックアラーム', '4 - 強力サイレン / 緊急警報', '5 - 超大音量メタルベル'],
      listTopTitle: '設定済みアラーム', infoBtnAria: 'アラーム機能について', infoTitle: '礼拝アラームについて',
      infoStrongWakeTitle: '強力な目覚まし：', infoStrongWakeBody: '鳴動中は戻るボタンと音量下げボタンがロックされ、マナーモードでも音が鳴ります。',
      infoAutoStopTitle: '自動停止：', infoAutoStopBody: '操作がない場合、15分後に自動停止します。バイブレーションは最大1分間です。',
      infoEmergencyTitle: '緊急停止：', infoEmergencyBody: '課題を解けない場合や緊急時は、「緊急停止」ボタンを30秒間押し続けて停止できます。',
      infoOkBtn: '了解', testBtn: 'テスト', testBadge: 'テスト再生',
      copyBtn: '複製', deleteShortBtn: '削除', copiedToast: 'アラームを複製しました', deletedToast: 'アラームを削除しました',
      emergencyBtn: '緊急停止', emergencyAria: '緊急停止するには30秒間長押ししてください', emergencyHoldTpl: '長押し ({sec}秒)', emergencyHint: '30秒長押し',
      hadithZoomAria: 'ハディースの文字サイズを拡大', hadithZoomSizePrefix: '文字サイズ：',
      keypadAria: '数字キーパッド', keypadBackAria: '削除', keypadSubmit: '決定',
      hadithCountLabel: '文章数', hadithNextBtn: '次へ',
      tempMuteLabel: '消音中', tempMuteAria: '一時消音の残り時間'
    },
    ky: {
      ringtones5: ['1 - Таң обону', '2 - Артка саноо (Тик-так)', '3 - Классикалык коңгуроо', '4 - Күчтүү сирена / Шашылыш белги', '5 - Өтө катуу металл коңгуроо'],
      listTopTitle: 'Орнотулган ойготкучтар', infoBtnAria: 'Ойготкуч тууралуу маалымат', infoTitle: 'Намаз ойготкучу тууралуу',
      infoStrongWakeTitle: 'Күчтүү ойготуу:', infoStrongWakeBody: 'Ойготкуч чалып жатканда артка жана үн азайтуу баскычтары кулпуланат; телефон үнсүз болсо да үн чыгат.',
      infoAutoStopTitle: 'Автоматтык токтоо:', infoAutoStopBody: 'Телефон сизден алыс калса, ойготкуч 15 мүнөттөн кийин өзү токтойт; титирөө эң көп 1 мүнөт созулат.',
      infoEmergencyTitle: 'Шашылыш өчүрүү:', infoEmergencyBody: 'Тапшырманы чече албасаңыз же шашылыш абал болсо, «Шашылыш өчүрүү» баскычын үзгүлтүксүз 30 секунд басып туруңуз.',
      infoOkBtn: 'Түшүндүм', testBtn: 'Сыноо', testBadge: 'Сыноо көрүнүшү',
      copyBtn: 'Көчүрүү', deleteShortBtn: 'Өчүрүү', copiedToast: 'Ойготкуч көчүрүлдү', deletedToast: 'Ойготкуч өчүрүлдү',
      emergencyBtn: 'Шашылыш өчүрүү', emergencyAria: 'Шашылыш өчүрүү үчүн 30 секунд басып туруңуз', emergencyHoldTpl: 'Басып туруңуз ({sec} с)', emergencyHint: '30 сек басып туруңуз',
      hadithZoomAria: 'Хадис шрифтин чоңойтуу', hadithZoomSizePrefix: 'Шрифт өлчөмү:',
      keypadAria: 'Сан баскычтобу', keypadBackAria: 'Өчүрүү', keypadSubmit: 'Ырастоо',
      hadithCountLabel: 'Сүйлөм саны', hadithNextBtn: 'Кийинки',
      tempMuteLabel: 'Үнсүз', tempMuteAria: 'Убактылуу үнсүз калган убакыт'
    },
    ms: {
      ringtones5: ['1 - Melodi Sahur', '2 - Kiraan Detik (Tik-Tak)', '3 - Penggera Klasik', '4 - Siren Kuat / Amaran Kecemasan', '5 - Loceng Logam Sangat Kuat'],
      listTopTitle: 'Penggera Ditetapkan', infoBtnAria: 'Maklumat ciri penggera', infoTitle: 'Tentang Penggera Solat',
      infoStrongWakeTitle: 'Bangun Kuat:', infoStrongWakeBody: 'Butang kembali dan kurangkan bunyi dikunci semasa berdering; bunyi tetap dimainkan walaupun telefon senyap.',
      infoAutoStopTitle: 'Henti Automatik:', infoAutoStopBody: 'Jika telefon dibiarkan, penggera berhenti automatik selepas 15 minit; getaran maksimum selama 1 minit.',
      infoEmergencyTitle: 'Tutup Kecemasan:', infoEmergencyBody: 'Jika tidak dapat menyelesaikan tugasan atau ada kecemasan, tekan dan tahan «Kecemasan» secara berterusan selama 30 saat.',
      infoOkBtn: 'Faham', testBtn: 'Uji', testBadge: 'Pratonton Ujian',
      copyBtn: 'Salin', deleteShortBtn: 'Padam', copiedToast: 'Penggera disalin', deletedToast: 'Penggera dipadam',
      emergencyBtn: 'Kecemasan', emergencyAria: 'Tahan 30 saat untuk tutup kecemasan', emergencyHoldTpl: 'Tahan ({sec}s)', emergencyHint: 'Tahan 30s',
      hadithZoomAria: 'Besarkan tulisan Hadis', hadithZoomSizePrefix: 'Saiz tulisan:',
      keypadAria: 'Pad kekunci nombor', keypadBackAria: 'Padam', keypadSubmit: 'Sahkan',
      hadithCountLabel: 'Bilangan Ayat', hadithNextBtn: 'Seterusnya',
      tempMuteLabel: 'Senyap', tempMuteAria: 'Baki masa senyap sementara'
    },
    uz: {
      ringtones5: ['1 - Sahar ohangi', '2 - Orqaga sanoq (Tik-Tak)', '3 - Klassik budilnik', '4 - Kuchli sirena / Favqulodda ogohlantirish', '5 - Juda baland metall qoʻngʻiroq'],
      listTopTitle: 'Oʻrnatilgan budilniklar', infoBtnAria: 'Budilnik xususiyatlari haqida', infoTitle: 'Namoz budilnigi haqida',
      infoStrongWakeTitle: 'Kuchli uygʻotish:', infoStrongWakeBody: 'Budilnik chalinayotganda orqaga va ovoz pasaytirish tugmalari qulflanadi; telefon ovozsiz boʻlsa ham chalinadi.',
      infoAutoStopTitle: 'Avtomatik toʻxtash:', infoAutoStopBody: 'Telefon uzoqda qolsa budilnik 15 daqiqadan soʻng oʻzi toʻxtaydi; tebranish koʻpi bilan 1 daqiqa davom etadi.',
      infoEmergencyTitle: 'Favqulodda oʻchirish:', infoEmergencyBody: 'Vazifani yecholmasangiz yoki shoshilinch holatda «Favqulodda» tugmasini 30 soniya uzluksiz bosib turing.',
      infoOkBtn: 'Tushundim', testBtn: 'Sinov', testBadge: 'Sinov koʻrinishi',
      copyBtn: 'Nusxalash', deleteShortBtn: 'Oʻchirish', copiedToast: 'Budilnik nusxalandi', deletedToast: 'Budilnik oʻchirildi',
      emergencyBtn: 'Favqulodda', emergencyAria: 'Favqulodda oʻchirish uchun 30 soniya bosib turing', emergencyHoldTpl: 'Bosib turing ({sec} s)', emergencyHint: '30 s bosib turing',
      hadithZoomAria: 'Hadis shriftini kattalashtirish', hadithZoomSizePrefix: 'Shrift oʻlchami:',
      keypadAria: 'Raqamli klaviatura', keypadBackAria: 'Oʻchirish', keypadSubmit: 'Tasdiqlash',
      hadithCountLabel: 'Jumla soni', hadithNextBtn: 'Keyingi',
      tempMuteLabel: 'Ovozsiz', tempMuteAria: 'Vaqtincha ovozsiz qolgan vaqt'
    },
    ps: {
      ringtones5: ['1 - د سهار نغمه', '2 - سرچپه شمېرنه (ټیک ټاک)', '3 - کلاسیک الارم', '4 - لوړ سایرن / بېړنی خبرداری', '5 - ډېر لوړ فلزي زنګ'],
      listTopTitle: 'ټاکل شوي الارمونه', infoBtnAria: 'د الارم ځانګړتیاوو په اړه معلومات', infoTitle: 'د لمانځه الارم په اړه',
      infoStrongWakeTitle: 'قوي ویښول:', infoStrongWakeBody: 'د الارم پر مهال د شاته تګ او غږ کمولو تڼۍ قلف وي؛ که ټیلیفون خاموش هم وي غږ غږیږي.',
      infoAutoStopTitle: 'خپلکاره درول:', infoAutoStopBody: 'که ټیلیفون له تاسو لرې پاتې شي، الارم ۱۵ دقیقې وروسته پخپله دریږي؛ لړزه تر ډېره ۱ دقیقه دوام کوي.',
      infoEmergencyTitle: 'بېړنی بندول:', infoEmergencyBody: 'که دنده حل نشئ کړای یا بېړنی حالت وي، د «بېړنی بند» تڼۍ د ۳۰ ثانیو لپاره پرله‌پسې ونیسئ.',
      infoOkBtn: 'پوه شوم', testBtn: 'ازمېښت', testBadge: 'ازمېښتي مخکتنه',
      copyBtn: 'کاپي', deleteShortBtn: 'حذف', copiedToast: 'الارم کاپي شو', deletedToast: 'الارم حذف شو',
      emergencyBtn: 'بېړنی بند', emergencyAria: 'د بېړني بندولو لپاره ۳۰ ثانیې ونیسئ', emergencyHoldTpl: 'ونیسا ({sec} ث)', emergencyHint: '۳۰ ثانیې ونیسئ',
      hadithZoomAria: 'د حدیث لیک لوی کړئ', hadithZoomSizePrefix: 'د لیک کچه:',
      keypadAria: 'شمېریز کیپډ', keypadBackAria: 'پاکول', keypadSubmit: 'تایید',
      hadithCountLabel: 'د جملو شمېر', hadithNextBtn: 'بل',
      tempMuteLabel: 'غلی', tempMuteAria: 'د لنډمهاله غلي پاتې وخت'
    },
    sw: {
      ringtones5: ['1 - Wimbo wa Alfajiri', '2 - Hesabu ya Kurudi Nyuma (Tik-Tak)', '3 - Kengele ya Kawaida', '4 - King’ora Kikubwa / Tahadhari', '5 - Kengele ya Chuma Yenye Sauti Kubwa'],
      listTopTitle: 'Kengele Zilizowekwa', infoBtnAria: 'Maelezo ya vipengele vya kengele', infoTitle: 'Kuhusu Kengele ya Swala',
      infoStrongWakeTitle: 'Kuamsha kwa Nguvu:', infoStrongWakeBody: 'Vitufe vya kurudi na kupunguza sauti hufungwa wakati kengele inalia; sauti hucheza hata simu ikiwa kimya.',
      infoAutoStopTitle: 'Kusimama Kiotomatiki:', infoAutoStopBody: 'Simu ikiachwa bila kushughulikiwa, kengele husimama baada ya dakika 15; mtetemo hudumu dakika 1 pekee.',
      infoEmergencyTitle: 'Kuzima kwa Dharura:', infoEmergencyBody: 'Usipoweza kutatua kazi au ukiwa na dharura, shikilia kitufe cha «Dharura» mfululizo kwa sekunde 30.',
      infoOkBtn: 'Nimeelewa', testBtn: 'Jaribu', testBadge: 'Jaribio',
      copyBtn: 'Nakili', deleteShortBtn: 'Futa', copiedToast: 'Kengele imenakiliwa', deletedToast: 'Kengele imefutwa',
      emergencyBtn: 'Dharura', emergencyAria: 'Shikilia sekunde 30 kuzima kwa dharura', emergencyHoldTpl: 'Shikilia ({sec}s)', emergencyHint: 'Shikilia 30s',
      hadithZoomAria: 'Kuza maandishi ya Hadithi', hadithZoomSizePrefix: 'Ukubwa wa maandishi:',
      keypadAria: 'Kibodi ya nambari', keypadBackAria: 'Futa', keypadSubmit: 'Thibitisha',
      hadithCountLabel: 'Idadi ya Sentensi', hadithNextBtn: 'Inayofuata',
      tempMuteLabel: 'Kimya', tempMuteAria: 'Muda uliosalia wa ukimya'
    },
    el: {
      ringtones5: ['1 - Μελωδία αυγής', '2 - Αντίστροφη μέτρηση (Τικ-Τακ)', '3 - Κλασικό ξυπνητήρι', '4 - Δυνατή σειρήνα / Έκτακτη ειδοποίηση', '5 - Πολύ δυνατό μεταλλικό κουδούνι'],
      listTopTitle: 'Ρυθμισμένα ξυπνητήρια', infoBtnAria: 'Πληροφορίες για το ξυπνητήρι', infoTitle: 'Σχετικά με το ξυπνητήρι προσευχής',
      infoStrongWakeTitle: 'Ισχυρό ξύπνημα:', infoStrongWakeBody: 'Όσο χτυπάει, τα πλήκτρα επιστροφής και μείωσης έντασης κλειδώνουν· ο ήχος παίζει ακόμη και σε αθόρυβη λειτουργία.',
      infoAutoStopTitle: 'Αυτόματη διακοπή:', infoAutoStopBody: 'Αν μείνει χωρίς ανταπόκριση, το ξυπνητήρι σταματά αυτόματα μετά από 15 λεπτά· η δόνηση διαρκεί έως 1 λεπτό.',
      infoEmergencyTitle: 'Έκτακτη διακοπή:', infoEmergencyBody: 'Αν δεν μπορείτε να λύσετε τη δοκιμασία ή υπάρχει ανάγκη, κρατήστε πατημένο το «Έκτακτο» συνεχόμενα για 30 δευτερόλεπτα.',
      infoOkBtn: 'Κατάλαβα', testBtn: 'Δοκιμή', testBadge: 'Δοκιμαστική προβολή',
      copyBtn: 'Αντιγραφή', deleteShortBtn: 'Διαγραφή', copiedToast: 'Το ξυπνητήρι αντιγράφηκε', deletedToast: 'Το ξυπνητήρι διαγράφηκε',
      emergencyBtn: 'Έκτακτο', emergencyAria: 'Κρατήστε πατημένο 30 δευτερόλεπτα για έκτακτη διακοπή', emergencyHoldTpl: 'Κρατήστε ({sec} δ)', emergencyHint: 'Κρατήστε 30 δ',
      hadithZoomAria: 'Μεγέθυνση γραμματοσειράς Χαντίθ', hadithZoomSizePrefix: 'Μέγεθος γραμματοσειράς:',
      keypadAria: 'Αριθμητικό πληκτρολόγιο', keypadBackAria: 'Διαγραφή', keypadSubmit: 'Επιβεβαίωση',
      hadithCountLabel: 'Αριθμός φράσεων', hadithNextBtn: 'Επόμενο',
      tempMuteLabel: 'Σίγαση', tempMuteAria: 'Υπόλοιπος χρόνος προσωρινής σίγασης'
    }
  };

  function getAlarmExtI18n() {
    return ALARM_EXT_I18N[CURRENT_LANG] || ALARM_EXT_I18N.en || ALARM_EXT_I18N.tr;
  }

  const ALARM_DISMISS_METHOD_IDS = ['default', 'hadith', 'math'];
  const ALARM_SNOOZE_MINUTES_OPTIONS = [0, 1, 5, 10];
  const ALARM_HADITH_COUNTS = [1, 2, 3];
  const ALARM_MATH_DIFFICULTY_IDS = ['easy', 'medium', 'hard'];
  const ALARM_MATH_COUNTS = [1, 2, 3, 4, 5];

  function normalizeAlarmSnoozeMinutes(rawVal) {
    const n = parseInt(rawVal, 10);
    if (n === 0 || n === 1 || n === 5 || n === 10) return n;
    if (n === 15) return 10;
    return 1;
  }

  function normalizeAlarmHadithCount(rawVal) {
    const n = parseInt(rawVal, 10);
    return isNaN(n) ? 1 : Math.max(1, Math.min(3, n));
  }
  const ALARM_RINGTONES = [
    {
      id: 'ring_seher',
      wave: 'triangle',
      gainScale: 0.85,
      cycleMs: 2200,
      notes: [
        { t: 0.0, f: 523.25, d: 0.42 },
        { t: 0.35, f: 659.25, d: 0.42 },
        { t: 0.70, f: 783.99, d: 0.48 },
        { t: 1.15, f: 1046.50, d: 0.75 }
      ]
    },
    {
      id: 'ring_tiktak',
      wave: 'square',
      gainScale: 0.56,
      sharpDecay: true,
      cycleMs: 3200,
      notes: [
        { t: 0.00, f: 1280, d: 0.055, overtone: 2.1, amp: 0.50 },
        { t: 0.38, f: 960, d: 0.055, overtone: 2.1, amp: 0.54 },
        { t: 0.72, f: 1310, d: 0.055, overtone: 2.1, amp: 0.58 },
        { t: 1.02, f: 980, d: 0.055, overtone: 2.1, amp: 0.63 },
        { t: 1.28, f: 1350, d: 0.055, overtone: 2.1, amp: 0.68 },
        { t: 1.50, f: 1010, d: 0.055, overtone: 2.1, amp: 0.73 },
        { t: 1.70, f: 1390, d: 0.055, overtone: 2.1, amp: 0.78 },
        { t: 1.88, f: 1040, d: 0.055, overtone: 2.1, amp: 0.83 },
        { t: 2.04, f: 1440, d: 0.050, overtone: 2.1, amp: 0.88 },
        { t: 2.18, f: 1080, d: 0.050, overtone: 2.1, amp: 0.91 },
        { t: 2.30, f: 1500, d: 0.050, overtone: 2.1, amp: 0.94 },
        { t: 2.41, f: 1120, d: 0.050, overtone: 2.1, amp: 0.97 },
        { t: 2.51, f: 1560, d: 0.048, overtone: 2.1, amp: 0.99 },
        { t: 2.60, f: 1180, d: 0.048, overtone: 2.1, amp: 1.00 },
        { t: 2.69, f: 1640, d: 0.048, overtone: 2.1, amp: 1.00 },
        { t: 2.78, f: 1240, d: 0.048, overtone: 2.1, amp: 1.00 },
        { t: 2.88, f: 1760, d: 0.220, overtone: 1.5, amp: 1.00 }
      ]
    },
    {
      id: 'ring_huzur',
      wave: 'sine',
      cycleMs: 2400,
      notes: [
        { t: 0.0, f: 440.00, d: 0.85, overtone: 2 },
        { t: 0.85, f: 554.37, d: 0.75, overtone: 2 },
        { t: 1.55, f: 659.25, d: 0.75, overtone: 2 }
      ]
    },
    {
      id: 'ring_sabah',
      wave: 'sine',
      cycleMs: 2000,
      notes: [
        { t: 0.0, f: 587.33, d: 0.32 },
        { t: 0.28, f: 739.99, d: 0.32 },
        { t: 0.56, f: 880.00, d: 0.35 },
        { t: 0.92, f: 739.99, d: 0.28 },
        { t: 1.20, f: 1174.66, d: 0.62 }
      ]
    },
    {
      id: 'ring_klasik',
      wave: 'square',
      gainScale: 0.56,
      cycleMs: 1400,
      notes: [
        { t: 0.0, f: 880.00, d: 0.14 },
        { t: 0.20, f: 880.00, d: 0.14 },
        { t: 0.45, f: 1046.50, d: 0.22 },
        { t: 0.85, f: 880.00, d: 0.14 },
        { t: 1.05, f: 880.00, d: 0.14 }
      ]
    },
    {
      id: 'ring_kristal',
      wave: 'sine',
      cycleMs: 2200,
      notes: [
        { t: 0.0, f: 1046.50, d: 0.45, overtone: 1.5 },
        { t: 0.38, f: 1318.51, d: 0.45, overtone: 1.5 },
        { t: 0.76, f: 1567.98, d: 0.55, overtone: 1.5 },
        { t: 1.32, f: 1318.51, d: 0.65, overtone: 1.5 }
      ]
    },
    {
      id: 'ring_siren',
      mode: 'siren',
      loud: true,
      gainScale: 1.0,
      cycleMs: 1600,
      notes: []
    },
    {
      id: 'ring_metalik',
      mode: 'metalik',
      loud: true,
      gainScale: 1.0,
      cycleMs: 1280,
      notes: []
    },
    {
      id: 'ring_alarm_mp3',
      mode: 'asset',
      assetPath: 'ses/bildirim/BildirimsesiAlarm.mp3',
      loud: true,
      gainScale: 1.0,
      cycleMs: 6500,
      notes: []
    }
  ];

  const ALARM_RINGTONE_6_I18N = {
    tr: '6 - Alarm Sesi',
    en: '6 - Alarm Sound',
    ru: '6 - Звук будильника',
    ar: '6 - صوت المنبه',
    de: '6 - Alarmton',
    fr: '6 - Son d’alarme',
    es: '6 - Sonido de alarma',
    pt: '6 - Som de alarme',
    zh: '6 - 闹钟铃声',
    ku: '6 - Dengê Alarmê',
    hi: '6 - अलार्म ध्वनि',
    ur: '6 - الارم کی آواز',
    bn: '6 - অ্যালার্ম সাউন্ড',
    id: '6 - Suara Alarm',
    ko: '6 - 알람음',
    sq: '6 - Tingulli i Alarmit',
    az: '6 - Zəng səsi',
    bg: '6 - Звук на аларма',
    fa: '6 - صدای زنگ هشدار',
    fil: '6 - Tunog ng Alarm',
    hr: '6 - Zvuk alarma',
    he: '6 - צליל שעון מעורר',
    it: '6 - Suono sveglia',
    ja: '6 - アラーム音',
    ky: '6 - Коңгуроо үнү',
    ms: '6 - Bunyi Penggera',
    uz: '6 - Budilnik ovozi',
    ps: '6 - د الارم غږ',
    sw: '6 - Sauti ya Kengele',
    el: '6 - Ήχος ξυπνητηριού'
  };

  const CUSTOM_ALARM_SNOOZE_KEY = 'namaz_custom_alarm_snoozes_v1';
  const ALARM_HADITH_ZOOM_KEY = 'namaz_alarm_hadith_zoom_v1';
  const ALARM_HADITH_ZOOM_LABELS = ['1x', '1.25x', '1.5x'];
  const ALARM_WHEEL_ITEM_H = 46;
  const ALARM_WHEEL_CYCLES = 5;

  const DEFAULT_ALARM_RINGTONE_ID = 'ring_seher';

  let __customAlarmsCache = null;
  let __editingAlarmId = null;
  let __alarmEditorHour = 6;
  let __alarmEditorMinute = 0;
  let __alarmHourWheelCtrl = null;
  let __alarmMinuteWheelCtrl = null;
  let __alarmEditorDays = [];
  let __alarmEditorDismiss = 'default';
  let __alarmEditorHadithCount = 1;
  let __alarmEditorMathDifficulty = 'medium';
  let __alarmEditorMathCount = 3;
  let __alarmEditorSnooze = 1;
  let __alarmEditorRingtone = DEFAULT_ALARM_RINGTONE_ID;
  let __alarmEditorVolume = 80;
  let __alarmHadithZoomLevel = 0;
  try {
    const savedZoom = parseInt(localStorage.getItem(ALARM_HADITH_ZOOM_KEY), 10);
    if (savedZoom === 1 || savedZoom === 2) __alarmHadithZoomLevel = savedZoom;
  } catch (e) {}

  let __alarmAudioCtx = null;
  let __alarmMasterGain = null;
  let __alarmPreviewInterval = null;
  let __alarmPreviewStopTimer = null;
  let __alarmPreviewActiveId = '';
  let __alarmPreviewNative = false;
  let __alarmPreviewAudio = null;
  let __alarmRingAudio = null;

  const ALARM_MAX_RING_MS = 15 * 60 * 1000;
  const ALARM_EMERGENCY_HOLD_MS = 30000;
  const ALARM_VIBRATION_MAX_MS = 60000;
  const ALARM_LONG_PRESS_MS = 500;

  let __alarmQuickActionTargetId = null;
  let __alarmActionToastTimer = null;

  let __alarmSchedulerTimer = null;
  let __alarmAudioUnlockBound = false;
  let __alarmLockListenersBound = false;
  let __alarmAutoTimeoutTimer = null;
  let __alarmEmergencyHoldRaf = 0;
  let __alarmEmergencyHoldStart = 0;
  let __alarmEmergencyHintTimer = null;
  let __alarmWebVibrateStopTimer = null;
  let __alarmUsingNativeMedia = false;
  let __alarmLastFiredMinuteKeyById = {};
  let __activeRingingAlarm = null;
  let __activeRingHadith = '';
  let __activeRingHadiths = [];
  let __activeRingHadithIndex = 0;
  let __activeMathProblems = [];
  let __activeMathIndex = 0;
  let __alarmRingInterval = null;
  let __alarmVibrateInterval = null;

  function isAlarmTabEnabled() {
    return true;
  }

  function isTrAlarmRingLocked() {
    return Boolean(__activeRingingAlarm);
  }

  function isTrNativeAlarmBridgeActive() {
    return Boolean(window.NamazAndroid && typeof window.NamazAndroid.saveCustomAlarmsJson === 'function');
  }

  function syncCustomAlarmsToNative(list) {
    if (!isTrNativeAlarmBridgeActive()) return;
    try {
      window.NamazAndroid.saveCustomAlarmsJson(JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  function syncCustomAlarmSnoozesToNative(list) {
    if (!isTrNativeAlarmBridgeActive()) return;
    if (typeof window.NamazAndroid.saveCustomAlarmSnoozesJson !== 'function') return;
    try {
      window.NamazAndroid.saveCustomAlarmSnoozesJson(JSON.stringify(Array.isArray(list) ? list : []));
    } catch (e) {}
  }

  function getAlarmWheelItemHeight() {
    return 42;
  }

  function getSelectableAlarmRingtones() {
    const E = getAlarmExtI18n();
    const names5 = (E && Array.isArray(E.ringtones5) && E.ringtones5.length === 5)
      ? E.ringtones5
      : ALARM_EXT_I18N.en.ringtones5;
    const sixthName = ALARM_RINGTONE_6_I18N[CURRENT_LANG] || ALARM_RINGTONE_6_I18N.en;
    const names = names5.concat([sixthName]);
    const ids = ['ring_seher', 'ring_tiktak', 'ring_klasik', 'ring_siren', 'ring_metalik', 'ring_alarm_mp3'];
    return ids.map(function (rid, idx) {
      return { id: rid, name: names[idx] };
    });
  }

  function findAlarmRingtone(id) {
    let targetId = (id === null || id === undefined) ? '' : String(id).trim();
    if (!targetId || targetId === 'null') {
      targetId = DEFAULT_ALARM_RINGTONE_ID;
    }
    if (targetId === 'ring_huzur') targetId = 'ring_tiktak';
    else if (targetId === 'ring_sabah' || targetId === 'ring_kristal') targetId = 'ring_klasik';
    for (let i = 0; i < ALARM_RINGTONES.length; i += 1) {
      if (ALARM_RINGTONES[i].id === targetId) return ALARM_RINGTONES[i];
    }
    for (let i = 0; i < ALARM_RINGTONES.length; i += 1) {
      if (ALARM_RINGTONES[i].id === DEFAULT_ALARM_RINGTONE_ID) return ALARM_RINGTONES[i];
    }
    return ALARM_RINGTONES[0];
  }

  function getAlarmRingtoneName(idx) {
    const A = getAlarmI18n();
    return (A.ringtones && A.ringtones[idx]) || (ALARM_I18N.en.ringtones[idx]) || '';
  }

  function getAlarmDismissMethodInfo(id) {
    const A = getAlarmI18n();
    if (id === 'hadith') return { id: 'hadith', title: A.dismissHadith, desc: A.dismissHadithDesc };
    if (id === 'math') return { id: 'math', title: A.dismissMath, desc: A.dismissMathDesc };
    return { id: 'default', title: A.dismissDefault, desc: A.dismissDefaultDesc };
  }

  function findDismissMethodLabel(id) {
    return getAlarmDismissMethodInfo(id).title;
  }

  function getAlarmDisplayLabel(alarm) {
    const A = getAlarmI18n();
    if (!alarm) return A.defaultLabel;
    if (alarm.labelKey && A[alarm.labelKey]) return A[alarm.labelKey];
    const lbl = String(alarm.label || '').trim();
    if (alarm.id === 'alarm_sample_sabah' && lbl === 'Sabah Namazı') return A.sampleFajr;
    if (alarm.id === 'alarm_sample_teheccud' && lbl === 'Teheccüd') return A.sampleTahajjud;
    if (alarm.id === 'alarm_sample_is_okul' && lbl === 'İş / Okul') return A.sampleWork;
    return lbl || A.defaultLabel;
  }

  function formatAlarmSnoozeOptionLabel(mins) {
    const A = getAlarmI18n();
    if (!mins || mins <= 0) return A.snoozeOff;
    return mins + ' ' + A.minUnit;
  }

  function formatAlarmSnoozeButtonLabel(mins) {
    const A = getAlarmI18n();
    return A.snoozeLabel + ' (' + mins + ' ' + A.minUnit + ')';
  }

  function updateAlarmPreviewBtnUi() {
    const btn = el('alarmSoundPreviewBtn');
    if (!btn) return;
    const A = getAlarmI18n();
    const isPlaying = Boolean(__alarmPreviewActiveId);
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    btn.setAttribute('aria-label', isPlaying ? A.previewStop : A.previewPlay);
    btn.innerHTML = isPlaying
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg><span>' + escapeHtml(A.previewStop) + '</span>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + escapeHtml(A.previewPlay) + '</span>';
  }

  function stopAlarmRingtonePreview() {
    if (__alarmPreviewInterval) {
      clearInterval(__alarmPreviewInterval);
      __alarmPreviewInterval = null;
    }
    if (__alarmPreviewStopTimer) {
      clearTimeout(__alarmPreviewStopTimer);
      __alarmPreviewStopTimer = null;
    }
    if (__alarmPreviewNative && window.NamazAndroid && typeof window.NamazAndroid.stopNativeCustomAlarmPreview === 'function') {
      try { window.NamazAndroid.stopNativeCustomAlarmPreview(); } catch (e) {}
    }
    if (__alarmPreviewAudio) {
      try {
        __alarmPreviewAudio.pause();
        __alarmPreviewAudio.currentTime = 0;
      } catch (e) {}
      __alarmPreviewAudio = null;
    }
    __alarmPreviewNative = false;
    __alarmPreviewActiveId = '';
    if (__alarmMasterGain && __alarmAudioCtx) {
      try {
        __alarmMasterGain.gain.cancelScheduledValues(__alarmAudioCtx.currentTime);
        __alarmMasterGain.gain.setValueAtTime(0.0001, __alarmAudioCtx.currentTime);
      } catch (e) {}
    }
    updateAlarmPreviewBtnUi();
  }

  function scheduleAlarmRingtoneCycle(ringtone) {
    if (!__alarmAudioCtx || !__alarmMasterGain || !ringtone) return;
    const ctx = __alarmAudioCtx;
    const now = ctx.currentTime + 0.03;

    if (ringtone.mode === 'siren') {
      try {
        // Stage 1: sharp piercing emergency siren sweep (0.00 - 0.76s)
        const osc1 = ctx.createOscillator();
        const osc1Sub = ctx.createOscillator();
        const env1 = ctx.createGain();
        osc1.type = 'sawtooth';
        osc1Sub.type = 'square';
        osc1.frequency.setValueAtTime(960, now);
        osc1.frequency.linearRampToValueAtTime(2880, now + 0.42);
        osc1.frequency.linearRampToValueAtTime(1180, now + 0.76);
        osc1Sub.frequency.setValueAtTime(480, now);
        osc1Sub.frequency.linearRampToValueAtTime(1440, now + 0.42);
        osc1Sub.frequency.linearRampToValueAtTime(590, now + 0.76);
        env1.gain.setValueAtTime(0.001, now);
        env1.gain.linearRampToValueAtTime(0.95, now + 0.015);
        env1.gain.setValueAtTime(0.95, now + 0.73);
        env1.gain.linearRampToValueAtTime(0.001, now + 0.76);
        osc1.connect(env1);
        osc1Sub.connect(env1);
        env1.connect(__alarmMasterGain);
        osc1.start(now);
        osc1Sub.start(now);
        osc1.stop(now + 0.78);
        osc1Sub.stop(now + 0.78);

        // Stage 2: rapid piercing alternating emergency horn blasts (0.80 - 1.56s)
        for (let k = 0; k < 6; k += 1) {
          const st = now + 0.80 + k * 0.125;
          const f = (k % 2 === 0) ? 2720 : 1860;
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'square';
          o.frequency.setValueAtTime(f, st);
          g.gain.setValueAtTime(0.001, st);
          g.gain.linearRampToValueAtTime(0.92, st + 0.006);
          g.gain.setValueAtTime(0.92, st + 0.105);
          g.gain.linearRampToValueAtTime(0.001, st + 0.120);
          o.connect(g);
          g.connect(__alarmMasterGain);
          o.start(st);
          o.stop(st + 0.125);
        }
      } catch (e) {}
      return;
    }

    if (ringtone.mode === 'metalik') {
      try {
        const strikes = [];
        for (let a = 0; a < 11; a += 1) strikes.push(a * 0.046);
        for (let b = 0; b < 12; b += 1) strikes.push(0.60 + b * 0.044);
        const freqs = [1320, 2140, 2980];
        strikes.forEach(function (stSec, idx) {
          const t0 = now + stSec;
          const shift = (idx % 2 === 0) ? 1.0 : 1.045;
          freqs.forEach(function (bf, pIdx) {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = pIdx < 2 ? 'square' : 'sawtooth';
            o.frequency.setValueAtTime(bf * shift, t0);
            const peak = pIdx === 1 ? 0.56 : 0.44;
            g.gain.setValueAtTime(0.001, t0);
            g.gain.linearRampToValueAtTime(peak, t0 + 0.003);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);
            o.connect(g);
            g.connect(__alarmMasterGain);
            o.start(t0);
            o.stop(t0 + 0.08);
          });
        });
      } catch (e) {}
      return;
    }

    const baseScale = typeof ringtone.gainScale === 'number' ? ringtone.gainScale : 0.72;
    const attackSec = ringtone.sharpDecay ? 0.004 : 0.025;

    ringtone.notes.forEach(function (n) {
      try {
        const noteAmp = typeof n.amp === 'number' ? n.amp : 1;
        const scale = Math.max(0.01, baseScale * noteAmp);
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = ringtone.wave || 'sine';
        osc.frequency.setValueAtTime(n.f, now + n.t);
        env.gain.setValueAtTime(0.0001, now + n.t);
        env.gain.exponentialRampToValueAtTime(scale, now + n.t + attackSec);
        env.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        osc.connect(env);
        env.connect(__alarmMasterGain);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.04);

        if (n.overtone) {
          const ov = ctx.createOscillator();
          const ovEnv = ctx.createGain();
          ov.type = 'sine';
          ov.frequency.setValueAtTime(n.f * n.overtone, now + n.t);
          ovEnv.gain.setValueAtTime(0.0001, now + n.t);
          ovEnv.gain.exponentialRampToValueAtTime(Math.max(0.005, scale * 0.24), now + n.t + attackSec);
          ovEnv.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d * 0.8);
          ov.connect(ovEnv);
          ovEnv.connect(__alarmMasterGain);
          ov.start(now + n.t);
          ov.stop(now + n.t + n.d + 0.03);
        }
      } catch (e) {}
    });
  }

  function parseAlarmVolumePercent(rawVal, fallback) {
    const minVol = 0;
    const defVol = (typeof fallback === 'number' && !isNaN(fallback)) ? fallback : 80;
    const n = parseInt(rawVal, 10);
    if (isNaN(n)) return Math.max(minVol, Math.min(100, defVol));
    return Math.max(minVol, Math.min(100, n));
  }

  function playAlarmRingtonePreview(ringtoneId, volumePercent, opts) {
    stopAlertSoundPreview();
    stopEzanSoundPreview();
    if (__alarmPreviewActiveId && __alarmPreviewActiveId === ringtoneId) {
      stopAlarmRingtonePreview();
      return;
    }
    stopAlarmRingtonePreview();

    const ringtone = findAlarmRingtone(ringtoneId);
    const parsedVol = parseAlarmVolumePercent(volumePercent, 80);
    const volPct = (parsedVol <= 0 && opts && opts.forceAudible) ? 60 : parsedVol;
    if (volPct <= 0) return;

    // In Turkish on Android, play preview on native STREAM_ALARM so it works even when phone is on silent
    if (
      isTrNativeAlarmBridgeActive() &&
      typeof window.NamazAndroid.previewNativeCustomAlarmRingtone === 'function'
    ) {
      try {
        const started = window.NamazAndroid.previewNativeCustomAlarmRingtone(ringtone.id, volPct);
        if (started) {
          __alarmPreviewNative = true;
          __alarmPreviewActiveId = ringtone.id;
          updateAlarmPreviewBtnUi();
          __alarmPreviewStopTimer = setTimeout(function () {
            stopAlarmRingtonePreview();
          }, 6400);
          return;
        }
      } catch (e) {}
    }

    if (ringtone.mode === 'asset' && ringtone.assetPath) {
      try {
        const audio = new Audio(ASSET_BASE + ringtone.assetPath);
        audio.loop = true;
        audio.volume = Math.max(0.05, Math.min(1, volPct / 100));
        __alarmPreviewAudio = audio;
        __alarmPreviewActiveId = ringtone.id;
        updateAlarmPreviewBtnUi();
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {
            if (__alarmPreviewAudio === audio) {
              stopAlarmRingtonePreview();
            }
          });
        }
        __alarmPreviewStopTimer = setTimeout(function () {
          stopAlarmRingtonePreview();
        }, 6500);
      } catch (e) {
        stopAlarmRingtonePreview();
      }
      return;
    }

    const AudioCtxCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtxCtor) return;

    try {
      if (!__alarmAudioCtx) {
        __alarmAudioCtx = new AudioCtxCtor();
        __alarmMasterGain = __alarmAudioCtx.createGain();
        __alarmMasterGain.connect(__alarmAudioCtx.destination);
      }
      if (__alarmAudioCtx.state === 'suspended' && typeof __alarmAudioCtx.resume === 'function') {
        __alarmAudioCtx.resume();
      }
      const vol = Math.max(0.05, Math.min(1, volPct / 100));
      const gainMult = ringtone.loud ? 0.92 : 0.55;
      __alarmMasterGain.gain.cancelScheduledValues(__alarmAudioCtx.currentTime);
      __alarmMasterGain.gain.setValueAtTime(vol * gainMult, __alarmAudioCtx.currentTime);

      __alarmPreviewActiveId = ringtone.id;
      updateAlarmPreviewBtnUi();

      scheduleAlarmRingtoneCycle(ringtone);
      const cycleMs = ringtone.cycleMs || 2000;
      __alarmPreviewInterval = setInterval(function () {
        if (!__alarmPreviewActiveId) {
          stopAlarmRingtonePreview();
          return;
        }
        scheduleAlarmRingtoneCycle(ringtone);
      }, cycleMs);

      __alarmPreviewStopTimer = setTimeout(function () {
        stopAlarmRingtonePreview();
      }, cycleMs * 2 + 250);
    } catch (e) {
      stopAlarmRingtonePreview();
    }
  }

  function setAlarmPreviewLiveVolume(volumePercent) {
    if (!__alarmPreviewActiveId) return;
    const volPct = parseAlarmVolumePercent(volumePercent, 80);
    if (volPct <= 0) {
      stopAlarmRingtonePreview();
      return;
    }
    if (__alarmPreviewNative && window.NamazAndroid && typeof window.NamazAndroid.updateNativeCustomAlarmPreviewVolume === 'function') {
      try { window.NamazAndroid.updateNativeCustomAlarmPreviewVolume(volPct); } catch (e) {}
      return;
    }
    if (__alarmPreviewAudio) {
      try {
        __alarmPreviewAudio.volume = Math.max(0.05, Math.min(1, volPct / 100));
      } catch (e) {}
      return;
    }
    if (!__alarmAudioCtx || !__alarmMasterGain) return;
    try {
      const rt = findAlarmRingtone(__alarmPreviewActiveId);
      const vol = Math.max(0.05, Math.min(1, volPct / 100));
      const gainMult = (rt && rt.loud) ? 0.92 : 0.55;
      __alarmMasterGain.gain.setTargetAtTime(vol * gainMult, __alarmAudioCtx.currentTime, 0.02);
    } catch (e) {}
  }

  function getDefaultCustomAlarms() {
    const A = getAlarmI18n();
    return [
      {
        id: 'alarm_sample_sabah',
        hour: 5,
        minute: 15,
        label: A.sampleFajr,
        labelKey: 'sampleFajr',
        days: [0, 1, 2, 3, 4, 5, 6],
        dismissMethod: 'hadith',
        hadithCount: 1,
        mathDifficulty: 'medium',
        mathCount: 3,
        ringtoneId: DEFAULT_ALARM_RINGTONE_ID,
        volume: 85,
        snoozeMinutes: 1,
        vibrate: false,
        enabled: false
      },
      {
        id: 'alarm_sample_teheccud',
        hour: 3,
        minute: 45,
        label: A.sampleTahajjud,
        labelKey: 'sampleTahajjud',
        days: [1, 3, 5],
        dismissMethod: 'default',
        hadithCount: 1,
        mathDifficulty: 'medium',
        mathCount: 3,
        ringtoneId: DEFAULT_ALARM_RINGTONE_ID,
        volume: 80,
        snoozeMinutes: 1,
        vibrate: false,
        enabled: false
      },
      {
        id: 'alarm_sample_is_okul',
        hour: 7,
        minute: 30,
        label: A.sampleWork,
        labelKey: 'sampleWork',
        days: [1, 2, 3, 4, 5],
        dismissMethod: 'math',
        hadithCount: 1,
        mathDifficulty: 'medium',
        mathCount: 3,
        ringtoneId: DEFAULT_ALARM_RINGTONE_ID,
        volume: 90,
        snoozeMinutes: 1,
        vibrate: false,
        enabled: false
      }
    ];
  }

  function loadCustomAlarms() {
    if (Array.isArray(__customAlarmsCache)) return __customAlarmsCache;
    try {
      let raw = localStorage.getItem(CUSTOM_ALARMS_STORAGE_KEY);
      if (!raw && isTrNativeAlarmBridgeActive() && typeof window.NamazAndroid.getCustomAlarmsJson === 'function') {
        const nativeRaw = String(window.NamazAndroid.getCustomAlarmsJson() || '').trim();
        if (nativeRaw && nativeRaw.charAt(0) === '[') {
          raw = nativeRaw;
          try { localStorage.setItem(CUSTOM_ALARMS_STORAGE_KEY, raw); } catch (e) {}
        }
      }
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          __customAlarmsCache = parsed.map(function (a, i) {
            const h = Math.max(0, Math.min(23, parseInt(a && a.hour, 10) || 0));
            const m = Math.max(0, Math.min(59, parseInt(a && a.minute, 10) || 0));
            const days = Array.isArray(a && a.days)
              ? Array.from(new Set(a.days.map(Number).filter(function (d) { return d >= 0 && d <= 6; }))).sort(function (x, y) { return x - y; })
              : [];
            const rawDismiss = String((a && a.dismissMethod) || 'default');
            const dismissMethod = (rawDismiss === 'hadith' || rawDismiss === 'math') ? rawDismiss : 'default';
            const hadithCount = normalizeAlarmHadithCount(a && a.hadithCount);
            const rawDiff = String((a && a.mathDifficulty) || 'medium');
            const mathDifficulty = (rawDiff === 'easy' || rawDiff === 'hard') ? rawDiff : 'medium';
            const rawCount = parseInt(a && a.mathCount, 10);
            const mathCount = isNaN(rawCount) ? 3 : Math.max(1, Math.min(5, rawCount));
            const ringtoneId = findAlarmRingtone(a && a.ringtoneId).id;
            const volume = parseAlarmVolumePercent(a && a.volume, 80);
            const snoozeMinutes = normalizeAlarmSnoozeMinutes(a && a.snoozeMinutes);
            const labelKey = (a && typeof a.labelKey === 'string' && a.labelKey) ? a.labelKey : '';
            return {
              id: String((a && a.id) || ('alarm_' + Date.now() + '_' + i)),
              hour: h,
              minute: m,
              label: String((a && a.label) || '').trim(),
              labelKey: labelKey,
              days: days,
              dismissMethod: dismissMethod,
              hadithCount: hadithCount,
              mathDifficulty: mathDifficulty,
              mathCount: mathCount,
              ringtoneId: ringtoneId,
              volume: volume,
              snoozeMinutes: snoozeMinutes,
              vibrate: Boolean(a && a.vibrate),
              enabled: Boolean(a && a.enabled)
            };
          });
          return __customAlarmsCache;
        }
      }
    } catch (e) {}
    __customAlarmsCache = getDefaultCustomAlarms();
    saveCustomAlarms(__customAlarmsCache);
    return __customAlarmsCache;
  }

  function saveCustomAlarms(list) {
    __customAlarmsCache = Array.isArray(list) ? list : [];
    try {
      localStorage.setItem(CUSTOM_ALARMS_STORAGE_KEY, JSON.stringify(__customAlarmsCache));
    } catch (e) {}
    syncCustomAlarmsToNative(__customAlarmsCache);
  }

  function formatAlarmTimeHm(hour, minute) {
    const hh = (hour < 10 ? '0' : '') + hour;
    const mm = (minute < 10 ? '0' : '') + minute;
    return hh + ':' + mm;
  }

  function formatAlarmRepeatSummary(days) {
    const A = getAlarmI18n();
    if (!Array.isArray(days) || days.length === 0) return A.once;
    const uniq = Array.from(new Set(days)).sort(function (a, b) { return a - b; });
    if (uniq.length === 7) return A.everyDay;
    if (uniq.length === 5 && uniq.join(',') === '1,2,3,4,5') return A.weekdays;
    if (uniq.length === 2 && uniq.join(',') === '0,6') return A.weekends;
    return uniq.map(function (idx) { return (A.days && A.days[idx]) || ''; }).filter(Boolean).join(', ');
  }

  function syncAlarmFabVisibility() {
    const fab = el('alarmAddFab');
    if (!fab) return;
    if (!isAlarmTabEnabled()) {
      fab.classList.add('hidden');
      fab.hidden = true;
      fab.setAttribute('aria-hidden', 'true');
      return;
    }
    const vakitView = el('vakitlerView');
    const alarmPanel = el('vakitTabPanelAlarm');
    const editor = el('alarmEditorPage');
    const ringOverlay = el('alarmRingingOverlay');
    const vakitVisible = Boolean(vakitView && !vakitView.classList.contains('hidden'));
    const alarmPanelVisible = Boolean(alarmPanel && !alarmPanel.classList.contains('hidden'));
    const editorOpen = Boolean(editor && !editor.classList.contains('hidden'));
    const ringOpen = Boolean(ringOverlay && !ringOverlay.classList.contains('hidden'));
    const show =
      appState.currentView === 'vakitlerView' &&
      __vakitActiveTab === 'alarm' &&
      vakitVisible &&
      alarmPanelVisible &&
      !editorOpen &&
      !ringOpen;
    fab.classList.toggle('hidden', !show);
    fab.hidden = !show;
    fab.setAttribute('aria-hidden', show ? 'false' : 'true');
  }

  function ensureAlarmFabAndEditorDom() {
    const A = getAlarmI18n();

    if (!el('alarmEditorPage')) {
      const page = document.createElement('div');
      page.id = 'alarmEditorPage';
      page.className = 'alarm-editor-page hidden';
      page.setAttribute('role', 'dialog');
      page.setAttribute('aria-modal', 'true');
      page.setAttribute('aria-labelledby', 'alarmEditorTitle');

      let hourWheelItems = '';
      for (let c = 0; c < ALARM_WHEEL_CYCLES; c += 1) {
        for (let h = 0; h < 24; h += 1) {
          const idx = c * 24 + h;
          const hs = (h < 10 ? '0' : '') + h;
          hourWheelItems += '<div class="alarm-wheel-item" data-wheel-idx="' + idx + '" data-wheel-val="' + h + '">' + hs + '</div>';
        }
      }
      let minWheelItems = '';
      for (let c = 0; c < ALARM_WHEEL_CYCLES; c += 1) {
        for (let m = 0; m < 60; m += 1) {
          const idx = c * 60 + m;
          const ms = (m < 10 ? '0' : '') + m;
          minWheelItems += '<div class="alarm-wheel-item" data-wheel-idx="' + idx + '" data-wheel-val="' + m + '">' + ms + '</div>';
        }
      }
      const E = getAlarmExtI18n();
      let dayBtns = '';
      (A.days || ALARM_I18N.en.days).forEach(function (lbl, idx) {
        dayBtns +=
          '<button type="button" class="alarm-day-chip is-led-capsule" data-alarm-day="' + idx + '" aria-pressed="false">' +
            '<span class="day-chip-label">' + escapeHtml(lbl) + '</span>' +
            '<span class="day-led-dot" aria-hidden="true"></span>' +
          '</button>';
      });
      let dismissBtns = '';
      ALARM_DISMISS_METHOD_IDS.forEach(function (mId) {
        const item = getAlarmDismissMethodInfo(mId);
        dismissBtns +=
          '<button type="button" class="alarm-method-card" data-alarm-dismiss="' + escapeHtml(item.id) + '" aria-pressed="false">' +
            '<span class="alarm-method-radio" aria-hidden="true"></span>' +
            '<span class="alarm-method-texts">' +
              '<span class="alarm-method-title">' + escapeHtml(item.title) + '</span>' +
              '<span class="alarm-method-desc">' + escapeHtml(item.desc) + '</span>' +
            '</span>' +
          '</button>';
      });
      let ringtoneOpts = '';
      getSelectableAlarmRingtones().forEach(function (r) {
        const selAttr = r.id === DEFAULT_ALARM_RINGTONE_ID ? ' selected' : '';
        ringtoneOpts += '<option value="' + escapeHtml(r.id) + '"' + selAttr + '>' + escapeHtml(r.name) + '</option>';
      });
      let snoozeBtns = '';
      ALARM_SNOOZE_MINUTES_OPTIONS.forEach(function (mins) {
        snoozeBtns += '<button type="button" class="alarm-snooze-chip" data-alarm-snooze="' + mins + '" aria-pressed="false">' + escapeHtml(formatAlarmSnoozeOptionLabel(mins)) + '</button>';
      });
      let mathDiffBtns = '';
      ALARM_MATH_DIFFICULTY_IDS.forEach(function (dId) {
        const dLabel = dId === 'easy' ? A.mathEasy : (dId === 'hard' ? A.mathHard : A.mathMedium);
        mathDiffBtns += '<button type="button" class="alarm-math-chip" data-math-diff="' + escapeHtml(dId) + '" aria-pressed="false">' + escapeHtml(dLabel) + '</button>';
      });
      let hadithCountBtns = '';
      ALARM_HADITH_COUNTS.forEach(function (cnt) {
        hadithCountBtns += '<button type="button" class="alarm-math-chip" data-hadith-count="' + cnt + '" aria-pressed="false">' + cnt + '</button>';
      });
      let mathCountBtns = '';
      ALARM_MATH_COUNTS.forEach(function (cnt) {
        mathCountBtns += '<button type="button" class="alarm-math-chip" data-math-count="' + cnt + '" aria-pressed="false">' + cnt + '</button>';
      });

      page.innerHTML =
        '<div class="alarm-editor-shell">' +
          '<div class="alarm-editor-header">' +
            '<button id="alarmEditorBackBtn" type="button" class="alarm-editor-back-btn" aria-label="' + escapeHtml(A.backAria) + '">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<polyline points="15 18 9 12 15 6"></polyline>' +
              '</svg>' +
            '</button>' +
            '<h2 id="alarmEditorTitle" class="alarm-editor-title">' + escapeHtml(A.newTitle) + '</h2>' +
            '<div class="alarm-editor-header-actions">' +
              '<button id="alarmEditorTestTopBtn" type="button" class="alarm-editor-test-top">' + escapeHtml(E.testBtn) + '</button>' +
              '<button id="alarmEditorSaveTopBtn" type="button" class="alarm-editor-save-top">' + escapeHtml(A.save) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="alarm-editor-body">' +
            '<div class="info-box alarm-time-picker-card is-compact-wheel">' +
              '<div class="alarm-wheel-captions" dir="ltr">' +
                '<span class="alarm-field-caption">' + escapeHtml(A.hour) + '</span>' +
                '<span class="alarm-wheel-caption-gap" aria-hidden="true"></span>' +
                '<span class="alarm-field-caption">' + escapeHtml(A.minute) + '</span>' +
              '</div>' +
              '<div class="alarm-wheel-stage" dir="ltr">' +
                '<div class="alarm-wheel-highlight" aria-hidden="true"></div>' +
                '<div id="alarmHourWheel" class="alarm-wheel-scroller" role="listbox" aria-label="' + escapeHtml(A.hour) + '">' +
                  '<div class="alarm-wheel-spacer" aria-hidden="true"></div>' +
                  hourWheelItems +
                  '<div class="alarm-wheel-spacer" aria-hidden="true"></div>' +
                '</div>' +
                '<span class="alarm-wheel-colon" aria-hidden="true">:</span>' +
                '<div id="alarmMinuteWheel" class="alarm-wheel-scroller" role="listbox" aria-label="' + escapeHtml(A.minute) + '">' +
                  '<div class="alarm-wheel-spacer" aria-hidden="true"></div>' +
                  minWheelItems +
                  '<div class="alarm-wheel-spacer" aria-hidden="true"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="info-box alarm-form-card">' +
              '<div class="alarm-form-row-head">' +
                '<span class="alarm-form-label">' + escapeHtml(A.daysLabel) + '</span>' +
                '<span id="alarmDaysSummary" class="alarm-days-summary">' + escapeHtml(A.everyDay) + '</span>' +
              '</div>' +
              '<div id="alarmDaysRow" class="alarm-days-row is-led-days-row">' + dayBtns + '</div>' +
            '</div>' +

            '<div class="info-box alarm-form-card">' +
              '<span class="alarm-form-label">' + escapeHtml(A.dismissLabel) + '</span>' +
              '<div id="alarmDismissMethodList" class="alarm-method-list" role="radiogroup" aria-label="' + escapeHtml(A.dismissLabel) + '">' +
                dismissBtns +
              '</div>' +
              '<div id="alarmHadithOptionsBox" class="alarm-math-options hidden">' +
                '<div class="alarm-math-opt-group">' +
                  '<span class="alarm-math-opt-label">' + escapeHtml(E.hadithCountLabel) + '</span>' +
                  '<div id="alarmHadithCountRow" class="alarm-math-diff-row" role="radiogroup" aria-label="' + escapeHtml(E.hadithCountLabel) + '">' +
                    hadithCountBtns +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div id="alarmMathOptionsBox" class="alarm-math-options hidden">' +
                '<div class="alarm-math-opt-group">' +
                  '<span class="alarm-math-opt-label">' + escapeHtml(A.mathDiffLabel) + '</span>' +
                  '<div id="alarmMathDifficultyRow" class="alarm-math-diff-row" role="radiogroup" aria-label="' + escapeHtml(A.mathDiffLabel) + '">' +
                    mathDiffBtns +
                  '</div>' +
                '</div>' +
                '<div class="alarm-math-opt-group">' +
                  '<span class="alarm-math-opt-label">' + escapeHtml(A.mathCountLabel) + '</span>' +
                  '<div id="alarmMathCountRow" class="alarm-math-count-row" role="radiogroup" aria-label="' + escapeHtml(A.mathCountLabel) + '">' +
                    mathCountBtns +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="info-box alarm-form-card">' +
              '<label class="alarm-form-label" for="alarmSoundSelect">' + escapeHtml(A.ringtoneLabel) + '</label>' +
              '<div class="alarm-sound-row is-tr-sound-row">' +
                '<select id="alarmSoundSelect" class="alarm-sound-select">' + ringtoneOpts + '</select>' +
                '<button id="alarmSoundPreviewBtn" type="button" class="btn-secondary alarm-sound-preview-btn"></button>' +
              '</div>' +
              '<div class="alarm-volume-block">' +
                '<div class="alarm-form-row-head">' +
                  '<label class="alarm-toggle-label" for="alarmVolumeSlider">' + escapeHtml(A.volumeLabel) + '</label>' +
                  '<span id="alarmVolumeValue" class="alarm-volume-val" dir="ltr">80%</span>' +
                '</div>' +
                '<input id="alarmVolumeSlider" class="alarm-volume-slider" type="range" min="0" max="100" step="5" value="80" aria-label="' + escapeHtml(A.volumeLabel) + '" />' +
              '</div>' +
              '<div class="alarm-toggle-row">' +
                '<span class="alarm-toggle-label">' + escapeHtml(A.vibrateLabel) + '</span>' +
                '<button id="alarmVibrateToggle" type="button" class="switch-btn" role="switch" aria-checked="false" aria-label="' + escapeHtml(A.vibrateLabel) + '"><span class="switch-thumb"></span></button>' +
              '</div>' +
            '</div>' +

            '<div class="info-box alarm-form-card">' +
              '<span class="alarm-form-label">' + escapeHtml(A.snoozeLabel) + '</span>' +
              '<div id="alarmSnoozeRow" class="alarm-snooze-row" role="radiogroup" aria-label="' + escapeHtml(A.snoozeLabel) + '">' +
                snoozeBtns +
              '</div>' +
            '</div>' +

            '<div class="info-box alarm-form-card">' +
              '<label class="alarm-form-label" for="alarmLabelInput">' + escapeHtml(A.labelField) + '</label>' +
              '<input id="alarmLabelInput" class="alarm-text-input" type="text" maxlength="40" placeholder="' + escapeHtml(A.labelPlaceholder) + '" />' +
            '</div>' +

            '<div class="alarm-editor-actions">' +
              '<div class="alarm-editor-btn-row">' +
                '<button id="alarmEditorCancelBtn" type="button" class="btn-secondary alarm-editor-cancel-btn">' + escapeHtml(A.cancel) + '</button>' +
                '<button id="alarmEditorSaveBtn" type="button" class="btn-primary alarm-editor-primary-btn">' + escapeHtml(A.save) + '</button>' +
              '</div>' +
              '<button id="alarmEditorDeleteBtn" type="button" class="alarm-editor-delete-btn hidden">' + escapeHtml(A.deleteBtn) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.appendChild(page);

      const backBtn = el('alarmEditorBackBtn');
      const cancelBtn = el('alarmEditorCancelBtn');
      const testTopBtn = el('alarmEditorTestTopBtn');
      const saveTopBtn = el('alarmEditorSaveTopBtn');
      const saveBtn = el('alarmEditorSaveBtn');
      const deleteBtn = el('alarmEditorDeleteBtn');
      const hourWheel = el('alarmHourWheel');
      const minWheel = el('alarmMinuteWheel');
      const vibBtn = el('alarmVibrateToggle');
      const previewBtn = el('alarmSoundPreviewBtn');
      const soundSel = el('alarmSoundSelect');
      const volSlider = el('alarmVolumeSlider');
      const volValEl = el('alarmVolumeValue');
      const daysRow = el('alarmDaysRow');
      const dismissList = el('alarmDismissMethodList');
      const snoozeRow = el('alarmSnoozeRow');

      if (backBtn) backBtn.addEventListener('click', closeAlarmEditorPage);
      if (cancelBtn) cancelBtn.addEventListener('click', closeAlarmEditorPage);
      if (testTopBtn) testTopBtn.addEventListener('click', startTestAlarmFromEditor);
      if (saveTopBtn) saveTopBtn.addEventListener('click', submitAlarmEditorForm);
      if (saveBtn) saveBtn.addEventListener('click', submitAlarmEditorForm);
      if (deleteBtn) {
        deleteBtn.addEventListener('click', function () {
          if (!__editingAlarmId) return;
          const removedId = __editingAlarmId;
          const next = loadCustomAlarms().filter(function (a) { return a.id !== removedId; });
          saveCustomAlarms(next);
          clearPendingAlarmSnooze(removedId);
          delete __alarmLastFiredMinuteKeyById[removedId];
          closeAlarmEditorPage();
          renderAlarmTabList();
        });
      }

      if (hourWheel) {
        __alarmHourWheelCtrl = createAlarmTimeWheelController(hourWheel, 24, function (val) {
          __alarmEditorHour = val;
        });
      }
      if (minWheel) {
        __alarmMinuteWheelCtrl = createAlarmTimeWheelController(minWheel, 60, function (val) {
          __alarmEditorMinute = val;
        });
      }

      if (vibBtn) {
        vibBtn.addEventListener('click', function () {
          const cur = vibBtn.getAttribute('aria-checked') === 'true';
          vibBtn.setAttribute('aria-checked', cur ? 'false' : 'true');
        });
      }
      if (soundSel) {
        soundSel.addEventListener('change', function () {
          __alarmEditorRingtone = findAlarmRingtone(soundSel.value).id;
          if (__alarmPreviewActiveId) {
            stopAlarmRingtonePreview();
          }
        });
      }
      if (previewBtn && soundSel) {
        previewBtn.addEventListener('click', function () {
          __alarmEditorRingtone = findAlarmRingtone(soundSel.value).id;
          if (__alarmPreviewActiveId) {
            stopAlarmRingtonePreview();
            return;
          }
          playAlarmRingtonePreview(__alarmEditorRingtone, __alarmEditorVolume, {
            forceAudible: true
          });
        });
      }
      if (volSlider) {
        volSlider.addEventListener('input', function () {
          const v = parseAlarmVolumePercent(volSlider.value, 80);
          __alarmEditorVolume = v;
          if (volValEl) volValEl.textContent = CURRENT_LANG === 'tr' ? ('%' + v) : (v + '%');
          setAlarmPreviewLiveVolume(v);
        });
      }
      if (daysRow) {
        daysRow.querySelectorAll('.alarm-day-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            const idx = parseInt(chip.getAttribute('data-alarm-day'), 10);
            if (isNaN(idx)) return;
            const pos = __alarmEditorDays.indexOf(idx);
            if (pos === -1) __alarmEditorDays.push(idx);
            else __alarmEditorDays.splice(pos, 1);
            __alarmEditorDays.sort(function (a, b) { return a - b; });
            updateAlarmEditorDaysUi();
          });
        });
      }
      if (dismissList) {
        dismissList.querySelectorAll('.alarm-method-card').forEach(function (card) {
          card.addEventListener('click', function () {
            const mId = card.getAttribute('data-alarm-dismiss') || 'default';
            __alarmEditorDismiss = (mId === 'hadith' || mId === 'math') ? mId : 'default';
            updateAlarmEditorDismissUi();
          });
        });
      }
      const hadithCountRow = el('alarmHadithCountRow');
      if (hadithCountRow) {
        hadithCountRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            const cnt = parseInt(chip.getAttribute('data-hadith-count'), 10);
            __alarmEditorHadithCount = normalizeAlarmHadithCount(cnt);
            updateAlarmEditorHadithUi();
          });
        });
      }
      const mathDiffRow = el('alarmMathDifficultyRow');
      if (mathDiffRow) {
        mathDiffRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            const diff = chip.getAttribute('data-math-diff') || 'medium';
            __alarmEditorMathDifficulty = (diff === 'easy' || diff === 'hard') ? diff : 'medium';
            updateAlarmEditorMathUi();
          });
        });
      }
      const mathCountRow = el('alarmMathCountRow');
      if (mathCountRow) {
        mathCountRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            const cnt = parseInt(chip.getAttribute('data-math-count'), 10);
            __alarmEditorMathCount = isNaN(cnt) ? 3 : Math.max(1, Math.min(5, cnt));
            updateAlarmEditorMathUi();
          });
        });
      }
      if (snoozeRow) {
        snoozeRow.querySelectorAll('.alarm-snooze-chip').forEach(function (chip) {
          chip.addEventListener('click', function () {
            const mins = parseInt(chip.getAttribute('data-alarm-snooze'), 10);
            __alarmEditorSnooze = normalizeAlarmSnoozeMinutes(mins);
            updateAlarmEditorSnoozeUi();
          });
        });
      }
      updateAlarmPreviewBtnUi();
    }
  }

  function updateAlarmEditorDaysUi() {
    const daysRow = el('alarmDaysRow');
    const summaryEl = el('alarmDaysSummary');
    if (daysRow) {
      daysRow.querySelectorAll('.alarm-day-chip').forEach(function (chip) {
        const idx = parseInt(chip.getAttribute('data-alarm-day'), 10);
        const active = __alarmEditorDays.indexOf(idx) !== -1;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    if (summaryEl) {
      summaryEl.textContent = formatAlarmRepeatSummary(__alarmEditorDays);
    }
  }

  function updateAlarmEditorHadithUi() {
    const hadithBox = el('alarmHadithOptionsBox');
    if (hadithBox) {
      hadithBox.classList.toggle('hidden', __alarmEditorDismiss !== 'hadith');
    }
    const countRow = el('alarmHadithCountRow');
    if (countRow) {
      countRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
        const cnt = parseInt(chip.getAttribute('data-hadith-count'), 10);
        const active = cnt === __alarmEditorHadithCount;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  function updateAlarmEditorMathUi() {
    const mathBox = el('alarmMathOptionsBox');
    if (mathBox) {
      mathBox.classList.toggle('hidden', __alarmEditorDismiss !== 'math');
    }
    const diffRow = el('alarmMathDifficultyRow');
    if (diffRow) {
      diffRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
        const active = chip.getAttribute('data-math-diff') === __alarmEditorMathDifficulty;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    const countRow = el('alarmMathCountRow');
    if (countRow) {
      countRow.querySelectorAll('.alarm-math-chip').forEach(function (chip) {
        const cnt = parseInt(chip.getAttribute('data-math-count'), 10);
        const active = cnt === __alarmEditorMathCount;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  function updateAlarmEditorDismissUi() {
    const list = el('alarmDismissMethodList');
    if (list) {
      list.querySelectorAll('.alarm-method-card').forEach(function (card) {
        const mId = card.getAttribute('data-alarm-dismiss') || 'default';
        const active = mId === __alarmEditorDismiss;
        card.classList.toggle('is-active', active);
        card.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    updateAlarmEditorHadithUi();
    updateAlarmEditorMathUi();
  }

  function updateAlarmEditorSnoozeUi() {
    const row = el('alarmSnoozeRow');
    if (!row) return;
    row.querySelectorAll('.alarm-snooze-chip').forEach(function (chip) {
      const mins = parseInt(chip.getAttribute('data-alarm-snooze'), 10);
      const active = mins === __alarmEditorSnooze;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function createAlarmTimeWheelController(scroller, count, onChange) {
    const items = Array.prototype.slice.call(scroller.querySelectorAll('.alarm-wheel-item'));
    const total = items.length;
    const itemH = getAlarmWheelItemHeight();
    const middleCycle = Math.floor(ALARM_WHEEL_CYCLES / 2);
    let activeIdx = -1;
    let rafId = 0;
    let settleTimer = null;

    function decorateIndex(idx) {
      if (idx === activeIdx) return;
      if (activeIdx >= 0) {
        if (items[activeIdx]) items[activeIdx].classList.remove('is-selected');
        if (items[activeIdx - 1]) items[activeIdx - 1].classList.remove('is-near');
        if (items[activeIdx + 1]) items[activeIdx + 1].classList.remove('is-near');
      }
      activeIdx = idx;
      if (items[activeIdx]) items[activeIdx].classList.add('is-selected');
      if (items[activeIdx - 1]) items[activeIdx - 1].classList.add('is-near');
      if (items[activeIdx + 1]) items[activeIdx + 1].classList.add('is-near');
    }

    function readCurrentIndex() {
      const raw = Math.round(scroller.scrollTop / itemH);
      return Math.max(0, Math.min(total - 1, raw));
    }

    function syncFromScroll() {
      const idx = readCurrentIndex();
      decorateIndex(idx);
      const val = ((idx % count) + count) % count;
      if (typeof onChange === 'function') onChange(val);
      return val;
    }

    function recenterIfNeeded() {
      const idx = readCurrentIndex();
      const val = ((idx % count) + count) % count;
      const targetIdx = middleCycle * count + val;
      if (idx < middleCycle * count || idx >= (middleCycle + 1) * count) {
        scroller.scrollTop = targetIdx * itemH;
        decorateIndex(targetIdx);
      } else {
        decorateIndex(idx);
      }
      if (typeof onChange === 'function') onChange(val);
    }

    scroller.addEventListener('scroll', function () {
      if (!rafId) {
        rafId = window.requestAnimationFrame(function () {
          rafId = 0;
          syncFromScroll();
        });
      }
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(function () {
        settleTimer = null;
        recenterIfNeeded();
      }, 150);
    }, { passive: true });

    scroller.addEventListener('click', function (ev) {
      const itemEl = ev && ev.target && ev.target.closest ? ev.target.closest('.alarm-wheel-item') : null;
      if (!itemEl) return;
      const idx = parseInt(itemEl.getAttribute('data-wheel-idx'), 10);
      if (isNaN(idx)) return;
      try {
        scroller.scrollTo({ top: idx * itemH, behavior: 'smooth' });
      } catch (e) {
        scroller.scrollTop = idx * itemH;
        syncFromScroll();
      }
    });

    return {
      setValue: function (val) {
        if (settleTimer) {
          clearTimeout(settleTimer);
          settleTimer = null;
        }
        const norm = ((parseInt(val, 10) || 0) % count + count) % count;
        const targetIdx = middleCycle * count + norm;
        scroller.scrollTop = targetIdx * itemH;
        decorateIndex(targetIdx);
        if (typeof onChange === 'function') onChange(norm);
      },
      getValue: function () {
        return syncFromScroll();
      }
    };
  }

  function openAlarmEditorPage(alarmId) {
    ensureAlarmFabAndEditorDom();
    const page = el('alarmEditorPage');
    if (!page) return;
    stopAlertSoundPreview();
    stopAlarmRingtonePreview();

    const list = loadCustomAlarms();
    const existing = alarmId ? list.find(function (a) { return a.id === alarmId; }) : null;
    __editingAlarmId = existing ? existing.id : null;

    const titleEl = el('alarmEditorTitle');
    const labelInput = el('alarmLabelInput');
    const soundSel = el('alarmSoundSelect');
    const volSlider = el('alarmVolumeSlider');
    const volValEl = el('alarmVolumeValue');
    const vibBtn = el('alarmVibrateToggle');
    const delBtn = el('alarmEditorDeleteBtn');

    const A = getAlarmI18n();
    if (titleEl) titleEl.textContent = existing ? A.editTitle : A.newTitle;

    if (existing) {
      __alarmEditorHour = Math.max(0, Math.min(23, parseInt(existing.hour, 10) || 0));
      __alarmEditorMinute = Math.max(0, Math.min(59, parseInt(existing.minute, 10) || 0));
      if (labelInput) labelInput.value = getAlarmDisplayLabel(existing);
      __alarmEditorRingtone = findAlarmRingtone(existing.ringtoneId).id;
      __alarmEditorVolume = parseAlarmVolumePercent(existing.volume, 80);
      __alarmEditorDismiss = (existing.dismissMethod === 'hadith' || existing.dismissMethod === 'math') ? existing.dismissMethod : 'default';
      __alarmEditorHadithCount = normalizeAlarmHadithCount(existing.hadithCount);
      __alarmEditorMathDifficulty = (existing.mathDifficulty === 'easy' || existing.mathDifficulty === 'hard') ? existing.mathDifficulty : 'medium';
      const exCnt = parseInt(existing.mathCount, 10);
      __alarmEditorMathCount = isNaN(exCnt) ? 3 : Math.max(1, Math.min(5, exCnt));
      __alarmEditorSnooze = normalizeAlarmSnoozeMinutes(existing.snoozeMinutes);
      __alarmEditorDays = Array.isArray(existing.days) ? existing.days.slice() : [];
      if (vibBtn) vibBtn.setAttribute('aria-checked', existing.vibrate ? 'true' : 'false');
      if (delBtn) delBtn.classList.remove('hidden');
    } else {
      const now = new Date();
      __alarmEditorHour = (now.getHours() + 1) % 24;
      __alarmEditorMinute = 0;
      if (labelInput) labelInput.value = '';
      __alarmEditorRingtone = DEFAULT_ALARM_RINGTONE_ID;
      __alarmEditorVolume = 80;
      __alarmEditorDismiss = 'default';
      __alarmEditorHadithCount = 1;
      __alarmEditorMathDifficulty = 'medium';
      __alarmEditorMathCount = 3;
      __alarmEditorSnooze = 1;
      __alarmEditorDays = [0, 1, 2, 3, 4, 5, 6];
      if (vibBtn) vibBtn.setAttribute('aria-checked', 'false');
      if (delBtn) delBtn.classList.add('hidden');
    }

    if (soundSel) {
      soundSel.value = __alarmEditorRingtone;
      if (soundSel.value !== __alarmEditorRingtone) {
        __alarmEditorRingtone = DEFAULT_ALARM_RINGTONE_ID;
        soundSel.value = DEFAULT_ALARM_RINGTONE_ID;
        if (soundSel.selectedIndex < 0 && soundSel.options.length > 0) {
          soundSel.selectedIndex = 0;
        }
      }
    }
    if (volSlider) volSlider.value = String(__alarmEditorVolume);
    if (volValEl) volValEl.textContent = CURRENT_LANG === 'tr' ? ('%' + __alarmEditorVolume) : (__alarmEditorVolume + '%');

    updateAlarmEditorDaysUi();
    updateAlarmEditorDismissUi();
    updateAlarmEditorSnoozeUi();
    updateAlarmPreviewBtnUi();
    page.scrollTop = 0;
    page.classList.remove('hidden');
    syncAlarmFabVisibility();

    const targetH = __alarmEditorHour;
    const targetM = __alarmEditorMinute;
    if (__alarmHourWheelCtrl) __alarmHourWheelCtrl.setValue(targetH);
    if (__alarmMinuteWheelCtrl) __alarmMinuteWheelCtrl.setValue(targetM);
    window.requestAnimationFrame(function () {
      if (__alarmHourWheelCtrl) __alarmHourWheelCtrl.setValue(targetH);
      if (__alarmMinuteWheelCtrl) __alarmMinuteWheelCtrl.setValue(targetM);
    });
  }

  function closeAlarmEditorPage() {
    stopAlertSoundPreview();
    stopAlarmRingtonePreview();
    const page = el('alarmEditorPage');
    if (page) page.classList.add('hidden');
    __editingAlarmId = null;
    syncAlarmFabVisibility();
  }

  function startTestAlarmFromEditor() {
    const A = getAlarmI18n();
    const labelInput = el('alarmLabelInput');
    const soundSel = el('alarmSoundSelect');
    const volSlider = el('alarmVolumeSlider');
    const vibBtn = el('alarmVibrateToggle');

    const liveHour = __alarmHourWheelCtrl ? __alarmHourWheelCtrl.getValue() : __alarmEditorHour;
    const liveMinute = __alarmMinuteWheelCtrl ? __alarmMinuteWheelCtrl.getValue() : __alarmEditorMinute;
    const hour = Math.max(0, Math.min(23, parseInt(liveHour, 10) || 0));
    const minute = Math.max(0, Math.min(59, parseInt(liveMinute, 10) || 0));
    const label = String(labelInput ? labelInput.value : '').trim() || A.defaultLabel;
    const ringtoneId = findAlarmRingtone(soundSel ? soundSel.value : __alarmEditorRingtone).id;
    const volume = parseAlarmVolumePercent(volSlider ? volSlider.value : __alarmEditorVolume, 80);
    const dismissMethod = (__alarmEditorDismiss === 'hadith' || __alarmEditorDismiss === 'math') ? __alarmEditorDismiss : 'default';
    const hadithCount = normalizeAlarmHadithCount(__alarmEditorHadithCount);
    const mathDifficulty = (__alarmEditorMathDifficulty === 'easy' || __alarmEditorMathDifficulty === 'hard') ? __alarmEditorMathDifficulty : 'medium';
    const mathCount = Math.max(1, Math.min(5, parseInt(__alarmEditorMathCount, 10) || 3));
    const snoozeMinutes = normalizeAlarmSnoozeMinutes(__alarmEditorSnooze);
    const vibrate = Boolean(vibBtn && vibBtn.getAttribute('aria-checked') === 'true');

    stopAlarmRingtonePreview();
    stopAlertSoundPreview();
    ensureAlarmAudioUnlocked();

    const testPayload = {
      id: '__test_alarm__',
      _isTest: true,
      hour: hour,
      minute: minute,
      label: label,
      labelKey: '',
      days: __alarmEditorDays.slice(),
      dismissMethod: dismissMethod,
      hadithCount: hadithCount,
      mathDifficulty: mathDifficulty,
      mathCount: mathCount,
      ringtoneId: ringtoneId,
      volume: volume,
      snoozeMinutes: snoozeMinutes,
      vibrate: vibrate,
      enabled: false
    };

    startAlarmRinging(testPayload, { isSnoozed: false, isTest: true });
  }

  function submitAlarmEditorForm() {
    const A = getAlarmI18n();
    const labelInput = el('alarmLabelInput');
    const soundSel = el('alarmSoundSelect');
    const volSlider = el('alarmVolumeSlider');
    const vibBtn = el('alarmVibrateToggle');

    const liveHour = __alarmHourWheelCtrl ? __alarmHourWheelCtrl.getValue() : __alarmEditorHour;
    const liveMinute = __alarmMinuteWheelCtrl ? __alarmMinuteWheelCtrl.getValue() : __alarmEditorMinute;
    const hour = Math.max(0, Math.min(23, parseInt(liveHour, 10) || 0));
    const minute = Math.max(0, Math.min(59, parseInt(liveMinute, 10) || 0));
    const label = String(labelInput ? labelInput.value : '').trim() || A.defaultLabel;
    const ringtoneId = findAlarmRingtone(soundSel ? soundSel.value : __alarmEditorRingtone).id;
    const volume = parseAlarmVolumePercent(volSlider ? volSlider.value : __alarmEditorVolume, 80);
    const dismissMethod = (__alarmEditorDismiss === 'hadith' || __alarmEditorDismiss === 'math') ? __alarmEditorDismiss : 'default';
    const hadithCount = normalizeAlarmHadithCount(__alarmEditorHadithCount);
    const mathDifficulty = (__alarmEditorMathDifficulty === 'easy' || __alarmEditorMathDifficulty === 'hard') ? __alarmEditorMathDifficulty : 'medium';
    const mathCount = Math.max(1, Math.min(5, parseInt(__alarmEditorMathCount, 10) || 3));
    const snoozeMinutes = normalizeAlarmSnoozeMinutes(__alarmEditorSnooze);
    const vibrate = Boolean(vibBtn && vibBtn.getAttribute('aria-checked') === 'true');
    const days = __alarmEditorDays.slice().sort(function (a, b) { return a - b; });

    const list = loadCustomAlarms().slice();
    const prevAlarm = __editingAlarmId
      ? list.find(function (a) { return a.id === __editingAlarmId; })
      : null;
    const preservedLabelKey = (prevAlarm && prevAlarm.labelKey && label === getAlarmDisplayLabel(prevAlarm))
      ? prevAlarm.labelKey
      : '';
    const payload = {
      id: __editingAlarmId || ('alarm_' + Date.now() + '_' + Math.floor(Math.random() * 1000)),
      hour: hour,
      minute: minute,
      label: label,
      labelKey: preservedLabelKey,
      days: days,
      dismissMethod: dismissMethod,
      hadithCount: hadithCount,
      mathDifficulty: mathDifficulty,
      mathCount: mathCount,
      ringtoneId: ringtoneId,
      volume: volume,
      snoozeMinutes: snoozeMinutes,
      vibrate: vibrate,
      enabled: true
    };
    if (__editingAlarmId) {
      const idx = list.findIndex(function (a) { return a.id === __editingAlarmId; });
      if (idx !== -1) list[idx] = payload;
      else list.push(payload);
    } else {
      list.push(payload);
    }
    if (!prevAlarm || prevAlarm.hour !== payload.hour || prevAlarm.minute !== payload.minute) {
      delete __alarmLastFiredMinuteKeyById[payload.id];
    }
    clearPendingAlarmSnooze(payload.id);
    list.sort(function (a, b) { return (a.hour * 60 + a.minute) - (b.hour * 60 + b.minute); });
    saveCustomAlarms(list);
    closeAlarmEditorPage();
    renderAlarmTabList();
  }

  function loadPendingAlarmSnoozes() {
    try {
      let raw = localStorage.getItem(CUSTOM_ALARM_SNOOZE_KEY);
      if (!raw && isTrNativeAlarmBridgeActive() && typeof window.NamazAndroid.getCustomAlarmSnoozesJson === 'function') {
        const nativeRaw = String(window.NamazAndroid.getCustomAlarmSnoozesJson() || '').trim();
        if (nativeRaw && nativeRaw.charAt(0) === '[') raw = nativeRaw;
      }
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const nowMs = Date.now();
      return parsed.filter(function (item) {
        return item && item.alarmId && typeof item.triggerAtMs === 'number' && (nowMs - item.triggerAtMs) < 300000;
      });
    } catch (e) {
      return [];
    }
  }

  function savePendingAlarmSnoozes(list) {
    const clean = Array.isArray(list) ? list : [];
    try {
      localStorage.setItem(CUSTOM_ALARM_SNOOZE_KEY, JSON.stringify(clean));
    } catch (e) {}
    syncCustomAlarmSnoozesToNative(clean);
  }

  function clearPendingAlarmSnooze(alarmId) {
    if (!alarmId) return;
    const filtered = loadPendingAlarmSnoozes().filter(function (item) { return item.alarmId !== alarmId; });
    savePendingAlarmSnoozes(filtered);
  }

  function schedulePendingAlarmSnooze(alarmId, snoozeMinutes) {
    if (!alarmId || !snoozeMinutes || snoozeMinutes <= 0) return;
    const list = loadPendingAlarmSnoozes().filter(function (item) { return item.alarmId !== alarmId; });
    list.push({
      alarmId: alarmId,
      triggerAtMs: Date.now() + snoozeMinutes * 60000
    });
    savePendingAlarmSnoozes(list);
  }

  function ensureAlarmAudioUnlocked() {
    const AudioCtxCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtxCtor) return;
    try {
      if (!__alarmAudioCtx) {
        __alarmAudioCtx = new AudioCtxCtor();
        __alarmMasterGain = __alarmAudioCtx.createGain();
        __alarmMasterGain.connect(__alarmAudioCtx.destination);
        __alarmMasterGain.gain.setValueAtTime(0.0001, __alarmAudioCtx.currentTime);
      }
      if (__alarmAudioCtx.state === 'suspended' && typeof __alarmAudioCtx.resume === 'function') {
        __alarmAudioCtx.resume();
      }
    } catch (e) {}
  }

  function pauseWebAlarmRingingMediaOnly() {
    if (__alarmRingInterval) {
      clearInterval(__alarmRingInterval);
      __alarmRingInterval = null;
    }
    if (__alarmRingAudio) {
      try {
        __alarmRingAudio.pause();
        __alarmRingAudio.currentTime = 0;
      } catch (e) {}
      __alarmRingAudio = null;
    }
    if (__alarmVibrateInterval) {
      clearInterval(__alarmVibrateInterval);
      __alarmVibrateInterval = null;
    }
    if (__alarmWebVibrateStopTimer) {
      clearTimeout(__alarmWebVibrateStopTimer);
      __alarmWebVibrateStopTimer = null;
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(0); } catch (e) {}
    }
    if (__alarmMasterGain && __alarmAudioCtx) {
      try {
        __alarmMasterGain.gain.cancelScheduledValues(__alarmAudioCtx.currentTime);
        __alarmMasterGain.gain.setValueAtTime(0.0001, __alarmAudioCtx.currentTime);
      } catch (e) {}
    }
  }

  function startWebAlarmRingingMediaOnly(alarm) {
    pauseWebAlarmRingingMediaOnly();
    if (!alarm || !__activeRingingAlarm) return;
    const ringtone = findAlarmRingtone(alarm.ringtoneId);
    const volPercent = parseAlarmVolumePercent(alarm.volume, 80);
    const AudioCtxCtor = window.AudioContext || window.webkitAudioContext;

    if (ringtone.mode === 'asset' && ringtone.assetPath && volPercent > 0) {
      try {
        const audio = new Audio(ASSET_BASE + ringtone.assetPath);
        audio.loop = true;
        audio.volume = Math.max(0.08, Math.min(1, volPercent / 100));
        __alarmRingAudio = audio;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {});
        }
      } catch (e) {}
    } else if (AudioCtxCtor && volPercent > 0) {
      try {
        if (!__alarmAudioCtx) {
          __alarmAudioCtx = new AudioCtxCtor();
          __alarmMasterGain = __alarmAudioCtx.createGain();
          __alarmMasterGain.connect(__alarmAudioCtx.destination);
        }
        if (__alarmAudioCtx.state === 'suspended' && typeof __alarmAudioCtx.resume === 'function') {
          __alarmAudioCtx.resume();
        }
        const vol = Math.max(0.08, Math.min(1, volPercent / 100));
        const ringMult = ringtone.loud ? 0.96 : 0.65;
        __alarmMasterGain.gain.cancelScheduledValues(__alarmAudioCtx.currentTime);
        __alarmMasterGain.gain.setValueAtTime(vol * ringMult, __alarmAudioCtx.currentTime);

        scheduleAlarmRingtoneCycle(ringtone);
        const cycleMs = ringtone.cycleMs || 2000;
        __alarmRingInterval = setInterval(function () {
          if (!__activeRingingAlarm) {
            pauseWebAlarmRingingMediaOnly();
            return;
          }
          if (__alarmAudioCtx && __alarmAudioCtx.state === 'suspended' && typeof __alarmAudioCtx.resume === 'function') {
            try { __alarmAudioCtx.resume(); } catch (e) {}
          }
          scheduleAlarmRingtoneCycle(ringtone);
        }, cycleMs);
      } catch (e) {}
    }

    if (alarm.vibrate && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([500, 350, 500, 650]);
        __alarmVibrateInterval = setInterval(function () {
          if (!__activeRingingAlarm) {
            if (__alarmVibrateInterval) {
              clearInterval(__alarmVibrateInterval);
              __alarmVibrateInterval = null;
            }
            try { navigator.vibrate(0); } catch (e) {}
            return;
          }
          try { navigator.vibrate([500, 350, 500, 650]); } catch (e) {}
        }, 2200);
        __alarmWebVibrateStopTimer = setTimeout(function () {
          __alarmWebVibrateStopTimer = null;
          if (__alarmVibrateInterval) {
            clearInterval(__alarmVibrateInterval);
            __alarmVibrateInterval = null;
          }
          try { navigator.vibrate(0); } catch (e) {}
        }, ALARM_VIBRATION_MAX_MS);
      } catch (e) {}
    }
  }

  function startAlarmRingingMedia(alarm, opts) {
    stopAlarmRingingMedia({ keepNative: Boolean(opts && opts.fromNative) });
    stopAlarmRingtonePreview();
    stopAlertSoundPreview();
    try { pausePlayback(); } catch (e) {}
    __alarmUsingNativeMedia = Boolean(opts && opts.fromNative);

    if (
      alarm &&
      alarm._isTest &&
      isTrNativeAlarmBridgeActive() &&
      typeof window.NamazAndroid.startNativeCustomAlarmTestRinging === 'function'
    ) {
      try {
        const startedTestNative = window.NamazAndroid.startNativeCustomAlarmTestRinging(
          String(alarm.ringtoneId || 'ring_seher'),
          parseAlarmVolumePercent(alarm.volume, 80),
          Boolean(alarm.vibrate),
          String(alarm.label || 'Alarm'),
          Number(alarm.hour || 0),
          Number(alarm.minute || 0)
        );
        if (startedTestNative) {
          __alarmUsingNativeMedia = true;
          notifyNativePlaybackState(true);
          return;
        }
      } catch (e) {}
    }

    if (
      alarm &&
      !alarm._isTest &&
      isTrNativeAlarmBridgeActive() &&
      typeof window.NamazAndroid.startNativeCustomAlarmRinging === 'function'
    ) {
      try {
        syncCustomAlarmsToNative(loadCustomAlarms());
        const startedNative = window.NamazAndroid.startNativeCustomAlarmRinging(
          String(alarm.id),
          Boolean(opts && opts.isSnoozed)
        );
        if (startedNative) {
          __alarmUsingNativeMedia = true;
          notifyNativePlaybackState(true);
          return;
        }
      } catch (e) {}
    }

    startWebAlarmRingingMediaOnly(alarm);
    notifyNativePlaybackState(true);
  }

  function ensureAlarmInfoModalDom() {
    let modal = el('alarmInfoModal');
    if (modal) return modal;

    const E = getAlarmExtI18n();
    modal = document.createElement('div');
    modal.id = 'alarmInfoModal';
    modal.className = 'alarm-info-modal hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'alarmInfoModalTitle');
    modal.innerHTML =
      '<div class="alarm-info-modal-card">' +
        '<div class="alarm-info-modal-head">' +
          '<div class="alarm-info-modal-head-icon" aria-hidden="true">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<line x1="12" y1="16" x2="12" y2="12"/>' +
              '<line x1="12" y1="8" x2="12.01" y2="8"/>' +
            '</svg>' +
          '</div>' +
          '<h3 id="alarmInfoModalTitle" class="alarm-info-modal-title">' + escapeHtml(E.infoTitle) + '</h3>' +
        '</div>' +
        '<ul class="alarm-info-modal-list">' +
          '<li class="alarm-info-modal-item">' +
            '<span class="alarm-info-bullet" aria-hidden="true"></span>' +
            '<span><strong>' + escapeHtml(E.infoStrongWakeTitle) + '</strong> ' + escapeHtml(E.infoStrongWakeBody) + '</span>' +
          '</li>' +
          '<li class="alarm-info-modal-item">' +
            '<span class="alarm-info-bullet" aria-hidden="true"></span>' +
            '<span><strong>' + escapeHtml(E.infoAutoStopTitle) + '</strong> ' + escapeHtml(E.infoAutoStopBody) + '</span>' +
          '</li>' +
          '<li class="alarm-info-modal-item">' +
            '<span class="alarm-info-bullet" aria-hidden="true"></span>' +
            '<span><strong>' + escapeHtml(E.infoEmergencyTitle) + '</strong> ' + escapeHtml(E.infoEmergencyBody) + '</span>' +
          '</li>' +
        '</ul>' +
        '<button id="alarmInfoModalCloseBtn" type="button" class="btn-primary alarm-info-modal-ok-btn">' + escapeHtml(E.infoOkBtn) + '</button>' +
      '</div>';

    document.body.appendChild(modal);
    modal.addEventListener('click', function (ev) {
      if (ev && ev.target === modal) {
        closeAlarmInfoModal();
      }
    });
    const okBtn = el('alarmInfoModalCloseBtn');
    if (okBtn) okBtn.addEventListener('click', closeAlarmInfoModal);
    return modal;
  }

  function openAlarmInfoModal() {
    const modal = ensureAlarmInfoModalDom();
    if (modal) modal.classList.remove('hidden');
  }

  function closeAlarmInfoModal() {
    const modal = el('alarmInfoModal');
    if (modal) modal.classList.add('hidden');
  }

  function showAlarmActionToast(message, variant) {
    if (!message) return;
    let toast = el('alarmActionToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'alarmActionToast';
      toast.className = 'alarm-action-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.addEventListener('click', function () {
        toast.classList.remove('is-visible');
        if (__alarmActionToastTimer) {
          clearTimeout(__alarmActionToastTimer);
          __alarmActionToastTimer = null;
        }
      });
      document.body.appendChild(toast);
    }
    toast.classList.toggle('is-delete', variant === 'delete');
    const iconSvg = variant === 'delete'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    toast.innerHTML = iconSvg + '<span>' + escapeHtml(message) + '</span>';
    if (__alarmActionToastTimer) {
      clearTimeout(__alarmActionToastTimer);
      __alarmActionToastTimer = null;
    }
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    __alarmActionToastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
      __alarmActionToastTimer = null;
    }, 2400);
  }

  function duplicateCustomAlarmById(alarmId) {
    if (!alarmId) return;
    const E = getAlarmExtI18n();
    const list = loadCustomAlarms().slice();
    const srcIdx = list.findIndex(function (a) { return a.id === alarmId; });
    if (srcIdx === -1) return;
    const src = list[srcIdx];
    const clone = {
      id: 'alarm_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
      hour: src.hour,
      minute: src.minute,
      label: src.label,
      labelKey: src.labelKey || '',
      days: Array.isArray(src.days) ? src.days.slice() : [],
      dismissMethod: src.dismissMethod,
      hadithCount: normalizeAlarmHadithCount(src.hadithCount),
      mathDifficulty: src.mathDifficulty,
      mathCount: src.mathCount,
      ringtoneId: src.ringtoneId,
      volume: src.volume,
      snoozeMinutes: normalizeAlarmSnoozeMinutes(src.snoozeMinutes),
      vibrate: Boolean(src.vibrate),
      enabled: Boolean(src.enabled)
    };
    list.splice(srcIdx + 1, 0, clone);
    list.sort(function (a, b) { return (a.hour * 60 + a.minute) - (b.hour * 60 + b.minute); });
    saveCustomAlarms(list);
    renderAlarmTabList();
    showAlarmActionToast(E.copiedToast, 'copy');
  }

  function deleteCustomAlarmById(alarmId) {
    if (!alarmId) return;
    const E = getAlarmExtI18n();
    const next = loadCustomAlarms().filter(function (a) { return a.id !== alarmId; });
    saveCustomAlarms(next);
    clearPendingAlarmSnooze(alarmId);
    delete __alarmLastFiredMinuteKeyById[alarmId];
    renderAlarmTabList();
    showAlarmActionToast(E.deletedToast, 'delete');
  }

  function ensureAlarmQuickActionModalDom() {
    let modal = el('alarmQuickActionModal');
    if (modal) return modal;

    const A = getAlarmI18n();
    const E = getAlarmExtI18n();
    modal = document.createElement('div');
    modal.id = 'alarmQuickActionModal';
    modal.className = 'alarm-quick-modal hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'alarmQuickActionTime');
    modal.innerHTML =
      '<div class="alarm-quick-sheet">' +
        '<div class="alarm-quick-handle" aria-hidden="true"></div>' +
        '<div class="alarm-quick-head">' +
          '<div id="alarmQuickActionTime" class="alarm-quick-time" dir="ltr">00:00</div>' +
          '<div id="alarmQuickActionMeta" class="alarm-quick-meta"></div>' +
        '</div>' +
        '<div class="alarm-quick-actions">' +
          '<button id="alarmQuickCopyBtn" type="button" class="alarm-quick-btn alarm-quick-copy-btn">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>' +
              '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>' +
            '</svg>' +
            '<span>' + escapeHtml(E.copyBtn) + '</span>' +
          '</button>' +
          '<button id="alarmQuickDeleteBtn" type="button" class="alarm-quick-btn alarm-quick-delete-btn">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<polyline points="3 6 5 6 21 6"/>' +
              '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>' +
              '<path d="M10 11v6"/>' +
              '<path d="M14 11v6"/>' +
              '<path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>' +
            '</svg>' +
            '<span>' + escapeHtml(E.deleteShortBtn) + '</span>' +
          '</button>' +
        '</div>' +
        '<button id="alarmQuickCancelBtn" type="button" class="btn-secondary alarm-quick-cancel-btn">' + escapeHtml(A.cancel) + '</button>' +
      '</div>';

    document.body.appendChild(modal);
    modal.addEventListener('click', function (ev) {
      if (ev && ev.target === modal) {
        closeAlarmQuickActionModal();
      }
    });
    const copyBtn = el('alarmQuickCopyBtn');
    const delBtn = el('alarmQuickDeleteBtn');
    const cancelBtn = el('alarmQuickCancelBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const targetId = __alarmQuickActionTargetId;
        closeAlarmQuickActionModal();
        if (targetId) duplicateCustomAlarmById(targetId);
      });
    }
    if (delBtn) {
      delBtn.addEventListener('click', function () {
        const targetId = __alarmQuickActionTargetId;
        closeAlarmQuickActionModal();
        if (targetId) deleteCustomAlarmById(targetId);
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener('click', closeAlarmQuickActionModal);
    }
    return modal;
  }

  function openAlarmQuickActionModal(alarmId) {
    if (!alarmId) return;
    const alarm = loadCustomAlarms().find(function (a) { return a.id === alarmId; });
    if (!alarm) return;
    const modal = ensureAlarmQuickActionModalDom();
    if (!modal) return;
    __alarmQuickActionTargetId = alarm.id;
    const timeEl = el('alarmQuickActionTime');
    const metaEl = el('alarmQuickActionMeta');
    if (timeEl) timeEl.textContent = formatAlarmTimeHm(alarm.hour, alarm.minute);
    if (metaEl) {
      const lbl = getAlarmDisplayLabel(alarm);
      const rep = formatAlarmRepeatSummary(alarm.days);
      metaEl.textContent = lbl + (rep ? (' · ' + rep) : '');
    }
    modal.classList.remove('hidden');
  }

  function closeAlarmQuickActionModal() {
    __alarmQuickActionTargetId = null;
    const modal = el('alarmQuickActionModal');
    if (modal) modal.classList.add('hidden');
  }

  function resetAlarmEmergencyHold() {
    if (__alarmEmergencyHoldRaf) {
      try { window.cancelAnimationFrame(__alarmEmergencyHoldRaf); } catch (e) {}
      __alarmEmergencyHoldRaf = 0;
    }
    __alarmEmergencyHoldStart = 0;
    if (__alarmEmergencyHintTimer) {
      clearTimeout(__alarmEmergencyHintTimer);
      __alarmEmergencyHintTimer = null;
    }
    const btn = el('alarmEmergencyHoldBtn');
    const fill = el('alarmEmergencyFill');
    const txt = el('alarmEmergencyText');
    const E = getAlarmExtI18n();
    if (btn) btn.classList.remove('is-holding', 'is-hint');
    if (fill) fill.style.width = '0%';
    if (txt) txt.textContent = E.emergencyBtn;
  }

  function stopAlarmRingingMedia(opts) {
    if (__alarmAutoTimeoutTimer) {
      clearTimeout(__alarmAutoTimeoutTimer);
      __alarmAutoTimeoutTimer = null;
    }
    pauseWebAlarmRingingMediaOnly();
    if (!(opts && opts.keepNative)) {
      __alarmUsingNativeMedia = false;
      if (window.NamazAndroid && typeof window.NamazAndroid.stopNativeCustomAlarmRinging === 'function') {
        try { window.NamazAndroid.stopNativeCustomAlarmRinging(); } catch (e) {}
      }
    }
    notifyNativePlaybackState(false);
  }

  function normalizeHadithTypedChar(ch, expected) {
    if (ch === '\u2019' || ch === '\u2018' || ch === '\u02bc' || ch === '\u02bb') {
      if (expected === "'" || expected === '\u2019' || expected === '\u02bb') return expected;
      return "'";
    }
    if (ch === "'" && (expected === '\u2019' || expected === '\u02bb')) return expected;
    if (expected === '\u060c' && ch === ',') return '\u060c';
    if (expected === '\u061b' && ch === ';') return '\u061b';
    if (expected === '\u3002' && ch === '.') return '\u3002';
    if (expected === '\uff0c' && ch === ',') return '\uff0c';
    if (expected === '\uff1b' && ch === ';') return '\uff1b';
    if (expected === '\u3001' && ch === ',') return '\u3001';
    if (expected === '\u0964' && ch === '.') return '\u0964';
    if (expected === '\u06d4' && ch === '.') return '\u06d4';
    return ch;
  }

  function normalizeMathDigitsInput(str) {
    return String(str || '')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
      .replace(/[^0-9]/g, '');
  }

  function pickRandomAlarmHadith() {
    const A = getAlarmI18n();
    const list = (A.hadiths && A.hadiths.length) ? A.hadiths : ALARM_I18N.en.hadiths;
    const idx = Math.floor(Math.random() * list.length);
    return list[idx] || list[0];
  }

  function pickRandomAlarmHadiths(count) {
    const A = getAlarmI18n();
    const source = (A.hadiths && A.hadiths.length) ? A.hadiths.slice() : ALARM_I18N.en.hadiths.slice();
    const want = normalizeAlarmHadithCount(count);
    for (let i = source.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = source[i];
      source[i] = source[j];
      source[j] = tmp;
    }
    const picked = source.slice(0, Math.min(want, source.length));
    while (picked.length < want && source.length > 0) {
      picked.push(source[picked.length % source.length]);
    }
    return picked;
  }

  function ensureAlarmRingingDom() {
    if (!isAlarmTabEnabled()) return null;
    let overlay = el('alarmRingingOverlay');
    if (overlay) return overlay;

    const A = getAlarmI18n();
    const E = getAlarmExtI18n();
    overlay = document.createElement('div');
    overlay.id = 'alarmRingingOverlay';
    overlay.className = 'alarm-ring-overlay hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', A.ringingAria);

    overlay.innerHTML =
      '<div class="alarm-ring-shell">' +
        '<div class="alarm-emergency-bar">' +
          '<button id="alarmEmergencyHoldBtn" type="button" class="alarm-emergency-hold-btn" aria-label="' + escapeHtml(E.emergencyAria) + '">' +
            '<span id="alarmEmergencyFill" class="alarm-emergency-fill" aria-hidden="true"></span>' +
            '<span id="alarmEmergencyText" class="alarm-emergency-text">' + escapeHtml(E.emergencyBtn) + '</span>' +
          '</button>' +
        '</div>' +
        '<div id="alarmRingMainStage" class="alarm-ring-main-stage">' +
          '<div class="alarm-ring-bell-wrap" aria-hidden="true">' +
            '<div class="alarm-ring-bell-pulse"></div>' +
            '<div class="alarm-ring-bell-circle">' +
              '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                '<circle cx="12" cy="13" r="8"/>' +
                '<polyline points="12 9 12 13 15 15"/>' +
                '<path d="M5 3 2 6"/>' +
                '<path d="m22 6-3-3"/>' +
              '</svg>' +
            '</div>' +
          '</div>' +
          '<div id="alarmRingTimeText" class="alarm-ring-time" dir="ltr">05:15</div>' +
          '<div id="alarmRingLabelText" class="alarm-ring-label">' + escapeHtml(A.defaultLabel) + '</div>' +
          '<div id="alarmRingSubBadge" class="alarm-ring-subbadge hidden"></div>' +
          '<div class="alarm-ring-actions">' +
            '<button id="alarmRingSnoozeBtn" type="button" class="btn-secondary alarm-ring-snooze-btn hidden">' + escapeHtml(A.snoozeLabel) + '</button>' +
            '<button id="alarmRingDismissBtn" type="button" class="btn-primary alarm-ring-dismiss-btn">' + escapeHtml(A.dismissBtn) + '</button>' +
          '</div>' +
        '</div>' +

        '<div id="alarmRingHadithStage" class="alarm-ring-hadith-stage hidden">' +
          '<div class="alarm-hadith-topbar">' +
            '<div class="alarm-hadith-topmeta">' +
              '<span id="alarmHadithTimeChip" class="alarm-hadith-time-chip" dir="ltr">05:15</span>' +
              '<span id="alarmHadithAlarmName" class="alarm-hadith-alarm-name">' + escapeHtml(A.defaultLabel) + '</span>' +
            '</div>' +
            '<button id="alarmHadithSnoozeBtn" type="button" class="btn-secondary alarm-hadith-snooze-pill hidden">' + escapeHtml(A.snoozeLabel) + '</button>' +
          '</div>' +

          '<div class="info-box alarm-hadith-card">' +
            '<div id="alarmHadithStepProgress" class="alarm-math-progress hidden" dir="ltr"></div>' +
            '<div class="alarm-hadith-card-head">' +
              '<div class="alarm-hadith-prefix">' + escapeHtml(A.hadithPrefix) + '</div>' +
              '<button id="alarmHadithZoomBtn" type="button" class="alarm-hadith-zoom-btn" aria-label="' + escapeHtml(E.hadithZoomAria) + '">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                  '<circle cx="11" cy="11" r="7"/>' +
                  '<line x1="21" y1="21" x2="16.65" y2="16.65"/>' +
                  '<line x1="11" y1="8" x2="11" y2="14"/>' +
                  '<line x1="8" y1="11" x2="14" y2="11"/>' +
                '</svg>' +
                '<span id="alarmHadithZoomLabel">1x</span>' +
              '</button>' +
            '</div>' +
            '<div id="alarmHadithLiveBox" class="alarm-hadith-live-box is-zoom-0" aria-live="polite"></div>' +
          '</div>' +

          '<div class="alarm-hadith-input-wrap">' +
            '<div id="alarmHadithStatusMsg" class="alarm-hadith-status">' + escapeHtml(A.hadithPrompt) + '</div>' +
            '<textarea id="alarmHadithTextarea" class="alarm-hadith-textarea" rows="3" placeholder="' + escapeHtml(A.hadithPlaceholder) + '" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false"></textarea>' +
          '</div>' +

          '<button id="alarmHadithCompleteBtn" type="button" class="btn-primary alarm-hadith-complete-btn" disabled>' + escapeHtml(A.hadithCompleteBtn) + '</button>' +
        '</div>' +

        '<div id="alarmRingMathStage" class="alarm-ring-math-stage hidden">' +
          '<div class="alarm-hadith-topbar">' +
            '<div class="alarm-hadith-topmeta">' +
              '<span id="alarmMathTimeChip" class="alarm-hadith-time-chip" dir="ltr">05:15</span>' +
              '<span id="alarmMathAlarmName" class="alarm-hadith-alarm-name">' + escapeHtml(A.defaultLabel) + '</span>' +
            '</div>' +
            '<button id="alarmMathSnoozeBtn" type="button" class="btn-secondary alarm-hadith-snooze-pill hidden">' + escapeHtml(A.snoozeLabel) + '</button>' +
          '</div>' +

          '<div class="info-box alarm-math-card">' +
            '<div id="alarmMathProgress" class="alarm-math-progress"></div>' +
            '<div id="alarmMathQuestion" class="alarm-math-question" dir="ltr">12 + 7 = ?</div>' +
          '</div>' +

          '<div class="alarm-math-input-wrap">' +
            '<div id="alarmMathFeedback" class="alarm-math-feedback" aria-live="polite"></div>' +
            '<input id="alarmMathInput" class="alarm-math-input is-keypad-display" dir="ltr" type="text" inputmode="none" readonly maxlength="6" placeholder="' + escapeHtml(A.mathPlaceholder) + '" autocomplete="off" />' +
          '</div>' +

          '<div id="alarmMathKeypad" class="alarm-math-keypad" dir="ltr" role="group" aria-label="' + escapeHtml(E.keypadAria) + '">' +
            '<button type="button" class="alarm-math-key" data-mkey="1">1</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="2">2</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="3">3</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="4">4</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="5">5</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="6">6</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="7">7</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="8">8</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="9">9</button>' +
            '<button type="button" class="alarm-math-key is-action" data-mkey="back" aria-label="' + escapeHtml(E.keypadBackAria) + '">&#9003;</button>' +
            '<button type="button" class="alarm-math-key" data-mkey="0">0</button>' +
            '<button type="button" class="alarm-math-key is-submit" data-mkey="submit" aria-label="' + escapeHtml(E.keypadSubmit) + '">' + escapeHtml(E.keypadSubmit) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (ev) {
      if (ev && ev.target === overlay) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    });

    const snoozeBtn = el('alarmRingSnoozeBtn');
    const hadithSnoozeBtn = el('alarmHadithSnoozeBtn');
    const mathSnoozeBtn = el('alarmMathSnoozeBtn');
    const dismissBtn = el('alarmRingDismissBtn');
    const emergencyBtn = el('alarmEmergencyHoldBtn');
    const textarea = el('alarmHadithTextarea');
    const completeBtn = el('alarmHadithCompleteBtn');
    const mathInput = el('alarmMathInput');
    const mathSubmitBtn = el('alarmMathSubmitBtn');

    if (emergencyBtn) {
      const startHold = function (ev) {
        if (!__activeRingingAlarm) return;
        if (ev && ev.button && ev.button !== 0) return;
        try { ev.preventDefault(); } catch (e) {}
        resetAlarmEmergencyHold();
        __alarmEmergencyHoldStart = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        emergencyBtn.classList.add('is-holding');
        const fillEl = el('alarmEmergencyFill');
        const textEl = el('alarmEmergencyText');
        const step = function () {
          if (!__alarmEmergencyHoldStart || !__activeRingingAlarm) {
            resetAlarmEmergencyHold();
            return;
          }
          const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
          const elapsed = nowTs - __alarmEmergencyHoldStart;
          const pct = Math.min(100, (elapsed / ALARM_EMERGENCY_HOLD_MS) * 100);
          const remSec = Math.max(1, Math.ceil((ALARM_EMERGENCY_HOLD_MS - elapsed) / 1000));
          if (fillEl) fillEl.style.width = pct.toFixed(2) + '%';
          if (textEl) textEl.textContent = E.emergencyHoldTpl.replace('{sec}', String(remSec));
          if (elapsed >= ALARM_EMERGENCY_HOLD_MS) {
            resetAlarmEmergencyHold();
            finishDismissAlarm();
            return;
          }
          __alarmEmergencyHoldRaf = window.requestAnimationFrame(step);
        };
        __alarmEmergencyHoldRaf = window.requestAnimationFrame(step);
      };
      const cancelHold = function (showShortHint) {
        if (!__alarmEmergencyHoldStart) return;
        const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        const heldMs = nowTs - __alarmEmergencyHoldStart;
        resetAlarmEmergencyHold();
        if (showShortHint && heldMs < 700 && __activeRingingAlarm) {
          const textEl = el('alarmEmergencyText');
          emergencyBtn.classList.add('is-hint');
          if (textEl) textEl.textContent = E.emergencyHint;
          __alarmEmergencyHintTimer = setTimeout(function () {
            __alarmEmergencyHintTimer = null;
            emergencyBtn.classList.remove('is-hint');
            if (textEl) textEl.textContent = E.emergencyBtn;
          }, 1600);
        }
      };
      emergencyBtn.addEventListener('pointerdown', startHold);
      emergencyBtn.addEventListener('pointerup', function () { cancelHold(true); });
      emergencyBtn.addEventListener('pointercancel', function () { cancelHold(false); });
      emergencyBtn.addEventListener('pointerleave', function () { cancelHold(false); });
      emergencyBtn.addEventListener('touchend', function () { cancelHold(true); }, { passive: true });
      emergencyBtn.addEventListener('touchcancel', function () { cancelHold(false); }, { passive: true });
      emergencyBtn.addEventListener('mouseleave', function () { cancelHold(false); });
      emergencyBtn.addEventListener('contextmenu', function (ev) {
        try { ev.preventDefault(); } catch (e) {}
      });
      emergencyBtn.addEventListener('click', function (ev) {
        try { ev.preventDefault(); } catch (e) {}
      });
    }

    if (snoozeBtn) snoozeBtn.addEventListener('click', snoozeActiveAlarm);
    if (hadithSnoozeBtn) hadithSnoozeBtn.addEventListener('click', snoozeActiveAlarm);
    if (mathSnoozeBtn) mathSnoozeBtn.addEventListener('click', snoozeActiveAlarm);
    if (dismissBtn) {
      dismissBtn.addEventListener('click', function () {
        if (!__activeRingingAlarm) return;
        if (__activeRingingAlarm.dismissMethod === 'hadith') {
          openAlarmHadithChallengeStage();
        } else if (__activeRingingAlarm.dismissMethod === 'math') {
          openAlarmMathChallengeStage();
        } else {
          finishDismissAlarm();
        }
      });
    }
    if (textarea) {
      textarea.addEventListener('input', updateAlarmHadithLiveFeedback);
      textarea.addEventListener('paste', function (ev) {
        try { ev.preventDefault(); } catch (e) {}
      });
      textarea.addEventListener('keydown', function (ev) {
        if (ev && ev.key === 'Enter') {
          ev.preventDefault();
          const btn = el('alarmHadithCompleteBtn');
          if (btn && !btn.disabled) {
            advanceOrFinishAlarmHadithStep();
          }
        }
      });
    }
    if (completeBtn) {
      completeBtn.addEventListener('click', function () {
        if (completeBtn.disabled) return;
        advanceOrFinishAlarmHadithStep();
      });
    }
    const hadithZoomBtn = el('alarmHadithZoomBtn');
    if (hadithZoomBtn) {
      hadithZoomBtn.addEventListener('click', function () {
        __alarmHadithZoomLevel = (__alarmHadithZoomLevel + 1) % 3;
        try { localStorage.setItem(ALARM_HADITH_ZOOM_KEY, String(__alarmHadithZoomLevel)); } catch (e) {}
        applyAlarmHadithZoomUi();
      });
    }
    applyAlarmHadithZoomUi();
    if (mathInput) {
      mathInput.addEventListener('input', function () {
        const cleaned = normalizeMathDigitsInput(mathInput.value);
        if (cleaned !== mathInput.value) mathInput.value = cleaned;
        if (cleaned.length > 0) {
          mathInput.classList.remove('is-error');
          const fb = el('alarmMathFeedback');
          if (fb) fb.textContent = '';
        }
      });
      mathInput.addEventListener('keydown', function (ev) {
        if (ev && ev.key === 'Enter') {
          ev.preventDefault();
          checkAlarmMathAnswer();
        }
      });
    }
    if (mathSubmitBtn) {
      mathSubmitBtn.addEventListener('click', checkAlarmMathAnswer);
    }
    const mathKeypad = el('alarmMathKeypad');
    if (mathKeypad && mathInput) {
      mathKeypad.addEventListener('click', function (ev) {
        const keyBtn = ev && ev.target && ev.target.closest ? ev.target.closest('.alarm-math-key') : null;
        if (!keyBtn) return;
        const mkey = keyBtn.getAttribute('data-mkey') || '';
        if (mkey === 'submit') {
          checkAlarmMathAnswer();
          return;
        }
        if (mkey === 'back') {
          mathInput.value = String(mathInput.value || '').slice(0, -1);
          mathInput.classList.remove('is-error');
          const fb = el('alarmMathFeedback');
          if (fb) fb.textContent = '';
          return;
        }
        if (/^[0-9]$/.test(mkey)) {
          const cur = String(mathInput.value || '');
          if (cur.length < 6) {
            mathInput.value = cur + mkey;
            mathInput.classList.remove('is-error');
            const fb = el('alarmMathFeedback');
            if (fb) fb.textContent = '';
          }
        }
      });
    }

    return overlay;
  }

  function showAlarmRingMainStage() {
    const mainStage = el('alarmRingMainStage');
    const hadithStage = el('alarmRingHadithStage');
    const mathStage = el('alarmRingMathStage');
    if (mainStage) mainStage.classList.remove('hidden');
    if (hadithStage) hadithStage.classList.add('hidden');
    if (mathStage) mathStage.classList.add('hidden');
  }

  function applyAlarmHadithZoomUi() {
    const liveBox = el('alarmHadithLiveBox');
    const zoomLabel = el('alarmHadithZoomLabel');
    const zoomBtn = el('alarmHadithZoomBtn');
    const lvl = (__alarmHadithZoomLevel === 1 || __alarmHadithZoomLevel === 2) ? __alarmHadithZoomLevel : 0;
    if (liveBox) {
      liveBox.classList.remove('is-zoom-0', 'is-zoom-1', 'is-zoom-2');
      liveBox.classList.add('is-zoom-' + lvl);
    }
    if (zoomLabel) {
      zoomLabel.textContent = ALARM_HADITH_ZOOM_LABELS[lvl] || '1x';
    }
    if (zoomBtn) {
      const E = getAlarmExtI18n();
      zoomBtn.classList.toggle('is-zoomed', lvl > 0);
      zoomBtn.setAttribute('aria-label', E.hadithZoomSizePrefix + ' ' + (ALARM_HADITH_ZOOM_LABELS[lvl] || '1x'));
    }
  }

  function alarmMathRandInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateSingleAlarmMathProblem(difficulty) {
    if (difficulty === 'easy') {
      if (Math.random() < 0.5) {
        const a = alarmMathRandInt(4, 19);
        const b = alarmMathRandInt(2, 9);
        return { text: a + ' + ' + b, answer: a + b };
      }
      const a = alarmMathRandInt(8, 20);
      const b = alarmMathRandInt(2, Math.min(9, a - 1));
      return { text: a + ' - ' + b, answer: a - b };
    }
    if (difficulty === 'hard') {
      const a = alarmMathRandInt(10, 99);
      const b = alarmMathRandInt(10, 99);
      const c = alarmMathRandInt(10, 99);
      return { text: a + ' + ' + b + ' + ' + c, answer: a + b + c };
    }
    if (Math.random() < 0.5) {
      const a = alarmMathRandInt(12, 59);
      const b = alarmMathRandInt(11, 39);
      return { text: a + ' + ' + b, answer: a + b };
    }
    const a = alarmMathRandInt(25, 89);
    const b = alarmMathRandInt(11, a - 5);
    return { text: a + ' - ' + b, answer: a - b };
  }

  function generateAlarmMathProblems(difficulty, count) {
    const safeCount = Math.max(1, Math.min(5, parseInt(count, 10) || 3));
    const safeDiff = (difficulty === 'easy' || difficulty === 'hard') ? difficulty : 'medium';
    const out = [];
    let lastText = '';
    for (let i = 0; i < safeCount; i += 1) {
      let p = generateSingleAlarmMathProblem(safeDiff);
      for (let tries = 0; tries < 5 && p.text === lastText; tries += 1) {
        p = generateSingleAlarmMathProblem(safeDiff);
      }
      lastText = p.text;
      out.push(p);
    }
    return out;
  }

  function renderCurrentAlarmMathProblem() {
    const A = getAlarmI18n();
    const progEl = el('alarmMathProgress');
    const qEl = el('alarmMathQuestion');
    const inputEl = el('alarmMathInput');
    const fbEl = el('alarmMathFeedback');
    const total = __activeMathProblems.length || 1;
    const current = __activeMathProblems[__activeMathIndex];
    if (!current) return;

    if (progEl) {
      progEl.textContent = A.mathProgressTpl
        .replace('{cur}', String(__activeMathIndex + 1))
        .replace('{total}', String(total));
    }
    if (qEl) qEl.textContent = current.text + ' = ?';
    if (fbEl) fbEl.textContent = '';
    if (inputEl) {
      inputEl.value = '';
      inputEl.classList.remove('is-error');
      try { inputEl.blur(); } catch (e) {}
    }
  }

  function openAlarmMathChallengeStage() {
    const mainStage = el('alarmRingMainStage');
    const hadithStage = el('alarmRingHadithStage');
    const mathStage = el('alarmRingMathStage');
    const timeChip = el('alarmMathTimeChip');
    const alarmName = el('alarmMathAlarmName');
    const mathSnoozeBtn = el('alarmMathSnoozeBtn');
    const alarm = __activeRingingAlarm;
    if (!alarm) return;

    __activeMathProblems = generateAlarmMathProblems(alarm.mathDifficulty, alarm.mathCount);
    __activeMathIndex = 0;

    if (timeChip) timeChip.textContent = formatAlarmTimeHm(alarm.hour, alarm.minute);
    if (alarmName) alarmName.textContent = getAlarmDisplayLabel(alarm);
    if (mathSnoozeBtn) {
      if (alarm.snoozeMinutes && alarm.snoozeMinutes > 0) {
        mathSnoozeBtn.textContent = formatAlarmSnoozeButtonLabel(alarm.snoozeMinutes);
        mathSnoozeBtn.classList.remove('hidden');
      } else {
        mathSnoozeBtn.classList.add('hidden');
      }
    }

    if (mainStage) mainStage.classList.add('hidden');
    if (hadithStage) hadithStage.classList.add('hidden');
    if (mathStage) mathStage.classList.remove('hidden');

    renderCurrentAlarmMathProblem();
  }

  function checkAlarmMathAnswer() {
    const A = getAlarmI18n();
    const inputEl = el('alarmMathInput');
    const fbEl = el('alarmMathFeedback');
    const current = __activeMathProblems[__activeMathIndex];
    if (!inputEl || !current) return;

    const raw = normalizeMathDigitsInput(inputEl.value).trim();
    const parsed = raw.length > 0 ? parseInt(raw, 10) : NaN;

    if (isNaN(parsed) || parsed !== current.answer) {
      inputEl.value = '';
      inputEl.classList.remove('is-error');
      void inputEl.offsetWidth;
      inputEl.classList.add('is-error');
      if (fbEl) fbEl.textContent = A.mathTryAgain;
      return;
    }

    __activeMathIndex += 1;
    if (__activeMathIndex >= __activeMathProblems.length) {
      finishDismissAlarm();
    } else {
      renderCurrentAlarmMathProblem();
    }
  }

  function renderCurrentAlarmHadithStep() {
    const A = getAlarmI18n();
    const E = getAlarmExtI18n();
    const textarea = el('alarmHadithTextarea');
    const stepEl = el('alarmHadithStepProgress');
    const completeBtn = el('alarmHadithCompleteBtn');
    const total = __activeRingHadiths.length || 1;
    const idx = Math.max(0, Math.min(total - 1, __activeRingHadithIndex));
    __activeRingHadith = __activeRingHadiths[idx] || pickRandomAlarmHadith();

    if (stepEl) {
      if (total > 1) {
        stepEl.textContent = (idx + 1) + ' / ' + total;
        stepEl.classList.remove('hidden');
      } else {
        stepEl.textContent = '';
        stepEl.classList.add('hidden');
      }
    }
    if (completeBtn) {
      completeBtn.textContent = (idx + 1 < total && E.hadithNextBtn) ? E.hadithNextBtn : A.hadithCompleteBtn;
      completeBtn.disabled = true;
    }
    if (textarea) {
      textarea.value = '';
      textarea.classList.remove('is-error', 'is-complete');
    }
    applyAlarmHadithZoomUi();
    updateAlarmHadithLiveFeedback();
  }

  function advanceOrFinishAlarmHadithStep() {
    const total = __activeRingHadiths.length || 1;
    if (__activeRingHadithIndex + 1 < total) {
      __activeRingHadithIndex += 1;
      renderCurrentAlarmHadithStep();
      const textarea = el('alarmHadithTextarea');
      if (textarea) {
        setTimeout(function () {
          try { textarea.focus(); } catch (e) {}
        }, 40);
      }
    } else {
      finishDismissAlarm();
    }
  }

  function openAlarmHadithChallengeStage() {
    const mainStage = el('alarmRingMainStage');
    const hadithStage = el('alarmRingHadithStage');
    const mathStage = el('alarmRingMathStage');
    const textarea = el('alarmHadithTextarea');
    const timeChip = el('alarmHadithTimeChip');
    const alarmName = el('alarmHadithAlarmName');
    const hadithSnoozeBtn = el('alarmHadithSnoozeBtn');
    const alarm = __activeRingingAlarm;
    if (!alarm) return;

    const targetCount = normalizeAlarmHadithCount(alarm.hadithCount);
    __activeRingHadiths = pickRandomAlarmHadiths(targetCount);
    __activeRingHadithIndex = 0;

    if (timeChip) timeChip.textContent = formatAlarmTimeHm(alarm.hour, alarm.minute);
    if (alarmName) alarmName.textContent = getAlarmDisplayLabel(alarm);
    if (hadithSnoozeBtn) {
      if (alarm.snoozeMinutes && alarm.snoozeMinutes > 0) {
        hadithSnoozeBtn.textContent = formatAlarmSnoozeButtonLabel(alarm.snoozeMinutes);
        hadithSnoozeBtn.classList.remove('hidden');
      } else {
        hadithSnoozeBtn.classList.add('hidden');
      }
    }

    if (mainStage) mainStage.classList.add('hidden');
    if (mathStage) mathStage.classList.add('hidden');
    if (hadithStage) hadithStage.classList.remove('hidden');

    renderCurrentAlarmHadithStep();

    if (textarea) {
      setTimeout(function () {
        try { textarea.focus(); } catch (e) {}
      }, 60);
    }
  }

  function updateAlarmHadithLiveFeedback() {
    const A = getAlarmI18n();
    const target = __activeRingHadith || '';
    const textarea = el('alarmHadithTextarea');
    const liveBox = el('alarmHadithLiveBox');
    const statusEl = el('alarmHadithStatusMsg');
    const completeBtn = el('alarmHadithCompleteBtn');
    if (!textarea || !liveBox || !completeBtn) return;

    const rawTyped = String(textarea.value || '').replace(/[\r\n]+/g, '');
    if (rawTyped !== textarea.value) {
      textarea.value = rawTyped;
    }

    // Group adjacent characters of the same class so Arabic/Urdu/Persian/Indic shaping stays intact
    let html = '';
    let errorCount = 0;
    const len = target.length;
    let runCls = '';
    let runBuf = '';

    function flushRun() {
      if (!runBuf) return;
      html += '<span class="ah-char ' + runCls + '">' + runBuf + '</span>';
      runBuf = '';
      runCls = '';
    }

    function pushSeg(cls, safeHtml, standalone) {
      if (standalone) {
        flushRun();
        html += '<span class="ah-char ' + cls + '">' + safeHtml + '</span>';
        return;
      }
      if (runCls !== cls) {
        flushRun();
        runCls = cls;
      }
      runBuf += safeHtml;
    }

    for (let i = 0; i < len; i += 1) {
      const exp = target.charAt(i);
      if (i < rawTyped.length) {
        const act = normalizeHadithTypedChar(rawTyped.charAt(i), exp);
        if (act === exp) {
          pushSeg('ah-ok', escapeHtml(exp), false);
        } else {
          errorCount += 1;
          if (exp === ' ') {
            pushSeg('ah-err ah-err-space', '&nbsp;', true);
          } else {
            pushSeg('ah-err', escapeHtml(exp), false);
          }
        }
      } else {
        pushSeg('ah-pending', escapeHtml(exp), false);
      }
    }

    if (rawTyped.length > len) {
      for (let j = len; j < rawTyped.length; j += 1) {
        errorCount += 1;
        const extraCh = rawTyped.charAt(j);
        pushSeg('ah-extra', extraCh === ' ' ? '&middot;' : escapeHtml(extraCh), false);
      }
    }
    flushRun();

    liveBox.innerHTML = html;

    const isExactMatch = (rawTyped.length === len) && (errorCount === 0) && (len > 0);
    completeBtn.disabled = !isExactMatch;

    textarea.classList.toggle('is-error', errorCount > 0);
    textarea.classList.toggle('is-complete', isExactMatch);

    if (statusEl) {
      statusEl.classList.remove('is-ok', 'is-error');
      if (isExactMatch) {
        statusEl.textContent = A.hadithComplete;
        statusEl.classList.add('is-ok');
      } else if (errorCount > 0) {
        statusEl.textContent = A.hadithError;
        statusEl.classList.add('is-error');
      } else if (rawTyped.length > 0) {
        statusEl.textContent = A.hadithProgressTpl
          .replace('{done}', String(rawTyped.length))
          .replace('{total}', String(len));
        statusEl.classList.add('is-ok');
      } else {
        statusEl.textContent = A.hadithPrompt;
      }
    }
  }

  function startAlarmRinging(alarm, opts) {
    if (!isAlarmTabEnabled() || !alarm) return;
    const isTestMode = Boolean((opts && opts.isTest) || alarm._isTest);
    if (!isTestMode) {
      closeAlarmEditorPage();
    } else {
      stopAlarmRingtonePreview();
      stopAlertSoundPreview();
    }
    try { closeLocationPromptModal(); } catch (e) {}
    try { closeHomeVakitTimesModal(); } catch (e) {}
    try { closeDateConverterModal(); } catch (e) {}
    try { closeConvertedDatePrayerTimesModal(); } catch (e) {}
    try { closePrayerSoundPickerModal(); } catch (e) {}
    try { closeAlarmInfoModal(); } catch (e) {}
    try { closeAlarmQuickActionModal(); } catch (e) {}
    resetAlarmEmergencyHold();
    const overlay = ensureAlarmRingingDom();
    if (!overlay) return;
    try { document.body.appendChild(overlay); } catch (e) {}

    const A = getAlarmI18n();
    __activeRingingAlarm = Object.assign({}, alarm, { _isTest: isTestMode });
    __activeRingHadith = '';
    __activeRingHadiths = [];
    __activeRingHadithIndex = 0;
    __activeMathProblems = [];
    __activeMathIndex = 0;

    const timeEl = el('alarmRingTimeText');
    const labelEl = el('alarmRingLabelText');
    const subBadge = el('alarmRingSubBadge');
    const snoozeBtn = el('alarmRingSnoozeBtn');

    if (timeEl) timeEl.textContent = formatAlarmTimeHm(alarm.hour, alarm.minute);
    if (labelEl) labelEl.textContent = getAlarmDisplayLabel(alarm);
    if (subBadge) {
      const E = getAlarmExtI18n();
      if (isTestMode) {
        subBadge.textContent = E.testBadge;
        subBadge.classList.remove('hidden');
      } else if (opts && opts.isSnoozed) {
        subBadge.textContent = A.snoozedBadge;
        subBadge.classList.remove('hidden');
      } else {
        subBadge.classList.add('hidden');
      }
    }
    if (snoozeBtn) {
      if (alarm.snoozeMinutes && alarm.snoozeMinutes > 0) {
        snoozeBtn.textContent = formatAlarmSnoozeButtonLabel(alarm.snoozeMinutes);
        snoozeBtn.classList.remove('hidden');
      } else {
        snoozeBtn.classList.add('hidden');
      }
    }

    showAlarmRingMainStage();
    overlay.scrollTop = 0;
    overlay.classList.remove('hidden');
    document.body.classList.add('alarm-ring-locked');
    if (!__alarmLockListenersBound) {
      __alarmLockListenersBound = true;
      document.addEventListener('keydown', function (ev) {
        if (!isTrAlarmRingLocked()) return;
        const k = ev && ev.key;
        if (k === 'Escape' || k === 'BrowserBack' || k === 'GoBack') {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, true);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState !== 'visible') {
          resetAlarmEmergencyHold();
          return;
        }
        if (isTrAlarmRingLocked()) {
          const ov = el('alarmRingingOverlay');
          if (ov) ov.classList.remove('hidden');
          if (__alarmAudioCtx && __alarmAudioCtx.state === 'suspended' && typeof __alarmAudioCtx.resume === 'function') {
            try { __alarmAudioCtx.resume(); } catch (e) {}
          }
        }
      });
      window.addEventListener('blur', function () {
        resetAlarmEmergencyHold();
      });
    }
    if (__alarmAutoTimeoutTimer) {
      clearTimeout(__alarmAutoTimeoutTimer);
      __alarmAutoTimeoutTimer = null;
    }
    __alarmAutoTimeoutTimer = setTimeout(function () {
      __alarmAutoTimeoutTimer = null;
      if (__activeRingingAlarm) {
        finishDismissAlarm();
      }
    }, ALARM_MAX_RING_MS);
    startAlarmRingingMedia(__activeRingingAlarm, opts);
    syncAlarmFabVisibility();
  }

  window.__namazOnNativeAlarmTimeout = function () {
    if (__activeRingingAlarm) {
      finishDismissAlarm();
    }
  };

  window.__namazTriggerNativeAlarmRing = function (alarmId, isSnoozed, metaRaw) {
    if (!alarmId) return false;
    let meta = null;
    if (metaRaw && typeof metaRaw === 'string') {
      try { meta = JSON.parse(metaRaw); } catch (e) { meta = null; }
    } else if (metaRaw && typeof metaRaw === 'object') {
      meta = metaRaw;
    }
    const autoOpenChallenge = Boolean(meta && meta.autoOpenChallenge);

    if (alarmId === '__test_alarm__' && __activeRingingAlarm && __activeRingingAlarm._isTest) {
      const ovTest = el('alarmRingingOverlay');
      if (ovTest) ovTest.classList.remove('hidden');
      return true;
    }
    let alarms = loadCustomAlarms();
    let matched = alarms.find(function (a) { return a.id === alarmId; });
    if (!matched && isTrNativeAlarmBridgeActive() && typeof window.NamazAndroid.getCustomAlarmsJson === 'function') {
      __customAlarmsCache = null;
      alarms = loadCustomAlarms();
      matched = alarms.find(function (a) { return a.id === alarmId; });
    }
    if (!matched && meta && meta.alarmId) {
      const mappedDismiss = meta.alarmType === 'typing'
        ? 'hadith'
        : (meta.alarmType === 'math' ? 'math' : 'default');
      matched = {
        id: String(meta.alarmId),
        hour: Math.max(0, Math.min(23, Number(meta.hour) || 0)),
        minute: Math.max(0, Math.min(59, Number(meta.minute) || 0)),
        label: String(meta.alarmLabel || 'Alarm'),
        days: [],
        dismissMethod: mappedDismiss,
        hadithCount: 1,
        mathDifficulty: 'medium',
        mathCount: 3,
        ringtoneId: DEFAULT_ALARM_RINGTONE_ID,
        volume: 80,
        snoozeMinutes: 1,
        vibrate: false,
        enabled: true
      };
    }
    if (!matched) return false;

    const maybeOpenChallengeStage = function (targetAlarm) {
      if (!autoOpenChallenge || !targetAlarm) return;
      const mainStage = el('alarmRingMainStage');
      if (mainStage && mainStage.classList.contains('hidden')) return;
      if (targetAlarm.dismissMethod === 'hadith') {
        openAlarmHadithChallengeStage();
      } else if (targetAlarm.dismissMethod === 'math') {
        openAlarmMathChallengeStage();
      }
    };

    if (__activeRingingAlarm && __activeRingingAlarm.id === matched.id) {
      const ov = el('alarmRingingOverlay');
      if (ov) ov.classList.remove('hidden');
      maybeOpenChallengeStage(__activeRingingAlarm);
      return true;
    }
    const now = new Date();
    const minuteKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate() + ' ' + formatAlarmTimeHm(now.getHours(), now.getMinutes());
    __alarmLastFiredMinuteKeyById[matched.id] = minuteKey;
    startAlarmRinging(matched, { isSnoozed: Boolean(isSnoozed), fromNative: true });
    maybeOpenChallengeStage(__activeRingingAlarm);
    return true;
  };

  function snoozeActiveAlarm() {
    const alarm = __activeRingingAlarm;
    if (!alarm || !alarm.snoozeMinutes || alarm.snoozeMinutes <= 0) return;
    const isTestMode = Boolean(alarm._isTest);

    resetAlarmEmergencyHold();
    stopAlarmRingingMedia();
    if (!isTestMode) {
      schedulePendingAlarmSnooze(alarm.id, alarm.snoozeMinutes);
    }
    __activeRingingAlarm = null;
    __activeRingHadith = '';
    __activeRingHadiths = [];
    __activeRingHadithIndex = 0;
    __activeMathProblems = [];
    __activeMathIndex = 0;

    const overlay = el('alarmRingingOverlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.classList.remove('alarm-ring-locked');

    if (!isTestMode) {
      openVakitTabFromExternal('alarm');
      renderAlarmTabList();
    }
    syncAlarmFabVisibility();
  }

  function finishDismissAlarm() {
    const alarm = __activeRingingAlarm;
    const isTestMode = Boolean(alarm && alarm._isTest);
    resetAlarmEmergencyHold();
    stopAlarmRingingMedia();

    if (alarm && !isTestMode) {
      clearPendingAlarmSnooze(alarm.id);
      if (!Array.isArray(alarm.days) || alarm.days.length === 0) {
        const curList = loadCustomAlarms().slice();
        const target = curList.find(function (a) { return a.id === alarm.id; });
        if (target && target.enabled) {
          target.enabled = false;
          saveCustomAlarms(curList);
        }
      }
    }

    __activeRingingAlarm = null;
    __activeRingHadith = '';
    __activeRingHadiths = [];
    __activeRingHadithIndex = 0;
    __activeMathProblems = [];
    __activeMathIndex = 0;

    const overlay = el('alarmRingingOverlay');
    if (overlay) overlay.classList.add('hidden');
    document.body.classList.remove('alarm-ring-locked');

    if (!isTestMode) {
      openVakitTabFromExternal('alarm');
      renderAlarmTabList();
    }
    syncAlarmFabVisibility();
  }

  function checkDueCustomAlarmsTick() {
    if (!isAlarmTabEnabled()) return;
    if (__activeRingingAlarm) return;

    const now = new Date();
    const nowMs = now.getTime();
    const alarms = loadCustomAlarms();

    const snoozes = loadPendingAlarmSnoozes();
    if (snoozes.length > 0) {
      for (let i = 0; i < snoozes.length; i += 1) {
        if (nowMs >= snoozes[i].triggerAtMs) {
          const due = snoozes[i];
          clearPendingAlarmSnooze(due.alarmId);
          const matched = alarms.find(function (a) { return a.id === due.alarmId; });
          if (matched) {
            startAlarmRinging(matched, { isSnoozed: true });
            return;
          }
        }
      }
    }

    const nowDay = now.getDay();
    const nowH = now.getHours();
    const nowM = now.getMinutes();
    const minuteKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate() + ' ' + formatAlarmTimeHm(nowH, nowM);

    for (let j = 0; j < alarms.length; j += 1) {
      const a = alarms[j];
      if (!a || !a.enabled) continue;
      if (a.hour !== nowH || a.minute !== nowM) continue;
      const dayMatches = !Array.isArray(a.days) || a.days.length === 0 || a.days.indexOf(nowDay) !== -1;
      if (!dayMatches) continue;
      if (__alarmLastFiredMinuteKeyById[a.id] === minuteKey) continue;

      __alarmLastFiredMinuteKeyById[a.id] = minuteKey;
      startAlarmRinging(a, { isSnoozed: false });
      return;
    }
  }

  function startCustomAlarmScheduler() {
    if (!isAlarmTabEnabled()) return;
    if (isTrNativeAlarmBridgeActive()) {
      syncCustomAlarmsToNative(loadCustomAlarms());
      syncCustomAlarmSnoozesToNative(loadPendingAlarmSnoozes());
    }
    if (!__alarmAudioUnlockBound) {
      __alarmAudioUnlockBound = true;
      const unlockOnce = function () {
        ensureAlarmAudioUnlocked();
      };
      document.addEventListener('pointerdown', unlockOnce, { passive: true, once: true });
      document.addEventListener('keydown', unlockOnce, { passive: true, once: true });
    }
    if (__alarmSchedulerTimer) return;
    checkDueCustomAlarmsTick();
    __alarmSchedulerTimer = setInterval(checkDueCustomAlarmsTick, 1000);
  }

  function stopCustomAlarmScheduler() {
    if (__alarmSchedulerTimer) {
      clearInterval(__alarmSchedulerTimer);
      __alarmSchedulerTimer = null;
    }
  }

  function renderAlarmTabList() {
    const listEl = el('alarmListContainer');
    if (!listEl) return;
    const A = getAlarmI18n();
    const alarms = loadCustomAlarms();
    listEl.innerHTML = '';

    if (!alarms.length) {
      const empty = document.createElement('div');
      empty.className = 'info-box alarm-empty-state';
      empty.textContent = A.empty;
      listEl.appendChild(empty);
      return;
    }

    alarms.forEach(function (alarm) {
      const card = document.createElement('div');
      card.className =
        (alarm.enabled ? 'info-box alarm-item-card is-enabled' : 'info-box alarm-item-card is-disabled') +
        ' is-tr-longpressable';

      const repeatText = formatAlarmRepeatSummary(alarm.days);
      const labelText = getAlarmDisplayLabel(alarm);
      const methodBadge =
        '<span class="alarm-item-method-badge">' + escapeHtml(findDismissMethodLabel(alarm.dismissMethod || 'default')) + '</span>';

      card.innerHTML =
        '<div class="alarm-item-main" role="button" tabindex="0">' +
          '<div class="alarm-item-time" dir="ltr">' + escapeHtml(formatAlarmTimeHm(alarm.hour, alarm.minute)) + '</div>' +
          '<div class="alarm-item-meta">' +
            '<span class="alarm-item-label">' + escapeHtml(labelText) + '</span>' +
            '<span class="alarm-item-repeat">' + escapeHtml(repeatText) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="alarm-item-end">' +
          methodBadge +
          '<button type="button" class="switch-btn alarm-item-switch" role="switch" aria-checked="' + (alarm.enabled ? 'true' : 'false') + '" aria-label="' + escapeHtml(labelText) + '">' +
            '<span class="switch-thumb"></span>' +
          '</button>' +
        '</div>';

      const mainArea = card.querySelector('.alarm-item-main');
      const swBtn = card.querySelector('.alarm-item-switch');
      let suppressClickUntil = 0;

      {
        let lpTimer = null;
        let lpStartX = 0;
        let lpStartY = 0;
        let lpFired = false;
        let lastTouchTs = 0;

        const cancelLongPress = function () {
          if (lpTimer) {
            clearTimeout(lpTimer);
            lpTimer = null;
          }
          card.classList.remove('is-longpressing');
        };

        const beginLongPress = function (clientX, clientY, targetEl) {
          if (targetEl && targetEl.closest && targetEl.closest('.alarm-item-switch')) return;
          cancelLongPress();
          lpFired = false;
          lpStartX = clientX;
          lpStartY = clientY;
          card.classList.add('is-longpressing');
          lpTimer = setTimeout(function () {
            lpTimer = null;
            lpFired = true;
            suppressClickUntil = Date.now() + 550;
            card.classList.remove('is-longpressing');
            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
              try { navigator.vibrate(25); } catch (e) {}
            }
            openAlarmQuickActionModal(alarm.id);
          }, ALARM_LONG_PRESS_MS);
        };

        const checkMoveCancel = function (clientX, clientY) {
          if (!lpTimer) return;
          const dx = clientX - lpStartX;
          const dy = clientY - lpStartY;
          if ((dx * dx + dy * dy) > 100) {
            cancelLongPress();
          }
        };

        card.addEventListener('touchstart', function (ev) {
          lastTouchTs = Date.now();
          if (!ev || !ev.touches || ev.touches.length !== 1) {
            cancelLongPress();
            return;
          }
          const t = ev.touches[0];
          beginLongPress(t.clientX, t.clientY, ev.target);
        }, { passive: true });

        card.addEventListener('touchmove', function (ev) {
          if (!ev || !ev.touches || ev.touches.length !== 1) {
            cancelLongPress();
            return;
          }
          const t = ev.touches[0];
          checkMoveCancel(t.clientX, t.clientY);
        }, { passive: true });

        card.addEventListener('touchend', function () {
          lastTouchTs = Date.now();
          if (lpFired) suppressClickUntil = Date.now() + 450;
          cancelLongPress();
        }, { passive: true });

        card.addEventListener('touchcancel', cancelLongPress, { passive: true });

        card.addEventListener('mousedown', function (ev) {
          if (!ev || ev.button !== 0 || (Date.now() - lastTouchTs) < 700) return;
          beginLongPress(ev.clientX, ev.clientY, ev.target);
        });

        card.addEventListener('mousemove', function (ev) {
          if (!ev) return;
          checkMoveCancel(ev.clientX, ev.clientY);
        });

        card.addEventListener('mouseup', function () {
          if (lpFired) suppressClickUntil = Date.now() + 450;
          cancelLongPress();
        });

        card.addEventListener('mouseleave', cancelLongPress);

        card.addEventListener('contextmenu', function (ev) {
          if (ev) ev.preventDefault();
        });
      }

      if (mainArea) {
        mainArea.addEventListener('click', function (ev) {
          if (Date.now() < suppressClickUntil) {
            if (ev) {
              ev.preventDefault();
              ev.stopPropagation();
            }
            return;
          }
          openAlarmEditorPage(alarm.id);
        });
      }
      if (swBtn) {
        swBtn.addEventListener('click', function (ev) {
          if (ev) ev.stopPropagation();
          const curList = loadCustomAlarms().slice();
          const target = curList.find(function (a) { return a.id === alarm.id; });
          if (!target) return;
          target.enabled = !target.enabled;
          if (!target.enabled) {
            clearPendingAlarmSnooze(target.id);
          }
          saveCustomAlarms(curList);
          swBtn.setAttribute('aria-checked', target.enabled ? 'true' : 'false');
          card.classList.toggle('is-enabled', target.enabled);
          card.classList.toggle('is-disabled', !target.enabled);
        });
      }

      listEl.appendChild(card);
    });
  }

  function switchVakitTab(tabKey) {
    if (isTrAlarmRingLocked()) return;
    ensureVakitTabsDom();
    const allowAlarm = isAlarmTabEnabled();
    const valid = (tabKey === 'calendar' || tabKey === 'compass' || (allowAlarm && tabKey === 'alarm')) ? tabKey : 'location';
    __vakitActiveTab = valid;

    const btnLoc = el('vakitTabBtnLocation');
    const btnCal = el('vakitTabBtnCalendar');
    const btnCmp = el('vakitTabBtnCompass');
    const btnAlm = allowAlarm ? el('vakitTabBtnAlarm') : null;
    const panLoc = el('vakitTabPanelLocation');
    const panCal = el('vakitTabPanelCalendar');
    const panCmp = el('vakitTabPanelCompass');
    const panAlm = allowAlarm ? el('vakitTabPanelAlarm') : null;

    [
      { btn: btnLoc, panel: panLoc, key: 'location' },
      { btn: btnCal, panel: panCal, key: 'calendar' },
      { btn: btnCmp, panel: panCmp, key: 'compass' },
      { btn: btnAlm, panel: panAlm, key: 'alarm' }
    ].forEach(function (item) {
      const active = item.key === valid;
      if (item.btn) {
        item.btn.classList.toggle('active', active);
        item.btn.setAttribute('aria-selected', active ? 'true' : 'false');
      }
      if (item.panel) {
        item.panel.classList.toggle('hidden', !active);
      }
    });

    if (valid === 'calendar') {
      stopQiblaCompass();
      renderVakitCalendar();
    } else if (valid === 'compass') {
      stopVakitCalendarTimer();
      renderQiblaLocationMeta();
      startQiblaCompass();
    } else if (valid === 'alarm' && allowAlarm) {
      stopVakitCalendarTimer();
      stopQiblaCompass();
      renderAlarmTabList();
    } else {
      stopVakitCalendarTimer();
      stopQiblaCompass();
    }
    if (valid !== 'alarm') {
      closeAlarmQuickActionModal();
    }
    syncAlarmFabVisibility();
  }

  function openVakitTabFromExternal(tabKey) {
    if (isTrAlarmRingLocked()) return false;
    const allowAlarm = isAlarmTabEnabled();
    const valid = (tabKey === 'calendar' || tabKey === 'compass' || (allowAlarm && tabKey === 'alarm')) ? tabKey : 'location';
    if (valid === 'calendar') {
      __vakitCalOffsetDays = 0;
    }
    __vakitActiveTab = valid;
    closeLocationPromptModal();
    closeHomeVakitTimesModal();
    if (appState.currentView !== 'vakitlerView') {
      showView('vakitlerView');
    } else {
      switchVakitTab(valid);
    }
    return true;
  }
  window.__namazOpenVakitTab = openVakitTabFromExternal;

  function getSelectedLocationSafe() {
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try {
        return JSON.parse(window.NamazAndroid.getSelectedLocationJson());
      } catch (e) {}
    }
    return null;
  }

  function updateVakitCalendarCountdownTick() {
    if (appState.currentView !== 'vakitlerView' || __vakitActiveTab !== 'calendar' || __vakitCalOffsetDays !== 0) {
      stopVakitCalendarTimer();
      return;
    }
    const cdEl = el('vakitCalActiveCountdown');
    const times = __vakitCalCurrentTimes;
    if (!times) return;
    const nowMs = Date.now();
    const entries = [
      { key: 'imsak', millis: Number(times.imsakMillis) || 0 },
      { key: 'gunes', millis: Number(times.gunesMillis) || 0 },
      { key: 'ogle', millis: Number(times.ogleMillis) || 0 },
      { key: 'ikindi', millis: Number(times.ikindiMillis) || 0 },
      { key: 'aksam', millis: Number(times.aksamMillis) || 0 },
      { key: 'yatsi', millis: Number(times.yatsiMillis) || 0 }
    ];
    let nextEntry = null;
    for (let i = 0; i < entries.length; i += 1) {
      if (entries[i].millis > nowMs) {
        nextEntry = entries[i];
        break;
      }
    }
    if (!nextEntry) {
      if (cdEl) cdEl.textContent = '';
      stopVakitCalendarTimer();
      return;
    }
    if (!cdEl || cdEl.dataset.vakitKey !== nextEntry.key) {
      renderVakitCalendar();
      return;
    }
    cdEl.textContent = formatCountdownDiff(nextEntry.millis - nowMs);
  }

  function renderVakitCalendar() {
    ensureVakitTabsDom();
    stopVakitCalendarTimer();
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return;

    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;
    const TR = I18N.timeRows || {};
    let todayRes = null;
    try {
      todayRes = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
    } catch (e) {}
    if (!todayRes || !todayRes.ok || !todayRes.times || !todayRes.location) return;

    __vakitCalTodayIso = todayRes.times.dateIso;
    const targetIso = __vakitCalOffsetDays === 0
      ? __vakitCalTodayIso
      : shiftIsoDateDays(__vakitCalTodayIso, __vakitCalOffsetDays);

    let dayRes = todayRes;
    if (targetIso && targetIso !== __vakitCalTodayIso) {
      try {
        const fetched = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(targetIso));
        if (fetched && fetched.ok && fetched.times) dayRes = fetched;
      } catch (e) {}
    }

    const loc = dayRes.location || todayRes.location;
    const times = dayRes.times;
    __vakitCalCurrentTimes = times;

    const locNameEl = el('vakitCalLocName');
    const locSubEl = el('vakitCalLocSub');
    const countryLabel = getCountryLabel(loc.countryCode, loc.countryNameEn, loc.countryNameTr);
    if (locNameEl) locNameEl.textContent = loc.district || loc.province || '-';
    if (locSubEl) {
      const subParts = [];
      if (loc.province && loc.province !== loc.district) subParts.push(loc.province);
      if (countryLabel) subParts.push(countryLabel);
      locSubEl.textContent = subParts.join(' · ');
    }
    updateEzanTriggerButtonUi();

    const parts = String(times.dateIso || targetIso || '').split('-').map(Number);
    let weekdayStr = '';
    let gregStr = times.dateIso || '';
    try {
      if (parts.length === 3 && !parts.some(isNaN)) {
        const noonUtc = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
        const rawWd = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', timeZone: times.timeZoneId || 'UTC' }).format(noonUtc);
        weekdayStr = rawWd ? (rawWd.charAt(0).toLocaleUpperCase(LOCALE) + rawWd.slice(1)) : '';
        gregStr = new Intl.DateTimeFormat(LOCALE, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: times.timeZoneId || 'UTC'
        }).format(noonUtc);
      }
    } catch (e) {}

    const weekdayEl = el('vakitCalWeekday');
    const hijriEl = el('vakitCalHijri');
    const gregEl = el('vakitCalGregorian');
    if (weekdayEl) weekdayEl.textContent = weekdayStr;
    if (hijriEl) hijriEl.textContent = formatHijriDateForIso(times.dateIso || targetIso, times.timeZoneId);
    if (gregEl) gregEl.textContent = gregStr;

    const todayBtn = el('vakitCalTodayBtn');
    const leftIconWrap = el('vakitCalLeftIconWrap');
    const isToday = __vakitCalOffsetDays === 0;
    const ALERT_T = TAKVIM_ALERT_I18N[CURRENT_LANG] || TAKVIM_ALERT_I18N.tr;
    if (todayBtn) {
      todayBtn.classList.toggle('is-back-today', !isToday);
      todayBtn.disabled = false;
      const tip = isToday ? ALERT_T.convAria : TABS.backToday;
      todayBtn.setAttribute('aria-label', tip);
      todayBtn.setAttribute('title', tip);
    }
    if (leftIconWrap) {
      leftIconWrap.innerHTML = isToday
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2.5"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="5" x2="6" y2="19"></line><polyline points="18 6 11 12 18 18"></polyline></svg>';
    }

    const prevBtn = el('vakitCalPrevBtn');
    const nextBtn = el('vakitCalNextBtn');
    if (prevBtn) prevBtn.disabled = __vakitCalOffsetDays <= -VAKIT_CAL_MAX_OFFSET;
    if (nextBtn) nextBtn.disabled = __vakitCalOffsetDays >= VAKIT_CAL_MAX_OFFSET;

    const rows = [
      { key: 'imsak', label: stripParentheticalLabel(TR.imsak || 'İmsak'), time: times.imsak, millis: Number(times.imsakMillis) || 0 },
      { key: 'gunes', label: TR.gunes || 'Güneş', time: times.gunes, millis: Number(times.gunesMillis) || 0 },
      { key: 'ogle', label: (VAKITLER.ogle && VAKITLER.ogle.name) || TR.ogle || 'Öğle', time: times.ogle, millis: Number(times.ogleMillis) || 0 },
      { key: 'ikindi', label: (VAKITLER.ikindi && VAKITLER.ikindi.name) || TR.ikindi || 'İkindi', time: times.ikindi, millis: Number(times.ikindiMillis) || 0 },
      { key: 'aksam', label: (VAKITLER.aksam && VAKITLER.aksam.name) || TR.aksam || 'Akşam', time: times.aksam, millis: Number(times.aksamMillis) || 0 },
      { key: 'yatsi', label: (VAKITLER.yatsi && VAKITLER.yatsi.name) || TR.yatsi || 'Yatsı', time: times.yatsi, millis: Number(times.yatsiMillis) || 0 }
    ];

    const nowMs = Date.now();
    let nextKey = '';
    let nextMillis = 0;
    if (isToday) {
      for (let i = 0; i < rows.length; i += 1) {
        if (rows[i].millis > nowMs) {
          nextKey = rows[i].key;
          nextMillis = rows[i].millis;
          break;
        }
      }
    }

    const alertsMap = loadPrayerSoundAlerts(true);
    const EXTRA_T = TAKVIM_EXTRA_I18N[CURRENT_LANG] || TAKVIM_EXTRA_I18N.tr;
    const listEl = el('vakitCalList');
    if (listEl) {
      listEl.innerHTML = '';
      rows.forEach(function (row) {
        const isNext = isToday && row.key === nextKey;
        const cfg = alertsMap[row.key] || { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0], vibrate: false };
        const div = document.createElement('div');
        div.className = isNext ? 'vakit-cal-row is-next-vakit' : 'vakit-cal-row';

        let optionsHtml = '';
        PRAYER_ALERT_OFFSETS.forEach(function (mins) {
          const twoDigit = (mins < 10 ? '0' : '') + mins;
          const selAttr = mins === cfg.offsetMinutes ? ' selected' : '';
          optionsHtml += '<option value="' + mins + '"' + selAttr + '>' + twoDigit + ' ' + escapeHtml(ALERT_T.minShort) + '</option>';
        });

        const countdownHtml = isNext
          ? '<span id="vakitCalActiveCountdown" class="vakit-cal-countdown" dir="ltr" data-vakit-key="' + escapeHtml(row.key) + '">' + escapeHtml(formatCountdownDiff(nextMillis - nowMs)) + '</span>'
          : '';

        div.innerHTML =
          '<div class="vakit-cal-main">' +
            '<span class="vakit-cal-time" dir="ltr">' + escapeHtml(row.time) + '</span>' +
            '<span class="vakit-cal-name">' + escapeHtml(row.label) + '</span>' +
            '<div class="vakit-cal-controls">' +
              '<button type="button" class="vakit-alert-bell-btn' + (cfg.enabled ? ' is-on' : '') + '" aria-pressed="' + (cfg.enabled ? 'true' : 'false') + '" aria-label="' + escapeHtml(cfg.enabled ? ALERT_T.alertOnAria : ALERT_T.alertOffAria) + '">' +
                buildAlertBellSvg(cfg.enabled) +
              '</button>' +
              '<select class="vakit-alert-min-select" aria-label="' + escapeHtml(ALERT_T.offsetAria) + '">' +
                optionsHtml +
              '</select>' +
              '<button type="button" class="vakit-alert-sound-btn' + (cfg.enabled ? ' is-alert-on' : '') + '" aria-label="' + escapeHtml(ALERT_T.soundBtnAria) + '">' +
                buildAlertSpeakerSvg() +
              '</button>' +
              '<button type="button" class="vakit-alert-vibrate-btn' + (cfg.vibrate ? ' is-on' : '') + '" aria-pressed="' + (cfg.vibrate ? 'true' : 'false') + '" aria-label="' + escapeHtml(cfg.vibrate ? EXTRA_T.vibrateOnAria : EXTRA_T.vibrateOffAria) + '">' +
                buildAlertVibrateSvg() +
              '</button>' +
            '</div>' +
          '</div>' +
          countdownHtml;

        const bellBtn = div.querySelector('.vakit-alert-bell-btn');
        const minSel = div.querySelector('.vakit-alert-min-select');
        const soundBtn = div.querySelector('.vakit-alert-sound-btn');
        const vibBtn = div.querySelector('.vakit-alert-vibrate-btn');

        if (bellBtn) {
          bellBtn.addEventListener('click', function () {
            const cur = loadPrayerSoundAlerts(false)[row.key] || cfg;
            const nextEnabled = !cur.enabled;
            savePrayerSoundAlert(row.key, nextEnabled, cur.offsetMinutes, cur.soundFile);
            bellBtn.classList.toggle('is-on', nextEnabled);
            bellBtn.setAttribute('aria-pressed', nextEnabled ? 'true' : 'false');
            bellBtn.setAttribute('aria-label', nextEnabled ? ALERT_T.alertOnAria : ALERT_T.alertOffAria);
            bellBtn.innerHTML = buildAlertBellSvg(nextEnabled);
            if (soundBtn) soundBtn.classList.toggle('is-alert-on', nextEnabled);
          });
        }
        if (minSel) {
          minSel.addEventListener('change', function () {
            const cur = loadPrayerSoundAlerts(false)[row.key] || cfg;
            const chosenMin = parseInt(minSel.value, 10) || 0;
            savePrayerSoundAlert(row.key, cur.enabled, chosenMin, cur.soundFile);
          });
        }
        if (soundBtn) {
          soundBtn.addEventListener('click', function () {
            openPrayerSoundPickerModal(row.key, row.label);
          });
        }
        if (vibBtn) {
          vibBtn.addEventListener('click', function () {
            const cur = loadPrayerSoundAlerts(false)[row.key] || cfg;
            const nextVibrate = !cur.vibrate;
            savePrayerAlertVibrate(row.key, nextVibrate);
            vibBtn.classList.toggle('is-on', nextVibrate);
            vibBtn.setAttribute('aria-pressed', nextVibrate ? 'true' : 'false');
            vibBtn.setAttribute('aria-label', nextVibrate ? EXTRA_T.vibrateOnAria : EXTRA_T.vibrateOffAria);
          });
        }

        listEl.appendChild(div);
      });
    }

    if (isToday && nextKey && appState.currentView === 'vakitlerView' && __vakitActiveTab === 'calendar') {
      __vakitCalTimer = setInterval(updateVakitCalendarCountdownTick, 1000);
    }
  }

  function applyQiblaContextObject(ctx) {
    ensureVakitTabsDom();
    const QM = getQiblaModernI18n();
    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;
    const savedLoc = getSelectedLocationSafe();
    const lat = (ctx && typeof ctx.lat === 'number' && !isNaN(ctx.lat))
      ? ctx.lat
      : (savedLoc && typeof savedLoc.lat === 'number' ? savedLoc.lat : 41.0204);
    const lng = (ctx && typeof ctx.lng === 'number' && !isNaN(ctx.lng))
      ? ctx.lng
      : (savedLoc && typeof savedLoc.lng === 'number' ? savedLoc.lng : 28.9491);
    __qiblaTargetDeg = (ctx && typeof ctx.bearingDeg === 'number' && !isNaN(ctx.bearingDeg))
      ? ((ctx.bearingDeg % 360) + 360) % 360
      : computeQiblaBearing(lat, lng);

    const cityLabel = (ctx && ctx.cityLabel)
      ? String(ctx.cityLabel)
      : ((savedLoc && (savedLoc.district || savedLoc.province)) ? (savedLoc.district || savedLoc.province) : 'İstanbul');
    const degRounded = Math.round(__qiblaTargetDeg);
    const mode = (ctx && ctx.mode)
      ? String(ctx.mode)
      : ((typeof navigator !== 'undefined' && navigator.onLine) ? 'online_city' : 'offline_city');
    __qiblaContextMeta = { lat: lat, lng: lng, cityLabel: cityLabel, mode: mode, bearingDeg: __qiblaTargetDeg };

    const locEl = el('qiblaLocLabel');
    const srcPill = el('qiblaSourcePill');
    const srcText = el('qiblaSourceText');
    const uprightDegEl = el('qiblaUprightBearingVal');
    const needleGroup = el('qiblaNeedleGroup');

    if (locEl) {
      locEl.textContent = QM.locPrefix + ': ' + cityLabel + ' • ' + degRounded + '°';
    }
    if (srcPill && srcText) {
      srcPill.classList.remove('is-high', 'is-offline');
      if (mode === 'high_accuracy') {
        srcPill.classList.add('is-high');
        srcText.textContent = QM.srcHighAcc;
      } else if (mode === 'online_city') {
        srcText.textContent = QM.srcOnlineCity;
      } else {
        srcPill.classList.add('is-offline');
        srcText.textContent = QM.srcOfflineCity;
      }
    }
    if (uprightDegEl) {
      uprightDegEl.textContent = TABS.qiblaAngle + ': ' + degRounded + '°';
    }
    if (needleGroup) {
      needleGroup.setAttribute('transform', 'rotate(' + __qiblaTargetDeg.toFixed(1) + ' 120 120)');
    }
    if (__qiblaSensorUnavailable) {
      const statusEl = el('qiblaStatusPill');
      if (statusEl) {
        statusEl.textContent = fmt(QM.staticNorthTpl, { deg: degRounded });
      }
    }
  }

  function renderQiblaLocationMeta() {
    ensureVakitTabsDom();
    let nativeCtx = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getQiblaLocationContextJson === 'function') {
      try {
        const raw = String(window.NamazAndroid.getQiblaLocationContextJson() || '').trim();
        if (raw && raw.charAt(0) === '{') {
          nativeCtx = JSON.parse(raw);
        }
      } catch (e) {}
    }
    applyQiblaContextObject(nativeCtx);
    syncQiblaViewModeUi();
  }

  window.__namazOnQiblaContext = function (jsonRaw) {
    try {
      const parsed = (typeof jsonRaw === 'string') ? JSON.parse(jsonRaw) : jsonRaw;
      if (parsed && typeof parsed === 'object') {
        applyQiblaContextObject(parsed);
      }
    } catch (e) {}
  };

  function syncQiblaViewModeUi() {
    const QM = getQiblaModernI18n();
    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;
    const isClassic = (__qiblaViewMode === 'classic') || __qiblaSensorUnavailable;
    const uprightStage = el('qiblaUprightStage');
    const classicStage = el('qiblaStage');
    const upBtn = el('qiblaModeUprightBtn');
    const clBtn = el('qiblaModeClassicBtn');
    const switchWrap = el('qiblaModeSwitch');
    const hintEl = el('qiblaFlatHint');

    if (switchWrap) switchWrap.classList.toggle('hidden', __qiblaSensorUnavailable);
    if (uprightStage) uprightStage.classList.toggle('hidden', isClassic);
    if (classicStage) classicStage.classList.toggle('hidden', !isClassic);
    if (upBtn) {
      upBtn.classList.toggle('is-active', !isClassic);
      upBtn.setAttribute('aria-selected', !isClassic ? 'true' : 'false');
    }
    if (clBtn) {
      clBtn.classList.toggle('is-active', isClassic);
      clBtn.setAttribute('aria-selected', isClassic ? 'true' : 'false');
    }
    if (hintEl && !__qiblaSensorUnavailable) {
      hintEl.classList.remove('is-tilt-warn');
      hintEl.textContent = isClassic ? TABS.holdFlat : QM.uprightHint;
    }
  }

  function setQiblaViewMode(mode) {
    __qiblaViewMode = (mode === 'classic') ? 'classic' : 'upright';
    __qiblaWasAligned = false;
    syncQiblaViewModeUi();
    if (__qiblaHasReading && __qiblaSmoothedHeading !== null) {
      updateQiblaCompassVisual(__qiblaSmoothedHeading, null, null, __qiblaSmoothedUpright);
    }
  }

  function triggerQiblaAlignmentHapticOnce() {
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.triggerQiblaAlignedHaptic === 'function') {
        window.NamazAndroid.triggerQiblaAlignedHaptic();
        return;
      }
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(35);
      }
    } catch (e) {}
  }

  function smoothQiblaDeg(prev, next, alpha) {
    const norm = ((next % 360) + 360) % 360;
    if (prev === null || typeof prev !== 'number' || isNaN(prev)) return norm;
    const prevMod = ((prev % 360) + 360) % 360;
    const delta = ((norm - prevMod + 540) % 360) - 180;
    return prev + delta * alpha;
  }

  function updateQiblaCompassVisual(rawFlatHeadingDeg, tiltDeg, accuracy, rawUprightHeadingDeg) {
    if (!__qiblaCompassActive) return;
    if (typeof rawFlatHeadingDeg !== 'number' || isNaN(rawFlatHeadingDeg)) return;
    __qiblaSensorUnavailable = false;
    const uprightInput = (typeof rawUprightHeadingDeg === 'number' && !isNaN(rawUprightHeadingDeg))
      ? rawUprightHeadingDeg
      : rawFlatHeadingDeg;

    __qiblaSmoothedHeading = smoothQiblaDeg(__qiblaSmoothedHeading, rawFlatHeadingDeg, 0.22);
    __qiblaSmoothedUpright = smoothQiblaDeg(__qiblaSmoothedUpright, uprightInput, 0.22);
    __qiblaHasReading = true;

    const flatDisplay = ((__qiblaSmoothedHeading % 360) + 360) % 360;
    const uprightDisplay = ((__qiblaSmoothedUpright % 360) + 360) % 360;
    const activeHeading = (__qiblaViewMode === 'classic') ? flatDisplay : uprightDisplay;

    const dial = el('qiblaDialGroup');
    if (dial) {
      dial.setAttribute('transform', 'rotate(' + (-__qiblaSmoothedHeading).toFixed(2) + ' 120 120)');
    }

    const diff = ((__qiblaTargetDeg - activeHeading + 540) % 360) - 180;
    const absDiff = Math.abs(diff);
    const isAligned = absDiff <= 5;

    if (isAligned && !__qiblaWasAligned) {
      __qiblaWasAligned = true;
      triggerQiblaAlignmentHapticOnce();
    } else if (absDiff > 10) {
      __qiblaWasAligned = false;
    }

    const uprightStage = el('qiblaUprightStage');
    const kaabaEl = el('qiblaUprightKaaba');
    const arrowLeft = el('qiblaArrowLeft');
    const arrowRight = el('qiblaArrowRight');
    if (uprightStage) {
      uprightStage.classList.toggle('is-aligned', isAligned);
    }
    if (kaabaEl) {
      const stageW = uprightStage ? (uprightStage.clientWidth || 280) : 280;
      const maxOffset = Math.max(68, (stageW / 2) - 46);
      const clampedDiff = Math.max(-50, Math.min(50, diff));
      const offsetPx = (clampedDiff / 50) * maxOffset;
      const proximity = Math.max(0, 1 - (Math.min(absDiff, 50) / 50));
      const scale = 0.84 + proximity * 0.24;
      const opacity = absDiff > 85 ? 0.32 : (0.55 + proximity * 0.45);
      kaabaEl.style.transform = 'translate3d(' + offsetPx.toFixed(1) + 'px, 0, 0) scale(' + scale.toFixed(3) + ')';
      kaabaEl.style.opacity = opacity.toFixed(2);
      kaabaEl.classList.toggle('is-aligned', isAligned);
    }
    if (arrowLeft && arrowRight) {
      arrowLeft.classList.toggle('hidden', isAligned || diff >= 0);
      arrowRight.classList.toggle('hidden', isAligned || diff <= 0);
    }

    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;
    const QM = getQiblaModernI18n();
    const stageEl = el('qiblaStage');
    const statusEl = el('qiblaStatusPill');
    const hintEl = el('qiblaFlatHint');
    const calibEl = el('qiblaCalibWarn');
    const enableBtn = el('qiblaEnableBtn');
    if (enableBtn) enableBtn.classList.add('hidden');
    if (stageEl) stageEl.classList.toggle('is-aligned', isAligned);
    if (statusEl) {
      statusEl.classList.toggle('is-aligned', isAligned);
      statusEl.classList.remove('is-error');
      if (isAligned) {
        statusEl.textContent = TABS.aligned + ' ✓';
      } else if (diff > 0) {
        statusEl.textContent = fmt(TABS.turnRightTpl, { deg: Math.round(absDiff) }) + ' ►';
      } else {
        statusEl.textContent = '◄ ' + fmt(TABS.turnLeftTpl, { deg: Math.round(absDiff) });
      }
    }
    if (calibEl && typeof accuracy === 'number' && !isNaN(accuracy)) {
      const lowAcc = accuracy <= 1;
      calibEl.classList.toggle('hidden', !lowAcc);
    }
    if (hintEl) {
      if (__qiblaViewMode === 'classic') {
        const isTilted = typeof tiltDeg === 'number' && !isNaN(tiltDeg) && tiltDeg > 40;
        hintEl.classList.toggle('is-tilt-warn', isTilted);
        hintEl.textContent = isTilted ? TABS.tiltWarn : TABS.holdFlat;
      } else {
        hintEl.classList.remove('is-tilt-warn');
        hintEl.textContent = QM.uprightHint;
      }
    }
  }

  window.__namazOnCompassHeading = function (headingDeg, accuracy, tiltDeg, uprightHeadingDeg) {
    const accNum = (typeof accuracy === 'number' && !isNaN(accuracy)) ? accuracy : Number(accuracy);
    const upNum = (uprightHeadingDeg !== undefined && uprightHeadingDeg !== null) ? Number(uprightHeadingDeg) : NaN;
    updateQiblaCompassVisual(Number(headingDeg), Number(tiltDeg), isNaN(accNum) ? null : accNum, isNaN(upNum) ? null : upNum);
  };

  window.__namazOnCompassUnavailable = function () {
    __qiblaSensorUnavailable = true;
    const QM = getQiblaModernI18n();
    syncQiblaViewModeUi();
    const dial = el('qiblaDialGroup');
    if (dial) dial.setAttribute('transform', 'rotate(0 120 120)');
    const statusEl = el('qiblaStatusPill');
    const calibEl = el('qiblaCalibWarn');
    const hintEl = el('qiblaFlatHint');
    if (calibEl) calibEl.classList.add('hidden');
    if (statusEl) {
      statusEl.classList.remove('is-aligned');
      statusEl.classList.add('is-error');
      statusEl.textContent = fmt(QM.staticNorthTpl, { deg: Math.round(__qiblaTargetDeg) });
    }
    if (hintEl) {
      hintEl.classList.remove('is-tilt-warn');
      hintEl.textContent = '';
    }
  };

  function bindWebCompassListeners() {
    if (__qiblaWebListener || __qiblaWebAbsListener) return;
    const handleOrientation = function (ev) {
      if (!__qiblaCompassActive || __qiblaNativeMode) return;
      let heading = null;
      if (typeof ev.webkitCompassHeading === 'number' && !isNaN(ev.webkitCompassHeading)) {
        heading = ev.webkitCompassHeading;
      } else if (typeof ev.alpha === 'number' && !isNaN(ev.alpha)) {
        heading = (360 - ev.alpha) % 360;
      }
      if (heading === null) return;
      const tilt = Math.max(Math.abs(Number(ev.beta) || 0), Math.abs(Number(ev.gamma) || 0));
      updateQiblaCompassVisual(heading, tilt, null, heading);
    };
    __qiblaWebAbsListener = handleOrientation;
    __qiblaWebListener = handleOrientation;
    window.addEventListener('deviceorientationabsolute', __qiblaWebAbsListener, true);
    window.addEventListener('deviceorientation', __qiblaWebListener, true);
  }

  function requestWebCompassPermission() {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(function (state) {
          if (state === 'granted') {
            const enableBtn = el('qiblaEnableBtn');
            if (enableBtn) enableBtn.classList.add('hidden');
            bindWebCompassListeners();
          }
        }).catch(function () {});
      } else {
        bindWebCompassListeners();
      }
    } catch (e) {}
  }

  function startQiblaCompass() {
    if (__qiblaCompassActive) return;
    __qiblaCompassActive = true;
    __qiblaHasReading = false;
    __qiblaSensorUnavailable = false;
    __qiblaWasAligned = false;
    __qiblaSmoothedHeading = null;
    __qiblaSmoothedUpright = null;
    syncQiblaViewModeUi();
    const TABS = VAKIT_TABS_I18N[CURRENT_LANG] || VAKIT_TABS_I18N.tr;
    const statusEl = el('qiblaStatusPill');
    const calibEl = el('qiblaCalibWarn');
    const enableBtn = el('qiblaEnableBtn');
    if (calibEl) calibEl.classList.add('hidden');
    if (statusEl) {
      statusEl.classList.remove('is-aligned', 'is-error');
      statusEl.textContent = TABS.waitingSensor;
    }

    if (window.NamazAndroid && typeof window.NamazAndroid.setCompassActive === 'function') {
      __qiblaNativeMode = true;
      if (enableBtn) enableBtn.classList.add('hidden');
      try {
        window.NamazAndroid.setCompassActive(true);
      } catch (e) {}
      return;
    }

    __qiblaNativeMode = false;
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      if (enableBtn) enableBtn.classList.remove('hidden');
    } else if (typeof window.DeviceOrientationEvent !== 'undefined') {
      if (enableBtn) enableBtn.classList.add('hidden');
      bindWebCompassListeners();
    } else {
      window.__namazOnCompassUnavailable();
    }
  }

  function stopQiblaCompass() {
    __qiblaCompassActive = false;
    __qiblaHasReading = false;
    if (__qiblaNativeMode && window.NamazAndroid && typeof window.NamazAndroid.setCompassActive === 'function') {
      try { window.NamazAndroid.setCompassActive(false); } catch (e) {}
    }
    __qiblaNativeMode = false;
    if (__qiblaWebAbsListener) {
      window.removeEventListener('deviceorientationabsolute', __qiblaWebAbsListener, true);
      __qiblaWebAbsListener = null;
    }
    if (__qiblaWebListener) {
      window.removeEventListener('deviceorientation', __qiblaWebListener, true);
      __qiblaWebListener = null;
    }
  }

  function initVakitlerView() {
    ensureVakitTabsDom();
    ensureVakitGpsControlDom();
    const catalog = getLocationsCatalog();
    const rawCountries = catalog.countries || [];
    if (!rawCountries.length) return;
    const countries = getSortedCountries(rawCountries);

    let savedLoc = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try {
        savedLoc = JSON.parse(window.NamazAndroid.getSelectedLocationJson());
      } catch (e) {}
    }

    const cCode = (savedLoc && savedLoc.countryCode) ? savedLoc.countryCode : countries[0].code;
    const countryObj = countries.find(function (c) { return c.code === cCode; }) || countries[0];
    const provinces = countryObj.provinces || [];
    const pName = (savedLoc && savedLoc.province) ? savedLoc.province : (provinces[0] ? provinces[0].name : '');
    const provinceObj = provinces.find(function (p) { return p.name === pName; }) || provinces[0];
    const districts = (provinceObj && provinceObj.districts) ? provinceObj.districts : [];
    const dName = (savedLoc && savedLoc.district) ? savedLoc.district : (districts[0] ? districts[0].name : '');

    populateSelect(
      el('vakitCountrySelect'),
      countries.map(function (c) { return { value: c.code, label: getCountryLabel(c.code, c.nameEn, c.nameTr) }; }),
      countryObj.code
    );
    populateSelect(
      el('vakitProvinceSelect'),
      provinces.map(function (p) { return { value: p.name, label: p.name }; }),
      provinceObj ? provinceObj.name : ''
    );
    populateSelect(
      el('vakitDistrictSelect'),
      districts.map(function (d) { return { value: d.name, label: d.name }; }),
      dName
    );

    initMethodSelector();
    renderPrayerTimesForCurrentLocation();
    switchVakitTab(__vakitActiveTab);
  }

  function onCountryChanged(countryCode) {
    const catalog = getLocationsCatalog();
    const countryObj = (catalog.countries || []).find(function (c) { return c.code === countryCode; });
    if (!countryObj) return;
    const provinces = countryObj.provinces || [];
    const firstProv = provinces[0];
    const districts = (firstProv && firstProv.districts) ? firstProv.districts : [];
    const firstDist = districts[0];

    populateSelect(
      el('vakitProvinceSelect'),
      provinces.map(function (p) { return { value: p.name, label: p.name }; }),
      firstProv ? firstProv.name : ''
    );
    populateSelect(
      el('vakitDistrictSelect'),
      districts.map(function (d) { return { value: d.name, label: d.name }; }),
      firstDist ? firstDist.name : ''
    );

    saveAndRenderVakitler(countryObj.code, firstProv ? firstProv.name : '', firstDist ? firstDist.name : '');
  }

  function onProvinceChanged(countryCode, provinceName) {
    const catalog = getLocationsCatalog();
    const countryObj = (catalog.countries || []).find(function (c) { return c.code === countryCode; });
    if (!countryObj) return;
    const provinceObj = (countryObj.provinces || []).find(function (p) { return p.name === provinceName; });
    if (!provinceObj) return;
    const districts = provinceObj.districts || [];
    const firstDist = districts[0];

    populateSelect(
      el('vakitDistrictSelect'),
      districts.map(function (d) { return { value: d.name, label: d.name }; }),
      firstDist ? firstDist.name : ''
    );

    saveAndRenderVakitler(countryObj.code, provinceObj.name, firstDist ? firstDist.name : '');
  }

  function saveAndRenderVakitler(countryCode, province, district) {
    if (!window.NamazAndroid || typeof window.NamazAndroid.setSelectedLocation !== 'function') return;
    try {
      const res = JSON.parse(window.NamazAndroid.setSelectedLocation(countryCode, province, district));
      if (res && res.ok) {
        renderVakitTimesResult(res.location, res.times);
      }
    } catch (e) {}
  }

  function runOfflineLocationSearch(queryRaw) {
    const UI = I18N.ui || {};
    const statusEl = el('vakitSearchStatus');
    const resultsEl = el('vakitSearchResults');
    if (!resultsEl) return;
    const q = (queryRaw || '').trim();
    if (q.length < 2) {
      resultsEl.innerHTML = '';
      resultsEl.classList.add('hidden');
      if (statusEl) statusEl.textContent = '';
      return;
    }
    if (!window.NamazAndroid || typeof window.NamazAndroid.searchOfflineLocations !== 'function') return;
    try {
      const res = JSON.parse(window.NamazAndroid.searchOfflineLocations(q));
      const list = (res && res.ok && Array.isArray(res.results)) ? res.results : [];
      renderSearchResultItems(list, false);
      if (statusEl) {
        statusEl.textContent = list.length ? fmt(UI.offlineFoundTpl, { n: list.length }) : UI.offlineNotFound;
      }
    } catch (e) {}
  }

  let __onlineSearchSeq = 0;

  function runOnlineLocationSearch() {
    const UI = I18N.ui || {};
    const input = el('vakitSearchInput');
    const statusEl = el('vakitSearchStatus');
    const resultsEl = el('vakitSearchResults');
    const q = input ? input.value.trim() : '';
    if (q.length < 2) {
      if (statusEl) statusEl.textContent = UI.searchMinChars;
      return;
    }
    if (!window.NamazAndroid || typeof window.NamazAndroid.searchOnlineLocationsAsync !== 'function') return;

    const mySeq = ++__onlineSearchSeq;
    if (statusEl) statusEl.textContent = UI.searchingOnline;
    if (resultsEl) resultsEl.classList.add('hidden');

    function handleOnlineResponse(raw) {
      if (mySeq !== __onlineSearchSeq) return;
      try {
        const res = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (res && res.ok && Array.isArray(res.results) && res.results.length) {
          renderSearchResultItems(res.results, true);
          if (statusEl) statusEl.textContent = fmt(UI.onlineFoundTpl, { n: res.results.length });
        } else {
          if (statusEl) statusEl.textContent = UI.onlineNotFound;
        }
      } catch (e) {
        if (statusEl) statusEl.textContent = UI.searchError;
      }
    }

    if (window.NamazAndroid.__isWebBridge === true) {
      try {
        const maybePromise = window.NamazAndroid.searchOnlineLocationsAsync(q, CURRENT_LANG);
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(handleOnlineResponse).catch(function () {
            if (mySeq === __onlineSearchSeq && statusEl) statusEl.textContent = UI.searchError;
          });
        } else {
          handleOnlineResponse(maybePromise);
        }
      } catch (e) {
        if (mySeq === __onlineSearchSeq && statusEl) statusEl.textContent = UI.searchError;
      }
    } else {
      callAndroidAsync('searchOnlineLocationsAsync', [q, CURRENT_LANG], null, null, 20000)
        .then(handleOnlineResponse)
        .catch(function () {
          if (mySeq === __onlineSearchSeq && statusEl) statusEl.textContent = UI.searchError;
        });
    }
  }

  function renderSearchResultItems(items, isOnline) {
    const resultsEl = el('vakitSearchResults');
    if (!resultsEl) return;
    resultsEl.innerHTML = '';
    if (!items || !items.length) {
      resultsEl.classList.add('hidden');
      return;
    }
    items.forEach(function (item) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vakit-search-item';
      const title = (item.district || item.province) + ' — ' + (item.province || '');
      const cLabel = getCountryLabel(item.countryCode, item.countryNameEn, item.countryNameTr);
      const sub = isOnline ? (item.displayName || (cLabel + ' (' + item.tz + ')')) : (cLabel + ' · ' + item.tz);
      btn.innerHTML =
        '<span class="vakit-search-item-title">' + escapeHtml(title) + '</span>' +
        '<span class="vakit-search-item-sub">' + escapeHtml(sub) + '</span>';
      btn.addEventListener('click', function () {
        applySearchedLocation(item);
      });
      resultsEl.appendChild(btn);
    });
    resultsEl.classList.remove('hidden');
  }

  function applySearchedLocation(item) {
    const UI = I18N.ui || {};
    const resultsEl = el('vakitSearchResults');
    const statusEl = el('vakitSearchStatus');
    if (resultsEl) resultsEl.classList.add('hidden');

    if (!item.isCustom) {
      const catalog = getLocationsCatalog();
      const countries = getSortedCountries(catalog.countries || []);
      const countryObj = countries.find(function (c) { return c.code === item.countryCode; });
      if (countryObj) {
        const provinces = countryObj.provinces || [];
        const provinceObj = provinces.find(function (p) { return p.name === item.province; }) || provinces[0];
        const districts = (provinceObj && provinceObj.districts) ? provinceObj.districts : [];
        populateSelect(el('vakitCountrySelect'), countries.map(function (c) { return { value: c.code, label: getCountryLabel(c.code, c.nameEn, c.nameTr) }; }), countryObj.code);
        populateSelect(el('vakitProvinceSelect'), provinces.map(function (p) { return { value: p.name, label: p.name }; }), provinceObj ? provinceObj.name : '');
        populateSelect(el('vakitDistrictSelect'), districts.map(function (d) { return { value: d.name, label: d.name }; }), item.district);
      }
      saveAndRenderVakitler(item.countryCode, item.province, item.district);
      if (statusEl) statusEl.textContent = fmt(UI.selectedLocTpl, { prov: item.province, dist: item.district });
    } else if (window.NamazAndroid && typeof window.NamazAndroid.setCustomLocation === 'function') {
      try {
        const res = JSON.parse(window.NamazAndroid.setCustomLocation(
          item.countryCode || 'XX',
          item.countryNameTr || item.countryCode || '',
          item.countryNameEn || item.countryCode || '',
          item.province || '',
          item.district || '',
          Number(item.lat),
          Number(item.lng),
          item.tz || ''
        ));
        if (res && res.ok) {
          renderVakitTimesResult(res.location, res.times);
          if (statusEl) statusEl.textContent = fmt(UI.selectedCustomLocTpl, { prov: res.location.province, dist: res.location.district });
        }
      } catch (e) {}
    }
  }

  function renderPrayerTimesForCurrentLocation() {
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return;
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (res && res.ok) {
        renderVakitTimesResult(res.location, res.times);
      }
    } catch (e) {}
  }

  function renderVakitTimesResult(loc, times) {
    invalidateNextVakitCache();
    const UI = I18N.ui || {};
    if (!loc || !times) return;
    if (loc.tz || times.timeZoneId) {
      __kayitSelectedTz = String(times.timeZoneId || loc.tz || '');
      if (appState.currentView === 'namazKayitView') {
        syncKayitClockInputsToDeviceNow(true);
      }
    }
    const methodCode = times.calcMethod || loc.calcMethod || 'DIYANET';
    const methodLabel = METHOD_SHORT[methodCode] || methodCode;
    const tzPill = el('vakitTzPill');
    if (tzPill) tzPill.textContent = fmt(UI.tzPillTpl, { tz: times.timeZoneId, method: methodLabel });

    if (el('vakitTabPanelCalendar') && __vakitActiveTab === 'calendar') {
      renderVakitCalendar();
    }
    if (el('vakitTabPanelCompass')) {
      renderQiblaLocationMeta();
    }
  }

  const VAKIT_LABELS = I18N.vakitLabels || {};

  const STATUS_LABELS_15 = {
    tr: { on_time_30: 'İlk 30 dk', in_time: '31-60 dk', after_60: '60 dk+' },
    en: { on_time_30: '0-30 min', in_time: '31-60 min', after_60: '60 min+' },
    ru: { on_time_30: '0–30 мин', in_time: '31–60 мин', after_60: '60 мин+' },
    ar: { on_time_30: 'أول 30 د', in_time: '31–60 د', after_60: 'بعد 60 د' },
    de: { on_time_30: '0–30 Min.', in_time: '31–60 Min.', after_60: '60 Min.+' },
    fr: { on_time_30: '0–30 min', in_time: '31–60 min', after_60: '60 min+' },
    es: { on_time_30: '0–30 min', in_time: '31–60 min', after_60: '60 min+' },
    pt: { on_time_30: '0–30 min', in_time: '31–60 min', after_60: '60 min+' },
    zh: { on_time_30: '前30分钟', in_time: '31-60分钟', after_60: '60分钟+' },
    ku: { on_time_30: '0–30 dq', in_time: '31–60 dq', after_60: '60 dq+' },
    hi: { on_time_30: '0-30 मि.', in_time: '31-60 मि.', after_60: '60 मि.+' },
    ur: { on_time_30: '0–30 منٹ', in_time: '31–60 منٹ', after_60: '60 منٹ+' },
    bn: { on_time_30: '০-৩০ মি.', in_time: '৩১-৬০ মি.', after_60: '৬০ মি.+' },
    id: { on_time_30: '0-30 mnt', in_time: '31-60 mnt', after_60: '60 mnt+' },
    ko: { on_time_30: '0~30분', in_time: '31~60분', after_60: '60분+' },
    sq: { on_time_30: "30 min e parë", in_time: "31-60 min", after_60: "60 min+" },
    az: { on_time_30: "İlk 30 dəq", in_time: "31-60 dəq", after_60: "60 dəq+" },
    bg: { on_time_30: "Първите 30 мин", in_time: "31-60 мин", after_60: "Над 60 мин" },
    fa: { on_time_30: "30 دقیقه اول", in_time: "31 تا 60 دقیقه", after_60: "پس از 60 دقیقه" },
    fil: { on_time_30: "Unang 30 min", in_time: "31-60 min", after_60: "60 min+" },
    hr: { on_time_30: "Prvih 30 min", in_time: "31–60 min", after_60: "60+ min" },
    he: { on_time_30: "30 דק׳ ראשונות", in_time: "31-60 דק׳", after_60: "60 דק׳+" },
    it: { on_time_30: "Primi 30 min", in_time: "31-60 min", after_60: "60 min+" },
    ja: { on_time_30: "30分以内", in_time: "31〜60分", after_60: "60分以降" },
    ky: { on_time_30: "Алгачкы 30 мүн", in_time: "31–60 мүн", after_60: "60 мүн+" },
    ms: { on_time_30: "30 min pertama", in_time: "31-60 min", after_60: "60 min+" },
    uz: { on_time_30: "Ilk 30 daq", in_time: "31-60 daq", after_60: "60 daq+" },
    ps: { on_time_30: "لومړۍ 30 دق", in_time: "31-60 دق", after_60: "له 60 دق زیات" },
    sw: { on_time_30: "Dakika 30 za kwanza", in_time: "Dakika 31-60", after_60: "Dakika 60+" },
    el: { on_time_30: "Πρώτα 30 λ.", in_time: "31-60 λ.", after_60: "60 λ.+" }
  };

  const _curStatusMap = STATUS_LABELS_15[CURRENT_LANG] || STATUS_LABELS_15.tr;
  const STATUS_LABELS = {
    on_time_30: _curStatusMap.on_time_30,
    in_time: _curStatusMap.in_time,
    after_60: _curStatusMap.after_60,
    qada: _curStatusMap.after_60
  };

  const SCORING_RULES_I18N = {
    tr: {
      errExpired: 'Bu namazın vakti geçmiştir; yalnızca içinde bulunulan aktif vakit kaydedilebilir.'
    },
    en: {
      errExpired: 'This prayer time has already passed; only the current active prayer can be recorded.'
    },
    ru: {
      errExpired: 'Время этого намаза уже прошло; можно записать только текущий активный намаз.'
    },
    ar: {
      errExpired: 'انتهى وقت هذه الصلاة؛ يمكن تسجيل الوقت النشط الحالي فقط.'
    },
    de: {
      errExpired: 'Diese Gebetszeit ist bereits abgelaufen; es kann nur das aktuell aktive Gebet gespeichert werden.'
    },
    fr: {
      errExpired: 'L\'horaire de cette prière est dépassé ; seule la prière actuellement active peut être enregistrée.'
    },
    es: {
      errExpired: 'El horario de esta oración ya ha finalizado; solo se puede registrar la oración activa actual.'
    },
    pt: {
      errExpired: 'O horário desta oração já passou; apenas a oração ativa no momento pode ser registrada.'
    },
    zh: {
      errExpired: '该礼拜时段已过，仅可记录当前进行中的礼拜。'
    },
    ku: {
      errExpired: 'Dema vê nimêjê derbas bûye; tenê nimêja çalak a niha dikare were tomarkirin.'
    },
    hi: {
      errExpired: 'इस नमाज़ का समय समाप्त हो चुका है; केवल वर्तमान सक्रिय नमाज़ ही दर्ज की जा सकती है।'
    },
    ur: {
      errExpired: 'اس نماز کا وقت گزر چکا ہے؛ صرف موجودہ فعال نماز ہی درج کی جا سکتی ہے۔'
    },
    bn: {
      errExpired: 'এই নামাজের ওয়াক্ত শেষ হয়ে গেছে; শুধুমাত্র বর্তমান সক্রিয় ওয়াক্তই সংরক্ষণ করা যাবে।'
    },
    id: {
      errExpired: 'Waktu salat ini telah berlalu; hanya waktu salat aktif saat ini yang dapat dicatat.'
    },
    ko: {
      errExpired: '이 예배의 시간이 지났습니다. 현재 활성화된 예배만 기록할 수 있습니다.'
    },
    sq: { errExpired: "Koha e këtij namazi ka kaluar; mund të regjistrohet vetëm namazi i kohës aktive aktuale." },
    az: { errExpired: "Bu namazın vaxtı keçmişdir; yalnız hal-hazırda davam edən aktiv vaxt qeyd edilə bilər." },
    bg: { errExpired: "Времето за този намаз е изтекло; може да се записва само текущото активно време." },
    fa: { errExpired: "وقت این نماز گذشته است؛ تنها وقت فعال کنونی قابل ثبت است." },
    fil: { errExpired: "Lumipas na ang oras ng salah na ito; tanging ang kasalukuyang aktibong oras lamang ang maaaring itala." },
    hr: { errExpired: "Vrijeme ovog namaza je isteklo; može se spremiti samo trenutačno aktivno namasko vrijeme." },
    he: { errExpired: "זמן תפילה זו כבר עבר; ניתן לתעד רק את זמן התפילה הפעיל כעת." },
    it: { errExpired: "L'orario di questa preghiera è terminato; è possibile registrare solo l'orario attivo corrente." },
    ja: { errExpired: "この礼拝の時間は過ぎています。現在のアクティブな礼拝時間のみ記録できます。" },
    ky: { errExpired: "Бул намаздын убактысы өтүп кеткен; учурдагы активдүү убакыт гана катталат." },
    ms: { errExpired: "Waktu solat ini telah tamat; hanya waktu solat semasa yang aktif boleh direkodkan." },
    uz: { errExpired: "Bu namozning vaqti oʻtib ketgan; faqat hozirgi faol vaqtni qayd etish mumkin." },
    ps: { errExpired: "د دې لمانځه وخت تېر شوی دی؛ یوازې روان فعال وخت ثبتېدای شي." },
    sw: { errExpired: "Wakati wa swala hii umeshapita; ni wakati unaoendelea sasa pekee unaoweza kuhifadhiwa." },
    el: { errExpired: "Η ώρα αυτής της προσευχής έχει παρέλθει· μπορεί να καταγραφεί μόνο η τρέχουσα ενεργή ώρα." }
  };

  const REG_REPEAT_WARN_I18N = {
    tr: {
      title: 'Bilgilendirme',
      message: 'Yukarıdaki "Seçiniz" menüsünde kayıtlı kullanıcı adınız varsa yeni numara oluşturmayınız; listeden seçiniz. Başka bir kullanıcı ekleyecekseniz "Oluştur" butonuna bir daha basınız.',
      okBtn: 'Tamam'
    },
    en: {
      title: 'Notice',
      message: 'If your registered user name is already in the "Select" menu above, do not create a new number; please select it from the list. If you want to add another user, press the "Create" button once more.',
      okBtn: 'OK'
    },
    ru: {
      title: 'Внимание',
      message: 'Если ваше зарегистрированное имя уже есть в меню «Выберите» выше, не создавайте новый номер — выберите его из списка. Если вы хотите добавить другого пользователя, нажмите кнопку «Создать» ещё раз.',
      okBtn: 'Понятно'
    },
    ar: {
      title: 'تنبيه',
      message: 'إذا كان اسم المستخدم المسجل لديك موجودًا في قائمة «اختر» أعلاه، فلا تنشئ رقمًا جديدًا؛ يرجى اختياره من القائمة. إذا كنت تريد إضافة مستخدم آخر، فاضغط على زر «إنشاء» مرة أخرى.',
      okBtn: 'حسنًا'
    },
    de: {
      title: 'Hinweis',
      message: 'Wenn Ihr registrierter Benutzername bereits oben im Menü „Auswählen“ steht, erstellen Sie bitte keine neue Nummer, sondern wählen Sie ihn aus der Liste aus. Wenn Sie einen weiteren Benutzer hinzufügen möchten, drücken Sie erneut auf „Erstellen“.',
      okBtn: 'OK'
    },
    fr: {
      title: 'Information',
      message: 'Si votre nom d\'utilisateur enregistré figure déjà dans le menu « Sélectionner » ci-dessus, ne créez pas de nouveau numéro ; sélectionnez-le dans la liste. Si vous souhaitez ajouter un autre utilisateur, appuyez une nouvelle fois sur le bouton « Créer ».',
      okBtn: 'OK'
    },
    es: {
      title: 'Aviso',
      message: 'Si tu nombre de usuario registrado ya aparece en el menú «Seleccionar» de arriba, no crees un número nuevo; selecciónalo de la lista. Si deseas agregar otro usuario, pulsa el botón «Crear» una vez más.',
      okBtn: 'Entendido'
    },
    pt: {
      title: 'Aviso',
      message: 'Se o seu nome de usuário cadastrado já estiver no menu «Selecione» acima, não crie um novo número; selecione-o na lista. Se quiser adicionar outro usuário, toque no botão «Criar» mais uma vez.',
      okBtn: 'OK'
    },
    zh: {
      title: '提示',
      message: '如果上方“请选择”菜单中已有您已注册的用户名，请勿重复创建新编号，请直接从列表中选择。如需添加其他用户，请再次点击“创建”按钮。',
      okBtn: '知道了'
    },
    ku: {
      title: 'Agahdarî',
      message: 'Heke navê bikarhênerê we yê tomarkirî di lîsteya «Hilbijêre» ya jorîn de hebe, hejmareke nû çênekin; ji lîsteyê hilbijêrin. Heke hûn dixwazin bikarhênerekî din lê zêde bikin, careke din pêl bişkojka «Biafirîne» bikin.',
      okBtn: 'Baş e'
    },
    hi: {
      title: 'सूचना',
      message: 'यदि ऊपर "चुनें" मेनू में आपका पंजीकृत उपयोगकर्ता नाम पहले से मौजूद है, तो नया नंबर न बनाएं; कृपया सूची से चुनें। यदि आप कोई अन्य उपयोगकर्ता जोड़ना चाहते हैं, तो "बनाएं" बटन पर एक बार फिर टैप करें।',
      okBtn: 'ठीक है'
    },
    ur: {
      title: 'اطلاع',
      message: 'اگر اوپر «منتخب کریں» مینو میں آپ کا رجسٹرڈ صارف نام پہلے سے موجود ہے، تو نیا نمبر نہ بنائیں؛ فہرست سے منتخب کریں۔ اگر آپ کوئی دوسرا صارف شامل کرنا چاہتے ہیں، تو «بنائیں» بٹن پر ایک بار پھر دبائیں۔',
      okBtn: 'ٹھیک ہے'
    },
    bn: {
      title: 'বিজ্ঞপ্তি',
      message: 'উপরের "নির্বাচন করুন" মেনুতে আপনার নিবন্ধিত ব্যবহারকারীর নাম আগে থেকেই থাকলে নতুন নম্বর তৈরি করবেন না; তালিকা থেকে নির্বাচন করুন। আপনি যদি অন্য একজন ব্যবহারকারী যোগ করতে চান, তবে "তৈরি করুন" বোতামে আরও একবার চাপুন।',
      okBtn: 'ঠিক আছে'
    },
    id: {
      title: 'Pemberitahuan',
      message: 'Jika nama pengguna terdaftar Anda sudah ada di menu "Pilih" di atas, jangan membuat nomor baru; silakan pilih dari daftar. Jika Anda ingin menambahkan pengguna lain, tekan tombol "Buat" sekali lagi.',
      okBtn: 'Oke'
    },
    ko: {
      title: '안내',
      message: '위의 "선택하세요" 메뉴에 이미 등록된 사용자 이름이 있다면 새 번호를 만들지 말고 목록에서 선택해 주세요. 다른 사용자를 추가하려면 "생성" 버튼을 한 번 더 눌러 주세요.',
      okBtn: '확인'
    },
    sq: {
      title: "Njoftim",
      message: "Nëse emri juaj i përdoruesit gjendet tashmë në menynë \"Zgjidhni\" më lart, mos krijoni numër të ri; zgjidheni nga lista. Nëse do të shtoni një përdorues tjetër, shtypni përsëri butonin \"Krijo\".",
      okBtn: "Në rregull"
    },
    az: {
      title: "Məlumatlandırma",
      message: "Yuxarıdakı \"Seçin\" menyusunda qeydiyyatlı istifadəçi adınız varsa yeni nömrə yaratmayın; siyahıdan seçin. Başqa bir istifadəçi əlavə edəcəksinizsə \"Yarat\" düyməsinə bir dəfə daha basın.",
      okBtn: "Oldu"
    },
    bg: {
      title: "Информация",
      message: "Ако вашето потребителско име вече е записано в менюто „Изберете“ по-горе, не създавайте нов номер, а го изберете от списъка. Ако желаете да добавите друг потребител, натиснете бутона „Създай“ още веднъж.",
      okBtn: "Добре"
    },
    fa: {
      title: "اطلاع‌رسانی",
      message: "اگر نام کاربری شما در فهرست «انتخاب کنید» بالا موجود است، کد جدید نسازید و آن را از فهرست انتخاب کنید. اگر قصد افزودن کاربر دیگری را دارید، یک بار دیگر دکمه «ایجاد» را بزنید.",
      okBtn: "تأیید"
    },
    fil: {
      title: "Impormasyon",
      message: "Kung nakarehistro na ang iyong username sa menu na \"Pumili\" sa itaas, huwag nang gumawa ng bagong numero; piliin lamang ito sa listahan. Kung magdadagdag ka ng ibang user, pindutin muli ang button na \"Gumawa\".",
      okBtn: "OK"
    },
    hr: {
      title: "Obavijest",
      message: "Ako je vaše korisničko ime već na gornjem padajućem izborniku „Odaberite”, nemojte izrađivati novi broj nego ga odaberite s popisa. Ako želite dodati drugog korisnika, pritisnite gumb „Izradi” još jednom.",
      okBtn: "U redu"
    },
    he: {
      title: "הודעה",
      message: "אם שם המשתמש הרשום שלכם כבר מופיע בתפריט ״בחרו״ למעלה, אל תיצרו מספר חדש אלא בחרו אותו מהרשימה. אם ברצונכם להוסיף משתמש אחר, לחצו שוב על כפתור היצירה.",
      okBtn: "אישור"
    },
    it: {
      title: "Informazione",
      message: "Se il tuo nome utente è già presente nel menu «Seleziona» qui sopra, non creare un nuovo codice ma selezionalo dall'elenco. Se desideri aggiungere un altro utente, premi di nuovo il pulsante «Crea».",
      okBtn: "OK"
    },
    ja: {
      title: "ご案内",
      message: "上の「選択してください」メニューにすでに登録済みのユーザー名がある場合は、新しく作成せずリストから選択してください。別のユーザーを追加する場合は、もう一度「作成」ボタンを押してください。",
      okBtn: "OK"
    },
    ky: {
      title: "Маалымат",
      message: "Жогорудагы «Тандаңыз» тизмесинде катталган колдонуучу атыңыз бар болсо, жаңы номер түзбөңүз; тизмеден тандаңыз. Башка колдонуучу кошкуңуз келсе, «Түзүү» баскычын дагы бир жолу басыңыз.",
      okBtn: "Макул"
    },
    ms: {
      title: "Makluman",
      message: "Jika nama pengguna anda sudah tersenarai dalam menu \"Sila pilih\" di atas, jangan jana nombor baharu; pilih sahaja daripada senarai. Jika anda ingin menambah pengguna lain, tekan butang \"Jana\" sekali lagi.",
      okBtn: "OK"
    },
    uz: {
      title: "Maʼlumot",
      message: "Yuqoridagi \"Tanlang\" roʻyxatida saqlangan foydalanuvchi nomingiz mavjud boʻlsa, yangi raqam yaratmang; roʻyxatdan tanlang. Boshqa foydalanuvchi qoʻshmoqchi boʻlsangiz, \"Yaratish\" tugmasini yana bir bor bosing.",
      okBtn: "Tushunarli"
    },
    ps: {
      title: "خبرتیا",
      message: "که ستاسو ثبت شوی کارن نوم په پورتني «وټاکئ» لېست کې شته، نو نوې شمېره مه جوړوئ؛ له لېست څخه یې وټاکئ. که غواړئ بل کاروونکی ورزیات کړئ، د «جوړول» تڼۍ یو ځل بیا کېکاږئ.",
      okBtn: "سمه ده"
    },
    sw: {
      title: "Taarifa",
      message: "Iwapo jina lako la mtumiaji tayari lipo kwenye orodha ya \"Chagua\" hapo juu, usiunde nambari mpya; lichague kutoka kwenye orodha. Kama unataka kuongeza mtumiaji mwingine, bonyeza kitufe cha \"Unda\" mara nyingine tena.",
      okBtn: "Sawa"
    },
    el: {
      title: "Ενημέρωση",
      message: "Εάν το όνομα χρήστη σας υπάρχει ήδη στη λίστα «Επιλέξτε» παραπάνω, μην δημιουργήσετε νέο κωδικό· επιλέξτε το από τη λίστα. Εάν θέλετε να προσθέσετε άλλον χρήστη, πατήστε ξανά το κουμπί «Δημιουργία».",
      okBtn: "Εντάξει"
    }
  };

  let __regRepeatWarnDismissed = false;

  function hasSavedRegisteredUsers() {
    const sel = el('kayitCodeSelect');
    if (sel && sel.options) {
      for (let i = 0; i < sel.options.length; i += 1) {
        if (/^\d{10}$/.test(String(sel.options[i].value || '').trim())) return true;
      }
    }
    if (window.NamazAndroid && typeof window.NamazAndroid.getProfilesJson === 'function') {
      try {
        const list = JSON.parse(window.NamazAndroid.getProfilesJson());
        if (Array.isArray(list) && list.length > 0) return true;
      } catch (e) {}
    }
    return false;
  }

  function showRegRepeatWarningModal() {
    const W = REG_REPEAT_WARN_I18N[CURRENT_LANG] || REG_REPEAT_WARN_I18N.tr;
    let modal = el('regRepeatWarnModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'regRepeatWarnModal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.style.cssText = 'position:fixed;inset:0;z-index:10010;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:16px;';
      modal.innerHTML =
        '<div style="width:100%;max-width:400px;background:var(--background,#fbfbfd);color:var(--on-surface,#1d1d1f);border:1px solid var(--outline-variant,rgba(0,0,0,0.12));border-radius:16px;padding:20px;box-shadow:0 16px 40px rgba(0,0,0,0.28);display:flex;flex-direction:column;gap:12px;">' +
          '<h3 id="regRepeatWarnTitle" style="margin:0;font-size:1.08rem;font-weight:700;">' + escapeHtml(W.title) + '</h3>' +
          '<p id="regRepeatWarnMsg" style="margin:0;font-size:0.95rem;line-height:1.5;color:var(--on-surface-variant,#6e6e73);">' + escapeHtml(W.message) + '</p>' +
          '<div style="display:flex;justify-content:flex-end;margin-top:4px;">' +
            '<button id="regRepeatWarnOkBtn" type="button" class="btn-primary" style="min-width:110px;">' + escapeHtml(W.okBtn) + '</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
      const closeModal = function () {
        __regRepeatWarnDismissed = true;
        modal.classList.add('hidden');
        modal.style.display = 'none';
      };
      const okBtn = el('regRepeatWarnOkBtn');
      if (okBtn) okBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeModal();
      });
    } else {
      const tEl = el('regRepeatWarnTitle');
      const mEl = el('regRepeatWarnMsg');
      const bEl = el('regRepeatWarnOkBtn');
      if (tEl) tEl.textContent = W.title;
      if (mEl) mEl.textContent = W.message;
      if (bEl) bEl.textContent = W.okBtn;
      modal.classList.remove('hidden');
      modal.style.display = 'flex';
    }
  }

  function toggleRegAccordionPanel(forceOpen) {
    const panel = el('regAccordionPanel');
    if (!panel) return;
    const shouldOpen = (typeof forceOpen === 'boolean') ? forceOpen : panel.classList.contains('hidden');
    if (shouldOpen) {
      panel.classList.remove('hidden');
      panel.style.display = 'block';
      setTimeout(function () {
        try {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (_) {}
      }, 60);
    } else {
      panel.classList.add('hidden');
      panel.style.display = 'none';
    }
  }

  function handleRegCreateBtnClick() {
    if (hasSavedRegisteredUsers() && !__regRepeatWarnDismissed) {
      showRegRepeatWarningModal();
      return;
    }
    createNewPersonalProfile();
  }

  function getScoreBadgeClass(score) {
    if (score >= 100) return 'score-100';
    if (score >= 80) return 'score-80';
    return 'score-50';
  }

  const __namazPendingCallbacks = {};
  let __namazCallbackSeq = 0;

  window.__namazResolveCallback = function (callbackId, jsonPayload) {
    const entry = __namazPendingCallbacks[callbackId];
    if (!entry) return;
    delete __namazPendingCallbacks[callbackId];
    if (entry.timer) clearTimeout(entry.timer);
    try {
      const parsed = typeof jsonPayload === 'string' ? JSON.parse(jsonPayload) : jsonPayload;
      entry.resolve(parsed);
    } catch (e) {
      entry.resolve({ ok: false, error: 'CLOUD_UNAVAILABLE' });
    }
  };

  function callAndroidAsync(asyncMethod, args, fallbackSyncMethod, fallbackArgs, timeoutMs) {
    return new Promise(function (resolve) {
      if (window.NamazAndroid && typeof window.NamazAndroid[asyncMethod] === 'function') {
        __namazCallbackSeq += 1;
        const cbId = 'cb_' + Date.now() + '_' + __namazCallbackSeq;
        const timer = setTimeout(function () {
          if (__namazPendingCallbacks[cbId]) {
            delete __namazPendingCallbacks[cbId];
            resolve({ ok: false, error: 'CLOUD_TIMEOUT' });
          }
        }, timeoutMs || 25000);
        __namazPendingCallbacks[cbId] = { resolve: resolve, timer: timer };
        try {
          const callArgs = Array.isArray(args) ? args.slice() : [];
          callArgs.push(cbId);
          window.NamazAndroid[asyncMethod].apply(window.NamazAndroid, callArgs);
        } catch (e) {
          clearTimeout(timer);
          delete __namazPendingCallbacks[cbId];
          resolve({ ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
        return;
      }
      if (window.NamazAndroid && fallbackSyncMethod && typeof window.NamazAndroid[fallbackSyncMethod] === 'function') {
        try {
          const res = JSON.parse(window.NamazAndroid[fallbackSyncMethod].apply(window.NamazAndroid, fallbackArgs || args || []));
          resolve(res);
        } catch (e) {
          resolve({ ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
        return;
      }
      resolve({ ok: false, error: 'BRIDGE_UNAVAILABLE' });
    });
  }

  let __eligReqSeq = 0;
  let __kayitReportSeq = 0;
  let __eduReqSeq = 0;
  let __syncBannerTimer = null;

  function updatePendingSyncBadge(pendingCountOverride, syncedProfiles, syncedRecords, online) {
    const UI = I18N.ui || {};
    const badge = el('kayitSyncBadge');
    if (!badge) return;
    let pending = typeof pendingCountOverride === 'number' ? pendingCountOverride : 0;
    if (typeof pendingCountOverride !== 'number' && window.NamazAndroid && typeof window.NamazAndroid.getPendingSyncCount === 'function') {
      try {
        pending = Number(window.NamazAndroid.getPendingSyncCount()) || 0;
      } catch (e) {}
    }
    if (__syncBannerTimer) {
      clearTimeout(__syncBannerTimer);
      __syncBannerTimer = null;
    }
    if (pending > 0) {
      badge.classList.remove('hidden');
      badge.style.background = 'rgba(245, 158, 11, 0.14)';
      badge.style.color = '#b45309';
      badge.textContent = online === false ? fmt(UI.syncOfflineTpl, { n: pending }) : fmt(UI.syncPendingTpl, { n: pending });
    } else if ((syncedProfiles || 0) > 0 || (syncedRecords || 0) > 0) {
      badge.classList.remove('hidden');
      badge.style.background = 'rgba(16, 185, 129, 0.14)';
      badge.style.color = '#047857';
      badge.textContent = UI.syncSuccess;
      __syncBannerTimer = setTimeout(function () {
        if (el('kayitSyncBadge')) el('kayitSyncBadge').classList.add('hidden');
      }, 5000);
    } else {
      badge.classList.add('hidden');
      badge.textContent = '';
    }
  }

  window.__namazOnSyncCompleted = function (payloadStr) {
    try {
      const data = typeof payloadStr === 'string' ? JSON.parse(payloadStr) : payloadStr;
      if (!data) return;
      updatePendingSyncBadge(
        typeof data.remainingPending === 'number' ? data.remainingPending : undefined,
        data.syncedProfiles || 0,
        data.syncedRecords || 0,
        data.online
      );
      if ((data.syncedProfiles || 0) > 0 || (data.syncedRecords || 0) > 0) {
        if (appState.currentView === 'namazKayitView') {
          const codeSel = el('kayitCodeSelect');
          if (codeSel && /^\d{10}$/.test(codeSel.value.trim())) {
            loadKayitProfileAndRecords(true);
          } else {
            refreshKayitEligibility();
          }
        }
        if (appState.currentView === 'egitimciView' && eduState && eduState.report) {
          queryEducatorReport(true);
        }
      }
    } catch (e) {}
  };

  function triggerBackgroundSync() {
    if (!window.NamazAndroid || typeof window.NamazAndroid.syncPendingDataAsync !== 'function') return;
    callAndroidAsync('syncPendingDataAsync', [CURRENT_LANG], null, null).then(function (res) {
      if (res && res.ok) {
        window.__namazOnSyncCompleted(res);
      }
    }).catch(function () {});
  }

  const kayitState = {
    report: null,
    pageIndex: 0,
    pageSize: 10,
    selectedKey: '',
    activeUserCode: '',
    activeUserLabel: ''
  };
  let __kayitEligibilityTimer = null;

  function getKayitRecordKey(rec) {
    if (!rec) return '';
    return (rec.prayerDate || '') + '_' + (rec.vakitKey || '');
  }

  function hideKayitUserDeleteConfirm() {
    const box = el('kayitUserDeleteConfirmBox');
    const txt = el('kayitUserDeleteConfirmText');
    if (box) box.classList.add('hidden');
    if (txt) txt.textContent = '';
  }

  function hideKayitDeleteConfirm() {
    const box = el('kayitDeleteConfirmBox');
    const txt = el('kayitDeleteConfirmText');
    if (box) box.classList.add('hidden');
    if (txt) txt.textContent = '';
  }

  function clearKayitRecordFeedback() {
    const rs = el('kayitRecordStatus');
    const re = el('kayitRecordError');
    if (rs) {
      rs.textContent = '';
      rs.classList.remove('is-save-confirm');
    }
    if (re) re.textContent = '';
  }

  const KAYIT_UX_I18N = {
    tr: {
      autoClockNote: 'Tarih ve saat seçili konumun saat dilimine göre otomatik belirlenir.',
      targetPrefix: 'Kayıt yapılacak profil:',
      targetEmpty: 'Kayıt için yukarıdan profil seçin veya aşağıdan yeni profil oluşturun.',
      savedToastCloudTpl: '+{score} puan kaydedildi · {vakit}',
      savedToastLocalTpl: '+{score} puan yerelde kaydedildi · {vakit}'
    },
    en: {
      autoClockNote: 'Date and time are set automatically from your selected location\'s time zone.',
      targetPrefix: 'Logging for:',
      targetEmpty: 'Select a profile above or create a new profile below to log.',
      savedToastCloudTpl: '+{score} pts saved · {vakit}',
      savedToastLocalTpl: '+{score} pts saved locally · {vakit}'
    },
    ru: {
      autoClockNote: 'Дата и время устанавливаются автоматически по часовому поясу выбранного местоположения.',
      targetPrefix: 'Запись для профиля:',
      targetEmpty: 'Выберите профиль выше или создайте новый профиль ниже.',
      savedToastCloudTpl: '+{score} б. сохранено · {vakit}',
      savedToastLocalTpl: '+{score} б. сохранено локально · {vakit}'
    },
    ar: {
      autoClockNote: 'يتم ضبط التاريخ والوقت تلقائيًا حسب المنطقة الزمنية للموقع المحدد.',
      targetPrefix: 'التسجيل للملف الشخصي:',
      targetEmpty: 'اختر ملفًا شخصيًا من الأعلى أو أنشئ ملفًا جديدًا من الأسفل.',
      savedToastCloudTpl: 'تم حفظ +{score} نقطة · {vakit}',
      savedToastLocalTpl: 'تم حفظ +{score} نقطة محليًا · {vakit}'
    },
    de: {
      autoClockNote: 'Datum und Uhrzeit werden automatisch anhand der Zeitzone Ihres Standorts festgelegt.',
      targetPrefix: 'Speichern für Profil:',
      targetEmpty: 'Wählen Sie oben ein Profil aus oder erstellen Sie unten ein neues Profil.',
      savedToastCloudTpl: '+{score} Pkt. gespeichert · {vakit}',
      savedToastLocalTpl: '+{score} Pkt. lokal gespeichert · {vakit}'
    },
    fr: {
      autoClockNote: 'La date et l\'heure sont définies automatiquement selon le fuseau horaire du lieu choisi.',
      targetPrefix: 'Enregistrement pour :',
      targetEmpty: 'Sélectionnez un profil ci-dessus ou créez un nouveau profil ci-dessous.',
      savedToastCloudTpl: '+{score} pts enregistrés · {vakit}',
      savedToastLocalTpl: '+{score} pts enregistrés localement · {vakit}'
    },
    es: {
      autoClockNote: 'La fecha y la hora se ajustan automáticamente según la zona horaria de tu ubicación.',
      targetPrefix: 'Registrando para:',
      targetEmpty: 'Selecciona un perfil arriba o crea un perfil nuevo abajo.',
      savedToastCloudTpl: '+{score} pts guardados · {vakit}',
      savedToastLocalTpl: '+{score} pts guardados localmente · {vakit}'
    },
    pt: {
      autoClockNote: 'A data e a hora são definidas automaticamente pelo fuso horário do local selecionado.',
      targetPrefix: 'Registrando para:',
      targetEmpty: 'Selecione um perfil acima ou crie um novo perfil abaixo.',
      savedToastCloudTpl: '+{score} pts salvos · {vakit}',
      savedToastLocalTpl: '+{score} pts salvos localmente · {vakit}'
    },
    zh: {
      autoClockNote: '日期和时间将根据所选地点的时区自动设定。',
      targetPrefix: '当前记录用户：',
      targetEmpty: '请先在上方选择用户，或在下方创建新用户。',
      savedToastCloudTpl: '已保存 +{score} 分 · {vakit}',
      savedToastLocalTpl: '已在本地保存 +{score} 分 · {vakit}'
    },
    ku: {
      autoClockNote: 'Dîrok û saet li gorî herêma demê ya cihê bijartî bixweber tên diyarkirin.',
      targetPrefix: 'Tomarkirin ji bo:',
      targetEmpty: 'Ji jor profîlekê hilbijêrin an li jêr profîleke nû biafirînin.',
      savedToastCloudTpl: '+{score} puan hatin tomarkirin · {vakit}',
      savedToastLocalTpl: '+{score} puan li herêmî hatin tomarkirin · {vakit}'
    },
    hi: {
      autoClockNote: 'तारीख और समय आपके चुने हुए स्थान के समय क्षेत्र के अनुसार स्वतः सेट होते हैं।',
      targetPrefix: 'इसके लिए दर्ज किया जा रहा है:',
      targetEmpty: 'ऊपर से प्रोफ़ाइल चुनें या नीचे नई प्रोफ़ाइल बनाएँ।',
      savedToastCloudTpl: '+{score} अंक सहेजे गए · {vakit}',
      savedToastLocalTpl: '+{score} अंक स्थानीय रूप से सहेजे गए · {vakit}'
    },
    ur: {
      autoClockNote: 'تاریخ اور وقت آپ کے منتخب کردہ مقام کے ٹائم زون کے مطابق خودکار طور پر مقرر ہوتے ہیں۔',
      targetPrefix: 'ریکارڈ اس پروفائل کے لیے:',
      targetEmpty: 'اوپر سے پروفائل منتخب کریں یا نیچے نئی پروفائل بنائیں۔',
      savedToastCloudTpl: '+{score} پوائنٹس محفوظ ہو گئے · {vakit}',
      savedToastLocalTpl: '+{score} پوائنٹس مقامی طور پر محفوظ ہو گئے · {vakit}'
    },
    bn: {
      autoClockNote: 'তারিখ ও সময় আপনার নির্বাচিত স্থানের টাইম জোন অনুযায়ী স্বয়ংক্রিয়ভাবে নির্ধারিত হয়।',
      targetPrefix: 'যে প্রোফাইলের জন্য সংরক্ষণ:',
      targetEmpty: 'উপর থেকে প্রোফাইল নির্বাচন করুন অথবা নিচে নতুন প্রোফাইল তৈরি করুন।',
      savedToastCloudTpl: '+{score} পয়েন্ট সংরক্ষিত · {vakit}',
      savedToastLocalTpl: '+{score} পয়েন্ট স্থানীয়ভাবে সংরক্ষিত · {vakit}'
    },
    id: {
      autoClockNote: 'Tanggal dan waktu diatur otomatis sesuai zona waktu lokasi pilihan Anda.',
      targetPrefix: 'Mencatat untuk:',
      targetEmpty: 'Pilih profil di atas atau buat profil baru di bawah.',
      savedToastCloudTpl: '+{score} poin tersimpan · {vakit}',
      savedToastLocalTpl: '+{score} poin tersimpan lokal · {vakit}'
    },
    ko: {
      autoClockNote: '날짜와 시간은 선택한 위치의 시간대에 따라 자동으로 설정됩니다.',
      targetPrefix: '기록할 프로필:',
      targetEmpty: '위에서 프로필을 선택하거나 아래에서 새 프로필을 만드세요.',
      savedToastCloudTpl: '+{score}점 저장됨 · {vakit}',
      savedToastLocalTpl: '+{score}점 로컬 저장됨 · {vakit}'
    },
    sq: {
      autoClockNote: "Data dhe ora përcaktohen automatikisht sipas zonës kohore të vendndodhjes së zgjedhur.",
      targetPrefix: "Profili për regjistrim:",
      targetEmpty: "Zgjidhni një profil më lart ose krijoni një profil të ri më poshtë për regjistrim.",
      savedToastCloudTpl: "U regjistruan +{score} pikë · {vakit}",
      savedToastLocalTpl: "U regjistruan +{score} pikë lokalisht · {vakit}"
    },
    az: {
      autoClockNote: "Tarix və saat seçilmiş məkanın saat qurşağına görə avtomatik müəyyən edilir.",
      targetPrefix: "Qeyd ediləcək profil:",
      targetEmpty: "Qeyd üçün yuxarıdan profil seçin və ya aşağıdan yeni profil yaradın.",
      savedToastCloudTpl: "+{score} xal qeyd edildi · {vakit}",
      savedToastLocalTpl: "+{score} xal yerli yaddaşda qeyd edildi · {vakit}"
    },
    bg: {
      autoClockNote: "Датата и часът се определят автоматично според часовата зона на избраното местоположение.",
      targetPrefix: "Профил за запис:",
      targetEmpty: "Изберете профил отгоре или създайте нов профил отдолу, за да направите запис.",
      savedToastCloudTpl: "+{score} т. записани · {vakit}",
      savedToastLocalTpl: "+{score} т. записани локално · {vakit}"
    },
    fa: {
      autoClockNote: "تاریخ و ساعت به‌طور خودکار بر اساس منطقه زمانی موقعیت انتخاب‌شده تنظیم می‌شوند.",
      targetPrefix: "پروفایل انتخابی برای ثبت:",
      targetEmpty: "برای ثبت نماز، از بالا یک پروفایل انتخاب کنید یا از پایین پروفایل جدید بسازید.",
      savedToastCloudTpl: "+{score} امتیاز ثبت شد · {vakit}",
      savedToastLocalTpl: "+{score} امتیاز به‌صورت محلی ذخیره شد · {vakit}"
    },
    fil: {
      autoClockNote: "Awtomatikong itinatakda ang petsa at oras batay sa time zone ng napiling lokasyon.",
      targetPrefix: "Profile na pagtatalaan:",
      targetEmpty: "Pumili ng profile sa itaas o gumawa ng bagong profile sa ibaba upang magtala.",
      savedToastCloudTpl: "+{score} puntos ang nai-save · {vakit}",
      savedToastLocalTpl: "+{score} puntos ang nai-save sa device · {vakit}"
    },
    hr: {
      autoClockNote: "Datum i vrijeme automatski se određuju prema vremenskoj zoni odabrane lokacije.",
      targetPrefix: "Profil za spremanje:",
      targetEmpty: "Za spremanje odaberite profil gore ili izradite novi profil dolje.",
      savedToastCloudTpl: "+{score} bodova spremljeno · {vakit}",
      savedToastLocalTpl: "+{score} bodova spremljeno lokalno · {vakit}"
    },
    he: {
      autoClockNote: "התאריך והשעה נקבעים אוטומטית לפי אזור הזמן של המיקום הנבחר.",
      targetPrefix: "פרופיל לתיעוד:",
      targetEmpty: "בחרו פרופיל למעלה או צרו פרופיל חדש למטה כדי לתעד.",
      savedToastCloudTpl: "נשמרו +{score} נק׳ · {vakit}",
      savedToastLocalTpl: "נשמרו +{score} נק׳ מקומית · {vakit}"
    },
    it: {
      autoClockNote: "Data e ora vengono impostate automaticamente in base al fuso orario della posizione selezionata.",
      targetPrefix: "Profilo per la registrazione:",
      targetEmpty: "Seleziona un profilo in alto per registrare oppure crea un nuovo profilo qui sotto.",
      savedToastCloudTpl: "+{score} punti salvati · {vakit}",
      savedToastLocalTpl: "+{score} punti salvati in locale · {vakit}"
    },
    ja: {
      autoClockNote: "日付と時刻は選択中の地域のタイムゾーンに合わせて自動設定されます。",
      targetPrefix: "記録先のプロフィール:",
      targetEmpty: "記録するには上からプロフィールを選ぶか、下から新規作成してください。",
      savedToastCloudTpl: "+{score}点を記録しました · {vakit}",
      savedToastLocalTpl: "+{score}点を端末に保存しました · {vakit}"
    },
    ky: {
      autoClockNote: "Күнү жана сааты тандалган жердин убакыт алкагына жараша автоматтык аныкталат.",
      targetPrefix: "Жазуу киргизиле турган профиль:",
      targetEmpty: "Каттоо үчүн жогорудан профиль тандаңыз же төмөндөн жаңы профиль түзүңүз.",
      savedToastCloudTpl: "+{score} упай сакталды · {vakit}",
      savedToastLocalTpl: "+{score} упай жергиликтүү сакталды · {vakit}"
    },
    ms: {
      autoClockNote: "Tarikh dan masa ditetapkan secara automatik mengikut zon masa lokasi yang dipilih.",
      targetPrefix: "Profil yang akan direkodkan:",
      targetEmpty: "Pilih profil di atas atau cipta profil baharu di bawah untuk membuat rekod.",
      savedToastCloudTpl: "+{score} markah direkodkan · {vakit}",
      savedToastLocalTpl: "+{score} markah disimpan secara tempatan · {vakit}"
    },
    uz: {
      autoClockNote: "Sana va vaqt tanlangan joylashuvning vaqt mintaqasiga koʻra avtomatik belgilanadi.",
      targetPrefix: "Qayd kiritiladigan profil:",
      targetEmpty: "Qayd etish uchun yuqoridan profil tanlang yoki quyidan yangi profil yarating.",
      savedToastCloudTpl: "+{score} ball saqlandi · {vakit}",
      savedToastLocalTpl: "+{score} ball qurilmada saqlandi · {vakit}"
    },
    ps: {
      autoClockNote: "نېټه او وخت د ټاکل شوي موقعیت د وخت سیمې له مخې په اتومات ډول ټاکل کېږي.",
      targetPrefix: "د ثبت لپاره پروفایل:",
      targetEmpty: "د ثبت لپاره له پورته برخې پروفایل وټاکئ یا له لاندې برخې نوی پروفایل جوړ کړئ.",
      savedToastCloudTpl: "+{score} نمرې ثبت شوې · {vakit}",
      savedToastLocalTpl: "+{score} نمرې په سیمه‌ییزه حافظه کې ثبت شوې · {vakit}"
    },
    sw: {
      autoClockNote: "Tarehe na saa huwekwa kiotomatiki kulingana na saa za eneo ulilochagua.",
      targetPrefix: "Wasifu utakaohifadhiwa:",
      targetEmpty: "Chagua wasifu hapo juu au unda wasifu mpya hapa chini ili kuhifadhi.",
      savedToastCloudTpl: "Alama +{score} zimehifadhiwa · {vakit}",
      savedToastLocalTpl: "Alama +{score} zimehifadhiwa kifaa · {vakit}"
    },
    el: {
      autoClockNote: "Η ημερομηνία και η ώρα ορίζονται αυτόματα βάσει της ζώνης ώρας της επιλεγμένης τοποθεσίας.",
      targetPrefix: "Προφίλ καταγραφής:",
      targetEmpty: "Επιλέξτε προφίλ παραπάνω ή δημιουργήστε νέο προφίλ παρακάτω για καταγραφή.",
      savedToastCloudTpl: "+{score} β. αποθηκεύτηκαν · {vakit}",
      savedToastLocalTpl: "+{score} β. αποθηκεύτηκαν τοπικά · {vakit}"
    }
  };

  let __kayitToastTimer = null;

  function getKayitUxText() {
    return KAYIT_UX_I18N[CURRENT_LANG] || KAYIT_UX_I18N.tr;
  }

  function showKayitFloatingToast(message) {
    if (!message) return;
    let toast = el('kayitFloatingToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kayitFloatingToast';
      toast.className = 'kayit-floating-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.addEventListener('click', function () {
        toast.classList.remove('is-visible');
        if (__kayitToastTimer) {
          clearTimeout(__kayitToastTimer);
          __kayitToastTimer = null;
        }
      });
      document.body.appendChild(toast);
    }
    toast.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M20 6 9 17l-5-5"></path>' +
      '</svg>' +
      '<span>' + escapeHtml(message) + '</span>';
    if (__kayitToastTimer) {
      clearTimeout(__kayitToastTimer);
      __kayitToastTimer = null;
    }
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    __kayitToastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
      __kayitToastTimer = null;
    }, 3800);
  }

  function updateKayitActiveTargetUi() {
    const K = getKayitUxText();
    const codeSel = el('kayitCodeSelect');
    const banner = el('kayitActiveProfileBanner');
    const saveBtn = el('kayitSaveBtn');
    const val = codeSel ? codeSel.value.trim() : '';
    const isSelected = /^\d{10}$/.test(val);
    let displayName = '';
    if (isSelected && codeSel) {
      const selOpt = codeSel.options[codeSel.selectedIndex];
      const rawText = selOpt ? String(selOpt.textContent || '').trim() : val;
      const prefix = val + ' - ';
      displayName = rawText.indexOf(prefix) === 0 ? rawText.slice(prefix.length).trim() : (rawText !== val ? rawText : '');
    }
    if (banner) {
      if (isSelected) {
        banner.classList.remove('is-empty');
        banner.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="8" r="4"></circle>' +
            '<path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"></path>' +
          '</svg>' +
          '<span>' + escapeHtml(K.targetPrefix) + '</span>' +
          (displayName ? '<strong class="kayit-target-name">' + escapeHtml(displayName) + '</strong>' : '') +
          '<span class="kayit-target-code">(' + escapeHtml(val) + ')</span>';
      } else {
        banner.classList.add('is-empty');
        banner.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="9"></circle>' +
            '<line x1="12" y1="8" x2="12" y2="12"></line>' +
            '<circle cx="12" cy="16" r="0.6" fill="currentColor"></circle>' +
          '</svg>' +
          '<span>' + escapeHtml(K.targetEmpty) + '</span>';
      }
    }
    if (saveBtn) {
      if (!saveBtn.dataset.baseLabel) {
        saveBtn.dataset.baseLabel = saveBtn.textContent.trim();
      }
      const base = saveBtn.dataset.baseLabel;
      if (isSelected) {
        saveBtn.textContent = displayName ? (base + ' — ' + displayName) : (base + ' (' + val + ')');
      } else {
        saveBtn.textContent = base;
      }
    }
  }

  function enhanceKayitScreenUx() {
    if (el('kayitActiveProfileBanner')) return;
    const K = getKayitUxText();
    const lockSvg =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="4" y="11" width="16" height="10" rx="2"></rect>' +
        '<path d="M8 11V7a4 4 0 0 1 8 0v4"></path>' +
      '</svg>';
    ['kayitDateInput', 'kayitTimeInput'].forEach(function (id) {
      const inp = el(id);
      if (!inp || !inp.parentNode || (inp.parentNode.classList && inp.parentNode.classList.contains('kayit-locked-wrap'))) return;
      const wrap = document.createElement('div');
      wrap.className = 'kayit-locked-wrap';
      inp.parentNode.insertBefore(wrap, inp);
      wrap.appendChild(inp);
      const iconSpan = document.createElement('span');
      iconSpan.className = 'kayit-lock-icon';
      iconSpan.setAttribute('aria-hidden', 'true');
      iconSpan.innerHTML = lockSvg;
      wrap.appendChild(iconSpan);
    });

    const dateEl = el('kayitDateInput');
    const twoColRow = dateEl ? dateEl.closest('.two-col-row') : null;
    if (twoColRow && twoColRow.parentNode && !el('kayitAutoClockNote')) {
      const note = document.createElement('div');
      note.id = 'kayitAutoClockNote';
      note.className = 'kayit-auto-clock-note';
      note.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="9"></circle>' +
          '<polyline points="12 7 12 12 15.5 14"></polyline>' +
        '</svg>' +
        '<span>' + escapeHtml(K.autoClockNote) + '</span>';
      twoColRow.parentNode.insertBefore(note, twoColRow.nextSibling);
    }

    const saveBtn = el('kayitSaveBtn');
    if (saveBtn && saveBtn.parentNode) {
      if (!saveBtn.dataset.baseLabel) {
        saveBtn.dataset.baseLabel = saveBtn.textContent.trim();
      }
      const banner = document.createElement('div');
      banner.id = 'kayitActiveProfileBanner';
      banner.className = 'kayit-target-banner is-empty';
      banner.setAttribute('aria-live', 'polite');
      saveBtn.parentNode.insertBefore(banner, saveBtn);
    }
    updateKayitActiveTargetUi();
  }

  function updateKayitUserDeleteButtonState() {
    const btn = el('kayitUserDeleteBtn');
    if (!btn) return;
    const codeSel = el('kayitCodeSelect');
    const val = codeSel ? codeSel.value.trim() : (kayitState.activeUserCode || '');
    btn.disabled = !/^\d{10}$/.test(val);
  }

  function refreshKayitProfilesDropdown() {
    const codeSel = el('kayitCodeSelect');
    const card = el('kayitReportCard');
    if (card) card.classList.add('hidden');
    hideKayitUserDeleteConfirm();
    hideKayitDeleteConfirm();
    clearKayitRecordFeedback();
    kayitState.report = null;
    kayitState.selectedKey = '';
    kayitState.pageIndex = 0;
    kayitState.activeUserCode = '';
    kayitState.activeUserLabel = '';
    if (!codeSel) {
      updateKayitUserDeleteButtonState();
      updateKayitActiveTargetUi();
      return;
    }

    codeSel.innerHTML = '';
    const placeholderOpt = document.createElement('option');
    placeholderOpt.value = '';
    placeholderOpt.textContent = I18N.choosePlaceholder || 'Select';
    codeSel.appendChild(placeholderOpt);

    if (window.NamazAndroid && typeof window.NamazAndroid.getProfilesJson === 'function') {
      try {
        const res = JSON.parse(window.NamazAndroid.getProfilesJson());
        if (res && res.ok && Array.isArray(res.profiles)) {
          res.profiles.forEach(function (profile) {
            const code = profile && profile.code ? String(profile.code).trim() : '';
            if (/^\d{10}$/.test(code)) {
              const fullName = (typeof profile.fullName === 'string') ? profile.fullName.trim() : '';
              const opt = document.createElement('option');
              opt.value = code;
              opt.textContent = fullName ? (code + ' - ' + fullName) : code;
              codeSel.appendChild(opt);
            }
          });
        }
      } catch (e) {}
    }

    codeSel.value = '';
    codeSel.selectedIndex = 0;
    updateKayitUserDeleteButtonState();
    updateKayitActiveTargetUi();
    if (typeof refreshCloudDeleteProfiles === 'function') refreshCloudDeleteProfiles();
  }

  function applyKayitEligibilityResult(elig) {
    const UI = I18N.ui || {};
    if (!elig || !elig.ok) return;
    const vakitSel = el('kayitVakitSelect');
    const dInput = el('kayitDateInput');

    if (elig.timeZoneId) {
      __kayitSelectedTz = String(elig.timeZoneId);
    }
    const tInput = el('kayitTimeInput');
    if (dInput && elig.todayIso) {
      dInput.min = elig.todayIso;
      dInput.max = elig.todayIso;
      dInput.value = elig.todayIso;
    }
    if (tInput) {
      const hm = (elig.nowTimeHm && /^\d{2}:\d{2}$/.test(String(elig.nowTimeHm)))
        ? String(elig.nowTimeHm)
        : formatTimeHmInTimeZone(new Date(), __kayitSelectedTz || getSelectedLocationTz());
      tInput.readOnly = true;
      tInput.disabled = true;
      tInput.value = hm;
    }

    const allowed = Array.isArray(elig.allowedVakits) ? elig.allowedVakits : [];
    const logged = Array.isArray(elig.loggedToday) ? elig.loggedToday : [];

    if (vakitSel) {
      const opts = Array.from(vakitSel.options);
      opts.forEach(function (opt) {
        const key = opt.value;
        const baseLabel = VAKIT_LABELS[key] || key;
        const isAllowed = allowed.indexOf(key) !== -1;
        const isLogged = logged.indexOf(key) !== -1;
        opt.disabled = !isAllowed || isLogged;
        if (isLogged) {
          opt.textContent = fmt(UI.optLoggedTpl, { base: baseLabel });
        } else if (key === elig.currentVakit) {
          opt.textContent = fmt(UI.optActiveTpl, { base: baseLabel });
        } else {
          opt.textContent = fmt(UI.optClosedTpl, { base: baseLabel });
        }
      });

      const currentOpt = vakitSel.options[vakitSel.selectedIndex];
      if (!currentOpt || currentOpt.disabled) {
        const preferredOrder = [];
        if (elig.currentVakit) preferredOrder.push(elig.currentVakit);
        if (appState.selectedVakit) preferredOrder.push(appState.selectedVakit);
        let picked = '';
        for (let i = 0; i < preferredOrder.length; i += 1) {
          const candidate = preferredOrder[i];
          const matchOpt = opts.find(function (o) { return o.value === candidate && !o.disabled; });
          if (matchOpt) {
            picked = candidate;
            break;
          }
        }
        if (!picked) {
          const firstEnabled = opts.find(function (o) { return !o.disabled; });
          if (firstEnabled) picked = firstEnabled.value;
        }
        if (picked) vakitSel.value = picked;
      }
    }
  }

  async function refreshKayitEligibility() {
    const codeSel = el('kayitCodeSelect');
    const code = codeSel ? codeSel.value.trim() : '';
    if (!window.NamazAndroid) return;

    if (typeof window.NamazAndroid.getPrayerEligibilityJson === 'function') {
      try {
        const localElig = JSON.parse(window.NamazAndroid.getPrayerEligibilityJson(code));
        applyKayitEligibilityResult(localElig);
      } catch (e) {}
    }

    if (!/^\d{10}$/.test(code)) return;
    const mySeq = ++__eligReqSeq;
    try {
      const cloudElig = await callAndroidAsync('getPrayerEligibilityAsync', [code], 'getPrayerEligibilityJson', [code]);
      if (mySeq !== __eligReqSeq) return;
      if ((codeSel ? codeSel.value.trim() : '') !== code) return;
      applyKayitEligibilityResult(cloudElig);
    } catch (e) {}
  }

  let __kayitTimeUserEdited = false;
  let __kayitSelectedTz = '';

  function getSelectedLocationTz() {
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try {
        const loc = JSON.parse(window.NamazAndroid.getSelectedLocationJson());
        if (loc && loc.tz) {
          __kayitSelectedTz = String(loc.tz);
          return __kayitSelectedTz;
        }
      } catch (e) {}
    }
    return __kayitSelectedTz || '';
  }

  function getDeviceLocalDateIso(d) {
    const now = d || new Date();
    return String(now.getFullYear()) + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');
  }

  function getDeviceLocalTimeHm(d) {
    const now = d || new Date();
    return String(now.getHours()).padStart(2, '0') + ':' +
      String(now.getMinutes()).padStart(2, '0');
  }

  function formatDateIsoInTimeZone(d, tzId) {
    const now = d || new Date();
    if (tzId) {
      try {
        const parts = new Intl.DateTimeFormat('en-CA', {
          timeZone: tzId,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).formatToParts(now);
        const y = parts.find(function (p) { return p.type === 'year'; });
        const m = parts.find(function (p) { return p.type === 'month'; });
        const day = parts.find(function (p) { return p.type === 'day'; });
        if (y && m && day) return y.value + '-' + m.value + '-' + day.value;
      } catch (e) {}
    }
    return getDeviceLocalDateIso(now);
  }

  function formatTimeHmInTimeZone(d, tzId) {
    const now = d || new Date();
    if (tzId) {
      try {
        let hm = formatTimeH23(now, tzId);
        if (hm && hm.indexOf('24:') === 0) hm = '00:' + hm.slice(3);
        if (hm && /^\d{2}:\d{2}$/.test(hm)) return hm;
      } catch (e) {}
    }
    return getDeviceLocalTimeHm(now);
  }

  function syncKayitClockInputsToDeviceNow(force) {
    const dInput = el('kayitDateInput');
    const tInput = el('kayitTimeInput');
    const now = new Date();
    const tz = getSelectedLocationTz();
    const iso = formatDateIsoInTimeZone(now, tz);
    const hm = formatTimeHmInTimeZone(now, tz);
    if (dInput) {
      dInput.readOnly = true;
      dInput.disabled = true;
      dInput.min = iso;
      dInput.max = iso;
      dInput.value = iso;
    }
    if (tInput) {
      tInput.readOnly = true;
      tInput.disabled = true;
      tInput.value = hm;
    }
    return { dateIso: iso, timeHm: hm, timeZoneId: tz };
  }

  function ensureKayitEligibilityWatcher() {
    if (__kayitEligibilityTimer) return;
    __kayitEligibilityTimer = setInterval(function () {
      if (appState.currentView === 'namazKayitView') {
        syncKayitClockInputsToDeviceNow(false);
        refreshKayitEligibility();
      }
    }, 20000);
  }

  function initNamazKayitView() {
    const UI = I18N.ui || {};
    const statusEl = el('kayitSaveStatus');
    const errEl = el('kayitSaveError');
    const regErr = el('regError');
    const resBox = el('regResultBox');
    const regSyncHint = el('regSyncHint');
    const codeOut = el('regGeneratedCode');
    if (statusEl) statusEl.textContent = '';
    if (errEl) errEl.textContent = '';
    if (regErr) regErr.textContent = '';
    if (resBox) resBox.classList.add('hidden');
    if (regSyncHint) {
      regSyncHint.textContent = '';
      regSyncHint.classList.add('hidden');
    }
    if (codeOut) codeOut.textContent = '';

    refreshKayitProfilesDropdown();
    updatePendingSyncBadge();
    triggerBackgroundSync();
    ensureKayitEligibilityWatcher();

    const vakitSel = el('kayitVakitSelect');
    if (vakitSel && appState.selectedVakit) {
      vakitSel.value = appState.selectedVakit;
    }

    let loc = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try { loc = JSON.parse(window.NamazAndroid.getSelectedLocationJson()); } catch (e) {}
    }
    if (loc && loc.tz) {
      __kayitSelectedTz = String(loc.tz);
    }

    __regRepeatWarnDismissed = false;
    syncKayitClockInputsToDeviceNow(true);
    updateKayitActiveTargetUi();

    refreshKayitEligibility();
  }

  async function createNewPersonalProfile() {
    const UI = I18N.ui || {};
    const nameEl = el('regFullNameInput');
    const dEl = el('regBirthDay');
    const mEl = el('regBirthMonth');
    const yEl = el('regBirthYear');
    const errEl = el('regError');
    const resBox = el('regResultBox');
    const regSyncHint = el('regSyncHint');
    const codeOut = el('regGeneratedCode');
    const createBtn = el('regCreateBtn');

    if (errEl) errEl.textContent = '';
    if (resBox) resBox.classList.add('hidden');
    if (regSyncHint) {
      regSyncHint.textContent = '';
      regSyncHint.classList.add('hidden');
    }

    const fullName = nameEl ? nameEl.value.trim() : '';
    const ddRaw = dEl ? dEl.value.trim() : '';
    const mmRaw = mEl ? mEl.value.trim() : '';
    const dd = ddRaw ? ddRaw.padStart(2, '0') : '';
    const mm = mmRaw ? mmRaw.padStart(2, '0') : '';
    const yyyy = yEl ? yEl.value.trim() : '';

    if (fullName.length < 2) {
      if (errEl) errEl.textContent = UI.errInvalidName;
      return;
    }
    if (!/^\d{2}$/.test(dd) || !/^\d{2}$/.test(mm) || !/^\d{4}$/.test(yyyy)) {
      if (errEl) errEl.textContent = UI.errBirthFormat;
      return;
    }

    const birthDate = dd + '-' + mm + '-' + yyyy;
    if (!window.NamazAndroid) {
      if (errEl) errEl.textContent = UI.errBridgeUnavailable;
      return;
    }

    if (createBtn) createBtn.disabled = true;
    try {
      const res = await callAndroidAsync('createProfileAsync', [fullName, birthDate], 'createProfile', [fullName, birthDate]);
      if (!res || !res.ok) {
        if (errEl) {
          if (res && res.error === 'INVALID_BIRTHDATE') errEl.textContent = UI.errInvalidBirth;
          else if (res && res.error === 'INVALID_NAME') errEl.textContent = UI.errInvalidName;
          else errEl.textContent = UI.errProfileCreate;
        }
        return;
      }
      __regRepeatWarnDismissed = false;
      const code = res.profile.code;
      if (codeOut) codeOut.textContent = code;
      if (resBox) resBox.classList.remove('hidden');
      if (regSyncHint) {
        if (res.synced === false) {
          regSyncHint.textContent = UI.regOfflineHint;
          regSyncHint.classList.remove('hidden');
        } else {
          regSyncHint.textContent = '';
          regSyncHint.classList.add('hidden');
        }
      }

      if (nameEl) nameEl.value = '';
      if (dEl) dEl.value = '';
      if (mEl) mEl.value = '';
      if (yEl) yEl.value = '';

      refreshKayitProfilesDropdown();
      updatePendingSyncBadge(res.pendingSyncCount);
      refreshKayitEligibility();

      const codeSel = el('kayitCodeSelect');
      if (codeSel && code) {
        codeSel.value = code;
        if (codeSel.value === code) {
          const selOpt = codeSel.options[codeSel.selectedIndex];
          kayitState.activeUserCode = code;
          kayitState.activeUserLabel = selOpt ? selOpt.textContent : code;
          updateKayitUserDeleteButtonState();
          updateKayitActiveTargetUi();
          loadKayitProfileAndRecords(false);
        }
      }
      toggleRegAccordionPanel(false);
    } catch (e) {
      if (errEl) errEl.textContent = UI.errRegisterGeneric;
    } finally {
      if (createBtn) createBtn.disabled = false;
    }
  }

  async function loadKayitProfileAndRecords(silentNotFound) {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const errEl = el('kayitSaveError');
    const card = el('kayitReportCard');
    const code = codeSel ? codeSel.value.trim() : '';

    if (errEl) errEl.textContent = '';
    if (!/^\d{10}$/.test(code)) {
      if (!silentNotFound && errEl) errEl.textContent = UI.errSelectCode;
      if (card) card.classList.add('hidden');
      refreshKayitEligibility();
      return;
    }

    if (!window.NamazAndroid) return;
    const mySeq = ++__kayitReportSeq;
    try {
      const res = await callAndroidAsync('getStudentReportAsync', [code], 'getStudentReport', [code]);
      if (mySeq !== __kayitReportSeq) return;
      if ((codeSel ? codeSel.value.trim() : '') !== code) return;

      if (!res || !res.ok) {
        if (errEl) {
          if (res && (res.error === 'CLOUD_UNAVAILABLE' || res.error === 'CLOUD_TIMEOUT' || res.error === 'CLOUD_PERMISSION_DENIED')) {
            errEl.textContent = UI.errCloudUnavailable;
          } else if (!silentNotFound) {
            errEl.textContent = UI.errCodeRecordsNotFound;
          }
        }
        if (card) card.classList.add('hidden');
        refreshKayitEligibility();
        return;
      }
      renderKayitReport(res);
      refreshKayitEligibility();
    } catch (e) {}
  }

  async function submitPrayerRecord() {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const vakitSel = el('kayitVakitSelect');
    const dateIn = el('kayitDateInput');
    const timeIn = el('kayitTimeInput');
    const statusEl = el('kayitSaveStatus');
    const errEl = el('kayitSaveError');
    const card = el('kayitReportCard');
    const saveBtn = el('kayitSaveBtn');

    if (statusEl) statusEl.textContent = '';
    if (errEl) errEl.textContent = '';

    const code = codeSel ? codeSel.value.trim() : '';
    const vakitKey = vakitSel ? vakitSel.value : 'sabah';
    const liveClock = syncKayitClockInputsToDeviceNow(true);
    const dateIso = liveClock.dateIso;
    const timeHm = liveClock.timeHm;

    if (!/^\d{10}$/.test(code)) {
      if (errEl) errEl.textContent = UI.errSelectCodeFirst;
      return;
    }
    if (!dateIso || !timeHm) {
      if (errEl) errEl.textContent = UI.errDateTimeRequired;
      return;
    }
    if (!window.NamazAndroid) return;

    if (saveBtn) saveBtn.disabled = true;
    if (statusEl) statusEl.textContent = UI.savingStatus;
    try {
      const res = await callAndroidAsync(
        'logPrayerAsync',
        [code, vakitKey, dateIso, timeHm, CURRENT_LANG],
        'logPrayer',
        [code, vakitKey, dateIso, timeHm]
      );
      if (!res || !res.ok) {
        if (statusEl) statusEl.textContent = '';
        if (errEl) {
          const errCode = res ? res.error : '';
          if (errCode === 'CODE_NOT_FOUND') errEl.textContent = UI.errCodeNotFound;
          else if (errCode === 'DUPLICATE_PRAYER') errEl.textContent = UI.errDuplicatePrayer;
          else if (errCode === 'PAST_DATE_NOT_ALLOWED') errEl.textContent = UI.errPastDate;
          else if (errCode === 'FUTURE_DATE_NOT_ALLOWED') errEl.textContent = UI.errFutureDate;
          else if (errCode === 'FUTURE_TIME_NOT_ALLOWED') errEl.textContent = UI.errFutureTime;
          else if (errCode === 'FUTURE_PRAYER_NOT_ALLOWED') errEl.textContent = UI.errFuturePrayer;
          else if (errCode === 'VAKIT_EXPIRED_NOT_ALLOWED' || errCode === 'OLD_QADA_NOT_ALLOWED') errEl.textContent = (SCORING_RULES_I18N[CURRENT_LANG] || SCORING_RULES_I18N.tr).errExpired;
          else if (errCode === 'TIME_BEFORE_VAKIT_START') errEl.textContent = UI.errBeforeStart;
          else if (errCode === 'INVALID_DATE' || errCode === 'INVALID_TIME') errEl.textContent = UI.errInvalidDateTime;
          else if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT' || errCode === 'CLOUD_PERMISSION_DENIED') errEl.textContent = UI.errCloudConnect;
          else errEl.textContent = UI.errSaveGeneric;
        }
        refreshKayitEligibility();
        return;
      }
      const rec = res.record;
      markVakitCompleted(rec.vakitKey || vakitKey);
      const vLabel = VAKIT_LABELS[rec.vakitKey] || rec.vakitKey;
      const sLabel = STATUS_LABELS[rec.statusKey] || '';
      const isSynced = res.synced !== false && rec.synced !== false;
      if (statusEl) {
        statusEl.textContent = isSynced
          ? fmt(UI.savedCloudTpl, { vakit: vLabel, status: sLabel, score: rec.score })
          : fmt(UI.savedLocalTpl, { vakit: vLabel, status: sLabel, score: rec.score });
      }
      if (codeSel) {
        codeSel.value = code;
        const selOpt = codeSel.options[codeSel.selectedIndex];
        kayitState.activeUserCode = code;
        if (selOpt && selOpt.value === code) {
          kayitState.activeUserLabel = selOpt.textContent;
        }
      }
      hideKayitUserDeleteConfirm();
      hideKayitDeleteConfirm();
      clearKayitRecordFeedback();
      kayitState.selectedKey = '';
      kayitState.pageIndex = 0;
      updateKayitUserDeleteButtonState();
      syncKayitClockInputsToDeviceNow(true);
      updatePendingSyncBadge(res.pendingSyncCount, 0, 0, isSynced);
      await loadKayitProfileAndRecords(true);
      if (codeSel) {
        const hasOpt = Array.from(codeSel.options).some(function (o) { return o.value === code; });
        if (hasOpt) {
          codeSel.value = code;
          kayitState.activeUserCode = code;
          const keepOpt = codeSel.options[codeSel.selectedIndex];
          if (keepOpt && keepOpt.value === code) {
            kayitState.activeUserLabel = keepOpt.textContent;
          }
          updateKayitUserDeleteButtonState();
          updateKayitActiveTargetUi();
        }
      }
      const K = getKayitUxText();
      const shortToastMsg = isSynced
        ? fmt(K.savedToastCloudTpl, { score: rec.score, vakit: vLabel })
        : fmt(K.savedToastLocalTpl, { score: rec.score, vakit: vLabel });
      const recStatusEl = el('kayitRecordStatus');
      if (recStatusEl) {
        recStatusEl.textContent = statusEl ? statusEl.textContent : shortToastMsg;
        recStatusEl.classList.add('is-save-confirm');
      }
      showKayitFloatingToast(shortToastMsg);
      scrollToKayitReportCard();
    } catch (e) {
      if (statusEl) statusEl.textContent = '';
      if (errEl) errEl.textContent = UI.errSaveException;
    } finally {
      if (saveBtn) saveBtn.disabled = false;
    }
  }

  function scrollToKayitReportCard() {
    const card = el('kayitReportCard');
    if (!card || card.classList.contains('hidden')) return;
    const doScroll = function () {
      try {
        const container = el('mainContent');
        if (container && container.scrollHeight > container.clientHeight) {
          const cRect = container.getBoundingClientRect();
          const cardRect = card.getBoundingClientRect();
          const targetTop = Math.max(0, container.scrollTop + (cardRect.top - cRect.top) - 10);
          if (typeof container.scrollTo === 'function') {
            container.scrollTo({ top: targetTop, behavior: 'smooth' });
            return;
          }
        }
        if (typeof card.scrollIntoView === 'function') {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch (e) {
        try { card.scrollIntoView(); } catch (_) {}
      }
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        requestAnimationFrame(doScroll);
      });
    } else {
      setTimeout(doScroll, 60);
    }
  }

  function requestDeleteActiveKayitUser() {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const errEl = el('kayitSaveError');
    const statusEl = el('kayitSaveStatus');
    const box = el('kayitUserDeleteConfirmBox');
    const txt = el('kayitUserDeleteConfirmText');
    if (errEl) errEl.textContent = '';
    if (statusEl) statusEl.textContent = '';
    hideKayitDeleteConfirm();

    const activeCode = kayitState.activeUserCode || (codeSel ? codeSel.value.trim() : '');
    if (!/^\d{10}$/.test(activeCode)) {
      hideKayitUserDeleteConfirm();
      const hasProfiles = codeSel
        ? Array.from(codeSel.options).some(function (o) { return /^\d{10}$/.test(o.value); })
        : false;
      if (errEl) {
        errEl.textContent = hasProfiles ? UI.errPickUserToDelete : UI.errNoUsersToDelete;
      }
      return;
    }

    const label = kayitState.activeUserLabel || activeCode;
    if (txt) txt.textContent = fmt(UI.confirmDeleteUserTpl, { label: label });
    if (box) box.classList.remove('hidden');
  }

  async function executeDeleteActiveKayitUser() {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const errEl = el('kayitSaveError');
    const statusEl = el('kayitSaveStatus');
    const cancelBtn = el('kayitUserDeleteCancelBtn');
    const confirmBtn = el('kayitUserDeleteConfirmBtn');
    const code = kayitState.activeUserCode;
    const label = kayitState.activeUserLabel || code;

    if (!/^\d{10}$/.test(code)) {
      hideKayitUserDeleteConfirm();
      return;
    }
    if (!window.NamazAndroid) return;

    if (codeSel) codeSel.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;
    if (confirmBtn) confirmBtn.disabled = true;
    if (errEl) errEl.textContent = '';
    if (statusEl) statusEl.textContent = UI.deletingUserStatus;

    try {
      const res = await callAndroidAsync('deleteUserProfileAsync', [code], 'deleteUserProfile', [code]);
      if (!res || !res.ok) {
        if (statusEl) statusEl.textContent = '';
        if (errEl) errEl.textContent = UI.errDeleteUserFailed;
        return;
      }

      hideKayitUserDeleteConfirm();
      hideKayitDeleteConfirm();
      clearKayitRecordFeedback();
      refreshKayitProfilesDropdown();

      if (statusEl) statusEl.textContent = fmt(UI.deletedUserDoneTpl, { label: label });
      updatePendingSyncBadge(res.pendingSyncCount, 0, 0, true);
      refreshKayitEligibility();
    } catch (e) {
      if (statusEl) statusEl.textContent = '';
      if (errEl) errEl.textContent = UI.errDeleteUserException;
    } finally {
      if (codeSel) codeSel.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      if (confirmBtn) confirmBtn.disabled = false;
      updateKayitUserDeleteButtonState();
    }
  }

  function findSelectedKayitRecord() {
    if (!kayitState.report || !Array.isArray(kayitState.report.records) || !kayitState.selectedKey) {
      return null;
    }
    return kayitState.report.records.find(function (rec) {
      return getKayitRecordKey(rec) === kayitState.selectedKey;
    }) || null;
  }

  function requestDeleteSelectedKayitRecord() {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const errEl = el('kayitRecordError') || el('kayitSaveError');
    const statusEl = el('kayitRecordStatus');
    const box = el('kayitDeleteConfirmBox');
    const txt = el('kayitDeleteConfirmText');
    if (errEl) errEl.textContent = '';
    if (statusEl) statusEl.textContent = '';
    hideKayitUserDeleteConfirm();

    const code = codeSel ? codeSel.value.trim() : '';
    if (!/^\d{10}$/.test(code)) {
      hideKayitDeleteConfirm();
      if (errEl) errEl.textContent = UI.errSelectCodeFirst;
      return;
    }
    const rec = findSelectedKayitRecord();
    if (!rec) {
      hideKayitDeleteConfirm();
      if (errEl) errEl.textContent = UI.errPickRecordToDelete;
      return;
    }

    const dFormatted = rec.prayerDate.split('-').reverse().join('.');
    const vLabel = VAKIT_LABELS[rec.vakitKey] || rec.vakitKey;
    if (txt) {
      txt.textContent = fmt(UI.confirmDeleteRecordTpl, { date: dFormatted, vakit: vLabel, time: rec.prayerTime, score: rec.score });
    }
    if (box) box.classList.remove('hidden');
  }

  async function executeDeleteSelectedKayitRecord() {
    const UI = I18N.ui || {};
    const codeSel = el('kayitCodeSelect');
    const errEl = el('kayitRecordError') || el('kayitSaveError');
    const statusEl = el('kayitRecordStatus') || el('kayitSaveStatus');
    const delBtn = el('kayitDeleteBtn');
    const confirmBtn = el('kayitDeleteConfirmBtn');
    const code = codeSel ? codeSel.value.trim() : '';
    const rec = findSelectedKayitRecord();

    if (!/^\d{10}$/.test(code) || !rec) {
      hideKayitDeleteConfirm();
      return;
    }
    if (!window.NamazAndroid) return;

    if (delBtn) delBtn.disabled = true;
    if (confirmBtn) confirmBtn.disabled = true;
    if (errEl) errEl.textContent = '';
    if (statusEl) statusEl.textContent = UI.deletingRecordStatus;

    try {
      const recId = rec.id || (rec.prayerDate + '_' + rec.vakitKey);
      const res = await callAndroidAsync(
        'deletePrayerRecordAsync',
        [code, recId, rec.prayerDate, rec.vakitKey],
        'deletePrayerRecord',
        [code, recId, rec.prayerDate, rec.vakitKey]
      );
      if (!res || !res.ok) {
        if (statusEl) statusEl.textContent = '';
        if (errEl) {
          const errCode = res ? res.error : '';
          errEl.textContent = errCode === 'CLOUD_PERMISSION_DENIED' ? UI.errCloudPermDenied : UI.errDeleteRecordFailed;
        }
        return;
      }

      const deletedKey = getKayitRecordKey(rec);
      if (kayitState.report && Array.isArray(kayitState.report.records)) {
        kayitState.report.records = kayitState.report.records.filter(function (item) {
          return getKayitRecordKey(item) !== deletedKey;
        });
        kayitState.report.totalScore = typeof res.totalScore === 'number'
          ? res.totalScore
          : kayitState.report.records.reduce(function (acc, item) { return acc + (item.score || 0); }, 0);
      }
      kayitState.selectedKey = '';
      hideKayitDeleteConfirm();

      const dFormatted = rec.prayerDate.split('-').reverse().join('.');
      const vLabel = VAKIT_LABELS[rec.vakitKey] || rec.vakitKey;
      const isLocalOnlyFailure = res.localOnly === true && Boolean(res.cloudError);
      const isSynced = res.synced !== false && !isLocalOnlyFailure;
      const fajrInfo = getTodayFajrInfo();
      if (fajrInfo && rec.prayerDate === fajrInfo.cycleDateIso) {
        unmarkVakitCompleted(rec.vakitKey);
      }
      if (isLocalOnlyFailure) {
        if (statusEl) statusEl.textContent = '';
        if (errEl) {
          errEl.textContent = res.cloudError === 'CLOUD_PERMISSION_DENIED'
            ? (UI.errCloudPermDenied || UI.errDeleteRecordFailed)
            : (UI.deletedRecordLocalTpl
              ? fmt(UI.deletedRecordLocalTpl, { date: dFormatted, vakit: vLabel }) + ' (' + res.cloudError + ')'
              : UI.errDeleteRecordFailed);
        }
      } else if (statusEl) {
        statusEl.textContent = isSynced
          ? fmt(UI.deletedRecordCloudTpl, { date: dFormatted, vakit: vLabel })
          : fmt(UI.deletedRecordLocalTpl, { date: dFormatted, vakit: vLabel });
      }

      if (kayitState.report) {
        renderKayitReport(kayitState.report);
      }
      updatePendingSyncBadge(res.pendingSyncCount, 0, 0, isSynced);
      refreshKayitEligibility();
    } catch (e) {
      if (statusEl) statusEl.textContent = '';
      if (errEl) errEl.textContent = UI.errDeleteRecordException;
    } finally {
      if (delBtn) delBtn.disabled = false;
      if (confirmBtn) confirmBtn.disabled = false;
    }
  }

  function renderKayitReport(report) {
    const UI = I18N.ui || {};
    const card = el('kayitReportCard');
    const summary = el('kayitProfileSummary');
    const actionBar = el('kayitRecordsActionBar');
    const list = el('kayitRecordsList');
    const pageTabs = el('kayitPageTabs');
    const totalBar = el('kayitTotalScoreBar');
    if (!card || !summary || !list || !totalBar) return;

    kayitState.report = report;
    const recs = Array.isArray(report.records) ? report.records : [];
    if (kayitState.selectedKey && !recs.some(function (r) { return getKayitRecordKey(r) === kayitState.selectedKey; })) {
      kayitState.selectedKey = '';
      hideKayitDeleteConfirm();
    }

    const totalPages = Math.max(1, Math.ceil(recs.length / kayitState.pageSize));
    if (kayitState.pageIndex >= totalPages) kayitState.pageIndex = totalPages - 1;
    if (kayitState.pageIndex < 0) kayitState.pageIndex = 0;

    const p = report.profile;
    summary.innerHTML =
      '<strong style="font-size:var(--body-size);color:var(--on-surface);">' + escapeHtml(p.fullName) + '</strong>' +
      '<span style="font-size:var(--label-size);color:var(--on-surface-variant);">' + escapeHtml(fmt(UI.profileMetaTpl, { birth: p.birthDate, code: p.code })) + '</span>';

    if (actionBar) actionBar.classList.toggle('hidden', recs.length === 0);

    const startIdx = kayitState.pageIndex * kayitState.pageSize;
    const pageItems = recs.slice(startIdx, startIdx + kayitState.pageSize);

    list.innerHTML = '';
    if (!recs.length) {
      list.innerHTML = '<p style="margin:0;font-size:var(--label-size);color:var(--on-surface-variant);">' + escapeHtml(UI.noRecordsYet) + '</p>';
    } else {
      pageItems.forEach(function (rec) {
        const rKey = getKayitRecordKey(rec);
        const isSelected = rKey === kayitState.selectedKey;
        const dFormatted = rec.prayerDate.split('-').reverse().join('.');
        const vLabel = VAKIT_LABELS[rec.vakitKey] || rec.vakitKey;
        const sLabel = STATUS_LABELS[rec.statusKey] || '';
        const pendingTag = rec.synced === false
          ? '<span class="score-badge" style="background:rgba(245,158,11,0.16);color:#b45309;">' + escapeHtml(UI.localPendingBadge) + '</span>'
          : '';
        const row = document.createElement('div');
        row.className = isSelected ? 'record-row is-selectable is-selected' : 'record-row is-selectable';
        row.setAttribute('role', 'button');
        row.setAttribute('tabindex', '0');
        row.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        row.innerHTML =
          '<span class="record-row-left">' +
            '<span class="record-select-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(dFormatted + ' · ' + vLabel + ' · ' + rec.prayerTime) + '</span>' +
          '</span>' +
          '<span class="record-row-right">' +
            '<span style="color:var(--on-surface-variant);font-size:0.72rem;">' + escapeHtml(sLabel) + '</span>' +
            pendingTag +
            '<span class="score-badge ' + getScoreBadgeClass(rec.score) + '">' + escapeHtml(fmt(UI.ptsShortTpl, { score: rec.score })) + '</span>' +
          '</span>';
        const onPick = function () {
          kayitState.selectedKey = (kayitState.selectedKey === rKey) ? '' : rKey;
          hideKayitDeleteConfirm();
          clearKayitRecordFeedback();
          const errEl = el('kayitSaveError');
          if (errEl) errEl.textContent = '';
          renderKayitReport(kayitState.report);
        };
        row.addEventListener('click', onPick);
        row.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            onPick();
          }
        });
        list.appendChild(row);
      });
    }

    if (pageTabs) {
      pageTabs.innerHTML = '';
      if (totalPages > 1) {
        pageTabs.classList.remove('hidden');
        for (let i = 0; i < totalPages; i += 1) {
          const pBtn = document.createElement('button');
          pBtn.type = 'button';
          pBtn.className = i === kayitState.pageIndex ? 'edu-tab-btn active' : 'edu-tab-btn';
          pBtn.textContent = String(i + 1);
          pBtn.setAttribute('aria-label', fmt(UI.pageAriaTpl, { n: i + 1 }));
          pBtn.addEventListener('click', function () {
            kayitState.pageIndex = i;
            renderKayitReport(kayitState.report);
          });
          pageTabs.appendChild(pBtn);
        }
      } else {
        pageTabs.classList.add('hidden');
      }
    }

    totalBar.innerHTML =
      '<span>' + escapeHtml(fmt(UI.totalScoreLeftTpl, { n: recs.length })) + '</span>' +
      '<span>' + escapeHtml(fmt(UI.totalScoreRightTpl, { score: report.totalScore })) + '</span>';
    card.classList.remove('hidden');
  }

  const eduState = {
    report: null,
    activeTab: 'all',
    pageIndex: 0,
    pageSize: 8
  };

  const EDU_RECENT_CODES_KEY = 'namaz_edu_recent_codes_v1';
  const EDU_RECENT_CODES_MAX = 15;
  let __eduRecentDropdown = null;

  function loadEduRecentCodes() {
    try {
      const raw = localStorage.getItem(EDU_RECENT_CODES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const seen = {};
      const out = [];
      for (let i = 0; i < parsed.length; i++) {
        const entry = parsed[i];
        const code = typeof entry === 'string'
          ? entry.replace(/\D/g, '').trim()
          : (entry && entry.code ? String(entry.code).replace(/\D/g, '').trim() : '');
        if (!/^\d{10}$/.test(code) || seen[code]) continue;
        seen[code] = true;
        const name = (entry && typeof entry === 'object' && entry.name) ? String(entry.name).trim() : '';
        out.push({ code: code, name: name });
        if (out.length >= EDU_RECENT_CODES_MAX) break;
      }
      return out;
    } catch (e) {
      return [];
    }
  }

  function saveEduRecentCode(codeRaw, nameRaw) {
    const code = String(codeRaw || '').replace(/\D/g, '').trim();
    if (!/^\d{10}$/.test(code)) return;
    const incomingName = String(nameRaw || '').trim();
    const list = loadEduRecentCodes();
    let existingName = '';
    const filtered = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].code === code) {
        if (list[i].name) existingName = list[i].name;
      } else {
        filtered.push(list[i]);
      }
    }
    filtered.unshift({ code: code, name: incomingName || existingName });
    if (filtered.length > EDU_RECENT_CODES_MAX) filtered.length = EDU_RECENT_CODES_MAX;
    try {
      localStorage.setItem(EDU_RECENT_CODES_KEY, JSON.stringify(filtered));
    } catch (e) {}
  }

  function ensureEduRecentDropdown() {
    const input = el('eduCodeInput');
    if (!input) return null;
    if (__eduRecentDropdown && document.body.contains(__eduRecentDropdown)) {
      return __eduRecentDropdown;
    }
    input.setAttribute('autocomplete', 'off');
    let wrap = input.parentElement;
    if (!wrap || !wrap.classList.contains('edu-code-wrap')) {
      const parent = input.parentElement;
      wrap = document.createElement('div');
      wrap.className = 'edu-code-wrap';
      if (parent) {
        parent.insertBefore(wrap, input);
        wrap.appendChild(input);
      }
    }
    const dd = document.createElement('div');
    dd.id = 'eduRecentDropdown';
    dd.className = 'edu-recent-dropdown hidden';
    dd.setAttribute('role', 'listbox');
    wrap.appendChild(dd);
    __eduRecentDropdown = dd;
    return dd;
  }

  function hideEduRecentDropdown() {
    const dd = __eduRecentDropdown || el('eduRecentDropdown');
    if (dd) dd.classList.add('hidden');
  }

  function renderEduRecentDropdown(filterDigits) {
    const input = el('eduCodeInput');
    const dd = ensureEduRecentDropdown();
    if (!input || !dd) return;
    const all = loadEduRecentCodes();
    if (!all.length) {
      dd.innerHTML = '';
      dd.classList.add('hidden');
      return;
    }
    const q = String(filterDigits || '').replace(/\D/g, '');
    const items = (q.length > 0 && q.length < 10)
      ? all.filter(function (it) { return it.code.indexOf(q) !== -1; })
      : all;
    if (!items.length) {
      dd.innerHTML = '';
      dd.classList.add('hidden');
      return;
    }
    dd.innerHTML = '';
    items.forEach(function (item) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'edu-recent-item';
      btn.setAttribute('role', 'option');
      btn.innerHTML =
        '<svg class="edu-recent-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>' +
        '<span class="edu-recent-code">' + escapeHtml(item.code) + '</span>' +
        (item.name ? '<span class="edu-recent-name">' + escapeHtml(item.name) + '</span>' : '');
      const pickItem = function (ev) {
        if (ev) ev.preventDefault();
        input.value = item.code;
        hideEduRecentDropdown();
        const errEl = el('eduError');
        if (errEl) errEl.textContent = '';
      };
      btn.addEventListener('mousedown', pickItem);
      btn.addEventListener('click', pickItem);
      dd.appendChild(btn);
    });
    dd.classList.remove('hidden');
  }

  async function queryEducatorReport(silent) {
    const UI = I18N.ui || {};
    const input = el('eduCodeInput');
    const errEl = el('eduError');
    const pdfStatus = el('eduPdfStatus');
    const card = el('eduReportCard');
    const searchBtn = el('eduSearchBtn');
    hideEduRecentDropdown();
    if (errEl) errEl.textContent = '';
    if (pdfStatus) pdfStatus.textContent = '';

    const code = input ? input.value.trim() : '';
    if (!/^\d{10}$/.test(code)) {
      if (!silent && errEl) errEl.textContent = UI.errEnterFullCode;
      if (card) card.classList.add('hidden');
      eduState.report = null;
      return;
    }

    if (!window.NamazAndroid) {
      if (errEl) errEl.textContent = UI.errBridgeUnavailable;
      return;
    }

    const mySeq = ++__eduReqSeq;
    if (searchBtn) searchBtn.disabled = true;
    try {
      const res = await callAndroidAsync('getStudentReportAsync', [code], 'getStudentReport', [code]);
      if (mySeq !== __eduReqSeq) return;
      if ((input ? input.value.trim() : '') !== code) return;

      if (!res || !res.ok) {
        const errCode = res ? res.error : '';
        if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT' || errCode === 'CLOUD_PERMISSION_DENIED') {
          if (!silent && (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT')) {
            saveEduRecentCode(code, '');
          }
          if (errEl) errEl.textContent = UI.errCloudUnavailable;
        } else if (!silent && errEl) {
          errEl.textContent = UI.errUserNotFound;
        }
        if (card) card.classList.add('hidden');
        eduState.report = null;
        return;
      }
      if (!silent) {
        saveEduRecentCode(code, res.profile && res.profile.fullName ? res.profile.fullName : '');
      }
      eduState.report = res;
      eduState.activeTab = 'all';
      eduState.pageIndex = 0;
      renderEducatorReport();
    } catch (e) {
      if (errEl) errEl.textContent = UI.errQueryException;
    } finally {
      if (searchBtn) searchBtn.disabled = false;
    }
  }

  function renderEducatorReport() {
    const UI = I18N.ui || {};
    const report = eduState.report;
    const card = el('eduReportCard');
    const summary = el('eduProfileSummary');
    const filterTabs = el('eduFilterTabs');
    const pageTabs = el('eduPageTabs');
    const list = el('eduRecordsList');
    const totalBar = el('eduTotalScoreBar');
    if (!report || !card || !summary || !filterTabs || !pageTabs || !list || !totalBar) return;

    const p = report.profile;
    summary.innerHTML =
      '<strong style="font-size:var(--subhead-size);color:var(--on-surface);">' + escapeHtml(p.fullName) + '</strong>' +
      '<span style="font-size:var(--label-size);color:var(--on-surface-variant);">' + escapeHtml(fmt(UI.profileMetaTpl, { birth: p.birthDate, code: p.code })) + '</span>';

    const allRecords = report.records || [];
    const counts = report.vakitCounts || {};
    const tabsDef = [
      { key: 'all', label: fmt(UI.tabAllTpl, { n: allRecords.length }) },
      { key: 'sabah', label: (VAKIT_LABELS.sabah || 'Sabah') + ' (' + (counts.sabah || 0) + ')' },
      { key: 'ogle', label: (VAKIT_LABELS.ogle || 'Öğle') + ' (' + (counts.ogle || 0) + ')' },
      { key: 'ikindi', label: (VAKIT_LABELS.ikindi || 'İkindi') + ' (' + (counts.ikindi || 0) + ')' },
      { key: 'aksam', label: (VAKIT_LABELS.aksam || 'Akşam') + ' (' + (counts.aksam || 0) + ')' },
      { key: 'yatsi', label: (VAKIT_LABELS.yatsi || 'Yatsı') + ' (' + (counts.yatsi || 0) + ')' }
    ];

    filterTabs.innerHTML = '';
    tabsDef.forEach(function (t) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = t.key === eduState.activeTab ? 'edu-tab-btn active' : 'edu-tab-btn';
      btn.textContent = t.label;
      btn.addEventListener('click', function () {
        eduState.activeTab = t.key;
        eduState.pageIndex = 0;
        renderEducatorReport();
      });
      filterTabs.appendChild(btn);
    });

    const filtered = eduState.activeTab === 'all'
      ? allRecords
      : allRecords.filter(function (r) { return r.vakitKey === eduState.activeTab; });

    const totalPages = Math.max(1, Math.ceil(filtered.length / eduState.pageSize));
    if (eduState.pageIndex >= totalPages) eduState.pageIndex = totalPages - 1;

    pageTabs.innerHTML = '';
    if (totalPages > 1) {
      pageTabs.classList.remove('hidden');
      for (let i = 0; i < totalPages; i += 1) {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = i === eduState.pageIndex ? 'edu-tab-btn active' : 'edu-tab-btn';
        pBtn.textContent = fmt(UI.tabPageTpl, { n: i + 1 });
        pBtn.addEventListener('click', function () {
          eduState.pageIndex = i;
          renderEducatorReport();
        });
        pageTabs.appendChild(pBtn);
      }
    } else {
      pageTabs.classList.add('hidden');
    }

    const startIdx = eduState.pageIndex * eduState.pageSize;
    const pageItems = filtered.slice(startIdx, startIdx + eduState.pageSize);

    list.innerHTML = '';
    if (!pageItems.length) {
      list.innerHTML = '<p style="margin:6px 0;font-size:var(--label-size);color:var(--on-surface-variant);">' + escapeHtml(UI.noRecordsInTab) + '</p>';
    } else {
      pageItems.forEach(function (rec) {
        const dFormatted = rec.prayerDate.split('-').reverse().join('.');
        const vLabel = VAKIT_LABELS[rec.vakitKey] || rec.vakitKey;
        const sLabel = STATUS_LABELS[rec.statusKey] || '';
        const pendingTag = rec.synced === false
          ? '<span class="score-badge" style="background:rgba(245,158,11,0.16);color:#b45309;">' + escapeHtml(UI.localPendingBadge) + '</span>'
          : '';
        const row = document.createElement('div');
        row.className = 'record-row';
        row.innerHTML =
          '<span class="record-row-left">' + escapeHtml(dFormatted + ' · ' + vLabel + ' · ' + rec.prayerTime) + '</span>' +
          '<span class="record-row-right">' +
            '<span style="color:var(--on-surface-variant);font-size:0.72rem;">' + escapeHtml(sLabel) + '</span>' +
            pendingTag +
            '<span class="score-badge ' + getScoreBadgeClass(rec.score) + '">' + escapeHtml(fmt(UI.ptsShortTpl, { score: rec.score })) + '</span>' +
          '</span>';
        list.appendChild(row);
      });
    }

    const tabScore = filtered.reduce(function (acc, item) { return acc + item.score; }, 0);
    if (eduState.activeTab === 'all') {
      totalBar.innerHTML =
        '<span>' + escapeHtml(fmt(UI.totalScoreLeftTpl, { n: allRecords.length })) + '</span>' +
        '<span>' + escapeHtml(fmt(UI.totalScoreRightTpl, { score: report.totalScore })) + '</span>';
    } else {
      totalBar.innerHTML =
        '<span>' + escapeHtml(fmt(UI.tabScoreLeftTpl, { tabScore: tabScore })) + '</span>' +
        '<span>' + escapeHtml(fmt(UI.totalScoreRightTpl, { score: report.totalScore })) + '</span>';
    }
    card.classList.remove('hidden');
  }

  async function exportEducatorPdf() {
    const UI = I18N.ui || {};
    if (!eduState.report || !eduState.report.profile) return;
    const statusEl = el('eduPdfStatus');
    const errEl = el('eduError');
    const pdfBtn = el('eduPdfBtn');
    if (statusEl) statusEl.textContent = '';
    if (errEl) errEl.textContent = '';

    if (!window.NamazAndroid) {
      if (errEl) errEl.textContent = UI.pdfNotReady;
      return;
    }
    if (pdfBtn) pdfBtn.disabled = true;
    if (statusEl) statusEl.textContent = UI.pdfPreparing;
    try {
      const code = eduState.report.profile.code;
      const res = await callAndroidAsync('exportStudentPdfAsync', [code, CURRENT_LANG], 'exportStudentPdf', [code, CURRENT_LANG]);
      if (res && res.ok) {
        if (statusEl) statusEl.textContent = res.message || UI.pdfCreated;
      } else {
        if (statusEl) statusEl.textContent = '';
        if (errEl) {
          const errCode = res ? res.error : '';
          if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT' || errCode === 'CLOUD_PERMISSION_DENIED') {
            errEl.textContent = UI.errCloudUnavailable;
          } else if (errCode === 'CODE_NOT_FOUND') {
            errEl.textContent = UI.errCloudUserNotFound;
          } else {
            errEl.textContent = errCode || UI.errPdfCreate;
          }
        }
      }
    } catch (e) {
      if (statusEl) statusEl.textContent = '';
      if (errEl) errEl.textContent = UI.errPdfException;
    } finally {
      if (pdfBtn) pdfBtn.disabled = false;
    }
  }

  const BATCH_EDU_I18N = {
    tr: {
      title: 'Eğitmenler için Toplu Sorgulama',
      desc: '10 haneli kişisel numaraları aralarına virgül (,) koyarak yazınız. Tüm öğrenciler tek PDF dosyasında, her biri yeni sayfadan başlayacak şekilde hazırlanır.',
      placeholder: 'Örn: 4829103756, 1928374650, 7391048265',
      btn: 'Toplu Sorgula',
      preparing: 'Toplu PDF hazırlanıyor ({n} numara)...',
      noValid: 'Lütfen en az bir geçerli 10 haneli sayısal numara giriniz.',
      limitExceeded: 'Tek seferde en fazla {max} numara sorgulanabilir.',
      noneFound: 'Girilen numaralara ait kayıtlı öğrenci bulunamadı.',
      cloudErr: 'Bulut veritabanına ulaşılamadı. İnternet bağlantınızı kontrol edin.',
      createdTpl: 'Toplu PDF oluşturuldu ({n} öğrenci).',
      invalidPrefix: 'Geçersiz kodlar: ',
      notFoundPrefix: 'Bulunamayan kodlar: ',
      failedPrefix: 'Sorgulanamayan kodlar: ',
      pdfNotReady: 'PDF oluşturucu hazır değil.',
      errGeneric: 'Toplu PDF oluşturulurken hata oluştu.'
    },
    en: {
      title: 'Batch Query for Educators',
      desc: 'Enter 10-digit personal codes separated by commas (,). All students are combined into a single PDF, with each student starting on a new page.',
      placeholder: 'e.g. 4829103756, 1928374650, 7391048265',
      btn: 'Batch Query',
      preparing: 'Preparing batch PDF ({n} codes)...',
      noValid: 'Please enter at least one valid 10-digit numeric code.',
      limitExceeded: 'A maximum of {max} codes can be queried at once.',
      noneFound: 'No registered students were found for the entered codes.',
      cloudErr: 'Could not reach cloud database. Please check your internet connection.',
      createdTpl: 'Batch PDF generated ({n} students).',
      invalidPrefix: 'Invalid codes: ',
      notFoundPrefix: 'Not found: ',
      failedPrefix: 'Failed to query: ',
      pdfNotReady: 'PDF generator is not ready.',
      errGeneric: 'An error occurred while generating the batch PDF.'
    },
    ru: {
      title: 'Массовый запрос для наставников',
      desc: 'Введите 10-значные личные номера через запятую (,). Отчёты всех учеников объединяются в один PDF, каждый ученик начинается с новой страницы.',
      placeholder: 'Напр.: 4829103756, 1928374650, 7391048265',
      btn: 'Массовый запрос',
      preparing: 'Подготовка общего PDF ({n} номеров)...',
      noValid: 'Введите хотя бы один корректный 10-значный числовой номер.',
      limitExceeded: 'За один раз можно запросить не более {max} номеров.',
      noneFound: 'По введённым номерам зарегистрированные ученики не найдены.',
      cloudErr: 'Не удалось подключиться к облачной базе данных. Проверьте интернет-соединение.',
      createdTpl: 'Общий PDF создан ({n} учеников).',
      invalidPrefix: 'Некорректные номера: ',
      notFoundPrefix: 'Не найдено: ',
      failedPrefix: 'Ошибка запроса: ',
      pdfNotReady: 'Генератор PDF не готов.',
      errGeneric: 'Произошла ошибка при создании общего PDF.'
    },
    ar: {
      title: 'الاستعلام الجماعي للمربين',
      desc: 'أدخل الأرقام الشخصية المكوّنة من 10 أرقام مفصولة بفاصلة (,). تُدمج تقارير جميع الطلاب في ملف PDF واحد بحيث يبدأ كل طالب في صفحة جديدة.',
      placeholder: 'مثال: 4829103756, 1928374650, 7391048265',
      btn: 'استعلام جماعي',
      preparing: 'جارٍ إعداد ملف PDF الجماعي ({n} رقم)...',
      noValid: 'يرجى إدخال رقم واحد صحيح على الأقل مكوّن من 10 أرقام.',
      limitExceeded: 'يمكن الاستعلام عن {max} رقم كحد أقصى في المرة الواحدة.',
      noneFound: 'لم يتم العثور على طلاب مسجلين للأرقام المدخلة.',
      cloudErr: 'تعذّر الاتصال بقاعدة البيانات السحابية. يرجى التحقق من اتصال الإنترنت.',
      createdTpl: 'تم إنشاء ملف PDF الجماعي ({n} طالب).',
      invalidPrefix: 'أرقام غير صالحة: ',
      notFoundPrefix: 'أرقام غير موجودة: ',
      failedPrefix: 'تعذّر الاستعلام عن: ',
      pdfNotReady: 'مولّد PDF غير جاهز.',
      errGeneric: 'حدث خطأ أثناء إنشاء ملف PDF الجماعي.'
    },
    de: {
      title: 'Sammelabfrage für Lehrkräfte',
      desc: 'Geben Sie 10-stellige persönliche Nummern durch Kommas (,) getrennt ein. Alle Schülerberichte werden in einer PDF-Datei zusammengeführt, wobei jeder Schüler auf einer neuen Seite beginnt.',
      placeholder: 'z. B. 4829103756, 1928374650, 7391048265',
      btn: 'Sammelabfrage',
      preparing: 'Sammel-PDF wird erstellt ({n} Nummern)...',
      noValid: 'Bitte geben Sie mindestens eine gültige 10-stellige Ziffernnummer ein.',
      limitExceeded: 'Es können maximal {max} Nummern gleichzeitig abgefragt werden.',
      noneFound: 'Für die eingegebenen Nummern wurden keine registrierten Schüler gefunden.',
      cloudErr: 'Cloud-Datenbank nicht erreichbar. Bitte prüfen Sie Ihre Internetverbindung.',
      createdTpl: 'Sammel-PDF erstellt ({n} Schüler).',
      invalidPrefix: 'Ungültige Nummern: ',
      notFoundPrefix: 'Nicht gefunden: ',
      failedPrefix: 'Abfrage fehlgeschlagen: ',
      pdfNotReady: 'PDF-Generator ist nicht bereit.',
      errGeneric: 'Fehler beim Erstellen des Sammel-PDFs.'
    },
    fr: {
      title: 'Recherche groupée pour les éducateurs',
      desc: 'Saisissez les numéros personnels à 10 chiffres séparés par des virgules (,). Tous les élèves sont réunis dans un seul PDF, chacun commençant sur une nouvelle page.',
      placeholder: 'Ex. : 4829103756, 1928374650, 7391048265',
      btn: 'Recherche groupée',
      preparing: 'Préparation du PDF groupé ({n} numéros)...',
      noValid: 'Veuillez saisir au moins un numéro valide à 10 chiffres.',
      limitExceeded: 'Vous pouvez interroger au maximum {max} numéros à la fois.',
      noneFound: 'Aucun élève enregistré trouvé pour les numéros saisis.',
      cloudErr: 'Impossible de joindre la base cloud. Vérifiez votre connexion Internet.',
      createdTpl: 'PDF groupé créé ({n} élèves).',
      invalidPrefix: 'Codes invalides : ',
      notFoundPrefix: 'Introuvables : ',
      failedPrefix: 'Échec de requête : ',
      pdfNotReady: 'Le générateur PDF n\'est pas prêt.',
      errGeneric: 'Une erreur est survenue lors de la création du PDF groupé.'
    },
    es: {
      title: 'Consulta masiva para educadores',
      desc: 'Introduce números personales de 10 dígitos separados por comas (,). Todos los alumnos se combinan en un solo PDF, comenzando cada alumno en una página nueva.',
      placeholder: 'Ej.: 4829103756, 1928374650, 7391048265',
      btn: 'Consulta masiva',
      preparing: 'Preparando PDF masivo ({n} números)...',
      noValid: 'Introduce al menos un número válido de 10 dígitos.',
      limitExceeded: 'Se pueden consultar un máximo de {max} números a la vez.',
      noneFound: 'No se encontraron alumnos registrados para los números introducidos.',
      cloudErr: 'No se pudo conectar a la base de datos en la nube. Revisa tu conexión a Internet.',
      createdTpl: 'PDF masivo generado ({n} alumnos).',
      invalidPrefix: 'Códigos inválidos: ',
      notFoundPrefix: 'No encontrados: ',
      failedPrefix: 'Error al consultar: ',
      pdfNotReady: 'El generador de PDF no está listo.',
      errGeneric: 'Ocurrió un error al generar el PDF masivo.'
    },
    pt: {
      title: 'Consulta em lote para educadores',
      desc: 'Digite os códigos pessoais de 10 dígitos separados por vírgulas (,). Todos os alunos são reunidos em um único PDF, cada um começando em uma nova página.',
      placeholder: 'Ex.: 4829103756, 1928374650, 7391048265',
      btn: 'Consulta em lote',
      preparing: 'Preparando PDF em lote ({n} códigos)...',
      noValid: 'Digite pelo menos um código numérico válido de 10 dígitos.',
      limitExceeded: 'É possível consultar no máximo {max} códigos por vez.',
      noneFound: 'Nenhum aluno cadastrado foi encontrado para os códigos informados.',
      cloudErr: 'Não foi possível conectar ao banco na nuvem. Verifique sua conexão com a internet.',
      createdTpl: 'PDF em lote gerado ({n} alunos).',
      invalidPrefix: 'Códigos inválidos: ',
      notFoundPrefix: 'Não encontrados: ',
      failedPrefix: 'Falha na consulta: ',
      pdfNotReady: 'O gerador de PDF não está pronto.',
      errGeneric: 'Ocorreu um erro ao gerar o PDF em lote.'
    },
    zh: {
      title: '教师批量查询',
      desc: '请输入10位个人编号，多个编号用逗号（,）分隔。所有学生的记录将合并为一个PDF文件，每位学生单独从新的一页开始。',
      placeholder: '例如：4829103756, 1928374650, 7391048265',
      btn: '批量查询',
      preparing: '正在生成批量PDF（共 {n} 个编号）...',
      noValid: '请至少输入一个有效的10位数字编号。',
      limitExceeded: '单次最多可查询 {max} 个编号。',
      noneFound: '未找到所输入编号对应的已注册学生。',
      cloudErr: '无法连接云端数据库，请检查网络连接。',
      createdTpl: '已生成批量PDF（共 {n} 位学生）。',
      invalidPrefix: '无效编号：',
      notFoundPrefix: '未找到编号：',
      failedPrefix: '查询失败：',
      pdfNotReady: 'PDF生成器尚未就绪。',
      errGeneric: '生成批量PDF时发生错误。'
    },
    ku: {
      title: 'Lêpirsîna Komî ji bo Perwerdekaran',
      desc: 'Hejmarên kesane yên 10-reqemî bi bêhnokê (,) ji hev veqetînin û binivîsin. Hemû xwendekar di yek pelê PDF de, her yek ji rûpeleke nû ve têne amadekirin.',
      placeholder: 'Mînak: 4829103756, 1928374650, 7391048265',
      btn: 'Lêpirsîna Komî',
      preparing: 'PDF ya komî tê amadekirin ({n} hejmar)...',
      noValid: 'Ji kerema xwe herî kêm hejmareke dirust a 10-reqemî binivîsin.',
      limitExceeded: 'Di carekê de herî zêde {max} hejmar dikarin bên lêpirsîn.',
      noneFound: 'Ji bo hejmarên nivîsandî tu xwendekarê tomarkirî nehat dîtin.',
      cloudErr: 'Gihîştina databasa ewr pêk nehat. Girêdana înternetê kontrol bikin.',
      createdTpl: 'PDF ya komî hat çêkirin ({n} xwendekar).',
      invalidPrefix: 'Kodên nederbasdar: ',
      notFoundPrefix: 'Kodên nehatin dîtin: ',
      failedPrefix: 'Lêpirsîn bi ser neket: ',
      pdfNotReady: 'Çêkerê PDF ne amade ye.',
      errGeneric: 'Di dema çêkirina PDF ya komî de çewtî çêbû.'
    },
    hi: {
      title: 'शिक्षकों के लिए सामूहिक खोज',
      desc: '10 अंकों के व्यक्तिगत नंबर अल्पविराम (,) से अलग करके लिखें। सभी छात्रों की रिपोर्ट एक ही PDF में बनेगी और प्रत्येक छात्र नए पृष्ठ से शुरू होगा।',
      placeholder: 'उदा.: 4829103756, 1928374650, 7391048265',
      btn: 'सामूहिक खोज',
      preparing: 'सामूहिक PDF तैयार हो रहा है ({n} नंबर)...',
      noValid: 'कृपया कम से कम एक मान्य 10 अंकों का संख्यात्मक कोड दर्ज करें।',
      limitExceeded: 'एक बार में अधिकतम {max} नंबर ही खोजे जा सकते हैं।',
      noneFound: 'दर्ज किए गए नंबरों के लिए कोई पंजीकृत छात्र नहीं मिला।',
      cloudErr: 'क्लाउड डेटाबेस से कनेक्ट नहीं हो सका। कृपया इंटरनेट कनेक्शन जांचें।',
      createdTpl: 'सामूहिक PDF तैयार हो गया ({n} छात्र)।',
      invalidPrefix: 'अमान्य कोड: ',
      notFoundPrefix: 'नहीं मिले: ',
      failedPrefix: 'खोज विफल: ',
      pdfNotReady: 'PDF जनरेटर तैयार नहीं है।',
      errGeneric: 'सामूहिक PDF बनाते समय त्रुटि हुई।'
    },
    ur: {
      title: 'اساتذہ کے لیے اجتماعی استفسار',
      desc: '10 ہندسوں کے ذاتی نمبرز درمیان میں کوما (,) لگا کر درج کریں۔ تمام طلبہ کی رپورٹس ایک ہی PDF میں تیار ہوں گی اور ہر طالب علم نئے صفحے سے شروع ہوگا۔',
      placeholder: 'مثال: 4829103756, 1928374650, 7391048265',
      btn: 'اجتماعی استفسار',
      preparing: 'اجتماعی PDF تیار کی جا رہی ہے ({n} نمبرز)...',
      noValid: 'براہ کرم کم از کم ایک درست 10 ہندسوں کا عددی کوڈ درج کریں۔',
      limitExceeded: 'ایک مرتبہ میں زیادہ سے زیادہ {max} نمبرز تلاش کیے جا سکتے ہیں۔',
      noneFound: 'درج کیے گئے نمبرز کے لیے کوئی رجسٹرڈ طالب علم نہیں ملا۔',
      cloudErr: 'کلاؤڈ ڈیٹا بیس سے رابطہ نہ ہو سکا۔ براہ کرم انٹرنیٹ کنکشن چیک کریں۔',
      createdTpl: 'اجتماعی PDF تیار ہو گئی ({n} طلبہ)۔',
      invalidPrefix: 'غلط کوڈز: ',
      notFoundPrefix: 'نہیں ملے: ',
      failedPrefix: 'استفسار ناکام: ',
      pdfNotReady: 'PDF جنریٹر تیار نہیں ہے۔',
      errGeneric: 'اجتماعی PDF بناتے وقت خرابی پیش آئی۔'
    },
    bn: {
      title: 'শিক্ষকদের জন্য সম্মিলিত অনুসন্ধান',
      desc: '১০ অঙ্কের ব্যক্তিগত নম্বরগুলো কমা (,) দিয়ে আলাদা করে লিখুন। সব শিক্ষার্থীর রিপোর্ট একটি PDF ফাইলে তৈরি হবে এবং প্রতিটি শিক্ষার্থী নতুন পৃষ্ঠা থেকে শুরু হবে।',
      placeholder: 'যেমন: 4829103756, 1928374650, 7391048265',
      btn: 'সম্মিলিত অনুসন্ধান',
      preparing: 'সম্মিলিত PDF তৈরি হচ্ছে ({n}টি নম্বর)...',
      noValid: 'অনুগ্রহ করে অন্তত একটি বৈধ ১০ অঙ্কের সংখ্যা কোড লিখুন।',
      limitExceeded: 'একবারে সর্বোচ্চ {max}টি নম্বর অনুসন্ধান করা যাবে।',
      noneFound: 'প্রদত্ত নম্বরগুলোর জন্য কোনো নিবন্ধিত শিক্ষার্থী পাওয়া যায়নি।',
      cloudErr: 'ক্লাউড ডেটাবেসে সংযোগ করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।',
      createdTpl: 'সম্মিলিত PDF তৈরি হয়েছে ({n} জন শিক্ষার্থী)।',
      invalidPrefix: 'অবৈধ কোড: ',
      notFoundPrefix: 'পাওয়া যায়নি: ',
      failedPrefix: 'অনুসন্ধান ব্যর্থ: ',
      pdfNotReady: 'PDF জেনারেটর প্রস্তুত নয়।',
      errGeneric: 'সম্মিলিত PDF তৈরি করতে ত্রুটি হয়েছে।'
    },
    id: {
      title: 'Pencarian Massal untuk Pendidik',
      desc: 'Masukkan nomor pribadi 10 digit dipisahkan koma (,). Semua laporan siswa digabungkan dalam satu file PDF dengan setiap siswa dimulai pada halaman baru.',
      placeholder: 'Contoh: 4829103756, 1928374650, 7391048265',
      btn: 'Cari Massal',
      preparing: 'Menyiapkan PDF massal ({n} nomor)...',
      noValid: 'Masukkan minimal satu kode angka 10 digit yang valid.',
      limitExceeded: 'Maksimal {max} nomor dapat dicari sekaligus.',
      noneFound: 'Tidak ditemukan siswa terdaftar untuk nomor yang dimasukkan.',
      cloudErr: 'Tidak dapat terhubung ke database cloud. Periksa koneksi internet Anda.',
      createdTpl: 'PDF massal berhasil dibuat ({n} siswa).',
      invalidPrefix: 'Kode tidak valid: ',
      notFoundPrefix: 'Tidak ditemukan: ',
      failedPrefix: 'Gagal mencari: ',
      pdfNotReady: 'Pembuat PDF belum siap.',
      errGeneric: 'Terjadi kesalahan saat membuat PDF massal.'
    },
    ko: {
      title: '교육자용 일괄 조회',
      desc: '10자리 개인 번호를 쉼표(,)로 구분하여 입력하세요. 모든 학생의 보고서가 하나의 PDF로 생성되며 각 학생은 새 페이지에서 시작합니다.',
      placeholder: '예: 4829103756, 1928374650, 7391048265',
      btn: '일괄 조회',
      preparing: '일괄 PDF 준비 중 ({n}개 번호)...',
      noValid: '유효한 10자리 숫자 번호를 하나 이상 입력해 주세요.',
      limitExceeded: '한 번에 최대 {max}개의 번호까지 조회할 수 있습니다.',
      noneFound: '입력한 번호에 해당하는 등록된 학생을 찾을 수 없습니다.',
      cloudErr: '클라우드 데이터베이스에 연결할 수 없습니다. 인터넷 연결을 확인하세요.',
      createdTpl: '일괄 PDF가 생성되었습니다 ({n}명).',
      invalidPrefix: '유효하지 않은 코드: ',
      notFoundPrefix: '찾을 수 없음: ',
      failedPrefix: '조회 실패: ',
      pdfNotReady: 'PDF 생성기가 준비되지 않았습니다.',
      errGeneric: '일괄 PDF를 생성하는 중 오류가 발생했습니다.'
    },
    sq: {
      title: "Kërkim në Grup për Mësuesit",
      desc: "Shkruani numrat personalë 10-shifrorë të ndarë me presje (,). Të gjithë nxënësit përgatiten në një skedar të vetëm PDF, ku secili fillon në faqe të re.",
      placeholder: "P.sh.: 4829103756, 1928374650, 7391048265",
      btn: "Kërko në Grup",
      preparing: "Duke përgatitur PDF-në në grup ({n} numra)...",
      noValid: "Ju lutemi shkruani të paktën një numër të vlefshëm 10-shifror.",
      limitExceeded: "Njëherësh mund të kërkohen më së shumti {max} numra.",
      noneFound: "Nuk u gjet asnjë nxënës i regjistruar për numrat e dhënë.",
      cloudErr: "Nuk u arrit lidhja me bazën e të dhënave në re. Kontrolloni lidhjen e internetit.",
      createdTpl: "PDF-ja në grup u krijua ({n} nxënës).",
      invalidPrefix: "Kode të pavlefshme: ",
      notFoundPrefix: "Kode që nuk u gjetën: ",
      failedPrefix: "Kode që nuk u kërkuan dot: ",
      pdfNotReady: "Krijuesi i PDF-së nuk është gati.",
      errGeneric: "Ndodhi një gabim gjatë krijimit të PDF-së në grup."
    },
    az: {
      title: "Müəllimlər üçün Toplu Sorğulama",
      desc: "10 rəqəmli şəxsi nömrələri aralarına vergül (,) qoyaraq yazın. Bütün şagirdlər tək PDF faylında, hər biri yeni səhifədən başlayacaq şəkildə hazırlanır.",
      placeholder: "Məs: 4829103756, 1928374650, 7391048265",
      btn: "Toplu Sorğula",
      preparing: "Toplu PDF hazırlanır ({n} nömrə)...",
      noValid: "Zəhmət olmasa ən azı bir etibarlı 10 rəqəmli ədədi nömrə daxil edin.",
      limitExceeded: "Bir dəfəyə ən çoxu {max} nömrə sorğulana bilər.",
      noneFound: "Daxil edilmiş nömrələrə aid qeydiyyatlı şagird tapılmadı.",
      cloudErr: "Bulud verilənlər bazasına qoşulmaq mümkün olmadı. İnternet bağlantınızı yoxlayın.",
      createdTpl: "Toplu PDF yaradıldı ({n} şagird).",
      invalidPrefix: "Etibarsız kodlar: ",
      notFoundPrefix: "Tapılmayan kodlar: ",
      failedPrefix: "Sorğulana bilməyən kodlar: ",
      pdfNotReady: "PDF yaradıcı hazır deyil.",
      errGeneric: "Toplu PDF yaradılarkən xəta baş verdi."
    },
    bg: {
      title: "Групова справка за преподаватели",
      desc: "Въведете 10-цифрените лични номера, разделени със запетая (,). Всички ученици се обединяват в един PDF файл, като всеки започва на нова страница.",
      placeholder: "Напр.: 4829103756, 1928374650, 7391048265",
      btn: "Групова проверка",
      preparing: "Подготовка на групов PDF ({n} номера)...",
      noValid: "Моля, въведете поне един валиден 10-цифрен цифров номер.",
      limitExceeded: "Могат да се проверяват най-много {max} номера наведнъж.",
      noneFound: "Няма намерени регистрирани ученици за въведените номера.",
      cloudErr: "Няма връзка с облачната база данни. Проверете интернет връзката си.",
      createdTpl: "Създаден е групов PDF ({n} ученици).",
      invalidPrefix: "Невалидни кодове: ",
      notFoundPrefix: "Ненамерени кодове: ",
      failedPrefix: "Неуспешно проверени кодове: ",
      pdfNotReady: "PDF генераторът не е готов.",
      errGeneric: "Възникна грешка при създаването на груповия PDF."
    },
    fa: {
      title: "استعلام گروهی برای مربیان",
      desc: "کدهای شخصی 10 رقمی را با ویرگول انگلیسی (,) از هم جدا کرده و وارد نمایید. گزارش تمام دانش‌آموزان در یک فایل PDF و هر نفر از صفحه جدید آماده می‌شود.",
      placeholder: "مثال: 4829103756, 1928374650, 7391048265",
      btn: "استعلام گروهی",
      preparing: "در حال آماده‌سازی PDF گروهی ({n} کد)...",
      noValid: "لطفاً دست‌کم یک کد عددی معتبر 10 رقمی وارد کنید.",
      limitExceeded: "در هر نوبت حداکثر {max} کد قابل استعلام است.",
      noneFound: "هیچ دانش‌آموز ثبت‌شده‌ای برای کدهای واردشده یافت نشد.",
      cloudErr: "اتصال به پایگاه داده ابری برقرار نشد. اینترنت خود را بررسی کنید.",
      createdTpl: "فایل PDF گروهی ایجاد شد ({n} دانش‌آموز).",
      invalidPrefix: "کدهای نامعتبر: ",
      notFoundPrefix: "کدهای یافت‌نشده: ",
      failedPrefix: "کدهای استعلام‌نشده: ",
      pdfNotReady: "ساختار تولید PDF آماده نیست.",
      errGeneric: "هنگام ایجاد PDF گروهی خطایی رخ داد."
    },
    fil: {
      title: "Maramihang Pagsusuri para sa mga Guro",
      desc: "Isulat ang mga 10-digit na personal na numero na pinaghihiwalay ng kuwit (,). Ihahanda ang lahat ng mag-aaral sa iisang PDF file, kung saan ang bawat isa ay magsisimula sa bagong pahina.",
      placeholder: "Hal.: 4829103756, 1928374650, 7391048265",
      btn: "Maramihang Suriin",
      preparing: "Inihahanda ang maramihang PDF ({n} numero)...",
      noValid: "Mangyaring maglagay ng kahit isang wastong 10-digit na numero.",
      limitExceeded: "Hanggang {max} numero lamang ang maaaring suriin nang sabay-sabay.",
      noneFound: "Walang nahanap na nakarehistrong mag-aaral para sa mga inilagay na numero.",
      cloudErr: "Hindi makakonekta sa cloud database. Suriin ang iyong koneksyon sa internet.",
      createdTpl: "Nagawa na ang maramihang PDF ({n} mag-aaral).",
      invalidPrefix: "Mga hindi wastong code: ",
      notFoundPrefix: "Mga hindi nahanap na code: ",
      failedPrefix: "Mga hindi nasuring code: ",
      pdfNotReady: "Hindi pa handa ang tagagawa ng PDF.",
      errGeneric: "Nagkaroon ng error habang ginagawa ang maramihang PDF."
    },
    hr: {
      title: "Skupno pretraživanje za odgajatelje",
      desc: "Unesite 10-znamenkaste osobne brojeve odvojene zarezom (,). Svi učenici bit će pripremljeni u jednoj PDF datoteci, pri čemu svaki započinje na novoj stranici.",
      placeholder: "Npr.: 4829103756, 1928374650, 7391048265",
      btn: "Skupno pretraži",
      preparing: "Priprema skupnog PDF-a ({n} brojeva)...",
      noValid: "Unesite barem jedan valjan 10-znamenkasti broj.",
      limitExceeded: "Odjednom se može pretražiti najviše {max} brojeva.",
      noneFound: "Nije pronađen nijedan registrirani učenik za unesene brojeve.",
      cloudErr: "Baza podataka u oblaku nije dostupna. Provjerite internetsku vezu.",
      createdTpl: "Skupni PDF je izrađen ({n} učenika).",
      invalidPrefix: "Nevaljani kodovi: ",
      notFoundPrefix: "Nepronađeni kodovi: ",
      failedPrefix: "Kodovi koje nije bilo moguće dohvatiti: ",
      pdfNotReady: "Alat za izradu PDF-a nije spreman.",
      errGeneric: "Došlo je do pogreške prilikom izrade skupnog PDF-a."
    },
    he: {
      title: "בירור קבוצתי למורים",
      desc: "הקלידו מספרים אישיים בני 10 ספרות מופרדים בפסיק (,). כל התלמידים יופקו בקובץ PDF אחד, כאשר כל תלמיד מתחיל בעמוד חדש.",
      placeholder: "לדוגמה: 4829103756, 1928374650, 7391048265",
      btn: "בירור קבוצתי",
      preparing: "מכין PDF קבוצתי ({n} מספרים)...",
      noValid: "אנא הזינו לפחות מספר אחד תקין בן 10 ספרות.",
      limitExceeded: "ניתן לברר עד {max} מספרים בבת אחת.",
      noneFound: "לא נמצאו תלמידים רשומים עבור המספרים שהוזנו.",
      cloudErr: "לא ניתן להתחבר למסד הנתונים בענן. בדקו את חיבור האינטרנט.",
      createdTpl: "דוח PDF קבוצתי נוצר ({n} תלמידים).",
      invalidPrefix: "קודים לא תקינים: ",
      notFoundPrefix: "קודים שלא נמצאו: ",
      failedPrefix: "קודים שהבירור שלהם נכשל: ",
      pdfNotReady: "מחולל ה-PDF אינו מוכן.",
      errGeneric: "אירעה שגיאה בעת יצירת ה-PDF הקבוצתי."
    },
    it: {
      title: "Consultazione Multipla per Educatori",
      desc: "Inserisci i codici personali a 10 cifre separati da una virgola (,). Tutti gli studenti saranno riuniti in un unico file PDF, ciascuno a partire da una nuova pagina.",
      placeholder: "Es: 4829103756, 1928374650, 7391048265",
      btn: "Consultazione Multipla",
      preparing: "Preparazione PDF cumulativo ({n} codici)...",
      noValid: "Inserisci almeno un codice numerico valido a 10 cifre.",
      limitExceeded: "È possibile consultare al massimo {max} codici alla volta.",
      noneFound: "Nessuno studente registrato trovato per i codici inseriti.",
      cloudErr: "Impossibile raggiungere il database cloud. Controlla la connessione Internet.",
      createdTpl: "PDF cumulativo creato ({n} studenti).",
      invalidPrefix: "Codici non validi: ",
      notFoundPrefix: "Codici non trovati: ",
      failedPrefix: "Codici non consultabili: ",
      pdfNotReady: "Il generatore PDF non è pronto.",
      errGeneric: "Si è verificato un errore durante la creazione del PDF cumulativo."
    },
    ja: {
      title: "指導者向け一括照会",
      desc: "10桁の個人番号をカンマ（,）区切りで入力してください。すべての受講者が1つのPDFファイルに、1名ずつ新しいページから作成されます。",
      placeholder: "例：4829103756, 1928374650, 7391048265",
      btn: "一括照会",
      preparing: "一括PDFを作成しています（{n}件）...",
      noValid: "有効な10桁の数字を少なくとも1件入力してください。",
      limitExceeded: "一度に照会できるのは最大{max}件までです。",
      noneFound: "入力された番号に一致する受講者が見つかりませんでした。",
      cloudErr: "クラウドデータベースに接続できませんでした。インターネット接続を確認してください。",
      createdTpl: "一括PDFを作成しました（{n}名）。",
      invalidPrefix: "無効なコード: ",
      notFoundPrefix: "見つからないコード: ",
      failedPrefix: "照会に失敗したコード: ",
      pdfNotReady: "PDF作成機能の準備ができていません。",
      errGeneric: "一括PDFの作成中にエラーが発生しました。"
    },
    ky: {
      title: "Мугалимдер үчүн топтук издөө",
      desc: "10 орундуу жеке номерлерди арасына үтүр (,) коюп жазыңыз. Бардык окуучулар бир PDF файлында, ар бири жаңы барактан баштала тургандай даярдалат.",
      placeholder: "Мисалы: 4829103756, 1928374650, 7391048265",
      btn: "Топтук издөө",
      preparing: "Топтук PDF даярдалууда ({n} номер)...",
      noValid: "Жок дегенде бир жарактуу 10 орундуу сандык номер киргизиңиз.",
      limitExceeded: "Бир жолкусунда эң көп дегенде {max} номер изделүүсү мүмкүн.",
      noneFound: "Киргизилген номерлер боюнча катталган окуучу табылган жок.",
      cloudErr: "Булут маалымат базасына жетүү мүмкүн болбоду. Интернет байланышыңызды текшериңиз.",
      createdTpl: "Топтук PDF түзүлдү ({n} окуучу).",
      invalidPrefix: "Жараксыз коддор: ",
      notFoundPrefix: "Табылбаган коддор: ",
      failedPrefix: "Текшерилбеген коддор: ",
      pdfNotReady: "PDF түзгүч даяр эмес.",
      errGeneric: "Топтук PDF түзүүдө ката кетти."
    },
    ms: {
      title: "Semakan Pukal untuk Pendidik",
      desc: "Masukkan nombor peribadi 10 digit dipisahkan dengan koma (,). Semua murid akan dijana dalam satu fail PDF dengan setiap murid bermula pada halaman baharu.",
      placeholder: "Cth: 4829103756, 1928374650, 7391048265",
      btn: "Semak Secara Pukal",
      preparing: "Menyediakan PDF pukal ({n} nombor)...",
      noValid: "Sila masukkan sekurang-kurangnya satu nombor 10 digit yang sah.",
      limitExceeded: "Maksimum {max} nombor boleh disemak dalam satu masa.",
      noneFound: "Tiada murid berdaftar ditemui bagi nombor yang dimasukkan.",
      cloudErr: "Pangkalan data awan tidak dapat dicapai. Sila semak sambungan internet anda.",
      createdTpl: "PDF pukal telah dijana ({n} murid).",
      invalidPrefix: "Kod tidak sah: ",
      notFoundPrefix: "Kod tidak ditemui: ",
      failedPrefix: "Kod gagal disemak: ",
      pdfNotReady: "Penjana PDF belum bersedia.",
      errGeneric: "Ralat berlaku semasa menjana PDF pukal."
    },
    uz: {
      title: "Ustozlar uchun ommaviy tekshirish",
      desc: "10 xonali shaxsiy raqamlarni vergul (,) bilan ajratib yozing. Barcha oʻquvchilar bitta PDF faylda, har biri yangi sahifadan boshlanadigan qilib tayyorlanadi.",
      placeholder: "Masalan: 4829103756, 1928374650, 7391048265",
      btn: "Ommaviy tekshirish",
      preparing: "Ommaviy PDF tayyorlanmoqda ({n} ta raqam)...",
      noValid: "Iltimos, kamida bitta toʻgʻri 10 xonali raqam kiriting.",
      limitExceeded: "Bir martada koʻpi bilan {max} ta raqam tekshirilishi mumkin.",
      noneFound: "Kiritilgan raqamlarga tegishli roʻyxatdan oʻtgan oʻquvchi topilmadi.",
      cloudErr: "Bulut maʼlumotlar bazasiga ulanib boʻlmadi. Internet aloqangizni tekshiring.",
      createdTpl: "Ommaviy PDF yaratildi ({n} ta oʻquvchi).",
      invalidPrefix: "Notoʻgʻri kodlar: ",
      notFoundPrefix: "Topilmagan kodlar: ",
      failedPrefix: "Tekshirib boʻlmagan kodlar: ",
      pdfNotReady: "PDF yaratuvchi tayyor emas.",
      errGeneric: "Ommaviy PDF yaratishda xatolik yuz berdi."
    },
    ps: {
      title: "د ښوونکو لپاره ډله‌ییزه پلټنه",
      desc: "10 عددي شخصي شمېرې د کامې (,) په واسطه جلا کړئ او ولیکئ. ټول زده‌کوونکي په یوه PDF فایل کې چمتو کېږي او هر یو له نوې پاڼې پیلېږي.",
      placeholder: "لکه: 4829103756, 1928374650, 7391048265",
      btn: "ډله‌ییزه پلټنه",
      preparing: "ډله‌ییز PDF چمتو کېږي ({n} شمېرې)...",
      noValid: "مهرباني وکړئ لږ تر لږه یوه سمه 10 عددي شمېره ولیکئ.",
      limitExceeded: "په یو ځل تر ټولو زیاتې {max} شمېرې پلټل کېدای شي.",
      noneFound: "د لیکل شویو شمېرو اړوند هېڅ ثبت شوی زده‌کوونکی ونه موندل شو.",
      cloudErr: "کلاوډ ډېټابېس ته لاسرسی ونه شو. خپل انټرنېټ وګورئ.",
      createdTpl: "ډله‌ییز PDF جوړ شو ({n} زده‌کوونکي).",
      invalidPrefix: "ناسم کوډونه: ",
      notFoundPrefix: "نه موندل شوي کوډونه: ",
      failedPrefix: "نه پلټل شوي کوډونه: ",
      pdfNotReady: "د PDF جوړوونکی چمتو نه دی.",
      errGeneric: "د ډله‌ییز PDF جوړولو پر مهال تېروتنه رامنځته شوه."
    },
    sw: {
      title: "Uchunguzi wa Pamoja kwa Walimu",
      desc: "Andika nambari binafsi za tarakimu 10 ukitenganisha kwa mkato (,). Wanafunzi wote wataandaliwa katika faili moja la PDF, kila mmoja akianza kwenye ukurasa mpya.",
      placeholder: "Mfano: 4829103756, 1928374650, 7391048265",
      btn: "Chunguza kwa Pamoja",
      preparing: "Inaandaa PDF ya pamoja (nambari {n})...",
      noValid: "Tafadhali weka angalau nambari moja sahihi yenye tarakimu 10.",
      limitExceeded: "Unaweza kuchunguza hadi nambari {max} kwa wakati mmoja.",
      noneFound: "Hakuna mwanafunzi aliyesajiliwa aliyepatikana kwa nambari zilizowekwa.",
      cloudErr: "Haikuwezekana kufikia hifadhidata ya wingu. Angalia muunganisho wako wa intaneti.",
      createdTpl: "PDF ya pamoja imeundwa (wanafunzi {n}).",
      invalidPrefix: "Nambari zisizo sahihi: ",
      notFoundPrefix: "Nambari zisizopatikana: ",
      failedPrefix: "Nambari zilizoshindwa kuchunguzwa: ",
      pdfNotReady: "Kitengenezaji cha PDF hakiko tayari.",
      errGeneric: "Hitilafu imetokea wakati wa kuunda PDF ya pamoja."
    },
    el: {
      title: "Μαζική Αναζήτηση για Εκπαιδευτικούς",
      desc: "Εισαγάγετε τους 10ψήφιους προσωπικούς κωδικούς διαχωρισμένους με κόμμα (,). Όλοι οι μαθητές θα περιληφθούν σε ένα ενιαίο αρχείο PDF, ο καθένας από νέα σελίδα.",
      placeholder: "Π.χ.: 4829103756, 1928374650, 7391048265",
      btn: "Μαζική Αναζήτηση",
      preparing: "Προετοιμασία μαζικού PDF ({n} κωδικοί)...",
      noValid: "Παρακαλούμε εισαγάγετε τουλάχιστον έναν έγκυρο 10ψήφιο αριθμητικό κωδικό.",
      limitExceeded: "Μπορούν να αναζητηθούν έως {max} κωδικοί κάθε φορά.",
      noneFound: "Δεν βρέθηκαν εγγεγραμμένοι μαθητές για τους κωδικούς που εισαγάγατε.",
      cloudErr: "Δεν ήταν δυνατή η πρόσβαση στη βάση cloud. Ελέγξτε τη σύνδεσή σας στο διαδίκτυο.",
      createdTpl: "Το μαζικό PDF δημιουργήθηκε ({n} μαθητές).",
      invalidPrefix: "Μη έγκυροι κωδικοί: ",
      notFoundPrefix: "Κωδικοί που δεν βρέθηκαν: ",
      failedPrefix: "Κωδικοί με αποτυχία αναζήτησης: ",
      pdfNotReady: "Η δημιουργία PDF δεν είναι έτοιμη.",
      errGeneric: "Παρουσιάστηκε σφάλμα κατά τη δημιουργία του μαζικού PDF."
    }
  };

  function parseBatchCodesInput(rawText) {
    const tokens = String(rawText || '').split(/[,;\s]+/);
    const validCodes = [];
    const invalidCodes = [];
    const seenValid = {};
    const seenInvalid = {};
    for (let i = 0; i < tokens.length; i += 1) {
      const t = String(tokens[i] || '').trim();
      if (!t) continue;
      if (/^\d{10}$/.test(t)) {
        if (!seenValid[t]) {
          seenValid[t] = true;
          validCodes.push(t);
        }
      } else if (!seenInvalid[t]) {
        seenInvalid[t] = true;
        invalidCodes.push(t);
      }
    }
    return { validCodes: validCodes, invalidCodes: invalidCodes };
  }

  function ensureBatchEducatorSection() {
    if (el('eduBatchSection')) return;
    const eduErr = el('eduError');
    const eduSearchBtn = el('eduSearchBtn');
    const hostCard = (eduErr && eduErr.parentNode) || (eduSearchBtn && eduSearchBtn.closest('.info-box'));
    if (!hostCard) return;

    const B = BATCH_EDU_I18N[CURRENT_LANG] || BATCH_EDU_I18N.tr;
    const section = document.createElement('div');
    section.id = 'eduBatchSection';
    section.style.cssText = 'margin-top:14px;padding-top:14px;border-top:1px solid var(--outline-variant);display:flex;flex-direction:column;gap:8px;';

    const heading = document.createElement('span');
    heading.className = 'setting-label';
    heading.style.marginBottom = '0';
    heading.textContent = B.title;

    const desc = document.createElement('p');
    desc.style.cssText = 'margin:0;font-size:var(--label-size);color:var(--on-surface-variant);line-height:1.45;';
    desc.textContent = B.desc;

    const textarea = document.createElement('textarea');
    textarea.id = 'eduBatchCodesInput';
    textarea.className = 'form-input';
    textarea.rows = 3;
    textarea.placeholder = B.placeholder;
    textarea.setAttribute('aria-label', B.title);
    textarea.style.cssText = 'width:100%;min-height:76px;padding:10px 12px;resize:vertical;font-family:inherit;line-height:1.45;box-sizing:border-box;';

    const btn = document.createElement('button');
    btn.id = 'eduBatchSearchBtn';
    btn.type = 'button';
    btn.className = 'btn-primary';
    btn.style.cssText = 'width:100%;';
    btn.textContent = B.btn;

    const statusDiv = document.createElement('div');
    statusDiv.id = 'eduBatchStatus';
    statusDiv.className = 'status-toast';
    statusDiv.style.cssText = 'margin-top:0;min-height:0;';
    statusDiv.setAttribute('aria-live', 'polite');

    const errDiv = document.createElement('div');
    errDiv.id = 'eduBatchError';
    errDiv.className = 'error-toast';
    errDiv.style.cssText = 'margin-top:0;min-height:0;';
    errDiv.setAttribute('aria-live', 'polite');

    section.appendChild(heading);
    section.appendChild(desc);
    section.appendChild(textarea);
    section.appendChild(btn);
    section.appendChild(statusDiv);
    section.appendChild(errDiv);
    hostCard.appendChild(section);

    btn.addEventListener('click', function () {
      exportBatchEducatorPdf();
    });
  }

  async function exportBatchEducatorPdf() {
    const B = BATCH_EDU_I18N[CURRENT_LANG] || BATCH_EDU_I18N.tr;
    const inputEl = el('eduBatchCodesInput');
    const btnEl = el('eduBatchSearchBtn');
    const statusEl = el('eduBatchStatus');
    const errEl = el('eduBatchError');
    if (statusEl) statusEl.textContent = '';
    if (errEl) errEl.textContent = '';

    const rawText = inputEl ? inputEl.value : '';
    const parsed = parseBatchCodesInput(rawText);
    if (!parsed.validCodes.length) {
      if (errEl) {
        let msg = B.noValid;
        if (parsed.invalidCodes.length) {
          msg += ' ' + B.invalidPrefix + parsed.invalidCodes.join(', ');
        }
        errEl.textContent = msg;
      }
      return;
    }
    if (parsed.validCodes.length > 50) {
      if (errEl) errEl.textContent = fmt(B.limitExceeded, { max: 50 });
      return;
    }
    if (!window.NamazAndroid) {
      if (errEl) errEl.textContent = B.pdfNotReady;
      return;
    }

    if (btnEl) btnEl.disabled = true;
    if (statusEl) statusEl.textContent = fmt(B.preparing, { n: parsed.validCodes.length });
    try {
      const csv = parsed.validCodes.join(',');
      const res = await callAndroidAsync(
        'exportBatchStudentPdfAsync',
        [csv, CURRENT_LANG],
        'exportBatchStudentPdf',
        [csv, CURRENT_LANG],
        120000
      );
      const invalidList = parsed.invalidCodes;
      const notFoundList = (res && Array.isArray(res.notFoundCodes)) ? res.notFoundCodes : [];
      const failedList = (res && Array.isArray(res.failedCodes)) ? res.failedCodes : [];
      const warnParts = [];
      if (invalidList.length) warnParts.push(B.invalidPrefix + invalidList.join(', '));
      if (notFoundList.length) warnParts.push(B.notFoundPrefix + notFoundList.join(', '));
      if (failedList.length) warnParts.push(B.failedPrefix + failedList.join(', '));

      if (res && res.ok) {
        const count = res.foundCount || parsed.validCodes.length;
        const baseMsg = res.message || fmt(B.createdTpl, { n: count });
        if (statusEl) statusEl.textContent = fmt(B.createdTpl, { n: count }) + (baseMsg && baseMsg !== fmt(B.createdTpl, { n: count }) ? ' ' + baseMsg : '');
        if (errEl && warnParts.length) errEl.textContent = warnParts.join(' · ');
      } else {
        if (statusEl) statusEl.textContent = '';
        if (errEl) {
          const errCode = res ? res.error : '';
          let mainErr = B.errGeneric;
          if (errCode === 'NO_VALID_CODES') mainErr = B.noValid;
          else if (errCode === 'BATCH_LIMIT_EXCEEDED') mainErr = fmt(B.limitExceeded, { max: (res && res.maxBatch) || 50 });
          else if (errCode === 'NO_REPORTS_FOUND') mainErr = B.noneFound;
          else if (errCode === 'CLOUD_UNAVAILABLE' || errCode === 'CLOUD_TIMEOUT' || errCode === 'CLOUD_PERMISSION_DENIED') mainErr = B.cloudErr;
          errEl.textContent = warnParts.length ? (mainErr + ' ' + warnParts.join(' · ')) : mainErr;
        }
      }
    } catch (e) {
      if (statusEl) statusEl.textContent = '';
      if (errEl) errEl.textContent = B.errGeneric;
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  const FAJR_RESET_KEY = 'namaz_last_fajr_reset_key_v1';
  const LOCATION_CONFIGURED_KEY = 'namaz_location_configured_v1';
  let __fajrAutoResetTimer = null;
  let __locPromptOnConfirm = null;

  function resetDailyProgress(showManualStatus) {
    appState.completedRekats = [];
    appState.abdestChecked = [];
    appState.lastPrayer = null;
    persistState();
    renderHomeState();
    if (appState.currentView === 'abdestView' || appState.currentView === 'sartlarView') {
      try { renderAbdest(); } catch (e) {}
    }
    if (showManualStatus) {
      const info = getTodayFajrInfo();
      if (info && info.cycleDateIso) {
        try { localStorage.setItem(FAJR_RESET_KEY, info.cycleDateIso); } catch (e) {}
      }
    }
  }

  function shiftIsoDateStr(iso, deltaDays) {
    const parts = String(iso || '').split('-');
    if (parts.length !== 3) return iso;
    const d = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) + deltaDays));
    return String(d.getUTCFullYear()) + '-' +
      String(d.getUTCMonth() + 1).padStart(2, '0') + '-' +
      String(d.getUTCDate()).padStart(2, '0');
  }

  function isoDateDiffDays(fromIso, toIso) {
    const a = String(fromIso || '').split('-');
    const b = String(toIso || '').split('-');
    if (a.length !== 3 || b.length !== 3) return 0;
    const msA = Date.UTC(parseInt(a[0], 10), parseInt(a[1], 10) - 1, parseInt(a[2], 10));
    const msB = Date.UTC(parseInt(b[0], 10), parseInt(b[1], 10) - 1, parseInt(b[2], 10));
    return Math.round((msB - msA) / 86400000);
  }

  function getTodayFajrInfo() {
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return null;
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (!res || !res.ok || !res.times || !res.times.dateIso || !res.times.imsak || !res.times.timeZoneId) return null;
      const dateIso = String(res.times.dateIso);
      const imsak = String(res.times.imsak);
      const nowHm = formatTimeH23(new Date(), res.times.timeZoneId);
      if (!nowHm || !/^\d{2}:\d{2}$/.test(nowHm)) return null;
      const nowMs = Date.now();
      const afterImsak = typeof res.times.imsakMillis === 'number'
        ? (nowMs >= res.times.imsakMillis)
        : (nowHm >= imsak);
      const cycleDateIso = afterImsak ? dateIso : shiftIsoDateStr(dateIso, -1);
      return {
        dateIso: dateIso,
        imsak: imsak,
        nowHm: nowHm,
        imsakMillis: typeof res.times.imsakMillis === 'number' ? res.times.imsakMillis : null,
        afterImsak: afterImsak,
        cycleDateIso: cycleDateIso
      };
    } catch (e) {
      return null;
    }
  }

  function checkAndTriggerFajrAutoReset() {
    const info = getTodayFajrInfo();
    if (!info) return;
    let lastKey = '';
    try { lastKey = localStorage.getItem(FAJR_RESET_KEY) || ''; } catch (e) {}
    const hasAnyProgress =
      (Array.isArray(appState.completedRekats) && appState.completedRekats.length > 0) ||
      (Array.isArray(appState.abdestChecked) && appState.abdestChecked.length > 0) ||
      Boolean(appState.lastPrayer);
    if (!lastKey) {
      if (info.afterImsak && hasAnyProgress) {
        resetDailyProgress(false);
      }
      try { localStorage.setItem(FAJR_RESET_KEY, info.cycleDateIso); } catch (e) {}
      return;
    }
    const shouldReset = info.cycleDateIso > lastKey || isoDateDiffDays(lastKey, info.dateIso) >= 2;
    if (shouldReset) {
      if (hasAnyProgress) {
        resetDailyProgress(false);
      }
      try { localStorage.setItem(FAJR_RESET_KEY, info.cycleDateIso); } catch (e) {}
    }
  }

  function ensureFajrAutoResetWatcher() {
    if (__fajrAutoResetTimer) return;
    __fajrAutoResetTimer = setInterval(function () {
      checkAndTriggerFajrAutoReset();
      if (appState.currentView === 'homeView') renderHomeState();
    }, 30000);
  }

  function isLocationConfigured() {
    if (window.NamazAndroid && typeof window.NamazAndroid.isLocationConfigured === 'function') {
      try {
        return Boolean(window.NamazAndroid.isLocationConfigured());
      } catch (e) {}
    }
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try {
        const loc = JSON.parse(window.NamazAndroid.getSelectedLocationJson());
        if (loc && typeof loc.locationConfigured === 'boolean') return loc.locationConfigured;
      } catch (e) {}
    }
    try {
      return localStorage.getItem(LOCATION_CONFIGURED_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function isLocationPromptOpen() {
    const overlay = el('locPromptOverlay');
    return Boolean(overlay && !overlay.classList.contains('hidden'));
  }

  function closeLocationPromptModal() {
    const overlay = el('locPromptOverlay');
    if (overlay) overlay.classList.add('hidden');
    __locPromptOnConfirm = null;
  }

  function refreshKayitLocationBadge() {
    let loc = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try { loc = JSON.parse(window.NamazAndroid.getSelectedLocationJson()); } catch (e) {}
    }
    if (loc && loc.tz) {
      __kayitSelectedTz = String(loc.tz);
    }
  }

  function ensureLocationPromptModalDom() {
    let overlay = el('locPromptOverlay');
    if (overlay) return overlay;
    const L = LOCATION_PROMPT_I18N[CURRENT_LANG] || LOCATION_PROMPT_I18N.tr;
    overlay = document.createElement('div');
    overlay.id = 'locPromptOverlay';
    overlay.className = 'hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:16px;';
    overlay.innerHTML =
      '<div style="width:100%;max-width:440px;max-height:90vh;overflow-y:auto;background:var(--background,#fbfbfd);color:var(--on-surface,#1d1d1f);border:1px solid var(--outline-variant,rgba(0,0,0,0.12));border-radius:20px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,0.28);display:flex;flex-direction:column;gap:12px;">' +
        '<h3 id="locPromptTitle" style="margin:0;font-size:1.1rem;font-weight:700;">' + escapeHtml(L.title) + '</h3>' +
        '<p id="locPromptDesc" style="margin:0;font-size:0.9rem;line-height:1.45;color:var(--on-surface-variant,#6e6e73);">' + escapeHtml(L.desc) + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
          '<div><label class="form-label" for="locPromptCountrySelect">' + escapeHtml(L.country) + '</label><select id="locPromptCountrySelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptProvinceSelect">' + escapeHtml(L.province) + '</label><select id="locPromptProvinceSelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptDistrictSelect">' + escapeHtml(L.district) + '</label><select id="locPromptDistrictSelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptMethodSelect">' + escapeHtml(L.method) + '</label><select id="locPromptMethodSelect" class="form-select"></select></div>' +
        '</div>' +
        '<div id="locPromptError" style="min-height:18px;font-size:0.85rem;color:var(--error,#d70015);"></div>' +
        '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:4px;">' +
          '<button id="locPromptCancelBtn" type="button" class="btn-secondary" style="flex:1;min-width:110px;">' + escapeHtml(L.cancel) + '</button>' +
          '<button id="locPromptConfirmBtn" type="button" class="btn-primary" style="flex:1.4;min-width:140px;">' + escapeHtml(L.confirm) + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    const countrySel = el('locPromptCountrySelect');
    const provSel = el('locPromptProvinceSelect');
    const distSel = el('locPromptDistrictSelect');
    const cancelBtn = el('locPromptCancelBtn');
    const confirmBtn = el('locPromptConfirmBtn');

    if (countrySel) {
      countrySel.addEventListener('change', function () {
        const catalog = getLocationsCatalog();
        const countryObj = (catalog.countries || []).find(function (c) { return c.code === countrySel.value; });
        if (!countryObj) return;
        const provinces = countryObj.provinces || [];
        const firstProv = provinces[0];
        const districts = (firstProv && firstProv.districts) ? firstProv.districts : [];
        populateSelect(provSel, provinces.map(function (p) { return { value: p.name, label: p.name }; }), firstProv ? firstProv.name : '');
        populateSelect(distSel, districts.map(function (d) { return { value: d.name, label: d.name }; }), districts[0] ? districts[0].name : '');
      });
    }
    if (provSel) {
      provSel.addEventListener('change', function () {
        const catalog = getLocationsCatalog();
        const countryObj = (catalog.countries || []).find(function (c) { return c.code === (countrySel ? countrySel.value : ''); });
        if (!countryObj) return;
        const provObj = (countryObj.provinces || []).find(function (p) { return p.name === provSel.value; });
        const districts = (provObj && provObj.districts) ? provObj.districts : [];
        populateSelect(distSel, districts.map(function (d) { return { value: d.name, label: d.name }; }), districts[0] ? districts[0].name : '');
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener('click', closeLocationPromptModal);
    }
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) closeLocationPromptModal();
    });
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        const cVal = countrySel ? countrySel.value.trim() : '';
        const pVal = provSel ? provSel.value.trim() : '';
        const dVal = distSel ? distSel.value.trim() : '';
        const mSel = el('locPromptMethodSelect');
        const mVal = mSel ? mSel.value.trim() : '';
        const errEl = el('locPromptError');
        const hasDistOptions = Boolean(distSel && distSel.options && distSel.options.length > 0);
        if (!cVal || !pVal || !mVal || (hasDistOptions && !dVal)) {
          if (errEl) errEl.textContent = L.errIncomplete;
          return;
        }
        if (errEl) errEl.textContent = '';
        if (window.NamazAndroid && typeof window.NamazAndroid.setSelectedLocation === 'function') {
          try { window.NamazAndroid.setSelectedLocation(cVal, pVal, dVal); } catch (e) {}
        }
        if (window.NamazAndroid && typeof window.NamazAndroid.setCalcMethodMode === 'function') {
          try { window.NamazAndroid.setCalcMethodMode(mVal); } catch (e) {}
        }
        try { localStorage.setItem(LOCATION_CONFIGURED_KEY, '1'); } catch (e) {}
        try { initVakitlerView(); } catch (e) {}
        const nextAction = __locPromptOnConfirm;
        closeLocationPromptModal();
        if (typeof nextAction === 'function') {
          nextAction();
        }
      });
    }
    return overlay;
  }

  function openLocationPromptModal(onConfirm) {
    const overlay = ensureLocationPromptModalDom();
    __locPromptOnConfirm = onConfirm;
    const errEl = el('locPromptError');
    if (errEl) errEl.textContent = '';

    const catalog = getLocationsCatalog();
    const rawCountries = catalog.countries || [];
    const countries = getSortedCountries(rawCountries);
    let savedLoc = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try { savedLoc = JSON.parse(window.NamazAndroid.getSelectedLocationJson()); } catch (e) {}
    }
    if (countries.length > 0) {
      const cCode = (savedLoc && savedLoc.countryCode) ? savedLoc.countryCode : countries[0].code;
      const countryObj = countries.find(function (c) { return c.code === cCode; }) || countries[0];
      const provinces = countryObj.provinces || [];
      const pName = (savedLoc && savedLoc.province) ? savedLoc.province : (provinces[0] ? provinces[0].name : '');
      const provinceObj = provinces.find(function (p) { return p.name === pName; }) || provinces[0];
      const districts = (provinceObj && provinceObj.districts) ? provinceObj.districts : [];
      const dName = (savedLoc && savedLoc.district) ? savedLoc.district : (districts[0] ? districts[0].name : '');

      populateSelect(
        el('locPromptCountrySelect'),
        countries.map(function (c) { return { value: c.code, label: getCountryLabel(c.code, c.nameEn, c.nameTr) }; }),
        countryObj.code
      );
      populateSelect(
        el('locPromptProvinceSelect'),
        provinces.map(function (p) { return { value: p.name, label: p.name }; }),
        provinceObj ? provinceObj.name : ''
      );
      populateSelect(
        el('locPromptDistrictSelect'),
        districts.map(function (d) { return { value: d.name, label: d.name }; }),
        dName
      );
    }

    let mode = 'DIYANET';
    let methods = DEFAULT_METHOD_IDS.map(function (id) { return { id: id }; });
    if (window.NamazAndroid && typeof window.NamazAndroid.getCalcMethodsJson === 'function') {
      try {
        const data = JSON.parse(window.NamazAndroid.getCalcMethodsJson());
        if (data && data.mode) mode = data.mode;
        if (data && Array.isArray(data.methods) && data.methods.length) methods = data.methods;
      } catch (e) {}
    }
    const methodItems = methods.map(function (m) {
      return { value: m.id, label: METHOD_FULL[m.id] || m.labelEn || m.labelTr || m.id };
    }).concat([{ value: 'AUTO', label: METHOD_FULL.AUTO || 'AUTO' }]);
    const mEl = el('locPromptMethodSelect');
    if (mEl) mEl.disabled = false;
    populateSelect(mEl, methodItems, mode || 'DIYANET');

    overlay.classList.remove('hidden');
  }

  function ensureLocationConfiguredBeforeAction(onReady) {
    if (isLocationConfigured()) {
      if (typeof onReady === 'function') onReady();
      return;
    }
    const catalog = getLocationsCatalog();
    if (!catalog || !Array.isArray(catalog.countries) || !catalog.countries.length) {
      if (typeof onReady === 'function') onReady();
      return;
    }
    openLocationPromptModal(onReady);
  }

  const APP_UPDATE_I18N = {
    tr: { title: 'Güncelleme Mevcut', message: 'Yeni özellikler ve iyileştirmeler için lütfen uygulamayı güncelleyin.', updateBtn: 'Güncelle', laterBtn: 'Daha Sonra' },
    en: { title: 'Update Available', message: 'Please update the app for new features and improvements.', updateBtn: 'Update', laterBtn: 'Later' },
    ru: { title: 'Доступно обновление', message: 'Пожалуйста, обновите приложение, чтобы получить новые функции и улучшения.', updateBtn: 'Обновить', laterBtn: 'Позже' },
    ar: { title: 'يتوفر تحديث', message: 'يرجى تحديث التطبيق للحصول على الميزات الجديدة والتحسينات.', updateBtn: 'تحديث', laterBtn: 'لاحقًا' },
    de: { title: 'Update verfügbar', message: 'Bitte aktualisieren Sie die App für neue Funktionen und Verbesserungen.', updateBtn: 'Aktualisieren', laterBtn: 'Später' },
    fr: { title: 'Mise à jour disponible', message: 'Veuillez mettre à jour l\'application pour profiter des nouveautés et améliorations.', updateBtn: 'Mettre à jour', laterBtn: 'Plus tard' },
    es: { title: 'Actualización disponible', message: 'Por favor, actualiza la aplicación para obtener nuevas funciones y mejoras.', updateBtn: 'Actualizar', laterBtn: 'Más tarde' },
    pt: { title: 'Atualização disponível', message: 'Por favor, atualize o aplicativo para novos recursos e melhorias.', updateBtn: 'Atualizar', laterBtn: 'Mais tarde' },
    zh: { title: '有可用更新', message: '请更新应用以体验新功能与优化改进。', updateBtn: '立即更新', laterBtn: '稍后' },
    ku: { title: 'Nûvekirin Heye', message: 'Ji kerema xwe ji bo taybetmendiyên nû û başkirinan sepanê nûve bikin.', updateBtn: 'Nûve Bike', laterBtn: 'Paşê' },
    hi: { title: 'अपडेट उपलब्ध है', message: 'नई सुविधाओं और सुधारों के लिए कृपया ऐप अपडेट करें।', updateBtn: 'अपडेट करें', laterBtn: 'बाद में' },
    ur: { title: 'اپ ڈیٹ دستیاب ہے', message: 'نئی خصوصیات اور بہتریوں کے لیے براہِ کرم ایپ اپ ڈیٹ کریں۔', updateBtn: 'اپ ڈیٹ کریں', laterBtn: 'بعد میں' },
    bn: { title: 'আপডেট উপলব্ধ', message: 'নতুন সুবিধা এবং উন্নতির জন্য অনুগ্রহ করে অ্যাপটি আপডেট করুন।', updateBtn: 'আপডেট করুন', laterBtn: 'পরে' },
    id: { title: 'Pembaruan Tersedia', message: 'Silakan perbarui aplikasi untuk fitur baru dan peningkatan.', updateBtn: 'Perbarui', laterBtn: 'Nanti' },
    ko: { title: '업데이트 가능', message: '새로운 기능과 개선 사항을 위해 앱을 업데이트해 주세요.', updateBtn: '업데이트', laterBtn: '나중에' },
    sq: { title: "Përditësim i Disponueshëm", message: "Ju lutemi përditësoni aplikacionin për veçori të reja dhe përmirësime.", updateBtn: "Përditëso", laterBtn: "Më vonë" },
    az: { title: "Yeniləmə Mövcuddur", message: "Yeni xüsusiyyətlər və təkmilləşdirmələr üçün zəhmət olmasa tətbiqi yeniləyin.", updateBtn: "Yenilə", laterBtn: "Daha Sonra" },
    bg: { title: "Налична е актуализация", message: "Моля, актуализирайте приложението за нови функции и подобрения.", updateBtn: "Актуализирай", laterBtn: "По-късно" },
    fa: { title: "به‌روزرسانی جدید در دسترس است", message: "برای بهره‌مندی از ویژگی‌های جدید و بهبود عملکرد، لطفاً برنامه را به‌روزرسانی کنید.", updateBtn: "به‌روزرسانی", laterBtn: "بعداً" },
    fil: { title: "May Bagong Update", message: "Mangyaring i-update ang app para sa mga bagong tampok at pagpapahusay.", updateBtn: "I-update", laterBtn: "Mamaya Na" },
    hr: { title: "Dostupno je ažuriranje", message: "Ažurirajte aplikaciju za nove značajke i poboljšanja.", updateBtn: "Ažuriraj", laterBtn: "Kasnije" },
    he: { title: "עדכון זמין", message: "אנא עדכנו את האפליקציה כדי ליהנות מתכונות חדשות ומשיפורים.", updateBtn: "עדכן", laterBtn: "מאוחר יותר" },
    it: { title: "Aggiornamento Disponibile", message: "Aggiorna l'applicazione per usufruire delle nuove funzionalità e dei miglioramenti.", updateBtn: "Aggiorna", laterBtn: "Più Tardi" },
    ja: { title: "アップデートがあります", message: "新機能と改善をご利用いただくため、アプリを最新版に更新してください。", updateBtn: "更新する", laterBtn: "あとで" },
    ky: { title: "Жаңыртуу бар", message: "Жаңы мүмкүнчүлүктөр жана жакшыртуулар үчүн колдонмону жаңыртыңыз.", updateBtn: "Жаңыртуу", laterBtn: "Кийинчерээк" },
    ms: { title: "Kemas Kini Tersedia", message: "Sila kemas kini aplikasi untuk menikmati ciri baharu dan penambahbaikan.", updateBtn: "Kemas Kini", laterBtn: "Nanti" },
    uz: { title: "Yangilanish mavjud", message: "Yangi imkoniyatlar va yaxshilanishlar uchun ilovani yangilang.", updateBtn: "Yangilash", laterBtn: "Keyinroq" },
    ps: { title: "نوی اوسمهال شته", message: "د نویو ځانګړتیاوو او ښه‌والي لپاره مهرباني وکړئ اپلیکیشن اوسمهال کړئ.", updateBtn: "اوسمهالول", laterBtn: "وروسته" },
    sw: { title: "Sasisho Linapatikana", message: "Tafadhali sasisha programu ili kupata vipengele vipya na maboresho.", updateBtn: "Sasisha", laterBtn: "Baadaye" },
    el: { title: "Διαθέσιμη Ενημέρωση", message: "Ενημερώστε την εφαρμογή για νέες λειτουργίες και βελτιώσεις.", updateBtn: "Ενημέρωση", laterBtn: "Αργότερα" }
  };

  let __appUpdateTimer = null;

  function detectClientPlatform() {
    try {
      if (window.NamazAndroid && !window.NamazAndroid.__isWebBridge) return 'android';
      if (typeof navigator !== 'undefined') {
        const ua = String(navigator.userAgent || '');
        if (/iPad|iPhone|iPod/i.test(ua)) return 'ios';
        if (navigator.platform === 'MacIntel' && Number(navigator.maxTouchPoints || 0) > 1) return 'ios';
      }
      if (window.webkit && window.webkit.messageHandlers) return 'ios';
    } catch (e) {}
    return 'web';
  }

  function isGooglePlayStoreUrl(urlRaw) {
    const u = String(urlRaw || '').trim().toLowerCase();
    return u.indexOf('market://') === 0 ||
      u.indexOf('https://play.google.com/') === 0 ||
      u.indexOf('http://play.google.com/') === 0;
  }

  function resolveUpdateStoreUrl(cfg) {
    const platform = (cfg && cfg.platform) ? String(cfg.platform).toLowerCase() : detectClientPlatform();
    const androidUrl = (cfg && cfg.androidStoreUrl && String(cfg.androidStoreUrl).trim()) || '';
    const iosUrl = (cfg && cfg.iosStoreUrl && String(cfg.iosStoreUrl).trim()) || '';
    const legacyUrl = (cfg && cfg.storeUrl && String(cfg.storeUrl).trim()) || '';
    if (platform === 'ios') {
      if (iosUrl && !isGooglePlayStoreUrl(iosUrl)) return iosUrl;
      if (legacyUrl && !isGooglePlayStoreUrl(legacyUrl)) return legacyUrl;
      return '';
    }
    return androidUrl || legacyUrl || 'https://play.google.com/store/apps/details?id=tr.com.namazbecerisi.app';
  }

  function openUpdateStoreUrl(url) {
    const platform = detectClientPlatform();
    const raw = (url && String(url).trim()) || '';
    if (platform === 'ios') {
      if (!raw || isGooglePlayStoreUrl(raw)) return;
    }
    const target = raw || (platform === 'ios' ? '' : 'https://play.google.com/store/apps/details?id=tr.com.namazbecerisi.app');
    if (!target) return;
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.openExternalUrl === 'function') {
        if (window.NamazAndroid.openExternalUrl(target)) return;
      }
      const w = window.open(target, '_blank', 'noopener,noreferrer');
      if (!w) window.location.href = target;
    } catch (e) {}
  }

  function reportClientError(source, err) {
    try {
      const msg = String((err && (err.stack || err.message)) || err || 'Unknown error').slice(0, 500);
      if (!window.__namazDiagLog) window.__namazDiagLog = [];
      window.__namazDiagLog.push({ ts: Date.now(), source: String(source || 'js'), message: msg });
      if (window.__namazDiagLog.length > 20) window.__namazDiagLog.shift();
      if (typeof console !== 'undefined' && console.error) {
        console.error('[Namaz/' + source + ']', msg);
      }
      if (window.NamazAndroid && typeof window.NamazAndroid.logClientDiagnostic === 'function') {
        window.NamazAndroid.logClientDiagnostic('error', String(source || 'js'), msg);
      }
    } catch (e) {}
  }

  function hasNativeAndroidBridge() {
    return Boolean(
      typeof window !== 'undefined' &&
      window.NamazAndroid &&
      window.NamazAndroid.__isWebBridge !== true &&
      typeof window.NamazAndroid.checkAppUpdateAsync === 'function'
    );
  }

  function isIosUpdateEligible() {
    return Boolean(
      typeof window !== 'undefined' &&
      window.NamazAndroid &&
      window.NamazAndroid.__isWebBridge === true &&
      typeof window.NamazAndroid.checkAppUpdateAsync === 'function' &&
      typeof window.NamazAndroid.isNativeIosApp === 'function' &&
      window.NamazAndroid.isNativeIosApp() === true
    );
  }

  function canCheckAppUpdate() {
    return hasNativeAndroidBridge() || isIosUpdateEligible();
  }

  function showAppUpdateModal(cfg) {
    if (!canCheckAppUpdate()) return;
    if (!cfg || !cfg.available) return;
    const storeUrl = resolveUpdateStoreUrl(cfg);
    const platform = (cfg && cfg.platform) ? String(cfg.platform).toLowerCase() : detectClientPlatform();
    if (platform === 'ios' && !storeUrl) return;

    const forceUpdate = cfg.forceUpdate === true;
    const latestCode = Number(cfg.latestVersionCode) || 0;
    if (!forceUpdate) {
      try {
        if (sessionStorage.getItem('namaz_update_dismissed_v') === String(latestCode)) return;
      } catch (e) {}
    }

    const L = APP_UPDATE_I18N[CURRENT_LANG] || APP_UPDATE_I18N.tr;
    const titleText = (cfg.title && String(cfg.title).trim()) ? String(cfg.title).trim() : L.title;
    const msgText = (cfg.message && String(cfg.message).trim()) ? String(cfg.message).trim() : L.message;

    let backdrop = el('appUpdateModal');
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);

    backdrop = document.createElement('div');
    backdrop.id = 'appUpdateModal';
    backdrop.className = 'app-update-backdrop';
    backdrop.dataset.forceUpdate = forceUpdate ? '1' : '0';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'appUpdateModalTitle');

    const card = document.createElement('div');
    card.className = 'app-update-card';

    const header = document.createElement('div');
    header.className = 'app-update-header';
    const icon = document.createElement('div');
    icon.className = 'app-update-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path></svg>';
    const h3 = document.createElement('h3');
    h3.id = 'appUpdateModalTitle';
    h3.className = 'app-update-title';
    h3.textContent = titleText;
    header.appendChild(icon);
    header.appendChild(h3);

    const p = document.createElement('p');
    p.className = 'app-update-msg';
    p.textContent = msgText;

    const actions = document.createElement('div');
    actions.className = 'app-update-actions';

    const updateBtn = document.createElement('button');
    updateBtn.type = 'button';
    updateBtn.className = 'btn-primary';
    updateBtn.textContent = L.updateBtn;
    updateBtn.addEventListener('click', function () {
      openUpdateStoreUrl(storeUrl);
    });
    actions.appendChild(updateBtn);

    const closeUpdateModal = function () {
      if (forceUpdate) return;
      try { sessionStorage.setItem('namaz_update_dismissed_v', String(latestCode)); } catch (e) {}
      backdrop.classList.add('hidden');
      if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    };

    if (!forceUpdate) {
      const laterBtn = document.createElement('button');
      laterBtn.type = 'button';
      laterBtn.className = 'btn-secondary';
      laterBtn.textContent = L.laterBtn;
      laterBtn.addEventListener('click', closeUpdateModal);
      actions.appendChild(laterBtn);

      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) closeUpdateModal();
      });
    }

    card.appendChild(header);
    card.appendChild(p);
    card.appendChild(actions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
  }

  async function checkForAppUpdate() {
    try {
      if (!canCheckAppUpdate()) return;
      const res = await callAndroidAsync('checkAppUpdateAsync', [], null, []);
      if (res && res.ok && res.available === true && res.enabled === true && Number(res.latestVersionCode) > Number(res.currentVersionCode)) {
        showAppUpdateModal(res);
      }
    } catch (e) {}
  }

  function initApp() {
    savePreferredLanguageLocal(CURRENT_LANG);
    if (window.NamazAndroid && typeof window.NamazAndroid.setPreferredLanguage === 'function') {
      try {
        const nativeLang = typeof window.NamazAndroid.getPreferredLanguage === 'function'
          ? String(window.NamazAndroid.getPreferredLanguage() || '').trim().toLowerCase()
          : '';
        if (nativeLang !== CURRENT_LANG) {
          window.NamazAndroid.setPreferredLanguage(CURRENT_LANG);
        }
      } catch (e) {}
    }
    restoreState();
    applyTheme(appState.darkMode);
    applyGender(appState.gender);
    applyFontScale(appState.fontScale);
    applyAudioMode(appState.audioMode);
    applySpeed(appState.speed);
    applyLayerToggles();
    bindEvents();
    checkAndTriggerFajrAutoReset();
    syncCompletedVakitsToNative();
    ensureFajrAutoResetWatcher();
    window.addEventListener('online', triggerBackgroundSync);
    window.addEventListener('focus', function () {
      checkAndTriggerFajrAutoReset();
      checkDueCustomAlarmsTick();
      if (appState.currentView === 'homeView') renderHomeState();
      if (appState.currentView === 'namazKayitView') refreshKayitEligibility();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkAndTriggerFajrAutoReset();
        checkDueCustomAlarmsTick();
        if (appState.currentView === 'homeView') renderHomeState();
        if (appState.currentView === 'namazKayitView') refreshKayitEligibility();
      }
    });
    startCustomAlarmScheduler();
    function cleanupOnUnload() {
      try { persistNavState(true); } catch (e) {}
      try { notifyNativePlaybackState(false); } catch (e) {}
      try { clearPlaybackTimers(); } catch (e) {}
      try { stopSpeech(); } catch (e) {}
      try { stopAlarmRingtonePreview(); } catch (e) {}
      try { stopAlarmRingingMedia({ keepNative: true }); } catch (e) {}
      try { stopCustomAlarmScheduler(); } catch (e) {}
      closeLocationPromptModal();
      closeHomeVakitTimesModal();
      stopHomeCountdownTimer();
      stopVakitCalendarTimer();
      stopQiblaCompass();
      if (__appUpdateTimer) {
        clearTimeout(__appUpdateTimer);
        __appUpdateTimer = null;
      }
      if (__fajrAutoResetTimer) {
        clearInterval(__fajrAutoResetTimer);
        __fajrAutoResetTimer = null;
      }
      if (__kayitEligibilityTimer) {
        clearInterval(__kayitEligibilityTimer);
        __kayitEligibilityTimer = null;
      }
      if (__syncBannerTimer) {
        clearTimeout(__syncBannerTimer);
        __syncBannerTimer = null;
      }
      if (__kayitToastTimer) {
        clearTimeout(__kayitToastTimer);
        __kayitToastTimer = null;
      }
    }
    window.addEventListener('unhandledrejection', function (ev) {
      reportClientError('unhandledrejection', ev && ev.reason ? ev.reason : 'Unhandled promise rejection');
      try { ev.preventDefault(); } catch (e) {}
    });
    window.addEventListener('beforeunload', cleanupOnUnload);
    window.addEventListener('pagehide', cleanupOnUnload);
    triggerBackgroundSync();
    if (canCheckAppUpdate()) {
      __appUpdateTimer = setTimeout(function () {
        __appUpdateTimer = null;
        checkForAppUpdate();
      }, 450);
    }
    function checkAndOpenActiveNativeAlarm() {
      if (__activeRingingAlarm) {
        const ov = el('alarmRingingOverlay');
        if (ov && ov.classList.contains('hidden')) {
          ov.classList.remove('hidden');
        }
        return true;
      }
      let payload = null;
      if (window.NamazAndroid && typeof window.NamazAndroid.consumePendingRingAlarmJson === 'function') {
        try {
          const ringRaw = String(window.NamazAndroid.consumePendingRingAlarmJson() || '').trim();
          if (ringRaw && ringRaw.charAt(0) === '{') {
            const parsedRing = JSON.parse(ringRaw);
            if (parsedRing && parsedRing.alarmId) payload = parsedRing;
          }
        } catch (e) {}
      }
      if (!payload && window.NamazAndroid && typeof window.NamazAndroid.getPersistentActiveAlarmJson === 'function') {
        try {
          const persistedRaw = String(window.NamazAndroid.getPersistentActiveAlarmJson() || '').trim();
          if (persistedRaw && persistedRaw.charAt(0) === '{') {
            const parsedPersisted = JSON.parse(persistedRaw);
            if (parsedPersisted && parsedPersisted.isRinging && parsedPersisted.alarmId) {
              payload = Object.assign({ autoOpenChallenge: true }, parsedPersisted);
            }
          }
        } catch (e) {}
      }
      if (payload && payload.alarmId && typeof window.__namazTriggerNativeAlarmRing === 'function') {
        openVakitTabFromExternal('alarm');
        return Boolean(window.__namazTriggerNativeAlarmRing(payload.alarmId, Boolean(payload.isSnoozed), payload));
      }
      return false;
    }

    let externalOpenTab = '';
    try {
      const qp = new URLSearchParams(window.location.search).get('open_tab');
      if (qp) externalOpenTab = String(qp).trim().toLowerCase();
    } catch (e) {}
    if (window.NamazAndroid && typeof window.NamazAndroid.consumePendingOpenTab === 'function') {
      try {
        const nativeTab = String(window.NamazAndroid.consumePendingOpenTab() || '').trim().toLowerCase();
        if (!externalOpenTab && nativeTab) externalOpenTab = nativeTab;
      } catch (e) {}
    }

    ensureHomeTakdimButtonDom();
    if (checkAndOpenActiveNativeAlarm()) {
      // Directly opened active alarm screen
    } else if (externalOpenTab === 'calendar' || externalOpenTab === 'compass' || externalOpenTab === 'location' || externalOpenTab === 'alarm') {
      openVakitTabFromExternal(externalOpenTab);
    } else {
      if (!restoreNavState()) {
        showView('homeView');
      }
      maybeShowTakdimOnStartup();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkAndOpenActiveNativeAlarm();
      }
    });
    window.addEventListener('focus', function () {
      checkAndOpenActiveNativeAlarm();
    });
    navStateReady = true;
    persistNavState(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
