/* views-extra.js — so sánh vùng miền, chứng chỉ, kỹ năng, kế hoạch, tiến độ, tài nguyên, cài đặt */
(function () {
  'use strict';
  const App = window.App, ES = window.ES, esc = App.esc, ic = App.icon, V = App.views;
  const S = () => App.S();
  const crumbs = App.crumbs;
  const ul = (arr) => '<ul>' + (arr || []).map((x) => '<li>' + App.md(x) + '</li>').join('') + '</ul>';
  const linkTabs = (base, tabs, cur) => '<div class="tabs">' + tabs.map(([k, label]) => '<a class="tab' + (k === cur ? ' on' : '') + '" href="' + base + '/' + k + '">' + label + '</a>').join('') + '</div>';
  const RG = ['ES', 'MX', 'AR', 'CO', 'CAR'];

  /* ---------- España ↔ Latinoamérica ---------- */
  V.compare = (tab) => {
    const va = ES.variation; tab = tab || 'regions';
    const tabs = [['regions', 'Hồ sơ vùng'], ['lex', 'Từ vựng'], ['phon', 'Phát âm'], ['gram', 'Ngữ pháp'], ['prag', 'Ngữ dụng & văn hóa'], ['risky', 'Từ dễ hiểu lầm'], ['listen', 'Nghe thử giọng']];
    let h = '<div class="page wide">' + crumbs([['Tổng quan', '#/'], ['España ↔ Latinoamérica']]) +
      '<div class="page-head"><h1>España ↔ Latinoamérica</h1><p class="lead">' + va.intro + '</p><div class="region-legend">' + RG.map((r) => App.rgChip(r, App.REGIONS[r].name + ' · ' + r)).join('') + '</div></div>' + linkTabs('#/compare', tabs, tab);
    if (tab === 'regions') {
      h += '<div class="grid g2">' + va.regions.map((r) => '<div class="card rcard" style="--rc:var(--r' + r.r + ')"><div class="row"><h3 style="margin:0">' + r.t + '</h3><span class="spacer"></span>' + App.sayR(r.say, r.r) + '</div><p class="small muted" style="margin:4px 0 8px">' + (r.where || '') + '</p>' + ul(r.p) + '<p class="es small" style="margin:0">«' + r.say + '»</p></div>').join('') + '</div>' +
        App.callout('warn', 'Đừng quá khái quát', va.caveat);
    } else if (tab === 'lex') {
      h += '<div class="filters"><input class="inp" id="lexF" placeholder="Lọc: xe buýt, carro, jugo…" style="flex:1;max-width:340px"><span class="small muted">' + va.lex.length + ' khái niệm · bấm 🔊 để nghe bằng giọng của vùng đó (nếu máy có cài)</span></div>' +
        '<div class="tb-wrap"><table class="tb mx-table" id="lexT"><thead><tr><th>Khái niệm</th>' + RG.map((r) => '<th style="color:var(--r' + r + ')">' + App.REGIONS[r].name + '</th>').join('') + '<th>Ghi chú</th></tr></thead><tbody>' +
        va.lex.map((row) => '<tr data-f="' + esc(App.norm(row.join(' '))) + '"><td><b>' + row[0] + '</b></td>' + RG.map((r, k) => { const w = row[k + 1]; return '<td class="es">' + (w ? w + ' ' + App.sayBtn(w.replace(/\(.*?\)/g, '').split(/[\/,;]/)[0], r) : '<span class="muted">—</span>') + '</td>'; }).join('') + '<td class="small muted">' + (row[6] || '') + '</td></tr>').join('') + '</tbody></table></div>' +
        App.callout('tip', 'Chiến lược', va.lexTip);
    } else if (tab === 'phon') {
      h += va.phon.map((f) => '<div class="card flat" style="margin-bottom:12px"><div class="row"><h3 style="margin:0">' + f.f + '</h3><span class="muted">· ' + f.vi + '</span></div>' +
        '<div class="tb-wrap" style="margin-top:10px"><table class="tb"><thead><tr>' + RG.map((r) => '<th style="color:var(--r' + r + ')">' + App.REGIONS[r].name + '</th>').join('') + '</tr></thead><tbody><tr>' + RG.map((r) => '<td class="small">' + (f[r] || '—') + '</td>').join('') + '</tr></tbody></table></div>' +
        (f.note ? '<p class="small">' + App.md(f.note) + '</p>' : '') +
        (f.demo ? '<div class="row"><span class="es">«' + f.demo + '»</span><span class="spacer"></span>' + RG.map((r) => App.sayR(f.demo, r)).join('') + '</div>' : '') + '</div>').join('') +
        App.callout('warn', 'Về giọng máy đọc', 'Giọng tổng hợp (TTS) chỉ mô phỏng gần đúng; nhiều đặc điểm (bật hơi /s/ ở Caribe, rehilamiento ở Buenos Aires) có thể không thể hiện rõ. Hãy dùng các nguồn ghi âm người thật trong <a href="#/resources">Thư viện tài nguyên</a> (Radio Ambulante, RTVE, Dreaming Spanish…).');
    } else if (tab === 'gram' || tab === 'prag') {
      h += va[tab].map((g) => '<div class="card flat" style="margin-bottom:12px"><h3 style="margin-top:0">' + g.t + '</h3>' + (Array.isArray(g.p) ? g.p : [g.p]).map((p) => '<p>' + App.md(p) + '</p>').join('') + (g.tb ? App.tableHTML(g.tb) : '') + App.exHTML(g.ex) + (g.tip ? App.callout('tip', 'Áp dụng', g.tip) : '') + '</div>').join('');
    } else if (tab === 'risky') {
      h += App.callout('warn', 'Đọc trước', va.riskyIntro) +
        App.tableHTML([['Từ', 'Nghĩa trung tính / ở Tây Ban Nha', 'Nghĩa khác ở nơi khác', 'Nên nói thế nào']].concat(va.risky.map((r) => ['~<b>' + r[0] + '</b>', r[1], r[2], r[3] || ''])));
    } else if (tab === 'listen') {
      const vs = App.TTS.voices;
      h += '<div class="grid g2"><div class="card flat"><h3>Giọng tiếng Tây Ban Nha đang có trên máy</h3>' + (vs.length ? '<ul>' + vs.map((v) => '<li><b>' + esc(v.name) + '</b> <span class="muted">(' + esc(v.lang) + ')</span> <button class="say" data-say="Hola, ¿qué tal? Encantado de conocerte." data-voice="' + esc(v.voiceURI) + '">' + ic('speaker') + '</button></li>').join('') + '</ul>' : '<p class="muted">Chưa thấy giọng tiếng Tây Ban Nha nào. Xem hướng dẫn cài bên cạnh.</p>') + '<p class="small"><a href="#/settings">Chọn giọng cho từng vùng →</a></p></div>' +
        '<div class="card flat"><h3>Cài thêm giọng (miễn phí)</h3>' + ul(va.voiceHelp) + '</div></div>' +
        '<h3>Câu thử nghiệm — cùng một câu, năm giọng</h3>' + va.listen.map((s) => '<div class="ex" style="margin-bottom:6px;grid-template-columns:1fr"><span class="s">' + s[0] + '</span><span class="tr">' + s[1] + '</span><span class="nt">' + s[2] + '</span><div class="row" style="margin-top:4px">' + RG.map((r) => App.sayR(s[0], r)).join('') + '</div></div>').join('');
    }
    return { html: h + '</div>', mount: (root) => {
      const f = App.$('#lexF', root);
      if (f) f.addEventListener('input', () => { const q = App.norm(f.value); App.$$('#lexT tbody tr', root).forEach((tr) => tr.classList.toggle('hidden', q && tr.dataset.f.indexOf(q) < 0)); });
      App.$$('[data-voice]', root).forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation(); speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(b.dataset.say); const v = App.TTS.voices.find((x) => x.voiceURI === b.dataset.voice); if (v) { u.voice = v; u.lang = v.lang; } speechSynthesis.speak(u);
      }, true));
    } };
  };

  /* ---------- Chứng chỉ ---------- */
  const vb = (ok) => ok ? '<span class="vbadge yes" title="Đã đối chiếu với tài liệu chính thức">✓ chính thức</span>' : '<span class="vbadge chk" title="Cần đối chiếu Guía del examen mới nhất">⚠ cần đối chiếu</span>';
  V.exams = (kind, L) => {
    const ex = ES.exams;
    if (kind === 'dele' && L) return V.deleLevel(L);
    if (kind === 'siele') return V.siele();
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Chứng chỉ']]) + '<div class="page-head"><h1>Chứng chỉ quốc tế: DELE & SIELE</h1><p class="lead">' + ex.intro + '</p></div>' +
      App.callout('warn', 'Trạng thái kiểm chứng', ex.verifyNote) +
      (ex.dele.calendar ? App.callout('tip', 'Lịch thi DELE', ex.dele.calendar) : '') +
      '<h2>DELE theo cấp độ</h2><div class="grid g3">' + App.LEVELS.map((x) => { const d = ex.dele.levels[x]; return '<a class="card" href="#/exams/dele/' + x + '" style="border-top:4px solid var(--' + x + ')"><div class="t" style="color:var(--' + x + ')">DELE ' + x + '</div><div class="v">' + d.total + ' · ' + d.parts.length + ' phần thi</div><div class="small" style="margin-top:6px">' + d.who + '</div></a>'; }).join('') + '<a class="card" href="#/exams/siele" style="border-top:4px solid var(--rLA)"><div class="t">SIELE</div><div class="v">Thi trên máy tính · thang 0–1000</div><div class="small" style="margin-top:6px">Một bài thi đa cấp A1–C1, chọn ngày thi linh hoạt.</div></a></div>' +
      '<h2>DELE hay SIELE?</h2>' + App.tableHTML([['Tiêu chí', 'DELE', 'SIELE']].concat(ex.compare)) +
      '<h3>Chọn theo mục tiêu</h3>' + App.tableHTML([['Mục tiêu của bạn', 'Nên chọn', 'Lý do']].concat(ex.choose)) +
      '<h2>Năng lực làm bài thi ≠ năng lực sử dụng tiếng</h2>' + ex.vsReal.p.map((p) => '<p>' + p + '</p>').join('') + App.tableHTML([['Kỹ năng “ăn điểm” khi thi', 'Năng lực cần có ngoài đời']].concat(ex.vsReal.tb)) +
      App.callout('tip', 'Nguyên tắc của hệ thống này', ex.vsReal.rule) +
      '<h2>Nguồn chính thức</h2><ul>' + ex.sources.map((s) => '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + s[0] + '</a> — <span class="muted small">' + s[2] + '</span></li>').join('') + '</ul>';
    return h + '</div>';
  };

  V.deleLevel = (L) => {
    const ex = ES.exams, d = ex.dele.levels[L];
    if (!d) return V.notFound();
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Chứng chỉ', '#/exams'], ['DELE ' + L]]) +
      '<div class="topic-head"><div class="ttl"><h1 style="color:var(--' + L + ')">DELE ' + L + '</h1><div class="sub">' + d.who + '</div></div><a class="btn primary" href="#/mock/' + L + '">' + ic('test') + 'Làm đề mô phỏng ' + L + '</a></div>' +
      '<div class="tabs">' + ['Cấu trúc & chấm điểm', 'Chiến thuật', 'Lỗi mất điểm', 'Bài mẫu & phân tích', 'Rubric tự đánh giá'].map((x, k) => '<button class="tab' + (k ? '' : ' on') + '" data-tab="' + k + '">' + x + '</button>').join('') + '</div>';
    h += '<div data-pane="0"><p>Tổng thời gian: <b>' + d.total + '</b> ' + vb(true) + '</p>' +
      App.tableHTML([['Phần thi', 'Thời gian', 'Nội dung các tarea', 'Kiểm chứng']].concat(d.parts.map((p) => ['~<b>' + p[0] + '</b>', p[1], p[2], vb(p[3])]))) +
      '<h3>Cách tính điểm</h3>' + ul(ex.dele.scoring) + (d.scoreNote ? App.callout('warn', 'Riêng cấp ' + L, d.scoreNote) : '') +
      '<h3>Phân bổ thời gian gợi ý</h3>' + ul(d.time) + '</div>';
    h += '<div data-pane="1" class="hidden">' + d.strategy.map((s) => '<div class="card flat" style="margin-bottom:10px"><h4 style="margin-top:0">' + s[0] + '</h4>' + ul(s[1]) + '</div>').join('') + '</div>';
    h += '<div data-pane="2" class="hidden">' + ul(d.errors) + '<h3>Lỗi chung ở mọi cấp</h3>' + ul(ex.dele.commonErrors) + '</div>';
    h += '<div data-pane="3" class="hidden"><div class="card flat"><h3 style="margin-top:0">' + d.sample.title + '</h3><p class="small muted">' + d.sample.note + '</p><div class="passage">' + d.sample.task + '</div><h4>Bài làm mẫu</h4><div class="passage">' + d.sample.model + '</div><h4>Phân tích</h4>' + ul(d.sample.analysis) + '</div></div>';
    h += '<div data-pane="4" class="hidden">' + V.rubricHTML(L) + '</div>';
    return { html: h + '</div>', mount: (root) => V.rubricMount(root, L) };
  };

  V.rubricHTML = (L) => {
    const R = ES.exams.dele.rubric;
    const block = (key, title) => '<div class="card flat" style="margin-bottom:14px" data-rub="' + key + '"><h3 style="margin-top:0">' + title + '</h3><div class="rub">' + R[key].map((c, ci) => '<div class="rub-row"><div><b>' + c[0] + '</b><div class="small muted">' + c[1] + '</div></div><div class="rub-opts">' + c[2].map((desc, k) => '<label><input type="radio" name="' + key + ci + '" value="' + k + '"><span><b>' + k + '</b> · ' + desc + '</span></label>').join('') + '</div></div>').join('') + '</div><div class="row" style="margin-top:10px"><button class="btn primary sm" data-rubcalc="' + key + '">Tính kết quả</button><span class="rub-out"></span></div></div>';
    return '<p class="muted">' + ES.exams.dele.rubricIntro + '</p>' + block('writing', 'Expresión e interacción escritas — Viết') + block('speaking', 'Expresión e interacción orales — Nói');
  };
  V.rubricMount = (root, L) => {
    App.$$('[data-rubcalc]', root).forEach((b) => b.addEventListener('click', () => {
      const key = b.dataset.rubcalc, box = b.closest('[data-rub]'), R = ES.exams.dele.rubric[key];
      const vals = R.map((c, ci) => { const x = box.querySelector('input[name="' + key + ci + '"]:checked'); return x ? +x.value : null; });
      const out = box.querySelector('.rub-out');
      if (vals.some((v) => v === null)) { out.innerHTML = '<span class="small" style="color:var(--bad)">Hãy chọn mức cho tất cả tiêu chí.</span>'; return; }
      const sum = vals.reduce((a, v) => a + v, 0), max = R.length * 3, p = App.pct(sum, max);
      const weak = R.filter((c, i) => vals[i] <= 1).map((c) => c[0]);
      const verdict = p >= 67 ? '<b style="color:var(--ok)">Ổn định ở mức đạt (' + p + '%)</b>' : p >= 50 ? '<b style="color:var(--warn)">Sát ngưỡng (' + p + '%) — rủi ro cao</b>' : '<b style="color:var(--bad)">Chưa đạt (' + p + '%)</b>';
      out.innerHTML = verdict + (weak.length ? ' · Ưu tiên cải thiện: ' + weak.join(', ') : '');
      S().rubrics.push({ L, key, vals, p, t: Date.now() }); App.Store.save();
    }));
  };

  V.siele = () => {
    const s = ES.exams.siele;
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Chứng chỉ', '#/exams'], ['SIELE']]) + '<div class="page-head"><h1>SIELE</h1><div class="sub">Servicio Internacional de Evaluación de la Lengua Española</div><p class="lead" style="margin-top:10px">' + s.intro + '</p></div>' +
      '<h2>Cấu trúc SIELE Global</h2>' + App.tableHTML([['Prueba', 'Thời gian', 'Tareas', 'Câu hỏi', 'Điểm tối đa', 'Chấm']].concat(s.parts)) + '<p class="small muted">' + s.partsNote + '</p>' +
      '<h2>Quy đổi điểm sang cấp độ CEFR (theo từng prueba, 0–250)</h2>' + App.tableHTML([['Prueba', 'A1', 'A2', 'B1', 'B2', 'C1']].concat(s.bands)) +
      '<h2>Các hình thức thi</h2>' + App.tableHTML([['Hình thức', 'Gồm', 'Thang điểm']].concat(s.modes)) +
      '<h2>Thông tin quan trọng</h2>' + ul(s.facts) +
      '<h2>Chiến lược làm bài trên máy tính</h2>' + s.strategy.map((x) => '<div class="card flat" style="margin-bottom:10px"><h4 style="margin-top:0">' + x[0] + '</h4>' + ul(x[1]) + '</div>').join('') +
      '<h2>SIELE khác DELE ở điểm nào?</h2>' + App.tableHTML([['Tiêu chí', 'DELE', 'SIELE']].concat(ES.exams.compare));
    return h + '</div>';
  };

  /* ---------- Bốn kỹ năng ---------- */
  V.skills = (k) => {
    const SK = ES.skills;
    if (k && SK[k]) {
      const s = SK[k];
      let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Bốn kỹ năng', '#/skills'], [App.SKILLS[k]]]) +
        '<div class="page-head"><h1>' + App.SKILLS[k] + ' <span class="muted es" style="font-weight:400">· ' + s.t + '</span></h1><p class="lead">' + s.intro + '</p></div>' +
        '<h2>Nguyên tắc</h2>' + ul(s.principles) +
        '<h2>Phương pháp luyện</h2>' + s.methods.map((m) => '<details class="fold"><summary>' + m.h + '</summary><div class="fold-b">' + (Array.isArray(m.p) ? m.p : [m.p]).map((p) => '<p>' + App.md(p) + '</p>').join('') + (m.li ? ul(m.li) : '') + App.exHTML(m.ex) + '</div></details>').join('') +
        '<h2>Chương trình theo cấp</h2>' + linkLevelTabs() +
        App.LEVELS.map((L, i) => { const x = s.levels[L]; return '<div data-pane="' + i + '"' + (i ? ' class="hidden"' : '') + '><div class="card flat"><div class="row">' + App.lvChip(L) + '<b>Mục tiêu</b></div><p style="margin-top:6px">' + x.goal + '</p><div class="grid g2"><div><h4>Hoạt động & cách luyện</h4>' + ul(x.act) + '</div><div><h4>Tài liệu / nguồn</h4>' + ul(x.mat) + '</div></div><p><b>Tự kiểm tra:</b> ' + x.check + '</p></div></div>'; }).join('');
      return h + '</div>';
    }
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Bốn kỹ năng']]) + '<div class="page-head"><h1>Đào tạo chuyên sâu bốn kỹ năng</h1><p class="lead">' + ES.skillsIntro + '</p></div><div class="grid g2">' +
      Object.keys(SK).map((key) => '<a class="card" href="#/skills/' + key + '"><div class="row">' + ic(SK[key].icon) + '<span class="t">' + App.SKILLS[key] + '</span><span class="muted es">· ' + SK[key].t + '</span></div><p class="v" style="margin-top:6px">' + SK[key].intro + '</p></a>').join('') + '</div>' +
      '<h2>Ma trận mục tiêu theo cấp</h2>' + App.tableHTML([['Cấp'].concat(Object.keys(SK).map((key) => App.SKILLS[key]))].concat(App.LEVELS.map((L) => [App.lvChip(L)].concat(Object.keys(SK).map((key) => '<span class="small">' + SK[key].levels[L].goal + '</span>')))));
    return h + '</div>';
  };
  const linkLevelTabs = () => '<div class="tabs">' + App.LEVELS.map((L, i) => '<button class="tab' + (i ? '' : ' on') + '" data-tab="' + i + '" style="color:var(--' + L + ')">' + L + '</button>').join('') + '</div>';

  /* ---------- Kế hoạch ---------- */
  const ALLOC_C = { nghe: 'var(--A1)', noi: 'var(--C1)', doc: 'var(--B1)', viet: 'var(--B2)', ngu: 'var(--C2)', am: 'var(--rCAR)' };
  const ALLOC_N = { nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết', ngu: 'Ngữ pháp + từ vựng', am: 'Phát âm' };
  const allocBar = (a) => '<div class="alloc">' + Object.keys(a).map((k) => '<span style="width:' + a[k] + '%;background:' + ALLOC_C[k] + '" title="' + ALLOC_N[k] + ' ' + a[k] + '%">' + (a[k] >= 9 ? a[k] + '%' : '') + '</span>').join('') + '</div>';
  const allocLegend = '<div class="alloc-legend">' + Object.keys(ALLOC_N).map((k) => '<span><i style="background:' + ALLOC_C[k] + '"></i>' + ALLOC_N[k] + '</span>').join('') + '</div>';
  V.plan = (L) => {
    const P = ES.plan;
    if (L && P.levels[L]) {
      const p = P.levels[L];
      let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Kế hoạch', '#/plan'], [L]]) +
        '<div class="page-head"><h1 style="color:var(--' + L + ')">Kế hoạch ' + L + '</h1><div class="sub">' + p.dur + ' · ' + p.weekly + '</div><p class="lead" style="margin-top:8px">' + p.goal + '</p></div>' +
        '<h3>Phân bổ thời gian</h3>' + allocBar(p.alloc) + allocLegend + '<p class="small muted" style="margin-top:6px">' + p.allocWhy + '</p>' +
        '<h3>Thứ tự ưu tiên kỹ năng</h3><ol>' + p.priority.map((x) => '<li>' + x + '</li>').join('') + '</ol>' +
        '<h2>Lộ trình theo tháng và tuần</h2>' + p.months.map((m) => '<div class="card flat" style="margin-bottom:12px"><h3 style="margin-top:0">' + m.m + ' — ' + m.focus + '</h3><div class="weeks">' + m.w.map((w, i) => '<div class="week"><b>' + (Array.isArray(w) ? w[0] : 'Tuần ' + (i + 1)) + '</b>' + App.md(Array.isArray(w) ? w[1] : w) + '</div>').join('') + '</div></div>').join('') +
        '<h2>Dự án ứng dụng</h2>' + ul(p.projects) + '<h2>Kiểm tra định kỳ</h2>' + ul(p.tests) +
        '<h2>Tiêu chí chuyển cấp</h2>' + ul(p.advance) +
        '<div class="row" style="margin-top:14px"><a class="btn primary" href="#/level/' + L + '">Checklist năng lực ' + L + '</a><a class="btn" href="#/test/' + L + '">Kiểm tra định kỳ ' + L + '</a></div>';
      return h + '</div>';
    }
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Kế hoạch học tập']]) + '<div class="page-head"><h1>Lộ trình & kế hoạch học tập A1 → C2</h1><p class="lead">' + P.intro + '</p></div>' +
      App.tableHTML([['Cấp', 'Thời lượng', 'Giờ/tuần', 'Mục tiêu cốt lõi', '']].concat(App.LEVELS.map((x) => [App.lvChip(x), P.levels[x].dur, P.levels[x].weekly, P.levels[x].goal, '<a href="#/plan/' + x + '">Chi tiết →</a>']))) +
      '<p class="small muted">' + P.hoursNote + '</p>' +
      '<h2>Tỷ lệ phân bổ thời gian thay đổi theo cấp</h2>' + allocLegend + App.LEVELS.map((x) => '<div class="row" style="flex-wrap:nowrap"><span style="width:34px">' + App.lvChip(x) + '</span><div style="flex:1">' + allocBar(P.levels[x].alloc) + '</div></div>').join('') +
      '<h2>Một ngày học mẫu</h2>' + App.tableHTML([['Khối', 'Thời gian', 'Việc làm']].concat(P.day)) +
      '<h2>Một tuần học mẫu</h2>' + App.tableHTML([['Ngày', 'Trọng tâm']].concat(P.week)) +
      '<h2>Nguyên tắc vận hành lâu dài</h2>' + ul(P.principles);
    return h + '</div>';
  };

  /* ---------- Tiến độ ---------- */
  const radar = (vals, labels, size) => {
    size = size || 240; const c = size / 2, r = c - 34, n = labels.length;
    const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v]; };
    let s = '<svg class="radar" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '">';
    [0.2, 0.4, 0.6, 0.8, 1].forEach((g) => { s += '<polygon points="' + labels.map((_, i) => pt(i, g).join(',')).join(' ') + '" fill="none" stroke="var(--line)"/>'; });
    labels.forEach((l, i) => { const [x, y] = pt(i, 1); s += '<line x1="' + c + '" y1="' + c + '" x2="' + x + '" y2="' + y + '" stroke="var(--line)"/>'; const [lx, ly] = pt(i, 1.2); s += '<text x="' + lx + '" y="' + (ly + 4) + '" text-anchor="middle">' + l + '</text>'; });
    s += '<polygon points="' + vals.map((v, i) => pt(i, v / 5).join(',')).join(' ') + '" fill="color-mix(in srgb, var(--accent) 25%, transparent)" stroke="var(--accent)" stroke-width="2"/>';
    return s + '</svg>';
  };
  V.progress = () => {
    const s = S();
    const allT = Object.values(App.topics);
    const exAll = Object.values(s.ex).reduce((a, r) => { Object.values(r).forEach((x) => { a.n++; if (x.ok) a.ok++; }); return a; }, { n: 0, ok: 0 });
    const srsN = Object.keys(s.srs).length, due = App.srsDueCount ? App.srsDueCount() : 0;
    const mins = s.log.reduce((a, x) => a + (+x.min || 0), 0);
    const selfL = s.prefs.selfLevel || 'A1';
    const self = s.self[selfL] || {};
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Tiến độ']]) + '<div class="page-head"><h1>Tiến độ học tập của tôi</h1><p class="lead">Theo dõi bài đã học, độ chính xác, thời gian luyện từng kỹ năng, tự đánh giá và các ghi chú về điểm mạnh – điểm yếu.</p></div>' +
      '<div class="kpis"><div class="kpi"><div class="stat">' + allT.filter((t) => s.done[t.id]).length + '<span class="muted" style="font-size:1rem">/' + allT.length + '</span></div><div class="stat-l">chủ đề hoàn thành</div></div>' +
      '<div class="kpi"><div class="stat">' + App.pct(exAll.ok, exAll.n) + '%</div><div class="stat-l">độ chính xác (' + exAll.n + ' câu)</div></div>' +
      '<div class="kpi"><div class="stat">' + srsN + '</div><div class="stat-l">thẻ đã học · ' + due + ' cần ôn</div></div>' +
      '<div class="kpi"><div class="stat">' + Math.round(mins / 60 * 10) / 10 + 'h</div><div class="stat-l">thời gian đã ghi nhận</div></div>' +
      '<div class="kpi"><div class="stat">' + s.tests.length + '</div><div class="stat-l">bài kiểm tra định kỳ</div></div></div>';

    h += '<h2>Theo cấp độ</h2>' + App.LEVELS.map((L) => { const p = App.levelProgress(L); return '<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><a href="#/level/' + L + '" style="width:40px">' + App.lvChip(L) + '</a><div style="flex:1">' + App.bar(p.pct, 'var(--' + L + ')') + '</div><span class="small muted nowrap" style="width:170px;text-align:right">' + p.td + '/' + p.topics + ' bài · ' + p.cd + '/' + p.checks + ' năng lực</span></div>'; }).join('');

    h += '<h2>Theo module</h2>' + Object.keys(App.MODULES).map((m) => { const l = App.byMod[m], d = l.filter((t) => s.done[t.id]).length; return '<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><a href="#/m/' + m + '" style="width:190px" class="small">' + App.MODULES[m].vi + '</a><div style="flex:1">' + App.bar(App.pct(d, l.length), App.MODULES[m].color) + '</div><span class="small muted" style="width:60px;text-align:right">' + d + '/' + l.length + '</span></div>'; }).join('');

    // Chủ đề cần ôn
    const weak = allT.map((t) => ({ t, sc: App.topicScore(t) })).filter((x) => x.sc.tried >= 2 && x.sc.ok / x.sc.tried < 0.7).sort((a, b) => a.sc.ok / a.sc.tried - b.sc.ok / b.sc.tried).slice(0, 10);
    h += '<h2>Cần ôn lại (độ chính xác &lt; 70%)</h2>' + (weak.length ? '<div class="chips">' + weak.map((x) => '<a class="chip" href="#/t/' + x.t.id + '">' + x.t.t + ' · ' + x.sc.ok + '/' + x.sc.tried + '</a>').join('') + '</div>' : '<p class="muted small">Chưa có dữ liệu hoặc chưa có chủ đề yếu. Làm thêm bài tập để hệ thống phát hiện điểm yếu.</p>');

    // Tự đánh giá kỹ năng
    h += '<h2>Tự đánh giá bốn kỹ năng</h2><div class="grid g2"><div class="card flat"><div class="row"><span class="small">Tự đánh giá ở cấp</span><select class="inp" id="selfL">' + App.LEVELS.map((L) => '<option' + (L === selfL ? ' selected' : '') + '>' + L + '</option>').join('') + '</select></div><p class="small muted">1 = chưa làm được · 3 = làm được với cố gắng · 5 = làm được tự nhiên, ổn định</p>' +
      Object.keys(App.SKILLS).map((k) => '<div class="row" style="flex-wrap:nowrap;margin:6px 0"><span style="width:50px">' + App.SKILLS[k] + '</span><input type="range" min="1" max="5" step="1" value="' + (self[k] || 1) + '" data-self="' + k + '" style="flex:1"><b style="width:18px">' + (self[k] || 1) + '</b></div>').join('') + '</div>' +
      '<div class="card flat" style="display:grid;place-items:center">' + radar(Object.keys(App.SKILLS).map((k) => self[k] || 1), Object.values(App.SKILLS)) + '</div></div>';

    // Nhật ký học
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days.push([key, s.log.filter((x) => x.date === key).reduce((a, x) => a + (+x.min || 0), 0)]); }
    const mx = Math.max(30, ...days.map((d) => d[1]));
    const bySkill = {}; s.log.forEach((x) => { bySkill[x.skill] = (bySkill[x.skill] || 0) + (+x.min || 0); });
    h += '<h2>Nhật ký thời gian học</h2><div class="grid g2"><div class="card flat"><div class="row"><select class="inp" id="logSkill">' + Object.keys(App.SKILLS).concat(['ngu', 'am', 'srs']).map((k) => '<option value="' + k + '">' + ({ ngu: 'Ngữ pháp/Từ vựng', am: 'Phát âm', srs: 'Thẻ ghi nhớ' }[k] || App.SKILLS[k]) + '</option>').join('') + '</select><input class="inp" id="logMin" type="number" min="1" max="600" value="30" style="width:80px"><span class="small">phút</span></div><input class="inp" id="logNote" placeholder="Ghi chú (vd: Radio Ambulante tập 3, hiểu ~70%)" style="width:100%;margin-top:8px"><button class="btn primary sm" id="logAdd" style="margin-top:8px">Ghi nhận</button>' +
      '<div class="small muted" style="margin-top:10px">Tổng theo kỹ năng: ' + (Object.keys(bySkill).map((k) => ({ ngu: 'Ngữ pháp/TV', am: 'Phát âm', srs: 'Thẻ' }[k] || App.SKILLS[k]) + ' ' + Math.round(bySkill[k] / 6) / 10 + 'h').join(' · ') || 'chưa có') + '</div></div>' +
      '<div class="card flat"><div class="small muted">14 ngày gần nhất (phút)</div><div class="minibars">' + days.map((d) => '<div class="mb" title="' + d[0] + ': ' + d[1] + ' phút"><i style="height:' + Math.round((d[1] / mx) * 85) + 'px"></i><span>' + d[0].slice(8) + '</span></div>').join('') + '</div></div></div>' +
      (s.log.length ? '<details class="fold"><summary>Xem nhật ký (' + s.log.length + ' mục)</summary><div class="fold-b">' + App.tableHTML([['Ngày', 'Kỹ năng', 'Phút', 'Ghi chú']].concat(s.log.slice().reverse().slice(0, 100).map((x) => [x.date, ({ ngu: 'Ngữ pháp/TV', am: 'Phát âm', srs: 'Thẻ' }[x.skill] || App.SKILLS[x.skill] || x.skill), x.min, esc(x.note || '')]))) + '</div></details>' : '');

    // Kiểm tra định kỳ
    h += '<h2>Lịch sử kiểm tra định kỳ</h2>' + (s.tests.length ? App.tableHTML([['Ngày', 'Cấp', 'Điểm', 'Kết luận']].concat(s.tests.slice().reverse().map((x) => [App.fmtDate(x.t), App.lvChip(x.L), x.ok + '/' + x.n + ' (' + App.pct(x.ok, x.n) + '%)', App.pct(x.ok, x.n) >= 80 ? '<span style="color:var(--ok)">Đạt chuẩn chuyển cấp (phần kiến thức)</span>' : 'Cần ôn thêm']))) : '<p class="muted small">Chưa có. <a href="#/test">Làm bài kiểm tra định kỳ →</a></p>') +
      (s.rubrics.length ? '<h3>Lịch sử rubric tự chấm</h3>' + App.tableHTML([['Ngày', 'Cấp', 'Kỹ năng', 'Kết quả']].concat(s.rubrics.slice().reverse().slice(0, 20).map((x) => [App.fmtDate(x.t), App.lvChip(x.L), x.key === 'writing' ? 'Viết' : 'Nói', x.p + '%']))) : '');

    // Ghi chú điểm mạnh/yếu
    h += '<h2>Điểm mạnh · Điểm yếu · Trọng tâm cải thiện</h2><div class="grid g3">' +
      [['strengths', 'Điểm mạnh', 'vd: nghe giọng Mexico tốt, đọc báo nhanh'], ['weaknesses', 'Điểm yếu', 'vd: nhầm indefinido/imperfecto, phát âm rr'], ['focus', 'Kế hoạch cải thiện tháng này', 'vd: 15 phút shadowing/ngày; viết 2 email/tuần']].map((x) => '<div><h4 style="margin-top:0">' + x[1] + '</h4><textarea class="note" data-pnote="' + x[0] + '" placeholder="' + x[2] + '">' + esc(s.notes[x[0]] || '') + '</textarea></div>').join('') + '</div>' +
      '<div class="callout tip"><span class="ct">Gợi ý tự động</span>' + V.recommend() + '</div>';
    return { html: h + '</div>', mount: (root) => {
      App.$('#selfL', root).addEventListener('change', (e) => { s.prefs.selfLevel = e.target.value; App.Store.save(); App.rerender(); });
      App.$$('[data-self]', root).forEach((r) => r.addEventListener('change', () => { s.self[selfL] = s.self[selfL] || {}; s.self[selfL][r.dataset.self] = +r.value; App.Store.save(); App.rerender(); }));
      App.$('#logAdd', root).addEventListener('click', () => {
        const min = +App.$('#logMin', root).value; if (!min) return;
        s.log.push({ date: App.today(), skill: App.$('#logSkill', root).value, min, note: App.$('#logNote', root).value.slice(0, 300) }); App.Store.save(); App.toast('Đã ghi nhận ' + min + ' phút'); App.rerender();
      });
    } };
  };
  V.recommend = () => {
    const s = S(), out = [];
    const L = s.prefs.selfLevel || 'A1', self = s.self[L] || {};
    const ks = Object.keys(App.SKILLS);
    if (Object.keys(self).length) { const weakest = ks.slice().sort((a, b) => (self[a] || 1) - (self[b] || 1))[0]; out.push('Kỹ năng tự đánh giá thấp nhất ở ' + L + ': <b>' + App.SKILLS[weakest] + '</b> → xem <a href="#/skills/' + weakest + '">chương trình ' + App.SKILLS[weakest] + '</a> và dành thêm 10–15% thời gian cho kỹ năng này trong 4 tuần tới.'); }
    const recent = s.log.filter((x) => Date.now() - new Date(x.date).getTime() < 14 * 864e5);
    const tot = {}; recent.forEach((x) => (tot[x.skill] = (tot[x.skill] || 0) + (+x.min || 0)));
    const missing = ks.filter((k) => !tot[k]);
    if (recent.length && missing.length) out.push('14 ngày qua bạn chưa ghi nhận thời gian cho: <b>' + missing.map((k) => App.SKILLS[k]).join(', ') + '</b>. Kỹ năng không được luyện sẽ trở thành điểm nghẽn khi thi.');
    const due = App.srsDueCount ? App.srsDueCount() : 0;
    if (due > 30) out.push('Bạn đang tồn <b>' + due + '</b> thẻ cần ôn — giảm số thẻ mới/ngày trong <a href="#/settings">Cài đặt</a> cho tới khi hết tồn.');
    const last = s.tests[s.tests.length - 1];
    if (last && App.pct(last.ok, last.n) < 80) out.push('Bài kiểm tra gần nhất (' + last.L + ') đạt ' + App.pct(last.ok, last.n) + '% — ôn các chủ đề sai rồi <a href="#/test/' + last.L + '">làm lại</a>.');
    if (!out.length) out.push('Hãy tự đánh giá bốn kỹ năng, ghi nhật ký thời gian học và làm bài kiểm tra định kỳ để nhận gợi ý cá nhân hóa.');
    return '<ul>' + out.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
  };

  /* ---------- Tài nguyên ---------- */
  V.resources = () => {
    const R = ES.resources, cats = Array.from(new Set(R.map((r) => r.c)));
    const SKL = { nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết', ngu: 'Ngữ pháp', tv: 'Từ vựng', am: 'Phát âm', thi: 'Luyện thi', vh: 'Văn hóa' };
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Thư viện tài nguyên']]) + '<div class="page-head"><h1>Thư viện tài nguyên học tập</h1><p class="lead">' + ES.resourcesIntro + '</p></div>' +
      '<div class="filters"><input class="inp" id="rF" placeholder="Tìm tài nguyên…" style="flex:1;min-width:200px"><select class="inp" id="rC"><option value="">Mọi loại</option>' + cats.map((c) => '<option>' + c + '</option>').join('') + '</select><select class="inp" id="rS"><option value="">Mọi kỹ năng</option>' + Object.keys(SKL).map((k) => '<option value="' + k + '">' + SKL[k] + '</option>').join('') + '</select><select class="inp" id="rL"><option value="">Mọi cấp</option>' + App.LEVELS.map((L) => '<option>' + L + '</option>').join('') + '</select><select class="inp" id="rR"><option value="">Mọi vùng</option><option value="ES">España</option><option value="LA">Latinoamérica</option><option value="MX">México</option><option value="AR">Argentina</option><option value="CO">Colombia</option><option value="CAR">Caribe</option></select><label class="small row" style="gap:4px"><input type="checkbox" id="rFree"> Chỉ miễn phí</label></div><div id="rOut"></div>';
    const lvIn = (r, L) => { const a = App.LEVELS.indexOf(r.lv[0]), b = App.LEVELS.indexOf(r.lv[1] || r.lv[0]), x = App.LEVELS.indexOf(L); return x >= a && x <= b; };
    const card = (r) => '<div class="card flat res"><div class="t"><a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.n) + ' ↗</a></div><div class="chips">' + App.lvChip(r.lv[0]) + (r.lv[1] && r.lv[1] !== r.lv[0] ? '<span class="muted small">→</span>' + App.lvChip(r.lv[1]) : '') + (r.r !== 'ALL' ? App.rgChip(r.r) : '<span class="chip">Đa vùng</span>') + '<span class="chip ' + (r.f === 1 ? 'free">Miễn phí' : r.f === 2 ? 'free">Miễn phí một phần' : 'paid">Trả phí') + '</span>' + r.sk.map((k) => '<span class="chip">' + SKL[k] + '</span>').join('') + '<span class="chip">' + '●'.repeat(r.d) + '○'.repeat(3 - r.d) + '</span></div><div class="d">' + r.d2 + '</div><div class="u">' + esc(r.u) + '</div></div>';
    return { html: h + '</div>', mount: (root) => {
      const get = (id) => App.$('#' + id, root);
      const run = () => {
        const q = App.norm(get('rF').value), c = get('rC').value, sk = get('rS').value, L = get('rL').value, rg = get('rR').value, free = get('rFree').checked;
        const list = R.filter((r) => (!q || App.norm(r.n + ' ' + r.d2 + ' ' + r.c).indexOf(q) >= 0) && (!c || r.c === c) && (!sk || r.sk.indexOf(sk) >= 0) && (!L || lvIn(r, L)) && (!rg || r.r === rg || (rg !== 'ES' && r.r === 'LA' && rg !== 'LA') || (rg === 'LA' && ['MX', 'AR', 'CO', 'CAR', 'LA'].indexOf(r.r) >= 0)) && (!free || r.f > 0));
        const cs = Array.from(new Set(list.map((r) => r.c)));
        get('rOut').innerHTML = '<p class="small muted">' + list.length + ' tài nguyên · ●○○ dễ – ●●● khó</p>' + cs.map((cc) => '<div class="sec-title"><h2>' + cc + '</h2><span class="cnt">' + list.filter((r) => r.c === cc).length + '</span></div><div class="grid g2">' + list.filter((r) => r.c === cc).map(card).join('') + '</div>').join('');
      };
      ['rF', 'rC', 'rS', 'rL', 'rR', 'rFree'].forEach((id) => get(id).addEventListener(id === 'rF' ? 'input' : 'change', run));
      run();
    } };
  };

  /* ---------- Cài đặt ---------- */
  V.settings = () => {
    const s = S(), p = s.prefs, vs = App.TTS.voices;
    let h = '<div class="page">' + crumbs([['Tổng quan', '#/'], ['Cài đặt']]) + '<h1>Cài đặt & dữ liệu</h1>' +
      '<h2>Giọng đọc</h2><div class="card flat"><p class="small muted">' + (vs.length ? 'Máy có ' + vs.length + ' giọng tiếng Tây Ban Nha.' : 'Chưa thấy giọng tiếng Tây Ban Nha — xem hướng dẫn cài ở <a href="#/compare/listen">trang Nghe thử giọng</a>.') + '</p>' +
      '<div class="row"><span style="width:200px">Giọng mặc định cho ví dụ</span><select class="inp" id="prefRegion">' + ['ES', 'LA', 'MX', 'AR', 'CO', 'CAR'].map((r) => '<option value="' + r + '"' + (p.region === r ? ' selected' : '') + '>' + App.REGIONS[r].name + '</option>').join('') + '</select></div>' +
      '<div class="row" style="margin-top:8px"><span style="width:200px">Tốc độ đọc: <b id="rateV">' + p.rate + '</b></span><input type="range" id="prefRate" min="0.5" max="1.3" step="0.05" value="' + p.rate + '" style="flex:1;max-width:300px"></div>' +
      '<h4>Chọn giọng cụ thể cho từng vùng</h4>' + ['ES', 'MX', 'AR', 'CO', 'CAR', 'LA'].map((r) => '<div class="row" style="margin:6px 0"><span style="width:200px">' + App.rgChip(r) + '</span><select class="inp" data-voice-r="' + r + '" style="flex:1;max-width:360px"><option value="">Tự động' + (App.TTS.exact(r) ? ' (' + esc(App.TTS.exact(r).name) + ')' : ' (không có giọng riêng)') + '</option>' + vs.map((v) => '<option value="' + esc(v.voiceURI) + '"' + (p.voices[r] === v.voiceURI ? ' selected' : '') + '>' + esc(v.name + ' — ' + v.lang) + '</option>').join('') + '</select><button class="say" data-say="Buenos días, ¿cómo estás? Me encanta este lugar." data-r="' + r + '">' + ic('speaker') + '</button></div>').join('') + '</div>' +
      '<h2>Học tập</h2><div class="card flat"><div class="row"><span style="width:200px">Thẻ mới mỗi ngày</span><input class="inp" type="number" id="prefNew" min="0" max="100" value="' + p.newPerDay + '" style="width:90px"></div>' +
      '<div class="row" style="margin-top:8px"><span style="width:200px">Giao diện</span><select class="inp" id="prefTheme"><option value="auto"' + (p.theme === 'auto' ? ' selected' : '') + '>Theo hệ thống</option><option value="light"' + (p.theme === 'light' ? ' selected' : '') + '>Sáng</option><option value="dark"' + (p.theme === 'dark' ? ' selected' : '') + '>Tối</option></select></div></div>' +
      '<h2>Dữ liệu tiến độ</h2><div class="card flat"><p>' + (App.Store.server ? '✓ Đang lưu vào máy chủ cục bộ: <code>userdata/progress.json</code> (tự sao lưu mỗi ngày vào <code>userdata/backups/</code>) và bộ nhớ trình duyệt.' : '⚠ Đang lưu trong bộ nhớ trình duyệt. Hãy chạy <code>python3 server.py</code> để lưu bền vững ra tệp, và thường xuyên xuất bản sao lưu.') + '</p>' +
      '<div class="row"><button class="btn" id="expBtn">' + ic('download') + 'Xuất bản sao lưu (.json)</button><label class="btn">' + ic('upload') + 'Nhập bản sao lưu<input type="file" id="impFile" accept="application/json,.json" hidden></label><span class="spacer"></span><button class="btn" id="resetBtn" style="color:var(--bad)">Xóa toàn bộ tiến độ</button></div>' +
      '<p class="small muted" style="margin-top:8px">Cập nhật lần cuối: ' + (s.updated ? new Date(s.updated).toLocaleString('vi-VN') : '—') + '</p></div>' +
      '<h2>Phím tắt</h2>' + App.tableHTML([['Phím', 'Tác dụng']].concat([['/', 'Tìm kiếm'], ['Space', 'Lật thẻ (trong Thẻ ghi nhớ)'], ['1 – 4', 'Chấm thẻ: Quên / Khó / Được / Dễ'], ['Enter', 'Kiểm tra đáp án điền từ']]));
    return { html: h + '</div>', mount: (root) => {
      const save = () => { App.Store.save(); };
      App.$('#prefRegion', root).addEventListener('change', (e) => { p.region = e.target.value; save(); });
      App.$('#prefRate', root).addEventListener('input', (e) => { p.rate = +e.target.value; App.$('#rateV', root).textContent = p.rate; save(); });
      App.$$('[data-voice-r]', root).forEach((sel) => sel.addEventListener('change', () => { if (sel.value) p.voices[sel.dataset.voiceR] = sel.value; else delete p.voices[sel.dataset.voiceR]; save(); }));
      App.$('#prefNew', root).addEventListener('change', (e) => { p.newPerDay = Math.max(0, Math.min(100, +e.target.value || 0)); save(); });
      App.$('#prefTheme', root).addEventListener('change', (e) => { p.theme = e.target.value; save(); App.applyTheme(); });
      App.$('#expBtn', root).addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(s, null, 1)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'academia-espanol-' + App.today() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      });
      App.$('#impFile', root).addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        f.text().then((txt) => { const d = JSON.parse(txt); if (!d || typeof d !== 'object' || !d.prefs) throw new Error('bad'); if (confirm('Thay toàn bộ tiến độ hiện tại bằng bản sao lưu này?')) { App.Store.replace(d); App.toast('Đã nhập bản sao lưu'); App.rerender(); } }).catch(() => App.toast('Tệp không hợp lệ'));
      });
      App.$('#resetBtn', root).addEventListener('click', () => { if (confirm('Xóa TOÀN BỘ tiến độ, thẻ ghi nhớ, nhật ký? Không thể hoàn tác (trừ khi bạn có bản sao lưu).')) { App.Store.reset(); App.toast('Đã xóa tiến độ'); App.rerender(); } });
    } };
  };
})();
