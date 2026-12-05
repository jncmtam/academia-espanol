/* Chứng chỉ DELE & SIELE
   Trạng thái kiểm chứng (12/2026):
   - Thời lượng từng phần thi DELE A1–B2: theo tài liệu chính thức “DELE 2020” của Instituto Cervantes; C1 và C2: theo bảng đặc tả 2024 (✓).
   - Rà soát 12/2026: A1 nghe = 25 phút (tổng 1h55); C2 Prueba 3 chuẩn bị 30 phút; tên phần thi C1/C2 cập nhật theo định dạng 2024.
   - Tổng thời gian mỗi cấp ĐÃ GỒM thời gian chuẩn bị bài nói.
   - Số tarea/ítem: ✓ chỉ những dòng đã thấy trong Guía del examen / bảng đặc tả chính thức (A2 đọc & nói, B1 đọc, C1, C2 prueba 1); các dòng khác ⚠.
   - Cách tính điểm A1–C1 (2 nhóm, ≥ 60/100, ≥ 30/nhóm): nguồn thứ cấp nhất quán, chưa đọc được trang chính thức (⚠).
   - SIELE: theo siele.org (✓). */
ES.exams = {
  intro: 'Hai chứng chỉ tiếng Tây Ban Nha quốc tế chính thức: <b>DELE</b> (Diplomas de Español como Lengua Extranjera — Instituto Cervantes cấp thay mặt Bộ Giáo dục Tây Ban Nha) và <b>SIELE</b> (Servicio Internacional de Evaluación de la Lengua Española — Instituto Cervantes, UNAM, Universidad de Salamanca, Universidad de Buenos Aires). Trang này tóm tắt cấu trúc, cách chấm, chiến thuật, lỗi mất điểm, bài mẫu và rubric tự đánh giá.',
  verifyNote: 'Thời lượng các phần thi DELE được đối chiếu với tài liệu chính thức của Instituto Cervantes: “DELE 2020” cho A1–B2, bảng đặc tả 2024 cho C1 và C2 (✓). Tổng thời gian mỗi cấp đã gồm thời gian chuẩn bị bài nói. Số tarea/câu hỏi chỉ được đánh dấu ✓ khi đã thấy trong <i>Guía del examen</i> hoặc bảng đặc tả chính thức; các dòng ⚠ cần đối chiếu lại. Instituto Cervantes đã đổi định dạng một số cấp từ 2024 (phần viết và nói của C1 và C2 nay mang tên <i>Expresión, <b>mediación</b> e interacción</i>; C2 Prueba 1 mới từ kỳ thi tháng 5/2024) và (tháng 12/2026) đang xây dựng lại trang web thi cử — trang cũ <i>examenes.cervantes.es</i> chuyển hướng sang <i>cervantes.org</i>. <b>Trước khi đăng ký, luôn tải Guía del examen mới nhất của cấp bạn thi.</b> Thông tin SIELE lấy từ siele.org.',
  dele: {
    scoring: [
      'Kết quả: <b>APTO</b> (đạt) hoặc <b>NO APTO</b> (không đạt) — không có điểm “trượt một phần”.',
      'Cấp A1–C1 (nguồn thứ cấp nhất quán, ⚠ đối chiếu Guía): 4 phần thi, mỗi phần 25 điểm, chia thành 2 nhóm — <b>Nhóm 1</b>: Đọc hiểu + Viết; <b>Nhóm 2</b>: Nghe hiểu + Nói.',
      'Để đạt: tổng ≥ <b>60/100</b> và mỗi nhóm ≥ <b>30/50</b>. Trong cùng nhóm, phần mạnh có thể bù phần yếu — nhưng không bù được giữa hai nhóm.',
      'Hệ quả chiến thuật: đừng bỏ mặc kỹ năng yếu nhất; hãy đảm bảo mỗi cặp kỹ năng đều vững.'
    ],
    commonErrors: [
      'Không đọc kỹ yêu cầu tarea: thiếu một trong các ý bắt buộc (mỗi ý thiếu là mất điểm “Adecuación/Cumplimiento”).',
      'Viết thiếu hoặc thừa số từ quy định.',
      'Sai ngữ vực: dùng <i>tú</i> trong thư trang trọng, khẩu ngữ trong văn bản nghị luận.',
      'Học thuộc bài mẫu rồi “ghép” vào đề — giám khảo nhận ra ngay và chấm thấp tiêu chí phù hợp.',
      'Bài nói im lặng lâu: thiếu chiến lược câu giờ (<i>Bueno, a ver…; Es una buena pregunta…</i>).',
      'Không quản lý thời gian ở phần đọc: dừng quá lâu ở một câu khó.',
      'Chuyển đáp án sang phiếu trả lời quá muộn hoặc sai hàng.',
      'Bỏ trống câu trắc nghiệm — không bị trừ điểm khi sai, nên luôn chọn một đáp án.'
    ],
    rubricIntro: 'Rubric tự đánh giá dưới đây được xây dựng dựa trên các tiêu chí phân tích mà DELE sử dụng (phù hợp, mạch lạc, lưu loát, chính xác, phạm vi). Đây là công cụ <b>tự học</b> để phát hiện điểm yếu, <b>không phải</b> thang chấm chính thức. Chấm mỗi tiêu chí 0–3 so với yêu cầu <b>của cấp bạn đang luyện</b>; kết quả được lưu vào Tiến độ.',
    rubric: {
      writing: [
        ['Cumplimiento / Adecuación', 'Hoàn thành nhiệm vụ, đúng thể loại và ngữ vực', ['Thiếu nhiều ý bắt buộc hoặc lạc đề', 'Thiếu 1–2 ý; ngữ vực không ổn định', 'Đủ các ý; ngữ vực phù hợp, đôi chỗ lệch', 'Đủ, rõ mọi ý; ngữ vực và thể loại chính xác']],
        ['Coherencia y cohesión', 'Bố cục, đoạn văn, từ nối, đại từ', ['Ý rời rạc, khó theo dõi', 'Có bố cục nhưng từ nối nghèo, lặp', 'Mạch lạc, từ nối đa dạng vừa đủ', 'Rất mạch lạc, chuyển ý mượt, từ nối phong phú']],
        ['Corrección', 'Ngữ pháp, chính tả, dấu', ['Lỗi nhiều, cản trở hiểu', 'Lỗi thường xuyên ở cấu trúc cơ bản', 'Lỗi ít, chủ yếu ở cấu trúc phức tạp', 'Hầu như không lỗi; lỗi nhỏ không hệ thống']],
        ['Alcance', 'Độ phong phú của từ vựng và cấu trúc', ['Rất hạn chế, lặp từ', 'Đủ cho nhiệm vụ nhưng đơn điệu', 'Đa dạng, có cấu trúc phức', 'Phong phú, chính xác, có sắc thái']]
      ],
      speaking: [
        ['Coherencia', 'Cấu trúc bài nói, liên kết ý', ['Rời rạc', 'Có trình tự đơn giản', 'Mạch lạc, có mở – thân – kết', 'Rất mạch lạc, chuyển ý tự nhiên']],
        ['Fluidez', 'Tốc độ, ngắt nghỉ, khả năng duy trì', ['Ngắt quãng liên tục', 'Ngập ngừng nhiều nhưng duy trì được', 'Khá trôi chảy, ngập ngừng khi tìm từ khó', 'Trôi chảy, tự nhiên']],
        ['Corrección', 'Ngữ pháp, phát âm, ngữ điệu', ['Lỗi cản trở hiểu', 'Lỗi thường xuyên nhưng hiểu được', 'Ít lỗi, phát âm rõ', 'Chính xác, phát âm và ngữ điệu tự nhiên']],
        ['Alcance', 'Vốn từ, cấu trúc, chiến lược', ['Rất hạn chế', 'Đủ cho chủ đề quen thuộc', 'Đa dạng, có diễn đạt lại khi cần', 'Phong phú, linh hoạt, có thành ngữ phù hợp']],
        ['Interacción', 'Phản hồi giám khảo, hỏi lại, tranh luận', ['Không phản hồi được', 'Phản hồi ngắn, cần giúp đỡ', 'Phản hồi phù hợp, có triển khai', 'Chủ động, dẫn dắt, phản biện tốt']]
      ]
    },
    levels: {
      A1: {
        total: '1 giờ 55 phút (đã gồm 10 phút chuẩn bị bài nói)', who: 'Người mới bắt đầu muốn chứng nhận khả năng giao tiếp cơ bản; nhiều người bỏ qua và thi thẳng A2/B1.',
        parts: [
          ['Comprensión de lectura', '45 phút', 'Đọc văn bản ngắn thực tế (tin nhắn, thông báo, quảng cáo) — trắc nghiệm, nối', false],
          ['Comprensión auditiva', '25 phút', 'Nghe hội thoại, thông báo ngắn, chậm — trắc nghiệm, nối', false],
          ['Expresión e interacción escritas', '25 phút', 'Điền mẫu đơn; viết tin nhắn/bưu thiếp ngắn', false],
          ['Expresión e interacción orales', '10 phút (+ 10 phút chuẩn bị)', 'Giới thiệu bản thân, nói về chủ đề quen thuộc, hội thoại đơn giản với giám khảo', false]
        ],
        time: ['Đọc: chia đều thời gian cho các tarea, để lại 5 phút chuyển đáp án.', 'Viết: 5 phút lên ý, 15 phút viết, 5 phút kiểm tra hòa hợp và chính tả.', 'Nói: dùng thời gian chuẩn bị để ghi từ khóa, không viết cả câu.'],
        strategy: [['Đọc & nghe', ['Đọc câu hỏi trước khi đọc/nghe văn bản.', 'Chú ý số, giờ, giá, địa điểm — thông tin hay được hỏi.', 'Không hiểu một từ không có nghĩa là không trả lời được câu hỏi.']], ['Viết', ['Học thuộc mẫu điền đơn (nombre, apellidos, nacionalidad, dirección…).', 'Câu ngắn, đúng còn hơn câu dài, sai.']], ['Nói', ['Chuẩn bị sẵn phần giới thiệu bản thân 1 phút.', 'Nếu không hiểu: ¿Puede repetir, por favor? — không mất điểm.']]],
        errors: ['Quên mạo từ và hòa hợp giống (la casa blanco).', 'Nhầm ser/estar ở câu cơ bản (Soy cansado).', 'Không chia động từ (Yo tener).', 'Viết không có dấu (tambien, ingles).'],
        sample: { title: 'Viết — tin nhắn ngắn (đề tự soạn theo định dạng A1)', note: 'Đề luyện do hệ thống soạn để minh họa dạng bài; không phải đề thi thật.', task: 'Bạn mới chuyển đến Madrid. Viết tin nhắn (khoảng 30 từ) cho người bạn mới quen: chào hỏi, nói bạn sống ở đâu, bạn làm gì, và mời bạn ấy uống cà phê vào thứ Bảy.', model: '¡Hola, Marta! Ahora vivo en Madrid, en un piso cerca del Retiro. Estudio español en una academia. ¿Quieres tomar un café el sábado por la tarde? ¡Un beso! Lan', analysis: ['Đủ 4 ý yêu cầu: chào, nơi sống, việc làm, lời mời.', 'Câu ngắn, đúng; dùng hiện tại đơn chính xác.', 'Ngữ vực thân mật phù hợp (tú, ¡Un beso!).', 'Khoảng 35 từ — trong giới hạn hợp lý.'] }
      },
      A2: {
        total: '2 giờ 49 phút (đã gồm 12 phút chuẩn bị bài nói)', who: 'Người học đã có nền tảng, giao tiếp được trong tình huống hằng ngày; phù hợp hồ sơ một số thủ tục cư trú, quốc tịch Tây Ban Nha (kiểm tra yêu cầu hiện hành).',
        parts: [
          ['Comprensión de lectura', '60 phút', '4 tarea, 25 câu: văn bản thực tế ngắn (email, thông báo, quảng cáo, bài báo ngắn)', true],
          ['Comprensión auditiva', '40 phút', 'Thông báo, hội thoại, tin nhắn thoại — trắc nghiệm, nối', false],
          ['Expresión e interacción escritas', '45 phút', '2 tarea: viết email/thư ngắn và một văn bản ngắn (kể, mô tả)', false],
          ['Expresión e interacción orales', '12 phút (+ 12 phút chuẩn bị)', '3 tarea: trình bày một chủ đề, mô tả một bức tranh, hội thoại', true]
        ],
        time: ['Đọc: ~15 phút/tarea; đánh dấu câu khó và quay lại sau.', 'Viết: chia đôi thời gian cho hai tarea; 5 phút cuối kiểm tra thì quá khứ.', 'Nói: chuẩn bị kỹ phần trình bày (tarea 1) trong thời gian chuẩn bị.'],
        strategy: [['Đọc', ['Tìm từ đồng nghĩa giữa câu hỏi và văn bản.', 'Cẩn thận với các từ phủ định và giới hạn (solo, nunca, todavía no).']], ['Nghe', ['Đọc phương án trước, đoán tình huống.', 'Lần nghe 1: ý chính; lần 2: kiểm tra chi tiết.']], ['Viết', ['Dùng đủ các thì quá khứ cơ bản (perfecto, indefinido) đúng ngữ cảnh.', 'Có mở đầu và kết thúc thư (Querido/a…, Un abrazo).']], ['Nói', ['Mô tả tranh theo trình tự: tổng quan → người → hành động → suy đoán.', 'Dùng hay, está/están + gerundio, parece que.']]],
        errors: ['Lẫn lộn perfecto/indefinido (Ayer he ido).', 'Sai đại từ với gustar (Yo gusto el café).', 'Thiếu giới từ “a” trước tân ngữ chỉ người (Visité mi abuela).', 'Thiếu dấu ở động từ quá khứ (hablo/habló).'],
        sample: { title: 'Viết — email kể chuyện (đề tự soạn theo định dạng A2)', note: 'Đề luyện do hệ thống soạn; số từ tham khảo 60–80.', task: 'Bạn vừa đi du lịch cuối tuần. Viết email cho bạn: đi đâu, với ai, đã làm gì, điều bạn thích nhất và lời mời lần sau đi cùng.', model: '¡Hola, Pablo!\n¿Qué tal? El fin de semana pasado fui a Toledo con mi hermana. El sábado visitamos la catedral y comimos en un restaurante muy bonito. Lo que más me gustó fue pasear por las calles antiguas por la noche. ¡Es una ciudad preciosa! La próxima vez tienes que venir con nosotras.\nUn abrazo,\nLan', analysis: ['Đủ 5 ý: đi đâu, với ai, làm gì, thích nhất, lời mời.', 'Indefinido dùng đúng cho sự kiện đã kết thúc (fui, visitamos, comimos).', 'Có cấu trúc “Lo que más me gustó…” — tăng điểm Alcance.', 'Ngữ vực thân mật nhất quán.'] }
      },
      B1: {
        total: '3 giờ 20 phút (đã gồm 15 phút chuẩn bị bài nói)', who: 'Người dùng độc lập: xử lý hầu hết tình huống du lịch, công việc đơn giản; yêu cầu phổ biến của nhiều chương trình học và việc làm.',
        parts: [
          ['Comprensión de lectura', '70 phút', '5 tarea, 30 câu: văn bản đa dạng (thư, bài báo, quảng cáo, đoạn văn học đơn giản)', true],
          ['Comprensión auditiva', '40 phút', 'Hội thoại, thông báo, phỏng vấn, tin radio — trắc nghiệm, nối', false],
          ['Expresión e interacción escritas', '60 phút', '2 tarea: thư/email phản hồi (khoảng 100–120 từ) và văn bản kể/mô tả/ý kiến (khoảng 130–150 từ)', false],
          ['Expresión e interacción orales', '15 phút (+ 15 phút chuẩn bị)', 'Trình bày chủ đề, hội thoại với giám khảo về chủ đề đó, mô tả tranh, đóng vai tình huống', false]
        ],
        time: ['Đọc: ~14 phút/tarea; tarea có văn bản dài làm cuối nếu bạn đọc chậm.', 'Viết: 30 phút/tarea (5 lên dàn ý, 20 viết, 5 sửa).', 'Nói: thời gian chuẩn bị dành chủ yếu cho phần trình bày.'],
        strategy: [['Đọc', ['Với tarea điền câu/đoạn vào chỗ trống: chú ý từ nối và đại từ ở đầu/cuối đoạn.', 'Loại trừ phương án chứa thông tin không có trong văn bản.']], ['Nghe', ['Ghi chú bằng từ khóa trong lần nghe đầu.', 'Đáp án đúng thường được diễn đạt lại, không lặp nguyên văn.']], ['Viết', ['Mỗi đoạn một ý; dùng ít nhất 5 từ nối (además, sin embargo, por eso…).', 'Chèn 1–2 câu subjuntivo đơn giản (Espero que…, Cuando llegues…).']], ['Nói', ['Bài trình bày: mở – 2–3 ý chính – ví dụ cá nhân – kết.', 'Đóng vai: hỏi lại, đề nghị, đồng ý/từ chối có lý do.']]],
        errors: ['Indefinido/imperfecto: “Cuando fui niño…”.', 'Thiếu subjuntivo sau querer que, es importante que.', 'Giới từ của động từ (pensar de → pensar en).', 'Từ nối nghèo nàn: chỉ y, pero, porque.'],
        sample: { title: 'Viết — bài blog kể kinh nghiệm (đề tự soạn theo định dạng B1)', note: 'Đề luyện do hệ thống soạn; khoảng 130–150 từ.', task: 'Một blog về học ngoại ngữ mời độc giả kể về trải nghiệm đáng nhớ khi dùng tiếng nước ngoài: chuyện gì xảy ra, bạn cảm thấy thế nào, bạn học được gì, lời khuyên cho người khác.', model: 'Hace dos años viajé sola a Ciudad de México. El primer día me perdí en el metro y tuve que pedir ayuda. Estaba muy nerviosa porque no entendía bien a la gente: hablaban muy rápido y usaban palabras que yo no conocía, como «ahorita» o «camión». Sin embargo, una señora muy amable me acompañó hasta mi hotel. Mientras caminábamos, me contó muchas cosas sobre su barrio.\nAquella experiencia me enseñó que no hace falta hablar perfectamente para comunicarse. Lo importante es no tener miedo y pedir que te repitan las cosas. Por eso, mi consejo es que practiquéis con nativos desde el principio, aunque cometáis errores.', analysis: ['Indefinido cho chuỗi sự kiện (viajé, me perdí, me acompañó), imperfecto cho bối cảnh/cảm xúc (estaba, hablaban, caminábamos).', 'Subjuntivo đúng: pedir que te repitan; mi consejo es que practiquéis; aunque cometáis.', 'Từ nối: sin embargo, mientras, por eso.', 'Cấu trúc “Lo importante es…”, “no hace falta…” tự nhiên.', 'Lưu ý: dùng vosotros (practiquéis) → nhất quán với chuẩn Tây Ban Nha.'] }
      },
      B2: {
        total: '3 giờ 50 phút (đã gồm 20 phút chuẩn bị bài nói)', who: 'Người dùng độc lập vững: làm việc, học đại học bằng tiếng Tây Ban Nha; mức được nhiều trường đại học Tây Ban Nha yêu cầu (kiểm tra yêu cầu từng trường).',
        parts: [
          ['Comprensión de lectura', '70 phút', 'Văn bản dài: bài báo, văn bản chuyên đề, văn học; điền đoạn, chọn từ', false],
          ['Comprensión auditiva', '40 phút', 'Hội thoại, phỏng vấn, bài giảng ngắn, tin tức', false],
          ['Expresión e interacción escritas', '80 phút', '2 tarea: thư/bài viết dựa trên nội dung nghe; văn bản nghị luận/báo cáo/review (khoảng 150–180 từ mỗi bài)', false],
          ['Expresión e interacción orales', '20 phút (+ 20 phút chuẩn bị)', 'Đánh giá các đề xuất về một vấn đề, mô tả tình huống trong tranh, hội thoại về dữ liệu/khảo sát', false]
        ],
        time: ['Đọc: không quá 18 phút/tarea; làm tarea điền đoạn khi đầu óc còn tỉnh.', 'Viết: tarea 1 (dựa trên audio) cần ghi chú kỹ khi nghe; 40 phút/tarea.', 'Nói: chuẩn bị kỹ tarea 1 (đánh giá đề xuất) — đây là phần dài nhất.'],
        strategy: [['Đọc', ['Tarea điền đoạn: đọc đoạn trước và sau chỗ trống, tìm tham chiếu (este, dicho, sin embargo).', 'Tarea từ vựng/ngữ pháp: chú ý giới từ đi kèm và thức của động từ.']], ['Nghe', ['Ghi chú theo người nói (A dice…, B opina…).', 'Nhận diện thái độ: ironía, duda, acuerdo.']], ['Viết', ['Nghị luận: tesis → 2–3 argumentos → concesión → conclusión.', 'Dùng cấu trúc nhượng bộ (Si bien…, Aunque…) và giả định (Si se aplicara…).']], ['Nói', ['Đánh giá đề xuất: ưu điểm, nhược điểm, đề xuất của riêng bạn.', 'Tranh luận lịch sự: Entiendo su punto de vista, pero…']]],
        errors: ['Subjuntivo sau cấu trúc đánh giá (Es lógico que + subj.).', 'Câu điều kiện loại 2–3 sai thì.', 'Từ vựng chung chung (cosa, hacer, bueno) thay vì từ chính xác.', 'Bài viết thiếu đoạn kết luận hoặc thiếu ý từ audio (tarea 1).'],
        sample: { title: 'Viết — bài ý kiến (đề tự soạn theo định dạng B2)', note: 'Đề luyện do hệ thống soạn; khoảng 150–180 từ.', task: 'Một tờ báo địa phương mở diễn đàn: “Thành phố có nên cấm xe ô tô ở trung tâm không?”. Viết bài ý kiến: nêu quan điểm, ít nhất hai lập luận, thừa nhận một phản đề và đưa ra đề xuất.', model: 'En los últimos años, el debate sobre si se debería prohibir el coche en el centro de las ciudades ha ganado fuerza. Desde mi punto de vista, se trata de una medida necesaria, siempre que vaya acompañada de alternativas reales.\nEn primer lugar, reducir el tráfico mejoraría notablemente la calidad del aire, lo que repercutiría en la salud de todos. Además, un centro peatonal favorece el comercio local y la vida en la calle.\nEs cierto que muchos vecinos dependen del coche para trabajar y que una prohibición repentina podría perjudicarlos. Sin embargo, este problema se resolvería si el ayuntamiento ampliara la red de transporte público y creara aparcamientos disuasorios en las afueras.\nEn definitiva, considero que el cambio no solo es posible, sino imprescindible, aunque debe planificarse con cuidado.', analysis: ['Cấu trúc nghị luận rõ: luận đề → 2 lập luận → nhượng bộ → giải pháp → kết luận.', 'Subjuntivo đa dạng: siempre que vaya; si… ampliara y creara (điều kiện loại 2).', 'Từ vựng chính xác: repercutir en, aparcamientos disuasorios, imprescindible.', 'Từ nối đa dạng: en primer lugar, además, es cierto que, sin embargo, en definitiva.', 'Khoảng 170 từ.'] }
      },
      C1: {
        total: '4 giờ 20 phút (đã gồm 20 phút chuẩn bị bài nói)', who: 'Người dùng thành thạo: học sau đại học, làm việc chuyên môn bằng tiếng Tây Ban Nha.',
        parts: [
          ['Comprensión de lectura y uso de la lengua', '90 phút', '5 tarea, 40 câu: văn bản học thuật, báo chí, văn học; từ vựng – ngữ pháp trong ngữ cảnh', true],
          ['Comprensión auditiva y uso de la lengua', '50 phút', '4 tarea, 30 câu: hội thảo, phỏng vấn, tranh luận, đoạn hội thoại', true],
          ['Expresión, mediación e interacción escritas', '80 phút', 'Tên gọi từ kỳ thi 4/2024 (trước đó: “Destrezas integradas: comprensión auditiva y expresión e interacción escritas”). 2 tarea; theo Guía 2024 có <b>mediación</b> (chuyển tải thông tin từ nguồn cho người đọc cụ thể)', true],
          ['Expresión, mediación e interacción orales', '20 phút (+ 20 phút chuẩn bị)', 'Tên gọi từ kỳ thi 4/2024 (trước đó: “Destrezas integradas: comprensión de lectura y expresión e interacción orales”). 3 tarea: trình bày (exposición), phỏng vấn (entrevista), thương lượng (negociación)', true]
        ],
        scoreNote: 'Định dạng C1 thay đổi năm 2024 (thêm mediación). Tài liệu luyện thi xuất bản trước 2024 có thể không còn đúng — dùng Guía del examen C1 2024 và mô hình đề mới nhất.',
        time: ['Đọc & dùng ngôn ngữ: 18 phút/tarea; tarea ngữ pháp – từ vựng làm nhanh trước, dồn thời gian cho văn bản dài.', 'Viết tích hợp: nghe 2 lần, ghi chú có cấu trúc (ý chính – số liệu – quan điểm); 35–40 phút cho mỗi tarea.', 'Nói: trong 20 phút chuẩn bị, lập sơ đồ ý cho phần trình bày, không viết câu hoàn chỉnh.'],
        strategy: [['Đọc & dùng ngôn ngữ', ['Đọc tiêu đề, đoạn đầu và câu đầu mỗi đoạn để nắm khung lập luận.', 'Tarea chọn từ: kiểm tra collocation (desempeñar un papel, plantear una cuestión) và giới từ.']], ['Nghe', ['Nhận diện chức năng phát ngôn: matizar, objetar, ejemplificar, concluir.', 'Cảnh giác với phương án “đúng một nửa”.']], ['Viết (mediación)', ['Xác định người đọc và mục đích: tóm tắt cho ai, để làm gì?', 'Diễn đạt lại bằng lời của mình; không chép nguyên câu từ nguồn.', 'Giữ ngữ vực nhất quán (thường trang trọng).']], ['Nói', ['Exposición: mở – cấu trúc 3 phần – kết; dùng dấu hiệu chuyển ý.', 'Negociación: nêu lập trường, lắng nghe, nhượng bộ có điều kiện, đi tới thỏa thuận.']]],
        errors: ['Tóm tắt (mediación) chép nguyên văn nguồn thay vì diễn đạt lại.', 'Ngữ vực dao động giữa trang trọng và thân mật.', 'Lạm dụng thành ngữ không phù hợp ngữ cảnh.', 'Bài nói thiếu cấu trúc, lan man khi thương lượng.'],
        sample: { title: 'Mediación — tóm tắt cho người đọc cụ thể (đề tự soạn theo hướng mediación)', note: 'Đề luyện do hệ thống soạn để luyện kỹ năng mediación; định dạng chính thức xem Guía del examen C1 2024.', task: 'Bạn nghe một hội thảo về làm việc từ xa với các ý: tăng năng suất ở một số ngành; nguy cơ cô lập xã hội; ranh giới mờ giữa công việc và đời sống; cần quy định về “quyền ngắt kết nối”. Viết email (khoảng 200 từ) cho giám đốc nhân sự công ty bạn, tóm tắt các ý chính và đề xuất một chính sách.', model: 'Estimada Sra. Ruiz:\nLe escribo para resumirle las principales conclusiones de la conferencia sobre teletrabajo a la que asistí la semana pasada, ya que podrían ser útiles para la política que estamos elaborando.\nSegún los ponentes, el trabajo a distancia ha permitido aumentar la productividad en determinados sectores, especialmente en aquellos que requieren tareas de concentración. No obstante, también advirtieron de dos riesgos: por un lado, el aislamiento social de los empleados; por otro, la difuminación de los límites entre la vida laboral y la personal.\nPor ello, se insistió en la necesidad de regular el llamado «derecho a la desconexión digital».\nTeniendo en cuenta lo anterior, me permito proponer un modelo híbrido de tres días de teletrabajo, con una franja horaria fuera de la cual no se envíen comunicaciones, así como encuentros presenciales mensuales para reforzar la cohesión del equipo.\nQuedo a su disposición para ampliar cualquier información.\nUn cordial saludo,\nMinh Nguyen', analysis: ['Đúng người nhận và mục đích: trang trọng (usted, Estimada…, Quedo a su disposición).', 'Diễn đạt lại ý nguồn bằng từ vựng chính xác (difuminación de los límites, advertir de).', 'Cấu trúc tổ chức: por un lado / por otro; no obstante; por ello; teniendo en cuenta lo anterior.', 'Có đề xuất cụ thể và khả thi — vượt mức “tóm tắt” thuần túy.'] }
      },
      C2: {
        total: '5 giờ 05 phút (đã gồm 30 phút chuẩn bị bài nói)', who: 'Mức thành thạo cao nhất: dùng tiếng Tây Ban Nha chính xác, linh hoạt, tinh tế trong mọi bối cảnh; phù hợp giảng dạy, biên – phiên dịch, nghiên cứu.',
        parts: [
          ['Prueba 1: Uso de la lengua, comprensión de lectura y auditiva', '105 phút', 'Từ kỳ thi 5/2024: 7 tarea, 52 câu — phần đọc 3 tarea/26 câu/60 phút; phần nghe 4 tarea/26 câu/45 phút; audio gồm nhiều biến thể địa lý, nghe hai lần', true],
          ['Prueba 2: Expresión, mediación e interacción escritas', '150 phút', 'Viết dựa trên nguồn nghe và đọc (tổng hợp, chuyển tải sang mục đích/ngữ vực khác, viết theo thể loại). Tên gọi từ kỳ thi 5/2024; trước đó là “Destrezas integradas: comprensión auditiva y de lectura y expresión e interacción escritas”. Chi tiết từng tarea: xem Guía del examen C2 2024', true],
          ['Prueba 3: Expresión, mediación e interacción orales', '20 phút (+ 30 phút chuẩn bị)', 'Trình bày dựa trên tài liệu, hội thoại và tranh luận với giám khảo. Tên gọi từ kỳ thi 5/2024; trước đó là “Destrezas integradas: comprensión de lectura y expresión e interacción orales”. Chi tiết từng tarea: xem Guía del examen C2 2024', true]
        ],
        scoreNote: 'C2 có 3 prueba nên cách nhóm và tính điểm khác A1–C1 — xem Guía del examen C2. Prueba 1 áp dụng mô hình mới từ kỳ thi tháng 5/2024.',
        time: ['Prueba 1: ~15 phút/tarea đọc; phần nghe theo nhịp audio — đọc trước câu hỏi trong khoảng nghỉ.', 'Prueba 2: phân bổ theo độ dài từng tarea; dành 15 phút cuối để soát lỗi.', 'Prueba 3: dùng 30 phút chuẩn bị để lập sơ đồ ý cho từng tarea (không viết cả bài); luyện nói 6–8 phút liên tục.'],
        strategy: [['Prueba 1', ['Nhận diện sắc thái từ vựng gần nghĩa, collocation hiếm, thành ngữ.', 'Nghe các giọng khác nhau — luyện trước với tài liệu từ ít nhất 4 vùng.']], ['Prueba 2', ['Chọn thông tin liên quan, không cố đưa hết mọi chi tiết.', 'Chuyển đổi ngữ vực chính xác (học thuật ↔ báo chí ↔ thư cá nhân).']], ['Prueba 3', ['Trình bày có luận điểm rõ, ví dụ, phản biện.', 'Thể hiện khả năng diễn đạt sắc thái, rào đón, mỉa mai nhẹ khi phù hợp.']]],
        errors: ['Từ vựng “gần đúng” thay vì chính xác ở mức C2.', 'Không nhận ra thái độ/ẩn ý của người nói.', 'Văn viết thiếu tính tự nhiên do lạm dụng cấu trúc phức tạp.', 'Thiếu nhất quán biến thể (trộn chuẩn Tây Ban Nha và Mỹ Latinh không chủ đích).'],
        sample: { title: 'Viết lại theo ngữ vực khác (đề tự soạn, luyện kỹ năng C2)', note: 'Đề luyện do hệ thống soạn; định dạng chính thức xem Guía del examen C2.', task: 'Viết lại đoạn tin nhắn thân mật sau thành thông báo chính thức của ban quản lý tòa nhà gửi cư dân: “¡Ojo, chicos! Mañana cortan el agua de 9 a 2 porque arreglan las tuberías. Llenad cubos y no os pongáis a poner lavadoras, ¿eh?”', model: 'Comunicado a los vecinos\nSe informa a todos los residentes de que mañana, de 9:00 a 14:00 horas, se interrumpirá el suministro de agua con motivo de las obras de reparación de las tuberías del edificio.\nSe recomienda hacer acopio de agua con antelación y evitar el uso de electrodomésticos que la requieran durante dicho periodo.\nRogamos disculpen las molestias.\nLa Administración', analysis: ['Chuyển từ thân mật (¡Ojo, chicos!; vosotros) sang trang trọng – vô nhân xưng (Se informa, Se recomienda).', 'Danh từ hóa: cortar el agua → la interrupción del suministro; arreglan → obras de reparación.', 'Từ vựng hành chính: suministro, hacer acopio, dicho periodo, disculpen las molestias.', 'Giữ nguyên toàn bộ thông tin: thời gian, lý do, hai lời khuyên.'] }
      }
    }
  },
  siele: {
    intro: 'SIELE là bài thi <b>trên máy tính, đa cấp</b>: một bài thi duy nhất cho kết quả từ A1 đến C1 (không có C2). Không có “trượt” — bạn luôn nhận điểm và cấp độ tương ứng cho từng phần. Có thể chọn ngày thi linh hoạt tại các trung tâm được công nhận. Kết quả có trong tối đa ba tuần.',
    parts: [
      ['Comprensión de lectura', '60 phút', '5', '38', '250', 'Tự động'],
      ['Comprensión auditiva', '55 phút', '6', '38', '250', 'Tự động'],
      ['Expresión e interacción escritas', '50 phút', '2', '—', '250', 'Chuyên gia SIELE'],
      ['Expresión e interacción orales', '15 phút', '5', '—', '250', 'Chuyên gia SIELE (ghi âm)']
    ],
    partsNote: 'Nguồn: siele.org (mục Exámenes). Tổng điểm SIELE Global = tổng bốn phần = 0–1000. Tổng thời gian khoảng 3 giờ (cộng thời gian các phần; trang chính thức không nêu một con số tổng). Phần nói được trả lời bằng cách ghi âm trên máy.',
    bands: [
      ['Comprensión de lectura', '33–65,99', '66–117,99', '118–177,99', '178–216,99', '217–250'],
      ['Comprensión auditiva', '33–65,99', '66–111,99', '112–163,99', '164–210,99', '211–250'],
      ['Expresión e interacción escritas', '34–68,99', '69–103,99', '104–166,99', '167–214,99', '215–250'],
      ['Expresión e interacción orales', '40–75,99', '76–124,99', '125–175,99', '176–214,99', '215–250']
    ],
    modes: [
      ['SIELE Global', 'Đọc + Nghe + Viết + Nói', '0–1000 (chứng chỉ SIELE)'],
      ['S1', 'Đọc + Nghe', '0–500 (báo cáo SIELE)'],
      ['S2', 'Đọc + Viết', '0–500'],
      ['S3', 'Nghe + Nói', '0–500'],
      ['S4', 'Nói', '0–250'],
      ['S5', 'Viết + Nói', '0–500']
    ],
    facts: [
      'Hiệu lực: siele.org nêu chứng chỉ có giá trị <b>5 năm</b>.',
      'Kết quả: tối đa <b>3 tuần</b>, xem trong khu vực cá nhân trên siele.org.',
      'Thi hoàn toàn trên máy tính, tại trung tâm được công nhận; chọn ngày giờ linh hoạt.',
      'Các hình thức S1–S5 cấp “báo cáo SIELE” (Informe) với cấp độ cho từng phần đã thi; chỉ SIELE Global cấp “chứng chỉ SIELE”. (Trang chính thức có chỗ ghi “bốn” hình thức độc lập nhưng biểu tượng liệt kê S1–S5 — đối chiếu khi đăng ký.)',
      'Có bài thi mẫu chính thức (examendemo.siele.org) để làm quen giao diện.'
    ],
    strategy: [
      ['Làm quen giao diện', ['Làm bài thi mẫu chính thức ít nhất 2 lần.', 'Luyện gõ tiếng Tây Ban Nha có dấu (á, é, ñ, ¿, ¡) trên bàn phím — tìm hiểu cách gõ trên máy thi trước ngày thi.']],
      ['Đọc & nghe', ['Bài thi đa cấp: câu hỏi khó dần — đừng hoảng khi gặp câu quá khó; dồn sức vào câu vừa sức.', 'Quản lý thời gian theo đồng hồ trên màn hình.']],
      ['Viết trên máy', ['Lập dàn ý nhanh trước khi gõ.', 'Dành 5 phút cuối kiểm tra dấu và hòa hợp — gõ máy dễ sót dấu.']],
      ['Nói (ghi âm)', ['Không có người đối thoại: luyện nói với đồng hồ và ghi âm ở nhà.', 'Nói liên tục đến hết thời gian; im lặng không được điểm.', 'Đeo tai nghe thử micro trước khi bắt đầu.']]
    ]
  },
  compare: [
    ['Đơn vị tổ chức', 'Instituto Cervantes (thay mặt Bộ Giáo dục Tây Ban Nha)', 'Instituto Cervantes, UNAM, Universidad de Salamanca, Universidad de Buenos Aires'],
    ['Cấp độ', 'Mỗi cấp một bài thi riêng (A1–C2); chọn cấp trước', 'Một bài thi đa cấp, kết quả A1–C1'],
    ['Kết quả', 'APTO / NO APTO', 'Điểm 0–1000 (Global) + cấp độ mỗi phần; không có “trượt”'],
    ['Hiệu lực', 'Thường được nêu là không thời hạn (⚠ đối chiếu trang chính thức)', '5 năm (theo siele.org)'],
    ['Hình thức', 'Thi tại trung tâm; bài nói trực tiếp với giám khảo', 'Hoàn toàn trên máy tính; bài nói ghi âm'],
    ['Lịch thi', 'Một số đợt cố định trong năm', 'Linh hoạt theo lịch trung tâm'],
    ['Thời gian có kết quả', 'Lâu hơn (thường vài tháng)', 'Tối đa 3 tuần'],
    ['Có cấp C2', 'Có', 'Không (tối đa C1)'],
    ['Biến thể ngôn ngữ', 'Chấp nhận mọi chuẩn; C2 có audio đa vùng', 'Thiết kế đa trung tâm: Tây Ban Nha và Mỹ Latinh']
  ],
  choose: [
    ['Cần chứng chỉ vĩnh viễn cho hồ sơ dài hạn', 'DELE', 'Không phải thi lại sau vài năm.'],
    ['Cần kết quả nhanh cho hồ sơ du học/việc làm sắp đến hạn', 'SIELE', 'Lịch linh hoạt, kết quả trong 3 tuần.'],
    ['Muốn chứng nhận C2', 'DELE C2', 'SIELE không có C2.'],
    ['Chưa chắc trình độ của mình', 'SIELE', 'Đa cấp, không trượt; biết ngay điểm mạnh/yếu từng kỹ năng.'],
    ['Chỉ cần chứng nhận một hoặc hai kỹ năng', 'SIELE S1–S5', 'Thi riêng phần cần thiết.'],
    ['Thủ tục quốc tịch Tây Ban Nha', 'Thường yêu cầu DELE A2 trở lên', 'Kiểm tra quy định hiện hành của cơ quan có thẩm quyền.']
  ],
  vsReal: {
    p: ['Đề thi đo năng lực qua một số <b>dạng bài cố định</b>, trong điều kiện có giới hạn. Có thể luyện đến mức “giỏi làm bài” — nhận diện bẫy, quản lý thời gian, học khung bài viết — mà năng lực giao tiếp thật chưa tương xứng. Ngược lại, người dùng tiếng tốt vẫn có thể mất điểm vì không quen định dạng.', 'Hệ thống này coi chứng chỉ là <b>hệ quả</b> của năng lực thật: 70–80% thời gian dành cho tài liệu thật và bốn kỹ năng, 20–30% (tập trung 6–8 tuần trước kỳ thi) cho luyện định dạng đề.'],
    tb: [
      ['Nhận diện bẫy trắc nghiệm, loại trừ phương án', 'Hiểu ý người nói/viết khi không có phương án gợi ý'],
      ['Viết theo khung học thuộc, đúng số từ', 'Viết linh hoạt theo mục đích thật, độ dài tùy ngữ cảnh'],
      ['Bài nói có chuẩn bị 15–20 phút', 'Phản xạ tức thời, ngắt lời, đùa, xử lý hiểu lầm'],
      ['Nghe audio phát hai lần, chất lượng tốt', 'Nghe một lần, có tiếng ồn, nhiều người nói chồng lời'],
      ['Ngữ vực chuẩn, trung tính', 'Hiểu khẩu ngữ, tiếng lóng, giọng vùng']
    ],
    rule: 'Luyện đề để <b>quen định dạng</b>; luyện năng lực thật để <b>đạt điểm</b>. Mỗi bài thi mô phỏng nên kết thúc bằng việc ghi lỗi vào sổ và quay lại bài học tương ứng trong hệ thống.'
  },
  sources: [
    ['Instituto Cervantes — Exámenes DELE (trang mới)', 'https://cervantes.org/es/examenes/dele', 'lịch thi, đăng ký; trang thi cử đang được xây dựng lại (12/2026)'],
    ['Instituto Cervantes — Exámenes (trang cũ)', 'https://examenes.cervantes.es/', 'Guía del examen, modelos; hiện chuyển hướng sang cervantes.org'],
    ['SIELE — Exámenes', 'https://siele.org/en/examenes', 'cấu trúc, thang điểm, hình thức S1–S5'],
    ['SIELE — Examen de práctica', 'https://examendemo.siele.org/', 'bài thi mẫu chính thức'],
    ['Plan Curricular del Instituto Cervantes', 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/', 'nội dung chuẩn theo cấp A1–C2'],
    ['Consejo de Europa — CEFR (MCER)', 'https://www.coe.int/en/web/common-european-framework-reference-languages', 'khung tham chiếu cấp độ']
  ]
};

/* Lịch thi DELE — theo thông tin công bố trên cervantes.org (tra cứu 12/2026) */
ES.exams.dele.calendar = 'Theo trang chính thức (tra cứu đầu 12/2026): đăng ký kỳ thi DELE năm 2027 mở từ <b>18/11/2026</b>. Các đợt thi chung năm 2027 đã công bố gồm: <b>thứ Sáu 5/3</b> (A2), <b>thứ Sáu 2/4</b> (A1, A2, B1, B2, C1), <b>thứ Bảy 22/5</b> (A1–C2), <b>thứ Bảy 13/11</b> (A1–C2). Hạn đăng ký và các đợt khác (kể cả bản dành cho học sinh) — xem trang chính thức và trung tâm thi gần bạn.';
