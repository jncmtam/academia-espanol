/* Kinh nghiệm thực chiến — mỗi mẹo: ví dụ tiếng Tây Ban Nha + bản dịch (b.ex), giải thích (core), tình huống áp dụng (use) */
ES.moduleIntro.tips = 'Những điều sách giáo khoa ít nói: quy tắc ngầm, lỗi nhỏ làm bạn nghe “không bản xứ”, cách người bản xứ thực sự nói, subjuntivo trong đời thường, cách nhớ từ lâu dài và luyện phản xạ. Mỗi mẹo gồm <b>ví dụ tiếng Tây Ban Nha – bản dịch</b>, <b>giải thích</b> (vì sao) và <b>tình huống áp dụng</b> (dùng khi nào).';

ES._tip = (id, cat, t, vi, lv, sum, core, use, ex, extra) => Object.assign({ id, cat, t, vi, lv, sum, core, use, b: [{ h: 'Ví dụ', ex }] }, extra || {});

ES.tips.push(
/* ---------- Quy tắc ngầm ---------- */
ES._tip('tip-sin-yo', 'Quy tắc ngầm', 'Menos «yo», más verbo', 'Bỏ bớt đại từ chủ ngữ', ['A1', 'A2', 'B1'],
  'Người bản xứ hiếm khi nói “yo, tú, él” khi động từ đã cho biết ngôi.',
  'Đuôi động từ đã chứa ngôi (<i>hablo</i> = tôi nói). Thêm <i>yo</i> mỗi câu tạo cảm giác <b>nhấn mạnh hoặc đối lập</b> (“TÔI chứ không phải người khác”), nghe như đang cãi nhau. Chỉ dùng đại từ khi cần đối lập, làm rõ (él/ella/usted), hoặc trả lời câu hỏi “¿Quién…?”.',
  'Mọi hội thoại hằng ngày; bài nói DELE (dùng quá nhiều “yo” làm bài nói kém tự nhiên).',
  [['Vivo en Hanói y trabajo en un banco.', 'Tôi sống ở Hà Nội và làm ở ngân hàng.', 'tự nhiên'], ['Yo vivo en Hanói y yo trabajo en un banco.', '(nghe nặng nề, như đang nhấn mạnh)', 'tránh'], ['— ¿Quién quiere café? — Yo.', '— Ai muốn cà phê? — Tôi.', 'cần “yo” vì là thông tin mới'], ['Yo trabajo y tú no haces nada.', 'TÔI thì làm việc còn CẬU chẳng làm gì.', 'đối lập → cần đại từ']],
  { q: [['mc', 'Câu tự nhiên nhất:', ['Me llamo Lan y estudio Medicina.', 'Yo me llamo Lan y yo estudio Medicina.'], 0, ''], ['mc', 'Khi nào cần “yo”?', ['khi đối lập hoặc trả lời “¿quién?”', 'trong mọi câu'], 0, '']] }),

ES._tip('tip-articulo-general', 'Quy tắc ngầm', 'El café me gusta: el artículo de lo general', 'Dùng mạo từ khi nói về sự vật nói chung', ['A1', 'A2'],
  'Tiếng Việt “Tôi thích cà phê” — tiếng Tây cần mạo từ: Me gusta el café.',
  'Khi danh từ chỉ <b>cả một loại</b> (cà phê nói chung, âm nhạc nói chung) và làm chủ ngữ hoặc đi sau động từ cảm xúc (gustar, encantar, odiar, preferir), tiếng Tây Ban Nha dùng <b>mạo từ xác định</b>. Không có mạo từ khi nói về <b>một lượng không xác định</b>: <i>Bebo café</i> (tôi uống cà phê).',
  'Nói về sở thích, khái quát hóa trong bài luận (<i>La educación es…</i>).',
  [['Me encanta la música latina.', 'Tôi rất thích nhạc Latin.'], ['El tabaco es malo para la salud.', 'Thuốc lá có hại cho sức khỏe.'], ['Bebo café todas las mañanas.', 'Sáng nào tôi cũng uống cà phê.', 'lượng không xác định → không mạo từ'], ['Los perros son fieles.', 'Chó là loài trung thành.']],
  { err: [['Me gusta café.', 'Me gusta el café.', ''], ['Educación es importante.', 'La educación es importante.', '']], q: [['mc', 'Tôi thích phim Hàn:', ['Me gustan las películas coreanas.', 'Me gustan películas coreanas.'], 0, ''], ['mc', 'Tôi ăn cơm mỗi ngày:', ['Como arroz todos los días.', 'Como el arroz todos los días.'], 0, 'Lượng không xác định.']], rel: ['articulos', 'gustar'] }),

ES._tip('tip-cuerpo-articulo', 'Quy tắc ngầm', 'Me duele la cabeza, no «mi cabeza»', 'Bộ phận cơ thể và quần áo dùng mạo từ, không dùng sở hữu', ['A2', 'B1'],
  'Khi rõ “của ai” (qua đại từ phản thân hoặc gián tiếp), dùng el/la thay vì mi/tu.',
  'Tiếng Tây Ban Nha đánh dấu người sở hữu bằng <b>đại từ</b> (me, te, se, le) nên không cần lặp lại bằng tính từ sở hữu. <i>Me lavo las manos</i> đã rõ là tay của tôi. Dùng <i>mis manos</i> nghe như dịch từ tiếng Anh.',
  'Đi khám bệnh, mô tả sinh hoạt hằng ngày, kể tai nạn.',
  [['Me duele la cabeza.', 'Tôi đau đầu.'], ['Se puso el abrigo y salió.', 'Anh ấy mặc áo khoác rồi đi ra ngoài.'], ['Lávate las manos antes de comer.', 'Rửa tay trước khi ăn nhé.'], ['Me rompí la pierna esquiando.', 'Tôi bị gãy chân khi trượt tuyết.']],
  { err: [['Me duele mi cabeza.', 'Me duele la cabeza.', ''], ['Me lavo mis dientes.', 'Me lavo los dientes.', '']], q: [['mc', 'Tôi bị đau lưng:', ['Me duele la espalda.', 'Me duele mi espalda.'], 0, ''], ['in', 'Quítate ___ zapatos, por favor.', ['los'], '']], rel: ['reflexivos', 'gustar'] }),

ES._tip('tip-llevar-tiempo', 'Quy tắc ngầm', 'Llevo tres años aquí', 'Diễn đạt khoảng thời gian bằng “llevar” và “hace… que”', ['A2', 'B1', 'B2'],
  'Thay vì dịch “I have been… for…”, người bản xứ dùng llevar + thời gian (+ gerundio).',
  '<i>Llevar + thời gian + gerundio</i> và <i>Hace + thời gian + que + hiện tại</i> diễn tả hành động <b>bắt đầu trong quá khứ và vẫn tiếp diễn</b>. Câu “He estado aquí por tres años” đúng ngữ pháp nhưng nghe như dịch từ tiếng Anh; dùng “por” ở đây là lỗi phổ biến.',
  'Giới thiệu bản thân (học tiếng bao lâu, sống ở đâu bao lâu), phỏng vấn xin việc.',
  [['Llevo tres años estudiando español.', 'Tôi học tiếng Tây Ban Nha được ba năm rồi.'], ['Hace dos meses que vivo en Madrid.', 'Tôi sống ở Madrid được hai tháng.'], ['¿Cuánto tiempo llevas esperando?', 'Bạn đợi bao lâu rồi?'], ['Llevo una semana sin dormir bien.', 'Cả tuần nay tôi ngủ không ngon.', 'llevar + sin + infinitivo']],
  { err: [['Estudio español por tres años.', 'Llevo tres años estudiando español.', '“por” không diễn đạt “được… rồi”.']], q: [['in', '___ (llevar, yo) dos horas esperando el autobús.', ['Llevo'], ''], ['mc', 'Tôi sống ở đây năm năm rồi:', ['Hace cinco años que vivo aquí.', 'Vivo aquí por cinco años.'], 0, '']], rel: ['perifrasis'] }),

ES._tip('tip-presente-futuro', 'Quy tắc ngầm', '¿Te llamo luego?: el presente que mira al futuro', 'Dùng hiện tại cho kế hoạch và đề nghị', ['A2', 'B1'],
  'Kế hoạch chắc chắn và lời đề nghị tức thời dùng thì hiện tại, không cần “future”.',
  'Thì hiện tại trong tiếng Tây Ban Nha rất rộng: dùng cho <b>kế hoạch đã định</b> (<i>Mañana voy al médico</i>) và <b>lời đề nghị</b> (<i>¿Te ayudo?</i>). Thì tương lai đơn (<i>iré</i>) trong hội thoại thường mang sắc thái trang trọng, hứa hẹn hoặc <b>phỏng đoán</b> (<i>Serán las tres</i> = chắc khoảng 3 giờ).',
  'Hẹn gặp, đề nghị giúp đỡ, nói lịch trình.',
  [['¿Te ayudo con las maletas?', 'Để tôi giúp bạn với mấy cái va-li nhé?'], ['Mañana salgo a las ocho.', 'Mai tôi đi lúc tám giờ.'], ['¿Quedamos el viernes? — Vale, te llamo el jueves.', 'Hẹn thứ Sáu nhé? — Ừ, thứ Năm tớ gọi.'], ['¿Dónde estará Juan? — Estará en el atasco.', 'Juan đâu nhỉ? — Chắc đang kẹt xe.', 'futuro = phỏng đoán']],
  { q: [['mc', 'Đề nghị mở cửa sổ (tự nhiên):', ['¿Abro la ventana?', '¿Abriré la ventana?'], 0, ''], ['mc', '“Serán las diez” nghĩa là:', ['Chắc khoảng mười giờ.', 'Sẽ là mười giờ.'], 0, 'Futuro de probabilidad.']], rel: ['presente-indicativo', 'futuro-condicional'] }),

ES._tip('tip-es-que', 'Quy tắc ngầm', '«Es que…»: la excusa perfecta', '“Es que…” để giải thích, xin lỗi', ['A2', 'B1'],
  'Hai từ người bản xứ dùng hằng ngày để mở đầu lời giải thích, viện cớ, làm mềm lời từ chối.',
  '<i>Es que…</i> (“chả là…, tại vì…”) báo hiệu bạn sắp đưa ra lý do, làm câu từ chối hoặc xin lỗi bớt cộc. Tương tự: <i>Lo que pasa es que…</i> (chuyện là…).',
  'Đến muộn, từ chối lời mời, giải thích sự cố.',
  [['Perdona el retraso, es que había mucho tráfico.', 'Xin lỗi đến muộn, tại kẹt xe quá.'], ['— ¿Vienes al cine? — Es que tengo que estudiar.', '— Đi xem phim không? — Chả là tớ phải học.'], ['Lo que pasa es que no me han pagado todavía.', 'Chuyện là họ vẫn chưa trả lương cho tôi.']],
  { q: [['mc', 'Từ chối nhẹ nhàng:', ['Es que mañana trabajo temprano.', 'No. Trabajo.'], 0, '']], rel: ['th-cortesia'] }),

/* ---------- Lỗi nhỏ nghe không tự nhiên ---------- */
ES._tip('tip-calcos', 'Lỗi nhỏ nghe không tự nhiên', 'Calcos: lo que no se dice así', 'Những câu dịch từng chữ người bản xứ không nói', ['A2', 'B1', 'B2'],
  'Câu đúng ngữ pháp nhưng “Anh hóa” hoặc “Việt hóa” — dấu hiệu dễ nhận ra nhất của người nước ngoài.',
  'Mỗi ngôn ngữ có cách “đóng gói” ý riêng. Dịch nguyên khối từ tiếng Anh/tiếng Việt tạo ra câu hiểu được nhưng lạ tai. Cách sửa: học <b>cụm nguyên khối</b> từ nguồn bản xứ và ghi lại khi người khác sửa bạn.',
  'Nói và viết hằng ngày; tiêu chí “Alcance/Corrección” trong rubric.',
  [['Lo pasé muy bien.', 'Tôi đã rất vui. (không nói “Tuve un buen tiempo”)'], ['Tengo 25 años.', 'Tôi 25 tuổi. (không nói “Soy 25 años”)'], ['¿Qué tiempo hace?', 'Thời tiết thế nào? (không nói “¿Cómo es el tiempo?”)'], ['Tengo hambre / sed / frío / sueño.', 'Tôi đói / khát / lạnh / buồn ngủ.', 'tener, không phải estar/ser'], ['Me hace ilusión verte.', 'Tớ háo hức được gặp cậu.', 'cách nói rất Tây Ban Nha'], ['Aplicar a un trabajo → Solicitar un trabajo / postularse', 'Ứng tuyển một công việc', '“aplicar” là calco từ tiếng Anh “apply”']],
  { err: [['Tuve un buen tiempo.', 'Lo pasé bien.', ''], ['Soy 30 años.', 'Tengo 30 años.', ''], ['Estoy hambre.', 'Tengo hambre.', '']], q: [['mc', 'Tôi đã rất vui ở bữa tiệc:', ['Lo pasé genial en la fiesta.', 'Tuve un gran tiempo en la fiesta.'], 0, ''], ['in', '___ (tener) mucho frío.', ['Tengo'], '']], rel: ['haber-tener', 'v-colocaciones'] }),

ES._tip('tip-muy-ismo', 'Lỗi nhỏ nghe không tự nhiên', 'Riquísimo, buenísimo: más allá de «muy»', 'Đa dạng hóa “muy”: -ísimo, tính từ mạnh, cấu trúc cảm thán', ['A2', 'B1', 'B2'],
  'Lặp “muy bueno, muy bonito” khiến lời nói nghèo nàn. Người bản xứ dùng -ísimo, tính từ mạnh và câu cảm thán.',
  'Tiếng Tây Ban Nha có nhiều cách tăng cường: hậu tố <i>-ísimo</i>, tính từ vốn đã mạnh (<i>precioso, horrible, agotado</i>) — những từ này <b>không đi với muy</b> —, và cấu trúc <i>¡Qué + tính từ!</i>, <i>¡Qué + danh từ + tan/más + tính từ!</i>',
  'Khen món ăn, mô tả trải nghiệm, viết review; tăng điểm “Alcance” trong bài thi.',
  [['¡Esta paella está riquísima!', 'Món paella này ngon tuyệt!'], ['¡Qué ciudad más bonita!', 'Thành phố đẹp quá!'], ['Estoy agotado.', 'Tôi kiệt sức.', 'không nói “muy agotado”'], ['La película fue buenísima.', 'Bộ phim cực hay.'], ['Es un sitio precioso.', 'Đó là một nơi tuyệt đẹp.', 'không nói “muy precioso”']],
  { err: [['muy delicioso, muy precioso, muy fantástico', 'delicioso, precioso, fantástico (không cần muy)', 'Tính từ tuyệt đối không đi với muy.']], q: [['in', 'Dạng -ísimo của “rico”:', ['riquísimo'], 'c → qu.'], ['mc', 'Câu tự nhiên:', ['¡Qué casa más bonita!', '¡Qué muy bonita casa!'], 0, ''], ['mc', 'Không dùng “muy” với:', ['horrible', 'cansado'], 0, '']], rel: ['comparacion', 'adjetivos'] }),

ES._tip('tip-perdon', 'Lỗi nhỏ nghe không tự nhiên', 'Perdón, perdona, lo siento, disculpe', 'Xin lỗi đúng kiểu', ['A1', 'A2', 'B1'],
  'Bốn cách xin lỗi với chức năng khác nhau — dùng “lo siento” để xin đường đi là lỗi phổ biến.',
  '<i>Lo siento</i> = tôi lấy làm tiếc (đã gây hại, hoặc chia buồn). <i>Perdón / perdona / perdone</i> = xin lỗi (va chạm nhẹ, gọi ai đó, xin nhắc lại). <i>Disculpa / disculpe</i> = xin phép, làm phiền (lịch sự hơn). <i>Con permiso</i> = xin phép đi qua.',
  'Hỏi đường, chen qua đám đông, làm phiền người lạ, chia buồn.',
  [['Perdone, ¿sabe dónde está el metro?', 'Xin lỗi, ông có biết ga tàu điện ngầm ở đâu không?'], ['Con permiso.', 'Xin phép (cho tôi đi qua).'], ['Lo siento mucho, fue culpa mía.', 'Tôi rất xin lỗi, là lỗi của tôi.'], ['Siento mucho lo de tu abuelo.', 'Mình rất tiếc về chuyện ông của cậu.', 'chia buồn'], ['¿Perdón? No te he oído.', 'Gì cơ? Tớ không nghe thấy.']],
  { q: [['mc', 'Muốn đi qua người khác trên xe buýt:', ['Con permiso.', 'Lo siento.'], 0, ''], ['mc', 'Bạn làm vỡ cốc của chủ nhà:', ['¡Ay, lo siento muchísimo!', 'Con permiso.'], 0, '']], rel: ['th-cortesia'] }),

/* ---------- Người bản xứ thực sự nói thế nào ---------- */
ES._tip('tip-muletillas', 'Người bản xứ thực sự nói', 'Muletillas: pues, bueno, o sea, a ver', 'Từ đệm làm lời nói tự nhiên', ['A2', 'B1', 'B2'],
  'Các từ nhỏ giúp mở đầu, câu giờ, diễn đạt lại — thiếu chúng, lời nói nghe như đọc.',
  'Từ đệm (<i>marcadores conversacionales</i>) không mang nghĩa nội dung mà điều phối hội thoại. Dùng vừa phải giúp bạn có thời gian suy nghĩ mà không im lặng; lạm dụng thì nghe kém mạch lạc. Xem thêm [[th-conversacion]].',
  'Bắt đầu câu trả lời, suy nghĩ trong bài thi nói, diễn đạt lại.',
  [['Pues… no sé, la verdad.', 'Ừm… thật ra tôi không biết.'], ['Bueno, a ver, ¿por dónde empiezo?', 'Thôi được, để xem, bắt đầu từ đâu nhỉ?'], ['Es caro, o sea, no carísimo, pero caro.', 'Nó đắt, ý là không đắt lắm, nhưng vẫn đắt.'], ['Este… ¿cómo se llama…?', 'Ờ… cái đó gọi là gì nhỉ…?', 'Mexico, Argentina', 'MX'], ['Y nada, al final no fuimos.', 'Rồi thì, cuối cùng chúng tôi không đi.', '“y nada” để kết chuyện']],
  { q: [['mc', 'Để câu giờ suy nghĩ, tự nhiên nhất:', ['A ver…', 'Por consiguiente…'], 0, ''], ['mc', '“O sea” dùng để:', ['diễn đạt lại, giải thích', 'chào tạm biệt'], 0, '']], rel: ['th-conversacion', 'marcadores-discurso'] }),

ES._tip('tip-reducciones', 'Người bản xứ thực sự nói', 'Pa\', na\', to\': reducciones del habla', 'Những dạng rút gọn trong khẩu ngữ', ['B1', 'B2', 'C1'],
  'Người bản xứ nói nhanh rút gọn nhiều từ — biết để nghe hiểu, cẩn thận khi tự dùng.',
  'Khẩu ngữ rút gọn các từ thông dụng: <i>para → pa’</i>, <i>nada → na’</i>, <i>todo → to’</i>, <i>-ado → -ao</i> (Tây Ban Nha, Caribe), <i>está → ’tá</i> (Caribe), <i>pues → pos/ps</i> (Mexico). Đây là cách nói thân mật, không dùng trong văn viết hay bài thi.',
  'Nghe nhạc, phim, hội thoại đường phố; hiểu tin nhắn của bạn bè.',
  [['Voy pa\' casa.', 'Tôi về nhà đây.', 'pa’ = para'], ['No pasa na\'.', 'Không sao đâu.', 'na’ = nada', 'ES'], ['Estoy cansao.', 'Tôi mệt.', '', 'ES'], ['¿Pa\' qué?', 'Để làm gì?'], ['Pos sí, ¿no?', 'Thì đúng vậy, phải không?', 'pos = pues', 'MX']],
  { q: [['mc', '“Pa’ que lo sepas” nghĩa là:', ['Để cậu biết đấy', 'Bố biết điều đó'], 0, 'pa’ = para.'], ['mc', 'Trong bài thi viết DELE, “pa’”:', ['không nên dùng', 'được khuyến khích'], 0, '']], rel: ['f-bdg', 'v-coloquial'] }),

ES._tip('tip-reacciones', 'Người bản xứ thực sự nói', '¡Qué fuerte! ¡No me digas!: reaccionar', 'Phản ứng như người bản xứ', ['A2', 'B1', 'B2'],
  'Người nghe tích cực bằng các câu cảm thán ngắn — im lặng khiến người nói nghĩ bạn không hiểu hoặc không quan tâm.',
  'Hội thoại tiếng Tây Ban Nha giàu <b>phản hồi cảm xúc</b>: ngạc nhiên, đồng cảm, vui mừng. Học 10–15 câu phản ứng theo vùng bạn hướng tới giúp bạn hòa nhập ngay cả khi chưa nói dài được.',
  'Nghe bạn bè kể chuyện, nhận tin tốt/xấu, phỏng vấn.',
  [['¡No me digas!', 'Thật á! / Không thể nào!'], ['¡Qué fuerte!', 'Ghê thật! / Sốc thật!', '', 'ES'], ['¡Qué pena! / ¡Qué lástima!', 'Tiếc quá!'], ['¡Qué bien! ¡Me alegro mucho!', 'Hay quá! Mình mừng lắm!'], ['¡No manches! / ¿Neta?', 'Không thể nào! / Thật hả?', '', 'MX'], ['¡Qué bárbaro!', 'Ghê thật! (khen hoặc chê)', '', 'AR'], ['¡Uy, qué embarrada!', 'Ôi, chán thật!', '', 'CO']],
  { q: [['mc', 'Bạn bè báo tin vừa trúng tuyển:', ['¡Qué bien! ¡Enhorabuena!', '¡Qué pena!'], 0, ''], ['mc', '“¿Neta?” là cách nói của:', ['Mexico', 'Tây Ban Nha'], 0, '']], rel: ['th-conversacion'] }),

ES._tip('tip-venga-vale', 'Người bản xứ thực sự nói', 'Venga, vale, dale, órale', 'Những từ “đa năng” theo vùng', ['A2', 'B1', 'B2'],
  'Một từ, nhiều chức năng: đồng ý, thúc giục, tạm biệt — và mỗi nước có từ riêng.',
  '<i>Vale</i> (Tây Ban Nha) = OK. <i>Venga</i> (Tây Ban Nha) = thôi nào / đi nào / tạm biệt / được rồi. <i>Dale</i> (Argentina, Uruguay, Caribe) = OK, làm đi. <i>Órale / Sale</i> (Mexico) = được thôi, chốt. <i>Listo</i> (Colombia) = OK. Dùng từ của vùng bạn đang ở giúp bạn hòa nhập; dùng nhầm vùng nghe hơi lạ nhưng vẫn hiểu.',
  'Chốt kế hoạch, kết thúc cuộc gọi, thúc giục bạn bè.',
  [['— ¿Quedamos a las ocho? — Vale, venga, hasta luego.', '— Hẹn tám giờ nhé? — Ok, thế nhé, gặp sau.', '', 'ES'], ['¡Venga, que llegamos tarde!', 'Nhanh lên, mình trễ mất!', '', 'ES'], ['— ¿Vamos? — ¡Dale!', '— Đi không? — Đi!', '', 'AR'], ['— Nos vemos mañana. — Sale, nos vemos.', '— Mai gặp nhé. — Chốt, mai gặp.', '', 'MX'], ['Listo, hablamos más tarde.', 'Ok, lát nói chuyện sau.', '', 'CO']],
  { q: [['mc', 'Ở Buenos Aires, đồng ý nhanh:', ['Dale.', 'Vale.'], 0, ''], ['mc', '“¡Venga!” có thể nghĩa là:', ['thôi nào / đi nào / tạm biệt', 'chỉ “hãy đến”'], 0, '']], rel: ['v-coloquial'] }),

/* ---------- Cấu trúc tự nhiên ---------- */
ES._tip('tip-lo-adj', 'Cấu trúc tự nhiên', 'Lo bueno, lo malo, lo mejor', '“Lo + tính từ”: cái hay, cái dở, điều tốt nhất', ['B1', 'B2'],
  'Một cấu trúc ngắn gọn để nói “điều tốt là…”, “cái khó là…” — rất bản xứ.',
  '<i>Lo</i> + tính từ giống đực số ít biến tính từ thành khái niệm trừu tượng: <i>lo bueno</i> = điều tốt, <i>lo difícil</i> = cái khó. Kết hợp với <i>es que</i>: <i>Lo malo es que…</i> Đây là cách cấu trúc lập luận nhanh trong nói và viết.',
  'Nêu ưu – nhược điểm trong bài nói/viết DELE B1–B2; kể chuyện.',
  [['Lo bueno de vivir aquí es que todo está cerca.', 'Cái hay khi sống ở đây là mọi thứ đều gần.'], ['Lo malo es que el alquiler es carísimo.', 'Cái dở là tiền thuê nhà đắt kinh khủng.'], ['Lo mejor del viaje fue la comida.', 'Điều tuyệt nhất của chuyến đi là đồ ăn.'], ['Lo importante es participar.', 'Điều quan trọng là tham gia.']],
  { q: [['in', '___ difícil del español es el subjuntivo. (cái khó)', ['Lo'], ''], ['mc', 'Điều tệ nhất là…:', ['Lo peor es que…', 'El peor es que…'], 0, '']], rel: ['articulos'] }),

ES._tip('tip-soler-volver', 'Cấu trúc tự nhiên', 'Suelo, vuelvo a, acabo de', 'Ba perífrasis giúp câu gọn và tự nhiên', ['A2', 'B1'],
  '“Thường làm” = soler + inf; “làm lại” = volver a + inf; “vừa làm” = acabar de + inf.',
  'Thay vì thêm trạng từ (<i>normalmente, otra vez, hace un momento</i>), người bản xứ dùng các cụm động từ này — ngắn gọn và tự nhiên hơn. <i>Soler</i> chỉ dùng ở hiện tại và imperfecto.',
  'Mô tả thói quen, kể chuyện, báo tin vừa xảy ra.',
  [['Suelo cenar a las nueve.', 'Tôi thường ăn tối lúc chín giờ.'], ['De niño solía ir al pueblo en verano.', 'Hồi nhỏ mùa hè tôi thường về quê.'], ['¿Puedes volver a explicarlo?', 'Bạn giải thích lại được không?'], ['Acabo de llegar, dame cinco minutos.', 'Tôi vừa đến, cho tôi năm phút.']],
  { q: [['in', '___ (soler, yo) levantarme temprano.', ['Suelo'], ''], ['in', 'No lo ___ a hacer nunca. (volver)', ['vuelvo', 'volveré'], ''], ['mc', 'Tôi vừa ăn xong:', ['Acabo de comer.', 'Termino de comer ahora.'], 0, '']], rel: ['perifrasis'] }),

ES._tip('tip-dar-algo', 'Cấu trúc tự nhiên', 'Me da igual, me da miedo, me da pena', 'Cảm xúc với “dar”', ['A2', 'B1', 'B2'],
  'Nhiều cảm xúc diễn đạt bằng “me da + danh từ”, cấu trúc như gustar.',
  'Cấu trúc <i>(a mí) me da + cảm xúc</i> đặt người trải nghiệm ở vị trí gián tiếp, giống <i>gustar</i>. <i>Me da igual</i> (tôi không quan tâm), <i>me da miedo</i> (tôi sợ), <i>me da vergüenza</i> (tôi ngại), <i>me da pena</i> (tôi thấy tiếc/thương — ở Mexico, Colombia còn nghĩa “ngại”), <i>me da asco</i> (tôi thấy ghê), <i>me da rabia</i> (tôi bực).',
  'Bày tỏ cảm xúc tự nhiên trong hội thoại và bài nói.',
  [['Me da igual, elige tú.', 'Sao cũng được, cậu chọn đi.'], ['Me dan miedo las arañas.', 'Tôi sợ nhện.', 'chủ ngữ số nhiều → dan'], ['Me da vergüenza hablar en público.', 'Tôi ngại nói trước đám đông.'], ['Me da rabia que siempre llegue tarde.', 'Tôi bực vì anh ta luôn đến muộn.', '+ que + subjuntivo']],
  { q: [['in', 'Me ___ (dar) miedo los perros grandes.', ['dan'], ''], ['mc', '“Me da igual” nghĩa là:', ['Tôi không quan tâm / sao cũng được', 'Tôi bằng tuổi'], 0, '']], rel: ['gustar'] }),

/* ---------- Cặp dễ nhầm ---------- */
ES._tip('tip-ser-estar-sentido', 'Cặp dễ nhầm', 'Es listo / está listo: cambia el sentido', 'Tính từ đổi nghĩa theo ser/estar', ['B1', 'B2'],
  'Một số tính từ đổi nghĩa hoàn toàn khi đi với ser hay estar — kể cả nghĩa “nhạy cảm”.',
  '<i>Ser</i> mô tả đặc tính, <i>estar</i> mô tả trạng thái — với một số tính từ, sự khác biệt này tạo ra hai nghĩa khác hẳn. Đặc biệt cẩn thận: <i>estar bueno/buena</i> nói về người mang nghĩa “hấp dẫn (thể chất)”.',
  'Tránh hiểu lầm hài hước hoặc khiếm nhã khi khen người khác.',
  [['Es listo. / Está listo.', 'Anh ấy thông minh. / Anh ấy sẵn sàng rồi.'], ['Es rico. / Está rico.', 'Anh ấy giàu. / (Món này) ngon.'], ['Es malo. / Está malo.', 'Anh ấy xấu tính. / Anh ấy bị ốm.'], ['Es aburrido. / Está aburrido.', 'Anh ấy nhạt nhẽo. / Anh ấy đang chán.'], ['Es bueno. / Está bueno.', 'Anh ấy tốt bụng. / (Người) hấp dẫn; (đồ ăn) ngon.', 'cẩn thận!'], ['Es despierto. / Está despierto.', 'Anh ấy lanh lợi. / Anh ấy đang thức.']],
  { q: [['mc', 'Khen món ăn ngon:', ['¡Está muy rico!', '¡Es muy rico!'], 0, ''], ['mc', '“Mi hermano está malo” nghĩa là:', ['Anh tôi bị ốm', 'Anh tôi xấu tính'], 0, ''], ['mc', 'Nói ai đó thông minh:', ['Es muy listo.', 'Está muy listo.'], 0, '']], rel: ['ser-estar'] }),

ES._tip('tip-ahora-ya', 'Cặp dễ nhầm', 'Ahora, ahorita, ya, enseguida', 'Các từ chỉ “bây giờ” và độ co giãn thời gian', ['A2', 'B1'],
  'Cùng nghĩa “ngay” trên giấy, nhưng ngoài đời độ dài thời gian rất khác nhau theo vùng.',
  '<i>Ahora</i> = bây giờ (ở Tây Ban Nha “ahora voy” có thể là vài phút nữa). <i>Ya</i> = rồi / ngay / được rồi. <i>Ahorita</i> (Mexico, Trung Mỹ, Caribe) có thể là “ngay bây giờ” hoặc “lát nữa (không rõ khi nào)” tùy ngữ điệu. <i>Enseguida</i> = ngay lập tức. Hiểu điều này giúp tránh khó chịu khi đi du lịch, làm việc.',
  'Hẹn giờ, chờ phục vụ, phối hợp công việc với người từ nhiều nước.',
  [['Ahora vengo.', 'Tôi quay lại ngay (thường vài phút).', '', 'ES'], ['Ahorita lo hago.', 'Lát tôi làm (… hoặc ngay bây giờ).', '', 'MX'], ['Ya voy.', 'Tôi đến đây!'], ['Enseguida le atiendo.', 'Tôi phục vụ ông ngay.'], ['Ya está.', 'Xong rồi.']],
  { q: [['mc', 'Ở Mexico, “ahorita” có thể là:', ['ngay bây giờ hoặc một lúc sau', 'luôn luôn là ngay lập tức'], 0, ''], ['mc', '“Ya está” nghĩa là:', ['Xong rồi.', 'Anh ấy đã ở đây.'], 0, '']], rel: ['th-cultura'] }),

/* ---------- Subjuntivo trong đời sống ---------- */
ES._tip('tip-que-deseos', 'Subjuntivo trong đời sống', '¡Que te mejores!: deseos con «que»', 'Lời chúc với “que + subjuntivo”', ['A2', 'B1'],
  'Lời chúc hằng ngày đều là subjuntivo — học nguyên cụm trước khi học quy tắc.',
  'Câu chúc là câu rút gọn của <i>(Espero/Deseo) que…</i>, nên động từ ở <b>subjuntivo</b>. Đây là cách tốt nhất để làm quen subjuntivo từ A2: dùng như cụm cố định.',
  'Chào tạm biệt, chúc ngủ ngon, chúc người ốm, chúc thi tốt, chúc ăn ngon.',
  [['¡Que te mejores!', 'Mau khỏe nhé!'], ['¡Que descanses!', 'Nghỉ ngơi tốt nhé! / Ngủ ngon!'], ['¡Que tengas buen viaje!', 'Chúc thượng lộ bình an!'], ['¡Que te vaya bien!', 'Chúc mọi việc suôn sẻ!'], ['¡Que aproveche!', 'Chúc ngon miệng!'], ['¡Que cumplas muchos más!', 'Chúc sống lâu (sinh nhật)!'], ['¡Que tengas suerte en el examen!', 'Chúc thi may mắn!']],
  { q: [['in', '¡Que ___ (tener, tú) un buen día!', ['tengas'], ''], ['in', '¡Que te ___ (ir) bien!', ['vaya'], ''], ['mc', 'Chúc người ốm:', ['¡Que te mejores!', '¡Que aproveche!'], 0, '']], rel: ['subjuntivo-usos'] }),

ES._tip('tip-cuando-subj', 'Subjuntivo trong đời sống', 'Cuando llegues, avísame', 'Tương lai sau “cuando” luôn là subjuntivo', ['B1', 'B2'],
  'Lỗi phổ biến nhất của người học B1: “Cuando llegarás…”. Sau cuando + tương lai → subjuntivo.',
  'Khi <i>cuando, en cuanto, hasta que, antes de que, después de que</i> nói về sự việc <b>chưa xảy ra</b>, động từ ở <b>subjuntivo</b> (không bao giờ dùng futuro sau cuando). Khi nói về thói quen hoặc quá khứ → indicativo.',
  'Hẹn, dặn dò, lên kế hoạch: “khi nào đến thì báo”, “khi xong thì gọi”.',
  [['Cuando llegues, avísame.', 'Khi nào đến thì báo tớ nhé.'], ['En cuanto termine, te llamo.', 'Ngay khi xong tôi gọi bạn.'], ['Cuando sea mayor, quiero ser piloto.', 'Khi lớn lên, con muốn làm phi công.'], ['Cuando llego a casa, me ducho.', 'Khi về nhà, tôi (thường) tắm.', 'thói quen → indicativo'], ['No me iré hasta que me lo expliques.', 'Tôi sẽ không đi cho tới khi bạn giải thích.']],
  { err: [['Cuando llegarás, llámame.', 'Cuando llegues, llámame.', 'Không dùng futuro sau cuando.']], q: [['in', 'Cuando ___ (tener, yo) dinero, viajaré a Cuba.', ['tenga'], ''], ['mc', 'Cuando ___ a casa, siempre ceno.', ['llego', 'llegue'], 0, 'Thói quen → indicativo.'], ['in', 'Te llamo en cuanto ___ (saber, yo) algo.', ['sepa'], '']], rel: ['subjuntivo-usos'] }),

ES._tip('tip-ojala', 'Subjuntivo trong đời sống', 'Ojalá…', '“Ojalá” — ước gì, mong là', ['A2', 'B1', 'B2'],
  'Một từ gốc Ả Rập, luôn đi với subjuntivo; mức độ khả thi thay đổi theo thì.',
  '<i>Ojalá</i> + subjuntivo hiện tại = mong điều <b>có thể</b> xảy ra. <i>Ojalá</i> + imperfecto de subjuntivo = ước điều <b>khó/không thể</b> ở hiện tại. <i>Ojalá</i> + pluscuamperfecto de subjuntivo = tiếc điều đã không xảy ra.',
  'Bày tỏ hy vọng, tiếc nuối trong hội thoại và bài viết.',
  [['¡Ojalá haga sol mañana!', 'Mong mai trời nắng!'], ['Ojalá tuviera más tiempo.', 'Ước gì tôi có nhiều thời gian hơn.'], ['Ojalá hubiera estudiado más.', 'Giá mà tôi đã học nhiều hơn.'], ['— ¿Aprobarás? — ¡Ojalá!', '— Cậu sẽ đỗ chứ? — Mong là vậy!']],
  { q: [['in', 'Ojalá ___ (venir, ella) a la fiesta.', ['venga'], ''], ['in', 'Ojalá ___ (ser, yo) más alto. (ước điều không thể)', ['fuera', 'fuese'], ''], ['mc', 'Tiếc nuối quá khứ:', ['Ojalá no le hubiera dicho nada.', 'Ojalá no le digo nada.'], 0, '']], rel: ['subjuntivo-pasado'] }),

ES._tip('tip-reduplicativo', 'Subjuntivo trong đời sống', 'Pase lo que pase, sea como sea', 'Cấu trúc lặp: dù thế nào đi nữa', ['B2', 'C1'],
  'Những cụm subjuntivo cố định nghe rất bản xứ: pase lo que pase, digan lo que digan, sea como sea.',
  'Cấu trúc <i>subjuntivo + lo que/como/donde + subjuntivo</i> diễn đạt “bất kể”. Học như cụm cố định; dùng 1–2 lần trong bài nói/viết B2–C1 thể hiện vốn ngôn ngữ phong phú.',
  'Bày tỏ quyết tâm, kết luận bài luận, trấn an.',
  [['Pase lo que pase, estaré contigo.', 'Dù có chuyện gì xảy ra, anh vẫn ở bên em.'], ['Digan lo que digan, yo lo haré.', 'Người ta nói gì thì nói, tôi vẫn làm.'], ['Sea como sea, tenemos que terminar hoy.', 'Bằng cách nào đi nữa, hôm nay phải xong.'], ['Vayas donde vayas, llévate un paraguas.', 'Đi đâu thì đi, nhớ mang ô.'], ['Como quieras.', 'Tùy bạn.', 'dạng rút gọn rất thông dụng']],
  { q: [['in', 'Pase lo que ___, no te rindas.', ['pase'], ''], ['in', '___ (decir) lo que digan, es verdad.', ['Digan'], '']], rel: ['subjuntivo-avanzado'] }),

ES._tip('tip-no-creo-que', 'Subjuntivo trong đời sống', 'No creo que… / No es que…', 'Phủ định ý kiến và bác bỏ lý do', ['B1', 'B2', 'C1'],
  '“Creo que + indicativo” nhưng “No creo que + subjuntivo”; “No es que… sino que…” để sửa lại lý do.',
  'Động từ ý kiến ở thể khẳng định trình bày điều được coi là đúng → indicativo; ở thể phủ định, điều đó trở thành không được khẳng định → subjuntivo. <i>No es que + subjuntivo, (sino) que + indicativo</i> bác bỏ một cách hiểu và đưa ra lý do thật.',
  'Tranh luận, bày tỏ nghi ngờ, giải thích lại khi bị hiểu lầm.',
  [['Creo que tiene razón.', 'Tôi nghĩ anh ấy đúng.'], ['No creo que tenga razón.', 'Tôi không nghĩ anh ấy đúng.'], ['No es que no quiera ir, es que no puedo.', 'Không phải tôi không muốn đi, mà là tôi không thể.'], ['No digo que sea fácil, pero es posible.', 'Tôi không nói là dễ, nhưng có thể làm được.']],
  { q: [['mc', 'No creo que ___ tarde.', ['llueva', 'llueve'], 0, ''], ['mc', 'Creo que ___ verdad.', ['es', 'sea'], 0, ''], ['in', 'No es que no te ___ (querer, yo), es que necesito tiempo.', ['quiera'], '']], rel: ['subjuntivo-usos'] }),

/* ---------- Chuẩn vs địa phương ---------- */
ES._tip('tip-norma-eje', 'Chuẩn và địa phương', 'Elige un eje y escucha todo', 'Chọn một chuẩn để nói, nghe mọi chuẩn', ['A2', 'B1', 'B2', 'C1'],
  'Trộn lẫn đặc điểm của nhiều vùng làm giọng thiếu nhất quán; nhưng chỉ nghe một vùng thì sẽ “điếc” với vùng khác.',
  'Hãy chọn một <b>chuẩn trục</b> (thường theo nơi bạn muốn sống/làm việc, hoặc giáo trình bạn dùng) cho phát âm (distinción hay seseo), xưng hô (vosotros hay ustedes), thì quá khứ (he comido hay comí) — và <b>nhất quán</b>. Đồng thời luyện nghe nhiều vùng. Từ vựng có thể pha trộn một chút, nhưng ưu tiên từ trung tính.',
  'Lập kế hoạch học dài hạn; chuẩn bị DELE C1–C2 (nghe nhiều biến thể).',
  [['Esta mañana he desayunado y luego os he llamado.', 'Sáng nay tôi ăn sáng rồi gọi cho các cậu.', 'trục Tây Ban Nha: perfecto + vosotros', 'ES'], ['Esta mañana desayuné y luego los llamé.', 'Sáng nay tôi ăn sáng rồi gọi cho các bạn.', 'trục Mỹ Latinh: indefinido + ustedes', 'LA'], ['Esta mañana desayuné y luego os he llamado.', '(trộn hai hệ — nghe thiếu nhất quán)', 'tránh']],
  { q: [['mc', 'Chiến lược nên theo:', ['nói một chuẩn nhất quán, nghe nhiều chuẩn', 'nói pha trộn mọi vùng'], 0, ''], ['mc', 'Từ trung tính nên dùng khi không chắc:', ['dinero', 'pasta / lana / guita'], 0, '']], rel: ['f-regiones', 'tratamiento'] }),

ES._tip('tip-vosotros-aunque', 'Chuẩn và địa phương', 'Aprende «vosotros» aunque hables latino', 'Học nhận biết vosotros dù theo chuẩn Mỹ Latinh', ['A2', 'B1'],
  'Nhiều tài liệu, phim, sách của Tây Ban Nha dùng vosotros — không biết thì không hiểu.',
  'Bạn có thể không bao giờ <b>nói</b> vosotros, nhưng cần <b>hiểu</b> các dạng của nó: hiện tại (<i>habláis, coméis, vivís</i>), mệnh lệnh (<i>hablad, sentaos</i>), sở hữu (<i>vuestro</i>), đại từ (<i>os</i>). Tương tự, người theo chuẩn Tây Ban Nha cần hiểu <i>vos</i>.',
  'Xem phim, đọc sách Tây Ban Nha; làm bài nghe DELE.',
  [['¿Qué queréis tomar?', 'Các cậu muốn uống gì?', '', 'ES'], ['Os lo he dicho mil veces.', 'Tôi đã nói với các cậu cả nghìn lần rồi.', '', 'ES'], ['¡Sentaos, por favor!', 'Mời các bạn ngồi!', '', 'ES']],
  { q: [['mc', '“¿Vosotros sabéis la respuesta?” tương đương Mỹ Latinh:', ['¿Ustedes saben la respuesta?', '¿Ustedes sabéis la respuesta?'], 0, '']], rel: ['tratamiento'] }),

/* ---------- Ghi nhớ từ vựng ---------- */
ES._tip('tip-chunks', 'Ghi nhớ từ vựng dài hạn', 'Aprende bloques, no palabras', 'Học theo cụm, không học từ rời', ['A1', 'A2', 'B1', 'B2', 'C1'],
  'Một thẻ ghi nhớ tốt chứa cụm từ + câu ví dụ của chính bạn, không phải một từ đơn lẻ.',
  'Từ rời không cho biết <b>cách dùng</b>: giới từ đi kèm, giống, collocation, ngữ vực. Học <i>tomar una decisión</i> thay vì <i>decisión</i>; <i>pensar en alguien</i> thay vì <i>pensar</i>. Cụm từ cũng là đơn vị não dùng để nói nhanh.',
  'Tạo thẻ ghi nhớ, ghi chép khi đọc/nghe, chuẩn bị chủ đề nói.',
  [['enamorarse de alguien', 'phải lòng ai đó', 'không phải “con alguien”'], ['depender de algo', 'phụ thuộc vào cái gì'], ['soñar con algo', 'mơ về điều gì'], ['tener ganas de + infinitivo', 'muốn, thèm làm gì'], ['echar de menos a alguien', 'nhớ ai đó', '', 'ES']],
  { q: [['mc', 'Thẻ ghi nhớ tốt hơn:', ['“soñar con” + câu ví dụ', '“soñar” = mơ'], 0, ''], ['in', 'Me enamoré ___ ella en Sevilla.', ['de'], 'enamorarse de.']], rel: ['v-colocaciones', 'preposiciones'] }),

ES._tip('tip-tres-usos', 'Ghi nhớ từ vựng dài hạn', 'La regla de los tres usos', 'Quy tắc dùng từ mới ba lần trong 24 giờ', ['A2', 'B1', 'B2', 'C1'],
  'Từ chỉ nằm trong “kho chủ động” khi bạn tự tạo ra nó trong câu của mình — sớm và nhiều lần.',
  'Nhận biết (passive) và sử dụng (active) là hai mức khác nhau. Để chuyển một từ sang vốn chủ động: trong 24 giờ đầu, <b>viết 3 câu về cuộc sống của bạn</b> với từ đó, <b>nói to</b> ít nhất một câu, và đưa vào thẻ ghi nhớ. Câu cá nhân dễ nhớ hơn câu sách.',
  'Sau mỗi buổi học, mỗi bài đọc hoặc tập podcast.',
  [['agobiarse → Me agobio cuando tengo muchos exámenes.', 'quá tải → Tôi thấy ngột ngạt khi có nhiều bài thi.'], ['agobiarse → Mi jefe se agobia con facilidad.', 'Sếp tôi dễ bị căng thẳng.'], ['agobiarse → No te agobies, lo terminamos juntos.', 'Đừng lo, mình cùng làm xong.']],
  { q: [['mc', 'Cách giúp từ mới vào vốn chủ động:', ['tự viết 3 câu cá nhân trong 24 giờ', 'đọc danh sách từ 10 lần'], 0, '']], rel: ['tip-srs'] }),

/* ---------- Phản xạ ---------- */
ES._tip('tip-kits', 'Phản xạ không học thuộc hội thoại', 'Kits de funciones', 'Bộ cụm từ theo chức năng thay cho học thuộc hội thoại', ['A2', 'B1', 'B2'],
  'Học thuộc cả đoạn hội thoại vô ích khi người kia nói khác kịch bản. Hãy học bộ “dụng cụ” cho từng chức năng.',
  'Hội thoại thật không theo kịch bản, nhưng <b>chức năng</b> lặp lại: hỏi ý kiến, đồng ý, phản đối, đề nghị, từ chối, phàn nàn. Với mỗi chức năng, có 3–5 cụm ở các mức trang trọng khác nhau và luyện thay thế (substitution drill) đến khi bật ra tự động.',
  'Mọi tình huống nói; bài nói DELE (đặc biệt phần tương tác).',
  [['Đồng ý: Estoy de acuerdo. / Tienes toda la razón. / ¡Claro que sí!', 'Tôi đồng ý. / Bạn hoàn toàn đúng. / Tất nhiên rồi!'], ['Phản đối nhẹ: No sé yo… / No lo veo tan claro. / Hasta cierto punto sí, pero…', 'Tôi không chắc… / Tôi không thấy rõ vậy. / Ở mức độ nào đó thì đúng, nhưng…'], ['Đề nghị: ¿Y si…? / ¿Qué te parece si…? / Podríamos…', 'Hay là…? / Bạn thấy sao nếu…? / Chúng ta có thể…'], ['Phàn nàn: Perdone, pero creo que hay un error en la cuenta.', 'Xin lỗi, tôi nghĩ hóa đơn có nhầm lẫn.']],
  { q: [['mc', 'Phản đối nhẹ nhàng:', ['No lo veo tan claro.', '¡Eso es mentira!'], 0, ''], ['mc', 'Đề nghị một ý tưởng:', ['¿Qué te parece si vamos mañana?', 'Vamos mañana, punto.'], 0, '']], rel: ['th-pensar-directo'] }),

ES._tip('tip-circunlocucion', 'Phản xạ không học thuộc hội thoại', 'Cuando no sabes la palabra', 'Khi không biết từ: kỹ thuật đi vòng', ['A2', 'B1', 'B2'],
  'Người nói giỏi không phải người biết mọi từ, mà là người không bao giờ “đứng hình”.',
  'Kỹ thuật <b>circunlocución</b>: mô tả bằng chức năng, hình dáng, chất liệu, từ trái nghĩa, hoặc ví dụ. Đây là “chiến lược giao tiếp” được đánh giá tích cực trong rubric DELE (tiêu chí Fluidez/Interacción).',
  'Quên từ khi nói; mua đồ không biết tên; giải thích món ăn Việt.',
  [['Es una cosa que se usa para…', 'Đó là thứ dùng để…'], ['Es un tipo de… / Es como un…, pero más pequeño.', 'Đó là một loại… / Nó giống…, nhưng nhỏ hơn.'], ['Es lo contrario de…', 'Nó ngược với…'], ['Es una sopa de fideos de arroz con carne de ternera; se come para desayunar en Vietnam.', 'Đó là món súp bún gạo với thịt bò; ở Việt Nam người ta ăn vào bữa sáng.', 'giải thích “phở”']],
  { q: [['mc', 'Quên từ “sacacorchos”:', ['Es una cosa para abrir botellas de vino.', 'Im lặng.'], 0, '']], rel: ['th-pensar-directo'] }),

ES._tip('tip-autodialogo', 'Phản xạ không học thuộc hội thoại', 'Habla contigo mismo', 'Tự nói chuyện với mình mỗi ngày', ['A1', 'A2', 'B1', 'B2'],
  'Không có bạn nói chuyện? Độc thoại nội tâm và nói to một mình là bài tập phản xạ miễn phí và hiệu quả.',
  'Mô tả bằng tiếng Tây những gì bạn đang làm, lên kế hoạch cho ngày mai, tranh luận với chính mình về tin tức. Khi bí từ, ghi lại và tra sau. Sau vài tuần, bạn sẽ thấy các cụm từ bật ra nhanh hơn trong hội thoại thật.',
  'Khi nấu ăn, đi bộ, lái xe, dọn dẹp — mọi khoảng thời gian “chết”.',
  [['Vale, ahora voy a hacer la compra. Necesito leche, huevos y… ¿cómo se dice “hành”? Cebolla, eso.', 'Rồi, giờ đi chợ. Cần sữa, trứng và… “hành” nói thế nào nhỉ? À, cebolla.'], ['Mañana tengo que llamar al banco antes de las diez.', 'Mai phải gọi ngân hàng trước mười giờ.']],
  { q: [['mc', 'Khi độc thoại mà bí từ, nên:', ['ghi lại để tra sau, tiếp tục nói', 'dừng lại tra từ điển ngay'], 0, '']], rel: ['th-pensar-directo'] }),

/* ---------- Ngữ điệu và tốc độ ---------- */
ES._tip('tip-grupos-fonicos', 'Ngữ điệu và tốc độ', 'Habla en bloques, no palabra a palabra', 'Nói theo nhóm nhịp, không nói từng chữ', ['A2', 'B1', 'B2'],
  'Tốc độ “bản xứ” không phải là nói nhanh, mà là nói liền từng cụm và ngắt đúng chỗ.',
  'Người Việt có xu hướng nói tiếng nước ngoài từng âm tiết đều nhau như tiếng Việt. Hãy chia câu thành cụm nghĩa 3–7 từ, <b>nối liền</b> trong cụm, ngắt ngắn giữa các cụm, nhấn vào từ nội dung cuối cụm. Xem [[f-ritmo-enlace]].',
  'Thuyết trình, đọc to, bài nói DELE.',
  [['Cuando llegué a Madrid | no conocía a nadie | y no hablaba bien español.', 'Khi đến Madrid, tôi chẳng quen ai và nói tiếng Tây chưa giỏi.'], ['Lo que más me gusta | de esta ciudad | es la gente.', 'Điều tôi thích nhất ở thành phố này là con người.']],
  { q: [['mc', 'Để nghe tự nhiên hơn:', ['nối liền từng cụm nghĩa', 'nói rõ từng từ, cách đều nhau'], 0, '']], rel: ['f-ritmo-enlace', 'f-entonacion'] }),

/* ---------- Phương pháp ---------- */
ES._tip('tip-shadowing', 'Phương pháp học', 'Shadowing bien hecho', 'Shadowing đúng cách', ['A2', 'B1', 'B2', 'C1'],
  'Nhại theo bản ghi là cách nhanh nhất cải thiện ngữ điệu — nếu làm đúng.',
  'Ba sai lầm phổ biến: chọn tài liệu quá khó, nhại cả đoạn dài, và không ghi âm để so sánh. Làm đúng: câu ngắn, hiểu ~90%, lặp nhiều lần, chậm rồi nhanh, ghi âm sau mỗi 3–5 lần nhại. Dùng công cụ <a href="#/shadow">Shadowing</a> của hệ thống.',
  '10–15 phút mỗi ngày, trước giờ học chính hoặc khi đi bộ.',
  [['Perdona, ¿me podrías decir dónde está la biblioteca?', 'Xin lỗi, bạn có thể chỉ cho tôi thư viện ở đâu không?', 'câu luyện A2'], ['La verdad es que no me lo esperaba para nada.', 'Thật ra tôi hoàn toàn không ngờ.', 'câu luyện B1']],
  { q: [['mc', 'Tài liệu shadowing nên:', ['ngắn, hiểu ~90%', 'dài, hiểu ~30%'], 0, '']], rel: ['f-shadowing'] }),

ES._tip('tip-active-recall', 'Phương pháp học', 'Recuerdo activo', 'Gợi nhớ chủ động (active recall)', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  'Tự kiểm tra hiệu quả hơn đọc lại: cố nhớ ra câu trả lời trước khi nhìn đáp án.',
  'Nghiên cứu tâm lý học nhận thức về “hiệu ứng kiểm tra” (testing effect) cho thấy việc chủ động truy xuất thông tin củng cố trí nhớ tốt hơn đọc lại. Áp dụng: che phần tiếng Tây, nhìn tiếng Việt và nói câu; làm bài tập trước khi xem lý thuyết; tự giải thích quy tắc bằng lời của mình.',
  'Ôn ngữ pháp, từ vựng, chuẩn bị bài nói.',
  [['¿Cómo se dice “tôi vừa ăn xong”? → Acabo de comer.', 'Tự hỏi – tự trả lời trước khi xem đáp án.'], ['Explícate a ti mismo: ¿cuándo uso el imperfecto?', 'Tự giải thích: khi nào dùng imperfecto?']],
  { q: [['mc', 'Hiệu quả hơn để nhớ lâu:', ['tự kiểm tra trước khi xem đáp án', 'đọc lại ghi chú nhiều lần'], 0, '']], rel: ['tip-srs'] }),

ES._tip('tip-srs', 'Phương pháp học', 'Repetición espaciada', 'Lặp lại ngắt quãng (spaced repetition)', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  'Ôn đúng lúc sắp quên: khoảng cách ôn tăng dần (1 ngày → 3 ngày → 1 tuần → 1 tháng…).',
  'Trí nhớ suy giảm theo thời gian; mỗi lần gợi nhớ thành công ngay trước khi quên, khoảng cách tới lần quên tiếp theo dài hơn. Hệ thống <a href="#/srs">Thẻ ghi nhớ</a> tự tính lịch ôn. Bí quyết: ôn <b>mỗi ngày</b> (10–20 phút), thêm thẻ mới vừa phải (10–20/ngày), và thẻ nên là cụm/câu.',
  'Duy trì vốn từ vựng dài hạn từ A1 đến C2.',
  [['Día 1: aprendo «echar de menos».', 'Ngày 1: học “echar de menos”.'], ['Día 2, 5, 12, 30…: lo repaso justo antes de olvidarlo.', 'Ngày 2, 5, 12, 30…: ôn ngay trước khi quên.']],
  { q: [['mc', 'Nên ôn thẻ:', ['mỗi ngày một ít', 'dồn vào cuối tuần'], 0, '']], rel: ['tip-active-recall', 'tip-chunks'] }),

/* ---------- Thói quen ---------- */
ES._tip('tip-diario-errores', 'Thói quen hiệu quả', 'Diario de errores', 'Sổ lỗi cá nhân', ['A2', 'B1', 'B2', 'C1', 'C2'],
  'Phần lớn lỗi của một người lặp lại theo vài mẫu. Ghi lại và ôn chúng là cách sửa nhanh nhất.',
  'Mỗi khi được sửa (bởi giáo viên, bạn bè, công cụ), ghi: câu sai → câu đúng → lý do → câu mới của bạn. Mỗi tuần đọc lại; trước mỗi bài viết/nói quan trọng, xem 10 lỗi hay mắc nhất. Ghi chú này có thể đặt trong phần “Ghi chú của tôi” ở cuối mỗi bài học.',
  'Sau mỗi buổi học, mỗi bài viết được chữa, mỗi buổi trao đổi ngôn ngữ.',
  [['✗ Depende en ti → ✓ Depende de ti (depender DE)', 'Tùy bạn.'], ['✗ Cuando llegaré → ✓ Cuando llegue (cuando + subj. tương lai)', 'Khi tôi đến.']],
  { q: [['mc', 'Một mục sổ lỗi tốt gồm:', ['câu sai, câu đúng, lý do, câu mới', 'chỉ câu đúng'], 0, '']], rel: ['tip-active-recall'] }),

ES._tip('tip-inmersion-casa', 'Thói quen hiệu quả', 'Inmersión sin salir de casa', 'Tạo môi trường ngâm ngôn ngữ tại nhà', ['A2', 'B1', 'B2', 'C1'],
  'Không cần sống ở nước ngoài: chuyển các thói quen số hằng ngày sang tiếng Tây Ban Nha.',
  'Thời gian tiếp xúc là biến số lớn nhất. Đổi ngôn ngữ điện thoại, dùng mạng xã hội tiếng Tây, nghe podcast khi di chuyển, xem series với phụ đề tiếng Tây, theo dõi tin tức bằng tiếng Tây — tổng cộng có thể thêm 1–2 giờ tiếp xúc mỗi ngày mà không tốn thêm thời gian.',
  'Từ A2 khi đã có vốn từ cơ bản; mạnh nhất ở B1–C1.',
  [['Configuración → Idioma → Español', 'Cài đặt → Ngôn ngữ → Tiếng Tây Ban Nha'], ['Escucho un pódcast en el autobús cada mañana.', 'Mỗi sáng tôi nghe podcast trên xe buýt.'], ['Veo las noticias en español mientras desayuno.', 'Tôi xem tin tức bằng tiếng Tây khi ăn sáng.']],
  { q: [['mc', 'Cách tăng thời gian tiếp xúc mà không tốn thêm thời gian:', ['nghe podcast khi di chuyển', 'học thêm 2 giờ ngữ pháp'], 0, '']], rel: ['tip-srs'] }),

ES._tip('tip-examen-vs-real', 'Thói quen hiệu quả', 'No estudies solo para el examen', 'Học cho đời thật, thi là hệ quả', ['B1', 'B2', 'C1', 'C2'],
  'Luyện đề giúp quen định dạng, nhưng chỉ luyện đề tạo ra người “giỏi làm bài” mà vẫn lúng túng ngoài đời.',
  'Dành <b>tối đa 20–30%</b> thời gian cho luyện đề, và chỉ trong 6–8 tuần trước kỳ thi. Phần còn lại: nghe, đọc, nói, viết tài liệu thật. Năng lực thật làm bài thi dễ hơn; điều ngược lại không đúng. Xem trang <a href="#/exams">Chứng chỉ</a> mục “Năng lực làm bài thi ≠ năng lực sử dụng”.',
  'Lập kế hoạch thi DELE/SIELE.',
  [['Este mes: 80% input real, 20% modelos de examen.', 'Tháng này: 80% tài liệu thật, 20% đề mẫu.'], ['Las seis semanas antes del examen: un modelo completo por semana.', 'Sáu tuần trước kỳ thi: mỗi tuần một đề hoàn chỉnh.']],
  { q: [['mc', 'Tỷ lệ luyện đề hợp lý (ngoài giai đoạn sát thi):', ['khoảng 20–30%', '100%'], 0, '']], rel: [] })
);
