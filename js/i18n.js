/* easy Talk – App-Sprache (Entwurf ML1). Die App-Sprache = „Ich spreche“.
   Der Code bleibt deutsch; dieser Übersetzer ersetzt sichtbare deutsche UI-Texte im DOM
   (exakte Treffer, Teile zwischen „ · “, Zahlen-Muster mit #). Platzhalter: {T} = Zielsprache, {S} = Ausgangssprache.
   Reihenfolge der Übersetzungen: [vi, th, es, en]. Inhalte (Sätze) kommen schon in der richtigen Sprache aus ml.js. */
(function () {
  "use strict";
  const IX = { vi: 0, th: 1, es: 2, en: 3 };
  const D = {
    // v72 Chat mit Abzweig
    // v73 Startseite mit Bereichen
    "Weitermachen": ["Tiếp tục","ทำต่อ","Continuar","Continue"],
    "Sprechen & Dialog": ["Nói & hội thoại","พูดและสนทนา","Hablar y diálogo","Speaking & dialogue"],
    "Sätze & Grammatik": ["Câu & ngữ pháp","ประโยคและไวยากรณ์","Frases y gramática","Sentences & grammar"],
    "Wörter & Zahlen": ["Từ vựng & số","คำศัพท์และตัวเลข","Palabras y números","Words & numbers"],
    "Meine Fehler": ["Lỗi của tôi","ข้อผิดพลาดของฉัน","Mis errores","My mistakes"],
    "Alles sitzt": ["Tất cả đã thuộc","จำได้ทั้งหมดแล้ว","Todo dominado","All mastered"],
    "# offen": ["# còn mở","ค้างอยู่ #","# pendientes","# open"],
    "Chat mit Abzweig": ["Trò chuyện có nhánh rẽ","แชทแบบมีทางแยก","Chat con ramificaciones","Branching chat"],
    "# Szenen": ["# tình huống","# ฉาก","# escenas","# scenes"],
    "Jede Antwort führt das Gespräch anders weiter.": ["Mỗi câu trả lời sẽ dẫn cuộc trò chuyện theo một hướng khác.","คำตอบแต่ละแบบจะทำให้บทสนทนาดำเนินไปต่างกัน","Cada respuesta lleva la conversación por un camino distinto.","Each answer takes the conversation in a different direction."],
    "Wähle eine Antwort oder tippe sie selbst. Am Ende siehst du, welches Ende du erreicht hast, und kannst einen anderen Weg probieren.": ["Chọn một câu trả lời hoặc tự gõ. Cuối cùng bạn sẽ thấy mình đã đến kết thúc nào và có thể thử một hướng khác.","เลือกคำตอบหรือพิมพ์เอง เมื่อจบคุณจะเห็นว่าได้ตอนจบแบบไหน และลองเส้นทางอื่นได้","Elige una respuesta o escríbela tú. Al final verás a qué final llegaste y podrás probar otro camino.","Choose an answer or type it yourself. At the end you see which ending you reached and can try another path."],
    "Tippe auf 🔊, um die Nachricht noch einmal zu hören. Mit „Übersetzung zeigen“ siehst du die Bedeutung.": ["Chạm vào 🔊 để nghe lại tin nhắn. Với „Hiện bản dịch“ bạn sẽ thấy nghĩa.","แตะ 🔊 เพื่อฟังข้อความอีกครั้ง ใช้ „แสดงคำแปล“ เพื่อดูความหมาย","Toca 🔊 para volver a escuchar el mensaje. Con «Mostrar traducción» ves el significado.","Tap 🔊 to hear the message again. Use “Show translation” to see the meaning."],
    "Tipp": ["Mẹo","เคล็ดลับ","Consejo","Tip"],
    "Du": ["Bạn","คุณ","Tú","You"],
    "Übersetzung": ["Bản dịch","คำแปล","Traducción","Translation"],
    "Senden": ["Gửi","ส่ง","Enviar","Send"],
    "Alle Szenen": ["Tất cả tình huống","ทุกฉาก","Todas las escenas","All scenes"],
    "schreibt …": ["đang nhập …","กำลังพิมพ์ …","escribiendo …","typing …"],
    "Das passt zu keiner der Antworten.": ["Câu này không khớp với câu trả lời nào.","ไม่ตรงกับคำตอบใดเลย","No coincide con ninguna de las respuestas.","That doesn't match any of the answers."],
    "Fast – achte auf die Tonzeichen.": ["Gần đúng – chú ý dấu thanh.","เกือบแล้ว – ระวังวรรณยุกต์","Casi: fíjate en los tonos.","Almost – watch the tone marks."],
    "Gespeichert unter „Meine Fehler“.": ["Đã lưu vào „Lỗi của tôi“.","บันทึกไว้ใน „ข้อผิดพลาดของฉัน“","Guardado en «Mis errores».","Saved under “My mistakes”."],
    "Mit „Nochmal“ kannst du einen anderen Weg probieren.": ["Với „Làm lại“ bạn có thể thử một hướng khác.","กด „อีกครั้ง“ เพื่อลองเส้นทางอื่น","Con «Otra vez» puedes probar otro camino.","With “Again” you can try another path."],
    "Beste:": ["Tốt nhất:","ดีที่สุด:","Mejor:","Best:"],
    "# Sterne": ["# sao","# ดาว","# estrellas","# stars"],
    "# von 3 Sternen": ["# trên 3 sao","# จาก 3 ดาว","# de 3 estrellas","# of 3 stars"],
    "Grab-Fahrt": ["Đi Grab","นั่ง Grab","Viaje en Grab","Grab ride"],
    "Im Restaurant bestellen": ["Gọi món ở nhà hàng","สั่งอาหารที่ร้าน","Pedir en el restaurante","Ordering at a restaurant"],
    "Auf dem Markt handeln": ["Mặc cả ở chợ","ต่อราคาที่ตลาด","Regatear en el mercado","Haggling at the market"],
    "In der Apotheke": ["Ở hiệu thuốc","ที่ร้านขายยา","En la farmacia","At the pharmacy"],
    "Grab-Fahrerin": ["Tài xế Grab","คนขับ Grab","Conductora de Grab","Grab driver"],
    "Verkäuferin": ["Người bán hàng","แม่ค้า","Vendedora","Vendor"],
    // v70 Lesen & Verstehen
    "Lesen & Verstehen": ["Đọc hiểu","อ่านและเข้าใจ","Leer y comprender","Read & Understand"],
    "Texte lesen, Fragen beantworten": ["Đọc bài, trả lời câu hỏi","อ่านข้อความ ตอบคำถาม","Leer textos, responder preguntas","Read texts, answer questions"],
    "# Texte": ["# bài đọc","# ข้อความ","# textos","# texts"],
    "# von # gelesen": ["Đã đọc # / #","อ่านแล้ว # จาก #","# de # leídos","# of # read"],
    "Lies einen kurzen Alltagstext und beantworte die Fragen dazu.": ["Đọc một đoạn văn ngắn về đời sống hằng ngày và trả lời các câu hỏi.","อ่านข้อความสั้น ๆ ในชีวิตประจำวัน แล้วตอบคำถาม","Lee un texto corto de la vida diaria y responde a las preguntas.","Read a short everyday text and answer the questions."],
    "▶ Weiterlesen": ["▶ Đọc tiếp","▶ อ่านต่อ","▶ Seguir leyendo","▶ Continue reading"],
    "Weiterlesen": ["Đọc tiếp","อ่านต่อ","Seguir leyendo","Continue reading"],
    "↻ Nochmal lesen": ["↻ Đọc lại","↻ อ่านอีกครั้ง","↻ Leer otra vez","↻ Read again"],
    "Nochmal lesen": ["Đọc lại","อ่านอีกครั้ง","Leer otra vez","Read again"],
    "Tippe auf ein unterstrichenes Wort, um die Bedeutung zu sehen.": ["Chạm vào một từ được gạch chân để xem nghĩa.","แตะคำที่มีขีดเส้นใต้เพื่อดูความหมาย","Toca una palabra subrayada para ver su significado.","Tap an underlined word to see its meaning."],
    "Zu den Fragen →": ["Đến câu hỏi →","ไปที่คำถาม →","A las preguntas →","To the questions →"],
    "Richtig oder falsch?": ["Đúng hay sai?","ถูกหรือผิด?","¿Verdadero o falso?","True or false?"],
    "Wortschatz": ["Từ vựng","คำศัพท์","Vocabulario","Vocabulary"],
    "Frage zum Text": ["Câu hỏi về bài đọc","คำถามเกี่ยวกับข้อความ","Pregunta sobre el texto","Question about the text"],
    "Frage # von #": ["Câu # / #","คำถาม # จาก #","Pregunta # de #","Question # of #"],
    "Text": ["Bài đọc","ข้อความ","Texto","Text"],
    "Leider falsch.": ["Tiếc quá, sai rồi.","เสียใจด้วย ผิด","Lo siento, incorrecto.","Sorry, that's wrong."],
    "Richtige Antwort:": ["Đáp án đúng:","คำตอบที่ถูก:","Respuesta correcta:","Correct answer:"],
    "Auswertung": ["Kết quả","ผลลัพธ์","Resultado","Results"],
    "Alle Texte": ["Tất cả bài đọc","ข้อความทั้งหมด","Todos los textos","All texts"],
    "Nächster Text →": ["Bài tiếp theo →","ข้อความถัดไป →","Siguiente texto →","Next text →"],
    "Die Texte konnten nicht geladen werden. Bitte prüfe die Internetverbindung.": ["Không tải được bài đọc. Vui lòng kiểm tra kết nối mạng.","โหลดข้อความไม่ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต","No se pudieron cargar los textos. Comprueba tu conexión a internet.","The texts could not be loaded. Please check your internet connection."],
    // v69 Satz-Schmiede
    "Satz-Schmiede": ["Luyện gõ câu","ฝึกพิมพ์ประโยค","Forja de frases","Sentence Forge"],
    "Ganze Sätze tippen": ["Gõ cả câu","พิมพ์ทั้งประโยค","Escribir frases completas","Type whole sentences"],
    "# Stufen": ["# cấp độ","# ระดับ","# niveles","# levels"],
    "So geht’s": ["Cách chơi","วิธีเล่น","Así funciona","How it works"],
    "Du siehst einen Satz in deiner Sprache und tippst den ganzen Satz in der Zielsprache.": ["Bạn thấy một câu bằng ngôn ngữ của mình và gõ cả câu bằng ngôn ngữ đang học.","คุณจะเห็นประโยคในภาษาของคุณ แล้วพิมพ์ทั้งประโยคเป็นภาษาที่กำลังเรียน","Ves una frase en tu idioma y escribes la frase completa en el idioma que aprendes.","You see a sentence in your language and type the whole sentence in the language you are learning."],
    "Groß- und Kleinschreibung und Satzzeichen zählen nicht.": ["Chữ hoa, chữ thường và dấu câu không tính.","ตัวพิมพ์ใหญ่-เล็กและเครื่องหมายวรรคตอนไม่นับ","No cuentan las mayúsculas ni los signos de puntuación.","Upper/lower case and punctuation don't count."],
    "Gültige Alternativen werden angenommen.": ["Các cách nói đúng khác cũng được chấp nhận.","คำตอบอื่นที่ถูกต้องก็นับว่าถูก","Se aceptan alternativas válidas.","Valid alternatives are accepted."],
    "Fehlende Tonzeichen werden extra markiert.": ["Dấu thanh bị thiếu sẽ được đánh dấu riêng.","วรรณยุกต์ที่ขาดจะถูกทำเครื่องหมายแยก","Las marcas de tono que faltan se señalan aparte.","Missing tone marks are flagged separately."],
    "Tonzeichen-Hilfe: Vokal antippen, dann das Zeichen wählen.": ["Trợ giúp dấu: chạm vào nguyên âm, rồi chọn dấu.","ตัวช่วยวรรณยุกต์: แตะสระ แล้วเลือกเครื่องหมาย","Ayuda de tonos: toca una vocal y elige el signo.","Tone helper: tap a vowel, then pick the mark."],
    "Thai-Leiste: Töne, Vokale und Konsonanten zum Antippen.": ["Thanh tiếng Thái: chạm để nhập dấu thanh, nguyên âm và phụ âm.","แถบภาษาไทย: แตะเพื่อใส่วรรณยุกต์ สระ และพยัญชนะ","Barra tailandesa: toca tonos, vocales y consonantes.","Thai bar: tap tone marks, vowels and consonants."],
    "Stufe #": ["Cấp độ #","ระดับ #","Nivel #","Level #"],
    "Sätze übersetzen": ["Dịch câu","แปลประโยค","Traducir frases","Translate sentences"],
    "Sätze umformen": ["Viết lại câu","เขียนประโยคใหม่","Transformar frases","Rewrite sentences"],
    "# Aufgaben": ["# bài","# ข้อ","# tareas","# tasks"],
    "Übersetze und tippe": ["Dịch và gõ","แปลแล้วพิมพ์","Traduce y escribe","Translate and type"],
    "Tippe den ganzen Satz auf": ["Gõ cả câu bằng","พิมพ์ทั้งประโยคเป็น","Escribe la frase completa en","Type the whole sentence in"],
    "Ganzen Satz tippen …": ["Gõ cả câu …","พิมพ์ทั้งประโยค …","Escribe la frase completa …","Type the whole sentence …"],
    "Tonzeichen-Hilfe": ["Trợ giúp dấu thanh","ตัวช่วยวรรณยุกต์","Ayuda de tonos","Tone helper"],
    "Vokale": ["Nguyên âm","สระ","Vocales","Vowels"],
    "Konsonanten": ["Phụ âm","พยัญชนะ","Consonantes","Consonants"],
    "Tonzeichen prüfen": ["Kiểm tra dấu thanh","ตรวจวรรณยุกต์","Revisa el tono","Check tone marks"],
    "getippt:": ["đã gõ:","ที่พิมพ์:","escrito:","typed:"],
    "fehlt": ["thiếu","ขาด","falta","missing"],
    "Alle Stufen": ["Tất cả cấp độ","ทุกระดับ","Todos los niveles","All levels"],
    "Lösung": ["Đáp án","เฉลย","Solución","Solution"],
    // v68 Grammatik-Werkstatt
    "Regeln verstehen & üben": ["Hiểu quy tắc & luyện tập","เข้าใจกฎ & ฝึกฝน","Entender reglas y practicar","Understand rules & practise"],
    "# Themen": ["# chủ đề","# หัวข้อ","# temas","# topics"],
    "# von # geübt": ["Đã luyện # / #","ฝึกแล้ว # จาก #","# de # practicados","# of # practised"],
    "Lädt …": ["Đang tải …","กำลังโหลด …","Cargando …","Loading …"],
    "Die Grammatik konnte nicht geladen werden. Bitte prüfe die Internetverbindung.": ["Không tải được phần ngữ pháp. Hãy kiểm tra kết nối Internet.","โหลดไวยากรณ์ไม่ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต","No se pudo cargar la gramática. Comprueba la conexión a Internet.","The grammar could not be loaded. Please check your internet connection."],
    "Erklärung lesen, dann # Aufgaben pro Runde.": ["Đọc giải thích, rồi làm # bài mỗi lượt.","อ่านคำอธิบาย แล้วทำ # ข้อต่อรอบ","Lee la explicación y luego haz # tareas por ronda.","Read the explanation, then # tasks per round."],
    "Erklärung": ["Giải thích","คำอธิบาย","Explicación","Explanation"],
    "Beispiele": ["Ví dụ","ตัวอย่าง","Ejemplos","Examples"],
    "Üben →": ["Luyện tập →","ฝึก →","Practicar →","Practise →"],
    "Aufgabe # / #": ["Bài # / #","ข้อ # / #","Tarea # / #","Task # / #"],
    "Satz umformen": ["Viết lại câu","เขียนประโยคใหม่","Transformar la frase","Rewrite the sentence"],
    "Fehler finden": ["Tìm lỗi","หาจุดผิด","Encontrar el error","Find the mistake"],
    "Reihenfolge": ["Thứ tự","ลำดับ","Orden","Word order"],
    "Bedeutung:": ["Nghĩa:","ความหมาย:","Significado:","Meaning:"],
    "Gemeint:": ["Ý là:","หมายถึง:","Se busca:","Meant:"],
    "Ausgangssatz": ["Câu gốc","ประโยคเดิม","Frase de partida","Starting sentence"],
    "Falsch:": ["Sai:","ผิด:","Incorrecto:","Wrong:"],
    "Runde beendet": ["Hết lượt","จบรอบ","Ronda terminada","Round finished"],
    "Super – alles richtig!": ["Tuyệt – đúng hết!","เยี่ยม – ถูกทั้งหมด!","¡Genial, todo correcto!","Great – all correct!"],
    "Fehler wurden unter „Meine Fehler“ gespeichert.": ["Các lỗi đã được lưu vào „Lỗi của tôi“.","ข้อผิดพลาดถูกบันทึกไว้ใน „ข้อผิดพลาดของฉัน“","Los errores se guardaron en «Mis errores».","Mistakes were saved under “My mistakes”."],
    "Zur Erklärung": ["Xem giải thích","ไปที่คำอธิบาย","A la explicación","To the explanation"],
    "Deine Fehler": ["Lỗi của bạn","ข้อผิดพลาดของคุณ","Tus errores","Your mistakes"],
    "Neue Runde": ["Lượt mới","รอบใหม่","Nueva ronda","New round"],
    // v67 Dialog-Welten
    "# Gespräche": ["# hội thoại", "# บทสนทนา", "# conversaciones", "# conversations"],
    "Rollenspiel": ["Đóng vai","บทบาทสมมติ","Juego de rol","Role-play"],
    "Die Lehrerin spricht – du antwortest.": ["Cô giáo nói – bạn trả lời.","ครูพูด – คุณตอบ","La profesora habla, tú respondes.","The teacher speaks – you answer."],
    "Antwort wählen": ["Chọn câu trả lời","เลือกคำตอบ","Elegir respuesta","Choose answer"],
    "Selbst bauen": ["Tự ghép câu","ต่อประโยคเอง","Construir tú","Build it yourself"],
    "Baue deine Antwort aus Wortkacheln oder tippe sie selbst.": ["Ghép câu trả lời từ các thẻ từ hoặc tự gõ.","ต่อคำตอบจากบัตรคำ หรือพิมพ์เอง","Construye tu respuesta con fichas de palabras o escríbela tú.","Build your answer from word tiles or type it yourself."],
    "Wähle in jedem Wechsel die passende Antwort aus 3 Möglichkeiten.": ["Ở mỗi lượt, chọn câu trả lời phù hợp trong 3 khả năng.","ในแต่ละรอบ เลือกคำตอบที่เหมาะจาก 3 ตัวเลือก","En cada turno, elige la respuesta adecuada entre 3 opciones.","In each turn, choose the right answer from 3 options."],
    "# Alltagsgespräche": ["# hội thoại hằng ngày","# บทสนทนาในชีวิตประจำวัน","# conversaciones cotidianas","# everyday conversations"],
    "# Wechsel": ["# lượt","# รอบ","# turnos","# turns"],
    "Wechsel # / #": ["Lượt # / #","รอบ # / #","Turno # / #","Turn # / #"],
    "Neu": ["Mới","ใหม่","Nuevo","New"],
    "Übersetzung zeigen": ["Hiện bản dịch","แสดงคำแปล","Mostrar traducción","Show translation"],
    "Du (vorher)": ["Bạn (trước đó)","คุณ (ก่อนหน้า)","Tú (antes)","You (before)"],
    "Deine Antwort": ["Câu trả lời của bạn","คำตอบของคุณ","Tu respuesta","Your answer"],
    "Kacheln": ["Thẻ từ","บัตรคำ","Fichas","Tiles"],
    "Tippen": ["Gõ chữ","พิมพ์","Escribir","Type"],
    "Sag:": ["Nói:","พูดว่า:","Di:","Say:"],
    "Tippe die Wörter in der richtigen Reihenfolge an.": ["Chạm vào các từ theo đúng thứ tự.","แตะคำตามลำดับที่ถูกต้อง","Toca las palabras en el orden correcto.","Tap the words in the right order."],
    "Antwort tippen …": ["Gõ câu trả lời …","พิมพ์คำตอบ …","Escribe la respuesta …","Type your answer …"],
    "Leeren": ["Xóa hết","ล้าง","Vaciar","Clear"],
    "Fast – achte auf die Tonzeichen. Richtig ist:": ["Gần đúng – chú ý dấu thanh. Đúng là:","เกือบแล้ว – ระวังวรรณยุกต์ ที่ถูกคือ:","Casi: fíjate en los tonos. Lo correcto es:","Almost – watch the tone marks. Correct is:"],
    "So ist es richtig:": ["Đúng là:","ที่ถูกคือ:","Lo correcto es:","Correct is:"],
    "Passende Antwort!": ["Câu trả lời phù hợp!","คำตอบที่เหมาะสม!","¡Respuesta adecuada!","Fitting answer!"],
    "Im Gespräch passt besser:": ["Trong hội thoại, câu này hợp hơn:","ในบทสนทนา ประโยคนี้เหมาะกว่า:","En la conversación encaja mejor:","In the conversation this fits better:"],
    "Antwort hören": ["Nghe câu trả lời","ฟังคำตอบ","Escuchar respuesta","Hear answer"],
    "Selbst sprechen": ["Tự nói","พูดเอง","Hablar tú","Speak yourself"],
    "Gespräch beendet": ["Hội thoại kết thúc","จบบทสนทนา","Conversación terminada","Conversation finished"],
    "Bestwert # / #": ["Kỷ lục # / #","คะแนนสูงสุด # / #","Mejor resultado # / #","Best # / #"],
    "Das Gespräch lief wie am Schnürchen!": ["Cuộc hội thoại diễn ra trôi chảy!","บทสนทนาราบรื่นมาก!","¡La conversación fue de maravilla!","The conversation went perfectly!"],
    "Unsichere Antworten wurden unter „Meine Fehler“ gespeichert.": ["Các câu chưa chắc đã được lưu vào „Lỗi của tôi“.","คำตอบที่ยังไม่แน่ใจถูกบันทึกไว้ใน „ข้อผิดพลาดของฉัน“","Las respuestas dudosas se guardaron en „Mis errores“.","Uncertain answers were saved under “My mistakes”."],
    "Nochmal": ["Làm lại","อีกครั้ง","Otra vez","Again"],
    "Jetzt selbst bauen": ["Giờ tự ghép câu","ตอนนี้ต่อประโยคเอง","Ahora constrúyelo tú","Now build it yourself"],
    "Alle # Antworten sprechen": ["Nói cả # câu trả lời","พูดคำตอบทั้ง # ข้อ","Decir las # respuestas","Speak all # answers"],
    "Alle Dialoge": ["Tất cả hội thoại","บทสนทนาทั้งหมด","Todos los diálogos","All dialogues"],
    "Startseite": ["Trang chủ","หน้าแรก","Inicio","Home"],
    "Im Café": ["Ở quán cà phê","ที่ร้านกาแฟ","En la cafetería","At the café"],
    "Im Taxi": ["Trên taxi","ในแท็กซี่","En el taxi","In the taxi"],
    "Beim Bezahlen": ["Khi trả tiền","ตอนจ่ายเงิน","Al pagar","Paying"],
    "Hotel-Check-in": ["Nhận phòng khách sạn","เช็กอินโรงแรม","Check-in en el hotel","Hotel check-in"],
    "Restaurant bestellen": ["Gọi món ở nhà hàng","สั่งอาหารที่ร้าน","Pedir en el restaurante","Ordering at a restaurant"],
    "Markt – Feilschen": ["Chợ – Mặc cả","ตลาด – ต่อราคา","Mercado: regatear","Market – haggling"],
    "Apotheke / Arzt": ["Nhà thuốc / Bác sĩ","ร้านขายยา / หมอ","Farmacia / médico","Pharmacy / doctor"],
    "Weg fragen": ["Hỏi đường","ถามทาง","Preguntar el camino","Asking the way"],
    "Friseur": ["Tiệm cắt tóc","ร้านตัดผม","Peluquería","Hairdresser"],
    "Post – Paket schicken": ["Bưu điện – Gửi bưu kiện","ไปรษณีย์ – ส่งพัสดุ","Correos: enviar un paquete","Post office – sending a parcel"],
    "Einladung & Smalltalk": ["Lời mời & Chuyện phiếm","คำเชิญ & คุยเล่น","Invitación y charla","Invitation & small talk"],
    "Notfall – Hilfe holen": ["Khẩn cấp – Gọi giúp đỡ","เหตุฉุกเฉิน – ขอความช่วยเหลือ","Emergencia: pedir ayuda","Emergency – getting help"],
    "Kellnerin": ["Nữ phục vụ","พนักงานเสิร์ฟ","Camarera","Waitress"],
    "Taxifahrerin": ["Nữ tài xế taxi","คนขับแท็กซี่","Taxista","Taxi driver"],
    "Verkäuferin": ["Người bán hàng","แม่ค้า","Vendedora","Vendor"],
    "Rezeptionistin": ["Lễ tân","พนักงานต้อนรับ","Recepcionista","Receptionist"],
    "Apothekerin": ["Dược sĩ","เภสัชกร","Farmacéutica","Pharmacist"],
    "Passantin": ["Người qua đường","คนเดินผ่าน","Transeúnte","Passer-by"],
    "Friseurin": ["Thợ cắt tóc","ช่างตัดผม","Peluquera","Hairdresser"],
    "Postangestellte": ["Nhân viên bưu điện","พนักงานไปรษณีย์","Empleada de correos","Post office clerk"],
    "Bekannte": ["Người quen","คนรู้จัก","Conocida","Acquaintance"],
    "Passantin / Helferin": ["Người qua đường / Người giúp","คนเดินผ่าน / ผู้ช่วย","Transeúnte / ayudante","Passer-by / helper"],
    // Sprachwähler
    "Sprachen": ["Ngôn ngữ", "ภาษา", "Idiomas", "Languages"],
    "Sprachen wählen": ["Chọn ngôn ngữ", "เลือกภาษา", "Elegir idiomas", "Choose languages"],
    "Ich spreche": ["Tôi nói", "ฉันพูด", "Hablo", "I speak"],
    "Ich lerne": ["Tôi học", "ฉันเรียน", "Aprendo", "I'm learning"],
    "Die App-Sprache passt sich an „Ich spreche“ an. Jedes Sprachpaar hat seinen eigenen Fortschritt.": [
      "Ngôn ngữ của ứng dụng theo mục „Tôi nói“. Mỗi cặp ngôn ngữ có tiến độ riêng.",
      "ภาษาของแอปจะตรงกับ „ฉันพูด“ แต่ละคู่ภาษามีความคืบหน้าของตัวเอง",
      "El idioma de la app sigue a „Hablo“. Cada par de idiomas guarda su propio progreso.",
      "The app language follows “I speak”. Each language pair keeps its own progress."],
    "Fertig": ["Xong", "เสร็จ", "Listo", "Done"],
    "Schließen": ["Đóng", "ปิด", "Cerrar", "Close"],
    "Einstellungen": ["Cài đặt", "ตั้งค่า", "Ajustes", "Settings"],
    "Zur Startseite": ["Về trang chủ", "กลับหน้าแรก", "Al inicio", "Back to start"],
    "Zurück": ["Quay lại", "ย้อนกลับ", "Atrás", "Back"],
    "Sprache": ["Ngôn ngữ", "ภาษา", "Idioma", "Language"],
    // Startseite
    "Heute üben (5 Min)": ["Luyện hôm nay (5 phút)", "ฝึกวันนี้ (5 นาที)", "Practicar hoy (5 min)", "Practice today (5 min)"],
    "Heute üben": ["Luyện hôm nay", "ฝึกวันนี้", "Practicar hoy", "Practice today"],
    "🔥 Heute starten": ["🔥 Bắt đầu hôm nay", "🔥 เริ่มวันนี้", "🔥 Empieza hoy", "🔥 Start today"],
    "🔥 # Tag": ["🔥 # ngày", "🔥 # วัน", "🔥 # día", "🔥 # day"],
    "🔥 # Tage": ["🔥 # ngày", "🔥 # วัน", "🔥 # días", "🔥 # days"],
    "Sätze": ["Câu", "ประโยค", "Frases", "Sentences"],
    "Sätze bauen & prüfen": ["Ghép câu & kiểm tra", "ต่อประโยคและตรวจ", "Formar y comprobar frases", "Build & check sentences"],
    "# Spielarten": ["# kiểu chơi", "# แบบเล่น", "# modos de juego", "# game modes"],
    "Fragen": ["Câu hỏi", "คำถาม", "Preguntas", "Questions"],
    "Fragewörter üben": ["Luyện từ để hỏi", "ฝึกคำแสดงคำถาม", "Practicar palabras interrogativas", "Practice question words"],
    "Hören": ["Nghe", "ฟัง", "Escuchar", "Listening"],
    "Fragen hören und erkennen": ["Nghe và nhận ra câu hỏi", "ฟังและจับคำถาม", "Escuchar y reconocer preguntas", "Hear and recognise questions"],
    "Szenen": ["Tình huống", "สถานการณ์", "Escenas", "Scenes"],
    "Alltag in kurzen Packs": ["Đời sống qua các gói ngắn", "ชีวิตประจำวันเป็นชุดสั้น ๆ", "La vida diaria en paquetes cortos", "Everyday life in short packs"],
    "Wortgruppen": ["Nhóm từ", "กลุ่มคำ", "Grupos de palabras", "Word groups"],
    "Vokabeln nach Thema": ["Từ vựng theo chủ đề", "คำศัพท์ตามหัวข้อ", "Vocabulario por tema", "Vocabulary by topic"],
    "Zuordnen · Memory": ["Ghép đôi · Memory", "จับคู่ · เมมโมรี", "Emparejar · Memory", "Match · Memory"],
    "Sprechen": ["Nói", "พูด", "Hablar", "Speaking"],
    "Selbst laut sprechen": ["Tự nói thành tiếng", "พูดออกเสียงเอง", "Hablar en voz alta", "Speak out loud"],
    "bald": ["sắp có", "เร็ว ๆ นี้", "pronto", "soon"],
    "kommt bald": ["sắp ra mắt", "เร็ว ๆ นี้", "muy pronto", "coming soon"],
    "neu": ["mới", "ใหม่", "nuevo", "new"],
    "„Sprechen“ kommt in einem der nächsten Updates.": ["„Nói“ sẽ có trong bản cập nhật tới.", "„พูด“ จะมาในอัปเดตถัดไป", "„Hablar“ llegará en una de las próximas actualizaciones.", "“Speaking” is coming in one of the next updates."],
    "# fällig": ["# đến hạn", "ถึงเวลา #", "# pendientes", "# due"],
    "# von # sitzen": ["# / # đã thuộc", "จำได้แล้ว # จาก #", "# de # dominadas", "# of # mastered"],
    "# Wörter": ["# từ", "# คำ", "# palabras", "# words"],
    "# Wort": ["# từ", "# คำ", "# palabra", "# word"],
    "# Hör-Sätze": ["# câu nghe", "# ประโยคฟัง", "# frases para escuchar", "# listening sentences"],
    "Wörter wählen": ["Chọn từ", "เลือกคำ", "Elegir palabras", "Choose words"],
    "# Pakete": ["# gói", "# ชุด", "# paquetes", "# packs"],
    "# von # Fragewörtern sitzen": ["Đã thuộc # / # từ để hỏi", "จำคำถามได้ # จาก #", "# de # interrogativos dominados", "# of # question words mastered"],
    "⭐ # Punkte": ["⭐ # điểm", "⭐ # คะแนน", "⭐ # puntos", "⭐ # points"],
    "# Wiederholung": ["# ôn tập", "ทบทวน #", "# repaso", "# review"],
    "# Wiederholungen": ["# ôn tập", "ทบทวน #", "# repasos", "# reviews"],
    "# neues Wort": ["# từ mới", "คำใหม่ #", "# palabra nueva", "# new word"],
    "# neue": ["# từ mới", "ใหม่ #", "# nuevas", "# new"],
    "# Hören": ["# bài nghe", "ฟัง #", "# escucha", "# listening"],
    "# Szene": ["# tình huống", "สถานการณ์ #", "# escena", "# scene"],
    "zuletzt:": ["lần trước:", "ล่าสุด:", "último:", "last:"],
    "Zahlen": ["Số đếm", "ตัวเลข", "Números", "Numbers"],
    "Hören, Preise, Zeit & Sprint": ["Nghe, giá cả, giờ & chạy nước rút", "ฟัง ราคา เวลา & สปรินต์", "Escuchar, precios, hora y esprint", "Listen, prices, time & sprint"],
    "6 Übungen": ["6 bài tập", "6 แบบฝึกหัด", "6 ejercicios", "6 exercises"],
    // Sätze-Untermenü
    "Spielart wählen": ["Chọn kiểu chơi", "เลือกแบบเล่น", "Elige el modo", "Choose a mode"],
    "Sätze bauen": ["Ghép câu", "ต่อประโยค", "Formar frases", "Build sentences"],
    "Wörter in die Satzzone ziehen": ["Kéo từ vào vùng câu", "ลากคำไปยังช่องประโยค", "Arrastra palabras a la zona de la frase", "Drag words into the sentence zone"],
    "Kopf-Sprint": ["Chạy nước rút trong đầu", "สปรินต์ในหัว", "Sprint mental", "Mental sprint"],
    "Im Kopf bilden, dann prüfen": ["Nghĩ câu trong đầu, rồi kiểm tra", "คิดในหัวก่อน แล้วค่อยตรวจ", "Fórmala en la cabeza y comprueba", "Form it in your head, then check"],
    "Bilde den Satz": ["Tạo câu", "สร้างประโยค", "Forma la frase", "Make the sentence"],
    "Deutsch vorgegeben, Bausteine ordnen": ["Cho sẵn câu {S}, xếp các mảnh", "มีประโยค{S}ให้ เรียงชิ้นส่วน", "Frase en {S} dada, ordena las piezas", "{S} given, arrange the tiles"],
    "Regel-Lücke": ["Chỗ trống quy tắc", "ช่องว่างตามกฎ", "Hueco con regla", "Rule gap"],
    "Was kommt hier rein?": ["Điền gì vào đây?", "ใส่อะไรตรงนี้?", "¿Qué va aquí?", "What goes here?"],
    "Satz zum Foto": ["Câu theo ảnh", "ประโยคจากรูป", "Frase para la foto", "Sentence for the photo"],
    "Satz zum Bild bauen": ["Ghép câu theo hình", "ต่อประโยคตามภาพ", "Forma la frase de la imagen", "Build the sentence for the picture"],
    "Vokabeln": ["Từ vựng", "คำศัพท์", "Vocabulario", "Vocabulary"],
    "Zu den Wortgruppen": ["Đến nhóm từ", "ไปที่กลุ่มคำ", "A los grupos de palabras", "To word groups"],
    "Alle": ["Tất cả", "ทั้งหมด", "Todo", "All"],
    "Leicht": ["Dễ", "ง่าย", "Fácil", "Easy"],
    "Mittel": ["Vừa", "ปานกลาง", "Medio", "Medium"],
    "Schwer": ["Khó", "ยาก", "Difícil", "Hard"],
    "Start": ["Bắt đầu", "เริ่ม", "Empezar", "Start"],
    "Thema": ["Chủ đề", "หัวข้อ", "Tema", "Topic"],
    "Schwierigkeit": ["Độ khó", "ระดับความยาก", "Dificultad", "Difficulty"],
    "Café und Markt": ["Cà phê và chợ", "ร้านกาแฟและตลาด", "Café y mercado", "Café and market"],
    "Café": ["Quán cà phê", "ร้านกาแฟ", "Café", "Café"],
    "Markt": ["Ở chợ", "ตลาด", "Mercado", "Market"],
    "Klassiker": ["Câu kinh điển", "ประโยคคลาสสิก", "Clásicos", "Classics"],
    // Wortgruppen
    "Vokabeln üben": ["Luyện từ vựng", "ฝึกคำศัพท์", "Practicar vocabulario", "Practice vocabulary"],
    "Zuordnen": ["Ghép đôi", "จับคู่", "Emparejar", "Match"],
    "Deutsche Bedeutung → passende Übersetzung": ["Nghĩa {S} → bản dịch đúng", "ความหมาย{S} → คำแปลที่ตรง", "Significado en {S} → traducción correcta", "{S} meaning → matching translation"],
    "Memory": ["Memory", "เมมโมรี", "Memory", "Memory"],
    "Karten umdrehen, Paare finden": ["Lật thẻ, tìm cặp", "พลิกการ์ด หาคู่", "Voltea cartas, encuentra parejas", "Flip cards, find pairs"],
    "Wörter & kurze Phrasen · # Antworten": ["Từ & cụm ngắn · # đáp án", "คำและวลีสั้น · # คำตอบ", "Palabras y frases cortas · # respuestas", "Words & short phrases · # answers"],
    "Kurze Sätze · # Antworten": ["Câu ngắn · # đáp án", "ประโยคสั้น · # คำตอบ", "Frases cortas · # respuestas", "Short sentences · # answers"],
    "Längere Sätze · # Antworten · Zeit": ["Câu dài hơn · # đáp án · tính giờ", "ประโยคยาวขึ้น · # คำตอบ · จับเวลา", "Frases más largas · # respuestas · tiempo", "Longer sentences · # answers · timed"],
    "# Paare · Wörter": ["# cặp · từ", "# คู่ · คำ", "# parejas · palabras", "# pairs · words"],
    "# Paare · kurze Sätze": ["# cặp · câu ngắn", "# คู่ · ประโยคสั้น", "# parejas · frases cortas", "# pairs · short sentences"],
    "# Paare · längere Sätze · Zeit": ["# cặp · câu dài hơn · tính giờ", "# คู่ · ประโยคยาวขึ้น · จับเวลา", "# parejas · frases largas · tiempo", "# pairs · longer sentences · timed"],
    "# Wörter und Phrasen aus allen Themen": ["# từ và cụm từ từ mọi chủ đề", "# คำและวลีจากทุกหัวข้อ", "# palabras y frases de todos los temas", "# words and phrases from all topics"],
    "# Wörter und Phrasen aus allen Themen (Vietnamesisch)": ["# từ và cụm từ từ mọi chủ đề ({T})", "# คำและวลีจากทุกหัวข้อ ({T})", "# palabras y frases de todos los temas ({T})", "# words and phrases from all topics ({T})"],
    // Hören
    "Fragewort erkennen": ["Nhận ra từ để hỏi", "จับคำถาม", "Reconocer el interrogativo", "Spot the question word"],
    "Satz hören, Fragewort antippen": ["Nghe câu, chạm vào từ để hỏi", "ฟังประโยค แตะคำถาม", "Escucha la frase y toca el interrogativo", "Hear the sentence, tap the question word"],
    "Bedeutung erkennen": ["Nhận ra nghĩa", "จับความหมาย", "Reconocer el significado", "Spot the meaning"],
    "Satz hören, deutsche Bedeutung wählen": ["Nghe câu, chọn nghĩa {S}", "ฟังประโยค เลือกความหมาย{S}", "Escucha la frase y elige el significado en {S}", "Hear the sentence, pick the {S} meaning"],
    "Szenen hören": ["Nghe tình huống", "ฟังสถานการณ์", "Escuchar escenas", "Listen to scenes"],
    "Alltagsfragen aus deinen Paketen": ["Câu hỏi đời thường từ các gói của bạn", "คำถามประจำวันจากชุดของคุณ", "Preguntas cotidianas de tus paquetes", "Everyday questions from your packs"],
    "# Sätze": ["# câu", "# ประโยค", "# frases", "# sentences"],
    "Deine Auswahl": ["Lựa chọn của bạn", "ที่คุณเลือก", "Tu selección", "Your selection"],
    "Deine Pakete": ["Các gói của bạn", "ชุดของคุณ", "Tus paquetes", "Your packs"],
    "Auswahl ändern": ["Đổi lựa chọn", "เปลี่ยนที่เลือก", "Cambiar selección", "Change selection"],
    "# Fragewort gewählt": ["Đã chọn # từ để hỏi", "เลือกคำถาม # คำ", "# interrogativo elegido", "# question word selected"],
    "# Fragewörter gewählt": ["Đã chọn # từ để hỏi", "เลือกคำถาม # คำ", "# interrogativos elegidos", "# question words selected"],
    "keine Wörter gewählt": ["chưa chọn từ nào", "ยังไม่ได้เลือกคำ", "ninguna palabra elegida", "no words selected"],
    "keine Pakete": ["chưa có gói nào", "ไม่มีชุด", "ningún paquete", "no packs"],
    "🔊 Nochmal und 🐢 Langsam gibt es bei jeder Aufgabe.": ["🔊 Nghe lại và 🐢 Chậm có ở mọi bài.", "🔊 ฟังอีกครั้ง และ 🐢 ช้า มีทุกข้อ", "🔊 Otra vez y 🐢 Despacio en cada tarea.", "🔊 Again and 🐢 Slow are available on every task."],
    "Start · # Hör-Aufgaben": ["Bắt đầu · # bài nghe", "เริ่ม · # ข้อฟัง", "Empezar · # ejercicios de escucha", "Start · # listening tasks"],
    // Szenen
    "Alltag": ["Đời thường", "ชีวิตประจำวัน", "Día a día", "Everyday"],
    "Pakete an- oder abwählen": ["Chọn hoặc bỏ chọn gói", "เลือกหรือเอาชุดออก", "Marca o desmarca paquetes", "Select or deselect packs"],
    "Für „Heute üben“": ["Cho „Luyện hôm nay“", "สำหรับ „ฝึกวันนี้“", "Para „Practicar hoy“", "For “Practice today”"],
    "noch keins gewählt": ["chưa chọn gói nào", "ยังไม่ได้เลือก", "aún ninguno", "none selected yet"],
    "Erst Pakete wählen": ["Hãy chọn gói trước", "เลือกชุดก่อน", "Primero elige paquetes", "Pick packs first"],
    "Auswahl üben · # Paket": ["Luyện lựa chọn · # gói", "ฝึกที่เลือก · # ชุด", "Practicar selección · # paquete", "Practise selection · # pack"],
    "Auswahl üben · # Pakete": ["Luyện lựa chọn · # gói", "ฝึกที่เลือก · # ชุด", "Practicar selección · # paquetes", "Practise selection · # packs"],
    "# sitzen": ["# đã thuộc", "จำได้ #", "# dominadas", "# mastered"],
    // Fragewörter
    "easy Talk · Fragen": ["easy Talk · Câu hỏi", "easy Talk · คำถาม", "easy Talk · Preguntas", "easy Talk · Questions"],
    "Fragewörter": ["Từ để hỏi", "คำแสดงคำถาม", "Interrogativos", "Question words"],
    "Wähl die Wörter, die du üben willst. Neue Wörter lernst du zuerst mit Beispielen. „Heute üben“ und „Hören“ nutzen diese Auswahl.": [
      "Chọn những từ bạn muốn luyện. Từ mới sẽ được học trước bằng ví dụ. „Luyện hôm nay“ và „Nghe“ dùng lựa chọn này.",
      "เลือกคำที่อยากฝึก คำใหม่จะเรียนจากตัวอย่างก่อน „ฝึกวันนี้“ และ „ฟัง“ ใช้คำที่เลือกนี้",
      "Elige las palabras que quieres practicar. Las nuevas las aprendes primero con ejemplos. „Practicar hoy“ y „Escuchar“ usan esta selección.",
      "Pick the words you want to practise. New words come with examples first. “Practice today” and “Listening” use this selection."],
    "Dein Stand": ["Tiến độ của bạn", "ความคืบหน้าของคุณ", "Tu progreso", "Your progress"],
    "Heute wiederholen": ["Ôn hôm nay", "ทบทวนวันนี้", "Repasar hoy", "Review today"],
    "Schwache Wörter": ["Từ còn yếu", "คำที่ยังไม่แม่น", "Palabras flojas", "Weak words"],
    "Alle Grundwörter": ["Tất cả từ cơ bản", "คำพื้นฐานทั้งหมด", "Todas las básicas", "All basic words"],
    "Keine": ["Không có", "ไม่มี", "Ninguna", "None"],
    "Übung": ["Bài luyện", "แบบฝึก", "Ejercicio", "Exercise"],
    "Mix": ["Trộn", "ผสม", "Mezcla", "Mix"],
    "Lernkarte vor neuen Wörtern zeigen": ["Hiện thẻ học trước từ mới", "แสดงการ์ดเรียนก่อนคำใหม่", "Mostrar tarjeta antes de palabras nuevas", "Show a learning card before new words"],
    "Extra": ["Thêm", "เพิ่มเติม", "Extra", "Extra"],
    "Punkte": ["Điểm", "คะแนน", "Puntos", "Points"],
    "Serie": ["Chuỗi", "ต่อเนื่อง", "Racha", "Streak"],
    "auch:": ["cũng:", "หรือ:", "también:", "also:"],
    "Nicht verwechseln mit": ["Đừng nhầm với", "อย่าสับสนกับ", "No confundir con", "Don't mix up with"],
    "⚠️ Typische Falle": ["⚠️ Bẫy thường gặp", "⚠️ กับดักที่พบบ่อย", "⚠️ Trampa típica", "⚠️ Typical trap"],
    "Verstanden – jetzt üben": ["Hiểu rồi – luyện thôi", "เข้าใจแล้ว – ฝึกเลย", "Entendido – a practicar", "Got it – let's practise"],
    "Rückseite": ["Mặt sau", "ด้านหลัง", "Reverso", "Back side"],
    "Wie heißt das Fragewort?": ["Từ để hỏi là gì?", "คำถามนี้คือคำว่าอะไร?", "¿Cuál es el interrogativo?", "What's the question word?"],
    "Antippen zum Umdrehen": ["Chạm để lật", "แตะเพื่อพลิก", "Toca para girar", "Tap to flip"],
    "Noch nicht": ["Chưa", "ยังไม่ได้", "Todavía no", "Not yet"],
    "Wusste ich": ["Tôi biết", "รู้แล้ว", "Lo sabía", "I knew it"],
    "Umdrehen": ["Lật thẻ", "พลิก", "Girar", "Flip"],
    "Welches Wort passt in die Lücke?": ["Từ nào điền vào chỗ trống?", "คำไหนเติมช่องว่างได้?", "¿Qué palabra va en el hueco?", "Which word fits the gap?"],
    "Welche Frage passt zur Antwort?": ["Câu hỏi nào hợp với câu trả lời?", "คำถามไหนเข้ากับคำตอบ?", "¿Qué pregunta encaja con la respuesta?", "Which question fits the answer?"],
    "Duell": ["Đấu", "ดวล", "Duelo", "Duel"],
    "💡 Merke": ["💡 Ghi nhớ", "💡 จำไว้", "💡 Recuerda", "💡 Remember"],
    "Prüfen": ["Kiểm tra", "ตรวจ", "Comprobar", "Check"],
    "Die Wörter stehen jetzt auf „am Lernen“. Üb sie gleich im Mix.": ["Các từ giờ ở trạng thái „đang học“. Luyện ngay trong phần trộn.", "คำเหล่านี้อยู่ในสถานะ „กำลังเรียน“ แล้ว ฝึกในโหมดผสมได้เลย", "Las palabras están ahora en „aprendiendo“. Practícalas en la mezcla.", "These words are now “learning”. Practise them in the mix."],
    "Szenen-Sätze": ["Câu tình huống", "ประโยคสถานการณ์", "Frases de escenas", "Scene sentences"],
    "Fehler zum Merken": ["Lỗi cần nhớ", "ข้อผิดที่ควรจำ", "Errores para recordar", "Mistakes to remember"],
    "Fehler üben": ["Luyện lỗi", "ฝึกข้อที่ผิด", "Practicar errores", "Practise mistakes"],
    "Typische Antwort": ["Câu trả lời thường gặp", "คำตอบทั่วไป", "Respuesta típica", "Typical answer"],
    "🔊 Nochmal": ["🔊 Nghe lại", "🔊 อีกครั้ง", "🔊 Otra vez", "🔊 Again"],
    "🐢 Langsam": ["🐢 Chậm", "🐢 ช้า", "🐢 Despacio", "🐢 Slow"],
    "Tippe die Wörter in der richtigen Reihenfolge an": ["Chạm các từ theo đúng thứ tự", "แตะคำตามลำดับที่ถูกต้อง", "Toca las palabras en el orden correcto", "Tap the words in the right order"],
    "Zurücksetzen": ["Làm lại", "รีเซ็ต", "Reiniciar", "Reset"],
    "Lückentext": ["Điền chỗ trống", "เติมคำ", "Huecos", "Gap fill"],
    "Wort im Satz einsetzen": ["Điền từ vào câu", "เติมคำลงในประโยค", "Pon la palabra en la frase", "Put the word in the sentence"],
    "Antwort → Frage": ["Trả lời → Câu hỏi", "คำตอบ → คำถาม", "Respuesta → pregunta", "Answer → question"],
    "Zwei ähnliche Wörter": ["Hai từ giống nhau", "สองคำที่คล้ายกัน", "Dos palabras parecidas", "Two similar words"],
    "Duelle": ["Đấu từ", "ดวลคำ", "Duelos", "Duels"],
    "am Lernen": ["đang học", "กำลังเรียน", "aprendiendo", "learning"],
    "sitzt": ["đã thuộc", "จำได้แล้ว", "dominada", "mastered"],
    "Anhören": ["Nghe", "ฟัง", "Escuchar", "Listen"],
    "Wähl zuerst mindestens ein Wort.": ["Hãy chọn ít nhất một từ.", "เลือกอย่างน้อยหนึ่งคำก่อน", "Elige al menos una palabra.", "Pick at least one word first."],
    "Szene hören": ["Nghe tình huống", "ฟังสถานการณ์", "Escuchar escena", "Hear the scene"],
    "Fragewort hören": ["Nghe từ để hỏi", "ฟังคำถาม", "Escuchar el interrogativo", "Hear the question word"],
    "Bedeutung hören": ["Nghe nghĩa", "ฟังความหมาย", "Escuchar el significado", "Hear the meaning"],
    "Szene · Lücke": ["Tình huống · chỗ trống", "สถานการณ์ · ช่องว่าง", "Escena · hueco", "Scene · gap"],
    "Szene · Satz bauen": ["Tình huống · ghép câu", "สถานการณ์ · ต่อประโยค", "Escena · formar frase", "Scene · build sentence"],
    "Szene · Neu": ["Tình huống · mới", "สถานการณ์ · ใหม่", "Escena · nueva", "Scene · new"],
    "Richtig! +5": ["Đúng rồi! +5", "ถูกต้อง! +5", "¡Correcto! +5", "Correct! +5"],
    "Richtig!": ["Đúng rồi!", "ถูกต้อง!", "¡Correcto!", "Correct!"],
    "Auch richtig! Gemeint war:": ["Cũng đúng! Ý định là:", "ถูกเหมือนกัน! ที่ตั้งใจคือ:", "¡También vale! La prevista era:", "Also correct! The intended one was:"],
    "Leider nicht. Richtig ist:": ["Tiếc quá. Đáp án đúng:", "ยังไม่ถูก คำตอบที่ถูกคือ:", "No, lo correcto es:", "Not quite. Correct is:"],
    "Fast. So ist es richtig:": ["Gần đúng. Đúng là:", "เกือบแล้ว ที่ถูกคือ:", "Casi. Lo correcto es:", "Almost. This is correct:"],
    "Alle Karten angesehen": ["Đã xem hết thẻ", "ดูการ์ดครบแล้ว", "Todas las tarjetas vistas", "All cards seen"],
    "Heute geschafft! 🎉": ["Hôm nay xong rồi! 🎉", "วันนี้เสร็จแล้ว! 🎉", "¡Hoy lo lograste! 🎉", "Done for today! 🎉"],
    "richtig": ["đúng", "ถูก", "correctas", "correct"],
    "Fragewörter heute": ["Từ để hỏi hôm nay", "คำถามวันนี้", "Interrogativos de hoy", "Question words today"],
    "Deine Wörter": ["Từ của bạn", "คำของคุณ", "Tus palabras", "Your words"],
    "Noch eine Runde": ["Thêm một vòng", "อีกรอบ", "Otra ronda", "One more round"],
    "Jetzt üben": ["Luyện ngay", "ฝึกเลย", "Practicar ahora", "Practise now"],
    "Keine Aufgaben gefunden.": ["Không tìm thấy bài nào.", "ไม่พบแบบฝึก", "No se encontraron tareas.", "No tasks found."],
    "Wähl zuerst mindestens ein Paket.": ["Hãy chọn ít nhất một gói.", "เลือกอย่างน้อยหนึ่งชุดก่อน", "Elige al menos un paquete.", "Pick at least one pack first."],
    "Wähl zuerst mindestens ein Szenen-Paket.": ["Hãy chọn ít nhất một gói tình huống.", "เลือกชุดสถานการณ์อย่างน้อยหนึ่งชุด", "Elige al menos un paquete de escenas.", "Pick at least one scene pack first."],
    "Wähl zuerst Wörter unter „Fragen“.": ["Hãy chọn từ trong mục „Câu hỏi“ trước.", "เลือกคำในหัวข้อ „คำถาม“ ก่อน", "Primero elige palabras en „Preguntas“.", "Pick words under “Questions” first."],
    "Keine Hör-Sätze für diese Auswahl.": ["Không có câu nghe cho lựa chọn này.", "ไม่มีประโยคฟังสำหรับที่เลือก", "No hay frases de escucha para esta selección.", "No listening sentences for this selection."],
    "Für deine Auswahl gibt es keine Hör-Sätze mit hörbarem Fragewort. Nimm „Bedeutung erkennen“ oder wähl mehr Wörter.": ["Lựa chọn của bạn không có câu nghe với từ để hỏi rõ ràng. Hãy chọn „Nhận ra nghĩa“ hoặc thêm từ.", "ที่เลือกไว้ไม่มีประโยคที่ได้ยินคำถามชัด ลอง „จับความหมาย“ หรือเลือกคำเพิ่ม", "Tu selección no tiene frases con interrogativo audible. Usa „Reconocer el significado“ o elige más palabras.", "Your selection has no sentences with an audible question word. Try “Spot the meaning” or pick more words."],
    "Welches Fragewort hörst du?": ["Bạn nghe thấy từ để hỏi nào?", "ได้ยินคำถามคำไหน?", "¿Qué interrogativo oyes?", "Which question word do you hear?"],
    "Was sagt die Person?": ["Người đó nói gì?", "เขาพูดว่าอะไร?", "¿Qué dice la persona?", "What does the person say?"],
    "Was bedeutet der Satz?": ["Câu này nghĩa là gì?", "ประโยคนี้หมายความว่าอะไร?", "¿Qué significa la frase?", "What does the sentence mean?"],
    "Lücke": ["Chỗ trống", "ช่องว่าง", "Hueco", "Gap"],
    "Frage": ["Câu hỏi", "คำถาม", "Pregunta", "Question"],
    "Antwort": ["Trả lời", "คำตอบ", "Respuesta", "Answer"],
    "Weiter": ["Tiếp", "ต่อไป", "Seguir", "Next"],
    "Weiter →": ["Tiếp →", "ต่อไป →", "Seguir →", "Next →"],
    "Bau den Satz auf {lang}": ["Ghép câu bằng {T}", "ต่อประโยคเป็น{T}", "Forma la frase en {T}", "Build the sentence in {T}"],
    "wörtlich:": ["nghĩa đen:", "แปลตรงตัว:", "literal:", "literally:"],
    "Fragewörter Vietnamesisch (Hà Nội)": ["Từ để hỏi {T}", "คำถาม{T}", "Interrogativos en {T}", "{T} question words"],
    "Fortschritt bleibt auf diesem Gerät": ["Tiến độ lưu trên thiết bị này", "ความคืบหน้าเก็บไว้ในเครื่องนี้", "El progreso se queda en este dispositivo", "Progress stays on this device"],
    "Stand bleibt auf diesem Gerät": ["Tiến độ lưu trên thiết bị này", "ความคืบหน้าเก็บไว้ในเครื่องนี้", "El progreso se queda en este dispositivo", "Progress stays on this device"],
    "Vietnamesisch für Deutschsprachige": ["{T} cho người nói {S}", "{T}สำหรับผู้พูด{S}", "{T} para hablantes de {S}", "{T} for {S} speakers"],
    "neu · am Lernen · sitzt": ["mới · đang học · đã thuộc", "ใหม่ · กำลังเรียน · จำได้แล้ว", "nueva · aprendiendo · dominada", "new · learning · mastered"],
    // Spiel allgemein
    "Satzbau": ["Ghép câu", "เรียงประโยค", "Construir frases", "Sentence building"],
    "Bereich": ["Khu vực", "หมวด", "Sección", "Section"],
    "Spielart": ["Kiểu chơi", "แบบเล่น", "Modo", "Mode"],
    "Spiel starten": ["Bắt đầu chơi", "เริ่มเล่น", "Empezar juego", "Start game"],
    "Bildnachweis": ["Nguồn ảnh", "ที่มาของภาพ", "Créditos de fotos", "Photo credits"],
    "Darstellung": ["Giao diện", "การแสดงผล", "Apariencia", "Appearance"],
    "☀ Hell": ["☀ Sáng", "☀ สว่าง", "☀ Claro", "☀ Light"],
    "🌙 Dunkel": ["🌙 Tối", "🌙 มืด", "🌙 Oscuro", "🌙 Dark"],
    "Akzentfarbe": ["Màu nhấn", "สีเน้น", "Color de acento", "Accent colour"],
    "Bewegung der Karten": ["Chuyển động của thẻ", "การเคลื่อนไหวของการ์ด", "Movimiento de las cartas", "Card motion"],
    "Aus": ["Tắt", "ปิด", "Apagado", "Off"],
    "Auto": ["Tự động", "อัตโนมัติ", "Auto", "Auto"],
    "An": ["Bật", "เปิด", "Encendido", "On"],
    "Vorschau": ["Xem trước", "ตัวอย่าง", "Vista previa", "Preview"],
    "Passt so": ["Được rồi", "โอเค", "Así está bien", "Looks good"],
    "Langsam": ["Chậm", "ช้า", "Despacio", "Slow"],
    "Normal": ["Bình thường", "ปกติ", "Normal", "Normal"],
    "Zielsatz auf Deutsch": ["Câu mục tiêu bằng {S}", "ประโยคเป้าหมายเป็น{S}", "Frase objetivo en {S}", "Target sentence in {S}"],
    "Satz auf Deutsch": ["Câu bằng {S}", "ประโยคเป็น{S}", "Frase en {S}", "Sentence in {S}"],
    "Bilde den passenden Satz aus den Bausteinen.": ["Ghép câu phù hợp từ các mảnh.", "สร้างประโยคที่ตรงจากชิ้นส่วน", "Forma la frase adecuada con las piezas.", "Make the matching sentence from the tiles."],
    "Zeit": ["Thời gian", "เวลา", "Tiempo", "Time"],
    "Fortschritt": ["Tiến độ", "ความคืบหน้า", "Progreso", "Progress"],
    "Grün": ["Xanh lá", "เขียว", "Verde", "Green"],
    "richtige Stelle": ["đúng chỗ", "ตำแหน่งถูก", "lugar correcto", "right spot"],
    "Gelb": ["Vàng", "เหลือง", "Amarillo", "Yellow"],
    "falsche Stelle": ["sai chỗ", "ตำแหน่งผิด", "lugar equivocado", "wrong spot"],
    "Rot": ["Đỏ", "แดง", "Rojo", "Red"],
    "nicht im Satz": ["không có trong câu", "ไม่อยู่ในประโยค", "no está en la frase", "not in the sentence"],
    "Karten hier ablegen und sortieren": ["Đặt thẻ vào đây và sắp xếp", "วางการ์ดที่นี่แล้วเรียง", "Deja las cartas aquí y ordénalas", "Drop and sort the cards here"],
    "Auch richtig": ["Cũng đúng", "ถูกเหมือนกัน", "También vale", "Also correct"],
    "Gemeint war": ["Ý định là", "ที่ตั้งใจคือ", "La prevista era", "The intended one was"],
    "💡 Tipp": ["💡 Gợi ý", "💡 เคล็ดลับ", "💡 Pista", "💡 Tip"],
    "Richtige Lösung": ["Đáp án đúng", "คำตอบที่ถูก", "Solución correcta", "Correct solution"],
    "🔊 Anhören": ["🔊 Nghe", "🔊 ฟัง", "🔊 Escuchar", "🔊 Listen"],
    "Wort": ["Từ", "คำ", "Palabra", "Word"],
    "Deutsche Bedeutung": ["Nghĩa {S}", "ความหมาย{S}", "Significado en {S}", "{S} meaning"],
    "Passt": ["Khớp", "ตรงกัน", "Encaja", "Matches"],
    "Runde": ["Vòng", "รอบ", "Ronda", "Round"],
    "💡 Hinweis": ["💡 Gợi ý", "💡 คำใบ้", "💡 Pista", "💡 Hint"],
    "Satz": ["Câu", "ประโยค", "Frase", "Sentence"],
    "Regel": ["Quy tắc", "กฎ", "Regla", "Rule"],
    "💡 Erklärung": ["💡 Giải thích", "💡 คำอธิบาย", "💡 Explicación", "💡 Explanation"],
    "Züge": ["Lượt", "ครั้ง", "Jugadas", "Moves"],
    "Paare": ["Cặp", "คู่", "Parejas", "Pairs"],
    "Ergebnis": ["Kết quả", "ผลลัพธ์", "Resultado", "Result"],
    "Denkzeit": ["Thời gian nghĩ", "เวลาคิด", "Tiempo para pensar", "Thinking time"],
    "Gewusst?": ["Biết không?", "รู้ไหม?", "¿Lo sabías?", "Did you know it?"],
    "Hattest du den Satz im Kopf?": ["Bạn đã nghĩ ra câu chưa?", "คิดประโยคได้ไหม?", "¿Tenías la frase en la cabeza?", "Did you have the sentence in your head?"],
    "Wusste ich nicht": ["Tôi không biết", "ไม่รู้", "No lo sabía", "I didn't know"],
    "Tippe die Bausteine in der richtigen Reihenfolge an": ["Chạm các mảnh theo đúng thứ tự", "แตะชิ้นส่วนตามลำดับที่ถูกต้อง", "Toca las piezas en el orden correcto", "Tap the tiles in the right order"],
    "Jetzt bauen": ["Ghép ngay", "ต่อเลย", "Formar ahora", "Build now"],
    "Dein Satz": ["Câu của bạn", "ประโยคของคุณ", "Tu frase", "Your sentence"],
    "Antippen nimmt den Baustein zurück": ["Chạm để lấy mảnh lại", "แตะเพื่อเอาชิ้นส่วนคืน", "Toca para quitar la pieza", "Tap to take the tile back"],
    "Die Lehrerin spricht. Sprich den Satz laut nach.": ["Cô giáo đọc. Hãy nói lại thành tiếng.", "ครูพูดก่อน พูดตามออกเสียง", "La profesora habla. Repite la frase en voz alta.", "The teacher speaks. Repeat the sentence out loud."],
    "Ich hab's": ["Tôi làm được", "ได้แล้ว", "Lo tengo", "Got it"],
    "Lege die Bausteine in die richtige Reihenfolge.": ["Xếp các mảnh theo đúng thứ tự.", "เรียงชิ้นส่วนให้ถูกลำดับ", "Pon las piezas en el orden correcto.", "Put the tiles in the right order."],
    "Keine Sätze für diese Auswahl.": ["Không có câu cho lựa chọn này.", "ไม่มีประโยคสำหรับที่เลือก", "No hay frases para esta selección.", "No sentences for this selection."],
    "Schau genau hin und baue den Satz zum Foto.": ["Nhìn kỹ và ghép câu theo ảnh.", "ดูให้ดีแล้วต่อประโยคตามรูป", "Mira bien y forma la frase de la foto.", "Look closely and build the sentence for the photo."],
    "Zum Foto": ["Theo ảnh", "จากรูป", "Para la foto", "For the photo"],
    "Fast geschafft!": ["Sắp xong rồi!", "เกือบแล้ว!", "¡Casi!", "Almost there!"],
    "Verwechselt:": ["Nhầm:", "สลับกัน:", "Confundido:", "Mixed up:"],
    "Es fehlt:": ["Còn thiếu:", "ขาด:", "Falta:", "Missing:"],
    "Gehört nicht in den Satz:": ["Không thuộc câu này:", "ไม่ได้อยู่ในประโยค:", "No va en la frase:", "Doesn't belong in the sentence:"],
    "Die Zeit war um.": ["Hết giờ.", "หมดเวลา", "Se acabó el tiempo.", "Time was up."],
    "Lösung anhören": ["Nghe đáp án", "ฟังคำตอบ", "Escuchar la solución", "Hear the solution"],
    "Nochmal versuchen": ["Thử lại", "ลองอีกครั้ง", "Intentar de nuevo", "Try again"],
    "Noch einmal": ["Lần nữa", "อีกครั้ง", "Otra vez", "Once more"],
    "Runde vorbei.": ["Hết vòng.", "จบรอบแล้ว", "Ronda terminada.", "Round over."],
    "Schau nochmal hin": ["Nhìn lại nhé", "ดูอีกที", "Mira otra vez", "Take another look"],
    "Wähl zuerst eine Antwort.": ["Hãy chọn một đáp án.", "เลือกคำตอบก่อน", "Primero elige una respuesta.", "Pick an answer first."],
    "Alle Zuordnungen stimmen.": ["Tất cả đều khớp.", "จับคู่ถูกทั้งหมด", "Todas las parejas son correctas.", "All matches are correct."],
    "Noch nicht — nochmal versuchen": ["Chưa đúng — thử lại", "ยังไม่ถูก — ลองอีกครั้ง", "Todavía no — inténtalo otra vez", "Not yet — try again"],
    "Alle Paare richtig": ["Tất cả các cặp đúng", "คู่ถูกทั้งหมด", "Todas las parejas bien", "All pairs correct"],
    "Nicht alle Paare stimmen": ["Chưa đúng hết các cặp", "ยังมีคู่ที่ไม่ถูก", "No todas las parejas son correctas", "Not all pairs are correct"],
    "Ordne zuerst die Wörter zu.": ["Hãy ghép các từ trước.", "จับคู่คำก่อน", "Primero empareja las palabras.", "Match the words first."],
    "Noch offen oder falsch:": ["Còn trống hoặc sai:", "ยังว่างหรือผิด:", "Pendiente o incorrecto:", "Still open or wrong:"],
    "Vokabelrunde vorbei.": ["Hết vòng từ vựng.", "จบรอบคำศัพท์", "Ronda de vocabulario terminada.", "Vocabulary round over."],
    "Leider nicht": ["Tiếc quá", "ยังไม่ถูก", "No es correcto", "Not quite"],
    "Lücke füllen": ["Điền chỗ trống", "เติมช่องว่าง", "Rellenar hueco", "Fill the gap"],
    "Zieh oder tippe zuerst ein Wort in die Lücke.": ["Kéo hoặc chạm một từ vào chỗ trống trước.", "ลากหรือแตะคำลงในช่องว่างก่อน", "Arrastra o toca primero una palabra al hueco.", "Drag or tap a word into the gap first."],
    "Neu mischen": ["Xáo lại", "สับใหม่", "Mezclar de nuevo", "Shuffle again"],
    "Paar gefunden!": ["Tìm được một cặp!", "เจอคู่แล้ว!", "¡Pareja encontrada!", "Pair found!"],
    "Paare gefunden": ["Cặp đã tìm", "คู่ที่เจอ", "Parejas encontradas", "Pairs found"],
    "Verdeckte Karte": ["Thẻ úp", "การ์ดคว่ำ", "Carta boca abajo", "Face-down card"],
    "Serie geschafft!": ["Xong chuỗi!", "จบชุดแล้ว!", "¡Serie completada!", "Series done!"],
    "Bilde den Satz im Kopf. Danach sagst du, ob du ihn wusstest.": ["Nghĩ câu trong đầu. Sau đó cho biết bạn có biết không.", "คิดประโยคในหัว แล้วบอกว่ารู้หรือไม่", "Forma la frase en la cabeza. Luego dices si la sabías.", "Form the sentence in your head. Then say whether you knew it."],
    "Bilde den Satz im Kopf. Die Bausteine kommen danach.": ["Nghĩ câu trong đầu. Các mảnh sẽ hiện sau.", "คิดประโยคในหัว ชิ้นส่วนจะมาทีหลัง", "Forma la frase en la cabeza. Las piezas vienen después.", "Form the sentence in your head. The tiles come afterwards."],
    "Nochmal merken": ["Ghi nhớ lại", "จำไว้อีกครั้ง", "Repasar otra vez", "Keep for review"],
    "Vietnamesisch · ziehen oder antippen": ["{T} · kéo hoặc chạm", "{T} · ลากหรือแตะ", "{T} · arrastra o toca", "{T} · drag or tap"],
    "Bausteine · nach links oder rechts wischen": ["Các mảnh · vuốt trái hoặc phải", "ชิ้นส่วน · ปัดซ้ายหรือขวา", "Piezas · desliza a izquierda o derecha", "Tiles · swipe left or right"],
    "Wortkarten · nach links oder rechts wischen": ["Thẻ từ · vuốt trái hoặc phải", "การ์ดคำ · ปัดซ้ายหรือขวา", "Tarjetas · desliza a izquierda o derecha", "Word cards · swipe left or right"],
    "Karten · nach links oder rechts wischen": ["Thẻ · vuốt trái hoặc phải", "การ์ด · ปัดซ้ายหรือขวา", "Cartas · desliza a izquierda o derecha", "Cards · swipe left or right"],
    "Sätze bauen.": ["Ghép câu.", "ต่อประโยค", "Formar frases.", "Build sentences."],
    "Keine Vokabeln für diese Stufe.": ["Không có từ vựng cho cấp độ này.", "ไม่มีคำศัพท์สำหรับระดับนี้", "No hay vocabulario para este nivel.", "No vocabulary for this level."],
    "Keine Fotosätze vorhanden.": ["Không có câu theo ảnh.", "ไม่มีประโยคจากรูป", "No hay frases de fotos.", "No photo sentences yet."],
    "Keine Sätze für den Kopf-Sprint.": ["Không có câu cho chạy nước rút.", "ไม่มีประโยคสำหรับสปรินต์", "No hay frases para el sprint.", "No sentences for the sprint."],
    "Alle Alltagssätze": ["Tất cả câu đời thường", "ประโยคประจำวันทั้งหมด", "Todas las frases cotidianas", "All everyday sentences"],
    "Alle Themen": ["Tất cả chủ đề", "ทุกหัวข้อ", "Todos los temas", "All topics"],
    "Thema wählen": ["Chọn chủ đề", "เลือกหัวข้อ", "Elegir tema", "Choose a topic"],
    "Staffel oder Thema": ["Mùa hoặc chủ đề", "ซีซันหรือหัวข้อ", "Temporada o tema", "Season or topic"],
    "Alle Sätze": ["Tất cả câu", "ทุกประโยค", "Todas las frases", "All sentences"],
    "Tagesserie": ["Chuỗi ngày", "ต่อเนื่องรายวัน", "Racha diaria", "Daily streak"],
    "Antworten": ["Đáp án", "คำตอบ", "Respuestas", "Answers"],
    "Kartenfeld": ["Khu thẻ", "พื้นที่การ์ด", "Zona de cartas", "Card area"],
    "Vorherige Karten": ["Thẻ trước", "การ์ดก่อนหน้า", "Cartas anteriores", "Previous cards"],
    "Nächste Karten": ["Thẻ tiếp", "การ์ดถัดไป", "Cartas siguientes", "Next cards"],
    "Vorherige Bausteine": ["Mảnh trước", "ชิ้นส่วนก่อนหน้า", "Piezas anteriores", "Previous tiles"],
    "Nächste Bausteine": ["Mảnh tiếp", "ชิ้นส่วนถัดไป", "Piezas siguientes", "Next tiles"],
    "Vergrößertes Bild": ["Ảnh phóng to", "ภาพขยาย", "Imagen ampliada", "Enlarged image"],
    "Wörter richtig": ["từ đúng", "คำที่ถูก", "palabras bien", "words correct"],
    "Beginnt mit": ["Bắt đầu bằng", "ขึ้นต้นด้วย", "Empieza por", "Starts with"],
    // Modus-Beschreibungen (kanonisch mit „vietnamesisch“ → {T}, „deutsch“ → {S})
    "Wörter schweben über den Bildschirm. Zieh die richtigen in die Satzzone, prüfe und hör die Lehrerin.": ["Các từ bay trên màn hình. Kéo từ đúng vào vùng câu, kiểm tra và nghe cô giáo.", "คำลอยไปมาบนจอ ลากคำที่ถูกไปยังช่องประโยค ตรวจ แล้วฟังครู", "Las palabras flotan por la pantalla. Arrastra las correctas a la zona de la frase, comprueba y escucha a la profesora.", "Words float across the screen. Drag the right ones into the sentence zone, check, and hear the teacher."],
    "Lies die deutsche Bedeutung und tippe die passende Übersetzung an. Alle Themen sind im Pool. Die Lehrerin spricht die gewählte Antwort vor.": ["Đọc nghĩa {S} và chạm vào bản dịch đúng. Mọi chủ đề đều có. Cô giáo đọc đáp án bạn chọn.", "อ่านความหมาย{S}แล้วแตะคำแปลที่ตรง มีทุกหัวข้อ ครูจะอ่านคำตอบที่เลือก", "Lee el significado en {S} y toca la traducción correcta. Están todos los temas. La profesora dice la respuesta elegida.", "Read the {S} meaning and tap the matching translation. All topics are in the pool. The teacher says the chosen answer."],
    "Der deutsche Satz steht fest. Lege die vietnamesischen Bausteine in die richtige Reihenfolge.": ["Câu {S} đã cho sẵn. Xếp các mảnh {T} theo đúng thứ tự.", "ประโยค{S}มีให้แล้ว เรียงชิ้นส่วน{T}ให้ถูกลำดับ", "La frase en {S} está dada. Pon las piezas en {T} en el orden correcto.", "The {S} sentence is given. Put the {T} tiles in the right order."],
    "Schau das Foto an und baue den passenden Satz aus Bausteinen. Nach dem Prüfen hörst du die Lehrerin.": ["Xem ảnh và ghép câu phù hợp từ các mảnh. Sau khi kiểm tra bạn nghe cô giáo.", "ดูรูปแล้วต่อประโยคที่ตรงจากชิ้นส่วน ตรวจแล้วจะได้ฟังครู", "Mira la foto y forma la frase con las piezas. Después de comprobar oyes a la profesora.", "Look at the photo and build the matching sentence from tiles. After checking you hear the teacher."],
    "Dreh zwei Karten um und finde die Paare: vietnamesisches Wort und deutsche Bedeutung. Die Lehrerin spricht die vietnamesischen Wörter vor.": ["Lật hai thẻ và tìm cặp: từ {T} và nghĩa {S}. Cô giáo đọc các từ {T}.", "พลิกการ์ดสองใบแล้วหาคู่: คำ{T}กับความหมาย{S} ครูจะอ่านคำ{T}ให้ฟัง", "Voltea dos cartas y encuentra las parejas: palabra en {T} y significado en {S}. La profesora dice las palabras en {T}.", "Flip two cards and find the pairs: {T} word and {S} meaning. The teacher says the {T} words."],
    "Vokabeln zuordnen": ["Ghép từ vựng", "จับคู่คำศัพท์", "Emparejar vocabulario", "Match vocabulary"],
    "Bilde diesen Satz": ["Tạo câu này", "สร้างประโยคนี้", "Forma esta frase", "Make this sentence"],
    "Ganze Staffel": ["Cả mùa", "ทั้งซีซัน", "Temporada completa", "Whole season"],
    "Noch keine Sätze in diesem Modus": ["Chưa có câu trong chế độ này", "ยังไม่มีประโยคในโหมดนี้", "Aún no hay frases en este modo", "No sentences in this mode yet"],
    "# passender Satz": ["# câu phù hợp", "# ประโยคที่ตรง", "# frase adecuada", "# matching sentence"],
    "# passende Sätze": ["# câu phù hợp", "# ประโยคที่ตรง", "# frases adecuadas", "# matching sentences"],
    "Tippe noch einmal auf Anhören.": ["Chạm „Nghe“ thêm lần nữa.", "แตะ „ฟัง“ อีกครั้ง", "Toca „Escuchar“ otra vez.", "Tap “Listen” once more."],
    "Deutsch": ["{S}", "{S}", "{S}", "{S}"],
    "Tiếng Việt": ["{T}", "{T}", "{T}", "{T}"],
    "am Lernen #": ["đang học #", "กำลังเรียน #", "aprendiendo #", "learning #"],
    "sitzt #": ["đã thuộc #", "จำได้แล้ว #", "dominadas #", "mastered #"],
    "neu #": ["mới #", "ใหม่ #", "nuevas #", "new #"],
    "Nichts fällig": ["Không có gì đến hạn", "ยังไม่มีที่ถึงเวลา", "Nada pendiente", "Nothing due"],
    "Noch keine Fehler": ["Chưa có lỗi nào", "ยังไม่มีข้อผิด", "Aún sin errores", "No mistakes yet"],
    "# gewählt": ["đã chọn #", "เลือก #", "# elegidas", "# selected"],
    "Lernen": ["Học", "เรียน", "Aprender", "Learn"],
    "Karte mit Beispielen": ["Thẻ có ví dụ", "การ์ดพร้อมตัวอย่าง", "Tarjeta con ejemplos", "Card with examples"],
    "Karten": ["Thẻ", "การ์ด", "Tarjetas", "Cards"],
    "Umdrehen, selbst prüfen": ["Lật thẻ, tự kiểm tra", "พลิกแล้วตรวจเอง", "Gira y compruébalo tú", "Flip and check yourself"],
    "Welche Frage passt?": ["Câu hỏi nào hợp?", "คำถามไหนเข้ากัน?", "¿Qué pregunta encaja?", "Which question fits?"],
    "Alle Übungen gemischt": ["Trộn tất cả bài", "ผสมทุกแบบฝึก", "Todos los ejercicios mezclados", "All exercises mixed"],
    "Neue Sätze – erst anhören": ["Câu mới – nghe trước", "ประโยคใหม่ – ฟังก่อน", "Frases nuevas – escucha primero", "New sentences – listen first"],
    "Leider nicht. Richtig ist:": ["Tiếc quá. Đáp án đúng:", "ยังไม่ถูก คำตอบที่ถูกคือ:", "No, lo correcto es:", "Not quite. Correct is:"],
    "Tippe die Wörter in der richtigen Reihenfolge": ["Chạm các từ theo đúng thứ tự", "แตะคำตามลำดับที่ถูกต้อง", "Toca las palabras en el orden correcto", "Tap the words in the right order"],
    "Tipp (−# Punkte)": ["Gợi ý (−# điểm)", "คำใบ้ (−# คะแนน)", "Pista (−# puntos)", "Tip (−# points)"],
    "Satzzone": ["Vùng câu", "ช่องประโยค", "Zona de la frase", "Sentence zone"],
    "Punkte #": ["Điểm #", "คะแนน #", "Puntos #", "Points #"],
    "beste Serie #": ["chuỗi tốt nhất #", "ต่อเนื่องสูงสุด #", "mejor racha #", "best streak #"],
    "gespeichert nur auf diesem Gerät": ["chỉ lưu trên thiết bị này", "บันทึกในเครื่องนี้เท่านั้น", "guardado solo en este dispositivo", "saved on this device only"],
    "Karten": ["Thẻ", "การ์ด", "Tarjetas", "Cards"],
    "Menüsprache": ["Ngôn ngữ menu", "ภาษาเมนู", "Idioma del menú", "Menu language"],
    "Sprachen & Menüsprache hier": ["Ngôn ngữ & ngôn ngữ menu ở đây", "เลือกภาษาและภาษาเมนูที่นี่", "Idiomas e idioma del menú aquí", "Languages & menu language here"],
    "Die Menüsprache startet wie „Ich spreche“ und lässt sich hier frei wählen. Jedes Sprachpaar hat seinen eigenen Fortschritt.": [
      "Ngôn ngữ menu ban đầu giống „Tôi nói“ và có thể chọn tự do ở đây. Mỗi cặp ngôn ngữ có tiến độ riêng.",
      "ภาษาเมนูเริ่มต้นตาม „ฉันพูด“ และเลือกเองได้ที่นี่ แต่ละคู่ภาษามีความคืบหน้าของตัวเอง",
      "El idioma del menú empieza igual que „Hablo“ y aquí puedes elegirlo libremente. Cada par de idiomas guarda su propio progreso.",
      "The menu language starts as “I speak” and can be chosen freely here. Each language pair keeps its own progress."],
    "Grammatik": ["Ngữ pháp", "ไวยากรณ์", "Gramática", "Grammar"],
    // Töne & Zahlen + Sprechen-Bildschirme (mehrsprachig, lokal Schritt 1)
    "Töne & Zahlen": ["Thanh điệu & số", "วรรณยุกต์และตัวเลข", "Tonos y números", "Tones & numbers"],
    "Töne · Bezahlen (Sprechen, Lesen & Schreiben)": ["Thanh điệu · Trả tiền (Nói, Đọc & viết)", "วรรณยุกต์ · จ่ายเงิน (พูด, อ่านและเขียน)", "Tonos · Pagar (hablar, leer y escribir)", "Tones · Paying (speaking, reading & writing)"],
    "Töne": ["Thanh điệu", "วรรณยุกต์", "Tonos", "Tones"],
    "Zahlen beim Bezahlen": ["Số khi trả tiền", "ตัวเลขเวลาจ่ายเงิน", "Números al pagar", "Numbers when paying"],
    "Lesen & Schreiben": ["Đọc & viết", "อ่านและเขียน", "Leer y escribir", "Reading & writing"],
    "Vergleichen": ["So sánh", "เปรียบเทียบ", "Comparar", "Compare"],
    "Lehrerin hören": ["Nghe cô giáo", "ฟังครู", "Escuchar a la profesora", "Listen to the teacher"],
    "Jetzt du!": ["Đến lượt bạn!", "ตาคุณแล้ว!", "¡Ahora tú!", "Your turn!"],
    "🔊 Die Lehrerin spricht …": ["🔊 Cô giáo đang đọc …", "🔊 ครูกำลังพูด …", "🔊 La profesora habla …", "🔊 The teacher is speaking …"],
    "🎧 Jetzt bist du dran.": ["🎧 Giờ đến lượt bạn.", "🎧 ตอนนี้ตาคุณแล้ว", "🎧 Ahora te toca a ti.", "🎧 Now it’s your turn."],
    "🔊 Nochmal hören antippen": ["🔊 Chạm để nghe lại", "🔊 แตะเพื่อฟังอีกครั้ง", "🔊 Toca para escuchar otra vez", "🔊 Tap to listen again"],
    "🔊 Nochmal hören": ["🔊 Nghe lại", "🔊 ฟังอีกครั้ง", "🔊 Escuchar otra vez", "🔊 Listen again"],
    "🎤 Jetzt selbst sprechen": ["🎤 Bây giờ bạn tự nói", "🎤 ตอนนี้พูดเอง", "🎤 Ahora habla tú", "🎤 Now speak yourself"],
    "Sprich dieses Wort": ["Hãy nói từ này", "พูดคำนี้", "Di esta palabra", "Say this word"],
    "Sprich diesen Satz": ["Hãy nói câu này", "พูดประโยคนี้", "Di esta frase", "Say this sentence"],
    "⏹ Aufnahme beenden": ["⏹ Kết thúc ghi âm", "⏹ หยุดบันทึกเสียง", "⏹ Terminar la grabación", "⏹ Stop recording"],
    "🔒 Deine Aufnahme bleibt nur auf diesem Gerät.": ["🔒 Bản ghi của bạn chỉ lưu trên thiết bị này.", "🔒 เสียงที่คุณบันทึกจะอยู่ในเครื่องนี้เท่านั้น", "🔒 Tu grabación se queda solo en este dispositivo.", "🔒 Your recording stays only on this device."],
    "Zuerst": ["Trước tiên", "ก่อนอื่น", "Primero", "First"],
    "Dann": ["Sau đó", "จากนั้น", "Después", "Then"],
    "Deine Aufnahme": ["Bản ghi của bạn", "เสียงที่คุณบันทึก", "Tu grabación", "Your recording"],
    "Die Lehrerin": ["Cô giáo", "ครู", "La profesora", "The teacher"],
    "↓ danach ↓": ["↓ sau đó ↓", "↓ จากนั้น ↓", "↓ después ↓", "↓ then ↓"],
    "🔁 Beide nacheinander hören": ["🔁 Nghe cả hai lần lượt", "🔁 ฟังทั้งสองแบบต่อกัน", "🔁 Escuchar ambos seguidos", "🔁 Hear both one after another"],
    "🎤 Nochmal sprechen": ["🎤 Nói lại", "🎤 พูดอีกครั้ง", "🎤 Hablar otra vez", "🎤 Speak again"],
    "Weiter ▶": ["Tiếp ▶", "ต่อไป ▶", "Seguir ▶", "Next ▶"],
    "ohne Aufnahme": ["không có bản ghi", "ไม่มีการบันทึก", "sin grabación", "no recording"],
    "🔊 läuft gerade …": ["🔊 đang phát …", "🔊 กำลังเล่น …", "🔊 reproduciendo …", "🔊 playing …"],
    "🔊 spricht gerade …": ["🔊 đang đọc …", "🔊 กำลังพูด …", "🔊 hablando …", "🔊 speaking …"],
    "zum Vergleichen": ["để so sánh", "เพื่อเปรียบเทียบ", "para comparar", "to compare"],
    "nur auf diesem Gerät": ["chỉ trên thiết bị này", "ในเครื่องนี้เท่านั้น", "solo en este dispositivo", "only on this device"],
    "Mikrofon": ["Micrô", "ไมโครโฟน", "Micrófono", "Microphone"],
    "Kein Zugriff auf das Mikrofon": ["Không truy cập được micrô", "เข้าถึงไมโครโฟนไม่ได้", "Sin acceso al micrófono", "No access to the microphone"],
    "Zum Aufnehmen braucht „Sprechen“ dein Mikrofon. Erlaube den Zugriff, dann kannst du dich aufnehmen.": ["Để ghi âm, „Nói“ cần micrô của bạn. Hãy cho phép truy cập để ghi âm.", "การบันทึกเสียงต้องใช้ไมโครโฟน อนุญาตการเข้าถึงแล้วคุณจะบันทึกเสียงได้", "Para grabar, «Hablar» necesita tu micrófono. Permite el acceso y podrás grabarte.", "To record, “Speaking” needs your microphone. Allow access and you can record yourself."],
    "iPhone/iPad: Einstellungen → Safari → Mikrofon → Erlauben": ["iPhone/iPad: Cài đặt → Safari → Micrô → Cho phép", "iPhone/iPad: การตั้งค่า → Safari → ไมโครโฟน → อนุญาต", "iPhone/iPad: Ajustes → Safari → Micrófono → Permitir", "iPhone/iPad: Settings → Safari → Microphone → Allow"],
    "Du kannst den Satz auch ohne Aufnahme laut nachsprechen und mit der Lehrerin vergleichen.": ["Bạn cũng có thể nói to theo mà không ghi âm và so sánh với cô giáo.", "คุณจะพูดตามออกเสียงโดยไม่บันทึกแล้วเปรียบเทียบกับครูก็ได้", "También puedes repetir la frase en voz alta sin grabar y compararte con la profesora.", "You can also repeat the sentence aloud without recording and compare with the teacher."],
    "🎤 Mikrofon erneut fragen": ["🎤 Hỏi lại quyền micrô", "🎤 ขอใช้ไมโครโฟนอีกครั้ง", "🎤 Pedir el micrófono otra vez", "🎤 Ask for the microphone again"],
    "🔊 Ohne Aufnahme weitermachen": ["🔊 Tiếp tục không ghi âm", "🔊 ทำต่อโดยไม่บันทึกเสียง", "🔊 Seguir sin grabación", "🔊 Continue without recording"],
    "Wort # von #": ["Từ # / #", "คำที่ # จาก #", "Palabra # de #", "Word # of #"],
    "Preis # von #": ["Giá # / #", "ราคาที่ # จาก #", "Precio # de #", "Price # of #"],
    "# von #": ["# / #", "# จาก #", "# de #", "# of #"],
  };

  // Menüsprache: eigene Wahl (localStorage), sonst = „Ich spreche“
  const UI_KEY = "easytalk_ui_lang_v1";
  const UI_LANGS = ["de", "vi", "th", "es", "en"];
  function storedUi() { try { const v = localStorage.getItem(UI_KEY); return UI_LANGS.indexOf(v) >= 0 ? v : null; } catch (e) { return null; } }
  // Deutsche Menüsprache bei fremder Ausgangssprache: nur Texte, die „Deutsch“ als Ausgangssprache annehmen
  const DE_OVR = {
    "Deutsch vorgegeben, Bausteine ordnen": "{S} vorgegeben, Bausteine ordnen",
    "Deutsche Bedeutung → passende Übersetzung": "Bedeutung ({S}) → passende Übersetzung",
    "Satz hören, deutsche Bedeutung wählen": "Satz hören, Bedeutung ({S}) wählen",
    "Deutsche Bedeutung": "Bedeutung ({S})",
    "Zielsatz auf Deutsch": "Zielsatz auf {S}",
    "Satz auf Deutsch": "Satz auf {S}",
    "Vietnamesisch für Deutschsprachige": "{T} für {S}sprachige",
  };
  let src = "de", tgt = "vi", ui = "de";
  function curUi() { return storedUi() || src; }
  function nameIn(l, inLang, mid) {
    const n = window.ML ? window.ML.langName(l, inLang) : l;
    if (mid && (inLang === "vi" || inLang === "es")) return n.charAt(0).toLowerCase() + n.slice(1);
    return n;
  }
  function fill(str) {
    return str.replace(/\{([TS])\}/g, (m, k, off) => nameIn(k === "T" ? tgt : src, ui, off > 0));
  }
  function lookup(t) {
    const get = (key) => { if (ui === "de") return DE_OVR[key] || null; const e = D[key]; return e ? e[IX[ui]] : null; };
    let e = get(t);
    if (e) return fill(e);
    const k = t.replace(/\d+/g, "#");
    if (k !== t && get(k)) {
      const nums = t.match(/\d+/g);
      let j = 0;
      return fill(get(k)).replace(/#/g, () => nums[j++] || "");
    }
    return null;
  }
  function tr(text) {
    const raw = String(text);
    const t = raw.trim();
    if (!t) return null;
    let out = lookup(t);
    if (out == null && (t.indexOf(" · ") > 0 || / ·$/.test(t))) {
      const parts = t.split(" · ");
      let any = false;
      const mapped = parts.map((p) => { const x = trPart(p); if (x !== p) any = true; return x; });
      if (any) out = mapped.join(" · ");
    }
    if (out == null) {
      const z = t.match(/^(zuletzt:|Start ·|Duell ·|Fragewörter ·|auch:|wörtlich:|Leider nicht\. Richtig ist:|Auch richtig! Gemeint war:|Fast\. So ist es richtig:|Verwechselt:|Es fehlt:|Gehört nicht in den Satz:|Noch offen oder falsch:|Beginnt mit)\s*(.*)$/);
      if (z) out = (lookup(z[1]) || lookup(z[1].replace(" ·", "")) + " ·") + " " + (/·|:/.test(z[1]) && !/^(Start|Duell|Fragewörter|zuletzt)/.test(z[1]) ? z[2] : trPart(z[2]));
    }
    if (out == null) {
      const e = t.match(/^([^A-Za-zÄÖÜäöüß0-9„“"]+)(.+)$/);
      if (e) { const x = tr(e[2]); if (x != null) out = e[1] + x; }
    }
    if (out == null) return null;
    return raw.replace(t, out);
  }
  function trPart(p) {
    const tail = p.match(/\s*·\s*$/);
    if (tail) { const y = trPart(p.slice(0, tail.index)); return y + tail[0]; }
    const x = lookup(p.trim());
    if (x != null) return x;
    const z = p.match(/^(zuletzt:)\s*(.*)$/);
    if (z) return lookup(z[1]) + " " + trPart(z[2]);
    return p;
  }
  const ATTRS = ["aria-label", "title", "placeholder"];
  function skip(el) {
    if (!el) return false;
    const L = el.closest && el.closest("[lang]");
    if (L && L !== document.documentElement && L.getAttribute("lang") !== ui) return true;
    return !!(el.closest && el.closest("script,style,[data-noi18n]"));
  }
  function active() { return ui !== "de" || src !== "de"; }
  function walk(root) {
    if (!active()) return;
    if (root.nodeType === 3) { node(root); return; }
    if (root.nodeType !== 1) return;
    if (skip(root)) return;
    elAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) node(n); else elAttrs(n); }
  }
  function node(n) {
    if (!n.nodeValue || !/[A-Za-zÄÖÜäöüß]/.test(n.nodeValue)) return;
    if (skip(n.parentElement)) return;
    const x = tr(n.nodeValue);
    if (x != null && x !== n.nodeValue) n.nodeValue = x;
  }
  function elAttrs(el) {
    if (el.closest && el.closest("script,style,[data-noi18n]")) return;
    ATTRS.forEach((a) => {
      const v = el.getAttribute && el.getAttribute(a);
      if (!v) return;
      const x = tr(v);
      if (x != null && x !== v) el.setAttribute(a, x);
    });
  }
  let obs = null;
  function start() {
    if (obs || !document.body) return;
    obs = new MutationObserver((ms) => {
      if (!active()) return;
      ms.forEach((m) => {
        if (m.type === "characterData") node(m.target);
        else if (m.type === "attributes") elAttrs(m.target);
        else m.addedNodes.forEach((x) => walk(x));
      });
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    walk(document.body);
  }
  function sync() {
    if (window.ML) { src = window.ML.src; tgt = window.ML.tgt; }
    ui = curUi();
    document.documentElement.lang = ui;
    if (document.body) walk(document.body);
  }
  const uiListeners = [];
  function setUi(l) {
    try { if (l) localStorage.setItem(UI_KEY, l); else localStorage.removeItem(UI_KEY); } catch (e) {}
    sync();
    uiListeners.forEach((fn) => { try { fn(ui); } catch (e) { console.error(e); } });
  }
  // Toasts & dynamische Texte: f(„Vorlage {x}“, {x: …})
  function f(tpl, vars) {
    let s = active() ? (lookup(tpl) || tpl) : tpl;
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
  }
  window.I18N = { t: (s) => (active() ? (tr(s) || s) : s), f, sync, start, setUi, onUi(fn) { uiListeners.push(fn); },
    get ui() { return ui; }, get uiChosen() { return !!storedUi(); }, get src() { return src; }, LANGS: UI_LANGS, dict: D };
  if (window.ML) { src = window.ML.src; tgt = window.ML.tgt; window.ML.onChange(() => { sync(); setTimeout(sync, 0); }); }
  ui = curUi(); document.documentElement.lang = ui;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
