/* tools.js — thẻ ghi nhớ (lặp lại ngắt quãng), shadowing, kiểm tra định kỳ, đề thi mô phỏng */
(function () {
  'use strict';
  const App = window.App, ES = window.ES, esc = App.esc, ic = App.icon, V = App.views;
  const S = () => App.S();
  const DAY = 864e5;

  /* ================= THẺ GHI NHỚ ================= */
  App.srsCards = () => {
    if (App._cards) return App._cards;
    const cards = [];
    App.byMod.vocab.forEach((t) => (t.words || []).forEach((w, i) => cards.push({ id: t.id + ':' + i, deck: t.id, deckName: t.t, L: App.firstLevel(t), es: w[0], vi: w[1], note: w[2] || '', r: w[3] || '' })));
    return (App._cards = cards);
  };
  App.srsDueCount = () => { const now = Date.now(), st = S().srs; return Object.keys(st).filter((k) => st[k].due <= now).length; };
  const nextState = (st, g) => {
    st = st ? Object.assign({}, st) : { ef: 2.5, int: 0, reps: 0, lapses: 0, due: 0 };
    if (g === 0) { st.reps = 0; st.lapses++; st.ef = Math.max(1.3, st.ef - 0.2); st.int = 0; st.due = Date.now() + 60e3; return st; }
    if (st.reps === 0) st.int = g === 1 ? 1 : g === 2 ? 1 : 4;
    else if (st.reps === 1 && st.int < 3) st.int = g === 1 ? 2 : g === 2 ? 3 : 6;
    else st.int = Math.max(st.int + 1, Math.round(st.int * (g === 1 ? 1.2 : g === 2 ? st.ef : st.ef * 1.3)));
    st.ef = Math.max(1.3, st.ef + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0));
    st.reps++; st.due = Date.now() + st.int * DAY;
    return st;
  };
  const ivl = (st) => st.int === 0 ? '1 phút' : st.int < 30 ? st.int + ' ngày' : st.int < 365 ? Math.round(st.int / 30) + ' tháng' : (Math.round(st.int / 36.5) / 10) + ' năm';

  V.srs = (deck) => {
    const s = S(), all = App.srsCards();
    deck = deck || 'all';
    const inDeck = (c) => deck === 'all' || c.deck === deck || c.L === deck;
    if (s.srsDay.date !== App.today()) { s.srsDay = { date: App.today(), n: 0 }; }
    const cards = all.filter(inDeck);
    const learned = cards.filter((c) => s.srs[c.id]);
    const mature = learned.filter((c) => s.srs[c.id].int >= 21);
    const decks = App.byMod.vocab.filter((t) => t.words);
    let h = '<div class="page">' + App.crumbs([['Tổng quan', '#/'], ['Thẻ ghi nhớ']]) +
      '<div class="page-head"><h1>Thẻ ghi nhớ — lặp lại ngắt quãng</h1><p class="lead">Mỗi từ được ôn đúng lúc bạn sắp quên. Hãy <b>nói to</b> đáp án trước khi lật thẻ (nhớ lại chủ động), rồi chấm trung thực.</p></div>' +
      '<div class="filters"><select class="inp" id="deckSel"><option value="all">Tất cả bộ thẻ (' + all.length + ')</option><optgroup label="Theo cấp">' + App.LEVELS.filter((L) => all.some((c) => c.L === L)).map((L) => '<option value="' + L + '"' + (deck === L ? ' selected' : '') + '>Cấp ' + L + ' (' + all.filter((c) => c.L === L).length + ')</option>').join('') + '</optgroup><optgroup label="Theo chủ đề">' + decks.map((t) => '<option value="' + t.id + '"' + (deck === t.id ? ' selected' : '') + '>' + App.strip(t.t) + ' (' + t.words.length + ')</option>').join('') + '</optgroup></select>' +
      '<div class="btn-group"><button class="btn sm' + (s.prefs.dir === 'es-vi' ? ' on' : '') + '" data-dir="es-vi">ES → VI</button><button class="btn sm' + (s.prefs.dir === 'vi-es' ? ' on' : '') + '" data-dir="vi-es">VI → ES</button></div>' +
      '<span class="small muted">' + learned.length + '/' + cards.length + ' đã học · ' + mature.length + ' đã vững (≥21 ngày) · mới hôm nay: ' + s.srsDay.n + '/' + s.prefs.newPerDay + '</span></div>' +
      '<div class="fc-stage" id="fcStage"></div>' +
      '<details class="fold"><summary>Danh sách thẻ trong bộ này (' + cards.length + ')</summary><div class="fold-b">' + App.tableHTML([['', 'Español', 'Tiếng Việt', 'Trạng thái']].concat(cards.slice(0, 400).map((c) => { const st = s.srs[c.id]; return [App.sayBtn(c.es, c.r), '~' + c.es, c.vi, st ? (st.due <= Date.now() ? '<span style="color:var(--warn)">cần ôn</span>' : 'ôn sau ' + ivl(st)) : '<span class="muted">mới</span>']; }))) + '</div></details>';
    return { html: h + '</div>', mount: (root) => {
      App.$('#deckSel', root).addEventListener('change', (e) => (location.hash = '#/srs/' + e.target.value));
      App.$$('[data-dir]', root).forEach((b) => b.addEventListener('click', () => { s.prefs.dir = b.dataset.dir; App.Store.save(); App.rerender(); }));
      const stage = App.$('#fcStage', root);
      const now = Date.now();
      let queue = cards.filter((c) => s.srs[c.id] && s.srs[c.id].due <= now).sort((a, b) => s.srs[a.id].due - s.srs[b.id].due);
      const fresh = cards.filter((c) => !s.srs[c.id]).slice(0, Math.max(0, s.prefs.newPerDay - s.srsDay.n));
      queue = queue.concat(fresh);
      let cur = null, shown = false, doneN = 0;
      const draw = () => {
        if (!queue.length) {
          stage.innerHTML = '<div class="fc"><div style="font-size:2.2rem">🎉</div><div class="back">' + (doneN ? 'Xong phiên ôn: ' + doneN + ' lượt.' : 'Không có thẻ cần ôn trong bộ này.') + '</div><div class="note">Thẻ mới mỗi ngày: ' + s.prefs.newPerDay + ' (đổi trong Cài đặt). Quay lại vào ngày mai — đều đặn quan trọng hơn khối lượng.</div></div>';
          return;
        }
        cur = queue[0]; shown = false;
        const st = s.srs[cur.id], isNew = !st;
        const front = s.prefs.dir === 'es-vi' ? '<div class="front">' + cur.es + '</div>' : '<div class="front" style="font-family:var(--font);font-size:1.6rem">' + cur.vi + '</div>';
        stage.innerHTML = '<div class="small muted">' + queue.length + ' thẻ còn lại · ' + (isNew ? '<b style="color:var(--info)">thẻ mới</b>' : 'ôn tập') + ' · ' + App.lvChip(cur.L) + ' ' + esc(App.strip(cur.deckName)) + '</div>' +
          '<div class="fc" id="fcCard">' + front + (s.prefs.dir === 'es-vi' ? App.sayBtn(cur.es, cur.r) : '') + '<div id="fcBack" class="hidden"></div></div>' +
          '<div class="grades" id="fcBtns"><button class="btn primary" style="grid-column:1/-1" id="fcShow">Hiện đáp án <small style="color:#fff;opacity:.8">Space</small></button></div>';
        App.$('#fcShow', stage).addEventListener('click', reveal);
        if (s.prefs.dir === 'es-vi') App.TTS.speak(cur.es, cur.r);
      };
      const reveal = () => {
        if (!cur || shown) return; shown = true;
        const back = App.$('#fcBack', stage);
        back.classList.remove('hidden');
        back.innerHTML = '<div class="back">' + (s.prefs.dir === 'es-vi' ? cur.vi : '<span class="es" style="font-size:1.6rem">' + cur.es + '</span> ' + App.sayBtn(cur.es, cur.r)) + '</div>' + (cur.note ? '<div class="note">' + App.md(cur.note) + '</div>' : '') + (cur.r ? App.rgChip(cur.r) : '');
        if (s.prefs.dir === 'vi-es') App.TTS.speak(cur.es, cur.r);
        const st = s.srs[cur.id];
        App.$('#fcBtns', stage).innerHTML = [['Quên', 0, 'g-again'], ['Khó', 1, ''], ['Được', 2, ''], ['Dễ', 3, 'g-easy']].map(([l, g, c]) => '<button class="btn ' + c + '" data-g="' + g + '">' + l + ' <small>' + (g + 1) + ' · ' + ivl(nextState(st, g)) + '</small></button>').join('');
        App.$$('[data-g]', stage).forEach((b) => b.addEventListener('click', () => grade(+b.dataset.g)));
      };
      const grade = (g) => {
        if (!cur || !shown) return;
        const wasNew = !s.srs[cur.id];
        s.srs[cur.id] = nextState(s.srs[cur.id], g);
        if (wasNew) s.srsDay.n++;
        queue.shift(); doneN++;
        if (g === 0) queue.splice(Math.min(3, queue.length), 0, cur);
        App.Store.save(); App.refreshNav();
        draw();
      };
      App.keyHandler = (e) => {
        if (e.target.matches('input,textarea,select')) return;
        if (e.code === 'Space') { e.preventDefault(); reveal(); }
        else if (/^[1-4]$/.test(e.key) && shown) grade(+e.key - 1);
      };
      draw();
    } };
  };

  /* ================= GHI ÂM ================= */
  App.recorder = () => {
    let mr = null, chunks = [], stream = null;
    return {
      supported: !!(navigator.mediaDevices && window.MediaRecorder),
      async start() {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mr = new MediaRecorder(stream); chunks = [];
        mr.ondataavailable = (e) => chunks.push(e.data);
        mr.start();
      },
      stop() {
        return new Promise((res) => {
          if (!mr) return res(null);
          mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }))); };
          mr.stop();
        });
      }
    };
  };
  const recWidget = (id) => '<div class="row" id="' + id + '"><button class="btn sm" data-rec="start">' + ic('rec') + 'Ghi âm giọng tôi</button><button class="btn sm hidden" data-rec="stop">' + ic('stop') + 'Dừng</button><span class="rec-state small muted"></span><audio controls class="hidden" style="height:34px"></audio></div>';
  const recMount = (box) => {
    if (!box) return;
    const r = App.recorder();
    const st = box.querySelector('.rec-state'), au = box.querySelector('audio'), b1 = box.querySelector('[data-rec="start"]'), b2 = box.querySelector('[data-rec="stop"]');
    if (!r.supported) { st.textContent = 'Trình duyệt không hỗ trợ ghi âm.'; b1.disabled = true; return; }
    b1.addEventListener('click', async () => {
      try { await r.start(); b1.classList.add('hidden'); b2.classList.remove('hidden'); st.innerHTML = '<span class="rec-dot"></span> đang ghi…'; }
      catch (e) { st.textContent = 'Không truy cập được micro (hãy cho phép quyền micro).'; }
    });
    b2.addEventListener('click', async () => { const url = await r.stop(); b2.classList.add('hidden'); b1.classList.remove('hidden'); st.textContent = 'So sánh với bản gốc:'; if (url) { au.src = url; au.classList.remove('hidden'); } });
  };
  App.recMount = recMount; App.recWidget = recWidget;

  /* ================= SHADOWING ================= */
  V.shadow = () => {
    const s = S(), list = ES.shadow || [];
    const f = s.prefs.shF || { L: '', r: '' };
    const items = list.map((x, i) => ({ i, L: x[0], r: x[1], es: x[2], vi: x[3], focus: x[4] })).filter((x) => (!f.L || x.L === f.L) && (!f.r || x.r === f.r));
    let h = '<div class="page wide">' + App.crumbs([['Tổng quan', '#/'], ['Shadowing']]) +
      '<div class="page-head"><h1>Shadowing & luyện phát âm</h1><p class="lead">' + ES.shadowIntro + '</p></div>' +
      '<details class="fold"><summary>Quy trình shadowing 5 bước</summary><div class="fold-b"><ol>' + ES.shadowSteps.map((x) => '<li>' + x + '</li>').join('') + '</ol></div></details>' +
      '<div class="filters"><select class="inp" id="shL"><option value="">Mọi cấp</option>' + App.LEVELS.map((L) => '<option' + (f.L === L ? ' selected' : '') + '>' + L + '</option>').join('') + '</select><select class="inp" id="shR"><option value="">Mọi vùng</option>' + ['ES', 'MX', 'AR', 'CO', 'CAR'].map((r) => '<option value="' + r + '"' + (f.r === r ? ' selected' : '') + '>' + App.REGIONS[r].name + '</option>').join('') + '</select><span class="small muted">' + items.length + ' câu · giọng đọc theo vùng của câu (nếu máy có cài)</span></div>' +
      '<div class="grid" style="grid-template-columns:minmax(240px,1fr) 2fr;align-items:start" id="shGrid"><div class="list-sel" id="shList">' + items.map((x) => '<button data-sh="' + x.i + '"><span class="row" style="gap:6px">' + App.lvChip(x.L) + App.rgChip(x.r) + (s.shadow[x.i] ? '<span class="small" style="color:var(--ok)">✓ ' + s.shadow[x.i] + '</span>' : '') + '</span><span class="es">' + x.es.replace(/ \| /g, ' ') + '</span></button>').join('') + '</div><div class="card" id="shPlayer"><p class="muted">Chọn một câu bên trái để bắt đầu.</p></div></div>';
    return { html: h + '</div>', mount: (root) => {
      const save = () => { s.prefs.shF = { L: App.$('#shL', root).value, r: App.$('#shR', root).value }; App.Store.save(); App.rerender(); };
      App.$('#shL', root).addEventListener('change', save); App.$('#shR', root).addEventListener('change', save);
      if (window.innerWidth < 800) App.$('#shGrid', root).style.gridTemplateColumns = '1fr';
      const P = App.$('#shPlayer', root);
      let rate = 0.9;
      const open = (i) => {
        App.$$('[data-sh]', root).forEach((b) => b.classList.toggle('on', +b.dataset.sh === i));
        const x = list[i], chunks = x[2].split(' | '), full = chunks.join(' ');
        P.innerHTML = '<div class="row">' + App.lvChip(x[0]) + App.rgChip(x[1]) + '<span class="small muted">Trọng tâm: ' + x[4] + '</span></div>' +
          '<p class="sh-sent" style="margin:12px 0 4px">' + chunks.map((c, k) => '<span class="sh-chunk" data-ck="' + k + '">' + c + '</span>').join(' ') + '</p><p class="muted">' + x[3] + '</p>' +
          '<div class="row"><button class="btn primary sm" id="shPlay">' + ic('play') + 'Nghe cả câu</button><button class="btn sm" id="shLoop">↻ Lặp 3 lần</button><span class="small">Tốc độ</span>' + [0.6, 0.75, 0.9, 1.05].map((r) => '<button class="btn sm' + (r === rate ? ' on' : '') + '" data-rate="' + r + '">' + r + '×</button>').join('') + '</div>' +
          '<p class="small muted" style="margin-top:8px">Bấm vào từng cụm để nghe riêng cụm đó (luyện ngữ điệu theo nhóm nhịp).</p>' + recWidget('shRec') +
          '<div class="row" style="margin-top:12px"><button class="btn sm" id="shDone">' + ic('check') + 'Đã luyện câu này (' + (s.shadow[i] || 0) + ')</button></div>';
        const play = (text, cb) => { const u = App.TTS.speak(text, x[1], rate); if (u && cb) u.onend = cb; };
        App.$('#shPlay', P).addEventListener('click', () => play(full));
        App.$('#shLoop', P).addEventListener('click', () => { let n = 0; const go = () => { if (n++ < 3) play(full, () => setTimeout(go, 900)); }; go(); });
        App.$$('[data-rate]', P).forEach((b) => b.addEventListener('click', () => { rate = +b.dataset.rate; App.$$('[data-rate]', P).forEach((y) => y.classList.toggle('on', y === b)); }));
        App.$$('[data-ck]', P).forEach((sp) => sp.addEventListener('click', () => { App.$$('[data-ck]', P).forEach((y) => y.classList.toggle('on', y === sp)); play(sp.textContent, () => sp.classList.remove('on')); }));
        App.$('#shDone', P).addEventListener('click', () => { s.shadow[i] = (s.shadow[i] || 0) + 1; App.Store.save(); App.$('#shDone', P).innerHTML = ic('check') + 'Đã luyện câu này (' + s.shadow[i] + ')'; });
        recMount(App.$('#shRec', P));
      };
      App.$$('[data-sh]', root).forEach((b) => b.addEventListener('click', () => open(+b.dataset.sh)));
    } };
  };

  /* ================= KIỂM TRA ĐỊNH KỲ ================= */
  V.test = (L) => {
    if (!L) {
      const s = S();
      return '<div class="page">' + App.crumbs([['Tổng quan', '#/'], ['Kiểm tra định kỳ']]) + '<div class="page-head"><h1>Kiểm tra định kỳ</h1><p class="lead">Mỗi bài gồm tối đa 20 câu ngẫu nhiên từ các chủ đề của cấp độ (ngữ pháp, từ vựng, ngữ âm, tư duy). Đạt <b>≥ 80%</b> là điều kiện cần (chưa đủ) để chuyển cấp — điều kiện đủ là checklist năng lực và bài viết/nói theo rubric.</p></div>' +
        '<div class="grid g3">' + App.LEVELS.map((x) => { const last = s.tests.filter((t) => t.L === x).pop(); return '<a class="card" href="#/test/' + x + '" style="border-top:4px solid var(--' + x + ')"><div class="t" style="color:var(--' + x + ')">Kiểm tra ' + x + '</div><div class="v">' + (last ? 'Lần gần nhất: ' + App.pct(last.ok, last.n) + '% (' + App.fmtDate(last.t) + ')' : 'Chưa làm') + '</div></a>'; }).join('') + '</div>' +
        '<h2>Nhịp kiểm tra khuyến nghị</h2><ul><li><b>Hằng tuần:</b> làm lại bài tập của các chủ đề đã học trong tuần.</li><li><b>Hằng tháng:</b> một bài kiểm tra định kỳ của cấp hiện tại + 1 bài viết và 1 bài nói chấm bằng rubric.</li><li><b>Cuối cấp:</b> đề mô phỏng DELE của cấp đó trong điều kiện thật (hẹn giờ, không tra cứu).</li></ul></div>';
    }
    const pool = [];
    Object.values(App.topics).filter((t) => (t.lv || []).indexOf(L) >= 0 && t.q && t.q.length).forEach((t) => {
      App.shuffle(t.q.map((q, i) => i)).slice(0, 3).forEach((i) => pool.push([t.id, i]));
    });
    const items = App.shuffle(pool).slice(0, 20);
    const h = '<div class="page">' + App.crumbs([['Tổng quan', '#/'], ['Kiểm tra định kỳ', '#/test'], [L]]) +
      '<div class="topic-head"><div class="ttl"><h1 style="color:var(--' + L + ')">Kiểm tra định kỳ ' + L + '</h1><div class="sub">' + items.length + ' câu · không tra cứu · làm trong khoảng ' + Math.round(items.length * 1.2) + ' phút</div></div><button class="btn" onclick="App.rerender()">↻ Đề khác</button></div>' +
      (items.length ? '<div class="quiz" id="testQ">' + items.map(([tid, i], k) => App.qHTML(tid, i, App.topics[tid].q[i], k + 1, { fresh: true, src: App.strip(App.topics[tid].t) })).join('') + '</div>' +
        '<div class="row" style="margin-top:14px"><button class="btn primary" id="testSubmit">Nộp bài & xem kết quả</button><span class="small muted" id="testCount">0/' + items.length + ' đã trả lời</span></div><div id="testRes"></div>' : '<div class="empty">Chưa có bài tập cho cấp này.</div>');
    return { html: h + '</div>', mount: (root) => {
      const ans = {};
      const cnt = App.$('#testCount', root);
      const onAns = (e) => { const k = e.detail.tid + ':' + e.detail.i; if (items.some(([t, i]) => t + ':' + i === k)) { ans[k] = e.detail.ok; if (cnt) cnt.textContent = Object.keys(ans).length + '/' + items.length + ' đã trả lời'; } };
      document.addEventListener('ex-answer', onAns);
      App.cleanup = () => document.removeEventListener('ex-answer', onAns);
      const btn = App.$('#testSubmit', root);
      if (btn) btn.addEventListener('click', () => {
        const ok = items.filter(([t, i]) => ans[t + ':' + i]).length;
        const wrongT = Array.from(new Set(items.filter(([t, i]) => !ans[t + ':' + i]).map(([t]) => t)));
        S().tests.push({ L, n: items.length, ok, t: Date.now(), wrong: wrongT }); App.Store.save();
        const p = App.pct(ok, items.length);
        App.$('#testRes', root).innerHTML = '<div class="callout ' + (p >= 80 ? 'tip' : 'warn') + '" style="margin-top:16px"><span class="ct">Kết quả</span><p><b style="font-size:1.4rem">' + ok + '/' + items.length + ' (' + p + '%)</b> — ' + (p >= 80 ? 'Đạt chuẩn kiến thức của cấp ' + L + '. Kiểm tra tiếp checklist năng lực và rubric viết/nói.' : 'Chưa đạt 80%. Ôn lại các chủ đề dưới đây rồi làm đề khác.') + '</p>' + (wrongT.length ? '<p>Chủ đề cần ôn: ' + wrongT.map((t) => '<a href="#/t/' + t + '">' + App.topics[t].t + '</a>').join(', ') + '</p>' : '') + (Object.keys(ans).length < items.length ? '<p class="small">Câu chưa trả lời được tính là sai.</p>' : '') + '</div>';
        btn.disabled = true;
      });
    } };
  };

  /* ================= ĐỀ THI MÔ PHỎNG ================= */
  App.timer = (el, secs, onEnd) => {
    let left = secs, id = null;
    const fmt = () => { el.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'); el.classList.toggle('low', left <= 60); };
    fmt();
    return {
      start() { if (id) return; id = setInterval(() => { left--; fmt(); if (left <= 0) { clearInterval(id); id = null; onEnd && onEnd(); } }, 1000); },
      stop() { clearInterval(id); id = null; },
      reset(n) { this.stop(); left = n || secs; fmt(); }
    };
  };
  V.mock = (L) => {
    const m = (ES.mock || {})[L];
    if (!m) return V.notFound();
    App.extraQ = App.extraQ || {};
    App.extraQ['mock-' + L + '-r'] = m.reading.qs; App.extraQ['mock-' + L + '-l'] = m.listening.qs;
    const s = S();
    const timerRow = (id, min, label) => '<div class="row"><span class="timer" id="' + id + '">' + String(min).padStart(2, '0') + ':00</span><button class="btn sm" data-tstart="' + id + '">' + ic('play') + label + '</button><button class="btn sm ghost" data-treset="' + id + '">Đặt lại</button></div>';
    let h = '<div class="page">' + App.crumbs([['Tổng quan', '#/'], ['Chứng chỉ', '#/exams'], ['DELE ' + L, '#/exams/dele/' + L], ['Đề mô phỏng']]) +
      '<div class="page-head"><h1>Đề mô phỏng ' + L + '</h1><p class="lead">' + ES.mockIntro + '</p></div>' +
      '<div class="tabs">' + ['Comprensión de lectura', 'Comprensión auditiva', 'Expresión escrita', 'Expresión oral'].map((x, k) => '<button class="tab' + (k ? '' : ' on') + '" data-tab="' + k + '">' + x + '</button>').join('') + '</div>';
    h += '<div data-pane="0">' + timerRow('tR', m.reading.min, 'Bắt đầu tính giờ') + '<h3>' + m.reading.title + '</h3><p class="small muted">' + m.reading.inst + '</p><div class="passage">' + m.reading.text + '</div><h3>Preguntas</h3>' + App.quizHTML('mock-' + L + '-r', m.reading.qs, { fresh: true }) + '</div>';
    h += '<div data-pane="1" class="hidden">' + timerRow('tL', m.listening.min, 'Bắt đầu tính giờ') + '<h3>' + m.listening.title + '</h3><p class="small muted">' + m.listening.inst + '</p><div class="row"><button class="btn primary" id="lisPlay">' + ic('play') + 'Nghe (còn <b id="lisLeft">2</b> lượt)</button><button class="btn sm ghost" id="lisShow">Hiện lời thoại</button></div><div class="passage hidden" id="lisScript" style="margin-top:10px">' + m.listening.script.replace(/\n/g, '<br>') + '</div><h3>Preguntas</h3>' + App.quizHTML('mock-' + L + '-l', m.listening.qs, { fresh: true }) + '</div>';
    h += '<div data-pane="2" class="hidden">' + timerRow('tW', m.writing.min, 'Bắt đầu viết') + '<div class="passage" style="margin:10px 0">' + m.writing.prompt + '</div><p class="small muted">Số từ yêu cầu: <b>' + m.writing.words + '</b></p><textarea class="writing" id="wTxt" placeholder="Escribe aquí…">' + esc(s.tnotes['mock-' + L] || '') + '</textarea><div class="row"><span class="wc" id="wCount">0 từ</span><span class="spacer"></span><a class="btn sm" href="#/exams/dele/' + L + '">Tự chấm bằng rubric →</a></div>' + (m.writing.check ? App.callout('tip', 'Danh sách tự kiểm', '<ul>' + m.writing.check.map((x) => '<li>' + x + '</li>').join('') + '</ul>') : '') + '</div>';
    h += '<div data-pane="3" class="hidden"><div class="passage" style="margin-bottom:10px">' + m.speaking.prompt + '</div><div class="grid g2"><div class="card flat"><b>1. Chuẩn bị</b> (' + m.speaking.prep + ' phút)' + timerRow('tP', m.speaking.prep, 'Bắt đầu chuẩn bị') + '<textarea class="note" placeholder="Ghi ý chính (chỉ từ khóa, không viết cả câu)…" style="margin-top:8px"></textarea></div><div class="card flat"><b>2. Nói</b> (' + m.speaking.min + ' phút)' + timerRow('tS', m.speaking.min, 'Bắt đầu nói') + '<div style="margin-top:10px">' + recWidget('mockRec') + '</div></div></div>' + (m.speaking.check ? App.callout('tip', 'Giám khảo sẽ chú ý', '<ul>' + m.speaking.check.map((x) => '<li>' + x + '</li>').join('') + '</ul>') : '') + '</div>';
    return { html: h + '</div>', mount: (root) => {
      const timers = {};
      [['tR', m.reading.min], ['tL', m.listening.min], ['tW', m.writing.min], ['tP', m.speaking.prep], ['tS', m.speaking.min]].forEach(([id, min]) => {
        const el = App.$('#' + id, root); timers[id] = App.timer(el, min * 60, () => App.toast('Hết giờ!'));
      });
      App.$$('[data-tstart]', root).forEach((b) => b.addEventListener('click', () => timers[b.dataset.tstart].start()));
      App.$$('[data-treset]', root).forEach((b) => b.addEventListener('click', () => timers[b.dataset.treset].reset()));
      App.cleanup = () => Object.values(timers).forEach((t) => t.stop());
      let left = 2;
      App.$('#lisPlay', root).addEventListener('click', () => {
        if (left <= 0) return; left--; App.$('#lisLeft', root).textContent = left;
        if (!left) App.$('#lisPlay', root).disabled = true;
        App.TTS.speak(m.listening.script.replace(/\n/g, ' ').replace(/[—–]\s*[A-ZÁÉÍÓÚ][a-záéíóú]+:\s*/g, ' '), m.listening.r || 'ES', 0.95);
      });
      App.$('#lisShow', root).addEventListener('click', () => App.$('#lisScript', root).classList.toggle('hidden'));
      const w = App.$('#wTxt', root), wc = App.$('#wCount', root);
      const count = () => { const n = (w.value.trim().match(/\S+/g) || []).length; wc.textContent = n + ' từ'; };
      w.addEventListener('input', App.debounce(() => { s.tnotes['mock-' + L] = w.value; App.Store.save(); count(); }, 400)); count();
      recMount(App.$('#mockRec', root));
    } };
  };
})();
