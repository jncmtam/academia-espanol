/* core.js — hằng số, tiện ích, lưu trữ tiến độ, giọng đọc (TTS) */
(function () {
  'use strict';
  const ES = window.ES;
  const App = (window.App = {});

  App.LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  App.LEVEL_NAMES = { A1: 'Acceso', A2: 'Plataforma', B1: 'Umbral', B2: 'Avanzado', C1: 'Dominio operativo eficaz', C2: 'Maestría' };
  App.MODULES = {
    grammar: { name: 'Gramática', vi: 'Ngữ pháp', icon: 'book', color: 'var(--C1)' },
    vocab: { name: 'Vocabulario', vi: 'Từ vựng', icon: 'type', color: 'var(--A2)' },
    phon: { name: 'Fonética y Fonología', vi: 'Ngữ âm – Âm vị', icon: 'wave', color: 'var(--rCAR)' },
    think: { name: 'Pensamiento lingüístico', vi: 'Tư duy ngôn ngữ', icon: 'bulb', color: 'var(--B2)' },
    tips: { name: 'Experiencia real', vi: 'Kinh nghiệm thực chiến', icon: 'zap', color: 'var(--B1)' }
  };
  App.REGIONS = {
    ES: { name: 'España', vi: 'Tây Ban Nha', langs: ['es-ES'] },
    MX: { name: 'México', vi: 'Mexico', langs: ['es-MX'] },
    AR: { name: 'Río de la Plata', vi: 'Argentina/Uruguay', langs: ['es-AR', 'es-UY'] },
    CO: { name: 'Colombia', vi: 'Colombia', langs: ['es-CO'] },
    CAR: { name: 'Caribe', vi: 'Caribe (Cuba, P. Rico, Dominicana)', langs: ['es-PR', 'es-CU', 'es-DO', 'es-VE'] },
    LA: { name: 'Latinoamérica', vi: 'Mỹ Latinh (chung)', langs: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR', 'es-CL'] }
  };
  App.SKILLS = { nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết' };

  /* ---------- Tiện ích ---------- */
  const esc = (App.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  App.norm = (s) => String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '');
  App.strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  App.$ = (s, r) => (r || document).querySelector(s);
  App.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  App.today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  App.fmtDate = (t) => { const d = new Date(t); return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }); };
  App.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  App.debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  App.pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  App.toast = (msg) => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(App._tt); App._tt = setTimeout(() => t.classList.remove('show'), 2200); };

  /* ---------- Biểu tượng ---------- */
  const IC = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    map: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12h4M11.5 12V5h5M11.5 12v7h5"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
    wave: '<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2M21 12h0"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    test: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-7M2 20h20"/>',
    lib: '<path d="M4 4v16M8 4v16M12 4l4 16M17 4h3v16h-3z"/>',
    gear: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a3.5 3.5 0 0 1 0 6M18.5 6.5a7 7 0 0 1 0 11"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    rec: '<circle cx="12" cy="12" r="7" fill="currentColor"/>',
    ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    read: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'
  };
  App.icon = (n, cls) => '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';

  /* ---------- Nhãn ---------- */
  App.lvChip = (l) => '<span class="chip lv" style="--lc:var(--' + l + ')">' + l + '</span>';
  App.lvChips = (arr) => (arr || []).map(App.lvChip).join('');
  App.lvRange = (arr) => { if (!arr || !arr.length) return ''; return arr.length === 1 ? App.lvChip(arr[0]) : App.lvChip(arr[0]) + '<span class="muted small">→</span>' + App.lvChip(arr[arr.length - 1]); };
  App.rgChip = (r, label) => '<span class="chip rg" style="--rc:var(--r' + r + ')">' + esc(label || (App.REGIONS[r] ? App.REGIONS[r].name : r)) + '</span>';
  App.sayBtn = (text, region) => '<button class="say" type="button" data-say="' + esc(App.strip(text)) + '"' + (region ? ' data-r="' + region + '"' : '') + ' title="Nghe phát âm" aria-label="Nghe">' + App.icon('speaker') + '</button>';
  App.sayR = (text, r) => '<button class="say-r' + (App.TTS.has(r) ? '' : ' na') + '" type="button" style="--rc:var(--r' + r + ')" data-say="' + esc(App.strip(text)) + '" data-r="' + r + '" title="Giọng ' + esc(App.REGIONS[r].name) + (App.TTS.has(r) ? '' : ' (chưa cài giọng này – sẽ dùng giọng thay thế)') + '">' + App.icon('speaker') + r + '</button>';

  /* ---------- Chỉ mục học liệu ---------- */
  App.topics = {};
  App.byMod = {};
  Object.keys(App.MODULES).forEach((m) => {
    App.byMod[m] = (ES[m] || []).map((t) => { t.mod = m; App.topics[t.id] = t; return t; });
  });
  App.inLevel = (t, lv) => lv === 'all' || !lv || (t.lv || []).indexOf(lv) >= 0;
  App.firstLevel = (t) => (t.lv && t.lv[0]) || 'A1';

  /* ---------- Lưu trữ tiến độ ---------- */
  const KEY = 'academia-espanol-v1';
  const defaults = () => ({
    v: 1, updated: 0, created: Date.now(),
    done: {}, ex: {}, check: {}, srs: {}, srsDay: { date: '', n: 0 }, tests: [], log: [], self: {}, rubrics: [],
    notes: { strengths: '', weaknesses: '', focus: '' }, tnotes: {}, shadow: {}, recent: [],
    prefs: { level: 'all', theme: 'auto', region: 'ES', rate: 0.95, newPerDay: 15, dir: 'es-vi', voices: {} }
  });
  const Store = (App.Store = {
    state: defaults(), server: false, status: 'local',
    merge(s) {
      const d = defaults();
      if (!s || typeof s !== 'object') return d;
      Object.keys(d).forEach((k) => {
        if (s[k] === undefined) s[k] = d[k];
        else if (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) s[k] = Object.assign({}, d[k], s[k]);
      });
      s.prefs.voices = s.prefs.voices || {};
      return s;
    },
    async init() {
      let local = null;
      try { local = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { local = null; }
      let remote = null;
      if (/^https?:/.test(location.protocol)) {
        try {
          const r = await fetch('/api/state', { cache: 'no-store' });
          if (r.ok) { const j = await r.json(); this.server = !!j.ok; remote = j.state; }
        } catch (e) { this.server = false; }
      }
      const pick = remote && (!local || (remote.updated || 0) >= (local.updated || 0)) ? remote : local;
      this.state = this.merge(pick);
      this.status = this.server ? 'server' : 'local';
      if (this.server && local && (!remote || (local.updated || 0) > (remote.updated || 0))) this.pushNow();
    },
    save() {
      this.state.updated = Date.now();
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) { /* bộ nhớ trình duyệt không khả dụng */ }
      if (this.server) this.push();
    },
    push: App.debounce(function () { Store.pushNow(); }, 700),
    pushNow() {
      return fetch('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.state) })
        .then((r) => { this.status = r.ok ? 'server' : 'local'; })
        .catch(() => { this.status = 'local'; });
    },
    replace(s) { this.state = this.merge(s); this.save(); },
    reset() { this.state = defaults(); this.save(); }
  });
  App.S = () => Store.state;

  /* Ghi nhận hoạt động gần đây */
  App.touch = (id) => {
    const s = Store.state; s.recent = [id].concat((s.recent || []).filter((x) => x !== id)).slice(0, 8); Store.save();
  };

  /* Điểm bài tập của một chủ đề */
  App.topicScore = (t) => {
    const n = (t.q || []).length; const r = (Store.state.ex[t.id] || {});
    let ok = 0, tried = 0;
    for (let i = 0; i < n; i++) if (r[i]) { tried++; if (r[i].ok) ok++; }
    return { n, ok, tried };
  };

  /* ---------- Giọng đọc (Web Speech API) ---------- */
  const GOOD = ['mónica', 'monica', 'paulina', 'jorge', 'juan', 'diego', 'isabela', 'marisol', 'soledad', 'carlos', 'francisca', 'angélica', 'angelica', 'helena', 'laura', 'pablo', 'elvira', 'dalia', 'jorge', 'salome', 'gonzalo', 'tomas', 'elena'];
  const rank = (v) => {
    const n = v.name.toLowerCase();
    if (/premium|enhanced|mejorad|natural|neural/.test(n)) return 0;
    if (GOOD.some((g) => n.indexOf(g) >= 0)) return 1;
    if (/google|microsoft/.test(n)) return 2;
    return 3;
  };
  const TTS = (App.TTS = {
    ok: 'speechSynthesis' in window, voices: [], cur: null,
    init() {
      if (!this.ok) return;
      const load = () => {
        this.voices = speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b));
        document.dispatchEvent(new CustomEvent('voices'));
      };
      load();
      speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', load) : (speechSynthesis.onvoiceschanged = load);
    },
    lang: (v) => v.lang.replace('_', '-').toLowerCase(),
    exact(r) {
      const langs = (App.REGIONS[r] || App.REGIONS.ES).langs.map((l) => l.toLowerCase());
      for (const l of langs) { const v = this.voices.find((x) => this.lang(x) === l); if (v) return v; }
      return null;
    },
    voiceFor(r) {
      const pref = Store.state.prefs.voices[r];
      if (pref) { const v = this.voices.find((x) => x.voiceURI === pref); if (v) return v; }
      return this.exact(r) || (r !== 'ES' && r !== 'LA' ? this.exact('LA') : null) || this.exact('ES') || this.voices[0] || null;
    },
    has(r) { return !!(Store.state.prefs.voices[r] || this.exact(r)); },
    speak(text, r, rate, btn) {
      if (!this.ok) { App.toast('Trình duyệt không hỗ trợ đọc văn bản.'); return null; }
      speechSynthesis.cancel();
      App.$$('.say.playing,.say-r.playing').forEach((b) => b.classList.remove('playing'));
      const u = new SpeechSynthesisUtterance(text);
      const v = this.voiceFor(r || Store.state.prefs.region);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = rate || Store.state.prefs.rate || 1;
      if (btn) { btn.classList.add('playing'); u.onend = u.onerror = () => btn.classList.remove('playing'); }
      this.cur = u;
      speechSynthesis.speak(u);
      return u;
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  });
  TTS.init();
})();
