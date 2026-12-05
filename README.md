<div align="center">

<img src="docs/logo.svg" width="88" height="88" alt="Logo Academia de Español">

# Academia de Español

**Hệ thống tự học tiếng Tây Ban Nha toàn diện từ A1 đến C2, dành cho người Việt**

Ngữ pháp · Từ vựng · Ngữ âm · Tư duy ngôn ngữ · Bốn kỹ năng · DELE & SIELE · Tây Ban Nha ↔ Mỹ Latinh

[![CEFR](https://img.shields.io/badge/CEFR-A1%E2%80%93C2-ec7a4f)](#nội-dung-chương-trình)
[![Exams](https://img.shields.io/badge/exams-DELE%20%C2%B7%20SIELE-b4441c)](#dele--siele-tóm-tắt)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla%2C%20no%20build-f7df1e?logo=javascript&logoColor=black)](#kiến-trúc)
[![Python](https://img.shields.io/badge/Python-3.7%2B-3776ab?logo=python&logoColor=white)](#bắt-đầu-nhanh)
[![Dependencies](https://img.shields.io/badge/dependencies-0-2ea44f)](#kiến-trúc)
[![Local](https://img.shields.io/badge/runs-100%25%20local-555)](#dữ-liệu-và-quyền-riêng-tư)

[Bắt đầu nhanh](#bắt-đầu-nhanh) ·
[Tính năng](#tính-năng) ·
[Ảnh chụp](#ảnh-chụp-màn-hình) ·
[Độ tin cậy](#độ-tin-cậy-của-nội-dung) ·
[Kiến trúc](#kiến-trúc) ·
[Mở rộng nội dung](#mở-rộng-nội-dung)

<br>

<img src="docs/screenshots/home.png" alt="Trang tổng quan của Academia de Español" width="900">

</div>

---

## Giới thiệu

**Academia de Español** là một học viện cá nhân chạy hoàn toàn trên máy của bạn. Mục tiêu không dừng ở "thi đỗ", mà là **dùng tiếng Tây Ban Nha tự nhiên, chính xác và tinh tế** như một người bản xứ có học vấn.

Thiết kế xoay quanh bốn nguyên tắc:

1. **Hiểu bản chất trước, quy tắc sau.** Mỗi điểm ngữ pháp mở đầu bằng *"bản chất"* — vì sao người bản xứ nói như vậy — rồi mới tới bảng chia và ngoại lệ.
2. **Phân tầng ngôn ngữ rõ ràng.** Tách bạch chuẩn mực, khẩu ngữ, tiếng lóng và biến thể vùng. Mỗi ví dụ gắn nhãn vùng khi cần (🇪🇸 ES · 🇲🇽 MX · 🇦🇷 AR · 🇨🇴 CO · Caribe).
3. **Không có "bức tường chữ".** Nội dung chia thành khối ngắn; mọi câu tiếng Tây Ban Nha đều có bản dịch tiếng Việt và nút nghe.
4. **Chính xác và minh bạch nguồn.** Thông tin thi cử đối chiếu với nguồn chính thức của Instituto Cervantes và SIELE. Điều gì chưa xác minh được thì ghi rõ là chưa xác minh.

> [!NOTE]
> Đây là hệ thống **độc lập**, dành riêng cho tiếng Tây Ban Nha. Dữ liệu, bài học và cấu trúc không dùng chung với hệ thống ngôn ngữ nào khác.

## Bắt đầu nhanh

**Yêu cầu:** Python 3.7 trở lên (macOS đã cài sẵn) và một trình duyệt hiện đại. Không cần `npm`, không cần cài thư viện.

```bash
git clone https://github.com/jncmtam/academia-espanol.git
cd academia-espanol
python3 server.py --open
```

Trang web mở tại **http://localhost:8765**. Trên macOS, bạn cũng có thể nhấp đúp `start.command`; lần đầu có thể cần chuột phải rồi chọn *Open*.

| Lệnh | Tác dụng |
|---|---|
| `python3 server.py` | Chạy ở cổng mặc định 8765 |
| `python3 server.py 9000` | Chạy ở cổng khác |
| `python3 server.py --open` | Chạy và tự mở trình duyệt |
| `node scripts/validate.js` | Kiểm tra tính toàn vẹn của dữ liệu (cần Node.js) |

Dừng máy chủ bằng `Ctrl+C`.

## Tính năng

### Hệ thống kiến thức

| Phân hệ | Quy mô | Nội dung chính |
|---|---:|---|
| **Gramática** · Ngữ pháp | 33 bài | Mọi thì của thức trình bày, *subjuntivo* (bản chất, các thì, câu điều kiện), *ser/estar*, *por/para*, đại từ, câu gián tiếp, bị động… |
| **Vocabulario** · Từ vựng | 22 bài | 15 chủ đề theo cấp, collocations, thành ngữ, tiếng lóng theo vùng, đồng nghĩa và sắc thái, cấu tạo từ, từ dễ nhầm, ngữ vực |
| **Fonética** · Ngữ âm | 13 bài | IPA, R/RR, B/V/D/G mềm, *seseo*, *yeísmo*, quy tắc dấu nhấn, ngữ điệu, nối âm, giọng vùng, lỗi điển hình của người Việt, shadowing |
| **Pensamiento** · Tư duy ngôn ngữ | 10 bài | Tư duy Việt ↔ Tây Ban Nha, *tú / usted / vosotros / ustedes / vos*, lịch sự, lập luận, hàm ý, văn hóa hội thoại |
| **Experiencia real** · Thực chiến | 37 mẹo | Mỗi mẹo gồm câu tiếng Tây Ban Nha, bản dịch, giải thích và tình huống áp dụng |

Mỗi bài có phần *bản chất*, *năng lực thực tế*, ví dụ song ngữ, bảng, lỗi thường gặp (sai → đúng → vì sao), ghi chú vùng miền, bài tập có đáp án giải thích, liên kết tới bài liên quan và tài nguyên ngoài.

### Lộ trình và kỹ năng

- **Bản đồ tư duy tương tác**: toàn bộ hệ thống dạng cây mở/thu gọn được, lọc theo cấp, tìm theo nút.
- **Sáu cấp CEFR**: điều kiện đầu vào, mục tiêu đầu ra cho 4 kỹ năng, nền tảng bắt buộc và danh sách kiểm hoàn thành cho từng cấp.
- **Bốn kỹ năng**: Nghe, Nói, Đọc, Viết, mỗi kỹ năng có nguyên tắc, phương pháp, mục tiêu, hoạt động, tài liệu và cách tự kiểm tra cho từng cấp.
- **Kế hoạch học**: tỉ lệ phân bổ thời gian, thứ tự ưu tiên, lộ trình theo tháng và tuần, dự án, bài kiểm tra và tiêu chí lên cấp.

### España ↔ Latinoamérica

So sánh hệ thống giữa Tây Ban Nha, Mexico, Río de la Plata, Colombia và vùng Caribe:

- 7 hồ sơ vùng;
- 45 khái niệm từ vựng;
- 8 đặc điểm phát âm;
- 9 điểm ngữ pháp;
- 5 khác biệt ngữ dụng;
- 16 từ dễ gây hiểu lầm giữa các vùng;
- phần nghe thử với giọng đọc theo từng vùng.

### Luyện tập

| Công cụ | Mô tả |
|---|---|
| **Thẻ ghi nhớ (SRS)** | 353 thẻ lặp lại ngắt quãng, theo cấp hoặc chủ đề, hai chiều ES → VI và VI → ES |
| **Shadowing** | 47 câu A1–C2 thuộc 5 vùng, chia sẵn theo nhóm nhịp; nghe từng cụm, lặp, ghi âm và so sánh |
| **Đề mô phỏng** | Đề rút gọn theo định dạng DELE cho cả 6 cấp: đọc, nghe (giọng đọc theo vùng), viết, nói; có đồng hồ bấm giờ và danh sách tự kiểm |
| **Kiểm tra định kỳ** | 20 câu ngẫu nhiên từ ngân hàng 522 bài tập của cấp; đạt từ 80% là vững |
| **Rubric tự chấm** | Thang tiêu chí cho bài viết và bài nói, tham chiếu cách chấm DELE |

### Tiện ích

- **Tìm kiếm toàn văn** không phân biệt dấu (gõ `arbol` vẫn ra *árbol*); nhấn phím `/` để vào ô tìm kiếm.
- **Lọc theo cấp** trên toàn site.
- **Theo dõi tiến độ** theo cấp và theo phân hệ, gồm:
  - danh sách bài cần ôn (độ chính xác dưới 70%);
  - tự đánh giá bốn kỹ năng;
  - nhật ký thời gian học;
  - lịch sử kiểm tra và rubric;
  - ghi chú điểm mạnh, điểm yếu.
- **Giọng đọc theo vùng** dùng Web Speech API, kèm **ghi âm** giọng của bạn bằng MediaRecorder.
- **Giao diện sáng/tối** và bố cục đáp ứng cho điện thoại.
- **Thư viện tài nguyên**: 85 nguồn thật, ưu tiên miễn phí và hợp pháp, lọc theo cấp, kỹ năng, vùng và độ khó.

## Ảnh chụp màn hình

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/map.png" alt="Bản đồ tư duy"><br><sub><b>Bản đồ tư duy</b>: toàn hệ thống A1→C2, mở rộng từng nhánh</sub></td>
    <td width="50%"><img src="docs/screenshots/topic.png" alt="Bài ngữ pháp"><br><sub><b>Bài học</b>: bản chất, năng lực thực tế, bảng tương phản</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/compare.png" alt="So sánh vùng miền"><br><sub><b>España ↔ Latinoamérica</b>: 45 khái niệm từ vựng theo 5 vùng</sub></td>
    <td><img src="docs/screenshots/dele.png" alt="DELE C1"><br><sub><b>DELE</b>: cấu trúc, thời lượng, mức kiểm chứng từng phần</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/mock.png" alt="Đề mô phỏng"><br><sub><b>Đề mô phỏng</b>: bấm giờ, bốn phần thi</sub></td>
    <td><img src="docs/screenshots/plan.png" alt="Kế hoạch học"><br><sub><b>Kế hoạch</b>: phân bổ thời gian, lộ trình tháng/tuần</sub></td>
  </tr>
</table>

## Nội dung chương trình

| Cấp | Tên (Instituto Cervantes) | Thời lượng tích lũy ước tính* |
|:---:|---|---|
| **A1** | Acceso | ≈ 100–150 giờ |
| **A2** | Plataforma | ≈ 250–350 giờ |
| **B1** | Umbral | ≈ 550–650 giờ |
| **B2** | Avanzado | ≈ 900–1.000 giờ |
| **C1** | Dominio operativo eficaz | ≈ 1.300–1.500 giờ |
| **C2** | Maestría | ≈ 2.000+ giờ |

<sub>* Ước tính tham khảo cho người Việt tự học, không phải số liệu chính thức. Nội dung theo cấp dựa trên CEFR và *Plan Curricular del Instituto Cervantes*.</sub>

## DELE & SIELE: tóm tắt

**DELE** gồm mỗi cấp một bài thi riêng. Tổng thời gian dưới đây **đã gồm thời gian chuẩn bị bài nói**:

| A1 | A2 | B1 | B2 | C1 | C2 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 h 55 | 2 h 49 | 3 h 20 | 3 h 50 | 4 h 20 | 5 h 05 |

**SIELE** là một bài thi đa cấp trên máy tính, cho kết quả từ A1 đến C1. Bài thi gồm 4 phần, mỗi phần 250 điểm, tổng 0–1000 điểm. Có thể thi toàn bộ (*SIELE Global*) hoặc theo tổ hợp phần (S1–S5).

Trong ứng dụng, mỗi cấp DELE có cấu trúc từng phần, chiến thuật phân bổ thời gian, lỗi mất điểm, bài mẫu có phân tích, rubric tự chấm và bảng so sánh DELE ↔ SIELE.

> [!IMPORTANT]
> Instituto Cervantes đã đổi định dạng C1 và C2 từ năm 2024: phần viết và nói nay là *Expresión, mediación e interacción*. Trang thi cử của Cervantes cũng đang được xây dựng lại (12/2026). **Trước khi đăng ký thi, hãy tải *Guía del examen* mới nhất** từ [cervantes.org](https://cervantes.org/es/examenes/dele).

## Độ tin cậy của nội dung

| Hạng mục | Trạng thái |
|---|---|
| Thời lượng các phần thi DELE | ✓ Đối chiếu với tài liệu chính thức của Instituto Cervantes: “DELE 2020” cho A1–B2, bảng đặc tả 2024 cho C1–C2 |
| Số tarea / câu hỏi DELE | ✓ ở những phần đã thấy trong *Guía del examen* hoặc bảng đặc tả chính thức; các phần còn lại ghi ⚠ ngay trong ứng dụng |
| Cách tính điểm DELE | ⚠ Theo các nguồn thứ cấp thống nhất với nhau; chưa đọc được trang chính thức |
| SIELE | ✓ Theo [siele.org](https://siele.org/en/examenes) |
| Bài mẫu, đề mô phỏng | Tự soạn theo định dạng thi và có ghi rõ; **không phải đề thi chính thức** |
| Thư viện tài nguyên | Liên kết đã được kiểm tra tự động (12/2026). Một số trang như RAE, El País, Forvo chặn công cụ kiểm tra nhưng vẫn mở bình thường trên trình duyệt |
| Số giờ học theo cấp | Ước tính tham khảo |

Nguồn tham chiếu chính:

- [Instituto Cervantes — DELE](https://cervantes.org/es/examenes/dele);
- [SIELE](https://siele.org/);
- [Plan Curricular del Instituto Cervantes](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/);
- [Diccionario de la lengua española (RAE–ASALE)](https://dle.rae.es/);
- [Diccionario panhispánico de dudas](https://www.rae.es/dpd/);
- [Council of Europe — CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages).

## Kiến trúc

Ứng dụng là một trang đơn (SPA) viết bằng **JavaScript thuần**: không framework, không bước build, không CDN, không phụ thuộc bên ngoài. Toàn bộ nội dung nằm trong các file dữ liệu JavaScript. Một máy chủ Python nhỏ phục vụ file tĩnh và lưu tiến độ.

```text
academia-espanol/
├── index.html              # Khung trang, nạp dữ liệu rồi tới mã giao diện
├── server.py               # Máy chủ cục bộ (http.server) + API lưu tiến độ
├── start.command           # Nhấp đúp để chạy trên macOS
├── assets/
│   ├── css/style.css       # Giao diện sáng/tối, đáp ứng di động
│   └── js/
│       ├── core.js         # Hằng số, tiện ích, lưu trữ, giọng đọc (TTS)
│       ├── ui.js           # Khối dùng chung: ví dụ, bảng, bài tập, liên kết [[id]]
│       ├── views.js        # Tổng quan, cấp độ, phân hệ, bài học, tìm kiếm, bản đồ tư duy
│       ├── views-extra.js  # So sánh vùng, DELE/SIELE, kỹ năng, kế hoạch, thư viện, cài đặt
│       ├── tools.js        # Thẻ ghi nhớ, shadowing, ghi âm, đề mô phỏng, kiểm tra
│       └── app.js          # Định tuyến theo hash, thanh điều hướng, phím tắt
├── data/                   # Toàn bộ nội dung học (window.ES)
│   ├── levels.js           # 6 cấp CEFR: đầu vào, đầu ra, nền tảng, checklist
│   ├── grammar-{1,2,3}.js  # Ngữ pháp
│   ├── vocab.js · phonetics.js · thinking.js · tips.js
│   ├── variation.js        # Tây Ban Nha ↔ Mỹ Latinh
│   ├── skills.js · plan.js # Bốn kỹ năng, kế hoạch học
│   ├── exams.js            # DELE & SIELE
│   ├── practice.js         # Shadowing, đề mô phỏng
│   └── resources.js        # Thư viện tài nguyên
├── scripts/validate.js     # Kiểm tra toàn vẹn dữ liệu
└── docs/                   # Logo, ảnh chụp màn hình
```

**Luồng dữ liệu**

1. `index.html` nạp các file `data/*.js`. Mỗi file ghi vào không gian tên riêng `window.ES`.
2. `app.js` định tuyến theo hash (`#/t/subjuntivo-esencia`, `#/exams/dele/C1`…) tới hàm hiển thị tương ứng.
3. Tiến độ được lưu vào `localStorage` và đồng bộ với `userdata/progress.json` qua `GET`/`PUT /api/state`.

**Bảo mật cục bộ**

- Máy chủ chỉ lắng nghe trên `127.0.0.1`.
- Máy chủ kiểm tra header `Host`/`Origin` để từ chối yêu cầu ghi đến từ trang web khác.
- Kích thước dữ liệu gửi lên bị giới hạn.

## Dữ liệu và quyền riêng tư

- Không có tài khoản, không có công cụ theo dõi, không gửi dữ liệu ra ngoài. Mạng chỉ cần khi bạn mở tài nguyên bên ngoài.
- Tiến độ được lưu ở hai nơi: `localStorage` của trình duyệt và file `userdata/progress.json`.
- Máy chủ tự sao lưu mỗi ngày vào `userdata/backups/` và giữ 60 bản gần nhất.
- Trang **Cài đặt** có nút *Xuất* / *Nhập* bản sao lưu `.json`.
- Thư mục `userdata/` nằm trong `.gitignore`, nên tiến độ cá nhân không bị đưa lên kho mã.

## Mở rộng nội dung

Mỗi bài học là một đối tượng JavaScript trong file `data/` tương ứng:

```js
ES.grammar.push({
  id: 'ser-estar',                     // duy nhất, dùng trong URL #/t/ser-estar
  cat: 'Động từ cốt lõi', t: 'Ser y estar', vi: 'Hai động từ “là”',
  lv: ['A1', 'A2', 'B1'],              // các cấp liên quan
  sum: 'Tóm tắt một câu',
  core: 'Bản chất — vì sao người bản xứ nói như vậy',
  use: 'Năng lực thực tế đạt được',
  b: [{ h: 'Tiêu đề khối', p: 'Đoạn giải thích', ex: [
    ['Mi hermana es enfermera.', 'Chị tôi là y tá.', 'nghề nghiệp → ser', 'ES']  // [es, vi, ghi chú, vùng]
  ] }],
  err: [['Mi hermana está enfermera.', 'Mi hermana es enfermera.', 'Nghề nghiệp dùng ser.']],
  q: [
    ['mc', 'Mi hermana ____ enfermera.', ['es', 'está'], 0, 'Nghề nghiệp → ser.'],  // trắc nghiệm
    ['in', 'Yo ____ (ser) de Hanói.', ['soy'], '']                                  // điền từ
  ],
  rel: ['haber-tener'], res: ['dle', 'dpd']  // bài liên quan, tài nguyên
});
```

Một vài quy ước:

- `[[id]]` hoặc `[[id|nhãn]]` trong văn bản tạo liên kết chéo tới bài khác.
- Ô bảng bắt đầu bằng `~` hiển thị bằng phông chữ dành cho tiếng Tây Ban Nha.
- Bài từ vựng có thêm `words: [[es, vi, ghi chú, vùng], …]`; các mục này tự động trở thành thẻ ghi nhớ.

Sau khi sửa dữ liệu, chạy:

```bash
node scripts/validate.js
```

Script kiểm tra:

- id trùng lặp;
- liên kết `[[id]]`, `rel` và `res` hỏng;
- mã cấp và mã vùng;
- đáp án trắc nghiệm nằm ngoài danh sách lựa chọn;
- tổng phân bổ kế hoạch bằng 100%;
- đủ dữ liệu DELE, đề mô phỏng và kỹ năng cho cả 6 cấp;
- cú pháp của toàn bộ mã giao diện.

Script trả mã thoát `1` nếu có lỗi.

## Trình duyệt hỗ trợ

Khuyên dùng Chrome, Edge hoặc Safari bản mới.

- **Giọng đọc** phụ thuộc vào các giọng tiếng Tây Ban Nha đã cài trên máy. Trên macOS, vào *Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng* để thêm giọng *Spanish (Spain / Mexico …)*.
- **Ghi âm** cần quyền truy cập micro.
- Mọi tính năng khác chạy được trên mọi trình duyệt hiện đại.

## Ghi nhận

- Nội dung bám theo **Khung tham chiếu chung châu Âu (CEFR)** và **Plan Curricular del Instituto Cervantes**.
- Chuẩn ngôn ngữ tham chiếu là các công trình của **RAE và ASALE**.
- DELE là chứng chỉ do Instituto Cervantes cấp thay mặt Bộ Giáo dục Tây Ban Nha. SIELE thuộc Instituto Cervantes, UNAM, Universidad de Salamanca và Universidad de Buenos Aires.
- Dự án này **không liên kết** với các tổ chức trên. Mọi nhãn hiệu thuộc về chủ sở hữu tương ứng.
- Tài nguyên trong thư viện là liên kết tới trang của chủ sở hữu; dự án không sao chép nội dung của họ.

## Giấy phép

Dự án học tập cá nhân. Hiện chưa áp dụng giấy phép mã nguồn mở, nên mọi quyền thuộc về tác giả.

<div align="center">
<sub>Hecho con ❤️ para aprender español — <i>paso a paso, de A1 a C2.</i></sub>
</div>
