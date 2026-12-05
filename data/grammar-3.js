/* Gramática III — subjuntivo, câu điều kiện, mệnh đề quan hệ, bị động, câu gián tiếp, cú pháp nâng cao, từ nối */
ES.grammar.push(
{
  id: 'subjuntivo-esencia', cat: 'Thức (modos)', t: 'El subjuntivo: la esencia', vi: 'Bản chất của thức giả định (subjuntivo)', lv: ['B1', 'B2'],
  sum: 'Indicativo = khẳng định một thông tin. Subjuntivo = nhắc tới nội dung mà KHÔNG khẳng định nó: mong muốn, đánh giá, nghi ngờ, mục đích, điều chưa xảy ra, đối tượng chưa xác định.',
  core: 'Đừng học subjuntivo như danh sách “động từ kích hoạt”. Hãy hỏi: <b>người nói có đang khẳng định nội dung này là thông tin đúng không?</b><br>• <b>Indicativo</b> = <i>aserción</i>: “tôi cho bạn biết điều này là thật / tôi tin là thật”.<br>• <b>Subjuntivo</b> = <i>no aserción</i>: nội dung chỉ được <b>nêu ra</b> để mong muốn, yêu cầu, đánh giá, cảm xúc, nghi ngờ, đặt mục đích, giả định — chứ không được đưa ra như thông tin mới.<br>Vì thế cùng một nội dung “anh ấy đến” có thể ở cả hai thức: <i>Creo que <b>viene</b></i> (tôi khẳng định) / <i>No creo que <b>venga</b></i> (tôi không khẳng định); <i>Cuando <b>llega</b>, cenamos</i> (thói quen có thật) / <i>Cuando <b>llegue</b>, cenaremos</i> (chưa xảy ra).',
  use: 'Bày tỏ mong muốn, cảm xúc, ý kiến dè dặt, yêu cầu lịch sự, đặt mục đích — nền tảng của giao tiếp từ B1 trở lên và tiêu chí chấm “Alcance” của DELE.',
  b: [
    { h: 'Cặp tương phản then chốt', tb: [['Indicativo (khẳng định)', 'Subjuntivo (không khẳng định)'], ['~Creo que tiene razón.', '~No creo que tenga razón.'], ['~Es verdad que es caro.', '~Es posible que sea caro.'], ['~Cuando llego a casa, me ducho. (thói quen)', '~Cuando llegue a casa, te llamo. (chưa xảy ra)'], ['~Busco al chico que habla chino. (người cụ thể)', '~Busco a alguien que hable chino. (chưa biết có ai)'], ['~Sé que estás cansado.', '~Siento que estés cansado. (cảm xúc về điều đã biết)'], ['~Aunque llueve, salgo. (đang mưa thật)', '~Aunque llueva, saldré. (dù có mưa)']] },
    { h: 'Bảy “chìa khóa” mở subjuntivo', li: ['<b>Muốn – tác động</b>: querer que, pedir que, ojalá… → [[subjuntivo-usos]]', '<b>Cảm xúc</b>: me alegra que, me molesta que, siento que…', '<b>Đánh giá</b>: es importante que, es normal que, está bien que…', '<b>Nghi ngờ – phủ nhận</b>: dudo que, no creo que, es posible que…', '<b>Mục đích</b>: para que, a fin de que…', '<b>Chưa xảy ra</b>: cuando, hasta que, en cuanto + tương lai; antes de que', '<b>Chưa xác định</b>: busco a alguien que…, no hay nadie que…'], tip: 'Mẹo kiểm tra: thử thêm “thật ra là” trước mệnh đề phụ. Nếu câu vẫn hợp lý (thông tin được khẳng định) → indicativo. Nếu vô nghĩa (“tôi muốn thật ra là bạn đến”) → subjuntivo.' },
    { h: 'Hình thức presente de subjuntivo', p: 'Lấy ngôi <b>yo</b> hiện tại, bỏ -o, thêm đuôi “ngược”: -ar → <b>-e</b>; -er/-ir → <b>-a</b>.', tb: [['', 'hablar', 'comer', 'vivir', 'tener (tengo)', 'conocer (conozco)'], ['yo', '~hable', '~coma', '~viva', '~tenga', '~conozca'], ['tú', '~hables', '~comas', '~vivas', '~tengas', '~conozcas'], ['él', '~hable', '~coma', '~viva', '~tenga', '~conozca'], ['nosotros', '~hablemos', '~comamos', '~vivamos', '~tengamos', '~conozcamos'], ['vosotros', '~habléis', '~comáis', '~viváis', '~tengáis', '~conozcáis'], ['ellos', '~hablen', '~coman', '~vivan', '~tengan', '~conozcan']] },
    { h: 'Bất quy tắc cần thuộc', tb: [['ser', 'estar', 'ir', 'haber', 'saber', 'dar'], ['~sea', '~esté', '~vaya', '~haya', '~sepa', '~dé']], li: ['Biến nguyên âm giống hiện tại: <i>quiera, pueda, piense</i>.', 'Động từ -ir biến thêm ở nosotros/vosotros: <i>pidamos, durmamos, sintamos</i>.', 'Chính tả: <i>buscar → busque, llegar → llegue, empezar → empiece, coger → coja</i>.'] }
  ],
  err: [['Quiero que vienes.', 'Quiero que vengas.', 'Mong muốn tác động lên người khác → subjuntivo.'], ['Creo que sea verdad.', 'Creo que es verdad.', '“Creo que” là khẳng định → indicativo.'], ['Cuando llegaré, te llamo.', 'Cuando llegue, te llamo.', 'Không dùng futuro sau cuando; tương lai → subjuntivo.'], ['Quiero que yo vaya.', 'Quiero ir.', 'Cùng chủ ngữ → động từ nguyên mẫu.']],
  q: [
    ['mc', 'Espero que ___ un buen viaje.', ['tengas', 'tienes'], 0, 'Mong muốn → subjuntivo.'],
    ['mc', 'Creo que Ana ___ razón.', ['tiene', 'tenga'], 0, 'Khẳng định ý kiến → indicativo.'],
    ['mc', 'No creo que Ana ___ razón.', ['tenga', 'tiene'], 0, 'Phủ định ý kiến → subjuntivo.'],
    ['in', 'Cuando ___ (tú, terminar), avísame.', ['termines'], 'Tương lai chưa xảy ra → subjuntivo.'],
    ['in', 'Necesito un piso que ___ (tener) dos habitaciones.', ['tenga'], 'Đối tượng chưa xác định.'],
    ['in', 'Es importante que ___ (nosotros, ser) puntuales.', ['seamos'], 'Đánh giá → subjuntivo; ser → sea.'],
    ['mc', 'Quiero ___ al cine esta noche. (tôi muốn đi)', ['ir', 'que vaya'], 0, 'Cùng chủ ngữ → nguyên mẫu.'],
    ['in', 'Te lo explico para que lo ___ (entender).', ['entiendas'], 'Mục đích → subjuntivo; e → ie.']
  ],
  rel: ['subjuntivo-usos', 'subjuntivo-pasado', 'imperativo'], res: ['kwiziq', 'cvc']
},
{
  id: 'subjuntivo-usos', cat: 'Thức (modos)', t: 'Usos del subjuntivo', vi: 'Các cách dùng subjuntivo theo nhóm chức năng', lv: ['B1', 'B2'],
  sum: 'Ước muốn – tác động, cảm xúc, đánh giá, nghi ngờ, mục đích, mệnh đề thời gian tương lai, mệnh đề quan hệ chưa xác định, lời chúc.',
  core: 'Mỗi nhóm dưới đây là một biểu hiện của cùng một bản chất: nội dung mệnh đề phụ <b>không được khẳng định</b> như thông tin. Lưu ý nhóm “sự thật hiển nhiên” (<i>es verdad, es evidente, está claro que</i>) đi với <b>indicativo</b> — chính vì chúng khẳng định.',
  use: 'Viết email đề nghị, nêu quan điểm dè dặt, bày tỏ cảm xúc, chúc mừng — xuất hiện trong mọi tarea viết/nói của DELE B1–C2.',
  b: [
    { h: '1. Mong muốn, tác động lên người khác', ex: [['Quiero que me digas la verdad.', 'Tôi muốn bạn nói thật với tôi.'], ['Te recomiendo que pruebes el ceviche.', 'Tôi khuyên bạn thử món ceviche.'], ['El médico me ha prohibido que fume.', 'Bác sĩ cấm tôi hút thuốc.'], ['Ojalá haga buen tiempo mañana.', 'Mong là mai trời đẹp.', 'ojalá luôn + subjuntivo']] },
    { h: '2. Cảm xúc và 3. Đánh giá', ex: [['Me alegra que hayas venido.', 'Mình mừng vì cậu đã đến.'], ['Me molesta que la gente hable en el cine.', 'Tôi khó chịu khi người ta nói chuyện trong rạp.'], ['Es normal que estés nervioso.', 'Bạn lo lắng cũng là bình thường.'], ['Es una pena que no puedas venir.', 'Tiếc là bạn không đến được.'], ['Es evidente que tienes talento.', 'Rõ ràng là bạn có tài.', 'khẳng định → indicativo']] },
    { h: '4. Nghi ngờ, phủ nhận, khả năng', ex: [['Dudo que lleguen a tiempo.', 'Tôi nghi là họ đến kịp.'], ['No pienso que sea buena idea.', 'Tôi không nghĩ đó là ý hay.'], ['Puede que llueva esta tarde.', 'Có thể chiều nay mưa.'], ['Quizás venga / Quizás viene.', 'Có lẽ anh ấy đến.', 'quizás, tal vez: subjuntivo = ít chắc chắn hơn'], ['A lo mejor viene.', 'Có khi anh ấy đến.', '<i>a lo mejor</i> luôn + indicativo']] },
    { h: '5. Mục đích và 6. Thời gian tương lai', ex: [['Te lo repito para que no lo olvides.', 'Tôi nhắc lại để bạn không quên.'], ['En cuanto sepa algo, te aviso.', 'Ngay khi biết gì tôi báo bạn.'], ['Espera aquí hasta que vuelva.', 'Đợi ở đây cho đến khi tôi quay lại.'], ['Llámame antes de que salgas.', 'Gọi cho tôi trước khi bạn ra ngoài.', '<i>antes de que</i> luôn + subjuntivo'], ['Cuando era joven, viajaba mucho.', 'Hồi trẻ tôi đi nhiều.', 'quá khứ, thói quen có thật → indicativo']] },
    { h: '7. Đối tượng chưa xác định và 8. Lời chúc', ex: [['¿Conoces a alguien que sepa reparar ordenadores?', 'Bạn có biết ai sửa được máy tính không?'], ['No hay nadie que lo entienda.', 'Chẳng ai hiểu được điều đó.'], ['¡Que te mejores!', 'Mau khỏe nhé!'], ['¡Que aproveche!', 'Chúc ngon miệng!'], ['¡Que tengas un buen día!', 'Chúc một ngày tốt lành!'], ['Que sí, que ya voy.', 'Rồi, rồi, tôi đi ngay đây.', '“que” + indicativo khi nhắc lại lời mình — không phải lời chúc']] }
  ],
  err: [['Es verdad que sea difícil.', 'Es verdad que es difícil.', 'Khẳng định → indicativo.'], ['Antes de que llegas…', 'Antes de que llegues…', 'antes de que luôn + subjuntivo.'], ['A lo mejor venga.', 'A lo mejor viene.', 'a lo mejor + indicativo.'], ['Ojalá que tienes suerte.', 'Ojalá (que) tengas suerte.', 'ojalá + subjuntivo.']],
  q: [
    ['in', 'Te aconsejo que ___ (dormir) más.', ['duermas'], 'Lời khuyên → subjuntivo; o → ue.'],
    ['in', 'Me sorprende que no ___ (ellos, saber) nada.', ['sepan'], 'Cảm xúc → subjuntivo; saber → sepa.'],
    ['mc', 'Está claro que el gobierno ___ un problema.', ['tiene', 'tenga'], 0, 'Khẳng định hiển nhiên → indicativo.'],
    ['in', 'En cuanto ___ (yo, cobrar), te devuelvo el dinero.', ['cobre'], 'Tương lai → subjuntivo.'],
    ['mc', 'No hay ningún restaurante que ___ abierto a esta hora.', ['esté', 'está'], 0, 'Đối tượng không tồn tại → subjuntivo.'],
    ['mc', 'A lo mejor ___ mañana.', ['voy', 'vaya'], 0, 'a lo mejor + indicativo.'],
    ['in', '¡Que ___ (tú, tener) un buen viaje!', ['tengas'], 'Lời chúc.'],
    ['in', 'Es necesario que ___ (vosotros, hacer) la reserva hoy.', ['hagáis'], 'Đánh giá → subjuntivo; hacer → haga.']
  ],
  rel: ['subjuntivo-esencia', 'subjuntivo-avanzado'], res: ['kwiziq']
},
{
  id: 'subjuntivo-pasado', cat: 'Thức (modos)', t: 'Subjuntivo: imperfecto, perfecto y pluscuamperfecto', vi: 'Subjuntivo quá khứ và tương hợp thì', lv: ['B2', 'C1'],
  sum: 'hablara/hablase (imperfecto), haya hablado (perfecto), hubiera hablado (pluscuamperfecto). Động từ chính ở quá khứ/condicional → mệnh đề phụ ở subjuntivo quá khứ.',
  core: 'Subjuntivo cũng có “thời gian”. Quy tắc <b>tương hợp thì</b> (correlación de tiempos): nếu động từ chính ở <b>hiện tại/tương lai</b> → mệnh đề phụ ở presente/perfecto de subjuntivo; nếu động từ chính ở <b>quá khứ hoặc condicional</b> → imperfecto/pluscuamperfecto de subjuntivo. Ngoài ra imperfecto de subjuntivo diễn đạt điều <b>không có thật hoặc khó xảy ra</b> ở hiện tại (<i>Si tuviera…, Ojalá estuvieras…</i>).',
  use: 'Kể lại yêu cầu/mong muốn trong quá khứ, ước điều không thật, câu điều kiện loại 2–3, lời đề nghị rất lịch sự (<i>Quisiera…</i>).',
  b: [
    { h: 'Hình thức imperfecto de subjuntivo', p: 'Lấy ngôi <b>ellos</b> của indefinido, bỏ <b>-ron</b>, thêm <b>-ra</b> hoặc <b>-se</b> (hai dạng tương đương; -ra phổ biến hơn, đặc biệt ở Mỹ Latinh).', tb: [['Indefinido (ellos)', 'Imperfecto de subjuntivo'], ['~hablaron', '~hablara / hablase, habláramos'], ['~tuvieron', '~tuviera / tuviese'], ['~fueron (ser, ir)', '~fuera / fuese'], ['~dijeron', '~dijera / dijese'], ['~pidieron', '~pidiera / pidiese'], ['~hicieron', '~hiciera / hiciese']] },
    { h: 'Tương hợp thì', ex: [['Quiero que vengas. → Quería que vinieras.', 'Tôi muốn bạn đến. → Tôi đã muốn bạn đến.'], ['Le pedí que me ayudara.', 'Tôi nhờ anh ấy giúp tôi.'], ['Me gustaría que me llamaras.', 'Tôi mong bạn gọi cho tôi.', 'condicional → imperfecto subj.'], ['Espero que hayas descansado.', 'Mong là bạn đã nghỉ ngơi.', 'perfecto subj.: haya + phân từ'], ['No creía que lo hubieran terminado.', 'Tôi không nghĩ họ đã làm xong.', 'pluscuamperfecto subj.: hubiera + phân từ']] },
    { h: 'Điều không thật: ojalá, como si, si', ex: [['Ojalá estuvieras aquí.', 'Ước gì bạn ở đây.', 'khó/không thể ở hiện tại'], ['Ojalá no hubiera dicho eso.', 'Giá mà tôi đã không nói điều đó.', 'hối tiếc quá khứ'], ['Habla como si fuera el jefe.', 'Anh ta nói như thể là sếp.', '<i>como si</i> + imperfecto/pluscuamperfecto subj.'], ['Si tuviera más tiempo, leería más.', 'Nếu có nhiều thời gian hơn, tôi sẽ đọc nhiều hơn.'], ['Quisiera hablar con el director.', 'Tôi muốn được nói chuyện với giám đốc.', 'quisiera = rất lịch sự']] }
  ],
  err: [['Quería que vienes.', 'Quería que vinieras.', 'Tương hợp thì quá khứ.'], ['Si tendría dinero…', 'Si tuviera dinero…', 'Sau si không dùng condicional.'], ['Habla como si es experto.', 'Habla como si fuera experto.', 'como si + subjuntivo quá khứ.'], ['Ojalá que habría venido.', 'Ojalá hubiera venido.', 'ojalá + pluscuamperfecto subj.']],
  reg: 'Hai dạng <i>-ra</i> và <i>-se</i> đều chuẩn. Ở Tây Ban Nha cả hai cùng dùng; ở Mỹ Latinh <i>-ra</i> chiếm ưu thế rõ rệt, <i>-se</i> nghe trang trọng hoặc văn viết hơn.',
  q: [
    ['in', 'Mis padres querían que yo ___ (estudiar) Medicina.', ['estudiara', 'estudiase'], 'Quá khứ → imperfecto subj.'],
    ['in', 'Me pidió que le ___ (decir) la verdad.', ['dijera', 'dijese'], 'dijeron → dijera.'],
    ['in', 'Ojalá ___ (tú, estar) aquí conmigo.', ['estuvieras', 'estuvieses'], 'Ước muốn không thật.'],
    ['mc', 'Me alegro de que ___ el examen. (bạn đã đỗ)', ['hayas aprobado', 'aprobaras'], 0, 'Chính ở hiện tại, sự việc vừa xong → perfecto subj.'],
    ['in', 'Me miró como si no me ___ (conocer).', ['conociera', 'conociese'], 'como si + imperfecto subj.'],
    ['mc', 'Te ayudaría si ___ tiempo.', ['tuviera', 'tendría'], 0, 'Điều kiện loại 2.'],
    ['in', 'Ojalá no ___ (yo, decir) aquello. (hối tiếc)', ['hubiera dicho', 'hubiese dicho'], 'Hối tiếc quá khứ → pluscuamperfecto subj.']
  ],
  rel: ['subjuntivo-esencia', 'condicionales'], res: ['kwiziq']
},
{
  id: 'subjuntivo-avanzado', cat: 'Thức (modos)', t: 'Subjuntivo avanzado', vi: 'Subjuntivo nâng cao: nhượng bộ, động từ hai nghĩa, cấu trúc lặp', lv: ['C1', 'C2'],
  sum: 'aunque + ind/subj; động từ đổi nghĩa theo thức (decir, sentir, comprender, temer); subjuntivo cho thông tin đã biết; digas lo que digas; no es que…',
  core: 'Ở C1–C2, ranh giới indicativo/subjuntivo trở thành công cụ <b>sắc thái</b>: cùng một từ nối có thể đi với cả hai, và lựa chọn của người nói cho biết họ <b>khẳng định thông tin mới</b> hay <b>chỉ nhắc tới/bình luận</b> điều đã biết hoặc giả định. Đây là “<i>subjuntivo temático</i>”: thông tin đã nằm trong ngữ cảnh thì không cần khẳng định lại.',
  use: 'Lập luận nhượng bộ trong bài luận C1, phản bác tinh tế, hiểu đúng hàm ý trong báo chí và văn học.',
  b: [
    { h: 'Aunque: thông tin mới hay chỉ là nhắc tới?', ex: [['Aunque está lloviendo, voy a salir.', 'Mặc dù trời đang mưa, tôi vẫn ra ngoài.', 'indicativo: khẳng định trời mưa (thông tin mới)'], ['Aunque llueva, voy a salir.', 'Dù có mưa, tôi vẫn ra ngoài.', 'subjuntivo: giả định'], ['— Es tu jefe. — Ya, pero aunque sea mi jefe, no tiene razón.', '— Ông ấy là sếp cậu đấy. — Biết rồi, nhưng dù là sếp thì ông ấy cũng sai.', 'subjuntivo: điều cả hai đã biết, không cần khẳng định'], ['Por mucho que insistas, no voy a cambiar de idea.', 'Dù cậu có nài nỉ bao nhiêu, tôi cũng không đổi ý.']] },
    { h: 'Động từ đổi nghĩa theo thức', tb: [['Động từ', '+ indicativo', '+ subjuntivo'], ['decir', '~Dice que vienes. — báo tin', '~Dice que vengas. — bảo bạn đến'], ['sentir', '~Siento que me miran. — cảm thấy', '~Siento que estés mal. — rất tiếc'], ['comprender / entender', '~Entiendo que estás ocupado. — tôi nhận ra', '~Entiendo que estés molesto. — tôi thông cảm'], ['temer(se)', '~Me temo que no puedo ir. — e rằng (lịch sự)', '~Temo que no lleguen. — sợ rằng'], ['insistir en', '~Insiste en que es inocente. — khẳng định', '~Insiste en que vayamos. — nài nỉ']] },
    { h: 'Cấu trúc đặc trưng C1–C2', ex: [['Digas lo que digas, no te creo.', 'Dù bạn nói gì đi nữa, tôi cũng không tin.', 'cấu trúc lặp: pase lo que pase, sea como sea, quieras o no'], ['No es que no quiera, es que no puedo.', 'Không phải tôi không muốn, mà là không thể.', 'no es que + subj.'], ['El hecho de que sea gratis no significa que sea bueno.', 'Việc nó miễn phí không có nghĩa là nó tốt.'], ['Que no haya llamado me parece rarísimo.', 'Việc anh ấy không gọi tôi thấy rất lạ.', 'mệnh đề “que” làm chủ ngữ, thông tin đã biết'], ['Como no estudies, vas a suspender.', 'Nếu không học thì cậu sẽ trượt đấy.', 'como + subj. = điều kiện mang tính cảnh báo'], ['Haz lo que quieras.', 'Cứ làm điều bạn muốn.', 'đối tượng chưa xác định']] },
    { h: 'Câu hỏi tu từ và phủ định ý kiến', ex: [['¿No crees que es un poco tarde?', 'Bạn không thấy hơi muộn sao?', 'câu hỏi tu từ = khẳng định ngầm → indicativo'], ['No digo que sea fácil, digo que es posible.', 'Tôi không nói là dễ, tôi nói là có thể.']] }
  ],
  err: [['Aunque eres mi hermano, no te presto dinero. (khi cả hai đều biết, muốn nhấn mạnh sự bất chấp)', 'Aunque seas mi hermano, no te presto dinero.', 'Thông tin đã biết, không cần khẳng định → subjuntivo nghe tự nhiên hơn.'], ['Me dijo que llamo a mi madre. (anh ấy bảo tôi gọi)', 'Me dijo que llamara a mi madre.', 'decir = ra lệnh → subjuntivo.'], ['Pase lo que pasa…', 'Pase lo que pase…', 'Cấu trúc lặp dùng subjuntivo ở cả hai vế.']],
  q: [
    ['mc', 'Mi madre me dice que ___ el abrigo, que hace frío.', ['me ponga', 'me pongo'], 0, 'decir = khuyên/bảo → subjuntivo.'],
    ['mc', 'Siento mucho que no ___ venir a la boda.', ['puedas', 'puedes'], 0, 'sentir = tiếc → subjuntivo.'],
    ['mc', 'Aunque ___ millonario, no me casaría con él. (giả định)', ['fuera', 'era'], 0, 'Giả định không thật → imperfecto subj.'],
    ['in', 'Pase lo que ___, te apoyaré.', ['pase'], 'Cấu trúc lặp.'],
    ['mc', 'No es que no me ___ la idea, es que es muy cara.', ['guste', 'gusta'], 0, 'no es que + subj.'],
    ['mc', 'Me temo que no ___ ayudarte esta vez.', ['puedo', 'pueda'], 0, '“Me temo que” = e rằng (lịch sự) → indicativo.'],
    ['in', 'Como no ___ (tú, llegar) a tiempo, perderemos el tren.', ['llegues'], 'como + subj. = cảnh báo.']
  ],
  rel: ['subjuntivo-usos', 'marcadores-discurso'], res: ['dpd', 'cvc']
},
{
  id: 'condicionales', cat: 'Câu phức', t: 'Oraciones condicionales', vi: 'Câu điều kiện loại 1–2–3, hỗn hợp và các từ nối điều kiện', lv: ['B1', 'B2', 'C1'],
  sum: 'Si + presente (có thật); Si + imperfecto subj. → condicional (không thật hiện tại); Si + pluscuamperfecto subj. → condicional compuesto (không thật quá khứ).',
  core: 'Thì trong mệnh đề <i>si</i> cho biết <b>khoảng cách với thực tế</b>. Càng lùi về quá khứ về hình thức, điều kiện càng <b>xa thực tế</b>: <i>si tengo</i> (có thể xảy ra) → <i>si tuviera</i> (khó/không có thật bây giờ) → <i>si hubiera tenido</i> (đã không xảy ra). Quy tắc vàng: sau <i>si</i> (nghĩa “nếu”) <b>không bao giờ</b> dùng futuro hay condicional.',
  use: 'Đưa ra điều kiện, giả định, hối tiếc, lời khuyên; dạng đề DELE B2–C1 thường yêu cầu giả định về chính sách, xã hội.',
  b: [
    { h: 'Ba loại cơ bản', tb: [['Loại', 'Mệnh đề si', 'Mệnh đề chính', 'Ví dụ'], ['1 – có thể', '~presente', '~presente / futuro / imperativo', '~Si llueve, nos quedamos en casa.'], ['2 – không thật/khó (hiện tại, tương lai)', '~imperfecto subj.', '~condicional', '~Si tuviera tiempo, aprendería a tocar la guitarra.'], ['3 – không thật (quá khứ)', '~pluscuamperfecto subj.', '~condicional compuesto (hoặc pluscuamperfecto subj.)', '~Si hubiera estudiado, habría/hubiera aprobado.']] },
    { h: 'Câu điều kiện hỗn hợp', ex: [['Si hubiera aceptado aquel trabajo, ahora viviría en Madrid.', 'Nếu (hồi đó) tôi nhận công việc ấy thì giờ tôi đang sống ở Madrid.', 'quá khứ → hiện tại'], ['Si fuera más organizado, no habría perdido el vuelo.', 'Nếu tôi ngăn nắp hơn thì đã không lỡ chuyến bay.', 'tính cách hiện tại → hậu quả quá khứ']] },
    { h: 'Các từ nối điều kiện khác', tb: [['Từ nối', 'Nghĩa', 'Ví dụ'], ['~en caso de que + subj.', 'trong trường hợp', '~En caso de que llueva, se suspende el partido.'], ['~siempre que / siempre y cuando + subj.', 'miễn là, với điều kiện', '~Te lo presto siempre que me lo devuelvas.'], ['~con tal de que + subj.', 'miễn là', '~Hago lo que sea con tal de que estés bien.'], ['~a no ser que / a menos que + subj.', 'trừ khi', '~Iré, a no ser que me necesites aquí.'], ['~de + infinitivo', 'nếu', '~De haberlo sabido, habría venido.'], ['~como + subj.', 'nếu (cảnh báo)', '~Como no me llames, me enfado.']] },
    { h: 'Khẩu ngữ Tây Ban Nha (C1 – nhận diện)', ex: [['Si lo sé, no vengo.', 'Biết thế này thì tôi đã chẳng đến.', 'khẩu ngữ: presente thay cho loại 3', 'ES']] }
  ],
  err: [['Si tendría tiempo, iría.', 'Si tuviera tiempo, iría.', 'Không dùng condicional sau si.'], ['Si lloverá, no saldremos.', 'Si llueve, no saldremos.', 'Không dùng futuro sau si.'], ['Si habría sabido…', 'Si hubiera sabido…', 'Loại 3: pluscuamperfecto subj.'], ['Iré a no ser que llueve.', 'Iré a no ser que llueva.', 'a no ser que + subj.']],
  q: [
    ['in', 'Si ___ (tú, venir) mañana, te enseño la casa.', ['vienes'], 'Loại 1: presente.'],
    ['in', 'Si ___ (yo, ser) tú, hablaría con ella.', ['fuera', 'fuese'], 'Loại 2.'],
    ['in', 'Si me ___ (tú, avisar), habría ido a buscarte.', ['hubieras avisado', 'hubieses avisado'], 'Loại 3.'],
    ['mc', 'Si hubiera dormido bien, ahora no ___ tan cansado.', ['estaría', 'habría estado'], 0, 'Hỗn hợp: quá khứ → hiện tại.'],
    ['mc', 'Te dejo el coche siempre que lo ___ con cuidado.', ['conduzcas', 'conduces'], 0, 'siempre que (điều kiện) + subj.'],
    ['in', 'De ___ (saber, nguyên mẫu ghép) que estabas enfermo, te habría visitado.', ['haber sabido'], 'de + infinitivo compuesto = si hubiera sabido.'],
    ['mc', 'Si ___, ponte el abrigo.', ['hace frío', 'hará frío'], 0, 'Loại 1 + imperativo.']
  ],
  rel: ['subjuntivo-pasado', 'futuro-condicional'], res: ['kwiziq']
},
{
  id: 'relativos', cat: 'Câu phức', t: 'Oraciones de relativo', vi: 'Mệnh đề quan hệ: que, quien, el que, el cual, cuyo, donde, lo que', lv: ['B1', 'B2', 'C1'],
  sum: 'que là đa năng; sau giới từ dùng el/la que, quien, el cual; cuyo = “mà … của nó”; lo que/lo cual cho cả một ý; phân biệt mệnh đề xác định và giải thích.',
  core: 'Mệnh đề quan hệ giúp gộp hai câu thành một — dấu hiệu rõ nhất của văn bản B1+ mạch lạc. Hai điểm người Việt hay sai: (1) <b>giới từ phải đứng trước đại từ quan hệ</b> (tiếng Việt: “người mà tôi đi chơi cùng” → <i>la persona <b>con la que</b> salgo</i>); (2) không có cấu trúc “mà … của anh ấy” kiểu <i>que su</i> — phải dùng <i>cuyo</i>.',
  use: 'Mô tả, định nghĩa, viết đoạn văn liên kết, văn phong trang trọng (el cual, cuyo).',
  b: [
    { h: 'Các đại từ quan hệ', tb: [['Đại từ', 'Dùng khi', 'Ví dụ'], ['~que', 'người và vật, không giới từ (hoặc sau a/de/en/con ngắn với vật)', '~El libro que leo es buenísimo.'], ['~el / la / los / las que', 'sau giới từ', '~La empresa para la que trabajo es alemana.'], ['~quien / quienes', 'chỉ người; sau giới từ; trong mệnh đề giải thích', '~La mujer con quien hablaste es mi tía.'], ['~el cual, la cual…', 'trang trọng, sau giới từ dài', '~El motivo por el cual dimitió no está claro.'], ['~cuyo/a/os/as', 'sở hữu, hòa hợp với vật được sở hữu', '~El autor cuya novela ganó el premio vive en Lima.'], ['~donde', 'nơi chốn', '~El pueblo donde nací es pequeño.'], ['~lo que / lo cual', 'chỉ cả một ý', '~Llegó tarde, lo que me molestó mucho.']] },
    { h: 'Xác định (especificativa) vs giải thích (explicativa)', ex: [['Los alumnos que estudiaron aprobaron.', 'Những học sinh đã học thì đỗ.', 'không dấu phẩy: chỉ một nhóm'], ['Los alumnos, que estudiaron, aprobaron.', 'Các học sinh, (tất cả) đều đã học, đã đỗ.', 'có dấu phẩy: thông tin thêm về tất cả'], ['Mi hermano, que vive en Chile, es ingeniero.', 'Anh trai tôi, người sống ở Chile, là kỹ sư.', 'tôi chỉ có một anh trai']] },
    { h: 'Indicativo hay subjuntivo trong mệnh đề quan hệ', ex: [['Quiero el vestido que vi ayer.', 'Tôi muốn cái váy tôi đã thấy hôm qua.', 'cái cụ thể → indicativo'], ['Quiero un vestido que sea cómodo.', 'Tôi muốn một cái váy thoải mái.', 'chưa xác định → subjuntivo'], ['Los que quieran participar, que levanten la mano.', 'Ai muốn tham gia thì giơ tay.']] }
  ],
  err: [['La chica que salgo con ella.', 'La chica con la que salgo.', 'Giới từ đứng trước đại từ quan hệ.'], ['El chico que su padre es médico.', 'El chico cuyo padre es médico.', 'Sở hữu → cuyo.'], ['Hizo un comentario, que me molestó. (ý: cả việc đó)', 'Hizo un comentario, lo que me molestó.', 'Chỉ cả hành động → lo que.'], ['cuyo hermana', 'cuya hermana', 'cuyo hòa hợp với danh từ đi sau.']],
  q: [
    ['in', 'Esta es la casa en ___ ___ nací. (2 từ)', ['la que'], 'Sau giới từ: la que (hoặc “donde”).'],
    ['mc', 'La profesora con ___ hablé es muy amable.', ['quien', 'que', 'cuya'], 0, 'Người + giới từ → quien (hoặc la que).'],
    ['in', 'Es un escritor ___ libros se venden en todo el mundo.', ['cuyos'], 'cuyos hòa hợp với libros.'],
    ['mc', 'No me llamó, ___ me pareció raro.', ['lo que', 'que', 'el que'], 0, 'Chỉ cả sự việc → lo que.'],
    ['mc', 'Busco un hotel que ___ cerca de la playa.', ['esté', 'está'], 0, 'Chưa xác định → subjuntivo.'],
    ['mc', 'Mi madre, ___ es profesora, habla tres idiomas.', ['que', 'la que', 'cuya'], 0, 'Mệnh đề giải thích chủ ngữ → que (hoặc quien).']
  ],
  rel: ['subjuntivo-usos', 'sintaxis-avanzada'], res: ['dpd']
},
{
  id: 'pasiva-se', cat: 'Câu phức', t: 'Voz pasiva, pasiva refleja e impersonalidad', vi: 'Bị động, bị động với “se” và câu vô nhân xưng', lv: ['B1', 'B2', 'C1'],
  sum: 'ser + phân từ (trang trọng, báo chí); se + động từ hòa hợp (pasiva refleja, rất phổ biến); se + động từ số ít (vô nhân xưng); estar + phân từ (trạng thái kết quả).',
  core: 'Tiếng Tây Ban Nha <b>ít dùng bị động với ser</b> hơn tiếng Anh. Khi không muốn/không cần nói ai làm, người bản xứ chọn <b>“se”</b>: <i>Se venden pisos</i> (Bán căn hộ), <i>Aquí se come bien</i> (Ở đây ăn ngon). Tiếng Việt có “được/bị” nên người Việt hay lạm dụng <i>ser + participio</i> — nghe nặng nề, như văn dịch.',
  use: 'Viết thông báo, quảng cáo, công thức nấu ăn, văn bản học thuật; đọc hiểu báo chí.',
  b: [
    { h: 'Bốn cấu trúc', tb: [['Cấu trúc', 'Dùng khi', 'Ví dụ'], ['~ser + phân từ (+ por)', 'văn viết, báo chí; nhấn mạnh tác nhân', '~El puente fue inaugurado por la alcaldesa.'], ['~se + động từ (hòa hợp với chủ ngữ)', 'không quan tâm ai làm (rất phổ biến)', '~Se venden coches usados.'], ['~se + động từ số ít (vô nhân xưng)', 'khái quát về con người', '~En España se cena tarde.'], ['~estar + phân từ', 'trạng thái kết quả', '~La tienda está cerrada.']] },
    { h: 'Ví dụ trong ngữ cảnh', ex: [['Se alquila habitación.', 'Cho thuê phòng.', 'biển quảng cáo'], ['Se necesitan camareros con experiencia.', 'Cần tuyển phục vụ có kinh nghiệm.', 'động từ số nhiều vì “camareros”'], ['Se pelan las patatas y se cortan en rodajas.', 'Gọt khoai tây và thái lát.', 'công thức nấu ăn'], ['Se busca a los responsables.', 'Đang truy tìm những người chịu trách nhiệm.', 'có “a” chỉ người xác định → vô nhân xưng, số ít'], ['Detenido un hombre por robar en un museo.', 'Một người đàn ông bị bắt vì trộm ở bảo tàng.', 'tít báo: chỉ dùng phân từ']] },
    { h: 'Các cách vô nhân xưng khác', ex: [['Dicen que va a nevar.', 'Người ta nói trời sắp có tuyết.', 'ngôi 3 số nhiều'], ['Llaman a la puerta.', 'Có ai gõ cửa.'], ['Uno nunca sabe qué puede pasar.', 'Ai mà biết được chuyện gì sẽ xảy ra.'], ['Aquí trabajas mucho y te pagan poco.', 'Ở đây làm thì nhiều mà lương thì ít.', '“tú” khái quát, khẩu ngữ']] }
  ],
  err: [['Se vende pisos.', 'Se venden pisos.', 'Pasiva refleja: động từ hòa hợp với danh từ.'], ['El libro fue escrito de Cervantes.', 'El libro fue escrito por Cervantes.', 'Tác nhân dùng por.'], ['Español es hablado aquí.', 'Aquí se habla español.', 'Bị động với ser nghe như dịch máy.'], ['La puerta fue cerrada cuando llegué. (ý: lúc đó đang đóng)', 'La puerta estaba cerrada cuando llegué.', 'Trạng thái → estar.']],
  q: [
    ['in', 'Se ___ (alquilar) apartamentos en la playa.', ['alquilan'], 'Hòa hợp với apartamentos.'],
    ['in', 'En este restaurante se ___ (comer) muy bien.', ['come'], 'Vô nhân xưng → số ít.'],
    ['mc', 'La ley ___ aprobada por el Parlamento en 2020.', ['fue', 'estuvo'], 0, 'Hành động bị động → ser.'],
    ['mc', 'Cuando llegamos, el museo ya ___ cerrado.', ['estaba', 'era'], 0, 'Trạng thái kết quả → estar.'],
    ['mc', 'Cách tự nhiên nhất cho biển hiệu “Cần tuyển giáo viên”:', ['Se buscan profesores', 'Profesores son buscados', 'Se busca profesores'], 0, 'Pasiva refleja hòa hợp (DPD coi “se busca profesores” là không chuẩn).'],
    ['in', 'La novela fue traducida ___ una famosa traductora.', ['por'], 'Tác nhân → por.']
  ],
  rel: ['ser-estar', 'reflexivos', 'sintaxis-avanzada'], res: ['dpd']
},
{
  id: 'estilo-indirecto', cat: 'Câu phức', t: 'Estilo indirecto', vi: 'Câu gián tiếp: thuật lại lời nói, câu hỏi, mệnh lệnh', lv: ['B1', 'B2'],
  sum: 'Động từ thuật ở quá khứ → lùi thì; đổi ngôi, từ chỉ định, trạng từ thời gian – nơi chốn; câu hỏi dùng si/từ để hỏi; mệnh lệnh → subjuntivo.',
  core: 'Thuật lại lời nói là <b>chuyển góc nhìn</b>: người, thời điểm và nơi chốn của lời nói gốc được nhìn lại từ vị trí người thuật. Vì vậy không chỉ thì thay đổi mà cả <i>yo → él</i>, <i>aquí → allí</i>, <i>mañana → al día siguiente</i>. Nếu điều được thuật <b>vẫn còn đúng</b>, có thể giữ nguyên thì: <i>Me dijo que es de Perú</i>.',
  use: 'Kể lại cuộc trò chuyện, tóm tắt cuộc họp, viết email chuyển lời — tarea quen thuộc của DELE B1–B2.',
  b: [
    { h: 'Lùi thì khi động từ thuật ở quá khứ', tb: [['Lời gốc', 'Thuật lại (dijo que…)'], ['~presente: “Estoy cansado.”', '~imperfecto: Dijo que estaba cansado.'], ['~perfecto / indefinido: “He / Fui…”', '~pluscuamperfecto: Dijo que había ido… (indefinido có thể giữ)'], ['~futuro: “Iré.”', '~condicional: Dijo que iría.'], ['~imperativo: “Ven.”', '~imperfecto subj.: Me dijo que fuera.'], ['~presente subj.: “Quiero que vengas.”', '~imperfecto subj.: Dijo que quería que fuera.'], ['~imperfecto / condicional', '~không đổi']] },
    { h: 'Đổi từ chỉ thời gian, nơi chốn', tb: [['Gốc', 'Thuật lại'], ['~hoy', '~ese / aquel día'], ['~mañana', '~al día siguiente'], ['~ayer', '~el día anterior'], ['~aquí / este', '~allí / ese, aquel'], ['~venir / traer', '~ir / llevar']] },
    { h: 'Câu hỏi và động từ thuật phong phú', ex: [['“¿Tienes hambre?” → Me preguntó si tenía hambre.', '“Bạn đói không?” → Anh ấy hỏi tôi có đói không.', 'câu hỏi có/không → si'], ['“¿Dónde vives?” → Quería saber dónde vivía.', '“Bạn sống ở đâu?” → Cô ấy muốn biết tôi sống ở đâu.', 'giữ từ để hỏi có dấu'], ['Me aseguró que lo haría.', 'Anh ấy cam đoan sẽ làm.'], ['Me recomendó que no fuera.', 'Cô ấy khuyên tôi đừng đi.'], ['Reconoció que se había equivocado.', 'Ông ấy thừa nhận đã sai.'], ['Negó que hubiera dicho eso.', 'Cô ấy phủ nhận đã nói điều đó.', 'negar que + subj.']] }
  ],
  err: [['Me dijo que viene mañana. (lời nói tuần trước)', 'Me dijo que vendría al día siguiente.', 'Lùi thì và đổi trạng từ.'], ['Me preguntó que si quiero café.', 'Me preguntó si quería café.', 'Trong văn viết chuẩn không cần “que si”.'], ['Me dijo que lo llamo.', 'Me dijo que lo llamara.', 'Mệnh lệnh → subjuntivo.']],
  q: [
    ['in', '“Estoy enfermo.” → Juan dijo que ___ enfermo.', ['estaba'], 'presente → imperfecto.'],
    ['in', '“Te llamaré.” → Me prometió que me ___.', ['llamaría'], 'futuro → condicional.'],
    ['in', '“Cierra la ventana.” → Me pidió que ___ la ventana.', ['cerrara', 'cerrase'], 'imperativo → imperfecto subj.'],
    ['in', '“¿Has visto a Pedro?” → Me preguntó ___ había visto a Pedro.', ['si'], 'Câu hỏi có/không → si.'],
    ['in', '“He perdido las llaves.” → Dijo que ___ perdido las llaves.', ['había'], 'perfecto → pluscuamperfecto.'],
    ['mc', '“Nos vemos mañana.” (lời nói tuần trước) → Dijo que nos veríamos ___.', ['al día siguiente', 'mañana'], 0, 'Đổi trạng từ thời gian.']
  ],
  rel: ['pasados', 'subjuntivo-pasado'], res: []
},
{
  id: 'sintaxis-avanzada', cat: 'Văn phong & cú pháp nâng cao', t: 'Sintaxis avanzada y estilo académico', vi: 'Cú pháp nâng cao và văn phong học thuật', lv: ['C1', 'C2'],
  sum: 'Trật tự từ và tiêu điểm, câu chẻ, danh từ hóa, vô nhân xưng học thuật, gerundio đúng/sai, dequeísmo/queísmo, dấu câu.',
  core: 'Ở C1–C2, đúng ngữ pháp là chưa đủ: người viết phải <b>điều khiển sự chú ý</b> của người đọc. Tiếng Tây Ban Nha đặt <b>thông tin đã biết ở đầu câu, thông tin mới ở cuối</b>; dùng câu chẻ để nhấn tiêu điểm; danh từ hóa để nén ý; và văn phong học thuật ưa cấu trúc vô nhân xưng. Đồng thời phải tránh các lỗi “chuẩn mực” mà giám khảo C1–C2 rất nhạy (gerundio chỉ hậu quả, dequeísmo).',
  use: 'Viết bài luận, báo cáo, tóm tắt học thuật; tarea viết của DELE C1–C2 chấm nặng tiêu chí “Coherencia” và “Corrección”.',
  b: [
    { h: 'Trật tự từ và tiêu điểm', ex: [['El café lo tomo sin azúcar.', 'Cà phê thì tôi uống không đường.', 'đưa chủ đề lên đầu + đại từ lặp'], ['Fue María quien lo descubrió.', 'Chính María là người phát hiện ra.', 'câu chẻ: ser + tiêu điểm + quien/el que'], ['Es por eso por lo que dimitió.', 'Chính vì vậy mà ông ấy từ chức.', 'DPD khuyến nghị dạng này; <i>es por eso que</i> rất phổ biến ở Mỹ Latinh nhưng bị xem là ít chuẩn'], ['Lo que más me preocupa es la falta de tiempo.', 'Điều khiến tôi lo nhất là thiếu thời gian.']] },
    { h: 'Danh từ hóa', tb: [['Văn nói', 'Văn học thuật'], ['~Cuando se aprobó la ley…', '~Tras la aprobación de la ley…'], ['~Porque los precios subieron…', '~Debido al aumento de los precios…'], ['~Si comparamos los datos…', '~La comparación de los datos muestra…'], ['~Mucha gente se fue al extranjero.', '~Se produjo una emigración masiva.']] },
    { h: 'Công thức vô nhân xưng học thuật', ex: [['Cabe señalar que los resultados son provisionales.', 'Cần lưu ý rằng kết quả chỉ là tạm thời.'], ['Se observa una tendencia al alza.', 'Có thể thấy một xu hướng tăng.'], ['Conviene distinguir entre ambos conceptos.', 'Nên phân biệt hai khái niệm này.'], ['Como se ha mencionado anteriormente…', 'Như đã đề cập ở trên…'], ['En este trabajo analizamos…', 'Trong bài này chúng tôi phân tích…', '“nosotros” khiêm tốn']] },
    { h: 'Gerundio: đúng và sai', ex: [['Salió corriendo.', 'Anh ấy chạy ra ngoài.', 'đúng: đồng thời'], ['Estudió en Salamanca y se licenció en 2010.', 'Anh ấy học ở Salamanca và tốt nghiệp năm 2010.', 'không viết “…, licenciándose en 2010” (gerundio chỉ việc xảy ra sau)'], ['Una caja que contiene libros.', 'Một cái hộp đựng sách.', 'không viết “una caja conteniendo libros”']] },
    { h: 'Dequeísmo, queísmo, dấu câu', tb: [['Sai', 'Đúng', 'Cách kiểm tra'], ['~Pienso de que es cierto.', '~Pienso que es cierto.', 'Thay bằng “eso”: Pienso eso (không “de eso”)'], ['~Me alegro que vengas.', '~Me alegro de que vengas.', 'Me alegro de eso → cần “de”'], ['~Estoy seguro que…', '~Estoy seguro de que…', 'seguro de eso'], ['~Querido Juan,', '~Querido Juan:', 'Thư tiếng Tây Ban Nha dùng dấu hai chấm sau lời chào'], ['~Los estudiantes, aprobaron.', '~Los estudiantes aprobaron.', 'Không đặt dấu phẩy giữa chủ ngữ và động từ']] }
  ],
  err: [['Se casaron, naciendo su hija un año después.', 'Se casaron y su hija nació un año después.', 'Gerundio không diễn đạt hậu quả/sự việc sau.'], ['Me di cuenta que…', 'Me di cuenta de que…', 'darse cuenta de algo.'], ['Estimado señor,', 'Estimado señor:', 'Dấu hai chấm trong thư.']],
  q: [
    ['mc', 'Chọn câu đúng chuẩn:', ['Pienso que tienes razón.', 'Pienso de que tienes razón.'], 0, 'Dequeísmo.'],
    ['mc', 'Chọn câu đúng chuẩn:', ['Me alegro de que hayas venido.', 'Me alegro que hayas venido.'], 0, 'alegrarse de.'],
    ['mc', 'Danh từ hóa “porque la población envejece”:', ['debido al envejecimiento de la población', 'debido a que envejeciendo la población'], 0, 'envejecer → el envejecimiento.'],
    ['mc', 'Mở đầu thư trang trọng:', ['Estimada señora López:', 'Estimada señora López,'], 0, 'Dấu hai chấm.'],
    ['mc', 'Chọn câu đúng:', ['Trabajó en Lima y luego se trasladó a Quito.', 'Trabajó en Lima, trasladándose luego a Quito.'], 0, 'Gerundio chỉ sự việc sau là lỗi.'],
    ['in', 'Fue Cervantes ___ escribió el Quijote. (câu chẻ)', ['quien', 'el que'], 'ser + tiêu điểm + quien/el que.']
  ],
  rel: ['marcadores-discurso', 'relativos', 'pasiva-se'], res: ['dpd', 'fundeu']
},
{
  id: 'marcadores-discurso', cat: 'Văn phong & cú pháp nâng cao', t: 'Marcadores del discurso', vi: 'Từ nối và dấu hiệu diễn ngôn (viết và nói)', lv: ['A2', 'B1', 'B2', 'C1', 'C2'],
  sum: 'Từ nối theo chức năng: thêm, đối lập, nhượng bộ, nguyên nhân, hệ quả, diễn đạt lại, ví dụ, sắp xếp, kết luận; và các “từ đệm” khẩu ngữ.',
  core: 'Từ nối là “<b>biển chỉ đường</b>” cho người nghe/đọc: báo trước ý sắp tới là thêm vào, đối lập hay kết luận. Giám khảo DELE chấm tiêu chí <b>Coherencia</b> chủ yếu qua chúng. Nhưng đừng nhồi nhét: một đoạn văn tự nhiên có 2–4 từ nối đa dạng, đúng chức năng. Trong khẩu ngữ, các từ như <i>bueno, pues, o sea, es que</i> giúp bạn nghe tự nhiên và có thời gian suy nghĩ.',
  use: 'Viết đoạn văn và bài luận mạch lạc; nói tự nhiên, giữ lượt lời trong hội thoại.',
  b: [
    { h: 'Văn viết: theo chức năng', tb: [['Chức năng', 'Cơ bản (A2–B1)', 'Nâng cao (B2–C2)'], ['Thêm', '~además, también', '~asimismo, por otra parte, es más, incluso'], ['Đối lập', '~pero, en cambio', '~sin embargo, no obstante, ahora bien, aun así'], ['Nhượng bộ', '~aunque', '~si bien, a pesar de que, pese a (que)'], ['Nguyên nhân', '~porque, como', '~ya que, puesto que, dado que, debido a'], ['Hệ quả', '~por eso, así que', '~por lo tanto, por consiguiente, de ahí que + subj.'], ['Diễn đạt lại', '~es decir, o sea', '~en otras palabras, mejor dicho'], ['Ví dụ', '~por ejemplo', '~tal es el caso de, a modo de ejemplo'], ['Sắp xếp', '~primero, después, al final', '~en primer lugar, por un lado… por otro, a continuación, por último'], ['Kết luận', '~en resumen', '~en conclusión, en definitiva, en suma'], ['Quan điểm', '~creo que, en mi opinión', '~a mi juicio, desde mi punto de vista, considero que']] },
    { h: 'Vị trí: como vs porque', ex: [['Como estaba cansada, me fui a casa.', 'Vì mệt nên tôi về nhà.', '<i>como</i> (nguyên nhân) đứng đầu câu'], ['Me fui a casa porque estaba cansada.', 'Tôi về nhà vì mệt.', '<i>porque</i> thường đứng sau mệnh đề chính'], ['El proyecto es caro; no obstante, merece la pena.', 'Dự án tốn kém; tuy nhiên, nó đáng giá.', 'dấu chấm phẩy/chấm trước, dấu phẩy sau'], ['Ha llovido mucho, de ahí que los ríos estén crecidos.', 'Mưa nhiều, do đó nước sông dâng cao.', 'de ahí que + subjuntivo']] },
    { h: 'Khẩu ngữ: từ đệm và tín hiệu hội thoại', ex: [['Bueno, pues… a ver, yo creo que sí.', 'Ừm, thì… để xem, tôi nghĩ là có.', 'mua thời gian suy nghĩ'], ['Es que no tengo tiempo.', 'Chẳng là tôi không có thời gian.', '<i>es que</i> = biện minh, rất tự nhiên'], ['O sea, que no vienes.', 'Tức là cậu không đến chứ gì.', 'kết luận lại'], ['Oye, ¿tienes un momento?', 'Này, cậu rảnh chút không?', 'gọi sự chú ý'], ['Vale, venga, nos vemos.', 'Ừ, thôi, gặp sau nhé.', 'rất Tây Ban Nha', 'ES'], ['¿Viste? Te lo dije.', 'Thấy chưa? Tớ đã bảo mà.', 'Rioplatense', 'AR'], ['Este… no sé, la verdad.', 'Ờ… thật ra tôi không biết.', '“este” là từ đệm rất phổ biến ở Mỹ Latinh', 'LA']] }
  ],
  err: [['Porque estaba cansado, me fui.', 'Como estaba cansado, me fui.', 'Đầu câu nguyên nhân → como.'], ['Sin embargo que…', 'Sin embargo, …', 'sin embargo không đi với que.'], ['De ahí que los precios suben.', 'De ahí que los precios suban.', 'de ahí que + subjuntivo.']],
  q: [
    ['mc', '___ no tenía dinero, no compré el billete.', ['Como', 'Porque'], 0, 'Nguyên nhân đầu câu → como.'],
    ['mc', 'Es un buen candidato; ___, le falta experiencia.', ['sin embargo', 'además'], 0, 'Đối lập.'],
    ['mc', 'La empresa ha perdido clientes, ___ los despidos.', ['de ahí', 'aunque'], 0, 'Hệ quả: de ahí (+ danh từ) / de ahí que (+ subj.).'],
    ['mc', 'El examen es el 5 de mayo, ___, dentro de un mes.', ['es decir', 'no obstante'], 0, 'Diễn đạt lại.'],
    ['in', 'Si ___ es un tema complejo, intentaré explicarlo. (nhượng bộ trang trọng)', ['bien'], 'si bien + indicativo = mặc dù.'],
    ['mc', '— ¿Por qué no viniste? — ___ tenía que trabajar.', ['Es que', 'Sin embargo'], 0, '“Es que” để biện minh trong hội thoại.']
  ],
  rel: ['sintaxis-avanzada', 'subjuntivo-avanzado'], res: ['fundeu', 'cvc']
}
);
