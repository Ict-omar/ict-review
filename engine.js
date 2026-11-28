/* ============================================================
   أكاديمي ICT — ${GRADE.label} | محرك التطبيق
   بيانات محلية على الجهاز فقط (localStorage) — يعمل بدون إنترنت
   ============================================================ */
const GRADE = Object.assign({ id: 'g4', label: 'الصف الرابع الابتدائي', short: 'الصف الرابع',
  subject: 'تكنولوجيا المعلومات والاتصالات', groups: ['أبطال مقر النادي', 'أبطال مقر الحلو', 'أبطال الأونلاين'] }, window.ICT_GRADE || {});
const BANK = ((window.BANKS || {})[GRADE.id] || []);
const LSKEY = 'ict.' + GRADE.id + '.v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pad2 = (n) => String(n).padStart(2, '0');
const nowTxt = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
const arNum = (n) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const ICO = {
  chart: '<path d="M4 20V11M10 20V4M16 20v-6M2 20h20"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.4-4.4"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-3.3 2.9-5.4 6.5-5.4s6.5 2.1 6.5 5.4"/><path d="M17 5.2a3.2 3.2 0 0 1 0 6.2"/><path d="M18.5 14.8c2 .8 3 2.4 3 4.4"/>',
  book: '<path d="M12 6.8C9.8 5 6.8 4.7 3.8 5.2v12.6c3-.5 6-.2 8.2 1.6 2.2-1.8 5.2-2.1 8.2-1.6V5.2c-3-.5-6-.2-8.2 1.6z"/><path d="M12 6.8v12.6"/>',
  repeat: '<path d="M4 10a6 6 0 0 1 6-6h8"/><path d="M15.5 1.5L18.5 4l-3 2.5"/><path d="M20 14a6 6 0 0 1-6 6H6"/><path d="M8.5 22.5L5.5 20l3-2.5"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2"/><path d="M9 2h6"/>',
  trophy: '<path d="M8 3h8v6a4 4 0 0 1-8 0z"/><path d="M8 5H4.5v1.5A3.5 3.5 0 0 0 8 10"/><path d="M16 5h3.5v1.5A3.5 3.5 0 0 1 16 10"/><path d="M12 13v4"/><path d="M8.5 21h7"/><path d="M9.5 17h5l.5 4h-6z"/>',
  teacher: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21c0-3.8 3.2-6 7.5-6s7.5 2.2 7.5 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  bulb: '<path d="M9.5 18h5"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8V16h7.2v-2.2A6 6 0 0 0 12 3z"/>',
  sound: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2A2.6 2.6 0 0 1 14.6 10c0 1.8-2.6 2-2.6 3.6"/><path d="M12 17.2v.1"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9"/><path d="M17 4l3 3"/>',
  download: '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 21h16"/>',
  upload: '<path d="M12 21V9"/><path d="M7 13l5-5 5 5"/><path d="M4 3h16"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  printer: '<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 16h10v5H7z"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 22l5-2.5 5 2.5-1.5-8.5"/>',
  eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/>',
  flag: '<path d="M5 21V4"/><path d="M5 5h11l-1.5 4L16 13H5z"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 .6-8.96A5.5 5.5 0 0 1 18.3 11 3.8 3.8 0 0 1 17.5 18z"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>',
  code: '<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/>',
  db: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
};
function ico(n, sz) {
  const p = ICO[n]; if (!p) return '';
  return '<svg viewBox="0 0 24 24" width="' + (sz || 20) + '" height="' + (sz || 20) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 auto;vertical-align:-3px">' + p + '</svg>';
}

const TOPICS = (function () {
  const fallbackIcons = ['chart', 'shield', 'search', 'users', 'book', 'bulb', 'flag', 'gear'];
  const src = GRADE.topics || {};
  const out = {};
  Object.keys(src).forEach((k, i) => {
    out[k] = {
      name: src[k].name || k,
      short: src[k].short || src[k].name || k,
      ic: ico(src[k].ic || fallbackIcons[i % fallbackIcons.length])
    };
  });
  if (!Object.keys(out).length) {
    out.data = { name: 'البيانات والرسوم البيانية', short: 'البيانات', ic: ico('chart') };
    out.safety = { name: 'الأمان الرقمي والتواصل', short: 'الأمان', ic: ico('shield') };
    out.search = { name: 'المتصفحات والبحث الآمن', short: 'البحث', ic: ico('search') };
    out.ethics = { name: 'الأخلاقيات والأثر', short: 'الأخلاقيات', ic: ico('users') };
  }
  return out;
})();

