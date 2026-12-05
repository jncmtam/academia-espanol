/* Luyện tập: câu shadowing theo cấp & vùng; đề mô phỏng rút gọn A1–C2 (nội dung tự soạn, không phải đề thi chính thức) */
ES.shadowIntro = 'Chọn một câu, nghe cả câu rồi bấm từng <b>cụm</b> để nghe riêng — mỗi cụm là một nhóm nhịp, cần nói liền một hơi. Nhại theo ở tốc độ chậm, rồi nhanh dần; ghi âm và so sánh. Giọng đọc dùng giọng của vùng tương ứng nếu máy bạn có cài (xem Cài đặt). Giọng máy chỉ là điểm khởi đầu — hãy kết hợp với ghi âm người thật (podcast, video) trong Thư viện tài nguyên.';
ES.shadowSteps = [
  '<b>Hiểu</b>: đọc câu và bản dịch, chắc chắn bạn hiểu từng từ.',
  '<b>Nghe – nhại câm</b>: nghe 2–3 lần ở tốc độ 0.75×, mấp máy môi theo.',
  '<b>Nhại từng cụm</b>: bấm từng cụm, nhại ngay sau đó; chú ý nối âm trong cụm.',
  '<b>Nhại cả câu</b>: dùng “Lặp 3 lần”, nói đè lên bản gốc, trễ khoảng nửa giây.',
  '<b>Ghi âm – so sánh</b>: ghi lại, nghe lại, sửa 1–2 điểm khác biệt lớn nhất (thường là ngữ điệu cuối câu và nối âm).'
];

