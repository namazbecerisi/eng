(function () {
  'use strict';

  const I18N = window.NAMAZ_I18N || {};
  const CURRENT_LANG = I18N.lang || 'tr';
  const LOCALE = I18N.locale || CURRENT_LANG;
  const SPEECH_LANG = I18N.speechLang || LOCALE;
  const ASSET_BASE = '../';

  const SUPPORTED_LANGUAGES = [
    { code: 'tr', label: 'Türkçe', file: '../tr.html' },
    { code: 'en', label: 'İngilizce', file: '../eng.html' },
    { code: 'ru', label: 'Rusça', file: 'rus.html' },
    { code: 'ar', label: 'Arapça', file: 'ara.html' },
    { code: 'de', label: 'Almanca', file: 'deu.html' },
    { code: 'fr', label: 'Fransızca', file: 'fra.html' },
    { code: 'es', label: 'İspanyolca', file: 'spa.html' },
    { code: 'pt', label: 'Portekizce', file: 'por.html' },
    { code: 'zh', label: 'Çince', file: 'zho.html' },
    { code: 'ku', label: 'Kürtçe (Kurmancî)', file: 'kur.html' },
    { code: 'hi', label: 'Hintçe', file: 'hin.html' },
    { code: 'ur', label: 'Urduca', file: 'urd.html' },
    { code: 'bn', label: 'Bengalce', file: 'ben.html' },
    { code: 'id', label: 'Endonezce', file: 'ind.html' },
    { code: 'ko', label: 'Korece', file: 'kor.html' }
  ];

  const LOCALIZED_LANG_LABELS = {
    ar: { tr: 'التركية', en: 'الإنجليزية', ru: 'الروسية', ar: 'العربية', de: 'الألمانية', fr: 'الفرنسية', es: 'الإسبانية', pt: 'البرتغالية', zh: 'الصينية', ku: 'الكردية (الكرمانجية)', hi: 'الهندية', ur: 'الأردية', bn: 'البنغالية', id: 'الإندونيسية', ko: 'الكورية' },
    de: { tr: 'Türkisch', en: 'Englisch', ru: 'Russisch', ar: 'Arabisch', de: 'Deutsch', fr: 'Französisch', es: 'Spanisch', pt: 'Portugiesisch', zh: 'Chinesisch', ku: 'Kurdisch (Kurmandschi)', hi: 'Hindi', ur: 'Urdu', bn: 'Bengalisch', id: 'Indonesisch', ko: 'Koreanisch' },
    fr: { tr: 'Turc', en: 'Anglais', ru: 'Russe', ar: 'Arabe', de: 'Allemand', fr: 'Français', es: 'Espagnol', pt: 'Portugais', zh: 'Chinois', ku: 'Kurde (Kurmandji)', hi: 'Hindi', ur: 'Ourdou', bn: 'Bengali', id: 'Indonésien', ko: 'Coréen' },
    es: { tr: 'Turco', en: 'Inglés', ru: 'Ruso', ar: 'Árabe', de: 'Alemán', fr: 'Francés', es: 'Español', pt: 'Portugués', zh: 'Chino', ku: 'Kurdo (Kurmanji)', hi: 'Hindi', ur: 'Urdu', bn: 'Bengalí', id: 'Indonesio', ko: 'Coreano' },
    pt: { tr: 'Turco', en: 'Inglês', ru: 'Russo', ar: 'Árabe', de: 'Alemão', fr: 'Francês', es: 'Espanhol', pt: 'Português', zh: 'Chinês', ku: 'Curdo (Kurmanji)', hi: 'Hindi', ur: 'Urdu', bn: 'Bengali', id: 'Indonésio', ko: 'Coreano' },
    zh: { tr: '土耳其语', en: '英语', ru: '俄语', ar: '阿拉伯语', de: '德语', fr: '法语', es: '西班牙语', pt: '葡萄牙语', zh: '中文', ku: '库尔德语（库尔曼吉语）', hi: '印地语', ur: '乌尔都语', bn: '孟加拉语', id: '印度尼西亚语', ko: '韩语' },
    ku: { tr: 'Tirkî', en: 'Îngilîzî', ru: 'Rûsî', ar: 'Erebî', de: 'Almanî', fr: 'Fransî', es: 'Spanî', pt: 'Portekîzî', zh: 'Çînî', ku: 'Kurdî (Kurmancî)', hi: 'Hindî', ur: 'Urdûyî', bn: 'Bengalî', id: 'Îndonezî', ko: 'Koreyî' },
    hi: { tr: 'तुर्की', en: 'अंग्रेज़ी', ru: 'रूसी', ar: 'अरबी', de: 'जर्मन', fr: 'फ़्रेंच', es: 'स्पेनिश', pt: 'पुर्तगाली', zh: 'चीनी', ku: 'कुर्द (कुर्मंजी)', hi: 'हिन्दी', ur: 'उर्दू', bn: 'बंगाली', id: 'इंडोनेशियाई', ko: 'कोरियाई' },
    ur: { tr: 'ترکی', en: 'انگریزی', ru: 'روسی', ar: 'عربی', de: 'جرمن', fr: 'فرانسیسی', es: 'ہسپانوی', pt: 'پرتگالی', zh: 'چینی', ku: 'کردی (کرمانجی)', hi: 'ہندی', ur: 'اردو', bn: 'بنگالی', id: 'انڈونیشیائی', ko: 'کوریائی' },
    bn: { tr: 'তুর্কি', en: 'ইংরেজি', ru: 'রুশ', ar: 'আরবি', de: 'জার্মান', fr: 'ফরাসি', es: 'স্প্যানিশ', pt: 'পর্তুগিজ', zh: 'চীনা', ku: 'কুর্দি (কুরমানজি)', hi: 'হিন্দি', ur: 'উর্দু', bn: 'বাংলা', id: 'ইন্দোনেশীয়', ko: 'কোরীয়' },
    id: { tr: 'Bahasa Turki', en: 'Bahasa Inggris', ru: 'Bahasa Rusia', ar: 'Bahasa Arab', de: 'Bahasa Jerman', fr: 'Bahasa Prancis', es: 'Bahasa Spanyol', pt: 'Bahasa Portugis', zh: 'Bahasa Mandarin', ku: 'Bahasa Kurdi (Kurmanji)', hi: 'Bahasa Hindi', ur: 'Bahasa Urdu', bn: 'Bahasa Bengali', id: 'Bahasa Indonesia', ko: 'Bahasa Korea' },
    ko: { tr: '튀르키예어', en: '영어', ru: '러시아어', ar: '아랍어', de: '독일어', fr: '프랑스어', es: '스페인어', pt: '포르투갈어', zh: '중국어', ku: '쿠르드어 (쿠르만지어)', hi: '힌디어', ur: '우르두어', bn: '벵골어', id: '인도네시아어', ko: '한국어' }
  };

  const LOCATION_PROMPT_I18N = {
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
    }
  };

  const VAKIT_ACTIVE_I18N = {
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
    ko: { badge: '예배 시간', pending: '예배 대기 중' }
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

      pushSentenceSteps(steps, 'kiyam', rLabel, ST.fatiha, TEXTS.fatihaParts);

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
    drawerOpen: false
  };

  let autoPlayTimer = null;
  let timerAnimFrame = null;
  let stepStartTime = 0;
  let audioCtx = null;
  let activeAudio = null;
  let sharedAudioPlayer = null;
  let audioQueueToken = 0;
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

  function stopSpeech() {
    audioQueueToken += 1;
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

  function speakStep(step, onComplete) {
    stopSpeech();
    if (appState.audioMode !== 'voice') return false;

    if (step.audio && step.audio.length > 0) {
      const token = audioQueueToken;
      const files = step.audio.slice();
      let fileIdx = 0;

      function clearSharedPlayer(audio) {
        if (!audio) return;
        try {
          audio.onended = null;
          audio.onerror = null;
          audio.ontimeupdate = null;
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        } catch (e) {}
      }

      function playFileAt(rawPath, allowMaleFallback) {
        if (token !== audioQueueToken || appState.audioMode !== 'voice') return;
        const resolved = resolveAudioSrc(rawPath, !allowMaleFallback);
        if (!resolved) {
          playNextFile();
          return;
        }
        const src = encodeURI(resolved);
        let fallbackTried = !allowMaleFallback;

        try {
          const audio = getSharedAudioPlayer();
          audio.onended = null;
          audio.onerror = null;
          audio.ontimeupdate = null;
          try { audio.pause(); } catch (e) {}
          activeAudio = audio;
          audio.src = src;
          audio.playbackRate = appState.speed;

          audio.ontimeupdate = function () {
            if (token !== audioQueueToken || !appState.isPlaying) return;
            const timerFill = el('stepTimerFill');
            if (timerFill && audio.duration > 0) {
              const fileProgress = audio.currentTime / audio.duration;
              const overall = ((fileIdx - 1 + fileProgress) / files.length) * 100;
              timerFill.style.width = Math.min(100, overall) + '%';
            }
          };

          audio.onended = function () {
            if (token !== audioQueueToken) return;
            playNextFile();
          };

          audio.onerror = function () {
            if (token !== audioQueueToken) return;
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
          };

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
              if (token !== audioQueueToken) return;
              if (!fallbackTried && appState.gender === 'k') {
                const maleFallback = resolveAudioSrc(rawPath, true);
                if (maleFallback && maleFallback !== resolved) {
                  fallbackTried = true;
                  clearSharedPlayer(audio);
                  playFileAt(rawPath, false);
                  return;
                }
              }
              if (typeof onComplete === 'function') {
                onComplete();
              }
            });
          }
        } catch (err) {
          clearSharedPlayer(activeAudio);
          playNextFile();
        }
      }

      function playNextFile() {
        if (token !== audioQueueToken || appState.audioMode !== 'voice') return;
        if (fileIdx >= files.length) {
          if (typeof onComplete === 'function') onComplete();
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
      if ('speechSynthesis' in window && window.speechSynthesis) {
        const textToSpeak = step.trans ? (step.banner + '. ' + step.trans) : step.banner;
        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang = SPEECH_LANG;
        utter.rate = Math.min(1.5, Math.max(0.7, appState.speed));
        window.speechSynthesis.speak(utter);
      }
    } catch (err) {}
    return false;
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
  }

  function applyGender(gender) {
    const nextGender = gender === 'k' ? 'k' : 'e';
    const changed = appState.gender !== nextGender;
    appState.gender = nextGender;
    document.documentElement.classList.toggle('theme-female', appState.gender === 'k');
    document.querySelectorAll('#genderRow .pill-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-gender') === appState.gender);
    });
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
    const eb = el('topbarEyebrow');
    const tt = el('topbarTitle');
    const bb = el('backBtn');
    const tv = el('topVakitlerBtn');
    const te = el('topEgitimciBtn');
    const ts = el('topSartlarBtn');
    const sb = el('settingsBtn');
    if (eb) eb.textContent = eyebrow;
    if (tt) tt.textContent = title;
    if (bb) bb.classList.toggle('hidden', !showBack);
    if (tv) tv.classList.toggle('is-active', appState.currentView === 'vakitlerView');
    if (te) te.classList.toggle('is-active', appState.currentView === 'egitimciView');
    if (ts) ts.classList.toggle('is-active', appState.currentView === 'sartlarView');
    if (sb) sb.classList.toggle('is-active', appState.currentView === 'settingsView');
  }

  function showView(viewId) {
    const TB = I18N.topbar || {};
    if (appState.currentView !== 'settingsView' && viewId === 'settingsView') {
      appState.prevView = appState.currentView;
    }
    if (appState.currentView === 'prayerView' && viewId !== 'prayerView') {
      pausePlayback();
    }
    appState.currentView = viewId;

    ['homeView', 'rekatView', 'prayerView', 'sartlarView', 'egitimciView', 'vakitlerView', 'namazKayitView', 'settingsView'].forEach(function (id) {
      const node = el(id);
      if (node) node.classList.toggle('hidden', id !== viewId);
    });

    const playerBar = el('playerBar');
    if (playerBar) playerBar.classList.toggle('hidden', viewId !== 'prayerView');

    const main = el('mainContent');
    if (main) main.scrollTop = 0;

    if (viewId === 'homeView') {
      updateTopbar(TB.homeEyebrow, TB.homeTitle, false);
      renderHomeState();
    } else if (viewId === 'rekatView' && appState.selectedVakit) {
      const v = VAKITLER[appState.selectedVakit];
      updateTopbar(fmt(TB.rekatEyebrowTpl, { sub: v.sub, name: v.name }), fmt(TB.rekatTitleTpl, { sub: v.sub, name: v.name }), true);
    } else if (viewId === 'prayerView' && appState.selectedVakit && appState.selectedRekat) {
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
    }
    persistNavState();
  }

  function renderSartlarCombined() {
    const tab = appState.sartlarMainTab || 'abdest';
    const tabAbdest = el('sartlarMainTabAbdest');
    const tabSartlar = el('sartlarMainTabSartlar');
    const tabBilgiler = el('sartlarMainTabBilgiler');

    const contentAbdest = el('sartlarAbdestContent');
    const contentNamaz = el('sartlarNamazContent');
    const contentBilgiler = el('sartlarBilgilerContent');

    if (tabAbdest) tabAbdest.classList.toggle('active', tab === 'abdest');
    if (tabSartlar) tabSartlar.classList.toggle('active', tab === 'sartlar');
    if (tabBilgiler) tabBilgiler.classList.toggle('active', tab === 'bilgiler');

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
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return '';
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (!res || !res.ok || !res.times || !res.times.timeZoneId) return '';
      const t = res.times;
      const nowHm = formatTimeH23(new Date(), t.timeZoneId);
      if (!nowHm || !/^\d{2}:\d{2}$/.test(nowHm)) return '';
      if (t.imsak && t.gunes && nowHm >= t.imsak && nowHm < t.gunes) return 'sabah';
      if (t.ogle && t.ikindi && nowHm >= t.ogle && nowHm < t.ikindi) return 'ogle';
      if (t.ikindi && t.aksam && nowHm >= t.ikindi && nowHm < t.aksam) return 'ikindi';
      if (t.aksam && t.yatsi && nowHm >= t.aksam && nowHm < t.yatsi) return 'aksam';
      if ((t.yatsi && nowHm >= t.yatsi) || (t.imsak && nowHm < t.imsak)) return 'yatsi';
      return '';
    } catch (e) {
      return '';
    }
  }

  function syncCardActiveIndicators(card, isCurrentPending) {
    let badge = card.querySelector('.vakit-active-badge');
    let pill = card.querySelector('.vakit-pending-pill');
    if (isCurrentPending) {
      const labels = VAKIT_ACTIVE_I18N[CURRENT_LANG] || VAKIT_ACTIVE_I18N.de;
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'vakit-active-badge';
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML = ACTIVE_CLOCK_SVG + '<span>' + escapeHtml(labels.badge) + '</span><span class="vakit-active-dot"></span>';
        card.insertBefore(badge, card.firstChild);
      }
      if (!pill) {
        pill = document.createElement('div');
        pill.className = 'vakit-pending-pill';
        pill.setAttribute('aria-hidden', 'true');
        pill.innerHTML = ACTIVE_MOSQUE_SVG + '<span class="vakit-pending-text">' + escapeHtml(labels.pending) + '</span><span class="vakit-pending-arrow">&rsaquo;</span>';
        card.appendChild(pill);
      }
    } else {
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
    }
  }

  function renderHomeState() {
    const UI = I18N.ui || {};
    const vakitKeys = Object.keys(VAKITLER);
    const totalRekatSections = vakitKeys.length;
    const doneCount = vakitKeys.filter(function (key) {
      return VAKITLER[key].rekats.every(function (r) {
        return appState.completedRekats.indexOf(key + ':' + r.id) !== -1;
      });
    }).length;
    const pill = el('homeProgressPill');
    if (pill) pill.textContent = fmt(UI.progressPillTpl, { done: doneCount, total: totalRekatSections });

    const activeVakitKey = getCurrentActiveVakitKey();
    vakitKeys.forEach(function (key) {
      const v = VAKITLER[key];
      const card = document.querySelector('.vakit-card[data-vakit="' + key + '"]');
      if (!card) return;
      const allDone = v.rekats.every(function (r) {
        return appState.completedRekats.indexOf(key + ':' + r.id) !== -1;
      });
      const isCurrentPending = !allDone && activeVakitKey === key;
      card.classList.toggle('is-done', allDone);
      card.classList.toggle('is-current-vakit', isCurrentPending);
      syncCardActiveIndicators(card, isCurrentPending);
    });

    const resumeBanner = el('resumeBanner');
    const resumeTitle = el('resumeTitle');
    if (resumeBanner && resumeTitle) {
      if (appState.lastPrayer && VAKITLER[appState.lastPrayer.vakit]) {
        const v = VAKITLER[appState.lastPrayer.vakit];
        const rk = v.rekats.find(function (item) { return item.id === appState.lastPrayer.rekatId; });
        if (rk) {
          resumeTitle.textContent = v.name + ' · ' + rk.label;
          resumeBanner.classList.remove('hidden');
        } else {
          resumeBanner.classList.add('hidden');
        }
      } else {
        resumeBanner.classList.add('hidden');
      }
    }
  }

  function openVakit(vakitKey) {
    const v = VAKITLER[vakitKey];
    if (!v || !v.rekats.length) return;
    startPrayer(vakitKey, v.rekats[0]);
  }

  function startPrayer(vakitKey, rekatObj) {
    appState.selectedVakit = vakitKey;
    appState.selectedRekat = rekatObj;
    appState.steps = buildPrayerSteps(vakitKey, rekatObj);
    appState.stepIndex = 0;
    appState.drawerOpen = false;
    appState.lastPrayer = { vakit: vakitKey, rekatId: rekatObj.id };
    persistState();

    const drawer = el('stepDrawer');
    if (drawer) drawer.classList.add('hidden');
    const drawerBtn = el('stepListToggleBtn');
    if (drawerBtn) drawerBtn.setAttribute('aria-expanded', 'false');

    renderStepDrawer();
    showView('prayerView');
    renderPrayerStep(false);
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
        appState.stepIndex = idx;
        toggleDrawer(false);
        renderPrayerStep(appState.isPlaying);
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
    appState.stepIndex = appState.steps.length - 1;
    toggleDrawer(false);
    renderPrayerStep(appState.isPlaying);
    if (appState.isPlaying) scheduleNextStep();
  }

  function renderPrayerStep(triggerAudio) {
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

    if (isLast && appState.selectedVakit && appState.selectedRekat) {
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
      playChime(st.pose);
      const hasMp3 = speakStep(st, function () {
        if (appState.isPlaying) advanceFromAudio();
      });
      if (appState.isPlaying && !hasMp3) {
        scheduleTimerForStep(st);
      }
    } else if (appState.isPlaying) {
      scheduleNextStep();
    }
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
        renderPrayerStep(true);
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
        renderPrayerStep(true);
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
    const hasMp3 = appState.audioMode === 'voice' && currentStep.audio && currentStep.audio.length > 0;
    if (!hasMp3) {
      scheduleTimerForStep(currentStep);
    }
  }

  function startPlayback() {
    if (!appState.steps.length) return;
    if (appState.stepIndex >= appState.steps.length - 1) {
      appState.stepIndex = 0;
      renderPrayerStep(false);
    }
    appState.isPlaying = true;
    updatePlayButtonVisual();
    const st = appState.steps[appState.stepIndex];
    playChime(st.pose);
    const hasMp3 = speakStep(st, function () {
      if (appState.isPlaying) advanceFromAudio();
    });
    if (!hasMp3) {
      scheduleTimerForStep(st);
    }
  }

  function pausePlayback() {
    appState.isPlaying = false;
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
    if (isLocationPromptOpen()) {
      closeLocationPromptModal();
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
      resumeBtn.addEventListener('click', function () {
        if (!appState.lastPrayer) return;
        const v = VAKITLER[appState.lastPrayer.vakit];
        if (!v) return;
        const rk = v.rekats.find(function (item) { return item.id === appState.lastPrayer.rekatId; });
        if (rk) startPrayer(appState.lastPrayer.vakit, rk);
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
          renderPrayerStep(appState.isPlaying);
        }
      });
    }

    const nextStepBtn = el('nextStepBtn');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', function () {
        if (appState.stepIndex < appState.steps.length - 1) {
          clearPlaybackTimers();
          appState.stepIndex += 1;
          renderPrayerStep(appState.isPlaying);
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
        renderPrayerStep(false);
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
          loadKayitProfileAndRecords(true);
        } else {
          kayitState.activeUserCode = '';
          kayitState.activeUserLabel = '';
          updateKayitUserDeleteButtonState();
          const card = el('kayitReportCard');
          const errEl = el('kayitSaveError');
          kayitState.report = null;
          if (card) card.classList.add('hidden');
          if (errEl) errEl.textContent = '';
          refreshKayitEligibility();
        }
      });
    }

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

    const resetProgressBtn = el('resetProgressBtn');
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener('click', function () {
        const statusEl = el('resetStatus');
        if (resetProgressBtn.dataset.armed !== 'true') {
          resetProgressBtn.dataset.armed = 'true';
          resetProgressBtn.classList.add('is-armed');
          resetProgressBtn.textContent = UI.resetConfirmBtn;
          if (statusEl) statusEl.textContent = '';
          return;
        }
        resetProgressBtn.dataset.armed = 'false';
        resetProgressBtn.classList.remove('is-armed');
        resetProgressBtn.textContent = UI.resetBtn;
        resetDailyProgress(true);
      });
    }

    initFeedbackSection();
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
      const resetBox = el('resetProgressBtn') ? el('resetProgressBtn').closest('.info-box') : null;
      if (resetBox && resetBox.parentNode) {
        resetBox.parentNode.insertBefore(box, resetBox.nextSibling);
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
    return entry.file;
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
    const params = new URLSearchParams();
    Object.keys(navState).forEach(function (k) {
      const val = navState[k];
      if (val !== '' && val !== null && val !== undefined) {
        params.set(k, String(val));
      }
    });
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
    } else if (nav.view === 'rekatView' && appState.selectedVakit) {
      showView('rekatView');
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

  function initVakitlerView() {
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
    if (!window.NamazAndroid) return;
    const hasAsync = typeof window.NamazAndroid.searchOnlineLocationsAsync === 'function';
    const hasSync = typeof window.NamazAndroid.searchOnlineLocations === 'function';
    if (!hasAsync && !hasSync) return;

    if (statusEl) statusEl.textContent = UI.searchingOnline;
    if (resultsEl) resultsEl.classList.add('hidden');

    function handleOnlineResponse(raw) {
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

    if (hasAsync) {
      window.NamazAndroid.searchOnlineLocationsAsync(q, CURRENT_LANG)
        .then(handleOnlineResponse)
        .catch(function () {
          if (statusEl) statusEl.textContent = UI.searchError;
        });
    } else {
      setTimeout(function () {
        try {
          handleOnlineResponse(window.NamazAndroid.searchOnlineLocations(q, CURRENT_LANG));
        } catch (e) {
          if (statusEl) statusEl.textContent = UI.searchError;
        }
      }, 25);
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
    const UI = I18N.ui || {};
    const TR = I18N.timeRows || {};
    if (!loc || !times) return;
    const methodCode = times.calcMethod || loc.calcMethod || 'DIYANET';
    const methodLabel = METHOD_SHORT[methodCode] || methodCode;
    const tzPill = el('vakitTzPill');
    if (tzPill) tzPill.textContent = fmt(UI.tzPillTpl, { tz: times.timeZoneId, method: methodLabel });

    const countryLabel = getCountryLabel(loc.countryCode, loc.countryNameEn, loc.countryNameTr);
    const heading = el('vakitLocationHeading');
    if (heading) heading.textContent = loc.province + ' / ' + loc.district + ' (' + countryLabel + ')';

    let nowHm = '';
    let displayDate = times.dateIso.split('-').reverse().join('.');
    try {
      const now = new Date();
      nowHm = formatTimeH23(now, times.timeZoneId);
      displayDate = new Intl.DateTimeFormat(LOCALE, {
        timeZone: times.timeZoneId,
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }).format(now);
    } catch (e) {}

    const dateSub = el('vakitDateSub');
    if (dateSub) dateSub.textContent = displayDate + (nowHm ? (' · ' + fmt(UI.localTimeTpl, { hm: nowHm })) : '');

    const rows = [
      { key: 'imsak', label: TR.imsak, time: times.imsak },
      { key: 'gunes', label: TR.gunes, time: times.gunes },
      { key: 'ogle', label: TR.ogle, time: times.ogle },
      { key: 'ikindi', label: TR.ikindi, time: times.ikindi },
      { key: 'aksam', label: TR.aksam, time: times.aksam },
      { key: 'yatsi', label: TR.yatsi, time: times.yatsi }
    ];

    let activeKey = '';
    if (nowHm) {
      for (let i = 0; i < rows.length; i += 1) {
        if (nowHm < rows[i].time) {
          activeKey = rows[i].key;
          break;
        }
      }
      if (!activeKey) activeKey = 'imsak';
    }

    const listEl = el('vakitTimesList');
    if (!listEl) return;
    listEl.innerHTML = '';
    rows.forEach(function (row) {
      const isNext = row.key === activeKey;
      const div = document.createElement('div');
      div.className = isNext ? 'vakit-time-row is-active-vakit' : 'vakit-time-row';
      div.innerHTML =
        '<span class="vakit-time-name">' +
          '<span>' + escapeHtml(row.label) + '</span>' +
          (isNext ? '<span class="vakit-time-badge">' + escapeHtml(TR.nextBadge) + '</span>' : '') +
        '</span>' +
        '<span class="vakit-time-val">' + escapeHtml(row.time) + '</span>';
      listEl.appendChild(div);
    });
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
    ko: { on_time_30: '0~30분', in_time: '31~60분', after_60: '60분+' }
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
      noActiveVakit: 'Şu an aktif bir namaz vakti içinde değilsiniz; yalnızca vakti giren namaz kaydedilebilir.',
      activeRuleTpl: 'Aktif vakit: {vakit}. Yalnızca vakti giren namaz puanlanır (İlk 30 dk: 100 · 31–60 dk: 80 · 60 dk+: 50 puan); geçmiş veya gelecek vakitler kaydedilmez.',
      yatsiUntilFajr: 'Yatsı vakti ertesi gün Sabah (İmsak) vaktine kadar açıktır.',
      errExpired: 'Bu namazın vakti geçmiştir; yalnızca içinde bulunulan aktif vakit kaydedilebilir.'
    },
    en: {
      noActiveVakit: 'You are not currently inside an active prayer time; only the current prayer can be recorded.',
      activeRuleTpl: 'Active prayer: {vakit}. Only on-time prayers earn points (0–30 min: 100 · 31–60 min: 80 · 60+ min: 50 pts); past or future prayers are not accepted.',
      yatsiUntilFajr: 'Isha remains open until the next day\'s Fajr time.',
      errExpired: 'This prayer time has already passed; only the current active prayer can be recorded.'
    },
    ru: {
      noActiveVakit: 'Сейчас нет активного времени намаза; можно записать только текущий наступивший намаз.',
      activeRuleTpl: 'Текущий намаз: {vakit}. Баллы начисляются только в своё время (0–30 мин: 100 · 31–60 мин: 80 · 60+ мин: 50); прошедшие и будущие намазы не принимаются.',
      yatsiUntilFajr: 'Время ночного намаза (Иша) открыто до наступления утреннего (Фаджр) следующего дня.',
      errExpired: 'Время этого намаза уже прошло; можно записать только текущий активный намаз.'
    },
    ar: {
      noActiveVakit: 'لا يوجد وقت صلاة نشط حاليًا؛ لا يمكن تسجيل إلا الصلاة التي دخل وقتها.',
      activeRuleTpl: 'الوقت النشط: {vakit}. تُحتسب النقاط للصلاة في وقتها فقط (أول 30 د: 100 · 31–60 د: 80 · بعد 60 د: 50 نقطة)؛ لا تُقبل الصلوات الفائتة أو القادمة.',
      yatsiUntilFajr: 'يمتد وقت صلاة العشاء حتى دخول وقت الفجر في اليوم التالي.',
      errExpired: 'انتهى وقت هذه الصلاة؛ يمكن تسجيل الوقت النشط الحالي فقط.'
    },
    de: {
      noActiveVakit: 'Derzeit liegt keine aktive Gebetszeit vor; es kann nur das aktuelle Gebet erfasst werden.',
      activeRuleTpl: 'Aktive Gebetszeit: {vakit}. Punkte gibt es nur innerhalb der Gebetszeit (0–30 Min.: 100 · 31–60 Min.: 80 · ab 60 Min.: 50 Punkte); vergangene oder zukünftige Gebete werden nicht akzeptiert.',
      yatsiUntilFajr: 'Die Ischa-Zeit bleibt bis zum Beginn der Fadschr-Zeit am nächsten Tag offen.',
      errExpired: 'Diese Gebetszeit ist bereits abgelaufen; es kann nur das aktuell aktive Gebet gespeichert werden.'
    },
    fr: {
      noActiveVakit: 'Aucun horaire de prière actif pour le moment ; seule la prière en cours peut être enregistrée.',
      activeRuleTpl: 'Prière active : {vakit}. Seules les prières accomplies dans leur horaire rapportent des points (0–30 min : 100 · 31–60 min : 80 · 60+ min : 50 pts) ; les prières passées ou futures ne sont pas acceptées.',
      yatsiUntilFajr: 'La prière d\'Isha reste ouverte jusqu\'à l\'entrée du Fajr du lendemain.',
      errExpired: 'L\'horaire de cette prière est dépassé ; seule la prière actuellement active peut être enregistrée.'
    },
    es: {
      noActiveVakit: 'Actualmente no hay un horario de oración activo; solo se puede registrar la oración en curso.',
      activeRuleTpl: 'Oración activa: {vakit}. Solo puntúan las oraciones en su horario (0–30 min: 100 · 31–60 min: 80 · 60+ min: 50 pts); no se admiten oraciones pasadas ni futuras.',
      yatsiUntilFajr: 'La oración de Isha permanece abierta hasta el inicio del Fayr del día siguiente.',
      errExpired: 'El horario de esta oración ya ha finalizado; solo se puede registrar la oración activa actual.'
    },
    pt: {
      noActiveVakit: 'No momento não há um horário de oração ativo; somente a oração atual pode ser registrada.',
      activeRuleTpl: 'Oração ativa: {vakit}. Somente orações no horário pontuam (0–30 min: 100 · 31–60 min: 80 · 60+ min: 50 pts); orações passadas ou futuras não são aceitas.',
      yatsiUntilFajr: 'A oração de Isha permanece aberta até o início do Fajr do dia seguinte.',
      errExpired: 'O horário desta oração já passou; apenas a oração ativa no momento pode ser registrada.'
    },
    zh: {
      noActiveVakit: '当前不在礼拜有效时段内，仅可记录当前已进入时段的礼拜。',
      activeRuleTpl: '当前时段：{vakit}。仅按时礼拜计分（前30分钟：100分 · 31-60分钟：80分 · 60分钟后：50分）；不接受已过或未到时段的礼拜。',
      yatsiUntilFajr: '宵礼有效时段持续至次日晨礼开始前。',
      errExpired: '该礼拜时段已过，仅可记录当前进行中的礼拜。'
    },
    ku: {
      noActiveVakit: 'Niha dema tu nimêjekê ne çalak e; tenê nimêja ku dema wê hatiye dikare were tomarkirin.',
      activeRuleTpl: 'Dema çalak: {vakit}. Tenê nimêja di dema xwe de xal digire (0–30 dq: 100 · 31–60 dq: 80 · 60+ dq: 50 xal); demên borî an bê nayên qebûlkirin.',
      yatsiUntilFajr: 'Dema nimêja Eşa heta destpêka dema Sibehê ya roja din vekirî ye.',
      errExpired: 'Dema vê nimêjê derbas bûye; tenê nimêja çalak a niha dikare were tomarkirin.'
    },
    hi: {
      noActiveVakit: 'इस समय कोई सक्रिय नमाज़ का समय नहीं है; केवल वर्तमान सक्रिय नमाज़ ही दर्ज की जा सकती है।',
      activeRuleTpl: 'सक्रिय समय: {vakit}। केवल समय पर पढ़ी गई नमाज़ को अंक मिलते हैं (0–30 मि.: 100 · 31–60 मि.: 80 · 60+ मि.: 50 अंक); बीती या आगामी नमाज़ स्वीकार नहीं है।',
      yatsiUntilFajr: 'ईशा का समय अगले दिन फ़ज्र शुरू होने तक खुला रहता है।',
      errExpired: 'इस नमाज़ का समय समाप्त हो चुका है; केवल वर्तमान सक्रिय नमाज़ ही दर्ज की जा सकती है।'
    },
    ur: {
      noActiveVakit: 'اس وقت کوئی فعال نماز کا وقت نہیں ہے؛ صرف موجودہ وقت کی نماز ہی درج کی جا سکتی ہے۔',
      activeRuleTpl: 'فعال وقت: {vakit}۔ صرف وقت پر ادا کی گئی نماز پر پوائنٹس ملتے ہیں (0–30 منٹ: 100 · 31–60 منٹ: 80 · 60+ منٹ: 50 پوائنٹس)؛ گزشتہ یا آئندہ اوقات قابل قبول نہیں۔',
      yatsiUntilFajr: 'عشاء کا وقت اگلے دن فجر شروع ہونے تک کھلا رہتا ہے۔',
      errExpired: 'اس نماز کا وقت گزر چکا ہے؛ صرف موجودہ فعال نماز ہی درج کی جا سکتی ہے۔'
    },
    bn: {
      noActiveVakit: 'বর্তমানে কোনো সক্রিয় নামাজের ওয়াক্ত চলছে না; শুধুমাত্র চলমান ওয়াক্তের নামাজই সংরক্ষণ করা যাবে।',
      activeRuleTpl: 'সক্রিয় ওয়াক্ত: {vakit}। শুধুমাত্র ওয়াক্তের মধ্যে আদায় করা নামাজে পয়েন্ট দেওয়া হয় (০–৩০ মি.: 100 · ৩১–৬০ মি.: 80 · ৬০+ মি.: 50 পয়েন্ট); অতীত বা ভবিষ্যতের ওয়াক্ত গ্রহণযোগ্য নয়।',
      yatsiUntilFajr: 'এশার ওয়াক্ত পরদিন ফজর শুরু হওয়া পর্যন্ত খোলা থাকে।',
      errExpired: 'এই নামাজের ওয়াক্ত শেষ হয়ে গেছে; শুধুমাত্র বর্তমান সক্রিয় ওয়াক্তই সংরক্ষণ করা যাবে।'
    },
    id: {
      noActiveVakit: 'Saat ini belum masuk waktu salat aktif; hanya salat pada waktu berjalan yang dapat dicatat.',
      activeRuleTpl: 'Waktu aktif: {vakit}. Poin hanya diberikan untuk salat tepat pada waktunya (0–30 mnt: 100 · 31–60 mnt: 80 · 60+ mnt: 50 poin); waktu lampau atau mendatang tidak diterima.',
      yatsiUntilFajr: 'Waktu Isya tetap terbuka hingga masuk waktu Subuh hari berikutnya.',
      errExpired: 'Waktu salat ini telah berlalu; hanya waktu salat aktif saat ini yang dapat dicatat.'
    },
    ko: {
      noActiveVakit: '현재 활성화된 예배 시간이 아닙니다. 현재 진행 중인 예배만 기록할 수 있습니다.',
      activeRuleTpl: '현재 예배: {vakit}. 제시간 예배에만 점수가 부여됩니다 (0~30분: 100 · 31~60분: 80 · 60분+: 50점). 지난 시간이나 미래 시간은 기록되지 않습니다.',
      yatsiUntilFajr: '이샤 예배 시간은 다음 날 파즈르(새벽) 시작 전까지 계속 열려 있습니다.',
      errExpired: '이 예배의 시간이 지났습니다. 현재 활성화된 예배만 기록할 수 있습니다.'
    }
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
        '<div style="width:100%;max-width:400px;background:var(--surface,#fff);color:var(--on-surface,#1d1d1f);border-radius:16px;padding:20px;box-shadow:0 16px 40px rgba(0,0,0,0.28);display:flex;flex-direction:column;gap:12px;">' +
          '<h3 id="regRepeatWarnTitle" style="margin:0;font-size:1.08rem;font-weight:700;">' + escapeHtml(W.title) + '</h3>' +
          '<p id="regRepeatWarnMsg" style="margin:0;font-size:0.95rem;line-height:1.5;color:var(--on-surface-variant,#475569);">' + escapeHtml(W.message) + '</p>' +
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
    if (rs) rs.textContent = '';
    if (re) re.textContent = '';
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
  }

  function applyKayitEligibilityResult(elig) {
    const UI = I18N.ui || {};
    if (!elig || !elig.ok) return;
    const vakitSel = el('kayitVakitSelect');
    const dInput = el('kayitDateInput');
    const hintEl = el('kayitRuleHint');

    if (dInput && elig.todayIso) {
      dInput.min = elig.todayIso;
      dInput.max = elig.todayIso;
      dInput.value = elig.todayIso;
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

    if (hintEl) {
      const R = SCORING_RULES_I18N[CURRENT_LANG] || SCORING_RULES_I18N.tr;
      if (!allowed.length || !elig.currentVakit) {
        hintEl.textContent = R.noActiveVakit;
      } else {
        let msg = fmt(R.activeRuleTpl, { vakit: VAKIT_LABELS[elig.currentVakit] || elig.currentVakit });
        if (elig.currentVakit === 'yatsi' && R.yatsiUntilFajr) {
          msg += ' ' + R.yatsiUntilFajr;
        }
        if (logged.length) {
          const loggedLabels = logged.map(function (k) { return VAKIT_LABELS[k] || k; }).join(', ');
          msg += fmt(UI.eligLoggedTodayTpl, { list: loggedLabels });
        }
        hintEl.textContent = msg;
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

  function syncKayitClockInputsToDeviceNow(force) {
    const dInput = el('kayitDateInput');
    const tInput = el('kayitTimeInput');
    const now = new Date();
    const iso = getDeviceLocalDateIso(now);
    const hm = getDeviceLocalTimeHm(now);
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
    return { dateIso: iso, timeHm: hm };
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

    const badge = el('kayitLocationBadge');
    if (badge && loc) {
      badge.textContent = fmt(UI.kayitLocBadgeTpl, { prov: loc.province, dist: loc.district, tz: loc.tz });
    }

    __regRepeatWarnDismissed = false;
    syncKayitClockInputsToDeviceNow(true);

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
        }
      }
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
      const isSynced = res.synced !== false;
      if (statusEl) {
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
    section.style.cssText = 'margin-top:14px;padding-top:14px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:8px;';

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
    const UI = I18N.ui || {};
    appState.completedRekats = [];
    appState.abdestChecked = [];
    appState.lastPrayer = null;
    persistState();
    renderHomeState();
    if (appState.currentView === 'abdestView' || appState.currentView === 'sartlarView') {
      try { renderAbdest(); } catch (e) {}
    }
    if (showManualStatus) {
      const statusEl = el('resetStatus');
      if (statusEl) statusEl.textContent = UI.resetDone || '';
      const info = getTodayFajrInfo();
      if (info && info.nowHm >= info.imsak) {
        try { localStorage.setItem(FAJR_RESET_KEY, info.dateIso); } catch (e) {}
      }
    }
  }

  function getTodayFajrInfo() {
    if (!window.NamazAndroid || typeof window.NamazAndroid.getPrayerTimesForDate !== 'function') return null;
    try {
      const res = JSON.parse(window.NamazAndroid.getPrayerTimesForDate(''));
      if (!res || !res.ok || !res.times || !res.times.dateIso || !res.times.imsak || !res.times.timeZoneId) return null;
      const nowHm = formatTimeH23(new Date(), res.times.timeZoneId);
      if (!nowHm || !/^\d{2}:\d{2}$/.test(nowHm)) return null;
      return {
        dateIso: String(res.times.dateIso),
        imsak: String(res.times.imsak),
        nowHm: nowHm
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
    if (info.nowHm >= info.imsak && lastKey !== info.dateIso) {
      const hasAnyProgress =
        (Array.isArray(appState.completedRekats) && appState.completedRekats.length > 0) ||
        (Array.isArray(appState.abdestChecked) && appState.abdestChecked.length > 0) ||
        Boolean(appState.lastPrayer);
      if (hasAnyProgress) {
        resetDailyProgress(false);
      }
      try { localStorage.setItem(FAJR_RESET_KEY, info.dateIso); } catch (e) {}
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
    const UI = I18N.ui || {};
    const badge = el('kayitLocationBadge');
    if (!badge) return;
    let loc = null;
    if (window.NamazAndroid && typeof window.NamazAndroid.getSelectedLocationJson === 'function') {
      try { loc = JSON.parse(window.NamazAndroid.getSelectedLocationJson()); } catch (e) {}
    }
    if (loc) {
      badge.textContent = fmt(UI.kayitLocBadgeTpl, { prov: loc.province, dist: loc.district, tz: loc.tz });
    }
  }

  function ensureLocationPromptModalDom() {
    let overlay = el('locPromptOverlay');
    if (overlay) return overlay;
    const L = LOCATION_PROMPT_I18N[CURRENT_LANG] || LOCATION_PROMPT_I18N.de;
    overlay = document.createElement('div');
    overlay.id = 'locPromptOverlay';
    overlay.className = 'hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:16px;';
    overlay.innerHTML =
      '<div style="width:100%;max-width:440px;max-height:90vh;overflow-y:auto;background:var(--surface,#fff);color:var(--on-surface,#1e293b);border:1px solid var(--outline-variant,rgba(0,0,0,0.12));border-radius:20px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,0.28);display:flex;flex-direction:column;gap:12px;">' +
        '<h3 id="locPromptTitle" style="margin:0;font-size:1.1rem;font-weight:700;">' + escapeHtml(L.title) + '</h3>' +
        '<p id="locPromptDesc" style="margin:0;font-size:0.9rem;line-height:1.45;color:var(--on-surface-variant,#475569);">' + escapeHtml(L.desc) + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
          '<div><label class="form-label" for="locPromptCountrySelect">' + escapeHtml(L.country) + '</label><select id="locPromptCountrySelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptProvinceSelect">' + escapeHtml(L.province) + '</label><select id="locPromptProvinceSelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptDistrictSelect">' + escapeHtml(L.district) + '</label><select id="locPromptDistrictSelect" class="form-select"></select></div>' +
          '<div><label class="form-label" for="locPromptMethodSelect">' + escapeHtml(L.method) + '</label><select id="locPromptMethodSelect" class="form-select"></select></div>' +
        '</div>' +
        '<div id="locPromptError" style="min-height:18px;font-size:0.85rem;color:#dc2626;"></div>' +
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
    ko: { title: '업데이트 가능', message: '새로운 기능과 개선 사항을 위해 앱을 업데이트해 주세요.', updateBtn: '업데이트', laterBtn: '나중에' }
  };

  let __appUpdateTimer = null;

  function openUpdateStoreUrl(url) {
    const target = (url && String(url).trim()) || 'https://play.google.com/store/apps/details?id=tr.com.namazbecerisi.app';
    try {
      if (window.NamazAndroid && typeof window.NamazAndroid.openExternalUrl === 'function') {
        if (window.NamazAndroid.openExternalUrl(target)) return;
      }
      const w = window.open(target, '_blank', 'noopener,noreferrer');
      if (!w) window.location.href = target;
    } catch (e) {}
  }

  function showAppUpdateModal(cfg) {
    if (!cfg || !cfg.available) return;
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
    const storeUrl = (cfg.storeUrl && String(cfg.storeUrl).trim()) ? String(cfg.storeUrl).trim() : 'https://play.google.com/store/apps/details?id=tr.com.namazbecerisi.app';

    let backdrop = el('appUpdateModal');
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);

    backdrop = document.createElement('div');
    backdrop.id = 'appUpdateModal';
    backdrop.className = 'app-update-backdrop';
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
      if (!window.NamazAndroid || typeof window.NamazAndroid.checkAppUpdateAsync !== 'function') return;
      const res = await callAndroidAsync('checkAppUpdateAsync', [], null, []);
      if (res && res.ok && res.available === true && res.enabled === true && Number(res.latestVersionCode) > Number(res.currentVersionCode)) {
        showAppUpdateModal(res);
      }
    } catch (e) {}
  }

  function initApp() {
    savePreferredLanguageLocal(CURRENT_LANG);
    restoreState();
    applyTheme(appState.darkMode);
    applyGender(appState.gender);
    applyFontScale(appState.fontScale);
    applyAudioMode(appState.audioMode);
    applySpeed(appState.speed);
    applyLayerToggles();
    bindEvents();
    checkAndTriggerFajrAutoReset();
    ensureFajrAutoResetWatcher();
    window.addEventListener('online', triggerBackgroundSync);
    window.addEventListener('focus', function () {
      checkAndTriggerFajrAutoReset();
      if (appState.currentView === 'homeView') renderHomeState();
      if (appState.currentView === 'namazKayitView') refreshKayitEligibility();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkAndTriggerFajrAutoReset();
        if (appState.currentView === 'homeView') renderHomeState();
        if (appState.currentView === 'namazKayitView') refreshKayitEligibility();
      }
    });
    function cleanupOnUnload() {
      try { persistNavState(true); } catch (e) {}
      try { clearPlaybackTimers(); } catch (e) {}
      try { stopSpeech(); } catch (e) {}
      closeLocationPromptModal();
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
    }
    window.addEventListener('unhandledrejection', function (ev) {
      try { ev.preventDefault(); } catch (e) {}
    });
    window.addEventListener('beforeunload', cleanupOnUnload);
    window.addEventListener('pagehide', cleanupOnUnload);
    triggerBackgroundSync();
    __appUpdateTimer = setTimeout(function () {
      __appUpdateTimer = null;
      checkForAppUpdate();
    }, 450);
    if (!restoreNavState()) {
      showView('homeView');
    }
    navStateReady = true;
    persistNavState(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