const GROUPS = (GRADE.groups || []).slice();
function groupSelect(id, sel) {
  const list = GROUPS.slice();
  if (sel && list.indexOf(sel) < 0) list.push(sel);
  return `<select id="${id}" class="inp">${list.map(g => `<option${g === sel ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>`;
}

/* الأقسام المحمية بكلمة سر المدرس */
const LOCKED_VIEWS = {
  mistakes: 'مراجعة الأخطاء', examSetup: 'اختبار موقوت', exam: 'اختبار موقوت',
  examResult: 'نتيجة الاختبار', cert: 'شهادة النتيجة', boardSetup: 'تحدي السبورة',
  board: 'تحدي السبورة', teacher: 'لوحة المدرس', import: 'إضافة أسئلة', settings: 'الإعدادات',
};
function isLocked(v) { return !!LOCKED_VIEWS[v]; }

let DB = null, S = { view: 'home', sid: null, teacher: false, gateTarget: null };

function defaults() {
  return {
    v: 1,
    students: [],
    settings: { sound: true, theme: 'dark', fs: 1, pin: '1234', teacherName: 'أ. تامر النجار' },
    custom: [],
    lastSid: null,
    signedOut: false,
  };
}
function load() {
  try {
    const raw = localStorage.getItem(LSKEY);
    if (!raw) return defaults();
    const d = JSON.parse(raw);
    const base = defaults();
    return Object.assign(base, d, { settings: Object.assign(base.settings, d.settings || {}) });
  } catch (e) { return defaults(); }
}
function save() {
  try { localStorage.setItem(LSKEY, JSON.stringify(DB)); }
  catch (e) { toast('مساحة التخزين على الجهاز اتملأت'); }
}
function bank() { return BANK.concat(DB.custom || []); }
function qById(id) { return bank().find(q => q.id === id); }
function student() { return DB.students.find(s => s.id === S.sid) || null; }
function pget(qid) {
  const st = student(); if (!st) return null;
  return st.prog[qid] || null;
}
function record(qid, ok) {
  const st = student(); if (!st) return;
  const p = st.prog[qid] || (st.prog[qid] = { a: 0, w: 0, s: 0, t: 0 });
  p.a++; p.t = Date.now();
  if (ok) p.s++; else { p.w++; p.s = 0; }
  st.last = Date.now();
  save();
  if (window.ICT_CLOUD) { try { ICT_CLOUD.logAnswer(qid, ok); } catch (e) {} }
}
function stats(st) {
  st = st || student(); if (!st) return { answered: 0, acc: 0, mastered: 0, mistakes: 0, total: bank().length };
  let answered = 0, ok = 0, att = 0, mastered = 0, mistakes = 0;
  for (const k in st.prog) {
    const p = st.prog[k];
    answered++; att += p.a; ok += (p.a - p.w);
    if (p.s >= 2) mastered++;
    if (p.w > 0 && p.s < 2) mistakes++;
  }
  return { answered, acc: att ? Math.round(ok / att * 100) : 0, mastered, mistakes, total: bank().length, attempts: att };
}
function mistakesList(st) {
  st = st || student(); if (!st) return [];
  const ids = Object.keys(st.prog).filter(k => st.prog[k].w > 0 && st.prog[k].s < 2);
  return ids.map(id => qById(id)).filter(Boolean);
}
function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
function toast(msg, ms = 2200) {
  const t = $('#toast');
  t.innerHTML = `<div>${esc(msg)}</div>`;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.innerHTML = ''; }, ms);
}
function beep(ok) {
  if (!DB.settings.sound) return;
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ac = beep._ac || (beep._ac = new C());
    const o = ac.createOscillator(), g = ac.createGain();
    o.connect(g); g.connect(ac.destination);
    o.type = 'sine';
    if (ok) { o.frequency.setValueAtTime(660, ac.currentTime); o.frequency.setValueAtTime(990, ac.currentTime + .09); }
    else { o.frequency.setValueAtTime(300, ac.currentTime); o.frequency.setValueAtTime(200, ac.currentTime + .12); }
    g.gain.setValueAtTime(.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .28);
    o.start(); o.stop(ac.currentTime + .3);
  } catch (e) { }
}

/* ---------- theme / font ---------- */
function applyTheme() {
  document.body.classList.toggle('light', DB.settings.theme === 'light');
  document.documentElement.style.setProperty('--fs', DB.settings.fs || 1);
}
function toggleTheme() { DB.settings.theme = DB.settings.theme === 'light' ? 'dark' : 'light'; save(); applyTheme(); render(); }
function toggleSound() { DB.settings.sound = !DB.settings.sound; save(); render(); toast(DB.settings.sound ? 'الصوت شغال' : 'الصوت مقفول'); }
function fontStep(d) {
  DB.settings.fs = Math.min(1.35, Math.max(.85, +( (DB.settings.fs || 1) + d ).toFixed(2)));
  save(); applyTheme(); toast('حجم الخط: ' + Math.round(DB.settings.fs * 100) + '%');
}

/* ---------- shell ---------- */
function topbar() {
  const st = student();
  const ini = st ? st.name.trim().slice(0, 1) : '؟';
  return `<div class="top noprint"><div class="wrap">
    <div class="brand">
      <div class="logo">ICT</div>
      <div><b>أكاديمي ICT</b><small>${GRADE.label} · الترم الأول</small></div>
    </div>
    <div class="spacer"></div>
    <button class="iconbtn" onclick="fontStep(.08)" title="تكبير الخط">A+</button>
    <button class="iconbtn ${DB.settings.sound ? 'on' : ''}" onclick="toggleSound()" title="الصوت">${DB.settings.sound ? ico('sound') : ico('mute')}</button>
    <button class="iconbtn" onclick="toggleTheme()" title="الوضع الليلي/النهاري">${DB.settings.theme === 'light' ? ico('moon') : ico('sun')}</button>
    <button class="iconbtn" onclick="go('help')" title="مساعدة">${ico('help')}</button>
    ${st ? `<button class="who" onclick="go('home')" title="الرئيسية"><span class="av">${esc(ini)}</span><span class="nm">${esc(st.name)}</span></button>` : ''}
  </div></div>`;
}

function go(view, arg) {
  S.view = view; S.arg = arg;
  if (view !== 'board') document.body.classList.remove('board');
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- render ---------- */
function render() {
  applyTheme();
  const locked = !S.teacher && isLocked(S.view);
  if (locked) S.gateTarget = S.view;
  const v = locked ? 'teacherGate' : S.view;
  const body = ({
    login: viewLogin, home: viewHome, practice: viewPractice, mistakes: viewPractice,
    examSetup: viewExamSetup, exam: viewExam, examResult: viewExamResult,
    boardSetup: viewBoardSetup, board: viewBoard, teacherGate: viewTeacherGate,
    teacher: viewTeacher, central: function () { return typeof viewCentral === 'function' ? viewCentral() : viewHome(); }, import: viewImport, help: viewHelp, settings: viewSettings,
    cert: viewCert, myCert: viewMyCert,
  }[v] || viewHome)();
  $('#top').innerHTML = v === 'login' ? '' : topbar();
  $('#app').innerHTML = body;
  if (v === 'exam') examTick();
  if (v === 'boardSetup') boardTeamInputs();
}

/* ============ LOGIN / STUDENTS ============ */
function viewLogin() {
  return `<div class="wrap" style="padding-top:34px;padding-bottom:40px">
    <div class="hero-in center" style="padding:28px 20px">
      <div class="logo" style="width:64px;height:64px;border-radius:20px;font-size:1.4rem;margin:0 auto 12px">ICT</div>
      <h1 style="font-size:clamp(1.4rem,5vw,2rem)">أكاديمي <em>ICT</em></h1>
      <p class="muted" style="max-width:44ch;margin:6px auto 0">مراجعة تفاعلية ${esc(GRADE.label)} — ${esc(GRADE.term)} · ${esc(DB.settings.teacherName)}</p>
    </div>

    <div class="card" style="margin-top:16px">
      <div class="sec-title"><h2>دخول الطالب</h2><div class="line"></div><span class="badge">${ico('lock', 14)} خاص</span></div>
      <p class="muted" style="font-size:.86rem;margin:0 0 12px">اكتب اسمك وكودك السري. محدش هيشوف اسمك ولا نتيجتك غيرك، والمدرس بس هو اللي بيشوف الجميع.</p>
      <div class="two">
        <label class="field"><span>الاسم</span><input id="newName" class="inp" placeholder="مثال: أحمد محمد" maxlength="24" autocomplete="off" onkeydown="if(event.key==='Enter')document.getElementById('newPin').focus()"></label>
        <label class="field"><span>المجموعة</span>
          <select id="newCls" class="inp">
            ${GROUPS.map(g => `<option>${esc(g)}</option>`).join('')}
          </select>
        </label>
      </div>
      <label class="field" style="margin-top:6px"><span>كودك السري (٤ أرقام)</span><input id="newPin" class="inp" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" dir="ltr" style="text-align:center;letter-spacing:8px;font-size:1.2rem" onkeydown="if(event.key==='Enter')createStudent()"></label>
      <p class="hint" style="margin:4px 0 12px">أول مرة؟ اختار أي ٤ أرقام وافتكرهم. هتحتاجهم لما ترجع تكمل.</p>
      <button class="btn primary" style="width:100%" onclick="createStudent()">دخول / ابدأ المراجعة ←</button>
      <div class="center" style="margin-top:12px"><button class="btn ghost" style="font-size:.82rem;padding:8px 14px" onclick="S.gateTarget=null;go('teacherGate')">${ico('lock')} دخول المدرس</button></div>
    </div>
    <div class="foot">${window.ICT_CLOUD && ICT_CLOUD.enabled ? 'تقدمك بيتحفظ على جهازك وبيتبعت للمدرس تلقائيًا' : 'بياناتك محفوظة على هذا الجهاز'}</div>
  </div>`;
}
var SESS_KEY = 'ict.sess.' + GRADE.id;
function setSession(id) { try { if (id) sessionStorage.setItem(SESS_KEY, id); else sessionStorage.removeItem(SESS_KEY); } catch (e) {} }
function getSession() { try { return sessionStorage.getItem(SESS_KEY); } catch (e) { return null; } }
function normName(n) { return String(n || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
function createStudent() {
  const name = ($('#newName').value || '').replace(/\s+/g, ' ').trim();
  const cls = $('#newCls').value;
  const pinEl = $('#newPin'); const pin = pinEl ? String(pinEl.value || '').trim() : '';
  if (name.length < 2) { toast('اكتب الاسم الأول على الأقل'); $('#newName').focus(); return; }
  if (!/^\d{4}$/.test(pin)) { toast('الكود لازم يكون ٤ أرقام'); if (pinEl) pinEl.focus(); return; }
  const found = DB.students.find(x => normName(x.name) === normName(name) && x.cls === cls);
  if (found) {
    if (!found.pin) found.pin = pin;
    else if (found.pin !== pin) { toast('الاسم أو الكود مش مظبوط. لو أول مرة جرّب اسم تاني.'); if (pinEl) { pinEl.value = ''; pinEl.focus(); } return; }
    found.last = Date.now(); S.sid = found.id; DB.lastSid = found.id; DB.signedOut = false; setSession(found.id); save();
    go('home'); toast('أهلًا ' + found.name); return;
  }
  const st = { id: uid(), name, cls, pin, created: Date.now(), last: Date.now(), prog: {}, exams: [] };
  DB.students.push(st); DB.lastSid = st.id; S.sid = st.id; DB.signedOut = false; setSession(st.id); save();
  go('home'); toast('أهلًا ' + name);
}
function enterAs(id) {
  S.sid = id; DB.lastSid = id; DB.signedOut = false; setSession(id); const s = student(); if (s) s.last = Date.now(); save();
  go('home');
}
function logout() { exitToLogin(); }
function switchStudent() { exitToLogin(); }
/* خروج كامل: يقفل جلسة الطالب ووضع المدرس ويرجع لشاشة الدخول — التقدم المحفوظ لكل طالب مايتلمسش */
function exitToLogin() {
  if (X.timer) { clearInterval(X.timer); X.timer = null; }
  if (B.timer) { clearInterval(B.timer); B.timer = null; }
  P = { list: [], i: 0, mode: 'all', topic: null, sel: null, revealed: false, selfOk: null, ok: 0, no: 0, streak: 0, done: false, skipped: 0 };
  S.sid = null; S.teacher = false; S.gateTarget = null; S.arg = null; S.tcls = null;
  DB.signedOut = true; setSession(null); save();
  go('login');
  toast('تم الخروج — تقدم كل طالب محفوظ');
}

/* ============ HOME ============ */
function viewHome() {
  const st = student();
  if (!st) return viewLogin();
  const x = stats(st);
  const ms = mistakesList(st).length;
  const pct = Math.round(x.answered / Math.max(1, x.total) * 100);
  const T = S.teacher;
  const hero = `<div class="hero">
      <div class="hero-in">
        <span class="pill">${esc(st.cls || GRADE.short)}</span>
        <h1>أهلًا <em>${esc(st.name.split(' ')[0])}</em></h1>
        <p>${x.answered === 0 ? 'لسه مابدأتش. ابدأ بمراجعة سريعة وكل سؤال بيجيلك شرحه.' : (pct >= 100 ? (T ? 'خلصت كل الأسئلة. راجع أخطاءك أو جرّب اختبار موقوت.' : 'خلصت كل الأسئلة. تقدر تعيد المراجعة من الأول في أي وقت.') : `خلصت ${arNum(x.answered)} من ${arNum(x.total)} سؤال (${arNum(pct)}%). كمّل من حيث وقفت.`)}</p>
        <div class="stats">
          <div class="stat"><b>${arNum(x.answered)}</b><span>أسئلة اتجاوبت</span></div>
          <div class="stat"><b>${arNum(x.acc)}%</b><span>نسبة الإجابات الصح</span></div>
          <div class="stat"><b>${arNum(x.mastered)}</b><span>سؤال متقن</span></div>
          <div class="stat"><b style="color:${ms ? 'var(--bad)' : 'var(--gold2)'}">${arNum(ms)}</b><span>محتاج مراجعة</span></div>
        </div>
        <div style="margin-top:14px">
          <div class="progress" style="height:12px"><i style="width:${pct}%"></i></div>
        </div>
      </div>
    </div>`;
  const quick = T
    ? `<button class="tile" onclick="startPractice('all')">
        <div class="ic">${ico('book', 22)}</div><b>مراجعة سريعة</b>
        <span>سؤال ورا سؤال، وشرح فوري بعد كل إجابة</span>
        <span class="n">${arNum(x.total)} سؤال</span>
      </button>`
    : `<button class="tile" onclick="startPractice('all')" style="min-height:auto;flex-direction:row;align-items:center;gap:16px;padding:20px">
        <div class="ic" style="margin:0">${ico('book', 24)}</div>
        <div style="flex:1;min-width:0">
          <b style="font-size:1.12rem;display:block">مراجعة سريعة</b>
          <span style="display:block">سؤال ورا سؤال، وشرح فوري بعد كل إجابة</span>
        </div>
        <span class="n" style="position:static">${arNum(x.total)} سؤال</span>
      </button>`;
  const myc = `<button class="btn" style="margin-top:10px;width:100%;justify-content:center" onclick="go('myCert')">${ico('award')} شهادتي</button>`;
  const rest = `
      <button class="tile" onclick="startPractice('mistakes')">
        <div class="ic">${ico('repeat', 22)}</div><b>مراجعة الأخطاء</b>
        <span>الأسئلة اللي غلطت فيها بترجعلك لحد ما تتقنها</span>
        <span class="n" style="${ms ? 'color:var(--bad)' : ''}">${arNum(ms)}</span>
      </button>
      <button class="tile" onclick="go('examSetup')">
        <div class="ic">${ico('timer', 22)}</div><b>اختبار موقوت</b>
        <span>أسئلة مبعترة بوقت محدد وشهادة تُطبع في الآخر</span>
      </button>
      <button class="tile" onclick="go('boardSetup')">
        <div class="ic">${ico('trophy', 22)}</div><b>تحدي السبورة</b>
        <span>فرق وعدّاد ووقت — للحصة قدام الفصل</span>
      </button>
      <button class="tile" onclick="go('teacherGate')">
        <div class="ic">${ico('teacher', 22)}</div><b>لوحة المدرس</b>
        <span>مستوى الفصل، وأصعب الأسئلة، وتقارير الطلبة</span>
      </button>
      <button class="tile" onclick="go('import')">
        <div class="ic">${ico('plus', 22)}</div><b>إضافة أسئلة</b>
        <span>استورد من Excel أو CSV في ثواني</span>
      </button>
      <button class="tile" onclick="go('settings')">
        <div class="ic">${ico('gear', 22)}</div><b>الإعدادات</b>
        <span>الاسم، المجموعة، الوضع الليلي، نسخة احتياطية</span>
      </button>
      <button class="tile" onclick="go('help')">
        <div class="ic">${ico('bulb', 22)}</div><b>طريقة الاستخدام</b>
        <span>شرح كل وضع + تشغيل بدون إنترنت</span>
      </button>`;
  return `<div class="wrap">
    ${hero}
    <div class="row" style="margin-top:18px">
      ${T ? `<span class="pill">${ico('lock')} وضع المدرس — كل الأدوات مفتوحة</span>` : ''}
      <div class="spacer"></div>
      ${T ? `<button class="btn ghost" style="font-size:.82rem;padding:8px 14px" onclick="teacherLogout()">${ico('key')} قفل وضع المدرس</button>` : ''}
      <button class="btn exitbtn" style="font-size:.86rem;padding:10px 16px" onclick="exitToLogin()" title="خروج والرجوع لشاشة الدخول — التقدم محفوظ">${ico('repeat')} خروج / طالب جديد</button>
    </div>
    <div class="tiles" style="${T ? '' : 'grid-template-columns:1fr;padding-bottom:10px'}">
      ${quick}${myc}${T ? rest : ''}
    </div>
    ${T ? '' : `<div class="center" style="padding:0 0 34px">
      <button class="btn ghost" style="font-size:.82rem;padding:8px 14px" onclick="S.gateTarget=null;go('teacherGate')">${ico('lock')} دخول المدرس</button>
    </div>`}
    <div class="foot">أكاديمي ICT · ${esc(DB.settings.teacherName)} · ${GRADE.label}</div>
  </div>`;
}

/* ============ SETTINGS ============ */
function viewSettings() {
  const st = student();
  if (!st) return viewLogin();
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">الإعدادات</h2></div>
    <div class="card">
      <div class="sec-title"><h2>بيانات الطالب</h2><div class="line"></div></div>
      <div class="two">
        <label class="field"><span>الاسم</span><input id="setName" class="inp" value="${esc(st.name)}" maxlength="24"></label>
        <label class="field"><span>المجموعة</span>${groupSelect('setCls', st.cls)}</label>
      </div>
      <button class="btn primary" onclick="saveStudentInfo()">حفظ</button>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="sec-title"><h2>العرض والصوت</h2><div class="line"></div></div>
      <div class="row">
        <button class="btn" onclick="toggleTheme()">${DB.settings.theme === 'light' ? ico('moon') + ' الوضع الليلي' : ico('sun') + ' الوضع النهاري'}</button>
        <button class="btn" onclick="toggleSound()">${DB.settings.sound ? ico('sound') + ' الصوت شغال' : ico('mute') + ' الصوت مقفول'}</button>
        <button class="btn" onclick="fontStep(.08)">A+ خط أكبر</button>
        <button class="btn" onclick="fontStep(-.08)">A− خط أصغر</button>
      </div>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="sec-title"><h2>البيانات والنسخ الاحتياطي</h2><div class="line"></div></div>
      <p class="hint" style="margin-bottom:12px">كل النتائج محفوظة على هذا الجهاز بس. لو هتفتح التطبيق على جهاز تاني، خد نسخة واحملها هناك.</p>
      <div class="row">
        <button class="btn" onclick="backup()">${ico('download')} تنزيل نسخة احتياطية</button>
        <label class="btn" style="cursor:pointer">${ico('upload')} استرجاع نسخة<input type="file" accept=".json" style="display:none" onchange="restore(this)"></label>
        <button class="btn danger" onclick="resetMe()">${ico('trash')} تصفير تقدمي</button>
        <button class="btn ghost" onclick="switchStudent()">${ico('users')} تبديل الطالب</button>
      </div>
    </div>
  </div>`;
}
function saveStudentInfo() {
  const st = student(); if (!st) return;
  const n = ($('#setName').value || '').trim();
  if (n.length < 2) { toast('الاسم قصير'); return; }
  st.name = n; st.cls = ($('#setCls').value || '').trim(); save(); toast('تم الحفظ'); go('home');
}
function backup() {
  const blob = new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `ict-${GRADE.id}-backup-${nowTxt()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  toast('تم تنزيل النسخة');
}
function restore(inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d.students) throw 0;
      DB = Object.assign(defaults(), d); save(); S.sid = DB.lastSid || (DB.students[0] && DB.students[0].id);
      toast('تم استرجاع البيانات'); go(S.sid ? 'home' : 'login');
    } catch (e) { toast('الملف غير صالح'); }
  };
  r.readAsText(f);
}
function resetMe() {
  const st = student(); if (!st) return;
  if (!confirm('هتمسح كل تقدم ' + st.name + ' على هذا الجهاز. متأكد؟')) return;
  st.prog = {}; st.exams = []; save(); toast('تم التصفير'); go('home');
}

/* ============ HELP ============ */
function viewHelp() {
  const items = [
    ['اللي بيشوفه الطالب', 'الطالب بيلاقي "المراجعة السريعة" بس، ومعاها اسمه ومجموعته ونسبة تقدمه. باقي الأقسام (مراجعة الأخطاء، الاختبار الموقوت، تحدي السبورة، لوحة المدرس، إضافة الأسئلة، الإعدادات) كلها بتتفتح بكلمة سر المدرس.'],
    ['مراجعة سريعة', 'بيجيبلك كل الأسئلة سؤال ورا سؤال (أو حسب الموضوع). بعد كل إجابة بيظهر صح/غلط مع شرح قصير ومرجع الدرس. السؤال اللي تغلط فيه بيتسجل ويجيلك تاني في "مراجعة الأخطاء".'],
    ['مراجعة الأخطاء', 'كل سؤال غلطت فيه بيرجعلك. لو جاوبته صح مرتين ورا بعض، بيتشال من القائمة وبيتحسب "متقن".'],
    ['اختبار موقوت', 'بتختار عدد الأسئلة والوقت والموضوع. الأسئلة والاختيارات بتتبعتّر، ومفيش شرح أثناء الاختبار. في الآخر بيظهرلك تقرير كامل وشهادة تطبعها (PDF) أو تعرضها على السبورة.'],
    ['تحدي السبورة', 'اختار ٢–٤ فرق. السؤال بيظهر بخط كبير، والوقت بيعد. اضغط "اظهر الإجابة" وبعدها امنح النقاط للفريق اللي جاوب. اختصارات: مسافة = اظهر/التالي، والأرقام ١–٤ = نقاط للفريق.'],
    ['لوحة المدرس', 'بتشوف كل الطلبة على الجهاز: عدد الأسئلة، نسبة الصح، آخر نشاط. وكمان أصعب الأسئلة في الفصل (اللي الطلبة بتغلط فيها أكتر) وتقدر تنزّل تقرير CSV. الأقسام دي محمية بكلمة سر المدرس، وتقدر تغيّرها من جوه اللوحة.'],
    ['إضافة أسئلة', 'استورد أسئلة من Excel أو CSV. الأعمدة: type, question, a, b, c, d, answer, explain, topic. تقدر تنزّل قالب جاهز وتعبّيه. الأسئلة المستوردة بتتحفظ على الجهاز وبتظهر في كل الأوضاع.'],
    ['بدون إنترنت', 'التطبيق ملف واحد شغال أوفلاين بالكامل — مفيش أي حاجة بتتحمل من النت. على الموبايل: افتح الملف في كروم وبعدين "إضافة إلى الشاشة الرئيسية" عشان يبقى زي التطبيق.'],
    ['حفظ النتائج', 'النتائج بتتحفظ في متصفح الجهاز نفسه (localStorage). لو مسحت بيانات المتصفح بتتمسح. استخدم "تنزيل نسخة احتياطية" من الإعدادات (جوه وضع المدرس) لو محتاج تنقلها.'],
  ];
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">طريقة الاستخدام</h2></div>
    ${items.map(([t, d]) => `<div class="help-item"><b>${t}</b><p>${d}</p></div>`).join('')}
    <div class="card" style="margin-top:6px">
      <div class="sec-title"><h2>عن المحتوى</h2><div class="line"></div></div>
      <p class="hint">الأسئلة والإجابات مأخوذة حرفيًا من ملف "November Revision — ICT Prim. 4, First Term" (${arNum(72)} سؤال: ${arNum(39)} صح/خطأ + ${arNum(33)} اختيار من متعدد)، ومفتاح الإجابة من صفحة Answers في نفس الملف. الشروح مكتوبة من ملخصات الدروس ١–٣ في الملف نفسه.</p>
      <p class="hint" style="margin-top:8px">تم تصحيح أخطاء مطبعية في نص السؤال: Entrainment ← Entertainment، وأُعيدت المسافات في اختيارين (a search engine / a browser) بدون تغيير المعنى.</p>
    </div>
  </div>`;
}

/* ============ SHARED QUESTION RENDER ============ */
function fmtText(t) { return esc(t).replace(/______/g, '<span class="blank">______</span>').replace(/\[\[(.+?)\]\]/g, '<mark class="wrongw">$1</mark>'); }
const TYPED = ['fill', 'fix', 'term'];
function isTyped(q) { return !!q && TYPED.indexOf(q.type) >= 0; }
function isSelf(q) { return !!q && (q.type === 'essay' || isTyped(q)); }
function isObj(q) { return !!q && (q.type === 'tf' || q.type === 'mcq'); }
function normAns(t) {
  return String(t || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9\u0600-\u06ff\s]/g, ' ').replace(/\b(the|a|an)\b/g, ' ').replace(/\s+/g, ' ').trim();
}
function ansVariants(t) {
  const out = [t]; const m = String(t).match(/^(.*?)\s*\((.+?)\)\s*$/);
  if (m) { out.push(m[1]); out.push(m[2]); }
  String(t).split(/\s*(?:\/| or )\s*/i).forEach(x => out.push(x));
  return out.map(normAns).filter(Boolean);
}
function typedMatch(q, v) {
  const n = normAns(v); if (!n) return false;
  return ansVariants(q.ansText || '').indexOf(n) >= 0;
}
function typeLabel(q) { return q.type === 'tf' ? 'صح / خطأ' : q.type === 'essay' ? 'سؤال مقالي' : q.type === 'fill' ? 'أكمل الفراغ' : q.type === 'fix' ? 'صحّح الكلمة' : q.type === 'term' ? 'اكتب المصطلح' : 'اختيار من متعدد'; }
function ansLabel(q) {
  if (q.type === 'tf') return q.ans === 'T' ? '✓ صح' : '✗ خطأ';
  if (q.ans === 'SELF') return q.ansText || '';
  if (q.type === 'essay') return q.ans;
  const o = (q.opts || []).find(x => x.k === q.ans);
  return q.ans + ') ' + (o ? o.t : '');
}
function topicName(q) { return (TOPICS[q.topic] || {}).name || q.topic || 'عام'; }