ES.shadow = [
  ['A1', 'ES', 'Hola, | me llamo Lucía | y soy de Valencia.', 'Xin chào, tôi tên là Lucía và tôi đến từ Valencia.', 'nhịp câu giới thiệu, ll'],
  ['A1', 'MX', 'Mucho gusto. | ¿De dónde eres?', 'Rất hân hạnh. Bạn đến từ đâu?', 'ngữ điệu câu hỏi có từ hỏi ↘'],
  ['A1', 'ES', '¿Me pone | un café con leche, | por favor?', 'Cho tôi một ly cà phê sữa nhé?', 'câu hỏi có/không ↗'],
  ['A1', 'CO', 'Vivo en un apartamento | cerca del centro.', 'Tôi sống trong một căn hộ gần trung tâm.', 'nối âm “en‿un”'],
  ['A1', 'AR', 'Tengo dos hermanos | y una hermana.', 'Tôi có hai anh em trai và một chị gái.', 'nối âm “y‿una”'],
  ['A1', 'MX', '¿A qué hora | abre el museo?', 'Bảo tàng mở cửa lúc mấy giờ?', 'sinalefa “qué‿hora”, “abre‿el”'],
  ['A1', 'ES', 'Perdone, | ¿dónde está | la estación de metro?', 'Xin lỗi, ga tàu điện ngầm ở đâu ạ?', 'd mềm trong “dónde”, “estación”'],
  ['A1', 'CAR', 'Me gusta mucho | la música | y bailar.', 'Tôi rất thích âm nhạc và nhảy.', 'ngữ điệu khẳng định ↘'],
  ['A2', 'ES', 'El fin de semana pasado | fuimos a la playa | con unos amigos.', 'Cuối tuần trước chúng tôi đi biển với vài người bạn.', 'nhóm nhịp dài, nối “con‿unos‿amigos”'],
  ['A2', 'MX', 'Cuando era niño, | vivía con mis abuelos | en un pueblo.', 'Hồi nhỏ, tôi sống với ông bà ở một ngôi làng.', 'imperfecto, ngữ điệu liệt kê'],
  ['A2', 'CO', '¿Me regala | una botella de agua, | por favor?', 'Cho tôi một chai nước nhé?', 'lịch sự kiểu Colombia, b/v mềm'],
  ['A2', 'AR', '¿Vos querés venir | al cine | esta noche?', 'Bạn muốn đi xem phim tối nay không?', 'voseo, ngữ điệu Río de la Plata'],
  ['A2', 'ES', 'Me duele la cabeza | y tengo un poco de fiebre.', 'Tôi bị đau đầu và hơi sốt.', 'nối “tengo‿un”, r/rr'],
  ['A2', 'CAR', 'Vamos a tomar la guagua | porque está lloviendo.', 'Mình đi xe buýt đi vì trời đang mưa.', 'giọng Caribe, ll/y'],
  ['A2', 'MX', 'Ahorita no puedo, | pero te llamo | más tarde.', 'Giờ tôi chưa được, nhưng lát nữa tôi gọi bạn.', 'ngữ điệu lên–xuống kiểu Mexico'],
  ['A2', 'ES', 'He perdido las llaves | y no sé | dónde las he dejado.', 'Tôi làm mất chìa khóa và không biết đã để ở đâu.', 'pretérito perfecto, nối âm'],
  ['A2', 'CO', 'El tráfico en Bogotá | es terrible | a esta hora.', 'Giao thông ở Bogotá vào giờ này thật kinh khủng.', 'r/rr: tráfico, terrible, hora'],
  ['B1', 'ES', 'Si tuviera más tiempo, | aprendería | a tocar el piano.', 'Nếu có nhiều thời gian hơn, tôi sẽ học chơi piano.', 'câu điều kiện, nhịp hai vế'],
  ['B1', 'MX', 'Espero que te guste | la comida mexicana, | pica un poquito.', 'Hy vọng bạn thích đồ ăn Mexico, hơi cay một chút.', 'subjuntivo, giảm nhẹ -ito'],
  ['B1', 'AR', 'Che, | no sabés | lo que me pasó ayer.', 'Này, cậu không biết hôm qua tớ gặp chuyện gì đâu.', 'giọng Buenos Aires, ngữ điệu kể chuyện'],
  ['B1', 'CO', 'Lo que más me gusta | de mi ciudad | es la gente.', 'Điều tôi thích nhất ở thành phố của mình là con người.', '“lo que más”, trọng âm cuối nhóm'],
  ['B1', 'ES', 'Es que | había mucho tráfico | y he llegado tarde.', 'Tại kẹt xe quá nên tôi đến muộn.', '“es que” — lý do, giọng Tây Ban Nha'],
  ['B1', 'CAR', '¿Qué tú vas a hacer | este fin de semana?', 'Cuối tuần này cậu định làm gì?', 'câu hỏi không đảo kiểu Caribe'],
  ['B1', 'MX', 'Cuando llegues a casa, | mándame un mensaje.', 'Khi về đến nhà thì nhắn tin cho mình nhé.', 'cuando + subjuntivo'],
  ['B1', 'ES', 'Llevo tres años | estudiando español | y todavía me cuesta.', 'Tôi học tiếng Tây Ban Nha ba năm rồi mà vẫn thấy khó.', 'llevar + gerundio'],
  ['B1', 'AR', 'Dale, | nos vemos mañana | en la esquina de siempre.', 'Ok, mai gặp ở góc phố quen nhé.', 'rehilamiento không xuất hiện; nhịp “dale”'],
  ['B2', 'ES', 'No es que no quiera ir, | es que | no me encuentro bien.', 'Không phải tôi không muốn đi, mà là tôi thấy không khỏe.', 'đối lập “no es que… es que”'],
  ['B2', 'MX', 'Si me hubieras avisado, | te habría ido a buscar | al aeropuerto.', 'Nếu bạn báo trước, tôi đã ra sân bay đón bạn rồi.', 'điều kiện loại 3, nhịp dài'],
  ['B2', 'CO', 'A pesar de las dificultades, | el proyecto | ha salido adelante.', 'Bất chấp khó khăn, dự án đã tiến triển tốt.', 'nhượng bộ, nhóm nhịp'],
  ['B2', 'AR', 'La verdad | es que la película | me pareció re aburrida.', 'Thật ra tôi thấy bộ phim cực kỳ chán.', '“re” = rất; ngữ điệu Río de la Plata'],
  ['B2', 'ES', 'Por mucho que insistas, | no voy a cambiar | de opinión.', 'Dù bạn có nài nỉ thế nào, tôi cũng không đổi ý.', 'por mucho que + subjuntivo'],
  ['B2', 'CAR', 'Estamos cansados | porque trabajamos | todo el día.', 'Chúng tôi mệt vì làm việc cả ngày.', 's bật hơi kiểu Caribe (nghe nhận biết)'],
  ['B2', 'MX', 'Es fundamental que | las autoridades tomen medidas | cuanto antes.', 'Điều cốt yếu là chính quyền phải hành động càng sớm càng tốt.', 'văn phong nghị luận'],
  ['B2', 'ES', 'Me hace mucha ilusión | que vengáis | a mi boda.', 'Mình rất háo hức vì các cậu sẽ đến đám cưới mình.', 'vosotros, subjuntivo cảm xúc'],
  ['C1', 'ES', 'Cabe señalar | que los datos | no son concluyentes.', 'Cần lưu ý rằng dữ liệu chưa mang tính kết luận.', 'văn phong học thuật'],
  ['C1', 'MX', 'Aunque parezca mentira, | la situación | ha mejorado notablemente.', 'Dù khó tin, tình hình đã cải thiện đáng kể.', 'nhấn “notablemente”'],
  ['C1', 'CO', 'Desde mi punto de vista, | el problema de fondo | es la desigualdad.', 'Theo tôi, vấn đề cốt lõi là bất bình đẳng.', 'nêu ý kiến, nhịp trang trọng'],
  ['C1', 'AR', 'No digo que no tengas razón, | pero habría que matizarlo.', 'Tôi không nói bạn sai, nhưng cần nói rõ hơn sắc thái.', 'phản biện mềm'],
  ['C1', 'ES', 'De haberlo sabido, | habría actuado | de otra manera.', 'Nếu biết trước, tôi đã hành động khác.', 'de + infinitivo compuesto'],
  ['C1', 'CAR', 'Lo que te quiero decir | es que no hay prisa, | tranquilo.', 'Điều tôi muốn nói là không có gì phải vội, cứ bình tĩnh.', 'nhịp Caribe nhanh'],
  ['C1', 'MX', 'Conviene distinguir | entre lo urgente | y lo importante.', 'Nên phân biệt giữa việc gấp và việc quan trọng.', 'đối lập “lo urgente / lo importante”'],
  ['C2', 'ES', 'No es precisamente | lo que se dice | un dechado de virtudes.', 'Anh ta không hẳn là hình mẫu đức hạnh như người ta vẫn nói.', 'mỉa mai, nói giảm'],
  ['C2', 'AR', 'Si te soy sincero, | me importa tres pepinos | lo que piensen.', 'Nói thật, tôi chẳng quan tâm chút nào người ta nghĩ gì.', 'thành ngữ khẩu ngữ'],
  ['C2', 'MX', 'Sea como fuere, | habrá que tomar una decisión | antes del viernes.', 'Dù thế nào, phải ra quyết định trước thứ Sáu.', '“sea como fuere” — trang trọng'],
  ['C2', 'CO', 'Más vale prevenir que curar, | como dice el refrán.', 'Phòng bệnh hơn chữa bệnh, như tục ngữ nói.', 'tục ngữ, nhịp đối xứng'],
  ['C2', 'ES', 'Huelga decir | que la propuesta | ha sido acogida con frialdad.', 'Khỏi phải nói, đề xuất đã được đón nhận lạnh nhạt.', '“huelga decir” — văn viết trang trọng'],
  ['C2', 'CAR', 'Ese pana habla hasta por los codos, | pero es buena gente.', 'Anh bạn đó nói luyên thuyên, nhưng là người tốt.', 'thành ngữ “hablar por los codos”']
];

