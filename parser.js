/* Amicore web – command parser (Persian + English). Pure JS, no DOM. */
(function (root) {
  const L = '\\p{L}', LN = '\\p{L}\\p{N}';
  function normalize(s) {
    return String(s || '')
      .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06f0))
      .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
      .replace(/[\u064A\u0649]/g, '\u06CC').replace(/\u0643/g, '\u06A9')
      .replace(/\u0622/g, '\u0627').replace(/\u200C/g, ' ').replace(/\u0640/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }
  const trimEdges = (s) => s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
  const WAKE = ['hi amicore', 'hey amicore', 'ok amicore', 'okay amicore', 'amicore', 'hi amy core', 'hey amy core', 'amy core',
    'سلام امیکور', 'هی امیکور', 'امیکور'].sort((a, b) => b.length - a.length);
  function stripWake(n) {
    const t = trimEdges(n);
    for (const p of WAKE) {
      if (t === p) return '';
      if (t.startsWith(p) && !new RegExp('[' + LN + ']', 'u').test(t[p.length])) return trimEdges(t.slice(p.length));
    }
    return t;
  }
  const WAKE_KEYS = ['amicore', 'amycore', 'amicor', 'amikor', 'امیکور', 'امیکر'];
  function isWake(text) { const n = normalize(text).replace(/ /g, ''); return WAKE_KEYS.some((k) => n.includes(k)); }
  const re = (src) => new RegExp(src, 'u');

  const APPS = {
    youtube: { names: ['youtube', 'یوتیوب', 'یوتوب'], url: 'https://www.youtube.com/' },
    instagram: { names: ['instagram', 'اینستاگرام', 'اینستا'], url: 'https://www.instagram.com/' },
    whatsapp: { names: ['whatsapp', 'whats app', 'واتساپ', 'واتس اپ', 'واتساب'], url: 'https://wa.me/' },
    telegram: { names: ['telegram', 'تلگرام'], url: 'https://t.me/' },
    maps: { names: ['maps', 'google maps', 'نقشه', 'گوگل مپ'], url: 'https://maps.google.com/' },
    gmail: { names: ['gmail', 'جیمیل'], url: 'https://mail.google.com/' },
    calculator: { names: ['calculator', 'calc', 'ماشین حساب'], url: null }, // not launchable from a web page
  };
  const BROWSER = ['browser', 'web browser', 'مرورگر'];
  const SETTINGS = ['settings', 'android settings', 'تنظیمات', 'تنظیمات گوشی', 'تنظیمات اندروید'];
  const DIALER = ['dialer', 'phone dialer', 'phone', 'شماره گیر', 'دایلر', 'تلفن'];

  function findApp(q) {
    const n = normalize(q);
    for (const [key, a] of Object.entries(APPS)) if (a.names.map(normalize).includes(n)) return { key, ...a };
    return null;
  }

  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
    'یک': 1, 'دو': 2, 'سه': 3, 'چهار': 4, 'پنج': 5, 'شش': 6, 'هفت': 7, 'هشت': 8, 'نه': 9, 'ده': 10, 'یازده': 11, 'دوازده': 12 };
  const WORD = Object.keys(WORDS).join('|');
  const TIME = re('(?<![' + LN + '])(?:at|for|by|around|ساعت) +(?:(\\d{1,2})(?:[:.]([0-5]\\d))?(?!\\d)|(' + WORD +
    ')(?![' + LN + ']))(?: و (نیم|ربع))?(?: ?(am|pm|a\\.m\\.|p\\.m\\.|صبح|ظهر|عصر|شب)(?![' + L + ']))?');
  function findTime(text) {
    const m = TIME.exec(text);
    if (!m) return null;
    let h = m[1] ? parseInt(m[1], 10) : WORDS[m[3]];
    let min = m[2] ? parseInt(m[2], 10) : 0;
    if (m[4] === 'نیم') min = 30; else if (m[4] === 'ربع') min = 15;
    const mer = (m[5] || '').replace(/\./g, '');
    if (mer === 'am' || mer === 'صبح') { if (h === 12) h = 0; }
    else if (mer === 'pm' || mer === 'عصر') { if (h < 12) h += 12; }
    else if (mer === 'ظهر') { if (h >= 1 && h <= 5) h += 12; }
    else if (mer === 'شب') { if (h === 12) h = 0; else if (h >= 6 && h <= 11) h += 12; }
    if (h < 0 || h > 23) return null;
    return { hour: h, minute: min, start: m.index, end: m.index + m[0].length };
  }

  const need = (what) => ({ type: 'need', what });
  const RX = {
    noteEn: re('^(?:please )?(?:create|make|take|write|add|start)(?: me)?(?: a| an)?(?: new)? notes?(?![' + L + '])\\s*(?:saying|that says|that|to say|about|:)?\\s*(.*)$'),
    noteFa: re('^(?:برام |برایم )?(?:یک )?یادداشت(?: جدید)? (?:بساز|بنویس|ایجاد کن|بگیر|کن)\\s*(?:که )?(.*)$'),
    remindEn: re('^(?:please )?remind me(?: to| about| of)?\\s*(.*)$'),
    remindFa: re('^(?:یک )?یادآوری(?: جدید)?\\s*(?:بساز|ایجاد کن|بذار|بگذار|تنظیم کن)?\\s*(?:برای |که )?(.*)$'),
    alarm: re('(?<![' + LN + '])alarm(?![' + L + '])|wake me|آلارم|الارم|هشدار|زنگ ساعت|بیدارم کن'),
    remEn: re('^(?:please )?remember(?![' + L + '])(?: that)?\\s*(.*)$'),
    remFa: re('^(?:به )?خاطر بسپار(?: که)?\\s*(.*)$'),
    remFa2: re('^یادت باشه(?: که)?\\s*(.*)$'),
    shareEn: re('^share(?![' + L + '])(?: this)?(?: text)?\\s*(.*)$'),
    shareFa: re('^(.+?) (?:را|رو) (?:به )?اشتراک (?:بگذار|بذار)$'),
    searchEn: re('^(?:search|google|look up)(?![' + L + '])(?: (?:for|up))?(?: (?:the )?(?:web|internet|online))?(?: for)?\\s*(.*)$'),
    searchFa: re('^(?:جستجو|جست و جو|سرچ|گوگل) کن\\s*(.*)$'),
    searchFa2: re('^(.+?) (?:را|رو) (?:جستجو|جست و جو|سرچ|گوگل) کن$'),
    dialEn: re('^(?:call|dial)(?![' + L + '])\\s*(.*)$'),
    dialFa: re('^(?:با )?(.+?) تماس بگیر$'),
    openEn: re('^(?:please )?(?:open|launch|start|run)(?![' + L + ']) (?:up )?(?:the )?(.+)$'),
    openFa: re('^(.+?)(?: (?:را|رو))? باز ?کن$'),
  };
  const first = (t, ...rxs) => { for (const r of rxs) { const m = r.exec(t); if (m) return m; } return null; };

  function parse(raw) {
    const t = stripWake(normalize(raw));
    if (!t) return null;
    let m;
    if ((m = first(t, RX.noteEn, RX.noteFa))) { const x = trimEdges(m[1]); return x ? { type: 'note', text: x } : need('note'); }
    if ((m = first(t, RX.remindEn, RX.remindFa))) {
      const body = m[1]; const tm = findTime(body);
      const title = trimEdges(tm ? body.slice(0, tm.start) + body.slice(tm.end) : body);
      return title ? { type: 'reminder', title, hour: tm ? tm.hour : null, minute: tm ? tm.minute : null } : need('reminder');
    }
    if (RX.alarm.test(t)) { const tm = findTime(t); return tm ? { type: 'alarm', hour: tm.hour, minute: tm.minute } : need('alarm'); }
    if ((m = first(t, RX.remEn, RX.remFa, RX.remFa2))) { const x = trimEdges(m[1]); return x ? { type: 'remember', text: x } : need('remember'); }
    if ((m = first(t, RX.shareEn, RX.shareFa))) { const x = trimEdges(m[1]); return x ? { type: 'share', text: x } : need('share'); }
    if ((m = first(t, RX.searchEn, RX.searchFa, RX.searchFa2))) { const x = trimEdges(m[1]); return x ? { type: 'search', query: x } : need('search'); }
    if ((m = first(t, RX.dialEn, RX.dialFa))) { const d = m[1].replace(/[^\d+]/g, ''); return { type: 'dial', number: d.replace(/\D/g, '').length >= 3 ? d : null }; }
    if ((m = first(t, RX.openEn, RX.openFa))) {
      let target = trimEdges(m[1]).replace(/ (app|application)$/, '').replace(/^(برنامه|اپ) /, '');
      target = trimEdges(target);
      if (!target) return need('app');
      if (BROWSER.includes(target)) return { type: 'browser' };
      if (SETTINGS.includes(target)) return { type: 'settings' };
      if (DIALER.includes(target)) return { type: 'dial', number: null };
      return { type: 'open_app', query: target, app: findApp(target) };
    }
    return null;
  }

  const YES = ['yes', 'yeah', 'yep', 'sure', 'ok', 'okay', 'confirm', 'go ahead', 'do it', 'بله', 'آره', 'اره', 'باشه', 'تایید', 'انجام بده', 'حتما'];
  const NO = ['no', 'nope', 'cancel', 'stop', 'never mind', 'نه', 'خیر', 'نخیر', 'لغو', 'بیخیال', 'انصراف'];
  function confirmation(raw) {
    const t = stripWake(normalize(raw)).replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();
    if (YES.some((w) => t === w || t.startsWith(w + ' '))) return 'yes';
    if (NO.some((w) => t === w || t.startsWith(w + ' '))) return 'no';
    return null;
  }

  const api = { isWake, normalize, stripWake, parse, confirmation, findApp, APPS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AmiParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