/* opts rendered for practice / exam (mode: 'practice' | 'exam' | 'board') */
function optsHtml(q, sel, revealed, lock) {
  if (isTyped(q)) {
    if (lock || revealed) return '';
    const ph = q.type === 'fix' ? 'اكتب الكلمة الصح بالإنجليزي' : q.type === 'term' ? 'اكتب المصطلح بالإنجليزي' : 'اكتب الكلمة الناقصة بالإنجليزي';
    return `<input id="txtAns" class="inp" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${ph}" style="width:100%;margin-bottom:10px" onkeydown="if(event.key==='Enter'){event.preventDefault();pick('CHECK')}"><button class="btn primary" style="width:100%" onclick="pick('CHECK')">${ico('check')} تحقق من إجابتي</button>`;
  }
  if (q.type === 'essay') {
    if (lock || revealed) return '';
    return `<button class="btn primary" style="width:100%" onclick="pick('SHOW')">${ico('eye')} أظهر الإجابة النموذجية</button>`;
  }
  if (q.type === 'tf') {
    const mk = (k, lbl) => {
      let cls = 'opt';
      if (revealed) { if (k === q.ans) cls += ' ok'; else if (sel === k) cls += ' no'; cls += ' lock'; }
      else if (sel === k) cls += ' sel';
      return `<button class="${cls}" ${lock ? 'disabled' : ''} onclick="pick('${k}')"><span>${lbl}</span></button>`;
    };
    return `<div class="tf">${mk('T', '✓ صح')}${mk('F', '✗ خطأ')}</div>`;
  }
  return `<div class="opts">${(q.opts || []).map(o => {
    let cls = 'opt';
    if (revealed) { if (o.k === q.ans) cls += ' ok'; else if (sel === o.k) cls += ' no'; cls += ' lock'; }
    else if (sel === o.k) cls += ' sel';
    return `<button class="${cls}" ${lock ? 'disabled' : ''} onclick="pick('${o.k}')"><span class="k">${esc(o.k)}</span><span>${esc(o.t)}</span></button>`;
  }).join('')}</div>`;
}

/* ============ PRACTICE ============ */
let P = { list: [], i: 0, mode: 'all', topic: null, sel: null, revealed: false, selfOk: null, ok: 0, no: 0, streak: 0, done: false, skipped: 0 };

