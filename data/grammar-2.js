/* Gramática II — các thì quá khứ, tương lai, điều kiện, cụm động từ, mệnh lệnh */
ES.grammar.push(
{
  id: 'preterito-perfecto', cat: 'Động từ: quá khứ', t: 'Pretérito perfecto', vi: 'Quá khứ hoàn thành (he hablado)', lv: ['A2', 'B1'],
  sum: 'haber (hiện tại) + phân từ. Hành động đã xảy ra trong một khung thời gian chưa kết thúc hoặc còn liên quan tới hiện tại.',
  core: 'Người nói đặt sự việc trong một <b>khung thời gian vẫn đang mở</b> và có chứa hiện tại: <i>hoy, esta semana, este año, en mi vida, ya, todavía no, alguna vez</i>. Câu hỏi ngầm là “<b>tính đến giờ</b> thì sao?”. Vì vậy <i>He estado en México</i> nói về kinh nghiệm sống, còn <i>Estuve en México en 2019</i> kể một sự kiện đã khép lại.',
  use: 'Kể kinh nghiệm (¿Has probado…?), nói việc đã làm/chưa làm hôm nay, báo tin mới.',
  b: [
    { h: 'Hình thức', tb: [['haber', '+ phân từ'], ['~he, has, ha, hemos, habéis, han', '~-ar → -ado (hablado); -er/-ir → -ido (comido, vivido)']], p: 'Phân từ bất quy tắc cần thuộc: <i>abierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto, cubierto, descubierto, resuelto</i>. Haber và phân từ <b>không tách rời</b>, phân từ không biến đổi.' },
    { h: 'Cách dùng', ex: [['Hoy he trabajado mucho.', 'Hôm nay tôi đã làm việc nhiều.', 'khung thời gian chưa kết thúc', 'ES'], ['¿Has estado alguna vez en Cuba?', 'Bạn đã bao giờ đến Cuba chưa?', 'kinh nghiệm'], ['Todavía no he terminado.', 'Tôi vẫn chưa xong.'], ['Ya he visto esa película.', 'Tôi xem phim đó rồi.'], ['¡Se ha roto la lavadora!', 'Máy giặt hỏng rồi!', 'tin mới, kết quả còn ở hiện tại']] }
  ],
  err: [['He comido ayer paella.', 'Ayer comí paella.', '“ayer” là khung đã đóng → indefinido.'], ['He escribido una carta.', 'He escrito una carta.', 'Phân từ bất quy tắc.'], ['He lo visto.', 'Lo he visto.', 'Đại từ đứng trước cả cụm haber + phân từ.'], ['Las cartas están escritas → Las he escritas.', 'Las he escrito.', 'Phân từ sau haber không hòa hợp.']],
  reg: 'Đây là điểm khác biệt lớn: ở <b>Tây Ban Nha</b> (đặc biệt miền trung) dùng perfecto cho mọi việc trong ngày: <i>Esta mañana he ido al médico</i>. Ở <b>phần lớn Mỹ Latinh</b> dùng indefinido: <i>Esta mañana fui al médico</i>, <i>¿Ya comiste?</i>. Perfecto ở Mỹ Latinh thường nhấn mạnh sự lặp lại/kéo dài tới hiện tại: <i>Últimamente he estado muy cansado</i>. Cả hai đều đúng trong vùng của mình.',
  q: [
    ['in', 'Esta semana ___ (yo, ir) dos veces al gimnasio.', ['he ido'], 'Khung “esta semana” chưa kết thúc.'],
    ['in', '¿___ (tú, ver) mis gafas?', ['Has visto'], 'visto bất quy tắc.'],
    ['in', 'Todavía no ___ (nosotros, hacer) los deberes.', ['hemos hecho'], 'hecho bất quy tắc.'],
    ['mc', '¿Alguna vez ___ ceviche?', ['has probado', 'probaste ayer'], 0, 'Kinh nghiệm → perfecto.'],
    ['in', 'Mis padres ___ (volver) de vacaciones.', ['han vuelto'], 'vuelto bất quy tắc.'],
    ['mc', 'Ayer ___ al cine con Ana.', ['fui', 'he ido'], 0, '“ayer” → indefinido (theo chuẩn Tây Ban Nha lẫn Mỹ Latinh).']
  ],
  rel: ['preterito-indefinido', 'pasados'], res: ['kwiziq', 'conjuga']
},
{
  id: 'preterito-indefinido', cat: 'Động từ: quá khứ', t: 'Pretérito indefinido', vi: 'Quá khứ đơn (hablé)', lv: ['A2', 'B1'],
  sum: 'Hành động hoàn tất trong một thời điểm/khoảng thời gian đã khép lại. Nhiều động từ thông dụng có gốc bất quy tắc “mạnh”.',
  core: 'Indefinido nhìn sự việc như <b>một khối trọn vẹn</b> có đầu – có cuối, đã khép lại. Trong câu chuyện, nó là “<b>động cơ</b>” đẩy diễn biến tiến lên: <i>Llegué, vi a Pedro y le saludé</i>.',
  use: 'Kể chuyện, tiểu sử, sự kiện lịch sử, những gì đã làm hôm qua/năm ngoái.',
  b: [
    { h: 'Động từ đều', tb: [['', 'hablar', 'comer', 'vivir'], ['yo', '~hablé', '~comí', '~viví'], ['tú', '~hablaste', '~comiste', '~viviste'], ['él / usted', '~habló', '~comió', '~vivió'], ['nosotros', '~hablamos', '~comimos', '~vivimos'], ['vosotros', '~hablasteis', '~comisteis', '~vivisteis'], ['ellos / ustedes', '~hablaron', '~comieron', '~vivieron']], tip: 'Dấu quyết định nghĩa: <i>hablo</i> (tôi nói) ≠ <i>habló</i> (anh ấy đã nói).' },
    { h: 'Gốc mạnh (không có dấu ở đuôi)', tb: [['Động từ', 'Gốc', 'yo / él / ellos'], ['tener, estar', '~tuv-, estuv-', '~tuve / tuvo / tuvieron'], ['poder, poner, saber', '~pud-, pus-, sup-', '~pude / puso / supieron'], ['hacer, querer, venir', '~hic-, quis-, vin-', '~hice / <b>hizo</b> / vinieron'], ['decir, traer, conducir', '~dij-, traj-, conduj-', '~dije / trajo / <b>dijeron</b> (không có i)'], ['ser = ir', '~fu-', '~fui, fuiste, fue, fuimos, fuisteis, fueron'], ['dar, ver', '~di-, vi-', '~di, diste, dio / vi, viste, vio']] },
    { h: 'Biến đổi khác', li: ['-ir biến nguyên âm ở ngôi 3: <i>pedir → pidió, pidieron; dormir → durmió, durmieron; sentir → sintió</i>.', 'Chính tả ngôi yo: <i>buscar → busqué, llegar → llegué, empezar → empecé</i>.', 'i → y: <i>leer → leyó, leyeron; oír → oyó; construir → construyó</i>.'] },
    { h: 'Cách dùng', ex: [['El año pasado viajé a Perú.', 'Năm ngoái tôi đi Peru.'], ['Viví en Madrid tres años.', 'Tôi đã sống ở Madrid ba năm.', 'khoảng thời gian có giới hạn, đã kết thúc'], ['Me levanté, me duché y salí corriendo.', 'Tôi dậy, tắm rồi chạy vội ra ngoài.', 'chuỗi sự kiện'], ['García Márquez nació en 1927.', 'García Márquez sinh năm 1927.']] }
  ],
  err: [['Yo tení un problema.', 'Tuve un problema.', 'tener có gốc mạnh tuv-.'], ['Él hació la cena.', 'Él hizo la cena.', 'hic- → hizo (c → z trước o).'], ['Ellos dijieron que no.', 'Ellos dijeron que no.', 'Gốc -j- bỏ i: dijeron, trajeron.'], ['Fuí al mercado.', 'Fui al mercado.', 'fui, fue, dio, vio: đơn âm tiết, không dấu.']],
  q: [
    ['in', 'Ayer yo ___ (estar) en casa todo el día.', ['estuve'], 'Gốc mạnh estuv-.'],
    ['in', '¿Qué ___ (hacer) tú el fin de semana?', ['hiciste'], 'hic-.'],
    ['in', 'Ella ___ (pedir) una ensalada.', ['pidió'], 'e → i ở ngôi 3.'],
    ['in', 'Mis amigos ___ (venir) a la fiesta.', ['vinieron'], 'vin-.'],
    ['in', 'Yo ___ (llegar) tarde a la reunión.', ['llegué'], 'g → gu trước é.'],
    ['in', 'Ellos no me ___ (decir) nada.', ['dijeron'], 'dij- + -eron.'],
    ['mc', 'El sábado ___ al concierto de Rosalía.', ['fuimos', 'íbamos'], 0, 'Sự kiện hoàn tất → indefinido.']
  ],
  rel: ['preterito-imperfecto', 'pasados'], res: ['conjuga', 'kwiziq']
},
{
  id: 'preterito-imperfecto', cat: 'Động từ: quá khứ', t: 'Pretérito imperfecto', vi: 'Quá khứ chưa hoàn thành (hablaba)', lv: ['A2', 'B1', 'B2'],
  sum: 'Mô tả, bối cảnh, thói quen, hành động đang diễn ra trong quá khứ. Chỉ có 3 động từ bất quy tắc: ser, ir, ver.',
  core: 'Imperfecto nhìn sự việc <b>từ bên trong</b>, không quan tâm điểm bắt đầu hay kết thúc. Nó dựng <b>phông nền</b> cho câu chuyện: thời tiết, giờ giấc, ngoại hình, cảm xúc, thói quen, hành động đang dở dang khi điều khác xảy ra. Đây cũng là thì của <b>lịch sự</b> và <b>lời nói gián tiếp</b>.',
  use: 'Kể tuổi thơ, mô tả người và nơi chốn ngày trước, làm mềm lời đề nghị (<i>Quería preguntarle…</i>).',
  b: [
    { h: 'Hình thức', tb: [['', 'hablar', 'comer / vivir', 'ser', 'ir', 'ver'], ['yo', '~hablaba', '~comía', '~era', '~iba', '~veía'], ['tú', '~hablabas', '~comías', '~eras', '~ibas', '~veías'], ['él', '~hablaba', '~comía', '~era', '~iba', '~veía'], ['nosotros', '~hablábamos', '~comíamos', '~éramos', '~íbamos', '~veíamos'], ['vosotros', '~hablabais', '~comíais', '~erais', '~ibais', '~veíais'], ['ellos', '~hablaban', '~comían', '~eran', '~iban', '~veían']] },
    { h: 'Cách dùng', ex: [['Cuando era pequeña, vivía en Huế.', 'Hồi nhỏ, tôi sống ở Huế.', 'mô tả, tình trạng'], ['Todos los veranos íbamos a la playa.', 'Mùa hè nào chúng tôi cũng đi biển.', 'thói quen'], ['Hacía sol y eran las diez.', 'Trời nắng và lúc đó là 10 giờ.', 'bối cảnh'], ['Leía cuando sonó el teléfono.', 'Tôi đang đọc thì điện thoại reo.', 'hành động đang diễn ra bị cắt ngang'], ['Quería pedirte un favor.', 'Mình muốn nhờ cậu một việc.', 'lịch sự (nói về hiện tại)'], ['Iba a llamarte, pero se me olvidó.', 'Tôi định gọi cho bạn nhưng quên mất.', 'dự định không thành']] }
  ],
  err: [['Cuando fui niño, jugué en la calle.', 'Cuando era niño, jugaba en la calle.', 'Mô tả + thói quen → imperfecto.'], ['Ayer llovía y luego salió el sol.', 'Ayer llovió (toda la mañana) y luego salió el sol.', 'Nếu nhìn cơn mưa như một sự kiện đã xong → indefinido.'], ['Yo veyía la tele.', 'Yo veía la tele.', 'ver → veía.']],
  q: [
    ['in', 'De niño, yo ___ (ser) muy tímido.', ['era'], 'ser → era.'],
    ['in', 'Antes nosotros ___ (ir) al pueblo cada verano.', ['íbamos'], 'Thói quen; ir → íbamos.'],
    ['mc', 'Mientras ___ la cena, llegó mi hermano.', ['preparaba', 'preparé'], 0, 'Hành động nền đang diễn ra → imperfecto.'],
    ['in', 'Cuando salí de casa, ___ (llover) mucho.', ['llovía'], 'Bối cảnh lúc đó.'],
    ['mc', 'Perdone, ___ preguntarle una cosa.', ['quería', 'quise'], 0, 'Imperfecto lịch sự.'],
    ['in', 'Mi abuela ___ (tener) el pelo largo y siempre llevaba un pañuelo.', ['tenía'], 'Mô tả ngoại hình trong quá khứ → imperfecto.']
  ],
  rel: ['pasados', 'estilo-indirecto'], res: ['kwiziq']
},
{
  id: 'pasados', cat: 'Động từ: quá khứ', t: 'Contraste de pasados', vi: 'Phân biệt perfecto – indefinido – imperfecto – pluscuamperfecto', lv: ['A2', 'B1', 'B2'],
  sum: 'Bốn thì quá khứ không phân biệt nhau ở “khi nào” mà ở góc nhìn: khung thời gian, khối trọn vẹn hay phông nền, trước một mốc quá khứ.',
  core: 'Hãy tưởng tượng quay một bộ phim. <b>Imperfecto</b> là <b>phông nền và không khí</b> (trời mưa, mọi người đang ngồi, ai cũng mệt). <b>Indefinido</b> là <b>các sự kiện</b> làm câu chuyện tiến lên (cửa mở, một người bước vào, cả phòng im lặng). <b>Pluscuamperfecto</b> là <b>hồi tưởng</b> về việc đã xảy ra trước đó. <b>Perfecto</b> thì đứng ngoài phim: người kể nói từ <b>hiện tại</b> về một quá khứ còn nằm trong khung “hôm nay/năm nay/cuộc đời tôi”. Không phải “ngắn hay dài”: <i>Viví allí diez años</i> (khối đã khép lại) là indefinido dù kéo dài 10 năm.',
  use: 'Kể chuyện mạch lạc, có lớp lang — kỹ năng trung tâm của A2–B1 và mọi bài thi nói/viết DELE.',
  b: [
    { h: 'Câu chuyện mẫu', ex: [['Era un sábado de agosto. Hacía muchísimo calor y yo estaba sola en casa.', 'Đó là một ngày thứ Bảy tháng Tám. Trời nóng kinh khủng và tôi ở nhà một mình.', 'imperfecto: phông nền'], ['De repente, alguien llamó a la puerta. Abrí y vi a mi mejor amiga con una maleta.', 'Bỗng có người gõ cửa. Tôi mở ra và thấy cô bạn thân với một va-li.', 'indefinido: sự kiện'], ['Había perdido el último tren y no tenía dónde dormir.', 'Cô ấy đã lỡ chuyến tàu cuối và không có chỗ ngủ.', 'pluscuamperfecto: việc xảy ra trước; imperfecto: tình trạng'], ['Desde entonces, hemos viajado juntas muchas veces.', 'Từ đó đến nay, chúng tôi đã đi du lịch cùng nhau nhiều lần.', 'perfecto: nối về hiện tại']] },
    { h: 'Động từ đổi nghĩa (B1–B2)', tb: [['Động từ', 'Indefinido (sự kiện)', 'Imperfecto (trạng thái)'], ['conocer', '~Conocí a Ana en 2020. — gặp lần đầu', '~Ya conocía a Ana. — đã quen'], ['saber', '~Supe la noticia ayer. — biết được, hay tin', '~Sabía la verdad. — biết'], ['poder', '~Pude terminarlo. — đã làm được', '~Podía hacerlo. — có khả năng (chưa rõ có làm không)'], ['querer', '~No quise ir. — từ chối', '~No quería ir. — không muốn (có thể vẫn đi)'], ['tener', '~Tuve una idea. — nảy ra', '~Tenía una idea. — có sẵn']] },
    { h: 'Mẹo nhận diện tín hiệu', tb: [['Tín hiệu', 'Thường đi với'], ['~hoy, esta semana, este año, ya, todavía, alguna vez, nunca', 'perfecto (chuẩn Tây Ban Nha)'], ['~ayer, el lunes pasado, en 2015, hace tres días, de repente, un día', 'indefinido'], ['~siempre, cada día, normalmente, de niño, antes, mientras', 'imperfecto'], ['~ya (trước một mốc quá khứ), antes de que llegara', 'pluscuamperfecto']], warn: 'Tín hiệu chỉ là xu hướng. <i>Siempre</i> có thể đi với indefinido khi nhìn cả khối: <i>Siempre me apoyó</i> (suốt đời anh ấy đã luôn ủng hộ tôi — nay đã khép lại).' }
  ],
  err: [['Ayer estuve cansado y no salí. (muốn mô tả cảm giác nền)', 'Ayer estaba cansado y no salí.', 'Cả hai có thể đúng: estaba = mô tả tình trạng làm nền; estuve = nhìn cả ngày hôm qua như một khối.'], ['Cuando llegué, la película empezó.', 'Cuando llegué, la película ya había empezado.', 'Phim bắt đầu trước khi tôi đến.'], ['Conocí a Juan desde hace años.', 'Conozco a Juan desde hace años.', 'Mối quen biết còn tiếp diễn → hiện tại.']],
  q: [
    ['mc', 'Cuando ___ niño, ___ al fútbol todos los días.', ['era / jugaba', 'fui / jugué', 'era / jugué'], 0, 'Mô tả + thói quen → imperfecto cả hai.'],
    ['mc', 'Estaba durmiendo cuando ___ el despertador.', ['sonó', 'sonaba'], 0, 'Sự kiện cắt ngang → indefinido.'],
    ['mc', '¿Sabes qué? Ayer ___ que Marta está embarazada.', ['supe', 'sabía'], 0, 'Hay tin → supe.'],
    ['mc', 'Cuando llegamos al cine, la película ya ___.', ['había empezado', 'empezó'], 0, 'Trước mốc quá khứ → pluscuamperfecto.'],
    ['mc', 'Viví en Lima ___ cinco años y luego me mudé.', ['durante', 'mientras'], 0, 'Khoảng thời gian khép lại → indefinido + durante.'],
    ['mc', 'Este año ___ tres libros en español. (chuẩn Tây Ban Nha)', ['he leído', 'leía'], 0, 'Khung “este año” mở → perfecto.'],
    ['in', 'Intenté abrir la puerta pero no ___ (poder, yo). (không làm được)', ['pude'], 'no pude = đã thử và thất bại.'],
    ['mc', 'La casa ___ grande y ___ un jardín precioso.', ['era / tenía', 'fue / tuvo'], 0, 'Mô tả → imperfecto.']
  ],
  rel: ['preterito-perfecto', 'preterito-indefinido', 'preterito-imperfecto', 'pluscuamperfecto'], res: ['kwiziq', 'cvc']
},
{
  id: 'pluscuamperfecto', cat: 'Động từ: quá khứ', t: 'Pretérito pluscuamperfecto', vi: 'Quá khứ hoàn thành trước quá khứ (había hablado)', lv: ['B1', 'B2'],
  sum: 'había + phân từ: việc xảy ra trước một mốc quá khứ khác.',
  core: 'Pluscuamperfecto là “<b>quá khứ của quá khứ</b>”: người kể đứng ở một điểm trong quá khứ và nhìn về sau lưng. Nó giải thích nguyên nhân, cung cấp thông tin nền đã có từ trước, và là thì bắt buộc khi thuật lại một câu ở perfecto/indefinido.',
  use: 'Giải thích lý do trong câu chuyện, kể trải nghiệm “lần đầu tiên”, thuật lại lời nói.',
  b: [
    { h: 'Hình thức và cách dùng', p: '<i>había, habías, había, habíamos, habíais, habían</i> + phân từ.', ex: [['Cuando llegué a la estación, el tren ya había salido.', 'Khi tôi đến ga thì tàu đã chạy rồi.'], ['No fui a la fiesta porque había quedado con mis padres.', 'Tôi không đến bữa tiệc vì đã hẹn với bố mẹ.', 'giải thích nguyên nhân'], ['Nunca había visto el mar hasta los veinte años.', 'Đến năm 20 tuổi tôi mới thấy biển lần đầu.'], ['Me dijo que había terminado la tesis.', 'Anh ấy nói rằng đã viết xong luận văn.', 'estilo indirecto: “He terminado” → había terminado']] },
    { h: 'Pretérito anterior (C1 – nhận diện)', p: '<i>hubo + phân từ</i> sau <i>apenas, en cuanto, una vez que</i> chỉ còn trong văn viết văn chương: <i>Apenas hubo terminado, se marchó.</i> Không cần dùng chủ động.' }
  ],
  err: [['Cuando llegué, ya terminaron.', 'Cuando llegué, ya habían terminado.', 'Việc trước mốc quá khứ.'], ['Había hacido', 'Había hecho', 'Phân từ bất quy tắc.']],
  q: [
    ['in', 'Cuando llamé, mi madre ya ___ (salir).', ['había salido'], 'Trước mốc “llamé”.'],
    ['in', 'Nunca ___ (yo, probar) el mole antes de ir a México.', ['había probado'], 'Trải nghiệm trước một mốc quá khứ.'],
    ['in', 'Me contó que ___ (ellos, romper) el contrato.', ['habían roto'], 'roto bất quy tắc.'],
    ['mc', 'Estaba muy cansado porque no ___ en toda la noche.', ['había dormido', 'durmió'], 0, 'Nguyên nhân xảy ra trước.']
  ],
  rel: ['pasados', 'estilo-indirecto'], res: []
},
{
  id: 'futuro-condicional', cat: 'Động từ: tương lai & điều kiện', t: 'Futuro y condicional', vi: 'Tương lai đơn, điều kiện và cách dùng phỏng đoán – lịch sự', lv: ['A2', 'B1', 'B2'],
  sum: 'Futuro: dự đoán, hứa hẹn, phỏng đoán hiện tại. Condicional: giả định, lịch sự, khuyên, phỏng đoán quá khứ, tương lai trong quá khứ.',
  core: 'Hai thì này chia sẻ cùng gốc và cùng “tinh thần”: chúng nói về điều <b>chưa được kiểm chứng</b>. Futuro chiếu điều chưa chắc ra <b>hiện tại/tương lai</b> (<i>Estará en casa</i> = chắc là đang ở nhà); condicional chiếu ra <b>quá khứ hoặc thế giới giả định</b> (<i>Serían las diez</i> = lúc đó chắc khoảng 10 giờ; <i>Viajaría más</i> = (nếu có thể) tôi sẽ đi du lịch nhiều hơn). Sự “không chắc” này cũng tạo ra <b>lịch sự</b>: <i>¿Podrías…?</i>',
  use: 'Dự định, hứa hẹn, đoán mò, xin phép lịch sự, khuyên nhủ (<i>Yo que tú…</i>), nói về giả định.',
  b: [
    { h: 'Hình thức', tb: [['', 'Futuro', 'Condicional'], ['Đuôi (gắn vào động từ nguyên mẫu)', '~-é, -ás, -á, -emos, -éis, -án', '~-ía, -ías, -ía, -íamos, -íais, -ían'], ['Gốc bất quy tắc', '~tendr-, pondr-, saldr-, vendr-, valdr-', 'cùng gốc'], ['', '~podr-, sabr-, cabr-, habr-, querr-', ''], ['', '~har- (hacer), dir- (decir)', '']], ex: [['Mañana lloverá en el norte.', 'Ngày mai miền Bắc sẽ có mưa.'], ['Te lo diré cuando lo sepa.', 'Khi nào biết tôi sẽ nói với bạn.']] },
    { h: 'ir a + infinitivo hay futuro?', ex: [['Este verano voy a aprender a nadar.', 'Hè này tôi sẽ học bơi.', 'dự định đã quyết — cách nói phổ biến nhất trong khẩu ngữ'], ['Te prometo que te llamaré.', 'Anh hứa sẽ gọi cho em.', 'hứa hẹn'], ['En 2050 habrá más coches eléctricos.', 'Năm 2050 sẽ có nhiều xe điện hơn.', 'dự đoán']] },
    { h: 'Phỏng đoán', tb: [['Thời điểm đoán', 'Dạng', 'Ví dụ'], ['hiện tại', 'futuro', '~— ¿Dónde está Ana? — Estará en clase. (chắc là đang ở lớp)'], ['quá khứ gần (perfecto)', 'futuro perfecto', '~Habrá perdido el autobús. (chắc là lỡ xe buýt rồi)'], ['quá khứ (indefinido/imperfecto)', 'condicional', '~Tendría unos treinta años. (lúc đó chắc khoảng 30 tuổi)'], ['trước một mốc quá khứ', 'condicional compuesto', '~Habría salido ya. (lúc đó chắc đã ra ngoài rồi)']] },
    { h: 'Condicional: lịch sự, khuyên, giả định, tương lai trong quá khứ', ex: [['¿Podría decirme la hora?', 'Ông/bà có thể cho tôi biết mấy giờ không ạ?'], ['Deberías descansar más.', 'Bạn nên nghỉ ngơi nhiều hơn.'], ['Yo que tú, aceptaría el trabajo.', 'Nếu tôi là bạn, tôi sẽ nhận việc.'], ['Me encantaría vivir en Barcelona.', 'Tôi rất muốn sống ở Barcelona.'], ['Dijo que vendría a las ocho.', 'Anh ấy nói sẽ đến lúc 8 giờ.', 'tương lai nhìn từ quá khứ'], ['Habría ido, pero estaba enferma.', 'Lẽ ra tôi đã đi, nhưng tôi bị ốm.']] }
  ],
  err: [['Tenerá', 'Tendrá', 'Gốc bất quy tắc tendr-.'], ['Si tendría tiempo, viajaría.', 'Si tuviera tiempo, viajaría.', 'Sau “si” giả định không dùng condicional — xem [[condicionales]].'], ['Me gustaría que vienes.', 'Me gustaría que vinieras.', 'Ước muốn ở condicional → subjuntivo quá khứ.']],
  q: [
    ['in', 'Mañana ___ (hacer) buen tiempo.', ['hará'], 'Gốc har-.'],
    ['in', 'El año que viene ___ (yo, poder) ir a México.', ['podré'], 'Gốc podr-.'],
    ['mc', '— ¿Quién llama a estas horas? — ___ tu madre.', ['Será', 'Es seguro'], 0, 'Phỏng đoán hiện tại → futuro.'],
    ['mc', 'Cuando la conocí, ___ unos veinte años.', ['tendría', 'tendrá'], 0, 'Phỏng đoán quá khứ → condicional.'],
    ['in', '¿___ (tú, poder) cerrar la ventana, por favor?', ['Podrías'], 'Condicional lịch sự.'],
    ['in', 'Me prometió que ___ (venir) a mi boda.', ['vendría'], 'Tương lai trong quá khứ.'],
    ['mc', 'Yo que tú, no ___ nada.', ['diría', 'digo'], 0, 'Yo que tú + condicional.']
  ],
  rel: ['condicionales', 'perifrasis'], res: ['conjuga']
},
{
  id: 'perifrasis', cat: 'Động từ: tương lai & điều kiện', t: 'Perífrasis verbales', vi: 'Cụm động từ (ir a, acabar de, llevar + gerundio…)', lv: ['A2', 'B1', 'B2', 'C1'],
  sum: 'Động từ trợ + nguyên mẫu / gerundio / phân từ để diễn đạt thể (bắt đầu, lặp lại, tiếp diễn, kết thúc) và thái độ (nghĩa vụ, khả năng).',
  core: 'Tiếng Việt diễn đạt thể bằng các từ “vừa, đang, lại, vẫn, sắp, thôi”. Tiếng Tây Ban Nha dùng <b>cụm động từ</b>: <i>acabo de llegar</i> (vừa đến), <i>vuelvo a intentarlo</i> (lại thử). Đây là kho công cụ giúp lời nói <b>tự nhiên hơn hẳn</b> so với chỉ dùng thì đơn.',
  use: 'Diễn đạt chính xác “vừa mới, lại, vẫn, sắp, thường, dần dần, đã được bao lâu”.',
  b: [
    { h: 'Với động từ nguyên mẫu', tb: [['Cụm', 'Nghĩa', 'Ví dụ'], ['~ir a', 'sẽ, định', '~Voy a cocinar.'], ['~acabar de', 'vừa mới', '~Acabo de llegar.'], ['~volver a', 'lại, làm lại', '~Volvió a llamar.'], ['~empezar a / ponerse a', 'bắt đầu / bỗng bắt đầu', '~Se puso a llorar.'], ['~dejar de', 'thôi, ngừng', '~Dejé de fumar.'], ['~estar a punto de', 'sắp sửa', '~Está a punto de llover.'], ['~soler', 'thường hay', '~Suelo cenar tarde.'], ['~tener que / hay que / deber', 'phải / cần / nên', '~Debes descansar.'], ['~llegar a', 'đi đến mức', '~Llegó a ser ministra.']] },
    { h: 'Với gerundio (đang, vẫn, dần)', tb: [['Cụm', 'Nghĩa', 'Ví dụ'], ['~estar + gerundio', 'đang', '~Estoy leyendo.'], ['~seguir / continuar + gerundio', 'vẫn tiếp tục', '~Sigue lloviendo.'], ['~llevar + thời gian + gerundio', 'đã … được (bao lâu)', '~Llevo tres años viviendo aquí.'], ['~ir + gerundio', 'dần dần', '~Voy entendiendo el subjuntivo.'], ['~andar + gerundio', 'cứ đi… (thường chê)', '~Anda diciendo mentiras.'], ['~acabar + gerundio', 'rốt cuộc thì', '~Acabé aceptando.']] },
    { h: 'Với phân từ (B2–C1)', ex: [['Llevo leídas cien páginas.', 'Tôi đã đọc được 100 trang.', 'phân từ hòa hợp với tân ngữ'], ['Tengo pensado mudarme.', 'Tôi đã tính chuyện chuyển nhà.'], ['Lo dejé dicho antes de irme.', 'Tôi đã dặn lại trước khi đi.']] }
  ],
  err: [['Estoy teniendo un coche nuevo.', 'Tengo un coche nuevo.', 'Không dùng estar + gerundio với động từ trạng thái sở hữu.'], ['Acabo terminar.', 'Acabo de terminar.', 'acabar de + nguyên mẫu.'], ['Vuelvo llamarte.', 'Vuelvo a llamarte. / Te vuelvo a llamar.', 'volver a.'], ['Suelo ir (quá khứ)', 'Solía ir', 'Thói quen quá khứ: soler ở imperfecto.']],
  q: [
    ['in', 'El tren ___ de salir. (vừa mới chạy; acabar)', ['acaba'], 'acabar de.'],
    ['in', 'Hace un año dejé ___ comer carne.', ['de'], 'dejar de.'],
    ['in', '___ dos horas esperando. (yo, llevar)', ['Llevo'], 'llevar + tiempo + gerundio.'],
    ['mc', 'Por las tardes ___ dar un paseo.', ['suelo', 'soy'], 0, 'soler = thường.'],
    ['mc', '¡Corre! El concierto está a punto ___ empezar.', ['de', 'a'], 0, 'estar a punto de.'],
    ['in', 'Después de diez años, ___ a ver a su padre. (anh ấy lại gặp; volver, indefinido)', ['volvió'], 'volver a = lại.'],
    ['mc', 'Poco a poco ___ mejorando mi pronunciación.', ['voy', 'estoy a punto de'], 0, 'ir + gerundio = dần dần.']
  ],
  rel: ['presente-indicativo', 'futuro-condicional'], res: []
},
{
  id: 'imperativo', cat: 'Thức (modos)', t: 'Imperativo', vi: 'Thức mệnh lệnh: khẳng định, phủ định, vị trí đại từ', lv: ['A2', 'B1'],
  sum: 'tú khẳng định = ngôi 3 hiện tại (habla); usted, nosotros và mọi dạng phủ định = subjuntivo; đại từ gắn sau dạng khẳng định.',
  core: 'Trong tiếng Tây Ban Nha, mệnh lệnh <b>không tự động bất lịch sự</b>: nó dùng cho chỉ dẫn, lời khuyên, mời mọc (<i>Pasa, pasa, siéntate</i>). Sự lịch sự đến từ ngữ điệu, <i>por favor</i>, và lựa chọn tú/usted. Về hình thức: chỉ <b>tú và vosotros khẳng định</b> có dạng riêng; mọi dạng còn lại mượn <b>subjuntivo</b> — vì mệnh lệnh là một “ý muốn tác động”, đúng bản chất của subjuntivo.',
  use: 'Chỉ đường, hướng dẫn công thức nấu ăn, khuyên, mời, ra lệnh nhẹ nhàng.',
  b: [
    { h: 'Bảng hình thức', tb: [['', 'hablar', 'comer', 'escribir'], ['tú (+)', '~habla', '~come', '~escribe'], ['tú (−)', '~no hables', '~no comas', '~no escribas'], ['usted', '~(no) hable', '~(no) coma', '~(no) escriba'], ['nosotros', '~(no) hablemos', '~(no) comamos', '~(no) escribamos'], ['vosotros (+)', '~hablad', '~comed', '~escribid'], ['vosotros (−)', '~no habléis', '~no comáis', '~no escribáis'], ['ustedes', '~(no) hablen', '~(no) coman', '~(no) escriban'], ['vos (+)', '~hablá', '~comé', '~escribí']] },
    { h: 'Tú khẳng định bất quy tắc', tb: [['decir', 'hacer', 'ir', 'poner', 'salir', 'ser', 'tener', 'venir'], ['~di', '~haz', '~ve', '~pon', '~sal', '~sé', '~ten', '~ven']] },
    { h: 'Vị trí đại từ', ex: [['Dímelo. / No me lo digas.', 'Nói với tôi đi. / Đừng nói với tôi.', 'khẳng định: gắn sau (thêm dấu); phủ định: đứng trước'], ['Siéntese, por favor.', 'Mời ông/bà ngồi.'], ['Sentaos. / Vámonos.', 'Các bạn ngồi xuống. / Đi thôi.', 'vosotros + os: bỏ -d (sentad + os); nosotros + nos: bỏ -s']] },
    { h: 'Mệnh lệnh mềm hóa', ex: [['Pasa, pasa, ponte cómodo.', 'Vào đi, vào đi, cứ tự nhiên.', 'lặp lại = mời nhiệt tình'], ['Oye, ¿me pasas la sal?', 'Này, đưa giúp mình lọ muối?', 'câu hỏi hiện tại thay mệnh lệnh'], ['¿Le importaría cerrar la puerta?', 'Phiền ông/bà đóng cửa giúp?', 'rất trang trọng']] }
  ],
  err: [['No habla tan rápido.', 'No hables tan rápido.', 'Phủ định dùng subjuntivo.'], ['Dime lo.', 'Dímelo.', 'Đại từ gắn liền, thêm dấu.'], ['Hace los deberes.', 'Haz los deberes.', 'hacer → haz.'], ['Sentados.', 'Sentaos.', 'Dạng vosotros + os.']],
  reg: 'Ở Tây Ban Nha mệnh lệnh trực tiếp rất bình thường trong quán xá: <i>Ponme un café</i>. Ở Mexico và Colombia người ta mềm hóa nhiều hơn: <i>¿Me da un café, por favor?</i>, <i>¿Me regala un tinto?</i> (Colombia; <i>regalar</i> ở đây không có nghĩa là xin miễn phí). Voseo Rioplatense: <i>vení, decí, hacé, tené</i>; phủ định chuẩn <i>no vengas</i> (khẩu ngữ: <i>no vengás</i>).',
  q: [
    ['in', '(tú) ___ (venir) aquí, por favor.', ['ven'], 'venir → ven.'],
    ['in', 'No ___ (tú, tocar) eso.', ['toques'], 'Phủ định → subjuntivo; c → qu.'],
    ['in', '(usted) ___ (pasar), por favor.', ['pase'], 'usted → subjuntivo.'],
    ['in', 'Câu khẳng định của “No te preocupes”:', ['preocúpate'], 'Gắn te, thêm dấu.'],
    ['in', '(tú) ___ (hacer) la cama antes de salir.', ['haz'], 'hacer → haz.'],
    ['mc', '(vosotros) ___ ya, que es tarde.', ['Acostaos', 'Acostados', 'Acostadse'], 0, 'acostad + os → acostaos.'],
    ['mc', 'Dạng lịch sự nhất để nhờ người lạ:', ['¿Le importaría ayudarme?', 'Ayúdame.', 'Ayude.'], 0, 'Câu hỏi với condicional + usted.']
  ],
  rel: ['subjuntivo-esencia', 'pronombres-objeto'], res: ['conjuga']
}
);
