/* Gramática I — danh từ, mạo từ, tính từ, hiện tại, ser/estar, haber/tener, gustar, đại từ, giới từ */
ES.moduleIntro.grammar = 'Ngữ pháp được trình bày theo nguyên tắc “bản chất trước, quy tắc sau”: mỗi bài nêu logic khiến người bản xứ chọn cấu trúc đó, rồi tới bảng hình thức, ví dụ có bản dịch, lỗi người Việt hay mắc, khác biệt Tây Ban Nha – Mỹ Latinh và bài tập có giải thích.';

ES.grammar.push(
{
  id: 'genero-numero', cat: 'Danh từ & cụm danh từ', t: 'Género y número', vi: 'Giống và số của danh từ', lv: ['A1', 'A2'],
  sum: 'Mọi danh từ đều có giống (đực/cái) và số (ít/nhiều). Giống quyết định hình thức của mạo từ và tính từ đi kèm.',
  core: 'Giống ngữ pháp là <b>thuộc tính của từ</b>, không phải của sự vật: <i>la mesa</i> (cái bàn) không “nữ tính” gì cả. Tiếng Việt không có giống, nên người Việt cần học danh từ <b>kèm mạo từ</b> (<i>la mesa</i>, không chỉ <i>mesa</i>). Đuôi từ cho biết giống trong phần lớn trường hợp — các ngoại lệ đều có lý do lịch sử và rơi vào vài nhóm dễ nhớ.',
  use: 'Nói và viết đúng mọi cụm danh từ — nền móng của sự chính xác ở mọi cấp. Sai giống là lỗi người bản xứ nhận ra ngay.',
  b: [
    { h: 'Đoán giống qua đuôi từ', tb: [['Đuôi', 'Giống', 'Ví dụ', 'Ngoại lệ quan trọng'], ['-o', 'đực', '~el libro, el vaso', '~la mano, la radio, la foto, la moto'], ['-a', 'cái', '~la casa, la mesa', '~el día, el mapa, el sofá, el planeta'], ['-ma (gốc Hy Lạp)', 'đực', '~el problema, el tema, el sistema, el idioma, el programa, el clima', '~la cama, la forma (không gốc Hy Lạp)'], ['-ción, -sión, -dad, -tad, -tud, -umbre', 'cái', '~la canción, la ciudad, la libertad, la actitud, la costumbre', '—'], ['-aje, -or', 'đực', '~el viaje, el amor, el color', '~la flor, la labor'], ['-e, phụ âm khác', 'không đoán được', '~el coche, la noche, el árbol, la miel', 'Học kèm mạo từ']] },
    { h: 'Danh từ chỉ người', p: 'Nhiều danh từ có hai dạng (<i>el profesor / la profesora</i>), một số chỉ đổi mạo từ, một số là hai từ khác nhau.', ex: [['el / la estudiante, el / la periodista', 'sinh viên, nhà báo (nam/nữ)', 'Đuôi -ante, -ista: chỉ đổi mạo từ'], ['el actor / la actriz', 'diễn viên nam / nữ'], ['el padre / la madre; el hombre / la mujer', 'bố / mẹ; đàn ông / phụ nữ', 'Hai từ khác nhau'], ['Juan es una persona muy amable.', 'Juan là một người rất tử tế.', '<i>persona, víctima</i> luôn giống cái dù chỉ nam giới']] },
    { h: 'Danh từ đổi nghĩa theo giống', tb: [['Giống đực', 'Giống cái'], ['~el capital — vốn', '~la capital — thủ đô'], ['~el orden — trật tự, thứ tự', '~la orden — mệnh lệnh'], ['~el cura — linh mục', '~la cura — sự chữa trị'], ['~el cometa — sao chổi', '~la cometa — con diều'], ['~el frente — mặt trận', '~la frente — trán']] },
    { h: 'el agua, el aula: “el” trước a- nhấn giọng', p: 'Danh từ giống cái bắt đầu bằng <b>a-/ha- mang trọng âm</b> dùng <i>el/un</i> ở số ít để tránh hai âm “a” liền nhau. Từ vẫn là <b>giống cái</b>: tính từ và số nhiều giữ giống cái.', ex: [['El agua está fría.', 'Nước lạnh.', 'fría — giống cái'], ['Las aguas del río', 'Nước của dòng sông', 'Số nhiều: las'], ['Tengo un hambre terrible.', 'Tôi đói kinh khủng.'], ['Esta aula es muy grande.', 'Phòng học này rất rộng.', 'Từ chỉ định giữ giống cái: <i>esta</i>, không phải <i>este</i>']] },
    { h: 'Số nhiều', tb: [['Quy tắc', 'Ví dụ'], ['Nguyên âm + s', '~casa → casas; café → cafés'], ['Phụ âm (và -y) + es', '~ciudad → ciudades; árbol → árboles; ley → leyes'], ['-z → -ces', '~lápiz → lápices; vez → veces; luz → luces'], ['Dấu trọng âm có thể xuất hiện/mất', '~joven → jóvenes; examen → exámenes; canción → canciones'], ['-s không nhấn: không đổi', '~el lunes → los lunes; la crisis → las crisis']], tip: 'Số nhiều giống đực có thể gộp cả hai giới: <i>los padres</i> = bố mẹ, <i>los hermanos</i> = anh chị em, <i>los reyes</i> = vua và hoàng hậu.' }
  ],
  err: [['la problema', 'el problema', 'Từ gốc Hy Lạp đuôi -ma là giống đực.'], ['El agua está frío.', 'El agua está fría.', '“el” chỉ là để dễ đọc; agua vẫn giống cái.'], ['las crisises', 'las crisis', 'Từ đuôi -s không nhấn không thêm gì ở số nhiều.'], ['los examenes', 'los exámenes', 'Trọng âm giữ nguyên âm tiết (e-XA-men → e-XÁ-me-nes) nên cần dấu.']],
  q: [
    ['mc', '___ problema es muy difícil.', ['El', 'La'], 0, '<i>problema</i> gốc Hy Lạp, giống đực.'],
    ['mc', 'Me duele ___ mano.', ['el', 'la'], 1, '<i>mano</i> là ngoại lệ giống cái dù đuôi -o.'],
    ['mc', 'Lima es ___ capital de Perú.', ['el', 'la'], 1, '<i>la capital</i> = thủ đô; <i>el capital</i> = vốn.'],
    ['in', 'Số nhiều của <i>lápiz</i>:', ['lápices'], '-z → -ces.'],
    ['in', 'Số nhiều của <i>canción</i>:', ['canciones'], 'Trọng âm rơi vào âm tiết áp chót -cio- nên không cần dấu nữa.'],
    ['in', 'Số nhiều của <i>joven</i>:', ['jóvenes'], 'JO-ven → JÓ-ve-nes: thành từ có trọng âm ở âm tiết thứ ba từ cuối → bắt buộc có dấu.'],
    ['in', 'El agua del mar está muy ___ (frío).', ['fría'], 'agua là giống cái.'],
    ['mc', '¿Qué ___ hace hoy? (thời tiết)', ['tiempo', 'clima'], 0, 'Thời tiết hôm nay: <i>¿Qué tiempo hace?</i>; <i>el clima</i> = khí hậu (dài hạn). Ở Mỹ Latinh “el clima” cũng hay dùng cho thời tiết hằng ngày.']
  ],
  rel: ['articulos', 'adjetivos'], res: ['dle', 'dpd']
},
{
  id: 'articulos', cat: 'Danh từ & cụm danh từ', t: 'Artículos', vi: 'Mạo từ xác định, không xác định và “lo”', lv: ['A1', 'A2', 'B1'],
  sum: 'el/la/los/las cho cái đã xác định hoặc khái quát; un/una/unos/unas để giới thiệu cái mới; lo + tính từ cho khía cạnh trừu tượng.',
  core: '<b>Mạo từ xác định</b> chỉ cái người nghe nhận diện được (đã nhắc, duy nhất, hoặc cả một loại nói chung). <b>Mạo từ không xác định</b> đưa một đối tượng mới vào câu chuyện. Tiếng Việt dùng “cái, con, những…” rất linh hoạt hoặc bỏ hẳn, nên người Việt hay <b>quên mạo từ khi nói khái quát</b> (<i>Me gustan <b>los</b> perros</i>).',
  use: 'Nói về sở thích, thói quen, giờ giấc, ngày tháng, bộ phận cơ thể một cách tự nhiên.',
  b: [
    { h: 'Hình thức và dạng rút gọn', tb: [['', 'Đực', 'Cái'], ['Xác định số ít / nhiều', '~el / los', '~la / las'], ['Không xác định số ít / nhiều', '~un / unos', '~una / unas']], ex: [['Voy al cine y después vuelvo del trabajo.', 'Tôi đi xem phim rồi sau đó từ chỗ làm về.', 'a + el = al; de + el = del'], ['Lo leí en un artículo de El País.', 'Tôi đọc điều đó trong một bài của báo El País.', 'Tên riêng có mạo từ viết hoa không rút gọn: <i>de El País</i>']] },
    { h: 'Dùng mạo từ xác định (tiếng Việt thường không dùng)', ex: [['Me gustan los perros.', 'Tôi thích chó.', 'Khái quát cả một loại'], ['El café es caro aquí.', 'Cà phê ở đây đắt.'], ['El lunes tengo examen.', 'Thứ Hai tôi có bài thi.', 'Ngày trong tuần: không dùng giới từ <i>en</i>'], ['Son las tres y media.', 'Bây giờ là ba giờ rưỡi.'], ['Me duele la cabeza.', 'Tôi đau đầu.', 'Bộ phận cơ thể, quần áo: dùng mạo từ thay cho tính từ sở hữu'], ['La señora Pérez no está.', 'Bà Pérez không có ở đây.', 'Nhưng khi gọi trực tiếp: <i>Buenos días, señora Pérez.</i>']] },
    { h: 'Không dùng mạo từ', ex: [['Soy ingeniera.', 'Tôi là kỹ sư.', 'Nghề nghiệp sau ser — nhưng <i>Es una ingeniera excelente</i> (có tính từ đánh giá)'], ['¿Tienes coche?', 'Bạn có xe hơi không?', 'Hỏi có/không về vật thông thường'], ['Hay agua en la nevera.', 'Có nước trong tủ lạnh.', 'Danh từ không đếm được sau hay'], ['Quiero otro café.', 'Tôi muốn thêm một ly cà phê nữa.', 'Không bao giờ nói <i>un otro</i>']] },
    { h: '“Lo” trung tính (B1)', p: '<i>Lo</i> + tính từ/phân từ biến phẩm chất thành một “khái niệm”: <i>lo bueno</i> = điều tốt, mặt tốt. <i>Lo</i> + tính từ + <i>que</i> diễn đạt mức độ (cảm thán).', ex: [['Lo bueno de vivir aquí es el clima.', 'Điều hay khi sống ở đây là khí hậu.'], ['Lo importante es no rendirse.', 'Điều quan trọng là không bỏ cuộc.'], ['No sabes lo difícil que es.', 'Bạn không biết nó khó đến mức nào đâu.', 'Tính từ hòa hợp với danh từ: <i>lo difíciles que son</i>']] }
  ],
  err: [['un otro café', 'otro café', '<i>otro</i> đã mang nghĩa “một … khác”.'], ['Soy un profesor.', 'Soy profesor.', 'Giới thiệu nghề nghiệp đơn thuần không dùng mạo từ.'], ['Me duele mi cabeza.', 'Me duele la cabeza.', 'Đại từ <i>me</i> đã cho biết là đầu của ai.'], ['Hay el libro en la mesa.', 'El libro está en la mesa.', '<i>hay</i> không đi với cái đã xác định — xem [[haber-tener]].']],
  q: [
    ['mc', 'Me encantan ___ películas de terror.', ['las', 'unas', '—'], 0, 'Khái quát sở thích → mạo từ xác định.'],
    ['mc', 'Mi hermana es ___ médica.', ['una', '—'], 1, 'Nghề nghiệp sau ser không có tính từ → không mạo từ.'],
    ['mc', '¿Me das ___ vaso de agua?', ['un', 'el'], 0, 'Một cái ly bất kỳ, lần đầu nhắc → un.'],
    ['in', 'Vamos ___ (a + el) teatro esta noche.', ['al'], 'a + el = al.'],
    ['in', 'Me lavo ___ manos antes de comer.', ['las'], 'Bộ phận cơ thể → mạo từ, không dùng <i>mis</i>.'],
    ['mc', '___ más difícil del español es el subjuntivo.', ['Lo', 'El', 'La'], 0, '<i>Lo</i> + tính từ = “điều/phần …”.'],
    ['mc', 'Quiero ___ cerveza, por favor.', ['otra', 'una otra'], 0, 'Không dùng <i>un/una</i> trước <i>otro</i>.']
  ],
  rel: ['genero-numero', 'haber-tener'], res: ['dpd']
},
{
  id: 'adjetivos', cat: 'Danh từ & cụm danh từ', t: 'Adjetivos: concordancia y posición', vi: 'Tính từ: hòa hợp và vị trí', lv: ['A1', 'A2', 'B2'],
  sum: 'Tính từ hòa hợp giống – số với danh từ; thường đứng sau danh từ; đứng trước khi mang giá trị chủ quan, và một số tính từ đổi nghĩa theo vị trí.',
  core: 'Sau danh từ, tính từ <b>phân loại, phân biệt</b> (một chiếc xe <i>đỏ</i>, không phải xanh). Trước danh từ, tính từ <b>đánh giá hoặc nêu đặc tính vốn có</b>, mang màu sắc chủ quan, văn chương (<i>la blanca nieve</i> — tuyết vốn trắng). Đây là logic giải thích vì sao <i>un gran hombre</i> (vĩ đại) khác <i>un hombre grande</i> (to lớn).',
  use: 'Mô tả người, vật, nơi chốn chính xác; ở B2–C1 dùng vị trí tính từ để tạo sắc thái và văn phong.',
  b: [
    { h: 'Hình thức', tb: [['Loại', 'Đực số ít', 'Cái số ít', 'Số nhiều'], ['-o', '~alto', '~alta', '~altos / altas'], ['-e', '~grande', '~grande', '~grandes'], ['phụ âm', '~fácil, feliz', '~fácil, feliz', '~fáciles, felices'], ['quốc tịch có phụ âm', '~español, alemán', '~española, alemana', '~españoles, alemanas'], ['-or', '~trabajador', '~trabajadora', '~trabajadores/-as']], tip: 'Danh từ khác giống đi chung → tính từ giống đực số nhiều: <i>un chico y una chica simpáticos</i>.' },
    { h: 'Rút gọn trước danh từ đực số ít', ex: [['un buen libro / un mal día', 'một cuốn sách hay / một ngày tồi tệ', 'bueno → buen, malo → mal'], ['el primer piso, el tercer día', 'tầng một, ngày thứ ba'], ['¿Tienes algún problema? No, ningún problema.', 'Bạn có vấn đề gì không? Không, chẳng có vấn đề gì.'], ['una gran ciudad', 'một thành phố lớn', 'grande → gran trước danh từ số ít, cả đực lẫn cái']] },
    { h: 'Tính từ đổi nghĩa theo vị trí (B2)', tb: [['Trước danh từ', 'Sau danh từ'], ['~un gran hombre — vĩ đại', '~un hombre grande — to lớn'], ['~un viejo amigo — bạn lâu năm', '~un amigo viejo — bạn già'], ['~un nuevo coche — xe khác (mới có)', '~un coche nuevo — xe mới tinh'], ['~¡pobre chica! — tội nghiệp', '~una chica pobre — nghèo'], ['~cierta noticia — một tin nào đó', '~una noticia cierta — tin chính xác'], ['~el mismo día — cùng ngày', '~el rey mismo — chính nhà vua']] }
  ],
  err: [['Las chicas son simpáticos.', 'Las chicas son simpáticas.', 'Hòa hợp giống cái số nhiều.'], ['un grande problema', 'un gran problema', 'grande rút gọn thành gran trước danh từ số ít.'], ['Ella es muy feliza.', 'Ella es muy feliz.', 'Tính từ đuôi phụ âm -z không có dạng giống cái.'], ['La gente son simpáticos.', 'La gente es simpática.', '<i>gente</i> là danh từ số ít giống cái.']],
  q: [
    ['in', 'Mis abuelas son muy ___ (trabajador).', ['trabajadoras'], '-or có dạng giống cái -ora.'],
    ['mc', 'Es un ___ día para ir a la playa.', ['buen', 'bueno'], 0, 'bueno → buen trước danh từ đực số ít.'],
    ['mc', 'Pablo y Marta son muy ___.', ['simpáticos', 'simpáticas'], 0, 'Đực + cái → giống đực số nhiều.'],
    ['mc', 'Gandhi fue un ___.', ['gran hombre', 'hombre grande'], 0, 'Vĩ đại → tính từ đứng trước (gran).'],
    ['mc', 'Te presento a Luis, un ___ de la universidad (quen 20 năm).', ['viejo amigo', 'amigo viejo'], 0, '<i>viejo amigo</i> = bạn lâu năm; <i>amigo viejo</i> = bạn lớn tuổi.'],
    ['in', 'Viven en el ___ (tercero) piso.', ['tercer'], 'tercero → tercer trước danh từ đực số ít.']
  ],
  rel: ['genero-numero', 'comparacion'], res: ['dpd']
},
{
  id: 'comparacion', cat: 'Danh từ & cụm danh từ', t: 'Comparativos y superlativos', vi: 'So sánh hơn, bằng và so sánh nhất', lv: ['A2', 'B1'],
  sum: 'más/menos … que, tan … como, tanto … como; mejor/peor/mayor/menor; el más … de; -ísimo.',
  core: 'So sánh trong tiếng Tây Ban Nha đánh dấu <b>hai đầu</b> của phép so sánh: <i>más … que</i>, <i>tan … como</i>. Người Việt hay dịch “cao bằng” thành <i>tan alto que</i> — sai, vì <i>que</i> dành cho so sánh hơn/kém còn <i>como</i> cho so sánh bằng.',
  use: 'So sánh sản phẩm, thành phố, lựa chọn; lập luận ưu – nhược điểm (B1–B2).',
  b: [
    { h: 'Ba kiểu so sánh', ex: [['Madrid es más grande que Sevilla.', 'Madrid lớn hơn Sevilla.'], ['Este móvil es menos caro que el otro.', 'Điện thoại này ít đắt hơn cái kia.'], ['Ana es tan alta como su madre.', 'Ana cao bằng mẹ.', 'tan + tính từ/trạng từ + como'], ['No tengo tanto dinero como tú.', 'Tôi không có nhiều tiền bằng bạn.', 'tanto/a/os/as + danh từ + como (hòa hợp)'], ['Trabajo tanto como tú.', 'Tôi làm việc nhiều bằng bạn.', 'động từ + tanto como']] },
    { h: 'Dạng bất quy tắc', tb: [['Tính từ', 'So sánh hơn', 'Ghi chú'], ['bueno / bien', '~mejor', 'Không nói <i>más bueno</i> khi so chất lượng (trừ nói về lòng tốt)'], ['malo / mal', '~peor', ''], ['grande (tuổi, tầm quan trọng)', '~mayor', '<i>mi hermano mayor</i> = anh trai; kích thước: <i>más grande</i>'], ['pequeño (tuổi)', '~menor', '<i>mi hermana menor</i>']] },
    { h: 'So sánh nhất', ex: [['Es el edificio más alto de la ciudad.', 'Đó là tòa nhà cao nhất thành phố.', 'el/la/los/las + más + tính từ + <b>de</b> (không dùng <i>en</i>)'], ['Este pastel está riquísimo.', 'Bánh này ngon tuyệt.', '-ísimo: rico → riquísimo, largo → larguísimo, fácil → facilísimo'], ['Tengo más de veinte libros.', 'Tôi có hơn hai mươi cuốn sách.', 'Trước con số: <i>más de</i>, không phải <i>más que</i>'], ['Es más difícil de lo que pensaba.', 'Khó hơn tôi tưởng.', 'So sánh với một mệnh đề: <i>de lo que</i> (B1)']] }
  ],
  err: [['Es tan alto que yo.', 'Es tan alto como yo.', 'So sánh bằng dùng <i>como</i>.'], ['el más alto en la clase', 'el más alto de la clase', 'So sánh nhất dùng <i>de</i>.'], ['Tengo más que diez euros.', 'Tengo más de diez euros.', 'Trước số lượng dùng <i>de</i>.'], ['Este restaurante es más bueno.', 'Este restaurante es mejor.', 'Chất lượng → mejor.']],
  q: [
    ['in', 'Mi casa es ___ grande como la tuya.', ['tan'], 'So sánh bằng với tính từ: tan … como.'],
    ['in', 'Hoy hace ___ calor como ayer.', ['tanto'], '<i>calor</i> là danh từ giống đực → tanto.'],
    ['mc', 'Este libro es ___ que el otro.', ['mejor', 'más bueno'], 0, 'So sánh chất lượng: mejor.'],
    ['mc', 'Es la chica más simpática ___ grupo.', ['del', 'en el'], 0, 'So sánh nhất + de.'],
    ['mc', 'Hay más ___ cien personas.', ['de', 'que'], 0, 'Trước số: más de.'],
    ['in', 'Superlativo tuyệt đối của <i>rico</i>:', ['riquísimo'], 'c → qu để giữ âm /k/.'],
    ['mc', 'El examen fue más fácil ___ esperaba.', ['de lo que', 'que lo'], 0, 'So sánh với cả một mệnh đề → de lo que.']
  ],
  rel: ['adjetivos'], res: []
},
{
  id: 'posesivos-demostrativos', cat: 'Danh từ & cụm danh từ', t: 'Posesivos y demostrativos', vi: 'Sở hữu và chỉ định', lv: ['A1', 'A2'],
  sum: 'mi/tu/su… trước danh từ; mío/tuyo/suyo… sau danh từ hoặc thay danh từ; este/ese/aquel theo khoảng cách.',
  core: 'Tiếng Tây Ban Nha có <b>ba mức khoảng cách</b> (<i>este</i> gần người nói, <i>ese</i> gần người nghe hoặc vừa nhắc, <i>aquel</i> xa cả hai — cả trong không gian lẫn thời gian), tương ứng khá sát với “này – đó – kia” của tiếng Việt. Tính từ sở hữu hòa hợp với <b>vật được sở hữu</b>, không với người sở hữu: <i>nuestras casas</i>.',
  use: 'Chỉ đồ vật khi mua sắm, kể về gia đình, nói về các mốc thời gian (<i>aquel verano</i>).',
  b: [
    { h: 'Sở hữu', tb: [['Người sở hữu', 'Trước danh từ', 'Sau danh từ / thay danh từ'], ['yo', '~mi, mis', '~mío/a/os/as'], ['tú', '~tu, tus', '~tuyo/a/os/as'], ['él, ella, usted', '~su, sus', '~suyo/a/os/as'], ['nosotros/as', '~nuestro/a/os/as', '~nuestro/a/os/as'], ['vosotros/as', '~vuestro/a/os/as', '~vuestro/a/os/as'], ['ellos, ellas, ustedes', '~su, sus', '~suyo/a/os/as']], ex: [['Es un amigo mío.', 'Đó là một người bạn của tôi.'], ['¿Este bolígrafo es tuyo? — No, el mío es azul.', 'Bút này của bạn à? — Không, của tôi màu xanh.'], ['Su casa… ¿la casa de él o de ella?', 'Nhà của “su”… của anh ấy hay của cô ấy?', 'Khi mơ hồ, dùng <i>de él / de ella / de usted</i>']] },
    { h: 'Chỉ định', ex: [['Este libro es muy interesante.', 'Cuốn sách này rất hay.', 'gần người nói'], ['¿Qué es eso que tienes en la mano?', 'Cái bạn cầm trong tay là gì thế?', 'gần người nghe; <i>esto/eso/aquello</i> trung tính, chỉ thứ chưa gọi tên'], ['Aquellos años fueron los mejores de mi vida.', 'Những năm ấy là những năm đẹp nhất đời tôi.', 'xa về thời gian'], ['Me gusta más este que ese.', 'Tôi thích cái này hơn cái đó.', 'Từ năm 2010, RAE không yêu cầu dấu trên đại từ chỉ định']] }
  ],
  err: [['la mía casa', 'mi casa / la casa mía', 'Dạng nhấn (mía) đứng sau danh từ.'], ['Esto libro', 'Este libro', '<i>esto</i> trung tính không đi với danh từ.'], ['Nuestro casas', 'Nuestras casas', 'Hòa hợp với vật được sở hữu.']],
  q: [
    ['mc', '¿Son ___ estas llaves, señor?', ['suyas', 'sus'], 0, 'Sau động từ ser dùng dạng nhấn: suyas.'],
    ['mc', '___ chaqueta que llevas es muy bonita.', ['Esa', 'Esta'], 0, 'Áo người nghe đang mặc → ese/esa.'],
    ['in', 'Vosotros y ___ (sở hữu, vosotros) padres.', ['vuestros'], 'padres số nhiều giống đực.'],
    ['mc', '¿Qué es ___? — Es un regalo para ti.', ['esto', 'este'], 0, 'Chưa gọi tên vật → trung tính esto.'],
    ['mc', 'En ___ época no había internet. (nhiều năm trước)', ['aquella', 'esta'], 0, 'Xa về thời gian → aquel/aquella.']
  ],
  rel: ['pronombres-objeto'], res: []
},
{
  id: 'presente-indicativo', cat: 'Động từ: hiện tại', t: 'Presente de indicativo', vi: 'Thì hiện tại – động từ đều -AR, -ER, -IR', lv: ['A1'],
  sum: 'Ba nhóm chia -ar, -er, -ir; đuôi động từ cho biết ngôi nên thường bỏ chủ ngữ.',
  core: 'Đuôi động từ mã hóa <b>ai làm</b>: <i>hablo</i> đã có nghĩa “tôi nói”. Vì vậy người bản xứ <b>bỏ đại từ chủ ngữ</b> và chỉ dùng khi muốn nhấn mạnh hay đối lập (<i>Yo trabajo, tú no</i>). Thì hiện tại phủ một vùng rộng: thói quen, sự thật, việc đang xảy ra, tương lai đã định, và cả quá khứ khi kể chuyện cho sinh động.',
  use: 'Nói về bản thân, thói quen, lịch trình; đề nghị lịch sự (<i>¿Me pasas la sal?</i>).',
  b: [
    { h: 'Bảng chia', tb: [['', 'hablar', 'comer', 'vivir'], ['yo', '~hablo', '~como', '~vivo'], ['tú', '~hablas', '~comes', '~vives'], ['él / ella / usted', '~habla', '~come', '~vive'], ['nosotros/as', '~hablamos', '~comemos', '~vivimos'], ['vosotros/as', '~habláis', '~coméis', '~vivís'], ['ellos / ellas / ustedes', '~hablan', '~comen', '~viven'], ['vos (voseo)', '~hablás', '~comés', '~vivís']], tip: '<i>vosotros</i> chỉ dùng ở Tây Ban Nha; Mỹ Latinh dùng <i>ustedes</i>. <i>Vos</i> dùng ở Argentina, Uruguay, Trung Mỹ… — xem [[tratamiento]].' },
    { h: 'Các cách dùng', ex: [['Trabajo en un banco.', 'Tôi làm ở ngân hàng.', 'thói quen, tình trạng'], ['El agua hierve a cien grados.', 'Nước sôi ở 100 độ.', 'sự thật'], ['Mañana salgo para Lima.', 'Ngày mai tôi đi Lima.', 'tương lai đã lên kế hoạch'], ['¿Me ayudas con la maleta?', 'Bạn giúp tôi cái va-li nhé?', 'đề nghị thân mật'], ['En 1492 Colón llega a América.', 'Năm 1492 Colón đặt chân đến châu Mỹ.', 'presente histórico trong kể chuyện, văn bản lịch sử']] },
    { h: 'Thời gian kéo dài đến hiện tại', p: 'Tiếng Việt “Tôi học tiếng TBN được hai năm rồi” — tiếng Tây Ban Nha dùng <b>hiện tại</b> (vì việc vẫn đang tiếp diễn):', ex: [['Estudio español desde hace dos años.', 'Tôi học tiếng TBN được hai năm rồi.'], ['Hace dos años que estudio español.', 'Đã hai năm từ khi tôi học tiếng TBN.'], ['Llevo dos años estudiando español.', 'Tôi học tiếng TBN được hai năm rồi.', 'Cách nói rất tự nhiên — xem [[perifrasis]]']] }
  ],
  err: [['Yo soy trabajo en Hanói.', 'Trabajo en Hanói.', 'Không ghép <i>ser</i> với động từ khác như “là” trong tiếng Việt.'], ['Estoy trabajo.', 'Estoy trabajando. / Trabajo.', 'estar + gerundio, không phải estar + động từ chia.'], ['Yo vivo en Madrid, yo trabajo en un hotel y yo estudio…', 'Vivo en Madrid, trabajo en un hotel y estudio…', 'Lặp đại từ nghe rất “sách vở” và nhấn mạnh không cần thiết.']],
  q: [
    ['in', 'Nosotros ___ (vivir) cerca del centro.', ['vivimos'], '-ir, nosotros: -imos.'],
    ['in', '¿Tú ___ (hablar) inglés?', ['hablas'], '-ar, tú: -as.'],
    ['in', 'Mis padres ___ (comer) a las dos.', ['comen'], '-er, ellos: -en.'],
    ['in', 'Vosotros ___ (beber) mucho café.', ['bebéis'], '-er, vosotros: -éis (có dấu).'],
    ['mc', 'Chọn câu tự nhiên nhất:', ['Trabajo en una escuela.', 'Yo soy trabajo en una escuela.', 'Yo estoy trabajo en una escuela.'], 0, 'Đuôi -o đã chỉ ngôi “yo”.'],
    ['mc', 'Tôi sống ở Hà Nội được 5 năm rồi:', ['Vivo en Hanói desde hace cinco años.', 'He vivido en Hanói por cinco años.'], 0, 'Việc còn tiếp diễn → hiện tại + desde hace (câu 2 không sai hẳn nhưng kém tự nhiên và dễ hiểu nhầm là đã kết thúc).'],
    ['in', 'Ustedes ___ (escribir) muy bien.', ['escriben'], 'ustedes dùng đuôi ngôi 3 số nhiều.']
  ],
  rel: ['irregulares-presente', 'ser-estar'], res: ['conjuga']
},
{
  id: 'irregulares-presente', cat: 'Động từ: hiện tại', t: 'Verbos irregulares en presente', vi: 'Động từ bất quy tắc ở hiện tại', lv: ['A1', 'A2'],
  sum: 'Bất quy tắc theo hệ thống: biến nguyên âm (e→ie, o→ue, e→i), ngôi yo đặc biệt (-go, -zco) và vài động từ hoàn toàn bất quy tắc.',
  core: 'Hầu hết “bất quy tắc” thật ra <b>có quy luật</b>: nguyên âm gốc biến đổi khi <b>mang trọng âm</b>. Vì <i>nosotros</i> và <i>vosotros</i> có trọng âm ở đuôi (<i>que-RE-mos</i>), gốc không đổi — tạo thành hình “chiếc ủng” trong bảng chia. Hiểu điều này giúp đoán đúng hàng trăm động từ.',
  use: 'Các động từ thông dụng nhất (ser, ir, tener, hacer, poder, querer…) đều bất quy tắc — thiếu chúng thì không nói được câu nào.',
  b: [
    { h: 'Biến đổi nguyên âm (hình “chiếc ủng”)', tb: [['', 'e → ie (querer)', 'o → ue (poder)', 'e → i (pedir, chỉ -ir)'], ['yo', '~quiero', '~puedo', '~pido'], ['tú', '~quieres', '~puedes', '~pides'], ['él', '~quiere', '~puede', '~pide'], ['nosotros', '~queremos', '~podemos', '~pedimos'], ['vosotros', '~queréis', '~podéis', '~pedís'], ['ellos', '~quieren', '~pueden', '~piden']], li: ['e → ie: pensar, empezar, entender, preferir, cerrar, sentir', 'o → ue: volver, dormir, encontrar, contar, costar, recordar; <b>jugar</b>: u → ue', 'e → i: repetir, servir, seguir, vestir, decir (digo)'] },
    { h: 'Ngôi yo đặc biệt', tb: [['Nhóm', 'Động từ → yo'], ['-go', '~hacer → hago, poner → pongo, salir → salgo, traer → traigo, caer → caigo'], ['-go + biến nguyên âm', '~tener → tengo / tienes; venir → vengo / vienes; decir → digo / dices'], ['-zco', '~conocer → conozco, conducir → conduzco, traducir → traduzco, parecer → parezco'], ['khác', '~dar → doy, ver → veo, saber → sé, caber → quepo'], ['-uir thêm y', '~construir → construyo, construyes…; huir → huyo'], ['chính tả', '~coger → cojo; elegir → elijo; seguir → sigo; vencer → venzo']] },
    { h: 'Hoàn toàn bất quy tắc', tb: [['', 'ser', 'estar', 'ir', 'haber', 'oír'], ['yo', '~soy', '~estoy', '~voy', '~he', '~oigo'], ['tú', '~eres', '~estás', '~vas', '~has', '~oyes'], ['él', '~es', '~está', '~va', '~ha (hay)', '~oye'], ['nosotros', '~somos', '~estamos', '~vamos', '~hemos', '~oímos'], ['vosotros', '~sois', '~estáis', '~vais', '~habéis', '~oís'], ['ellos', '~son', '~están', '~van', '~han', '~oyen']], tip: 'Học bằng câu, không học bảng rời: <i>Hago la cena, pongo la mesa y salgo a pasear.</i>' }
  ],
  err: [['Yo sabo', 'Yo sé', 'saber → sé ở ngôi yo.'], ['Yo conoco a tu hermana.', 'Conozco a tu hermana.', 'Nhóm -zco.'], ['Nosotros podemos → nosotros puedemos', 'podemos', 'nosotros/vosotros không biến nguyên âm.'], ['Juego al fútbol → jugo', 'juego', 'jugar: u → ue.']],
  q: [
    ['in', 'Yo no ___ (saber) la respuesta.', ['sé'], 'saber → sé (có dấu để phân biệt với đại từ se).'],
    ['in', '¿A qué hora ___ (empezar) la clase?', ['empieza'], 'e → ie.'],
    ['in', 'Nosotros ___ (volver) a casa a las ocho.', ['volvemos'], 'nosotros không biến nguyên âm.'],
    ['in', 'Yo ___ (hacer) deporte los sábados.', ['hago'], 'Nhóm -go.'],
    ['in', 'Ellos siempre ___ (pedir) paella.', ['piden'], 'e → i (động từ -ir).'],
    ['in', 'Yo ___ (conducir) al trabajo.', ['conduzco'], 'Nhóm -zco.'],
    ['in', 'Mi hijo ___ (dormir) nueve horas.', ['duerme'], 'o → ue.'],
    ['in', 'Yo ___ (tener) dos hermanos.', ['tengo'], 'tener → tengo, tienes.']
  ],
  rel: ['presente-indicativo'], res: ['conjuga']
},
{
  id: 'ser-estar', cat: 'Động từ cốt lõi', t: 'Ser y estar', vi: 'Hai động từ “là / thì / ở”', lv: ['A1', 'A2', 'B1', 'B2'],
  sum: 'SER định danh, phân loại; ESTAR chỉ vị trí, trạng thái, kết quả. Quy tắc “vĩnh viễn / tạm thời” là một bẫy.',
  core: '<b>SER</b> trả lời câu hỏi “X <i>là gì / là ai / thuộc loại nào</i>?” — đặt chủ thể vào một <b>loại</b>, nêu đặc tính được coi là bản chất, nhận dạng. <b>ESTAR</b> (từ tiếng Latinh <i>stare</i> = đứng) trả lời “X <i>đang ở đâu / đang thế nào</i>?” — <b>vị trí</b>, <b>trạng thái</b> so với một chuẩn, <b>kết quả</b> của một biến đổi. Vì thế <i>está muerto</i> (chết là vĩnh viễn nhưng là trạng thái kết quả) và <i>es joven</i> (trẻ là tạm thời nhưng là sự phân loại).',
  use: 'Mô tả người – vật – nơi chốn, nói cảm xúc, vị trí, giờ giấc, nghề nghiệp; ở B2–C1 dùng sự đối lập ser/estar để tạo sắc thái (<i>¡Qué guapa estás hoy!</i>).',
  b: [
    { h: 'SER: định danh và phân loại', ex: [['Soy Lan y soy vietnamita.', 'Tôi là Lan, người Việt Nam.', 'danh tính, quốc tịch'], ['Mi padre es abogado.', 'Bố tôi là luật sư.', 'nghề nghiệp'], ['La mesa es de madera.', 'Cái bàn bằng gỗ.', 'chất liệu'], ['Somos de Hanói.', 'Chúng tôi đến từ Hà Nội.', 'nguồn gốc'], ['Hoy es lunes y son las cinco.', 'Hôm nay thứ Hai, bây giờ là 5 giờ.', 'thời gian'], ['La fiesta es en mi casa.', 'Bữa tiệc diễn ra ở nhà tôi.', '<b>sự kiện</b> diễn ra ở đâu → ser'], ['Este libro es de Ana.', 'Cuốn sách này của Ana.', 'sở hữu'], ['Son veinte euros.', 'Tổng cộng 20 euro.', 'tổng giá']] },
    { h: 'ESTAR: vị trí, trạng thái, kết quả', ex: [['Hanói está en el norte de Vietnam.', 'Hà Nội ở miền Bắc Việt Nam.', 'vị trí của người/vật'], ['Estoy cansada pero contenta.', 'Tôi mệt nhưng vui.', 'trạng thái'], ['La tienda está cerrada.', 'Cửa hàng đang đóng cửa.', 'kết quả của hành động đóng'], ['Estamos estudiando.', 'Chúng tôi đang học.', 'estar + gerundio'], ['¡Qué rica está la sopa!', 'Món súp (này/hôm nay) ngon quá!', 'cảm nhận trực tiếp'], ['Está de camarero este verano.', 'Hè này anh ấy làm phục vụ (tạm thời).', 'estar de + công việc tạm thời'], ['Mi abuelo está muerto.', 'Ông tôi đã mất.', 'trạng thái kết quả — dù “vĩnh viễn”']] },
    { h: 'Tính từ đổi nghĩa theo ser / estar', tb: [['ser', 'estar'], ['~ser listo — thông minh', '~estar listo — sẵn sàng'], ['~ser aburrido — nhàm chán', '~estar aburrido — đang chán'], ['~ser malo — xấu, dở', '~estar malo — ốm; (món ăn) dở'], ['~ser rico — giàu', '~estar rico — ngon'], ['~ser verde — màu xanh lá', '~estar verde — còn xanh, chưa chín; non kinh nghiệm'], ['~ser vivo — lanh lợi', '~estar vivo — còn sống'], ['~ser orgulloso — kiêu ngạo', '~estar orgulloso de — tự hào về'], ['~ser atento — chu đáo', '~estar atento — chú ý']] },
    { h: 'Cùng tính từ, khác góc nhìn (B2)', p: 'Với tính từ mô tả, <b>ser</b> = nhận xét như đặc điểm vốn có; <b>estar</b> = nhận xét so với chuẩn/so với lần trước, ấn tượng tức thời.', ex: [['Marta es guapa.', 'Marta xinh (vốn dĩ).'], ['¡Marta está guapísima hoy!', 'Hôm nay Marta xinh quá!', 'khác với thường ngày'], ['Tu hijo es muy alto.', 'Con bạn cao thật.', 'phân loại: thuộc loại người cao'], ['¡Qué alto está tu hijo!', 'Con bạn lớn nhanh quá!', 'so với lần trước gặp']] }
  ],
  err: [['Estoy profesor.', 'Soy profesor.', 'Nghề nghiệp là phân loại → ser (trừ <i>estar de</i> + công việc tạm thời).'], ['La reunión está en la sala 3.', 'La reunión es en la sala 3.', 'Sự kiện diễn ra ở đâu → ser.'], ['Soy cansado.', 'Estoy cansado.', 'Trạng thái → estar.'], ['Mi abuela es muerta.', 'Mi abuela está muerta.', 'Đừng dùng quy tắc “vĩnh viễn”.']],
  reg: 'Ở Mexico và nhiều nước Mỹ Latinh, <i>estar</i> + tính từ được dùng rộng hơn để bày tỏ ấn tượng: <i>¡Está bien bonito tu pueblo!</i>, trong khi người Tây Ban Nha thường nói <i>Tu pueblo es muy bonito</i>. Đây là xu hướng, không phải quy tắc tuyệt đối.',
  q: [
    ['mc', 'Mi hermana ___ enfermera.', ['es', 'está'], 0, 'Nghề nghiệp → ser.'],
    ['mc', 'El concierto ___ en el estadio.', ['es', 'está'], 0, 'Sự kiện diễn ra → ser.'],
    ['mc', 'Las llaves ___ en la mesa.', ['son', 'están'], 1, 'Vị trí của vật → estar.'],
    ['mc', 'No puedo salir, ___ muy cansada.', ['soy', 'estoy'], 1, 'Trạng thái → estar.'],
    ['mc', '¿___ lista? Nos vamos ya. (sẵn sàng chưa?)', ['Eres', 'Estás'], 1, 'estar listo = sẵn sàng; ser listo = thông minh.'],
    ['mc', 'Este plátano todavía ___ verde.', ['es', 'está'], 1, 'Chưa chín → estar verde.'],
    ['mc', 'Mi abuelo ___ muerto desde 2010.', ['es', 'está'], 1, 'Trạng thái kết quả → estar.'],
    ['in', '___ (ser/estar, presente) las diez y media.', ['Son'], 'Giờ giấc → ser (số nhiều với giờ > 1).'],
    ['mc', 'Mi profesor ___ muy aburrido: siempre habla de lo mismo.', ['es', 'está'], 0, 'Đặc điểm (nhàm chán) → ser aburrido.']
  ],
  rel: ['haber-tener', 'pasiva-se'], res: ['dpd', 'kwiziq']
},
{
  id: 'haber-tener', cat: 'Động từ cốt lõi', t: 'Haber, hay, tener (y estar)', vi: 'Các nghĩa “có” và trợ động từ haber', lv: ['A1', 'A2', 'B1'],
  sum: 'hay = tồn tại cái chưa xác định; estar = vị trí cái đã xác định; tener = sở hữu, cảm giác; haber + phân từ = thì kép.',
  core: 'Tiếng Việt dùng một chữ “có” cho cả <b>tồn tại</b> (“có một ngân hàng gần đây”) và <b>sở hữu</b> (“tôi có xe”). Tiếng Tây Ban Nha tách: <b>hay</b> (dạng vô nhân xưng của <i>haber</i>) cho tồn tại của cái <b>chưa xác định</b>, <b>tener</b> cho sở hữu. Khi đối tượng đã xác định, câu hỏi không còn là “có hay không” mà là “ở đâu” → <b>estar</b>.',
  use: 'Hỏi đường, mô tả nơi chốn, nói tuổi tác, cảm giác (đói, lạnh, sợ), nghĩa vụ (tener que, hay que).',
  b: [
    { h: 'hay vs. está / están', ex: [['Hay un banco cerca de aquí.', 'Gần đây có một ngân hàng.', 'chưa xác định → hay'], ['El banco está en la plaza.', 'Ngân hàng (đó) ở quảng trường.', 'đã xác định → estar'], ['Hay tres estudiantes nuevos.', 'Có ba sinh viên mới.', 'hay + số / mucho / algún / danh từ không mạo từ'], ['¿Dónde está mi móvil?', 'Điện thoại của tôi đâu?', 'Không nói <i>¿Dónde hay mi móvil?</i>']] },
    { h: 'haber vô nhân xưng luôn số ít', ex: [['Había muchas personas en la fiesta.', 'Có rất nhiều người ở bữa tiệc.', 'Không nói <i>habían</i>'], ['Hubo dos accidentes ayer.', 'Hôm qua có hai vụ tai nạn.'], ['Va a haber cambios.', 'Sẽ có thay đổi.'], ['Ha habido muchos problemas.', 'Đã có nhiều vấn đề.']] },
    { h: 'tener: sở hữu, tuổi, cảm giác, nghĩa vụ', tb: [['Cấu trúc', 'Nghĩa'], ['~tener 25 años', '25 tuổi'], ['~tener hambre / sed / sueño', 'đói / khát / buồn ngủ'], ['~tener frío / calor / miedo / prisa', 'lạnh / nóng / sợ / vội'], ['~tener razón / suerte', 'đúng / may mắn'], ['~tener ganas de + inf.', 'muốn, thèm làm gì'], ['~tener que + inf.', 'phải (nghĩa vụ của một người cụ thể)'], ['~hay que + inf.', 'cần phải (nói chung, không chỉ ai)'], ['~deber + inf. / deber de + inf.', 'nên (nghĩa vụ đạo đức) / chắc là (phỏng đoán)']] },
    { h: 'haber + phân từ: thì kép', ex: [['He terminado el informe.', 'Tôi vừa làm xong báo cáo.', 'pretérito perfecto — xem [[preterito-perfecto]]'], ['Cuando llegué, ya habían cenado.', 'Khi tôi đến, họ đã ăn tối rồi.', 'pluscuamperfecto']] }
  ],
  err: [['Habían muchos coches.', 'Había muchos coches.', 'haber vô nhân xưng không chia số nhiều.'], ['Soy 25 años.', 'Tengo 25 años.', 'Tuổi dùng tener.'], ['Estoy hambre.', 'Tengo hambre.', 'Cảm giác cơ thể: tener + danh từ.'], ['Hay mi libro en la mesa.', 'Mi libro está en la mesa.', 'Đã xác định → estar.']],
  reg: 'Dạng số nhiều <i>habían muchas personas</i> rất phổ biến trong khẩu ngữ ở nhiều nước Mỹ Latinh và một số vùng Tây Ban Nha, nhưng theo <i>Diccionario panhispánico de dudas</i> chuẩn mực văn viết yêu cầu số ít. Khi thi DELE/SIELE và trong văn bản trang trọng: luôn dùng số ít.',
  q: [
    ['mc', '¿___ una farmacia por aquí?', ['Hay', 'Está'], 0, 'Chưa xác định → hay.'],
    ['mc', 'La farmacia ___ al lado del banco.', ['hay', 'está'], 1, 'Đã xác định → está.'],
    ['mc', 'Ayer ___ mucha gente en el concierto.', ['había', 'habían'], 0, 'Vô nhân xưng → số ít.'],
    ['in', 'Mi hija ___ (tener) siete años.', ['tiene'], 'Tuổi → tener.'],
    ['mc', 'Para entrar ___ presentar el pasaporte.', ['hay que', 'tiene que'], 0, 'Quy định chung, không chỉ ai → hay que.'],
    ['in', 'No he comido nada, ___ mucha hambre. (yo, tener)', ['tengo'], 'tener hambre.'],
    ['mc', 'No contesta. ___ estar dormido. (phỏng đoán)', ['Debe de', 'Tiene que'], 0, '<i>deber de</i> + inf. = phỏng đoán (khẩu ngữ hay dùng cả <i>debe</i>).']
  ],
  rel: ['ser-estar', 'preterito-perfecto'], res: ['dpd']
},
{
  id: 'gustar', cat: 'Động từ cốt lõi', t: 'Gustar y verbos similares', vi: 'Gustar và các động từ “ngược”', lv: ['A1', 'A2'],
  sum: 'Vật được thích là chủ ngữ; người thích là tân ngữ gián tiếp (me, te, le…). Động từ hòa hợp với vật được thích.',
  core: '<i>Gustar</i> nghĩa gốc là “<b>làm cho ai hài lòng</b>”. <i>Me gusta el café</i> = “cà phê làm tôi thích”. Vì vậy cà phê là <b>chủ ngữ</b> và động từ chia theo nó: <i>me gust<b>an</b> los libros</i>. Hiểu cách này thì cả nhóm <i>encantar, interesar, doler, molestar, faltar…</i> đều trở nên logic.',
  use: 'Nói sở thích, cảm nhận, đau ốm, thiếu thốn, ấn tượng về người khác (<i>me cae bien</i>).',
  b: [
    { h: 'Cấu trúc', tb: [['(A + người)', 'Đại từ', 'Động từ', 'Chủ ngữ'], ['~(A mí)', '~me', '~gusta', '~el chocolate / bailar'], ['~(A ti)', '~te', '~gustan', '~los gatos'], ['~(A él / ella / usted)', '~le', '~encanta', '~la música'], ['~(A nosotros)', '~nos', '~interesa', '~la historia'], ['~(A vosotros)', '~os', '~duelen', '~los pies'], ['~(A ellos / ustedes)', '~les', '~molesta', '~el ruido']], tip: '<i>A mí, a ti…</i> dùng để nhấn mạnh hoặc đối lập: <i>A mí me gusta, pero a él no.</i> Với danh từ thì bắt buộc: <i>A mi madre le gusta…</i>' },
    { h: 'Các động từ cùng kiểu', ex: [['Me encanta este barrio.', 'Tôi cực thích khu này.'], ['Me duelen las muelas.', 'Tôi đau răng hàm.'], ['Nos falta tiempo.', 'Chúng tôi thiếu thời gian.'], ['Me quedan cinco euros.', 'Tôi còn lại 5 euro.'], ['¿Qué te parece la idea?', 'Bạn thấy ý tưởng thế nào?'], ['Tu primo me cae muy bien.', 'Tôi thấy anh họ bạn rất dễ mến.', 'caer bien/mal = ấn tượng về người'], ['¿Te apetece un café?', 'Bạn có muốn uống cà phê không?', 'rất phổ biến ở Tây Ban Nha']] },
    { h: 'Đồng tình – phản đối', ex: [['— Me gusta el jazz. — A mí también.', '— Tôi thích jazz. — Tôi cũng vậy.'], ['— No me gusta madrugar. — A mí tampoco.', '— Tôi không thích dậy sớm. — Tôi cũng không.'], ['— Me encanta el picante. — Pues a mí no.', '— Tôi mê đồ cay. — Tôi thì không.']] },
    { h: 'Cẩn thận: gustar với người', p: '<i>Me gustas</i> nghĩa là “anh/em thích em/anh” theo nghĩa <b>bị hấp dẫn</b>. Với bạn bè, đồng nghiệp hãy nói <i>Me caes bien</i>.', ex: [['Me gustas mucho.', 'Anh rất thích em.', 'sắc thái tình cảm'], ['Me caes genial.', 'Mình thấy cậu dễ mến lắm.', 'tình bạn']] }
  ],
  err: [['Yo gusto el café.', 'Me gusta el café.', 'Người thích không phải chủ ngữ.'], ['Me gusta los perros.', 'Me gustan los perros.', 'Động từ hòa hợp với chủ ngữ số nhiều.'], ['Me gustan bailar y cantar.', 'Me gusta bailar y cantar.', 'Động từ nguyên mẫu (kể cả nhiều cái) → số ít.'], ['A Juan gusta el fútbol.', 'A Juan le gusta el fútbol.', 'Luôn cần đại từ le.']],
  reg: '<i>Apetecer</i> rất Tây Ban Nha; ở Mexico người ta hay nói <i>¿Se te antoja un café?</i> hoặc đơn giản <i>¿Quieres un café?</i> Ở Argentina: <i>¿Querés un café?</i>',
  q: [
    ['in', 'A mis padres les ___ (gustar) viajar.', ['gusta'], 'Chủ ngữ là động từ nguyên mẫu → số ít.'],
    ['in', '¿Te ___ (gustar) las películas coreanas?', ['gustan'], 'Chủ ngữ số nhiều.'],
    ['mc', 'A Laura ___ encanta el teatro.', ['le', 'la', 'se'], 0, 'Tân ngữ gián tiếp ngôi 3: le.'],
    ['in', 'Me ___ (doler) la espalda.', ['duele'], 'la espalda số ít; doler: o → ue.'],
    ['mc', '— No me gustan los lunes. — A mí ___.', ['tampoco', 'también', 'sí'], 0, 'Đồng tình với câu phủ định → tampoco.'],
    ['mc', 'Bạn muốn nói “Tôi thấy đồng nghiệp mới dễ mến”:', ['Mi nuevo compañero me cae bien.', 'Me gusta mi nuevo compañero.'], 0, '“Me gusta” với người có thể mang nghĩa bị hấp dẫn.'],
    ['in', 'Nos ___ (faltar) dos sillas.', ['faltan'], 'dos sillas là chủ ngữ số nhiều.']
  ],
  rel: ['pronombres-objeto'], res: ['kwiziq']
},
{
  id: 'reflexivos', cat: 'Động từ cốt lõi', t: 'Verbos reflexivos y pronominales', vi: 'Động từ phản thân và động từ có “se”', lv: ['A2', 'B1', 'B2'],
  sum: 'me/te/se/nos/os/se: hành động quay về chủ thể, tương hỗ, thay đổi trạng thái, đổi nghĩa, và “se” của sự cố ngoài ý muốn.',
  core: 'Đại từ phản thân không chỉ có nghĩa “tự làm cho mình”. Nó đánh dấu rằng <b>chủ thể bị cuốn vào chính hành động</b>: tự tác động (<i>lavarse</i>), thay đổi trạng thái bên trong (<i>enfadarse</i>), hay chuyển từ hành động có chủ đích sang biến cố (<i>dormir</i> → <i>dormirse</i> = thiếp đi). Nhờ vậy nhiều động từ <b>đổi nghĩa</b> khi thêm <i>se</i>.',
  use: 'Kể thói quen hằng ngày, cảm xúc, sự cố (<i>se me olvidó</i>) một cách tự nhiên và tế nhị.',
  b: [
    { h: 'Phản thân và tương hỗ', ex: [['Me levanto a las siete y me ducho.', 'Tôi dậy lúc 7 giờ và tắm.'], ['Me lavo los dientes.', 'Tôi đánh răng.', 'không dùng <i>mis dientes</i>'], ['Mis padres se quieren mucho.', 'Bố mẹ tôi rất thương nhau.', 'tương hỗ'], ['Nos escribimos cada semana.', 'Chúng tôi viết thư cho nhau mỗi tuần.']] },
    { h: 'Thay đổi trạng thái, cảm xúc', ex: [['Se enfadó conmigo.', 'Anh ấy giận tôi.'], ['Me puse nerviosa en la entrevista.', 'Tôi trở nên lo lắng trong buổi phỏng vấn.'], ['Me alegro de verte.', 'Mình mừng được gặp cậu.'], ['Se quedó dormido en el sofá.', 'Anh ấy ngủ quên trên sofa.']] },
    { h: 'Động từ đổi nghĩa khi có se', tb: [['Không se', 'Có se'], ['~ir — đi', '~irse — rời đi, đi khỏi'], ['~dormir — ngủ', '~dormirse — thiếp đi; ngủ quên'], ['~quedar — hẹn gặp; còn lại', '~quedarse — ở lại'], ['~parecer — có vẻ', '~parecerse a — giống ai'], ['~acordar — thỏa thuận', '~acordarse de — nhớ'], ['~despedir — sa thải; tiễn', '~despedirse de — chào tạm biệt'], ['~llevar — mang', '~llevarse bien con — hòa hợp với'], ['~negar — phủ nhận', '~negarse a — từ chối']] },
    { h: '“Se” của sự cố ngoài ý muốn (B1–B2)', p: 'Cấu trúc <b>se + đại từ gián tiếp + động từ + vật</b> biến người làm thành <b>người chịu ảnh hưởng</b>: sự việc “tự xảy ra với tôi”. Người bản xứ dùng thường xuyên để nói về sự cố mà không tự buộc tội.', ex: [['Se me cayó el vaso.', 'Cái cốc tuột khỏi tay tôi.', 'động từ hòa hợp với vật'], ['Se nos olvidaron las entradas.', 'Chúng tôi quên mất vé.'], ['Se le rompieron las gafas.', 'Kính của anh ấy bị vỡ.'], ['¿Se te ha perdido algo?', 'Bạn bị mất gì à?']] },
    { h: 'Vị trí đại từ', p: 'Đứng <b>trước</b> động từ chia; <b>gắn sau</b> động từ nguyên mẫu, gerundio và mệnh lệnh khẳng định (thêm dấu nếu cần giữ trọng âm).', ex: [['Me voy a duchar. = Voy a ducharme.', 'Tôi sắp đi tắm.'], ['Estoy duchándome. = Me estoy duchando.', 'Tôi đang tắm.'], ['¡Siéntate! / ¡No te sientes!', 'Ngồi xuống! / Đừng ngồi!']] }
  ],
  err: [['Yo llamo Minh.', 'Me llamo Minh.', 'llamarse = tên là.'], ['Me lavo mis manos.', 'Me lavo las manos.', 'Đại từ đã cho biết của ai.'], ['Me acuerdo mi infancia.', 'Me acuerdo de mi infancia. / Recuerdo mi infancia.', '<i>acordarse</i> cần <i>de</i>; <i>recordar</i> thì không.'], ['Me fui a la playa todos los veranos.', 'Iba a la playa todos los veranos.', '<i>irse</i> nhấn mạnh sự rời đi; với thói quen dùng <i>ir</i> (và imperfecto).']],
  q: [
    ['in', 'Mi hermano ___ (llamarse) Tuấn.', ['se llama'], 'llamarse.'],
    ['mc', 'Ya es tarde, ___ a casa. (chúng tôi đi về đây)', ['nos vamos', 'vamos'], 0, 'irse = rời đi.'],
    ['mc', 'Ayer ___ en el cine. (tôi ngủ quên)', ['me dormí', 'dormí'], 0, 'dormirse = thiếp đi.'],
    ['mc', 'Tú ___ mucho a tu madre.', ['te pareces', 'pareces'], 0, 'parecerse a = giống ai.'],
    ['in', '¡Uy! ___ cayó el café. (cà phê rơi khỏi tay tôi — se + đại từ)', ['se me'], 'se + me + động từ.'],
    ['in', 'Estoy ___ (vestirse, yo, gerundio có đại từ gắn sau).', ['vistiéndome'], 'vestir → vistiendo; gắn me và thêm dấu.'],
    ['mc', 'No ___ de comprar pan. (tôi không nhớ)', ['me acordé', 'acordé'], 0, 'acordarse de = nhớ.']
  ],
  rel: ['pronombres-objeto', 'pasiva-se'], res: ['kwiziq']
},
{
  id: 'pronombres-objeto', cat: 'Đại từ', t: 'Pronombres de objeto directo e indirecto', vi: 'Đại từ tân ngữ trực tiếp, gián tiếp, kết hợp', lv: ['A2', 'B1', 'B2'],
  sum: 'lo/la/los/las (trực tiếp), le/les (gián tiếp); vị trí trước động từ chia; le/les + lo/la → se lo/se la.',
  core: 'Tân ngữ <b>trực tiếp</b> là cái/ai bị hành động tác động trực tiếp (<i>Compro <u>el pan</u></i> → <i><b>lo</b> compro</i>). Tân ngữ <b>gián tiếp</b> là người nhận, người hưởng lợi hay chịu ảnh hưởng (<i>Doy el pan <u>a Ana</u></i> → <i><b>le</b> doy el pan</i>). Người bản xứ thay danh từ bằng đại từ liên tục để tránh lặp — dùng thành thạo là dấu hiệu rõ nhất của trình độ A2 vững.',
  use: 'Hội thoại tự nhiên không lặp từ: <i>— ¿Has visto a Pedro? — Sí, lo vi ayer.</i>',
  b: [
    { h: 'Bảng đại từ', tb: [['Ngôi', 'Trực tiếp (CD)', 'Gián tiếp (CI)'], ['yo', '~me', '~me'], ['tú', '~te', '~te'], ['él / ella / usted', '~lo / la', '~le'], ['nosotros', '~nos', '~nos'], ['vosotros', '~os', '~os'], ['ellos / ellas / ustedes', '~los / las', '~les']] },
    { h: 'Vị trí', ex: [['Lo compro mañana.', 'Mai tôi mua nó.', 'trước động từ chia'], ['Voy a comprarlo. = Lo voy a comprar.', 'Tôi sẽ mua nó.'], ['Estoy leyéndolo. = Lo estoy leyendo.', 'Tôi đang đọc nó.'], ['Cómpralo. / No lo compres.', 'Mua nó đi. / Đừng mua.', 'mệnh lệnh khẳng định: gắn sau']] },
    { h: 'Kết hợp: gián tiếp trước trực tiếp; le → se', ex: [['¿El libro? Te lo presto.', 'Cuốn sách à? Tớ cho cậu mượn.'], ['¿Las flores? Se las di a mi madre.', 'Hoa à? Tôi tặng mẹ rồi.', '<i>le las</i> → <i>se las</i>; “se” này không phải phản thân'], ['Dígaselo usted.', 'Ông/bà hãy nói điều đó với anh ấy.']] },
    { h: 'Lặp tân ngữ (rất tự nhiên)', ex: [['A Juan le di el libro.', 'Tôi đưa sách cho Juan.', 'Với “a + danh từ”, CI gần như luôn được lặp bằng le'], ['El informe lo terminé ayer.', 'Bản báo cáo thì tôi làm xong hôm qua rồi.', 'CD đứng đầu câu bắt buộc lặp bằng lo/la'], ['A mí no me lo dijeron.', 'Họ không nói với tôi điều đó.']] },
    { h: 'Leísmo, laísmo (B2)', p: 'Ở miền trung và bắc Tây Ban Nha, nhiều người dùng <i>le</i> cho tân ngữ trực tiếp chỉ <b>người nam số ít</b>: <i>A Juan <b>le</b> vi ayer</i>. RAE chấp nhận dạng này (leísmo de persona). <b>Laísmo</b> (<i>la</i> dijo la verdad) bị coi là sai.', ex: [['A tu hermano lo vi en el parque.', 'Tôi thấy anh bạn ở công viên.', 'chuẩn chung, phổ biến ở Mỹ Latinh'], ['A tu hermano le vi en el parque.', 'Tôi thấy anh bạn ở công viên.', 'leísmo chấp nhận được, rất phổ biến ở Madrid', 'ES']] }
  ],
  err: [['Le lo doy.', 'Se lo doy.', 'le/les + lo/la → se.'], ['Quiero lo.', 'Lo quiero. / Quiero comprarlo.', 'Đại từ không đứng sau động từ chia.'], ['La dije la verdad.', 'Le dije la verdad.', 'Laísmo: “a ella” là tân ngữ gián tiếp → le.'], ['Lo doy a ella.', 'Se lo doy (a ella).', 'Cần CI le → se.']],
  q: [
    ['mc', '— ¿Compraste el pan? — Sí, ___ compré.', ['lo', 'le', 'la'], 0, 'el pan: CD giống đực → lo.'],
    ['mc', '— ¿Viste a Lucía? — Sí, ___ vi ayer.', ['la', 'le', 'lo'], 0, 'Lucía: CD giống cái → la.'],
    ['in', '¿Las llaves? ___ ___ di a tu padre. (2 từ)', ['se las'], 'le + las → se las.'],
    ['mc', 'Voy a ___ mañana. (llamar + a ti)', ['llamarte', 'te llamar'], 0, 'Gắn sau động từ nguyên mẫu.'],
    ['mc', 'A mis abuelos ___ escribo cartas.', ['les', 'los'], 0, 'Người nhận thư → CI les.'],
    ['in', 'Câu khẳng định của “No me lo digas”:', ['dímelo'], 'Mệnh lệnh khẳng định: gắn sau, CI trước CD, thêm dấu.'],
    ['mc', 'El coche nuevo ___ compramos el mes pasado.', ['lo', '—'], 0, 'CD đứng đầu câu → bắt buộc lặp bằng lo.']
  ],
  rel: ['gustar', 'reflexivos', 'imperativo'], res: ['dpd', 'kwiziq']
},
{
  id: 'preguntas-negacion', cat: 'Câu cơ bản', t: 'Preguntas y negación', vi: 'Câu hỏi và phủ định', lv: ['A1', 'A2'],
  sum: 'Từ để hỏi có dấu; ¿qué? vs ¿cuál?; phủ định kép bắt buộc (no … nada / nadie / nunca).',
  core: 'Tiếng Tây Ban Nha báo hiệu câu hỏi <b>ngay từ đầu</b> bằng dấu ¿ và bằng <b>ngữ điệu</b>, không cần trợ từ “không, à, chứ”. Phủ định dùng <b>phủ định kép</b>: khi từ phủ định (nada, nadie, nunca…) đứng sau động từ, <i>no</i> vẫn phải có trước động từ — logic giống tiếng Việt “không thấy <b>gì</b>”.',
  use: 'Hỏi thông tin, kiểm tra hiểu biết, từ chối và phủ nhận tự nhiên.',
  b: [
    { h: 'Từ để hỏi (luôn có dấu)', tb: [['Từ', 'Nghĩa', 'Ví dụ'], ['~qué', 'gì, cái gì', '~¿Qué haces?'], ['~quién / quiénes', 'ai', '~¿Quién es ella?'], ['~cuál / cuáles', 'cái nào', '~¿Cuál prefieres?'], ['~dónde / adónde', 'ở đâu / đi đâu', '~¿Adónde vas?'], ['~cuándo', 'khi nào', '~¿Cuándo llegas?'], ['~cuánto/a/os/as', 'bao nhiêu', '~¿Cuántos años tienes?'], ['~cómo', 'thế nào', '~¿Cómo estás?'], ['~por qué', 'tại sao', '~¿Por qué no vienes? — Porque estoy cansado.']], tip: 'Câu hỏi gián tiếp vẫn giữ dấu: <i>No sé dónde vive.</i> Phân biệt: <i>por qué</i> (tại sao), <i>porque</i> (bởi vì), <i>el porqué</i> (lý do).' },
    { h: '¿Qué es…? vs ¿Cuál es…?', ex: [['¿Qué es la paella?', 'Paella là gì?', 'hỏi định nghĩa'], ['¿Cuál es tu número de teléfono?', 'Số điện thoại của bạn là gì?', 'chọn trong một tập hợp → cuál'], ['¿Qué libro me recomiendas?', 'Bạn gợi ý cuốn sách nào?', 'trước danh từ: qué (ở Mỹ Latinh cũng nói <i>¿cuál libro?</i>)']] },
    { h: 'Phủ định kép', ex: [['No veo nada.', 'Tôi không thấy gì.'], ['No ha venido nadie. = Nadie ha venido.', 'Không ai đến.', 'từ phủ định đứng trước động từ thì bỏ no'], ['No voy nunca al gimnasio. = Nunca voy…', 'Tôi chẳng bao giờ đi gym.'], ['— No me gusta. — A mí tampoco.', '— Tôi không thích. — Tôi cũng không.'], ['No tengo ningún problema.', 'Tôi không có vấn đề gì cả.']] }
  ],
  err: [['¿Qué es tu nombre?', '¿Cuál es tu nombre? / ¿Cómo te llamas?', 'Chọn một trong các tên → cuál.'], ['Veo nada.', 'No veo nada.', 'Phủ định kép bắt buộc.'], ['¿Porque no vienes?', '¿Por qué no vienes?', 'Câu hỏi “tại sao” viết rời, có dấu.']],
  reg: 'Ở vùng Caribe (Cuba, Puerto Rico, Cộng hòa Dominica) thường giữ chủ ngữ trước động từ trong câu hỏi: <i>¿Qué tú quieres?</i> thay vì <i>¿Qué quieres (tú)?</i> — đúng chuẩn vùng, nhưng khi học nên dùng dạng chung.',
  q: [
    ['mc', '¿___ es la capital de Colombia?', ['Cuál', 'Qué'], 0, 'Chọn một thành phố trong tập hợp → cuál.'],
    ['in', '¿___ (tại sao) estudias español?', ['Por qué'], 'Viết rời, có dấu.'],
    ['mc', 'No conozco a ___ en esta ciudad.', ['nadie', 'alguien'], 0, 'Phủ định kép: no … nadie.'],
    ['mc', '¿___ hermanos tienes?', ['Cuántos', 'Cuántas'], 0, 'hermanos giống đực số nhiều.'],
    ['mc', 'Nunca ___ carne.', ['como', 'no como'], 0, 'nunca đứng trước động từ → không cần no.'],
    ['in', 'No sé ___ (ở đâu) está la estación.', ['dónde'], 'Câu hỏi gián tiếp vẫn có dấu.']
  ],
  rel: ['articulos'], res: []
},
{
  id: 'preposiciones', cat: 'Câu cơ bản', t: 'Preposiciones', vi: 'Giới từ và động từ đi với giới từ cố định', lv: ['A1', 'A2', 'B1', 'B2'],
  sum: 'a (hướng, giờ, “a” chỉ người), en (vị trí tĩnh, phương tiện), de (nguồn gốc, sở hữu, chất liệu); hàng chục động từ có giới từ cố định.',
  core: 'Giới từ là nơi tiếng mẹ đẻ “rò rỉ” nhiều nhất vì không có quy tắc dịch 1–1. Ba cặp cần nắm: <b>a</b> = chuyển động tới/điểm thời gian, <b>en</b> = ở trong/trên một không gian, <b>de</b> = xuất phát/thuộc về. Riêng <b>“a” chỉ người</b> đánh dấu tân ngữ trực tiếp là người cụ thể — tiếng Việt không có tương đương.',
  use: 'Chỉ đường, hẹn giờ, nói về phương tiện; ở B1–B2, dùng đúng giới từ cố định là điều phân biệt người nói tự nhiên.',
  b: [
    { h: 'a, en, de', ex: [['Voy a Sevilla en tren.', 'Tôi đi Sevilla bằng tàu.', 'a: hướng; en: phương tiện'], ['Voy a pie / a caballo.', 'Tôi đi bộ / cưỡi ngựa.', 'ngoại lệ: a pie, a caballo'], ['Estoy en casa.', 'Tôi đang ở nhà.', 'vị trí tĩnh: en (không phải <i>a casa</i>)'], ['La clase empieza a las nueve.', 'Lớp học bắt đầu lúc 9 giờ.'], ['Nos vemos en verano / en 2027.', 'Hẹn gặp vào mùa hè / năm 2027.'], ['Termino en dos horas.', 'Hai tiếng nữa tôi xong.', 'en + khoảng thời gian = trong vòng/sau'], ['Un vaso de agua, una mesa de madera, el coche de Ana', 'Một cốc nước, bàn gỗ, xe của Ana']] },
    { h: '“A” chỉ người', ex: [['Veo a mi madre.', 'Tôi nhìn thấy mẹ tôi.'], ['Busco a una enfermera. (một người cụ thể)', 'Tôi tìm (một) cô y tá (cụ thể).'], ['Busco una enfermera para mi abuelo.', 'Tôi tìm một y tá cho ông tôi.', 'người chưa xác định → thường không có a'], ['Quiero mucho a mi perro.', 'Tôi rất thương con chó của tôi.', 'con vật được nhân cách hóa']] },
    { h: 'Thời gian: desde / hasta / desde hace / hace', ex: [['Trabajo de nueve a cinco. = desde las nueve hasta las cinco.', 'Tôi làm từ 9 đến 5 giờ.'], ['Vivo aquí desde 2020.', 'Tôi sống ở đây từ năm 2020.'], ['Vivo aquí desde hace tres años.', 'Tôi sống ở đây được ba năm.'], ['Llegué hace tres días.', 'Tôi đến cách đây ba ngày.']] },
    { h: 'Động từ + giới từ cố định', tb: [['Động từ', 'Nghĩa', 'Ví dụ'], ['~pensar en', 'nghĩ về', '~Pienso en ti.'], ['~soñar con', 'mơ về', '~Sueño con viajar a Chile.'], ['~casarse con / enamorarse de', 'cưới / phải lòng', '~Se enamoró de su vecina.'], ['~depender de', 'phụ thuộc vào', '~Depende del tiempo.'], ['~tardar en', 'mất (bao lâu) để', '~Tardo una hora en llegar.'], ['~consistir en / insistir en', 'bao gồm / khăng khăng', '~Insiste en pagar.'], ['~contar con / confiar en', 'trông cậy vào / tin tưởng', '~Cuento contigo.'], ['~empezar a / aprender a', 'bắt đầu / học (làm gì)', '~Aprendí a nadar.'], ['~dejar de / tratar de', 'thôi / cố gắng', '~Dejé de fumar.']] }
  ],
  err: [['Estoy a casa.', 'Estoy en casa.', 'Vị trí tĩnh → en.'], ['Voy en pie.', 'Voy a pie.', 'Cụm cố định.'], ['Pienso de ti.', 'Pienso en ti.', 'pensar en = nghĩ về (pensar de = có ý kiến gì về: <i>¿Qué piensas de él?</i>).'], ['Visito mi abuela.', 'Visito a mi abuela.', '“A” chỉ người.'], ['en el lunes', 'el lunes', 'Ngày trong tuần không có en.']],
  q: [
    ['mc', 'Mañana voy ___ Barcelona.', ['a', 'en'], 0, 'Hướng tới → a.'],
    ['mc', 'Hoy vengo ___ bicicleta.', ['en', 'a'], 0, 'Phương tiện → en.'],
    ['mc', 'Conozco ___ tu profesor.', ['a', '—'], 0, 'Tân ngữ là người cụ thể → a.'],
    ['in', 'Siempre sueño ___ mi infancia.', ['con'], 'soñar con.'],
    ['in', 'Tardo veinte minutos ___ llegar a la oficina.', ['en'], 'tardar en.'],
    ['in', 'Estudio español desde ___ dos años.', ['hace'], 'desde hace + khoảng thời gian.'],
    ['mc', 'Mi carrera depende ___ este examen.', ['de', 'en'], 0, 'depender de.'],
    ['in', 'Por fin dejé ___ fumar.', ['de'], 'dejar de = thôi làm gì.']
  ],
  rel: ['por-para'], res: ['dpd']
},
{
  id: 'por-para', cat: 'Câu cơ bản', t: 'Por y para', vi: 'Hai giới từ “cho / vì / để”', lv: ['A2', 'B1', 'B2'],
  sum: 'PARA hướng tới đích (mục đích, người nhận, hạn chót, quan điểm); POR là nguyên nhân, đường đi qua, phương tiện, trao đổi, tác nhân.',
  core: 'Hãy hình dung một <b>mũi tên</b>. <b>PARA</b> nhìn về <b>phía trước</b>: điểm đến, mục tiêu, người nhận, hạn chót. <b>POR</b> nhìn về <b>phía sau hoặc xuyên qua</b>: lý do thúc đẩy, con đường đi qua, phương tiện, vật trao đổi, khoảng thời gian không chính xác. Cùng một câu có thể đúng với cả hai nhưng nghĩa khác: <i>Lo hice <b>para</b> ti</i> (tặng bạn) / <i>Lo hice <b>por</b> ti</i> (vì bạn, thay bạn).',
  use: 'Giải thích mục đích và lý do, nói hạn chót, cảm ơn, giá cả, bày tỏ ý kiến — xuất hiện trong hầu hết câu nói hằng ngày.',
  b: [
    { h: 'PARA → đích', ex: [['Estudio para aprobar el DELE.', 'Tôi học để đỗ DELE.', 'mục đích + động từ'], ['Este regalo es para ti.', 'Quà này dành cho bạn.', 'người nhận'], ['Mañana salgo para Lima.', 'Mai tôi lên đường đi Lima.', 'điểm đến'], ['Necesito el informe para el viernes.', 'Tôi cần báo cáo trước thứ Sáu.', 'hạn chót'], ['Para mí, es la mejor película.', 'Với tôi, đó là phim hay nhất.', 'quan điểm'], ['Para ser extranjero, hablas muy bien.', 'Là người nước ngoài mà bạn nói giỏi thật.', 'so với kỳ vọng'], ['Una taza para café', 'Cốc để uống cà phê', 'công dụng']] },
    { h: 'POR → nguyên nhân, đường đi, phương tiện, trao đổi', ex: [['Lo hago por mis hijos.', 'Tôi làm vì các con.', 'động cơ'], ['Cerraron por la lluvia.', 'Họ đóng cửa vì mưa.', 'nguyên nhân'], ['Paseamos por el centro.', 'Chúng tôi dạo quanh trung tâm.', 'đi qua, khắp'], ['Hablamos por teléfono.', 'Chúng tôi nói chuyện qua điện thoại.', 'phương tiện'], ['Lo compré por diez euros.', 'Tôi mua nó với giá 10 euro.', 'trao đổi'], ['Gracias por todo.', 'Cảm ơn vì mọi thứ.'], ['Nos vemos por la tarde.', 'Gặp nhau vào buổi chiều.', 'khoảng thời gian'], ['El Quijote fue escrito por Cervantes.', 'Don Quijote được viết bởi Cervantes.', 'tác nhân bị động'], ['Voy al gimnasio tres veces por semana.', 'Tôi đi gym 3 lần mỗi tuần.', 'tỷ lệ']] },
    { h: 'Cặp tương phản', tb: [['para', 'por'], ['~Trabajo para Google. — làm cho (nhân viên)', '~Trabajo por mi familia. — làm vì'], ['~para la mañana — trước/cho sáng mai', '~por la mañana — vào buổi sáng'], ['~Para mí, es fácil. — theo tôi', '~Por mí, vale. — tôi thì không phản đối'], ['~Voy para el centro. — hướng về', '~Voy por el centro. — đi qua/quanh']] }
  ],
  err: [['Gracias para todo.', 'Gracias por todo.', 'Cảm ơn vì lý do → por.'], ['Estudio español por trabajar en México.', 'Estudio español para trabajar en México.', 'Mục đích → para.'], ['Por mí, este libro es aburrido.', 'Para mí, este libro es aburrido.', 'Nêu ý kiến → para mí.']],
  q: [
    ['mc', 'Este paquete es ___ tu hermana.', ['para', 'por'], 0, 'Người nhận → para.'],
    ['mc', 'Te cambio mi bocadillo ___ tu fruta.', ['por', 'para'], 0, 'Trao đổi → por.'],
    ['mc', 'Ahorro dinero ___ comprar un piso.', ['para', 'por'], 0, 'Mục đích → para.'],
    ['mc', 'No salimos ___ la tormenta.', ['por', 'para'], 0, 'Nguyên nhân → por.'],
    ['mc', 'Tienes que terminarlo ___ el lunes.', ['para', 'por'], 0, 'Hạn chót → para.'],
    ['mc', 'Caminamos ___ la playa al atardecer.', ['por', 'para'], 0, 'Đi dọc/qua → por.'],
    ['mc', '___ ser tan joven, sabe muchísimo.', ['Para', 'Por'], 0, 'So với kỳ vọng → para.'],
    ['in', 'La novela fue traducida ___ un equipo de expertos.', ['por'], 'Tác nhân bị động → por.']
  ],
  rel: ['preposiciones', 'pasiva-se'], res: ['kwiziq', 'dpd']
}
);