ES.mockIntro = 'Đề mô phỏng <b>rút gọn</b> theo định dạng DELE: mỗi phần một tarea tiêu biểu, nội dung do hệ thống tự soạn (không phải đề thi chính thức). Làm trong điều kiện thật: bấm giờ, không tra cứu, nghe tối đa hai lần. Sau đó tự chấm phần viết và nói bằng rubric ở trang DELE của cấp. Đề chính thức đầy đủ: xem trang của Instituto Cervantes trong Thư viện tài nguyên.';

ES.mock = {
  A1: {
    reading: { min: 15, title: 'Un correo de Carlos', inst: 'Lee el correo y responde a las preguntas.', text: '<p>¡Hola, Ana!</p><p>¿Qué tal? Te escribo desde mi nuevo piso en Sevilla. Es pequeño, pero muy bonito: tiene un dormitorio, una cocina y un baño. Está en el centro, cerca de la catedral. Trabajo en una tienda de ropa de lunes a viernes, de nueve a tres. Por las tardes estudio inglés en una academia.</p><p>El sábado hay una fiesta en mi casa a las ocho. ¿Quieres venir? Mi dirección es calle Feria, número 12.</p><p>Un beso,<br>Carlos</p>', qs: [
      ['mc', '¿Dónde vive Carlos ahora?', ['En Sevilla', 'En Madrid', 'En Valencia'], 0, '“Te escribo desde mi nuevo piso en Sevilla”.'],
      ['mc', '¿Cómo es el piso?', ['Pequeño y bonito', 'Grande y caro', 'Pequeño y feo'], 0, '“Es pequeño, pero muy bonito”.'],
      ['mc', '¿Qué hace Carlos por las tardes?', ['Estudia inglés', 'Trabaja en una tienda', 'Va a la catedral'], 0, '“Por las tardes estudio inglés”.'],
      ['mc', '¿Cuándo es la fiesta?', ['El sábado a las ocho', 'El viernes a las tres', 'El domingo a las nueve'], 0, ''],
      ['in', '¿En qué número de la calle Feria vive Carlos? (escribe el número en cifras)', ['12'], '']
    ] },
    listening: { min: 10, r: 'ES', title: 'En una cafetería', inst: 'Escucha la conversación (máximo dos veces) y responde.', script: '— Camarero: Buenos días. ¿Qué le pongo?\n— Clienta: Buenos días. Un café con leche y un zumo de naranja, por favor.\n— Camarero: ¿Algo para comer?\n— Clienta: Sí, una tostada con tomate.\n— Camarero: Muy bien. Son cinco euros con cincuenta.\n— Clienta: Aquí tiene. Gracias.', qs: [
      ['mc', '¿Qué bebe la clienta?', ['Café con leche y zumo de naranja', 'Té y agua', 'Solo un café'], 0, ''],
      ['mc', '¿Qué come?', ['Una tostada con tomate', 'Un bocadillo', 'Nada'], 0, ''],
      ['mc', '¿Cuánto paga?', ['5,50 €', '15,50 €', '5 €'], 0, '“cinco euros con cincuenta”.']
    ] },
    writing: { min: 20, words: '30–40', prompt: 'Escribe un mensaje a un amigo nuevo. Incluye: <ul><li>tu nombre y de dónde eres;</li><li>dónde vives y con quién;</li><li>qué te gusta hacer en tu tiempo libre;</li><li>una pregunta para tu amigo.</li></ul>', check: ['¿Has incluido los cuatro puntos?', '¿Concuerdan los artículos y adjetivos (la casa bonita)?', '¿Has conjugado todos los verbos (vivo, me gusta)?', '¿Has usado ¿…? para la pregunta?'] },
    speaking: { prep: 5, min: 3, prompt: '<b>Preséntate</b> (1–2 minutos): nombre, edad, nacionalidad, lenguas que hablas, familia, trabajo o estudios, gustos. Después, responde a preguntas como: ¿Qué haces los fines de semana? ¿Cómo es tu casa?', check: ['Frases completas con verbo conjugado.', 'Pronunciación clara de las vocales.', 'Uso correcto de ser/tener (Soy vietnamita, tengo 25 años).'] }
  },
  A2: {
    reading: { min: 20, title: 'Festival de cine de verano', inst: 'Lee el anuncio y elige la opción correcta.', text: '<p><b>CINE DE VERANO EN EL PARQUE</b></p><p>Del 1 al 31 de julio, el Ayuntamiento organiza sesiones de cine al aire libre en el parque del Oeste. Las películas empiezan a las diez de la noche, cuando ya no hace tanto calor.</p><p>La entrada es gratuita, pero es necesario reservar en la página web del Ayuntamiento. Cada persona puede reservar un máximo de cuatro entradas. Los martes hay películas infantiles a las ocho y media de la tarde.</p><p>Está prohibido entrar con bebidas de cristal. Recomendamos traer una chaqueta, porque por la noche puede hacer fresco.</p>', qs: [
      ['mc', '¿Cuánto cuestan las entradas?', ['Nada, son gratis', 'Cuatro euros', 'Depende del día'], 0, '“La entrada es gratuita”.'],
      ['mc', '¿Qué hay que hacer para ir?', ['Reservar en la web', 'Comprar en el parque', 'Llamar por teléfono'], 0, ''],
      ['mc', '¿Cuándo son las películas para niños?', ['Los martes a las 20:30', 'Todos los días a las 22:00', 'Los sábados por la mañana'], 0, ''],
      ['mc', '¿Qué no se puede llevar?', ['Bebidas en botellas de cristal', 'Chaquetas', 'Comida'], 0, ''],
      ['mc', '¿Por qué recomiendan llevar una chaqueta?', ['Porque por la noche puede hacer fresco', 'Porque hace mucho calor', 'Porque es obligatorio'], 0, '']
    ] },
    listening: { min: 12, r: 'MX', title: 'Un mensaje de voz', inst: 'Escucha el mensaje de Daniela (máximo dos veces) y responde.', script: '— Daniela: ¡Hola, Pablo! Soy Daniela. Oye, el sábado vamos a ir a Teotihuacán con mis primos. Salimos a las siete de la mañana porque luego hace mucho calor. Vamos en el carro de mi tío, así que no tienes que pagar nada. Solo trae agua, una gorra y algo de comer. Regresamos como a las cinco. Llámame antes del viernes para confirmar, ¿sale? ¡Bye!', qs: [
      ['mc', '¿Adónde van el sábado?', ['A Teotihuacán', 'A la playa', 'Al cine'], 0, ''],
      ['mc', '¿Por qué salen temprano?', ['Porque después hace mucho calor', 'Porque hay mucho tráfico', 'Porque cierran pronto'], 0, ''],
      ['mc', '¿Cómo van a ir?', ['En el carro del tío de Daniela', 'En autobús', 'En tren'], 0, '“carro” = coche (México).'],
      ['mc', '¿Qué tiene que hacer Pablo antes del viernes?', ['Llamar a Daniela', 'Comprar comida', 'Pagar el viaje'], 0, '']
    ] },
    writing: { min: 25, words: '70–80', prompt: 'Escribe un correo a un amigo contándole <b>lo que hiciste el fin de semana pasado</b>: <ul><li>adónde fuiste y con quién;</li><li>qué hicisteis;</li><li>qué fue lo que más te gustó y por qué;</li><li>invítale a hacer algo juntos el próximo fin de semana.</li></ul>', check: ['¿Usas pretérito indefinido para acciones terminadas (fui, comimos)?', '¿Usas imperfecto para describir (hacía sol, había mucha gente)?', '¿Tiene saludo y despedida?', '¿Has escrito entre 70 y 80 palabras?'] },
    speaking: { prep: 8, min: 5, prompt: '<b>Tarea 1.</b> Habla durante 2 minutos sobre <b>tus últimas vacaciones</b>: adónde fuiste, con quién, qué hiciste, qué tiempo hacía.<br><b>Tarea 2.</b> Imagina una foto: una familia está comiendo en un restaurante; hay un camarero y una niña que llora. Descríbela: ¿quiénes son?, ¿qué hacen?, ¿qué crees que pasa?', check: ['Pasados correctos (indefinido/imperfecto).', 'Descripción ordenada (primero el lugar, luego las personas).', 'Expresiones de suposición: Creo que…, Parece que…'] }
  },
  B1: {
    reading: { min: 25, title: 'Mi año trabajando desde casa', inst: 'Lee el texto de un blog y responde.', text: '<p>Cuando mi empresa nos propuso trabajar desde casa, pensé que sería perfecto: sin atascos, sin madrugones y con más tiempo para mí. Los primeros meses fueron estupendos. Me levantaba media hora antes de empezar, desayunaba tranquilamente y trabajaba en pijama.</p><p>Sin embargo, poco a poco empecé a notar algunos problemas. Echaba de menos a mis compañeros y las conversaciones en la máquina de café. Además, como el ordenador estaba siempre en el salón, me costaba desconectar: a veces seguía contestando correos a las diez de la noche.</p><p>Ahora he encontrado un equilibrio. Voy a la oficina dos días a la semana y el resto trabajo en casa, pero en una habitación separada. Cuando termino, cierro la puerta y no vuelvo a entrar hasta el día siguiente. Mi consejo para quienes empiezan es sencillo: que pongan límites claros desde el primer día.</p>', qs: [
      ['mc', 'Al principio, el autor pensaba que trabajar desde casa…', ['sería ideal', 'sería aburrido', 'sería imposible'], 0, '“pensé que sería perfecto”.'],
      ['mc', '¿Qué echaba de menos?', ['El contacto con sus compañeros', 'Los atascos', 'Levantarse temprano'], 0, ''],
      ['mc', '¿Por qué le costaba desconectar?', ['Porque el ordenador estaba en el salón', 'Porque trabajaba de noche en la oficina', 'Porque no tenía ordenador'], 0, ''],
      ['mc', '¿Cómo trabaja ahora?', ['Combina oficina y casa', 'Solo en casa', 'Solo en la oficina'], 0, '“Voy a la oficina dos días”.'],
      ['mc', 'En el texto, “madrugones” significa…', ['levantarse muy temprano', 'reuniones largas', 'viajes en coche'], 0, ''],
      ['mc', 'El consejo del autor es…', ['establecer límites desde el principio', 'trabajar en pijama', 'no ir nunca a la oficina'], 0, '']
    ] },
    listening: { min: 15, r: 'CO', title: 'Entrevista en la radio', inst: 'Escucha la entrevista (máximo dos veces) y responde.', script: '— Locutora: Buenas tardes. Hoy hablamos con Andrés Rojas, que organiza la ciclovía de los domingos en su barrio. Andrés, ¿cómo empezó la idea?\n— Andrés: Pues mire, hace tres años unos vecinos nos dimos cuenta de que los niños no tenían dónde montar en bicicleta. Entonces le pedimos a la alcaldía que cerrara la avenida principal los domingos por la mañana.\n— Locutora: ¿Y fue fácil convencerlos?\n— Andrés: Para nada. Al comienzo los comerciantes tenían miedo de perder clientes. Pero ahora venden más que antes, porque la gente pasea y se detiene en las tiendas.\n— Locutora: ¿Qué planes tienen para el futuro?\n— Andrés: Queremos que la ciclovía llegue hasta el parque y organizar clases gratuitas para adultos que no saben montar.', qs: [
      ['mc', '¿Por qué empezó la iniciativa?', ['Los niños no tenían dónde montar en bicicleta', 'Había mucha contaminación', 'La alcaldía lo propuso'], 0, ''],
      ['mc', '¿Qué pidieron a la alcaldía?', ['Cerrar la avenida los domingos por la mañana', 'Construir un parque', 'Comprar bicicletas'], 0, ''],
      ['mc', 'Al principio, los comerciantes…', ['tenían miedo de perder clientes', 'apoyaron la idea', 'cerraron sus tiendas'], 0, ''],
      ['mc', '¿Qué pasa ahora con las tiendas?', ['Venden más', 'Venden menos', 'Están cerradas los domingos'], 0, ''],
      ['mc', 'Uno de los planes futuros es…', ['ofrecer clases gratis a adultos', 'cobrar por usar la ciclovía', 'cerrar el parque'], 0, '']
    ] },
    writing: { min: 30, words: '100–120', prompt: 'Un amigo te escribe: “Me han ofrecido un trabajo en otra ciudad, pero tengo miedo de estar solo. ¿Qué hago?”. Respóndele: <ul><li>muestra que entiendes cómo se siente;</li><li>cuéntale una experiencia parecida tuya o de alguien que conoces;</li><li>dale al menos dos consejos;</li><li>despídete animándole.</li></ul>', check: ['¿Usas estructuras de consejo: Te recomiendo que…, Yo que tú…, Deberías…?', '¿Usas subjuntivo tras “te recomiendo que / es importante que”?', '¿Combinas pasados al contar tu experiencia?', '¿Al menos 4 conectores (además, sin embargo, por eso, al final)?'] },
    speaking: { prep: 10, min: 6, prompt: '<b>Exposición (2–3 min):</b> “Estudiar en el extranjero”. Habla de: ventajas, inconvenientes, tu experiencia o la de alguien que conoces, tu opinión.<br><b>Conversación (3 min):</b> responde a preguntas del examinador: ¿Qué país elegirías? ¿Qué es lo más difícil de vivir fuera? ¿Recomendarías la experiencia a todo el mundo?', check: ['Estructura clara: introducción – ideas – conclusión.', 'Opinión justificada (Creo que…, porque…).', 'Conectores y ejemplos personales.'] }
  },
  B2: {
    reading: { min: 30, title: '¿Semana laboral de cuatro días?', inst: 'Lee el artículo de opinión y responde.', text: '<p>La propuesta de reducir la semana laboral a cuatro días sin rebajar el salario ha pasado, en pocos años, de ser una utopía a convertirse en objeto de pruebas piloto en varios países. Sus defensores sostienen que un día libre adicional mejora la salud mental de los empleados y, paradójicamente, su productividad: quien descansa más rinde mejor.</p><p>No obstante, conviene no caer en el entusiasmo fácil. Lo que funciona en una empresa tecnológica con tareas flexibles difícilmente puede trasladarse a un hospital o a un comercio que abre seis días a la semana. En estos sectores, reducir la jornada implica contratar más personal, algo que no todas las empresas pueden asumir.</p><p>Por otra parte, los resultados de las pruebas, aunque prometedores, proceden en su mayoría de empresas que se ofrecieron voluntariamente, lo que podría sesgar las conclusiones. Quizá la pregunta no sea si debemos trabajar cuatro días, sino cómo adaptar el tiempo de trabajo a la realidad de cada sector.</p>', qs: [
      ['mc', 'Según sus defensores, la semana de cuatro días…', ['puede aumentar la productividad', 'reduce los salarios', 'solo beneficia a las empresas'], 0, ''],
      ['mc', 'El autor señala que en hospitales y comercios…', ['sería necesario contratar más personal', 'ya se aplica la medida', 'la productividad es menor'], 0, ''],
      ['mc', '¿Por qué podrían estar sesgados los resultados?', ['Las empresas participaron voluntariamente', 'Las pruebas duraron poco', 'Solo participaron hospitales'], 0, ''],
      ['mc', 'La postura del autor es…', ['matizada: depende del sector', 'totalmente a favor', 'totalmente en contra'], 0, ''],
      ['mc', '“No obstante” en el segundo párrafo introduce…', ['una objeción', 'un ejemplo', 'una conclusión'], 0, ''],
      ['in', 'Completa con la palabra del texto: “Quien descansa más ___ mejor.”', ['rinde'], 'rendir = producir, dar resultado.']
    ] },
    listening: { min: 15, r: 'ES', title: 'Debate: turismo en las ciudades', inst: 'Escucha el debate (máximo dos veces) e identifica las opiniones.', script: '— Presentador: Hoy debatimos sobre el turismo en los centros históricos. Marta, usted vive en el centro de Barcelona.\n— Marta: Sí, y le aseguro que la situación es insostenible. Los alquileres turísticos han expulsado a muchos vecinos. Mi barrio se ha convertido en un decorado.\n— Presentador: Javier, usted representa al sector hotelero.\n— Javier: Entiendo la preocupación, pero no olvidemos que el turismo genera miles de empleos. El problema no es el turista, sino la falta de regulación de los pisos turísticos.\n— Marta: En eso estoy de acuerdo. Pero además habría que limitar el número de cruceros que llegan cada día.\n— Javier: Ahí ya no lo veo tan claro. Muchos comercios dependen de esos visitantes.', qs: [
      ['mc', 'Para Marta, el principal problema es que…', ['los vecinos han tenido que irse del barrio', 'no hay suficientes hoteles', 'los turistas gastan poco'], 0, '“han expulsado a muchos vecinos”.'],
      ['mc', 'Javier considera que el problema es…', ['la falta de regulación de los pisos turísticos', 'el número de turistas', 'los cruceros'], 0, ''],
      ['mc', '¿En qué están de acuerdo?', ['En regular los pisos turísticos', 'En limitar los cruceros', 'En prohibir el turismo'], 0, '“En eso estoy de acuerdo”.'],
      ['mc', 'Sobre los cruceros, Javier…', ['tiene dudas sobre limitarlos', 'quiere prohibirlos', 'no dice nada'], 0, '“Ahí ya no lo veo tan claro”.']
    ] },
    writing: { min: 40, words: '150–180', prompt: 'Una revista publica opiniones de lectores sobre el tema: <b>“¿Deberían los colegios prohibir los teléfonos móviles?”</b>. Escribe tu artículo de opinión: <ul><li>presenta el tema;</li><li>expón tu postura con al menos dos argumentos;</li><li>reconoce un argumento contrario y respóndelo;</li><li>termina con una conclusión o propuesta.</li></ul>', check: ['¿Hay tesis clara en el primer párrafo?', '¿Usas concesión (Si bien…, Aunque…, Es cierto que… sin embargo…)?', '¿Subjuntivo en valoraciones (Es necesario que…, No creo que…)?', '¿Registro formal y neutro, sin coloquialismos?'] },
    speaking: { prep: 15, min: 8, prompt: '<b>Tarea:</b> El ayuntamiento quiere reducir el <b>desperdicio de alimentos</b> y propone: (1) multar a los supermercados que tiren comida; (2) crear neveras solidarias en los barrios; (3) campañas en colegios; (4) vender más barata la fruta “fea”. <br>Valora las propuestas (ventajas e inconvenientes), elige la que te parece mejor y añade una propia. Después, el examinador te hará preguntas y te llevará la contraria.', check: ['Valoración equilibrada de cada propuesta.', 'Expresiones de acuerdo/desacuerdo matizado.', 'Defensa de tu postura ante objeciones.', 'Condicionales: Si se multara…, sería…'] }
  },
  C1: {
    reading: { min: 30, title: 'Bilingüismo y cerebro', inst: 'Lee el texto y responde. Las dos últimas preguntas evalúan el uso de la lengua.', text: '<p>Durante buena parte del siglo XX se sostuvo que criar a un niño en dos lenguas podía provocarle confusión e incluso retrasar su desarrollo verbal. Hoy, esta creencia ha quedado ampliamente superada. Numerosos estudios apuntan a que el bilingüismo no solo no perjudica, sino que podría favorecer ciertas habilidades, como la capacidad de alternar entre tareas o de inhibir información irrelevante.</p><p>Ahora bien, conviene matizar el alcance de estas conclusiones. Algunos investigadores han señalado que los efectos observados varían considerablemente según la edad de adquisición, el grado de uso de cada lengua y el contexto socioeconómico de los participantes. De hecho, ciertos intentos de replicar los resultados más llamativos no han obtenido diferencias significativas.</p><p>Lo que sí parece fuera de toda duda es que la ventaja más evidente del bilingüismo no es neurológica, sino social y cultural: el acceso a dos comunidades, dos literaturas y dos maneras de nombrar el mundo.</p>', qs: [
      ['mc', 'En el siglo XX se pensaba que el bilingüismo…', ['podía perjudicar el desarrollo del lenguaje', 'mejoraba la inteligencia', 'era imprescindible'], 0, ''],
      ['mc', '“Ahora bien” introduce…', ['una matización de lo anterior', 'una consecuencia', 'un ejemplo'], 0, ''],
      ['mc', 'Según el texto, los intentos de replicar algunos resultados…', ['no siempre han confirmado las diferencias', 'los han confirmado todos', 'no se han realizado'], 0, ''],
      ['mc', 'Para el autor, la ventaja indudable del bilingüismo es…', ['social y cultural', 'neurológica', 'económica'], 0, ''],
      ['in', 'Uso de la lengua: “La teoría ha quedado ampliamente ___ (= ya no se acepta).” Escribe la palabra del texto.', ['superada'], ''],
      ['mc', 'Uso de la lengua: “Los efectos varían ___ la edad de adquisición.”', ['según', 'mediante', 'ante'], 0, '']
    ] },
    listening: { min: 15, r: 'MX', title: 'Conferencia: islas de calor urbanas', inst: 'Escucha el fragmento de conferencia (máximo dos veces). Toma notas: las usarás en la tarea de escritura.', script: '— Ponente: Se denomina isla de calor urbana al fenómeno por el cual las ciudades registran temperaturas sensiblemente más altas que las zonas rurales que las rodean. En algunas metrópolis, la diferencia nocturna puede superar varios grados. ¿Por qué ocurre? Fundamentalmente por tres factores: el asfalto y el concreto, que absorben el calor durante el día y lo liberan por la noche; la escasez de vegetación; y el calor que generan el tráfico y los aparatos de aire acondicionado. Las consecuencias no son menores: aumentan el consumo eléctrico, la contaminación y, sobre todo, los riesgos para la salud de las personas mayores. Entre las soluciones más eficaces destacan los techos verdes, los pavimentos de colores claros y, desde luego, plantar árboles, que dan sombra y refrescan el aire mediante la evaporación.', qs: [
      ['mc', 'La isla de calor urbana consiste en que…', ['las ciudades están más calientes que el campo cercano', 'hace más calor en el campo', 'llueve menos en la ciudad'], 0, ''],
      ['mc', '¿Cuál NO se menciona como causa?', ['La altitud de la ciudad', 'El asfalto y el concreto', 'La falta de vegetación'], 0, ''],
      ['mc', 'Según la ponente, el grupo más afectado en su salud es…', ['las personas mayores', 'los niños', 'los deportistas'], 0, ''],
      ['mc', 'Los árboles ayudan porque…', ['dan sombra y refrescan el aire por evaporación', 'absorben el asfalto', 'reducen el tráfico'], 0, '']
    ] },
    writing: { min: 45, words: '220–250', prompt: '<b>Mediación.</b> Trabajas en el ayuntamiento de tu ciudad. Escribe un <b>informe</b> dirigido a la concejala de Urbanismo en el que: <ul><li>resumas la información de la conferencia sobre islas de calor (causas, consecuencias, soluciones);</li><li>expliques por qué es relevante para tu ciudad;</li><li>propongas dos medidas concretas y justifiques tu elección.</li></ul>No copies frases literales de la conferencia: reformula.', check: ['¿Registro formal y adecuado al destinatario?', '¿Has reformulado en lugar de copiar?', '¿Estructura de informe: objetivo – resumen – análisis – propuestas?', '¿Conectores de nivel C1 (por consiguiente, cabe destacar, en lo que respecta a)?'] },
    speaking: { prep: 20, min: 10, prompt: '<b>Exposición (4–5 min):</b> A partir del texto “Bilingüismo y cerebro”, presenta las ideas principales y tu valoración personal.<br><b>Negociación (4–5 min):</b> Tu centro de estudios quiere elegir UNA de estas opciones para el próximo curso: (a) clases obligatorias de una segunda lengua extranjera; (b) intercambios virtuales con universidades extranjeras; (c) más horas de lengua materna. Defiende una opción y negocia con el examinador hasta llegar a un acuerdo.', check: ['Síntesis fiel del texto, sin leer.', 'Opinión matizada (si bien…, no es menos cierto que…).', 'Estrategias de negociación: proponer, ceder con condiciones, llegar a acuerdos.'] }
  },
  C2: {
    reading: { min: 35, title: 'Elogio de la lentitud', inst: 'Lee el texto y responde. Atención a los matices e ironías.', text: '<p>Vivimos, se nos dice, en la era de la eficiencia. Hemos inventado máquinas que lavan, cocinan y hasta escriben por nosotros, y sin embargo nunca habíamos tenido tan poco tiempo. Curiosa paradoja la de una sociedad que ahorra minutos con fervor de avaro para luego dilapidarlos frente a una pantalla.</p><p>No se trata, claro está, de abogar por un regreso nostálgico a la diligencia y al candil. Sería tan ingenuo como pretender detener la marea con un rastrillo. Se trata, más bien, de recuperar la soberanía sobre el propio tiempo: de decidir qué merece nuestra prisa y qué, por el contrario, solo se disfruta a fuego lento.</p><p>Porque hay cosas que se resisten tozudamente a la aceleración. Una conversación sin reloj, la lectura de una novela que no cabe en un resumen, la amistad, que —como el buen guiso— exige su tiempo y no admite microondas.</p>', qs: [
      ['mc', 'Al hablar de “fervor de avaro”, el autor sugiere que…', ['ahorramos tiempo con obsesión, pero lo malgastamos después', 'somos generosos con nuestro tiempo', 'las máquinas nos hacen avaros'], 0, ''],
      ['mc', 'La imagen de “detener la marea con un rastrillo” expresa…', ['algo inútil e ingenuo', 'una tarea difícil pero posible', 'un trabajo agrícola'], 0, ''],
      ['mc', 'La tesis del texto es que debemos…', ['decidir conscientemente a qué dedicamos la prisa', 'volver a la vida del siglo XIX', 'rechazar toda tecnología'], 0, ''],
      ['mc', 'El tono del primer párrafo es…', ['irónico', 'neutral e informativo', 'entusiasta'], 0, ''],
      ['in', 'Uso de la lengua: sustantivo derivado de “eficiente” que aparece en el texto:', ['eficiencia'], ''],
      ['mc', 'Uso de la lengua: “dilapidar” significa…', ['malgastar', 'ahorrar', 'construir'], 0, '']
    ] },
    listening: { min: 15, r: 'AR', title: 'Columna radial', inst: 'Escucha la columna de opinión (máximo dos veces) e interpreta la actitud del hablante.', script: '— Columnista: Buen día. Hoy quiero felicitar efusivamente a la empresa de telefonía que, después de apenas tres semanas, logró por fin enviarme un técnico. Un muchacho encantador, eso sí, que llegó, miró el módem con profunda tristeza y me dijo que el problema “no era de ellos”. Una maravilla. Me fui a la oficina comercial, donde me atendieron con una amabilidad conmovedora y me dieron un número de reclamo larguísimo, que guardo como recuerdo de familia. No sé ustedes, pero yo ya estoy pensando en volver a las cartas. Por lo menos el cartero, cuando no viene, no te pide que reinicies el sistema.', qs: [
      ['mc', 'Cuando el columnista “felicita” a la empresa, en realidad…', ['la critica con ironía', 'la elogia sinceramente', 'le da igual'], 0, ''],
      ['mc', '¿Cuánto tardó en llegar el técnico?', ['tres semanas', 'tres días', 'tres horas'], 0, ''],
      ['mc', '“Lo guardo como recuerdo de familia” sugiere que…', ['el reclamo no servirá para nada', 'el número es importante para su familia', 'va a usarlo pronto'], 0, ''],
      ['mc', 'La última frase sobre el cartero es…', ['un remate humorístico', 'una queja contra el correo', 'una propuesta seria'], 0, '']
    ] },
    writing: { min: 60, words: '350–400', prompt: 'A partir del texto “Elogio de la lentitud” y de la columna radial, escribe un <b>artículo de opinión</b> para un suplemento cultural titulado <i>“¿Tiempo libre o tiempo ocupado?”</i>. Integra ideas de ambas fuentes sin copiarlas, adopta una postura personal y cuida el estilo: puedes usar la ironía con moderación.', check: ['¿Integras y reformulas ambas fuentes?', '¿Hay una voz personal y un estilo cuidado?', '¿Precisión léxica (sin palabras comodín)?', '¿Coherencia y progresión temática impecables?'] },
    speaking: { prep: 20, min: 12, prompt: '<b>Presentación (5–6 min):</b> expón el contenido de “Elogio de la lentitud”, valora sus argumentos y relaciónalos con tu experiencia.<br><b>Debate (5–6 min):</b> el examinador defenderá que “la aceleración es el precio inevitable del progreso”. Rebate su postura, matiza, usa ejemplos y, si procede, humor.', check: ['Dominio de matices y registros.', 'Argumentación sólida y flexible ante objeciones.', 'Uso natural de expresiones idiomáticas.', 'Pronunciación y entonación plenamente inteligibles.'] }
  }
};
