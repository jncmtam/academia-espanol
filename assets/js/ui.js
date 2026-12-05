/* ui.js — các khối giao diện dùng chung: ví dụ, bảng, lỗi sai, bài tập */
(function () {
  'use strict';
  const App = window.App, esc = App.esc;

  /* [[id]] hoặc [[id|nhãn]] → liên kết tới bài học khác */
  App.md = (s) => String(s == null ? '' : s).replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (m, id, label) => {
    const t = App.topics[id];
    return '<a href="#/t/' + id + '">' + (label || (t ? t.t : id)) + '</a>';
  });

  /* Ví dụ: [es, vi, ghi chú?, vùng?] */
  App.exHTML = (list) => {
    if (!list || !list.length) return '';
    return '<ul class="exs">' + list.map((e) => {
      const r = e[3] || '';
      return '<li class="ex">' + App.sayBtn(e[0], r) +
        '<span class="s">' + e[0] + (r ? ' ' + App.rgChip(r) : '') + '</span>' +
        (e[1] ? '<span class="tr">' + e[1] + '</span>' : '') +
        (e[2] ? '<span class="nt">' + App.md(e[2]) + '</span>' : '') + '</li>';
    }).join('') + '</ul>';
  };

  /* Bảng: [[tiêu đề...], [hàng...], ...]; ô bắt đầu bằng "~" sẽ dùng phông tiếng TBN */
  App.tableHTML = (rows, cls) => {
    if (!rows || !rows.length) return '';
    const head = rows[0], body = rows.slice(1);
    const cell = (c) => { c = String(c); return c[0] === '~' ? '<td class="es">' + c.slice(1) + '</td>' : '<td>' + App.md(c) + '</td>'; };
    return '<div class="tb-wrap"><table class="tb ' + (cls || '') + '"><thead><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
      body.map((r) => '<tr>' + r.map(cell).join('') + '</tr>').join('') + '</tbody></table></div>';
  };

  App.errsHTML = (errs) => {
    if (!errs || !errs.length) return '';
    return '<div class="errs">' + errs.map((e) => '<div class="err"><span class="w">' + e[0] + '</span><span class="r">' + e[1] + '</span>' + (e[2] ? '<span class="y">' + App.md(e[2]) + '</span>' : '') + '</div>').join('') + '</div>';
  };

  App.callout = (kind, title, body) => body ? '<div class="callout ' + kind + '"><span class="ct">' + title + '</span>' + App.md(body) + '</div>' : '';

  /* Một khối nội dung trong bài học */
  App.blockHTML = (b, i) => {
    let h = '<section class="blk" id="b' + i + '">';
    if (b.h) h += '<h3>' + b.h + '</h3>';
    if (b.p) h += (Array.isArray(b.p) ? b.p : [b.p]).map((p) => '<p>' + App.md(p) + '</p>').join('');
    if (b.li) h += '<ul>' + b.li.map((x) => '<li>' + App.md(x) + '</li>').join('') + '</ul>';
    if (b.tb) h += App.tableHTML(b.tb);
    if (b.ex) h += App.exHTML(b.ex);
    if (b.tip) h += App.callout('tip', 'Mẹo', b.tip);
    if (b.warn) h += App.callout('warn', 'Chú ý', b.warn);
    return h + '</section>';
  };

  App.bar = (p, color) => '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, p)) + '%;' + (color ? '--bc:' + color : '') + '"></i></div>';

  App.topicCard = (t) => {
    const sc = App.topicScore(t), done = !!App.S().done[t.id];
    return '<a class="card flat" href="#/t/' + t.id + '"><div class="card-top"><span class="t es">' + t.t + '</span>' + (done ? '<span class="chip ok">' + App.icon('check') + 'Xong</span>' : '') + '</div>' +
      '<div class="v">' + (t.vi || '') + '</div>' +
      '<div class="row" style="margin-top:8px">' + App.lvRange(t.lv) + '<span class="spacer"></span>' +
      (sc.n ? '<span class="small muted">' + sc.ok + '/' + sc.n + ' bài tập</span>' : '') + '</div></a>';
  };

  /* ---------- Bài tập ----------
     ['mc', câu hỏi, [lựa chọn], chỉ số đúng, giải thích]
     ['in', câu hỏi, [đáp án chấp nhận], giải thích]            */
  App.qOf = (tid) => { const t = App.topics[tid]; return t ? t.q : (App.extraQ && App.extraQ[tid]); };

  App.qHTML = (tid, i, q, num, opts) => {
    opts = opts || {};
    const rec = (App.S().ex[tid] || {})[i];
    const mark = rec && !opts.fresh ? '<span class="mark ' + (rec.ok ? 'ok' : 'no') + '">' + (rec.ok ? '✓' : '✗') + '</span>' : '';
    let h = '<div class="q" data-tid="' + tid + '" data-i="' + i + '"><div class="qn">Câu ' + num + ' ' + mark + (opts.src ? '<span class="spacer"></span><a class="small" href="#/t/' + tid + '">' + esc(opts.src) + '</a>' : '') + '</div>';
    h += '<div class="qt">' + q[1].replace(/___/g, '<span style="letter-spacing:2px">____</span>') + '</div>';
    if (q[0] === 'mc') {
      h += '<div class="opts">' + q[2].map((o, k) => '<button class="opt" type="button" data-act="opt" data-k="' + k + '">' + o + '</button>').join('') + '</div>';
    } else {
      h += '<div class="fill"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-act="fill" placeholder="Gõ đáp án…" aria-label="Đáp án">' +
        '<button class="btn sm primary" type="button" data-act="check">Kiểm tra</button><button class="btn sm" type="button" data-act="reveal">Xem đáp án</button></div>';
    }
    return h + '<div class="fb"></div></div>';
  };

  App.quizHTML = (tid, qs, opts) => {
    if (!qs || !qs.length) return '';
    return '<div class="quiz">' + qs.map((q, i) => App.qHTML(tid, i, q, i + 1, opts)).join('') + '</div>' +
      '<div class="acc-keys no-print" title="Chèn ký tự đặc biệt vào ô đang gõ">' + ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].map((c) => '<button type="button" data-act="acc" data-c="' + c + '">' + c + '</button>').join('') + '<span class="small muted" style="align-self:center;margin-left:6px">Bàn phím dấu</span></div>';
  };

  const clean = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/^[¡¿"“]+|[.!?,;:"”]+$/g, '').trim();
  App.checkFill = (val, answers) => {
    const v = clean(val);
    if (!v) return 'empty';
    if (answers.some((a) => clean(a) === v)) return 'ok';
    if (answers.some((a) => App.norm(clean(a)) === App.norm(v))) return 'almost';
    return 'no';
  };

  App.recordEx = (tid, i, ok) => {
    const s = App.S();
    s.ex[tid] = s.ex[tid] || {};
    const prev = s.ex[tid][i];
    s.ex[tid][i] = { ok: !!ok, n: (prev ? prev.n : 0) + 1, t: Date.now() };
    App.Store.save();
    document.dispatchEvent(new CustomEvent('ex-answer', { detail: { tid, i, ok } }));
  };

  let lastInput = null;
  document.addEventListener('focusin', (e) => { if (e.target.matches('.fill input, textarea.writing, input.inp')) lastInput = e.target; });

  document.addEventListener('click', (e) => {
    const say = e.target.closest('[data-say]');
    if (say) { e.preventDefault(); App.TTS.speak(say.dataset.say, say.dataset.r, null, say); return; }
    const a = e.target.closest('[data-act]');
    if (!a) return;
    const act = a.dataset.act;
    if (act === 'acc') {
      if (lastInput && document.body.contains(lastInput)) {
        const el = lastInput, s = el.selectionStart || el.value.length, en = el.selectionEnd || s;
        el.value = el.value.slice(0, s) + a.dataset.c + el.value.slice(en); el.focus(); el.setSelectionRange(s + 1, s + 1);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }
    const box = a.closest('.q');
    if (!box) return;
    const tid = box.dataset.tid, i = +box.dataset.i;
    const q = (box._q) || (App.qOf(tid) || [])[i];
    if (!q) return;
    const fb = box.querySelector('.fb');
    const show = (cls, label, extra) => {
      fb.className = 'fb show ' + cls;
      fb.innerHTML = '<b class="lbl">' + label + '</b>' + (extra || '') + App.md(q[0] === 'mc' ? q[4] || '' : q[3] || '');
    };
    if (act === 'opt') {
      if (box.dataset.locked) return;
      const k = +a.dataset.k, ok = k === q[3];
      App.$$('.opt', box).forEach((b, j) => { b.disabled = true; if (j === q[3]) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
      box.dataset.locked = 1;
      show(ok ? 'ok' : 'no', ok ? '✓ Chính xác!' : '✗ Chưa đúng. Đáp án: ' + q[2][q[3]]);
      App.recordEx(tid, i, ok);
      if (box.dataset.redo !== '0') addRedo(box);
    } else if (act === 'check' || act === 'reveal') {
      const inp = box.querySelector('input');
      if (box.dataset.locked) return;
      if (act === 'reveal') {
        inp.value = q[2][0]; inp.classList.add('wrong'); inp.disabled = true; box.dataset.locked = 1;
        show('no', 'Đáp án: ' + q[2].join(' / '));
        App.recordEx(tid, i, false); addRedo(box); return;
      }
      const r = App.checkFill(inp.value, q[2]);
      if (r === 'empty') { inp.focus(); return; }
      if (r === 'ok') { inp.classList.add('right'); show('ok', '✓ Chính xác!' + (q[2].length > 1 ? ' (Các đáp án chấp nhận: ' + q[2].join(' / ') + ')' : '')); }
      else if (r === 'almost') { inp.classList.add('wrong'); show('almost', '≈ Gần đúng — kiểm tra lại dấu trọng âm / ñ. Đáp án: ' + q[2][0]); }
      else { inp.classList.add('wrong'); show('no', '✗ Chưa đúng. Đáp án: ' + q[2].join(' / ')); }
      inp.disabled = true; box.dataset.locked = 1;
      App.recordEx(tid, i, r === 'ok');
      addRedo(box);
    } else if (act === 'redo') {
      const fresh = document.createElement('div');
      fresh.innerHTML = App.qHTML(tid, i, q, box.querySelector('.qn').textContent.match(/\d+/)[0], { fresh: true });
      const nb = fresh.firstChild; nb._q = box._q; box.replaceWith(nb);
    }
  });
  function addRedo(box) {
    if (box.querySelector('[data-act="redo"]')) return;
    const b = document.createElement('button');
    b.className = 'btn sm ghost'; b.type = 'button'; b.dataset.act = 'redo'; b.textContent = '↺ Làm lại';
    b.style.marginTop = '6px';
    box.appendChild(b);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('.fill input')) {
      const btn = e.target.closest('.q').querySelector('[data-act="check"]'); if (btn) btn.click();
    }
  });
})();
