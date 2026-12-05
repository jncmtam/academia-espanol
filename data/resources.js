/* Thư viện tài nguyên — mọi đường dẫn đã được kiểm tra truy cập (12/2026).
   Trường: id, n (tên), u (URL), c (loại), sk (kỹ năng: nghe noi doc viet ngu tv am thi vh), lv [từ, đến], r (vùng: ALL ES LA MX AR CO CAR), f (1 miễn phí · 2 miễn phí một phần · 0 trả phí), d (độ khó 1–3), d2 (mô tả) */
ES.resourcesIntro = 'Tài nguyên thật, ưu tiên miễn phí và hợp pháp, phân loại theo loại, kỹ năng, cấp độ, vùng và độ khó. Các đường dẫn đã được kiểm tra truy cập vào tháng 12/2026; trang web có thể thay đổi theo thời gian. Ưu tiên nguồn chính thức (RAE, ASALE, Instituto Cervantes, SIELE) cho chuẩn mực và thông tin thi cử. Tài nguyên trả phí được đánh dấu rõ — hệ thống này không phụ thuộc vào chúng.';

ES.resources = [
  /* ---------- Từ điển & tra cứu ---------- */
  { id: 'dle', n: 'Diccionario de la lengua española (RAE – ASALE)', u: 'https://dle.rae.es/', c: 'Từ điển & tra cứu', sk: ['tv', 'ngu'], lv: ['B1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Từ điển chuẩn mực của Viện Hàn lâm Hoàng gia Tây Ban Nha và ASALE: định nghĩa, nghĩa theo vùng, chia động từ (nút “Conjugar”).' },
  { id: 'dpd', n: 'Diccionario panhispánico de dudas (RAE – ASALE)', u: 'https://www.rae.es/dpd/', c: 'Từ điển & tra cứu', sk: ['ngu', 'viet'], lv: ['B1', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Giải đáp các nghi vấn về chính tả, ngữ pháp, cách dùng — ghi rõ khác biệt giữa các vùng nói tiếng Tây Ban Nha.' },
  { id: 'damer', n: 'Diccionario de americanismos (ASALE)', u: 'https://www.asale.org/damer/', c: 'Từ điển & tra cứu', sk: ['tv', 'vh'], lv: ['B2', 'C2'], r: 'LA', f: 1, d: 3, d2: 'Từ điển các từ và nghĩa riêng của tiếng Tây Ban Nha ở châu Mỹ, ghi quốc gia sử dụng.' },
  { id: 'fundeu', n: 'FundéuRAE', u: 'https://www.fundeu.es/', c: 'Từ điển & tra cứu', sk: ['viet', 'ngu', 'tv'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Khuyến nghị cách dùng tiếng Tây Ban Nha trên báo chí: từ mới, từ mượn, chính tả, dấu câu — rất hữu ích cho viết chuẩn.' },
  { id: 'wordreference', n: 'WordReference (Español – English + diễn đàn)', u: 'https://www.wordreference.com/es/', c: 'Từ điển & tra cứu', sk: ['tv'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 1, d2: 'Từ điển Tây Ban Nha – Anh kèm diễn đàn hỏi đáp với người bản xứ về sắc thái, cách dùng theo vùng.' },
  { id: 'wr-sinonimos', n: 'WordReference — Sinónimos', u: 'https://www.wordreference.com/sinonimos/', c: 'Từ điển & tra cứu', sk: ['tv', 'viet'], lv: ['B1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Từ điển đồng nghĩa – trái nghĩa tiếng Tây Ban Nha.' },
  { id: 'conjuga', n: 'Reverso Conjugador', u: 'https://conjugador.reverso.net/conjugacion-espanol.html', c: 'Từ điển & tra cứu', sk: ['ngu'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Bảng chia động từ đầy đủ mọi thì, thức (kể cả dạng vos).' },
  { id: 'wr-conj', n: 'WordReference — Conjugador', u: 'https://www.wordreference.com/conj/esverbs.aspx', c: 'Từ điển & tra cứu', sk: ['ngu'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Chia động từ, có ghi chú dạng vos và vosotros.' },
  { id: 'linguee', n: 'Linguee (Español – English)', u: 'https://www.linguee.es/', c: 'Từ điển & tra cứu', sk: ['tv', 'viet'], lv: ['B1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Tra cụm từ trong hàng triệu câu song ngữ thật — kiểm tra collocation và cách dịch trong ngữ cảnh.' },
  { id: 'reverso-context', n: 'Reverso Context', u: 'https://context.reverso.net/traduccion/espanol-ingles/', c: 'Từ điển & tra cứu', sk: ['tv'], lv: ['A2', 'C1'], r: 'ALL', f: 2, d: 1, d2: 'Ví dụ song ngữ theo ngữ cảnh cho từ và cụm từ.' },
  { id: 'glosbe', n: 'Glosbe — Tây Ban Nha ↔ Tiếng Việt', u: 'https://glosbe.com/es/vi', c: 'Từ điển & tra cứu', sk: ['tv'], lv: ['A1', 'B1'], r: 'ALL', f: 1, d: 1, d2: 'Từ điển cộng đồng Tây Ban Nha – Việt có câu ví dụ. Chất lượng không đồng đều: đối chiếu với DLE hoặc WordReference.' },
  { id: 'spanishdict', n: 'SpanishDict', u: 'https://www.spanishdict.com/', c: 'Từ điển & tra cứu', sk: ['tv', 'ngu'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Từ điển Tây Ban Nha – Anh, chia động từ, bài giải thích ngữ pháp cho người học.' },

  /* ---------- Ngữ pháp & bài tập ---------- */
  { id: 'cvc', n: 'Centro Virtual Cervantes', u: 'https://cvc.cervantes.es/', c: 'Ngữ pháp & bài tập', sk: ['ngu', 'doc', 'vh'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Cổng tài nguyên của Instituto Cervantes: tài liệu giảng dạy ELE, văn hóa, văn học, các bộ sưu tập ngôn ngữ.' },
  { id: 'plan-curricular', n: 'Plan Curricular del Instituto Cervantes', u: 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/', c: 'Ngữ pháp & bài tập', sk: ['ngu', 'tv', 'thi'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Danh mục chính thức nội dung ngữ pháp, chức năng, từ vựng, văn hóa cho từng cấp A1–C2 — “bản đồ chuẩn” của hệ thống này.' },
  { id: 'cvc-refranero', n: 'Refranero multilingüe (CVC)', u: 'https://cvc.cervantes.es/lengua/refranero/', c: 'Ngữ pháp & bài tập', sk: ['tv', 'vh'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Kho tục ngữ tiếng Tây Ban Nha có giải nghĩa, ngữ cảnh dùng và tương đương ở nhiều ngôn ngữ.' },
  { id: 'kwiziq', n: 'Kwiziq Spanish', u: 'https://spanish.kwiziq.com/', c: 'Ngữ pháp & bài tập', sk: ['ngu'], lv: ['A1', 'C1'], r: 'ALL', f: 2, d: 2, d2: 'Bài kiểm tra thích ứng theo chuẩn CEFR, giải thích ngữ pháp ngắn gọn; bản miễn phí giới hạn số bài.' },
  { id: 'studyspanish', n: 'StudySpanish.com', u: 'https://studyspanish.com/', c: 'Ngữ pháp & bài tập', sk: ['ngu'], lv: ['A1', 'B1'], r: 'ALL', f: 2, d: 1, d2: 'Bài giảng ngữ pháp có hệ thống và bài kiểm tra ngắn cho người mới.' },
  { id: 'lingolia', n: 'Lingolia Español', u: 'https://espanol.lingolia.com/es/', c: 'Ngữ pháp & bài tập', sk: ['ngu'], lv: ['A1', 'B2'], r: 'ALL', f: 2, d: 1, d2: 'Giải thích ngữ pháp rõ ràng kèm bài tập; một phần bài tập cần tài khoản trả phí.' },
  { id: 'profedeele', n: 'ProfeDeELE', u: 'https://www.profedeele.es/', c: 'Ngữ pháp & bài tập', sk: ['ngu', 'tv', 'doc'], lv: ['A1', 'C1'], r: 'ES', f: 1, d: 2, d2: 'Bài tập ngữ pháp, từ vựng, đọc hiểu miễn phí do giáo viên ELE ở Tây Ban Nha biên soạn.' },
  { id: 'vertaal', n: 'Ver-taal', u: 'https://www.ver-taal.com/', c: 'Ngữ pháp & bài tập', sk: ['ngu', 'nghe'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Hàng trăm bài tập ngữ pháp tương tác và bài nghe theo bài hát, miễn phí.' },
  { id: 'acceso', n: 'Acceso (University of Kansas)', u: 'https://acceso.ku.edu/', c: 'Giáo trình', sk: ['doc', 'ngu', 'vh'], lv: ['A2', 'B1'], r: 'ALL', f: 1, d: 2, d2: 'Giáo trình trực tuyến miễn phí của Đại học Kansas, học ngôn ngữ qua văn hóa các nước nói tiếng Tây Ban Nha.' },
  { id: 'spe-utexas', n: 'Spanish Proficiency Exercises (UT Austin)', u: 'https://www.laits.utexas.edu/spe/', c: 'Giáo trình', sk: ['nghe', 'noi'], lv: ['A2', 'B2'], r: 'ALL', f: 1, d: 2, d2: 'Video người bản xứ từ nhiều nước thực hiện các chức năng giao tiếp (xin lỗi, mô tả, đề nghị…) — so sánh giọng vùng.' },

  /* ---------- Giáo trình (trả phí) ---------- */
  { id: 'difusion', n: 'Difusión (Aula Internacional, Gente, lecturas graduadas)', u: 'https://difusion.com/', c: 'Giáo trình', sk: ['ngu', 'doc', 'nghe'], lv: ['A1', 'C1'], r: 'ES', f: 0, d: 2, d2: 'Nhà xuất bản ELE: bộ giáo trình Aula Internacional Plus, sách đọc phân cấp, ngữ pháp thực hành.' },
  { id: 'edinumen', n: 'Edinumen (Nuevo Prisma, lecturas graduadas)', u: 'https://edinumen.es/', c: 'Giáo trình', sk: ['ngu', 'doc', 'thi'], lv: ['A1', 'C2'], r: 'ES', f: 0, d: 2, d2: 'Nhà xuất bản ELE: bộ Nuevo Prisma, sách đọc phân cấp, tài liệu luyện DELE.' },
  { id: 'sgel', n: 'SGEL (Español en marcha)', u: 'https://www.sgel.es/', c: 'Giáo trình', sk: ['ngu', 'doc'], lv: ['A1', 'C1'], r: 'ES', f: 0, d: 2, d2: 'Nhà xuất bản: bộ Español en marcha, sách bài tập và sách đọc.' },
  { id: 'edelsa', n: 'Edelsa', u: 'https://www.edelsa.es/', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A1', 'C2'], r: 'ES', f: 0, d: 2, d2: 'Nhà xuất bản ELE có nhiều sách luyện thi DELE theo cấp.' },

  /* ---------- Phát âm ---------- */
  { id: 'soundsofspeech', n: 'Sounds of Speech — Spanish (University of Iowa)', u: 'https://soundsofspeech.uiowa.edu/spanish', c: 'Phát âm', sk: ['am'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Mô phỏng động cơ quan phát âm, video và âm thanh cho từng âm của tiếng Tây Ban Nha.' },
  { id: 'forvo', n: 'Forvo', u: 'https://forvo.com/languages/es/', c: 'Phát âm', sk: ['am'], lv: ['A1', 'C2'], r: 'ALL', f: 2, d: 1, d2: 'Từ điển phát âm do người bản xứ ghi âm, thường có nhiều giọng từ các nước khác nhau.' },
  { id: 'youglish', n: 'YouGlish — Spanish', u: 'https://youglish.com/spanish', c: 'Phát âm', sk: ['am', 'nghe'], lv: ['A2', 'C2'], r: 'ALL', f: 2, d: 2, d2: 'Tìm đoạn video YouTube có chứa từ/cụm bạn tra — nghe phát âm và ngữ điệu trong ngữ cảnh thật.' },

  /* ---------- Nghe: podcast ---------- */
  { id: 'coffeebreak', n: 'Coffee Break Spanish', u: 'https://coffeebreaklanguages.com/coffeebreakspanish/', c: 'Nghe: podcast', sk: ['nghe', 'ngu'], lv: ['A1', 'B1'], r: 'ALL', f: 2, d: 1, d2: 'Podcast bài học có cấu trúc cho người mới (giải thích bằng tiếng Anh); podcast miễn phí, tài liệu kèm trả phí.' },
  { id: 'duolingo-podcast', n: 'Duolingo Spanish Podcast', u: 'https://podcast.duolingo.com/spanish', c: 'Nghe: podcast', sk: ['nghe'], lv: ['A2', 'B1'], r: 'ALL', f: 1, d: 1, d2: 'Chuyện có thật kể bằng tiếng Tây Ban Nha dễ hiểu, xen lời dẫn tiếng Anh; có transcript.' },
  { id: 'hoyhablamos', n: 'Hoy Hablamos', u: 'https://www.hoyhablamos.com/', c: 'Nghe: podcast', sk: ['nghe', 'vh'], lv: ['A2', 'B2'], r: 'ES', f: 2, d: 2, d2: 'Podcast hằng ngày từ Tây Ban Nha cho người học trung cấp về văn hóa, ngôn ngữ, thời sự.' },
  { id: 'espanolistos', n: 'Españolistos', u: 'https://www.espanolistos.com/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B1', 'B2'], r: 'LA', f: 2, d: 2, d2: 'Podcast hội thoại tự nhiên về đời sống và văn hóa Mỹ Latinh cho người học trung cấp.' },
  { id: 'notesinspanish', n: 'Notes in Spanish', u: 'https://www.notesinspanish.com/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B1', 'C1'], r: 'ES', f: 2, d: 2, d2: 'Hội thoại thật, không kịch bản của một cặp vợ chồng sống ở Madrid; worksheet trả phí.' },
  { id: 'unlimitedspanish', n: 'Unlimited Spanish', u: 'https://unlimitedspanish.com/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['A2', 'B2'], r: 'ES', f: 2, d: 2, d2: 'Podcast và khóa học theo phương pháp nghe đầu vào, giọng Tây Ban Nha.' },
  { id: 'espanolconjuan', n: 'Español con Juan (1001 Reasons to Learn Spanish)', u: 'https://1001reasonstolearnspanish.com/', c: 'Nghe: podcast', sk: ['nghe', 'ngu'], lv: ['A2', 'B2'], r: 'ES', f: 2, d: 2, d2: 'Bài học, câu chuyện hài hước giảng hoàn toàn bằng tiếng Tây Ban Nha; video miễn phí trên YouTube, khóa học trả phí.' },
  { id: 'radioambulante', n: 'Radio Ambulante', u: 'https://radioambulante.org/', c: 'Nghe: podcast', sk: ['nghe', 'vh'], lv: ['B2', 'C2'], r: 'LA', f: 1, d: 3, d2: 'Podcast phóng sự kể chuyện về Mỹ Latinh, chất lượng cao, nhiều giọng vùng; có transcript.' },
  { id: 'elhilo', n: 'El Hilo', u: 'https://elhilo.audio/', c: 'Nghe: podcast', sk: ['nghe', 'vh'], lv: ['B2', 'C2'], r: 'LA', f: 1, d: 3, d2: 'Podcast thời sự phân tích các sự kiện ở Mỹ Latinh.' },
  { id: 'elpais-podcasts', n: 'El País — Podcasts', u: 'https://elpais.com/podcasts/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B2', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Podcast thời sự, phân tích, văn hóa của báo El País.' },
  { id: 'cadenaser', n: 'Cadena SER', u: 'https://cadenaser.com/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B2', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Đài phát thanh lớn của Tây Ban Nha: tin tức, tranh luận, hài, podcast.' },
  { id: 'radionacional-ar', n: 'Radio Nacional (Argentina)', u: 'https://www.radionacional.com.ar/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B2', 'C2'], r: 'AR', f: 1, d: 3, d2: 'Đài phát thanh công Argentina — nghe giọng Río de la Plata thật.' },
  { id: 'radionacional-co', n: 'Radio Nacional de Colombia', u: 'https://www.radionacional.co/', c: 'Nghe: podcast', sk: ['nghe'], lv: ['B2', 'C2'], r: 'CO', f: 1, d: 3, d2: 'Đài phát thanh công Colombia: tin tức, văn hóa, âm nhạc vùng miền.' },

  /* ---------- Nghe & xem: video, TV ---------- */
  { id: 'dreaming', n: 'Dreaming Spanish', u: 'https://www.dreaming.com/spanish', c: 'Nghe & xem: video, TV', sk: ['nghe'], lv: ['A1', 'C1'], r: 'ALL', f: 2, d: 1, d2: 'Hàng nghìn video “comprehensible input” phân cấp từ siêu cơ bản đến nâng cao, nhiều người dạy từ Tây Ban Nha và Mỹ Latinh; nhiều video miễn phí.' },
  { id: 'dreaming-yt', n: 'Dreaming Spanish (YouTube)', u: 'https://www.youtube.com/@DreamingSpanish', c: 'Nghe & xem: video, TV', sk: ['nghe'], lv: ['A1', 'B2'], r: 'ALL', f: 1, d: 1, d2: 'Kênh YouTube miễn phí của Dreaming Spanish.' },
  { id: 'easyspanish', n: 'Easy Spanish', u: 'https://www.youtube.com/@EasySpanish', c: 'Nghe & xem: video, TV', sk: ['nghe', 'vh'], lv: ['A2', 'B2'], r: 'ALL', f: 2, d: 2, d2: 'Phỏng vấn đường phố ở nhiều nước nói tiếng Tây Ban Nha, phụ đề tiếng Tây Ban Nha và tiếng Anh.' },
  { id: 'butterfly', n: 'Butterfly Spanish', u: 'https://www.youtube.com/@ButterflySpanish', c: 'Nghe & xem: video, TV', sk: ['ngu', 'nghe'], lv: ['A1', 'B1'], r: 'ALL', f: 1, d: 1, d2: 'Kênh YouTube giải thích ngữ pháp, từ vựng cho người mới bắt đầu.' },
  { id: 'vicente', n: 'Spanish with Vicente', u: 'https://www.youtube.com/@SpanishwithVicente', c: 'Nghe & xem: video, TV', sk: ['nghe', 'ngu'], lv: ['A2', 'B2'], r: 'ALL', f: 1, d: 2, d2: 'Kênh YouTube dạy bằng tiếng Tây Ban Nha: từ vựng, ngữ pháp, hội thoại thường ngày.' },
  { id: 'rtveplay', n: 'RTVE Play', u: 'https://www.rtve.es/play/', c: 'Nghe & xem: video, TV', sk: ['nghe', 'vh'], lv: ['B1', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Nền tảng xem lại của đài truyền hình công Tây Ban Nha: tin tức, phim, phim tài liệu (một số nội dung bị giới hạn khu vực).' },
  { id: 'canalonce', n: 'Canal Once', u: 'https://canalonce.mx/', c: 'Nghe & xem: video, TV', sk: ['nghe', 'vh'], lv: ['B1', 'C2'], r: 'MX', f: 1, d: 3, d2: 'Kênh truyền hình công Mexico: phim tài liệu, văn hóa, tin tức.' },
  { id: 'ted-es', n: 'TED en Español', u: 'https://www.ted.com/talks?language=es', c: 'Nghe & xem: video, TV', sk: ['nghe', 'noi'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Bài nói TED bằng tiếng Tây Ban Nha có phụ đề — mẫu thuyết trình cho B2–C2.' },
  { id: 'langreactor', n: 'Language Reactor', u: 'https://www.languagereactor.com/', c: 'Nghe & xem: video, TV', sk: ['nghe', 'tv'], lv: ['A2', 'C1'], r: 'ALL', f: 2, d: 1, d2: 'Tiện ích trình duyệt hiển thị phụ đề kép, tra từ khi xem YouTube/Netflix.' },

  /* ---------- Báo chí & đọc ---------- */
  { id: 'bbcmundo', n: 'BBC News Mundo', u: 'https://www.bbc.com/mundo', c: 'Báo chí & đọc', sk: ['doc', 'nghe'], lv: ['B1', 'C2'], r: 'LA', f: 1, d: 2, d2: 'Tin tức quốc tế bằng tiếng Tây Ban Nha trung tính, hướng tới độc giả Mỹ Latinh; nhiều bài giải thích dễ đọc.' },
  { id: 'elpais', n: 'El País', u: 'https://elpais.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'ES', f: 2, d: 3, d2: 'Nhật báo lớn của Tây Ban Nha (có bản Mỹ Latinh); giới hạn số bài miễn phí.' },
  { id: 'eldiario', n: 'elDiario.es', u: 'https://www.eldiario.es/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Báo điện tử Tây Ban Nha đọc miễn phí.' },
  { id: 'infobae', n: 'Infobae', u: 'https://www.infobae.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B1', 'C2'], r: 'AR', f: 1, d: 2, d2: 'Báo điện tử Argentina với ấn bản cho Mỹ Latinh, đọc miễn phí.' },
  { id: 'clarin', n: 'Clarín', u: 'https://www.clarin.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'AR', f: 2, d: 3, d2: 'Nhật báo lớn của Argentina.' },
  { id: 'eltiempo', n: 'El Tiempo', u: 'https://www.eltiempo.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'CO', f: 2, d: 3, d2: 'Nhật báo lớn của Colombia.' },
  { id: 'eluniversal', n: 'El Universal', u: 'https://www.eluniversal.com.mx/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'MX', f: 2, d: 3, d2: 'Nhật báo lớn của Mexico.' },
  { id: 'elnuevodia', n: 'El Nuevo Día', u: 'https://www.elnuevodia.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'CAR', f: 2, d: 3, d2: 'Nhật báo lớn của Puerto Rico.' },
  { id: 'diariolibre', n: 'Diario Libre', u: 'https://www.diariolibre.com/', c: 'Báo chí & đọc', sk: ['doc'], lv: ['B2', 'C2'], r: 'CAR', f: 1, d: 3, d2: 'Báo điện tử Cộng hòa Dominica.' },
  { id: 'newsinslow', n: 'News in Slow Spanish', u: 'https://www.newsinslowspanish.com/', c: 'Báo chí & đọc', sk: ['nghe', 'doc'], lv: ['A2', 'B2'], r: 'ALL', f: 0, d: 2, d2: 'Tin tức đọc chậm, có bản Tây Ban Nha và Mỹ Latinh (trả phí).' },
  { id: 'lingq', n: 'LingQ', u: 'https://www.lingq.com/', c: 'Báo chí & đọc', sk: ['doc', 'tv'], lv: ['A2', 'C1'], r: 'ALL', f: 2, d: 2, d2: 'Nền tảng đọc – nghe: nhập bài báo/podcast, tra từ và lưu từ mới; bản miễn phí giới hạn.' },

  /* ---------- Văn học & sách ---------- */
  { id: 'cervantesvirtual', n: 'Biblioteca Virtual Miguel de Cervantes', u: 'https://www.cervantesvirtual.com/', c: 'Văn học & sách', sk: ['doc', 'vh'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Thư viện số lớn nhất về văn học Tây Ban Nha và Mỹ Latinh: tác phẩm kinh điển, nghiên cứu, ghi âm.' },
  { id: 'gutenberg-es', n: 'Project Gutenberg — sách tiếng Tây Ban Nha', u: 'https://www.gutenberg.org/browse/languages/es', c: 'Văn học & sách', sk: ['doc'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Sách thuộc phạm vi công cộng (văn học cổ điển) tải miễn phí, hợp pháp.' },
  { id: 'bdh', n: 'Biblioteca Digital Hispánica (BNE)', u: 'https://bdh.bne.es/', c: 'Văn học & sách', sk: ['doc', 'vh'], lv: ['C1', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Thư viện số của Thư viện Quốc gia Tây Ban Nha: sách, bản thảo, báo cũ, bản đồ, ghi âm.' },

  /* ---------- Luyện thi ---------- */
  { id: 'dele-oficial', n: 'Instituto Cervantes — DELE', u: 'https://cervantes.org/es/examenes/dele', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Trang chính thức: lịch thi, đăng ký, thông tin các cấp. (12/2026: trang thi cử đang được xây dựng lại.)' },
  { id: 'dele-examenes', n: 'Instituto Cervantes — Exámenes (trang cũ)', u: 'https://examenes.cervantes.es/', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Địa chỉ cũ của Guía del examen và đề mẫu; hiện chuyển hướng sang cervantes.org.' },
  { id: 'siele', n: 'SIELE (chính thức)', u: 'https://siele.org/', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A1', 'C1'], r: 'ALL', f: 1, d: 2, d2: 'Thông tin bài thi, thang điểm, đặt lịch thi SIELE.' },
  { id: 'siele-demo', n: 'SIELE — Examen de práctica', u: 'https://examendemo.siele.org/', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A2', 'C1'], r: 'ALL', f: 1, d: 2, d2: 'Bài thi thử chính thức để làm quen giao diện máy tính.' },
  { id: 'cefr', n: 'Consejo de Europa — Marco Común Europeo de Referencia (CEFR)', u: 'https://www.coe.int/en/web/common-european-framework-reference-languages', c: 'Luyện thi DELE/SIELE', sk: ['thi'], lv: ['A1', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Khung tham chiếu cấp độ ngôn ngữ châu Âu — mô tả năng lực từng cấp mà DELE/SIELE dựa vào.' },

  /* ---------- Viết & chữa bài ---------- */
  { id: 'languagetool', n: 'LanguageTool (español)', u: 'https://languagetool.org/es', c: 'Viết & chữa bài', sk: ['viet'], lv: ['A2', 'C2'], r: 'ALL', f: 2, d: 1, d2: 'Công cụ kiểm tra chính tả – ngữ pháp tiếng Tây Ban Nha; bản miễn phí phát hiện lỗi cơ bản. Đừng chấp nhận gợi ý một cách máy móc.' },
  { id: 'journaly', n: 'Journaly', u: 'https://journaly.com/', c: 'Viết & chữa bài', sk: ['viet'], lv: ['A2', 'C1'], r: 'ALL', f: 2, d: 2, d2: 'Cộng đồng viết nhật ký bằng ngoại ngữ và nhận chữa bài từ người bản xứ.' },
  { id: 'hinative', n: 'HiNative', u: 'https://hinative.com/', c: 'Viết & chữa bài', sk: ['viet', 'tv'], lv: ['A2', 'C2'], r: 'ALL', f: 2, d: 1, d2: 'Đặt câu hỏi cho người bản xứ: câu này có tự nhiên không, khác nhau thế nào…' },

  /* ---------- Nói & trao đổi ---------- */
  { id: 'tandem', n: 'Tandem', u: 'https://www.tandem.net/', c: 'Nói & trao đổi', sk: ['noi', 'viet'], lv: ['A2', 'C2'], r: 'ALL', f: 2, d: 2, d2: 'Ứng dụng tìm bạn trao đổi ngôn ngữ (nhắn tin, gọi thoại/video).' },
  { id: 'hellotalk', n: 'HelloTalk', u: 'https://www.hellotalk.com/', c: 'Nói & trao đổi', sk: ['noi', 'viet'], lv: ['A2', 'C2'], r: 'ALL', f: 2, d: 2, d2: 'Ứng dụng trao đổi ngôn ngữ, có công cụ sửa câu trong tin nhắn.' },
  { id: 'conversationexchange', n: 'Conversation Exchange', u: 'https://www.conversationexchange.com/', c: 'Nói & trao đổi', sk: ['noi'], lv: ['A2', 'C2'], r: 'ALL', f: 1, d: 2, d2: 'Trang tìm bạn trao đổi ngôn ngữ trực tiếp hoặc trực tuyến, miễn phí.' },
  { id: 'italki', n: 'italki', u: 'https://www.italki.com/', c: 'Nói & trao đổi', sk: ['noi', 'thi'], lv: ['A1', 'C2'], r: 'ALL', f: 0, d: 2, d2: 'Nền tảng học 1–1 với giáo viên/gia sư (trả phí) — hữu ích để luyện bài nói DELE.' },

  /* ---------- Từ vựng & ghi nhớ ---------- */
  { id: 'anki', n: 'Anki', u: 'https://apps.ankiweb.net/', c: 'Từ vựng & ghi nhớ', sk: ['tv'], lv: ['A1', 'C2'], r: 'ALL', f: 2, d: 2, d2: 'Phần mềm thẻ ghi nhớ lặp lại ngắt quãng (bản máy tính và Android miễn phí, bản iOS trả phí). Hệ thống này đã có SRS tích hợp; Anki hữu ích nếu bạn muốn ôn trên điện thoại.' },

  /* ---------- Ngôn ngữ học & corpus ---------- */
  { id: 'corpes', n: 'CORPES XXI (RAE)', u: 'https://www.rae.es/banco-de-datos/corpes-xxi', c: 'Ngôn ngữ học & corpus', sk: ['tv', 'viet'], lv: ['C1', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Kho ngữ liệu tiếng Tây Ban Nha thế kỷ XXI của RAE: kiểm tra tần suất, collocation, phân bố theo quốc gia.' },
  { id: 'corpusdelespanol', n: 'Corpus del Español (Mark Davies)', u: 'https://www.corpusdelespanol.org/', c: 'Ngôn ngữ học & corpus', sk: ['tv', 'viet'], lv: ['C1', 'C2'], r: 'ALL', f: 2, d: 3, d2: 'Kho ngữ liệu lớn theo quốc gia và thể loại; cần đăng ký, giới hạn tra cứu miễn phí.' },
  { id: 'asale', n: 'ASALE — Asociación de Academias de la Lengua Española', u: 'https://www.asale.org/', c: 'Ngôn ngữ học & corpus', sk: ['ngu', 'vh'], lv: ['B2', 'C2'], r: 'ALL', f: 1, d: 3, d2: 'Hiệp hội 23 viện hàn lâm tiếng Tây Ban Nha — chuẩn mực đa trung tâm, các tác phẩm chuẩn (gramática, ortografía, diccionarios).' },
  { id: 'dialnet', n: 'Dialnet', u: 'https://dialnet.unirioja.es/', c: 'Ngôn ngữ học & corpus', sk: ['doc', 'viet'], lv: ['C1', 'C2'], r: 'ALL', f: 2, d: 3, d2: 'Cơ sở dữ liệu bài báo khoa học tiếng Tây Ban Nha (nhiều bài toàn văn miễn phí) — đọc học thuật C1–C2.' },
  { id: 'scielo', n: 'SciELO', u: 'https://www.scielo.org/es/', c: 'Ngôn ngữ học & corpus', sk: ['doc', 'viet'], lv: ['C1', 'C2'], r: 'LA', f: 1, d: 3, d2: 'Thư viện tạp chí khoa học truy cập mở, nhiều tạp chí Mỹ Latinh và Tây Ban Nha.' },

  /* ---------- Văn hóa ---------- */
  { id: 'prado', n: 'Museo del Prado — Colección', u: 'https://www.museodelprado.es/', c: 'Văn hóa', sk: ['vh', 'doc'], lv: ['B1', 'C2'], r: 'ES', f: 1, d: 2, d2: 'Bộ sưu tập trực tuyến của bảo tàng Prado với bài giới thiệu tác phẩm bằng tiếng Tây Ban Nha — luyện mô tả tranh (bài nói DELE).' },
  { id: 'bne', n: 'Biblioteca Nacional de España', u: 'https://www.bne.es/', c: 'Văn hóa', sk: ['vh'], lv: ['B2', 'C2'], r: 'ES', f: 1, d: 3, d2: 'Thư viện Quốc gia Tây Ban Nha: triển lãm trực tuyến, tài nguyên văn hóa.' }
];
