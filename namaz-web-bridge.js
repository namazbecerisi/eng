(function () {
  'use strict';

  if (window.NamazAndroid) return;

  var STORE_KEY = 'namaz_becerisi_web_store_v1';
  var FIREBASE_CONFIG = {
    projectId: 'namazbecerisi-10708',
    appId: '1:876115385998:web:032d64f598be22a61a73df',
    storageBucket: 'namazbecerisi-10708.firebasestorage.app',
    apiKey: 'AIzaSyB8fKEIkaoYSiZqRQqW953K3Udn4GRGxwM',
    authDomain: 'namazbecerisi-10708.firebaseapp.com',
    messagingSenderId: '876115385998',
    measurementId: 'G-JJKRJHCH4D'
  };

  var cloudDbInstance = null;
  var anonAuthUnavailableUntil = 0;
  var activeAnonAuthPromise = null;
  var ANON_AUTH_COOLDOWN_MS = 5 * 60 * 1000;
  var DELETE_BATCH_LIMIT = 400;

  function getCloudDb() {
    if (cloudDbInstance) return cloudDbInstance;
    if (typeof window.firebase === 'undefined' || typeof window.firebase.firestore !== 'function') {
      return null;
    }
    try {
      if (!window.firebase.apps || window.firebase.apps.length === 0) {
        window.firebase.initializeApp(FIREBASE_CONFIG);
      }
      cloudDbInstance = window.firebase.firestore();
      return cloudDbInstance;
    } catch (e) {
      return null;
    }
  }

  function ensureAnonymousAuth() {
    if (Date.now() < anonAuthUnavailableUntil) {
      return Promise.resolve(null);
    }
    if (typeof window.firebase === 'undefined' || typeof window.firebase.auth !== 'function') {
      return Promise.resolve(null);
    }
    try {
      if (!window.firebase.apps || window.firebase.apps.length === 0) {
        window.firebase.initializeApp(FIREBASE_CONFIG);
      }
      var auth = window.firebase.auth();
      if (auth.currentUser && auth.currentUser.uid) {
        return Promise.resolve(auth.currentUser.uid);
      }
      if (!isBrowserOnline()) {
        return Promise.resolve(null);
      }
      if (activeAnonAuthPromise) return activeAnonAuthPromise;
      activeAnonAuthPromise = withTimeout(
        auth.signInAnonymously().then(function (cred) {
          return (cred && cred.user && cred.user.uid) ? cred.user.uid : null;
        }).catch(function (err) {
          var code = String((err && err.code) || '').toLowerCase();
          if (typeof console !== 'undefined' && console.warn) {
            console.warn('[NamazAuth] signInAnonymously failed:', err && err.code, err && err.message);
          }
          if (code.indexOf('operation-not-allowed') !== -1 || code.indexOf('admin-restricted') !== -1 || code.indexOf('configuration-not-found') !== -1) {
            anonAuthUnavailableUntil = Date.now() + ANON_AUTH_COOLDOWN_MS;
          }
          return null;
        }),
        8000,
        function () { return null; }
      ).then(function (uid) {
        activeAnonAuthPromise = null;
        return uid;
      });
      return activeAnonAuthPromise;
    } catch (e) {
      anonAuthUnavailableUntil = Date.now() + ANON_AUTH_COOLDOWN_MS;
      return Promise.resolve(null);
    }
  }

  function claimLegacyProfileIfNeeded(db, code, uid) {
    if (!uid) return Promise.resolve();
    var localProfile = findLocalProfile(code);
    if (localProfile && localProfile.linkedFromCloud === true) {
      return Promise.resolve();
    }
    return db.collection('profiles').doc(code).update({ ownerUid: uid }).catch(function () {});
  }

  function resolveWebCallback(callbackId, obj) {
    var payload = JSON.stringify(obj);
    setTimeout(function () {
      if (typeof window.__namazResolveCallback === 'function') {
        window.__namazResolveCallback(callbackId, payload);
      }
    }, 0);
  }

  function mapCloudErrorCode(err, fallback) {
    if (!err) return fallback;
    var msg = String(err.message || '');
    if (
      msg === 'CODE_NOT_FOUND' ||
      msg === 'DUPLICATE_PRAYER' ||
      msg === 'CODE_COLLISION' ||
      msg === 'INVALID_NAME' ||
      msg === 'INVALID_BIRTHDATE' ||
      msg === 'INVALID_CODE_FORMAT' ||
      msg === 'INVALID_VAKIT' ||
      msg === 'INVALID_DATE' ||
      msg === 'INVALID_TIME' ||
      msg === 'CLOUD_PERMISSION_DENIED' ||
      msg === 'CLOUD_UNAVAILABLE' ||
      msg === 'CLOUD_TIMEOUT'
    ) {
      return msg;
    }
    var code = String(err.code || '').toLowerCase();
    if (code === 'already-exists' || code.indexOf('already-exists') !== -1) return 'DUPLICATE_PRAYER';
    if (code === 'permission-denied' || code.indexOf('permission-denied') !== -1 || code === 'unauthenticated' || /permission/i.test(msg)) {
      return 'CLOUD_PERMISSION_DENIED';
    }
    if (code === 'unavailable' || code === 'deadline-exceeded' || code.indexOf('unavailable') !== -1 || code.indexOf('deadline-exceeded') !== -1) {
      return 'CLOUD_UNAVAILABLE';
    }
    return fallback;
  }

  function localizedPrayerName(vakitKey, isEn) {
    if (vakitKey === 'sabah') return isEn ? 'Fajr' : 'Sabah';
    if (vakitKey === 'ogle') return isEn ? 'Dhuhr' : 'Öğle';
    if (vakitKey === 'ikindi') return isEn ? 'Asr' : 'İkindi';
    if (vakitKey === 'aksam') return isEn ? 'Maghrib' : 'Akşam';
    if (vakitKey === 'yatsi') return isEn ? 'Isha' : 'Yatsı';
    return vakitKey;
  }

  function localizedStatusLabel(statusKey, isEn) {
    if (statusKey === 'on_time_30') return isEn ? 'First 30 min (100)' : 'İlk 30 dk (100)';
    if (statusKey === 'in_time') return isEn ? '31-60 min (80)' : '31-60 dk (80)';
    if (statusKey === 'after_60' || statusKey === 'qada') return isEn ? 'After 60 min (50)' : '60 dk+ (50)';
    return statusKey;
  }

  var CALC_METHODS = [
    { id: 'DIYANET', labelTr: 'Diyanet İşleri Başkanlığı', labelEn: 'Presidency of Religious Affairs (Diyanet)', fajrAngle: 18.0, ishaAngle: 17.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 5.0, maghribTemkinMin: 7.0, sunriseTemkinMin: -7.0, asrTemkinMin: 4.0 },
    { id: 'MWL', labelTr: 'Dünya İslam Birliği (MWL)', labelEn: 'Muslim World League (MWL)', fajrAngle: 18.0, ishaAngle: 17.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'ISNA', labelTr: 'ISNA (Kuzey Amerika)', labelEn: 'ISNA (North America)', fajrAngle: 15.0, ishaAngle: 15.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'UMM_AL_QURA', labelTr: "Ümmü'l-Kura (Mekke)", labelEn: 'Umm al-Qura (Makkah)', fajrAngle: 18.5, ishaAngle: 0.0, ishaOffsetMinutes: 90, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'EGYPTIAN', labelTr: 'Mısır Genel Kurumu', labelEn: 'Egyptian General Authority', fajrAngle: 19.5, ishaAngle: 17.5, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'KARACHI', labelTr: 'Karachi İslam Bilimleri', labelEn: 'Univ. of Islamic Sciences, Karachi', fajrAngle: 18.0, ishaAngle: 18.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'SINGAPORE', labelTr: 'Singapur / Malezya (MUIS)', labelEn: 'Singapore / Malaysia (MUIS)', fajrAngle: 20.0, ishaAngle: 18.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'DUBAI', labelTr: 'Dubai / BAE', labelEn: 'Dubai / UAE', fajrAngle: 18.2, ishaAngle: 18.2, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'KUWAIT', labelTr: 'Kuveyt', labelEn: 'Kuwait', fajrAngle: 18.0, ishaAngle: 17.5, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'QATAR', labelTr: 'Katar', labelEn: 'Qatar', fajrAngle: 18.0, ishaAngle: 0.0, ishaOffsetMinutes: 90, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 },
    { id: 'TEHRAN', labelTr: 'Tahran', labelEn: 'Tehran', fajrAngle: 17.7, ishaAngle: 14.0, ishaOffsetMinutes: null, dhuhrTemkinMin: 1.0, maghribTemkinMin: 1.0 }
  ];

  var FALLBACK_CATALOG = {
    countries: [
      {
        code: 'TR',
        nameTr: 'Türkiye',
        nameEn: 'Turkey',
        calcMethod: 'DIYANET',
        provinces: [
          {
            name: 'İstanbul',
            tz: 'Europe/Istanbul',
            lat: 41.0082,
            lng: 28.9784,
            districts: [{ name: 'Fatih', lat: 41.0204, lng: 28.9491 }]
          }
        ]
      }
    ]
  };

  function getCatalog() {
    if (window.__NAMAZ_LOCATIONS_CATALOG__ && Array.isArray(window.__NAMAZ_LOCATIONS_CATALOG__.countries)) {
      return window.__NAMAZ_LOCATIONS_CATALOG__;
    }
    return FALLBACK_CATALOG;
  }

  function methodFromId(raw) {
    if (!raw || !String(raw).trim()) return CALC_METHODS[0];
    var upper = String(raw).trim().toUpperCase();
    for (var i = 0; i < CALC_METHODS.length; i += 1) {
      if (CALC_METHODS[i].id === upper) return CALC_METHODS[i];
    }
    return CALC_METHODS[1];
  }

  function resolveCalcMethodForCountry(countryCode) {
    var cc = String(countryCode || '').trim().toUpperCase();
    if (['TR', 'CY', 'AZ', 'DE', 'AT', 'NL', 'BE', 'CH', 'FR', 'DK', 'SE', 'NO', 'BA', 'XK', 'AL', 'MK', 'BG'].indexOf(cc) !== -1) return 'DIYANET';
    if (['US', 'CA', 'MX'].indexOf(cc) !== -1) return 'ISNA';
    if (['SA', 'YE', 'OM'].indexOf(cc) !== -1) return 'UMM_AL_QURA';
    if (cc === 'AE') return 'DUBAI';
    if (cc === 'KW') return 'KUWAIT';
    if (cc === 'QA') return 'QATAR';
    if (['EG', 'SD', 'LY', 'SY', 'LB', 'JO', 'PS', 'IQ', 'DZ', 'MA', 'TN', 'SO', 'NG', 'KE', 'ZA'].indexOf(cc) !== -1) return 'EGYPTIAN';
    if (['PK', 'IN', 'BD', 'AF'].indexOf(cc) !== -1) return 'KARACHI';
    if (['SG', 'MY', 'ID', 'BN'].indexOf(cc) !== -1) return 'SINGAPORE';
    if (cc === 'IR') return 'TEHRAN';
    return 'MWL';
  }

  function defaultLocation() {
    return {
      countryCode: 'TR',
      countryNameTr: 'Türkiye',
      countryNameEn: 'Turkey',
      province: 'İstanbul',
      district: 'Fatih',
      lat: 41.0204,
      lng: 28.9491,
      tz: 'Europe/Istanbul',
      calcMethod: 'DIYANET',
      isCustom: false
    };
  }

  function normalizeLangCode(langRaw) {
    var candidate = String(langRaw || '').trim().toLowerCase();
    return /^[a-z]{2,5}(-[a-z]{2,4})?$/.test(candidate) ? candidate : 'tr';
  }

  function normalizeRetiredCodes(rawArr, legacyArr) {
    var seen = {};
    var out = [];
    if (Array.isArray(rawArr)) {
      for (var i = 0; i < rawArr.length; i += 1) {
        var c = String(rawArr[i] || '').trim();
        if (/^\d{10}$/.test(c) && !seen[c]) {
          seen[c] = true;
          out.push(c);
        }
      }
    }
    if (Array.isArray(legacyArr)) {
      for (var j = 0; j < legacyArr.length; j += 1) {
        var lc = legacyArr[j] && legacyArr[j].code ? String(legacyArr[j].code).trim() : '';
        if (/^\d{10}$/.test(lc) && !seen[lc]) {
          seen[lc] = true;
          out.push(lc);
        }
      }
    }
    return out;
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          var loc = parsed.selectedLocation || defaultLocation();
          if (!loc.calcMethod) loc.calcMethod = resolveCalcMethodForCountry(loc.countryCode);
          var defLoc = defaultLocation();
          var calcMode = parsed.calcMethodMode ? String(parsed.calcMethodMode).toUpperCase() : 'DIYANET';
          var diyanetMigrated = parsed.diyanetDefaultMigratedV1 === true;
          var needsDiyanetSave = false;
          if (!diyanetMigrated) {
            if (calcMode === 'AUTO') calcMode = 'DIYANET';
            diyanetMigrated = true;
            needsDiyanetSave = true;
          }
          var inferredConfigured = loc.isCustom === true ||
            calcMode !== 'DIYANET' ||
            loc.countryCode !== defLoc.countryCode ||
            loc.province !== defLoc.province ||
            loc.district !== defLoc.district;
          var loadedStore = {
            preferredLanguage: normalizeLangCode(parsed.preferredLanguage || 'tr'),
            calcMethodMode: calcMode,
            diyanetDefaultMigratedV1: diyanetMigrated,
            selectedLocation: loc,
            locationConfigured: typeof parsed.locationConfigured === 'boolean' ? parsed.locationConfigured : inferredConfigured,
            profiles: Array.isArray(parsed.profiles) ? parsed.profiles : [],
            records: Array.isArray(parsed.records) ? parsed.records : [],
            pendingDeletes: Array.isArray(parsed.pendingDeletes) ? parsed.pendingDeletes : [],
            locallyDeletedRecords: Array.isArray(parsed.locallyDeletedRecords) ? parsed.locallyDeletedRecords : [],
            locallyDeletedCodes: normalizeRetiredCodes(parsed.locallyDeletedCodes, parsed.pendingUserDeletes),
            stuckDeletesCleanedV1: parsed.stuckDeletesCleanedV1 === true
          };
          var dirty = needsDiyanetSave || (!loadedStore.stuckDeletesCleanedV1);
          if (!loadedStore.stuckDeletesCleanedV1) {
            if (loadedStore.pendingDeletes.length > 0) {
              for (var sd = 0; sd < loadedStore.pendingDeletes.length; sd += 1) {
                var sItem = loadedStore.pendingDeletes[sd];
                var exists = loadedStore.locallyDeletedRecords.some(function (x) {
                  return x.code === sItem.code && (
                    x.recordId === sItem.recordId ||
                    (sItem.prayerDate && sItem.vakitKey && x.prayerDate === sItem.prayerDate && x.vakitKey === sItem.vakitKey)
                  );
                });
                if (!exists) loadedStore.locallyDeletedRecords.push(sItem);
              }
              loadedStore.pendingDeletes = [];
            }
            loadedStore.stuckDeletesCleanedV1 = true;
          }
          if (dirty) {
            try { localStorage.setItem(STORE_KEY, JSON.stringify(loadedStore)); } catch (e2) {}
          }
          return loadedStore;
        }
      }
    } catch (e) {}
    return {
      preferredLanguage: 'tr',
      calcMethodMode: 'DIYANET',
      diyanetDefaultMigratedV1: true,
      selectedLocation: defaultLocation(),
      locationConfigured: false,
      profiles: [],
      records: [],
      pendingDeletes: [],
      locallyDeletedRecords: [],
      locallyDeletedCodes: [],
      stuckDeletesCleanedV1: true
    };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  function getEffectiveCalcMethod(store) {
    if (!store.calcMethodMode || store.calcMethodMode === 'AUTO') {
      return (store.selectedLocation && store.selectedLocation.calcMethod)
        ? store.selectedLocation.calcMethod
        : resolveCalcMethodForCountry(store.selectedLocation && store.selectedLocation.countryCode);
    }
    return methodFromId(store.calcMethodMode).id;
  }

  function dtr(d) { return d * Math.PI / 180.0; }
  function rtd(r) { return r * 180.0 / Math.PI; }
  function dsin(d) { return Math.sin(dtr(d)); }
  function dcos(d) { return Math.cos(dtr(d)); }
  function dtan(d) { return Math.tan(dtr(d)); }
  function darcsin(x) { return rtd(Math.asin(Math.max(-1.0, Math.min(1.0, x)))); }
  function darccos(x) { return rtd(Math.acos(Math.max(-1.0, Math.min(1.0, x)))); }
  function darctan2(y, x) { return rtd(Math.atan2(y, x)); }
  function darccot(x) { return rtd(Math.atan(1.0 / x)); }
  function fixAngle(a) { return a - 360.0 * Math.floor(a / 360.0); }
  function fixHour(h) { return h - 24.0 * Math.floor(h / 24.0); }
  function timeDiff(t1, t2) { return fixHour(t2 - t1); }

  function julianDate(year, month, day) {
    var y = year;
    var m = month;
    if (m <= 2) { y -= 1; m += 12; }
    var a = Math.floor(y / 100.0);
    var b = 2.0 - a + Math.floor(a / 4.0);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
  }

  function sunPosition(jd) {
    var d = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * d);
    var q = fixAngle(280.459 + 0.98564736 * d);
    var l = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2.0 * g));
    var e = 23.439 - 0.00000036 * d;
    var ra = darctan2(dcos(e) * dsin(l), dcos(l)) / 15.0;
    var eqT = q / 15.0 - fixHour(ra);
    var decl = darcsin(dsin(e) * dsin(l));
    return { decl: decl, eqT: eqT };
  }

  function midDay(jd) {
    return fixHour(12.0 - sunPosition(jd).eqT);
  }

  function sunAngleTimeSafe(jd, angle, t, lat, ccw) {
    var pos = sunPosition(jd + t);
    var noon = midDay(jd + t);
    var denom = dcos(pos.decl) * dcos(lat);
    var cosT = Math.abs(denom) < 1e-9 ? 2.0 : (-dsin(angle) - dsin(pos.decl) * dsin(lat)) / denom;
    var isValid = cosT >= -1.0 && cosT <= 1.0;
    var clamped = Math.max(-1.0, Math.min(1.0, cosT));
    var diff = darccos(clamped) / 15.0;
    return { time: noon + (ccw ? -diff : diff), valid: isValid };
  }

  function asrTime(jd, t, lat) {
    var pos = sunPosition(jd + t);
    var angle = -darccot(1.0 + dtan(Math.abs(lat - pos.decl)));
    return sunAngleTimeSafe(jd, angle, t, lat, false).time;
  }

  function getTzOffsetMinutes(utcMillis, timeZoneId) {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZoneId,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date(utcMillis));
      var map = {};
      for (var i = 0; i < parts.length; i += 1) {
        map[parts[i].type] = parts[i].value;
      }
      var hh = parseInt(map.hour === '24' ? '0' : map.hour, 10);
      var asUtc = Date.UTC(
        parseInt(map.year, 10),
        parseInt(map.month, 10) - 1,
        parseInt(map.day, 10),
        hh,
        parseInt(map.minute, 10),
        parseInt(map.second, 10)
      );
      return Math.round((asUtc - utcMillis) / 60000);
    } catch (e) {
      return 180;
    }
  }

  function zonedTimeToMillis(year, month, day, totalMinutes, timeZoneId) {
    var approxUtc = Date.UTC(year, month - 1, day, 0, 0, 0) + totalMinutes * 60000;
    var offset1 = getTzOffsetMinutes(approxUtc, timeZoneId);
    var guess1 = approxUtc - offset1 * 60000;
    var offset2 = getTzOffsetMinutes(guess1, timeZoneId);
    return approxUtc - offset2 * 60000;
  }

  function toMethodMinutes(hourDecimal, method) {
    if (method && method.id === 'DIYANET') {
      var dMins = Math.floor(hourDecimal * 60.0 + 21.0 / 60.0);
      return ((dMins % 1440) + 1440) % 1440;
    }
    return toRoundedMinutes(hourDecimal);
  }

  function toRoundedMinutes(hourDecimal) {
    var mins = Math.round(hourDecimal * 60.0);
    return ((mins % 1440) + 1440) % 1440;
  }

  function formatMinutes(totalMinutes) {
    var h = Math.floor(totalMinutes / 60) % 24;
    var m = totalMinutes % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  function todayIsoInTimeZone(timeZoneId, nowMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: timeZoneId,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date(ms));
    } catch (e) {
      var d = new Date(ms);
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }

  function shiftDateIso(dateIso, deltaDays) {
    var parts = dateIso.split('-');
    var d = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10) + deltaDays));
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  function formatTimeHmInTimeZone(timeZoneId, nowMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    try {
      var hm = new Intl.DateTimeFormat('en-GB', {
        timeZone: timeZoneId,
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).format(new Date(ms));
      if (hm.indexOf('24:') === 0) hm = '00:' + hm.slice(3);
      return hm;
    } catch (e) {
      var d = new Date(ms);
      return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }
  }

  function computeFajrCycleDateIso(lat, lng, timeZoneId, calcMethodId, nowMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    var todayIso = todayIsoInTimeZone(timeZoneId, ms);
    var times = calculateForDate(todayIso, lat, lng, timeZoneId, calcMethodId);
    return ms >= times.imsakMillis ? todayIso : shiftDateIso(todayIso, -1);
  }

  function getNativeIosHandler() {
    try {
      if (typeof window !== 'undefined' &&
          window.webkit &&
          window.webkit.messageHandlers &&
          window.webkit.messageHandlers.namazNative &&
          typeof window.webkit.messageHandlers.namazNative.postMessage === 'function') {
        return window.webkit.messageHandlers.namazNative;
      }
    } catch (e) {}
    return null;
  }

  function postToIosNative(payload) {
    var handler = getNativeIosHandler();
    if (!handler) return false;
    try {
      handler.postMessage(payload);
      return true;
    } catch (e) {
      return false;
    }
  }

  function isNativeIosApp() {
    if (getNativeIosHandler()) return true;
    try {
      if (typeof window !== 'undefined' && typeof window.__NAMAZ_IOS_BUILD === 'number' && window.__NAMAZ_IOS_BUILD > 0) {
        return true;
      }
    } catch (e) {}
    return false;
  }

  function isIosPlatform() {
    if (isNativeIosApp()) return true;
    try {
      if (typeof navigator !== 'undefined') {
        var ua = String(navigator.userAgent || '');
        if (/iPad|iPhone|iPod/i.test(ua)) return true;
        if (navigator.platform === 'MacIntel' && Number(navigator.maxTouchPoints || 0) > 1) return true;
      }
    } catch (e) {}
    return false;
  }

  function isGooglePlayUrl(urlRaw) {
    var u = String(urlRaw || '').trim().toLowerCase();
    return u.indexOf('market://') === 0 ||
      u.indexOf('https://play.google.com/') === 0 ||
      u.indexOf('http://play.google.com/') === 0;
  }

  function isAllowedIosStoreUrl(urlRaw) {
    var u = String(urlRaw || '').trim();
    if (!u || isGooglePlayUrl(u)) return false;
    var lower = u.toLowerCase();
    return lower.indexOf('https://') === 0 ||
      lower.indexOf('http://') === 0 ||
      lower.indexOf('itms-apps://') === 0;
  }

  function calculateForDate(dateIso, lat, lng, timeZoneId, calcMethodId) {
    var method = methodFromId(calcMethodId);
    var parts = dateIso.split('-');
    var year = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10);
    var day = parseInt(parts[2], 10);

    var noonUtc = Date.UTC(year, month - 1, day, 12, 0, 0);
    var tzHours = getTzOffsetMinutes(noonUtc, timeZoneId) / 60.0;
    var jd = julianDate(year, month, day) - lng / (15.0 * 24.0);

    var imsakT = 5.0 / 24.0;
    var gunesT = 6.0 / 24.0;
    var ogleT = 12.0 / 24.0;
    var ikindiT = 15.0 / 24.0;
    var aksamT = 18.0 / 24.0;
    var yatsiT = 19.5 / 24.0;

    var imsakValid = true;
    var yatsiValid = true;

    for (var i = 0; i < 2; i += 1) {
      var imsakRes = sunAngleTimeSafe(jd, method.fajrAngle, imsakT, lat, true);
      imsakT = imsakRes.time / 24.0;
      imsakValid = imsakRes.valid;

      gunesT = sunAngleTimeSafe(jd, 0.833, gunesT, lat, true).time / 24.0;
      ogleT = midDay(jd + ogleT) / 24.0;
      ikindiT = asrTime(jd, ikindiT, lat) / 24.0;
      aksamT = sunAngleTimeSafe(jd, 0.833, aksamT, lat, false).time / 24.0;

      if (method.ishaOffsetMinutes === null) {
        var yatsiRes = sunAngleTimeSafe(jd, method.ishaAngle, yatsiT, lat, false);
        yatsiT = yatsiRes.time / 24.0;
        yatsiValid = yatsiRes.valid;
      }
    }

    var tzLngShift = tzHours - lng / 15.0;
    var imsakHour = fixHour(imsakT * 24.0 + tzLngShift);
    var gunesHour = fixHour(gunesT * 24.0 + tzLngShift + (method.sunriseTemkinMin || 0) / 60.0);
    var ogleHour = fixHour(ogleT * 24.0 + tzLngShift + method.dhuhrTemkinMin / 60.0);
    var ikindiHour = fixHour(ikindiT * 24.0 + tzLngShift + (method.asrTemkinMin || 0) / 60.0);
    var aksamHour = fixHour(aksamT * 24.0 + tzLngShift + method.maghribTemkinMin / 60.0);
    var yatsiHour = method.ishaOffsetMinutes !== null
      ? fixHour(aksamHour + method.ishaOffsetMinutes / 60.0)
      : fixHour(yatsiT * 24.0 + tzLngShift);

    var nightHours = fixHour(gunesHour - aksamHour);
    if (!imsakValid || (Math.abs(lat) >= 48.0 && timeDiff(imsakHour, gunesHour) > (method.fajrAngle / 60.0) * nightHours)) {
      imsakHour = fixHour(gunesHour - (method.fajrAngle / 60.0) * nightHours);
    }
    if (method.ishaOffsetMinutes === null && (!yatsiValid || (Math.abs(lat) >= 48.0 && timeDiff(aksamHour, yatsiHour) > (method.ishaAngle / 60.0) * nightHours))) {
      yatsiHour = fixHour(aksamHour + (method.ishaAngle / 60.0) * nightHours);
    }

    var imsakMin = toMethodMinutes(imsakHour, method);
    var gunesMin = toMethodMinutes(gunesHour, method);
    var ogleMin = toMethodMinutes(ogleHour, method);
    var ikindiMin = toMethodMinutes(ikindiHour, method);
    var aksamMin = toMethodMinutes(aksamHour, method);
    var yatsiMin = toMethodMinutes(yatsiHour, method);
    var yatsiOffsetMin = yatsiMin < aksamMin ? yatsiMin + 1440 : yatsiMin;

    return {
      dateIso: dateIso,
      timeZoneId: timeZoneId,
      calcMethod: method.id,
      imsak: formatMinutes(imsakMin),
      gunes: formatMinutes(gunesMin),
      ogle: formatMinutes(ogleMin),
      ikindi: formatMinutes(ikindiMin),
      aksam: formatMinutes(aksamMin),
      yatsi: formatMinutes(yatsiMin),
      imsakMillis: zonedTimeToMillis(year, month, day, imsakMin, timeZoneId),
      gunesMillis: zonedTimeToMillis(year, month, day, gunesMin, timeZoneId),
      ogleMillis: zonedTimeToMillis(year, month, day, ogleMin, timeZoneId),
      ikindiMillis: zonedTimeToMillis(year, month, day, ikindiMin, timeZoneId),
      aksamMillis: zonedTimeToMillis(year, month, day, aksamMin, timeZoneId),
      yatsiMillis: zonedTimeToMillis(year, month, day, yatsiOffsetMin, timeZoneId)
    };
  }

  function evaluateScore(vakitKey, prayerDateIso, prayerTimeHm, lat, lng, timeZoneId, calcMethodId, startedAtMillis) {
    var dParts = prayerDateIso.split('-');
    var tParts = prayerTimeHm.split(':');
    var year = parseInt(dParts[0], 10);
    var month = parseInt(dParts[1], 10);
    var day = parseInt(dParts[2], 10);
    var hour = parseInt(tParts[0], 10);
    var minute = parseInt(tParts[1], 10);

    var performedMillis = zonedTimeToMillis(year, month, day, hour * 60 + minute, timeZoneId);
    var todayTimes = calculateForDate(prayerDateIso, lat, lng, timeZoneId, calcMethodId);

    var startMillis, endMillis, startLabel, endLabel;
    var effectiveDateIso = prayerDateIso;
    if (vakitKey === 'sabah') {
      startMillis = todayTimes.imsakMillis;
      endMillis = todayTimes.gunesMillis;
      startLabel = todayTimes.imsak;
      endLabel = todayTimes.gunes;
    } else if (vakitKey === 'ogle') {
      startMillis = todayTimes.ogleMillis;
      endMillis = todayTimes.ikindiMillis;
      startLabel = todayTimes.ogle;
      endLabel = todayTimes.ikindi;
    } else if (vakitKey === 'ikindi') {
      startMillis = todayTimes.ikindiMillis;
      endMillis = todayTimes.aksamMillis;
      startLabel = todayTimes.ikindi;
      endLabel = todayTimes.aksam;
    } else if (vakitKey === 'aksam') {
      if (performedMillis < todayTimes.imsakMillis) {
        var prevIsoA = shiftDateIso(prayerDateIso, -1);
        var prevTimesA = calculateForDate(prevIsoA, lat, lng, timeZoneId, calcMethodId);
        startMillis = prevTimesA.aksamMillis;
        endMillis = prevTimesA.yatsiMillis;
        startLabel = prevTimesA.aksam;
        endLabel = prevTimesA.yatsi;
        effectiveDateIso = prevIsoA;
      } else {
        startMillis = todayTimes.aksamMillis;
        endMillis = todayTimes.yatsiMillis;
        startLabel = todayTimes.aksam;
        endLabel = todayTimes.yatsi;
      }
    } else if (vakitKey === 'yatsi') {
      if (performedMillis < todayTimes.imsakMillis) {
        var prevIso = shiftDateIso(prayerDateIso, -1);
        var prevTimes = calculateForDate(prevIso, lat, lng, timeZoneId, calcMethodId);
        startMillis = prevTimes.yatsiMillis;
        endMillis = todayTimes.imsakMillis;
        startLabel = prevTimes.yatsi;
        endLabel = todayTimes.imsak;
        effectiveDateIso = prevIso;
      } else {
        var nextIso = shiftDateIso(prayerDateIso, 1);
        var nextTimes = calculateForDate(nextIso, lat, lng, timeZoneId, calcMethodId);
        startMillis = todayTimes.yatsiMillis;
        endMillis = nextTimes.imsakMillis;
        startLabel = todayTimes.yatsi;
        endLabel = nextTimes.imsak;
      }
    } else {
      startMillis = todayTimes.ogleMillis;
      endMillis = todayTimes.ikindiMillis;
      startLabel = todayTimes.ogle;
      endLabel = todayTimes.ikindi;
    }

    var thirtyMinLater = startMillis + 30 * 60000;
    var sixtyMinLater = startMillis + 60 * 60000;
    var startedWithinFirst30 = (typeof startedAtMillis === 'number' && !isNaN(startedAtMillis)) &&
      startedAtMillis >= startMillis &&
      startedAtMillis <= thirtyMinLater &&
      startedAtMillis < endMillis &&
      performedMillis >= startMillis &&
      performedMillis < endMillis;
    if ((performedMillis >= startMillis && performedMillis <= thirtyMinLater && performedMillis < endMillis) || startedWithinFirst30) {
      return { score: 100, statusKey: 'on_time_30', vakitStartTime: startLabel, vakitEndTime: endLabel, effectivePrayerDateIso: effectiveDateIso };
    }
    if (performedMillis > thirtyMinLater && performedMillis <= sixtyMinLater && performedMillis < endMillis) {
      return { score: 80, statusKey: 'in_time', vakitStartTime: startLabel, vakitEndTime: endLabel, effectivePrayerDateIso: effectiveDateIso };
    }
    if (performedMillis > sixtyMinLater && performedMillis < endMillis) {
      return { score: 50, statusKey: 'after_60', vakitStartTime: startLabel, vakitEndTime: endLabel, effectivePrayerDateIso: effectiveDateIso };
    }
    return { score: 0, statusKey: 'outside_vakit', vakitStartTime: startLabel, vakitEndTime: endLabel, effectivePrayerDateIso: effectiveDateIso };
  }

  function getEligibilityForNow(lat, lng, timeZoneId, calcMethodId, nowMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    var todayIso = todayIsoInTimeZone(timeZoneId, ms);
    var times = calculateForDate(todayIso, lat, lng, timeZoneId, calcMethodId);
    var currentVakit = null;
    var effectiveDateIso = todayIso;

    if (ms < times.imsakMillis) {
      var prevIso = shiftDateIso(todayIso, -1);
      var prevTimes = calculateForDate(prevIso, lat, lng, timeZoneId, calcMethodId);
      if (ms >= prevTimes.yatsiMillis) {
        currentVakit = 'yatsi';
        effectiveDateIso = prevIso;
      } else if (ms >= prevTimes.aksamMillis) {
        currentVakit = 'aksam';
        effectiveDateIso = prevIso;
      } else {
        currentVakit = null;
      }
    } else if (ms < times.gunesMillis) {
      currentVakit = 'sabah';
    } else if (ms < times.ogleMillis) {
      currentVakit = null;
    } else if (ms < times.ikindiMillis) {
      currentVakit = 'ogle';
    } else if (ms < times.aksamMillis) {
      currentVakit = 'ikindi';
    } else if (ms < times.yatsiMillis) {
      currentVakit = 'aksam';
    } else {
      currentVakit = 'yatsi';
    }

    var allowed = currentVakit ? [currentVakit] : [];

    return {
      todayIso: todayIso,
      effectivePrayerDateIso: effectiveDateIso,
      currentVakit: currentVakit,
      previousQadaVakit: null,
      allowedVakits: allowed
    };
  }

  function resolveEffectiveDateIfWithinFirst30(vakitKey, lat, lng, timeZoneId, calcMethodId, nowMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    var elig = getEligibilityForNow(lat, lng, timeZoneId, calcMethodId, ms);
    if (elig.currentVakit !== vakitKey) return null;
    var todayTimes = calculateForDate(elig.todayIso, lat, lng, timeZoneId, calcMethodId);
    var isBeforeTodayImsak = ms < todayTimes.imsakMillis;
    var startMillis, endMillis;
    if (vakitKey === 'sabah') {
      startMillis = todayTimes.imsakMillis;
      endMillis = todayTimes.gunesMillis;
    } else if (vakitKey === 'ogle') {
      startMillis = todayTimes.ogleMillis;
      endMillis = todayTimes.ikindiMillis;
    } else if (vakitKey === 'ikindi') {
      startMillis = todayTimes.ikindiMillis;
      endMillis = todayTimes.aksamMillis;
    } else if (vakitKey === 'aksam') {
      if (isBeforeTodayImsak) {
        var prevTimesA = calculateForDate(shiftDateIso(elig.todayIso, -1), lat, lng, timeZoneId, calcMethodId);
        startMillis = prevTimesA.aksamMillis;
        endMillis = prevTimesA.yatsiMillis;
      } else {
        startMillis = todayTimes.aksamMillis;
        endMillis = todayTimes.yatsiMillis;
      }
    } else if (vakitKey === 'yatsi') {
      if (isBeforeTodayImsak) {
        var prevTimesY = calculateForDate(shiftDateIso(elig.todayIso, -1), lat, lng, timeZoneId, calcMethodId);
        startMillis = prevTimesY.yatsiMillis;
        endMillis = todayTimes.imsakMillis;
      } else {
        var nextTimesY = calculateForDate(shiftDateIso(elig.todayIso, 1), lat, lng, timeZoneId, calcMethodId);
        startMillis = todayTimes.yatsiMillis;
        endMillis = nextTimesY.imsakMillis;
      }
    } else {
      return null;
    }
    var thirtyMinLater = startMillis + 30 * 60000;
    if (ms >= startMillis && ms <= thirtyMinLater && ms < endMillis) {
      return elig.effectivePrayerDateIso || elig.todayIso;
    }
    return null;
  }

  function validateAndEvaluatePrayer(vakitKey, prayerDateIso, prayerTimeHm, lat, lng, timeZoneId, calcMethodId, nowMillis, startedAtMillis) {
    var ms = typeof nowMillis === 'number' ? nowMillis : Date.now();
    var elig = getEligibilityForNow(lat, lng, timeZoneId, calcMethodId, ms);
    if (prayerDateIso < elig.todayIso) return { ok: false, error: 'PAST_DATE_NOT_ALLOWED' };
    if (prayerDateIso > elig.todayIso) return { ok: false, error: 'FUTURE_DATE_NOT_ALLOWED' };

    var dParts = prayerDateIso.split('-');
    var tParts = prayerTimeHm.split(':');
    var performedMillis = zonedTimeToMillis(
      parseInt(dParts[0], 10),
      parseInt(dParts[1], 10),
      parseInt(dParts[2], 10),
      parseInt(tParts[0], 10) * 60 + parseInt(tParts[1], 10),
      timeZoneId
    );
    if (performedMillis > ms + 60000) {
      return { ok: false, error: 'FUTURE_TIME_NOT_ALLOWED' };
    }

    var todayTimes = calculateForDate(prayerDateIso, lat, lng, timeZoneId, calcMethodId);
    var isBeforeTodayImsak = performedMillis < todayTimes.imsakMillis;
    var vakitStartMillis, vakitEndMillis;
    var effectiveDateIso = prayerDateIso;
    if (vakitKey === 'sabah') {
      vakitStartMillis = todayTimes.imsakMillis;
      vakitEndMillis = todayTimes.gunesMillis;
    } else if (vakitKey === 'ogle') {
      vakitStartMillis = todayTimes.ogleMillis;
      vakitEndMillis = todayTimes.ikindiMillis;
    } else if (vakitKey === 'ikindi') {
      vakitStartMillis = todayTimes.ikindiMillis;
      vakitEndMillis = todayTimes.aksamMillis;
    } else if (vakitKey === 'aksam') {
      if (isBeforeTodayImsak) {
        var prevIsoA = shiftDateIso(prayerDateIso, -1);
        var prevTimesA = calculateForDate(prevIsoA, lat, lng, timeZoneId, calcMethodId);
        vakitStartMillis = prevTimesA.aksamMillis;
        vakitEndMillis = prevTimesA.yatsiMillis;
        effectiveDateIso = prevIsoA;
      } else {
        vakitStartMillis = todayTimes.aksamMillis;
        vakitEndMillis = todayTimes.yatsiMillis;
      }
    } else {
      if (isBeforeTodayImsak) {
        var prevIsoY = shiftDateIso(prayerDateIso, -1);
        var prevTimesY = calculateForDate(prevIsoY, lat, lng, timeZoneId, calcMethodId);
        vakitStartMillis = prevTimesY.yatsiMillis;
        vakitEndMillis = todayTimes.imsakMillis;
        effectiveDateIso = prevIsoY;
      } else {
        vakitStartMillis = todayTimes.yatsiMillis;
        vakitEndMillis = calculateForDate(shiftDateIso(prayerDateIso, 1), lat, lng, timeZoneId, calcMethodId).imsakMillis;
      }
    }

    if (elig.allowedVakits.indexOf(vakitKey) === -1) {
      var errCode = (ms < vakitStartMillis)
        ? 'FUTURE_PRAYER_NOT_ALLOWED'
        : 'VAKIT_EXPIRED_NOT_ALLOWED';
      return { ok: false, error: errCode };
    }

    if (performedMillis < vakitStartMillis) {
      return { ok: false, error: 'TIME_BEFORE_VAKIT_START' };
    }
    if (performedMillis >= vakitEndMillis) {
      return { ok: false, error: 'VAKIT_EXPIRED_NOT_ALLOWED' };
    }

    var ev = evaluateScore(vakitKey, prayerDateIso, prayerTimeHm, lat, lng, timeZoneId, calcMethodId, startedAtMillis);
    if (!ev || ev.score <= 0) {
      return { ok: false, error: 'VAKIT_EXPIRED_NOT_ALLOWED' };
    }
    ev.effectivePrayerDateIso = effectiveDateIso;
    return { ok: true, eval: ev };
  }

  function normalizeSearch(s) {
    return String(s || '')
      .trim()
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .replace(/İ/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c');
  }

  function findCountryMeta(countryCode) {
    var cc = String(countryCode || '').trim().toUpperCase();
    var countries = getCatalog().countries || [];
    for (var i = 0; i < countries.length; i += 1) {
      if (countries[i].code && countries[i].code.toUpperCase() === cc) {
        return countries[i];
      }
    }
    return null;
  }

  function findNearestTimeZone(countryCode, lat, lng) {
    var cc = String(countryCode || '').trim().toUpperCase();
    var countries = getCatalog().countries || [];
    var bestTz = '';
    var bestDist = Infinity;
    for (var i = 0; i < countries.length; i += 1) {
      var cObj = countries[i];
      var sameCountry = cc && cObj.code && cObj.code.toUpperCase() === cc;
      if (cc && !sameCountry) continue;
      var provinces = cObj.provinces || [];
      for (var j = 0; j < provinces.length; j += 1) {
        var pObj = provinces[j];
        var d = (pObj.lat - lat) * (pObj.lat - lat) + (pObj.lng - lng) * (pObj.lng - lng);
        if (d < bestDist) {
          bestDist = d;
          bestTz = pObj.tz || '';
        }
      }
      if (sameCountry && bestTz) return bestTz;
    }
    if (bestTz) return bestTz;
    var offsetHours = Math.max(-12, Math.min(14, Math.round(lng / 15.0)));
    if (offsetHours === 0) return 'UTC';
    return offsetHours > 0 ? ('Etc/GMT-' + offsetHours) : ('Etc/GMT+' + Math.abs(offsetHours));
  }

  function isValidBirthDate(dateStr) {
    var m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(dateStr);
    if (!m) return false;
    var day = parseInt(m[1], 10);
    var month = parseInt(m[2], 10);
    var year = parseInt(m[3], 10);
    var now = new Date();
    if (year < 1920 || year > now.getFullYear() || month < 1 || month > 12 || day < 1 || day > 31) return false;
    var d = new Date(year, month - 1, day);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return false;
    return d.getTime() <= now.getTime();
  }

  function isValidIsoDate(dateIso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
    if (!m) return false;
    var year = parseInt(m[1], 10);
    var month = parseInt(m[2], 10);
    var day = parseInt(m[3], 10);
    if (year < 2000 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
    var d = new Date(Date.UTC(year, month - 1, day));
    return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
  }

  function isValidTimeHm(timeHm) {
    var m = /^(\d{2}):(\d{2})$/.exec(timeHm);
    if (!m) return false;
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2], 10);
    return h >= 0 && h <= 23 && min >= 0 && min <= 59;
  }

  function generateUnique10DigitCode(existingProfiles) {
    var existing = {};
    for (var i = 0; i < existingProfiles.length; i += 1) {
      existing[existingProfiles[i].code] = true;
    }
    var retired = loadStore().locallyDeletedCodes || [];
    for (var u = 0; u < retired.length; u += 1) {
      if (retired[u]) existing[retired[u]] = true;
    }
    function nextDigit(max) {
      if (window.crypto && window.crypto.getRandomValues) {
        var arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] % max;
      }
      return Math.floor(Math.random() * max);
    }
    for (var attempt = 0; attempt < 1000; attempt += 1) {
      var code = String(nextDigit(9) + 1);
      for (var k = 0; k < 9; k += 1) {
        code += String(nextDigit(10));
      }
      if (!existing[code]) return code;
    }
    throw new Error('CODE_GEN_FAILED');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function timesSummaryObj(t) {
    return {
      dateIso: t.dateIso,
      timeZoneId: t.timeZoneId,
      calcMethod: t.calcMethod,
      imsak: t.imsak,
      gunes: t.gunes,
      ogle: t.ogle,
      ikindi: t.ikindi,
      aksam: t.aksam,
      yatsi: t.yatsi,
      imsakMillis: t.imsakMillis,
      gunesMillis: t.gunesMillis,
      ogleMillis: t.ogleMillis,
      ikindiMillis: t.ikindiMillis,
      aksamMillis: t.aksamMillis,
      yatsiMillis: t.yatsiMillis
    };
  }

  function isBrowserOnline() {
    if (typeof navigator === 'undefined') return true;
    return navigator.onLine !== false;
  }

  function withTimeout(promise, ms, onTimeoutVal) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () {
        if (!done) {
          done = true;
          if (typeof onTimeoutVal === 'function') resolve(onTimeoutVal());
          else resolve(onTimeoutVal);
        }
      }, ms);
      promise.then(function (res) {
        if (!done) {
          done = true;
          clearTimeout(timer);
          resolve(res);
        }
      }).catch(function (err) {
        if (!done) {
          done = true;
          clearTimeout(timer);
          reject(err);
        }
      });
    });
  }

  function isTransientCloudError(err) {
    if (!err) return false;
    var mapped = mapCloudErrorCode(err, 'CLOUD_ERROR');
    return mapped === 'CLOUD_UNAVAILABLE' || mapped === 'CLOUD_TIMEOUT';
  }

  function getPendingSyncCountInternal(store) {
    var s = store || loadStore();
    var retired = {};
    var codes = Array.isArray(s.locallyDeletedCodes) ? s.locallyDeletedCodes : [];
    for (var c = 0; c < codes.length; c += 1) retired[codes[c]] = true;
    var pCount = 0;
    var rCount = 0;
    for (var i = 0; i < s.profiles.length; i += 1) {
      if (s.profiles[i].synced === false && s.profiles[i].syncFailed !== true && !retired[s.profiles[i].code]) pCount += 1;
    }
    for (var j = 0; j < s.records.length; j += 1) {
      if (s.records[j].synced === false && s.records[j].syncFailed !== true && !retired[s.records[j].code]) rCount += 1;
    }
    return pCount + rCount;
  }

  function getQuarantinedCountInternal(store) {
    var s = store || loadStore();
    var retired = {};
    var codes = Array.isArray(s.locallyDeletedCodes) ? s.locallyDeletedCodes : [];
    for (var c = 0; c < codes.length; c += 1) retired[codes[c]] = true;
    var qCount = 0;
    for (var i = 0; i < s.profiles.length; i += 1) {
      if (s.profiles[i].synced === false && s.profiles[i].syncFailed === true && !retired[s.profiles[i].code]) qCount += 1;
    }
    for (var j = 0; j < s.records.length; j += 1) {
      if (s.records[j].synced === false && s.records[j].syncFailed === true && !retired[s.records[j].code]) qCount += 1;
    }
    return qCount;
  }

  function quarantineLocalProfile(codeRaw, errorCode) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var changed = false;
    for (var i = 0; i < store.profiles.length; i += 1) {
      var p = store.profiles[i];
      if (p.code === code && p.synced === false && p.syncFailed !== true) {
        p.syncFailed = true;
        p.syncError = String(errorCode || 'SYNC_REJECTED').slice(0, 80);
        changed = true;
      }
    }
    if (changed) saveStore(store);
    return changed;
  }

  function quarantineLocalRecord(codeRaw, dateIso, vakitKey, errorCode) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var changed = false;
    for (var i = 0; i < store.records.length; i += 1) {
      var r = store.records[i];
      if (r.code === code && r.prayerDate === dateIso && r.vakitKey === vakitKey && r.synced === false && r.syncFailed !== true) {
        r.syncFailed = true;
        r.syncError = String(errorCode || 'SYNC_REJECTED').slice(0, 80);
        changed = true;
      }
    }
    if (changed) saveStore(store);
    return changed;
  }

  function findLocalProfile(codeRaw) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === code) return store.profiles[i];
    }
    return null;
  }

  function saveLocalProfile(profile) {
    var store = loadStore();
    var found = false;
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === profile.code) {
        var existingSynced = store.profiles[i].synced !== false;
        var isNowSynced = existingSynced || (profile.synced !== false);
        store.profiles[i] = {
          code: profile.code,
          fullName: profile.fullName,
          birthDate: profile.birthDate,
          createdAt: profile.createdAt || store.profiles[i].createdAt || Date.now(),
          synced: isNowSynced,
          syncFailed: isNowSynced ? false : (profile.syncFailed === true),
          syncError: isNowSynced ? '' : String(profile.syncError || '')
        };
        found = true;
        break;
      }
    }
    if (!found) {
      store.profiles.push({
        code: profile.code,
        fullName: profile.fullName,
        birthDate: profile.birthDate,
        createdAt: profile.createdAt || Date.now(),
        synced: profile.synced !== false
      });
    }
    saveStore(store);
  }

  function markProfileSynced(codeRaw) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var changed = false;
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === code && (store.profiles[i].synced === false || store.profiles[i].syncFailed === true)) {
        store.profiles[i].synced = true;
        store.profiles[i].syncFailed = false;
        store.profiles[i].syncError = '';
        changed = true;
      }
    }
    if (changed) saveStore(store);
  }

  function linkExistingLocalProfile(profile, cloudRecords) {
    var code = String((profile && profile.code) || '').trim();
    if (!/^\d{10}$/.test(code)) return { alreadyLinked: false };
    var store = loadStore();
    if (Array.isArray(store.locallyDeletedCodes)) {
      store.locallyDeletedCodes = store.locallyDeletedCodes.filter(function (c) { return c !== code; });
    }
    var alreadyLinked = false;
    var existingIdx = -1;
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === code) {
        existingIdx = i;
        alreadyLinked = true;
        break;
      }
    }
    if (existingIdx >= 0) {
      var existing = store.profiles[existingIdx];
      store.profiles[existingIdx] = {
        code: code,
        fullName: String(profile.fullName || '').trim() || existing.fullName || '',
        birthDate: String(profile.birthDate || '').trim() || existing.birthDate || '',
        createdAt: profile.createdAt || existing.createdAt || Date.now(),
        synced: true,
        syncFailed: false,
        syncError: '',
        linkedFromCloud: existing.linkedFromCloud === true
      };
    } else {
      store.profiles.push({
        code: code,
        fullName: String(profile.fullName || '').trim(),
        birthDate: String(profile.birthDate || '').trim(),
        createdAt: profile.createdAt || Date.now(),
        synced: true,
        syncFailed: false,
        syncError: '',
        linkedFromCloud: true
      });
    }

    var deletedKeyMap = {};
    var deletedIdMap = {};
    var tombstones = (Array.isArray(store.pendingDeletes) ? store.pendingDeletes : [])
      .concat(Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords : []);
    for (var d = 0; d < tombstones.length; d += 1) {
      var t = tombstones[d];
      if (!t || t.code !== code) continue;
      if (t.prayerDate && t.vakitKey) deletedKeyMap[t.prayerDate + '_' + t.vakitKey] = true;
      if (t.recordId) deletedIdMap[t.recordId] = true;
    }

    if (Array.isArray(cloudRecords)) {
      for (var c = 0; c < cloudRecords.length; c += 1) {
        var rec = cloudRecords[c];
        if (!rec || String(rec.code || '').trim() !== code) continue;
        var rKey = (rec.prayerDate || '') + '_' + (rec.vakitKey || '');
        if (deletedKeyMap[rKey] || (rec.id && deletedIdMap[rec.id])) continue;
        var cleanRec = Object.assign({}, rec, { code: code, synced: true, syncFailed: false, syncError: '' });
        var replaced = false;
        for (var r = 0; r < store.records.length; r += 1) {
          var item = store.records[r];
          if (item.code === code && item.prayerDate === cleanRec.prayerDate && item.vakitKey === cleanRec.vakitKey) {
            store.records[r] = cleanRec;
            replaced = true;
            break;
          }
        }
        if (!replaced) store.records.push(cleanRec);
      }
    }
    saveStore(store);
    return { alreadyLinked: alreadyLinked };
  }

  function remapLocalProfileCode(oldCodeRaw, newCodeRaw) {
    var oldCode = String(oldCodeRaw || '').trim();
    var newCode = String(newCodeRaw || '').trim();
    if (!oldCode || !newCode || oldCode === newCode) return;
    var store = loadStore();
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === oldCode) {
        store.profiles[i].code = newCode;
      }
    }
    for (var j = 0; j < store.records.length; j += 1) {
      if (store.records[j].code === oldCode) {
        store.records[j].code = newCode;
      }
    }
    saveStore(store);
  }

  function hasLocalPrayerRecord(codeRaw, dateIso, vakitKey) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    return store.records.some(function (r) {
      return r.code === code && r.prayerDate === dateIso && r.vakitKey === vakitKey;
    });
  }

  function clearMatchingPendingDelete(store, code, prayerDate, vakitKey, recordId) {
    if (Array.isArray(store.pendingDeletes)) {
      store.pendingDeletes = store.pendingDeletes.filter(function (d) {
        if (d.code !== code) return true;
        if (prayerDate && vakitKey && d.prayerDate === prayerDate && d.vakitKey === vakitKey) return false;
        if (recordId && d.recordId === recordId) return false;
        return true;
      });
    }
    if (Array.isArray(store.locallyDeletedRecords)) {
      store.locallyDeletedRecords = store.locallyDeletedRecords.filter(function (d) {
        if (d.code !== code) return true;
        if (prayerDate && vakitKey && d.prayerDate === prayerDate && d.vakitKey === vakitKey) return false;
        if (recordId && d.recordId === recordId) return false;
        return true;
      });
    }
  }

  function saveLocalPrayerRecord(rec) {
    var store = loadStore();
    clearMatchingPendingDelete(store, rec.code, rec.prayerDate, rec.vakitKey, rec.id);
    var idx = -1;
    for (var i = 0; i < store.records.length; i += 1) {
      var item = store.records[i];
      if (item.code === rec.code && item.prayerDate === rec.prayerDate && item.vakitKey === rec.vakitKey) {
        idx = i;
        break;
      }
    }
    if (idx >= 0) {
      if (store.records[idx].synced === false && rec.synced !== false) {
        store.records[idx].synced = true;
        store.records[idx].syncFailed = false;
        store.records[idx].syncError = '';
      }
    } else {
      store.records.push(Object.assign({}, rec, { synced: rec.synced === true }));
    }
    saveStore(store);
  }

  function upsertSyncedPrayerRecord(rec) {
    var store = loadStore();
    clearMatchingPendingDelete(store, rec.code, rec.prayerDate, rec.vakitKey, rec.id);
    var clean = Object.assign({}, rec, { synced: true, syncFailed: false, syncError: '' });
    var replaced = false;
    for (var i = 0; i < store.records.length; i += 1) {
      var item = store.records[i];
      if (item.code === clean.code && item.prayerDate === clean.prayerDate && item.vakitKey === clean.vakitKey) {
        store.records[i] = clean;
        replaced = true;
        break;
      }
    }
    if (!replaced) store.records.push(clean);
    saveStore(store);
  }

  function markRecordSynced(codeRaw, dateIso, vakitKey) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var changed = false;
    for (var i = 0; i < store.records.length; i += 1) {
      var item = store.records[i];
      if (item.code === code && item.prayerDate === dateIso && item.vakitKey === vakitKey && (item.synced === false || item.syncFailed === true)) {
        item.synced = true;
        item.syncFailed = false;
        item.syncError = '';
        changed = true;
      }
    }
    if (changed) saveStore(store);
  }

  function deleteLocalPrayerRecord(codeRaw, recordIdRaw, prayerDateRaw, vakitKeyRaw) {
    var code = String(codeRaw || '').trim();
    var recordId = String(recordIdRaw || '').trim();
    var prayerDate = String(prayerDateRaw || '').trim();
    var vakitKey = String(vakitKeyRaw || '').trim().toLowerCase();
    if (!/^\d{10}$/.test(code)) {
      return { deleted: false, needsCloudDelete: false, remainingTotalScore: 0, recordId: '' };
    }
    var store = loadStore();
    var matched = [];
    var kept = [];
    for (var i = 0; i < store.records.length; i += 1) {
      var rec = store.records[i];
      var isMatch = rec.code === code && (
        (prayerDate && vakitKey && rec.prayerDate === prayerDate && rec.vakitKey === vakitKey) ||
        (recordId && rec.id === recordId)
      );
      if (isMatch) matched.push(rec);
      else kept.push(rec);
    }
    store.records = kept;

    var resolvedDate = prayerDate || (matched[0] ? matched[0].prayerDate : '');
    var resolvedVakit = vakitKey || (matched[0] ? matched[0].vakitKey : '');
    var canonicalId = (resolvedDate && resolvedVakit)
      ? (resolvedDate + '_' + resolvedVakit)
      : (recordId || (matched[0] ? matched[0].id : ''));

    var parentProfile = null;
    for (var p = 0; p < store.profiles.length; p += 1) {
      if (store.profiles[p].code === code) {
        parentProfile = store.profiles[p];
        break;
      }
    }
    var hasOnlyUnsyncedLocal = matched.length > 0 && matched.every(function (r) { return r.synced === false; });
    var needsCloudDelete = !!canonicalId && !hasOnlyUnsyncedLocal && (!parentProfile || parentProfile.synced !== false);
    if (canonicalId) {
      if (!Array.isArray(store.locallyDeletedRecords)) store.locallyDeletedRecords = [];
      var alreadyTomb = store.locallyDeletedRecords.some(function (d) {
        return d.code === code && (
          d.recordId === canonicalId ||
          (resolvedDate && resolvedVakit && d.prayerDate === resolvedDate && d.vakitKey === resolvedVakit)
        );
      });
      if (!alreadyTomb) {
        store.locallyDeletedRecords.push({
          code: code,
          recordId: canonicalId,
          prayerDate: resolvedDate,
          vakitKey: resolvedVakit,
          deletedAt: Date.now()
        });
      }
    }
    saveStore(store);

    var remainingScore = 0;
    for (var k = 0; k < store.records.length; k += 1) {
      if (store.records[k].code === code) remainingScore += (store.records[k].score || 0);
    }
    return {
      deleted: matched.length > 0 || needsCloudDelete,
      needsCloudDelete: needsCloudDelete,
      remainingTotalScore: remainingScore,
      recordId: canonicalId,
      prayerDate: resolvedDate,
      vakitKey: resolvedVakit
    };
  }

  function enqueuePendingDelete(codeRaw, recordIdRaw, prayerDateRaw, vakitKeyRaw) {
    var code = String(codeRaw || '').trim();
    var recordId = String(recordIdRaw || '').trim();
    if (!/^\d{10}$/.test(code) || !recordId) return;
    var parts = recordId.split('_');
    var resolvedDate = String(prayerDateRaw || '').trim() || parts[0] || '';
    var resolvedVakit = String(vakitKeyRaw || '').trim().toLowerCase() || parts[1] || '';
    var store = loadStore();
    if (!Array.isArray(store.pendingDeletes)) store.pendingDeletes = [];
    var already = store.pendingDeletes.some(function (d) {
      return d.code === code && (
        d.recordId === recordId ||
        (resolvedDate && resolvedVakit && d.prayerDate === resolvedDate && d.vakitKey === resolvedVakit)
      );
    });
    if (!already) {
      store.pendingDeletes.push({
        code: code,
        recordId: recordId,
        prayerDate: resolvedDate,
        vakitKey: resolvedVakit,
        deletedAt: Date.now()
      });
      saveStore(store);
    }
  }

  function removePendingDelete(codeRaw, recordIdRaw) {
    var code = String(codeRaw || '').trim();
    var recordId = String(recordIdRaw || '').trim();
    var store = loadStore();
    if (!Array.isArray(store.pendingDeletes)) return;
    var before = store.pendingDeletes.length;
    store.pendingDeletes = store.pendingDeletes.filter(function (d) {
      return !(d.code === code && d.recordId === recordId);
    });
    if (store.pendingDeletes.length !== before) saveStore(store);
  }

  function markPendingDeleteLocalOnly(codeRaw, recordIdRaw) {
    var code = String(codeRaw || '').trim();
    var recordId = String(recordIdRaw || '').trim();
    var store = loadStore();
    if (!Array.isArray(store.pendingDeletes)) store.pendingDeletes = [];
    if (!Array.isArray(store.locallyDeletedRecords)) store.locallyDeletedRecords = [];
    var matched = [];
    var kept = [];
    for (var i = 0; i < store.pendingDeletes.length; i += 1) {
      var d = store.pendingDeletes[i];
      if (d.code === code && d.recordId === recordId) matched.push(d);
      else kept.push(d);
    }
    var removed = kept.length !== store.pendingDeletes.length;
    store.pendingDeletes = kept;

    var itemsToAdd = matched.slice();
    if (itemsToAdd.length === 0 && /^\d{10}$/.test(code) && recordId) {
      var parts = recordId.split('_');
      itemsToAdd.push({
        code: code,
        recordId: recordId,
        prayerDate: parts[0] || '',
        vakitKey: parts[1] || '',
        deletedAt: Date.now()
      });
    }
    var added = false;
    for (var j = 0; j < itemsToAdd.length; j += 1) {
      var item = itemsToAdd[j];
      var exists = store.locallyDeletedRecords.some(function (x) {
        return x.code === item.code && (
          x.recordId === item.recordId ||
          (item.prayerDate && item.vakitKey && x.prayerDate === item.prayerDate && x.vakitKey === item.vakitKey)
        );
      });
      if (!exists) {
        store.locallyDeletedRecords.push(item);
        added = true;
      }
    }
    if (removed || added) saveStore(store);
    return removed;
  }

  function deleteLocalUserProfile(codeRaw) {
    var code = String(codeRaw || '').trim();
    if (!/^\d{10}$/.test(code)) {
      return { deleted: false, needsCloudDelete: false };
    }
    var store = loadStore();
    var keptProfiles = [];
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code !== code) keptProfiles.push(store.profiles[i]);
    }
    var beforeProfiles = store.profiles.length;
    var beforeRecords = store.records.length;
    var beforeDeletes = Array.isArray(store.pendingDeletes) ? store.pendingDeletes.length : 0;
    var beforeLocalDeletes = Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords.length : 0;

    store.profiles = keptProfiles;
    store.records = store.records.filter(function (r) { return r.code !== code; });
    if (Array.isArray(store.pendingDeletes)) {
      store.pendingDeletes = store.pendingDeletes.filter(function (d) { return d.code !== code; });
    }
    if (Array.isArray(store.locallyDeletedRecords)) {
      store.locallyDeletedRecords = store.locallyDeletedRecords.filter(function (d) { return d.code !== code; });
    }

    var deletedLocally = (keptProfiles.length !== beforeProfiles) || (store.records.length !== beforeRecords);
    var addedRetired = false;
    if (deletedLocally) {
      if (!Array.isArray(store.locallyDeletedCodes)) store.locallyDeletedCodes = [];
      if (store.locallyDeletedCodes.indexOf(code) === -1) {
        store.locallyDeletedCodes.push(code);
        addedRetired = true;
      }
    }

    var changed = deletedLocally ||
      ((Array.isArray(store.pendingDeletes) ? store.pendingDeletes.length : 0) !== beforeDeletes) ||
      ((Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords.length : 0) !== beforeLocalDeletes) ||
      addedRetired;
    if (changed) saveStore(store);

    return {
      deleted: deletedLocally,
      needsCloudDelete: false
    };
  }

  function purgeLocalProfileCompletely(codeRaw) {
    var code = String(codeRaw || '').trim();
    if (!/^\d{10}$/.test(code)) return false;
    var store = loadStore();
    var beforeP = store.profiles.length;
    var beforeR = store.records.length;
    var beforeD = Array.isArray(store.pendingDeletes) ? store.pendingDeletes.length : 0;
    var beforeL = Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords.length : 0;

    store.profiles = store.profiles.filter(function (p) { return p.code !== code; });
    store.records = store.records.filter(function (r) { return r.code !== code; });
    if (Array.isArray(store.pendingDeletes)) {
      store.pendingDeletes = store.pendingDeletes.filter(function (d) { return d.code !== code; });
    }
    if (Array.isArray(store.locallyDeletedRecords)) {
      store.locallyDeletedRecords = store.locallyDeletedRecords.filter(function (d) { return d.code !== code; });
    }
    var addedRetired = false;
    if (!Array.isArray(store.locallyDeletedCodes)) store.locallyDeletedCodes = [];
    if (store.locallyDeletedCodes.indexOf(code) === -1) {
      store.locallyDeletedCodes.push(code);
      addedRetired = true;
    }
    var changed = store.profiles.length !== beforeP ||
      store.records.length !== beforeR ||
      (Array.isArray(store.pendingDeletes) ? store.pendingDeletes.length : 0) !== beforeD ||
      (Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords.length : 0) !== beforeL ||
      addedRetired;
    if (changed) saveStore(store);
    return changed;
  }

  function deleteRecordDocsInBatches(db, docRefs, startIndex) {
    if (startIndex >= docRefs.length) return Promise.resolve();
    var endIndex = Math.min(startIndex + DELETE_BATCH_LIMIT, docRefs.length);
    var batch = db.batch();
    for (var i = startIndex; i < endIndex; i += 1) {
      batch.delete(docRefs[i]);
    }
    return batch.commit().then(function () {
      return deleteRecordDocsInBatches(db, docRefs, endIndex);
    });
  }

  function getLocalTotalScore(codeRaw) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var total = 0;
    for (var i = 0; i < store.records.length; i += 1) {
      if (store.records[i].code === code) total += (store.records[i].score || 0);
    }
    return total;
  }

  function mergeCloudReportWithLocalUnsynced(cloudReport) {
    var code = cloudReport.profile.code;
    var store = loadStore();
    var deletedKeyMap = {};
    var deletedIdMap = {};
    var pendingDeletes = (Array.isArray(store.pendingDeletes) ? store.pendingDeletes : [])
      .concat(Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords : []);
    for (var d = 0; d < pendingDeletes.length; d += 1) {
      var delItem = pendingDeletes[d];
      if (delItem.code !== code) continue;
      if (delItem.prayerDate && delItem.vakitKey) {
        deletedKeyMap[delItem.prayerDate + '_' + delItem.vakitKey] = true;
      }
      if (delItem.recordId) deletedIdMap[delItem.recordId] = true;
    }

    var visibleCloudRecords = [];
    var cloudKeyMap = {};
    for (var i = 0; i < cloudReport.records.length; i += 1) {
      var cr = cloudReport.records[i];
      var crKey = cr.prayerDate + '_' + cr.vakitKey;
      if (deletedKeyMap[crKey] || deletedIdMap[cr.id]) continue;
      visibleCloudRecords.push(cr);
      cloudKeyMap[crKey] = true;
    }
    var changed = false;
    var extras = [];
    for (var j = 0; j < store.records.length; j += 1) {
      var lr = store.records[j];
      if (lr.code !== code) continue;
      var k = lr.prayerDate + '_' + lr.vakitKey;
      if (cloudKeyMap[k]) {
        if (lr.synced === false) {
          lr.synced = true;
          changed = true;
        }
      } else if (lr.synced === false) {
        extras.push(Object.assign({}, lr, { synced: false }));
      }
    }
    if (changed) saveStore(store);

    var merged = visibleCloudRecords.map(function (r) {
      return Object.assign({}, r, { synced: true });
    }).concat(extras);

    merged.sort(function (a, b) {
      if (a.prayerDate !== b.prayerDate) return b.prayerDate.localeCompare(a.prayerDate);
      if (a.prayerTime !== b.prayerTime) return b.prayerTime.localeCompare(a.prayerTime);
      return (b.recordedAt || 0) - (a.recordedAt || 0);
    });

    var totalScore = 0;
    var vakitCounts = { sabah: 0, ogle: 0, ikindi: 0, aksam: 0, yatsi: 0 };
    var vakitScores = { sabah: 0, ogle: 0, ikindi: 0, aksam: 0, yatsi: 0 };
    for (var m = 0; m < merged.length; m += 1) {
      var rec = merged[m];
      totalScore += rec.score;
      vakitCounts[rec.vakitKey] = (vakitCounts[rec.vakitKey] || 0) + 1;
      vakitScores[rec.vakitKey] = (vakitScores[rec.vakitKey] || 0) + rec.score;
    }

    return {
      profile: cloudReport.profile,
      records: merged,
      totalScore: totalScore,
      totalCount: merged.length,
      vakitCounts: vakitCounts,
      vakitScores: vakitScores
    };
  }

  function buildReport(codeRaw) {
    var code = String(codeRaw || '').trim();
    var store = loadStore();
    var profile = null;
    for (var i = 0; i < store.profiles.length; i += 1) {
      if (store.profiles[i].code === code) {
        profile = store.profiles[i];
        break;
      }
    }
    if (!profile) return null;

    var userRecords = store.records
      .filter(function (r) { return r.code === code; })
      .map(function (r) { return Object.assign({}, r, { synced: r.synced !== false }); });
    userRecords.sort(function (a, b) {
      if (a.prayerDate !== b.prayerDate) return b.prayerDate.localeCompare(a.prayerDate);
      if (a.prayerTime !== b.prayerTime) return b.prayerTime.localeCompare(a.prayerTime);
      return (b.recordedAt || 0) - (a.recordedAt || 0);
    });

    var totalScore = 0;
    var vakitCounts = { sabah: 0, ogle: 0, ikindi: 0, aksam: 0, yatsi: 0 };
    var vakitScores = { sabah: 0, ogle: 0, ikindi: 0, aksam: 0, yatsi: 0 };
    for (var j = 0; j < userRecords.length; j += 1) {
      var rec = userRecords[j];
      totalScore += rec.score;
      vakitCounts[rec.vakitKey] = (vakitCounts[rec.vakitKey] || 0) + 1;
      vakitScores[rec.vakitKey] = (vakitScores[rec.vakitKey] || 0) + rec.score;
    }

    return {
      profile: Object.assign({}, profile, { synced: profile.synced !== false }),
      records: userRecords,
      totalScore: totalScore,
      totalCount: userRecords.length,
      vakitCounts: vakitCounts,
      vakitScores: vakitScores
    };
  }

  function uploadOrRemapProfile(db, profile, triedMap, attempt) {
    if (attempt >= 5) {
      return Promise.reject(new Error('CODE_COLLISION_RETRY_EXHAUSTED'));
    }
    var profileRef = db.collection('profiles').doc(profile.code);
    return ensureAnonymousAuth().then(function (uid) {
      return db.runTransaction(function (tx) {
        return tx.get(profileRef).then(function (snap) {
          if (snap.exists) {
            var existing = snap.data() || {};
            if (existing.fullName === profile.fullName && existing.birthDate === profile.birthDate) {
              var hasOwner = typeof existing.ownerUid === 'string' && existing.ownerUid.length > 0;
              return { profile: Object.assign({}, profile, { synced: true }), needsClaim: !hasOwner };
            }
            throw new Error('CODE_COLLISION');
          }
          var payload = {
            code: profile.code,
            fullName: profile.fullName,
            birthDate: profile.birthDate,
            createdAt: profile.createdAt
          };
          if (uid) payload.ownerUid = uid;
          tx.set(profileRef, payload);
          return { profile: Object.assign({}, profile, { synced: true }), needsClaim: false };
        });
      }).then(function (res) {
        saveLocalProfile(res.profile);
        markProfileSynced(res.profile.code);
        if (res.needsClaim && uid && profile.linkedFromCloud !== true) {
          return claimLegacyProfileIfNeeded(db, res.profile.code, uid).then(function () {
            return res.profile;
          });
        }
        return res.profile;
      });
    }).catch(function (err) {
      if (err && err.message === 'CODE_COLLISION') {
        var store = loadStore();
        var pool = store.profiles.concat(Object.keys(triedMap).map(function (c) { return { code: c }; }));
        var newCode = generateUnique10DigitCode(pool);
        triedMap[newCode] = true;
        remapLocalProfileCode(profile.code, newCode);
        var updated = Object.assign({}, profile, { code: newCode, synced: false });
        return uploadOrRemapProfile(db, updated, triedMap, attempt + 1);
      }
      throw err;
    });
  }

  function parseDocToRecord(doc, fallbackCode) {
    var d = (typeof doc.data === 'function' ? doc.data() : doc) || {};
    if (!d.vakitKey || !d.prayerDate || !d.prayerTime) return null;
    return {
      id: d.id || doc.id || (d.prayerDate + '_' + d.vakitKey),
      code: d.code || fallbackCode,
      vakitKey: d.vakitKey,
      prayerDate: d.prayerDate,
      prayerTime: d.prayerTime,
      score: typeof d.score === 'number' ? d.score : 0,
      statusKey: d.statusKey || 'in_time',
      locationLabel: d.locationLabel || '-',
      vakitStartTime: d.vakitStartTime || '',
      vakitEndTime: d.vakitEndTime || '',
      recordedAt: typeof d.recordedAt === 'number' ? d.recordedAt : 0,
      synced: true
    };
  }

  function uploadRecordTransaction(db, rec, isEn, allowDuplicateMarkSynced) {
    var recordDocId = rec.prayerDate + '_' + rec.vakitKey;
    var profileRef = db.collection('profiles').doc(rec.code);
    var recordRef = profileRef.collection('records').doc(recordDocId);

    return ensureAnonymousAuth().then(function (uid) {
      return db.runTransaction(function (tx) {
        return tx.get(profileRef).then(function (profileSnap) {
          if (!profileSnap.exists) {
            throw new Error('CODE_NOT_FOUND');
          }
          var pData = profileSnap.data() || {};
          var hasOwner = typeof pData.ownerUid === 'string' && pData.ownerUid.length > 0;
          return tx.get(recordRef).then(function (existingSnap) {
            if (existingSnap.exists) {
              var existingData = existingSnap.data() || {};
              var parsedExisting = parseDocToRecord(existingSnap, rec.code);
              if (allowDuplicateMarkSynced || existingData.recordedAt === rec.recordedAt) {
                return { record: parsedExisting || Object.assign({}, rec, { synced: true }), needsClaim: !hasOwner };
              }
              if (parsedExisting) upsertSyncedPrayerRecord(parsedExisting);
              throw new Error('DUPLICATE_PRAYER');
            }
            var fullName = String(pData.fullName || (findLocalProfile(rec.code) && findLocalProfile(rec.code).fullName) || '').trim().slice(0, 80);
            if (fullName.length < 2) fullName = 'Kullanıcı';
            var birthDate = String(pData.birthDate || (findLocalProfile(rec.code) && findLocalProfile(rec.code).birthDate) || '').trim();
            if (!/^\d{2}-\d{2}-\d{4}$/.test(birthDate)) birthDate = '01-01-2000';

            var payload = {
              id: recordDocId,
              code: rec.code,
              fullName: fullName,
              birthDate: birthDate,
              vakitKey: rec.vakitKey,
              prayerName: localizedPrayerName(rec.vakitKey, isEn),
              prayerDate: rec.prayerDate,
              prayerTime: rec.prayerTime,
              statusKey: rec.statusKey,
              statusLabel: localizedStatusLabel(rec.statusKey, isEn),
              score: rec.score,
              locationLabel: String(rec.locationLabel || '-').trim().slice(0, 120) || '-',
              vakitStartTime: rec.vakitStartTime,
              vakitEndTime: rec.vakitEndTime,
              recordedAt: rec.recordedAt
            };
            if (uid) payload.ownerUid = uid;
            tx.set(recordRef, payload);
            return { record: Object.assign({}, rec, { id: recordDocId, synced: true }), needsClaim: !hasOwner };
          });
        });
      }).then(function (res) {
        upsertSyncedPrayerRecord(res.record);
        if (res.needsClaim && uid) {
          return claimLegacyProfileIfNeeded(db, res.record.code, uid).then(function () {
            return res.record;
          });
        }
        return res.record;
      });
    }).catch(function (err) {
      var mapped = mapCloudErrorCode(err, 'CLOUD_UNAVAILABLE');
      if (allowDuplicateMarkSynced && mapped === 'DUPLICATE_PRAYER') {
        markRecordSynced(rec.code, rec.prayerDate, rec.vakitKey);
        return Object.assign({}, rec, { synced: true });
      }
      throw err;
    });
  }

  var activeSyncPromise = null;

  function notifySyncCompletedListeners(result) {
    if (typeof window.__namazOnSyncCompleted === 'function') {
      try {
        window.__namazOnSyncCompleted(JSON.stringify(result));
      } catch (e) {}
    }
  }

  function executeCloudDelete(db, code, recordId) {
    return ensureAnonymousAuth().then(function () {
      return db.collection('profiles').doc(code).collection('records').doc(recordId).delete();
    }).then(function () {
      removePendingDelete(code, recordId);
    });
  }

  function runSyncPending(langRaw) {
    if (activeSyncPromise) return activeSyncPromise;
    var isEn = String(langRaw || '').toLowerCase() === 'en';
    var db = getCloudDb();
    if (!isBrowserOnline() || !db) {
      var offlineResult = {
        ok: true,
        syncedProfiles: 0,
        syncedRecords: 0,
        syncedDeletes: 0,
        remainingPending: getPendingSyncCountInternal(),
        online: isBrowserOnline()
      };
      return Promise.resolve(offlineResult);
    }

    activeSyncPromise = (function () {
      var syncedDeletes = 0;
      var clearedStuckDeletes = 0;
      var syncedProfiles = 0;
      var syncedRecords = 0;
      var quarantinedProfiles = 0;
      var quarantinedRecords = 0;
      var networkOk = true;
      var currentStore = loadStore();
      var pendingDeletes = Array.isArray(currentStore.pendingDeletes) ? currentStore.pendingDeletes.slice() : [];

      var dChain = Promise.resolve();
      pendingDeletes.forEach(function (delItem) {
        dChain = dChain.then(function () {
          if (!networkOk || !isBrowserOnline()) {
            networkOk = false;
            return;
          }
          return withTimeout(
            executeCloudDelete(db, delItem.code, delItem.recordId),
            6000,
            function () { return { __timeout: true }; }
          ).then(function (res) {
            if (res && res.__timeout) {
              networkOk = false;
            } else {
              syncedDeletes += 1;
            }
          }).catch(function (err) {
            if (isTransientCloudError(err)) {
              networkOk = false;
            } else if (markPendingDeleteLocalOnly(delItem.code, delItem.recordId)) {
              clearedStuckDeletes += 1;
            }
          });
        });
      });

      return dChain.then(function () {
        if (!networkOk || !isBrowserOnline()) return;
        var currentStore = loadStore();
        var unsyncedProfiles = currentStore.profiles.filter(function (p) { return p.synced === false && p.syncFailed !== true; });
        var pChain = Promise.resolve();
        unsyncedProfiles.forEach(function (profile) {
          pChain = pChain.then(function () {
            if (!networkOk || !isBrowserOnline()) {
              networkOk = false;
              return;
            }
            var triedMap = {};
            triedMap[profile.code] = true;
            return withTimeout(
              uploadOrRemapProfile(db, profile, triedMap, 0),
              6000,
              function () { return { __timeout: true }; }
            ).then(function (res) {
              if (res && res.__timeout) {
                networkOk = false;
              } else {
                syncedProfiles += 1;
              }
            }).catch(function (err) {
              if (isTransientCloudError(err)) {
                networkOk = false;
              } else if (quarantineLocalProfile(profile.code, mapCloudErrorCode(err, 'SYNC_REJECTED'))) {
                quarantinedProfiles += 1;
                if (typeof console !== 'undefined' && console.warn) {
                  console.warn('[NamazSync] Quarantined profile', profile.code, mapCloudErrorCode(err, 'SYNC_REJECTED'));
                }
              }
            });
          });
        });
        return pChain;
      }).then(function () {
        if (!networkOk || !isBrowserOnline()) return;
        var latestStore = loadStore();
        var unsyncedRecords = latestStore.records.filter(function (r) { return r.synced === false && r.syncFailed !== true; });
        var rChain = Promise.resolve();
        unsyncedRecords.forEach(function (rec) {
          rChain = rChain.then(function () {
            if (!networkOk || !isBrowserOnline()) {
              networkOk = false;
              return;
            }
            var parentProfile = findLocalProfile(rec.code);
            if (parentProfile && parentProfile.synced === false) {
              if (parentProfile.syncFailed === true && quarantineLocalRecord(rec.code, rec.prayerDate, rec.vakitKey, 'PARENT_PROFILE_REJECTED')) {
                quarantinedRecords += 1;
              }
              return;
            }
            return withTimeout(
              uploadRecordTransaction(db, rec, isEn, true),
              6000,
              function () { return { __timeout: true }; }
            ).then(function (res) {
              if (res && res.__timeout) {
                networkOk = false;
              } else {
                syncedRecords += 1;
              }
            }).catch(function (err) {
              if (isTransientCloudError(err)) {
                networkOk = false;
              } else if (quarantineLocalRecord(rec.code, rec.prayerDate, rec.vakitKey, mapCloudErrorCode(err, 'SYNC_REJECTED'))) {
                quarantinedRecords += 1;
                if (typeof console !== 'undefined' && console.warn) {
                  console.warn('[NamazSync] Quarantined record', rec.code, rec.id, mapCloudErrorCode(err, 'SYNC_REJECTED'));
                }
              }
            });
          });
        });
        return rChain;
      }).then(function () {
        var result = {
          ok: true,
          syncedProfiles: syncedProfiles,
          syncedRecords: syncedRecords,
          syncedDeletes: syncedDeletes,
          quarantinedProfiles: quarantinedProfiles,
          quarantinedRecords: quarantinedRecords,
          quarantinedTotal: getQuarantinedCountInternal(),
          remainingPending: getPendingSyncCountInternal(),
          online: networkOk && isBrowserOnline()
        };
        if (syncedProfiles > 0 || syncedRecords > 0 || syncedDeletes > 0 || clearedStuckDeletes > 0 || quarantinedProfiles > 0 || quarantinedRecords > 0) {
          notifySyncCompletedListeners(result);
        }
        return result;
      }).finally(function () {
        activeSyncPromise = null;
      });
    })();

    return activeSyncPromise;
  }

  function fetchCloudReportOnce(db, code) {
    var profileRef = db.collection('profiles').doc(code);
    return withTimeout(
      profileRef.get({ source: 'server' }).then(function (profileSnap) {
        if (!profileSnap.exists) {
          var localProfile = findLocalProfile(code);
          if (localProfile && localProfile.synced === false) {
            var localFallback = buildReport(code);
            if (localFallback) return localFallback;
          }
          throw new Error('CODE_NOT_FOUND');
        }
        var pData = profileSnap.data() || {};
        var profile = {
          code: pData.code || code,
          fullName: pData.fullName || '',
          birthDate: pData.birthDate || '',
          createdAt: typeof pData.createdAt === 'number' ? pData.createdAt : 0,
          synced: true
        };
        return profileRef.collection('records').get({ source: 'server' })
          .then(function (recordsSnap) {
            var recs = [];
            recordsSnap.forEach(function (doc) {
              var parsed = parseDocToRecord(doc, code);
              if (parsed) recs.push(parsed);
            });
            recs.sort(function (a, b) {
              if (a.prayerDate !== b.prayerDate) return b.prayerDate.localeCompare(a.prayerDate);
              if (a.prayerTime !== b.prayerTime) return b.prayerTime.localeCompare(a.prayerTime);
              return (b.recordedAt || 0) - (a.recordedAt || 0);
            });
            return mergeCloudReportWithLocalUnsynced({
              profile: profile,
              records: recs
            });
          });
      }),
      6500,
      function () { return { __timeout: true }; }
    ).then(function (res) {
      if (res && res.__timeout) {
        var localRep = buildReport(code);
        if (localRep) return localRep;
        throw new Error('CLOUD_UNAVAILABLE');
      }
      return res;
    }).catch(function (err) {
      if (isTransientCloudError(err)) {
        var localRep = buildReport(code);
        if (localRep) return localRep;
      }
      throw err;
    });
  }

  var webPlaybackActive = false;
  var screenWakeLockSentinel = null;
  var screenWakeLockRequestInFlight = false;

  async function acquireScreenWakeLock() {
    try {
      if (!webPlaybackActive) return;
      if (typeof document !== 'undefined' && document.visibilityState && document.visibilityState !== 'visible') return;
      if (typeof navigator === 'undefined' || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') return;
      if (screenWakeLockSentinel && !screenWakeLockSentinel.released) return;
      if (screenWakeLockRequestInFlight) return;
      screenWakeLockRequestInFlight = true;
      var sentinel = null;
      try {
        sentinel = await navigator.wakeLock.request('screen');
      } finally {
        screenWakeLockRequestInFlight = false;
      }
      if (!sentinel) return;
      if (!webPlaybackActive) {
        try { await sentinel.release(); } catch (e) {}
        return;
      }
      screenWakeLockSentinel = sentinel;
      try {
        if (typeof sentinel.addEventListener === 'function') {
          sentinel.addEventListener('release', function () {
            if (screenWakeLockSentinel === sentinel) {
              screenWakeLockSentinel = null;
            }
          });
        }
      } catch (e) {}
    } catch (e) {}
  }

  async function releaseScreenWakeLock() {
    try {
      var sentinel = screenWakeLockSentinel;
      screenWakeLockSentinel = null;
      if (sentinel && typeof sentinel.release === 'function') {
        await sentinel.release();
      }
    } catch (e) {}
  }

  var CURRENT_APP_VERSION_CODE = (typeof window.__NAMAZ_APP_VERSION_CODE === 'number' && window.__NAMAZ_APP_VERSION_CODE > 0)
    ? Math.floor(window.__NAMAZ_APP_VERSION_CODE)
    : 11;

  function getCurrentIosBuild() {
    if (typeof window !== 'undefined' && typeof window.__NAMAZ_IOS_BUILD === 'number' && window.__NAMAZ_IOS_BUILD > 0) {
      return Math.floor(window.__NAMAZ_IOS_BUILD);
    }
    return CURRENT_APP_VERSION_CODE;
  }

  var PRAYER_ALERT_STORAGE_KEY = 'namaz_vakit_sound_alerts_v1';
  var IOS_ALERTS_ENABLED_KEY = 'namaz_alerts_enabled';
  var IOS_ALERT_SOUND_KEY = 'namaz_alert_sound';
  var PRAYER_ALERT_VAKIT_KEYS = ['imsak', 'gunes', 'ogle', 'ikindi', 'aksam', 'yatsi'];
  var PRAYER_FARD_ALERT_KEYS = ['imsak', 'ogle', 'ikindi', 'aksam', 'yatsi'];
  var PRAYER_ALERT_OFFSETS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45];
  var PRAYER_ALERT_SOUNDS = ['Bildirimsesi1.mp3', 'Bildirimsesi2.mp3', 'Bildirimsesi3.mp3', 'Bildirimsesi4.mp3', 'Bildirimsesi5.mp3'];
  var EZAN_STORAGE_KEY = 'namaz_vakit_ezan_settings_v1';
  var EZAN_VAKIT_KEYS = ['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'];
  var EZAN_SOUND_FILES = ['ezan_1.mp3', 'ezan_2.m4a'];
  var __iosLocationPending = {};
  var __iosLocationSeq = 1;

  function isIosMasterAlertsEnabled() {
    try {
      return localStorage.getItem(IOS_ALERTS_ENABLED_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function getIosMasterAlertSound() {
    try {
      return normalizeAlertSoundFile(localStorage.getItem(IOS_ALERT_SOUND_KEY));
    } catch (e) {
      return PRAYER_ALERT_SOUNDS[0];
    }
  }

  function setIosMasterAlertsEnabledStorage(enabled) {
    try {
      localStorage.setItem(IOS_ALERTS_ENABLED_KEY, enabled ? 'true' : 'false');
    } catch (e) {}
  }

  function setIosMasterAlertSoundStorage(soundFile) {
    var safe = normalizeAlertSoundFile(soundFile);
    try {
      localStorage.setItem(IOS_ALERT_SOUND_KEY, safe);
    } catch (e) {}
    return safe;
  }

  function normalizeAlertVakitKey(raw) {
    var k = String(raw || '').trim().toLowerCase();
    return PRAYER_ALERT_VAKIT_KEYS.indexOf(k) !== -1 ? k : null;
  }

  function normalizeAlertOffset(minutes) {
    var n = parseInt(minutes, 10);
    return PRAYER_ALERT_OFFSETS.indexOf(n) !== -1 ? n : 0;
  }

  function normalizeAlertSoundFile(raw) {
    var s = String(raw || '').trim();
    return PRAYER_ALERT_SOUNDS.indexOf(s) !== -1 ? s : PRAYER_ALERT_SOUNDS[0];
  }

  function loadPrayerSoundAlertsMap() {
    var out = {};
    for (var i = 0; i < PRAYER_ALERT_VAKIT_KEYS.length; i += 1) {
      out[PRAYER_ALERT_VAKIT_KEYS[i]] = { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0], vibrate: false };
    }
    try {
      var raw = localStorage.getItem(PRAYER_ALERT_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          for (var j = 0; j < PRAYER_ALERT_VAKIT_KEYS.length; j += 1) {
            var k = PRAYER_ALERT_VAKIT_KEYS[j];
            if (parsed[k] && typeof parsed[k] === 'object') {
              out[k] = {
                enabled: Boolean(parsed[k].enabled),
                offsetMinutes: normalizeAlertOffset(parsed[k].offsetMinutes),
                soundFile: normalizeAlertSoundFile(parsed[k].soundFile),
                vibrate: Boolean(parsed[k].vibrate)
              };
            }
          }
        }
      }
    } catch (e) {}
    return out;
  }

  function savePrayerSoundAlertsMap(map) {
    try {
      localStorage.setItem(PRAYER_ALERT_STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function resolveLocalizedVakitLabelForIos(vakitKey) {
    try {
      var i18n = (typeof window !== 'undefined' && window.NAMAZ_I18N) ? window.NAMAZ_I18N : null;
      var tr = (i18n && i18n.timeRows) ? i18n.timeRows : null;
      var raw = tr && tr[vakitKey] ? String(tr[vakitKey]) : '';
      if (raw) {
        return raw.replace(/\s*(?:\([^)]*\)|（[^）]*）)/g, '').trim() || raw;
      }
    } catch (e) {}
    var fallbacks = { imsak: 'İmsak', gunes: 'Güneş', ogle: 'Öğle', ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı' };
    return fallbacks[vakitKey] || vakitKey;
  }

  function syncIosPrayerSoundAlerts() {
    if (!getNativeIosHandler()) return;
    try {
      var masterEnabled = isIosMasterAlertsEnabled();
      var masterSound = getIosMasterAlertSound();
      var alerts = loadPrayerSoundAlertsMap();
      var anyVakitEnabled = false;
      for (var checkIdx = 0; checkIdx < PRAYER_ALERT_VAKIT_KEYS.length; checkIdx += 1) {
        if (alerts[PRAYER_ALERT_VAKIT_KEYS[checkIdx]] && alerts[PRAYER_ALERT_VAKIT_KEYS[checkIdx]].enabled) {
          anyVakitEnabled = true;
          break;
        }
      }
      if (!masterEnabled && !anyVakitEnabled) {
        postToIosNative({
          action: 'schedulePrayerSoundAlerts',
          items: []
        });
        return;
      }

      var store = loadStore();
      var loc = store.selectedLocation || DEFAULT_LOCATION;
      var effective = getEffectiveCalcMethod(store);
      var tz = loc.tz || 'Europe/Istanbul';
      var nowMs = Date.now();
      var todayIso = todayIsoInTimeZone(tz, nowMs);
      var locLabel = String(loc.district || loc.province || '').trim();
      var items = [];
      // Schedule up to 10 days (max 60 notifications, safely within iOS 64 pending notification limit)
      for (var dayOffset = 0; dayOffset < 10 && items.length < 60; dayOffset += 1) {
        var dateIso = dayOffset === 0 ? todayIso : shiftDateIso(todayIso, dayOffset);
        var times = calculateForDate(dateIso, Number(loc.lat), Number(loc.lng), tz, effective);
        var dayEntries = [
          { key: 'imsak', hm: times.imsak, ms: Number(times.imsakMillis) || 0 },
          { key: 'gunes', hm: times.gunes, ms: Number(times.gunesMillis) || 0 },
          { key: 'ogle', hm: times.ogle, ms: Number(times.ogleMillis) || 0 },
          { key: 'ikindi', hm: times.ikindi, ms: Number(times.ikindiMillis) || 0 },
          { key: 'aksam', hm: times.aksam, ms: Number(times.aksamMillis) || 0 },
          { key: 'yatsi', hm: times.yatsi, ms: Number(times.yatsiMillis) || 0 }
        ];
        for (var i = 0; i < dayEntries.length && items.length < 60; i += 1) {
          var entry = dayEntries[i];
          var cfg = alerts[entry.key];
          var shouldSchedule = anyVakitEnabled
            ? Boolean(cfg && cfg.enabled)
            : (masterEnabled && PRAYER_FARD_ALERT_KEYS.indexOf(entry.key) !== -1);
          if (!shouldSchedule) continue;
          var offsetMin = (cfg && typeof cfg.offsetMinutes === 'number') ? normalizeAlertOffset(cfg.offsetMinutes) : 0;
          var soundFile = (cfg && cfg.soundFile) ? normalizeAlertSoundFile(cfg.soundFile) : masterSound;
          var triggerMs = entry.ms - (offsetMin * 60000);
          if (triggerMs <= nowMs + 5000) continue;
          var vLabel = resolveLocalizedVakitLabelForIos(entry.key);
          var title = locLabel ? (vLabel + ' • ' + entry.hm + ' (' + locLabel + ')') : (vLabel + ' • ' + entry.hm);
          var body = offsetMin > 0
            ? (vLabel + ' · ' + entry.hm + ' (-' + offsetMin + ' min)')
            : (vLabel + ' · ' + entry.hm);
          items.push({
            id: 'namaz_alert_' + dateIso + '_' + entry.key,
            vakitKey: entry.key,
            dateIso: dateIso,
            vakitTime: entry.hm,
            offsetMinutes: offsetMin,
            triggerAtMillis: triggerMs,
            soundFile: soundFile,
            title: title,
            body: body
          });
        }
      }
      postToIosNative({
        action: 'schedulePrayerSoundAlerts',
        items: items
      });
    } catch (e) {}
  }

  window.__namazOnIosLocationResult = function (requestId, ok, lat, lng, errorCode) {
    var key = String(requestId || '');
    var entry = __iosLocationPending[key];
    if (!entry) return;
    delete __iosLocationPending[key];
    if (entry.timer) clearTimeout(entry.timer);
    entry.resolve({
      ok: Boolean(ok),
      lat: Number(lat),
      lng: Number(lng),
      error: String(errorCode || 'LOCATION_UNAVAILABLE')
    });
  };

  window.NamazAndroid = {
    __isWebBridge: true,
    isNativeIosApp: isNativeIosApp,
    getAppVersionCode: function () {
      return isNativeIosApp() ? getCurrentIosBuild() : CURRENT_APP_VERSION_CODE;
    },
    checkAppUpdateAsync: function (callbackId) {
      // Only run Firestore app_config/update check inside the native iOS WKWebView app.
      // Normal Safari / desktop web browsers skip completely without reading Firestore.
      if (!isNativeIosApp()) {
        resolveWebCallback(callbackId, {
          ok: true,
          platform: 'web',
          currentVersionCode: CURRENT_APP_VERSION_CODE,
          available: false,
          skipped: true
        });
        return;
      }

      var curBuild = getCurrentIosBuild();
      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, {
          ok: true,
          platform: 'ios',
          currentVersionCode: curBuild,
          available: false
        });
        return;
      }

      withTimeout(
        db.collection('app_config').doc('update').get({ source: 'server' })
          .then(function (doc) {
            if (!doc || !doc.exists) {
              return { ok: true, platform: 'ios', currentVersionCode: curBuild, available: false };
            }
            var d = doc.data() || {};
            var iosEnabled = d.iosEnabled === true;
            var iosForceUpdate = d.iosForceUpdate === true;
            var latestBuildRaw = Number(d.iosLatestBuild);
            var iosLatestBuild = (isFinite(latestBuildRaw) && latestBuildRaw > 0) ? Math.floor(latestBuildRaw) : 0;
            var title = typeof d.title === 'string' ? d.title.trim() : '';
            var message = typeof d.message === 'string' ? d.message.trim() : '';
            var rawIosStoreUrl = typeof d.iosStoreUrl === 'string' ? d.iosStoreUrl.trim() : '';
            var validIosStoreUrl = isAllowedIosStoreUrl(rawIosStoreUrl) ? rawIosStoreUrl : '';
            var available = Boolean(iosEnabled && curBuild > 0 && iosLatestBuild > curBuild && validIosStoreUrl);
            return {
              ok: true,
              platform: 'ios',
              currentVersionCode: curBuild,
              available: available,
              enabled: iosEnabled,
              latestVersionCode: iosLatestBuild,
              forceUpdate: iosForceUpdate,
              title: title,
              message: message,
              iosStoreUrl: validIosStoreUrl,
              storeUrl: validIosStoreUrl
            };
          }),
        4000,
        function () {
          return { ok: true, platform: 'ios', currentVersionCode: curBuild, available: false };
        }
      ).then(function (res) {
        resolveWebCallback(callbackId, res || { ok: true, platform: 'ios', currentVersionCode: curBuild, available: false });
      }).catch(function () {
        resolveWebCallback(callbackId, { ok: true, platform: 'ios', currentVersionCode: curBuild, available: false });
      });
    },
    openExternalUrl: function (urlRaw) {
      var url = String(urlRaw || '').trim();
      if (!url) return false;
      var lower = url.toLowerCase();
      var isIos = isIosPlatform();
      if (isIos && isGooglePlayUrl(url)) return false;
      var allowedScheme = lower.indexOf('https://') === 0 ||
        lower.indexOf('http://') === 0 ||
        lower.indexOf('itms-apps://') === 0 ||
        (!isIos && lower.indexOf('market://') === 0);
      if (!allowedScheme) {
        return false;
      }
      if (postToIosNative({ action: 'openExternalUrl', url: url })) {
        return true;
      }
      try {
        var opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (!opened) window.location.href = url;
        return true;
      } catch (e) {
        try { window.location.href = url; return true; } catch (_) { return false; }
      }
    },
    getPrayerSoundAlertsJson: function () {
      try {
        return JSON.stringify({
          ok: true,
          alerts: loadPrayerSoundAlertsMap()
        });
      } catch (e) {
        return JSON.stringify({ ok: false, error: 'ALERTS_READ_ERROR' });
      }
    },
    setPrayerSoundAlert: function (vakitKey, enabled, offsetMinutes, soundFile) {
      var key = normalizeAlertVakitKey(vakitKey);
      if (!key) return JSON.stringify({ ok: false, error: 'INVALID_VAKIT' });
      var map = loadPrayerSoundAlertsMap();
      var prevVibrate = Boolean(map[key] && map[key].vibrate);
      var cfg = {
        enabled: Boolean(enabled),
        offsetMinutes: normalizeAlertOffset(offsetMinutes),
        soundFile: normalizeAlertSoundFile(soundFile),
        vibrate: prevVibrate
      };
      map[key] = cfg;
      savePrayerSoundAlertsMap(map);
      if (getNativeIosHandler()) {
        var anyOn = false;
        for (var idx = 0; idx < PRAYER_ALERT_VAKIT_KEYS.length; idx += 1) {
          if (map[PRAYER_ALERT_VAKIT_KEYS[idx]] && map[PRAYER_ALERT_VAKIT_KEYS[idx]].enabled) {
            anyOn = true;
            break;
          }
        }
        setIosMasterAlertsEnabledStorage(anyOn);
        if (typeof window !== 'undefined' && typeof window.__namazOnPersistentNotifChanged === 'function') {
          try { window.__namazOnPersistentNotifChanged(anyOn); } catch (e) {}
        }
        syncIosPrayerSoundAlerts();
      }
      return JSON.stringify({ ok: true, vakitKey: key, config: cfg });
    },
    setPrayerAlertVibrate: function (vakitKey, vibrate) {
      var key = normalizeAlertVakitKey(vakitKey);
      if (!key) return JSON.stringify({ ok: false, error: 'INVALID_VAKIT' });
      var map = loadPrayerSoundAlertsMap();
      var cur = map[key] || { enabled: false, offsetMinutes: 0, soundFile: PRAYER_ALERT_SOUNDS[0], vibrate: false };
      cur.vibrate = Boolean(vibrate);
      map[key] = cur;
      savePrayerSoundAlertsMap(map);
      return JSON.stringify({ ok: true, vakitKey: key, config: cur });
    },
    setMasterAlertSound: function (soundFile) {
      var safeSound = setIosMasterAlertSoundStorage(soundFile);
      var map = loadPrayerSoundAlertsMap();
      for (var idx = 0; idx < PRAYER_ALERT_VAKIT_KEYS.length; idx += 1) {
        var k = PRAYER_ALERT_VAKIT_KEYS[idx];
        if (map[k]) map[k].soundFile = safeSound;
      }
      savePrayerSoundAlertsMap(map);
      if (getNativeIosHandler() && isIosMasterAlertsEnabled()) {
        syncIosPrayerSoundAlerts();
      }
      return safeSound;
    },
    previewPrayerAlertSound: function (soundFile) {
      var safeFile = normalizeAlertSoundFile(soundFile);
      return postToIosNative({ action: 'previewPrayerAlertSound', soundFile: safeFile });
    },
    stopPrayerAlertSoundPreview: function () {
      postToIosNative({ action: 'stopPrayerAlertSoundPreview' });
      return true;
    },
    getEzanSettingsJson: function () {
      var out = {};
      for (var i = 0; i < EZAN_VAKIT_KEYS.length; i += 1) {
        out[EZAN_VAKIT_KEYS[i]] = '';
      }
      try {
        var raw = localStorage.getItem(EZAN_STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            for (var j = 0; j < EZAN_VAKIT_KEYS.length; j += 1) {
              var k = EZAN_VAKIT_KEYS[j];
              var f = String(parsed[k] || '').trim();
              out[k] = EZAN_SOUND_FILES.indexOf(f) !== -1 ? f : '';
            }
          }
        }
      } catch (e) {}
      return JSON.stringify({ ok: true, selections: out });
    },
    setEzanForVakit: function (vakitKey, ezanFile) {
      var k = String(vakitKey || '').trim().toLowerCase();
      if (k === 'imsak') k = 'sabah';
      if (EZAN_VAKIT_KEYS.indexOf(k) === -1) return JSON.stringify({ ok: false, error: 'INVALID_VAKIT' });
      var f = String(ezanFile || '').trim();
      var safe = EZAN_SOUND_FILES.indexOf(f) !== -1 ? f : '';
      var cur = {};
      try {
        var existing = JSON.parse(window.NamazAndroid.getEzanSettingsJson());
        if (existing && existing.selections) cur = existing.selections;
      } catch (e) {}
      cur[k] = safe;
      try { localStorage.setItem(EZAN_STORAGE_KEY, JSON.stringify(cur)); } catch (e) {}
      return JSON.stringify({ ok: true, vakitKey: k, ezanFile: safe });
    },
    previewEzanSound: function (ezanFile) {
      var f = String(ezanFile || '').trim();
      if (EZAN_SOUND_FILES.indexOf(f) === -1) return false;
      return postToIosNative({ action: 'previewEzanSound', soundFile: f });
    },
    stopEzanSoundPreview: function () {
      postToIosNative({ action: 'stopEzanSoundPreview' });
      return true;
    },
    setPlaybackActive: function (active) {
      webPlaybackActive = Boolean(active);
      postToIosNative({ action: 'setPlaybackActive', active: webPlaybackActive });
      if (webPlaybackActive) {
        acquireScreenWakeLock();
      } else {
        releaseScreenWakeLock();
      }
    },
    logClientDiagnostic: function (level, tag, message) {
      try {
        var msg = String(message || '').slice(0, 500);
        if (!msg) return;
        var prefix = '[Namaz/' + String(tag || 'App').slice(0, 20) + ']';
        if (typeof console !== 'undefined') {
          if (level === 'error' && console.error) console.error(prefix, msg);
          else if ((level === 'warn' || level === 'warning') && console.warn) console.warn(prefix, msg);
          else if (console.info) console.info(prefix, msg);
        }
      } catch (e) {}
    },
    getPreferredLanguage: function () {
      return loadStore().preferredLanguage;
    },
    setPreferredLanguage: function (lang) {
      var store = loadStore();
      store.preferredLanguage = normalizeLangCode(lang);
      saveStore(store);
      return store.preferredLanguage;
    },
    getLocationsCatalogJson: function () {
      return JSON.stringify(getCatalog());
    },
    getCalcMethodsJson: function () {
      var store = loadStore();
      return JSON.stringify({
        ok: true,
        mode: store.calcMethodMode || 'AUTO',
        methods: CALC_METHODS.map(function (m) {
          return { id: m.id, labelTr: m.labelTr, labelEn: m.labelEn };
        })
      });
    },
    setCalcMethodMode: function (modeRaw) {
      var store = loadStore();
      var trimmed = String(modeRaw || '').trim().toUpperCase();
      store.calcMethodMode = trimmed === 'AUTO' ? 'AUTO' : methodFromId(trimmed).id;
      store.locationConfigured = true;
      saveStore(store);
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var todayIso = todayIsoInTimeZone(loc.tz);
      var times = calculateForDate(todayIso, loc.lat, loc.lng, loc.tz, effective);
      syncIosPrayerSoundAlerts();
      return JSON.stringify({
        ok: true,
        calcMethodMode: store.calcMethodMode,
        effectiveMethod: effective,
        location: loc,
        times: timesSummaryObj(times)
      });
    },
    isLocationConfigured: function () {
      return loadStore().locationConfigured === true;
    },
    getSelectedLocationJson: function () {
      var store = loadStore();
      var out = Object.assign({}, store.selectedLocation, {
        locationConfigured: store.locationConfigured === true
      });
      return JSON.stringify(out);
    },
    setSelectedLocation: function (countryCode, provinceName, districtName) {
      var store = loadStore();
      var countries = getCatalog().countries || [];
      for (var i = 0; i < countries.length; i += 1) {
        var cObj = countries[i];
        if (cObj.code && cObj.code.toUpperCase() === String(countryCode || '').toUpperCase()) {
          var countryCalc = cObj.calcMethod || resolveCalcMethodForCountry(cObj.code);
          var provinces = cObj.provinces || [];
          for (var j = 0; j < provinces.length; j += 1) {
            var pObj = provinces[j];
            if (pObj.name === provinceName) {
              var lat = pObj.lat;
              var lng = pObj.lng;
              var tz = pObj.tz;
              var matchedDistrict = districtName || '';
              var districts = pObj.districts || [];
              if (districts.length > 0) {
                var found = null;
                for (var k = 0; k < districts.length; k += 1) {
                  if (districts[k].name === districtName) { found = districts[k]; break; }
                }
                if (!found) found = districts[0];
                matchedDistrict = found.name;
                if (typeof found.lat === 'number') lat = found.lat;
                if (typeof found.lng === 'number') lng = found.lng;
                if (found.tz) tz = found.tz;
              }
              store.selectedLocation = {
                countryCode: cObj.code,
                countryNameTr: cObj.nameTr,
                countryNameEn: cObj.nameEn,
                province: provinceName,
                district: matchedDistrict,
                lat: lat,
                lng: lng,
                tz: tz,
                calcMethod: countryCalc,
                isCustom: false
              };
              store.locationConfigured = true;
              saveStore(store);
              var effective = getEffectiveCalcMethod(store);
              var todayIso = todayIsoInTimeZone(tz);
              var times = calculateForDate(todayIso, lat, lng, tz, effective);
              syncIosPrayerSoundAlerts();
              return JSON.stringify({
                ok: true,
                calcMethodMode: store.calcMethodMode,
                effectiveMethod: effective,
                location: store.selectedLocation,
                times: timesSummaryObj(times)
              });
            }
          }
        }
      }
      return JSON.stringify({ ok: false, error: 'LOCATION_NOT_FOUND' });
    },
    setCustomLocation: function (countryCode, countryNameTr, countryNameEn, province, district, lat, lng, tzRaw) {
      var store = loadStore();
      var cc = String(countryCode || 'XX').trim().toUpperCase() || 'XX';
      var resolvedTz = String(tzRaw || '').trim() || findNearestTimeZone(cc, lat, lng);
      var meta = findCountryMeta(cc);
      var countryCalc = (meta && meta.calcMethod) ? meta.calcMethod : resolveCalcMethodForCountry(cc);
      var prov = String(province || '').trim() || String(district || '').trim() || cc;
      var dist = String(district || '').trim() || prov || 'Merkez';
      store.selectedLocation = {
        countryCode: cc,
        countryNameTr: String(countryNameTr || '').trim() || (meta ? meta.nameTr : prov),
        countryNameEn: String(countryNameEn || '').trim() || (meta ? meta.nameEn : prov),
        province: prov,
        district: dist,
        lat: Number(lat),
        lng: Number(lng),
        tz: resolvedTz,
        calcMethod: countryCalc,
        isCustom: true
      };
      store.locationConfigured = true;
      saveStore(store);
      var effective = getEffectiveCalcMethod(store);
      var todayIso = todayIsoInTimeZone(resolvedTz);
      var times = calculateForDate(todayIso, Number(lat), Number(lng), resolvedTz, effective);
      syncIosPrayerSoundAlerts();
      return JSON.stringify({
        ok: true,
        calcMethodMode: store.calcMethodMode,
        effectiveMethod: effective,
        location: store.selectedLocation,
        times: timesSummaryObj(times)
      });
    },
    detectCurrentLocationAsync: function (callbackId) {
      function finish(payload) {
        if (callbackId) resolveWebCallback(callbackId, payload);
        return payload;
      }
      function haversineKm(lat1, lng1, lat2, lng2) {
        var toRad = function (deg) { return (deg * Math.PI) / 180; };
        var dLat = toRad(lat2 - lat1);
        var dLng = toRad(lng2 - lng1);
        var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
          Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
      }
      function findNearestInCatalog(lat, lng) {
        var countries = getCatalog().countries || [];
        var best = null;
        var bestDist = Infinity;
        for (var i = 0; i < countries.length; i += 1) {
          var cObj = countries[i];
          var cCalc = cObj.calcMethod || resolveCalcMethodForCountry(cObj.code);
          var provinces = cObj.provinces || [];
          for (var j = 0; j < provinces.length; j += 1) {
            var pObj = provinces[j];
            var districts = pObj.districts || [];
            if (districts.length > 0) {
              for (var k = 0; k < districts.length; k += 1) {
                var dObj = districts[k];
                var dLat = typeof dObj.lat === 'number' ? dObj.lat : pObj.lat;
                var dLng = typeof dObj.lng === 'number' ? dObj.lng : pObj.lng;
                if (typeof dLat !== 'number' || typeof dLng !== 'number') continue;
                var dist = haversineKm(lat, lng, dLat, dLng);
                if (dist < bestDist) {
                  bestDist = dist;
                  best = {
                    countryCode: cObj.code,
                    countryNameTr: cObj.nameTr,
                    countryNameEn: cObj.nameEn,
                    province: pObj.name,
                    district: dObj.name,
                    lat: dLat,
                    lng: dLng,
                    tz: dObj.tz || pObj.tz,
                    calcMethod: cCalc,
                    isCustom: false
                  };
                }
              }
            } else if (typeof pObj.lat === 'number' && typeof pObj.lng === 'number') {
              var pDist = haversineKm(lat, lng, pObj.lat, pObj.lng);
              if (pDist < bestDist) {
                bestDist = pDist;
                best = {
                  countryCode: cObj.code,
                  countryNameTr: cObj.nameTr,
                  countryNameEn: cObj.nameEn,
                  province: pObj.name,
                  district: pObj.name,
                  lat: pObj.lat,
                  lng: pObj.lng,
                  tz: pObj.tz,
                  calcMethod: cCalc,
                  isCustom: false
                };
              }
            }
          }
        }
        return best;
      }
      function applyDetectedCoordinates(lat, lng) {
        var best = (!isNaN(lat) && !isNaN(lng)) ? findNearestInCatalog(lat, lng) : null;
        if (!best) return { ok: false, error: 'LOCATION_UNAVAILABLE' };
        var store = loadStore();
        store.selectedLocation = best;
        store.locationConfigured = true;
        saveStore(store);
        var effective = getEffectiveCalcMethod(store);
        var todayIso = todayIsoInTimeZone(best.tz);
        var times = calculateForDate(todayIso, best.lat, best.lng, best.tz, effective);
        syncIosPrayerSoundAlerts();
        return {
          ok: true,
          calcMethodMode: store.calcMethodMode,
          effectiveMethod: effective,
          location: store.selectedLocation,
          times: timesSummaryObj(times)
        };
      }

      // Native iOS CoreLocation first (avoids WKWebView file:// double prompt / secure context errors)
      if (getNativeIosHandler()) {
        return new Promise(function (resolve) {
          var reqId = 'ios_loc_' + (__iosLocationSeq++);
          var timer = setTimeout(function () {
            if (__iosLocationPending[reqId]) {
              delete __iosLocationPending[reqId];
              resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
            }
          }, 15000);
          __iosLocationPending[reqId] = {
            timer: timer,
            resolve: function (nativeRes) {
              if (!nativeRes || !nativeRes.ok) {
                resolve(finish({ ok: false, error: (nativeRes && nativeRes.error) || 'LOCATION_UNAVAILABLE' }));
                return;
              }
              try {
                resolve(finish(applyDetectedCoordinates(nativeRes.lat, nativeRes.lng)));
              } catch (e) {
                resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
              }
            }
          };
          if (!postToIosNative({ action: 'detectCurrentLocation', requestId: reqId })) {
            clearTimeout(timer);
            delete __iosLocationPending[reqId];
            resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
          }
        });
      }

      // Web Geolocation fallback
      if (typeof navigator === 'undefined' || !navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== 'function') {
        return Promise.resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
      }
      return new Promise(function (resolve) {
        try {
          navigator.geolocation.getCurrentPosition(
            function (pos) {
              try {
                var lat = pos && pos.coords ? Number(pos.coords.latitude) : NaN;
                var lng = pos && pos.coords ? Number(pos.coords.longitude) : NaN;
                resolve(finish(applyDetectedCoordinates(lat, lng)));
              } catch (e) {
                resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
              }
            },
            function (err) {
              var code = err && typeof err.code === 'number' ? err.code : 2;
              var errKey = code === 1 ? 'PERMISSION_DENIED' : 'LOCATION_UNAVAILABLE';
              resolve(finish({ ok: false, error: errKey }));
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
          );
        } catch (e) {
          resolve(finish({ ok: false, error: 'LOCATION_UNAVAILABLE' }));
        }
      });
    },
    searchOfflineLocations: function (queryRaw) {
      var query = normalizeSearch(queryRaw);
      if (query.length < 2) return JSON.stringify({ ok: true, results: [] });

      var countries = getCatalog().countries || [];
      var exact = [];
      var prefix = [];
      var contains = [];
      var limit = 25;

      for (var i = 0; i < countries.length; i += 1) {
        var cObj = countries[i];
        var cTrNorm = normalizeSearch(cObj.nameTr);
        var cEnNorm = normalizeSearch(cObj.nameEn);
        var provinces = cObj.provinces || [];
        for (var j = 0; j < provinces.length; j += 1) {
          var pObj = provinces[j];
          var pNorm = normalizeSearch(pObj.name);
          var districts = pObj.districts || [];
          for (var k = 0; k < districts.length; k += 1) {
            var dObj = districts[k];
            var dNorm = normalizeSearch(dObj.name);
            var combo = pNorm + ' ' + dNorm + ' ' + cTrNorm + ' ' + cEnNorm;
            if (dNorm.indexOf(query) === -1 && pNorm.indexOf(query) === -1 && combo.indexOf(query) === -1) continue;
            var item = {
              countryCode: cObj.code,
              countryNameTr: cObj.nameTr,
              countryNameEn: cObj.nameEn,
              province: pObj.name,
              district: dObj.name,
              lat: typeof dObj.lat === 'number' ? dObj.lat : pObj.lat,
              lng: typeof dObj.lng === 'number' ? dObj.lng : pObj.lng,
              tz: dObj.tz || pObj.tz,
              isCustom: false
            };
            if (dNorm === query || pNorm === query) exact.push(item);
            else if (dNorm.indexOf(query) === 0 || pNorm.indexOf(query) === 0) prefix.push(item);
            else contains.push(item);
            if (exact.length + prefix.length >= limit * 2) break;
          }
          if (exact.length + prefix.length >= limit * 2) break;
        }
        if (exact.length >= limit) break;
      }

      var combined = exact.concat(prefix, contains).slice(0, limit);
      return JSON.stringify({ ok: true, results: combined });
    },
    searchOnlineLocationsAsync: function (queryRaw, langRaw, callbackId) {
      var q = String(queryRaw || '').trim();
      var lang = String(langRaw || 'tr').toLowerCase() === 'en' ? 'en' : 'tr';
      function finishSearch(payload) {
        if (callbackId) resolveWebCallback(callbackId, payload);
        return payload;
      }
      if (q.length < 2) return Promise.resolve(finishSearch({ ok: true, results: [] }));

      var url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=8&accept-language=' +
        encodeURIComponent(lang) + '&q=' + encodeURIComponent(q);

      return fetch(url, { headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP_' + r.status);
          return r.json();
        })
        .then(function (arr) {
          if (!Array.isArray(arr)) return finishSearch({ ok: true, results: [] });
          var tasks = arr.slice(0, 6).map(function (item) {
            var lat = parseFloat(item.lat);
            var lng = parseFloat(item.lon);
            if (isNaN(lat) || isNaN(lng)) return Promise.resolve(null);
            var addr = item.address || {};
            var cc = String(addr.country_code || '').toUpperCase();
            var meta = findCountryMeta(cc);
            var cNameTr = (meta && meta.nameTr) || addr.country || cc || 'Dünya';
            var cNameEn = (meta && meta.nameEn) || addr.country || cc || 'World';
            var province = addr.state || addr.province || addr.region || addr.city || addr.county || item.name || cNameEn;
            var district = addr.city_district || addr.town || addr.suburb || addr.village || addr.municipality || addr.city || item.name || province;

            var tzUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat.toFixed(4) +
              '&longitude=' + lng.toFixed(4) + '&timezone=auto&forecast_days=1';
            return fetch(tzUrl)
              .then(function (tr) { return tr.ok ? tr.json() : null; })
              .then(function (tzJson) {
                var tz = (tzJson && tzJson.timezone) ? tzJson.timezone : findNearestTimeZone(cc, lat, lng);
                return {
                  countryCode: cc || 'XX',
                  countryNameTr: cNameTr,
                  countryNameEn: cNameEn,
                  province: province,
                  district: district,
                  displayName: item.display_name || (district + ', ' + province),
                  lat: lat,
                  lng: lng,
                  tz: tz,
                  isCustom: true
                };
              })
              .catch(function () {
                return {
                  countryCode: cc || 'XX',
                  countryNameTr: cNameTr,
                  countryNameEn: cNameEn,
                  province: province,
                  district: district,
                  displayName: item.display_name || (district + ', ' + province),
                  lat: lat,
                  lng: lng,
                  tz: findNearestTimeZone(cc, lat, lng),
                  isCustom: true
                };
              });
          });
          return Promise.all(tasks).then(function (items) {
            return finishSearch({
              ok: true,
              results: items.filter(function (x) { return x !== null; })
            });
          });
        })
        .catch(function () {
          return finishSearch({ ok: false, error: 'ONLINE_SEARCH_FAILED' });
        });
    },
    getPrayerTimesForDate: function (dateIsoRaw) {
      var store = loadStore();
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var dateIso = (!dateIsoRaw || !String(dateIsoRaw).trim())
        ? todayIsoInTimeZone(loc.tz)
        : String(dateIsoRaw).trim();
      var times = calculateForDate(dateIso, loc.lat, loc.lng, loc.tz, effective);
      return JSON.stringify({
        ok: true,
        calcMethodMode: store.calcMethodMode,
        effectiveMethod: effective,
        location: loc,
        times: timesSummaryObj(times)
      });
    },
    createProfile: function (fullNameRaw, birthDateRaw) {
      var fullName = String(fullNameRaw || '').trim().replace(/\s+/g, ' ');
      var birthDate = String(birthDateRaw || '').trim();
      if (fullName.length < 2) {
        return JSON.stringify({ ok: false, error: 'INVALID_NAME' });
      }
      if (!isValidBirthDate(birthDate)) {
        return JSON.stringify({ ok: false, error: 'INVALID_BIRTHDATE' });
      }
      var store = loadStore();
      var profile = {
        code: generateUnique10DigitCode(store.profiles),
        fullName: fullName,
        birthDate: birthDate,
        createdAt: Date.now()
      };
      store.profiles.push(profile);
      saveStore(store);
      return JSON.stringify({ ok: true, profile: profile });
    },
    getProfile: function (codeRaw) {
      var code = String(codeRaw || '').trim();
      var store = loadStore();
      for (var i = 0; i < store.profiles.length; i += 1) {
        if (store.profiles[i].code === code) {
          return JSON.stringify({ ok: true, profile: store.profiles[i] });
        }
      }
      return JSON.stringify({ ok: false, error: 'CODE_NOT_FOUND' });
    },
    getProfilesJson: function () {
      var store = loadStore();
      var list = Array.isArray(store.profiles) ? store.profiles.map(function (p) {
        if (!p) return p;
        var code = String(p.code || '').trim();
        var fullName = (typeof p.fullName === 'string') ? p.fullName.trim() : '';
        return {
          code: code,
          fullName: fullName,
          birthDate: p.birthDate || '',
          createdAt: p.createdAt || 0,
          synced: p.synced !== false,
          displayLabel: fullName ? (code + ' - ' + fullName) : code
        };
      }) : [];
      return JSON.stringify({
        ok: true,
        profiles: list
      });
    },
    markPrayerStart: function (vakitKeyRaw) {
      try {
        var vakitKey = String(vakitKeyRaw || '').trim().toLowerCase();
        if (['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'].indexOf(vakitKey) === -1) return false;
        var store = loadStore();
        var loc = store.selectedLocation;
        var effective = getEffectiveCalcMethod(store);
        var nowMs = Date.now();
        var effDate = resolveEffectiveDateIfWithinFirst30(vakitKey, loc.lat, loc.lng, loc.tz, effective, nowMs);
        if (!effDate) return false;
        if (!store.first30Starts || typeof store.first30Starts !== 'object') {
          store.first30Starts = {};
        }
        var key = effDate + '_' + vakitKey;
        if (!store.first30Starts[key] || nowMs < store.first30Starts[key]) {
          store.first30Starts[key] = nowMs;
          var cutoff = nowMs - 7 * 24 * 60 * 60 * 1000;
          Object.keys(store.first30Starts).forEach(function (k) {
            if (Number(store.first30Starts[k]) < cutoff) delete store.first30Starts[k];
          });
          saveStore(store);
        }
        return true;
      } catch (e) {
        return false;
      }
    },
    getPrayerEligibilityJson: function (codeRaw) {
      var code = String(codeRaw || '').trim();
      var store = loadStore();
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var elig = getEligibilityForNow(loc.lat, loc.lng, loc.tz, effective, Date.now());
      var targetDateIso = elig.effectivePrayerDateIso || elig.todayIso;
      var activeVakitOnly = (targetDateIso !== elig.todayIso) ? elig.currentVakit : null;
      var loggedToday = [];
      if (/^\d{10}$/.test(code)) {
        for (var i = 0; i < store.records.length; i += 1) {
          var r = store.records[i];
          if (
            r.code === code &&
            r.prayerDate === targetDateIso &&
            (!activeVakitOnly || r.vakitKey === activeVakitOnly) &&
            loggedToday.indexOf(r.vakitKey) === -1
          ) {
            loggedToday.push(r.vakitKey);
          }
        }
      }
      var nowMs = Date.now();
      return JSON.stringify({
        ok: true,
        todayIso: elig.todayIso,
        effectiveDateIso: targetDateIso,
        timeZoneId: loc.tz,
        nowTimeHm: formatTimeHmInTimeZone(loc.tz, nowMs),
        nowMillis: nowMs,
        fajrCycleDateIso: computeFajrCycleDateIso(loc.lat, loc.lng, loc.tz, effective, nowMs),
        currentVakit: elig.currentVakit || '',
        previousQadaVakit: elig.previousQadaVakit || '',
        allowedVakits: elig.allowedVakits,
        loggedToday: loggedToday
      });
    },
    logPrayer: function (codeRaw, vakitKeyRaw, dateIsoRaw, timeHmRaw) {
      var code = String(codeRaw || '').trim();
      var vakitKey = String(vakitKeyRaw || '').trim().toLowerCase();
      var store = loadStore();
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var nowMs = Date.now();
      var dateIso = (!dateIsoRaw || !String(dateIsoRaw).trim())
        ? todayIsoInTimeZone(loc.tz, nowMs)
        : String(dateIsoRaw).trim();
      var timeHm = (!timeHmRaw || !String(timeHmRaw).trim())
        ? formatTimeHmInTimeZone(loc.tz, nowMs)
        : String(timeHmRaw).trim();

      if (!/^\d{10}$/.test(code)) return JSON.stringify({ ok: false, error: 'INVALID_CODE_FORMAT' });
      if (['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'].indexOf(vakitKey) === -1) {
        return JSON.stringify({ ok: false, error: 'INVALID_VAKIT' });
      }
      if (!isValidIsoDate(dateIso)) return JSON.stringify({ ok: false, error: 'INVALID_DATE' });
      if (!isValidTimeHm(timeHm)) return JSON.stringify({ ok: false, error: 'INVALID_TIME' });

      var hasProfile = store.profiles.some(function (p) { return p.code === code; });
      if (!hasProfile) return JSON.stringify({ ok: false, error: 'CODE_NOT_FOUND' });

      var evalNowMs = Date.now();
      var eligForStart = getEligibilityForNow(loc.lat, loc.lng, loc.tz, effective, evalNowMs);
      var startKey = (eligForStart.effectivePrayerDateIso || dateIso) + '_' + vakitKey;
      var startedAt = (store.first30Starts && typeof store.first30Starts[startKey] === 'number')
        ? store.first30Starts[startKey]
        : null;
      var validation = validateAndEvaluatePrayer(vakitKey, dateIso, timeHm, loc.lat, loc.lng, loc.tz, effective, evalNowMs, startedAt);
      if (!validation.ok) return JSON.stringify({ ok: false, error: validation.error });

      var evalRes = validation.eval;
      var effectiveDate = evalRes.effectivePrayerDateIso || dateIso;

      var duplicate = store.records.some(function (r) {
        return r.code === code && r.vakitKey === vakitKey && r.prayerDate === effectiveDate;
      });
      if (duplicate) return JSON.stringify({ ok: false, error: 'DUPLICATE_PRAYER' });

      var record = {
        id: effectiveDate + '_' + vakitKey,
        code: code,
        vakitKey: vakitKey,
        prayerDate: effectiveDate,
        prayerTime: timeHm,
        score: evalRes.score,
        statusKey: evalRes.statusKey,
        locationLabel: loc.province + ' / ' + loc.district,
        vakitStartTime: evalRes.vakitStartTime,
        vakitEndTime: evalRes.vakitEndTime,
        recordedAt: Date.now()
      };
      store.records.push(record);
      saveStore(store);

      var totalScore = store.records
        .filter(function (r) { return r.code === code; })
        .reduce(function (acc, r) { return acc + r.score; }, 0);

      return JSON.stringify({ ok: true, record: record, totalScore: totalScore });
    },
    getStudentReport: function (codeRaw) {
      var report = buildReport(codeRaw);
      if (!report) return JSON.stringify({ ok: false, error: 'CODE_NOT_FOUND' });
      return JSON.stringify({
        ok: true,
        profile: report.profile,
        records: report.records,
        totalScore: report.totalScore,
        totalCount: report.totalCount,
        vakitCounts: report.vakitCounts,
        vakitScores: report.vakitScores
      });
    },
    getPendingSyncCount: function () {
      return getPendingSyncCountInternal();
    },
    syncPendingDataAsync: function (langRaw, callbackId) {
      runSyncPending(langRaw).then(function (res) {
        resolveWebCallback(callbackId, res);
      }).catch(function () {
        resolveWebCallback(callbackId, {
          ok: true,
          syncedProfiles: 0,
          syncedRecords: 0,
          syncedDeletes: 0,
          remainingPending: getPendingSyncCountInternal(),
          online: isBrowserOnline()
        });
      });
    },
    deletePrayerRecord: function (codeRaw, recordIdRaw, prayerDateRaw, vakitKeyRaw) {
      var res = deleteLocalPrayerRecord(codeRaw, recordIdRaw, prayerDateRaw, vakitKeyRaw);
      if (!res.deleted) return JSON.stringify({ ok: false, error: 'RECORD_NOT_FOUND' });
      return JSON.stringify({
        ok: true,
        synced: !res.needsCloudDelete,
        totalScore: res.remainingTotalScore,
        pendingSyncCount: getPendingSyncCountInternal()
      });
    },
    deletePrayerRecordAsync: function (codeRaw, recordIdRaw, prayerDateRaw, vakitKeyRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }
      var res = deleteLocalPrayerRecord(code, recordIdRaw, prayerDateRaw, vakitKeyRaw);
      if (!res.deleted) {
        resolveWebCallback(callbackId, { ok: false, error: 'RECORD_NOT_FOUND' });
        return;
      }
      if (!res.needsCloudDelete) {
        resolveWebCallback(callbackId, {
          ok: true,
          synced: true,
          totalScore: res.remainingTotalScore,
          pendingSyncCount: getPendingSyncCountInternal()
        });
        return;
      }
      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        enqueuePendingDelete(code, res.recordId, res.prayerDate, res.vakitKey);
        resolveWebCallback(callbackId, {
          ok: true,
          synced: false,
          totalScore: res.remainingTotalScore,
          pendingSyncCount: getPendingSyncCountInternal()
        });
        return;
      }

      var completed = false;
      function finishDel(obj) {
        if (completed) return;
        completed = true;
        resolveWebCallback(callbackId, obj);
      }

      var timer = setTimeout(function () {
        enqueuePendingDelete(code, res.recordId, res.prayerDate, res.vakitKey);
        finishDel({
          ok: true,
          synced: false,
          totalScore: getLocalTotalScore(code),
          pendingSyncCount: getPendingSyncCountInternal()
        });
      }, 6000);

      executeCloudDelete(db, code, res.recordId)
        .then(function () {
          clearTimeout(timer);
          var wasLate = completed;
          finishDel({
            ok: true,
            synced: true,
            totalScore: getLocalTotalScore(code),
            pendingSyncCount: getPendingSyncCountInternal()
          });
          if (wasLate) {
            notifySyncCompletedListeners({
              syncedProfiles: 0,
              syncedRecords: 0,
              syncedDeletes: 1,
              remainingPending: getPendingSyncCountInternal(),
              online: isBrowserOnline()
            });
          }
        })
        .catch(function (err) {
          clearTimeout(timer);
          if (isTransientCloudError(err)) {
            enqueuePendingDelete(code, res.recordId, res.prayerDate, res.vakitKey);
            finishDel({
              ok: true,
              synced: false,
              totalScore: getLocalTotalScore(code),
              pendingSyncCount: getPendingSyncCountInternal()
            });
          } else {
            markPendingDeleteLocalOnly(code, res.recordId);
            var errCode = mapCloudErrorCode(err, 'CLOUD_ERROR');
            if (typeof console !== 'undefined' && console.warn) {
              console.warn('[NamazSync] Permanent delete error', code, res.recordId, errCode);
            }
            finishDel({
              ok: true,
              synced: false,
              localOnly: true,
              cloudError: errCode,
              totalScore: getLocalTotalScore(code),
              pendingSyncCount: getPendingSyncCountInternal()
            });
          }
        });
    },
    deleteCloudProfilePermanentlyAsync: function (codeRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }
      var localStore = loadStore();
      var localProfile = (Array.isArray(localStore.profiles) ? localStore.profiles : []).find(function (p) {
        return p && String(p.code || '').trim() === code;
      }) || null;
      if (!localProfile) {
        resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_PERMISSION_DENIED' });
        return;
      }
      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_UNAVAILABLE' });
        return;
      }

      var completed = false;
      function finishPerm(obj) {
        if (completed) return;
        completed = true;
        resolveWebCallback(callbackId, obj);
      }

      var timer = setTimeout(function () {
        finishPerm({ ok: false, error: 'CLOUD_TIMEOUT' });
      }, 15000);

      ensureAnonymousAuth().then(function (authUid) {
        var profileRef = db.collection('profiles').doc(code);
        return profileRef.get({ source: 'server' }).then(function (profileSnap) {
          if (completed) return;
          if (!profileSnap.exists) {
            purgeLocalProfileCompletely(code);
            return { deletedRecordsCount: 0, profileExistedInCloud: false };
          }
          var pData = profileSnap.data() || {};
          var existingOwner = (typeof pData.ownerUid === 'string') ? pData.ownerUid.trim() : '';
          var uid = (typeof authUid === 'string') ? authUid.trim() : '';
          var allowed = existingOwner
            ? Boolean(uid && existingOwner === uid)
            : Boolean(uid && localProfile.linkedFromCloud !== true);
          if (!allowed) {
            var permErr = new Error('CLOUD_PERMISSION_DENIED');
            permErr.code = 'permission-denied';
            throw permErr;
          }
          var ensureOwnerPromise = (!existingOwner && uid)
            ? profileRef.update({ ownerUid: uid })
            : Promise.resolve();
          return ensureOwnerPromise.then(function () {
            return profileRef.collection('records').get({ source: 'server' });
          }).then(function (recordsSnap) {
            if (completed) return;
            var docRefs = [];
            recordsSnap.forEach(function (d) { docRefs.push(d.ref); });
            // Delete all subcollection records BEFORE deleting parent profiles/{code}
            return deleteRecordDocsInBatches(db, docRefs, 0).then(function () {
              return profileRef.delete();
            }).then(function () {
              purgeLocalProfileCompletely(code);
              return { deletedRecordsCount: docRefs.length, profileExistedInCloud: true };
            });
          });
        });
      }).then(function (out) {
        clearTimeout(timer);
        if (!out) return;
        var st = loadStore();
        finishPerm({
          ok: true,
          deletedRecordsCount: out.deletedRecordsCount,
          profileExistedInCloud: out.profileExistedInCloud,
          remainingProfilesCount: Array.isArray(st.profiles) ? st.profiles.length : 0,
          pendingSyncCount: getPendingSyncCountInternal()
        });
        notifySyncCompletedListeners({
          syncedProfiles: 0,
          syncedRecords: 0,
          syncedDeletes: out.deletedRecordsCount,
          remainingPending: getPendingSyncCountInternal(),
          online: isBrowserOnline()
        });
      }).catch(function (err) {
        clearTimeout(timer);
        if (typeof console !== 'undefined' && console.error) {
          console.error('[NamazCloudDelete] Firestore error:', err && err.code, err && err.message, err);
        }
        finishPerm({
          ok: false,
          error: mapCloudErrorCode(err, 'CLOUD_ERROR'),
          firebaseCode: err && err.code ? String(err.code) : '',
          firebaseMessage: err && err.message ? String(err.message) : ''
        });
      });
    },
    deleteUserProfile: function (codeRaw) {
      var res = deleteLocalUserProfile(codeRaw);
      if (!res.deleted) return JSON.stringify({ ok: false, error: 'CODE_NOT_FOUND' });
      return JSON.stringify({
        ok: true,
        localOnly: true,
        synced: true,
        pendingSyncCount: getPendingSyncCountInternal()
      });
    },
    deleteUserProfileAsync: function (codeRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }
      var res = deleteLocalUserProfile(code);
      if (!res.deleted) {
        resolveWebCallback(callbackId, { ok: false, error: 'CODE_NOT_FOUND' });
        return;
      }
      resolveWebCallback(callbackId, {
        ok: true,
        localOnly: true,
        synced: true,
        pendingSyncCount: getPendingSyncCountInternal()
      });
    },
    createProfileAsync: function (fullNameRaw, birthDateRaw, callbackId) {
      var fullName = String(fullNameRaw || '').trim().replace(/\s+/g, ' ').slice(0, 80);
      var birthDate = String(birthDateRaw || '').trim();
      if (fullName.length < 2) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_NAME' });
        return;
      }
      if (!isValidBirthDate(birthDate)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_BIRTHDATE' });
        return;
      }

      var store = loadStore();
      var candidateCode = generateUnique10DigitCode(store.profiles);
      var localProfile = {
        code: candidateCode,
        fullName: fullName,
        birthDate: birthDate,
        createdAt: Date.now(),
        synced: false
      };
      saveLocalProfile(localProfile);

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, {
          ok: true,
          profile: localProfile,
          synced: false,
          pendingSyncCount: getPendingSyncCountInternal()
        });
        return;
      }

      var triedMap = {};
      triedMap[candidateCode] = true;
      var completed = false;
      function finishProfile(obj) {
        if (completed) return;
        completed = true;
        resolveWebCallback(callbackId, obj);
      }

      var timer = setTimeout(function () {
        finishProfile({
          ok: true,
          profile: findLocalProfile(localProfile.code) || localProfile,
          synced: false,
          pendingSyncCount: getPendingSyncCountInternal()
        });
      }, 6000);

      uploadOrRemapProfile(db, localProfile, triedMap, 0)
        .then(function (syncedProfile) {
          clearTimeout(timer);
          var wasLate = completed;
          finishProfile({
            ok: true,
            profile: syncedProfile,
            synced: true,
            pendingSyncCount: getPendingSyncCountInternal()
          });
          if (wasLate) {
            notifySyncCompletedListeners({
              syncedProfiles: 1,
              syncedRecords: 0,
              remainingPending: getPendingSyncCountInternal(),
              online: isBrowserOnline()
            });
          }
        })
        .catch(function (err) {
          clearTimeout(timer);
          if (isTransientCloudError(err)) {
            finishProfile({
              ok: true,
              profile: findLocalProfile(localProfile.code) || localProfile,
              synced: false,
              pendingSyncCount: getPendingSyncCountInternal()
            });
          } else {
            finishProfile({ ok: false, error: mapCloudErrorCode(err, 'PROFILE_CREATE_ERROR') });
          }
        });
    },
    getPrayerEligibilityAsync: function (codeRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      var store = loadStore();
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var elig = getEligibilityForNow(loc.lat, loc.lng, loc.tz, effective, Date.now());
      var targetDateIso = elig.effectivePrayerDateIso || elig.todayIso;
      var activeVakitOnly = (targetDateIso !== elig.todayIso) ? elig.currentVakit : null;

      function mergeLogged(cloudLogged) {
        var deletedToday = {};
        var pendingDeletes = (Array.isArray(store.pendingDeletes) ? store.pendingDeletes : [])
          .concat(Array.isArray(store.locallyDeletedRecords) ? store.locallyDeletedRecords : []);
        for (var d = 0; d < pendingDeletes.length; d += 1) {
          if (pendingDeletes[d].code === code && pendingDeletes[d].prayerDate === targetDateIso && pendingDeletes[d].vakitKey) {
            deletedToday[pendingDeletes[d].vakitKey] = true;
          }
        }
        var arr = [];
        for (var i = 0; i < store.records.length; i += 1) {
          var r = store.records[i];
          if (
            r.code === code &&
            r.prayerDate === targetDateIso &&
            (!activeVakitOnly || r.vakitKey === activeVakitOnly) &&
            !deletedToday[r.vakitKey] &&
            arr.indexOf(r.vakitKey) === -1
          ) {
            arr.push(r.vakitKey);
          }
        }
        if (Array.isArray(cloudLogged)) {
          for (var j = 0; j < cloudLogged.length; j += 1) {
            if (
              (!activeVakitOnly || cloudLogged[j] === activeVakitOnly) &&
              !deletedToday[cloudLogged[j]] &&
              arr.indexOf(cloudLogged[j]) === -1
            ) {
              arr.push(cloudLogged[j]);
            }
          }
        }
        return arr;
      }

      var eligNowMs = Date.now();
      var eligMeta = {
        timeZoneId: loc.tz,
        nowTimeHm: formatTimeHmInTimeZone(loc.tz, eligNowMs),
        nowMillis: eligNowMs,
        fajrCycleDateIso: computeFajrCycleDateIso(loc.lat, loc.lng, loc.tz, effective, eligNowMs)
      };

      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, Object.assign({
          ok: true,
          todayIso: elig.todayIso,
          effectiveDateIso: targetDateIso,
          currentVakit: elig.currentVakit || '',
          previousQadaVakit: elig.previousQadaVakit || '',
          allowedVakits: elig.allowedVakits,
          loggedToday: []
        }, eligMeta));
        return;
      }

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, Object.assign({
          ok: true,
          todayIso: elig.todayIso,
          effectiveDateIso: targetDateIso,
          currentVakit: elig.currentVakit || '',
          previousQadaVakit: elig.previousQadaVakit || '',
          allowedVakits: elig.allowedVakits,
          loggedToday: mergeLogged(null)
        }, eligMeta));
        return;
      }

      withTimeout(
        db.collection('profiles').doc(code).collection('records')
          .where('prayerDate', '==', targetDateIso)
          .get({ source: 'server' })
          .then(function (snap) {
            var cloudLogged = [];
            snap.forEach(function (doc) {
              var vk = doc.data() && doc.data().vakitKey;
              if (vk && cloudLogged.indexOf(vk) === -1) cloudLogged.push(vk);
            });
            return cloudLogged;
          }),
        4000,
        function () { return null; }
      ).then(function (cloudLogged) {
        resolveWebCallback(callbackId, Object.assign({
          ok: true,
          todayIso: elig.todayIso,
          effectiveDateIso: targetDateIso,
          currentVakit: elig.currentVakit || '',
          previousQadaVakit: elig.previousQadaVakit || '',
          allowedVakits: elig.allowedVakits,
          loggedToday: mergeLogged(cloudLogged)
        }, eligMeta));
      }).catch(function () {
        resolveWebCallback(callbackId, Object.assign({
          ok: true,
          todayIso: elig.todayIso,
          effectiveDateIso: targetDateIso,
          currentVakit: elig.currentVakit || '',
          previousQadaVakit: elig.previousQadaVakit || '',
          allowedVakits: elig.allowedVakits,
          loggedToday: mergeLogged(null)
        }, eligMeta));
      });
    },
    logPrayerAsync: function (codeRaw, vakitKeyRaw, dateIsoRaw, timeHmRaw, langRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      var vakitKey = String(vakitKeyRaw || '').trim().toLowerCase();
      var store = loadStore();
      var loc = store.selectedLocation;
      var effective = getEffectiveCalcMethod(store);
      var nowMs = Date.now();
      var dateIso = (!dateIsoRaw || !String(dateIsoRaw).trim())
        ? todayIsoInTimeZone(loc.tz, nowMs)
        : String(dateIsoRaw).trim();
      var timeHm = (!timeHmRaw || !String(timeHmRaw).trim())
        ? formatTimeHmInTimeZone(loc.tz, nowMs)
        : String(timeHmRaw).trim();
      var isEn = String(langRaw || '').toLowerCase() === 'en';

      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }
      if (['sabah', 'ogle', 'ikindi', 'aksam', 'yatsi'].indexOf(vakitKey) === -1) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_VAKIT' });
        return;
      }
      if (!isValidIsoDate(dateIso)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_DATE' });
        return;
      }
      if (!isValidTimeHm(timeHm)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_TIME' });
        return;
      }

      var evalNowMs = Date.now();
      var eligForStart = getEligibilityForNow(loc.lat, loc.lng, loc.tz, effective, evalNowMs);
      var startKey = (eligForStart.effectivePrayerDateIso || dateIso) + '_' + vakitKey;
      var startedAt = (store.first30Starts && typeof store.first30Starts[startKey] === 'number')
        ? store.first30Starts[startKey]
        : null;
      var validation = validateAndEvaluatePrayer(vakitKey, dateIso, timeHm, loc.lat, loc.lng, loc.tz, effective, evalNowMs, startedAt);
      if (!validation.ok) {
        resolveWebCallback(callbackId, { ok: false, error: validation.error });
        return;
      }

      var evalRes = validation.eval;
      var effectiveDate = evalRes.effectivePrayerDateIso || dateIso;

      if (hasLocalPrayerRecord(code, effectiveDate, vakitKey)) {
        resolveWebCallback(callbackId, { ok: false, error: 'DUPLICATE_PRAYER' });
        return;
      }

      var db = getCloudDb();
      var localProfile = findLocalProfile(code);
      if (!localProfile && (!isBrowserOnline() || !db)) {
        resolveWebCallback(callbackId, { ok: false, error: 'CODE_NOT_FOUND' });
        return;
      }

      var recordDocId = effectiveDate + '_' + vakitKey;
      var locationLabel = ((loc.province || '') + ' / ' + (loc.district || '')).trim().slice(0, 120) || '-';
      var localRecord = {
        id: recordDocId,
        code: code,
        vakitKey: vakitKey,
        prayerDate: effectiveDate,
        prayerTime: timeHm,
        score: evalRes.score,
        statusKey: evalRes.statusKey,
        locationLabel: locationLabel,
        vakitStartTime: evalRes.vakitStartTime,
        vakitEndTime: evalRes.vakitEndTime,
        recordedAt: Date.now(),
        synced: false
      };

      if (localProfile) {
        saveLocalPrayerRecord(localRecord);
      }

      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, {
          ok: true,
          record: localRecord,
          totalScore: getLocalTotalScore(code),
          synced: false,
          pendingSyncCount: getPendingSyncCountInternal()
        });
        return;
      }

      var completed = false;
      function finishLog(obj) {
        if (completed) return;
        completed = true;
        resolveWebCallback(callbackId, obj);
      }

      var timer = setTimeout(function () {
        if (localProfile) {
          finishLog({
            ok: true,
            record: localRecord,
            totalScore: getLocalTotalScore(code),
            synced: false,
            pendingSyncCount: getPendingSyncCountInternal()
          });
        } else {
          finishLog({ ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
      }, 6000);

      var prepareProfilePromise = (localProfile && localProfile.synced === false)
        ? (function () {
            var tried = {};
            tried[localProfile.code] = true;
            return uploadOrRemapProfile(db, localProfile, tried, 0).then(function (sp) {
              return Object.assign({}, localRecord, { code: sp.code });
            });
          })()
        : Promise.resolve(localRecord);

      prepareProfilePromise
        .then(function (targetRec) {
          return uploadRecordTransaction(db, targetRec, isEn, false);
        })
        .then(function (savedRec) {
          clearTimeout(timer);
          var wasLate = completed;
          return db.collection('profiles').doc(savedRec.code).collection('records').get({ source: 'server' })
            .then(function (snap) {
              var cloudTotal = 0;
              snap.forEach(function (d) {
                var s = d.data() && typeof d.data().score === 'number' ? d.data().score : 0;
                cloudTotal += s;
              });
              var total = Math.max(cloudTotal, getLocalTotalScore(savedRec.code));
              finishLog({
                ok: true,
                record: savedRec,
                totalScore: total,
                synced: true,
                pendingSyncCount: getPendingSyncCountInternal()
              });
              if (wasLate) {
                notifySyncCompletedListeners({
                  syncedProfiles: 0,
                  syncedRecords: 1,
                  remainingPending: getPendingSyncCountInternal(),
                  online: isBrowserOnline()
                });
              }
            })
            .catch(function () {
              finishLog({
                ok: true,
                record: savedRec,
                totalScore: getLocalTotalScore(savedRec.code),
                synced: true,
                pendingSyncCount: getPendingSyncCountInternal()
              });
            });
        })
        .catch(function (err) {
          clearTimeout(timer);
          if (localProfile && isTransientCloudError(err)) {
            finishLog({
              ok: true,
              record: localRecord,
              totalScore: getLocalTotalScore(code),
              synced: false,
              pendingSyncCount: getPendingSyncCountInternal()
            });
          } else {
            finishLog({ ok: false, error: mapCloudErrorCode(err, 'LOG_PRAYER_ERROR') });
          }
        });
    },
    getStudentReportAsync: function (codeRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        var localRep = buildReport(code);
        if (localRep) {
          resolveWebCallback(callbackId, Object.assign({
            ok: true,
            pendingSyncCount: getPendingSyncCountInternal(),
            online: isBrowserOnline()
          }, localRep));
        } else {
          resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
        return;
      }

      runSyncPending(loadStore().preferredLanguage)
        .then(function () { return fetchCloudReportOnce(db, code); })
        .then(function (report) {
          resolveWebCallback(callbackId, Object.assign({
            ok: true,
            pendingSyncCount: getPendingSyncCountInternal(),
            online: isBrowserOnline()
          }, report));
        })
        .catch(function (err) {
          resolveWebCallback(callbackId, { ok: false, error: mapCloudErrorCode(err, 'CLOUD_UNAVAILABLE') });
        });
    },
    linkExistingProfileAsync: function (codeRaw, callbackId) {
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }
      var existingLocal = findLocalProfile(code);
      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        if (existingLocal) {
          var localRep = buildReport(code);
          resolveWebCallback(callbackId, {
            ok: true,
            profile: existingLocal,
            recordCount: localRep ? localRep.records.length : 0,
            totalScore: localRep ? localRep.totalScore : 0,
            alreadyLinked: true
          });
        } else {
          resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
        return;
      }
      fetchCloudReportOnce(db, code)
        .then(function (report) {
          var linkRes = linkExistingLocalProfile(report.profile, report.records);
          var mergedRep = buildReport(code);
          resolveWebCallback(callbackId, {
            ok: true,
            profile: report.profile,
            recordCount: mergedRep ? mergedRep.records.length : report.records.length,
            totalScore: mergedRep ? mergedRep.totalScore : report.totalScore,
            alreadyLinked: !!existingLocal || linkRes.alreadyLinked
          });
        })
        .catch(function (err) {
          resolveWebCallback(callbackId, { ok: false, error: mapCloudErrorCode(err, 'CODE_NOT_FOUND') });
        });
    },
    submitFeedbackAsync: function (messageRaw, langRaw, sourceRaw, userCodeRaw, callbackId) {
      var msg = String(messageRaw || '').trim();
      if (!msg) {
        resolveWebCallback(callbackId, { ok: false, error: 'EMPTY_MESSAGE' });
        return;
      }
      if (msg.length > 2000) msg = msg.slice(0, 2000);

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_UNAVAILABLE' });
        return;
      }

      var store = loadStore();
      var lang = String(langRaw || store.preferredLanguage || 'tr').trim().toLowerCase().slice(0, 12) || 'tr';
      var source = String(sourceRaw || 'settings_view').trim().slice(0, 60) || 'settings_view';
      var explicitCode = String(userCodeRaw || '').trim();
      var userCode = /^\d{10}$/.test(explicitCode)
        ? explicitCode
        : ((store.profiles && store.profiles[0] && /^\d{10}$/.test(store.profiles[0].code)) ? store.profiles[0].code : '');
      var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? String(navigator.userAgent) : '';
      var platform = /iphone|ipad|ipod/i.test(ua) ? 'ios' : 'web';
      var deviceInfo = ua.trim().slice(0, 160);

      var createdAtVal = (window.firebase && window.firebase.firestore && window.firebase.firestore.FieldValue && window.firebase.firestore.FieldValue.serverTimestamp)
        ? window.firebase.firestore.FieldValue.serverTimestamp()
        : new Date();

      var payload = {
        message: msg,
        lang: lang,
        source: source,
        platform: platform,
        userCode: userCode,
        deviceInfo: deviceInfo,
        clientTimestamp: Date.now(),
        createdAt: createdAtVal
      };

      var feedbackTimeoutMs = 12000;
      withTimeout(
        db.collection('feedback').add(payload),
        feedbackTimeoutMs,
        function () { return { __timeout: true }; }
      )
        .then(function (docRef) {
          if (docRef && docRef.__timeout) {
            resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_TIMEOUT' });
            return;
          }
          resolveWebCallback(callbackId, { ok: true, id: docRef && docRef.id ? docRef.id : '' });
        })
        .catch(function (err) {
          resolveWebCallback(callbackId, { ok: false, error: mapCloudErrorCode(err, 'CLOUD_UNAVAILABLE') });
        });
    },
    exportStudentPdfAsync: function (codeRaw, langRaw, callbackId) {
      var self = this;
      var code = String(codeRaw || '').trim();
      if (!/^\d{10}$/.test(code)) {
        resolveWebCallback(callbackId, { ok: false, error: 'INVALID_CODE_FORMAT' });
        return;
      }

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        var localRep = buildReport(code);
        if (localRep) {
          resolveWebCallback(callbackId, self._printReportObj(localRep, langRaw));
        } else {
          resolveWebCallback(callbackId, { ok: false, error: 'CLOUD_UNAVAILABLE' });
        }
        return;
      }

      runSyncPending(langRaw)
        .then(function () { return fetchCloudReportOnce(db, code); })
        .then(function (report) {
          resolveWebCallback(callbackId, self._printReportObj(report, langRaw));
        })
        .catch(function (err) {
          resolveWebCallback(callbackId, { ok: false, error: mapCloudErrorCode(err, 'CLOUD_UNAVAILABLE') });
        });
    },
    exportStudentPdf: function (codeRaw, langRaw) {
      var report = buildReport(codeRaw);
      if (!report) return JSON.stringify({ ok: false, error: 'CODE_NOT_FOUND' });
      return JSON.stringify(this._printReportObj(report, langRaw));
    },
    _parseBatchCodes: function (rawText) {
      var MAX_BATCH = 50;
      var tokens = String(rawText || '').split(/[,;\s]+/);
      var valid = [];
      var invalid = [];
      var seenValid = {};
      var seenInvalid = {};
      for (var i = 0; i < tokens.length; i += 1) {
        var t = String(tokens[i] || '').trim();
        if (!t) continue;
        if (/^\d{10}$/.test(t)) {
          if (!seenValid[t]) {
            seenValid[t] = true;
            valid.push(t);
          }
        } else if (!seenInvalid[t]) {
          seenInvalid[t] = true;
          invalid.push(t);
        }
      }
      return { validCodes: valid, invalidCodes: invalid, maxBatch: MAX_BATCH };
    },
    exportBatchStudentPdfAsync: function (codesCsvRaw, langRaw, callbackId) {
      var self = this;
      var parsed = self._parseBatchCodes(codesCsvRaw);
      if (!parsed.validCodes.length) {
        resolveWebCallback(callbackId, {
          ok: false,
          error: 'NO_VALID_CODES',
          invalidCodes: parsed.invalidCodes
        });
        return;
      }
      if (parsed.validCodes.length > parsed.maxBatch) {
        resolveWebCallback(callbackId, {
          ok: false,
          error: 'BATCH_LIMIT_EXCEEDED',
          maxBatch: parsed.maxBatch
        });
        return;
      }

      var db = getCloudDb();
      if (!isBrowserOnline() || !db) {
        var offlineReports = [];
        var offlineNotFound = [];
        for (var oi = 0; oi < parsed.validCodes.length; oi += 1) {
          var oc = parsed.validCodes[oi];
          var lrep = buildReport(oc);
          if (lrep) offlineReports.push(lrep);
          else offlineNotFound.push(oc);
        }
        if (!offlineReports.length) {
          resolveWebCallback(callbackId, {
            ok: false,
            error: 'CLOUD_UNAVAILABLE',
            invalidCodes: parsed.invalidCodes,
            notFoundCodes: offlineNotFound,
            failedCodes: []
          });
          return;
        }
        var offPrint = self._printBatchReportsObj(offlineReports, langRaw);
        resolveWebCallback(callbackId, Object.assign({}, offPrint, {
          foundCount: offlineReports.length,
          invalidCodes: parsed.invalidCodes,
          notFoundCodes: offlineNotFound,
          failedCodes: []
        }));
        return;
      }

      var foundReports = [];
      var notFoundCodes = [];
      var failedCodes = [];

      var runSequential = function (idx) {
        if (idx >= parsed.validCodes.length) {
          if (!foundReports.length) {
            resolveWebCallback(callbackId, {
              ok: false,
              error: (failedCodes.length && !notFoundCodes.length) ? 'CLOUD_UNAVAILABLE' : 'NO_REPORTS_FOUND',
              invalidCodes: parsed.invalidCodes,
              notFoundCodes: notFoundCodes,
              failedCodes: failedCodes
            });
            return;
          }
          var printRes = self._printBatchReportsObj(foundReports, langRaw);
          resolveWebCallback(callbackId, Object.assign({}, printRes, {
            foundCount: foundReports.length,
            invalidCodes: parsed.invalidCodes,
            notFoundCodes: notFoundCodes,
            failedCodes: failedCodes
          }));
          return;
        }
        var code = parsed.validCodes[idx];
        fetchCloudReportOnce(db, code)
          .then(function (rep) {
            if (rep) foundReports.push(rep);
            else notFoundCodes.push(code);
            runSequential(idx + 1);
          })
          .catch(function (err) {
            var mapped = mapCloudErrorCode(err, 'CLOUD_UNAVAILABLE');
            if (mapped === 'CODE_NOT_FOUND') {
              notFoundCodes.push(code);
            } else {
              var localFallback = buildReport(code);
              if (localFallback) foundReports.push(localFallback);
              else failedCodes.push(code);
            }
            runSequential(idx + 1);
          });
      };

      Promise.resolve(runSyncPending(langRaw))
        .catch(function () {})
        .then(function () { runSequential(0); });
    },
    exportBatchStudentPdf: function (codesCsvRaw, langRaw) {
      var parsed = this._parseBatchCodes(codesCsvRaw);
      if (!parsed.validCodes.length) {
        return JSON.stringify({ ok: false, error: 'NO_VALID_CODES', invalidCodes: parsed.invalidCodes });
      }
      if (parsed.validCodes.length > parsed.maxBatch) {
        return JSON.stringify({ ok: false, error: 'BATCH_LIMIT_EXCEEDED', maxBatch: parsed.maxBatch });
      }
      var reports = [];
      var notFound = [];
      for (var i = 0; i < parsed.validCodes.length; i += 1) {
        var rep = buildReport(parsed.validCodes[i]);
        if (rep) reports.push(rep);
        else notFound.push(parsed.validCodes[i]);
      }
      if (!reports.length) {
        return JSON.stringify({ ok: false, error: 'NO_REPORTS_FOUND', invalidCodes: parsed.invalidCodes, notFoundCodes: notFound });
      }
      var res = this._printBatchReportsObj(reports, langRaw);
      return JSON.stringify(Object.assign({}, res, {
        foundCount: reports.length,
        invalidCodes: parsed.invalidCodes,
        notFoundCodes: notFound
      }));
    },
    _printReportObj: function (report, langRaw) {
      return this._printBatchReportsObj([report], langRaw);
    },
    _printBatchReportsObj: function (reportsList, langRaw) {
      var reports = Array.isArray(reportsList) ? reportsList.filter(Boolean) : [];
      if (!reports.length) return { ok: false, error: 'NO_REPORTS_FOUND' };
      var normalizePdfLang = function (raw) {
        var s = String(raw || '').trim().toLowerCase();
        if (!s) {
          try { s = String(loadStore().preferredLanguage || '').trim().toLowerCase(); } catch (e) {}
        }
        if (!s && typeof document !== 'undefined' && document.documentElement) {
          s = String(document.documentElement.lang || '').trim().toLowerCase();
        }
        var base = s.split('-')[0].split('_')[0];
        var aliasMap = {
          tr: 'tr', tur: 'tr',
          en: 'en', eng: 'en',
          ru: 'ru', rus: 'ru',
          ar: 'ar', ara: 'ar',
          de: 'de', deu: 'de', ger: 'de',
          fr: 'fr', fra: 'fr', fre: 'fr',
          es: 'es', spa: 'es',
          pt: 'pt', por: 'pt',
          zh: 'zh', zho: 'zh', chi: 'zh',
          ku: 'ku', kur: 'ku', kmr: 'ku',
          hi: 'hi', hin: 'hi',
          ur: 'ur', urd: 'ur',
          bn: 'bn', ben: 'bn',
          id: 'id', ind: 'id', 'in': 'id',
          ko: 'ko', kor: 'ko',
          sq: 'sq', sqi: 'sq', alb: 'sq',
          az: 'az', aze: 'az',
          bg: 'bg', bul: 'bg',
          fa: 'fa', fas: 'fa', per: 'fa',
          fil: 'fil', tl: 'fil', tgl: 'fil',
          hr: 'hr', hrv: 'hr',
          he: 'he', heb: 'he', iw: 'he',
          it: 'it', ita: 'it',
          ja: 'ja', jpn: 'ja',
          ky: 'ky', kir: 'ky',
          ms: 'ms', msa: 'ms', may: 'ms',
          uz: 'uz', uzb: 'uz',
          ps: 'ps', pus: 'ps',
          sw: 'sw', swa: 'sw',
          el: 'el', ell: 'el', gre: 'el'
        };
        return aliasMap[base] || 'tr';
      };

      var PDF_I18N = {
        tr: {
          localeTag: 'tr-TR', isRtl: false,
          appTitle: 'Namaz Becerisi - Namaz Takip Raporu',
          generatedPrefix: 'Oluşturulma Tarihi: ',
          labelName: 'Ad Soyad: ', labelBirth: 'Doğum Tarihi: ', labelCode: '10 Haneli Kod: ',
          labelCount: 'Kayıtlı Namaz: ', labelTotal: 'Toplam Puan: ',
          colDate: 'Tarih', colPrayer: 'Namaz', colTime: 'Saat', colLocation: 'Konum', colStatus: 'Durum', colScore: 'Puan',
          emptyRecords: 'Henüz namaz kaydı bulunmuyor.',
          totalLeft: function (n) { return 'TOPLAM PUAN (' + n + ' Namaz)'; },
          totalRight: function (s) { return s + ' Puan'; },
          printOpenedMsg: 'Yazdırma / PDF olarak kaydetme penceresi açıldı.',
          vakit: { sabah: 'Sabah', ogle: 'Öğle', ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı' },
          status: { on_time_30: 'İlk 30 dk (100)', in_time: '31-60 dk (80)', after_60: '60 dk+ (50)' }
        },
        en: {
          localeTag: 'en-US', isRtl: false,
          appTitle: 'Salah Guide - Prayer Tracking Report',
          generatedPrefix: 'Generated: ',
          labelName: 'Full Name: ', labelBirth: 'Date of Birth: ', labelCode: '10-Digit Code: ',
          labelCount: 'Recorded Prayers: ', labelTotal: 'Total Score: ',
          colDate: 'Date', colPrayer: 'Prayer', colTime: 'Time', colLocation: 'Location', colStatus: 'Status', colScore: 'Score',
          emptyRecords: 'No prayer records found.',
          totalLeft: function (n) { return 'TOTAL SCORE (' + n + ' Prayers)'; },
          totalRight: function (s) { return s + ' Pts'; },
          printOpenedMsg: 'Print / Save as PDF dialog opened.',
          vakit: { sabah: 'Fajr', ogle: 'Dhuhr', ikindi: 'Asr', aksam: 'Maghrib', yatsi: 'Isha' },
          status: { on_time_30: 'First 30 min (100)', in_time: '31-60 min (80)', after_60: 'After 60 min (50)' }
        },
        ru: {
          localeTag: 'ru-RU', isRtl: false,
          appTitle: 'Навык Намаза — Отчёт по намазам',
          generatedPrefix: 'Дата создания: ',
          labelName: 'Имя и фамилия: ', labelBirth: 'Дата рождения: ', labelCode: '10-значный код: ',
          labelCount: 'Записей намаза: ', labelTotal: 'Всего баллов: ',
          colDate: 'Дата', colPrayer: 'Намаз', colTime: 'Время', colLocation: 'Местоположение', colStatus: 'Статус', colScore: 'Баллы',
          emptyRecords: 'Записей о намазах пока нет.',
          totalLeft: function (n) { return 'ИТОГО БАЛЛОВ (' + n + ' намазов)'; },
          totalRight: function (s) { return s + ' б.'; },
          printOpenedMsg: 'Открыто окно печати / сохранения в PDF.',
          vakit: { sabah: 'Утренний', ogle: 'Полуденный', ikindi: 'Послеполуденный', aksam: 'Вечерний', yatsi: 'Ночной' },
          status: { on_time_30: 'Первые 30 мин (100)', in_time: '31–60 мин (80)', after_60: 'После 60 мин (50)' }
        },
        ar: {
          localeTag: 'ar', isRtl: true,
          appTitle: 'مهارة الصلاة - تقرير متابعة الصلاة',
          generatedPrefix: 'تاريخ الإنشاء: ',
          labelName: 'الاسم الكامل: ', labelBirth: 'تاريخ الميلاد: ', labelCode: 'الرقم الشخصي: ',
          labelCount: 'الصلوات المسجلة: ', labelTotal: 'مجموع النقاط: ',
          colDate: 'التاريخ', colPrayer: 'الصلاة', colTime: 'الوقت', colLocation: 'الموقع', colStatus: 'الحالة', colScore: 'النقاط',
          emptyRecords: 'لا توجد سجلات صلاة بعد.',
          totalLeft: function (n) { return 'مجموع النقاط (' + n + ' صلاة)'; },
          totalRight: function (s) { return s + ' نقطة'; },
          printOpenedMsg: 'تم فتح نافذة الطباعة / الحفظ كملف PDF.',
          vakit: { sabah: 'الفجر', ogle: 'الظهر', ikindi: 'العصر', aksam: 'المغرب', yatsi: 'العشاء' },
          status: { on_time_30: 'أول 30 د (100)', in_time: '31–60 د (80)', after_60: 'بعد 60 د (50)' }
        },
        de: {
          localeTag: 'de-DE', isRtl: false,
          appTitle: 'Gebetspraxis – Gebets-Verlaufsbericht',
          generatedPrefix: 'Erstellt am: ',
          labelName: 'Vor- und Nachname: ', labelBirth: 'Geburtsdatum: ', labelCode: '10-stelliger Code: ',
          labelCount: 'Erfasste Gebete: ', labelTotal: 'Gesamtpunktzahl: ',
          colDate: 'Datum', colPrayer: 'Gebet', colTime: 'Uhrzeit', colLocation: 'Standort', colStatus: 'Status', colScore: 'Punkte',
          emptyRecords: 'Noch keine Gebetseinträge vorhanden.',
          totalLeft: function (n) { return 'GESAMTPUNKTZAHL (' + n + ' Gebete)'; },
          totalRight: function (s) { return s + ' Punkte'; },
          printOpenedMsg: 'Dialog zum Drucken / Speichern als PDF geöffnet.',
          vakit: { sabah: 'Fadschr', ogle: 'Dhuhr', ikindi: 'Asr', aksam: 'Maghrib', yatsi: 'Ischa' },
          status: { on_time_30: 'Erste 30 Min. (100)', in_time: '31–60 Min. (80)', after_60: 'Nach 60 Min. (50)' }
        },
        fr: {
          localeTag: 'fr-FR', isRtl: false,
          appTitle: 'Maîtrise de la Prière — Rapport de suivi',
          generatedPrefix: 'Généré le : ',
          labelName: 'Nom et prénom : ', labelBirth: 'Date de naissance : ', labelCode: 'Code à 10 chiffres : ',
          labelCount: 'Prières enregistrées : ', labelTotal: 'Score total : ',
          colDate: 'Date', colPrayer: 'Prière', colTime: 'Heure', colLocation: 'Lieu', colStatus: 'Statut', colScore: 'Points',
          emptyRecords: 'Aucun enregistrement de prière pour le moment.',
          totalLeft: function (n) { return 'SCORE TOTAL (' + n + ' Prières)'; },
          totalRight: function (s) { return s + ' Points'; },
          printOpenedMsg: 'Fenêtre d\'impression / d\'enregistrement PDF ouverte.',
          vakit: { sabah: 'Fajr', ogle: 'Dhuhr', ikindi: 'Asr', aksam: 'Maghrib', yatsi: 'Isha' },
          status: { on_time_30: '0–30 min (100)', in_time: '31–60 min (80)', after_60: 'Après 60 min (50)' }
        },
        es: {
          localeTag: 'es-ES', isRtl: false,
          appTitle: 'Práctica de la Oración — Informe de seguimiento',
          generatedPrefix: 'Fecha de creación: ',
          labelName: 'Nombre completo: ', labelBirth: 'Fecha de nacimiento: ', labelCode: 'Código de 10 dígitos: ',
          labelCount: 'Oraciones registradas: ', labelTotal: 'Puntuación total: ',
          colDate: 'Fecha', colPrayer: 'Oración', colTime: 'Hora', colLocation: 'Ubicación', colStatus: 'Estado', colScore: 'Puntos',
          emptyRecords: 'Aún no hay registros de oraciones.',
          totalLeft: function (n) { return 'PUNTUACIÓN TOTAL (' + n + ' oraciones)'; },
          totalRight: function (s) { return s + ' puntos'; },
          printOpenedMsg: 'Se abrió el diálogo de impresión / guardar como PDF.',
          vakit: { sabah: 'Fayr', ogle: 'Duhr', ikindi: 'Asr', aksam: 'Magrib', yatsi: 'Isha' },
          status: { on_time_30: '0–30 min (100)', in_time: '31–60 min (80)', after_60: 'Más de 60 min (50)' }
        },
        pt: {
          localeTag: 'pt-BR', isRtl: false,
          appTitle: 'Prática da Oração — Relatório de Acompanhamento',
          generatedPrefix: 'Gerado em: ',
          labelName: 'Nome completo: ', labelBirth: 'Data de nascimento: ', labelCode: 'Código de 10 dígitos: ',
          labelCount: 'Orações registradas: ', labelTotal: 'Pontuação total: ',
          colDate: 'Data', colPrayer: 'Oração', colTime: 'Hora', colLocation: 'Localização', colStatus: 'Status', colScore: 'Pontos',
          emptyRecords: 'Nenhum registro de oração encontrado.',
          totalLeft: function (n) { return 'PONTUAÇÃO TOTAL (' + n + ' Orações)'; },
          totalRight: function (s) { return s + ' Pontos'; },
          printOpenedMsg: 'Janela de impressão / salvar como PDF aberta.',
          vakit: { sabah: 'Fajr', ogle: 'Dhuhr', ikindi: 'Asr', aksam: 'Maghrib', yatsi: 'Isha' },
          status: { on_time_30: '0–30 min (100)', in_time: '31–60 min (80)', after_60: 'Após 60 min (50)' }
        },
        zh: {
          localeTag: 'zh-CN', isRtl: false,
          appTitle: '礼拜技能 — 礼拜追踪报告',
          generatedPrefix: '生成日期：',
          labelName: '姓名：', labelBirth: '出生日期：', labelCode: '10位个人编号：',
          labelCount: '已记录礼拜：', labelTotal: '总分：',
          colDate: '日期', colPrayer: '礼拜', colTime: '时间', colLocation: '位置', colStatus: '状态', colScore: '分数',
          emptyRecords: '暂无礼拜记录。',
          totalLeft: function (n) { return '总分（共 ' + n + ' 次礼拜）'; },
          totalRight: function (s) { return s + ' 分'; },
          printOpenedMsg: '已打开打印 / 另存为 PDF 窗口。',
          vakit: { sabah: '晨礼', ogle: '晌礼', ikindi: '晡礼', aksam: '昏礼', yatsi: '宵礼' },
          status: { on_time_30: '前30分钟 (100)', in_time: '31-60分钟 (80)', after_60: '60分钟后 (50)' }
        },
        ku: {
          localeTag: 'ku', isRtl: false,
          appTitle: 'Jêhatîbûna Nimêjê — Rapora Şopandina Nimêjê',
          generatedPrefix: 'Dîroka Çêkirinê: ',
          labelName: 'Nav û Paşnav: ', labelBirth: 'Dîroka Jidayikbûnê: ', labelCode: 'Koda 10-reqemî: ',
          labelCount: 'Nimêjên Tomarkirî: ', labelTotal: 'Giştiya Xalan: ',
          colDate: 'Dîrok', colPrayer: 'Nimêj', colTime: 'Dem', colLocation: 'Cih', colStatus: 'Rewş', colScore: 'Xal',
          emptyRecords: 'Hîn tomara nimêjê tune ye.',
          totalLeft: function (n) { return 'GIŞTIYA XALAN (' + n + ' Nimêj)'; },
          totalRight: function (s) { return s + ' Xal'; },
          printOpenedMsg: 'Pencereya çapkirinê / tomarkirina PDF vebû.',
          vakit: { sabah: 'Sibeh', ogle: 'Nîvro', ikindi: 'Esir', aksam: 'Êvar', yatsi: 'Eşa' },
          status: { on_time_30: '0–30 dq (100)', in_time: '31–60 dq (80)', after_60: 'Piştî 60 dq (50)' }
        },
        hi: {
          localeTag: 'hi-IN', isRtl: false,
          appTitle: 'नमाज़ कौशल — नमाज़ ट्रैकिंग रिपोर्ट',
          generatedPrefix: 'निर्माण तिथि: ',
          labelName: 'पूरा नाम: ', labelBirth: 'जन्म तिथि: ', labelCode: '10-अंकीय कोड: ',
          labelCount: 'दर्ज नमाज़ें: ', labelTotal: 'कुल अंक: ',
          colDate: 'तिथि', colPrayer: 'नमाज़', colTime: 'समय', colLocation: 'स्थान', colStatus: 'स्थिति', colScore: 'अंक',
          emptyRecords: 'अभी तक कोई नमाज़ रिकॉर्ड नहीं है।',
          totalLeft: function (n) { return 'कुल अंक (' + n + ' नमाज़ें)'; },
          totalRight: function (s) { return s + ' अंक'; },
          printOpenedMsg: 'प्रिंट / PDF के रूप में सहेजें संवाद खुल गया है।',
          vakit: { sabah: 'फ़ज्र', ogle: 'ज़ुहर', ikindi: 'अस्र', aksam: 'मग़रिब', yatsi: 'ईशा' },
          status: { on_time_30: 'पहले 30 मि. (100)', in_time: '31-60 मि. (80)', after_60: '60 मि. बाद (50)' }
        },
        ur: {
          localeTag: 'ur-PK', isRtl: true,
          appTitle: 'نماز کی مہارت — نماز ٹریکنگ رپورٹ',
          generatedPrefix: 'تیاری کی تاریخ: ',
          labelName: 'پورا نام: ', labelBirth: 'تاریخ پیدائش: ', labelCode: '10 ہندسوں کا کوڈ: ',
          labelCount: 'درج شدہ نمازیں: ', labelTotal: 'کل اسکور: ',
          colDate: 'تاریخ', colPrayer: 'نماز', colTime: 'وقت', colLocation: 'مقام', colStatus: 'حالت', colScore: 'اسکور',
          emptyRecords: 'ابھی تک کوئی نماز ریکارڈ موجود نہیں ہے۔',
          totalLeft: function (n) { return 'کل اسکور (' + n + ' نمازیں)'; },
          totalRight: function (s) { return s + ' پوائنٹس'; },
          printOpenedMsg: 'پرنٹ / PDF کے طور پر محفوظ کرنے کی ونڈو کھل گئی ہے۔',
          vakit: { sabah: 'فجر', ogle: 'ظہر', ikindi: 'عصر', aksam: 'مغرب', yatsi: 'عشاء' },
          status: { on_time_30: 'پہلے 30 منٹ (100)', in_time: '31–60 منٹ (80)', after_60: '60 منٹ بعد (50)' }
        },
        bn: {
          localeTag: 'bn-BD', isRtl: false,
          appTitle: 'নামাজ শিক্ষা — নামাজ ট্র্যাকিং রিপোর্ট',
          generatedPrefix: 'তৈরির তারিখ: ',
          labelName: 'পূর্ণ নাম: ', labelBirth: 'জন্ম তারিখ: ', labelCode: '১০-অঙ্কের কোড: ',
          labelCount: 'সংরক্ষিত নামাজ: ', labelTotal: 'মোট পয়েন্ট: ',
          colDate: 'তারিখ', colPrayer: 'নামাজ', colTime: 'সময়', colLocation: 'অবস্থান', colStatus: 'অবস্থা', colScore: 'পয়েন্ট',
          emptyRecords: 'এখনও কোনো নামাজের রেকর্ড নেই।',
          totalLeft: function (n) { return 'মোট পয়েন্ট (' + n + ' নামাজ)'; },
          totalRight: function (s) { return s + ' পয়েন্ট'; },
          printOpenedMsg: 'প্রিন্ট / PDF হিসেবে সংরক্ষণের উইন্ডো খোলা হয়েছে।',
          vakit: { sabah: 'ফজর', ogle: 'জোহর', ikindi: 'আসর', aksam: 'মাগরিব', yatsi: 'এশা' },
          status: { on_time_30: 'প্রথম ৩০ মি. (100)', in_time: '৩১-৬০ মি. (80)', after_60: '৬০ মি. পর (50)' }
        },
        id: {
          localeTag: 'id-ID', isRtl: false,
          appTitle: 'Keterampilan Salat — Laporan Pencatatan Salat',
          generatedPrefix: 'Tanggal Dibuat: ',
          labelName: 'Nama Lengkap: ', labelBirth: 'Tanggal Lahir: ', labelCode: 'Kode 10 Digit: ',
          labelCount: 'Salat Tercatat: ', labelTotal: 'Total Poin: ',
          colDate: 'Tanggal', colPrayer: 'Salat', colTime: 'Waktu', colLocation: 'Lokasi', colStatus: 'Status', colScore: 'Poin',
          emptyRecords: 'Belum ada catatan salat.',
          totalLeft: function (n) { return 'TOTAL POIN (' + n + ' Salat)'; },
          totalRight: function (s) { return s + ' Poin'; },
          printOpenedMsg: 'Dialog cetak / simpan sebagai PDF dibuka.',
          vakit: { sabah: 'Subuh', ogle: 'Zuhur', ikindi: 'Asar', aksam: 'Magrib', yatsi: 'Isya' },
          status: { on_time_30: '30 mnt pertama (100)', in_time: '31-60 mnt (80)', after_60: 'Setelah 60 mnt (50)' }
        },
        ko: {
          localeTag: 'ko-KR', isRtl: false,
          appTitle: '예배 배우기 — 예배 기록 보고서',
          generatedPrefix: '생성 일시: ',
          labelName: '성명: ', labelBirth: '생년월일: ', labelCode: '10자리 코드: ',
          labelCount: '기록된 예배: ', labelTotal: '총점: ',
          colDate: '날짜', colPrayer: '예배', colTime: '시간', colLocation: '위치', colStatus: '상태', colScore: '점수',
          emptyRecords: '기록된 예배가 아직 없습니다.',
          totalLeft: function (n) { return '총점 (예배 ' + n + '회)'; },
          totalRight: function (s) { return s + '점'; },
          printOpenedMsg: '인쇄 / PDF 저장 창이 열렸습니다.',
          vakit: { sabah: '파즈르', ogle: '주흐르', ikindi: '아스르', aksam: '마그립', yatsi: '이샤' },
          status: { on_time_30: '처음 30분 (100)', in_time: '31~60분 (80)', after_60: '60분 이후 (50)' }
        },
        sq: {
          localeTag: "sq-AL", isRtl: false,
          appTitle: "Shkathtësia e Namazit - Raporti i Ndjekjes së Namazit",
          generatedPrefix: "Krijuar më: ",
          labelName: "Emri i Përdoruesit: ", labelBirth: "Datëlindja: ", labelCode: "Kodi 10-Shifror: ",
          labelCount: "Namaze të Regjistruara: ", labelTotal: "Pikët Totale: ",
          colDate: "Data", colPrayer: "Namazi", colTime: "Ora", colLocation: "Vendndodhja", colStatus: "Statusi", colScore: "Pikë",
          emptyRecords: "Ende nuk ka regjistrime namazi.",
          totalLeft: function (n) { return "PIKËT TOTALE ({n} Namaze)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Pikë".replace('{score}', String(s)); },
          printOpenedMsg: "U hap dritarja e printimit / ruajtjes si PDF.",
          vakit: { sabah: "Sabahu", ogle: "Dreka", ikindi: "Ikindia", aksam: "Akshami", yatsi: "Jacia" },
          status: { on_time_30: "30 min e parë (100)", in_time: "31-60 min (80)", after_60: "Pas 60 min (50)" }
        },
        az: {
          localeTag: "az-AZ", isRtl: false,
          appTitle: "Namaz Bacarığı - Namaz İzləmə Hesabatı",
          generatedPrefix: "Yaradılma tarixi: ",
          labelName: "İstifadəçi Adı: ", labelBirth: "Doğum Tarixi: ", labelCode: "10 Rəqəmli Kod: ",
          labelCount: "Qeydli Namaz: ", labelTotal: "Ümumi Xal: ",
          colDate: "Tarix", colPrayer: "Namaz", colTime: "Saat", colLocation: "Məkan", colStatus: "Vəziyyət", colScore: "Xal",
          emptyRecords: "Hələlik namaz qeydi yoxdur.",
          totalLeft: function (n) { return "ÜMUMİ XAL ({n} Namaz)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Xal".replace('{score}', String(s)); },
          printOpenedMsg: "Çap / PDF kimi yadda saxlama pəncərəsi açıldı.",
          vakit: { sabah: "Sübh", ogle: "Zöhr", ikindi: "Əsr", aksam: "Məğrib", yatsi: "İşa" },
          status: { on_time_30: "İlk 30 dəq (100)", in_time: "31-60 dəq (80)", after_60: "60 dəq sonrası (50)" }
        },
        bg: {
          localeTag: "bg-BG", isRtl: false,
          appTitle: "Умение за намаз - Отчет за проследяване на намаза",
          generatedPrefix: "Създаден на: ",
          labelName: "Потребителско име: ", labelBirth: "Дата на раждане: ", labelCode: "10-цифрен код: ",
          labelCount: "Записани намази: ", labelTotal: "Общо точки: ",
          colDate: "Дата", colPrayer: "Намаз", colTime: "Час", colLocation: "Местоположение", colStatus: "Статус", colScore: "Точки",
          emptyRecords: "Все още няма записани намази.",
          totalLeft: function (n) { return "ОБЩО ТОЧКИ ({n} намаза)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} точки".replace('{score}', String(s)); },
          printOpenedMsg: "Прозорецът за печат / запазване като PDF е отворен.",
          vakit: { sabah: "Сутрешен", ogle: "Обеден", ikindi: "Следобеден", aksam: "Вечерен", yatsi: "Нощен" },
          status: { on_time_30: "Първите 30 мин (100)", in_time: "31-60 мин (80)", after_60: "След 60 мин (50)" }
        },
        fa: {
          localeTag: "fa-IR", isRtl: true,
          appTitle: "مهارت نماز - گزارش پیگیری نماز",
          generatedPrefix: "زمان ایجاد: ",
          labelName: "نام کاربری: ", labelBirth: "تاریخ تولد: ", labelCode: "کد 10 رقمی: ",
          labelCount: "نمازهای ثبت‌شده: ", labelTotal: "مجموع امتیاز: ",
          colDate: "تاریخ", colPrayer: "نماز", colTime: "ساعت", colLocation: "موقعیت", colStatus: "وضعیت", colScore: "امتیاز",
          emptyRecords: "هنوز رکورد نمازی ثبت نشده است.",
          totalLeft: function (n) { return "مجموع امتیاز ({n} نماز)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} امتیاز".replace('{score}', String(s)); },
          printOpenedMsg: "پنجره چاپ / ذخیره به صورت PDF باز شد.",
          vakit: { sabah: "صبح", ogle: "ظهر", ikindi: "عصر", aksam: "مغرب", yatsi: "عشا" },
          status: { on_time_30: "30 دقیقه اول (100)", in_time: "31 تا 60 دقیقه (80)", after_60: "پس از 60 دقیقه (50)" }
        },
        fil: {
          localeTag: "fil-PH", isRtl: false,
          appTitle: "Kasanayan sa Salah - Ulat ng Pagsubaybay sa Salah",
          generatedPrefix: "Nagawa noong: ",
          labelName: "Username: ", labelBirth: "Petsa ng Kapanganakan: ", labelCode: "10-Digit na Code: ",
          labelCount: "Naitalang Salah: ", labelTotal: "Kabuuang Puntos: ",
          colDate: "Petsa", colPrayer: "Salah", colTime: "Oras", colLocation: "Lokasyon", colStatus: "Katayuan", colScore: "Puntos",
          emptyRecords: "Wala pang tala ng salah.",
          totalLeft: function (n) { return "KABUUANG PUNTOS ({n} Salah)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Puntos".replace('{score}', String(s)); },
          printOpenedMsg: "Nabuksan ang window para sa pag-print / pag-save bilang PDF.",
          vakit: { sabah: "Fajr", ogle: "Dhuhr", ikindi: "Asr", aksam: "Maghrib", yatsi: "Isha" },
          status: { on_time_30: "Unang 30 min (100)", in_time: "31-60 min (80)", after_60: "Pagkalipas ng 60 min (50)" }
        },
        hr: {
          localeTag: "hr-HR", isRtl: false,
          appTitle: "Vještina namaza - Izvješće o praćenju namaza",
          generatedPrefix: "Izrađeno: ",
          labelName: "Korisničko ime: ", labelBirth: "Datum rođenja: ", labelCode: "10-znamenkasti kod: ",
          labelCount: "Zabilježeni namazi: ", labelTotal: "Ukupni bodovi: ",
          colDate: "Datum", colPrayer: "Namaz", colTime: "Vrijeme", colLocation: "Lokacija", colStatus: "Status", colScore: "Bodovi",
          emptyRecords: "Još nema zapisa namaza.",
          totalLeft: function (n) { return "UKUPNI BODOVI ({n} namaza)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} bodova".replace('{score}', String(s)); },
          printOpenedMsg: "Otvoren je prozor za ispis / spremanje kao PDF.",
          vakit: { sabah: "Sabah", ogle: "Podne", ikindi: "Ikindija", aksam: "Akšam", yatsi: "Jacija" },
          status: { on_time_30: "Prvih 30 min (100)", in_time: "31–60 min (80)", after_60: "Nakon 60 min (50)" }
        },
        he: {
          localeTag: "he-IL", isRtl: true,
          appTitle: "מיומנות התפילה - דוח מעקב תפילות",
          generatedPrefix: "תאריך הפקה: ",
          labelName: "שם משתמש: ", labelBirth: "תאריך לידה: ", labelCode: "קוד בן 10 ספרות: ",
          labelCount: "תפילות מתועדות: ", labelTotal: "סך הניקוד: ",
          colDate: "תאריך", colPrayer: "תפילה", colTime: "שעה", colLocation: "מיקום", colStatus: "סטטוס", colScore: "ניקוד",
          emptyRecords: "עדיין אין רישומי תפילה.",
          totalLeft: function (n) { return "סך הניקוד ({n} תפילות)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} נקודות".replace('{score}', String(s)); },
          printOpenedMsg: "נפתח חלון ההדפסה / שמירה כ-PDF.",
          vakit: { sabah: "פג׳ר", ogle: "צוהור", ikindi: "עסר", aksam: "מגרב", yatsi: "עישא" },
          status: { on_time_30: "30 דק׳ ראשונות (100)", in_time: "31-60 דק׳ (80)", after_60: "אחרי 60 דק׳ (50)" }
        },
        it: {
          localeTag: "it-IT", isRtl: false,
          appTitle: "Pratica della Preghiera - Rapporto di Monitoraggio",
          generatedPrefix: "Generato il: ",
          labelName: "Nome Utente: ", labelBirth: "Data di Nascita: ", labelCode: "Codice a 10 Cifre: ",
          labelCount: "Preghiere Registrate: ", labelTotal: "Punteggio Totale: ",
          colDate: "Data", colPrayer: "Preghiera", colTime: "Ora", colLocation: "Posizione", colStatus: "Stato", colScore: "Punti",
          emptyRecords: "Nessuna registrazione di preghiera presente.",
          totalLeft: function (n) { return "PUNTEGGIO TOTALE ({n} Preghiere)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Punti".replace('{score}', String(s)); },
          printOpenedMsg: "Aperta la finestra di stampa / salvataggio in PDF.",
          vakit: { sabah: "Fajr", ogle: "Dhuhr", ikindi: "Asr", aksam: "Maghrib", yatsi: "Isha" },
          status: { on_time_30: "Primi 30 min (100)", in_time: "31-60 min (80)", after_60: "Oltre 60 min (50)" }
        },
        ja: {
          localeTag: "ja-JP", isRtl: false,
          appTitle: "礼拝の学び - 礼拝記録レポート",
          generatedPrefix: "作成日時: ",
          labelName: "ユーザー名: ", labelBirth: "生年月日: ", labelCode: "10桁コード: ",
          labelCount: "記録件数: ", labelTotal: "合計スコア: ",
          colDate: "日付", colPrayer: "礼拝", colTime: "時刻", colLocation: "地域", colStatus: "区分", colScore: "スコア",
          emptyRecords: "礼拝記録はまだありません。",
          totalLeft: function (n) { return "合計スコア（{n}回）".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score}点".replace('{score}', String(s)); },
          printOpenedMsg: "印刷 / PDF保存画面を開きました。",
          vakit: { sabah: "ファジュル", ogle: "ズフル", ikindi: "アスル", aksam: "マグリブ", yatsi: "イシャー" },
          status: { on_time_30: "30分以内 (100)", in_time: "31〜60分 (80)", after_60: "60分以降 (50)" }
        },
        ky: {
          localeTag: "ky-KG", isRtl: false,
          appTitle: "Намаз жөндөмү — Намазды көзөмөлдөө отчёту",
          generatedPrefix: "Түзүлгөн күнү: ",
          labelName: "Колдонуучу аты: ", labelBirth: "Туулган күнү: ", labelCode: "10 орундуу код: ",
          labelCount: "Катталган намаз: ", labelTotal: "Жалпы упай: ",
          colDate: "Күнү", colPrayer: "Намаз", colTime: "Сааты", colLocation: "Жайгашкан жер", colStatus: "Абалы", colScore: "Упай",
          emptyRecords: "Азырынча намаз жазуусу жок.",
          totalLeft: function (n) { return "ЖАЛПЫ УПАЙ ({n} намаз)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} упай".replace('{score}', String(s)); },
          printOpenedMsg: "Басып чыгаруу / PDF катары сактоо терезеси ачылды.",
          vakit: { sabah: "Багымдат", ogle: "Бешим", ikindi: "Аср", aksam: "Шам", yatsi: "Куптан" },
          status: { on_time_30: "Алгачкы 30 мүн (100)", in_time: "31–60 мүн (80)", after_60: "60 мүнөттөн кийин (50)" }
        },
        ms: {
          localeTag: "ms-MY", isRtl: false,
          appTitle: "Kemahiran Solat - Laporan Rekod Solat",
          generatedPrefix: "Dijana pada: ",
          labelName: "Nama Pengguna: ", labelBirth: "Tarikh Lahir: ", labelCode: "Kod 10 Digit: ",
          labelCount: "Solat Direkod: ", labelTotal: "Jumlah Markah: ",
          colDate: "Tarikh", colPrayer: "Solat", colTime: "Masa", colLocation: "Lokasi", colStatus: "Status", colScore: "Markah",
          emptyRecords: "Belum ada rekod solat lagi.",
          totalLeft: function (n) { return "JUMLAH MARKAH ({n} Solat)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Markah".replace('{score}', String(s)); },
          printOpenedMsg: "Tetingkap cetak / simpan sebagai PDF telah dibuka.",
          vakit: { sabah: "Subuh", ogle: "Zohor", ikindi: "Asar", aksam: "Maghrib", yatsi: "Isyak" },
          status: { on_time_30: "30 min pertama (100)", in_time: "31-60 min (80)", after_60: "Selepas 60 min (50)" }
        },
        uz: {
          localeTag: "uz-UZ", isRtl: false,
          appTitle: "Namoz Mahorati - Namoz Kuzatuv Hisoboti",
          generatedPrefix: "Yaratilgan: ",
          labelName: "Foydalanuvchi nomi: ", labelBirth: "Tugʻilgan sana: ", labelCode: "10 xonali kod: ",
          labelCount: "Qayd etilgan namoz: ", labelTotal: "Umumiy ball: ",
          colDate: "Sana", colPrayer: "Namoz", colTime: "Vaqt", colLocation: "Joylashuv", colStatus: "Holat", colScore: "Ball",
          emptyRecords: "Hozircha namoz qaydlari mavjud emas.",
          totalLeft: function (n) { return "UMUMIY BALL ({n} namoz)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} ball".replace('{score}', String(s)); },
          printOpenedMsg: "Chop etish / PDF sifatida saqlash oynasi ochildi.",
          vakit: { sabah: "Bomdod", ogle: "Peshin", ikindi: "Asr", aksam: "Shom", yatsi: "Xufton" },
          status: { on_time_30: "Ilk 30 daq (100)", in_time: "31-60 daq (80)", after_60: "60 daq dan keyin (50)" }
        },
        ps: {
          localeTag: "ps-AF", isRtl: true,
          appTitle: "د لمانځه مهارت - د لمانځه د تعقیب راپور",
          generatedPrefix: "جوړ شوی: ",
          labelName: "کارن نوم: ", labelBirth: "د زېږېدنې نېټه: ", labelCode: "10 عددي کوډ: ",
          labelCount: "ثبت شوي لمونځونه: ", labelTotal: "ټولیزې نمرې: ",
          colDate: "نېټه", colPrayer: "لمونځ", colTime: "وخت", colLocation: "موقعیت", colStatus: "حالت", colScore: "نمرې",
          emptyRecords: "تر اوسه د لمانځه هېڅ ثبت نشته.",
          totalLeft: function (n) { return "ټولیزې نمرې ({n} لمونځونه)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} نمرې".replace('{score}', String(s)); },
          printOpenedMsg: "د چاپ / PDF په توګه د خوندي کولو کړکۍ پرانیستل شوه.",
          vakit: { sabah: "سهار", ogle: "ماسپښین", ikindi: "مازدیګر", aksam: "ماښام", yatsi: "ماسخوتن" },
          status: { on_time_30: "لومړۍ 30 دق (100)", in_time: "31-60 دق (80)", after_60: "له 60 دق وروسته (50)" }
        },
        sw: {
          localeTag: "sw-KE", isRtl: false,
          appTitle: "Ustadi wa Swala - Ripoti ya Ufuatiliaji wa Swala",
          generatedPrefix: "Imeundwa: ",
          labelName: "Jina la Mtumiaji: ", labelBirth: "Tarehe ya Kuzaliwa: ", labelCode: "Nambari ya Tarakimu 10: ",
          labelCount: "Swala Zilizohifadhiwa: ", labelTotal: "Jumla ya Alama: ",
          colDate: "Tarehe", colPrayer: "Swala", colTime: "Saa", colLocation: "Eneo", colStatus: "Hali", colScore: "Alama",
          emptyRecords: "Bado hakuna kumbukumbu za swala.",
          totalLeft: function (n) { return "JUMLA YA ALAMA (Swala {n})".replace('{n}', String(n)); },
          totalRight: function (s) { return "Alama {score}".replace('{score}', String(s)); },
          printOpenedMsg: "Dirisha la kuchapisha / kuhifadhi kama PDF limefunguliwa.",
          vakit: { sabah: "Alfajiri", ogle: "Adhuhuri", ikindi: "Alasiri", aksam: "Magharibi", yatsi: "Isha" },
          status: { on_time_30: "Dakika 30 za kwanza (100)", in_time: "Dakika 31-60 (80)", after_60: "Baada ya dakika 60 (50)" }
        },
        el: {
          localeTag: "el-GR", isRtl: false,
          appTitle: "Οδηγός Προσευχής - Αναφορά Προσευχών",
          generatedPrefix: "Δημιουργία: ",
          labelName: "Όνομα Χρήστη: ", labelBirth: "Ημ. Γέννησης: ", labelCode: "10ψήφιος Κωδικός: ",
          labelCount: "Καταγεγραμμένες Προσευχές: ", labelTotal: "Σύνολο Βαθμών: ",
          colDate: "Ημερομηνία", colPrayer: "Προσευχή", colTime: "Ώρα", colLocation: "Τοποθεσία", colStatus: "Κατάσταση", colScore: "Βαθμοί",
          emptyRecords: "Δεν υπάρχουν ακόμη καταγραφές προσευχών.",
          totalLeft: function (n) { return "ΣΥΝΟΛΟ ΒΑΘΜΩΝ ({n} Προσευχές)".replace('{n}', String(n)); },
          totalRight: function (s) { return "{score} Βαθμοί".replace('{score}', String(s)); },
          printOpenedMsg: "Άνοιξε το παράθυρο εκτύπωσης / αποθήκευσης ως PDF.",
          vakit: { sabah: "Φατζρ", ogle: "Ντουχρ", ikindi: "Ασρ", aksam: "Μαγκρίμπ", yatsi: "Ισά" },
          status: { on_time_30: "Πρώτα 30 λ. (100)", in_time: "31-60 λ. (80)", after_60: "Μετά από 60 λ. (50)" }
        }
      };

      var langCode = normalizePdfLang(langRaw);
      var L = PDF_I18N[langCode] || PDF_I18N.tr;
      var vakitMap = L.vakit;
      var statusMap = L.status;

      var nowStr = '';
      try {
        nowStr = new Date().toLocaleString(L.localeTag);
      } catch (dtErr) {
        nowStr = new Date().toLocaleString();
      }
      var dirAttr = L.isRtl ? 'rtl' : 'ltr';
      var totalStudents = reports.length;
      var docTitle = totalStudents === 1
        ? (reports[0].profile.fullName + ' - PDF')
        : (L.appTitle + ' (' + totalStudents + ')');

      var sectionsHtml = '';
      for (var sIdx = 0; sIdx < totalStudents; sIdx += 1) {
        var report = reports[sIdx];
        var rowsHtml = '';
        if (!report.records.length) {
          rowsHtml = '<tr><td colspan="6" style="text-align:center;padding:12px;">' +
            escapeHtml(L.emptyRecords) + '</td></tr>';
        } else {
          for (var i = 0; i < report.records.length; i += 1) {
            var r = report.records[i];
            var dFmt = String(r.prayerDate || '').split('-').reverse().join('.');
            rowsHtml += '<tr>' +
              '<td><span class="ltr-num">' + escapeHtml(dFmt) + '</span></td>' +
              '<td>' + escapeHtml(vakitMap[r.vakitKey] || r.vakitKey) + '</td>' +
              '<td><span class="ltr-num">' + escapeHtml(r.prayerTime) + '</span></td>' +
              '<td>' + escapeHtml(r.locationLabel || '-') + '</td>' +
              '<td>' + escapeHtml(statusMap[r.statusKey] || statusMap.after_60 || r.statusKey) + '</td>' +
              '<td class="score-cell"><span class="ltr-num">' + r.score + '</span></td>' +
              '</tr>';
          }
        }
        var breakClass = sIdx > 0 ? ' student-report student-page-break' : ' student-report';
        var counterBadge = totalStudents > 1
          ? '<span class="student-counter"><span class="ltr-num">' + (sIdx + 1) + ' / ' + totalStudents + '</span></span>'
          : '';
        sectionsHtml += '<section class="' + breakClass.trim() + '">' +
          '<div class="banner"><div class="banner-top"><h1>' + escapeHtml(L.appTitle) + '</h1>' + counterBadge + '</div>' +
          '<p>' + escapeHtml(L.generatedPrefix) + '<span class="ltr-num">' + escapeHtml(nowStr) + '</span></p></div>' +
          '<div class="card"><div><b>' + escapeHtml(L.labelName) + '</b>' + escapeHtml(report.profile.fullName) +
          '<br><b>' + escapeHtml(L.labelBirth) + '</b><span class="ltr-num">' + escapeHtml(report.profile.birthDate) + '</span>' +
          '<br><b>' + escapeHtml(L.labelCode) + '</b><span class="ltr-num">' + escapeHtml(report.profile.code) + '</span></div>' +
          '<div class="card-end"><b>' + escapeHtml(L.labelCount) + '</b><span class="ltr-num">' + report.records.length + '</span>' +
          '<br><b style="color:#111827;font-size:14px;">' + escapeHtml(L.labelTotal) + '<span class="ltr-num">' + report.totalScore + '</span></b></div></div>' +
          '<table><thead><tr><th>' + escapeHtml(L.colDate) + '</th><th>' + escapeHtml(L.colPrayer) +
          '</th><th>' + escapeHtml(L.colTime) + '</th><th>' + escapeHtml(L.colLocation) +
          '</th><th>' + escapeHtml(L.colStatus) + '</th><th class="score-cell">' + escapeHtml(L.colScore) +
          '</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
          '<div class="total"><span>' + escapeHtml(L.totalLeft(report.records.length)) +
          '</span><span>' + escapeHtml(L.totalRight(report.totalScore)) + '</span></div>' +
          '</section>';
      }

      var htmlDoc = '<!DOCTYPE html><html lang="' + escapeHtml(L.localeTag) + '" dir="' + dirAttr + '"><head><meta charset="UTF-8"><title>' +
        escapeHtml(docTitle) + '</title><style>' +
        '@page{size:A4;margin:14mm;}' +
        'body{font-family:"Noto Sans","Segoe UI","Roboto","Noto Sans Arabic","Noto Naskh Arabic","Noto Nastaliq Urdu","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans SC","Microsoft YaHei","PingFang SC","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",Arial,sans-serif;background:#ffffff;color:#111827;margin:0;direction:' + dirAttr + ';}' +
        '.ltr-num{direction:ltr;unicode-bidi:isolate;display:inline-block;}' +
        '.student-report{background:#ffffff;}' +
        '.student-page-break{page-break-before:always;break-before:page;}' +
        '.banner{background:#ffffff;color:#111827;padding:0 0 10px 0;border-bottom:1.5px solid #1f2937;margin-bottom:14px;}' +
        '.banner-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;}' +
        '.banner h1{margin:0;font-size:17px;line-height:1.35;color:#111827;}' +
        '.banner p{margin:4px 0 0;font-size:11px;color:#374151;}' +
        '.student-counter{font-size:11px;font-weight:600;color:#374151;white-space:nowrap;}' +
        '.card{background:#ffffff;border:1px solid #9ca3af;border-radius:6px;padding:11px 14px;display:flex;justify-content:space-between;gap:12px;margin-bottom:14px;font-size:12px;line-height:1.65;color:#1f2937;}' +
        '.card b{color:#111827;}' +
        '.card-end{text-align:end;padding-inline-start:12px;border-inline-start:1px solid #d1d5db;}' +
        'table{width:100%;border-collapse:collapse;font-size:11.5px;border:1px solid #9ca3af;background:#ffffff;}' +
        'th{background:#ffffff;color:#111827;font-weight:700;text-align:start;padding:7px 8px;border-top:1.5px solid #1f2937;border-bottom:1.5px solid #1f2937;}' +
        'td{background:#ffffff;color:#1f2937;padding:6px 8px;border-bottom:1px solid #d1d5db;text-align:start;vertical-align:middle;}' +
        'th.score-cell,td.score-cell{text-align:end;font-weight:700;color:#111827;}' +
        '.total{margin-top:12px;background:#ffffff;color:#111827;border:1.5px solid #1f2937;padding:9px 14px;border-radius:6px;display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:13px;}' +
        '</style></head><body>' +
        sectionsHtml +
        '</body></html>';

      try {
        var iframe = document.createElement('iframe');
        iframe.style.position = 'fixed';
        iframe.style.right = '0';
        iframe.style.bottom = '0';
        iframe.style.width = '0';
        iframe.style.height = '0';
        iframe.style.border = '0';
        document.body.appendChild(iframe);
        var win = iframe.contentWindow;
        var doc = win && win.document;
        if (!doc) {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
          return { ok: false, error: 'PDF_PRINT_ERROR' };
        }
        doc.open();
        doc.write(htmlDoc);
        doc.close();
        setTimeout(function () {
          try {
            if (iframe.contentWindow) {
              iframe.contentWindow.focus();
              iframe.contentWindow.print();
            }
          } catch (err) {}
          setTimeout(function () {
            if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
          }, 2000);
        }, 120);
        return {
          ok: true,
          message: L.printOpenedMsg
        };
      } catch (e) {
        return { ok: false, error: 'PDF_PRINT_ERROR' };
      }
    }
  };

  if (getNativeIosHandler()) {
    // Expose native iOS WKWebView capabilities ONLY inside the iOS app so Desktop/Safari web stays clean
    window.NamazAndroid.setCompassActive = function (active) {
      postToIosNative({ action: 'setCompassActive', active: Boolean(active) });
    };
    window.NamazAndroid.isPersistentNotificationEnabled = function () {
      return isIosMasterAlertsEnabled();
    };
    window.NamazAndroid.setPersistentNotificationEnabled = function (enabled) {
      var isOn = Boolean(enabled);
      setIosMasterAlertsEnabledStorage(isOn);
      var map = loadPrayerSoundAlertsMap();
      var masterSound = getIosMasterAlertSound();
      if (isOn) {
        var anyOn = false;
        for (var i = 0; i < PRAYER_ALERT_VAKIT_KEYS.length; i += 1) {
          if (map[PRAYER_ALERT_VAKIT_KEYS[i]] && map[PRAYER_ALERT_VAKIT_KEYS[i]].enabled) {
            anyOn = true;
            break;
          }
        }
        if (!anyOn) {
          for (var j = 0; j < PRAYER_FARD_ALERT_KEYS.length; j += 1) {
            var fk = PRAYER_FARD_ALERT_KEYS[j];
            if (map[fk]) {
              map[fk].enabled = true;
              map[fk].soundFile = masterSound;
            }
          }
          savePrayerSoundAlertsMap(map);
        }
        syncIosPrayerSoundAlerts();
      } else {
        for (var k = 0; k < PRAYER_ALERT_VAKIT_KEYS.length; k += 1) {
          var vk = PRAYER_ALERT_VAKIT_KEYS[k];
          if (map[vk]) map[vk].enabled = false;
        }
        savePrayerSoundAlertsMap(map);
        postToIosNative({ action: 'schedulePrayerSoundAlerts', items: [] });
      }
      if (typeof window !== 'undefined' && typeof window.__namazOnPersistentNotifChanged === 'function') {
        try { window.__namazOnPersistentNotifChanged(isOn); } catch (e) {}
      }
    };
    window.NamazAndroid.updatePrayerWidgetData = function (payloadOrJson) {
      try {
        var obj = typeof payloadOrJson === 'string' ? JSON.parse(payloadOrJson) : payloadOrJson;
        if (!obj || typeof obj !== 'object') return false;
        return postToIosNative({
          action: 'updatePrayerWidgetData',
          city: String(obj.city || ''),
          hijriDate: String(obj.hijriDate || ''),
          accentTheme: obj.accentTheme === 'female' ? 'female' : 'male',
          completedVakits: Array.isArray(obj.completedVakits) ? obj.completedVakits : [],
          nextPrayerName: String(obj.nextPrayerName || ''),
          nextPrayerTime: String(obj.nextPrayerTime || ''),
          nextPrayerTimestampMillis: Number(obj.nextPrayerTimestampMillis) || 0,
          todayPrayers: Array.isArray(obj.todayPrayers) ? obj.todayPrayers : [],
          upcomingPrayers: Array.isArray(obj.upcomingPrayers) ? obj.upcomingPrayers : []
        });
      } catch (e) {
        return false;
      }
    };
    setTimeout(function () {
      if (isIosMasterAlertsEnabled()) {
        syncIosPrayerSoundAlerts();
      }
    }, 800);
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('online', function () {
      Promise.resolve(runSyncPending(loadStore().preferredLanguage)).catch(function () {});
    });
    window.addEventListener('offline', function () {
      notifySyncCompletedListeners({
        syncedProfiles: 0,
        syncedRecords: 0,
        remainingPending: getPendingSyncCountInternal(),
        online: false
      });
    });
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        if (webPlaybackActive) {
          acquireScreenWakeLock();
        }
        syncIosPrayerSoundAlerts();
        if (isBrowserOnline()) {
          Promise.resolve(runSyncPending(loadStore().preferredLanguage)).catch(function () {});
        }
      }
    });
  }
})();
