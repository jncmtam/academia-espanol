#!/usr/bin/env node
/*
 * Kiểm tra tính toàn vẹn của dữ liệu học tập.
 *   node scripts/validate.js
 *
 * - Nạp mọi file data/*.js theo đúng thứ tự trong index.html.
 * - Phân tích cú pháp mọi file assets/js/*.js.
 * - Kiểm tra: id trùng, liên kết [[id]], rel/res, mã cấp độ, đáp án bài tập,
 *   tỉ lệ phân bổ kế hoạch (=100%), đủ dữ liệu DELE / đề mô phỏng / kỹ năng cho 6 cấp.
 * Trả mã thoát 1 nếu có lỗi.
 */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dataFiles = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map((m) => m[1]);
const appFiles = [...html.matchAll(/<script src="(assets\/js\/[^"]+)"/g)].map((m) => m[1]);

const errors = [], notes = [];
const err = (m) => errors.push(m), note = (m) => notes.push(m);

/* 1. Cú pháp mã giao diện */
for (const f of appFiles) {
  try { new vm.Script(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f }); }
  catch (e) { err(`${f}: lỗi cú pháp — ${e.message}`); }
}

/* 2. Nạp dữ liệu */
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of dataFiles) {
  try { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { err(`${f}: không nạp được — ${e.message}`); }
}
const ES = ctx.ES;
if (!ES) { console.error('Không tìm thấy window.ES'); process.exit(1); }

const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const REGIONS = ['ES', 'MX', 'AR', 'CO', 'CAR', 'LA'];
const MODS = ['grammar', 'vocab', 'phon', 'think', 'tips'];

/* 3. Chủ đề */
const topics = {};
for (const m of MODS) for (const t of ES[m] || []) {
  if (topics[t.id]) err(`id chủ đề bị trùng: ${t.id}`);
  topics[t.id] = Object.assign({ _mod: m }, t);
  for (const k of ['id', 't', 'vi', 'lv', 'sum']) if (!t[k]) err(`${t.id}: thiếu trường ${k}`);
  (t.lv || []).forEach((l) => LV.includes(l) || err(`${t.id}: mã cấp không hợp lệ ${l}`));
  (t.b || []).forEach((b, i) => (b.ex || []).forEach((e, j) => {
    if (!Array.isArray(e) || typeof e[0] !== 'string') err(`${t.id}.b[${i}].ex[${j}]: ví dụ sai định dạng`);
    else if (e[3] && !REGIONS.includes(e[3])) err(`${t.id}: mã vùng không hợp lệ ${e[3]}`);
  }));
  (t.err || []).forEach((e, j) => (Array.isArray(e) && e.length >= 3) || err(`${t.id}.err[${j}]: cần [sai, đúng, giải thích]`));
  (t.words || []).forEach((w, j) => (Array.isArray(w) && w[0] && w[1]) || err(`${t.id}.words[${j}]: cần [es, vi, ...]`));
  if (m === 'vocab' && !(t.words && t.words.length)) note(`${t.id}: chuyên đề không có thẻ ghi nhớ`);
  if (!(t.q && t.q.length)) err(`${t.id}: chưa có bài tập`);
}

/* 4. Tài nguyên */
const res = {};
for (const r of ES.resources || []) {
  if (res[r.id]) err(`id tài nguyên bị trùng: ${r.id}`);
  res[r.id] = r;
  if (!/^https:\/\//.test(r.u)) err(`tài nguyên ${r.id}: URL phải dùng https`);
  (r.lv || []).forEach((l) => LV.includes(l) || err(`tài nguyên ${r.id}: mã cấp không hợp lệ ${l}`));
}
for (const t of Object.values(topics)) {
  (t.rel || []).forEach((id) => topics[id] || err(`${t.id}: rel trỏ tới chủ đề không tồn tại "${id}"`));
  (t.res || []).forEach((id) => res[id] || err(`${t.id}: res trỏ tới tài nguyên không tồn tại "${id}"`));
}

/* 5. Duyệt toàn bộ dữ liệu: liên kết [[id]] và bài tập */
const linkRe = /\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g;
let nLinks = 0, nQ = 0;
const checkQ = (q, where) => {
  nQ++;
  if (q[0] === 'mc') {
    if (!Array.isArray(q[2]) || typeof q[3] !== 'number' || q[3] < 0 || q[3] >= q[2].length) err(`${where}: đáp án trắc nghiệm nằm ngoài danh sách lựa chọn`);
    else if (new Set(q[2]).size !== q[2].length) err(`${where}: lựa chọn bị trùng`);
  } else if (q[0] === 'in') {
    if (!Array.isArray(q[2]) || !q[2].length) err(`${where}: bài điền thiếu đáp án`);
  } else err(`${where}: loại bài tập không rõ "${q[0]}"`);
};
const walk = (v, where) => {
  if (typeof v === 'string') {
    for (const m of v.matchAll(linkRe)) { nLinks++; if (!topics[m[1]]) err(`${where}: liên kết hỏng [[${m[1]}]]`); }
    if ((v.match(/\[\[/g) || []).length !== (v.match(/\]\]/g) || []).length) err(`${where}: thiếu dấu đóng [[ ]]`);
    return;
  }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${where}[${i}]`)); return; }
  if (v && typeof v === 'object') for (const k of Object.keys(v)) {
    if ((k === 'q' || k === 'qs') && Array.isArray(v[k])) v[k].forEach((q, i) => checkQ(q, `${where}.${k}[${i}]`));
    walk(v[k], `${where}.${k}`);
  }
};
for (const k of Object.keys(ES)) walk(ES[k], 'ES.' + k);

/* 6. Đủ dữ liệu cho cả 6 cấp */
for (const L of LV) {
  if (!(ES.levels || []).find((x) => x.code === L)) err(`levels: thiếu cấp ${L}`);
  const p = ES.plan && ES.plan.levels && ES.plan.levels[L];
  if (!p) err(`plan: thiếu cấp ${L}`);
  else {
    const sum = Object.values(p.alloc || {}).reduce((a, b) => a + b, 0);
    if (sum !== 100) err(`plan ${L}: tổng phân bổ = ${sum}%, cần 100%`);
    for (const k of ['dur', 'weekly', 'goal', 'months', 'projects', 'tests', 'advance']) if (!p[k]) err(`plan ${L}: thiếu ${k}`);
  }
  const d = ES.exams && ES.exams.dele && ES.exams.dele.levels && ES.exams.dele.levels[L];
  if (!d) err(`DELE: thiếu cấp ${L}`);
  else for (const k of ['total', 'who', 'parts', 'time', 'strategy', 'errors', 'sample']) if (!d[k]) err(`DELE ${L}: thiếu ${k}`);
  const mk = ES.mock && ES.mock[L];
  if (!mk) err(`đề mô phỏng: thiếu cấp ${L}`);
  else for (const k of ['reading', 'listening', 'writing', 'speaking']) if (!mk[k]) err(`đề mô phỏng ${L}: thiếu ${k}`);
  for (const s of ['nghe', 'noi', 'doc', 'viet']) if (!(ES.skills[s] && ES.skills[s].levels[L])) err(`kỹ năng ${s}: thiếu cấp ${L}`);
}
(ES.shadow || []).forEach((s, i) => {
  if (!LV.includes(s[0])) err(`shadow[${i}]: mã cấp không hợp lệ`);
  if (!REGIONS.includes(s[1])) err(`shadow[${i}]: mã vùng không hợp lệ ${s[1]}`);
  if (!String(s[2]).includes(' | ')) err(`shadow[${i}]: câu chưa chia cụm bằng " | "`);
});

/* 7. Báo cáo */
const count = (m) => (ES[m] || []).length;
const words = Object.values(topics).reduce((a, t) => a + (t.words ? t.words.length : 0), 0);
console.log('Academia de Español — kiểm tra dữ liệu');
console.log(`  Chủ đề: ${Object.keys(topics).length} (ngữ pháp ${count('grammar')}, từ vựng ${count('vocab')}, ngữ âm ${count('phon')}, tư duy ${count('think')}, thực chiến ${count('tips')})`);
console.log(`  Bài tập: ${nQ} · thẻ ghi nhớ: ${words} · câu shadowing: ${(ES.shadow || []).length} · tài nguyên: ${(ES.resources || []).length} · liên kết chéo: ${nLinks}`);
if (notes.length) console.log('\nGhi chú:\n  ' + notes.join('\n  '));
if (errors.length) { console.error(`\n✗ ${errors.length} lỗi:\n  ` + errors.join('\n  ')); process.exit(1); }
console.log('\n✓ Không có lỗi.');
