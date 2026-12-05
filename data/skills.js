/* Bốn kỹ năng — chương trình đào tạo theo cấp A1–C2 */
ES.skillsIntro = 'Kiến thức chỉ trở thành năng lực khi được luyện qua bốn kỹ năng. Mỗi kỹ năng có nguyên tắc, phương pháp luyện và chương trình riêng cho từng cấp A1 → C2: mục tiêu đầu ra (theo mô tả của CEFR và Plan Curricular del Instituto Cervantes), hoạt động cụ thể, loại tài liệu và cách tự kiểm tra. Tài liệu cụ thể (có đường dẫn) nằm trong Thư viện tài nguyên.';

ES.skills = {
  nghe: {
    t: 'Comprensión auditiva', icon: 'ear',
    intro: 'Từ nghe hiểu câu chậm, rõ đến theo kịp tranh luận, phim, giọng từ nhiều nước ở tốc độ tự nhiên.',
    principles: [
      '<b>Lượng nghe quyết định</b>: nghe hiểu phát triển chủ yếu từ thời lượng nghe tài liệu <i>hiểu được</i> (comprehensible input). Mục tiêu tối thiểu 30–60 phút/ngày từ B1.',
      '<b>Kết hợp nghe rộng và nghe sâu</b>: nghe rộng (nhiều, dễ, vì thích) + nghe sâu (ít, khó hơn, phân tích từng câu, chép chính tả).',
      '<b>Độ khó vừa sức</b>: nghe rộng ở mức hiểu ~80–90%; nghe sâu ở mức ~60–70%.',
      '<b>Đa giọng có kế hoạch</b>: một giọng trục đến B1, sau đó mỗi tháng thêm một giọng (xem [[f-regiones]]).',
      '<b>Nghe có mục đích</b> trong bài thi: đọc câu hỏi trước, dự đoán, nghe ý chính lần 1, chi tiết lần 2.'
    ],
    methods: [
      { h: 'Nghe sâu 4 bước (intensive listening)', p: 'Chọn đoạn 1–3 phút. (1) Nghe không lời, ghi ý chính. (2) Nghe lại, chép chính tả những câu khó. (3) Đối chiếu với transcript, đánh dấu chỗ nghe sai — thường do nối âm, từ mới, hoặc giọng vùng. (4) Nghe lại 2–3 lần đến khi nghe rõ từng từ, rồi shadowing.', li: ['Ghi lại “lỗi nghe” vào nhật ký: <i>“de el” → del</i>, <i>“pa’” = para</i>…', 'Sau 2–3 tuần, nghe lại đoạn cũ để đo tiến bộ.'] },
      { h: 'Nghe rộng (extensive listening)', p: 'Podcast, YouTube, series mà bạn thích, không dừng tra từ. Mục tiêu: thời lượng và sự thoải mái. Bật phụ đề tiếng Tây Ban Nha (không phải tiếng Việt) khi xem phim ở B1–B2; tắt phụ đề từ C1.' },
      { h: 'Chép chính tả (dictado)', p: 'Đặc biệt hiệu quả ở A2–B1 để luyện tai với nối âm và trọng âm. Mỗi ngày 5–10 câu từ tài liệu có transcript.' },
      { h: 'Nghe ghi chú (toma de notas)', p: 'Từ B2: nghe bài giảng/hội thảo 5–10 phút, ghi chú bằng ký hiệu, sau đó tóm tắt miệng hoặc viết. Đây là kỹ năng then chốt của DELE C1–C2 (destrezas integradas).', ex: [['↑ = aumenta · ↓ = disminuye · ∴ = por lo tanto · ≠ = a diferencia de', 'các ký hiệu ghi chú gợi ý']] }
    ],
    levels: {
      A1: { goal: 'Hiểu từ và câu rất thông dụng về bản thân, gia đình, môi trường xung quanh khi người nói chậm, rõ.', act: ['Nghe – nhắc lại các hội thoại chào hỏi, số, giờ giấc.', 'Chép chính tả số điện thoại, giá tiền, giờ.', 'Xem video “comprehensible input” cấp sơ cấp 15–20 phút/ngày.'], mat: ['Audio của giáo trình A1 (Aula Internacional 1, Nuevo Prisma A1…)', 'Dreaming Spanish (mức Superbeginner/Beginner)', 'Coffee Break Spanish (mùa 1)'], check: 'Nghe một thông báo ngắn (giờ, giá, địa điểm) và ghi đúng ≥ 80% thông tin.' },
      A2: { goal: 'Hiểu cụm từ và từ vựng thông dụng về các lĩnh vực gần gũi (mua sắm, công việc, đi lại); nắm ý chính của thông báo, tin nhắn ngắn, rõ ràng.', act: ['Nghe sâu 1 đoạn/ngày (2 phút) + dictado 5 câu.', 'Nghe rộng podcast tốc độ chậm 20–30 phút/ngày.', 'Luyện nghe thông báo ở ga tàu, sân bay, siêu thị.'], mat: ['Podcast tốc độ chậm (Español con Juan, Hoy Hablamos — tập dễ)', 'Easy Spanish (phỏng vấn đường phố, có phụ đề song ngữ)', 'Audio đề mẫu DELE A2'], check: 'Hiểu ý chính của một tin nhắn thoại 1 phút và trả lời đúng 4/5 câu hỏi chi tiết.' },
      B1: { goal: 'Hiểu ý chính của lời nói chuẩn, rõ về các chủ đề quen thuộc; hiểu ý chính nhiều chương trình radio/TV về thời sự, chủ đề cá nhân khi nói tương đối chậm.', act: ['Nghe rộng 30–45 phút/ngày: podcast, YouTube, series có phụ đề tiếng Tây Ban Nha.', 'Nghe sâu 2–3 đoạn/tuần, kèm shadowing.', 'Bắt đầu nghe giọng thứ hai (ví dụ: giọng trục Mexico + Tây Ban Nha).'], mat: ['Españolistos, Duolingo Spanish Podcast', 'Series có phụ đề tiếng Tây Ban Nha', 'Bản tin chậm, tin tức dễ đọc'], check: 'Xem một tập phim 20 phút có phụ đề tiếng Tây Ban Nha và tóm tắt được cốt truyện; nghe bản tin 3 phút nêu được 3 ý chính.' },
      B2: { goal: 'Hiểu bài nói, bài giảng dài và theo được lập luận phức tạp nếu chủ đề tương đối quen; hiểu đa số tin tức thời sự và phim nói giọng chuẩn.', act: ['Nghe tin tức thật (Telediario, BBC Mundo) và podcast cho người bản xứ 45–60 phút/ngày.', 'Ghi chú khi nghe bài giảng 5–10 phút, viết tóm tắt.', 'Xem phim không phụ đề tiếng Việt; dùng phụ đề tiếng Tây Ban Nha khi cần.'], mat: ['Radio Ambulante (có transcript)', 'RTVE Play, TED en Español', 'Podcast của El País, BBC Mundo'], check: 'Nghe một podcast 15 phút cho người bản xứ và trả lời đúng ≥ 70% câu hỏi chi tiết; hiểu phần nghe đề mẫu DELE B2.' },
      C1: { goal: 'Hiểu lời nói dài ngay cả khi không có cấu trúc rõ ràng, quan hệ chỉ ngầm ẩn; hiểu phim, chương trình truyền hình mà không cần cố gắng nhiều.', act: ['Nghe đa giọng: mỗi tuần ít nhất 3 vùng khác nhau.', 'Nghe tranh luận, talk show, hài kịch — chú ý hàm ý, mỉa mai.', 'Luyện “destrezas integradas”: nghe → ghi chú → viết/nói.'], mat: ['Podcast chuyên đề (khoa học, kinh tế, lịch sử)', 'Phim và series từ Tây Ban Nha, Mexico, Argentina, Colombia', 'Đề mẫu DELE C1, SIELE'], check: 'Tóm tắt chính xác một cuộc tranh luận 10 phút với các quan điểm và thái độ của từng người; ≥ 70% đề mẫu DELE C1.' },
      C2: { goal: 'Hiểu dễ dàng mọi loại ngôn ngữ nói, trực tiếp hay qua phương tiện, ở tốc độ bản xứ, kể cả giọng vùng, khẩu ngữ, tiếng lóng, có thời gian làm quen với giọng.', act: ['Nghe tài liệu chuyên ngành, hội thảo học thuật, phát thanh vùng miền.', 'Nhận diện thái độ, ẩn ý, chơi chữ, nói giảm, mỉa mai.', 'Nghe cùng nội dung ở 3–4 giọng khác nhau (yêu cầu của DELE C2: nhiều biến thể địa lý).'], mat: ['Radio quốc gia các nước (RNE, Radio Nacional de Colombia…)', 'Phim nói khẩu ngữ đậm, hài độc thoại', 'Hội thảo đại học trên YouTube'], check: 'Hiểu một chương trình hài/talk show bản xứ không phụ đề, giải thích được các câu đùa; ≥ 70% phần nghe đề mẫu DELE C2.' }
    }
  },
  noi: {
    t: 'Expresión e interacción orales', icon: 'chat',
    intro: 'Từ giới thiệu bản thân đến thuyết trình, tranh luận, đàm phán trôi chảy, tự nhiên và phù hợp ngữ cảnh.',
    principles: [
      '<b>Nói được hình thành từ “cụm từ tự động”</b>: người nói lưu loát dùng hàng nghìn cụm có sẵn. Học cụm, không học từ rời.',
      '<b>Tách “luyện chính xác” và “luyện lưu loát”</b>: lúc thì tập trung đúng (chậm, sửa lỗi), lúc thì tập trung nói liền mạch (không dừng sửa).',
      '<b>Ghi âm là thầy giáo miễn phí</b>: nghe lại bản ghi của mình mỗi tuần.',
      '<b>Nói mỗi ngày</b>, dù chỉ 10 phút độc thoại. Hội thoại với người thật 1–3 lần/tuần từ A2.',
      '<b>Chiến lược quan trọng hơn hoàn hảo</b>: đi vòng, hỏi lại, câu giờ tự nhiên (xem [[th-pensar-directo]]).'
    ],
    methods: [
      { h: 'Độc thoại có cấu trúc (monólogo)', p: 'Chọn chủ đề, chuẩn bị 1 phút (chỉ từ khóa), nói 2–3 phút, ghi âm. Nghe lại, ghi 3 lỗi, nói lại lần 2. Đây đúng là dạng bài nói trong DELE.', li: ['A1–A2: mô tả (gia đình, nhà, ngày thường).', 'B1: kể chuyện, kinh nghiệm, kế hoạch.', 'B2: trình bày ý kiến có lập luận, ưu – nhược điểm.', 'C1–C2: tổng hợp từ tài liệu, thuyết phục, phản biện.'] },
      { h: '4-3-2', p: 'Kể cùng một câu chuyện ba lần với thời gian 4 phút, 3 phút, 2 phút. Lần sau nhanh hơn buộc bạn tự động hóa cụm từ — kỹ thuật cổ điển để tăng độ lưu loát.' },
      { h: 'Shadowing', p: 'Nhại theo bản ghi để luyện phát âm, ngữ điệu, nhịp. Xem trang [[f-shadowing]] và công cụ <a href="#/shadow">Shadowing</a>.' },
      { h: 'Trao đổi ngôn ngữ (intercambio)', p: 'Tìm người bản xứ học tiếng Việt/tiếng Anh để trao đổi 30/30 phút. Chuẩn bị trước 5 câu hỏi và 10 cụm muốn dùng; sau buổi nói, ghi lại câu bạn chưa nói được.' },
      { h: 'Kho cụm từ theo chức năng', p: 'Xây dựng sổ cụm từ cho: bày tỏ ý kiến, đồng ý/phản đối, đề nghị, phàn nàn, xin lỗi, kể chuyện, chuyển chủ đề.', ex: [['A mi modo de ver… / Desde mi punto de vista…', 'Theo cách nhìn của tôi…'], ['Entiendo lo que dices, pero…', 'Tôi hiểu ý bạn, nhưng…'], ['¿Y si…? / ¿Qué te parece si…?', 'Hay là…? / Bạn thấy sao nếu…?']] }
    ],
    levels: {
      A1: { goal: 'Giao tiếp đơn giản nếu người kia nói chậm và sẵn lòng giúp; hỏi – đáp câu đơn giản về nhu cầu tức thời, chủ đề quen thuộc.', act: ['Học thuộc 50 cụm sinh tồn (chào hỏi, giới thiệu, mua hàng, hỏi đường).', 'Độc thoại 1 phút/ngày: giới thiệu bản thân, gia đình, nhà.', 'Đóng vai: gọi món, mua vé.'], mat: ['Hội thoại trong giáo trình A1', 'Công cụ Shadowing (câu A1)'], check: 'Tự giới thiệu 1 phút không đọc giấy; hỏi và trả lời 10 câu hỏi cơ bản về thông tin cá nhân.' },
      A2: { goal: 'Giao tiếp trong tình huống quen thuộc, trao đổi thông tin trực tiếp; mô tả bằng câu đơn giản gia đình, điều kiện sống, công việc, quá khứ gần.', act: ['Độc thoại 2 phút/ngày về quá khứ (cuối tuần, chuyến đi).', 'Trao đổi ngôn ngữ 1 lần/tuần.', 'Luyện 4-3-2 với câu chuyện cá nhân.'], mat: ['Ứng dụng tìm bạn trao đổi ngôn ngữ', 'Đề mẫu nói DELE A2'], check: 'Kể lại cuối tuần 2 phút với ít nhất 2 thì quá khứ; xử lý được tình huống mua sắm, đổi hàng.' },
      B1: { goal: 'Xử lý hầu hết tình huống khi du lịch; tham gia hội thoại không chuẩn bị về chủ đề quen thuộc; kể kinh nghiệm, ước mơ, giải thích ngắn gọn ý kiến và kế hoạch.', act: ['Độc thoại 3 phút: kể chuyện, nêu ý kiến có lý do.', 'Hội thoại 2 lần/tuần; ghi chú lỗi sau mỗi buổi.', 'Shadowing 10 phút/ngày.'], mat: ['Gia sư trực tuyến hoặc nhóm trao đổi', 'Đề mẫu nói DELE B1'], check: 'Nói liên tục 3 phút về một kinh nghiệm cá nhân, dùng đúng indefinido/imperfecto ≥ 80%; tranh luận đơn giản 5 phút.' },
      B2: { goal: 'Giao tiếp trôi chảy, tự nhiên với người bản xứ không gây căng thẳng cho cả hai; trình bày rõ, chi tiết nhiều chủ đề; bảo vệ quan điểm, nêu ưu – nhược điểm.', act: ['Luyện bài nói DELE B2: trình bày đề xuất, mô tả tranh, đàm phán.', 'Tranh luận về thời sự với bạn trao đổi.', 'Ghi âm bài thuyết trình 5 phút mỗi tuần, tự chấm bằng rubric.'], mat: ['Đề mẫu DELE B2', 'Podcast tranh luận để học cụm từ'], check: 'Thuyết trình 5 phút về một vấn đề xã hội, trả lời câu hỏi phản biện; tự chấm rubric ≥ 2/3 mọi tiêu chí.' },
      C1: { goal: 'Diễn đạt trôi chảy, tự phát, hầu như không phải tìm từ; dùng ngôn ngữ linh hoạt cho mục đích xã hội, học thuật, nghề nghiệp; trình bày chủ đề phức tạp có cấu trúc rõ ràng.', act: ['Tổng hợp miệng từ tài liệu đọc/nghe (destrezas integradas).', 'Thuyết trình chuyên môn, điều phối thảo luận.', 'Luyện chuyển ngữ vực: kể cùng câu chuyện cho bạn thân và cho hội đồng.'], mat: ['Đề mẫu DELE C1, SIELE', 'Hội thảo, TED en Español làm mẫu'], check: 'Trình bày 5–6 phút tổng hợp 2 nguồn đối lập, bảo vệ lập trường trước câu hỏi bất ngờ.' },
      C2: { goal: 'Tham gia dễ dàng mọi cuộc trò chuyện, nắm vững thành ngữ và khẩu ngữ; diễn đạt sắc thái tinh tế một cách chính xác; tự sửa lỗi khéo léo đến mức người nghe khó nhận ra.', act: ['Đàm phán, thuyết phục, hòa giải trong bối cảnh chuyên nghiệp.', 'Kể chuyện có hài hước, mỉa mai, chơi chữ.', 'Điều chỉnh giọng, nhịp, ngữ vực theo khán giả.'], mat: ['Đề mẫu DELE C2', 'Diễn văn, phỏng vấn chuyên sâu làm mẫu'], check: 'Thực hiện bài nói DELE C2 (trình bày + thảo luận + đàm phán) đạt rubric ≥ 2,5/3 trung bình.' }
    }
  },
  doc: {
    t: 'Comprensión de lectura', icon: 'read',
    intro: 'Từ đọc biển báo, tin nhắn đến đọc văn học, báo chí phân tích, văn bản học thuật và pháp lý.',
    principles: [
      '<b>Đọc rộng là nguồn từ vựng lớn nhất</b>: từ B1, đọc 20–30 phút/ngày tài liệu bạn thích.',
      '<b>Vùng đọc thoải mái</b>: nghiên cứu (Hu & Nation, 2000) cho thấy cần biết khoảng 98% từ trong văn bản để đọc hiểu thoải mái không trợ giúp — chọn tài liệu gần mức này cho đọc rộng.',
      '<b>Đọc sâu</b> (ít, khó, phân tích) xen kẽ đọc rộng (nhiều, dễ, nhanh).',
      '<b>Đọc theo chiến lược</b>: đọc lướt (ý chính), đọc quét (thông tin cụ thể), đọc kỹ (suy luận, thái độ).',
      'Dùng <b>từ điển đơn ngữ</b> (DLE, Clave…) từ B1 để học cách định nghĩa bằng tiếng Tây Ban Nha.'
    ],
    methods: [
      { h: 'Truyện đọc phân cấp (lecturas graduadas)', p: 'Sách được biên soạn theo cấp A1–C1 (Edinumen, SGEL, Difusión…). Đọc 1 cuốn/2 tuần ở A2–B1.' },
      { h: 'Đọc sâu 5 bước', li: ['Đọc lướt tiêu đề, đoạn đầu, đoạn cuối → đoán chủ đề.', 'Đọc toàn bài, gạch chân từ không hiểu, đoán nghĩa từ ngữ cảnh.', 'Tra 5–10 từ quan trọng nhất; thêm vào thẻ ghi nhớ kèm câu gốc.', 'Viết tóm tắt 3–5 câu.', 'Phân tích cấu trúc: từ nối, cách lập luận, thái độ tác giả.'] },
      { h: 'Đọc báo song song', p: 'Đọc cùng một tin trên báo Tây Ban Nha và báo Mỹ Latinh (El País, Infobae, El Tiempo…) để so sánh từ vựng và góc nhìn.' },
      { h: 'Chiến lược làm bài đọc trong đề thi', li: ['Đọc câu hỏi trước, gạch chân từ khóa.', 'Tìm “từ đồng nghĩa” giữa câu hỏi và văn bản — đề thi hiếm khi lặp nguyên văn.', 'Cẩn thận phủ định, từ chỉ mức độ (siempre, a veces, casi, solo).', 'Không dùng kiến thức nền thay cho thông tin trong văn bản.'] }
    ],
    levels: {
      A1: { goal: 'Hiểu tên, từ, câu rất đơn giản trên biển báo, áp phích, danh mục, tin nhắn ngắn.', act: ['Đọc thực đơn, biển báo, lịch trình.', 'Đọc hội thoại và bài đọc trong giáo trình, đọc to.', 'Đọc 1 truyện phân cấp A1.'], mat: ['Lecturas graduadas A1', 'Bài đọc giáo trình A1'], check: 'Tìm đúng thông tin cụ thể (giờ, giá, địa điểm) trong 5 văn bản ngắn thực tế.' },
      A2: { goal: 'Đọc văn bản ngắn, đơn giản; tìm thông tin cụ thể, dự đoán được trong tài liệu thường ngày (quảng cáo, thực đơn, lịch trình); hiểu thư cá nhân ngắn.', act: ['1 truyện phân cấp A2 mỗi 2 tuần.', 'Đọc tin tức dễ đọc 10 phút/ngày.', 'Đọc email, tin nhắn mẫu và trả lời.'], mat: ['Lecturas graduadas A2', 'Tin tức cho người học'], check: 'Đọc hiểu một email 150 từ và trả lời đúng 4/5 câu hỏi; đọc xong 1 truyện A2.' },
      B1: { goal: 'Hiểu văn bản chủ yếu dùng ngôn ngữ thường ngày hoặc liên quan đến công việc; hiểu mô tả sự kiện, cảm xúc, mong muốn trong thư cá nhân.', act: ['Đọc rộng 20 phút/ngày (truyện B1, blog, báo dễ).', 'Đọc sâu 2 bài báo/tuần.', 'Bắt đầu dùng từ điển đơn ngữ.'], mat: ['Lecturas graduadas B1', 'Blog, tạp chí phổ thông', 'BBC Mundo (bài ngắn)'], check: 'Đọc một bài báo 500 từ và tóm tắt đúng ý chính; đọc xong 1 tiểu thuyết ngắn rút gọn.' },
      B2: { goal: 'Đọc bài báo, phóng sự về vấn đề thời sự có quan điểm cụ thể; hiểu văn xuôi văn học đương đại.', act: ['Đọc báo hằng ngày (El País, El Tiempo, Clarín…).', 'Đọc 1 tiểu thuyết đương đại nguyên bản/tháng.', 'Phân tích bài xã luận: luận điểm, lập luận, từ nối.'], mat: ['Báo điện tử', 'Truyện ngắn đương đại', 'Đề mẫu DELE B2'], check: 'Đọc bài xã luận 800 từ, nêu được luận điểm và 3 lập luận chính; ≥ 70% phần đọc đề mẫu DELE B2.' },
      C1: { goal: 'Hiểu văn bản dài, phức tạp, văn học và chuyên môn, nhận ra phong cách; hiểu bài viết chuyên ngành và hướng dẫn kỹ thuật dài.', act: ['Đọc văn bản học thuật trong lĩnh vực của bạn.', 'Đọc tiểu luận, phê bình văn học.', 'So sánh văn phong của nhiều tác giả.'], mat: ['Bài báo khoa học (Dialnet, SciELO)', 'Tiểu luận, văn học nguyên bản'], check: 'Đọc 1 bài báo khoa học trong lĩnh vực của bạn và viết tóm tắt 200 từ; ≥ 70% đề mẫu DELE C1.' },
      C2: { goal: 'Đọc dễ dàng mọi dạng văn bản, kể cả trừu tượng, phức tạp về cấu trúc hoặc ngôn ngữ: sách giáo khoa, bài chuyên ngành, tác phẩm văn học.', act: ['Đọc văn học kinh điển (Cervantes bản hiện đại hóa, Borges, García Márquez, Cortázar, Rulfo, Marías…).', 'Đọc văn bản pháp lý, hành chính, triết học.', 'Nhận diện mỉa mai, liên văn bản, chơi chữ.'], mat: ['Văn học kinh điển và đương đại', 'Văn bản luật, báo cáo chính phủ'], check: 'Đọc và phân tích một truyện ngắn văn học (giọng điệu, ẩn ý, kỹ thuật); ≥ 70% phần đọc đề mẫu DELE C2.' }
    }
  },
  viet: {
    t: 'Expresión e interacción escritas', icon: 'pen',
    intro: 'Từ điền mẫu đơn, viết tin nhắn đến viết luận, báo cáo, thư trang trọng, bài báo và văn bản học thuật.',
    principles: [
      '<b>Viết là nói chậm có sửa</b>: cơ hội tốt nhất để chủ động dùng cấu trúc mới.',
      '<b>Mỗi bài viết cần phản hồi</b>: tự sửa bằng checklist, rồi nhờ người bản xứ/giáo viên chữa.',
      '<b>Học từ văn mẫu</b>: phân tích cấu trúc văn bản mẫu trước khi viết cùng thể loại.',
      '<b>Sổ lỗi cá nhân</b>: ghi mọi lỗi được sửa; xem lại trước mỗi bài viết mới.',
      '<b>Đếm từ và căn giờ</b> khi luyện thi: DELE quy định số từ cho từng tarea.'
    ],
    methods: [
      { h: 'Viết – sửa – viết lại', p: 'Viết bản nháp → tự sửa bằng checklist (hòa hợp, thì, từ nối, dấu) → nhận phản hồi → <b>viết lại</b> toàn bài. Viết lại là bước tạo tiến bộ, đừng bỏ qua.' },
      { h: 'Checklist tự sửa', li: ['Hòa hợp giống – số (danh từ, tính từ, mạo từ).', 'Thì và thức: indefinido/imperfecto; indicativo/subjuntivo.', 'ser/estar, por/para, giới từ của động từ (pensar en, depender de…).', 'Dấu: aguda/llana/esdrújula, qué/que, él/el, tú/tu.', 'Từ nối đa dạng, không lặp từ.', 'Ngữ vực phù hợp người nhận (tú/usted, mở đầu, kết thúc).'] },
      { h: 'Nhật ký và viết tự do', p: 'A2–B1: 5–10 câu/ngày về ngày của bạn. B2+: 1 đoạn ý kiến 150 từ về tin tức đọc trong ngày.' },
      { h: 'Mô phỏng thể loại', p: 'Mỗi tuần một thể loại: email thân mật, email trang trọng, thư khiếu nại, bài blog, bài báo ý kiến, báo cáo, tóm tắt, review.', ex: [['Me dirijo a usted para expresar mi malestar por…', 'Tôi viết thư này để bày tỏ sự không hài lòng về…', 'thư khiếu nại'], ['En el presente informe se analizan…', 'Báo cáo này phân tích…', 'báo cáo']] }
    ],
    levels: {
      A1: { goal: 'Viết bưu thiếp, tin nhắn ngắn; điền mẫu đơn với thông tin cá nhân.', act: ['Điền mẫu đơn (đăng ký khóa học, khách sạn).', 'Viết 5 câu/ngày về bản thân.', 'Viết tin nhắn hẹn gặp.'], mat: ['Bài tập viết giáo trình A1'], check: 'Viết email 40–60 từ giới thiệu bản thân, không lỗi hòa hợp cơ bản.' },
      A2: { goal: 'Viết ghi chú, tin nhắn ngắn đơn giản; thư cá nhân rất đơn giản (cảm ơn, xin lỗi).', act: ['Nhật ký 5–10 câu/ngày (quá khứ).', 'Viết email mời, cảm ơn, xin lỗi.', 'Tự sửa bằng checklist.'], mat: ['Đề mẫu viết DELE A2'], check: 'Viết email 70–80 từ kể một sự kiện trong quá khứ, dùng đúng thì ≥ 80%.' },
      B1: { goal: 'Viết văn bản đơn giản, mạch lạc về chủ đề quen thuộc; thư cá nhân mô tả kinh nghiệm và cảm nghĩ.', act: ['2 bài viết/tuần (email, bài blog, kể chuyện).', 'Nhận phản hồi từ người bản xứ/giáo viên; viết lại.', 'Học 20 từ nối cơ bản.'], mat: ['Đề mẫu viết DELE B1', 'Nền tảng chữa bài cộng đồng'], check: 'Viết bài 100–150 từ có mở – thân – kết, ≥ 5 từ nối, ít lỗi làm sai nghĩa.' },
      B2: { goal: 'Viết văn bản rõ, chi tiết về nhiều chủ đề; bài luận/báo cáo trình bày lập luận ủng hộ hoặc phản đối; thư nêu rõ ý nghĩa sự việc.', act: ['Viết bài ý kiến, thư khiếu nại, báo cáo ngắn.', 'Luyện các tarea viết DELE B2 có căn giờ.', 'Phân tích bài xã luận làm mẫu.'], mat: ['Đề mẫu DELE B2', 'Bài xã luận báo chí'], check: 'Viết bài nghị luận 150–180 từ trong 40 phút; tự chấm rubric ≥ 2/3 mọi tiêu chí.' },
      C1: { goal: 'Viết văn bản rõ ràng, cấu trúc tốt về chủ đề phức tạp, nhấn mạnh ý chính, mở rộng quan điểm; chọn văn phong phù hợp người đọc.', act: ['Viết tổng hợp từ nhiều nguồn (nghe + đọc → viết).', 'Viết bài học thuật/chuyên môn, báo cáo.', 'Chuyển đổi ngữ vực cùng một nội dung.'], mat: ['Đề mẫu DELE C1', 'Văn bản học thuật mẫu'], check: 'Viết bài 220–250 từ tổng hợp 2 nguồn, lập luận chặt, ngữ vực chính xác.' },
      C2: { goal: 'Viết văn bản trôi chảy, phong cách phù hợp; thư, báo cáo, bài viết phức tạp với cấu trúc logic giúp người đọc nắm ý; tóm tắt và phê bình tác phẩm.', act: ['Viết bài phê bình, tiểu luận, bài báo.', 'Viết lại văn bản theo phong cách khác (báo chí → hành chính → khẩu ngữ).', 'Biên tập văn bản của người khác.'], mat: ['Đề mẫu DELE C2', 'Sách hướng dẫn văn phong (Libro de estilo của các báo lớn)'], check: 'Viết các dạng bài của DELE C2 (tổng hợp từ nguồn nghe/đọc, viết lại theo ngữ vực khác, viết theo thể loại) đạt rubric ≥ 2,5/3 trung bình.' }
    }
  }
};
