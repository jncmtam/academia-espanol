/* views.js — trang chủ, cấp độ, danh sách module, bài học, tìm kiếm, bản đồ tư duy */
(function () {
  'use strict';
  const App = window.App, ES = window.ES, esc = App.esc, ic = App.icon;
  const V = (App.views = {});
  const S = () => App.S();
  const crumbs = (items) => '<nav class="crumbs">' + items.map((x, i) => (i ? '<span class="sep">/</span>' : '') + (x[1] ? '<a href="' + x[1] + '">' + x[0] + '</a>' : '<span>' + x[0] + '</span>')).join('') + '</nav>';
  App.crumbs = crumbs;
  const resById = () => { if (!App._res) { App._res = {}; (ES.resources || []).forEach((r) => (App._res[r.id] = r)); } return App._res; };
  App.resLinks = (ids) => (ids || []).map((id) => resById()[id]).filter(Boolean).map((r) => '<a class="chip" href="' + esc(r.u) + '" target="_blank" rel="noopener">' + ic('link') + esc(r.n) + '</a>').join(' ');

  /* ---------- Điều hướng ---------- */
  App.navHTML = () => {
    const a = (href, icon, label, cnt) => '<a class="nav-a" href="' + href + '" data-nav="' + href + '">' + ic(icon) + '<span>' + label + '</span>' + (cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>';
    const due = App.srsDueCount ? App.srsDueCount() : 0;
    return a('#/', 'home', 'Tổng quan') + a('#/map', 'map', 'Bản đồ tư duy') +
      '<div class="nav-sec">Lộ trình A1 → C2</div><div class="nav-levels">' + App.LEVELS.map((l) => '<a class="nav-lv" style="--lc:var(--' + l + ')" href="#/level/' + l + '" data-nav="#/level/' + l + '">' + l + '</a>').join('') + '</div>' +
      '<div class="nav-sec">Hệ thống kiến thức</div>' +
      a('#/m/grammar', 'book', 'Gramática · Ngữ pháp', App.byMod.grammar.length) + a('#/m/vocab', 'type', 'Vocabulario · Từ vựng', App.byMod.vocab.length) +
      a('#/m/phon', 'wave', 'Fonética · Ngữ âm', App.byMod.phon.length) + a('#/m/think', 'bulb', 'Tư duy ngôn ngữ', App.byMod.think.length) +
      '<div class="nav-sec">Kỹ năng & thực chiến</div>' +
      a('#/skills', 'grid', 'Bốn kỹ năng') + a('#/m/tips', 'zap', 'Kinh nghiệm thực chiến', App.byMod.tips.length) + a('#/compare', 'globe', 'España ↔ Latinoamérica') +
      '<div class="nav-sec">Luyện tập</div>' +
      a('#/srs', 'cards', 'Thẻ ghi nhớ (SRS)', due ? due : '') + a('#/shadow', 'mic', 'Shadowing & phát âm') + a('#/test', 'test', 'Kiểm tra định kỳ') +
      '<div class="nav-sec">Chứng chỉ & lộ trình</div>' +
      a('#/exams', 'award', 'DELE & SIELE') + a('#/plan', 'cal', 'Kế hoạch học tập') + a('#/progress', 'chart', 'Tiến độ của tôi') + a('#/resources', 'lib', 'Thư viện tài nguyên') + a('#/settings', 'gear', 'Cài đặt & dữ liệu');
  };

  /* ---------- Tiến độ theo cấp ---------- */
  App.levelProgress = (L) => {
    const topics = Object.values(App.topics).filter((t) => App.firstLevel(t) === L);
    const lv = (ES.levels || []).find((x) => x.code === L) || { can: [] };
    const td = topics.filter((t) => S().done[t.id]).length;
    const cd = (lv.can || []).filter((c, i) => S().check[L + ':' + i]).length;
    const total = topics.length + (lv.can || []).length;
    return { topics: topics.length, td, checks: (lv.can || []).length, cd, pct: App.pct(td + cd, total) };
  };

  /* ---------- Trang chủ ---------- */
  V.home = () => {
    const s = S();
    const recent = (s.recent || []).map((id) => App.topics[id]).filter(Boolean).slice(0, 5);
    const due = App.srsDueCount ? App.srsDueCount() : 0;
    const allT = Object.values(App.topics), doneN = allT.filter((t) => s.done[t.id]).length;
    const exAll = Object.values(s.ex).reduce((acc, r) => { Object.values(r).forEach((x) => { acc.n++; if (x.ok) acc.ok++; }); return acc; }, { n: 0, ok: 0 });
    const cur = App.LEVELS.find((L) => App.levelProgress(L).pct < 80) || 'C2';
    let h = '<div class="page"><div class="hero"><div>' +
      '<h1>Tiếng Tây Ban Nha <em>từ A1 đến C2</em></h1>' +
      '<p class="lead">Học viện cá nhân để tự học lâu dài: hiểu <b>bản chất</b> ngữ pháp thay vì học thuộc, luyện bốn kỹ năng theo từng cấp, nhận diện tiếng Tây Ban Nha ở Tây Ban Nha và Mỹ Latinh, và chuẩn bị DELE/SIELE — mục tiêu cuối cùng là dùng tiếng Tây Ban Nha tự nhiên, tinh tế như người bản xứ có học vấn.</p>' +
      '<div class="row" style="margin-top:14px"><a class="btn primary" href="#/level/' + cur + '">' + ic('arrow') + 'Tiếp tục cấp ' + cur + '</a><a class="btn" href="#/map">' + ic('map') + 'Bản đồ tư duy</a><a class="btn" href="#/plan">' + ic('cal') + 'Kế hoạch học</a></div></div>' +
      '<div class="card"><h3>Hôm nay</h3>' +
      '<div class="kpis" style="grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px">' +
      '<a class="kpi" href="#/srs" style="color:inherit"><div class="stat">' + due + '</div><div class="stat-l">thẻ cần ôn</div></a>' +
      '<div class="kpi"><div class="stat">' + doneN + '</div><div class="stat-l">/ ' + allT.length + ' bài đã xong</div></div>' +
      '<div class="kpi"><div class="stat">' + App.pct(exAll.ok, exAll.n) + '%</div><div class="stat-l">đúng / ' + exAll.n + ' câu</div></div></div>' +
      (recent.length ? '<div class="small muted" style="margin-bottom:4px">Học gần đây</div><div class="chips">' + recent.map((t) => '<a class="chip" href="#/t/' + t.id + '">' + t.t + '</a>').join('') + '</div>' : '<p class="small muted">Gợi ý thói quen mỗi ngày: 10 phút thẻ ghi nhớ → 1 bài kiến thức → 15 phút nghe/shadowing → 5 câu tự viết.</p>') +
      '</div></div>';

    h += '<div class="sec-title"><h2>Lộ trình sáu cấp độ (CEFR)</h2><span class="cnt">bấm vào một cấp để xem đầu vào, đầu ra, checklist</span></div><div class="ladder">' +
      App.LEVELS.map((L) => { const p = App.levelProgress(L); return '<a class="rung" style="--lc:var(--' + L + ')" href="#/level/' + L + '"><div class="c">' + L + '</div><div class="n">' + App.LEVEL_NAMES[L] + '</div>' + App.bar(p.pct) + '<div class="small muted" style="margin-top:4px">' + p.pct + '%</div></a>'; }).join('') + '</div>';

    const mods = [['grammar', '#/m/grammar'], ['vocab', '#/m/vocab'], ['phon', '#/m/phon'], ['think', '#/m/think'], ['tips', '#/m/tips']];
    h += '<div class="sec-title"><h2>Hệ thống kiến thức</h2></div><div class="grid g3">' + mods.map(([m, href]) => {
      const M = App.MODULES[m], list = App.byMod[m], d = list.filter((t) => s.done[t.id]).length;
      return '<a class="card" href="' + href + '"><div class="row" style="color:' + M.color + '">' + ic(M.icon) + '<span class="t" style="color:var(--text)">' + M.vi + '</span></div><div class="v es" style="margin:2px 0 10px">' + M.name + '</div>' + App.bar(App.pct(d, list.length), M.color) + '<div class="small muted" style="margin-top:6px">' + d + ' / ' + list.length + ' chủ đề</div></a>';
    }).join('') +
      '<a class="card" href="#/compare"><div class="row" style="color:var(--rLA)">' + ic('globe') + '<span class="t" style="color:var(--text)">España ↔ Latinoamérica</span></div><div class="v" style="margin-top:4px">So sánh từ vựng, phát âm, ngữ pháp, ngữ dụng giữa Tây Ban Nha, Mexico, Argentina, Colombia, Caribe — nghe thử bằng nhiều giọng.</div></a>' +
      '<a class="card" href="#/exams"><div class="row" style="color:var(--C2)">' + ic('award') + '<span class="t" style="color:var(--text)">DELE & SIELE</span></div><div class="v" style="margin-top:4px">Cấu trúc đề, chiến thuật, lỗi mất điểm, đề mô phỏng có hẹn giờ và rubric tự chấm.</div></a></div>';

    h += '<div class="sec-title"><h2>Bốn nguyên tắc vận hành hệ thống</h2></div><div class="grid g2">' + [
      ['Hiểu bản chất trước, luyện tự động sau', 'Mỗi bài ngữ pháp bắt đầu bằng “Bản chất” — logic khiến người bản xứ chọn cấu trúc đó. Sau đó mới tới ví dụ, lỗi sai và bài tập.'],
      ['Input dễ hiểu, khối lượng lớn', 'Nghe/đọc nhiều tài liệu vừa sức (hiểu ~80–90%) là động cơ chính của tiếp thu. Thư viện tài nguyên được lọc theo cấp, kỹ năng và vùng.'],
      ['Nhớ lại chủ động + lặp lại ngắt quãng', 'Thẻ ghi nhớ dùng thuật toán lặp lại ngắt quãng; bài tập yêu cầu tự gõ đáp án thay vì chỉ nhận diện.'],
      ['Output có phản hồi', 'Shadowing, ghi âm, viết theo đề DELE và rubric tự đánh giá giúp biến kiến thức thành phản xạ.']
    ].map((x) => '<div class="card flat"><div class="t">' + x[0] + '</div><div class="v" style="margin-top:4px">' + x[1] + '</div></div>').join('') + '</div>';
    return h + '</div>';
  };

  /* ---------- Trang cấp độ ---------- */
  V.level = (L) => {
    const lv = (ES.levels || []).find((x) => x.code === L);
    if (!lv) return V.notFound();
    const p = App.levelProgress(L);
    const ts = (m) => App.byMod[m].filter((t) => App.firstLevel(t) === L);
    const also = (m) => App.byMod[m].filter((t) => App.firstLevel(t) !== L && (t.lv || []).indexOf(L) >= 0);
    const i = App.LEVELS.indexOf(L);
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Lộ trình', '#/plan'], [L]]) +
      '<div class="topic-head"><div class="ttl"><h1 style="color:var(--' + L + ')">' + L + ' · ' + lv.name + '</h1><div class="sub">' + lv.vi + '</div></div>' +
      '<div style="min-width:220px"><div class="small muted">Hoàn thành cấp ' + L + ': ' + p.pct + '%</div>' + App.bar(p.pct, 'var(--' + L + ')') + '<div class="small muted" style="margin-top:4px">' + p.td + '/' + p.topics + ' bài · ' + p.cd + '/' + p.checks + ' năng lực</div></div></div>' +
      '<p class="lead">' + lv.desc + '</p>' +
      '<div class="row small muted">' + ic('cal') + 'Thời lượng tham khảo: ' + lv.hours + ' · ' + lv.months + '</div>';

    h += '<div class="tabs" data-tabs="lv">' + ['Mục tiêu', 'Kiến thức', 'Bốn kỹ năng', 'Checklist năng lực', 'Chuyển cấp'].map((x, k) => '<button class="tab' + (k ? '' : ' on') + '" data-tab="' + k + '">' + x + '</button>').join('') + '</div>';

    // Tab 0: mục tiêu
    h += '<div data-pane="0"><div class="grid g2">' +
      '<div class="card flat"><h3>Điều kiện đầu vào</h3><ul>' + lv.entry.map((x) => '<li>' + x + '</li>').join('') + '</ul></div>' +
      '<div class="card flat"><h3>Mục tiêu đầu ra</h3>' + Object.keys(App.SKILLS).map((k) => '<p><b>' + App.SKILLS[k] + ':</b> ' + lv.exit[k] + '</p>').join('') + '</div></div>' +
      (lv.focus ? '<h3>Trọng tâm của cấp</h3>' + App.tableHTML([['Mảng', 'Trọng tâm']].concat(lv.focus)) : '') +
      '<h3>Từ kiến thức đến năng lực</h3><p class="muted small">Mỗi điểm ngữ pháp trong cấp này phục vụ một năng lực giao tiếp cụ thể:</p>' +
      App.tableHTML([['Kiến thức', 'Dùng để làm gì trong thực tế']].concat(ts('grammar').filter((t) => t.use).map((t) => ['[[' + t.id + ']]', t.use]))) + '</div>';

    // Tab 1: kiến thức
    const sec = (m, title) => { const a = ts(m), b = also(m); if (!a.length && !b.length) return ''; return '<div class="sec-title"><h3 style="margin:0">' + title + '</h3><span class="cnt">' + a.length + ' bài mới' + (b.length ? ' · ' + b.length + ' bài ôn/nâng cao' : '') + '</span></div><div class="grid g3">' + a.map(App.topicCard).join('') + '</div>' + (b.length ? '<details class="fold"><summary>Tiếp tục đào sâu ở cấp này (' + b.length + ')</summary><div class="fold-b grid g3">' + b.map(App.topicCard).join('') + '</div></details>' : ''); };
    h += '<div data-pane="1" class="hidden">' + sec('grammar', 'Ngữ pháp') + sec('vocab', 'Từ vựng') + sec('phon', 'Ngữ âm') + sec('think', 'Tư duy ngôn ngữ') + sec('tips', 'Kinh nghiệm thực chiến') + '</div>';

    // Tab 2: kỹ năng
    h += '<div data-pane="2" class="hidden"><div class="grid g2">' + Object.keys(App.SKILLS).map((k) => {
      const sk = ES.skills[k], x = sk.levels[L];
      return '<div class="card flat"><div class="row">' + ic(sk.icon) + '<h3 style="margin:0">' + App.SKILLS[k] + ' <span class="muted es" style="font-weight:400">· ' + sk.t + '</span></h3></div><p style="margin-top:8px"><b>Mục tiêu:</b> ' + x.goal + '</p><b class="small">Hoạt động</b><ul>' + x.act.map((a) => '<li>' + a + '</li>').join('') + '</ul><b class="small">Tài liệu gợi ý</b><ul>' + x.mat.map((a) => '<li>' + a + '</li>').join('') + '</ul><p class="small"><b>Tự kiểm tra:</b> ' + x.check + '</p><a class="small" href="#/skills/' + k + '">Toàn bộ chương trình ' + App.SKILLS[k] + ' →</a></div>';
    }).join('') + '</div></div>';

    // Tab 3: checklist
    h += '<div data-pane="3" class="hidden"><p class="muted">Đánh dấu khi bạn <b>thực sự làm được</b> (không phải “đã học qua”). Đây là thước đo chính để chuyển cấp.</p><div class="checks">' +
      lv.can.map((c, k) => { const on = !!S().check[L + ':' + k]; return '<label class="check' + (on ? ' on' : '') + '"><input type="checkbox" data-check="' + L + ':' + k + '"' + (on ? ' checked' : '') + '><span><span class="sk">' + App.SKILLS[c[0]] + '</span>' + c[1] + '</span></label>'; }).join('') + '</div></div>';

    // Tab 4: chuyển cấp
    h += '<div data-pane="4" class="hidden"><div class="grid g2"><div class="card flat"><h3>Nền tảng bắt buộc trước khi lên ' + (App.LEVELS[i + 1] || 'mức tinh thông') + '</h3><ul>' + lv.must.map((x) => '<li>' + App.md(x) + '</li>').join('') + '</ul></div>' +
      '<div class="card flat"><h3>Tiêu chí hoàn thành cấp ' + L + '</h3><ul>' + lv.done.map((x) => '<li>' + App.md(x) + '</li>').join('') + '</ul></div></div>' +
      '<div class="row" style="margin-top:14px"><a class="btn primary" href="#/test/' + L + '">' + ic('test') + 'Làm bài kiểm tra định kỳ ' + L + '</a><a class="btn" href="#/exams/dele/' + L + '">' + ic('award') + 'DELE ' + L + '</a><a class="btn" href="#/plan/' + L + '">' + ic('cal') + 'Kế hoạch ' + L + '</a></div></div>';

    h += '<div class="pager">' + (i > 0 ? '<a href="#/level/' + App.LEVELS[i - 1] + '"><div class="lbl">← Cấp trước</div>' + App.LEVELS[i - 1] + '</a>' : '<span></span>') + (i < 5 ? '<a class="next" href="#/level/' + App.LEVELS[i + 1] + '"><div class="lbl">Cấp sau →</div>' + App.LEVELS[i + 1] + '</a>' : '') + '</div>';
    return h + '</div>';
  };

  /* ---------- Danh sách module ---------- */
  V.module = (m) => {
    const M = App.MODULES[m];
    if (!M) return V.notFound();
    const lvf = S().prefs.level;
    const list = App.byMod[m].filter((t) => App.inLevel(t, lvf));
    const cats = [];
    list.forEach((t) => { let c = cats.find((x) => x.n === t.cat); if (!c) cats.push((c = { n: t.cat, items: [] })); c.items.push(t); });
    const intro = (ES.moduleIntro || {})[m] || '';
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], [M.vi]]) +
      '<div class="page-head"><h1>' + M.vi + ' <span class="muted es" style="font-weight:400">· ' + M.name + '</span></h1>' + (intro ? '<p class="lead">' + intro + '</p>' : '') + '</div>' +
      '<div class="filters"><input class="inp" id="modFilter" placeholder="Lọc trong ' + M.vi.toLowerCase() + '…" style="flex:1;max-width:360px">' +
      '<span class="small muted">' + (lvf === 'all' ? 'Đang hiện mọi cấp độ' : 'Đang lọc cấp ' + lvf + ' (đổi ở thanh trên)') + ' · ' + list.length + ' chủ đề</span></div>';
    if (!list.length) h += '<div class="empty">Chưa có chủ đề cho cấp này.</div>';
    cats.forEach((c) => {
      h += '<div class="mod-cat"><div class="sec-title"><h2>' + c.n + '</h2><span class="cnt">' + c.items.length + '</span></div><div class="grid g3">' + c.items.map((t) => App.topicCard(t).replace('<a class="card flat"', '<a class="card flat" data-f="' + esc(App.norm(t.t + ' ' + t.vi + ' ' + (t.sum || ''))) + '"')).join('') + '</div></div>';
    });
    return { html: h + '</div>', mount: (root) => {
      const f = App.$('#modFilter', root);
      f.addEventListener('input', () => {
        const q = App.norm(f.value);
        App.$$('[data-f]', root).forEach((c) => c.classList.toggle('hidden', q && c.dataset.f.indexOf(q) < 0));
        App.$$('.mod-cat', root).forEach((s) => s.classList.toggle('hidden', !App.$$('[data-f]:not(.hidden)', s).length));
      });
    } };
  };

  /* ---------- Trang bài học ---------- */
  V.topic = (id) => {
    const t = App.topics[id];
    if (!t) return V.notFound();
    App.touch(id);
    const M = App.MODULES[t.mod], list = App.byMod[t.mod], k = list.indexOf(t), prev = list[k - 1], next = list[k + 1];
    const done = !!S().done[id], sc = App.topicScore(t);
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], [M.vi, '#/m/' + t.mod], [t.cat || '']]) +
      '<div class="topic-head"><div class="ttl"><h1>' + t.t + '</h1><div class="sub">' + (t.vi || '') + '</div><div class="chips" style="margin-top:8px">' + App.lvChips(t.lv) + '</div></div>' +
      '<button class="btn done-toggle' + (done ? ' on' : '') + '" type="button" data-done="' + id + '">' + ic('check') + (done ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành') + '</button></div>';
    if (t.sum) h += '<p class="lead">' + App.md(t.sum) + '</p>';
    h += App.callout('core', 'Bản chất', t.core) + App.callout('use', 'Năng lực thực tế', t.use);
    const toc = (t.b || []).map((b, i) => b.h ? '<a href="javascript:void 0" data-scroll="b' + i + '">' + App.strip(b.h) + '</a>' : '').join('') +
      (t.err && t.err.length ? '<a href="javascript:void 0" data-scroll="sec-err">Lỗi thường gặp</a>' : '') + (t.q && t.q.length ? '<a href="javascript:void 0" data-scroll="sec-q">Bài tập (' + t.q.length + ')</a>' : '');
    if ((t.b || []).length > 2) h += '<div class="toc no-print">' + toc + '</div>';
    if (t.words) {
      h += '<h3>Từ vựng cốt lõi <span class="muted small" style="font-weight:400">(' + t.words.length + ' mục — đã có sẵn trong <a href="#/srs/' + id + '">bộ thẻ ghi nhớ</a>)</span></h3><div class="tb-wrap"><table class="tb wt"><thead><tr><th></th><th>Español</th><th>Tiếng Việt</th><th>Ghi chú</th></tr></thead><tbody>' +
        t.words.map((w) => '<tr><td>' + App.sayBtn(w[0], w[3]) + '</td><td class="es">' + w[0] + (w[3] ? ' ' + App.rgChip(w[3]) : '') + '</td><td>' + w[1] + '</td><td class="small muted">' + App.md(w[2] || '') + '</td></tr>').join('') + '</tbody></table></div>';
    }
    h += (t.b || []).map(App.blockHTML).join('');
    if (t.err && t.err.length) h += '<h2 id="sec-err" class="blk">Lỗi thường gặp</h2>' + App.errsHTML(t.err);
    if (t.reg) h += App.callout('reg', 'España ↔ Latinoamérica', t.reg);
    if (t.q && t.q.length) h += '<div class="sec-title blk" id="sec-q"><h2>Bài tập</h2><span class="cnt qscore" data-tid="' + id + '">' + sc.ok + '/' + sc.n + ' đúng</span></div>' + App.quizHTML(id, t.q);
    h += '<h3>Ghi chú của tôi</h3><textarea class="note" data-tnote="' + id + '" placeholder="Ghi lại ví dụ của riêng bạn, câu bạn hay sai, liên tưởng giúp nhớ…">' + esc(S().tnotes[id] || '') + '</textarea>';
    const rel = (t.rel || []).map((r) => App.topics[r]).filter(Boolean);
    if (rel.length || (t.res && t.res.length)) {
      h += '<div class="grid g2" style="margin-top:18px">' + (rel.length ? '<div><h4>Liên quan</h4><div class="chips">' + rel.map((r) => '<a class="chip" href="#/t/' + r.id + '">' + r.t + '</a>').join('') + '</div></div>' : '') +
        (t.res && t.res.length ? '<div><h4>Tài liệu tham khảo</h4><div class="chips">' + App.resLinks(t.res) + '</div></div>' : '') + '</div>';
    }
    h += '<div class="pager">' + (prev ? '<a href="#/t/' + prev.id + '"><div class="lbl">← Trước</div>' + prev.t + '</a>' : '<span></span>') + (next ? '<a class="next" href="#/t/' + next.id + '"><div class="lbl">Tiếp →</div>' + next.t + '</a>' : '') + '</div>';
    return h + '</div>';
  };

  V.notFound = () => '<div class="page empty"><h2>Không tìm thấy trang</h2><p><a href="#/">Về trang tổng quan</a></p></div>';

  /* ---------- Tìm kiếm ---------- */
  App.searchIndex = () => {
    if (App._idx) return App._idx;
    const items = [];
    const add = (k, t, v, href, body) => items.push({ k, t: App.strip(t), v: App.strip(v), href, body: App.strip(body || '') });
    const flat = (x) => (Array.isArray(x) ? x.map(flat).join(' ') : x == null ? '' : String(x));
    Object.values(App.topics).forEach((t) => {
      add(App.MODULES[t.mod].vi, t.t, t.vi, '#/t/' + t.id, flat([t.sum, t.core, t.use, (t.b || []).map((b) => [b.h, b.p, b.li, b.tb, b.ex, b.tip, b.warn]), t.err, t.reg, t.cat]));
      (t.words || []).forEach((w) => add('Từ vựng · ' + t.t, w[0], w[1], '#/t/' + t.id, w[2]));
    });
    const va = ES.variation || {};
    (va.lex || []).forEach((r) => add('España ↔ Latinoamérica · từ vựng', r[0], 'ES: ' + r[1] + ' · MX: ' + r[2] + ' · AR: ' + r[3] + ' · CO: ' + r[4] + ' · Caribe: ' + r[5], '#/compare/lex', r[6]));
    (va.risky || []).forEach((r) => add('Từ dễ gây hiểu lầm theo vùng', r[0], r[1], '#/compare/risky', r[2] + ' ' + (r[3] || '')));
    (va.phon || []).forEach((r) => add('España ↔ Latinoamérica · phát âm', r.f, r.vi, '#/compare/phon', flat([r.ES, r.MX, r.AR, r.CO, r.CAR, r.note])));
    (va.gram || []).forEach((r) => add('España ↔ Latinoamérica · ngữ pháp', r.t, '', '#/compare/gram', flat([r.p, r.ex])));
    (va.prag || []).forEach((r) => add('España ↔ Latinoamérica · ngữ dụng', r.t, '', '#/compare/prag', flat([r.p, r.ex])));
    (ES.resources || []).forEach((r) => add('Tài nguyên · ' + r.c, r.n, r.d2, r.u, r.u));
    Object.keys(ES.skills || {}).forEach((k) => { const s = ES.skills[k]; add('Kỹ năng', s.t, App.SKILLS[k], '#/skills/' + k, flat([s.intro, s.principles, s.methods])); });
    (ES.levels || []).forEach((l) => add('Lộ trình', l.code + ' · ' + l.name, l.vi, '#/level/' + l.code, flat([l.desc, l.entry, l.must, l.done, l.can])));
    const ex = ES.exams || {};
    App.LEVELS.forEach((L) => { const d = ex.dele && ex.dele.levels[L]; if (d) add('Chứng chỉ', 'DELE ' + L, 'Cấu trúc, chiến thuật, lỗi mất điểm', '#/exams/dele/' + L, flat([d.parts, d.strategy, d.errors])); });
    if (ex.siele) add('Chứng chỉ', 'SIELE', 'Cấu trúc, thang điểm, so sánh với DELE', '#/exams/siele', flat([ex.siele.intro, ex.siele.strategy]));
    items.forEach((x) => { x.nt = App.norm(x.t); x.nv = App.norm(x.v); x.nb = App.norm(x.body); });
    return (App._idx = items);
  };
  const hl = (text, terms) => {
    const n = App.norm(text); const marks = [];
    terms.forEach((t) => { let p = n.indexOf(t); while (p >= 0) { marks.push([p, p + t.length]); p = n.indexOf(t, p + t.length); } });
    if (!marks.length) return esc(text);
    marks.sort((a, b) => a[0] - b[0]);
    let out = '', last = 0;
    marks.forEach(([a, b]) => { if (a < last) return; out += esc(text.slice(last, a)) + '<mark>' + esc(text.slice(a, b)) + '</mark>'; last = b; });
    return out + esc(text.slice(last));
  };
  App.search = (q) => {
    const terms = App.norm(q).split(/\s+/).filter((x) => x.length > 0);
    if (!terms.length) return [];
    const res = [];
    App.searchIndex().forEach((x) => {
      let score = 0;
      for (const t of terms) {
        const inT = x.nt.indexOf(t) >= 0, inV = x.nv.indexOf(t) >= 0, inB = x.nb.indexOf(t) >= 0;
        if (!inT && !inV && !inB) return;
        if (inT) score += x.nt === t ? 40 : (x.nt.startsWith(t) ? 18 : 10);
        if (inV) score += 5;
        if (inB) score += Math.min(6, x.nb.split(t).length - 1);
      }
      res.push({ x, score });
    });
    res.sort((a, b) => b.score - a.score);
    return res.slice(0, 80).map((r) => {
      const x = r.x; let sn = '';
      if (x.body) { const p = Math.max(0, x.nb.indexOf(terms[0])); const st = Math.max(0, p - 70); sn = (st ? '…' : '') + x.body.slice(st, st + 220) + (x.body.length > st + 220 ? '…' : ''); }
      return { x, t: hl(x.t, terms), v: hl(x.v, terms), sn: hl(sn, terms) };
    });
  };
  V.search = (q) => {
    q = decodeURIComponent(q || '');
    const r = App.search(q);
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Tìm kiếm']]) + '<h1>Kết quả cho “' + esc(q) + '”</h1><p class="muted">' + r.length + ' kết quả · tìm không phân biệt dấu (vd. “arbol” tìm được “árbol”).</p>';
    if (!r.length) h += '<div class="empty">Không tìm thấy. Thử từ khóa ngắn hơn, hoặc từ tiếng Tây Ban Nha / tiếng Việt khác.</div>';
    h += r.map((o) => { const ext = /^https?:/.test(o.x.href); return '<a class="sr" href="' + esc(o.x.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><div class="k">' + esc(o.x.k) + (ext ? ' ↗' : '') + '</div><div class="t es" style="font-size:1.08rem">' + o.t + '</div>' + (o.v ? '<div class="small">' + o.v + '</div>' : '') + (o.sn ? '<div class="sn">' + o.sn + '</div>' : '') + '</a>'; }).join('');
    return h + '</div>';
  };

  /* ---------- Bản đồ tư duy ---------- */
  App.mindTree = () => {
    const topicNode = (t) => ({ label: t.t, sub: t.vi, href: '#/t/' + t.id, lv: t.lv, tid: t.id, info: t.sum, use: t.use, n: (t.q || []).length });
    const modNode = (m) => {
      const M = App.MODULES[m], cats = [];
      App.byMod[m].forEach((t) => { let c = cats.find((x) => x.label === t.cat); if (!c) cats.push((c = { label: t.cat, children: [] })); c.children.push(topicNode(t)); });
      return { label: M.vi + ' · ' + M.name, color: M.color, href: '#/m/' + m, info: (ES.moduleIntro || {})[m], children: cats };
    };
    const ul = (arr) => '<ul>' + arr.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
    const va = ES.variation || {};
    return {
      label: 'Español A1 → C2', root: true, info: 'Bản đồ toàn bộ hệ thống. Bấm một nút để mở/thu nhánh và xem chi tiết ở bảng bên phải; bấm “Mở bài học” để đi tới nội dung.',
      children: [
        { label: 'Lộ trình A1 → C2', color: 'var(--A1)', href: '#/plan', info: 'Sáu cấp độ theo Khung tham chiếu châu Âu (CEFR) và Plan Curricular del Instituto Cervantes. Mỗi cấp có đầu vào, đầu ra, nền tảng bắt buộc và tiêu chí hoàn thành.', children: (ES.levels || []).map((L) => ({
          label: L.code + ' · ' + L.name, color: 'var(--' + L.code + ')', href: '#/level/' + L.code, lv: [L.code], info: L.desc, children: [
            { label: 'Đầu vào', lv: [L.code], info: ul(L.entry) },
            { label: 'Đầu ra (4 kỹ năng)', lv: [L.code], info: ul(Object.keys(App.SKILLS).map((k) => '<b>' + App.SKILLS[k] + ':</b> ' + L.exit[k])) },
            { label: 'Nền tảng bắt buộc', lv: [L.code], info: ul(L.must.map(App.md)) },
            { label: 'Tiêu chí hoàn thành', lv: [L.code], info: ul(L.done.map(App.md)), href: '#/test/' + L.code },
            { label: 'DELE ' + L.code, lv: [L.code], href: '#/exams/dele/' + L.code, info: 'Cấu trúc đề, chiến thuật và đề mô phỏng DELE ' + L.code + '.' }
          ] })) },
        modNode('grammar'), modNode('vocab'), modNode('phon'), modNode('think'),
        { label: 'Bốn kỹ năng', color: 'var(--B1)', href: '#/skills', info: 'Chương trình riêng cho Nghe – Nói – Đọc – Viết ở từng cấp.', children: Object.keys(App.SKILLS).map((k) => ({
          label: App.SKILLS[k] + ' · ' + ES.skills[k].t, href: '#/skills/' + k, info: ES.skills[k].intro, children: App.LEVELS.map((L) => ({ label: L, lv: [L], href: '#/skills/' + k, info: '<b>Mục tiêu:</b> ' + ES.skills[k].levels[L].goal + ul(ES.skills[k].levels[L].act) })) })) },
        modNode('tips'),
        { label: 'España ↔ Latinoamérica', color: 'var(--rLA)', href: '#/compare', info: 'Hệ thống nhận diện khác biệt giữa tiếng Tây Ban Nha ở Tây Ban Nha và các vùng Mỹ Latinh.', children: [
          { label: 'Hồ sơ vùng', href: '#/compare/regions', children: (va.regions || []).map((r) => ({ label: r.t, href: '#/compare/regions', info: ul(r.p) })) },
          { label: 'Từ vựng khác nhau', href: '#/compare/lex', info: (va.lex || []).length + ' khái niệm, so sánh 5 vùng.' },
          { label: 'Phát âm', href: '#/compare/phon', info: (va.phon || []).length + ' đặc điểm: distinción/seseo, yeísmo, rehilamiento, aspiración…' },
          { label: 'Ngữ pháp', href: '#/compare/gram', children: (va.gram || []).map((g) => ({ label: App.strip(g.t), href: '#/compare/gram', info: g.p })) },
          { label: 'Ngữ dụng & văn hóa', href: '#/compare/prag', children: (va.prag || []).map((g) => ({ label: App.strip(g.t), href: '#/compare/prag', info: g.p })) },
          { label: 'Từ dễ gây hiểu lầm', href: '#/compare/risky', info: 'Cùng một từ, nghĩa rất khác (đôi khi thô tục) tùy quốc gia.' }
        ] },
        { label: 'Chứng chỉ DELE & SIELE', color: 'var(--C2)', href: '#/exams', info: 'Cấu trúc, tiêu chí, chiến thuật, đề mô phỏng, rubric tự chấm.', children: App.LEVELS.map((L) => ({ label: 'DELE ' + L, lv: [L], href: '#/exams/dele/' + L })).concat([{ label: 'SIELE', href: '#/exams/siele' }, { label: 'Năng lực thi ≠ năng lực dùng', href: '#/exams' }]) },
        { label: 'Thư viện tài nguyên', color: 'var(--A2)', href: '#/resources', children: Array.from(new Set((ES.resources || []).map((r) => r.c))).map((c) => ({ label: c, href: '#/resources', info: ul((ES.resources || []).filter((r) => r.c === c).map((r) => esc(r.n))) })) }
      ]
    };
  };

  V.map = () => {
    const nodes = [];
    const lvf = S().prefs.level;
    const render = (n, depth, color) => {
      const id = nodes.length; nodes.push(n); n._id = id; n._depth = depth;
      const c = n.color || color;
      const kids = n.children && n.children.length;
      const dim = lvf !== 'all' && n.lv && n.lv.indexOf(lvf) < 0;
      const done = n.tid && S().done[n.tid];
      const cls = 'nd' + (n.root ? ' root' : '') + (depth === 1 ? ' d1' : '') + (dim ? ' dim' : '');
      let h = '<li class="' + (depth >= 1 && kids ? 'closed' : '') + '"><button class="' + cls + '" type="button" data-node="' + id + '"' + (c ? ' style="--nc:' + c + '"' : '') + ' title="' + esc(App.strip(n.sub || n.label)) + '">' +
        (n.tid ? '' : '') + '<span>' + n.label + '</span>' + (done ? '<span class="dn">✓</span>' : '') + (kids ? '<span class="tw">' + n.children.length + '</span>' : '') + '</button>';
      if (kids) h += '<ul>' + n.children.map((x) => render(x, depth + 1, c)).join('') + '</ul>';
      return h + '</li>';
    };
    const tree = App.mindTree();
    const html = '<div class="page wide">' + crumbs([['Tổng quan', '#/'], ['Bản đồ tư duy']]) +
      '<div class="page-head"><h1>Bản đồ tư duy toàn hệ thống</h1><p class="lead">Mỗi nhánh mở rộng được: lộ trình, ngữ pháp, từ vựng, ngữ âm, tư duy, bốn kỹ năng, thực chiến, biến thể vùng miền, chứng chỉ và tài nguyên. Bộ lọc cấp độ ở thanh trên sẽ làm mờ những nút không thuộc cấp đó.</p></div>' +
      '<div class="mm-tools"><button class="btn sm" data-mm="d1">Thu gọn</button><button class="btn sm" data-mm="d2">Mở 2 tầng</button><button class="btn sm" data-mm="all">Mở tất cả</button><input class="inp" id="mmFind" placeholder="Tìm nút trên bản đồ…" style="height:30px;flex:1;max-width:280px"></div>' +
      '<div class="mm-wrap"><div class="mm-canvas" id="mmCanvas"><ul class="mm">' + render(tree, 0) + '</ul></div><aside class="mm-panel card" id="mmPanel"></aside></div></div>';
    const panel = (n) => {
      const t = n.tid ? App.topics[n.tid] : null;
      let h = '<div class="small muted">' + (n._depth === 0 ? 'Gốc' : 'Tầng ' + n._depth) + '</div><h3 style="margin:2px 0 4px" class="' + (t ? 'es' : '') + '">' + n.label + '</h3>' + (n.sub ? '<div class="muted" style="margin-bottom:6px">' + n.sub + '</div>' : '') + (n.lv ? '<div class="chips" style="margin-bottom:8px">' + App.lvChips(n.lv) + '</div>' : '');
      if (n.info) h += '<div class="small" style="margin-bottom:8px">' + App.md(n.info) + '</div>';
      if (n.use) h += App.callout('use', 'Kiến thức → năng lực', n.use);
      if (t) {
        const sc = App.topicScore(t);
        h += '<div class="small muted" style="margin:6px 0">' + ((t.b || []).reduce((a, b) => a + (b.ex ? b.ex.length : 0), 0) + (t.words ? t.words.length : 0)) + ' ví dụ/mục từ · ' + sc.n + ' bài tập (' + sc.ok + ' đúng)' + (S().done[t.id] ? ' · <b style="color:var(--ok)">đã hoàn thành</b>' : '') + '</div>';
        if (t.rel && t.rel.length) h += '<div class="small" style="margin-bottom:6px">Liên quan: ' + t.rel.map((r) => App.topics[r] ? '<a href="#/t/' + r + '">' + App.topics[r].t + '</a>' : '').filter(Boolean).join(', ') + '</div>';
        if (t.res && t.res.length) h += '<div class="chips" style="margin-bottom:8px">' + App.resLinks(t.res) + '</div>';
      }
      if (n.children && n.children.length) h += '<div class="small muted" style="margin-bottom:8px">' + n.children.length + ' nhánh con</div>';
      if (n.href) h += '<a class="btn primary sm" href="' + n.href + '">' + ic('arrow') + (t ? 'Mở bài học & bài tập' : 'Mở trang') + '</a>';
      return h;
    };
    return { html, mount: (root) => {
      const P = App.$('#mmPanel', root), C = App.$('#mmCanvas', root);
      P.innerHTML = panel(nodes[0]);
      C.addEventListener('click', (e) => {
        const b = e.target.closest('[data-node]'); if (!b) return;
        const n = nodes[+b.dataset.node], li = b.parentElement;
        if (n.children && n.children.length && n._depth > 0) li.classList.toggle('closed');
        App.$$('.nd.sel', C).forEach((x) => x.classList.remove('sel')); b.classList.add('sel');
        P.innerHTML = panel(n);
      });
      C.addEventListener('dblclick', (e) => { const b = e.target.closest('[data-node]'); if (b && nodes[+b.dataset.node].href) location.hash = nodes[+b.dataset.node].href; });
      const setDepth = (d) => App.$$('li', C).forEach((li) => { const b = li.querySelector(':scope > .nd'); const n = nodes[+b.dataset.node]; if (n.children && n._depth > 0) li.classList.toggle('closed', n._depth >= d); });
      App.$$('[data-mm]', root).forEach((b) => b.addEventListener('click', () => setDepth(b.dataset.mm === 'd1' ? 1 : b.dataset.mm === 'd2' ? 2 : 99)));
      const f = App.$('#mmFind', root);
      f.addEventListener('input', App.debounce(() => {
        const q = App.norm(f.value.trim());
        App.$$('.nd', C).forEach((x) => x.classList.remove('sel'));
        if (!q) return;
        setDepth(1);
        let first = null;
        App.$$('.nd', C).forEach((b) => {
          const n = nodes[+b.dataset.node];
          if (App.norm(App.strip(n.label + ' ' + (n.sub || ''))).indexOf(q) >= 0) {
            b.classList.add('sel'); if (!first) first = b;
            let li = b.parentElement.parentElement.closest('li');
            while (li) { li.classList.remove('closed'); li = li.parentElement.closest('li'); }
          }
        });
        if (first) { first.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' }); P.innerHTML = panel(nodes[+first.dataset.node]); }
      }, 250));
    } };
  };
})();
