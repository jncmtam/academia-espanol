/* Lộ trình 6 cấp độ — dựa trên CEFR và Plan Curricular del Instituto Cervantes (PCIC).
   Số giờ là ƯỚC TÍNH THAM KHẢO cho người Việt tự học, không phải số liệu chính thức. */
ES.levels = [
  {
    code: 'A1', name: 'Acceso', vi: 'Khởi đầu — bước vào ngôn ngữ',
    hours: '≈100–150 giờ tích lũy', months: '3–4 tháng nếu học 8–10 giờ/tuần',
    desc: 'Hiểu và dùng các cụm từ quen thuộc để đáp ứng nhu cầu cụ thể: giới thiệu bản thân, hỏi – trả lời thông tin cá nhân, mua sắm đơn giản. Giao tiếp được khi người đối diện nói chậm, rõ và sẵn lòng giúp đỡ.',
    entry: ['Không cần kiến thức tiếng Tây Ban Nha trước đó.', 'Biết chữ cái Latinh (người Việt có lợi thế lớn: chữ quốc ngữ dùng bảng chữ Latinh).', 'Có thói quen học đều 30–60 phút mỗi ngày.'],
    exit: {
      nghe: 'Nhận ra từ quen thuộc và cụm rất cơ bản về bản thân, gia đình, môi trường xung quanh khi người nói chậm và rõ.',
      noi: 'Giới thiệu bản thân, hỏi – đáp câu đơn giản về chủ đề quen thuộc; dùng chào hỏi, cảm ơn, xin lỗi đúng mức trang trọng (tú/usted).',
      doc: 'Hiểu tên, từ quen thuộc, câu rất đơn giản trên biển báo, thông báo, thực đơn, tin nhắn ngắn.',
      viet: 'Điền biểu mẫu thông tin cá nhân; viết tin nhắn, bưu thiếp ngắn (30–50 từ).'
    },
    focus: [['Ngữ pháp', 'Giống – số – mạo từ; hòa hợp tính từ; presente (đều và bất quy tắc thường gặp); ser/estar/hay; tener; gustar; câu hỏi.'], ['Từ vựng', '≈600–800 từ: bản thân, gia đình, số, giờ, ăn uống, nhà cửa, thói quen.'], ['Phát âm', 'Năm nguyên âm thuần; r/rr; j/g; ll/y; ñ; quy tắc trọng âm cơ bản.'], ['Tư duy', 'Tú vs usted; lối chào hỏi; cấu trúc câu chủ – động – tân linh hoạt; bỏ chủ ngữ.']],
    must: ['Phát âm đúng 5 nguyên âm và quy tắc đọc chữ — tiếng Tây Ban Nha “viết sao đọc vậy”.', 'Chia thành thạo [[presente-indicativo|hiện tại]] của động từ đều -ar/-er/-ir và 15 động từ bất quy tắc thông dụng nhất.', 'Phân biệt [[ser-estar]] trong các trường hợp cơ bản; dùng [[haber-tener|hay]] để nói “có”.', 'Hòa hợp giống – số giữa danh từ, mạo từ, tính từ một cách gần như tự động.', 'Có ≈600 từ vựng chủ động trong hệ thống thẻ ghi nhớ.'],
    done: ['Đạt ≥80% bài kiểm tra định kỳ A1.', 'Tích ≥80% checklist năng lực A1.', 'Nói liên tục 1 phút giới thiệu bản thân không cần giấy.', 'Viết được tin nhắn 40 từ về kế hoạch cuối tuần không mắc lỗi hòa hợp.'],
    can: [['nghe', 'Hiểu khi ai đó hỏi tên, quốc tịch, nghề nghiệp, tuổi của tôi.'], ['nghe', 'Hiểu số, giá tiền, giờ giấc khi nói chậm.'], ['nghe', 'Hiểu chỉ dẫn đơn giản: “gire a la derecha”, “siga recto”.'], ['noi', 'Tự giới thiệu (tên, nơi sống, công việc, sở thích) trong 1 phút.'], ['noi', 'Gọi món, hỏi giá, mua hàng đơn giản.'], ['noi', 'Chọn đúng tú hoặc usted với người lạ, người lớn tuổi, bạn bè.'], ['doc', 'Đọc hiểu thực đơn, biển báo, lịch giờ mở cửa.'], ['doc', 'Đọc hiểu tin nhắn/email rất ngắn của bạn bè.'], ['viet', 'Điền biểu mẫu đăng ký (tên, địa chỉ, ngày sinh, quốc tịch).'], ['viet', 'Viết tin nhắn ngắn mời bạn đi chơi, nêu ngày giờ, địa điểm.']]
  },
  {
    code: 'A2', name: 'Plataforma', vi: 'Sơ cấp — nền tảng giao tiếp',
    hours: '≈250–350 giờ tích lũy', months: '4–5 tháng',
    desc: 'Hiểu câu và cụm thường gặp liên quan trực tiếp đến đời sống; giao tiếp trong các tình huống đơn giản, quen thuộc; kể lại trải nghiệm quá khứ và mô tả môi trường xung quanh bằng ngôn ngữ đơn giản.',
    entry: ['Hoàn thành A1 hoặc tương đương.', 'Chia hiện tại không cần suy nghĩ lâu.', 'Đọc thành tiếng đúng quy tắc chữ – âm.'],
    exit: {
      nghe: 'Hiểu ý chính của thông báo, tin nhắn ngắn, rõ ràng; theo kịp hội thoại chậm về chủ đề quen thuộc.',
      noi: 'Kể chuyện đã xảy ra (kỳ nghỉ, cuối tuần), mô tả người – nơi chốn – thói quen ngày xưa, xử lý giao dịch hằng ngày (đặt phòng, khám bệnh).',
      doc: 'Tìm thông tin cụ thể trong quảng cáo, tờ rơi, thực đơn, lịch trình; hiểu thư cá nhân ngắn.',
      viet: 'Viết thư/email cá nhân 60–80 từ kể chuyện, cảm ơn, xin lỗi, mời.'
    },
    focus: [['Ngữ pháp', 'Pretérito perfecto, indefinido, imperfecto (cơ bản); đại từ tân ngữ; động từ phản thân; so sánh; imperativo khẳng định; perífrasis (ir a, tener que, estar + gerundio).'], ['Từ vựng', '≈1.500 từ: du lịch, sức khỏe, mua sắm, công việc, thời tiết, cảm xúc.'], ['Phát âm', 'Ngữ điệu câu hỏi/câu kể; nối âm (sinalefa); trọng âm và dấu.'], ['Tư duy', 'Lịch sự gián tiếp (¿Podrías…?, Quería…); phản hồi hội thoại (¿Ah, sí?, ¡Qué bien!).']],
    must: ['Phân biệt chắc chắn [[pasados|indefinido / imperfecto / perfecto]] trong câu chuyện đơn giản.', 'Dùng [[pronombres-objeto|đại từ tân ngữ]] lo/la/le đúng vị trí trước động từ chia.', 'Dùng [[reflexivos]] cho thói quen hằng ngày.', 'Đưa ra và hiểu [[imperativo|mệnh lệnh khẳng định]].', '≈1.500 từ vựng, trong đó ≥800 từ chủ động.'],
    done: ['≥80% kiểm tra định kỳ A2.', '≥80% checklist A2.', 'Kể lại một chuyến đi 2 phút với ít nhất 2 thì quá khứ đúng chức năng.', 'Đề mô phỏng DELE A2: mỗi nhóm kỹ năng ≥ 60%.'],
    can: [['nghe', 'Hiểu thông báo ở ga tàu, sân bay khi rõ ràng.'], ['nghe', 'Theo được ý chính video ngắn có phụ đề tiếng Tây Ban Nha về chủ đề quen thuộc.'], ['noi', 'Kể lại cuối tuần vừa qua với chi tiết theo trình tự thời gian.'], ['noi', 'Mô tả tuổi thơ, nhà cũ, thói quen ngày trước (imperfecto).'], ['noi', 'Đặt phòng khách sạn, đặt bàn, hẹn lịch khám qua điện thoại.'], ['noi', 'Đưa ra lời khuyên và chỉ dẫn đơn giản (imperativo, tener que).'], ['doc', 'Hiểu email cá nhân kể chuyện, mời mọc.'], ['doc', 'Tìm thông tin trong quảng cáo, lịch trình, trang web du lịch.'], ['viet', 'Viết email cảm ơn/xin lỗi/từ chối lời mời có giải thích lý do.'], ['viet', 'Viết đoạn 80 từ kể một trải nghiệm đáng nhớ.']]
  },
  {
    code: 'B1', name: 'Umbral', vi: 'Trung cấp — ngưỡng độc lập',
    hours: '≈550–650 giờ tích lũy', months: '6–8 tháng',
    desc: 'Hiểu ý chính của văn bản rõ ràng về chủ đề quen thuộc trong công việc, học tập, giải trí; xử lý hầu hết tình huống khi đi du lịch; viết văn bản đơn giản, mạch lạc; trình bày kinh nghiệm, ước mơ, quan điểm kèm lý do.',
    entry: ['Hoàn thành A2: kể chuyện quá khứ ổn định.', 'Nghe hiểu hội thoại chậm không cần phụ đề tiếng Việt.', 'Có thói quen nghe/đọc tài liệu thật ít nhất 3 lần/tuần.'],
    exit: {
      nghe: 'Hiểu ý chính bản tin, podcast, chương trình phát thanh về chủ đề quen thuộc khi nói tương đối chậm, rõ.',
      noi: 'Tham gia hội thoại không chuẩn bị trước; kể chuyện, mô tả cảm xúc, giải thích quan điểm và kế hoạch; xử lý tình huống bất ngờ khi du lịch.',
      doc: 'Hiểu văn bản thông tin, thư từ, bài báo đơn giản; nhận ra lập luận chính.',
      viet: 'Viết thư, bài đăng, đoạn văn 100–150 từ mạch lạc; nêu ý kiến có lý do.'
    },
    focus: [['Ngữ pháp', 'Subjuntivo hiện tại (ước muốn, cảm xúc, nghi ngờ, mục đích); imperativo phủ định; futuro, condicional; pluscuamperfecto; mệnh đề quan hệ; estilo indirecto cơ bản.'], ['Từ vựng', '≈2.500–3.000 từ; collocations; từ nối (sin embargo, por eso, además).'], ['Phát âm', 'Ngữ điệu biểu cảm; tốc độ tự nhiên; nhận biết seseo/yeísmo.'], ['Tư duy', 'Làm mềm ý kiến (creo que, me parece que); phép lịch sự theo vùng; tranh luận nhẹ nhàng.']],
    must: ['Hiểu [[subjuntivo-esencia|bản chất subjuntivo]] và dùng nó với ước muốn, cảm xúc, mục đích (para que), nghi ngờ.', 'Dùng [[futuro-condicional]] để dự đoán, giả định, lịch sự.', 'Kết nối câu bằng [[relativos|mệnh đề quan hệ]] và từ nối.', 'Thuật lại lời người khác ([[estilo-indirecto]]) ở mức cơ bản.', '≈2.500 từ, nghe hiểu ≈70% podcast dành cho người học trình độ trung cấp.'],
    done: ['≥80% kiểm tra định kỳ B1.', '≥80% checklist B1.', 'Nói 3 phút về một chủ đề xã hội quen thuộc có cấu trúc mở – thân – kết.', 'Đề mô phỏng DELE B1 đạt ≥ 65% mỗi nhóm; rubric viết ≥ 2/3 ở mọi tiêu chí.'],
    can: [['nghe', 'Hiểu ý chính podcast cho người học trình độ trung cấp không cần lời thoại.'], ['nghe', 'Theo dõi phim/series có phụ đề tiếng Tây Ban Nha.'], ['noi', 'Nêu và bảo vệ ý kiến về chủ đề quen thuộc với 2–3 lý do.'], ['noi', 'Bày tỏ mong muốn, cảm xúc, nghi ngờ bằng subjuntivo trong hội thoại.'], ['noi', 'Giải quyết sự cố: khiếu nại ở khách sạn, mất hành lý, đổi hàng.'], ['noi', 'Kể lại nội dung một bộ phim/cuốn sách.'], ['doc', 'Đọc hiểu bài báo ngắn về chủ đề xã hội, nhận ra ý chính và chi tiết.'], ['doc', 'Đọc truyện đơn giản (lecturas graduadas B1) không tra từ liên tục.'], ['viet', 'Viết email trang trọng: xin thông tin, khiếu nại.'], ['viet', 'Viết bài 150 từ nêu quan điểm, có từ nối và kết luận.'], ['viet', 'Thuật lại lời người khác trong email (Me dijo que…).']]
  },
  {
    code: 'B2', name: 'Avanzado', vi: 'Trung cao cấp — sử dụng độc lập vững vàng',
    hours: '≈900–1.000 giờ tích lũy', months: '8–10 tháng',
    desc: 'Hiểu ý chính văn bản phức tạp về chủ đề cụ thể và trừu tượng, kể cả thảo luận chuyên môn trong lĩnh vực của mình; giao tiếp lưu loát, tự nhiên với người bản xứ mà không gây căng thẳng cho cả hai bên; viết văn bản rõ ràng, chi tiết, lập luận ưu – nhược điểm.',
    entry: ['Hoàn thành B1; dùng subjuntivo hiện tại cơ bản.', 'Nghe hiểu podcast cho người học trình độ trung cấp ≥70%.', 'Viết đoạn văn có từ nối mà không dịch từ tiếng Việt.'],
    exit: {
      nghe: 'Hiểu bản tin, phỏng vấn, phim ở tốc độ chuẩn, giọng chuẩn; nắm cả quan điểm và thái độ người nói.',
      noi: 'Tranh luận, đưa ví dụ, phản bác lịch sự; trình bày 5 phút có cấu trúc; thích ứng mức trang trọng.',
      doc: 'Đọc báo, bài luận, văn bản chuyên môn trong lĩnh vực của mình; hiểu quan điểm tác giả.',
      viet: 'Viết bài luận, báo cáo, thư trang trọng 180–220 từ, lập luận chặt chẽ.'
    },
    focus: [['Ngữ pháp', 'Subjuntivo quá khứ (imperfecto, pluscuamperfecto); câu điều kiện loại 2–3; bị động & se; perífrasis nâng cao; trật tự từ nhấn mạnh; estilo indirecto đầy đủ.'], ['Từ vựng', '≈4.000–5.000 từ; collocations, thành ngữ thông dụng; từ đồng nghĩa và sắc thái; từ vựng học thuật cơ bản.'], ['Phát âm', 'Nghe được nhiều giọng (Tây Ban Nha, Mexico, Argentina, Colombia, Caribe).'], ['Tư duy', 'Tổ chức lập luận kiểu tiếng Tây Ban Nha; giảm nhẹ, nhượng bộ, phản bác.']],
    must: ['Dùng [[subjuntivo-pasado]] và [[condicionales|câu điều kiện]] loại 2–3 không do dự.', 'Phân biệt sắc thái [[pasiva-se|bị động với ser, se và câu chủ động]].', 'Làm chủ hệ thống từ nối lập luận (no obstante, por consiguiente, dado que, si bien…).', 'Nghe hiểu ít nhất 3 giọng vùng khác nhau.', 'Viết bài luận 200 từ không có lỗi hòa hợp và lỗi thì cơ bản.'],
    done: ['≥80% kiểm tra định kỳ B2.', '≥80% checklist B2.', 'Thuyết trình 5 phút + trả lời câu hỏi về chủ đề xã hội.', 'Đề mô phỏng DELE B2 ≥ 65% mỗi nhóm.'],
    can: [['nghe', 'Hiểu bản tin truyền hình (RTVE, BBC Mundo) ở tốc độ tự nhiên.'], ['nghe', 'Xem phim không phụ đề về chủ đề đời thường, hiểu phần lớn.'], ['nghe', 'Nhận ra giọng Tây Ban Nha, Mexico, Argentina, Caribe.'], ['noi', 'Tham gia tranh luận: đồng ý một phần, phản bác lịch sự, đưa ví dụ.'], ['noi', 'Thuyết trình 5 phút có dàn ý và từ nối.'], ['noi', 'Nói về giả định không thực ở hiện tại/quá khứ (si hubiera…).'], ['doc', 'Đọc bài báo phân tích, nhận ra quan điểm và giọng điệu tác giả.'], ['doc', 'Đọc tiểu thuyết đương đại (có tra từ khi cần).'], ['viet', 'Viết bài luận nêu ưu – nhược điểm, có kết luận.'], ['viet', 'Viết thư trang trọng/khiếu nại/đề xuất với văn phong phù hợp.']]
  },
  {
    code: 'C1', name: 'Dominio operativo eficaz', vi: 'Cao cấp — làm chủ hiệu quả',
    hours: '≈1.300–1.500 giờ tích lũy', months: '10–14 tháng',
    desc: 'Hiểu nhiều loại văn bản dài, khó, nhận ra hàm ý; diễn đạt trôi chảy, tự nhiên, không phải tìm từ rõ rệt; dùng ngôn ngữ linh hoạt cho mục đích xã hội, học thuật, nghề nghiệp; viết văn bản rõ ràng, có cấu trúc chặt chẽ về chủ đề phức tạp.',
    entry: ['Hoàn thành B2 ổn định ở cả 4 kỹ năng.', 'Tiêu thụ tài liệu thật hằng ngày (báo, podcast, series) không phụ đề tiếng Việt.'],
    exit: {
      nghe: 'Hiểu lời nói kéo dài kể cả khi cấu trúc không rõ ràng, hàm ý ngầm; phim, hội thảo, tranh luận truyền hình.',
      noi: 'Diễn đạt trôi chảy, chính xác; điều chỉnh văn phong; tranh luận, đàm phán, trình bày học thuật.',
      doc: 'Hiểu văn bản chuyên môn dài, văn học, nhận ra phong cách và hàm ý.',
      viet: 'Viết bài phân tích, báo cáo, thư chuyên nghiệp có cấu trúc, liên kết tinh tế.'
    },
    focus: [['Ngữ pháp', 'Subjuntivo trong mọi loại mệnh đề (nhượng bộ, thời gian tương lai, quan hệ không xác định); cú pháp nâng cao; danh từ hóa; văn phong học thuật.'], ['Từ vựng', '≈8.000+ từ; từ vựng chuyên ngành; thành ngữ, tiếng lóng theo vùng; tiền tố – hậu tố.'], ['Phát âm', 'Ngữ điệu nhấn mạnh, mỉa mai, nghi vấn tu từ.'], ['Tư duy', 'Ngữ dụng học: hàm ý, lịch sự, mỉa mai; khác biệt văn hóa Tây Ban Nha – Mỹ Latinh.']],
    must: ['Dùng [[subjuntivo-avanzado]] trong mệnh đề nhượng bộ, quan hệ, thời gian, và các cấu trúc cố định.', 'Viết theo [[sintaxis-avanzada|văn phong học thuật]]: danh từ hóa, câu phức, từ nối tinh tế.', 'Hiểu và dùng thành ngữ, collocations tự nhiên; tránh dịch sát tiếng Việt.', 'Hiểu ít nhất 5 biến thể vùng miền ở tốc độ tự nhiên.'],
    done: ['≥80% kiểm tra định kỳ C1.', '≥80% checklist C1.', 'Bài viết tổng hợp – phân tích 250 từ theo rubric ≥ 2/3 mọi tiêu chí.', 'Đề mô phỏng DELE C1 ≥ 65% mỗi nhóm.'],
    can: [['nghe', 'Hiểu tranh luận truyền hình, phỏng vấn dài, hội thảo chuyên môn.'], ['nghe', 'Hiểu hàm ý, mỉa mai, đùa trong phim và hội thoại.'], ['noi', 'Trình bày chủ đề phức tạp, trả lời câu hỏi phản biện mà không mất mạch.'], ['noi', 'Đàm phán, thuyết phục, điều chỉnh văn phong theo người nghe.'], ['doc', 'Đọc văn bản học thuật/chuyên ngành dài và tóm tắt được.'], ['doc', 'Đọc văn học đương đại, hiểu phong cách và ẩn dụ.'], ['viet', 'Viết báo cáo/bài phân tích có số liệu, lập luận, kết luận.'], ['viet', 'Viết thư chuyên nghiệp tinh tế (từ chối, đàm phán, đề xuất).']]
  },
  {
    code: 'C2', name: 'Maestría', vi: 'Tinh thông — sử dụng như người có học vấn cao',
    hours: '≈2.000+ giờ tích lũy', months: '12–24 tháng (và tiếp tục suốt đời)',
    desc: 'Hiểu dễ dàng hầu như mọi thứ nghe và đọc; tóm tắt thông tin từ nhiều nguồn, tái cấu trúc lập luận mạch lạc; diễn đạt tự nhiên, rất trôi chảy và chính xác, phân biệt được những sắc thái nghĩa tinh tế ngay cả trong tình huống phức tạp.',
    entry: ['Hoàn thành C1; dùng tiếng Tây Ban Nha cho công việc/học tập thật.', 'Đọc sách và nghe nội dung bản xứ hằng ngày.'],
    exit: {
      nghe: 'Hiểu mọi loại lời nói, kể cả tốc độ nhanh, giọng vùng mạnh, tiếng lóng, chơi chữ.',
      noi: 'Diễn đạt tinh tế, chính xác; dùng thành ngữ, ẩn dụ tự nhiên; tự sửa lỗi gần như không ai nhận ra.',
      doc: 'Đọc mọi loại văn bản: văn học kinh điển, văn bản pháp lý, học thuật, châm biếm.',
      viet: 'Viết văn bản phức tạp, phong cách phù hợp, cấu trúc logic giúp người đọc nắm ý quan trọng.'
    },
    focus: [['Ngữ pháp', 'Tinh chỉnh: trật tự từ, nhấn mạnh, ngữ pháp diễn ngôn; các trường hợp ranh giới subjuntivo/indicativo; quy chuẩn RAE (DPD).'], ['Từ vựng', 'Từ vựng phong phú, sắc thái; ngữ vực (registro); văn chương; từ địa phương.'], ['Phát âm', 'Kiểm soát ngữ điệu biểu cảm; giảm “giọng nước ngoài” ở mức người nghe không phải chú ý.'], ['Tư duy', 'Nghĩ trực tiếp bằng tiếng Tây Ban Nha; hài hước, mỉa mai, ẩn ý; chuyển đổi giữa các chuẩn vùng.']],
    must: ['Tự tra và áp dụng chuẩn mực trong Diccionario panhispánico de dudas.', 'Viết lại một văn bản theo 3 ngữ vực khác nhau (trang trọng, trung tính, thân mật).', 'Tổng hợp nhiều nguồn (nghe + đọc) thành văn bản lập luận mới.', 'Giao tiếp không trở ngại với người từ mọi vùng nói tiếng Tây Ban Nha.'],
    done: ['≥80% kiểm tra định kỳ C2.', '≥80% checklist C2.', 'Đề mô phỏng DELE C2 ≥ 65% mỗi nhóm.', 'Được người bản xứ có học vấn nhận xét: diễn đạt tự nhiên, phù hợp ngữ cảnh.'],
    can: [['nghe', 'Hiểu stand-up comedy, chơi chữ, tiếng lóng của nhiều nước.'], ['nghe', 'Hiểu bài giảng chuyên sâu ngoài lĩnh vực quen thuộc.'], ['noi', 'Điều phối thảo luận, tổng hợp ý kiến, đưa ra kết luận tinh tế.'], ['noi', 'Kể chuyện có duyên, dùng ngữ điệu và thành ngữ đúng lúc.'], ['doc', 'Đọc văn học kinh điển (Cervantes, García Márquez, Borges) với ít trợ giúp.'], ['doc', 'Phân tích văn bản lập luận: nhận ra ngụy biện, giọng điệu, dụng ý.'], ['viet', 'Viết bài luận/tiểu luận học thuật có trích dẫn, văn phong chuẩn.'], ['viet', 'Viết lại văn bản cho đối tượng khác (tóm tắt cho đại chúng, chuyển văn phong).']]
  }
];