function startPractice(mode, topic) {
  let list;
  if (mode === 'mistakes') list = mistakesList();
  else {
    list = bank().slice();
    if (topic) list = list.filter(q => q.topic === topic);
  }
  if (!list.length) {
    P = { list: [], i: 0, mode, topic, sel: null, revealed: false, selfOk: null, ok: 0, no: 0, streak: 0, done: true, skipped: 0 };
  } else {
    P = { list, i: 0, mode, topic: topic || null, sel: null, revealed: false, selfOk: null, ok: 0, no: 0, streak: 0, done: false, skipped: 0 };
  }
  S.view = mode === 'mistakes' ? 'mistakes' : 'practice';
  S.arg = topic || null;
  render(); window.scrollTo({ top: 0 });
}

function pick(choice) {
  if (S.view === 'exam') { pickExam(choice); return; }
  if (P.revealed || P.done) return;
  const q = P.list[P.i]; if (!q) return;
  if (q.type === 'essay') { P.sel = 'SHOW'; P.revealed = true; render(); return; }
  if (isTyped(q)) {
    const el = document.getElementById('txtAns'); const v = el ? el.value.trim() : '';
    if (!v) { toast('اكتب إجابتك الأول'); return; }
    P.txt = v; P.sel = 'SHOW'; P.revealed = true;
    if (typedMatch(q, v)) { P.selfOk = true; P.auto = true; P.ok++; P.streak++; record(q.id, true); beep(true); }
    else P.auto = false;
    render(); return;
  }
  P.sel = choice; P.revealed = true;
  const ok = choice === q.ans;
  if (ok) { P.ok++; P.streak++; } else { P.no++; P.streak = 0; }
  record(q.id, ok);
  beep(ok);
  render();
  if (ok && P.streak > 0 && P.streak % 5 === 0) toast(arNum(P.streak) + ' إجابات صح ورا بعض!');
}

/* تقييم ذاتي للأسئلة المقالية بعد إظهار الإجابة النموذجية */
function selfMark(ok) {
  if (P.done || !P.revealed) return;
  const q = P.list[P.i]; if (!q || !isSelf(q) || P.selfOk != null) return;
  P.selfOk = ok;
  record(q.id, ok);
  if (ok) { P.ok++; P.streak++; } else { P.no++; P.streak = 0; }
  beep(ok); render();
}

function nextQ() {
  if (!P.done && P.i + 1 < P.list.length) {
    P.i++; P.sel = null; P.revealed = false; P.selfOk = null; P.txt = ''; P.auto = false; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    P.done = true; render(); window.scrollTo({ top: 0 });
  }
}
function skipQ() {
  if (P.done) return;
  P.skipped++;
  nextQ();
}
function prevQ() {
  if (P.i > 0) { P.i--; P.sel = null; P.revealed = false; P.selfOk = null; P.txt = ''; P.auto = false; render(); }
}

function viewPractice() {
  const isMis = P.mode === 'mistakes';
  const title = isMis ? 'مراجعة الأخطاء' : (P.topic ? topicName({ topic: P.topic }) : 'مراجعة سريعة');

  if (P.done) return practiceDone(title, isMis);

  const q = P.list[P.i];
  if (!q) return practiceDone(title, isMis);
  const pct = Math.round((P.i) / Math.max(1, P.list.length) * 100);
  const prevP = pget(q.id);
  const ok = P.revealed && P.sel === q.ans;

  return `<div class="wrap" style="padding-bottom:30px">
    <div class="qbar">
      <button class="btn ghost" style="padding:8px 14px" onclick="go('home')">→ رجوع</button>
      <h2 style="font-size:1.02rem">${esc(title)}</h2>
      <div class="spacer" style="flex:1"></div>
      ${P.streak > 1 ? `<span class="streak">${ico('trophy', 15)} ${arNum(P.streak)}</span>` : ''}
      <span class="badge">${arNum(P.i + 1)} / ${arNum(P.list.length)}</span>
      <button class="btn exitbtn" style="font-size:.8rem;padding:8px 13px;min-height:38px" onclick="exitToLogin()" title="خروج والرجوع لشاشة الدخول — التقدم محفوظ">${ico('repeat')} خروج / طالب جديد</button>
    </div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    ${P.mode === 'all' ? `<div class="row" style="margin-top:10px">
      <button class="chip ${!P.topic ? 'on' : ''}" onclick="startPractice('all')">كل المواضيع</button>
      ${Object.keys(TOPICS).map(k => `<button class="chip ${P.topic === k ? 'on' : ''}" onclick="startPractice('all','${k}')">${TOPICS[k].ic} ${TOPICS[k].short}</button>`).join('')}
    </div>` : ''}

    <div class="qcard" style="margin-top:14px">
      <div class="qtop">
        <div class="qnum">${arNum(q.n)}</div>
        <span class="badge">${typeLabel(q)}</span>
        <span class="badge">${(TOPICS[q.topic] || {}).ic || ''} ${esc(topicName(q))}</span>
        <div class="spacer" style="flex:1"></div>
        ${prevP ? `<span class="badge" title="محاولاتك السابقة">${arNum(prevP.a)} محاولة · ${arNum(prevP.w)} غلط</span>` : ''}
      </div>
      <div class="qtext">${fmtText(q.text)}</div>
      ${q.code ? `<pre class="qcode" dir="ltr">${esc(q.code)}</pre>` : ``}
      ${q.ar ? `<div class="qar">${esc(q.ar)}</div>` : ''}
      ${optsHtml(q, P.sel, P.revealed, P.revealed)}

      ${P.revealed && isSelf(q) ? `<div class="fb ${P.selfOk == null ? '' : P.selfOk ? 'ok' : 'no'}">
        <div class="hd">${isTyped(q) ? (P.auto ? ico('check') + ' إجابة صح' : 'إجابتك: <span dir="ltr">' + esc(P.txt || '') + '</span>') : ico('eye') + ' الإجابة النموذجية'}</div>
        <div class="why"><b>${esc(ansLabel(q)).replace(/\n/g, '<br>')}</b><br>${esc(q.why || '')}</div>
        <div class="ref">${ico('book', 14)} ${esc(q.ref || '')}</div>
        ${P.selfOk == null
          ? `<div class="row" style="margin-top:12px"><button class="btn" onclick="selfMark(true)">${ico('check')} كنت عارف الإجابة</button><button class="btn" onclick="selfMark(false)">${ico('cross')} محتاج أراجعها</button></div>`
          : `<div class="hint" style="margin-top:10px">${P.selfOk ? 'سجلناها صح ✓' : 'اتسجلت للمراجعة — هتقابلك تاني في مراجعة الأخطاء'}</div>`}
      </div>` : ''}
      ${P.revealed && !isSelf(q) ? `<div class="fb ${ok ? 'ok' : 'no'}">
        <div class="hd">${ok ? ico('check') + ' إجابة صح' : ico('cross') + ' إجابة غلط'}</div>
        <div class="why">${ok ? '' : `<b>الإجابة الصح: ${esc(ansLabel(q))}</b><br>`}${esc(q.why || '')}</div>
        <div class="ref">${ico('book', 14)} ${esc(q.ref || '')}</div>
      </div>` : ''}

      <div class="qfoot">
        ${P.revealed
          ? `<button class="btn primary" onclick="nextQ()">${P.i + 1 < P.list.length ? 'السؤال التالي ←' : 'خلصت، شوف النتيجة ←'}</button>`
          : `<button class="btn ghost" onclick="skipQ()">تخطي</button>`}
        ${P.i > 0 ? `<button class="btn ghost" style="flex:0 0 auto;min-width:auto" onclick="prevQ()">→ السابق</button>` : ''}
      </div>
      <div class="hint center" style="margin-top:10px">اختصارات: <span class="kbd">1</span>–<span class="kbd">4</span> للإجابة · <span class="kbd">Enter</span> للتالي</div>
    </div>
  </div>`;
}

function practiceDone(title, isMis) {
  if (!P.list.length) {
    return `<div class="wrap" style="padding-bottom:40px">
      <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">${esc(title)}</h2><div class="spacer" style="flex:1"></div><button class="btn exitbtn" style="font-size:.8rem;padding:8px 13px;min-height:38px" onclick="exitToLogin()" title="خروج والرجوع لشاشة الدخول — التقدم محفوظ">${ico('repeat')} خروج / طالب جديد</button></div>
      <div class="card empty">
        <div class="ic">${ico('trophy', 40)}</div>
        <h3 style="margin-bottom:6px">مفيش أخطاء تحتاج مراجعة</h3>
        <p class="muted" style="font-size:.9rem">كل الأسئلة اللي جاوبتها إجاباتها صح. جرّب اختبار موقوت أو كمّل باقي الأسئلة.</p>
        <div class="row" style="justify-content:center;margin-top:16px">
          <button class="btn primary" onclick="startPractice('all')">مراجعة كل الأسئلة</button>
          <button class="btn" onclick="go('examSetup')">اختبار موقوت</button>
        </div>
      </div></div>`;
  }
  const total = P.ok + P.no;
  const acc = total ? Math.round(P.ok / total * 100) : 0;
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">${esc(title)}</h2><div class="spacer" style="flex:1"></div><button class="btn exitbtn" style="font-size:.8rem;padding:8px 13px;min-height:38px" onclick="exitToLogin()" title="خروج والرجوع لشاشة الدخول — التقدم محفوظ">${ico('repeat')} خروج / طالب جديد</button></div>
    <div class="card result-hero">
      <div class="ring" style="--p:${acc}"><b>${arNum(acc)}%</b></div>
      <h3 style="margin-bottom:4px">${acc >= 80 ? 'ممتاز!' : acc >= 50 ? 'كويس، كمّل' : 'محتاج مراجعة'}</h3>
      <p class="muted" style="font-size:.9rem">جاوبت ${arNum(total)} سؤال: ${arNum(P.ok)} صح و${arNum(P.no)} غلط${P.skipped ? ` · تخطيت ${arNum(P.skipped)}` : ''}</p>
      <div class="row" style="justify-content:center;margin-top:18px">
        <button class="btn primary" onclick="startPractice('${P.mode === 'mistakes' ? 'mistakes' : 'all'}'${P.topic && P.mode !== 'mistakes' ? `,'${P.topic}'` : ''})">${P.mode === 'mistakes' ? 'راجع أخطائي تاني' : 'أعد من الأول'}</button>
        <button class="btn" onclick="go('home')">الرئيسية</button>
        ${S.teacher ? `<button class="btn" onclick="go('examSetup')">اختبار موقوت</button>` : ''}
      </div>
    </div>
  </div>`;
}

/* ============ EXAM ============ */
let X = { list: [], i: 0, ans: {}, startTs: 0, endTs: 0, timer: null, left: 0, total: 0, done: false, meta: null };

function viewExamSetup() {
  const st = student(); if (!st) return viewLogin();
  const x = stats(st);
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">اختبار موقوت</h2></div>
    <div class="card">
      <div class="sec-title"><h2>ظبط الاختبار</h2><div class="line"></div></div>
      <label class="field"><span>عدد الأسئلة</span>
        <select id="exCount" class="inp">
          <option value="10">١٠ أسئلة (سريع)</option>
          <option value="20" selected>٢٠ سؤال</option>
          <option value="40">٤٠ سؤال</option>
          <option value="0">كل الأسئلة (${arNum(bank().filter(isObj).length)})</option>
        </select>
      </label>
      <label class="field"><span>الوقت</span>
        <select id="exTime" class="inp">
          <option value="0">بدون وقت</option>
          <option value="5">٥ دقايق</option>
          <option value="10" selected>١٠ دقايق</option>
          <option value="15">١٥ دقيقة</option>
          <option value="20">٢٠ دقيقة</option>
          <option value="30">٣٠ دقيقة</option>
        </select>
      </label>
      <label class="field"><span>الموضوع</span>
        <select id="exTopic" class="inp">
          <option value="">كل المواضيع</option>
          ${Object.keys(TOPICS).map(k => `<option value="${k}">${TOPICS[k].ic} ${TOPICS[k].name} (${arNum(bank().filter(q => q.topic === k && isObj(q)).length)})</option>`).join('')}
        </select>
      </label>
      <label class="field"><span>نوع الأسئلة</span>
        <select id="exType" class="inp">
          <option value="">صح/خطأ + اختيار من متعدد</option>
          <option value="tf">صح / خطأ بس</option>
          <option value="mcq">اختيار من متعدد بس</option>
        </select>
      </label>
      <div class="row" style="margin-bottom:14px">
        <button class="chip on" id="exShuf" onclick="this.classList.toggle('on')">🔀 بعترة الأسئلة والاختيارات</button>
      </div>
      <button class="btn primary" style="width:100%" onclick="startExam()">ابدأ الاختبار ←</button>
      <p class="hint center" style="margin-top:10px">مفيش شرح أثناء الاختبار. النتيجة والشهادة في الآخر.${bank().some(isSelf) ? ' الأسئلة المقالية وأسئلة الكتابة بتتراجع في المراجعة السريعة وتحدي السبورة بس.' : ''}</p>
    </div>
  </div>`;
}

