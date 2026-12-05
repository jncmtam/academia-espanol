/* Lộ trình & kế hoạch học tập A1 → C2 */
ES.plan = {
  intro: 'Kế hoạch dài hạn cho người tự học khoảng <b>8–12 giờ/tuần</b>. Mỗi cấp có mục tiêu đầu ra, tỷ lệ phân bổ thời gian, thứ tự ưu tiên kỹ năng, lộ trình theo tháng – tuần, dự án ứng dụng, kiểm tra định kỳ và tiêu chí chuyển cấp. Bạn có thể kéo dài hoặc rút ngắn theo quỹ thời gian thực tế — điều quan trọng là <b>đều đặn mỗi ngày</b>.',
  hoursNote: 'Số giờ và số tháng là ước tính tham khảo cho người học tự giác với tài liệu chất lượng, không phải số liệu chính thức. Tốc độ thực tế phụ thuộc vào thời gian tiếp xúc ngoài giờ học, kinh nghiệm học ngoại ngữ trước đó (ví dụ đã biết tiếng Anh/tiếng Pháp) và chất lượng luyện tập.',
  day: [
    ['Khởi động', '10 phút', 'Ôn thẻ ghi nhớ (SRS) — làm trước mọi thứ khác'],
    ['Học mới', '20–25 phút', 'Một bài ngữ pháp/từ vựng/ngữ âm: đọc bản chất → ví dụ → bài tập'],
    ['Đầu vào', '20–30 phút', 'Nghe hoặc đọc tài liệu thật vừa sức (podcast, video, truyện phân cấp)'],
    ['Đầu ra', '10–15 phút', 'Nói (độc thoại/shadowing) hoặc viết (nhật ký 5–10 câu) dùng nội dung vừa học'],
    ['Ghi nhận', '2 phút', 'Đánh dấu bài hoàn thành, ghi thời gian vào Tiến độ, thêm lỗi vào sổ lỗi']
  ],
  week: [
    ['Thứ Hai', 'Bài mới (ngữ pháp) + nghe sâu'],
    ['Thứ Ba', 'Bài mới (từ vựng) + đọc'],
    ['Thứ Tư', 'Ngữ âm/shadowing + nói (độc thoại hoặc trao đổi ngôn ngữ)'],
    ['Thứ Năm', 'Bài mới (ngữ pháp/tư duy) + nghe rộng'],
    ['Thứ Sáu', 'Viết một bài theo thể loại của cấp + tự sửa bằng checklist'],
    ['Thứ Bảy', 'Hội thoại với người thật / dự án của cấp; phim, nhạc'],
    ['Chủ Nhật', 'Ôn tập: làm lại bài tập sai trong tuần, đọc sổ lỗi, lên kế hoạch tuần sau (hoặc nghỉ)']
  ],
  principles: [
    '<b>Mỗi ngày một ít</b> tốt hơn dồn cuối tuần: 60 phút × 6 ngày > 6 giờ trong một ngày.',
    '<b>Không bỏ thẻ ghi nhớ</b>: nếu chỉ có 10 phút, hãy dành cho SRS.',
    '<b>Cân bằng đầu vào – đầu ra</b>: ở A1–A2 nghiêng về đầu vào; từ B1 tăng dần nói và viết.',
    '<b>Kiểm tra định kỳ</b> mỗi tháng; điều chỉnh kế hoạch theo kết quả và mục “Cần ôn lại” trong Tiến độ.',
    '<b>Nền tảng trước, tốc độ sau</b>: không chuyển cấp khi chưa vững các “nền tảng bắt buộc” của cấp hiện tại.',
    '<b>Có một dự án thật</b> ở mỗi cấp — lý do để dùng tiếng, không chỉ học về tiếng.',
    '<b>Chấp nhận giai đoạn “bình nguyên”</b> ở B1–B2: tiến bộ khó thấy hơn; hãy đo bằng bản ghi âm và bài viết cũ.'
  ],
  levels: {
    A1: {
      dur: '3–4 tháng', weekly: '8–10 giờ/tuần', goal: 'Giao tiếp sinh tồn: giới thiệu bản thân, hỏi đáp thông tin cơ bản, mua sắm, hỏi đường; đọc – viết câu đơn giản; phát âm rõ 5 nguyên âm và các phụ âm chính.',
      alloc: { nghe: 25, noi: 15, doc: 10, viet: 10, ngu: 30, am: 10 },
      allocWhy: 'Giai đoạn xây nền: ngữ pháp – từ vựng và phát âm chiếm tỷ lệ lớn; nghe nhiều để quen âm thanh; nói và viết ở mức câu.',
      priority: ['Phát âm & đọc đúng chữ cái', 'Nghe hiểu câu đơn giản', 'Từ vựng sinh tồn theo cụm', 'Nói câu ngắn', 'Viết câu, điền đơn'],
      months: [
        { m: 'Tháng 1', focus: 'Âm thanh và câu đầu tiên', w: ['[[f-ipa-vocales]], [[f-consonantes]]; [[v-saludos]]; tự giới thiệu 30 giây.', '[[genero-numero]], [[articulos]]; [[v-numeros-tiempo]]; [[f-errores-vn]].', '[[presente-indicativo]]; [[v-familia]]; [[ser-estar]] (phần A1).', 'Ôn tập; [[f-acentuacion]]; kiểm tra định kỳ lần 1 (phần đã học).'] },
        { m: 'Tháng 2', focus: 'Mô tả và sinh hoạt', w: ['[[adjetivos]], [[posesivos-demostrativos]]; [[v-casa]].', '[[irregulares-presente]]; [[v-rutina]]; [[reflexivos]] (phần cơ bản).', '[[gustar]]; [[v-comida]]; [[f-r-rr]].', '[[haber-tener]]; [[preguntas-negacion]]; ôn tập + nói 1 phút về ngày thường.'] },
        { m: 'Tháng 3', focus: 'Giao tiếp tình huống', w: ['[[preposiciones]]; chỉ đường; [[f-jgy]].', '[[v-compras]]; [[tratamiento]] (tú/usted).', '[[perifrasis]] (ir a + inf.); kế hoạch cuối tuần.', '[[preterito-perfecto]] (giới thiệu); dự án A1.'] },
        { m: 'Tháng 4 (đệm)', focus: 'Củng cố và kiểm tra', w: ['Ôn các chủ đề có độ chính xác < 70%.', 'Truyện phân cấp A1 đầu tiên; shadowing câu A1.', 'Đề mô phỏng A1 (hẹn giờ).', 'Kiểm tra định kỳ A1; đối chiếu checklist năng lực.'] }
      ],
      projects: ['<b>Video “Me presento”</b> (1–2 phút): giới thiệu bản thân, gia đình, sở thích — ghi lại để so sánh ở cuối A2.', '<b>Thẻ từ vựng ngôi nhà</b>: dán nhãn tiếng Tây Ban Nha lên 30 đồ vật trong nhà.'],
      tests: ['Hằng tuần: làm lại bài tập của các chủ đề trong tuần.', 'Cuối mỗi tháng: <a href="#/test/A1">Kiểm tra định kỳ A1</a>.', 'Cuối cấp: <a href="#/mock/A1">Đề mô phỏng A1</a> trong điều kiện thật.'],
      advance: ['≥ 80% ở bài kiểm tra định kỳ A1 (hai lần liên tiếp).', 'Hoàn thành ≥ 80% checklist năng lực A1.', 'Tự giới thiệu 1 phút trôi chảy, không đọc giấy.', 'Đọc đúng mọi từ mới theo quy tắc chính tả.']
    },
    A2: {
      dur: '4–5 tháng', weekly: '8–10 giờ/tuần', goal: 'Giao tiếp trong tình huống quen thuộc; kể chuyện quá khứ đơn giản; hiểu ý chính tin nhắn, thông báo; viết email ngắn.',
      alloc: { nghe: 25, noi: 15, doc: 15, viet: 10, ngu: 30, am: 5 },
      allocWhy: 'Hệ thống thì quá khứ là trọng tâm ngữ pháp; bắt đầu đọc truyện phân cấp và nghe podcast chậm để tăng đầu vào.',
      priority: ['Hệ thống quá khứ (perfecto, indefinido, imperfecto)', 'Nghe hiểu hội thoại thường ngày', 'Nói về kinh nghiệm', 'Đọc văn bản ngắn thực tế', 'Viết email'],
      months: [
        { m: 'Tháng 1', focus: 'Quá khứ gần và quá khứ hoàn thành', w: ['[[preterito-perfecto]] đầy đủ; [[v-viajes]].', '[[preterito-indefinido]] (có quy tắc); kể cuối tuần.', '[[preterito-indefinido]] (bất quy tắc); [[tip-llevar-tiempo]].', 'Ôn; [[f-bdg]]; kiểm tra định kỳ.'] },
        { m: 'Tháng 2', focus: 'Mô tả quá khứ', w: ['[[preterito-imperfecto]]; tuổi thơ của tôi.', '[[pasados]] — đối chiếu indefinido/imperfecto.', '[[v-salud]]; [[pronombres-objeto]] (trực tiếp).', '[[pronombres-objeto]] (gián tiếp, kết hợp); ôn.'] },
        { m: 'Tháng 3', focus: 'Tương lai, so sánh, mệnh lệnh', w: ['[[comparacion]]; [[v-trabajo]].', '[[futuro-condicional]] (phần A2).', '[[imperativo]] (khẳng định); công thức nấu ăn.', '[[por-para]] (cơ bản); [[th-cortesia]].'] },
        { m: 'Tháng 4–5', focus: 'Củng cố, trao đổi ngôn ngữ, thi thử', w: [['Tuần 1–2', 'Bắt đầu trao đổi ngôn ngữ 1 lần/tuần; [[tip-que-deseos]].'], ['Tuần 3–4', 'Truyện phân cấp A2; podcast chậm 20 phút/ngày.'], ['Tuần 5–6', 'Ôn chủ đề yếu; [[v-emociones]].'], ['Tuần 7–8', 'Đề mô phỏng A2; kiểm tra định kỳ; checklist năng lực.']] }
      ],
      projects: ['<b>Nhật ký du lịch</b>: 4 bài blog ngắn (80–100 từ) về chuyến đi thật hoặc tưởng tượng, dùng các thì quá khứ.', '<b>Thực đơn của tôi</b>: dịch và giới thiệu 5 món Việt Nam bằng tiếng Tây Ban Nha (dùng [[tip-circunlocucion]]).'],
      tests: ['Hằng tháng: <a href="#/test/A2">Kiểm tra định kỳ A2</a> + 1 bài viết chấm rubric.', 'Cuối cấp: <a href="#/mock/A2">Đề mô phỏng A2</a>.'],
      advance: ['≥ 80% kiểm tra định kỳ A2.', 'Kể một câu chuyện 2 phút dùng đúng indefinido/imperfecto ≥ 80%.', 'Viết email 80 từ không lỗi làm sai nghĩa.', 'Hoàn thành ≥ 80% checklist năng lực A2.']
    },
    B1: {
      dur: '6–8 tháng', weekly: '10–12 giờ/tuần', goal: 'Người dùng độc lập: xử lý hầu hết tình huống, nêu ý kiến có lý do, kể chi tiết, hiểu ý chính tài liệu thật về chủ đề quen thuộc.',
      alloc: { nghe: 25, noi: 20, doc: 15, viet: 15, ngu: 20, am: 5 },
      allocWhy: 'Chuyển trọng tâm sang sử dụng: tăng nói và viết; subjuntivo là trọng tâm ngữ pháp mới.',
      priority: ['Subjuntivo cơ bản', 'Nói liên tục 3 phút', 'Nghe tài liệu thật có phụ đề', 'Viết bài có bố cục', 'Đọc rộng'],
      months: [
        { m: 'Tháng 1–2', focus: 'Subjuntivo và ý kiến', w: [['Tuần 1–2', '[[subjuntivo-esencia]]; [[tip-cuando-subj]].'], ['Tuần 3–4', '[[subjuntivo-usos]] (mong muốn, cảm xúc); [[tip-ojala]].'], ['Tuần 5–6', '[[imperativo]] phủ định; [[tip-no-creo-que]].'], ['Tuần 7–8', '[[marcadores-discurso]] (cơ bản); bài viết ý kiến đầu tiên.']] },
        { m: 'Tháng 3–4', focus: 'Câu phức và kể chuyện', w: [['Tuần 1–2', '[[pluscuamperfecto]]; kể chuyện có hồi tưởng.'], ['Tuần 3–4', '[[relativos]] (que, donde, lo que).'], ['Tuần 5–6', '[[condicionales]] (loại 1–2); [[v-sociedad]].'], ['Tuần 7–8', '[[th-vn-es]]; [[th-conversacion]]; ôn + kiểm tra.']] },
        { m: 'Tháng 5–6', focus: 'Từ vựng chủ đề và lưu loát', w: [['Tuần 1–2', '[[v-tecnologia]]; [[v-colocaciones]].'], ['Tuần 3–4', '[[v-sinonimos]]; [[tip-calcos]].'], ['Tuần 5–6', '[[f-entonacion]]; shadowing 10 phút/ngày.'], ['Tuần 7–8', 'Phim/series có phụ đề tiếng Tây; trao đổi ngôn ngữ 2 lần/tuần.']] },
        { m: 'Tháng 7–8', focus: 'Củng cố và thi thử', w: [['Tuần 1–2', 'Ôn chủ đề yếu theo Tiến độ.'], ['Tuần 3–4', 'Đề mô phỏng B1 (từng phần).'], ['Tuần 5–6', 'Đề mô phỏng B1 (trọn bộ, hẹn giờ).'], ['Tuần 7–8', 'Kiểm tra định kỳ; rubric viết/nói; checklist năng lực.']] }
      ],
      projects: ['<b>Podcast cá nhân</b>: 5 tập × 3 phút về chủ đề bạn yêu thích, ghi âm và nghe lại.', '<b>Đọc trọn một tiểu thuyết rút gọn B1</b> và viết review 150 từ.'],
      tests: ['Hằng tháng: <a href="#/test/B1">Kiểm tra định kỳ B1</a> + 1 bài viết + 1 bài nói chấm rubric.', 'Cuối cấp: <a href="#/mock/B1">Đề mô phỏng B1</a>.'],
      advance: ['≥ 80% kiểm tra định kỳ B1.', 'Rubric viết/nói ≥ 2/3 mọi tiêu chí.', 'Xem tập phim 20 phút có phụ đề tiếng Tây và tóm tắt được.', 'Hoàn thành ≥ 80% checklist năng lực B1.']
    },
    B2: {
      dur: '8–10 tháng', weekly: '10–12 giờ/tuần', goal: 'Sử dụng vững vàng: tranh luận, lập luận, hiểu tin tức và phim chuẩn, viết nghị luận/báo cáo rõ ràng, chi tiết.',
      alloc: { nghe: 25, noi: 20, doc: 20, viet: 15, ngu: 15, am: 5 },
      allocWhy: 'Đầu vào thật chiếm ưu thế; ngữ pháp tập trung vào độ chính xác ở cấu trúc phức tạp; viết nghị luận và tranh luận thường xuyên.',
      priority: ['Lập luận nói và viết', 'Nghe tài liệu bản xứ', 'Đọc báo, văn học đương đại', 'Subjuntivo quá khứ và câu điều kiện', 'Từ vựng chính xác'],
      months: [
        { m: 'Tháng 1–2', focus: 'Subjuntivo nâng cao', w: [['Tuần 1–2', '[[subjuntivo-pasado]].'], ['Tuần 3–4', '[[condicionales]] (loại 3, hỗn hợp).'], ['Tuần 5–6', '[[subjuntivo-avanzado]] (phần B2); [[tip-reduplicativo]].'], ['Tuần 7–8', '[[estilo-indirecto]].']] },
        { m: 'Tháng 3–4', focus: 'Văn bản và lập luận', w: [['Tuần 1–2', '[[th-argumentar]]; [[marcadores-discurso]].'], ['Tuần 3–4', '[[pasiva-se]]; [[v-economia]].'], ['Tuần 5–6', '[[th-orden-ideas]]; [[v-registro]].'], ['Tuần 7–8', 'Viết 2 bài nghị luận/tuần; tranh luận thời sự.']] },
        { m: 'Tháng 5–7', focus: 'Đa giọng và văn hóa', w: [['Tuần 1–3', '[[f-regiones]]; trang España ↔ Latinoamérica; nghe 2 giọng mới.'], ['Tuần 4–6', '[[v-expresiones]]; [[v-coloquial]]; series nguyên bản.'], ['Tuần 7–9', '[[th-cultura]]; [[th-adecuacion]]; tiểu thuyết đương đại.'], ['Tuần 10–12', 'Ôn tập; kiểm tra định kỳ.']] },
        { m: 'Tháng 8–10', focus: 'Luyện thi B2', w: [['Tuần 1–3', 'Đề mô phỏng từng phần, phân tích lỗi.'], ['Tuần 4–6', 'Hai đề trọn bộ hẹn giờ.'], ['Tuần 7–9', 'Bài nói B2 với bạn luyện/gia sư.'], ['Tuần 10–12', 'Kiểm tra định kỳ; checklist; quyết định đăng ký thi.']] }
      ],
      projects: ['<b>Chuỗi bài báo ý kiến</b>: 4 bài (150–180 từ) về vấn đề xã hội, nhận phản hồi và viết lại.', '<b>Tranh luận có chuẩn bị</b>: 3 buổi tranh luận 15 phút với bạn trao đổi ngôn ngữ, ghi âm.'],
      tests: ['Hằng tháng: <a href="#/test/B2">Kiểm tra định kỳ B2</a> + rubric viết/nói.', 'Cuối cấp: <a href="#/mock/B2">Đề mô phỏng B2</a> + đề mẫu chính thức DELE B2.'],
      advance: ['≥ 80% kiểm tra định kỳ B2.', 'Rubric ≥ 2/3 mọi tiêu chí ở cả viết và nói.', 'Nghe podcast bản xứ 15 phút, trả lời đúng ≥ 70% câu hỏi chi tiết.', 'Hoàn thành ≥ 80% checklist năng lực B2.']
    },
    C1: {
      dur: '10–14 tháng', weekly: '10–12 giờ/tuần', goal: 'Làm chủ hiệu quả: dùng tiếng trong học thuật và chuyên môn, hiểu ẩn ý, viết – nói có cấu trúc, đúng ngữ vực; làm mediación.',
      alloc: { nghe: 25, noi: 20, doc: 20, viet: 20, ngu: 10, am: 5 },
      allocWhy: 'Gần như toàn bộ thời gian là sử dụng ngôn ngữ thật; ngữ pháp chuyển sang “tinh chỉnh”; viết học thuật và tổng hợp nguồn là kỹ năng mới.',
      priority: ['Kỹ năng tích hợp (nghe/đọc → viết/nói)', 'Ngữ vực học thuật – chuyên môn', 'Đa giọng', 'Từ vựng chính xác, collocation', 'Ẩn ý và thái độ'],
      months: [
        { m: 'Tháng 1–3', focus: 'Ngôn ngữ học thuật', w: [['Tuần 1–3', '[[v-academico]]; [[sintaxis-avanzada]].'], ['Tuần 4–6', '[[v-formacion]] (danh từ hóa); đọc bài báo khoa học.'], ['Tuần 7–9', '[[subjuntivo-avanzado]]; viết tóm tắt (mediación).'], ['Tuần 10–12', 'Thuyết trình chuyên môn 10 phút; kiểm tra định kỳ.']] },
        { m: 'Tháng 4–7', focus: 'Đa giọng và văn hóa sâu', w: [['Tuần 1–4', 'Mỗi tuần một vùng: Tây Ban Nha, Mexico, Río de la Plata, Colombia, Caribe, Chile.'], ['Tuần 5–8', '[[th-implicito]]; hài kịch, talk show.'], ['Tuần 9–12', 'Văn học: 2 tiểu thuyết nguyên bản; viết phê bình.'], ['Tuần 13–16', 'Ôn tập; kiểm tra định kỳ.']] },
        { m: 'Tháng 8–11', focus: 'Kỹ năng tích hợp', w: [['Tuần 1–4', 'Nghe hội thảo → ghi chú → viết email/báo cáo cho người đọc cụ thể.'], ['Tuần 5–8', 'Đọc tài liệu → trình bày → trả lời phản biện.'], ['Tuần 9–12', 'Thương lượng, điều phối thảo luận (nhóm trao đổi).'], ['Tuần 13–16', 'Chuyển đổi ngữ vực cùng một nội dung.']] },
        { m: 'Tháng 12–14', focus: 'Luyện thi C1', w: [['Tuần 1–3', 'Định dạng đề C1 mới (Guía 2024); đề mô phỏng từng phần.'], ['Tuần 4–6', 'Đề trọn bộ hẹn giờ.'], ['Tuần 7–9', 'Sửa lỗi theo sổ lỗi; bài nói với gia sư.'], ['Tuần 10–12', 'Kiểm tra định kỳ; quyết định đăng ký thi.']] }
      ],
      projects: ['<b>Thuyết trình chuyên môn 15 phút</b> trong lĩnh vực của bạn, có slide và phần hỏi đáp.', '<b>Bản tóm tắt nghiên cứu</b>: tóm tắt 3 bài báo khoa học tiếng Tây Ban Nha cho đồng nghiệp Việt Nam (và ngược lại).'],
      tests: ['Hằng tháng: <a href="#/test/C1">Kiểm tra định kỳ C1</a> + một bài tích hợp chấm rubric.', 'Cuối cấp: <a href="#/mock/C1">Đề mô phỏng C1</a> + đề mẫu chính thức.'],
      advance: ['≥ 80% kiểm tra định kỳ C1.', 'Rubric ≥ 2,5/3 trung bình.', 'Viết tóm tắt tổng hợp 2 nguồn, đúng ngữ vực, không cần từ điển.', 'Hiểu phim từ 4 vùng khác nhau không phụ đề.']
    },
    C2: {
      dur: '12–24 tháng (và suốt đời)', weekly: '8–12 giờ/tuần', goal: 'Tinh thông: chính xác, tinh tế, linh hoạt như người bản xứ có học vấn trong học thuật, công việc, xã hội; hiểu mọi giọng và ngữ vực.',
      alloc: { nghe: 25, noi: 20, doc: 25, viet: 20, ngu: 5, am: 5 },
      allocWhy: 'Ngôn ngữ trở thành công cụ: đọc và viết chuyên sâu, nghe đa vùng, nói trong bối cảnh chuyên nghiệp; “ngữ pháp” là sắc thái và văn phong.',
      priority: ['Sắc thái và văn phong', 'Hiểu mọi biến thể, khẩu ngữ', 'Viết lại theo ngữ vực', 'Văn học và văn bản phức tạp', 'Thuyết phục, đàm phán'],
      months: [
        { m: 'Giai đoạn 1 (tháng 1–4)', focus: 'Sắc thái từ vựng và văn phong', w: [['Tháng 1', '[[v-sinonimos]] (thang sắc thái); đọc Libro de estilo của một tờ báo lớn.'], ['Tháng 2', '[[v-expresiones]], [[v-coloquial]] mức C2; ghi chép thành ngữ từ phim.'], ['Tháng 3', 'Viết lại văn bản theo 3 ngữ vực mỗi tuần.'], ['Tháng 4', 'Kiểm tra định kỳ C2; rubric.']] },
        { m: 'Giai đoạn 2 (tháng 5–10)', focus: 'Văn học, học thuật, đa giọng', w: [['Tháng 5–6', 'Văn học kinh điển và đương đại hai bờ Đại Tây Dương.'], ['Tháng 7–8', 'Radio, podcast vùng miền; nghe phương ngữ nông thôn.'], ['Tháng 9', 'Viết tiểu luận 1.500–2.000 từ.'], ['Tháng 10', 'Dẫn một buổi thảo luận/hội thảo nhỏ.']] },
        { m: 'Giai đoạn 3 (tháng 11–14+)', focus: 'Luyện thi C2 và duy trì', w: [['Tháng 11', 'Định dạng C2 (Prueba 1 mới từ 5/2024); đề mô phỏng.'], ['Tháng 12', 'Đề trọn bộ hẹn giờ; phân tích lỗi.'], ['Tháng 13', 'Bài nói C2 với gia sư bản xứ.'], ['Sau đó', 'Duy trì: đọc, viết, nói chuyên môn mỗi tuần — suốt đời.']] }
      ],
      projects: ['<b>Tiểu luận hoặc bài báo</b> 1.500–2.000 từ gửi đăng một tạp chí/blog tiếng Tây Ban Nha.', '<b>Dự án dịch – biên tập</b>: dịch một truyện ngắn Việt Nam sang tiếng Tây Ban Nha và nhờ người bản xứ biên tập.', '<b>Dẫn dắt</b> một buổi hội thảo hoặc câu lạc bộ đọc sách bằng tiếng Tây Ban Nha.'],
      tests: ['Mỗi 2 tháng: <a href="#/test/C2">Kiểm tra định kỳ C2</a> + rubric viết/nói.', 'Cuối giai đoạn: <a href="#/mock/C2">Đề mô phỏng C2</a> + đề mẫu chính thức.'],
      advance: ['Mục tiêu sau C2 không còn là “chuyển cấp” mà là <b>duy trì và mở rộng</b>: chuyên ngành mới, biến thể mới, thể loại mới.', 'Tự đánh giá: hiểu hài kịch bản xứ, viết được văn bản chuyên môn mà người bản xứ không cần sửa, chuyển đổi ngữ vực tự nhiên.']
    }
  }
};
