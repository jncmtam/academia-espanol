/* Fonética y fonología — IPA, nguyên âm, phụ âm, trọng âm & dấu, ngữ điệu, biến thể vùng, lỗi đặc trưng của người Việt */
ES.moduleIntro.phon = 'Phát âm tiếng Tây Ban Nha “dễ đọc” (chữ nào âm nấy) nhưng không dễ nói tự nhiên. Module này đi từ bảng ký hiệu IPA, 5 nguyên âm, các phụ âm khó (R/RR, B/V, D, G, J, LL/Y, Ñ, Z/C), tới quy tắc trọng âm – dấu, ngữ điệu, nối âm, và sự khác biệt giữa Tây Ban Nha, Mexico, Argentina, Colombia, Caribe. Có riêng một bài về lỗi phát âm điển hình của người Việt. Bấm 🔊 để nghe; giọng máy chỉ mô phỏng gần đúng — hãy đối chiếu với ghi âm người thật trong Thư viện tài nguyên.';

ES.phon.push(
{
  id: 'f-ipa-vocales', cat: 'Nền tảng', t: 'AFI y sistema vocálico', vi: 'Ký hiệu IPA và 5 nguyên âm', lv: ['A1'],
  sum: 'Tiếng Tây Ban Nha chỉ có 5 nguyên âm, luôn đọc rõ, không bị nuốt hay biến đổi như tiếng Anh.',
  core: 'Năm nguyên âm /a e i o u/ là <b>bộ khung</b> của mọi từ. Chúng ngắn, căng, ổn định: <i>e</i> luôn là [e], không bao giờ thành “ây”; <i>o</i> luôn là [o], không thành “âu”. Nguyên âm không trọng âm vẫn đọc rõ như nguyên âm có trọng âm (khác hẳn tiếng Anh). Với người Việt: <i>e</i> nằm giữa “ê” và “e” (gần “ê” hơn), <i>o</i> nằm giữa “ô” và “o” (gần “ô” hơn).',
  use: 'Đọc đúng mọi từ mới ngay lần đầu; tra phiên âm trong từ điển; nghe phân biệt từ chỉ khác một nguyên âm (peso/piso/paso/poso/puso).',
  b: [
    { h: 'Năm nguyên âm', tb: [['Chữ', 'IPA', 'Gần với tiếng Việt', 'Ví dụ'], ['~a', '[a]', '“a” trong “ba”', '~casa [ˈka.sa]'], ['~e', '[e]', 'giữa “ê” và “e”, gần “ê”', '~mesa [ˈme.sa]'], ['~i', '[i]', '“i” trong “đi”', '~sí [si]'], ['~o', '[o]', 'giữa “ô” và “o”, gần “ô”', '~todo [ˈto.ðo]'], ['~u', '[u]', '“u” trong “thu”', '~uno [ˈu.no]']] },
    { h: 'Nguyên âm đôi và tách âm', p: 'Nguyên âm <b>yếu</b> (i, u) đứng cạnh nguyên âm <b>mạnh</b> (a, e, o) hoặc hai nguyên âm yếu với nhau tạo thành <b>nguyên âm đôi</b> trong một âm tiết: <i>bien, cuidad, aire, causa</i>. Hai nguyên âm mạnh luôn thuộc hai âm tiết (<i>le-er, ca-os</i>). Khi nguyên âm yếu mang trọng âm, nó tách ra và luôn có dấu: <i>dí-a, pa-ís, Ra-úl</i>.', ex: [['bien [bjen]', 'tốt', 'i + e: một âm tiết'], ['ciudad [θju.ˈðað] / [sju.ˈðað]', 'thành phố', 'Tây Ban Nha / Mỹ Latinh', ''], ['día [ˈdi.a]', 'ngày', 'dấu trên í tách nguyên âm đôi'], ['país [pa.ˈis]', 'đất nước'], ['peso – piso – paso – puso', 'cân nặng – tầng/căn hộ – bước – (anh ấy) đặt', 'chỉ khác một nguyên âm']] },
    { h: 'Đọc phiên âm IPA cơ bản', li: ['<b>[ˈ]</b> đặt trước âm tiết mang trọng âm: [ˈka.sa].', '<b>[.]</b> ranh giới âm tiết.', '<b>[β ð ɣ]</b>: b, d, g “mềm” (xem bài [[f-bdg]]).', '<b>[ɾ]</b> r rung một lần; <b>[r]</b> rr rung nhiều lần.', '<b>[θ]</b> z/ce/ci ở Tây Ban Nha (như “th” trong “think”).', '<b>[x]</b> j/ge/gi — gần “kh” tiếng Việt.', '<b>[ɲ]</b> ñ — gần “nh” tiếng Việt.', '<b>[ʝ]</b> y/ll ở phần lớn các vùng; <b>[ʒ]/[ʃ]</b> ở Buenos Aires.'] }
  ],
  err: [['mesa [ˈmei.sa] (đọc “mây-xa”)', 'mesa [ˈme.sa]', 'e không trượt thành “ây” như tiếng Anh.'], ['no [nou]', 'no [no]', 'o giữ nguyên, không thành “âu”.'], ['chocolate đọc nuốt nguyên âm cuối', 'cho-co-la-te: đọc đủ 4 âm tiết', 'Nguyên âm cuối không bao giờ câm.']],
  q: [['mc', '“Mesa” đọc đúng là:', ['[ˈme.sa]', '[ˈmei.sa]', '[ˈmi.sa]'], 0, 'e luôn là [e].'], ['mc', '“País” có mấy âm tiết?', ['2 (pa-ís)', '1 (pais)'], 0, 'Dấu trên í tách nguyên âm đôi.'], ['mc', '“Ciudad” có mấy âm tiết?', ['2 (ciu-dad)', '3 (ci-u-dad)'], 0, 'iu là nguyên âm đôi.'], ['mc', 'Nguyên âm không có trọng âm trong tiếng Tây Ban Nha:', ['vẫn đọc rõ', 'bị đọc lướt thành “ơ”'], 0, 'Không có hiện tượng giảm nguyên âm như tiếng Anh.']],
  rel: ['f-consonantes', 'f-acentuacion'], res: ['dle', 'soundsofspeech']
},
{
  id: 'f-consonantes', cat: 'Nền tảng', t: 'Consonantes: letra y sonido', vi: 'Phụ âm: chữ viết và âm', lv: ['A1', 'A2'],
  sum: 'Các quy tắc đọc chữ cái cần nắm ngay từ đầu: C/QU/K, G/GU/GÜ, H câm, X, và các phụ âm không bật hơi.',
  core: 'Tiếng Tây Ban Nha có chính tả gần như “ghi âm”: biết quy tắc là đọc được mọi từ. Ba điểm mấu chốt: (1) <b>c, g đổi âm trước e, i</b>; (2) <b>h luôn câm</b>; (3) <b>p, t, k không bật hơi</b> — giống “t” trong tiếng Việt chứ không phải “th”.',
  use: 'Đọc to văn bản lạ không vấp; viết đúng chính tả từ nghe.',
  b: [
    { h: 'Bảng quy tắc đọc', tb: [['Chữ', 'Âm', 'Ví dụ'], ['~ca, co, cu / que, qui / k', '[k]', '~casa, queso, kilo'], ['~ce, ci / z', '[θ] (TBN) · [s] (Mỹ Latinh)', '~cena, cine, zapato'], ['~ga, go, gu / gue, gui', '[g] / [ɣ]', '~gato, guerra, guitarra (u câm)'], ['~güe, güi', '[gw]', '~pingüino, vergüenza'], ['~ge, gi / j', '[x] (gần “kh”)', '~gente, girar, jamón'], ['~h', 'câm', '~hola [ˈo.la], hacer'], ['~ch', '[tʃ]', '~mucho, chico'], ['~x', '[ks] (giữa nguyên âm); [s] trước phụ âm (thường)', '~examen, taxi; extranjero'], ['~ñ', '[ɲ] (gần “nh”)', '~niño, España'], ['~v', '[b] — giống hệt b', '~vaso = [ˈba.so]']] },
    { h: 'Không bật hơi', p: 'Tiếng Anh đọc <i>p, t, k</i> có luồng hơi (“pʰ, tʰ, kʰ”). Tiếng Tây Ban Nha thì không: <i>t</i> giống “t” trong “tôi”, không giống “th” trong “thôi”. <i>t, d</i> là âm <b>răng</b>: đầu lưỡi chạm mặt sau răng cửa trên.', ex: [['tapa', 'nắp; món nhắm', 't như “t” tiếng Việt'], ['pato', 'con vịt'], ['casa', 'ngôi nhà', 'c như “c” trong “ca”']] },
    { h: 'Trường hợp đặc biệt', li: ['<b>México, Oaxaca, Texas</b>: chữ x đọc [x] (như j) — dấu vết chính tả cổ: [ˈme.xi.ko].', '<b>hie-, hue-</b>: <i>hielo</i> [ˈʝe.lo], <i>hueso</i> [ˈwe.so] (khẩu ngữ có khi [ˈgwe.so]).', 'Chữ <b>w</b> chỉ có trong từ mượn: <i>wifi</i> [ˈwi.fi], <i>whisky</i>.'] }
  ],
  err: [['hola đọc [ˈho.la]', '[ˈo.la]', 'h luôn câm.'], ['guitarra đọc “gu-i-ta-rra”', '[gi.ˈta.ra]', 'u trong gui/gue câm (trừ khi có ü).'], ['gente đọc [ˈgen.te]', '[ˈxen.te]', 'g trước e, i = [x].']],
  q: [['mc', '“Hacer” đọc là:', ['[a.ˈθeɾ] / [a.ˈseɾ]', '[ha.ˈkeɾ]'], 0, 'h câm, ce = [θ]/[s].'], ['mc', 'Trong “guerra”, chữ u:', ['câm', 'đọc [u]'], 0, 'gue = [ge].'], ['mc', 'Chữ nào có âm [gw]?', ['pingüino', 'guitarra', 'gato'], 0, 'ü báo hiệu phải đọc u.'], ['mc', '“México” đọc âm x là:', ['[x] như j', '[ks]'], 0, 'Chính tả truyền thống.'], ['in', 'Viết từ “vergüenza” (xấu hổ) — điền chữ còn thiếu: verg_enza', ['ü'], 'Cần dấu hai chấm để đọc u.']],
  rel: ['f-ipa-vocales', 'f-bdg', 'f-jgy'], res: ['dle']
},
{
  id: 'f-r-rr', cat: 'Phụ âm khó', t: 'R simple y RR múltiple', vi: 'R rung một lần và RR rung nhiều lần', lv: ['A1', 'A2', 'B1'],
  sum: 'Hai âm khác nhau phân biệt nghĩa: pero/perro, caro/carro. Cách luyện rung lưỡi từng bước cho người Việt.',
  core: '<b>[ɾ]</b> (vỗ lưỡi một lần) và <b>[r]</b> (rung nhiều lần) là hai âm vị riêng: <i>pero</i> (nhưng) ≠ <i>perro</i> (con chó). [ɾ] khá giống chữ “r” khi một số người miền Nam Việt Nam đọc nhanh nhẹ, hoặc “t/đ” đọc lướt trong tiếng Anh Mỹ “water”. <b>Không đọc r như “r” miền Bắc [z]</b>.',
  use: 'Nói rõ nghĩa (caro/carro, pero/perro, coro/corro); nghe phân biệt khi người bản xứ nói nhanh.',
  b: [
    { h: 'Khi nào là [ɾ], khi nào là [r]?', tb: [['Vị trí', 'Âm', 'Ví dụ'], ['Giữa hai nguyên âm, chữ r', '[ɾ]', '~pero, caro, hora'], ['Sau phụ âm (trừ l, n, s): br, tr, pr…', '[ɾ]', '~tres, libro, problema'], ['Cuối âm tiết / cuối từ', '[ɾ] (nhấn mạnh có thể rung)', '~hablar, puerta'], ['Chữ rr', '[r]', '~perro, carro, tierra'], ['r đầu từ', '[r]', '~rosa, Roma, rojo'], ['r sau l, n, s', '[r]', '~honra, alrededor, Israel']] },
    { h: 'Luyện từng bước', li: ['<b>Bước 1 — [ɾ]:</b> nói nhanh “ta-đa-ta-đa” rồi chuyển thành “para”, “cara”, “toro”. Đầu lưỡi chỉ chạm nhẹ vào lợi một lần.', '<b>Bước 2 — cụm tr, dr:</b> chèn “ơ” rất ngắn rồi bỏ dần: “tơ-res → tres”. Người Việt hay biến tr thành “ch” miền Bắc — đây là lỗi.', '<b>Bước 3 — [r]:</b> thả lỏng lưỡi, để đầu lưỡi gần lợi, thổi mạnh luồng hơi cho lưỡi tự “run”. Bắt đầu bằng “drrr” (d giúp khởi động), sau đó “d-rosa → rosa”.', '<b>Bước 4:</b> cặp tối thiểu, đọc chậm rồi nhanh dần: pero/perro, caro/carro, para/parra, coro/corro.', 'Luyện 3–5 phút mỗi ngày trong vài tuần; nhiều người mất 1–3 tháng để rung ổn định — kiên trì là đủ.'], ex: [['pero / perro', 'nhưng / con chó'], ['caro / carro', 'đắt / xe hơi (Mỹ Latinh); xe đẩy'], ['El perro de Rosa corre rápido.', 'Con chó của Rosa chạy nhanh.', 'năm âm [r]'], ['Tres tristes tigres tragaban trigo en un trigal.', 'Ba con hổ buồn nuốt lúa mì trên cánh đồng lúa mì.', 'câu nói lẹo luyện tr']] },
    { h: 'Biến thể vùng', p: 'Ở Puerto Rico, rr có thể phát âm ở vòm mềm [x]/[ʀ] (<i>carro</i> nghe gần “cajo”); ở Caribe, r cuối âm tiết hay thành l (<i>puerta</i> → “puelta”). Ở vùng Andes và một phần Mexico, rr có thể rít [ř] (nghe như “zh”). Đây là đặc điểm vùng, không cần bắt chước nhưng cần nghe hiểu.' }
  ],
  err: [['pero đọc [ˈpe.ro] (rung mạnh)', '[ˈpe.ɾo]', 'Rung mạnh → thành “perro” (con chó).'], ['rosa đọc [ˈɾo.sa] hoặc “zô-xa”', '[ˈro.sa]', 'r đầu từ luôn rung nhiều lần; không đọc như “r” miền Bắc.'], ['tres đọc “chét”', '[tɾes]', 't và r là hai âm riêng.']],
  q: [['mc', 'Từ nào có âm [r] rung nhiều lần?', ['honra', 'hora', 'pero'], 0, 'r sau n → [r].'], ['mc', '“Caro” có nghĩa là:', ['đắt', 'xe hơi'], 0, 'carro = xe hơi.'], ['mc', 'Chữ r trong “Roma”:', ['[r] rung nhiều lần', '[ɾ] vỗ một lần'], 0, 'r đầu từ = [r].'], ['mc', 'Chữ r trong “problema”:', ['[ɾ]', '[r]'], 0, 'Sau phụ âm p → [ɾ].']],
  rel: ['f-errores-vn'], res: ['soundsofspeech', 'forvo']
},
{
  id: 'f-bdg', cat: 'Phụ âm khó', t: 'B/V, D, G: oclusivas y aproximantes', vi: 'B/V, D, G: âm tắc và âm “mềm”', lv: ['A2', 'B1', 'B2'],
  sum: 'b và v đọc giống nhau; b, d, g đổi thành âm “mềm” [β ð ɣ] khi đứng giữa nguyên âm — bí quyết nghe “mượt” như người bản xứ.',
  core: '<b>B và V là cùng một âm</b> (/b/) — chữ khác nhau chỉ vì lịch sử. Âm /b d g/ có hai dạng: <b>tắc</b> [b d g] sau ngừng nghỉ và sau m/n (và [d] sau l), <b>tiếp cận</b> [β ð ɣ] ở mọi vị trí khác — môi/lưỡi chỉ khép gần chứ không đóng hẳn. Đọc mọi d thành “đ” cứng là dấu hiệu rõ nhất của giọng nước ngoài.',
  use: 'Nói trôi chảy, tự nhiên; nghe hiểu người nói nhanh (nado [ˈna.ðo] nghe gần “nao” ở khẩu ngữ).',
  b: [
    { h: 'Hai dạng của mỗi âm', tb: [['Âm', 'Dạng tắc (sau ngừng, sau m/n)', 'Dạng mềm (giữa nguyên âm…)'], ['/b/ (b, v)', '~[b]: ¡Vamos! · un vaso [um ˈba.so]', '~[β]: lavar [la.ˈβaɾ], el vino [el ˈβi.no]'], ['/d/', '~[d]: ¡Dame! · cuando · el día', '~[ð]: dedo [ˈde.ðo], nada [ˈna.ða]'], ['/g/', '~[g]: ¡Gracias! · tengo [ˈteŋ.go]', '~[ɣ]: agua [ˈa.ɣwa], amigo [a.ˈmi.ɣo]']] },
    { h: 'Mẹo cho người Việt', li: ['[ɣ] trong <i>amigo, agua</i> rất giống chữ <b>“g” tiếng Việt</b> trong “ga, gà” — bạn đã có sẵn âm này!', '[ð] giống “th” trong tiếng Anh “this” nhưng nhẹ hơn: đầu lưỡi chạm nhẹ mép răng.', '[β]: hai môi khép gần, không chạm hẳn, không dùng răng như “v” tiếng Việt.', 'Không đọc chữ <i>d</i> như “d” miền Bắc [z] và không đọc như “đ” [ɗ] (âm hút vào của tiếng Việt).'] },
    { h: 'Khẩu ngữ: -ado → -ao', p: 'Ở Tây Ban Nha (và Caribe), [ð] trong đuôi <i>-ado</i> thường gần như biến mất trong khẩu ngữ: <i>cansado → cansao</i>, <i>he terminado → he terminao</i>. Hiểu là đủ; khi nói trang trọng hãy phát âm đầy đủ.', ex: [['Estoy cansao.', 'Tôi mệt.', 'khẩu ngữ Tây Ban Nha', 'ES'], ['Madrid [ma.ˈðɾið] / [ma.ˈðɾiθ] / [ma.ˈðɾi]', 'Madrid', 'd cuối từ rất yếu, ở Madrid có khi thành [θ]', 'ES']] }
  ],
  err: [['vaso [ˈva.so] với v môi-răng', '[ˈba.so]', 'Tiếng Tây Ban Nha chuẩn không có [v] môi-răng.'], ['nada [ˈna.da] với d cứng', '[ˈna.ða]', 'd giữa nguyên âm là [ð].'], ['dedo đọc “zê-zô” (kiểu miền Bắc)', '[ˈde.ðo]', 'd không bao giờ là [z].']],
  q: [['mc', '“Vino” và “bino” (nếu tồn tại) đọc:', ['giống nhau', 'khác nhau'], 0, 'b = v.'], ['mc', 'Chữ d trong “nada”:', ['[ð] mềm', '[d] cứng'], 0, 'Giữa hai nguyên âm.'], ['mc', 'Chữ g trong “tengo”:', ['[g] tắc', '[ɣ] mềm'], 0, 'Sau n → tắc.'], ['mc', 'Âm [ɣ] trong “amigo” gần với:', ['“g” tiếng Việt trong “gà”', '“gh” tiếng Anh'], 0, '']],
  rel: ['f-consonantes', 'f-ritmo-enlace'], res: ['soundsofspeech']
},
{
  id: 'f-jgy', cat: 'Phụ âm khó', t: 'J, G, LL, Y, Ñ, CH', vi: 'Các âm J, G, LL, Y, Ñ, CH', lv: ['A1', 'A2'],
  sum: 'Tin vui: phần lớn các âm này đã có trong tiếng Việt — kh, nh, ch.',
  core: 'Người Việt có lợi thế lớn: <b>j = “kh”</b> [x], <b>ñ = “nh”</b> [ɲ], <b>ch ≈ “ch”</b> (thêm chút xát). Âm <b>y/ll</b> ở đa số vùng là [ʝ] — giống “gi” miền Nam/“d” miền Nam đọc mạnh (như trong “dạ”), nhưng thay đổi nhiều theo vùng (xem [[f-yeismo]]).',
  use: 'Phát âm chuẩn ngay từ đầu những âm mà người học phương Tây thấy khó.',
  b: [
    { h: 'Đối chiếu với tiếng Việt', tb: [['Chữ', 'IPA', 'Âm tiếng Việt gần nhất', 'Ví dụ'], ['~j, ge, gi', '[x] (Caribe, Andalucía, Colombia: [h])', '“kh” trong “không”', '~jamón, gente, ojo'], ['~ñ', '[ɲ]', '“nh” trong “nhà”', '~año, niño, España'], ['~ch', '[tʃ]', '“ch” (thêm xát nhẹ)', '~chico, mucho, noche'], ['~y, ll', '[ʝ] (đa số)', '“gi/d” miền Nam đọc mạnh', '~yo, llamar, calle'], ['~y (cuối từ, “và”)', '[i]', '“i”', '~hoy, muy, y']] },
    { h: 'Ví dụ', ex: [['El niño come jamón.', 'Cậu bé ăn giăm bông.', 'ñ = nh, j = kh'], ['Mañana es mi cumpleaños.', 'Ngày mai là sinh nhật tôi.'], ['¿Cómo te llamas?', 'Bạn tên gì?', 'll = [ʝ] (đa số vùng)'], ['Muchas gracias, buenas noches.', 'Cảm ơn nhiều, chúc ngủ ngon.']] },
    { h: 'Cẩn thận: año ≠ ano', warn: '<i>año</i> (năm) và <i>ano</i> (hậu môn) khác nhau chỉ ở ñ. “Tengo 25 años” phải có âm “nh”.' }
  ],
  reg: 'j: Tây Ban Nha miền Bắc–Trung đọc mạnh, có khi rung ở lưỡi gà [χ]; Mexico [x] nhẹ hơn; Caribe, Colombia (nhiều vùng), Trung Mỹ, Andalucía, Canarias đọc [h] như “h” tiếng Việt. ch: ở Panamá, Chile, một phần Andalucía có thể đọc [ʃ] (“sh”).',
  q: [['mc', '“Año” đọc gần với:', ['“a-nhô”', '“a-nô”'], 0, 'ñ = nh.'], ['mc', 'Chữ j trong “ojo” gần với âm tiếng Việt:', ['kh', 'gi', 'h câm'], 0, ''], ['mc', 'Chữ y trong “muy”:', ['[i]', '[ʝ]'], 0, 'Cuối từ y là nguyên âm.'], ['in', 'Tengo veinte a_os. (điền chữ cái)', ['ñ'], 'años (năm), không phải anos!']],
  rel: ['f-yeismo', 'f-consonantes'], res: ['forvo']
},
{
  id: 'f-seseo', cat: 'Biến thể', t: 'Distinción, seseo y ceceo', vi: 'Phân biệt S/Z, seseo và ceceo', lv: ['A2', 'B1', 'B2'],
  sum: 'Vì sao người Madrid nói “gracias” với âm “th” còn người Mexico nói với âm “s” — và cả hai đều chuẩn.',
  core: 'Có ba hệ thống, <b>đều là chuẩn mực</b> trong vùng của mình: <b>distinción</b> (miền Bắc–Trung Tây Ban Nha) phân biệt /s/ (s) và /θ/ (z, ce, ci): <i>casa</i> ≠ <i>caza</i>. <b>Seseo</b> (toàn bộ Mỹ Latinh, Canarias, một phần Andalucía) dùng [s] cho cả hai: <i>casa = caza</i>. <b>Ceceo</b> (một số vùng Andalucía) dùng âm giống [θ] cho cả hai. Khoảng 90% người nói tiếng Tây Ban Nha dùng seseo.',
  use: 'Chọn một hệ thống và nhất quán; nhận diện xuất xứ người nói; không “sửa” người khác vì họ dùng hệ khác.',
  b: [
    { h: 'So sánh', tb: [['Từ', 'Distinción (Madrid)', 'Seseo (México, Bogotá…)', 'Ceceo (một phần Andalucía)'], ['~casa (nhà)', '[ˈka.sa]', '[ˈka.sa]', '[ˈka.θa]'], ['~caza (săn bắn)', '[ˈka.θa]', '[ˈka.sa]', '[ˈka.θa]'], ['~cocer (nấu)', '[ko.ˈθeɾ]', '[ko.ˈseɾ]', '[ko.ˈθeɾ]'], ['~coser (may)', '[ko.ˈseɾ]', '[ko.ˈseɾ]', '[ko.ˈθeɾ]'], ['~gracias', '[ˈgɾa.θjas]', '[ˈgɾa.sjas]', '[ˈgɾa.θjaθ]']] },
    { h: 'Chi tiết tinh tế', li: ['/s/ ở miền Bắc–Trung Tây Ban Nha thường là <b>s đầu lưỡi</b> (apical [s̺]), nghe hơi “sh” với người Mỹ Latinh; /s/ Mỹ Latinh là s mặt lưỡi (laminal), giống “x” tiếng Việt.', '[θ] là âm đặt đầu lưỡi giữa hai hàm răng — không phải “th” [tʰ] của tiếng Việt, cũng không phải [f].', 'Truyền thuyết “vua nói ngọng nên cả nước bắt chước” là <b>sai</b>: distinción là kết quả của biến đổi âm vị học thế kỷ XVI–XVII.'] },
    { h: 'Ví dụ — nghe hai giọng', ex: [['Necesito cinco cervezas.', 'Tôi cần năm chai bia.', 'distinción: [θ] ×4', 'ES'], ['Necesito cinco cervezas.', 'Tôi cần năm chai bia.', 'seseo: [s] ×4', 'MX']] }
  ],
  err: [['Học Mỹ Latinh nhưng thỉnh thoảng chen âm [θ]', 'Nhất quán một hệ', 'Trộn hai hệ nghe thiếu tự nhiên.'], ['Đọc z như [z] tiếng Anh “zoo”', '[θ] hoặc [s]', 'Tiếng Tây Ban Nha không có [z] như từ riêng (chỉ xuất hiện trước phụ âm hữu thanh: mismo [ˈmiz.mo]).']],
  q: [['mc', 'Ở Mexico, “caza” và “casa”:', ['đọc giống nhau', 'đọc khác nhau'], 0, 'Seseo.'], ['mc', 'Hệ nào phổ biến nhất trên thế giới?', ['seseo', 'distinción', 'ceceo'], 0, 'Toàn bộ Mỹ Latinh dùng seseo.'], ['mc', 'Người Madrid đọc “zapato”:', ['[θa.ˈpa.to]', '[sa.ˈpa.to]', '[za.ˈpa.to]'], 0, 'Distinción.'], ['mc', 'Ceceo là:', ['dùng âm giống [θ] cho cả s và z', 'dùng [s] cho cả s và z'], 0, '']],
  rel: ['f-regiones', 'f-yeismo'], res: ['cvc']
},
{
  id: 'f-yeismo', cat: 'Biến thể', t: 'Yeísmo y rehilamiento', vi: 'Yeísmo (LL = Y) và âm “sh/zh” của Buenos Aires', lv: ['A2', 'B1', 'B2'],
  sum: 'Ngày nay đại đa số người nói không phân biệt ll và y. Ở Río de la Plata, chúng thành “zh/sh”: yo [ʃo], calle [ˈka.ʃe].',
  core: '<b>Yeísmo</b>: ll và y phát âm giống nhau ([ʝ] hoặc [ɟʝ]) — chuẩn ở hầu hết Tây Ban Nha và Mỹ Latinh. Sự phân biệt cũ /ʎ/ (ll) ≠ /ʝ/ (y) chỉ còn ở một số vùng (một phần vùng Andes — Bolivia, Paraguay, Peru — và vài vùng nông thôn Tây Ban Nha). <b>Rehilamiento</b> ở Buenos Aires/Montevideo: [ʒ] (“zh”), và ở thế hệ trẻ [ʃ] (“sh”).',
  use: 'Nhận diện ngay người Argentina/Uruguay; nghe hiểu “sho me shamo” = yo me llamo.',
  b: [
    { h: 'Bốn cách đọc “Yo me llamo Guillermo y vivo en la calle Mayo”', tb: [['Hệ', 'Phát âm ll/y', 'Vùng'], ['Yeísmo thường', '[ʝ]', 'Đa số Tây Ban Nha, Mexico, Colombia, Caribe'], ['Rehilado hữu thanh', '[ʒ] “zh”', 'Río de la Plata (thế hệ lớn tuổi hơn)'], ['Rehilado vô thanh', '[ʃ] “sh”', 'Buenos Aires (thế hệ trẻ)'], ['Phân biệt (lleísmo)', 'll [ʎ] ≠ y [ʝ]', 'Một phần vùng Andes, Paraguay, vài vùng ở Tây Ban Nha']] },
    { h: 'Ví dụ', ex: [['Yo me llamo Lucía.', 'Tôi tên là Lucía.', 'yeísmo [ʝo me ˈʝa.mo]', 'MX'], ['Yo me llamo Lucía.', 'Tôi tên là Lucía.', 'rehilamiento [ʃo me ˈʃa.mo]', 'AR'], ['¿Ya llegaste a la playa?', 'Cậu tới bãi biển chưa?', '', 'AR']] },
    { h: 'Hệ quả chính tả', warn: 'Vì đọc giống nhau, người bản xứ cũng hay viết nhầm: <i>haya</i> (động từ haber) – <i>halla</i> (tìm thấy) – <i>allá</i> (đằng kia); <i>vaya</i> (đi) – <i>valla</i> (hàng rào); <i>cayó</i> (ngã) – <i>calló</i> (im lặng). Hãy học chính tả theo nghĩa.' }
  ],
  q: [['mc', 'Một người nói “sho me shamo”. Họ có lẽ đến từ:', ['Buenos Aires', 'Madrid', 'Ciudad de México'], 0, 'Rehilamiento vô thanh.'], ['mc', 'Yeísmo là:', ['ll và y đọc giống nhau', 'll và y đọc khác nhau'], 0, ''], ['mc', 'Chọn chính tả đúng: “Se ___ al suelo.” (anh ấy ngã xuống đất)', ['cayó', 'calló'], 0, 'caerse → cayó; callarse (im lặng) → calló.']],
  rel: ['f-seseo', 'f-regiones'], res: ['cvc']
},
{
  id: 'f-acentuacion', cat: 'Trọng âm & chính tả', t: 'Acento prosódico y tilde', vi: 'Trọng âm và quy tắc đặt dấu', lv: ['A1', 'A2', 'B1'],
  sum: 'Mọi từ có một âm tiết nhấn. Ba quy tắc giúp bạn biết trọng âm khi đọc và biết khi nào phải viết dấu.',
  core: 'Trọng âm trong tiếng Tây Ban Nha <b>phân biệt nghĩa</b>: <i>término</i> (thuật ngữ) – <i>termino</i> (tôi kết thúc) – <i>terminó</i> (anh ấy đã kết thúc); <i>papa</i> (khoai tây; Giáo hoàng) – <i>papá</i> (bố). Dấu (<i>tilde</i>) chỉ được viết khi trọng âm <b>đi ngược quy tắc mặc định</b>. Người Việt hay đọc mọi âm tiết đều nhau (như tiếng Việt) → cần luyện “nhấn – nhả”.',
  use: 'Đọc đúng mọi từ lạ; viết đúng chính tả (mất dấu = lỗi chính tả, bị trừ điểm DELE phần viết).',
  b: [
    { h: 'Quy tắc mặc định (không cần dấu)', li: ['Từ tận cùng bằng <b>nguyên âm, -n, -s</b> → nhấn âm tiết <b>áp chót</b>: <i>casa, hablan, libros</i>.', 'Từ tận cùng bằng <b>phụ âm khác</b> (trừ n, s) → nhấn âm tiết <b>cuối</b>: <i>hablar, ciudad, reloj</i>.'] },
    { h: 'Khi nào viết dấu', tb: [['Loại từ', 'Nhấn ở', 'Viết dấu khi', 'Ví dụ'], ['Aguda', 'âm tiết cuối', 'tận cùng nguyên âm, -n, -s', '~café, canción, inglés · (không dấu: reloj, hablar)'], ['Llana / grave', 'áp chót', 'tận cùng phụ âm khác n, s', '~árbol, fácil, lápiz · (không dấu: casa, joven)'], ['Esdrújula', 'thứ ba từ cuối', '<b>luôn luôn</b>', '~música, teléfono, rápido'], ['Sobresdrújula', 'thứ tư từ cuối', '<b>luôn luôn</b>', '~dígamelo, explícaselo']] },
    { h: 'Dấu phân biệt và dấu tách âm', tb: [['Có dấu', 'Không dấu'], ['~tú (bạn)', '~tu (của bạn)'], ['~él (anh ấy)', '~el (mạo từ)'], ['~mí (tôi — sau giới từ)', '~mi (của tôi)'], ['~sí (vâng; bản thân)', '~si (nếu)'], ['~sé (tôi biết; hãy là)', '~se (đại từ)'], ['~té (trà)', '~te (đại từ)'], ['~más (hơn)', '~mas (nhưng — văn cổ)'], ['~qué, quién, cómo, dónde, cuándo, cuánto (hỏi/cảm thán)', '~que, quien, como, donde… (quan hệ)']], p: 'Dấu tách nguyên âm đôi luôn viết, bất kể quy tắc chung: <i>día, río, país, oído, Raúl</i>. Từ đơn âm tiết bình thường không có dấu: <i>fue, dio, vio, fui, guion</i>. Theo <i>Ortografía</i> 2010 của RAE, <i>solo</i> và đại từ chỉ định (<i>este, ese</i>) không cần dấu; từ 2023 RAE cho phép dùng dấu ở <i>sólo</i> khi người viết thấy có nguy cơ hiểu lầm.' },
    { h: 'Cặp từ khác nghĩa vì trọng âm', ex: [['término – termino – terminó', 'thuật ngữ – tôi kết thúc – anh ấy đã kết thúc'], ['papa – papá', 'khoai tây/Giáo hoàng – bố'], ['hablo – habló', 'tôi nói – anh ấy đã nói'], ['ánimo – animo – animó', 'tinh thần – tôi cổ vũ – anh ấy đã cổ vũ']] }
  ],
  err: [['Habló (ý: tôi nói)', 'Hablo', 'habló = anh ấy đã nói.'], ['examenes', 'exámenes', 'Số nhiều thành esdrújula → cần dấu (examen không dấu).'], ['cancíones', 'canciones', 'canción có dấu, canciones thì không.'], ['fué, dió', 'fue, dio', 'Đơn âm tiết: không dấu.']],
  q: [['mc', '“Arbol” có cần dấu không?', ['Có: árbol', 'Không'], 0, 'Llana tận cùng -l → dấu.'], ['mc', '“Ciudad” nhấn ở:', ['-dad (cuối)', 'ciu- (đầu)'], 0, 'Tận cùng -d → nhấn cuối, không dấu.'], ['in', 'Viết đúng: telefono', ['teléfono'], 'Esdrújula luôn có dấu.'], ['in', 'Số nhiều của “joven”:', ['jóvenes'], 'Thành esdrújula → dấu.'], ['mc', '¿Quieres ___? (trà)', ['té', 'te'], 0, 'té = trà.'], ['mc', '___ tienes tiempo, llámame. (nếu)', ['Si', 'Sí'], 0, 'si = nếu.'], ['in', 'Viết đúng: cancion', ['canción'], 'Aguda tận cùng -n.']],
  rel: ['f-entonacion'], res: ['dpd', 'fundeu']
},
{
  id: 'f-entonacion', cat: 'Ngữ điệu & nhịp', t: 'Entonación', vi: 'Ngữ điệu câu', lv: ['A1', 'A2', 'B1', 'B2'],
  sum: 'Câu khẳng định xuống giọng, câu hỏi có/không lên giọng, câu hỏi có từ để hỏi thường xuống giọng — và tiếng Việt có thanh điệu không có nghĩa là bạn sẵn ngữ điệu câu.',
  core: 'Tiếng Việt dùng cao độ cho từng âm tiết (thanh điệu); tiếng Tây Ban Nha dùng cao độ cho <b>cả câu</b> (ngữ điệu). Vì vậy câu hỏi có/không thường chỉ khác câu khẳng định ở <b>ngữ điệu</b>: <i>Tienes hambre.</i> ↘ / <i>¿Tienes hambre?</i> ↗. Người Việt thường “gắn dấu” lên âm tiết → giọng giật cục; hãy để giọng chạy thành đường cong mượt.',
  use: 'Hỏi đúng không cần “có… không”; biểu lộ ngạc nhiên, lịch sự, mỉa mai bằng giọng.',
  b: [
    { h: 'Các mẫu cơ bản (tiếng chuẩn chung)', tb: [['Loại câu', 'Đường nét', 'Ví dụ'], ['Khẳng định', '↘ xuống ở cuối', '~Vivo en Hanói. ↘'], ['Hỏi có/không', '↗ lên ở cuối', '~¿Vives en Hanói? ↗'], ['Hỏi có từ hỏi', '↘ thường xuống (↗ khi thân thiện/nhắc lại)', '~¿Dónde vives? ↘'], ['Liệt kê', '→ → ↘ (lên nhẹ từng mục, xuống ở mục cuối)', '~Compré pan, ↗ leche ↗ y huevos. ↘'], ['Cảm thán', 'cao, nhấn mạnh rồi xuống', '~¡Qué bonito! ↘']] },
    { h: 'Ví dụ — nghe và nhại lại', ex: [['Tienes hambre.', 'Bạn đói.', '↘ thông báo'], ['¿Tienes hambre?', 'Bạn đói không?', '↗ hỏi'], ['¿Qué quieres comer?', 'Bạn muốn ăn gì?', '↘'], ['¿Que si quieres comer?', '(Tôi hỏi là) bạn có muốn ăn không?', 'nhắc lại câu hỏi: ↗']] },
    { h: 'Ngữ điệu vùng miền (nghe nhận biết)', li: ['<b>Buenos Aires:</b> nhịp kéo dài, đường cong lên–xuống rộng, gần với ngữ điệu tiếng Ý.', '<b>Mexico (vùng trung tâm):</b> cuối câu thường có nét “lên rồi xuống” (circunflejo), nghe như hát.', '<b>Caribe, Canarias:</b> câu hỏi có/không có thể <i>xuống</i> ở cuối — đừng nhầm là câu khẳng định.', '<b>Tây Ban Nha (Madrid):</b> nét xuống dứt khoát, nghe “mạnh” và đôi khi có vẻ cộc với người Mỹ Latinh.'] }
  ],
  q: [['mc', '“¿Hablas español?” thường kết thúc với giọng:', ['lên ↗', 'xuống ↘'], 0, 'Câu hỏi có/không.'], ['mc', '“¿Cuándo llegas?” trung tính thường:', ['xuống ↘', 'lên ↗'], 0, 'Có từ hỏi.'], ['mc', 'Ở Caribe, câu hỏi có/không:', ['có thể xuống giọng ở cuối', 'luôn lên rất cao'], 0, '']],
  rel: ['f-ritmo-enlace', 'f-shadowing'], res: ['soundsofspeech']
},
{
  id: 'f-ritmo-enlace', cat: 'Ngữ điệu & nhịp', t: 'Ritmo, sinalefa y enlace', vi: 'Nhịp, nối nguyên âm và nối âm', lv: ['A2', 'B1', 'B2', 'C1'],
  sum: 'Người bản xứ không nói từng từ mà nói theo nhóm nhịp: “los otros” → [lo.ˈso.tɾos], “mi amigo” → [mja.ˈmi.ɣo].',
  core: 'Tiếng Tây Ban Nha có nhịp <b>theo âm tiết</b>: các âm tiết dài gần bằng nhau, nhưng các từ trong một nhóm nhịp được <b>nối liền</b>. Ranh giới từ biến mất: phụ âm cuối gắn vào nguyên âm đầu từ sau (<i>enlace</i>), hai nguyên âm kề nhau hòa thành một âm tiết (<i>sinalefa</i>). Đây là lý do chính khiến người học “nghe không ra” dù biết hết từ.',
  use: 'Nghe hiểu tốc độ thật; nói trôi chảy, giảm giọng “đọc từng chữ”.',
  b: [
    { h: 'Ba hiện tượng nối', tb: [['Hiện tượng', 'Viết', 'Nói'], ['Enlace (phụ âm + nguyên âm)', '~los otros', '~[lo.ˈso.tɾos] “lo-so-tros”'], ['Enlace', '~un amigo', '~[u.na.ˈmi.ɣo]'], ['Sinalefa (nguyên âm + nguyên âm)', '~mi amigo', '~[mja.ˈmi.ɣo]'], ['Sinalefa', '~todo el mundo', '~[ˈto.ðoel.ˈmun.do]'], ['Hai nguyên âm giống nhau hòa làm một', '~la amiga', '~[la.ˈmi.ɣa]'], ['Hai phụ âm giống nhau', '~los sábados', '~[lo.ˈsa.βa.ðos]']] },
    { h: 'Nhóm nhịp', p: 'Chia câu dài thành các nhóm 5–10 âm tiết theo nghĩa, nối liền trong nhóm, ngắt rất ngắn giữa các nhóm. Trọng âm chính của nhóm rơi vào <b>từ nội dung cuối cùng</b>.', ex: [['Mis amigos | están en el parque | desde las ocho.', 'Các bạn tôi ở công viên từ lúc tám giờ.', '[mi.sa.ˈmi.ɣos | es.ˈta.ne.nel.ˈpar.ke | ˈdez.ðe.las.ˈo.tʃo]'], ['¿Qué es eso?', 'Cái đó là gì?', '[ˈkje.ˈse.so] — nghe như “kiê-xê-xô”']] },
    { h: 'Luyện', li: ['Đánh dấu nối (‿) trên văn bản trước khi đọc: <i>los‿otros, un‿amigo, mi‿abuela</i>.', 'Đọc theo nhóm, mỗi nhóm một hơi.', 'Dùng mục [[f-shadowing|Shadowing]] để nhại theo cụm.'] }
  ],
  q: [['mc', '“Los otros” khi nói nhanh nghe như:', ['lo-so-tros', 'los | o-tros (ngắt rõ)'], 0, 'Enlace.'], ['mc', '“Mi amigo” có thể có mấy âm tiết khi nói tự nhiên?', ['3 (mia-mi-go)', '4 (mi-a-mi-go)'], 0, 'Sinalefa.'], ['mc', 'Trọng âm chính của nhóm nhịp thường rơi vào:', ['từ nội dung cuối nhóm', 'từ đầu tiên'], 0, '']],
  rel: ['f-entonacion', 'f-shadowing'], res: ['dreaming', 'rtveplay']
},
{
  id: 'f-regiones', cat: 'Biến thể', t: 'Pronunciación por regiones', vi: 'Phát âm theo vùng: Tây Ban Nha, Mexico, Argentina, Colombia, Caribe', lv: ['B1', 'B2', 'C1', 'C2'],
  sum: 'Bản đồ các đặc điểm phát âm nổi bật để nhận diện người nói — trọng tâm của kỹ năng nghe C1–C2 (DELE C2 dùng audio từ nhiều vùng).',
  core: 'Không có “giọng chuẩn duy nhất”: mỗi vùng có chuẩn mực riêng (pluricentrismo). Người học nên <b>chọn một giọng làm trục để nói</b>, nhưng <b>luyện nghe nhiều giọng</b>. Các đặc điểm dưới đây là xu hướng, có khác biệt theo tầng lớp, tuổi, thành thị/nông thôn.',
  use: 'Nghe hiểu phim, podcast, người nói từ nhiều nước; đoán xuất xứ người nói; chuẩn bị phần nghe DELE C1–C2 và SIELE.',
  b: [
    { h: 'Bảng nhận diện nhanh', tb: [['Vùng', 'Đặc điểm nổi bật'], ['Tây Ban Nha (Bắc–Trung)', 'distinción [θ]; s đầu lưỡi; j mạnh [x]/[χ]; -d cuối yếu/[θ]; ngữ điệu dứt khoát'], ['Andalucía, Canarias', 'seseo/ceceo; bật hơi hoặc nuốt -s cuối; j = [h]; ch có thể [ʃ]'], ['Mexico (trung tâm)', 'seseo; s rất rõ, giữ ở cuối âm tiết; nguyên âm không nhấn có thể yếu đi (<i>pues</i> → “ps”); ngữ điệu lên–xuống cuối câu'], ['Río de la Plata', 'seseo; ll/y = [ʒ]/[ʃ]; s trước phụ âm bật hơi (<i>mismo</i> [ˈmih.mo]); ngữ điệu “kiểu Ý”; voseo nhấn cuối (<i>tenés</i>)'], ['Colombia (Bogotá, vùng nội địa)', 'seseo; phụ âm rõ ràng, s giữ nguyên; tốc độ vừa — được xem là dễ nghe'], ['Colombia (bờ biển), Caribe', 'bật hơi/nuốt s (<i>¿cómo estás?</i> → “cómo ehtá”); r → l ở Puerto Rico (<i>puerta</i> → “puelta”); -n cuối [ŋ]; nuốt d giữa nguyên âm (<i>cansao</i>); tốc độ nhanh']] },
    { h: 'Cùng một câu ở năm vùng', ex: [['¿Cómo estás? Yo estoy bien, gracias.', 'Bạn khỏe không? Tôi khỏe, cảm ơn.', '[θ] trong gracias', 'ES'], ['¿Cómo estás? Yo estoy bien, gracias.', 'Bạn khỏe không? Tôi khỏe, cảm ơn.', 's rõ ràng, ngữ điệu lên–xuống', 'MX'], ['¿Cómo estás? Yo estoy bien, gracias.', 'Bạn khỏe không? Tôi khỏe, cảm ơn.', 'yo → [ʃo]; thường dùng “¿cómo andás?” với vos', 'AR'], ['¿Cómo estás? Yo estoy bien, gracias.', 'Bạn khỏe không? Tôi khỏe, cảm ơn.', 'rõ ràng, chậm vừa', 'CO'], ['¿Cómo estás? Yo estoy bien, gracias.', 'Bạn khỏe không? Tôi khỏe, cảm ơn.', '“¿cómo ehtá?” — s bật hơi/mất', 'CAR']] },
    { h: 'Chiến lược nghe nhiều giọng', li: ['Tuần 1–2: nghe một giọng “trục” (giọng bạn học nói) đến khi thoải mái.', 'Mỗi tháng thêm một giọng mới: 10–15 phút/ngày podcast hoặc YouTube của vùng đó.', 'Ghi chép đặc điểm bạn nghe được vào phần ghi chú cuối bài này.', 'Xem trang [[f-yeismo|Yeísmo]], [[f-seseo|Seseo]] và trang <a href="#/compare/phon">So sánh phát âm</a> để nghe thử bằng giọng máy theo vùng.'] }
  ],
  q: [['mc', 'Bạn nghe “ehtamo cansao”. Người nói có lẽ đến từ:', ['Caribe hoặc Andalucía', 'Bogotá', 'Madrid (trang trọng)'], 0, 'Bật hơi s, nuốt d.'], ['mc', 'Giọng nào thường được coi là rõ ràng, dễ nghe cho người học?', ['Bogotá', 'San Juan (Puerto Rico)'], 0, ''], ['mc', 'Giọng Mexico trung tâm nổi bật với:', ['s rõ ở cuối âm tiết', 'll/y = “sh”'], 0, '“sh” là Buenos Aires.'], ['mc', '“Puelta” thay cho “puerta” đặc trưng của:', ['Puerto Rico', 'Argentina'], 0, 'Lambdacismo.']],
  rel: ['f-seseo', 'f-yeismo', 'f-entonacion'], res: ['radioambulante', 'rtveplay', 'dreaming']
},
{
  id: 'f-errores-vn', cat: 'Nền tảng', t: 'Errores típicos de hablantes vietnamitas', vi: 'Lỗi phát âm điển hình của người Việt — và cách sửa', lv: ['A1', 'A2', 'B1', 'B2'],
  sum: 'Tám thói quen từ tiếng Việt làm giọng bạn khó hiểu: nuốt phụ âm cuối, chèn “ơ” vào cụm phụ âm, đọc theo chữ quốc ngữ, đặt thanh điệu lên âm tiết…',
  core: 'Hầu hết lỗi đến từ việc <b>áp chữ quốc ngữ</b> và <b>cấu trúc âm tiết tiếng Việt</b> vào tiếng Tây Ban Nha. Tiếng Việt không có cụm phụ âm đầu (pl, tr, gr…), có rất ít phụ âm cuối (và chúng không bật ra), không có trọng âm từ. Sửa đúng 8 điểm dưới đây giúp giọng bạn dễ hiểu hơn rõ rệt.',
  use: 'Tự chẩn đoán khi nghe lại bản ghi âm của mình; ưu tiên luyện đúng chỗ.',
  b: [
    { h: 'Tám lỗi và cách sửa', tb: [['Lỗi', 'Ví dụ sai', 'Cách sửa'], ['1. Nuốt / không bật phụ âm cuối -s, -l, -r, -n, -d', '~“ma” thay cho mal; “lo li-bro” thay cho los libros', 'Đọc phụ âm cuối rõ và nối sang từ sau: los‿libros, el‿árbol'], ['2. Chèn “ơ” vào cụm phụ âm', '~“pơ-la-ya” (playa), “tơ-rên” (tren)', 'Hai phụ âm trong một nhịp: pla-ya, tren'], ['3. Đọc theo chữ quốc ngữ', '~d → [z], r → [z], x → [s], gi → [z]', 'd = [d]/[ð]; r = [ɾ]; x = [ks]; gi = [xi]'], ['4. Đặt thanh điệu lên âm tiết', 'Giọng lên xuống giật cục', 'Một trọng âm/từ; ngữ điệu trải trên cả câu'], ['5. Đọc h', '~“hô-la”', 'h câm: [ˈo.la]'], ['6. Đọc v môi-răng', '~[v]aca', 'v = b: [ˈba.ka]'], ['7. Đọc z như “d”/“th” tiếng Việt', '~“da-pa-tô”, “tha-pa-tô” (bật hơi)', '[θa.ˈpa.to] hoặc [sa.ˈpa.to]'], ['8. Nhấn đều mọi âm tiết', '~TE-LÉ-FO-NO', 'te-LÉ-fo-no: nhấn một, các âm tiết khác nhẹ hơn (nhưng vẫn đủ nguyên âm)']] },
    { h: 'Ví dụ luyện', ex: [['Los libros están en el árbol.', 'Những cuốn sách ở trên cây.', 'phụ âm cuối + nối âm'], ['Tres platos de pollo frito.', 'Ba đĩa gà rán.', 'cụm tr, pl, fr'], ['El examen de español es difícil.', 'Bài thi tiếng Tây Ban Nha khó.', 'x = [ks], ñ = nh, trọng âm'], ['Hoy hace mucho viento.', 'Hôm nay gió nhiều.', 'h câm, v = b']] },
    { h: 'Lợi thế của người Việt', li: ['<b>ñ = nh</b>, <b>j = kh</b>, <b>g mềm [ɣ] = g</b> (“gà”), <b>ch ≈ ch</b> — bạn đã có sẵn.', '<b>t, p, c không bật hơi</b> giống tiếng Việt (người nói tiếng Anh phải học lại điều này).', '5 nguyên âm đều có trong tiếng Việt.'] }
  ],
  q: [['mc', '“Playa” đọc đúng:', ['[ˈpla.ʝa] — pl trong một nhịp', '“pơ-la-ya”'], 0, ''], ['mc', 'Chữ d trong “dedo” KHÔNG bao giờ đọc là:', ['[z] (như “d” miền Bắc)', '[d]/[ð]'], 0, ''], ['mc', 'Âm tiếng Việt giống j trong “jamón”:', ['kh', 'gi', 'ch'], 0, ''], ['mc', '“Taxi” đọc:', ['[ˈtak.si]', '[ˈta.si]'], 0, 'x giữa nguyên âm = [ks].']],
  rel: ['f-r-rr', 'f-bdg', 'f-acentuacion'], res: ['soundsofspeech', 'forvo', 'youglish']
},
{
  id: 'f-shadowing', cat: 'Phương pháp', t: 'Shadowing y autoevaluación', vi: 'Shadowing và tự đánh giá phát âm', lv: ['A2', 'B1', 'B2', 'C1', 'C2'],
  sum: 'Kỹ thuật nhại theo bản ghi để luyện đồng thời phát âm, ngữ điệu, nhịp và phản xạ; cách tự chấm phát âm bằng bản ghi âm.',
  core: 'Shadowing (nhại bóng) buộc bạn bắt chước <b>cả khối âm thanh</b> — ngữ điệu, nhịp, nối âm — chứ không chỉ từng âm. Hiệu quả nhất khi: tài liệu ở mức bạn <b>hiểu ~90%</b>, câu ngắn, lặp nhiều lần, và bạn <b>ghi âm để so sánh</b>. Mỗi ngày 10–15 phút đều đặn tốt hơn 2 giờ mỗi tuần.',
  use: 'Cải thiện độ trôi chảy và ngữ điệu; chuẩn bị bài nói DELE; luyện nghe giọng vùng.',
  b: [
    { h: 'Quy trình', li: ['<b>Nghe hiểu</b> trước (đọc lời, tra từ).', '<b>Nghe – nhại câm</b>: mấp máy môi theo, chưa phát ra tiếng.', '<b>Nhại có văn bản</b> (bước chậm 0.75×).', '<b>Nhại không văn bản</b>, chỉ trễ nửa giây so với bản gốc.', '<b>Ghi âm – so sánh</b>: chọn 1–2 điểm khác biệt lớn nhất để sửa ở lần sau.'] },
    { h: 'Phiếu tự đánh giá (mỗi tiêu chí 1–5)', tb: [['Tiêu chí', 'Tự hỏi'], ['Âm riêng lẻ', 'r/rr, b/v, d mềm, j, z/c có đúng không?'], ['Trọng âm', 'Nhấn đúng âm tiết, đặc biệt từ có dấu?'], ['Nối âm', 'Có nối los‿otros, mi‿amigo không, hay ngắt từng từ?'], ['Ngữ điệu', 'Câu hỏi/khẳng định có đường nét đúng?'], ['Nhịp & tốc độ', 'Có đọc theo nhóm nhịp, ngắt đúng chỗ?'], ['Độ dễ hiểu', 'Người không quen giọng bạn có hiểu ngay không?']] },
    { h: 'Câu luyện mẫu', ex: [['Perdona, ¿sabes dónde está la estación?', 'Xin lỗi, bạn có biết nhà ga ở đâu không?'], ['La verdad es que no me lo esperaba.', 'Thật ra tôi không ngờ chuyện đó.'], ['Si hubiera sabido que venías, te habría preparado algo.', 'Nếu biết bạn đến, tôi đã chuẩn bị gì đó cho bạn.']] }
  ],
  q: [['mc', 'Tài liệu shadowing lý tưởng:', ['hiểu khoảng 90%', 'hiểu khoảng 30% để thử thách'], 0, ''], ['mc', 'Bước quan trọng nhất để tiến bộ:', ['ghi âm và so sánh', 'nhại thật nhanh'], 0, '']],
  rel: ['f-entonacion', 'f-ritmo-enlace'], res: ['dreaming', 'youglish', 'rtveplay']
}
);