function startExam() {
  const want = +($('#exCount') || {}).value || 0;
  const mins = +($('#exTime') || {}).value || 0;
  const topic = ($('#exTopic') || {}).value || '';
  const type = ($('#exType') || {}).value || '';
  const shuf = ($('#exShuf') || {}).classList ? $('#exShuf').classList.contains('on') : true;

  let pool = bank().filter(isObj);
  if (topic) pool = pool.filter(q => q.topic === topic);
  if (type) pool = pool.filter(q => q.type === type);
  if (!pool.length) { toast('مفيش أسئلة بالمواصفات دي'); return; }
  let list = shuf ? shuffle(pool) : pool;
  if (want > 0) list = list.slice(0, Math.min(want, list.length));

  X = {
    list, i: 0, ans: {}, startTs: Date.now(), endTs: 0, timer: null,
    left: mins * 60, total: mins * 60, done: false,
    meta: { mins, topic, type, shuf, count: list.length },
  };
  S.view = 'exam'; render(); window.scrollTo({ top: 0 });
  if (mins > 0) {
    clearInterval(X.timer);
    X.timer = setInterval(() => {
      X.left--;
      if (X.left <= 0) { clearInterval(X.timer); X.left = 0; examSubmit(true); }
      else examTick();
    }, 1000);
  }
}

function examTick() {
  const el = $('#exTimer'); if (!el || !X.meta) return;
  if (!X.meta.mins) { el.textContent = 'بدون وقت'; return; }
  const m = Math.floor(X.left / 60), s = X.left % 60;
  el.textContent = arNum(`${pad2(m)}:${pad2(s)}`);
  el.classList.toggle('warn', X.left <= 60);
}

function viewExam() {
  if (X.done) return viewExamResult();
  if (!X.list.length) return viewExamSetup();
  const q = X.list[X.i];
  const sel = X.ans[q.id] || null;
  const pct = Math.round(X.i / X.list.length * 100);
  const answeredCount = Object.keys(X.ans).length;
  return `<div class="wrap" style="padding-bottom:30px">
    <div class="exam-top">
      <button class="btn ghost" style="padding:8px 14px" onclick="confirmQuitExam()">→ خروج</button>
      <span class="badge">${arNum(X.i + 1)} / ${arNum(X.list.length)}</span>
      <div class="spacer" style="flex:1"></div>
      <span class="badge">جاوبت ${arNum(answeredCount)}</span>
      <span class="timer" id="exTimer">${X.meta.mins ? arNum(`${pad2(Math.floor(X.left / 60))}:${pad2(X.left % 60)}`) : 'بدون وقت'}</span>
    </div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <div class="qcard" style="margin-top:14px">
      <div class="qtop">
        <div class="qnum">${arNum(X.i + 1)}</div>
        <span class="badge">${typeLabel(q)}</span>
        <span class="badge">${esc(topicName(q))}</span>
      </div>
      <div class="qtext">${fmtText(q.text)}</div>
      ${q.code ? `<pre class="qcode" dir="ltr">${esc(q.code)}</pre>` : ``}
      ${q.ar ? `<div class="qar">${esc(q.ar)}</div>` : ''}
      ${optsHtml(q, sel, false, false)}
      <div class="qfoot">
        <button class="btn ghost" style="flex:0 0 auto" ${X.i === 0 ? 'disabled' : ''} onclick="examNav(-1)">→ السابق</button>
        <button class="btn primary" onclick="examNav(1)">${X.i + 1 < X.list.length ? 'التالي ←' : 'تسليم الاختبار ✓'}</button>
      </div>
      <div class="hint center" style="margin-top:10px">${X.i + 1 < X.list.length ? 'اختر إجابة وكمّل. تقدر ترجع لأي سؤال قبل التسليم.' : 'ده آخر سؤال. اضغط تسليم.'}</div>
    </div>
  </div>`;
}

