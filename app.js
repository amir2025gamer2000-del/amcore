/* Amicore web – UI, voice, AI. Needs parser.js loaded first. Chrome (Android) recommended. */
(function () {
  'use strict';
  const P = window.AmiParser;
  const $ = (id) => document.getElementById(id);

  // ---------------------------------------------------------------- i18n
  const T = {
    fa: {
      greet: 'سلام، من امیکور هستم', greetSub: 'امروز چطور می‌توانم کمک کنم؟', ph: 'پیام به امیکور',
      home: 'خانه', history: 'تاریخچه', memory: 'حافظه', tools: 'ابزارها', tasks: 'کارها', settings: 'تنظیمات',
      s_idle: 'برای صحبت روی گوی بزنید', s_listening: 'در حال گوش دادن…', s_processing: 'در حال فکر کردن…',
      s_speaking: 'در حال صحبت – برای قطع کردن بزنید', s_error: 'مشکلی پیش آمد',
      qa: [['یوتیوب', 'یوتیوب را باز کن'], ['اینستاگرام', 'اینستاگرام را باز کن'], ['واتساپ', 'واتساپ را باز کن'], ['تلگرام', 'تلگرام را باز کن'], ['جستجو', 'جستجو کن ']],
      wakeOff: '🔔 فعال‌سازی «سلام امیکور»', wakeOn: '🔔 «سلام امیکور» روشن است – برای خاموش کردن بزنید', s_wake: 'منتظر «سلام امیکور» هستم…',
      wakeNote: 'برای کار کردن، این صفحه باید باز و صفحه گوشی روشن بماند (برنامه صفحه را روشن نگه می‌دارد).',
      noSR: 'مرورگر شما تشخیص گفتار را پشتیبانی نمی‌کند. از Chrome اندروید استفاده کنید.',
      micDenied: 'دسترسی به میکروفون داده نشد. در تنظیمات مرورگر آن را مجاز کنید.',
      srError: 'تشخیص گفتار ناموفق بود (%1).',
      opening: '%1 را آماده می‌کنم. دکمه زیر را بزنید.', openBtn: 'باز کردن %1',
      notFound: 'برنامه‌ای با نام «%1» را نمی‌شناسم.',
      noCalc: 'نسخه وب نمی‌تواند ماشین‌حساب را باز کند. برای این کار از نسخه اندروید (APK) استفاده کنید.',
      noSettings: 'نسخه وب نمی‌تواند تنظیمات اندروید را باز کند. از نسخه اندروید (APK) استفاده کنید.',
      noAlarm: 'نسخه وب نمی‌تواند آلارم بگذارد. از نسخه اندروید (APK) یا برنامه ساعت استفاده کنید.',
      browser: 'مرورگر همین الان باز است.', searchTxt: 'جستجوی «%1» را آماده می‌کنم.', searchBtn: 'جستجو در گوگل',
      dial: 'شماره‌گیر را آماده می‌کنم.', dialBtn: 'شماره‌گیر', noteSaved: 'یادداشت ذخیره شد.',
      reminderTxt: 'یادآوری را در تقویم گوگل آماده می‌کنم.', reminderBtn: 'افزودن به تقویم',
      shareTxt: 'دکمه زیر را بزنید تا منوی اشتراک‌گذاری باز شود.', shareBtn: 'اشتراک‌گذاری',
      confirmShare: 'این متن را به اشتراک می‌گذارم: «%1». ادامه دهم؟', confirmRem: 'این مورد در حافظه ذخیره شود: «%1»؟',
      cancelled: 'باشه، لغو شد.', remembered: 'باشه، به خاطر می‌سپارم.',
      memOff: 'حافظه خاموش است. از بخش حافظه آن را روشن کنید.',
      need: { note: 'یادداشت چه متنی داشته باشد؟', alarm: 'آلارم برای چه ساعتی باشد؟', app: 'کدام برنامه را باز کنم؟', search: 'دنبال چه چیزی بگردم؟',
        share: 'چه متنی را به اشتراک بگذارم؟', reminder: 'درباره چه چیزی یادآوری کنم؟', remember: 'چه چیزی را به خاطر بسپارم؟' },
      listening: 'گوش می‌دهم. چطور می‌توانم کمک کنم؟',
      setupNeeded: 'هوش مصنوعی هنوز تنظیم نشده است. از بخش تنظیمات یکی از حالت‌های اتصال را انتخاب کنید.',
      netErr: 'به سرویس هوش مصنوعی دسترسی ندارم. اینترنت و تنظیمات را بررسی کنید.', httpErr: 'سرویس هوش مصنوعی خطا داد (کد %1).',
      badResp: 'پاسخ سرویس هوش مصنوعی قابل فهم نبود.', httpsOnly: 'آدرس باید با https:// شروع شود.',
      empty: 'هنوز چیزی نیست.', newChat: 'گفتگوی جدید', del: 'حذف', clearAll: 'پاک کردن همه', confirmAsk: 'مطمئن هستید؟ این کار قابل بازگشت نیست.',
      lang: 'زبان', aiMode: 'اتصال هوش مصنوعی', mNone: 'بدون هوش مصنوعی (فقط دستورها)', mBackend: 'سرور شخصی من (امن‌تر)', mAnthropic: 'کلید Anthropic (فقط استفاده شخصی)',
      url: 'آدرس سرور (https://…)', token: 'توکن دسترسی', apiKey: 'کلید API (فقط روی همین گوشی ذخیره می‌شود)', model: 'مدل', saved: 'ذخیره شد.',
      test: 'آزمایش اتصال', ok: 'اتصال برقرار شد.', fail: 'اتصال ناموفق بود.',
      voiceSec: 'صدا', speed: 'سرعت گفتار', voice: 'صدا', defVoice: 'پیش‌فرض', continuous: 'گفتگوی پیوسته', continuousD: 'بعد از پاسخ، برای سؤال بعدی گوش بده',
      memOn: 'استفاده از حافظه', memOnD: 'فقط وقتی بگویید «به خاطر بسپار …» چیزی ذخیره می‌شود. موارد ذخیره‌شده به سرویس هوش مصنوعی ارسال می‌شوند.',
      addMem: 'افزودن', memPh: 'مورد جدید…', notes: 'یادداشت‌ها', memories: 'حافظه',
      install: 'نصب برنامه', installHelp: 'اگر دکمه نصب دیده نشد: در Chrome منوی ⋮ ← «Install app» یا «افزودن به صفحه اصلی».',
      limitsT: 'محدودیت‌های نسخه وب',
      limits: 'نسخه وب مثل یک برنامه نصب می‌شود، ولی مرورگر اجازه نمی‌دهد: کلمه «سلام امیکور» در پس‌زمینه یا با صفحه خاموش شنیده شود، آلارم یا ماشین‌حساب باز شود، یا کاشی تنظیمات سریع ساخته شود. بازکردن برنامه‌ها از طریق لینک انجام می‌شود و نیاز به یک لمس دارد. برای این قابلیت‌ها از نسخه اندروید (APK) استفاده کنید. گفتار فارسی/انگلیسی توسط سرویس گفتار Chrome انجام می‌شود و ممکن است صدا به Google ارسال شود.',
      wipe: 'حذف همه داده‌های من', privacy: 'حریم خصوصی', privacyT: 'تاریخچه، حافظه و تنظیمات فقط در مرورگر همین گوشی ذخیره می‌شوند. هیچ کلیدی در کد برنامه وجود ندارد.',
    },
    en: {
      greet: "Hello, I'm Amicore", greetSub: 'How can I help you today?', ph: 'Message Amicore',
      home: 'Home', history: 'History', memory: 'Memory', tools: 'Tools', tasks: 'Tasks', settings: 'Settings',
      s_idle: 'Tap the orb to talk', s_listening: 'Listening…', s_processing: 'Thinking…', s_speaking: 'Speaking – tap to interrupt', s_error: 'Something went wrong',
      qa: [['YouTube', 'open YouTube'], ['Instagram', 'open Instagram'], ['WhatsApp', 'open WhatsApp'], ['Telegram', 'open Telegram'], ['Search', 'search for ']],
      wakeOff: '🔔 Enable “Hi Amicore”', wakeOn: '🔔 “Hi Amicore” is on – tap to turn off', s_wake: 'Waiting for “Hi Amicore”…',
      wakeNote: 'Works only while this page is open and the screen is on (the app keeps the screen awake).',
      noSR: "Your browser doesn't support speech recognition. Use Chrome on Android.",
      micDenied: 'Microphone access was denied. Allow it in the browser settings.',
      srError: 'Speech recognition failed (%1).',
      opening: 'Getting %1 ready. Tap the button below.', openBtn: 'Open %1', notFound: "I don't know an app called “%1”.",
      noCalc: "The web version can't open the calculator. Use the Android app (APK) for that.",
      noSettings: "The web version can't open Android settings. Use the Android app (APK).",
      noAlarm: "The web version can't set alarms. Use the Android app (APK) or your clock app.",
      browser: "You're already in the browser.", searchTxt: 'Getting the search for “%1” ready.', searchBtn: 'Search on Google',
      dial: 'Getting the dialer ready.', dialBtn: 'Dialer', noteSaved: 'Note saved.',
      reminderTxt: 'Getting the reminder ready in Google Calendar.', reminderBtn: 'Add to calendar',
      shareTxt: 'Tap the button below to open the share sheet.', shareBtn: 'Share',
      confirmShare: 'I\'ll share this text: “%1”. Should I go ahead?', confirmRem: 'Save this to memory: “%1”?',
      cancelled: 'Okay, cancelled.', remembered: "Okay, I'll remember that.",
      memOff: 'Memory is off. Turn it on in the Memory tab.',
      need: { note: 'What should the note say?', alarm: 'What time should the alarm be?', app: 'Which app should I open?', search: 'What should I search for?',
        share: 'What text should I share?', reminder: 'What should I remind you about?', remember: 'What should I remember?' },
      listening: "I'm listening. How can I help?",
      setupNeeded: "AI isn't set up yet. Choose a connection mode in Settings.",
      netErr: "I couldn't reach the AI service. Check your connection and settings.", httpErr: 'The AI service returned an error (code %1).',
      badResp: "The AI service sent a reply I couldn't understand.", httpsOnly: 'The address must start with https://',
      empty: 'Nothing here yet.', newChat: 'New chat', del: 'Delete', clearAll: 'Clear all', confirmAsk: "Are you sure? This can't be undone.",
      lang: 'Language', aiMode: 'AI connection', mNone: 'No AI (commands only)', mBackend: 'My own server (safer)', mAnthropic: 'Anthropic key (personal use only)',
      url: 'Server address (https://…)', token: 'Access token', apiKey: 'API key (stored only on this phone)', model: 'Model', saved: 'Saved.',
      test: 'Test connection', ok: 'Connected.', fail: 'Connection failed.',
      voiceSec: 'Voice', speed: 'Speech speed', voice: 'Voice', defVoice: 'Default', continuous: 'Continuous conversation', continuousD: 'After answering, keep listening for a follow-up',
      memOn: 'Use saved memory', memOnD: 'Things are saved only when you say “remember …”. Saved items are sent to the AI service as context.',
      addMem: 'Add', memPh: 'New item…', notes: 'Notes', memories: 'Memory',
      install: 'Install app', installHelp: 'If there is no install button: in Chrome tap ⋮ → “Install app” or “Add to Home screen”.',
      limitsT: 'Web version limits',
      limits: "The web version installs like an app, but the browser doesn't allow: hearing “Hi Amicore” in the background or with the screen off, opening the calculator or setting alarms, or a Quick Settings tile. Apps open through links and need one tap. Use the Android app (APK) for those. Persian/English speech is handled by Chrome's speech service and audio may be sent to Google.",
      wipe: 'Delete all my data', privacy: 'Privacy', privacyT: 'History, memory and settings are stored only in this phone\'s browser. No key is stored in the app code.',
    },
  };

  // ---------------------------------------------------------------- storage
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? d : v; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full/blocked */ } },
  };
  let S = Object.assign({ lang: 'fa', mode: 'none', url: '', token: '', apiKey: '', model: 'claude-sonnet-5-5', speed: 1, voice: '', continuous: true, memoryOn: false }, LS.get('settings', {}));
  let convs = LS.get('convs', []);
  let mem = LS.get('mem', []);
  let notes = LS.get('notes', []);
  let tasks = LS.get('tasks', []);
  let activeId = null;
  const save = () => { LS.set('settings', S); LS.set('convs', convs); LS.set('mem', mem); LS.set('notes', notes); LS.set('tasks', tasks); };
  const tr = (k, ...a) => { let s = k.split('.').reduce((o, p) => (o ? o[p] : undefined), T[S.lang]); if (typeof s !== 'string') return s; a.forEach((v, i) => { s = s.replace('%' + (i + 1), v); }); return s; };

  // ---------------------------------------------------------------- state & UI
  let state = 'idle';
  let wakeOn = false; let wakeLock = null;
  let tab = 'home';
  const setState = (s, errText) => {
    state = s;
    $('orb').className = s === 'idle' ? '' : s;
    $('status').textContent = s === 'error' ? (errText || tr('s_error')) : tr(s === 'idle' && wakeOn ? 's_wake' : 's_' + s);
    $('status').style.color = s === 'error' ? 'var(--err)' : 'var(--cyan)';
    if (s !== 'listening') $('partial').textContent = '';
  };
  const active = () => convs.find((c) => c.id === activeId);

  function addMsg(role, text, extra) {
    let c = active();
    if (!c) { c = { id: Date.now(), title: String(text).slice(0, 40), updated: Date.now(), messages: [] }; convs.unshift(c); activeId = c.id; }
    c.messages.push({ role, text });
    c.updated = Date.now();
    save();
    renderMsgs(extra);
  }
  function renderMsgs(extra) {
    const box = $('msgs'); box.textContent = '';
    const c = active();
    (c ? c.messages : []).forEach((m, i, arr) => {
      const d = document.createElement('div'); d.className = 'b ' + m.role; d.textContent = m.text;
      if (extra && i === arr.length - 1 && m.role === 'assistant') {
        if (extra.href) { const a = document.createElement('a'); a.className = 'btn'; a.href = extra.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = extra.label; d.appendChild(document.createElement('br')); d.appendChild(a); }
        if (extra.share) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = extra.label; b.onclick = () => (navigator.share ? navigator.share({ text: extra.share }).catch(() => {}) : navigator.clipboard && navigator.clipboard.writeText(extra.share)); d.appendChild(document.createElement('br')); d.appendChild(b); }
      }
      box.appendChild(d);
    });
    $('s-home').parentElement.scrollTop = $('s-home').parentElement.scrollHeight;
  }

  function applyLang() {
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'fa' ? 'rtl' : 'ltr';
    $('greet').textContent = tr('greet'); $('greetSub').textContent = tr('greetSub'); $('input').placeholder = tr('ph');
    const tabs = $('tabs'); tabs.textContent = '';
    [['home', 'home'], ['history', 'history'], ['memory', 'memory'], ['tools', 'tools'], ['tasks', 'tasks'], ['settings', 'settings']].forEach(([id, k]) => {
      const b = document.createElement('button'); b.textContent = tr(k); b.className = tab === id ? 'on' : ''; b.onclick = () => showTab(id); tabs.appendChild(b);
    });
    const chips = $('chips'); chips.textContent = '';
    tr('qa').forEach(([label, cmd]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = label; b.onclick = () => { if (cmd.endsWith(' ')) { $('input').value = cmd; $('input').focus(); } else submit(cmd, false); }; chips.appendChild(b); });
    updateWakeUI();
    setState(state === 'error' ? 'idle' : state);
    renderMsgs(); if (tab !== 'home') renderTab(tab);
  }
  function showTab(id) {
    tab = id;
    ['home', 'history', 'memory', 'tools', 'tasks', 'settings'].forEach((x) => $('s-' + x).classList.toggle('on', x === id));
    document.querySelectorAll('#tabs button').forEach((b, i) => b.classList.toggle('on', ['home', 'history', 'memory', 'tools', 'tasks', 'settings'][i] === id));
    document.querySelector('form').style.display = id === 'home' ? 'flex' : 'none';
    if (id !== 'home') renderTab(id);
  }
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach((k) => e.append(k)); return e; };
  function confirmDo(fn) { if (window.confirm(tr('confirmAsk'))) fn(); }

  function renderTab(id) {
    const root = $('s-' + id); root.textContent = '';
    if (id === 'history') {
      root.append(el('button', { className: 'btn2', textContent: '＋ ' + tr('newChat'), onclick: () => { activeId = null; renderMsgs(); showTab('home'); } }));
      if (convs.length) root.append(el('button', { className: 'btn2 danger', textContent: tr('clearAll'), onclick: () => confirmDo(() => { convs = []; activeId = null; save(); renderMsgs(); renderTab('history'); }) }));
      if (!convs.length) root.append(el('p', { className: 'sub', textContent: tr('empty') }));
      convs.forEach((c) => {
        const row = el('div', { className: 'row' });
        const info = el('div', {}, [el('div', { textContent: c.title }), el('small', { textContent: new Date(c.updated).toLocaleString(S.lang === 'fa' ? 'fa-IR' : undefined) })]);
        info.style.cursor = 'pointer'; info.onclick = () => { activeId = c.id; renderMsgs(); showTab('home'); };
        row.append(info, el('button', { className: 'ic', textContent: '🗑', ariaLabel: tr('del'), onclick: () => { convs = convs.filter((x) => x.id !== c.id); if (activeId === c.id) activeId = null; save(); renderMsgs(); renderTab('history'); } }));
        root.append(row);
      });
    }
    if (id === 'memory') {
      const sw = el('input', { type: 'checkbox', checked: S.memoryOn, onchange: (e) => { S.memoryOn = e.target.checked; save(); } });
      root.append(el('div', { className: 'row' }, [el('div', {}, [el('div', { textContent: tr('memOn') }), el('small', { textContent: tr('memOnD') })]), sw]));
      const inp = el('input', { className: 'in', placeholder: tr('memPh') });
      root.append(el('div', { style: 'margin-top:12px' }, [inp, el('button', { className: 'btn2', textContent: tr('addMem'), onclick: () => { if (inp.value.trim()) { mem.push(inp.value.trim()); save(); renderTab('memory'); } } })]));
      root.append(el('h3', { textContent: tr('memories') }));
      if (!mem.length) root.append(el('p', { className: 'sub', textContent: tr('empty') }));
      mem.forEach((m, i) => root.append(el('div', { className: 'row' }, [el('div', { textContent: m }), el('button', { className: 'ic', textContent: '🗑', onclick: () => { mem.splice(i, 1); save(); renderTab('memory'); } })])));
      root.append(el('h3', { textContent: tr('notes') }));
      if (!notes.length) root.append(el('p', { className: 'sub', textContent: tr('empty') }));
      notes.forEach((m, i) => root.append(el('div', { className: 'row' }, [el('div', { textContent: m }), el('button', { className: 'ic', textContent: '🗑', onclick: () => { notes.splice(i, 1); save(); renderTab('memory'); } })])));
    }

    if (id === 'tools') {
      root.append(el('h2', { textContent: S.lang === 'fa' ? 'جعبه ابزار امیکور' : 'Amicore toolkit' }));
      root.append(el('p', { className: 'sub', textContent: S.lang === 'fa' ? 'ابزارهای سبک و کاربردی، بدون نیاز به نصب برنامه جداگانه.' : 'Simple everyday tools, built right into your assistant.' }));
      const grid = el('div', { className: 'tool-grid' });
      const calc = el('div', { className: 'feature-card' });
      calc.append(el('div', { className: 'feature-icon', textContent: '🧮' }), el('h3', { textContent: S.lang === 'fa' ? 'ماشین‌حساب' : 'Calculator' }), el('p', { textContent: S.lang === 'fa' ? 'محاسبات روزمره با پشتیبانی از پرانتز.' : 'Everyday calculations with parentheses.' }));
      const calcIn = el('input', { className: 'in', dir: 'ltr', placeholder: '125 * (4 + 2)' });
      const calcOut = el('div', { className: 'tool-output', textContent: '—' });
      const calcRun = () => { const v = calcIn.value.trim(); if (!v || !/^[0-9+\-*/().%\s]+$/.test(v)) { calcOut.textContent = S.lang === 'fa' ? 'عبارت نامعتبر' : 'Invalid expression'; return; } try { const n = Function('"use strict"; return (' + v + ')')(); calcOut.textContent = Number.isFinite(n) ? String(Number(n.toFixed(8))) : '—'; } catch { calcOut.textContent = S.lang === 'fa' ? 'خطا در محاسبه' : 'Calculation error'; } };
      calc.append(calcIn, el('button', { className: 'btn2 wide-btn', textContent: S.lang === 'fa' ? 'محاسبه' : 'Calculate', onclick: calcRun }), calcOut);
      const focus = el('div', { className: 'feature-card' });
      focus.append(el('div', { className: 'feature-icon', textContent: '⏳' }), el('h3', { textContent: S.lang === 'fa' ? 'تایمر تمرکز' : 'Focus timer' }), el('p', { textContent: S.lang === 'fa' ? '۲۵ دقیقه تمرکز و سپس استراحت.' : 'A 25-minute focus session followed by a break.' }));
      const timerOut = el('div', { className: 'tool-output', textContent: '25:00' });
      const timerBtns = el('div', { className: 'inline-tools' });
      const start = el('button', { className: 'btn2', textContent: S.lang === 'fa' ? 'شروع' : 'Start' });
      const reset = el('button', { className: 'btn2', textContent: S.lang === 'fa' ? 'بازنشانی' : 'Reset' });
      let remaining = 25 * 60, timerId = null;
      const paint = () => { timerOut.textContent = String(Math.floor(remaining/60)).padStart(2,'0') + ':' + String(remaining%60).padStart(2,'0'); };
      start.onclick = () => { if (timerId) { clearInterval(timerId); timerId = null; start.textContent = S.lang === 'fa' ? 'ادامه' : 'Resume'; return; } start.textContent = S.lang === 'fa' ? 'توقف' : 'Pause'; timerId = setInterval(() => { remaining--; paint(); if (remaining <= 0) { clearInterval(timerId); timerId = null; start.textContent = S.lang === 'fa' ? 'شروع دوباره' : 'Start again'; if (navigator.vibrate) navigator.vibrate([180,80,180]); } }, 1000); };
      reset.onclick = () => { clearInterval(timerId); timerId = null; remaining = 25*60; paint(); start.textContent = S.lang === 'fa' ? 'شروع' : 'Start'; };
      timerBtns.append(start, reset); focus.append(timerOut, timerBtns);
      const quick = el('div', { className: 'feature-card' });
      quick.append(el('div', { className: 'feature-icon', textContent: '🔎' }), el('h3', { textContent: S.lang === 'fa' ? 'جستجوی سریع' : 'Quick search' }), el('p', { textContent: S.lang === 'fa' ? 'عبارتت را در وب جستجو کن.' : 'Search the web for anything.' }));
      const searchIn = el('input', { className: 'in', placeholder: S.lang === 'fa' ? 'چی جستجو کنم؟' : 'What should I search?' });
      quick.append(searchIn, el('button', { className: 'btn2 wide-btn', textContent: S.lang === 'fa' ? 'جستجو در گوگل' : 'Search Google', onclick: () => { if (searchIn.value.trim()) window.open('https://www.google.com/search?q='+encodeURIComponent(searchIn.value.trim()), '_blank', 'noopener'); } }));
      const exportCard = el('div', { className: 'feature-card' });
      exportCard.append(el('div', { className: 'feature-icon', textContent: '📦' }), el('h3', { textContent: S.lang === 'fa' ? 'پشتیبان‌گیری' : 'Backup' }), el('p', { textContent: S.lang === 'fa' ? 'از گفتگوها، کارها، یادداشت‌ها و تنظیمات خروجی بگیر.' : 'Export your chats, tasks, notes and settings.' }));
      exportCard.append(el('button', { className: 'btn2 wide-btn', textContent: S.lang === 'fa' ? 'دانلود فایل پشتیبان' : 'Download backup', onclick: () => { const data = { settings: S, convs, mem, notes, tasks, exportedAt: new Date().toISOString() }; const blob = new Blob([JSON.stringify(data,null,2)], {type:'application/json'}); const a = el('a', { href: URL.createObjectURL(blob), download: 'amicore-backup.json' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } }));
      grid.append(calc, focus, quick, exportCard); root.append(grid);
    }
    if (id === 'tasks') {
      root.append(el('h2', { textContent: S.lang === 'fa' ? 'فهرست کارها' : 'Task planner' }));
      root.append(el('p', { className: 'sub', textContent: S.lang === 'fa' ? 'کارهای روزانه‌ات را ثبت کن و انجام‌شده‌ها را علامت بزن.' : 'Capture tasks and mark them complete as you go.' }));
      const input = el('input', { className: 'in', placeholder: S.lang === 'fa' ? 'یک کار جدید بنویس…' : 'Add a task…' });
      const add = () => { const v=input.value.trim(); if (!v) return; tasks.unshift({id:Date.now(), text:v, done:false, created:Date.now()}); save(); renderTab('tasks'); };
      const addBtn = el('button', { className: 'btn2', textContent: S.lang === 'fa' ? '+ افزودن کار' : '+ Add task', onclick:add });
      input.onkeydown = (e) => { if(e.key==='Enter') add(); };
      root.append(el('div', { className:'inline-tools' }, [input, addBtn]));
      const remaining = tasks.filter(t=>!t.done).length;
      root.append(el('div', { className:'note', textContent: S.lang==='fa' ? `${remaining} کار باقی‌مانده از ${tasks.length} کار` : `${remaining} tasks remaining out of ${tasks.length}` }));
      if (!tasks.length) root.append(el('p', { className:'sub', textContent: S.lang==='fa' ? 'هنوز کاری اضافه نکرده‌ای.' : 'No tasks yet.' }));
      tasks.forEach((t) => {
        const item = el('div', { className:'task-item' + (t.done?' done':'') });
        const check = el('input', { type:'checkbox', checked:t.done, onchange:(e)=>{t.done=e.target.checked;save();renderTab('tasks');} });
        item.append(check, el('div', { className:'task-label', textContent:t.text }), el('button', { className:'ic', textContent:'×', ariaLabel:'Delete task', onclick:()=>{tasks=tasks.filter(x=>x.id!==t.id);save();renderTab('tasks');} }));
        root.append(item);
      });
      if (tasks.some(t=>t.done)) root.append(el('button', { className:'btn2 danger', textContent:S.lang==='fa'?'حذف کارهای انجام‌شده':'Clear completed', onclick:()=>{tasks=tasks.filter(t=>!t.done);save();renderTab('tasks');} }));
    }

    if (id === 'settings') renderSettings(root);
  }

  let deferredInstall = null;
  function renderSettings(root) {
    const sel = (opts, val, on) => { const s = el('select', { onchange: (e) => on(e.target.value) }); opts.forEach(([v, l]) => s.append(el('option', { value: v, textContent: l, selected: v === val }))); return s; };
    root.append(el('label', { className: 'f', textContent: tr('lang') }), sel([['fa', 'فارسی'], ['en', 'English']], S.lang, (v) => { S.lang = v; save(); applyLang(); renderTab('settings'); }));

    root.append(el('label', { className: 'f', textContent: tr('aiMode') }), sel([['none', tr('mNone')], ['backend', tr('mBackend')], ['anthropic', tr('mAnthropic')]], S.mode, (v) => { S.mode = v; save(); renderTab('settings'); }));
    const field = (key, label, type = 'text') => { root.append(el('label', { className: 'f', textContent: label })); root.append(el('input', { className: 'in', type, value: S[key], dir: 'ltr', autocomplete: 'off', onchange: (e) => { S[key] = e.target.value.trim(); save(); } })); };
    if (S.mode === 'backend') { field('url', tr('url'), 'url'); field('token', tr('token'), 'password'); }
    if (S.mode === 'anthropic') { field('apiKey', tr('apiKey'), 'password'); field('model', tr('model')); }
    if (S.mode !== 'none') {
      const out = el('p', { className: 'sub' });
      root.append(el('button', { className: 'btn2', textContent: tr('test'), onclick: async () => { out.textContent = '…'; out.textContent = (await testConnection()) ? tr('ok') : tr('fail'); } }), out);
    }

    root.append(el('h3', { textContent: tr('voiceSec') }));
    root.append(el('label', { className: 'f', textContent: tr('speed') + ' (' + S.speed.toFixed(1) + ')' }));
    root.append(el('input', { type: 'range', min: 0.5, max: 1.5, step: 0.1, value: S.speed, style: 'width:100%', onchange: (e) => { S.speed = parseFloat(e.target.value); save(); renderTab('settings'); } }));
    const voices = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^(fa|en)/i.test(v.lang));
    root.append(el('label', { className: 'f', textContent: tr('voice') }), sel([['', tr('defVoice')], ...voices.map((v) => [v.name, v.name + ' (' + v.lang + ')'])], S.voice, (v) => { S.voice = v; save(); }));
    root.append(el('div', { className: 'row' }, [el('div', {}, [el('div', { textContent: tr('continuous') }), el('small', { textContent: tr('continuousD') })]), el('input', { type: 'checkbox', checked: S.continuous, onchange: (e) => { S.continuous = e.target.checked; save(); } })]));

    root.append(el('h3', { textContent: tr('install') }));
    if (deferredInstall) root.append(el('button', { className: 'btn2', textContent: tr('install'), onclick: () => { deferredInstall.prompt(); deferredInstall = null; renderTab('settings'); } }));
    root.append(el('div', { className: 'note', textContent: tr('installHelp') }));
    root.append(el('h3', { textContent: tr('limitsT') }), el('div', { className: 'note', textContent: tr('limits') }));
    root.append(el('h3', { textContent: tr('privacy') }), el('div', { className: 'note', textContent: tr('privacyT') }));
    root.append(el('button', { className: 'btn2 danger', textContent: tr('wipe'), onclick: () => confirmDo(() => { convs = []; mem = []; notes = []; tasks = []; activeId = null; save(); renderMsgs(); renderTab('settings'); }) }));
  }

  // ---------------------------------------------------------------- AI
  const httpsOk = (u) => /^https:\/\//i.test(u || '');
  function sysPrompt() {
    const lang = S.lang === 'fa' ? 'Persian (Farsi)' : 'English';
    let p = 'You are Amicore, a friendly voice assistant. Replies are spoken aloud: keep them short, natural, no markdown. Reply in ' + lang + '.';
    if (S.memoryOn && mem.length) p += '\nThings the user asked you to remember:\n- ' + mem.join('\n- ');
    return p;
  }
  function chatTurns() {
    const c = active(); const out = [];
    (c ? c.messages : []).slice(-20).forEach((m) => { if (out.length && out[out.length - 1].role === m.role) out[out.length - 1].content += '\n' + m.text; else out.push({ role: m.role, content: m.text }); });
    while (out.length && out[0].role !== 'user') out.shift();
    return out;
  }
  class AiError extends Error { constructor(kind, code) { super(kind); this.kind = kind; this.code = code; } }
  async function askAI() {
    if (S.mode === 'none' || (S.mode === 'backend' && !S.url) || (S.mode === 'anthropic' && !S.apiKey)) throw new AiError('config');
    let res;
    try {
      if (S.mode === 'backend') {
        if (!httpsOk(S.url)) throw new AiError('https');
        res = await fetch(S.url.replace(/\/$/, '') + '/v1/chat', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + S.token },
          body: JSON.stringify({ language: S.lang, memories: S.memoryOn ? mem : [], messages: chatTurns() }) });
      } else {
        res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
          headers: { 'content-type': 'application/json', 'x-api-key': S.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
          body: JSON.stringify({ model: S.model, max_tokens: 1024, system: sysPrompt(), messages: chatTurns() }) });
      }
    } catch (e) { if (e instanceof AiError) throw e; throw new AiError('net'); }
    if (!res.ok) throw new AiError('http', res.status);
    let j; try { j = await res.json(); } catch { throw new AiError('bad'); }
    if (S.mode === 'backend') return String(j.reply || '').trim();
    return (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
  }
  async function testConnection() {
    try {
      if (S.mode === 'backend') { if (!httpsOk(S.url)) return false; const r = await fetch(S.url.replace(/\/$/, '') + '/v1/ping', { headers: { authorization: 'Bearer ' + S.token } }); return r.ok; }
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': S.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: S.model, max_tokens: 5, messages: [{ role: 'user', content: 'hi' }] }) });
      return r.ok;
    } catch { return false; }
  }

  // ---------------------------------------------------------------- commands
  let pending = null;
  const enc = encodeURIComponent;
  function runCommand(c) {
    switch (c.type) {
      case 'need': return { text: tr('need.' + c.what) };
      case 'open_app':
        if (!c.app) return { text: tr('notFound', c.query) };
        if (!c.app.url) return { text: tr('noCalc') };
        return { text: tr('opening', c.query), extra: { href: c.app.url, label: tr('openBtn', c.query) } };
      case 'browser': return { text: tr('browser') };
      case 'settings': return { text: tr('noSettings') };
      case 'alarm': return { text: tr('noAlarm') };
      case 'search': return { text: tr('searchTxt', c.query), extra: { href: 'https://www.google.com/search?q=' + enc(c.query), label: tr('searchBtn') } };
      case 'dial': return { text: tr('dial'), extra: { href: 'tel:' + (c.number || ''), label: tr('dialBtn') } };
      case 'note': notes.unshift(c.text); save(); return { text: tr('noteSaved') };
      case 'reminder': {
        let href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + enc(c.title);
        if (c.hour !== null) {
          const d = new Date(); d.setHours(c.hour, c.minute, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
          const e = new Date(d.getTime() + 30 * 60000); const f = (x) => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00';
          href += '&dates=' + f(d) + '/' + f(e);
        }
        return { text: tr('reminderTxt'), extra: { href, label: tr('reminderBtn') } };
      }
      case 'share': return { text: tr('shareTxt'), extra: { share: c.text, label: tr('shareBtn') } };
      case 'remember':
        if (!S.memoryOn) return { text: tr('memOff') };
        mem.push(c.text); save(); return { text: tr('remembered') };
    }
    return { text: '' };
  }

  async function respond(text) {
    if (pending) {
      const p = pending; pending = null; const a = P.confirmation(text);
      if (a === 'yes') return runCommand(p);
      if (a === 'no') return { text: tr('cancelled') };
    }
    const cmd = P.parse(text);
    if (cmd) {
      if (cmd.type === 'share' || cmd.type === 'remember') { pending = cmd; return { text: tr(cmd.type === 'share' ? 'confirmShare' : 'confirmRem', cmd.text) }; }
      return runCommand(cmd);
    }
    try { return { text: (await askAI()) || tr('badResp') }; }
    catch (e) {
      if (!(e instanceof AiError)) return { text: tr('netErr') };
      return { text: e.kind === 'config' ? tr('setupNeeded') : e.kind === 'https' ? tr('httpsOnly') : e.kind === 'http' ? tr('httpErr', e.code) : e.kind === 'bad' ? tr('badResp') : tr('netErr') };
    }
  }

  async function submit(text, fromVoice) {
    text = String(text || '').trim(); if (!text) return;
    if (tab !== 'home') showTab('home');
    addMsg('user', text);
    setState('processing');
    if (fromVoice) $('partial').textContent = text;
    const r = await respond(text);
    if (!r.text) { afterSpeech(); return; }
    addMsg('assistant', r.text, r.extra);
    if (fromVoice) speak(r.text); else setState('idle');
  }

  // ---------------------------------------------------------------- voice
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null; let session = false; let utterSeq = 0; let forceListen = false;
  const hasPersian = (s) => /[\u0600-\u06FF]/.test(s);

  function stopRec() { if (rec) { rec.onresult = rec.onerror = rec.onend = null; try { rec.abort(); } catch { /* ignore */ } rec = null; } }
  function endSession() { session = false; forceListen = false; stopRec(); setState('idle'); if (wakeOn) setTimeout(listenWake, 300); }

  function listen() {
    if (!SR) { setState('error', tr('noSR')); setTimeout(endSession, 3000); return; }
    stopRec();
    rec = new SR(); rec.lang = S.lang === 'fa' ? 'fa-IR' : 'en-US'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    let got = false; const me = rec;
    rec.onresult = (e) => {
      if (rec !== me) return;
      let fin = '', tmp = '';
      for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) fin += r[0].transcript; else tmp += r[0].transcript; }
      if (tmp) $('partial').textContent = tmp;
      if (fin && !got) { got = true; stopRec(); submit(fin, true); }
    };
    rec.onerror = (e) => {
      if (rec !== me) return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { stopRec(); session = false; setState('error', tr('micDenied')); setTimeout(() => setState('idle'), 3500); }
      else if (e.error === 'no-speech' || e.error === 'aborted') endSession();
      else { stopRec(); session = false; setState('error', tr('srError', e.error)); setTimeout(() => setState('idle'), 3000); }
    };
    rec.onend = () => { if (rec === me && !got && state === 'listening') endSession(); };
    setState('listening');
    try { rec.start(); } catch { endSession(); }
  }

  function speak(text) {
    if (!window.speechSynthesis) { afterSpeech(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.slice(0, 3500));
    u.lang = hasPersian(text) ? 'fa-IR' : 'en-US'; u.rate = S.speed;
    const v = S.voice && speechSynthesis.getVoices().find((x) => x.name === S.voice && x.lang.slice(0, 2) === u.lang.slice(0, 2)); if (v) u.voice = v;
    const my = ++utterSeq;
    u.onend = u.onerror = () => { if (my === utterSeq && state === 'speaking') afterSpeech(); };
    setState('speaking'); speechSynthesis.speak(u);
  }
  function afterSpeech() { if (session && (S.continuous || forceListen)) { forceListen = false; listen(); } else endSession(); }


  // ---- "Hi Amicore" wake phrase (works only while the page is open and visible) ----
  function updateWakeUI() { const b = $('wakeBtn'); b.textContent = tr(wakeOn ? 'wakeOn' : 'wakeOff'); b.classList.toggle('on', wakeOn); $('wakeNote').textContent = tr('wakeNote'); }
  async function requestWakeLock() { try { if (navigator.wakeLock && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } } catch { /* not supported */ } }
  function releaseWakeLock() { try { if (wakeLock) wakeLock.release(); } catch { /* ignore */ } wakeLock = null; }
  function setWake(on) {
    if (on && !SR) { setState('error', tr('noSR')); setTimeout(() => setState('idle'), 3000); return; }
    wakeOn = on; updateWakeUI();
    if (on) { requestWakeLock(); if (!session) { setState('idle'); listenWake(); } }
    else { releaseWakeLock(); if (!session) { stopRec(); setState('idle'); } }
  }
  function listenWake() {
    if (!SR || !wakeOn || session) return;
    stopRec();
    const r = new SR(); rec = r;
    r.lang = S.lang === 'fa' ? 'fa-IR' : 'en-US'; r.continuous = true; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = (e) => {
      if (rec !== r) return;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        for (let k = 0; k < res.length; k++) {
          if (P.isWake(res[k].transcript)) { triggerWake(P.stripWake(P.normalize(res[k].transcript))); return; }
        }
      }
    };
    r.onerror = (e) => {
      if (rec !== r) return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { stopRec(); wakeOn = false; releaseWakeLock(); updateWakeUI(); setState('error', tr('micDenied')); setTimeout(() => setState('idle'), 3500); }
    };
    r.onend = () => { if (rec === r) { rec = null; if (wakeOn && !session) setTimeout(listenWake, 400); } };   // Chrome ends recognition periodically
    try { r.start(); } catch { setTimeout(listenWake, 1000); }
  }
  function triggerWake(rest) {
    stopRec(); session = true; forceListen = false;
    if (rest.length >= 2) submit(rest, true);                      // "Hi Amicore, open YouTube" in one breath
    else { forceListen = true; speak(tr('listening')); }            // "I'm listening" then wait for the command
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wakeOn) { requestWakeLock(); if (!session && !rec) listenWake(); } });

  function onOrb() {
    if (state === 'speaking') { utterSeq++; speechSynthesis.cancel(); session = true; listen(); }       // interrupt
    else if (state === 'listening' || state === 'processing') { utterSeq++; if (window.speechSynthesis) speechSynthesis.cancel(); endSession(); }
    else { session = true; forceListen = false; listen(); }
  }

  // ---------------------------------------------------------------- boot
  $('wakeBtn').onclick = () => setWake(!wakeOn);
  $('orb').onclick = onOrb; $('micBtn').onclick = onOrb;
  $('form').onsubmit = (e) => { e.preventDefault(); const v = $('input').value; $('input').value = ''; submit(v, false); };
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; const b = $('installBtn'); b.hidden = false; b.textContent = tr('install'); b.onclick = async () => { if (!deferredInstall) return; const promptEvent = deferredInstall; deferredInstall = null; b.hidden = true; try { await promptEvent.prompt(); await promptEvent.userChoice; } catch { /* browser handles unsupported prompt */ } }; });
  window.addEventListener('appinstalled', () => { deferredInstall = null; $('installBtn').hidden = true; });
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { if (tab === 'settings') renderTab('settings'); };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
  applyLang();
  window.__amicore = { submit, respond, setWake, get state() { return state; } }; // for tests
})();
