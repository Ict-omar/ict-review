/* ============================================================
   طبقة السحابة (Cloud) — بدون أي مكتبات خارجية
   ------------------------------------------------------------
   * الطالب: تسجيل دخول مجهول (Anonymous Auth) + كتابة سطور نتائج فقط.
   * المدرس: إيميل + كلمة سر (Firebase Auth) — كلمة السر متخزنة ومهشّرة
     على السيرفر، مش في الصفحة.
   * القراءة ممنوعة على الطلبة بقواعد السيرفر (database.rules.json).
   * لو السيرفر مش متاح: كل حاجة تتخزن محليًا في طابور وتتبعت لوحدها
     لما النت يرجع. التطبيق مايقفش أبدًا.
   ============================================================ */
(function () {
  'use strict';

  var CFG = window.ICT_CONFIG || {};
  var FB = CFG.firebase || {};
  var AUTH_BASE = FB.authBase || 'https://identitytoolkit.googleapis.com/v1';
  var TOKEN_URL = FB.tokenUrl || 'https://securetoken.googleapis.com/v1/token';
  var DB_URL = (FB.databaseURL || '').replace(/\/+$/, '');

  var enabled = !!(FB.apiKey && DB_URL);
  var grade = null, gradeId = 'g4';
  var anon = null, teacher = null;
  var flushing = false, flushTimer = null;
  var lastError = '', lastSync = 0, syncedRows = 0;

  var K = {
    anon: 'ict.cloud.anon',
    teacher: 'ict.cloud.teacher',
    queue: function () { return 'ict.cloud.q.' + gradeId; }
  };

  function lsGet(k, d) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function rid() { return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  /* ---------------- Auth ---------------- */
  function postJson(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) {
          var msg = (j && j.error && (j.error.message || j.error)) || ('HTTP ' + r.status);
          var err = new Error(String(msg)); err.code = String(msg); throw err;
        }
        return j;
      });
    });
  }

  function refreshToken(refresh, kind) {
    return postJson(TOKEN_URL + '?key=' + encodeURIComponent(FB.apiKey),
      'grant_type=refresh_token&refresh_token=' + encodeURIComponent(refresh))
      .then(function (j) {
        return { idToken: j.id_token, refreshToken: j.refresh_token, expiresAt: Date.now() + (parseInt(j.expires_in || '3600', 10) - 60) * 1000, kind: kind };
      });
  }

  function anonSession() {
    if (anon && anon.expiresAt > Date.now()) return Promise.resolve(anon);
    if (anon && anon.refreshToken) {
      return refreshToken(anon.refreshToken, 'anon').then(function (s) { anon = s; lsSet(K.anon, s); return s; })
        .catch(function () { anon = null; lsDel(K.anon); return anonSession(); });
    }
    return postJson(AUTH_BASE + '/accounts:signUp?key=' + encodeURIComponent(FB.apiKey), { returnSecureToken: true })
      .then(function (j) {
        anon = { idToken: j.idToken, refreshToken: j.refreshToken, expiresAt: Date.now() + (parseInt(j.expiresIn || '3600', 10) - 60) * 1000, kind: 'anon' };
        lsSet(K.anon, anon); return anon;
      });
  }

  function teacherSession() {
    if (teacher && teacher.expiresAt > Date.now()) return Promise.resolve(teacher);
    if (teacher && teacher.refreshToken) {
      return refreshToken(teacher.refreshToken, 'teacher').then(function (s) {
        s.email = teacher.email; teacher = s; lsSet(K.teacher, teacher); return s;
      }).catch(function () { teacher = null; lsDel(K.teacher); return null; });
    }
    return Promise.resolve(null);
  }

  function signInTeacher(email, password) {
    if (!enabled) return Promise.reject(new Error('السيرفر مش متظبط'));
    return postJson(AUTH_BASE + '/accounts:signInWithPassword?key=' + encodeURIComponent(FB.apiKey),
      { email: email, password: password, returnSecureToken: true })
      .then(function (j) {
        teacher = {
          idToken: j.idToken, refreshToken: j.refreshToken, email: email,
          expiresAt: Date.now() + (parseInt(j.expiresIn || '3600', 10) - 60) * 1000, kind: 'teacher'
        };
        lsSet(K.teacher, teacher);
        return teacher;
      });
  }

  function signOutTeacher() { teacher = null; lsDel(K.teacher); }

  /* ---------------- identity of the current student ---------------- */
  function who() {
    try {
      var st = (window.student && window.student()) || null;
      if (!st) return null;
      return { sid: st.id, name: (st.name || '').slice(0, 40), cls: (st.cls || '').slice(0, 40) };
    } catch (e) { return null; }
  }

  /* ---------------- write path ---------------- */
  function enqueue(row) {
    var q = lsGet(K.queue(), []);
    q.push(row);
    if (q.length > 800) q = q.slice(-800);   // حد أقصى محلي
    lsSet(K.queue(), q);
    schedule(2500);
  }

  function schedule(ms) {
    if (!enabled) return;
    if (flushTimer) clearTimeout(flushTimer);
    flushTimer = setTimeout(function () { flush(); }, ms);
  }

  function logAnswer(qid, ok) {
    if (!enabled) return;
    var w = who(); if (!w) return;
    enqueue({ t: 'a', g: gradeId, q: String(qid), ok: ok ? 1 : 0, ts: Date.now(), sid: w.sid, n: w.name, c: w.cls });
  }

  function logExam(e) {
    if (!enabled) return;
    var w = who(); if (!w) return;
    enqueue({ t: 'e', g: gradeId, ok: e.ok | 0, total: e.total | 0, dur: e.dur | 0, topic: e.topic || 'all', ts: Date.now(), sid: w.sid, n: w.name, c: w.cls });
  }

  function flush() {
    if (!enabled || flushing) return Promise.resolve(false);
    var q = lsGet(K.queue(), []);
    if (!q.length) return Promise.resolve(true);
    flushing = true;
    var batch = q.slice(0, 120);
    return anonSession().then(function (s) {
      var body = {};
      batch.forEach(function (row, i) { body[rid() + '_' + i] = row; });
      return fetch(DB_URL + '/results/' + gradeId + '.json?auth=' + encodeURIComponent(s.idToken), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (r) {
        if (r.status === 401 || r.status === 403) { anon = null; lsDel(K.anon); throw new Error('auth'); }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        var rest = lsGet(K.queue(), []).slice(batch.length);
        lsSet(K.queue(), rest);
        syncedRows += batch.length; lastSync = Date.now(); lastError = '';
        return rest.length ? flush() : true;
      });
    }).catch(function (e) {
      lastError = (e && e.message) || 'error';
      return false;
    }).then(function (r) {
      flushing = false;
      if (window.ICT_CLOUD && ICT_CLOUD.onChange) ICT_CLOUD.onChange();
      return r;
    });
  }

  /* ---------------- read path (teacher) ---------------- */
  function fetchResults() {
    if (!enabled) return Promise.reject(new Error('السيرفر مش متظبط'));
    return teacherSession().then(function (s) {
      if (!s) throw new Error('لازم تسجل دخول المدرس');
      return fetch(DB_URL + '/results/' + gradeId + '.json?auth=' + encodeURIComponent(s.idToken))
        .then(function (r) {
          if (r.status === 401 || r.status === 403) { teacher = null; lsDel(K.teacher); throw new Error('صلاحية المدرس انتهت — سجّل دخول تاني'); }
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (obj) {
          var rows = [];
          if (obj && typeof obj === 'object') {
            Object.keys(obj).forEach(function (k) {
              var v = obj[k];
              if (v && typeof v === 'object') { v._id = k; rows.push(v); }
            });
          }
          rows.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
          return rows;
        });
    });
  }

  /* ---------------- lifecycle ---------------- */
  function init(g) {
    grade = g || null;
    gradeId = (g && g.id) || 'g4';
    if (enabled) {
      anon = lsGet(K.anon, null);
      teacher = lsGet(K.teacher, null);
      window.addEventListener('online', function () { flush(); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) flush(); });
      setInterval(function () { if (navigator.onLine) flush(); }, 60000);
      flush();
    }
  }

  window.ICT_CLOUD = {
    enabled: enabled,
    init: init,
    onChange: null,
    logAnswer: logAnswer,
    logExam: logExam,
    flush: flush,
    pending: function () { return lsGet(K.queue(), []).length; },
    synced: function () { return syncedRows; },
    lastSync: function () { return lastSync; },
    lastError: function () { return lastError; },
    signInTeacher: signInTeacher,
    signOutTeacher: signOutTeacher,
    hasTeacherSession: function () { return !!teacher; },
    teacherEmail: function () { return teacher ? teacher.email : ''; },
    fetchResults: fetchResults,
    who: who
  };
})();