function pickExam(k) {
  const q = X.list[X.i]; if (!q) return;
  X.ans[q.id] = k; render();
}
function examNav(d) {
  const n = X.i + d;
  if (n >= X.list.length) { examSubmit(false); return; }
  if (n < 0) return;
  X.i = n; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function confirmQuitExam() {
  if (Object.keys(X.ans).length && !confirm('هتخرج من الاختبار وتسيب إجاباتك؟')) return;
  clearInterval(X.timer); X.timer = null; go('home');
}

function examSubmit(auto) {
  if (X.done) return;
  clearInterval(X.timer); X.timer = null;
  X.done = true; X.endTs = Date.now();
  let ok = 0;
  X.list.forEach(q => { const a = X.ans[q.id]; const good = a === q.ans; if (good) ok++; record(q.id, good); });
  const st = student();
  if (st) {
    st.exams.push({ ts: X.endTs, ok, total: X.list.length, dur: Math.round((X.endTs - X.startTs) / 1000), topic: X.meta.topic || 'all', auto: !!auto });
    if (st.exams.length > 40) st.exams = st.exams.slice(-40);
    save();
    if (window.ICT_CLOUD) { try { ICT_CLOUD.logExam({ ok: ok, total: X.list.length, dur: Math.round((X.endTs - X.startTs) / 1000), topic: X.meta.topic || 'all' }); } catch (e) {} }
  }
  if (auto) toast('انتهى الوقت — تم التسليم');
  render(); window.scrollTo({ top: 0 });
}

function viewExamResult() {
  const total = X.list.length;
  const ok = X.list.filter(q => X.ans[q.id] === q.ans).length;
  const acc = Math.round(ok / Math.max(1, total) * 100);
  const dur = Math.max(0, Math.round(((X.endTs || Date.now()) - X.startTs) / 1000));
  const byTopic = {};
  X.list.forEach(q => {
    const t = q.topic || 'other';
    byTopic[t] = byTopic[t] || { ok: 0, n: 0 };
    byTopic[t].n++; if (X.ans[q.id] === q.ans) byTopic[t].ok++;
  });
  const st = student();
  const grade = acc >= 90 ? 'ممتاز' : acc >= 80 ? 'جيد جدًا' : acc >= 65 ? 'جيد' : acc >= 50 ? 'مقبول' : 'محتاج مراجعة';
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="card result-hero" style="margin-top:16px">
      <div class="ring" style="--p:${acc}"><b>${arNum(acc)}%</b></div>
      <h2 style="font-size:1.3rem">${grade}</h2>
      <p class="muted" style="font-size:.92rem">${arNum(ok)} صح من ${arNum(total)} · الوقت ${arNum(Math.floor(dur / 60))}:${arNum(pad2(dur % 60))}</p>
      <div class="row" style="justify-content:center;margin-top:16px">
        <button class="btn primary" onclick="go('cert')">${ico('award')} الشهادة</button>
        <button class="btn" onclick="go('examSetup')">اختبار جديد</button>
        <button class="btn" onclick="go('home')">الرئيسية</button>
      </div>
    </div>

    <div class="card" style="margin-top:14px">
      <div class="sec-title"><h2>النتيجة بالموضوع</h2><div class="line"></div></div>
      ${Object.keys(byTopic).map(k => {
        const b = byTopic[k], p = Math.round(b.ok / b.n * 100);
        return `<div style="margin-bottom:12px">
          <div class="row" style="justify-content:space-between;font-size:.85rem;font-weight:800;margin-bottom:4px">
            <span>${(TOPICS[k] || {}).ic || ''} ${esc((TOPICS[k] || {}).name || k)}</span><span class="muted">${arNum(b.ok)}/${arNum(b.n)}</span>
          </div>
          <div class="progress" style="height:8px"><i style="width:${p}%;background:${p >= 70 ? 'var(--ok)' : p >= 40 ? 'var(--gold)' : 'var(--bad)'}"></i></div>
        </div>`;
      }).join('')}
    </div>

    <div class="card" style="margin-top:14px">
      <div class="sec-title"><h2>مراجعة الإجابات</h2><div class="line"></div></div>
      <div class="review-list">
        ${X.list.map((q, i) => {
          const a = X.ans[q.id], good = a === q.ans;
          return `<div class="rev ${good ? 'ok' : 'no'}">
            <b>${arNum(i + 1)}. ${esc(q.text)}</b>
            <div class="ans">${good ? ico('check', 14) + ' ' : ico('cross', 14) + ' '}إجابتك: ${a ? esc(a === 'T' ? 'صح' : a === 'F' ? 'خطأ' : a) : 'مفيش'}</div>
            ${good ? '' : `<div class="ans" style="color:var(--ok)">الصح: ${esc(ansLabel(q))}</div>`}
            <div class="ans">${esc(q.why || '')}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

/* ============ CERTIFICATE ============ */
function certBrand() {
  const ph = window.ICT_PHOTO ? `<img src="${window.ICT_PHOTO}" alt="" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:3px solid #c9a227">` : '';
  return `<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:14px;direction:ltr">${ph}<div style="text-align:left;line-height:1.35"><b style="color:#16204a;font-size:.95rem">MR: Tamer ELnaggar</b><br><span style="font-size:.8rem;color:#4a5578">01003137591</span></div></div>`;
}
function viewMyCert() {
  const st = student(); if (!st) return viewLogin();
  const x = stats(st);
  const d = new Date();
  const dateTxt = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  if (!x.answered) {
    return `<div class="wrap" style="padding-bottom:40px"><div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">شهادتي</h2></div>
      <div class="card center" style="max-width:480px;margin:0 auto"><p class="muted">الشهادة بتظهر بعد ما تجاوب على أسئلة. ابدأ مراجعة سريعة الأول.</p><button class="btn primary" style="margin-top:10px" onclick="startPractice('all')">ابدأ المراجعة</button></div></div>`;
  }
  const grade = x.acc >= 90 ? 'ممتاز' : x.acc >= 80 ? 'جيد جدًا' : x.acc >= 65 ? 'جيد' : x.acc >= 50 ? 'مقبول' : 'يحتاج مراجعة';
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar noprint"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">شهادتي</h2>
      <div class="spacer" style="flex:1"></div>
      <button class="btn primary" onclick="window.print()">${ico('printer')} طباعة / PDF</button></div>
    <div class="cert" id="certBox">
      <div style="font-size:.8rem;letter-spacing:2px;color:#8a6508;font-weight:800">أكاديمي ICT</div>
      <h3>شهادة تقدير ومشاركة</h3>
      <div style="font-size:.85rem;color:#4a5578">${esc(GRADE.label)} — ${esc(GRADE.subject)} · ${esc(GRADE.term)}</div>
      <div style="font-size:.9rem;color:#4a5578;margin-top:10px">تشهد إدارة المراجعة بأن الطالب/ـة</div>
      <div class="nm">${esc(st.name)}</div>
      <div style="font-size:.85rem;color:#4a5578">${esc(st.cls || '')}</div>
      <div style="font-size:.9rem;color:#4a5578;margin-top:8px">أنجز/ت مراجعة نوفمبر بنسبة إجابات صحيحة</div>
      <div class="sc">${arNum(x.acc)}%</div>
      <div style="font-size:.95rem;font-weight:800;color:#16204a;margin-top:4px">${arNum(x.answered)} سؤال اتجاوب من ${arNum(x.total)} · ${arNum(x.mastered)} سؤال متقن</div>
      <div style="font-size:.85rem;color:#4a5578;margin-top:6px">التقدير: ${grade}</div>
      ${certBrand()}
      <div class="meta"><span>التاريخ: ${arNum(dateTxt)}</span><span>المدرس: ${esc(DB.settings.teacherName)}</span></div>
      <div class="sig">التوقيع: ____________________</div>
    </div>
    <p class="hint center noprint" style="margin-top:8px">من نافذة الطباعة اختار "حفظ كـ PDF" لو عايز تحتفظ بالشهادة.</p>
  </div>`;
}
function viewCert() {
  const st = student(); if (!st) return viewLogin();
  const total = X.list.length;
  const ok = X.list.filter(q => X.ans[q.id] === q.ans).length;
  const acc = total ? Math.round(ok / total * 100) : 0;
  const d = new Date(X.endTs || Date.now());
  const dateTxt = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar noprint"><button class="btn ghost" onclick="go('examResult')">→ رجوع</button><h2 style="font-size:1.1rem">شهادة النتيجة</h2>
      <div class="spacer" style="flex:1"></div>
      <button class="btn primary" onclick="window.print()">${ico('printer')} طباعة / PDF</button></div>
    <div class="cert" id="certBox">
      <div style="font-size:.8rem;letter-spacing:2px;color:#8a6508;font-weight:800">أكاديمي ICT</div>
      <h3>شهادة إتمام اختبار</h3>
      <div style="font-size:.85rem;color:#4a5578">${GRADE.label} — تكنولوجيا المعلومات والاتصالات · الترم الأول</div>
      <div class="nm">${esc(st.name)}</div>
      <div style="font-size:.9rem;color:#4a5578">حصل على</div>
      <div class="sc">${arNum(acc)}%</div>
      <div style="font-size:.95rem;font-weight:800;color:#16204a;margin-top:4px">${arNum(ok)} إجابة صحيحة من ${arNum(total)}</div>
      <div style="font-size:.85rem;color:#4a5578;margin-top:6px">التقدير: ${acc >= 90 ? 'ممتاز' : acc >= 80 ? 'جيد جدًا' : acc >= 65 ? 'جيد' : acc >= 50 ? 'مقبول' : 'يحتاج مراجعة'}</div>
      ${certBrand()}
      <div class="meta"><span>التاريخ: ${arNum(dateTxt)}</span><span>المدرس: ${esc(DB.settings.teacherName)}</span></div>
      <div class="sig">التوقيع: ____________________</div>
    </div>
    <p class="hint center noprint" style="margin-top:8px">من نافذة الطباعة اختار "حفظ كـ PDF" لو عايز تحتفظ بالشهادة.</p>
  </div>`;
}

/* ============ BOARD (تحدي السبورة) ============ */
let B = { teams: [], pool: [], used: {}, q: null, revealed: false, secs: 60, left: 0, timer: null, topic: '', round: 0 };

function viewBoardSetup() {
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">تحدي السبورة</h2></div>
    <div class="card">
      <div class="sec-title"><h2>ظبط المسابقة</h2><div class="line"></div></div>
      <label class="field"><span>عدد الفرق</span>
        <select id="bTeams" class="inp" onchange="boardTeamInputs()">
          <option value="2" selected>فريقين</option><option value="3">٣ فرق</option><option value="4">٤ فرق</option>
        </select>
      </label>
      <div id="bNames" class="two"></div>
      <label class="field"><span>وقت السؤال</span>
        <select id="bSecs" class="inp">
          <option value="20">٢٠ ثانية</option>
          <option value="30" selected>٣٠ ثانية</option>
          <option value="45">٤٥ ثانية</option>
          <option value="60">دقيقة</option>
          <option value="0">بدون وقت</option>
        </select>
      </label>
      <label class="field"><span>الموضوع</span>
        <select id="bTopic" class="inp">
          <option value="">كل المواضيع</option>
          ${Object.keys(TOPICS).map(k => `<option value="${k}">${TOPICS[k].ic} ${TOPICS[k].name}</option>`).join('')}
        </select>
      </label>
      <button class="btn primary" style="width:100%" onclick="startBoard()">${ico('flag')} ابدأ المسابقة</button>
      <p class="hint center" style="margin-top:10px">اضغط <span class="kbd">مسافة</span> لإظهار الإجابة، والأرقام <span class="kbd">1</span>–<span class="kbd">4</span> لمنح نقطة للفريق.</p>
    </div>
  </div>`;
}
function boardTeamInputs() {
  const n = +($('#bTeams') || {}).value || 2;
  const box = $('#bNames'); if (!box) return;
  const def = ['الفريق الأحمر', 'الفريق الأزرق', 'الفريق الأخضر', 'الفريق الذهبي'];
  box.innerHTML = Array.from({ length: n }, (_, i) =>
    `<label class="field"><span>اسم الفريق ${arNum(i + 1)}</span><input id="bT${i}" class="inp" value="${def[i]}" maxlength="18"></label>`).join('');
}
function startBoard() {
  const n = +($('#bTeams').value) || 2;
  const secs = +($('#bSecs').value) || 0;
  const topic = $('#bTopic').value || '';
  const teams = Array.from({ length: n }, (_, i) => ({ n: ($('#bT' + i).value || ('فريق ' + (i + 1))).trim(), s: 0 }));
  let pool = bank().slice();
  if (topic) pool = pool.filter(q => q.topic === topic);
  if (!pool.length) { toast('مفيش أسئلة في الموضوع ده'); return; }
  B = { teams, pool: shuffle(pool), used: {}, q: null, revealed: false, secs, left: 0, timer: null, topic, round: 0 };
  document.body.classList.add('board');
  S.view = 'board'; nextBoardQ(); window.scrollTo({ top: 0 });
}
function nextBoardQ() {
  clearInterval(B.timer); B.timer = null;
  const avail = B.pool.filter(q => !B.used[q.id]);
  if (!avail.length) {
    B.used = {}; B.pool = shuffle(B.pool);
    if (!B.pool.length) return;
    toast('خلصت الأسئلة — بدأنا دورة جديدة');
  }
  const pickFrom = B.pool.filter(q => !B.used[q.id]);
  B.q = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  B.used[B.q.id] = 1; B.revealed = false; B.round++;
  if (B.secs > 0) {
    B.left = B.secs;
    B.timer = setInterval(() => {
      B.left--;
      const el = $('#bTime'); if (el) { el.textContent = arNum(Math.max(0, B.left)); el.classList.toggle('warn', B.left <= 5); }
      if (B.left <= 0) { clearInterval(B.timer); B.timer = null; beep(false); revealBoard(); }
    }, 1000);
  }
  render();
}
function revealBoard() {
  if (!B.q || B.revealed) return;
  B.revealed = true;
  if (B.timer) { clearInterval(B.timer); B.timer = null; }
  beep(true);
  render();
}
function boardAward(i, d) {
  if (!B.teams[i]) return;
  B.teams[i].s = Math.max(0, B.teams[i].s + d);
  render();
}
function boardEnd() {
  clearInterval(B.timer); B.timer = null;
  document.body.classList.remove('board');
  go('home');
}
function viewBoard() {
  const q = B.q;
  if (!q) return viewBoardSetup();
  const best = Math.max(...B.teams.map(t => t.s));
  return `<div class="wrap board-wrap">
    <div class="row" style="justify-content:space-between;margin-bottom:12px">
      <button class="btn ghost" style="padding:8px 14px" onclick="boardEnd()">→ إنهاء</button>
      <span class="badge">سؤال ${arNum(B.round)}</span>
      <div class="spacer" style="flex:1"></div>
      ${B.secs > 0 ? `<div class="big-timer" id="bTime">${arNum(Math.max(0, B.left))}</div>` : ''}
    </div>
    <div class="board-q">
      <div class="row" style="justify-content:center;margin-bottom:10px">
        <span class="badge">${typeLabel(q)}</span><span class="badge">${esc(topicName(q))}</span>
      </div>
      <div class="txt">${fmtText(q.text)}</div>
          ${q.code ? `<pre class="qcode" dir="ltr">${esc(q.code)}</pre>` : ``}
      ${q.ar ? `<div class="ar">${esc(q.ar)}</div>` : ''}
      ${optsHtml(q, null, B.revealed, true)}
      ${B.revealed ? `<div class="board-answer">${ico('check', 18)} ${esc(ansLabel(q))}<span class="why">${esc(q.why || '')}</span></div>` : ''}
      <div class="row" style="justify-content:center;margin-top:18px">
        ${B.revealed
          ? `<button class="btn primary" onclick="nextBoardQ()">السؤال التالي ←</button>`
          : `<button class="btn primary" onclick="revealBoard()">${ico('eye')} اظهر الإجابة</button>`}
      </div>
    </div>
    <div class="teams">
      ${B.teams.map((t, i) => `<div class="team ${t.s === best && best > 0 ? 'lead' : ''}">
        <div class="tn">${esc(t.n)}</div>
        <div class="ts">${arNum(t.s)}</div>
        <div class="plus">
          <button onclick="boardAward(${i},-1)" title="خصم">−</button>
          <button onclick="boardAward(${i},1)" title="نقطة">+١</button>
          <button onclick="boardAward(${i},2)" title="نقطتين">+٢</button>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* ============ TEACHER ============ */
function viewTeacherGate() {
  if (S.teacher) return viewTeacher();
  const title = LOCKED_VIEWS[S.gateTarget] || 'لوحة المدرس';
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="S.gateTarget=null;go('home')">→ رجوع</button><h2 style="font-size:1.1rem">${esc(title)}</h2></div>
    <div class="card center" style="max-width:420px;margin:0 auto">
      <div style="margin-bottom:8px;color:var(--gold2)">${ico('lock', 40)}</div>
      <p class="muted" style="font-size:.88rem;margin-bottom:14px">القسم ده للمدرس — اكتب كلمة سر المدرس</p>
      <input id="pin" class="inp" type="password" inputmode="numeric" placeholder="••••" style="text-align:center;letter-spacing:6px;font-size:1.2rem" onkeydown="if(event.key==='Enter')checkPin()">
      <button class="btn primary" style="width:100%;margin-top:12px" onclick="checkPin()">دخول</button>
      <p class="hint" style="margin-top:10px">لو مش المدرس، ارجع للمراجعة السريعة.</p>
    </div>
  </div>`;
}

function checkPin() {
  const v = ($('#pin') || {}).value || '';
  if (v === String(DB.settings.pin)) { S.teacher = true; const t = S.gateTarget || 'teacher'; S.gateTarget = null; go(t); }
  else { toast('كلمة السر غلط'); const el = $('#pin'); if (el) { el.value = ''; el.focus(); } }
}
function teacherLogout() { S.teacher = false; S.gateTarget = null; go('home'); }

function viewTeacher() {
  if (!S.teacher) return viewTeacherGate();
  const clsSel = S.tcls || '';
  const all = DB.students.slice().sort((a, b) => (b.last || 0) - (a.last || 0));
  const classes = GROUPS.concat(Array.from(new Set(all.map(s => s.cls || 'بدون فصل'))).filter(c => GROUPS.indexOf(c) < 0));
  const list = clsSel ? all.filter(s => (s.cls || 'بدون فصل') === clsSel) : all;

  let totAns = 0, totAtt = 0, totOk = 0;
  const missAgg = {};
  const topicAgg = {};
  list.forEach(s => {
    for (const qid in s.prog) {
      const p = s.prog[qid]; const q = qById(qid); if (!q) continue;
      totAns++; totAtt += p.a; totOk += (p.a - p.w);
      const t = q.topic || 'other';
      topicAgg[t] = topicAgg[t] || { ok: 0, n: 0 };
      topicAgg[t].ok += (p.a - p.w); topicAgg[t].n += p.a;
      if (p.w > 0) {
        missAgg[qid] = missAgg[qid] || { w: 0, st: new Set() };
        missAgg[qid].w += p.w; missAgg[qid].st.add(s.id);
      }
    }
  });
  const acc = totAtt ? Math.round(totOk / totAtt * 100) : 0;
  const misses = Object.keys(missAgg)
    .map(id => ({ q: qById(id), w: missAgg[id].w, n: missAgg[id].st.size }))
    .filter(x => x.q)
    .sort((a, b) => b.w - a.w).slice(0, 12);

  return `<div class="wrap" style="padding-bottom:44px">
    <div class="qbar">
      <button class="btn ghost" onclick="teacherLogout()">→ خروج</button>
      <h2 style="font-size:1.1rem">لوحة المدرس</h2>
      <div class="spacer" style="flex:1"></div>
      <button class="btn" style="padding:8px 14px;background:var(--gold);color:var(--onGold)" onclick="go('central')">${ico('users')} نتائج كل الأجهزة</button>
      <button class="btn" style="padding:8px 14px" onclick="teacherCsv()">${ico('download')} تقرير CSV</button>
      <button class="btn ghost" style="padding:8px 14px" onclick="changePin()">${ico('key')} تغيير كلمة السر</button>
    </div>
    <p class="hint" style="margin:0 0 12px">كلمة السر الافتراضية 1234 — غيّرها من زرار «تغيير كلمة السر» عشان محدش يفتح الأقسام دي غيرك.</p>

    <div class="stats" style="margin-bottom:14px">
      <div class="stat"><b>${arNum(list.length)}</b><span>طالب</span></div>
      <div class="stat"><b>${arNum(totAns)}</b><span>سؤال اتجاوب</span></div>
      <div class="stat"><b>${arNum(acc)}%</b><span>نسبة الفصل</span></div>
      <div class="stat"><b style="color:${misses.length ? 'var(--bad)' : 'var(--gold2)'}">${arNum(misses.length)}</b><span>أسئلة صعبة</span></div>
    </div>

    <div class="card" style="margin-bottom:14px">
      <div class="sec-title"><h2>الطلبة</h2><div class="line"></div></div>
      <div class="row" style="margin-bottom:10px">
        <button class="chip ${!clsSel ? 'on' : ''}" onclick="S.tcls='';render()">كل المجموعات</button>
        ${classes.map(c => `<button class="chip ${clsSel === c ? 'on' : ''}" onclick="S.tcls='${esc(c).replace(/'/g, "\\'")}';render()">${esc(c)}</button>`).join('')}
      </div>
      ${list.length ? `<div class="scroll"><table class="tbl">
        <thead><tr><th>الطالب</th><th>المجموعة</th><th>اتجاوب</th><th>الصح</th><th>متقن</th><th>أخطاء</th><th>آخر نشاط</th><th></th></tr></thead>
        <tbody>${list.map(s => {
          const x = stats(s);
          const last = s.last ? new Date(s.last) : null;
          const lastTxt = last ? `${last.getDate()}/${last.getMonth() + 1}` : '—';
          return `<tr>
            <td style="font-weight:800">${esc(s.name)}</td>
            <td class="muted">${esc(s.cls || '—')}</td>
            <td class="num">${arNum(x.answered)}/${arNum(x.total)}</td>
            <td class="num" style="color:${x.acc >= 70 ? 'var(--ok)' : x.acc >= 40 ? 'var(--gold2)' : 'var(--bad)'}">${arNum(x.acc)}%</td>
            <td class="num">${arNum(x.mastered)}</td>
            <td class="num" style="color:${x.mistakes ? 'var(--bad)' : 'var(--muted)'}">${arNum(x.mistakes)}</td>
            <td class="muted">${arNum(lastTxt)}</td>
            <td><button class="btn ghost" style="padding:4px 10px;font-size:.72rem;min-height:30px" onclick="teacherReset('${s.id}')">تصفير</button> <button class="btn ghost" style="padding:4px 10px;font-size:.72rem;min-height:30px" onclick="teacherResetPin('${s.id}')">كود جديد</button></td>
          </tr>`;
        }).join('')}</tbody></table></div>` : `<p class="muted" style="font-size:.9rem">مفيش طلبة في المجموعة دي.</p>`}
    </div>

    <div class="card" style="margin-bottom:14px">
      <div class="sec-title"><h2>أصعب الأسئلة في الفصل</h2><div class="line"></div></div>
      ${misses.length ? `<div class="review-list">
        ${misses.map(m => `<div class="rev no">
          <b>${esc(m.q.text)}</b>
          <div class="ans">${esc(topicName(m.q))} · ${arNum(m.w)} إجابة غلط من ${arNum(m.n)} طالب · الصح: ${esc(ansLabel(m.q))}</div>
        </div>`).join('')}
      </div>` : `<p class="muted" style="font-size:.9rem">لسه مفيش أخطاء مسجلة.</p>`}
    </div>

    <div class="card">
      <div class="sec-title"><h2>مستوى الفصل بالموضوع</h2><div class="line"></div></div>
      ${Object.keys(TOPICS).map(k => {
        const a = topicAgg[k] || { ok: 0, n: 0 };
        const p = a.n ? Math.round(a.ok / a.n * 100) : 0;
        return `<div style="margin-bottom:12px">
          <div class="row" style="justify-content:space-between;font-size:.85rem;font-weight:800;margin-bottom:4px">
            <span>${TOPICS[k].ic} ${TOPICS[k].name}</span><span class="muted">${a.n ? arNum(p) + '%' : '—'}</span>
          </div>
          <div class="progress" style="height:8px"><i style="width:${p}%;background:${p >= 70 ? 'var(--ok)' : p >= 40 ? 'var(--gold)' : 'var(--bad)'}"></i></div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}
function teacherResetPin(id) {
  const s = DB.students.find(x => x.id === id); if (!s) return;
  if (!confirm('مسح الكود السري لـ ' + s.name + '؟ الطالب هيختار كود جديد عند دخوله.')) return;
  s.pin = ''; save(); toast('تم مسح الكود');
}
function teacherReset(id) {
  const s = DB.students.find(x => x.id === id); if (!s) return;
  if (!confirm('تصفير تقدم ' + s.name + '؟')) return;
  s.prog = {}; s.exams = []; save(); render(); toast('تم التصفير');
}
function changePin() {
  const v = prompt('كلمة السر الجديدة (أرقام أو حروف):', '');
  if (v && v.trim().length >= 3) { DB.settings.pin = v.trim(); save(); toast('تم تغيير كلمة السر'); }
  else if (v !== null) toast('قصيرة جدًا (٣ حروف على الأقل)');
}
function csvCell(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }
function downloadCsv(name, rows) {
  const csv = '\ufeff' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function teacherCsv() {
  const rows = [['الطالب', 'المجموعة', 'أسئلة اتجاوبت', 'نسبة الصح %', 'متقن', 'أخطاء', 'آخر نشاط', 'آخر اختبار %']];
  DB.students.forEach(s => {
    const x = stats(s);
    const lastEx = s.exams && s.exams.length ? Math.round(s.exams[s.exams.length - 1].ok / Math.max(1, s.exams[s.exams.length - 1].total) * 100) : '';
    rows.push([s.name, s.cls || '', x.answered, x.acc, x.mastered, x.mistakes, s.last ? new Date(s.last).toLocaleDateString('ar-EG') : '', lastEx]);
  });
  rows.push([]);
  rows.push(['السؤال', 'الموضوع', 'الصح', 'إجابات غلط', 'طلبة غلطوا']);
  const agg = {};
  DB.students.forEach(s => { for (const qid in s.prog) { const p = s.prog[qid]; if (p.w > 0) { agg[qid] = agg[qid] || { w: 0, n: 0 }; agg[qid].w += p.w; agg[qid].n++; } } });
  Object.keys(agg).map(id => ({ q: qById(id), w: agg[id].w, n: agg[id].n })).filter(x => x.q).sort((a, b) => b.w - a.w)
    .forEach(m => rows.push([m.q.text, topicName(m.q), ansLabel(m.q), m.w, m.n]));
  downloadCsv(`ict-${GRADE.id}-report-${nowTxt()}.csv`, rows);
  toast('تم تنزيل التقرير');
}

/* ============ IMPORT (Excel / CSV) ============ */
let IMP = { rows: [], ok: [], bad: [] };

function viewImport() {
  const custom = DB.custom || [];
  return `<div class="wrap" style="padding-bottom:40px">
    <div class="qbar"><button class="btn ghost" onclick="go('home')">→ رجوع</button><h2 style="font-size:1.1rem">إضافة أسئلة</h2></div>
    <div class="card">
      <div class="sec-title"><h2>استيراد من Excel أو CSV</h2><div class="line"></div></div>
      <p class="hint" style="margin-bottom:12px">الأعمدة المطلوبة بالترتيب: <b>type, question, a, b, c, d, answer, explain, topic</b><br>
      type: <b>tf</b> أو <b>mcq</b> · answer: <b>T/F</b> للصح والخطأ أو <b>A/B/C/D</b> للاختيار · topic: ${Object.keys(TOPICS).join(' / ')} (اختياري)</p>
      <div class="row" style="margin-bottom:12px">
        <button class="btn" onclick="downloadTemplate()">${ico('download')} تنزيل قالب جاهز</button>
        <label class="btn" style="cursor:pointer">${ico('upload')} اختيار ملف CSV<input type="file" accept=".csv,.txt,.tsv" style="display:none" onchange="readCsvFile(this)"></label>
      </div>
      <label class="field"><span>أو الصق من Excel مباشرة (الصف الأول عناوين الأعمدة)</span>
        <textarea id="impText" class="inp" placeholder="type,question,a,b,c,d,answer,explain,topic
mcq,Which service stores files online?,Paint,Google Drive,Word,PowerPoint,B,Google Drive is cloud storage,${Object.keys(TOPICS)[0] || 'data'}"></textarea>
      </label>
      <div class="row">
        <button class="btn primary" onclick="parseImport()">معاينة الاستيراد</button>
        <button class="btn ghost" onclick="IMP={rows:[],ok:[],bad:[]};render()">مسح</button>
      </div>
      <div id="impPreview" style="margin-top:14px">${impPreviewHtml()}</div>
    </div>

    ${custom.length ? `<div class="card" style="margin-top:14px">
      <div class="sec-title"><h2>أسئلتي المضافة</h2><div class="line"></div><span class="badge">${arNum(custom.length)}</span></div>
      <div class="review-list" style="max-height:320px;overflow:auto">
        ${custom.map(q => `<div class="rev ok"><b>${esc(q.text)}</b><div class="ans">${esc(typeLabel(q))} · الصح: ${esc(ansLabel(q))} · ${esc(topicName(q))}</div>
        <button class="btn ghost" style="padding:4px 10px;font-size:.72rem;min-height:30px;margin-top:6px" onclick="delCustom('${q.id}')">حذف</button></div>`).join('')}
      </div>
      <button class="btn danger" style="margin-top:12px" onclick="clearCustom()">حذف كل الأسئلة المضافة</button>
    </div>` : ''}
  </div>`;
}
function readCsvFile(inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { const ta = $('#impText'); if (ta) ta.value = String(r.result || ''); parseImport(); };
  r.readAsText(f, 'utf-8');
}
function splitRows(text) {
  const clean = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!clean) return [];
  const lines = clean.split('\n');
  const delim = (lines[0].match(/\t/g) || []).length >= (lines[0].match(/,/g) || []).length && lines[0].includes('\t') ? '\t'
    : (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ';' : ',';
  return lines.map(line => {
    const out = []; let cur = '', q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else {
        if (c === '"') q = true;
        else if (c === delim) { out.push(cur.trim()); cur = ''; }
        else cur += c;
      }
    }
    out.push(cur.trim());
    return out;
  });
}
function parseImport() {
  const txt = ($('#impText') || {}).value || '';
  const rows = splitRows(txt);
  if (!rows.length) { toast('مفيش بيانات'); return; }
  let head = rows[0].map(h => h.toLowerCase().replace(/[\s_]/g, ''));
  const hasHeader = head.some(h => ['type', 'question', 'answer', 'سؤال', 'نوع'].includes(h));
  const idx = { type: 0, question: 1, a: 2, b: 3, c: 4, d: 5, answer: 6, explain: 7, topic: 8 };
  if (hasHeader) {
    head.forEach((h, i) => {
      if (['type', 'نوع'].includes(h)) idx.type = i;
      else if (['question', 'q', 'سؤال'].includes(h)) idx.question = i;
      else if (['a', 'optiona', 'اختيار1', 'أ'].includes(h)) idx.a = i;
      else if (['b', 'optionb', 'اختيار2', 'ب'].includes(h)) idx.b = i;
      else if (['c', 'optionc', 'اختيار3', 'ج'].includes(h)) idx.c = i;
      else if (['d', 'optiond', 'اختيار4', 'د'].includes(h)) idx.d = i;
      else if (['answer', 'correct', 'الإجابة', 'الاجابة'].includes(h)) idx.answer = i;
      else if (['explain', 'explanation', 'why', 'شرح'].includes(h)) idx.explain = i;
      else if (['topic', 'الموضوع'].includes(h)) idx.topic = i;
    });
  }
  const dataRows = hasHeader ? rows.slice(1) : rows;
  const ok = [], bad = [];
  dataRows.forEach((r, i) => {
    if (!r.filter(Boolean).length) return;
    const g = (k) => (r[idx[k]] == null ? '' : String(r[idx[k]])).trim();
    let type = g('type').toLowerCase();
    if (/^(tf|true|صح|صح-خطأ|true\/false)$/.test(type)) type = 'tf';
    else if (/^(mcq|mc|choice|اختيار)$/.test(type)) type = 'mcq';
    else type = '';
    const text = g('question');
    const ansRaw = g('answer').toUpperCase();
    const opts = ['a', 'b', 'c', 'd'].map(k => g(k)).filter(Boolean);
    let ans = '', err = '';
    if (!text) err = 'مفيش نص سؤال';
    if (!type) {
      if (/^[TF]$/.test(ansRaw) || /^(صح|خطأ|خطا|true|false)$/i.test(g('answer'))) type = 'tf';
      else if (/^[ABCD]$/.test(ansRaw)) type = 'mcq';
    }
    if (!err && type === 'tf') {
      if (/^(T|TRUE|✓|صح)$/i.test(g('answer'))) ans = 'T';
      else if (/^(F|FALSE|✗|X|خطأ|خطا)$/i.test(g('answer'))) ans = 'F';
      else err = 'إجابة صح/خطأ غير مفهومة';
    } else if (!err) {
      if (/^[ABCD]$/.test(ansRaw)) ans = ansRaw;
      else {
        const hit = opts.findIndex(o => o.toLowerCase() === g('answer').toLowerCase());
        if (hit >= 0) ans = 'ABCD'[hit];
      }
      if (!ans) err = 'مفتاح الإجابة لازم A/B/C/D';
      else if (opts.length < 2) err = 'محتاج اختيارين على الأقل';
    }
    let topic = g('topic').toLowerCase();
    const topicKeys = Object.keys(TOPICS);
    if (topicKeys.indexOf(topic) < 0) topic = topicKeys[0] || 'data';
    const item = {
      id: 'imp-' + Date.now().toString(36) + '-' + i,
      n: i + 1, type, topic, text,
      ar: '', opts: type === 'mcq' ? opts.map((t, j) => ({ k: 'ABCD'[j], t })) : [],
      ans, why: g('explain'), ref: 'سؤال مضاف من ملف خارجي',
    };
    if (err) bad.push({ i: i + 1, err, text: text.slice(0, 60) });
    else ok.push(item);
  });
  IMP = { rows: dataRows.length, ok, bad };
  const box = $('#impPreview'); if (box) box.innerHTML = impPreviewHtml();
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}
function impPreviewHtml() {
  if (!IMP.ok.length && !IMP.bad.length) return '';
  return `<div class="fb ${IMP.bad.length ? 'no' : 'ok'}" style="margin-bottom:12px">
    <div class="hd">جاهز للاستيراد: ${arNum(IMP.ok.length)} سؤال${IMP.bad.length ? ` · فيه ${arNum(IMP.bad.length)} صف فيه مشكلة` : ''}</div>
    <div class="why">${IMP.bad.length ? IMP.bad.slice(0, 5).map(b => `صف ${arNum(b.i)}: ${esc(b.err)}`).join('<br>') : 'كل الصفوف سليمة.'}</div>
  </div>
  ${IMP.ok.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>#</th><th>النوع</th><th>السؤال</th><th>الصح</th></tr></thead><tbody>
    ${IMP.ok.slice(0, 8).map((q, i) => `<tr><td>${arNum(i + 1)}</td><td>${typeLabel(q)}</td><td>${esc(q.text.slice(0, 70))}</td><td style="color:var(--ok);font-weight:800">${esc(ansLabel(q))}</td></tr>`).join('')}
  </tbody></table></div>` : ''}
  ${IMP.ok.length ? `<button class="btn primary" style="width:100%;margin-top:12px" onclick="confirmImport()">أضف ${arNum(IMP.ok.length)} سؤال للمكتبة ✓</button>` : ''}`;
}
function confirmImport() {
  if (!IMP.ok.length) return;
  DB.custom = (DB.custom || []).concat(IMP.ok);
  save(); IMP = { rows: 0, ok: [], bad: [] };
  toast('تمت إضافة الأسئلة'); render();
}
function delCustom(id) {
  DB.custom = (DB.custom || []).filter(q => q.id !== id); save(); render(); toast('اتحذف');
}
function clearCustom() {
  if (!confirm('حذف كل الأسئلة المضافة؟ الأسئلة الأصلية مش هتتأثر.')) return;
  DB.custom = []; save(); render();
}
function downloadTemplate() {
  downloadCsv('ict4-questions-template.csv', [
    ['type', 'question', 'a', 'b', 'c', 'd', 'answer', 'explain', 'topic'],
    ['tf', 'Gmail is an email service provider.', '', '', '', '', 'T', 'Gmail, Yahoo and Outlook are email providers.', Object.keys(TOPICS)[0] || 'data'],
    ['mcq', 'Which service is used for video meetings?', 'Google Meet', 'Paint', 'Excel', 'Word', 'A', 'Google Meet is a video conferencing service.', Object.keys(TOPICS)[0] || 'data'],
  ]);
  toast('تم تنزيل القالب — افتحه في Excel');
}

/* ============ KEYBOARD + BOOT ============ */
document.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const k = e.key;

  if (S.view === 'practice' || S.view === 'mistakes') {
    if (k === 'Enter' && P.revealed) { e.preventDefault(); nextQ(); return; }
    if (P.revealed) return;
    const q = P.list[P.i]; if (!q) return;
    if (q.type === 'tf') {
      if (k === '1' || k === 't' || k === 'T') pick('T');
      if (k === '2' || k === 'f' || k === 'F') pick('F');
    } else {
      const i = ['1', '2', '3', '4'].indexOf(k);
      if (i >= 0 && q.opts && q.opts[i]) pick(q.opts[i].k);
    }
  }

  if (S.view === 'exam') {
    const q = X.list[X.i]; if (!q) return;
    if (k === 'Enter') { e.preventDefault(); examNav(1); return; }
    if (k === 'ArrowLeft') { examNav(1); return; }
    if (k === 'ArrowRight') { examNav(-1); return; }
    if (q.type === 'tf') {
      if (k === '1' || k === 't' || k === 'T') pickExam('T');
      if (k === '2' || k === 'f' || k === 'F') pickExam('F');
    } else {
      const i = ['1', '2', '3', '4'].indexOf(k);
      if (i >= 0 && q.opts && q.opts[i]) pickExam(q.opts[i].k);
    }
  }

  if (S.view === 'board') {
    if (k === ' ') { e.preventDefault(); if (B.revealed) nextBoardQ(); else revealBoard(); return; }
    if (k === 'Enter') { e.preventDefault(); if (B.revealed) nextBoardQ(); else revealBoard(); return; }
    const i = ['1', '2', '3', '4'].indexOf(k);
    if (i >= 0 && B.teams[i]) { boardAward(i, 1); return; }
    if (k === 'r' || k === 'R') { nextBoardQ(); return; }
  }
});

function storageOk() {
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return true; } catch (e) { return false; }
}
function boot() {
  DB = load();
  applyTheme();
  if (!storageOk()) {
    const b = document.createElement('div');
    b.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#b3261e;color:#fff;padding:10px 14px;font:600 13px/1.6 Cairo,sans-serif;z-index:999;text-align:center';
    b.textContent = 'المتصفح ده مش بيسمح بحفظ البيانات من ملف محلي — التقدم هيتحسب لكن مش هيتحفظ بعد الإغلاق. افتح الملف من تطبيق ملفات أو استخدم نسخة على الويب.';
    document.body.appendChild(b);
  }
  const cur = DB.students.find(s => s.id === getSession());
  S.sid = cur ? cur.id : null;
  S.view = S.sid ? 'home' : 'login';
  render();
  window.addEventListener('beforeprint', () => { });
}
boot();
/* خروج تلقائي بعد فترة خمول عشان طالب مايلاقيش حساب طالب قبله على نفس الجهاز */
(function () {
  var last = Date.now();
  ['click', 'keydown', 'touchstart', 'pointerdown'].forEach(function (e) { document.addEventListener(e, function () { last = Date.now(); }, true); });
  setInterval(function () {
    if (!S.sid || S.teacher) return;
    if (S.view === 'exam' || S.view === 'board') { last = Date.now(); return; }
    if (Date.now() - last > 10 * 60 * 1000) exitToLogin();
  }, 20000);
})();

