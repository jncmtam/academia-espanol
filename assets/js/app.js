/* app.js — định tuyến, khởi động, xử lý sự kiện toàn cục */
(function () {
  'use strict';
  const App = window.App, V = App.views, ic = App.icon;
  const view = document.getElementById('view');

  const routes = [
    [/^\/?$/, V.home],
    [/^\/map$/, V.map],
    [/^\/level\/(A1|A2|B1|B2|C1|C2)$/, V.level],
    [/^\/m\/(\w+)$/, V.module],
    [/^\/t\/([\w-]+)$/, V.topic],
    [/^\/compare(?:\/(\w+))?$/, V.compare],
    [/^\/exams(?:\/(dele|siele))?(?:\/(A1|A2|B1|B2|C1|C2))?$/, V.exams],
    [/^\/mock\/(A1|A2|B1|B2|C1|C2)$/, V.mock],
    [/^\/skills(?:\/(\w+))?$/, V.skills],
    [/^\/plan(?:\/(A1|A2|B1|B2|C1|C2))?$/, V.plan],
    [/^\/progress$/, V.progress],
    [/^\/resources$/, V.resources],
    [/^\/settings$/, V.settings],
    [/^\/srs(?:\/([\w-]+))?$/, V.srs],
    [/^\/shadow$/, V.shadow],
    [/^\/test(?:\/(A1|A2|B1|B2|C1|C2))?$/, V.test],
    [/^\/search\/(.*)$/, V.search]
  ];

  App.refreshNav = () => {
    const nav = document.getElementById('sidebar');
    nav.innerHTML = App.navHTML();
    const h = location.hash || '#/';
    let best = null;
    App.$$('[data-nav]', nav).forEach((a) => { const k = a.dataset.nav; if ((h === k || h.indexOf(k + '/') === 0) && (!best || k.length > best.dataset.nav.length)) best = a; });
    if (h === '#/' || h === '') best = nav.querySelector('[data-nav="#/"]');
    if (!best) { const t = h.match(/^#\/t\/([\w-]+)/); if (t && App.topics[t[1]]) best = nav.querySelector('[data-nav="#/m/' + App.topics[t[1]].mod + '"]'); }
    if (!best && /^#\/mock/.test(h)) best = nav.querySelector('[data-nav="#/exams"]');
    if (best) best.classList.add(best.classList.contains('nav-lv') ? 'on' : 'on');
  };

  App.render = (keepScroll) => {
    if (App.cleanup) { try { App.cleanup(); } catch (e) { /* bỏ qua */ } App.cleanup = null; }
    App.keyHandler = null;
    App.TTS.stop();
    const path = (location.hash || '#/').slice(1).split('?')[0];
    let out = null;
    for (const [re, fn] of routes) { const m = path.match(re); if (m) { out = fn.apply(null, m.slice(1)); break; } }
    if (!out) out = V.notFound();
    const y = window.scrollY;
    view.innerHTML = typeof out === 'string' ? out : out.html;
    if (out && out.mount) out.mount(view);
    App.refreshNav();
    const si = document.getElementById('searchInput');
    if (si && !/^\/search\//.test(path) && document.activeElement !== si) si.value = '';
    document.body.classList.remove('nav-open');
    window.scrollTo(0, keepScroll ? y : 0);
    const h1 = view.querySelector('h1'); document.title = (h1 ? App.strip(h1.textContent) + ' · ' : '') + 'Academia de Español';
  };
  App.rerender = () => App.render(true);

  /* ---------- Thanh trên ---------- */
  const lf = document.getElementById('levelFilter');
  const drawLF = () => {
    const cur = App.S().prefs.level;
    lf.innerHTML = '<button class="lvf' + (cur === 'all' ? ' on' : '') + '" data-l="all" title="Hiện mọi cấp">Tất cả</button>' + App.LEVELS.map((L) => '<button class="lvf' + (cur === L ? ' on' : '') + '" data-l="' + L + '" style="' + (cur === L ? '' : 'color:var(--' + L + ')') + '" title="Lọc nội dung cấp ' + L + '">' + L + '</button>').join('');
  };
  lf.addEventListener('click', (e) => { const b = e.target.closest('[data-l]'); if (!b) return; App.S().prefs.level = b.dataset.l; App.Store.save(); drawLF(); App.rerender(); });

  App.applyTheme = () => {
    const t = App.S().prefs.theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
  };
  document.getElementById('themeBtn').innerHTML = ic('contrast');
  document.getElementById('themeBtn').addEventListener('click', () => {
    const p = App.S().prefs, dark = p.theme === 'dark' || (p.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    p.theme = dark ? 'light' : 'dark'; App.Store.save(); App.applyTheme();
  });
  document.getElementById('menuBtn').innerHTML = ic('menu');
  document.getElementById('menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
  document.querySelector('.search-ico').innerHTML = ic('search');
  const si = document.getElementById('searchInput');
  document.getElementById('searchForm').addEventListener('submit', (e) => { e.preventDefault(); if (si.value.trim()) location.hash = '#/search/' + encodeURIComponent(si.value.trim()); });
  si.addEventListener('input', App.debounce(() => { if (si.value.trim().length >= 2) location.hash = '#/search/' + encodeURIComponent(si.value.trim()); }, 450));

  /* ---------- Sự kiện toàn cục ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.target.matches('input,textarea,select')) { e.preventDefault(); si.focus(); si.select(); return; }
    if (App.keyHandler) App.keyHandler(e);
  });
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-done]');
    if (d) {
      const s = App.S(), id = d.dataset.done;
      if (s.done[id]) delete s.done[id]; else s.done[id] = Date.now();
      App.Store.save();
      const on = !!s.done[id];
      d.classList.toggle('on', on); d.innerHTML = ic('check') + (on ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành');
      App.toast(on ? 'Đã đánh dấu hoàn thành ✓' : 'Đã bỏ đánh dấu');
      return;
    }
    const tab = e.target.closest('.tab[data-tab]');
    if (tab) {
      const bar = tab.parentElement;
      App.$$('.tab', bar).forEach((t) => t.classList.toggle('on', t === tab));
      Array.from(bar.parentElement.children).filter((x) => x.hasAttribute('data-pane')).forEach((p) => p.classList.toggle('hidden', p.dataset.pane !== tab.dataset.tab));
      return;
    }
    const sc = e.target.closest('[data-scroll]');
    if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  document.addEventListener('change', (e) => {
    const c = e.target.closest('[data-check]');
    if (c) { const s = App.S(); if (c.checked) s.check[c.dataset.check] = Date.now(); else delete s.check[c.dataset.check]; App.Store.save(); c.closest('.check').classList.toggle('on', c.checked); }
  });
  const saveNote = App.debounce((el) => {
    const s = App.S();
    if (el.dataset.tnote) s.tnotes[el.dataset.tnote] = el.value;
    if (el.dataset.pnote) s.notes[el.dataset.pnote] = el.value;
    App.Store.save();
  }, 500);
  document.addEventListener('input', (e) => { if (e.target.matches('[data-tnote],[data-pnote]')) saveNote(e.target); });
  document.addEventListener('ex-answer', (e) => {
    const el = document.querySelector('.qscore[data-tid="' + e.detail.tid + '"]');
    const t = App.topics[e.detail.tid];
    if (el && t) { const sc = App.topicScore(t); el.textContent = sc.ok + '/' + sc.n + ' đúng'; }
  });
  document.addEventListener('voices', App.debounce(() => { if (/^#\/(compare|settings)/.test(location.hash)) App.rerender(); }, 300));
  window.addEventListener('hashchange', () => App.render(false));

  /* ---------- Khởi động ---------- */
  App.Store.init().then(() => {
    App.applyTheme();
    drawLF();
    App.render(false);
  });
})();
