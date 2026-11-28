/* ============================================================
   لوحة النتائج المركزية — بتقرأ نتائج كل الأجهزة من السيرفر
   بتظهر جوه قسم المدرس، وبتحتاج تسجيل دخول بحساب المدرس
   (إيميل + كلمة سر) — القراءة ممنوعة على الطلبة من السيرفر نفسه.
   ============================================================ */
var CS = { rows: [], loading: false, err: '', ok: false, tcls: '' };

function viewCentral() {
  if (!S.teacher) return viewTeacherGate();
  var C = window.ICT_CLOUD;

  if (!C || !C.enabled) {
    return '<div class="wrap" style="padding-bottom:44px">' +
      '<div class="qbar"><button class="btn ghost" onclick="go(\'teacher\')">→ رجوع</button><h2 style="font-size:1.1rem">نتائج كل الأجهزة</h2></div>' +
      '<div class="card center" style="max-width:520px;margin:0 auto">' +
      '<div style="margin-bottom:8px;color:var(--gold2)">' + ico('upload', 40) + '</div>' +
      '<p class="muted" style="font-size:.9rem">السيرفر لسه مش مربوط. التطبيق شغال حاليًا على الجهاز فقط، وكل النتائج محفوظة محليًا.</p>' +
      '<p class="hint" style="margin-top:10px">لتفعيل التجميع المركزي: حط بيانات Firebase في ملف <b>config.js</b>.</p>' +
      '<button class="btn" style="margin-top:12px" onclick="teacherCsv()">' + ico('download') + ' تقرير CSV من هذا الجهاز</button>' +
      '</div></div>';
  }

  if (!C.hasTeacherSession()) {
    return '<div class="wrap" style="padding-bottom:44px">' +
      '<div class="qbar"><button class="btn ghost" onclick="go(\'teacher\')">→ رجوع</button><h2 style="font-size:1.1rem">نتائج كل الأجهزة</h2></div>' +
      '<div class="card center" style="max-width:440px;margin:0 auto">' +
      '<div style="margin-bottom:8px;color:var(--gold2)">' + ico('shield', 40) + '</div>' +
      '<p class="muted" style="font-size:.9rem;margin-bottom:14px">القسم ده لحساب المدرس فقط — سجّل دخول بحسابك عشان تشوف نتائج الطلبة من كل الأجهزة.</p>' +
      '<label class="field"><span>إيميل المدرس</span><input id="tEmail" class="inp" type="email" dir="ltr" autocomplete="username" placeholder="teacher@example.com"></label>' +
      '<label class="field" style="margin-top:10px"><span>كلمة السر</span><input id="tPass" class="inp" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••••" onkeydown="if(event.key===\'Enter\')cloudSignIn()"></label>' +
      '<button class="btn primary" style="width:100%;margin-top:14px" onclick="cloudSignIn()">دخول وعرض النتائج</button>' +
      '<p class="hint" style="margin-top:10px">كلمة السر بتتحقق على السيرفر (Firebase) — مش متخزنة في الصفحة ولا في المتصفح.</p>' +
      '<div id="tErr" class="hint" style="color:var(--bad);margin-top:8px"></div>' +
      '</div></div>';
  }

  var rows = CS.rows || [];
  var ans = rows.filter(function (r) { return r.t === 'a'; });
  var exm = rows.filter(function (r) { return r.t === 'e'; });

  var byStudent = {};
  ans.forEach(function (r) {
    var k = r.sid || r.n;
    if (!byStudent[k]) byStudent[k] = { name: r.n || '—', cls: r.c || '—', a: 0, ok: 0, last: 0 };
    var s = byStudent[k];
    s.a++; if (r.ok) s.ok++;
    if (r.ts > s.last) s.last = r.ts;
    if (r.n) s.name = r.n;
    if (r.c) s.cls = r.c;
  });
  exm.forEach(function (r) {
    var k = r.sid || r.n;
    if (!byStudent[k]) byStudent[k] = { name: r.n || '—', cls: r.c || '—', a: 0, ok: 0, last: 0, ex: [] };
    var s = byStudent[k];
    (s.ex = s.ex || []).push(r);
    if (r.ts > s.last) s.last = r.ts;
  });

  var students = Object.keys(byStudent).map(function (k) { return byStudent[k]; });
  var groups = {};
  students.forEach(function (s) { if (s.cls) groups[s.cls] = 1; });
  var gList = Object.keys(groups);
  var shown = CS.tcls ? students.filter(function (s) { return s.cls === CS.tcls; }) : students;

  var totA = 0, totOk = 0;
  shown.forEach(function (s) { totA += s.a; totOk += s.ok; });
  var acc = totA ? Math.round(totOk / totA * 100) : 0;

  var miss = {};
  ans.forEach(function (r) {
    if (r.ok) return;
    var q = qById(r.q);
    var key = r.q;
    miss[key] = miss[key] || { n: 0, st: {} };
    miss[key].n++; miss[key].st[r.sid || r.n] = 1;
    if (q) miss[key].q = q;
  });
  var topMiss = Object.keys(miss).map(function (k) { return { q: miss[k].q, n: miss[k].n, st: Object.keys(miss[k].st).length, id: k }; })
    .filter(function (x) { return x.q; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 12);

  var pending = C.pending();
  var statusTxt = CS.loading ? 'بيتم التحميل…' :
    (CS.err ? 'خطأ: ' + CS.err :
      (CS.ok ? 'آخر تحديث: ' + new Date().toLocaleTimeString('ar-EG') + (pending ? ' · ' + arNum(pending) + ' إجابة لسه هتتبعت من هذا الجهاز' : '') : 'لسه ماتحملتش'));

  return '<div class="wrap" style="padding-bottom:44px">' +
    '<div class="qbar">' +
    '<button class="btn ghost" onclick="go(\'teacher\')">→ رجوع</button>' +
    '<h2 style="font-size:1.1rem">نتائج كل الأجهزة</h2>' +
    '<div class="spacer" style="flex:1"></div>' +
    '<button class="btn" style="padding:8px 14px" onclick="cloudLoad()">' + ico('repeat') + ' تحديث</button>' +
    '<button class="btn ghost" style="padding:8px 14px" onclick="centralCsv()">' + ico('download') + ' CSV</button>' +
    '<button class="btn ghost" style="padding:8px 14px" onclick="cloudSignOut()">' + ico('lock') + ' خروج</button>' +
    '</div>' +
    '<p class="hint" style="margin:0 0 12px">مسجل دخول كـ <b dir="ltr">' + esc(C.teacherEmail()) + '</b> · ' + esc(statusTxt) + '</p>' +

    '<div class="stats" style="margin-bottom:14px">' +
    '<div class="stat"><b>' + arNum(shown.length) + '</b><span>طالب (كل الأجهزة)</span></div>' +
    '<div class="stat"><b>' + arNum(totA) + '</b><span>سؤال اتجاوب</span></div>' +
    '<div class="stat"><b>' + arNum(acc) + '%</b><span>نسبة الصح</span></div>' +
    '<div class="stat"><b>' + arNum(exm.length) + '</b><span>اختبار موقوت</span></div>' +
    '</div>' +

    '<div class="card" style="margin-bottom:14px">' +
    '<div class="sec-title"><h2>الطلبة</h2><div class="line"></div></div>' +
    '<div class="row" style="margin-bottom:10px;flex-wrap:wrap">' +
    '<button class="chip ' + (!CS.tcls ? 'on' : '') + '" onclick="CS.tcls=\'\';render()">كل المجموعات</button>' +
    gList.map(function (c) {
      return '<button class="chip ' + (CS.tcls === c ? 'on' : '') + '" onclick="CS.tcls=' + JSON.stringify(c).replace(/"/g, '&quot;') + ';render()">' + esc(c) + '</button>';
    }).join('') +
    '</div>' +
    (shown.length ? '<div class="scroll"><table class="tbl"><thead><tr>' +
      '<th>الطالب</th><th>المجموعة</th><th>اتجاوب</th><th>الصح</th><th>آخر اختبار</th><th>آخر نشاط</th>' +
      '</tr></thead><tbody>' +
      shown.sort(function (a, b) { return b.last - a.last; }).map(function (s) {
        var a = s.a ? Math.round(s.ok / s.a * 100) : 0;
        var lastEx = s.ex && s.ex.length ? Math.round(s.ex[s.ex.length - 1].ok / Math.max(1, s.ex[s.ex.length - 1].total) * 100) + '%' : '—';
        var d = s.last ? new Date(s.last) : null;
        return '<tr><td style="font-weight:800">' + esc(s.name) + '</td>' +
          '<td class="muted">' + esc(s.cls) + '</td>' +
          '<td class="num">' + arNum(s.a) + '</td>' +
          '<td class="num" style="color:' + (a >= 70 ? 'var(--ok)' : a >= 40 ? 'var(--gold2)' : 'var(--bad)') + '">' + arNum(a) + '%</td>' +
          '<td class="num">' + esc(lastEx) + '</td>' +
          '<td class="muted">' + (d ? d.getDate() + '/' + (d.getMonth() + 1) + ' ' + d.getHours() + ':' + pad2(d.getMinutes()) : '—') + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' : '<p class="muted" style="font-size:.9rem">مفيش نتائج على السيرفر لسه — أول ما الطلبة يجاوبوا هتظهر هنا.</p>') +
    '</div>' +

    '<div class="card">' +
    '<div class="sec-title"><h2>أصعب الأسئلة على الطلبة</h2><div class="line"></div><span class="badge">' + arNum(topMiss.length) + '</span></div>' +
    (topMiss.length ? topMiss.map(function (m) {
      return '<div class="row" style="gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line)">' +
        '<span class="badge" style="background:var(--badbg);color:var(--bad)">' + arNum(m.st) + ' طالب</span>' +
        '<div style="flex:1"><div style="font-size:.9rem;font-weight:700">' + esc(m.q.ar || m.q.text) + '</div>' +
        '<div class="muted" style="font-size:.76rem">' + esc(topicName(m.q)) + ' · ' + arNum(m.n) + ' إجابة غلط</div></div></div>';
    }).join('') : '<p class="muted" style="font-size:.9rem">مفيش أخطاء مسجلة لسه.</p>') +
    '</div></div>';
}

function cloudSignIn() {
  var e = ($('#tEmail') || {}).value || '';
  var p = ($('#tPass') || {}).value || '';
  var errEl = $('#tErr');
  if (!e || !p) { if (errEl) errEl.textContent = 'اكتب الإيميل وكلمة السر'; return; }
  if (errEl) errEl.textContent = '';
  var btn = document.querySelector('[onclick="cloudSignIn()"]');
  if (btn) { btn.disabled = true; btn.textContent = 'بيتم الدخول…'; }
  ICT_CLOUD.signInTeacher(e.trim(), p).then(function () {
    CS.ok = false; CS.err = '';
    render();
    cloudLoad();
  }).catch(function (err) {
    var m = String(err && err.message || err);
    var ar = /INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m) ? 'الإيميل أو كلمة السر غلط'
      : /TOO_MANY_ATTEMPTS/.test(m) ? 'محاولات كتير — استنى شوية'
      : /API key|CONFIGURATION/.test(m) ? 'إعدادات السيرفر غلط (config.js)'
      : m;
    if ($('#tErr')) $('#tErr').textContent = ar;
    var b = document.querySelector('[onclick="cloudSignIn()"]');
    if (b) { b.disabled = false; b.textContent = 'دخول وعرض النتائج'; }
  });
}

function cloudSignOut() {
  ICT_CLOUD.signOutTeacher();
  CS.rows = []; CS.ok = false;
  render();
  toast('خرجت من حساب المدرس');
}

function cloudLoad() {
  CS.loading = true; CS.err = ''; render();
  ICT_CLOUD.fetchResults().then(function (rows) {
    CS.rows = rows; CS.ok = true; CS.loading = false; render();
  }).catch(function (err) {
    CS.loading = false; CS.err = String(err && err.message || err); CS.ok = false; render();
  });
}

function centralCsv() {
  var rows = [['الطالب', 'المجموعة', 'اتجاوب', 'صح', 'نسبة الصح %', 'آخر نشاط', 'عدد الاختبارات']];
  var by = {};
  (CS.rows || []).forEach(function (r) {
    if (r.t !== 'a') return;
    var k = r.sid || r.n;
    by[k] = by[k] || { n: r.n, c: r.c, a: 0, ok: 0, last: 0, ex: 0 };
    by[k].a++; if (r.ok) by[k].ok++;
    if (r.ts > by[k].last) by[k].last = r.ts;
  });
  (CS.rows || []).forEach(function (r) {
    if (r.t !== 'e') return;
    var k = r.sid || r.n;
    if (by[k]) by[k].ex++;
  });
  Object.keys(by).forEach(function (k) {
    var s = by[k];
    rows.push([s.n, s.c, s.a, s.ok, s.a ? Math.round(s.ok / s.a * 100) : 0, s.last ? new Date(s.last).toLocaleString('ar-EG') : '', s.ex]);
  });
  downloadCsv('ict-' + GRADE.id + '-central-' + nowTxt() + '.csv', rows);
  toast('تم تنزيل تقرير النتائج المركزية');
}
