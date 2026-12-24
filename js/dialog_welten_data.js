/* easy Talk v67 – Dialog-Welten: 9 neue Alltagsgespräche (Hotel, Restaurant, Markt, Apotheke, Weg fragen, Friseur, Post, Einladung & Smalltalk, Notfall)
   für alle 5 Zielsprachen (vi, th, es, de, en). Übersetzung je Ausgangssprache (qTr/aTr), Währung je Zielsprache
   (VN Dong, TH Baht, ES/DE Euro, EN Dollar). alts = angenommene Alternativen für die Stufe „Selbst bauen“. */
window.DIALOG_WELTEN = {
 "meta": [
  {
   "id": "hotel",
   "ico": "🏨",
   "title": "Hotel-Check-in",
   "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
   "role": "Rezeptionistin"
  },
  {
   "id": "restaurant",
   "ico": "🍜",
   "title": "Restaurant bestellen",
   "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
   "role": "Kellnerin"
  },
  {
   "id": "markt",
   "ico": "🥭",
   "title": "Markt – Feilschen",
   "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
   "role": "Verkäuferin"
  },
  {
   "id": "apotheke",
   "ico": "💊",
   "title": "Apotheke / Arzt",
   "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
   "role": "Apothekerin"
  },
  {
   "id": "weg",
   "ico": "🧭",
   "title": "Weg fragen",
   "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
   "role": "Passantin"
  },
  {
   "id": "friseur",
   "ico": "💇",
   "title": "Friseur",
   "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
   "role": "Friseurin"
  },
  {
   "id": "post",
   "ico": "📦",
   "title": "Post – Paket schicken",
   "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
   "role": "Postangestellte"
  },
  {
   "id": "einladung",
   "ico": "💌",
   "title": "Einladung & Smalltalk",
   "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
   "role": "Bekannte"
  },
  {
   "id": "notfall",
   "ico": "🆘",
   "title": "Notfall – Hilfe holen",
   "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
   "role": "Passantin / Helferin"
  }
 ],
 "byTgt": {
  "vi": [
   {
    "id": "hotel",
    "ico": "🏨",
    "title": "Hotel-Check-in",
    "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
    "role": "Rezeptionistin",
    "turns": [
     {
      "q": "Chào anh! Anh có đặt phòng không ạ?",
      "a": "Có, tôi có đặt phòng.",
      "qTr": {
       "th": "สวัสดีค่ะ คุณจองห้องไว้ไหมคะ",
       "es": "¡Hola! ¿Tiene una reserva?",
       "de": "Hallo! Haben Sie ein Zimmer reserviert?",
       "en": "Hello! Do you have a reservation?"
      },
      "aTr": {
       "th": "ครับ ผมจองห้องไว้ครับ",
       "es": "Sí, tengo una reserva.",
       "de": "Ja, ich habe ein Zimmer reserviert.",
       "en": "Yes, I have a reservation."
      },
      "wrong": [
       "Không, tôi muốn đặt phòng.",
       "Tôi chưa đặt phòng."
      ],
      "alts": [
       "Vâng, tôi có đặt phòng.",
       "Có, tôi đã đặt phòng."
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-hotel-t1-a.mp3"
     },
     {
      "q": "Anh cho em xem hộ chiếu được không ạ?",
      "a": "Đây là hộ chiếu của tôi.",
      "qTr": {
       "th": "ขอดูหนังสือเดินทางหน่อยได้ไหมคะ",
       "es": "¿Me deja ver su pasaporte?",
       "de": "Darf ich Ihren Reisepass ansehen?",
       "en": "May I see your passport?"
      },
      "aTr": {
       "th": "นี่คือหนังสือเดินทางของผมครับ",
       "es": "Aquí está mi pasaporte.",
       "de": "Hier ist mein Reisepass.",
       "en": "Here is my passport."
      },
      "wrong": [
       "Tôi không mang hộ chiếu.",
       "Đây là chìa khóa của tôi."
      ],
      "alts": [
       "Hộ chiếu của tôi đây."
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-hotel-t2-a.mp3"
     },
     {
      "q": "Anh ở lại mấy đêm ạ?",
      "a": "Tôi ở lại ba đêm.",
      "qTr": {
       "th": "คุณจะพักกี่คืนคะ",
       "es": "¿Cuántas noches se va a quedar?",
       "de": "Wie viele Nächte bleiben Sie?",
       "en": "How many nights will you stay?"
      },
      "aTr": {
       "th": "ผมพักสามคืนครับ",
       "es": "Me quedo tres noches.",
       "de": "Ich bleibe drei Nächte.",
       "en": "I will stay three nights."
      },
      "wrong": [
       "Tôi ở lại ba tuần.",
       "Tôi đến từ Đức."
      ],
      "alts": [
       "Tôi ở ba đêm.",
       "Ba đêm."
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-hotel-t3-a.mp3"
     },
     {
      "q": "Anh có cần ăn sáng không ạ?",
      "a": "Có, tôi cần ăn sáng.",
      "qTr": {
       "th": "คุณต้องการอาหารเช้าไหมคะ",
       "es": "¿Necesita desayuno?",
       "de": "Brauchen Sie Frühstück?",
       "en": "Do you need breakfast?"
      },
      "aTr": {
       "th": "ครับ ผมต้องการอาหารเช้าครับ",
       "es": "Sí, necesito desayuno.",
       "de": "Ja, ich brauche Frühstück.",
       "en": "Yes, I need breakfast."
      },
      "wrong": [
       "Không, tôi không cần ăn sáng.",
       "Tôi đã ăn sáng rồi."
      ],
      "alts": [
       "Vâng, tôi cần ăn sáng."
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-hotel-t4-a.mp3"
     },
     {
      "q": "Mật khẩu wifi ở trên thẻ phòng ạ.",
      "a": "Cảm ơn em. Phòng tôi ở tầng mấy?",
      "qTr": {
       "th": "รหัสไวไฟอยู่บนคีย์การ์ดค่ะ",
       "es": "La contraseña del wifi está en la tarjeta.",
       "de": "Das WLAN-Passwort ist auf der Zimmerkarte.",
       "en": "The wifi password is on the room card."
      },
      "aTr": {
       "th": "ขอบคุณครับ ห้องผมอยู่ชั้นไหนครับ",
       "es": "Gracias. ¿En qué piso está mi habitación?",
       "de": "Danke. In welchem Stock ist mein Zimmer?",
       "en": "Thank you. Which floor is my room on?"
      },
      "wrong": [
       "Cảm ơn em. Biển ở hướng nào?",
       "Cảm ơn em. Nhà hàng ở tầng mấy?"
      ],
      "alts": [
       "Cảm ơn em! Phòng của tôi ở tầng mấy?"
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-hotel-t5-a.mp3"
     },
     {
      "q": "Phòng anh ở tầng bốn ạ. Đây là thẻ phòng.",
      "a": "Cảm ơn em, tạm biệt!",
      "qTr": {
       "th": "ห้องคุณอยู่ชั้นสี่ค่ะ นี่คีย์การ์ดค่ะ",
       "es": "Su habitación está en el cuarto piso. Aquí tiene la tarjeta.",
       "de": "Ihr Zimmer ist im vierten Stock. Hier ist die Zimmerkarte.",
       "en": "Your room is on the fourth floor. Here is the room card."
      },
      "aTr": {
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Tôi muốn đổi phòng.",
       "Phòng tôi ở tầng mấy?"
      ],
      "alts": [
       "Cảm ơn em!"
      ],
      "qAud": "audio/dlg/vi/dlg-hotel-t6-q.mp3",
      "aAud": "audio/dlg/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "restaurant",
    "ico": "🍜",
    "title": "Restaurant bestellen",
    "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
    "role": "Kellnerin",
    "turns": [
     {
      "q": "Chào anh! Anh đi mấy người ạ?",
      "a": "Chúng tôi đi hai người.",
      "qTr": {
       "th": "สวัสดีค่ะ มากี่ท่านคะ",
       "es": "¡Hola! ¿Cuántas personas son?",
       "de": "Hallo! Wie viele Personen sind Sie?",
       "en": "Hello! How many people are you?"
      },
      "aTr": {
       "th": "เรามาสองคนครับ",
       "es": "Somos dos personas.",
       "de": "Wir sind zwei Personen.",
       "en": "We are two people."
      },
      "wrong": [
       "Chúng tôi đi năm người.",
       "Cho tôi xem thực đơn."
      ],
      "alts": [
       "Hai người.",
       "Chúng tôi có hai người."
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t1-a.mp3"
     },
     {
      "q": "Anh ngồi bàn này nhé. Đây là thực đơn.",
      "a": "Cho tôi một bát phở bò.",
      "qTr": {
       "th": "นั่งโต๊ะนี้ได้เลยค่ะ นี่เมนูค่ะ",
       "es": "Siéntense en esta mesa. Aquí está la carta.",
       "de": "Setzen Sie sich an diesen Tisch. Hier ist die Speisekarte.",
       "en": "Sit at this table. Here is the menu."
      },
      "aTr": {
       "th": "ขอเฝอเนื้อหนึ่งชามครับ",
       "es": "Deme un tazón de phở con ternera.",
       "de": "Geben Sie mir eine Schale Rinder-Phở.",
       "en": "Give me a bowl of beef phở."
      },
      "wrong": [
       "Cho tôi một đĩa cơm gà.",
       "Cho tôi một bát phở gà."
      ],
      "alts": [
       "Cho tôi một bát phở bò nhé."
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t2-a.mp3"
     },
     {
      "q": "Anh có ăn được cay không ạ?",
      "a": "Không, tôi không ăn được cay.",
      "qTr": {
       "th": "ทานเผ็ดได้ไหมคะ",
       "es": "¿Puede comer picante?",
       "de": "Können Sie scharf essen?",
       "en": "Can you eat spicy food?"
      },
      "aTr": {
       "th": "ไม่ครับ ผมทานเผ็ดไม่ได้ครับ",
       "es": "No, no puedo comer picante.",
       "de": "Nein, ich kann nicht scharf essen.",
       "en": "No, I can't eat spicy food."
      },
      "wrong": [
       "Có, tôi ăn cay rất giỏi.",
       "Tôi muốn gọi món tráng miệng."
      ],
      "alts": [
       "Không, tôi không ăn cay."
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t3-a.mp3"
     },
     {
      "q": "Anh uống gì ạ?",
      "a": "Cho tôi một chai nước lọc.",
      "qTr": {
       "th": "รับเครื่องดื่มอะไรดีคะ",
       "es": "¿Qué quiere beber?",
       "de": "Was trinken Sie?",
       "en": "What would you like to drink?"
      },
      "aTr": {
       "th": "ขอน้ำเปล่าหนึ่งขวดครับ",
       "es": "Deme una botella de agua.",
       "de": "Geben Sie mir eine Flasche Wasser.",
       "en": "Give me a bottle of water."
      },
      "wrong": [
       "Cho tôi hai chai bia.",
       "Tôi không đói."
      ],
      "alts": [
       "Cho tôi một chai nước suối.",
       "Cho tôi một chai nước lọc nhé."
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t4-a.mp3"
     },
     {
      "q": "Phở bò của anh đây ạ. Chúc anh ngon miệng!",
      "a": "Cảm ơn em! Cho tôi tính tiền.",
      "qTr": {
       "th": "เฝอเนื้อของคุณค่ะ ทานให้อร่อยนะคะ",
       "es": "Aquí tiene su phở con ternera. ¡Buen provecho!",
       "de": "Hier ist Ihr Rinder-Phở. Guten Appetit!",
       "en": "Here is your beef phở. Enjoy your meal!"
      },
      "aTr": {
       "th": "ขอบคุณครับ เก็บเงินด้วยครับ",
       "es": "¡Gracias! La cuenta, por favor.",
       "de": "Danke! Rechnen Sie für mich ab.",
       "en": "Thank you! The bill, please."
      },
      "wrong": [
       "Cảm ơn em! Cho tôi xem thực đơn.",
       "Món này mặn quá."
      ],
      "alts": [
       "Cảm ơn em! Tính tiền giúp tôi."
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t5-a.mp3"
     },
     {
      "q": "Của anh hết chín mươi nghìn đồng ạ.",
      "a": "Tôi trả bằng thẻ được không?",
      "qTr": {
       "th": "ทั้งหมดเก้าหมื่นดองค่ะ",
       "es": "Son noventa mil dongs.",
       "de": "Das macht neunzigtausend Dong.",
       "en": "That's ninety thousand dong."
      },
      "aTr": {
       "th": "จ่ายด้วยบัตรได้ไหมครับ",
       "es": "¿Puedo pagar con tarjeta?",
       "de": "Kann ich mit Karte zahlen?",
       "en": "Can I pay by card?"
      },
      "wrong": [
       "Tôi trả bằng tiền mặt.",
       "Món này ngon quá, cảm ơn em!"
      ],
      "alts": [
       "Cho tôi trả bằng thẻ được không?",
       "Tôi thanh toán bằng thẻ được không?"
      ],
      "qAud": "audio/dlg/vi/dlg-restaurant-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-restaurant-t6-a.mp3"
     }
    ]
   },
   {
    "id": "markt",
    "ico": "🥭",
    "title": "Markt – Feilschen",
    "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
    "role": "Verkäuferin",
    "turns": [
     {
      "q": "Em ơi, em mua gì?",
      "a": "Xoài này bao nhiêu tiền một cân?",
      "qTr": {
       "th": "น้องคะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was kaufen Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el kilo de estos mangos?",
       "de": "Wie viel kostet ein Kilo von diesen Mangos?",
       "en": "How much is a kilo of these mangoes?"
      },
      "wrong": [
       "Xoài này bao nhiêu tiền một hộp?",
       "Chị có xoài không?"
      ],
      "alts": [
       "Xoài này một cân bao nhiêu tiền?",
       "Xoài này giá bao nhiêu một cân?"
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t1-a.mp3"
     },
     {
      "q": "Năm mươi nghìn một cân.",
      "a": "Đắt quá! Bớt cho em được không?",
      "qTr": {
       "th": "กิโลละห้าหมื่นดองค่ะ",
       "es": "Cincuenta mil dongs el kilo.",
       "de": "Fünfzigtausend Dong das Kilo.",
       "en": "Fifty thousand dong a kilo."
      },
      "aTr": {
       "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
       "es": "¡Es muy caro! ¿Me hace un descuento?",
       "de": "Das ist sehr teuer! Machen Sie mir einen Rabatt?",
       "en": "That's very expensive! Can you give me a discount?"
      },
      "wrong": [
       "Rẻ quá! Tôi mua mười cân.",
       "Được rồi, tôi lấy một cân."
      ],
      "alts": [
       "Đắt quá! Bớt được không chị?",
       "Đắt quá, bớt cho em đi chị."
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t2-a.mp3"
     },
     {
      "q": "Thế em trả bao nhiêu?",
      "a": "Bốn mươi nghìn được không chị?",
      "qTr": {
       "th": "แล้วจะให้เท่าไหร่คะ",
       "es": "¿Y cuánto me ofrece?",
       "de": "Und wie viel zahlen Sie?",
       "en": "And how much will you offer?"
      },
      "aTr": {
       "th": "สี่หมื่นดองได้ไหมครับ",
       "es": "¿Me lo deja en cuarenta mil dongs?",
       "de": "Geht es für vierzigtausend Dong?",
       "en": "Can you do forty thousand dong?"
      },
      "wrong": [
       "Một trăm nghìn được không chị?",
       "Tôi không có tiền lẻ."
      ],
      "alts": [
       "Bốn mươi nghìn nhé chị?",
       "Bốn mươi nghìn được không?"
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t3-a.mp3"
     },
     {
      "q": "Thôi được, bốn mươi nghìn một cân. Em lấy mấy cân?",
      "a": "Cho em hai cân.",
      "qTr": {
       "th": "ก็ได้ค่ะ สี่หมื่นดองต่อกิโลค่ะ รับกี่กิโลคะ",
       "es": "Está bien, cuarenta mil dongs el kilo. ¿Cuántos kilos quiere?",
       "de": "Na gut, vierzigtausend Dong das Kilo. Wie viele Kilo möchten Sie?",
       "en": "All right, forty thousand dong a kilo. How many kilos would you like?"
      },
      "aTr": {
       "th": "ขอสองกิโลครับ",
       "es": "Deme dos kilos.",
       "de": "Geben Sie mir zwei Kilo.",
       "en": "Give me two kilos."
      },
      "wrong": [
       "Cho em hai quả.",
       "Em chỉ xem thôi."
      ],
      "alts": [
       "Cho em hai ký.",
       "Em lấy hai cân."
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t4-a.mp3"
     },
     {
      "q": "Của em đây. Tất cả tám mươi nghìn.",
      "a": "Chị cho em xin một cái túi được không?",
      "qTr": {
       "th": "นี่ค่ะ ทั้งหมดแปดหมื่นดองค่ะ",
       "es": "Aquí tiene. Son ochenta mil dongs en total.",
       "de": "Hier, für Sie. Zusammen sind es achtzigtausend Dong.",
       "en": "Here you are. That's eighty thousand dong altogether."
      },
      "aTr": {
       "th": "ขอถุงหนึ่งใบได้ไหมครับ",
       "es": "¿Me da una bolsa?",
       "de": "Können Sie mir eine Tüte geben?",
       "en": "Can I have a bag?"
      },
      "wrong": [
       "Chị cho em xin một cái thìa được không?",
       "Tôi không cần túi đâu."
      ],
      "alts": [
       "Cho em xin một cái túi nhé.",
       "Chị cho em một cái túi được không?"
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t5-a.mp3"
     },
     {
      "q": "Được, túi đây. Cảm ơn em nhé!",
      "a": "Cảm ơn chị, hẹn gặp lại!",
      "qTr": {
       "th": "ได้ค่ะ นี่ถุงค่ะ ขอบคุณค่ะ",
       "es": "Claro, aquí tiene la bolsa. ¡Gracias!",
       "de": "Natürlich, hier ist die Tüte. Danke!",
       "en": "Sure, here is the bag. Thank you!"
      },
      "aTr": {
       "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
       "es": "¡Gracias, hasta la próxima!",
       "de": "Danke, bis zum nächsten Mal!",
       "en": "Thank you, see you next time!"
      },
      "wrong": [
       "Cảm ơn chị, xoài ngon quá!",
       "Xoài này chua quá."
      ],
      "alts": [
       "Cảm ơn chị! Hẹn gặp lại chị!"
      ],
      "qAud": "audio/dlg/vi/dlg-markt-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-markt-t6-a.mp3"
     }
    ]
   },
   {
    "id": "apotheke",
    "ico": "💊",
    "title": "Apotheke / Arzt",
    "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
    "role": "Apothekerin",
    "turns": [
     {
      "q": "Chào anh! Anh cần gì ạ?",
      "a": "Tôi bị đau đầu và sốt.",
      "qTr": {
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "th": "ผมปวดหัวและมีไข้ครับ",
       "es": "Me duele la cabeza y tengo fiebre.",
       "de": "Ich habe Kopfschmerzen und Fieber.",
       "en": "I have a headache and a fever."
      },
      "wrong": [
       "Tôi bị đau bụng và ho.",
       "Tôi bị đau răng."
      ],
      "alts": [
       "Tôi đau đầu và bị sốt."
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t1-a.mp3"
     },
     {
      "q": "Anh bị như thế từ bao giờ?",
      "a": "Từ hôm qua.",
      "qTr": {
       "th": "เป็นแบบนี้ตั้งแต่เมื่อไหร่คะ",
       "es": "¿Desde cuándo está así?",
       "de": "Seit wann geht es Ihnen so?",
       "en": "Since when have you been like this?"
      },
      "aTr": {
       "th": "ตั้งแต่เมื่อวานครับ",
       "es": "Desde ayer.",
       "de": "Seit gestern.",
       "en": "Since yesterday."
      },
      "wrong": [
       "Từ tháng trước.",
       "Từ sáng nay."
      ],
      "alts": [
       "Từ hôm qua ạ.",
       "Tôi bị từ hôm qua."
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t2-a.mp3"
     },
     {
      "q": "Anh có bị dị ứng thuốc không?",
      "a": "Không, tôi không bị dị ứng thuốc.",
      "qTr": {
       "th": "คุณแพ้ยาไหมคะ",
       "es": "¿Es alérgico a algún medicamento?",
       "de": "Sind Sie gegen ein Medikament allergisch?",
       "en": "Are you allergic to any medicine?"
      },
      "aTr": {
       "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
       "es": "No, no soy alérgico a ningún medicamento.",
       "de": "Nein, ich bin gegen kein Medikament allergisch.",
       "en": "No, I am not allergic to any medicine."
      },
      "wrong": [
       "Có, tôi bị dị ứng thuốc kháng sinh.",
       "Tôi không biết."
      ],
      "alts": [
       "Không, tôi không dị ứng thuốc."
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t3-a.mp3"
     },
     {
      "q": "Anh uống thuốc này nhé. Mỗi lần một viên.",
      "a": "Tôi uống mấy lần một ngày?",
      "qTr": {
       "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ดค่ะ",
       "es": "Tome este medicamento. Una pastilla cada vez.",
       "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette.",
       "en": "Take this medicine. One tablet each time."
      },
      "aTr": {
       "th": "ผมต้องทานวันละกี่ครั้งครับ",
       "es": "¿Cuántas veces al día lo tomo?",
       "de": "Wie oft am Tag nehme ich es?",
       "en": "How many times a day do I take it?"
      },
      "wrong": [
       "Tôi uống mấy viên một lần?",
       "Thuốc này có đắng không?"
      ],
      "alts": [
       "Một ngày tôi uống mấy lần?",
       "Tôi uống thuốc này mấy lần một ngày?"
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t4-a.mp3"
     },
     {
      "q": "Mỗi ngày hai lần, sau khi ăn.",
      "a": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
      "qTr": {
       "th": "วันละสองครั้ง หลังอาหารค่ะ",
       "es": "Dos veces al día, después de comer.",
       "de": "Zweimal am Tag, nach dem Essen.",
       "en": "Twice a day, after eating."
      },
      "aTr": {
       "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
       "es": "Entendido. ¿Cuánto cuesta este medicamento?",
       "de": "Verstanden. Wie viel kostet dieses Medikament?",
       "en": "Understood. How much is this medicine?"
      },
      "wrong": [
       "Tôi hiểu rồi. Bác sĩ ở đâu?",
       "Tôi chưa hiểu. Nói lại được không?"
      ],
      "alts": [
       "Tôi hiểu rồi. Thuốc này giá bao nhiêu?"
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t5-a.mp3"
     },
     {
      "q": "Sáu mươi nghìn đồng ạ.",
      "a": "Đây là tiền. Cảm ơn chị!",
      "qTr": {
       "th": "หกหมื่นดองค่ะ",
       "es": "Son sesenta mil dongs.",
       "de": "Das macht sechzigtausend Dong.",
       "en": "That's sixty thousand dong."
      },
      "aTr": {
       "th": "นี่เงินครับ ขอบคุณครับ",
       "es": "Aquí tiene el dinero. ¡Gracias!",
       "de": "Hier ist das Geld. Danke!",
       "en": "Here is the money. Thank you!"
      },
      "wrong": [
       "Tôi không có tiền mặt.",
       "Tôi muốn gặp bác sĩ."
      ],
      "alts": [
       "Tiền đây ạ. Cảm ơn chị!"
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-apotheke-t6-a.mp3"
     }
    ]
   },
   {
    "id": "weg",
    "ico": "🧭",
    "title": "Weg fragen",
    "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
    "role": "Passantin",
    "turns": [
     {
      "q": "Em cần giúp gì không?",
      "a": "Chị ơi, nhà ga ở đâu ạ?",
      "qTr": {
       "th": "ต้องการความช่วยเหลือไหมคะ",
       "es": "¿Necesita ayuda?",
       "de": "Brauchen Sie Hilfe?",
       "en": "Do you need help?"
      },
      "aTr": {
       "th": "ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ",
       "es": "Disculpe, ¿dónde está la estación de tren?",
       "de": "Entschuldigung, wo ist der Bahnhof?",
       "en": "Excuse me, where is the train station?"
      },
      "wrong": [
       "Chị ơi, bến xe ở đâu ạ?",
       "Chị ơi, mấy giờ rồi ạ?"
      ],
      "alts": [
       "Xin lỗi chị, nhà ga ở đâu?",
       "Chị ơi, cho em hỏi nhà ga ở đâu?"
      ],
      "qAud": "audio/dlg/vi/dlg-weg-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-weg-t1-a.mp3"
     },
     {
      "q": "Em đi thẳng, rồi rẽ trái ở ngã tư.",
      "a": "Đi thẳng, rồi rẽ trái ở ngã tư, đúng không chị?",
      "qTr": {
       "th": "เดินตรงไป แล้วเลี้ยวซ้ายที่สี่แยกค่ะ",
       "es": "Siga recto y luego gire a la izquierda en el cruce.",
       "de": "Gehen Sie geradeaus, dann biegen Sie an der Kreuzung links ab.",
       "en": "Go straight, then turn left at the intersection."
      },
      "aTr": {
       "th": "ตรงไป แล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ",
       "es": "¿Recto y luego a la izquierda en el cruce, verdad?",
       "de": "Geradeaus, dann an der Kreuzung links ab, richtig?",
       "en": "Straight, then left at the intersection, right?"
      },
      "wrong": [
       "Đi thẳng, rồi rẽ phải ở ngã tư, đúng không chị?",
       "Đi thẳng đến nhà ga, đúng không chị?"
      ],
      "alts": [
       "Đi thẳng rồi rẽ trái ở ngã tư phải không chị?"
      ],
      "qAud": "audio/dlg/vi/dlg-weg-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-weg-t2-a.mp3"
     },
     {
      "q": "Đúng rồi.",
      "a": "Từ đây đến nhà ga có xa không chị?",
      "qTr": {
       "th": "ใช่ค่ะ",
       "es": "Sí, así es.",
       "de": "Ja, genau so.",
       "en": "Yes, that's right."
      },
      "aTr": {
       "th": "จากที่นี่ไปสถานีรถไฟไกลไหมครับ",
       "es": "¿Está lejos la estación de tren desde aquí?",
       "de": "Ist der Bahnhof von hier weit?",
       "en": "Is the train station far from here?"
      },
      "wrong": [
       "Từ đây đến sân bay có xa không chị?",
       "Tàu chạy lúc mấy giờ chị?"
      ],
      "alts": [
       "Nhà ga có xa đây không chị?"
      ],
      "qAud": "audio/dlg/vi/dlg-weg-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-weg-t3-a.mp3"
     },
     {
      "q": "Không xa, đi bộ khoảng mười phút.",
      "a": "Em đi bộ được. Cảm ơn chị!",
      "qTr": {
       "th": "ไม่ไกลค่ะ เดินประมาณสิบนาทีค่ะ",
       "es": "No está lejos, unos diez minutos a pie.",
       "de": "Nicht weit, zu Fuß etwa zehn Minuten.",
       "en": "Not far, about ten minutes on foot."
      },
      "aTr": {
       "th": "ผมเดินไปได้ครับ ขอบคุณครับ",
       "es": "Puedo ir a pie. ¡Gracias!",
       "de": "Ich kann zu Fuß gehen. Danke!",
       "en": "I can walk. Thank you!"
      },
      "wrong": [
       "Em đi taxi được. Cảm ơn chị!",
       "Xa quá, em đi taxi. Cảm ơn chị!"
      ],
      "alts": [
       "Em đi bộ được rồi. Cảm ơn chị!"
      ],
      "qAud": "audio/dlg/vi/dlg-weg-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-weg-t4-a.mp3"
     },
     {
      "q": "Không có gì, chúc em đi vui vẻ!",
      "a": "Cảm ơn chị, tạm biệt!",
      "qTr": {
       "th": "ไม่เป็นไรค่ะ ขอให้เดินทางสนุกนะคะ",
       "es": "De nada, ¡buen viaje!",
       "de": "Keine Ursache, gute Reise!",
       "en": "You're welcome, have a good trip!"
      },
      "aTr": {
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Xin lỗi chị, em không hiểu.",
       "Nhà ga đóng cửa rồi."
      ],
      "alts": [
       "Cảm ơn chị nhiều, tạm biệt!"
      ],
      "qAud": "audio/dlg/vi/dlg-weg-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-weg-t5-a.mp3"
     }
    ]
   },
   {
    "id": "friseur",
    "ico": "💇",
    "title": "Friseur",
    "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
    "role": "Friseurin",
    "turns": [
     {
      "q": "Chào anh! Anh cần gì ạ?",
      "a": "Tôi muốn cắt tóc.",
      "qTr": {
       "th": "สวัสดีค่ะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was möchten Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "th": "ผมต้องการตัดผมครับ",
       "es": "Quiero cortarme el pelo.",
       "de": "Ich möchte mir die Haare schneiden lassen.",
       "en": "I want to get a haircut."
      },
      "wrong": [
       "Tôi muốn nhuộm tóc.",
       "Tôi muốn gội đầu."
      ],
      "alts": [
       "Cho tôi cắt tóc.",
       "Tôi muốn cắt tóc ạ."
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t1-a.mp3"
     },
     {
      "q": "Anh có đặt lịch trước không ạ?",
      "a": "Không, tôi không đặt lịch trước.",
      "qTr": {
       "th": "คุณจองคิวไว้ไหมคะ",
       "es": "¿Tiene cita previa?",
       "de": "Haben Sie einen Termin?",
       "en": "Do you have an appointment?"
      },
      "aTr": {
       "th": "ไม่ครับ ผมไม่ได้จองคิวไว้ครับ",
       "es": "No, no tengo cita previa.",
       "de": "Nein, ich habe keinen Termin.",
       "en": "No, I don't have an appointment."
      },
      "wrong": [
       "Có, tôi đặt lịch lúc ba giờ.",
       "Tôi đợi lâu lắm rồi."
      ],
      "alts": [
       "Không, tôi chưa đặt lịch."
      ],
      "qAud": "audio/dlg/vi/dlg-friseur-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t2-a.mp3"
     },
     {
      "q": "Anh muốn cắt ngắn hay để dài?",
      "a": "Tôi muốn cắt ngắn một chút.",
      "qTr": {
       "th": "ต้องการตัดสั้นหรือไว้ยาวคะ",
       "es": "¿Lo quiere corto o largo?",
       "de": "Möchten Sie es kurz oder lang?",
       "en": "Would you like it short or long?"
      },
      "aTr": {
       "th": "ผมต้องการตัดสั้นนิดหน่อยครับ",
       "es": "Lo quiero un poco más corto.",
       "de": "Ich möchte es etwas kürzer.",
       "en": "I want it a little shorter."
      },
      "wrong": [
       "Tôi muốn để dài một chút.",
       "Tôi muốn cắt như bây giờ."
      ],
      "alts": [
       "Cắt ngắn một chút giúp tôi."
      ],
      "qAud": "audio/dlg/vi/dlg-friseur-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t3-a.mp3"
     },
     {
      "q": "Anh có muốn gội đầu không ạ?",
      "a": "Có, cho tôi gội đầu.",
      "qTr": {
       "th": "สระผมด้วยไหมคะ",
       "es": "¿Quiere lavarse el pelo también?",
       "de": "Möchten Sie auch die Haare waschen?",
       "en": "Would you like your hair washed too?"
      },
      "aTr": {
       "th": "ครับ สระผมด้วยครับ",
       "es": "Sí, láveme el pelo también.",
       "de": "Ja, waschen Sie mir auch die Haare.",
       "en": "Yes, wash my hair too."
      },
      "wrong": [
       "Không, chỉ cắt thôi.",
       "Có, nhưng cắt trước nhé."
      ],
      "alts": [
       "Có, gội đầu giúp tôi."
      ],
      "qAud": "audio/dlg/vi/dlg-friseur-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t4-a.mp3"
     },
     {
      "q": "Xong rồi ạ. Anh thấy được không?",
      "a": "Đẹp lắm! Bao nhiêu tiền ạ?",
      "qTr": {
       "th": "เสร็จแล้วค่ะ ถูกใจไหมคะ",
       "es": "Ya está. ¿Le gusta?",
       "de": "Fertig. Gefällt es Ihnen?",
       "en": "All done. Do you like it?"
      },
      "aTr": {
       "th": "สวยมากครับ เท่าไหร่ครับ",
       "es": "¡Muy bien! ¿Cuánto es?",
       "de": "Sehr schön! Wie viel macht es?",
       "en": "Very nice! How much is it?"
      },
      "wrong": [
       "Đẹp lắm! Hẹn gặp lại!",
       "Tôi muốn cắt lại."
      ],
      "alts": [
       "Đẹp lắm! Hết bao nhiêu tiền ạ?"
      ],
      "qAud": "audio/dlg/vi/dlg-friseur-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t5-a.mp3"
     },
     {
      "q": "Của anh hết một trăm nghìn đồng ạ.",
      "a": "Đây là tiền. Tóc đẹp quá, cảm ơn em!",
      "qTr": {
       "th": "ทั้งหมดหนึ่งแสนดองค่ะ",
       "es": "Son cien mil dongs.",
       "de": "Das macht hunderttausend Dong.",
       "en": "That's one hundred thousand dong."
      },
      "aTr": {
       "th": "นี่เงินครับ ผมสวยมาก ขอบคุณครับ",
       "es": "Aquí tiene. ¡El pelo quedó muy bien, gracias!",
       "de": "Hier ist das Geld. Die Haare sind sehr schön, danke!",
       "en": "Here is the money. The hair looks great, thank you!"
      },
      "wrong": [
       "Đây là tiền. Tôi muốn đổi kiểu tóc.",
       "Tôi trả bằng thẻ được không?"
      ],
      "alts": [
       "Tiền đây. Tóc đẹp quá, cảm ơn em!"
      ],
      "qAud": "audio/dlg/vi/dlg-friseur-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-friseur-t6-a.mp3"
     }
    ]
   },
   {
    "id": "post",
    "ico": "📦",
    "title": "Post – Paket schicken",
    "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
    "role": "Postangestellte",
    "turns": [
     {
      "q": "Chào anh! Anh cần gì ạ?",
      "a": "Tôi muốn gửi cái này về Đức.",
      "qTr": {
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "th": "ผมต้องการส่งสิ่งนี้ไปเยอรมนีครับ",
       "es": "Quiero enviar esto a Alemania.",
       "de": "Ich möchte das nach Deutschland schicken.",
       "en": "I want to send this to Germany."
      },
      "wrong": [
       "Tôi muốn gửi cái này về Mỹ.",
       "Tôi muốn mua tem."
      ],
      "alts": [
       "Tôi muốn gửi cái này sang Đức."
      ],
      "qAud": "audio/dlg/vi/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t1-a.mp3"
     },
     {
      "q": "Anh muốn gửi thường hay gửi nhanh?",
      "a": "Tôi muốn gửi thường.",
      "qTr": {
       "th": "จะส่งแบบธรรมดาหรือแบบด่วนคะ",
       "es": "¿Lo quiere enviar normal o urgente?",
       "de": "Möchten Sie es normal oder schnell schicken?",
       "en": "Do you want to send it regular or express?"
      },
      "aTr": {
       "th": "ผมต้องการส่งแบบธรรมดาครับ",
       "es": "Quiero enviarlo normal.",
       "de": "Ich möchte es normal schicken.",
       "en": "I want to send it regular."
      },
      "wrong": [
       "Tôi muốn gửi nhanh.",
       "Tôi chưa đóng gói."
      ],
      "alts": [
       "Gửi thường ạ.",
       "Cho tôi gửi thường."
      ],
      "qAud": "audio/dlg/vi/dlg-post-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t2-a.mp3"
     },
     {
      "q": "Gửi thường thì rẻ hơn.",
      "a": "Phí gửi bao nhiêu tiền?",
      "qTr": {
       "th": "ส่งแบบธรรมดาถูกกว่าค่ะ",
       "es": "El envío normal es más barato.",
       "de": "Normal schicken ist billiger.",
       "en": "Sending it regular is cheaper."
      },
      "aTr": {
       "th": "ค่าส่งเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el envío?",
       "de": "Wie viel kostet der Versand?",
       "en": "How much is the shipping?"
      },
      "wrong": [
       "Gửi nhanh bao nhiêu tiền?",
       "Bưu điện mở cửa lúc mấy giờ?"
      ],
      "alts": [
       "Phí gửi là bao nhiêu?",
       "Gửi mất bao nhiêu tiền?"
      ],
      "qAud": "audio/dlg/vi/dlg-post-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t3-a.mp3"
     },
     {
      "q": "Năm trăm nghìn đồng ạ.",
      "a": "Gửi mất bao lâu?",
      "qTr": {
       "th": "ห้าแสนดองค่ะ",
       "es": "Son quinientos mil dongs.",
       "de": "Das macht fünfhunderttausend Dong.",
       "en": "That's five hundred thousand dong."
      },
      "aTr": {
       "th": "ใช้เวลานานเท่าไหร่ครับ",
       "es": "¿Cuánto tiempo tarda?",
       "de": "Wie lange dauert es?",
       "en": "How long does it take?"
      },
      "wrong": [
       "Gửi mất bao nhiêu tiền?",
       "Tôi cần một cái hộp."
      ],
      "alts": [
       "Mất bao lâu ạ?",
       "Bao lâu thì đến nơi?"
      ],
      "qAud": "audio/dlg/vi/dlg-post-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t4-a.mp3"
     },
     {
      "q": "Khoảng hai tuần. Anh viết địa chỉ vào đây nhé.",
      "a": "Vâng, tôi viết ngay.",
      "qTr": {
       "th": "ประมาณสองสัปดาห์ค่ะ เขียนที่อยู่ตรงนี้นะคะ",
       "es": "Unas dos semanas. Escriba la dirección aquí.",
       "de": "Etwa zwei Wochen. Schreiben Sie die Adresse hierhin.",
       "en": "About two weeks. Write the address here."
      },
      "aTr": {
       "th": "ครับ ผมจะเขียนเดี๋ยวนี้ครับ",
       "es": "Sí, la escribo ahora mismo.",
       "de": "Ja, ich schreibe sie sofort.",
       "en": "Yes, I'll write it right now."
      },
      "wrong": [
       "Vâng, tôi ký ngay.",
       "Tôi không có địa chỉ."
      ],
      "alts": [
       "Dạ, tôi viết ngay."
      ],
      "qAud": "audio/dlg/vi/dlg-post-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t5-a.mp3"
     },
     {
      "q": "Xong rồi ạ. Anh trả tiền mặt hay thẻ?",
      "a": "Tôi trả tiền mặt.",
      "qTr": {
       "th": "เรียบร้อยค่ะ จ่ายเงินสดหรือบัตรคะ",
       "es": "Listo. ¿Paga en efectivo o con tarjeta?",
       "de": "Fertig. Zahlen Sie bar oder mit Karte?",
       "en": "All done. Will you pay cash or by card?"
      },
      "aTr": {
       "th": "ผมจ่ายเงินสดครับ",
       "es": "Pago en efectivo.",
       "de": "Ich zahle bar.",
       "en": "I'll pay cash."
      },
      "wrong": [
       "Tôi trả bằng thẻ.",
       "Tôi cần gửi thêm thư."
      ],
      "alts": [
       "Tôi trả bằng tiền mặt."
      ],
      "qAud": "audio/dlg/vi/dlg-post-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-post-t6-a.mp3"
     }
    ]
   },
   {
    "id": "einladung",
    "ico": "💌",
    "title": "Einladung & Smalltalk",
    "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
    "role": "Bekannte",
    "turns": [
     {
      "q": "Cuối tuần này bạn có rảnh không?",
      "a": "Có, mình rảnh.",
      "qTr": {
       "th": "สุดสัปดาห์นี้คุณว่างไหมคะ",
       "es": "¿Estás libre este fin de semana?",
       "de": "Hast du dieses Wochenende Zeit?",
       "en": "Are you free this weekend?"
      },
      "aTr": {
       "th": "ครับ ผมว่างครับ",
       "es": "Sí, estoy libre.",
       "de": "Ja, ich habe Zeit.",
       "en": "Yes, I'm free."
      },
      "wrong": [
       "Không, mình bận.",
       "Mình không biết."
      ],
      "alts": [
       "Có, cuối tuần này mình rảnh."
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t1-a.mp3"
     },
     {
      "q": "Mình đi uống cà phê nhé?",
      "a": "Được, ý kiến hay!",
      "qTr": {
       "th": "ไปดื่มกาแฟกันไหมคะ",
       "es": "¿Tomamos un café?",
       "de": "Trinken wir einen Kaffee?",
       "en": "Shall we have a coffee?"
      },
      "aTr": {
       "th": "ได้ครับ ความคิดดีครับ",
       "es": "¡Vale, buena idea!",
       "de": "Gerne, gute Idee!",
       "en": "Sure, good idea!"
      },
      "wrong": [
       "Không, mình không thích cà phê.",
       "Mình phải đi làm."
      ],
      "alts": [
       "Được thôi, ý kiến hay!"
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t2-a.mp3"
     },
     {
      "q": "Bảy giờ tối thứ Bảy được không?",
      "a": "Được, bảy giờ tối thứ Bảy.",
      "qTr": {
       "th": "วันเสาร์หนึ่งทุ่มได้ไหมคะ",
       "es": "¿El sábado a las siete de la tarde?",
       "de": "Samstag um sieben Uhr abends?",
       "en": "Saturday at seven in the evening?"
      },
      "aTr": {
       "th": "ได้ครับ วันเสาร์หนึ่งทุ่มครับ",
       "es": "Vale, el sábado a las siete de la tarde.",
       "de": "Gerne, Samstag um sieben Uhr abends.",
       "en": "Sure, Saturday at seven in the evening."
      },
      "wrong": [
       "Được, tám giờ tối thứ Sáu.",
       "Thứ Bảy mình đi Hà Nội."
      ],
      "alts": [
       "Được, thứ Bảy lúc bảy giờ tối."
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t3-a.mp3"
     },
     {
      "q": "Mình gặp nhau ở đâu?",
      "a": "Mình gặp nhau ở quán cà phê gần hồ nhé.",
      "qTr": {
       "th": "เจอกันที่ไหนดีคะ",
       "es": "¿Dónde quedamos?",
       "de": "Wo treffen wir uns?",
       "en": "Where shall we meet?"
      },
      "aTr": {
       "th": "เจอกันที่ร้านกาแฟใกล้ทะเลสาบนะครับ",
       "es": "Quedamos en la cafetería cerca del lago.",
       "de": "Wir treffen uns im Café in der Nähe des Sees.",
       "en": "Let's meet at the café near the lake."
      },
      "wrong": [
       "Mình gặp nhau ở quán cà phê gần chợ nhé.",
       "Mình chưa uống cà phê."
      ],
      "alts": [
       "Gặp nhau ở quán cà phê gần hồ nhé."
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t4-a.mp3"
     },
     {
      "q": "Bạn đến Việt Nam bao lâu rồi?",
      "a": "Mình đến Việt Nam được hai tháng rồi.",
      "qTr": {
       "th": "คุณมาเวียดนามนานแค่ไหนแล้วคะ",
       "es": "¿Cuánto tiempo llevas en Vietnam?",
       "de": "Wie lange bist du schon in Vietnam?",
       "en": "How long have you been in Vietnam?"
      },
      "aTr": {
       "th": "ผมมาเวียดนามได้สองเดือนแล้วครับ",
       "es": "Llevo dos meses en Vietnam.",
       "de": "Ich bin seit zwei Monaten in Vietnam.",
       "en": "I have been in Vietnam for two months."
      },
      "wrong": [
       "Mình đến Việt Nam được hai năm rồi.",
       "Mình thích món ăn Việt Nam."
      ],
      "alts": [
       "Mình ở Việt Nam được hai tháng rồi."
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t5-a.mp3"
     },
     {
      "q": "Hay quá! Hẹn gặp bạn vào thứ Bảy nhé!",
      "a": "Hẹn gặp lại bạn vào thứ Bảy!",
      "qTr": {
       "th": "เยี่ยมเลยค่ะ แล้วเจอกันวันเสาร์นะคะ",
       "es": "¡Qué bien! ¡Nos vemos el sábado!",
       "de": "Wie schön! Wir sehen uns am Samstag!",
       "en": "Great! See you on Saturday!"
      },
      "aTr": {
       "th": "แล้วเจอกันวันเสาร์ครับ",
       "es": "¡Nos vemos el sábado!",
       "de": "Wir sehen uns am Samstag!",
       "en": "See you on Saturday!"
      },
      "wrong": [
       "Hẹn gặp lại bạn vào chủ nhật!",
       "Mình phải về rồi."
      ],
      "alts": [
       "Hẹn gặp bạn thứ Bảy nhé!"
      ],
      "qAud": "audio/dlg/vi/dlg-einladung-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-einladung-t6-a.mp3"
     }
    ]
   },
   {
    "id": "notfall",
    "ico": "🆘",
    "title": "Notfall – Hilfe holen",
    "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
    "role": "Passantin / Helferin",
    "turns": [
     {
      "q": "Có chuyện gì thế em?",
      "a": "Chị ơi, giúp em với! Bạn em bị ngã.",
      "qTr": {
       "th": "เกิดอะไรขึ้นคะ",
       "es": "¿Qué ha pasado?",
       "de": "Was ist passiert?",
       "en": "What happened?"
      },
      "aTr": {
       "th": "ช่วยด้วยครับ เพื่อนผมล้มครับ",
       "es": "¡Ayúdeme, por favor! Mi amiga se ha caído.",
       "de": "Helfen Sie mir! Meine Freundin ist gestürzt.",
       "en": "Help me, please! My friend has fallen."
      },
      "wrong": [
       "Chị ơi, giúp em với! Em bị mất ví.",
       "Không có gì đâu chị, bạn em không sao."
      ],
      "alts": [
       "Giúp tôi với! Bạn tôi bị ngã."
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t1-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t1-a.mp3"
     },
     {
      "q": "Bạn em ngã ở đâu?",
      "a": "Bạn em ngã ở trước cửa khách sạn.",
      "qTr": {
       "th": "เพื่อนคุณล้มที่ไหนคะ",
       "es": "¿Dónde se ha caído su amiga?",
       "de": "Wo ist Ihre Freundin gestürzt?",
       "en": "Where did your friend fall?"
      },
      "aTr": {
       "th": "เพื่อนผมล้มอยู่หน้าโรงแรมครับ",
       "es": "Mi amiga se ha caído delante del hotel.",
       "de": "Meine Freundin ist vor dem Hotel gestürzt.",
       "en": "My friend fell in front of the hotel."
      },
      "wrong": [
       "Bạn em ngã ở trước cửa nhà ga.",
       "Bạn em về khách sạn rồi."
      ],
      "alts": [
       "Ở trước cửa khách sạn."
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t2-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t2-a.mp3"
     },
     {
      "q": "Bạn em có đau không?",
      "a": "Có, bạn em đau chân.",
      "qTr": {
       "th": "เพื่อนคุณเจ็บไหมคะ",
       "es": "¿Le duele algo a su amiga?",
       "de": "Hat Ihre Freundin Schmerzen?",
       "en": "Is your friend in pain?"
      },
      "aTr": {
       "th": "ครับ เพื่อนผมเจ็บขาครับ",
       "es": "Sí, le duele la pierna.",
       "de": "Ja, ihr Bein tut weh.",
       "en": "Yes, her leg hurts."
      },
      "wrong": [
       "Có, bạn em đau tay.",
       "Không, bạn em chỉ mệt."
      ],
      "alts": [
       "Có, bạn em bị đau chân."
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t3-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t3-a.mp3"
     },
     {
      "q": "Em muốn chị gọi xe cấp cứu không?",
      "a": "Vâng, chị gọi xe cấp cứu giúp em.",
      "qTr": {
       "th": "ให้ฉันเรียกรถพยาบาลไหมคะ",
       "es": "¿Quiere que llame a una ambulancia?",
       "de": "Soll ich einen Krankenwagen rufen?",
       "en": "Do you want me to call an ambulance?"
      },
      "aTr": {
       "th": "ครับ ช่วยเรียกรถพยาบาลให้ผมด้วยครับ",
       "es": "Sí, llame a una ambulancia, por favor.",
       "de": "Ja, rufen Sie für mich einen Krankenwagen.",
       "en": "Yes, please call an ambulance."
      },
      "wrong": [
       "Không, không cần xe cấp cứu.",
       "Em muốn gọi taxi."
      ],
      "alts": [
       "Vâng, gọi xe cấp cứu giúp em với."
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t4-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t4-a.mp3"
     },
     {
      "q": "Xe cấp cứu đang đến. Em ở lại với bạn nhé.",
      "a": "Vâng, em ở lại đây. Bao lâu thì xe cấp cứu đến?",
      "qTr": {
       "th": "รถพยาบาลกำลังมาค่ะ อยู่กับเพื่อนไว้นะคะ",
       "es": "La ambulancia está en camino. Quédese con su amiga.",
       "de": "Der Krankenwagen ist unterwegs. Bleiben Sie bei Ihrer Freundin.",
       "en": "The ambulance is on its way. Stay with your friend."
      },
      "aTr": {
       "th": "ครับ ผมจะอยู่ที่นี่ครับ รถพยาบาลจะมาถึงอีกนานไหมครับ",
       "es": "Sí, me quedo aquí. ¿Cuánto tardará la ambulancia?",
       "de": "Ja, ich bleibe hier. Wie lange dauert es, bis der Krankenwagen kommt?",
       "en": "Yes, I'll stay here. How long until the ambulance arrives?"
      },
      "wrong": [
       "Vâng, em ở lại đây. Bệnh viện ở đâu?",
       "Không, em phải đi ngay bây giờ."
      ],
      "alts": [
       "Vâng, em ở đây. Bao lâu nữa thì xe cấp cứu đến?"
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t5-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t5-a.mp3"
     },
     {
      "q": "Khoảng năm phút nữa.",
      "a": "Cảm ơn chị nhiều!",
      "qTr": {
       "th": "อีกประมาณห้านาทีค่ะ",
       "es": "Unos cinco minutos más.",
       "de": "Noch etwa fünf Minuten.",
       "en": "About five more minutes."
      },
      "aTr": {
       "th": "ขอบคุณมากครับ",
       "es": "¡Muchas gracias!",
       "de": "Vielen Dank!",
       "en": "Thank you very much!"
      },
      "wrong": [
       "Năm phút thì lâu quá.",
       "Tôi không cần giúp nữa."
      ],
      "alts": [
       "Cảm ơn chị!"
      ],
      "qAud": "audio/dlg/vi/dlg-notfall-t6-q.mp3",
      "aAud": "audio/dlg/vi/dlg-notfall-t6-a.mp3"
     }
    ]
   }
  ],
  "th": [
   {
    "id": "hotel",
    "ico": "🏨",
    "title": "Hotel-Check-in",
    "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
    "role": "Rezeptionistin",
    "turns": [
     {
      "q": "สวัสดีค่ะ คุณจองห้องไว้ไหมคะ",
      "a": "ครับ ผมจองห้องไว้ครับ",
      "qTr": {
       "vi": "Chào anh! Anh có đặt phòng không ạ?",
       "es": "¡Hola! ¿Tiene una reserva?",
       "de": "Hallo! Haben Sie ein Zimmer reserviert?",
       "en": "Hello! Do you have a reservation?"
      },
      "aTr": {
       "vi": "Có, tôi có đặt phòng.",
       "es": "Sí, tengo una reserva.",
       "de": "Ja, ich habe ein Zimmer reserviert.",
       "en": "Yes, I have a reservation."
      },
      "wrong": [
       "ไม่ครับ ผมต้องการจองห้องครับ",
       "ผมยังไม่ได้จองห้องครับ"
      ],
      "alts": [
       "ครับ จองไว้แล้วครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t1-a.mp3"
     },
     {
      "q": "ขอดูหนังสือเดินทางหน่อยได้ไหมคะ",
      "a": "นี่คือหนังสือเดินทางของผมครับ",
      "qTr": {
       "vi": "Anh cho em xem hộ chiếu được không ạ?",
       "es": "¿Me deja ver su pasaporte?",
       "de": "Darf ich Ihren Reisepass ansehen?",
       "en": "May I see your passport?"
      },
      "aTr": {
       "vi": "Đây là hộ chiếu của tôi.",
       "es": "Aquí está mi pasaporte.",
       "de": "Hier ist mein Reisepass.",
       "en": "Here is my passport."
      },
      "wrong": [
       "ผมไม่ได้พกหนังสือเดินทางมาครับ",
       "นี่คือกุญแจของผมครับ"
      ],
      "alts": [
       "หนังสือเดินทางของผมครับ",
       "นี่หนังสือเดินทางของผมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t2-a.mp3"
     },
     {
      "q": "คุณจะพักกี่คืนคะ",
      "a": "ผมพักสามคืนครับ",
      "qTr": {
       "vi": "Anh ở lại mấy đêm ạ?",
       "es": "¿Cuántas noches se va a quedar?",
       "de": "Wie viele Nächte bleiben Sie?",
       "en": "How many nights will you stay?"
      },
      "aTr": {
       "vi": "Tôi ở lại ba đêm.",
       "es": "Me quedo tres noches.",
       "de": "Ich bleibe drei Nächte.",
       "en": "I will stay three nights."
      },
      "wrong": [
       "ผมพักสามสัปดาห์ครับ",
       "ผมมาจากเยอรมนีครับ"
      ],
      "alts": [
       "สามคืนครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t3-a.mp3"
     },
     {
      "q": "คุณต้องการอาหารเช้าไหมคะ",
      "a": "ครับ ผมต้องการอาหารเช้าครับ",
      "qTr": {
       "vi": "Anh có cần ăn sáng không ạ?",
       "es": "¿Necesita desayuno?",
       "de": "Brauchen Sie Frühstück?",
       "en": "Do you need breakfast?"
      },
      "aTr": {
       "vi": "Có, tôi cần ăn sáng.",
       "es": "Sí, necesito desayuno.",
       "de": "Ja, ich brauche Frühstück.",
       "en": "Yes, I need breakfast."
      },
      "wrong": [
       "ไม่ครับ ผมไม่ต้องการอาหารเช้าครับ",
       "ผมทานอาหารเช้าแล้วครับ"
      ],
      "alts": [
       "ครับ เอาอาหารเช้าครับ",
       "ครับ เอาอาหารเช้าด้วยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t4-a.mp3"
     },
     {
      "q": "รหัสไวไฟอยู่บนคีย์การ์ดค่ะ",
      "a": "ขอบคุณครับ ห้องผมอยู่ชั้นไหนครับ",
      "qTr": {
       "vi": "Mật khẩu wifi ở trên thẻ phòng ạ.",
       "es": "La contraseña del wifi está en la tarjeta.",
       "de": "Das WLAN-Passwort ist auf der Zimmerkarte.",
       "en": "The wifi password is on the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em. Phòng tôi ở tầng mấy?",
       "es": "Gracias. ¿En qué piso está mi habitación?",
       "de": "Danke. In welchem Stock ist mein Zimmer?",
       "en": "Thank you. Which floor is my room on?"
      },
      "wrong": [
       "ขอบคุณครับ ทะเลอยู่ทางไหนครับ",
       "ขอบคุณครับ ร้านอาหารอยู่ชั้นไหนครับ"
      ],
      "alts": [
       "ขอบคุณครับ ห้องของผมอยู่ชั้นอะไรครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t5-a.mp3"
     },
     {
      "q": "ห้องคุณอยู่ชั้นสี่ค่ะ นี่คีย์การ์ดค่ะ",
      "a": "ขอบคุณครับ ลาก่อนครับ",
      "qTr": {
       "vi": "Phòng anh ở tầng bốn ạ. Đây là thẻ phòng.",
       "es": "Su habitación está en el cuarto piso. Aquí tiene la tarjeta.",
       "de": "Ihr Zimmer ist im vierten Stock. Hier ist die Zimmerkarte.",
       "en": "Your room is on the fourth floor. Here is the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em, tạm biệt!",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "ผมต้องการเปลี่ยนห้องครับ",
       "ห้องผมอยู่ชั้นไหนครับ"
      ],
      "alts": [
       "ขอบคุณมากครับ"
      ],
      "qAud": "audio/dlg/th/dlg-hotel-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t6-a.mp3"
     }
    ]
   },
   {
    "id": "restaurant",
    "ico": "🍜",
    "title": "Restaurant bestellen",
    "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
    "role": "Kellnerin",
    "turns": [
     {
      "q": "สวัสดีค่ะ มากี่ท่านคะ",
      "a": "เรามาสองคนครับ",
      "qTr": {
       "vi": "Chào anh! Anh đi mấy người ạ?",
       "es": "¡Hola! ¿Cuántas personas son?",
       "de": "Hallo! Wie viele Personen sind Sie?",
       "en": "Hello! How many people are you?"
      },
      "aTr": {
       "vi": "Chúng tôi đi hai người.",
       "es": "Somos dos personas.",
       "de": "Wir sind zwei Personen.",
       "en": "We are two people."
      },
      "wrong": [
       "เรามาห้าคนครับ",
       "ขอดูเมนูหน่อยครับ"
      ],
      "alts": [
       "สองคนครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t1-a.mp3"
     },
     {
      "q": "นั่งโต๊ะนี้ได้เลยค่ะ นี่เมนูค่ะ",
      "a": "ขอเฝอเนื้อหนึ่งชามครับ",
      "qTr": {
       "vi": "Anh ngồi bàn này nhé. Đây là thực đơn.",
       "es": "Siéntense en esta mesa. Aquí está la carta.",
       "de": "Setzen Sie sich an diesen Tisch. Hier ist die Speisekarte.",
       "en": "Sit at this table. Here is the menu."
      },
      "aTr": {
       "vi": "Cho tôi một bát phở bò.",
       "es": "Deme un tazón de phở con ternera.",
       "de": "Geben Sie mir eine Schale Rinder-Phở.",
       "en": "Give me a bowl of beef phở."
      },
      "wrong": [
       "ขอข้าวมันไก่หนึ่งจานครับ",
       "ขอเฝอไก่หนึ่งชามครับ"
      ],
      "alts": [
       "เอาเฝอเนื้อหนึ่งชามครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t2-a.mp3"
     },
     {
      "q": "ทานเผ็ดได้ไหมคะ",
      "a": "ไม่ครับ ผมทานเผ็ดไม่ได้ครับ",
      "qTr": {
       "vi": "Anh có ăn được cay không ạ?",
       "es": "¿Puede comer picante?",
       "de": "Können Sie scharf essen?",
       "en": "Can you eat spicy food?"
      },
      "aTr": {
       "vi": "Không, tôi không ăn được cay.",
       "es": "No, no puedo comer picante.",
       "de": "Nein, ich kann nicht scharf essen.",
       "en": "No, I can't eat spicy food."
      },
      "wrong": [
       "ครับ ผมทานเผ็ดเก่งครับ",
       "ผมต้องการสั่งของหวานครับ"
      ],
      "alts": [
       "ไม่ทานเผ็ดครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t3-a.mp3"
     },
     {
      "q": "รับเครื่องดื่มอะไรดีคะ",
      "a": "ขอน้ำเปล่าหนึ่งขวดครับ",
      "qTr": {
       "vi": "Anh uống gì ạ?",
       "es": "¿Qué quiere beber?",
       "de": "Was trinken Sie?",
       "en": "What would you like to drink?"
      },
      "aTr": {
       "vi": "Cho tôi một chai nước lọc.",
       "es": "Deme una botella de agua.",
       "de": "Geben Sie mir eine Flasche Wasser.",
       "en": "Give me a bottle of water."
      },
      "wrong": [
       "ขอเบียร์สองขวดครับ",
       "ผมไม่หิวครับ"
      ],
      "alts": [
       "เอาน้ำเปล่าหนึ่งขวดครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t4-a.mp3"
     },
     {
      "q": "เฝอเนื้อของคุณค่ะ ทานให้อร่อยนะคะ",
      "a": "ขอบคุณครับ เก็บเงินด้วยครับ",
      "qTr": {
       "vi": "Phở bò của anh đây ạ. Chúc anh ngon miệng!",
       "es": "Aquí tiene su phở con ternera. ¡Buen provecho!",
       "de": "Hier ist Ihr Rinder-Phở. Guten Appetit!",
       "en": "Here is your beef phở. Enjoy your meal!"
      },
      "aTr": {
       "vi": "Cảm ơn em! Cho tôi tính tiền.",
       "es": "¡Gracias! La cuenta, por favor.",
       "de": "Danke! Rechnen Sie für mich ab.",
       "en": "Thank you! The bill, please."
      },
      "wrong": [
       "ขอบคุณครับ ขอดูเมนูหน่อยครับ",
       "อันนี้เค็มเกินไปครับ"
      ],
      "alts": [
       "ขอบคุณครับ คิดเงินด้วยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t5-a.mp3"
     },
     {
      "q": "ทั้งหมดเก้าสิบบาทค่ะ",
      "a": "จ่ายด้วยบัตรได้ไหมครับ",
      "qTr": {
       "vi": "Của anh hết chín mươi baht ạ.",
       "es": "Son noventa bahts.",
       "de": "Das macht neunzig Baht.",
       "en": "That's ninety baht."
      },
      "aTr": {
       "vi": "Tôi trả bằng thẻ được không?",
       "es": "¿Puedo pagar con tarjeta?",
       "de": "Kann ich mit Karte zahlen?",
       "en": "Can I pay by card?"
      },
      "wrong": [
       "จ่ายเป็นเงินสดครับ",
       "อร่อยมากครับ ขอบคุณครับ"
      ],
      "alts": [
       "จ่ายบัตรได้ไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-restaurant-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-restaurant-t6-a.mp3"
     }
    ]
   },
   {
    "id": "markt",
    "ico": "🥭",
    "title": "Markt – Feilschen",
    "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
    "role": "Verkäuferin",
    "turns": [
     {
      "q": "น้องคะ รับอะไรดีคะ",
      "a": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
      "qTr": {
       "vi": "Em ơi, em mua gì?",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was kaufen Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Xoài này bao nhiêu tiền một cân?",
       "es": "¿Cuánto cuesta el kilo de estos mangos?",
       "de": "Wie viel kostet ein Kilo von diesen Mangos?",
       "en": "How much is a kilo of these mangoes?"
      },
      "wrong": [
       "มะม่วงนี่กล่องละเท่าไหร่ครับ",
       "มีมะม่วงไหมครับ"
      ],
      "alts": [
       "มะม่วงนี่โลละเท่าไหร่ครับ"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t1-a.mp3"
     },
     {
      "q": "กิโลละห้าสิบบาทค่ะ",
      "a": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
      "qTr": {
       "vi": "Năm mươi baht một cân.",
       "es": "Cincuenta bahts el kilo.",
       "de": "Fünfzig Baht das Kilo.",
       "en": "Fifty baht a kilo."
      },
      "aTr": {
       "vi": "Đắt quá! Bớt cho em được không?",
       "es": "¡Es muy caro! ¿Me hace un descuento?",
       "de": "Das ist sehr teuer! Machen Sie mir einen Rabatt?",
       "en": "That's very expensive! Can you give me a discount?"
      },
      "wrong": [
       "ถูกมากครับ ผมซื้อสิบกิโลครับ",
       "ได้ครับ ผมเอาหนึ่งกิโลครับ"
      ],
      "alts": [
       "แพงไปครับ ลดได้ไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t2-a.mp3"
     },
     {
      "q": "แล้วจะให้เท่าไหร่คะ",
      "a": "สี่สิบบาทได้ไหมครับ",
      "qTr": {
       "vi": "Thế em trả bao nhiêu?",
       "es": "¿Y cuánto me ofrece?",
       "de": "Und wie viel zahlen Sie?",
       "en": "And how much will you offer?"
      },
      "aTr": {
       "vi": "Bốn mươi baht được không chị?",
       "es": "¿Me lo deja en cuarenta bahts?",
       "de": "Geht es für vierzig Baht?",
       "en": "Can you do forty baht?"
      },
      "wrong": [
       "หนึ่งร้อยบาทได้ไหมครับ",
       "ผมไม่มีเงินทอนครับ"
      ],
      "alts": [
       "สี่สิบบาทได้ไหม"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t3-a.mp3"
     },
     {
      "q": "ก็ได้ค่ะ สี่สิบบาทต่อกิโลค่ะ รับกี่กิโลคะ",
      "a": "ขอสองกิโลครับ",
      "qTr": {
       "vi": "Thôi được, bốn mươi baht một cân. Em lấy mấy cân?",
       "es": "Está bien, cuarenta bahts el kilo. ¿Cuántos kilos quiere?",
       "de": "Na gut, vierzig Baht das Kilo. Wie viele Kilo möchten Sie?",
       "en": "All right, forty baht a kilo. How many kilos would you like?"
      },
      "aTr": {
       "vi": "Cho em hai cân.",
       "es": "Deme dos kilos.",
       "de": "Geben Sie mir zwei Kilo.",
       "en": "Give me two kilos."
      },
      "wrong": [
       "ขอสองลูกครับ",
       "ผมแค่ดูเฉยๆครับ"
      ],
      "alts": [
       "เอาสองกิโลครับ"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t4-a.mp3"
     },
     {
      "q": "นี่ค่ะ ทั้งหมดแปดสิบบาทค่ะ",
      "a": "ขอถุงหนึ่งใบได้ไหมครับ",
      "qTr": {
       "vi": "Của em đây. Tất cả tám mươi baht.",
       "es": "Aquí tiene. Son ochenta bahts en total.",
       "de": "Hier, für Sie. Zusammen sind es achtzig Baht.",
       "en": "Here you are. That's eighty baht altogether."
      },
      "aTr": {
       "vi": "Chị cho em xin một cái túi được không?",
       "es": "¿Me da una bolsa?",
       "de": "Können Sie mir eine Tüte geben?",
       "en": "Can I have a bag?"
      },
      "wrong": [
       "ขอช้อนหนึ่งคันได้ไหมครับ",
       "ผมไม่ต้องการถุงครับ"
      ],
      "alts": [
       "ขอถุงด้วยได้ไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t5-a.mp3"
     },
     {
      "q": "ได้ค่ะ นี่ถุงค่ะ ขอบคุณค่ะ",
      "a": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
      "qTr": {
       "vi": "Được, túi đây. Cảm ơn em nhé!",
       "es": "Claro, aquí tiene la bolsa. ¡Gracias!",
       "de": "Natürlich, hier ist die Tüte. Danke!",
       "en": "Sure, here is the bag. Thank you!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, hẹn gặp lại!",
       "es": "¡Gracias, hasta la próxima!",
       "de": "Danke, bis zum nächsten Mal!",
       "en": "Thank you, see you next time!"
      },
      "wrong": [
       "ขอบคุณครับ มะม่วงอร่อยมากครับ",
       "มะม่วงนี่เปรี้ยวมากครับ"
      ],
      "alts": [
       "ขอบคุณครับ แล้วเจอกันครับ"
      ],
      "qAud": "audio/dlg/th/dlg-markt-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-markt-t6-a.mp3"
     }
    ]
   },
   {
    "id": "apotheke",
    "ico": "💊",
    "title": "Apotheke / Arzt",
    "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
    "role": "Apothekerin",
    "turns": [
     {
      "q": "สวัสดีค่ะ ต้องการอะไรคะ",
      "a": "ผมปวดหัวและมีไข้ครับ",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi bị đau đầu và sốt.",
       "es": "Me duele la cabeza y tengo fiebre.",
       "de": "Ich habe Kopfschmerzen und Fieber.",
       "en": "I have a headache and a fever."
      },
      "wrong": [
       "ผมปวดท้องและไอครับ",
       "ผมปวดฟันครับ"
      ],
      "alts": [
       "ผมปวดศีรษะและมีไข้ครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t1-a.mp3"
     },
     {
      "q": "เป็นแบบนี้ตั้งแต่เมื่อไหร่คะ",
      "a": "ตั้งแต่เมื่อวานครับ",
      "qTr": {
       "vi": "Anh bị như thế từ bao giờ?",
       "es": "¿Desde cuándo está así?",
       "de": "Seit wann geht es Ihnen so?",
       "en": "Since when have you been like this?"
      },
      "aTr": {
       "vi": "Từ hôm qua.",
       "es": "Desde ayer.",
       "de": "Seit gestern.",
       "en": "Since yesterday."
      },
      "wrong": [
       "ตั้งแต่เดือนที่แล้วครับ",
       "ตั้งแต่เช้านี้ครับ"
      ],
      "alts": [
       "ตั้งแต่เมื่อวาน"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t2-a.mp3"
     },
     {
      "q": "คุณแพ้ยาไหมคะ",
      "a": "ไม่ครับ ผมไม่แพ้ยาครับ",
      "qTr": {
       "vi": "Anh có bị dị ứng thuốc không?",
       "es": "¿Es alérgico a algún medicamento?",
       "de": "Sind Sie gegen ein Medikament allergisch?",
       "en": "Are you allergic to any medicine?"
      },
      "aTr": {
       "vi": "Không, tôi không bị dị ứng thuốc.",
       "es": "No, no soy alérgico a ningún medicamento.",
       "de": "Nein, ich bin gegen kein Medikament allergisch.",
       "en": "No, I am not allergic to any medicine."
      },
      "wrong": [
       "ครับ ผมแพ้ยาปฏิชีวนะครับ",
       "ผมไม่ทราบครับ"
      ],
      "alts": [
       "ไม่แพ้ยาครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t3-a.mp3"
     },
     {
      "q": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ดค่ะ",
      "a": "ผมต้องทานวันละกี่ครั้งครับ",
      "qTr": {
       "vi": "Anh uống thuốc này nhé. Mỗi lần một viên.",
       "es": "Tome este medicamento. Una pastilla cada vez.",
       "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette.",
       "en": "Take this medicine. One tablet each time."
      },
      "aTr": {
       "vi": "Tôi uống mấy lần một ngày?",
       "es": "¿Cuántas veces al día lo tomo?",
       "de": "Wie oft am Tag nehme ich es?",
       "en": "How many times a day do I take it?"
      },
      "wrong": [
       "ผมต้องทานครั้งละกี่เม็ดครับ",
       "ยานี้ขมไหมครับ"
      ],
      "alts": [
       "ทานวันละกี่ครั้งครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t4-a.mp3"
     },
     {
      "q": "วันละสองครั้ง หลังอาหารค่ะ",
      "a": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
      "qTr": {
       "vi": "Mỗi ngày hai lần, sau khi ăn.",
       "es": "Dos veces al día, después de comer.",
       "de": "Zweimal am Tag, nach dem Essen.",
       "en": "Twice a day, after eating."
      },
      "aTr": {
       "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
       "es": "Entendido. ¿Cuánto cuesta este medicamento?",
       "de": "Verstanden. Wie viel kostet dieses Medikament?",
       "en": "Understood. How much is this medicine?"
      },
      "wrong": [
       "เข้าใจแล้วครับ หมออยู่ที่ไหนครับ",
       "ผมยังไม่เข้าใจครับ พูดอีกครั้งได้ไหมครับ"
      ],
      "alts": [
       "เข้าใจแล้วครับ ยานี้เท่าไหร่ครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t5-a.mp3"
     },
     {
      "q": "หกสิบบาทค่ะ",
      "a": "นี่เงินครับ ขอบคุณครับ",
      "qTr": {
       "vi": "Sáu mươi baht ạ.",
       "es": "Son sesenta bahts.",
       "de": "Das macht sechzig Baht.",
       "en": "That's sixty baht."
      },
      "aTr": {
       "vi": "Đây là tiền. Cảm ơn chị!",
       "es": "Aquí tiene el dinero. ¡Gracias!",
       "de": "Hier ist das Geld. Danke!",
       "en": "Here is the money. Thank you!"
      },
      "wrong": [
       "ผมไม่มีเงินสดครับ",
       "ผมต้องการพบหมอครับ"
      ],
      "alts": [
       "นี่ครับ เงินครับ ขอบคุณครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-apotheke-t6-a.mp3"
     }
    ]
   },
   {
    "id": "weg",
    "ico": "🧭",
    "title": "Weg fragen",
    "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
    "role": "Passantin",
    "turns": [
     {
      "q": "ต้องการความช่วยเหลือไหมคะ",
      "a": "ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ",
      "qTr": {
       "vi": "Em cần giúp gì không?",
       "es": "¿Necesita ayuda?",
       "de": "Brauchen Sie Hilfe?",
       "en": "Do you need help?"
      },
      "aTr": {
       "vi": "Chị ơi, nhà ga ở đâu ạ?",
       "es": "Disculpe, ¿dónde está la estación de tren?",
       "de": "Entschuldigung, wo ist der Bahnhof?",
       "en": "Excuse me, where is the train station?"
      },
      "wrong": [
       "ขอโทษครับ สถานีขนส่งอยู่ที่ไหนครับ",
       "ขอโทษครับ ตอนนี้กี่โมงครับ"
      ],
      "alts": [
       "ขอโทษครับ สถานีรถไฟอยู่ตรงไหนครับ"
      ],
      "qAud": "audio/dlg/th/dlg-weg-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-weg-t1-a.mp3"
     },
     {
      "q": "เดินตรงไป แล้วเลี้ยวซ้ายที่สี่แยกค่ะ",
      "a": "ตรงไป แล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ",
      "qTr": {
       "vi": "Em đi thẳng, rồi rẽ trái ở ngã tư.",
       "es": "Siga recto y luego gire a la izquierda en el cruce.",
       "de": "Gehen Sie geradeaus, dann biegen Sie an der Kreuzung links ab.",
       "en": "Go straight, then turn left at the intersection."
      },
      "aTr": {
       "vi": "Đi thẳng, rồi rẽ trái ở ngã tư, đúng không chị?",
       "es": "¿Recto y luego a la izquierda en el cruce, verdad?",
       "de": "Geradeaus, dann an der Kreuzung links ab, richtig?",
       "en": "Straight, then left at the intersection, right?"
      },
      "wrong": [
       "ตรงไป แล้วเลี้ยวขวาที่สี่แยก ใช่ไหมครับ",
       "เดินตรงไปถึงสถานีรถไฟ ใช่ไหมครับ"
      ],
      "alts": [
       "ตรงไปแล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-weg-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-weg-t2-a.mp3"
     },
     {
      "q": "ใช่ค่ะ",
      "a": "จากที่นี่ไปสถานีรถไฟไกลไหมครับ",
      "qTr": {
       "vi": "Đúng rồi.",
       "es": "Sí, así es.",
       "de": "Ja, genau so.",
       "en": "Yes, that's right."
      },
      "aTr": {
       "vi": "Từ đây đến nhà ga có xa không chị?",
       "es": "¿Está lejos la estación de tren desde aquí?",
       "de": "Ist der Bahnhof von hier weit?",
       "en": "Is the train station far from here?"
      },
      "wrong": [
       "จากที่นี่ไปสนามบินไกลไหมครับ",
       "รถไฟออกกี่โมงครับ"
      ],
      "alts": [
       "จากตรงนี้ไปสถานีรถไฟไกลไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-weg-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-weg-t3-a.mp3"
     },
     {
      "q": "ไม่ไกลค่ะ เดินประมาณสิบนาทีค่ะ",
      "a": "ผมเดินไปได้ครับ ขอบคุณครับ",
      "qTr": {
       "vi": "Không xa, đi bộ khoảng mười phút.",
       "es": "No está lejos, unos diez minutos a pie.",
       "de": "Nicht weit, zu Fuß etwa zehn Minuten.",
       "en": "Not far, about ten minutes on foot."
      },
      "aTr": {
       "vi": "Em đi bộ được. Cảm ơn chị!",
       "es": "Puedo ir a pie. ¡Gracias!",
       "de": "Ich kann zu Fuß gehen. Danke!",
       "en": "I can walk. Thank you!"
      },
      "wrong": [
       "ผมนั่งแท็กซี่ไปได้ครับ ขอบคุณครับ",
       "ไกลไปครับ ผมจะนั่งแท็กซี่ครับ ขอบคุณครับ"
      ],
      "alts": [
       "ผมเดินไปได้ครับ ขอบคุณมากครับ"
      ],
      "qAud": "audio/dlg/th/dlg-weg-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-weg-t4-a.mp3"
     },
     {
      "q": "ไม่เป็นไรค่ะ ขอให้เดินทางสนุกนะคะ",
      "a": "ขอบคุณครับ ลาก่อนครับ",
      "qTr": {
       "vi": "Không có gì, chúc em đi vui vẻ!",
       "es": "De nada, ¡buen viaje!",
       "de": "Keine Ursache, gute Reise!",
       "en": "You're welcome, have a good trip!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, tạm biệt!",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "ขอโทษครับ ผมไม่เข้าใจครับ",
       "สถานีรถไฟปิดแล้วครับ"
      ],
      "alts": [
       "ขอบคุณมากครับ ลาก่อนครับ"
      ],
      "qAud": "audio/dlg/th/dlg-weg-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-hotel-t6-a.mp3"
     }
    ]
   },
   {
    "id": "friseur",
    "ico": "💇",
    "title": "Friseur",
    "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
    "role": "Friseurin",
    "turns": [
     {
      "q": "สวัสดีค่ะ รับอะไรดีคะ",
      "a": "ผมต้องการตัดผมครับ",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was möchten Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt tóc.",
       "es": "Quiero cortarme el pelo.",
       "de": "Ich möchte mir die Haare schneiden lassen.",
       "en": "I want to get a haircut."
      },
      "wrong": [
       "ผมต้องการย้อมผมครับ",
       "ผมต้องการสระผมครับ"
      ],
      "alts": [
       "ขอตัดผมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t1-a.mp3"
     },
     {
      "q": "คุณจองคิวไว้ไหมคะ",
      "a": "ไม่ครับ ผมไม่ได้จองคิวไว้ครับ",
      "qTr": {
       "vi": "Anh có đặt lịch trước không ạ?",
       "es": "¿Tiene cita previa?",
       "de": "Haben Sie einen Termin?",
       "en": "Do you have an appointment?"
      },
      "aTr": {
       "vi": "Không, tôi không đặt lịch trước.",
       "es": "No, no tengo cita previa.",
       "de": "Nein, ich habe keinen Termin.",
       "en": "No, I don't have an appointment."
      },
      "wrong": [
       "ครับ ผมจองคิวไว้ตอนบ่ายสามโมงครับ",
       "ผมรอมานานมากแล้วครับ"
      ],
      "alts": [
       "ไม่ได้จองครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t2-a.mp3"
     },
     {
      "q": "ต้องการตัดสั้นหรือไว้ยาวคะ",
      "a": "ผมต้องการตัดสั้นนิดหน่อยครับ",
      "qTr": {
       "vi": "Anh muốn cắt ngắn hay để dài?",
       "es": "¿Lo quiere corto o largo?",
       "de": "Möchten Sie es kurz oder lang?",
       "en": "Would you like it short or long?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt ngắn một chút.",
       "es": "Lo quiero un poco más corto.",
       "de": "Ich möchte es etwas kürzer.",
       "en": "I want it a little shorter."
      },
      "wrong": [
       "ผมต้องการไว้ยาวนิดหน่อยครับ",
       "ผมต้องการตัดเหมือนตอนนี้ครับ"
      ],
      "alts": [
       "ตัดสั้นนิดหน่อยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t3-a.mp3"
     },
     {
      "q": "สระผมด้วยไหมคะ",
      "a": "ครับ สระผมด้วยครับ",
      "qTr": {
       "vi": "Anh có muốn gội đầu không ạ?",
       "es": "¿Quiere lavarse el pelo también?",
       "de": "Möchten Sie auch die Haare waschen?",
       "en": "Would you like your hair washed too?"
      },
      "aTr": {
       "vi": "Có, cho tôi gội đầu.",
       "es": "Sí, láveme el pelo también.",
       "de": "Ja, waschen Sie mir auch die Haare.",
       "en": "Yes, wash my hair too."
      },
      "wrong": [
       "ไม่ครับ ตัดอย่างเดียวครับ",
       "ครับ แต่ตัดก่อนนะครับ"
      ],
      "alts": [
       "ครับ ขอสระผมด้วยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t4-a.mp3"
     },
     {
      "q": "เสร็จแล้วค่ะ ถูกใจไหมคะ",
      "a": "สวยมากครับ เท่าไหร่ครับ",
      "qTr": {
       "vi": "Xong rồi ạ. Anh thấy được không?",
       "es": "Ya está. ¿Le gusta?",
       "de": "Fertig. Gefällt es Ihnen?",
       "en": "All done. Do you like it?"
      },
      "aTr": {
       "vi": "Đẹp lắm! Bao nhiêu tiền ạ?",
       "es": "¡Muy bien! ¿Cuánto es?",
       "de": "Sehr schön! Wie viel macht es?",
       "en": "Very nice! How much is it?"
      },
      "wrong": [
       "สวยมากครับ แล้วพบกันใหม่ครับ",
       "ผมต้องการตัดใหม่ครับ"
      ],
      "alts": [
       "สวยมากครับ ราคาเท่าไหร่ครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t5-a.mp3"
     },
     {
      "q": "ทั้งหมดหนึ่งร้อยบาทค่ะ",
      "a": "นี่เงินครับ ผมสวยมาก ขอบคุณครับ",
      "qTr": {
       "vi": "Của anh hết một trăm baht ạ.",
       "es": "Son cien bahts.",
       "de": "Das macht hundert Baht.",
       "en": "That's one hundred baht."
      },
      "aTr": {
       "vi": "Đây là tiền. Tóc đẹp quá, cảm ơn em!",
       "es": "Aquí tiene. ¡El pelo quedó muy bien, gracias!",
       "de": "Hier ist das Geld. Die Haare sind sehr schön, danke!",
       "en": "Here is the money. The hair looks great, thank you!"
      },
      "wrong": [
       "นี่เงินครับ ผมต้องการเปลี่ยนทรงผมครับ",
       "จ่ายด้วยบัตรได้ไหมครับ"
      ],
      "alts": [
       "นี่ครับ ผมสวยมาก ขอบคุณครับ"
      ],
      "qAud": "audio/dlg/th/dlg-friseur-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-friseur-t6-a.mp3"
     }
    ]
   },
   {
    "id": "post",
    "ico": "📦",
    "title": "Post – Paket schicken",
    "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
    "role": "Postangestellte",
    "turns": [
     {
      "q": "สวัสดีค่ะ ต้องการอะไรคะ",
      "a": "ผมต้องการส่งสิ่งนี้ไปเยอรมนีครับ",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi cái này về Đức.",
       "es": "Quiero enviar esto a Alemania.",
       "de": "Ich möchte das nach Deutschland schicken.",
       "en": "I want to send this to Germany."
      },
      "wrong": [
       "ผมต้องการส่งสิ่งนี้ไปอเมริกาครับ",
       "ผมต้องการซื้อแสตมป์ครับ"
      ],
      "alts": [
       "ผมจะส่งสิ่งนี้ไปเยอรมนีครับ"
      ],
      "qAud": "audio/dlg/th/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-post-t1-a.mp3"
     },
     {
      "q": "จะส่งแบบธรรมดาหรือแบบด่วนคะ",
      "a": "ผมต้องการส่งแบบธรรมดาครับ",
      "qTr": {
       "vi": "Anh muốn gửi thường hay gửi nhanh?",
       "es": "¿Lo quiere enviar normal o urgente?",
       "de": "Möchten Sie es normal oder schnell schicken?",
       "en": "Do you want to send it regular or express?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi thường.",
       "es": "Quiero enviarlo normal.",
       "de": "Ich möchte es normal schicken.",
       "en": "I want to send it regular."
      },
      "wrong": [
       "ผมต้องการส่งแบบด่วนครับ",
       "ผมยังไม่ได้แพ็กครับ"
      ],
      "alts": [
       "ส่งแบบธรรมดาครับ"
      ],
      "qAud": "audio/dlg/th/dlg-post-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-post-t2-a.mp3"
     },
     {
      "q": "ส่งแบบธรรมดาถูกกว่าค่ะ",
      "a": "ค่าส่งเท่าไหร่ครับ",
      "qTr": {
       "vi": "Gửi thường thì rẻ hơn.",
       "es": "El envío normal es más barato.",
       "de": "Normal schicken ist billiger.",
       "en": "Sending it regular is cheaper."
      },
      "aTr": {
       "vi": "Phí gửi bao nhiêu tiền?",
       "es": "¿Cuánto cuesta el envío?",
       "de": "Wie viel kostet der Versand?",
       "en": "How much is the shipping?"
      },
      "wrong": [
       "ค่าส่งด่วนเท่าไหร่ครับ",
       "ไปรษณีย์เปิดกี่โมงครับ"
      ],
      "alts": [
       "ค่าส่งราคาเท่าไหร่ครับ"
      ],
      "qAud": "audio/dlg/th/dlg-post-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-post-t3-a.mp3"
     },
     {
      "q": "ห้าร้อยบาทค่ะ",
      "a": "ใช้เวลานานเท่าไหร่ครับ",
      "qTr": {
       "vi": "Năm trăm baht ạ.",
       "es": "Son quinientos bahts.",
       "de": "Das macht fünfhundert Baht.",
       "en": "That's five hundred baht."
      },
      "aTr": {
       "vi": "Gửi mất bao lâu?",
       "es": "¿Cuánto tiempo tarda?",
       "de": "Wie lange dauert es?",
       "en": "How long does it take?"
      },
      "wrong": [
       "ค่าส่งเท่าไหร่ครับ",
       "ผมต้องการกล่องครับ"
      ],
      "alts": [
       "ใช้เวลากี่วันครับ"
      ],
      "qAud": "audio/dlg/th/dlg-post-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-taxi-t2-a.mp3"
     },
     {
      "q": "ประมาณสองสัปดาห์ค่ะ เขียนที่อยู่ตรงนี้นะคะ",
      "a": "ครับ ผมจะเขียนเดี๋ยวนี้ครับ",
      "qTr": {
       "vi": "Khoảng hai tuần. Anh viết địa chỉ vào đây nhé.",
       "es": "Unas dos semanas. Escriba la dirección aquí.",
       "de": "Etwa zwei Wochen. Schreiben Sie die Adresse hierhin.",
       "en": "About two weeks. Write the address here."
      },
      "aTr": {
       "vi": "Vâng, tôi viết ngay.",
       "es": "Sí, la escribo ahora mismo.",
       "de": "Ja, ich schreibe sie sofort.",
       "en": "Yes, I'll write it right now."
      },
      "wrong": [
       "ครับ ผมจะเซ็นเดี๋ยวนี้ครับ",
       "ผมไม่มีที่อยู่ครับ"
      ],
      "alts": [
       "ครับ ผมเขียนเดี๋ยวนี้เลยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-post-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-post-t5-a.mp3"
     },
     {
      "q": "เรียบร้อยค่ะ จ่ายเงินสดหรือบัตรคะ",
      "a": "ผมจ่ายเงินสดครับ",
      "qTr": {
       "vi": "Xong rồi ạ. Anh trả tiền mặt hay thẻ?",
       "es": "Listo. ¿Paga en efectivo o con tarjeta?",
       "de": "Fertig. Zahlen Sie bar oder mit Karte?",
       "en": "All done. Will you pay cash or by card?"
      },
      "aTr": {
       "vi": "Tôi trả tiền mặt.",
       "es": "Pago en efectivo.",
       "de": "Ich zahle bar.",
       "en": "I'll pay cash."
      },
      "wrong": [
       "ผมจ่ายด้วยบัตรครับ",
       "ผมอยากส่งจดหมายครับ"
      ],
      "alts": [
       "จ่ายเป็นเงินสดครับ"
      ],
      "qAud": "audio/dlg/th/dlg-post-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-post-t6-a.mp3"
     }
    ]
   },
   {
    "id": "einladung",
    "ico": "💌",
    "title": "Einladung & Smalltalk",
    "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
    "role": "Bekannte",
    "turns": [
     {
      "q": "สุดสัปดาห์นี้คุณว่างไหมคะ",
      "a": "ครับ ผมว่างครับ",
      "qTr": {
       "vi": "Cuối tuần này bạn có rảnh không?",
       "es": "¿Estás libre este fin de semana?",
       "de": "Hast du dieses Wochenende Zeit?",
       "en": "Are you free this weekend?"
      },
      "aTr": {
       "vi": "Có, mình rảnh.",
       "es": "Sí, estoy libre.",
       "de": "Ja, ich habe Zeit.",
       "en": "Yes, I'm free."
      },
      "wrong": [
       "ไม่ครับ ผมไม่ว่างครับ",
       "ผมไม่แน่ใจครับ"
      ],
      "alts": [
       "ว่างครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t1-a.mp3"
     },
     {
      "q": "ไปดื่มกาแฟกันไหมคะ",
      "a": "ได้ครับ ความคิดดีครับ",
      "qTr": {
       "vi": "Mình đi uống cà phê nhé?",
       "es": "¿Tomamos un café?",
       "de": "Trinken wir einen Kaffee?",
       "en": "Shall we have a coffee?"
      },
      "aTr": {
       "vi": "Được, ý kiến hay!",
       "es": "¡Vale, buena idea!",
       "de": "Gerne, gute Idee!",
       "en": "Sure, good idea!"
      },
      "wrong": [
       "ไม่ครับ ผมไม่ชอบกาแฟครับ",
       "ผมต้องไปทำงานครับ"
      ],
      "alts": [
       "ได้ครับ เป็นความคิดที่ดีครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t2-a.mp3"
     },
     {
      "q": "วันเสาร์หนึ่งทุ่มได้ไหมคะ",
      "a": "ได้ครับ วันเสาร์หนึ่งทุ่มครับ",
      "qTr": {
       "vi": "Bảy giờ tối thứ Bảy được không?",
       "es": "¿El sábado a las siete de la tarde?",
       "de": "Samstag um sieben Uhr abends?",
       "en": "Saturday at seven in the evening?"
      },
      "aTr": {
       "vi": "Được, bảy giờ tối thứ Bảy.",
       "es": "Vale, el sábado a las siete de la tarde.",
       "de": "Gerne, Samstag um sieben Uhr abends.",
       "en": "Sure, Saturday at seven in the evening."
      },
      "wrong": [
       "ได้ครับ วันศุกร์สองทุ่มครับ",
       "วันเสาร์ผมไปฮานอยครับ"
      ],
      "alts": [
       "ได้ครับ เสาร์หนึ่งทุ่มครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t3-a.mp3"
     },
     {
      "q": "เจอกันที่ไหนดีคะ",
      "a": "เจอกันที่ร้านกาแฟใกล้ทะเลสาบนะครับ",
      "qTr": {
       "vi": "Mình gặp nhau ở đâu?",
       "es": "¿Dónde quedamos?",
       "de": "Wo treffen wir uns?",
       "en": "Where shall we meet?"
      },
      "aTr": {
       "vi": "Mình gặp nhau ở quán cà phê gần hồ nhé.",
       "es": "Quedamos en la cafetería cerca del lago.",
       "de": "Wir treffen uns im Café in der Nähe des Sees.",
       "en": "Let's meet at the café near the lake."
      },
      "wrong": [
       "เจอกันที่ร้านกาแฟใกล้ตลาดนะครับ",
       "ผมยังไม่ได้ดื่มกาแฟครับ"
      ],
      "alts": [
       "เจอกันที่ร้านกาแฟใกล้ทะเลสาบครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t4-a.mp3"
     },
     {
      "q": "คุณมาเวียดนามนานแค่ไหนแล้วคะ",
      "a": "ผมมาเวียดนามได้สองเดือนแล้วครับ",
      "qTr": {
       "vi": "Bạn đến Việt Nam bao lâu rồi?",
       "es": "¿Cuánto tiempo llevas en Vietnam?",
       "de": "Wie lange bist du schon in Vietnam?",
       "en": "How long have you been in Vietnam?"
      },
      "aTr": {
       "vi": "Mình đến Việt Nam được hai tháng rồi.",
       "es": "Llevo dos meses en Vietnam.",
       "de": "Ich bin seit zwei Monaten in Vietnam.",
       "en": "I have been in Vietnam for two months."
      },
      "wrong": [
       "ผมมาเวียดนามได้สองปีแล้วครับ",
       "ผมชอบอาหารเวียดนามครับ"
      ],
      "alts": [
       "ผมอยู่วียดนามมาสองเดือนแล้วครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t5-a.mp3"
     },
     {
      "q": "เยี่ยมเลยค่ะ แล้วเจอกันวันเสาร์นะคะ",
      "a": "แล้วเจอกันวันเสาร์ครับ",
      "qTr": {
       "vi": "Hay quá! Hẹn gặp bạn vào thứ Bảy nhé!",
       "es": "¡Qué bien! ¡Nos vemos el sábado!",
       "de": "Wie schön! Wir sehen uns am Samstag!",
       "en": "Great! See you on Saturday!"
      },
      "aTr": {
       "vi": "Hẹn gặp lại bạn vào thứ Bảy!",
       "es": "¡Nos vemos el sábado!",
       "de": "Wir sehen uns am Samstag!",
       "en": "See you on Saturday!"
      },
      "wrong": [
       "แล้วเจอกันวันอาทิตย์ครับ",
       "ผมต้องกลับแล้วครับ"
      ],
      "alts": [
       "เจอกันวันเสาร์นะครับ"
      ],
      "qAud": "audio/dlg/th/dlg-einladung-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-einladung-t6-a.mp3"
     }
    ]
   },
   {
    "id": "notfall",
    "ico": "🆘",
    "title": "Notfall – Hilfe holen",
    "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
    "role": "Passantin / Helferin",
    "turns": [
     {
      "q": "เกิดอะไรขึ้นคะ",
      "a": "ช่วยด้วยครับ เพื่อนผมล้มครับ",
      "qTr": {
       "vi": "Có chuyện gì thế em?",
       "es": "¿Qué ha pasado?",
       "de": "Was ist passiert?",
       "en": "What happened?"
      },
      "aTr": {
       "vi": "Chị ơi, giúp em với! Bạn em bị ngã.",
       "es": "¡Ayúdeme, por favor! Mi amiga se ha caído.",
       "de": "Helfen Sie mir! Meine Freundin ist gestürzt.",
       "en": "Help me, please! My friend has fallen."
      },
      "wrong": [
       "ช่วยด้วยครับ กระเป๋าเงินผมหายครับ",
       "ไม่มีอะไรครับ เพื่อนผมไม่เป็นไรครับ"
      ],
      "alts": [
       "ช่วยด้วยครับ เพื่อนของผมล้มครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t1-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t1-a.mp3"
     },
     {
      "q": "เพื่อนคุณล้มที่ไหนคะ",
      "a": "เพื่อนผมล้มอยู่หน้าโรงแรมครับ",
      "qTr": {
       "vi": "Bạn em ngã ở đâu?",
       "es": "¿Dónde se ha caído su amiga?",
       "de": "Wo ist Ihre Freundin gestürzt?",
       "en": "Where did your friend fall?"
      },
      "aTr": {
       "vi": "Bạn em ngã ở trước cửa khách sạn.",
       "es": "Mi amiga se ha caído delante del hotel.",
       "de": "Meine Freundin ist vor dem Hotel gestürzt.",
       "en": "My friend fell in front of the hotel."
      },
      "wrong": [
       "เพื่อนผมล้มอยู่หน้าสถานีรถไฟครับ",
       "เพื่อนผมกลับโรงแรมแล้วครับ"
      ],
      "alts": [
       "อยู่หน้าโรงแรมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t2-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t2-a.mp3"
     },
     {
      "q": "เพื่อนคุณเจ็บไหมคะ",
      "a": "ครับ เพื่อนผมเจ็บขาครับ",
      "qTr": {
       "vi": "Bạn em có đau không?",
       "es": "¿Le duele algo a su amiga?",
       "de": "Hat Ihre Freundin Schmerzen?",
       "en": "Is your friend in pain?"
      },
      "aTr": {
       "vi": "Có, bạn em đau chân.",
       "es": "Sí, le duele la pierna.",
       "de": "Ja, ihr Bein tut weh.",
       "en": "Yes, her leg hurts."
      },
      "wrong": [
       "ครับ เพื่อนผมเจ็บแขนครับ",
       "ไม่ครับ เพื่อนผมแค่เหนื่อยครับ"
      ],
      "alts": [
       "ครับ เพื่อนผมปวดขาครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t3-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t3-a.mp3"
     },
     {
      "q": "ให้ฉันเรียกรถพยาบาลไหมคะ",
      "a": "ครับ ช่วยเรียกรถพยาบาลให้ผมด้วยครับ",
      "qTr": {
       "vi": "Em muốn chị gọi xe cấp cứu không?",
       "es": "¿Quiere que llame a una ambulancia?",
       "de": "Soll ich einen Krankenwagen rufen?",
       "en": "Do you want me to call an ambulance?"
      },
      "aTr": {
       "vi": "Vâng, chị gọi xe cấp cứu giúp em.",
       "es": "Sí, llame a una ambulancia, por favor.",
       "de": "Ja, rufen Sie für mich einen Krankenwagen.",
       "en": "Yes, please call an ambulance."
      },
      "wrong": [
       "ไม่ครับ ไม่ต้องเรียกรถพยาบาลครับ",
       "ผมต้องการเรียกแท็กซี่ครับ"
      ],
      "alts": [
       "ครับ ช่วยเรียกรถพยาบาลให้หน่อยครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t4-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t4-a.mp3"
     },
     {
      "q": "รถพยาบาลกำลังมาค่ะ อยู่กับเพื่อนไว้นะคะ",
      "a": "ครับ ผมจะอยู่ที่นี่ครับ รถพยาบาลจะมาถึงอีกนานไหมครับ",
      "qTr": {
       "vi": "Xe cấp cứu đang đến. Em ở lại với bạn nhé.",
       "es": "La ambulancia está en camino. Quédese con su amiga.",
       "de": "Der Krankenwagen ist unterwegs. Bleiben Sie bei Ihrer Freundin.",
       "en": "The ambulance is on its way. Stay with your friend."
      },
      "aTr": {
       "vi": "Vâng, em ở lại đây. Bao lâu thì xe cấp cứu đến?",
       "es": "Sí, me quedo aquí. ¿Cuánto tardará la ambulancia?",
       "de": "Ja, ich bleibe hier. Wie lange dauert es, bis der Krankenwagen kommt?",
       "en": "Yes, I'll stay here. How long until the ambulance arrives?"
      },
      "wrong": [
       "ครับ ผมจะอยู่ที่นี่ครับ โรงพยาบาลอยู่ที่ไหนครับ",
       "ไม่ครับ ผมต้องไปเดี๋ยวนี้เลยครับ"
      ],
      "alts": [
       "ครับ ผมจะอยู่ที่นี่ รถพยาบาลจะมาถึงในอีกนานไหมครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t5-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t5-a.mp3"
     },
     {
      "q": "อีกประมาณห้านาทีค่ะ",
      "a": "ขอบคุณมากครับ",
      "qTr": {
       "vi": "Khoảng năm phút nữa.",
       "es": "Unos cinco minutos más.",
       "de": "Noch etwa fünf Minuten.",
       "en": "About five more minutes."
      },
      "aTr": {
       "vi": "Cảm ơn chị nhiều!",
       "es": "¡Muchas gracias!",
       "de": "Vielen Dank!",
       "en": "Thank you very much!"
      },
      "wrong": [
       "ห้านาทีนานเกินไปครับ",
       "ผมไม่ต้องการความช่วยเหลือแล้วครับ"
      ],
      "alts": [
       "ขอบคุณครับ"
      ],
      "qAud": "audio/dlg/th/dlg-notfall-t6-q.mp3",
      "aAud": "audio/dlg/th/dlg-notfall-t6-a.mp3"
     }
    ]
   }
  ],
  "es": [
   {
    "id": "hotel",
    "ico": "🏨",
    "title": "Hotel-Check-in",
    "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
    "role": "Rezeptionistin",
    "turns": [
     {
      "q": "¡Hola! ¿Tiene una reserva?",
      "a": "Sí, tengo una reserva.",
      "qTr": {
       "vi": "Chào anh! Anh có đặt phòng không ạ?",
       "th": "สวัสดีค่ะ คุณจองห้องไว้ไหมคะ",
       "de": "Hallo! Haben Sie ein Zimmer reserviert?",
       "en": "Hello! Do you have a reservation?"
      },
      "aTr": {
       "vi": "Có, tôi có đặt phòng.",
       "th": "ครับ ผมจองห้องไว้ครับ",
       "de": "Ja, ich habe ein Zimmer reserviert.",
       "en": "Yes, I have a reservation."
      },
      "wrong": [
       "No, quiero reservar una habitación.",
       "Todavía no he reservado."
      ],
      "alts": [
       "Sí, tengo una habitación reservada."
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-hotel-t1-a.mp3"
     },
     {
      "q": "¿Me deja ver su pasaporte?",
      "a": "Aquí está mi pasaporte.",
      "qTr": {
       "vi": "Anh cho em xem hộ chiếu được không ạ?",
       "th": "ขอดูหนังสือเดินทางหน่อยได้ไหมคะ",
       "de": "Darf ich Ihren Reisepass ansehen?",
       "en": "May I see your passport?"
      },
      "aTr": {
       "vi": "Đây là hộ chiếu của tôi.",
       "th": "นี่คือหนังสือเดินทางของผมครับ",
       "de": "Hier ist mein Reisepass.",
       "en": "Here is my passport."
      },
      "wrong": [
       "No he traído el pasaporte.",
       "Aquí está mi llave."
      ],
      "alts": [
       "Aquí tiene mi pasaporte.",
       "Este es mi pasaporte."
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-hotel-t2-a.mp3"
     },
     {
      "q": "¿Cuántas noches se va a quedar?",
      "a": "Me quedo tres noches.",
      "qTr": {
       "vi": "Anh ở lại mấy đêm ạ?",
       "th": "คุณจะพักกี่คืนคะ",
       "de": "Wie viele Nächte bleiben Sie?",
       "en": "How many nights will you stay?"
      },
      "aTr": {
       "vi": "Tôi ở lại ba đêm.",
       "th": "ผมพักสามคืนครับ",
       "de": "Ich bleibe drei Nächte.",
       "en": "I will stay three nights."
      },
      "wrong": [
       "Me quedo tres semanas.",
       "Vengo de Alemania."
      ],
      "alts": [
       "Tres noches."
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-hotel-t3-a.mp3"
     },
     {
      "q": "¿Necesita desayuno?",
      "a": "Sí, necesito desayuno.",
      "qTr": {
       "vi": "Anh có cần ăn sáng không ạ?",
       "th": "คุณต้องการอาหารเช้าไหมคะ",
       "de": "Brauchen Sie Frühstück?",
       "en": "Do you need breakfast?"
      },
      "aTr": {
       "vi": "Có, tôi cần ăn sáng.",
       "th": "ครับ ผมต้องการอาหารเช้าครับ",
       "de": "Ja, ich brauche Frühstück.",
       "en": "Yes, I need breakfast."
      },
      "wrong": [
       "No, no necesito desayuno.",
       "Ya he desayunado."
      ],
      "alts": [
       "Sí, quiero desayuno."
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-hotel-t4-a.mp3"
     },
     {
      "q": "La contraseña del wifi está en la tarjeta.",
      "a": "Gracias. ¿En qué piso está mi habitación?",
      "qTr": {
       "vi": "Mật khẩu wifi ở trên thẻ phòng ạ.",
       "th": "รหัสไวไฟอยู่บนคีย์การ์ดค่ะ",
       "de": "Das WLAN-Passwort ist auf der Zimmerkarte.",
       "en": "The wifi password is on the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em. Phòng tôi ở tầng mấy?",
       "th": "ขอบคุณครับ ห้องผมอยู่ชั้นไหนครับ",
       "de": "Danke. In welchem Stock ist mein Zimmer?",
       "en": "Thank you. Which floor is my room on?"
      },
      "wrong": [
       "Gracias. ¿En qué dirección está la playa?",
       "Gracias. ¿En qué piso está el restaurante?"
      ],
      "alts": [
       "Gracias. ¿En qué planta está mi habitación?"
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-hotel-t5-a.mp3"
     },
     {
      "q": "Su habitación está en el cuarto piso. Aquí tiene la tarjeta.",
      "a": "¡Gracias, adiós!",
      "qTr": {
       "vi": "Phòng anh ở tầng bốn ạ. Đây là thẻ phòng.",
       "th": "ห้องคุณอยู่ชั้นสี่ค่ะ นี่คีย์การ์ดค่ะ",
       "de": "Ihr Zimmer ist im vierten Stock. Hier ist die Zimmerkarte.",
       "en": "Your room is on the fourth floor. Here is the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Quiero cambiar de habitación.",
       "¿En qué piso está mi habitación?"
      ],
      "alts": [
       "¡Muchas gracias, adiós!"
      ],
      "qAud": "audio/dlg/es/dlg-hotel-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "restaurant",
    "ico": "🍜",
    "title": "Restaurant bestellen",
    "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
    "role": "Kellnerin",
    "turns": [
     {
      "q": "¡Hola! ¿Cuántas personas son?",
      "a": "Somos dos personas.",
      "qTr": {
       "vi": "Chào anh! Anh đi mấy người ạ?",
       "th": "สวัสดีค่ะ มากี่ท่านคะ",
       "de": "Hallo! Wie viele Personen sind Sie?",
       "en": "Hello! How many people are you?"
      },
      "aTr": {
       "vi": "Chúng tôi đi hai người.",
       "th": "เรามาสองคนครับ",
       "de": "Wir sind zwei Personen.",
       "en": "We are two people."
      },
      "wrong": [
       "Somos cinco personas.",
       "Deme la carta, por favor."
      ],
      "alts": [
       "Somos dos.",
       "Dos personas."
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t1-a.mp3"
     },
     {
      "q": "Siéntense en esta mesa. Aquí está la carta.",
      "a": "Deme un tazón de phở con ternera.",
      "qTr": {
       "vi": "Anh ngồi bàn này nhé. Đây là thực đơn.",
       "th": "นั่งโต๊ะนี้ได้เลยค่ะ นี่เมนูค่ะ",
       "de": "Setzen Sie sich an diesen Tisch. Hier ist die Speisekarte.",
       "en": "Sit at this table. Here is the menu."
      },
      "aTr": {
       "vi": "Cho tôi một bát phở bò.",
       "th": "ขอเฝอเนื้อหนึ่งชามครับ",
       "de": "Geben Sie mir eine Schale Rinder-Phở.",
       "en": "Give me a bowl of beef phở."
      },
      "wrong": [
       "Deme un plato de arroz con pollo.",
       "Deme un tazón de phở con pollo."
      ],
      "alts": [
       "Un tazón de phở con ternera, por favor.",
       "Un tazón de phở con ternera, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t2-a.mp3"
     },
     {
      "q": "¿Puede comer picante?",
      "a": "No, no puedo comer picante.",
      "qTr": {
       "vi": "Anh có ăn được cay không ạ?",
       "th": "ทานเผ็ดได้ไหมคะ",
       "de": "Können Sie scharf essen?",
       "en": "Can you eat spicy food?"
      },
      "aTr": {
       "vi": "Không, tôi không ăn được cay.",
       "th": "ไม่ครับ ผมทานเผ็ดไม่ได้ครับ",
       "de": "Nein, ich kann nicht scharf essen.",
       "en": "No, I can't eat spicy food."
      },
      "wrong": [
       "Sí, como muy bien el picante.",
       "Quiero pedir un postre."
      ],
      "alts": [
       "No, no como picante."
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t3-a.mp3"
     },
     {
      "q": "¿Qué quiere beber?",
      "a": "Deme una botella de agua.",
      "qTr": {
       "vi": "Anh uống gì ạ?",
       "th": "รับเครื่องดื่มอะไรดีคะ",
       "de": "Was trinken Sie?",
       "en": "What would you like to drink?"
      },
      "aTr": {
       "vi": "Cho tôi một chai nước lọc.",
       "th": "ขอน้ำเปล่าหนึ่งขวดครับ",
       "de": "Geben Sie mir eine Flasche Wasser.",
       "en": "Give me a bottle of water."
      },
      "wrong": [
       "Deme dos botellas de cerveza.",
       "No tengo hambre."
      ],
      "alts": [
       "Una botella de agua, por favor.",
       "Una botella de agua, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t4-a.mp3"
     },
     {
      "q": "Aquí tiene su phở con ternera. ¡Buen provecho!",
      "a": "¡Gracias! La cuenta, por favor.",
      "qTr": {
       "vi": "Phở bò của anh đây ạ. Chúc anh ngon miệng!",
       "th": "เฝอเนื้อของคุณค่ะ ทานให้อร่อยนะคะ",
       "de": "Hier ist Ihr Rinder-Phở. Guten Appetit!",
       "en": "Here is your beef phở. Enjoy your meal!"
      },
      "aTr": {
       "vi": "Cảm ơn em! Cho tôi tính tiền.",
       "th": "ขอบคุณครับ เก็บเงินด้วยครับ",
       "de": "Danke! Rechnen Sie für mich ab.",
       "en": "Thank you! The bill, please."
      },
      "wrong": [
       "¡Gracias! Deme la carta, por favor.",
       "Esto está demasiado salado."
      ],
      "alts": [
       "¡Gracias! Me trae la cuenta, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t5-a.mp3"
     },
     {
      "q": "Son nueve euros.",
      "a": "¿Puedo pagar con tarjeta?",
      "qTr": {
       "vi": "Của anh hết chín euro ạ.",
       "th": "ทั้งหมดเก้ายูโรค่ะ",
       "de": "Das macht neun Euro.",
       "en": "That's nine euros."
      },
      "aTr": {
       "vi": "Tôi trả bằng thẻ được không?",
       "th": "จ่ายด้วยบัตรได้ไหมครับ",
       "de": "Kann ich mit Karte zahlen?",
       "en": "Can I pay by card?"
      },
      "wrong": [
       "Pago en efectivo.",
       "¡Está muy rico, gracias!"
      ],
      "alts": [
       "¿Puedo pagar con tarjeta de crédito?",
       "¿Se puede pagar con tarjeta?"
      ],
      "qAud": "audio/dlg/es/dlg-restaurant-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-restaurant-t6-a.mp3"
     }
    ]
   },
   {
    "id": "markt",
    "ico": "🥭",
    "title": "Markt – Feilschen",
    "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
    "role": "Verkäuferin",
    "turns": [
     {
      "q": "¡Hola! ¿Qué desea?",
      "a": "¿Cuánto cuesta el kilo de estos mangos?",
      "qTr": {
       "vi": "Em ơi, em mua gì?",
       "th": "น้องคะ รับอะไรดีคะ",
       "de": "Hallo! Was kaufen Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Xoài này bao nhiêu tiền một cân?",
       "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
       "de": "Wie viel kostet ein Kilo von diesen Mangos?",
       "en": "How much is a kilo of these mangoes?"
      },
      "wrong": [
       "¿Cuánto cuesta la caja de estos mangos?",
       "¿Tiene mangos?"
      ],
      "alts": [
       "¿A cuánto está el kilo de estos mangos?"
      ],
      "qAud": "audio/dlg/es/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t1-a.mp3"
     },
     {
      "q": "Cinco euros el kilo.",
      "a": "¡Es muy caro! ¿Me hace un descuento?",
      "qTr": {
       "vi": "Năm euro một cân.",
       "th": "กิโลละห้ายูโรค่ะ",
       "de": "Fünf Euro das Kilo.",
       "en": "Five euros a kilo."
      },
      "aTr": {
       "vi": "Đắt quá! Bớt cho em được không?",
       "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
       "de": "Das ist sehr teuer! Machen Sie mir einen Rabatt?",
       "en": "That's very expensive! Can you give me a discount?"
      },
      "wrong": [
       "¡Es muy barato! Compro diez kilos.",
       "Está bien, me llevo un kilo."
      ],
      "alts": [
       "¡Es muy caro! ¿Me puede hacer un descuento?"
      ],
      "qAud": "audio/dlg/es/dlg-markt-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t2-a.mp3"
     },
     {
      "q": "¿Y cuánto me ofrece?",
      "a": "¿Me lo deja en cuatro euros?",
      "qTr": {
       "vi": "Thế em trả bao nhiêu?",
       "th": "แล้วจะให้เท่าไหร่คะ",
       "de": "Und wie viel zahlen Sie?",
       "en": "And how much will you offer?"
      },
      "aTr": {
       "vi": "Bốn euro được không chị?",
       "th": "สี่ยูโรได้ไหมครับ",
       "de": "Geht es für vier Euro?",
       "en": "Can you do four euros?"
      },
      "wrong": [
       "¿Me lo deja en diez euros?",
       "No tengo cambio."
      ],
      "alts": [
       "¿Cuatro euros, puede ser?"
      ],
      "qAud": "audio/dlg/es/dlg-markt-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t3-a.mp3"
     },
     {
      "q": "Está bien, cuatro euros el kilo. ¿Cuántos kilos quiere?",
      "a": "Deme dos kilos.",
      "qTr": {
       "vi": "Thôi được, bốn euro một cân. Em lấy mấy cân?",
       "th": "ก็ได้ค่ะ สี่ยูโรต่อกิโลค่ะ รับกี่กิโลคะ",
       "de": "Na gut, vier Euro das Kilo. Wie viele Kilo möchten Sie?",
       "en": "All right, four euros a kilo. How many kilos would you like?"
      },
      "aTr": {
       "vi": "Cho em hai cân.",
       "th": "ขอสองกิโลครับ",
       "de": "Geben Sie mir zwei Kilo.",
       "en": "Give me two kilos."
      },
      "wrong": [
       "Deme dos.",
       "Solo estoy mirando."
      ],
      "alts": [
       "Dos kilos, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-markt-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t4-a.mp3"
     },
     {
      "q": "Aquí tiene. Son ocho euros en total.",
      "a": "¿Me da una bolsa?",
      "qTr": {
       "vi": "Của em đây. Tất cả tám euro.",
       "th": "นี่ค่ะ ทั้งหมดแปดยูโรค่ะ",
       "de": "Hier, für Sie. Zusammen sind es acht Euro.",
       "en": "Here you are. That's eight euros altogether."
      },
      "aTr": {
       "vi": "Chị cho em xin một cái túi được không?",
       "th": "ขอถุงหนึ่งใบได้ไหมครับ",
       "de": "Können Sie mir eine Tüte geben?",
       "en": "Can I have a bag?"
      },
      "wrong": [
       "¿Me da una cuchara?",
       "No necesito una bolsa."
      ],
      "alts": [
       "¿Me da una bolsa, por favor?"
      ],
      "qAud": "audio/dlg/es/dlg-markt-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t5-a.mp3"
     },
     {
      "q": "Claro, aquí tiene la bolsa. ¡Gracias!",
      "a": "¡Gracias, hasta la próxima!",
      "qTr": {
       "vi": "Được, túi đây. Cảm ơn em nhé!",
       "th": "ได้ค่ะ นี่ถุงค่ะ ขอบคุณค่ะ",
       "de": "Natürlich, hier ist die Tüte. Danke!",
       "en": "Sure, here is the bag. Thank you!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, hẹn gặp lại!",
       "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
       "de": "Danke, bis zum nächsten Mal!",
       "en": "Thank you, see you next time!"
      },
      "wrong": [
       "¡Gracias, los mangos están muy ricos!",
       "Estos mangos están muy ácidos."
      ],
      "alts": [
       "¡Gracias, hasta luego!"
      ],
      "qAud": "audio/dlg/es/dlg-markt-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-markt-t6-a.mp3"
     }
    ]
   },
   {
    "id": "apotheke",
    "ico": "💊",
    "title": "Apotheke / Arzt",
    "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
    "role": "Apothekerin",
    "turns": [
     {
      "q": "¡Hola! ¿Qué necesita?",
      "a": "Me duele la cabeza y tengo fiebre.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi bị đau đầu và sốt.",
       "th": "ผมปวดหัวและมีไข้ครับ",
       "de": "Ich habe Kopfschmerzen und Fieber.",
       "en": "I have a headache and a fever."
      },
      "wrong": [
       "Me duele el estómago y tengo tos.",
       "Me duele una muela."
      ],
      "alts": [
       "Tengo dolor de cabeza y fiebre."
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t1-a.mp3"
     },
     {
      "q": "¿Desde cuándo está así?",
      "a": "Desde ayer.",
      "qTr": {
       "vi": "Anh bị như thế từ bao giờ?",
       "th": "เป็นแบบนี้ตั้งแต่เมื่อไหร่คะ",
       "de": "Seit wann geht es Ihnen so?",
       "en": "Since when have you been like this?"
      },
      "aTr": {
       "vi": "Từ hôm qua.",
       "th": "ตั้งแต่เมื่อวานครับ",
       "de": "Seit gestern.",
       "en": "Since yesterday."
      },
      "wrong": [
       "Desde el mes pasado.",
       "Desde esta mañana."
      ],
      "alts": [
       "Desde el día de ayer."
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t2-a.mp3"
     },
     {
      "q": "¿Es alérgico a algún medicamento?",
      "a": "No, no soy alérgico a ningún medicamento.",
      "qTr": {
       "vi": "Anh có bị dị ứng thuốc không?",
       "th": "คุณแพ้ยาไหมคะ",
       "de": "Sind Sie gegen ein Medikament allergisch?",
       "en": "Are you allergic to any medicine?"
      },
      "aTr": {
       "vi": "Không, tôi không bị dị ứng thuốc.",
       "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
       "de": "Nein, ich bin gegen kein Medikament allergisch.",
       "en": "No, I am not allergic to any medicine."
      },
      "wrong": [
       "Sí, soy alérgico a los antibióticos.",
       "No lo sé."
      ],
      "alts": [
       "No, no tengo alergia a ningún medicamento."
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t3-a.mp3"
     },
     {
      "q": "Tome este medicamento. Una pastilla cada vez.",
      "a": "¿Cuántas veces al día lo tomo?",
      "qTr": {
       "vi": "Anh uống thuốc này nhé. Mỗi lần một viên.",
       "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ดค่ะ",
       "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette.",
       "en": "Take this medicine. One tablet each time."
      },
      "aTr": {
       "vi": "Tôi uống mấy lần một ngày?",
       "th": "ผมต้องทานวันละกี่ครั้งครับ",
       "de": "Wie oft am Tag nehme ich es?",
       "en": "How many times a day do I take it?"
      },
      "wrong": [
       "¿Cuántas pastillas tomo cada vez?",
       "¿Este medicamento es amargo?"
      ],
      "alts": [
       "¿Cuántas veces al día tengo que tomarlo?"
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t4-a.mp3"
     },
     {
      "q": "Dos veces al día, después de comer.",
      "a": "Entendido. ¿Cuánto cuesta este medicamento?",
      "qTr": {
       "vi": "Mỗi ngày hai lần, sau khi ăn.",
       "th": "วันละสองครั้ง หลังอาหารค่ะ",
       "de": "Zweimal am Tag, nach dem Essen.",
       "en": "Twice a day, after eating."
      },
      "aTr": {
       "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
       "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
       "de": "Verstanden. Wie viel kostet dieses Medikament?",
       "en": "Understood. How much is this medicine?"
      },
      "wrong": [
       "Entendido. ¿Dónde está el médico?",
       "Todavía no lo entiendo. ¿Puede repetirlo?"
      ],
      "alts": [
       "Entendido. ¿Cuánto es este medicamento?"
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t5-a.mp3"
     },
     {
      "q": "Son seis euros.",
      "a": "Aquí tiene el dinero. ¡Gracias!",
      "qTr": {
       "vi": "Sáu euro ạ.",
       "th": "หกยูโรค่ะ",
       "de": "Das macht sechs Euro.",
       "en": "That's six euros."
      },
      "aTr": {
       "vi": "Đây là tiền. Cảm ơn chị!",
       "th": "นี่เงินครับ ขอบคุณครับ",
       "de": "Hier ist das Geld. Danke!",
       "en": "Here is the money. Thank you!"
      },
      "wrong": [
       "No tengo efectivo.",
       "Quiero ver al médico."
      ],
      "alts": [
       "Aquí está el dinero. ¡Gracias!"
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-apotheke-t6-a.mp3"
     }
    ]
   },
   {
    "id": "weg",
    "ico": "🧭",
    "title": "Weg fragen",
    "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
    "role": "Passantin",
    "turns": [
     {
      "q": "¿Necesita ayuda?",
      "a": "Disculpe, ¿dónde está la estación de tren?",
      "qTr": {
       "vi": "Em cần giúp gì không?",
       "th": "ต้องการความช่วยเหลือไหมคะ",
       "de": "Brauchen Sie Hilfe?",
       "en": "Do you need help?"
      },
      "aTr": {
       "vi": "Chị ơi, nhà ga ở đâu ạ?",
       "th": "ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ",
       "de": "Entschuldigung, wo ist der Bahnhof?",
       "en": "Excuse me, where is the train station?"
      },
      "wrong": [
       "Disculpe, ¿dónde está la estación de autobuses?",
       "Disculpe, ¿qué hora es?"
      ],
      "alts": [
       "Perdone, ¿dónde está la estación de tren?"
      ],
      "qAud": "audio/dlg/es/dlg-weg-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-weg-t1-a.mp3"
     },
     {
      "q": "Siga recto y luego gire a la izquierda en el cruce.",
      "a": "¿Recto y luego a la izquierda en el cruce, verdad?",
      "qTr": {
       "vi": "Em đi thẳng, rồi rẽ trái ở ngã tư.",
       "th": "เดินตรงไป แล้วเลี้ยวซ้ายที่สี่แยกค่ะ",
       "de": "Gehen Sie geradeaus, dann biegen Sie an der Kreuzung links ab.",
       "en": "Go straight, then turn left at the intersection."
      },
      "aTr": {
       "vi": "Đi thẳng, rồi rẽ trái ở ngã tư, đúng không chị?",
       "th": "ตรงไป แล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ",
       "de": "Geradeaus, dann an der Kreuzung links ab, richtig?",
       "en": "Straight, then left at the intersection, right?"
      },
      "wrong": [
       "¿Recto y luego a la derecha en el cruce, verdad?",
       "¿Recto hasta la estación de tren, verdad?"
      ],
      "alts": [
       "Recto y después a la izquierda en el cruce, ¿verdad?"
      ],
      "qAud": "audio/dlg/es/dlg-weg-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-weg-t2-a.mp3"
     },
     {
      "q": "Sí, así es.",
      "a": "¿Está lejos la estación de tren desde aquí?",
      "qTr": {
       "vi": "Đúng rồi.",
       "th": "ใช่ค่ะ",
       "de": "Ja, genau so.",
       "en": "Yes, that's right."
      },
      "aTr": {
       "vi": "Từ đây đến nhà ga có xa không chị?",
       "th": "จากที่นี่ไปสถานีรถไฟไกลไหมครับ",
       "de": "Ist der Bahnhof von hier weit?",
       "en": "Is the train station far from here?"
      },
      "wrong": [
       "¿Está lejos el aeropuerto desde aquí?",
       "¿A qué hora sale el tren?"
      ],
      "alts": [
       "¿La estación de tren está lejos de aquí?"
      ],
      "qAud": "audio/dlg/es/dlg-weg-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-weg-t3-a.mp3"
     },
     {
      "q": "No está lejos, unos diez minutos a pie.",
      "a": "Puedo ir a pie. ¡Gracias!",
      "qTr": {
       "vi": "Không xa, đi bộ khoảng mười phút.",
       "th": "ไม่ไกลค่ะ เดินประมาณสิบนาทีค่ะ",
       "de": "Nicht weit, zu Fuß etwa zehn Minuten.",
       "en": "Not far, about ten minutes on foot."
      },
      "aTr": {
       "vi": "Em đi bộ được. Cảm ơn chị!",
       "th": "ผมเดินไปได้ครับ ขอบคุณครับ",
       "de": "Ich kann zu Fuß gehen. Danke!",
       "en": "I can walk. Thank you!"
      },
      "wrong": [
       "Puedo ir en taxi. ¡Gracias!",
       "Es muy lejos, iré en taxi. ¡Gracias!"
      ],
      "alts": [
       "Puedo ir caminando. ¡Gracias!"
      ],
      "qAud": "audio/dlg/es/dlg-weg-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-weg-t4-a.mp3"
     },
     {
      "q": "De nada, ¡buen viaje!",
      "a": "¡Gracias, adiós!",
      "qTr": {
       "vi": "Không có gì, chúc em đi vui vẻ!",
       "th": "ไม่เป็นไรค่ะ ขอให้เดินทางสนุกนะคะ",
       "de": "Keine Ursache, gute Reise!",
       "en": "You're welcome, have a good trip!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "de": "Danke, auf Wiedersehen!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Perdone, no entiendo.",
       "La estación está cerrada."
      ],
      "alts": [
       "¡Muchas gracias, adiós!"
      ],
      "qAud": "audio/dlg/es/dlg-weg-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "friseur",
    "ico": "💇",
    "title": "Friseur",
    "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
    "role": "Friseurin",
    "turns": [
     {
      "q": "¡Hola! ¿Qué desea?",
      "a": "Quiero cortarme el pelo.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ รับอะไรดีคะ",
       "de": "Hallo! Was möchten Sie?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt tóc.",
       "th": "ผมต้องการตัดผมครับ",
       "de": "Ich möchte mir die Haare schneiden lassen.",
       "en": "I want to get a haircut."
      },
      "wrong": [
       "Quiero teñirme el pelo.",
       "Quiero lavarme el pelo."
      ],
      "alts": [
       "Quiero un corte de pelo."
      ],
      "qAud": "audio/dlg/es/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t1-a.mp3"
     },
     {
      "q": "¿Tiene cita previa?",
      "a": "No, no tengo cita previa.",
      "qTr": {
       "vi": "Anh có đặt lịch trước không ạ?",
       "th": "คุณจองคิวไว้ไหมคะ",
       "de": "Haben Sie einen Termin?",
       "en": "Do you have an appointment?"
      },
      "aTr": {
       "vi": "Không, tôi không đặt lịch trước.",
       "th": "ไม่ครับ ผมไม่ได้จองคิวไว้ครับ",
       "de": "Nein, ich habe keinen Termin.",
       "en": "No, I don't have an appointment."
      },
      "wrong": [
       "Sí, tengo cita a las tres.",
       "Llevo mucho tiempo esperando."
      ],
      "alts": [
       "No, no tengo cita."
      ],
      "qAud": "audio/dlg/es/dlg-friseur-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t2-a.mp3"
     },
     {
      "q": "¿Lo quiere corto o largo?",
      "a": "Lo quiero un poco más corto.",
      "qTr": {
       "vi": "Anh muốn cắt ngắn hay để dài?",
       "th": "ต้องการตัดสั้นหรือไว้ยาวคะ",
       "de": "Möchten Sie es kurz oder lang?",
       "en": "Would you like it short or long?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt ngắn một chút.",
       "th": "ผมต้องการตัดสั้นนิดหน่อยครับ",
       "de": "Ich möchte es etwas kürzer.",
       "en": "I want it a little shorter."
      },
      "wrong": [
       "Lo quiero un poco más largo.",
       "Lo quiero igual que ahora."
      ],
      "alts": [
       "Un poco más corto, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-friseur-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t3-a.mp3"
     },
     {
      "q": "¿Quiere lavarse el pelo también?",
      "a": "Sí, láveme el pelo también.",
      "qTr": {
       "vi": "Anh có muốn gội đầu không ạ?",
       "th": "สระผมด้วยไหมคะ",
       "de": "Möchten Sie auch die Haare waschen?",
       "en": "Would you like your hair washed too?"
      },
      "aTr": {
       "vi": "Có, cho tôi gội đầu.",
       "th": "ครับ สระผมด้วยครับ",
       "de": "Ja, waschen Sie mir auch die Haare.",
       "en": "Yes, wash my hair too."
      },
      "wrong": [
       "No, solo cortar.",
       "Sí, pero corte primero."
      ],
      "alts": [
       "Sí, y láveme el pelo también."
      ],
      "qAud": "audio/dlg/es/dlg-friseur-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t4-a.mp3"
     },
     {
      "q": "Ya está. ¿Le gusta?",
      "a": "¡Muy bien! ¿Cuánto es?",
      "qTr": {
       "vi": "Xong rồi ạ. Anh thấy được không?",
       "th": "เสร็จแล้วค่ะ ถูกใจไหมคะ",
       "de": "Fertig. Gefällt es Ihnen?",
       "en": "All done. Do you like it?"
      },
      "aTr": {
       "vi": "Đẹp lắm! Bao nhiêu tiền ạ?",
       "th": "สวยมากครับ เท่าไหร่ครับ",
       "de": "Sehr schön! Wie viel macht es?",
       "en": "Very nice! How much is it?"
      },
      "wrong": [
       "¡Muy bien! ¡Hasta la próxima!",
       "Quiero cortarlo otra vez."
      ],
      "alts": [
       "¡Muy bien! ¿Cuánto le debo?"
      ],
      "qAud": "audio/dlg/es/dlg-friseur-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t5-a.mp3"
     },
     {
      "q": "Son diez euros.",
      "a": "Aquí tiene. ¡El pelo quedó muy bien, gracias!",
      "qTr": {
       "vi": "Của anh hết mười euro ạ.",
       "th": "ทั้งหมดสิบยูโรค่ะ",
       "de": "Das macht zehn Euro.",
       "en": "That's ten euros."
      },
      "aTr": {
       "vi": "Đây là tiền. Tóc đẹp quá, cảm ơn em!",
       "th": "นี่เงินครับ ผมสวยมาก ขอบคุณครับ",
       "de": "Hier ist das Geld. Die Haare sind sehr schön, danke!",
       "en": "Here is the money. The hair looks great, thank you!"
      },
      "wrong": [
       "Aquí tiene. Quiero cambiar de peinado.",
       "¿Puedo pagar con tarjeta?"
      ],
      "alts": [
       "Aquí tiene. ¡Qué bien ha quedado el pelo, gracias!"
      ],
      "qAud": "audio/dlg/es/dlg-friseur-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-friseur-t6-a.mp3"
     }
    ]
   },
   {
    "id": "post",
    "ico": "📦",
    "title": "Post – Paket schicken",
    "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
    "role": "Postangestellte",
    "turns": [
     {
      "q": "¡Hola! ¿Qué necesita?",
      "a": "Quiero enviar esto a Alemania.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "de": "Hallo! Was brauchen Sie?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi cái này về Đức.",
       "th": "ผมต้องการส่งสิ่งนี้ไปเยอรมนีครับ",
       "de": "Ich möchte das nach Deutschland schicken.",
       "en": "I want to send this to Germany."
      },
      "wrong": [
       "Quiero enviar esto a Estados Unidos.",
       "Quiero comprar sellos."
      ],
      "alts": [
       "Quiero mandar esto a Alemania."
      ],
      "qAud": "audio/dlg/es/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t1-a.mp3"
     },
     {
      "q": "¿Lo quiere enviar normal o urgente?",
      "a": "Quiero enviarlo normal.",
      "qTr": {
       "vi": "Anh muốn gửi thường hay gửi nhanh?",
       "th": "จะส่งแบบธรรมดาหรือแบบด่วนคะ",
       "de": "Möchten Sie es normal oder schnell schicken?",
       "en": "Do you want to send it regular or express?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi thường.",
       "th": "ผมต้องการส่งแบบธรรมดาครับ",
       "de": "Ich möchte es normal schicken.",
       "en": "I want to send it regular."
      },
      "wrong": [
       "Quiero enviarlo urgente.",
       "Todavía no lo he embalado."
      ],
      "alts": [
       "Normal, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-post-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t2-a.mp3"
     },
     {
      "q": "El envío normal es más barato.",
      "a": "¿Cuánto cuesta el envío?",
      "qTr": {
       "vi": "Gửi thường thì rẻ hơn.",
       "th": "ส่งแบบธรรมดาถูกกว่าค่ะ",
       "de": "Normal schicken ist billiger.",
       "en": "Sending it regular is cheaper."
      },
      "aTr": {
       "vi": "Phí gửi bao nhiêu tiền?",
       "th": "ค่าส่งเท่าไหร่ครับ",
       "de": "Wie viel kostet der Versand?",
       "en": "How much is the shipping?"
      },
      "wrong": [
       "¿Cuánto cuesta el envío urgente?",
       "¿A qué hora abre correos?"
      ],
      "alts": [
       "¿Cuánto es el envío?"
      ],
      "qAud": "audio/dlg/es/dlg-post-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t3-a.mp3"
     },
     {
      "q": "Son cincuenta euros.",
      "a": "¿Cuánto tiempo tarda?",
      "qTr": {
       "vi": "Năm mươi euro ạ.",
       "th": "ห้าสิบยูโรค่ะ",
       "de": "Das macht fünfzig Euro.",
       "en": "That's fifty euros."
      },
      "aTr": {
       "vi": "Gửi mất bao lâu?",
       "th": "ใช้เวลานานเท่าไหร่ครับ",
       "de": "Wie lange dauert es?",
       "en": "How long does it take?"
      },
      "wrong": [
       "¿Cuánto cuesta enviarlo?",
       "Necesito una caja."
      ],
      "alts": [
       "¿Cuánto tarda en llegar?"
      ],
      "qAud": "audio/dlg/es/dlg-post-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t4-a.mp3"
     },
     {
      "q": "Unas dos semanas. Escriba la dirección aquí.",
      "a": "Sí, la escribo ahora mismo.",
      "qTr": {
       "vi": "Khoảng hai tuần. Anh viết địa chỉ vào đây nhé.",
       "th": "ประมาณสองสัปดาห์ค่ะ เขียนที่อยู่ตรงนี้นะคะ",
       "de": "Etwa zwei Wochen. Schreiben Sie die Adresse hierhin.",
       "en": "About two weeks. Write the address here."
      },
      "aTr": {
       "vi": "Vâng, tôi viết ngay.",
       "th": "ครับ ผมจะเขียนเดี๋ยวนี้ครับ",
       "de": "Ja, ich schreibe sie sofort.",
       "en": "Yes, I'll write it right now."
      },
      "wrong": [
       "Sí, lo firmo ahora mismo.",
       "No tengo la dirección."
      ],
      "alts": [
       "Sí, la escribo ahora."
      ],
      "qAud": "audio/dlg/es/dlg-post-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t5-a.mp3"
     },
     {
      "q": "Listo. ¿Paga en efectivo o con tarjeta?",
      "a": "Pago en efectivo.",
      "qTr": {
       "vi": "Xong rồi ạ. Anh trả tiền mặt hay thẻ?",
       "th": "เรียบร้อยค่ะ จ่ายเงินสดหรือบัตรคะ",
       "de": "Fertig. Zahlen Sie bar oder mit Karte?",
       "en": "All done. Will you pay cash or by card?"
      },
      "aTr": {
       "vi": "Tôi trả tiền mặt.",
       "th": "ผมจ่ายเงินสดครับ",
       "de": "Ich zahle bar.",
       "en": "I'll pay cash."
      },
      "wrong": [
       "Pago con tarjeta.",
       "Necesito enviar una carta."
      ],
      "alts": [
       "En efectivo, por favor."
      ],
      "qAud": "audio/dlg/es/dlg-post-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-post-t6-a.mp3"
     }
    ]
   },
   {
    "id": "einladung",
    "ico": "💌",
    "title": "Einladung & Smalltalk",
    "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
    "role": "Bekannte",
    "turns": [
     {
      "q": "¿Estás libre este fin de semana?",
      "a": "Sí, estoy libre.",
      "qTr": {
       "vi": "Cuối tuần này bạn có rảnh không?",
       "th": "สุดสัปดาห์นี้คุณว่างไหมคะ",
       "de": "Hast du dieses Wochenende Zeit?",
       "en": "Are you free this weekend?"
      },
      "aTr": {
       "vi": "Có, mình rảnh.",
       "th": "ครับ ผมว่างครับ",
       "de": "Ja, ich habe Zeit.",
       "en": "Yes, I'm free."
      },
      "wrong": [
       "No, estoy ocupado.",
       "No lo sé."
      ],
      "alts": [
       "Sí, tengo tiempo libre."
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t1-a.mp3"
     },
     {
      "q": "¿Tomamos un café?",
      "a": "¡Vale, buena idea!",
      "qTr": {
       "vi": "Mình đi uống cà phê nhé?",
       "th": "ไปดื่มกาแฟกันไหมคะ",
       "de": "Trinken wir einen Kaffee?",
       "en": "Shall we have a coffee?"
      },
      "aTr": {
       "vi": "Được, ý kiến hay!",
       "th": "ได้ครับ ความคิดดีครับ",
       "de": "Gerne, gute Idee!",
       "en": "Sure, good idea!"
      },
      "wrong": [
       "No, no me gusta el café.",
       "Tengo que ir a trabajar."
      ],
      "alts": [
       "¡Sí, buena idea!"
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t2-a.mp3"
     },
     {
      "q": "¿El sábado a las siete de la tarde?",
      "a": "Vale, el sábado a las siete de la tarde.",
      "qTr": {
       "vi": "Bảy giờ tối thứ Bảy được không?",
       "th": "วันเสาร์หนึ่งทุ่มได้ไหมคะ",
       "de": "Samstag um sieben Uhr abends?",
       "en": "Saturday at seven in the evening?"
      },
      "aTr": {
       "vi": "Được, bảy giờ tối thứ Bảy.",
       "th": "ได้ครับ วันเสาร์หนึ่งทุ่มครับ",
       "de": "Gerne, Samstag um sieben Uhr abends.",
       "en": "Sure, Saturday at seven in the evening."
      },
      "wrong": [
       "Vale, el viernes a las ocho de la tarde.",
       "El sábado voy a Hanói."
      ],
      "alts": [
       "De acuerdo, el sábado a las siete de la tarde."
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t3-a.mp3"
     },
     {
      "q": "¿Dónde quedamos?",
      "a": "Quedamos en la cafetería cerca del lago.",
      "qTr": {
       "vi": "Mình gặp nhau ở đâu?",
       "th": "เจอกันที่ไหนดีคะ",
       "de": "Wo treffen wir uns?",
       "en": "Where shall we meet?"
      },
      "aTr": {
       "vi": "Mình gặp nhau ở quán cà phê gần hồ nhé.",
       "th": "เจอกันที่ร้านกาแฟใกล้ทะเลสาบนะครับ",
       "de": "Wir treffen uns im Café in der Nähe des Sees.",
       "en": "Let's meet at the café near the lake."
      },
      "wrong": [
       "Quedamos en la cafetería cerca del mercado.",
       "Todavía no he tomado café."
      ],
      "alts": [
       "Nos vemos en la cafetería cerca del lago."
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t4-a.mp3"
     },
     {
      "q": "¿Cuánto tiempo llevas en Vietnam?",
      "a": "Llevo dos meses en Vietnam.",
      "qTr": {
       "vi": "Bạn đến Việt Nam bao lâu rồi?",
       "th": "คุณมาเวียดนามนานแค่ไหนแล้วคะ",
       "de": "Wie lange bist du schon in Vietnam?",
       "en": "How long have you been in Vietnam?"
      },
      "aTr": {
       "vi": "Mình đến Việt Nam được hai tháng rồi.",
       "th": "ผมมาเวียดนามได้สองเดือนแล้วครับ",
       "de": "Ich bin seit zwei Monaten in Vietnam.",
       "en": "I have been in Vietnam for two months."
      },
      "wrong": [
       "Llevo dos años en Vietnam.",
       "Me gusta la comida vietnamita."
      ],
      "alts": [
       "Hace dos meses que estoy en Vietnam."
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t5-a.mp3"
     },
     {
      "q": "¡Qué bien! ¡Nos vemos el sábado!",
      "a": "¡Nos vemos el sábado!",
      "qTr": {
       "vi": "Hay quá! Hẹn gặp bạn vào thứ Bảy nhé!",
       "th": "เยี่ยมเลยค่ะ แล้วเจอกันวันเสาร์นะคะ",
       "de": "Wie schön! Wir sehen uns am Samstag!",
       "en": "Great! See you on Saturday!"
      },
      "aTr": {
       "vi": "Hẹn gặp lại bạn vào thứ Bảy!",
       "th": "แล้วเจอกันวันเสาร์ครับ",
       "de": "Wir sehen uns am Samstag!",
       "en": "See you on Saturday!"
      },
      "wrong": [
       "¡Nos vemos el domingo!",
       "Tengo que irme ya."
      ],
      "alts": [
       "¡Hasta el sábado!"
      ],
      "qAud": "audio/dlg/es/dlg-einladung-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-einladung-t6-a.mp3"
     }
    ]
   },
   {
    "id": "notfall",
    "ico": "🆘",
    "title": "Notfall – Hilfe holen",
    "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
    "role": "Passantin / Helferin",
    "turns": [
     {
      "q": "¿Qué ha pasado?",
      "a": "¡Ayúdeme, por favor! Mi amiga se ha caído.",
      "qTr": {
       "vi": "Có chuyện gì thế em?",
       "th": "เกิดอะไรขึ้นคะ",
       "de": "Was ist passiert?",
       "en": "What happened?"
      },
      "aTr": {
       "vi": "Chị ơi, giúp em với! Bạn em bị ngã.",
       "th": "ช่วยด้วยครับ เพื่อนผมล้มครับ",
       "de": "Helfen Sie mir! Meine Freundin ist gestürzt.",
       "en": "Help me, please! My friend has fallen."
      },
      "wrong": [
       "¡Ayúdeme, por favor! He perdido la cartera.",
       "No ha pasado nada, mi amiga está bien."
      ],
      "alts": [
       "¡Ayuda, por favor! Mi amiga se ha caído."
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t1-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t1-a.mp3"
     },
     {
      "q": "¿Dónde se ha caído su amiga?",
      "a": "Mi amiga se ha caído delante del hotel.",
      "qTr": {
       "vi": "Bạn em ngã ở đâu?",
       "th": "เพื่อนคุณล้มที่ไหนคะ",
       "de": "Wo ist Ihre Freundin gestürzt?",
       "en": "Where did your friend fall?"
      },
      "aTr": {
       "vi": "Bạn em ngã ở trước cửa khách sạn.",
       "th": "เพื่อนผมล้มอยู่หน้าโรงแรมครับ",
       "de": "Meine Freundin ist vor dem Hotel gestürzt.",
       "en": "My friend fell in front of the hotel."
      },
      "wrong": [
       "Mi amiga se ha caído delante de la estación.",
       "Mi amiga ya ha vuelto al hotel."
      ],
      "alts": [
       "Delante del hotel."
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t2-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t2-a.mp3"
     },
     {
      "q": "¿Le duele algo a su amiga?",
      "a": "Sí, le duele la pierna.",
      "qTr": {
       "vi": "Bạn em có đau không?",
       "th": "เพื่อนคุณเจ็บไหมคะ",
       "de": "Hat Ihre Freundin Schmerzen?",
       "en": "Is your friend in pain?"
      },
      "aTr": {
       "vi": "Có, bạn em đau chân.",
       "th": "ครับ เพื่อนผมเจ็บขาครับ",
       "de": "Ja, ihr Bein tut weh.",
       "en": "Yes, her leg hurts."
      },
      "wrong": [
       "Sí, le duele el brazo.",
       "No, mi amiga solo está cansada."
      ],
      "alts": [
       "Sí, le duele una pierna."
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t3-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t3-a.mp3"
     },
     {
      "q": "¿Quiere que llame a una ambulancia?",
      "a": "Sí, llame a una ambulancia, por favor.",
      "qTr": {
       "vi": "Em muốn chị gọi xe cấp cứu không?",
       "th": "ให้ฉันเรียกรถพยาบาลไหมคะ",
       "de": "Soll ich einen Krankenwagen rufen?",
       "en": "Do you want me to call an ambulance?"
      },
      "aTr": {
       "vi": "Vâng, chị gọi xe cấp cứu giúp em.",
       "th": "ครับ ช่วยเรียกรถพยาบาลให้ผมด้วยครับ",
       "de": "Ja, rufen Sie für mich einen Krankenwagen.",
       "en": "Yes, please call an ambulance."
      },
      "wrong": [
       "No, no hace falta una ambulancia.",
       "Quiero llamar a un taxi."
      ],
      "alts": [
       "Sí, llame a una ambulancia."
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t4-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t4-a.mp3"
     },
     {
      "q": "La ambulancia está en camino. Quédese con su amiga.",
      "a": "Sí, me quedo aquí. ¿Cuánto tardará la ambulancia?",
      "qTr": {
       "vi": "Xe cấp cứu đang đến. Em ở lại với bạn nhé.",
       "th": "รถพยาบาลกำลังมาค่ะ อยู่กับเพื่อนไว้นะคะ",
       "de": "Der Krankenwagen ist unterwegs. Bleiben Sie bei Ihrer Freundin.",
       "en": "The ambulance is on its way. Stay with your friend."
      },
      "aTr": {
       "vi": "Vâng, em ở lại đây. Bao lâu thì xe cấp cứu đến?",
       "th": "ครับ ผมจะอยู่ที่นี่ครับ รถพยาบาลจะมาถึงอีกนานไหมครับ",
       "de": "Ja, ich bleibe hier. Wie lange dauert es, bis der Krankenwagen kommt?",
       "en": "Yes, I'll stay here. How long until the ambulance arrives?"
      },
      "wrong": [
       "Sí, me quedo aquí. ¿Dónde está el hospital?",
       "No, tengo que irme ahora mismo."
      ],
      "alts": [
       "Sí, me quedo aquí. ¿Cuánto tarda la ambulancia?"
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t5-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t5-a.mp3"
     },
     {
      "q": "Unos cinco minutos más.",
      "a": "¡Muchas gracias!",
      "qTr": {
       "vi": "Khoảng năm phút nữa.",
       "th": "อีกประมาณห้านาทีค่ะ",
       "de": "Noch etwa fünf Minuten.",
       "en": "About five more minutes."
      },
      "aTr": {
       "vi": "Cảm ơn chị nhiều!",
       "th": "ขอบคุณมากครับ",
       "de": "Vielen Dank!",
       "en": "Thank you very much!"
      },
      "wrong": [
       "Cinco minutos es demasiado.",
       "Ya no necesito ayuda."
      ],
      "alts": [
       "¡Gracias!"
      ],
      "qAud": "audio/dlg/es/dlg-notfall-t6-q.mp3",
      "aAud": "audio/dlg/es/dlg-notfall-t6-a.mp3"
     }
    ]
   }
  ],
  "de": [
   {
    "id": "hotel",
    "ico": "🏨",
    "title": "Hotel-Check-in",
    "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
    "role": "Rezeptionistin",
    "turns": [
     {
      "q": "Hallo! Haben Sie ein Zimmer reserviert?",
      "a": "Ja, ich habe ein Zimmer reserviert.",
      "qTr": {
       "vi": "Chào anh! Anh có đặt phòng không ạ?",
       "th": "สวัสดีค่ะ คุณจองห้องไว้ไหมคะ",
       "es": "¡Hola! ¿Tiene una reserva?",
       "en": "Hello! Do you have a reservation?"
      },
      "aTr": {
       "vi": "Có, tôi có đặt phòng.",
       "th": "ครับ ผมจองห้องไว้ครับ",
       "es": "Sí, tengo una reserva.",
       "en": "Yes, I have a reservation."
      },
      "wrong": [
       "Nein, ich möchte ein Zimmer reservieren.",
       "Ich habe noch kein Zimmer reserviert."
      ],
      "alts": [
       "Ja, ich habe ein Zimmer gebucht.",
       "Ja, ich habe reserviert."
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-hotel-t1-a.mp3"
     },
     {
      "q": "Darf ich Ihren Reisepass ansehen?",
      "a": "Hier ist mein Reisepass.",
      "qTr": {
       "vi": "Anh cho em xem hộ chiếu được không ạ?",
       "th": "ขอดูหนังสือเดินทางหน่อยได้ไหมคะ",
       "es": "¿Me deja ver su pasaporte?",
       "en": "May I see your passport?"
      },
      "aTr": {
       "vi": "Đây là hộ chiếu của tôi.",
       "th": "นี่คือหนังสือเดินทางของผมครับ",
       "es": "Aquí está mi pasaporte.",
       "en": "Here is my passport."
      },
      "wrong": [
       "Ich habe meinen Reisepass nicht dabei.",
       "Hier ist mein Schlüssel."
      ],
      "alts": [
       "Mein Reisepass ist hier.",
       "Hier ist mein Pass."
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-hotel-t2-a.mp3"
     },
     {
      "q": "Wie viele Nächte bleiben Sie?",
      "a": "Ich bleibe drei Nächte.",
      "qTr": {
       "vi": "Anh ở lại mấy đêm ạ?",
       "th": "คุณจะพักกี่คืนคะ",
       "es": "¿Cuántas noches se va a quedar?",
       "en": "How many nights will you stay?"
      },
      "aTr": {
       "vi": "Tôi ở lại ba đêm.",
       "th": "ผมพักสามคืนครับ",
       "es": "Me quedo tres noches.",
       "en": "I will stay three nights."
      },
      "wrong": [
       "Ich bleibe drei Wochen.",
       "Ich komme aus Deutschland."
      ],
      "alts": [
       "Ich bleibe für drei Nächte.",
       "Drei Nächte."
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-hotel-t3-a.mp3"
     },
     {
      "q": "Brauchen Sie Frühstück?",
      "a": "Ja, ich brauche Frühstück.",
      "qTr": {
       "vi": "Anh có cần ăn sáng không ạ?",
       "th": "คุณต้องการอาหารเช้าไหมคะ",
       "es": "¿Necesita desayuno?",
       "en": "Do you need breakfast?"
      },
      "aTr": {
       "vi": "Có, tôi cần ăn sáng.",
       "th": "ครับ ผมต้องการอาหารเช้าครับ",
       "es": "Sí, necesito desayuno.",
       "en": "Yes, I need breakfast."
      },
      "wrong": [
       "Nein, ich brauche kein Frühstück.",
       "Ich habe schon gefrühstückt."
      ],
      "alts": [
       "Ja, Frühstück bitte.",
       "Ja, ich möchte Frühstück."
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-hotel-t4-a.mp3"
     },
     {
      "q": "Das WLAN-Passwort ist auf der Zimmerkarte.",
      "a": "Danke. In welchem Stock ist mein Zimmer?",
      "qTr": {
       "vi": "Mật khẩu wifi ở trên thẻ phòng ạ.",
       "th": "รหัสไวไฟอยู่บนคีย์การ์ดค่ะ",
       "es": "La contraseña del wifi está en la tarjeta.",
       "en": "The wifi password is on the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em. Phòng tôi ở tầng mấy?",
       "th": "ขอบคุณครับ ห้องผมอยู่ชั้นไหนครับ",
       "es": "Gracias. ¿En qué piso está mi habitación?",
       "en": "Thank you. Which floor is my room on?"
      },
      "wrong": [
       "Danke. In welcher Richtung ist der Strand?",
       "Danke. In welchem Stock ist das Restaurant?"
      ],
      "alts": [
       "Danke! Auf welchem Stock ist mein Zimmer?"
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-hotel-t5-a.mp3"
     },
     {
      "q": "Ihr Zimmer ist im vierten Stock. Hier ist die Zimmerkarte.",
      "a": "Danke, auf Wiedersehen!",
      "qTr": {
       "vi": "Phòng anh ở tầng bốn ạ. Đây là thẻ phòng.",
       "th": "ห้องคุณอยู่ชั้นสี่ค่ะ นี่คีย์การ์ดค่ะ",
       "es": "Su habitación está en el cuarto piso. Aquí tiene la tarjeta.",
       "en": "Your room is on the fourth floor. Here is the room card."
      },
      "aTr": {
       "vi": "Cảm ơn em, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Ich möchte das Zimmer wechseln.",
       "In welchem Stock ist mein Zimmer?"
      ],
      "alts": [
       "Danke!",
       "Vielen Dank, auf Wiedersehen!"
      ],
      "qAud": "audio/dlg/de/dlg-hotel-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "restaurant",
    "ico": "🍜",
    "title": "Restaurant bestellen",
    "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
    "role": "Kellnerin",
    "turns": [
     {
      "q": "Hallo! Wie viele Personen sind Sie?",
      "a": "Wir sind zwei Personen.",
      "qTr": {
       "vi": "Chào anh! Anh đi mấy người ạ?",
       "th": "สวัสดีค่ะ มากี่ท่านคะ",
       "es": "¡Hola! ¿Cuántas personas son?",
       "en": "Hello! How many people are you?"
      },
      "aTr": {
       "vi": "Chúng tôi đi hai người.",
       "th": "เรามาสองคนครับ",
       "es": "Somos dos personas.",
       "en": "We are two people."
      },
      "wrong": [
       "Wir sind fünf Personen.",
       "Geben Sie mir die Speisekarte."
      ],
      "alts": [
       "Zwei Personen.",
       "Wir sind zu zweit."
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t1-a.mp3"
     },
     {
      "q": "Setzen Sie sich an diesen Tisch. Hier ist die Speisekarte.",
      "a": "Geben Sie mir eine Schale Rinder-Phở.",
      "qTr": {
       "vi": "Anh ngồi bàn này nhé. Đây là thực đơn.",
       "th": "นั่งโต๊ะนี้ได้เลยค่ะ นี่เมนูค่ะ",
       "es": "Siéntense en esta mesa. Aquí está la carta.",
       "en": "Sit at this table. Here is the menu."
      },
      "aTr": {
       "vi": "Cho tôi một bát phở bò.",
       "th": "ขอเฝอเนื้อหนึ่งชามครับ",
       "es": "Deme un tazón de phở con ternera.",
       "en": "Give me a bowl of beef phở."
      },
      "wrong": [
       "Geben Sie mir einen Teller Hühnerreis.",
       "Geben Sie mir eine Schale Hühner-Phở."
      ],
      "alts": [
       "Eine Schale Rinder-Phở, bitte."
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t2-a.mp3"
     },
     {
      "q": "Können Sie scharf essen?",
      "a": "Nein, ich kann nicht scharf essen.",
      "qTr": {
       "vi": "Anh có ăn được cay không ạ?",
       "th": "ทานเผ็ดได้ไหมคะ",
       "es": "¿Puede comer picante?",
       "en": "Can you eat spicy food?"
      },
      "aTr": {
       "vi": "Không, tôi không ăn được cay.",
       "th": "ไม่ครับ ผมทานเผ็ดไม่ได้ครับ",
       "es": "No, no puedo comer picante.",
       "en": "No, I can't eat spicy food."
      },
      "wrong": [
       "Ja, ich esse sehr gut scharf.",
       "Ich möchte einen Nachtisch bestellen."
      ],
      "alts": [
       "Nein, ich esse nicht scharf."
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t3-a.mp3"
     },
     {
      "q": "Was trinken Sie?",
      "a": "Geben Sie mir eine Flasche Wasser.",
      "qTr": {
       "vi": "Anh uống gì ạ?",
       "th": "รับเครื่องดื่มอะไรดีคะ",
       "es": "¿Qué quiere beber?",
       "en": "What would you like to drink?"
      },
      "aTr": {
       "vi": "Cho tôi một chai nước lọc.",
       "th": "ขอน้ำเปล่าหนึ่งขวดครับ",
       "es": "Deme una botella de agua.",
       "en": "Give me a bottle of water."
      },
      "wrong": [
       "Geben Sie mir zwei Flaschen Bier.",
       "Ich habe keinen Hunger."
      ],
      "alts": [
       "Eine Flasche Wasser, bitte.",
       "Geben Sie mir eine Flasche stilles Wasser."
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t4-a.mp3"
     },
     {
      "q": "Hier ist Ihr Rinder-Phở. Guten Appetit!",
      "a": "Danke! Rechnen Sie für mich ab.",
      "qTr": {
       "vi": "Phở bò của anh đây ạ. Chúc anh ngon miệng!",
       "th": "เฝอเนื้อของคุณค่ะ ทานให้อร่อยนะคะ",
       "es": "Aquí tiene su phở con ternera. ¡Buen provecho!",
       "en": "Here is your beef phở. Enjoy your meal!"
      },
      "aTr": {
       "vi": "Cảm ơn em! Cho tôi tính tiền.",
       "th": "ขอบคุณครับ เก็บเงินด้วยครับ",
       "es": "¡Gracias! La cuenta, por favor.",
       "en": "Thank you! The bill, please."
      },
      "wrong": [
       "Danke! Geben Sie mir die Speisekarte.",
       "Das ist zu salzig."
      ],
      "alts": [
       "Danke! Die Rechnung für mich, bitte."
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t5-a.mp3"
     },
     {
      "q": "Das macht neun Euro.",
      "a": "Kann ich mit Karte zahlen?",
      "qTr": {
       "vi": "Của anh hết chín euro ạ.",
       "th": "ทั้งหมดเก้ายูโรค่ะ",
       "es": "Son nueve euros.",
       "en": "That's nine euros."
      },
      "aTr": {
       "vi": "Tôi trả bằng thẻ được không?",
       "th": "จ่ายด้วยบัตรได้ไหมครับ",
       "es": "¿Puedo pagar con tarjeta?",
       "en": "Can I pay by card?"
      },
      "wrong": [
       "Ich zahle bar.",
       "Das schmeckt sehr gut, danke!"
      ],
      "alts": [
       "Kann ich mit Kreditkarte zahlen?",
       "Kann man mit Karte zahlen?"
      ],
      "qAud": "audio/dlg/de/dlg-restaurant-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-restaurant-t6-a.mp3"
     }
    ]
   },
   {
    "id": "markt",
    "ico": "🥭",
    "title": "Markt – Feilschen",
    "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
    "role": "Verkäuferin",
    "turns": [
     {
      "q": "Hallo! Was kaufen Sie?",
      "a": "Wie viel kostet ein Kilo von diesen Mangos?",
      "qTr": {
       "vi": "Em ơi, em mua gì?",
       "th": "น้องคะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Xoài này bao nhiêu tiền một cân?",
       "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el kilo de estos mangos?",
       "en": "How much is a kilo of these mangoes?"
      },
      "wrong": [
       "Wie viel kostet eine Schachtel von diesen Mangos?",
       "Haben Sie Mangos?"
      ],
      "alts": [
       "Wie viel kostet ein Kilo dieser Mangos?",
       "Was kosten diese Mangos pro Kilo?"
      ],
      "qAud": "audio/dlg/de/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t1-a.mp3"
     },
     {
      "q": "Fünf Euro das Kilo.",
      "a": "Das ist sehr teuer! Machen Sie mir einen Rabatt?",
      "qTr": {
       "vi": "Năm euro một cân.",
       "th": "กิโลละห้ายูโรค่ะ",
       "es": "Cinco euros el kilo.",
       "en": "Five euros a kilo."
      },
      "aTr": {
       "vi": "Đắt quá! Bớt cho em được không?",
       "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
       "es": "¡Es muy caro! ¿Me hace un descuento?",
       "en": "That's very expensive! Can you give me a discount?"
      },
      "wrong": [
       "Das ist sehr billig! Ich kaufe zehn Kilo.",
       "In Ordnung, ich nehme ein Kilo."
      ],
      "alts": [
       "Das ist sehr teuer! Geht es billiger?",
       "Das ist sehr teuer, machen Sie es mir billiger."
      ],
      "qAud": "audio/dlg/de/dlg-markt-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t2-a.mp3"
     },
     {
      "q": "Und wie viel zahlen Sie?",
      "a": "Geht es für vier Euro?",
      "qTr": {
       "vi": "Thế em trả bao nhiêu?",
       "th": "แล้วจะให้เท่าไหร่คะ",
       "es": "¿Y cuánto me ofrece?",
       "en": "And how much will you offer?"
      },
      "aTr": {
       "vi": "Bốn euro được không chị?",
       "th": "สี่ยูโรได้ไหมครับ",
       "es": "¿Me lo deja en cuatro euros?",
       "en": "Can you do four euros?"
      },
      "wrong": [
       "Geht es für zehn Euro?",
       "Ich habe kein Kleingeld."
      ],
      "alts": [
       "Vierzig Euro?",
       "Vierzig, geht das?"
      ],
      "qAud": "audio/dlg/de/dlg-markt-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t3-a.mp3"
     },
     {
      "q": "Na gut, vier Euro das Kilo. Wie viele Kilo möchten Sie?",
      "a": "Geben Sie mir zwei Kilo.",
      "qTr": {
       "vi": "Thôi được, bốn euro một cân. Em lấy mấy cân?",
       "th": "ก็ได้ค่ะ สี่ยูโรต่อกิโลค่ะ รับกี่กิโลคะ",
       "es": "Está bien, cuatro euros el kilo. ¿Cuántos kilos quiere?",
       "en": "All right, four euros a kilo. How many kilos would you like?"
      },
      "aTr": {
       "vi": "Cho em hai cân.",
       "th": "ขอสองกิโลครับ",
       "es": "Deme dos kilos.",
       "en": "Give me two kilos."
      },
      "wrong": [
       "Geben Sie mir zwei Stück.",
       "Ich schaue nur."
      ],
      "alts": [
       "Zwei Kilo, bitte.",
       "Ich nehme zwei Kilo."
      ],
      "qAud": "audio/dlg/de/dlg-markt-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t4-a.mp3"
     },
     {
      "q": "Hier, für Sie. Zusammen sind es acht Euro.",
      "a": "Können Sie mir eine Tüte geben?",
      "qTr": {
       "vi": "Của em đây. Tất cả tám euro.",
       "th": "นี่ค่ะ ทั้งหมดแปดยูโรค่ะ",
       "es": "Aquí tiene. Son ocho euros en total.",
       "en": "Here you are. That's eight euros altogether."
      },
      "aTr": {
       "vi": "Chị cho em xin một cái túi được không?",
       "th": "ขอถุงหนึ่งใบได้ไหมครับ",
       "es": "¿Me da una bolsa?",
       "en": "Can I have a bag?"
      },
      "wrong": [
       "Können Sie mir einen Löffel geben?",
       "Ich brauche keine Tüte."
      ],
      "alts": [
       "Geben Sie mir bitte eine Tüte?"
      ],
      "qAud": "audio/dlg/de/dlg-markt-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t5-a.mp3"
     },
     {
      "q": "Natürlich, hier ist die Tüte. Danke!",
      "a": "Danke, bis zum nächsten Mal!",
      "qTr": {
       "vi": "Được, túi đây. Cảm ơn em nhé!",
       "th": "ได้ค่ะ นี่ถุงค่ะ ขอบคุณค่ะ",
       "es": "Claro, aquí tiene la bolsa. ¡Gracias!",
       "en": "Sure, here is the bag. Thank you!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, hẹn gặp lại!",
       "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
       "es": "¡Gracias, hasta la próxima!",
       "en": "Thank you, see you next time!"
      },
      "wrong": [
       "Danke, die Mangos sind sehr lecker!",
       "Diese Mangos sind sehr sauer."
      ],
      "alts": [
       "Danke! Bis zum nächsten Mal!"
      ],
      "qAud": "audio/dlg/de/dlg-markt-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-markt-t6-a.mp3"
     }
    ]
   },
   {
    "id": "apotheke",
    "ico": "💊",
    "title": "Apotheke / Arzt",
    "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
    "role": "Apothekerin",
    "turns": [
     {
      "q": "Hallo! Was brauchen Sie?",
      "a": "Ich habe Kopfschmerzen und Fieber.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi bị đau đầu và sốt.",
       "th": "ผมปวดหัวและมีไข้ครับ",
       "es": "Me duele la cabeza y tengo fiebre.",
       "en": "I have a headache and a fever."
      },
      "wrong": [
       "Ich habe Bauchschmerzen und Husten.",
       "Ich habe Zahnschmerzen."
      ],
      "alts": [
       "Ich habe Kopfschmerzen und Fieber bekommen."
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t1-a.mp3"
     },
     {
      "q": "Seit wann geht es Ihnen so?",
      "a": "Seit gestern.",
      "qTr": {
       "vi": "Anh bị như thế từ bao giờ?",
       "th": "เป็นแบบนี้ตั้งแต่เมื่อไหร่คะ",
       "es": "¿Desde cuándo está así?",
       "en": "Since when have you been like this?"
      },
      "aTr": {
       "vi": "Từ hôm qua.",
       "th": "ตั้งแต่เมื่อวานครับ",
       "es": "Desde ayer.",
       "en": "Since yesterday."
      },
      "wrong": [
       "Seit letztem Monat.",
       "Seit heute Morgen."
      ],
      "alts": [
       "Seit gestern, bitte.",
       "Ich habe es seit gestern."
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t2-a.mp3"
     },
     {
      "q": "Sind Sie gegen ein Medikament allergisch?",
      "a": "Nein, ich bin gegen kein Medikament allergisch.",
      "qTr": {
       "vi": "Anh có bị dị ứng thuốc không?",
       "th": "คุณแพ้ยาไหมคะ",
       "es": "¿Es alérgico a algún medicamento?",
       "en": "Are you allergic to any medicine?"
      },
      "aTr": {
       "vi": "Không, tôi không bị dị ứng thuốc.",
       "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
       "es": "No, no soy alérgico a ningún medicamento.",
       "en": "No, I am not allergic to any medicine."
      },
      "wrong": [
       "Ja, ich bin gegen Antibiotika allergisch.",
       "Ich weiß es nicht."
      ],
      "alts": [
       "Nein, ich habe keine Medikamentenallergie."
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t3-a.mp3"
     },
     {
      "q": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette.",
      "a": "Wie oft am Tag nehme ich es?",
      "qTr": {
       "vi": "Anh uống thuốc này nhé. Mỗi lần một viên.",
       "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ดค่ะ",
       "es": "Tome este medicamento. Una pastilla cada vez.",
       "en": "Take this medicine. One tablet each time."
      },
      "aTr": {
       "vi": "Tôi uống mấy lần một ngày?",
       "th": "ผมต้องทานวันละกี่ครั้งครับ",
       "es": "¿Cuántas veces al día lo tomo?",
       "en": "How many times a day do I take it?"
      },
      "wrong": [
       "Wie viele Tabletten nehme ich jedes Mal?",
       "Ist dieses Medikament bitter?"
      ],
      "alts": [
       "Wie oft am Tag muss ich es nehmen?",
       "Wie viele Male am Tag nehme ich dieses Medikament?"
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t4-a.mp3"
     },
     {
      "q": "Zweimal am Tag, nach dem Essen.",
      "a": "Verstanden. Wie viel kostet dieses Medikament?",
      "qTr": {
       "vi": "Mỗi ngày hai lần, sau khi ăn.",
       "th": "วันละสองครั้ง หลังอาหารค่ะ",
       "es": "Dos veces al día, después de comer.",
       "en": "Twice a day, after eating."
      },
      "aTr": {
       "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
       "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
       "es": "Entendido. ¿Cuánto cuesta este medicamento?",
       "en": "Understood. How much is this medicine?"
      },
      "wrong": [
       "Verstanden. Wo ist der Arzt?",
       "Ich habe es noch nicht verstanden. Können Sie es wiederholen?"
      ],
      "alts": [
       "Verstanden. Was kostet dieses Medikament?"
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t5-a.mp3"
     },
     {
      "q": "Das macht sechs Euro.",
      "a": "Hier ist das Geld. Danke!",
      "qTr": {
       "vi": "Sáu euro ạ.",
       "th": "หกยูโรค่ะ",
       "es": "Son seis euros.",
       "en": "That's six euros."
      },
      "aTr": {
       "vi": "Đây là tiền. Cảm ơn chị!",
       "th": "นี่เงินครับ ขอบคุณครับ",
       "es": "Aquí tiene el dinero. ¡Gracias!",
       "en": "Here is the money. Thank you!"
      },
      "wrong": [
       "Ich habe kein Bargeld.",
       "Ich möchte den Arzt sehen."
      ],
      "alts": [
       "Hier, bitte. Danke!"
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-apotheke-t6-a.mp3"
     }
    ]
   },
   {
    "id": "weg",
    "ico": "🧭",
    "title": "Weg fragen",
    "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
    "role": "Passantin",
    "turns": [
     {
      "q": "Brauchen Sie Hilfe?",
      "a": "Entschuldigung, wo ist der Bahnhof?",
      "qTr": {
       "vi": "Em cần giúp gì không?",
       "th": "ต้องการความช่วยเหลือไหมคะ",
       "es": "¿Necesita ayuda?",
       "en": "Do you need help?"
      },
      "aTr": {
       "vi": "Chị ơi, nhà ga ở đâu ạ?",
       "th": "ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ",
       "es": "Disculpe, ¿dónde está la estación de tren?",
       "en": "Excuse me, where is the train station?"
      },
      "wrong": [
       "Entschuldigung, wo ist der Busbahnhof?",
       "Entschuldigung, wie viel Uhr ist es?"
      ],
      "alts": [
       "Entschuldigen Sie, wo ist der Bahnhof?",
       "Entschuldigung, darf ich fragen, wo der Bahnhof ist?"
      ],
      "qAud": "audio/dlg/de/dlg-weg-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-weg-t1-a.mp3"
     },
     {
      "q": "Gehen Sie geradeaus, dann biegen Sie an der Kreuzung links ab.",
      "a": "Geradeaus, dann an der Kreuzung links ab, richtig?",
      "qTr": {
       "vi": "Em đi thẳng, rồi rẽ trái ở ngã tư.",
       "th": "เดินตรงไป แล้วเลี้ยวซ้ายที่สี่แยกค่ะ",
       "es": "Siga recto y luego gire a la izquierda en el cruce.",
       "en": "Go straight, then turn left at the intersection."
      },
      "aTr": {
       "vi": "Đi thẳng, rồi rẽ trái ở ngã tư, đúng không chị?",
       "th": "ตรงไป แล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ",
       "es": "¿Recto y luego a la izquierda en el cruce, verdad?",
       "en": "Straight, then left at the intersection, right?"
      },
      "wrong": [
       "Geradeaus, dann an der Kreuzung rechts ab, richtig?",
       "Geradeaus bis zum Bahnhof, richtig?"
      ],
      "alts": [
       "Geradeaus und dann an der Kreuzung links, oder?"
      ],
      "qAud": "audio/dlg/de/dlg-weg-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-weg-t2-a.mp3"
     },
     {
      "q": "Ja, genau so.",
      "a": "Ist der Bahnhof von hier weit?",
      "qTr": {
       "vi": "Đúng rồi.",
       "th": "ใช่ค่ะ",
       "es": "Sí, así es.",
       "en": "Yes, that's right."
      },
      "aTr": {
       "vi": "Từ đây đến nhà ga có xa không chị?",
       "th": "จากที่นี่ไปสถานีรถไฟไกลไหมครับ",
       "es": "¿Está lejos la estación de tren desde aquí?",
       "en": "Is the train station far from here?"
      },
      "wrong": [
       "Ist der Flughafen von hier weit?",
       "Um wie viel Uhr fährt der Zug?"
      ],
      "alts": [
       "Ist der Bahnhof weit von hier?"
      ],
      "qAud": "audio/dlg/de/dlg-weg-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-weg-t3-a.mp3"
     },
     {
      "q": "Nicht weit, zu Fuß etwa zehn Minuten.",
      "a": "Ich kann zu Fuß gehen. Danke!",
      "qTr": {
       "vi": "Không xa, đi bộ khoảng mười phút.",
       "th": "ไม่ไกลค่ะ เดินประมาณสิบนาทีค่ะ",
       "es": "No está lejos, unos diez minutos a pie.",
       "en": "Not far, about ten minutes on foot."
      },
      "aTr": {
       "vi": "Em đi bộ được. Cảm ơn chị!",
       "th": "ผมเดินไปได้ครับ ขอบคุณครับ",
       "es": "Puedo ir a pie. ¡Gracias!",
       "en": "I can walk. Thank you!"
      },
      "wrong": [
       "Ich kann mit dem Taxi fahren. Danke!",
       "Zu weit, ich fahre mit dem Taxi. Danke!"
      ],
      "alts": [
       "Ich kann zu Fuß gehen, danke!"
      ],
      "qAud": "audio/dlg/de/dlg-weg-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-weg-t4-a.mp3"
     },
     {
      "q": "Keine Ursache, gute Reise!",
      "a": "Danke, auf Wiedersehen!",
      "qTr": {
       "vi": "Không có gì, chúc em đi vui vẻ!",
       "th": "ไม่เป็นไรค่ะ ขอให้เดินทางสนุกนะคะ",
       "es": "De nada, ¡buen viaje!",
       "en": "You're welcome, have a good trip!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "en": "Thank you, goodbye!"
      },
      "wrong": [
       "Entschuldigung, ich verstehe nicht.",
       "Der Bahnhof ist geschlossen."
      ],
      "alts": [
       "Vielen Dank, auf Wiedersehen!"
      ],
      "qAud": "audio/dlg/de/dlg-weg-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "friseur",
    "ico": "💇",
    "title": "Friseur",
    "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
    "role": "Friseurin",
    "turns": [
     {
      "q": "Hallo! Was möchten Sie?",
      "a": "Ich möchte mir die Haare schneiden lassen.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "en": "Hello! What would you like?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt tóc.",
       "th": "ผมต้องการตัดผมครับ",
       "es": "Quiero cortarme el pelo.",
       "en": "I want to get a haircut."
      },
      "wrong": [
       "Ich möchte mir die Haare färben lassen.",
       "Ich möchte mir die Haare waschen lassen."
      ],
      "alts": [
       "Einen Haarschnitt, bitte.",
       "Ich möchte einen Haarschnitt."
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t1-a.mp3"
     },
     {
      "q": "Haben Sie einen Termin?",
      "a": "Nein, ich habe keinen Termin.",
      "qTr": {
       "vi": "Anh có đặt lịch trước không ạ?",
       "th": "คุณจองคิวไว้ไหมคะ",
       "es": "¿Tiene cita previa?",
       "en": "Do you have an appointment?"
      },
      "aTr": {
       "vi": "Không, tôi không đặt lịch trước.",
       "th": "ไม่ครับ ผมไม่ได้จองคิวไว้ครับ",
       "es": "No, no tengo cita previa.",
       "en": "No, I don't have an appointment."
      },
      "wrong": [
       "Ja, ich habe einen Termin um drei Uhr.",
       "Ich warte schon sehr lange."
      ],
      "alts": [
       "Nein, ich habe noch keinen Termin."
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t2-a.mp3"
     },
     {
      "q": "Möchten Sie es kurz oder lang?",
      "a": "Ich möchte es etwas kürzer.",
      "qTr": {
       "vi": "Anh muốn cắt ngắn hay để dài?",
       "th": "ต้องการตัดสั้นหรือไว้ยาวคะ",
       "es": "¿Lo quiere corto o largo?",
       "en": "Would you like it short or long?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt ngắn một chút.",
       "th": "ผมต้องการตัดสั้นนิดหน่อยครับ",
       "es": "Lo quiero un poco más corto.",
       "en": "I want it a little shorter."
      },
      "wrong": [
       "Ich möchte es etwas länger.",
       "Ich möchte es so wie jetzt."
      ],
      "alts": [
       "Schneiden Sie es bitte etwas kürzer."
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t3-a.mp3"
     },
     {
      "q": "Möchten Sie auch die Haare waschen?",
      "a": "Ja, waschen Sie mir auch die Haare.",
      "qTr": {
       "vi": "Anh có muốn gội đầu không ạ?",
       "th": "สระผมด้วยไหมคะ",
       "es": "¿Quiere lavarse el pelo también?",
       "en": "Would you like your hair washed too?"
      },
      "aTr": {
       "vi": "Có, cho tôi gội đầu.",
       "th": "ครับ สระผมด้วยครับ",
       "es": "Sí, láveme el pelo también.",
       "en": "Yes, wash my hair too."
      },
      "wrong": [
       "Nein, nur schneiden.",
       "Ja, aber schneiden Sie zuerst."
      ],
      "alts": [
       "Ja, waschen Sie mir bitte die Haare."
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t4-a.mp3"
     },
     {
      "q": "Fertig. Gefällt es Ihnen?",
      "a": "Sehr schön! Wie viel macht es?",
      "qTr": {
       "vi": "Xong rồi ạ. Anh thấy được không?",
       "th": "เสร็จแล้วค่ะ ถูกใจไหมคะ",
       "es": "Ya está. ¿Le gusta?",
       "en": "All done. Do you like it?"
      },
      "aTr": {
       "vi": "Đẹp lắm! Bao nhiêu tiền ạ?",
       "th": "สวยมากครับ เท่าไหร่ครับ",
       "es": "¡Muy bien! ¿Cuánto es?",
       "en": "Very nice! How much is it?"
      },
      "wrong": [
       "Sehr schön! Bis zum nächsten Mal!",
       "Ich möchte es noch einmal schneiden lassen."
      ],
      "alts": [
       "Sehr schön! Wie viel kostet es?"
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t5-a.mp3"
     },
     {
      "q": "Das macht zehn Euro.",
      "a": "Hier ist das Geld. Die Haare sind sehr schön, danke!",
      "qTr": {
       "vi": "Của anh hết mười euro ạ.",
       "th": "ทั้งหมดสิบยูโรค่ะ",
       "es": "Son diez euros.",
       "en": "That's ten euros."
      },
      "aTr": {
       "vi": "Đây là tiền. Tóc đẹp quá, cảm ơn em!",
       "th": "นี่เงินครับ ผมสวยมาก ขอบคุณครับ",
       "es": "Aquí tiene. ¡El pelo quedó muy bien, gracias!",
       "en": "Here is the money. The hair looks great, thank you!"
      },
      "wrong": [
       "Hier ist das Geld. Ich möchte die Frisur wechseln.",
       "Kann ich mit Karte zahlen?"
      ],
      "alts": [
       "Hier, bitte. Die Haare sind sehr schön, danke!"
      ],
      "qAud": "audio/dlg/de/dlg-friseur-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-friseur-t6-a.mp3"
     }
    ]
   },
   {
    "id": "post",
    "ico": "📦",
    "title": "Post – Paket schicken",
    "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
    "role": "Postangestellte",
    "turns": [
     {
      "q": "Hallo! Was brauchen Sie?",
      "a": "Ich möchte das nach Deutschland schicken.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "en": "Hello! What do you need?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi cái này về Đức.",
       "th": "ผมต้องการส่งสิ่งนี้ไปเยอรมนีครับ",
       "es": "Quiero enviar esto a Alemania.",
       "en": "I want to send this to Germany."
      },
      "wrong": [
       "Ich möchte das nach Amerika schicken.",
       "Ich möchte Briefmarken kaufen."
      ],
      "alts": [
       "Ich möchte das nach Deutschland senden."
      ],
      "qAud": "audio/dlg/de/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t1-a.mp3"
     },
     {
      "q": "Möchten Sie es normal oder schnell schicken?",
      "a": "Ich möchte es normal schicken.",
      "qTr": {
       "vi": "Anh muốn gửi thường hay gửi nhanh?",
       "th": "จะส่งแบบธรรมดาหรือแบบด่วนคะ",
       "es": "¿Lo quiere enviar normal o urgente?",
       "en": "Do you want to send it regular or express?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi thường.",
       "th": "ผมต้องการส่งแบบธรรมดาครับ",
       "es": "Quiero enviarlo normal.",
       "en": "I want to send it regular."
      },
      "wrong": [
       "Ich möchte es schnell schicken.",
       "Ich habe es noch nicht verpackt."
      ],
      "alts": [
       "Normal, bitte.",
       "Ich nehme normal."
      ],
      "qAud": "audio/dlg/de/dlg-post-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t2-a.mp3"
     },
     {
      "q": "Normal schicken ist billiger.",
      "a": "Wie viel kostet der Versand?",
      "qTr": {
       "vi": "Gửi thường thì rẻ hơn.",
       "th": "ส่งแบบธรรมดาถูกกว่าค่ะ",
       "es": "El envío normal es más barato.",
       "en": "Sending it regular is cheaper."
      },
      "aTr": {
       "vi": "Phí gửi bao nhiêu tiền?",
       "th": "ค่าส่งเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el envío?",
       "en": "How much is the shipping?"
      },
      "wrong": [
       "Wie viel kostet der schnelle Versand?",
       "Um wie viel Uhr öffnet die Post?"
      ],
      "alts": [
       "Wie hoch ist die Versandgebühr?",
       "Wie viel kostet es zu schicken?"
      ],
      "qAud": "audio/dlg/de/dlg-post-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t3-a.mp3"
     },
     {
      "q": "Das macht fünfzig Euro.",
      "a": "Wie lange dauert es?",
      "qTr": {
       "vi": "Năm mươi euro ạ.",
       "th": "ห้าสิบยูโรค่ะ",
       "es": "Son cincuenta euros.",
       "en": "That's fifty euros."
      },
      "aTr": {
       "vi": "Gửi mất bao lâu?",
       "th": "ใช้เวลานานเท่าไหร่ครับ",
       "es": "¿Cuánto tiempo tarda?",
       "en": "How long does it take?"
      },
      "wrong": [
       "Wie viel kostet es zu schicken?",
       "Ich brauche einen Karton."
      ],
      "alts": [
       "Wie lange dauert es, bis es ankommt?"
      ],
      "qAud": "audio/dlg/de/dlg-post-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t4-a.mp3"
     },
     {
      "q": "Etwa zwei Wochen. Schreiben Sie die Adresse hierhin.",
      "a": "Ja, ich schreibe sie sofort.",
      "qTr": {
       "vi": "Khoảng hai tuần. Anh viết địa chỉ vào đây nhé.",
       "th": "ประมาณสองสัปดาห์ค่ะ เขียนที่อยู่ตรงนี้นะคะ",
       "es": "Unas dos semanas. Escriba la dirección aquí.",
       "en": "About two weeks. Write the address here."
      },
      "aTr": {
       "vi": "Vâng, tôi viết ngay.",
       "th": "ครับ ผมจะเขียนเดี๋ยวนี้ครับ",
       "es": "Sí, la escribo ahora mismo.",
       "en": "Yes, I'll write it right now."
      },
      "wrong": [
       "Ja, ich unterschreibe sofort.",
       "Ich habe die Adresse nicht."
      ],
      "alts": [
       "Ja, ich schreibe sie jetzt."
      ],
      "qAud": "audio/dlg/de/dlg-post-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t5-a.mp3"
     },
     {
      "q": "Fertig. Zahlen Sie bar oder mit Karte?",
      "a": "Ich zahle bar.",
      "qTr": {
       "vi": "Xong rồi ạ. Anh trả tiền mặt hay thẻ?",
       "th": "เรียบร้อยค่ะ จ่ายเงินสดหรือบัตรคะ",
       "es": "Listo. ¿Paga en efectivo o con tarjeta?",
       "en": "All done. Will you pay cash or by card?"
      },
      "aTr": {
       "vi": "Tôi trả tiền mặt.",
       "th": "ผมจ่ายเงินสดครับ",
       "es": "Pago en efectivo.",
       "en": "I'll pay cash."
      },
      "wrong": [
       "Ich zahle mit Karte.",
       "Ich muss noch einen Brief schicken."
      ],
      "alts": [
       "Bar, bitte.",
       "Ich zahle mit Bargeld."
      ],
      "qAud": "audio/dlg/de/dlg-post-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-post-t6-a.mp3"
     }
    ]
   },
   {
    "id": "einladung",
    "ico": "💌",
    "title": "Einladung & Smalltalk",
    "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
    "role": "Bekannte",
    "turns": [
     {
      "q": "Hast du dieses Wochenende Zeit?",
      "a": "Ja, ich habe Zeit.",
      "qTr": {
       "vi": "Cuối tuần này bạn có rảnh không?",
       "th": "สุดสัปดาห์นี้คุณว่างไหมคะ",
       "es": "¿Estás libre este fin de semana?",
       "en": "Are you free this weekend?"
      },
      "aTr": {
       "vi": "Có, mình rảnh.",
       "th": "ครับ ผมว่างครับ",
       "es": "Sí, estoy libre.",
       "en": "Yes, I'm free."
      },
      "wrong": [
       "Nein, ich habe keine Zeit.",
       "Ich weiß es nicht."
      ],
      "alts": [
       "Ja, dieses Wochenende habe ich Zeit."
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t1-a.mp3"
     },
     {
      "q": "Trinken wir einen Kaffee?",
      "a": "Gerne, gute Idee!",
      "qTr": {
       "vi": "Mình đi uống cà phê nhé?",
       "th": "ไปดื่มกาแฟกันไหมคะ",
       "es": "¿Tomamos un café?",
       "en": "Shall we have a coffee?"
      },
      "aTr": {
       "vi": "Được, ý kiến hay!",
       "th": "ได้ครับ ความคิดดีครับ",
       "es": "¡Vale, buena idea!",
       "en": "Sure, good idea!"
      },
      "wrong": [
       "Nein, ich mag Kaffee nicht.",
       "Ich muss arbeiten gehen."
      ],
      "alts": [
       "Gerne doch, gute Idee!"
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t2-a.mp3"
     },
     {
      "q": "Samstag um sieben Uhr abends?",
      "a": "Gerne, Samstag um sieben Uhr abends.",
      "qTr": {
       "vi": "Bảy giờ tối thứ Bảy được không?",
       "th": "วันเสาร์หนึ่งทุ่มได้ไหมคะ",
       "es": "¿El sábado a las siete de la tarde?",
       "en": "Saturday at seven in the evening?"
      },
      "aTr": {
       "vi": "Được, bảy giờ tối thứ Bảy.",
       "th": "ได้ครับ วันเสาร์หนึ่งทุ่มครับ",
       "es": "Vale, el sábado a las siete de la tarde.",
       "en": "Sure, Saturday at seven in the evening."
      },
      "wrong": [
       "Gerne, Freitag um acht Uhr abends.",
       "Am Samstag fahre ich nach Hà Nội."
      ],
      "alts": [
       "Ja, Samstag um sieben Uhr abends passt."
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t3-a.mp3"
     },
     {
      "q": "Wo treffen wir uns?",
      "a": "Wir treffen uns im Café in der Nähe des Sees.",
      "qTr": {
       "vi": "Mình gặp nhau ở đâu?",
       "th": "เจอกันที่ไหนดีคะ",
       "es": "¿Dónde quedamos?",
       "en": "Where shall we meet?"
      },
      "aTr": {
       "vi": "Mình gặp nhau ở quán cà phê gần hồ nhé.",
       "th": "เจอกันที่ร้านกาแฟใกล้ทะเลสาบนะครับ",
       "es": "Quedamos en la cafetería cerca del lago.",
       "en": "Let's meet at the café near the lake."
      },
      "wrong": [
       "Wir treffen uns im Café in der Nähe des Marktes.",
       "Ich habe noch keinen Kaffee getrunken."
      ],
      "alts": [
       "Treffen wir uns im Café in der Nähe des Sees!"
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t4-a.mp3"
     },
     {
      "q": "Wie lange bist du schon in Vietnam?",
      "a": "Ich bin seit zwei Monaten in Vietnam.",
      "qTr": {
       "vi": "Bạn đến Việt Nam bao lâu rồi?",
       "th": "คุณมาเวียดนามนานแค่ไหนแล้วคะ",
       "es": "¿Cuánto tiempo llevas en Vietnam?",
       "en": "How long have you been in Vietnam?"
      },
      "aTr": {
       "vi": "Mình đến Việt Nam được hai tháng rồi.",
       "th": "ผมมาเวียดนามได้สองเดือนแล้วครับ",
       "es": "Llevo dos meses en Vietnam.",
       "en": "I have been in Vietnam for two months."
      },
      "wrong": [
       "Ich bin seit zwei Jahren in Vietnam.",
       "Ich mag vietnamesisches Essen."
      ],
      "alts": [
       "Ich bin schon zwei Monate in Vietnam."
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t5-a.mp3"
     },
     {
      "q": "Wie schön! Wir sehen uns am Samstag!",
      "a": "Wir sehen uns am Samstag!",
      "qTr": {
       "vi": "Hay quá! Hẹn gặp bạn vào thứ Bảy nhé!",
       "th": "เยี่ยมเลยค่ะ แล้วเจอกันวันเสาร์นะคะ",
       "es": "¡Qué bien! ¡Nos vemos el sábado!",
       "en": "Great! See you on Saturday!"
      },
      "aTr": {
       "vi": "Hẹn gặp lại bạn vào thứ Bảy!",
       "th": "แล้วเจอกันวันเสาร์ครับ",
       "es": "¡Nos vemos el sábado!",
       "en": "See you on Saturday!"
      },
      "wrong": [
       "Wir sehen uns am Sonntag!",
       "Ich muss schon gehen."
      ],
      "alts": [
       "Bis Samstag!"
      ],
      "qAud": "audio/dlg/de/dlg-einladung-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-einladung-t6-a.mp3"
     }
    ]
   },
   {
    "id": "notfall",
    "ico": "🆘",
    "title": "Notfall – Hilfe holen",
    "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
    "role": "Passantin / Helferin",
    "turns": [
     {
      "q": "Was ist passiert?",
      "a": "Helfen Sie mir! Meine Freundin ist gestürzt.",
      "qTr": {
       "vi": "Có chuyện gì thế em?",
       "th": "เกิดอะไรขึ้นคะ",
       "es": "¿Qué ha pasado?",
       "en": "What happened?"
      },
      "aTr": {
       "vi": "Chị ơi, giúp em với! Bạn em bị ngã.",
       "th": "ช่วยด้วยครับ เพื่อนผมล้มครับ",
       "es": "¡Ayúdeme, por favor! Mi amiga se ha caído.",
       "en": "Help me, please! My friend has fallen."
      },
      "wrong": [
       "Helfen Sie mir! Ich habe meine Geldbörse verloren.",
       "Es ist nichts passiert, meiner Freundin geht es gut."
      ],
      "alts": [
       "Hilfe, bitte! Meine Freundin ist gestürzt."
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t1-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t1-a.mp3"
     },
     {
      "q": "Wo ist Ihre Freundin gestürzt?",
      "a": "Meine Freundin ist vor dem Hotel gestürzt.",
      "qTr": {
       "vi": "Bạn em ngã ở đâu?",
       "th": "เพื่อนคุณล้มที่ไหนคะ",
       "es": "¿Dónde se ha caído su amiga?",
       "en": "Where did your friend fall?"
      },
      "aTr": {
       "vi": "Bạn em ngã ở trước cửa khách sạn.",
       "th": "เพื่อนผมล้มอยู่หน้าโรงแรมครับ",
       "es": "Mi amiga se ha caído delante del hotel.",
       "en": "My friend fell in front of the hotel."
      },
      "wrong": [
       "Meine Freundin ist vor dem Bahnhof gestürzt.",
       "Meine Freundin ist schon ins Hotel zurückgegangen."
      ],
      "alts": [
       "Vor dem Hotel."
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t2-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t2-a.mp3"
     },
     {
      "q": "Hat Ihre Freundin Schmerzen?",
      "a": "Ja, ihr Bein tut weh.",
      "qTr": {
       "vi": "Bạn em có đau không?",
       "th": "เพื่อนคุณเจ็บไหมคะ",
       "es": "¿Le duele algo a su amiga?",
       "en": "Is your friend in pain?"
      },
      "aTr": {
       "vi": "Có, bạn em đau chân.",
       "th": "ครับ เพื่อนผมเจ็บขาครับ",
       "es": "Sí, le duele la pierna.",
       "en": "Yes, her leg hurts."
      },
      "wrong": [
       "Ja, ihr Arm tut weh.",
       "Nein, meine Freundin ist nur müde."
      ],
      "alts": [
       "Ja, ihr Bein schmerzt."
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t3-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t3-a.mp3"
     },
     {
      "q": "Soll ich einen Krankenwagen rufen?",
      "a": "Ja, rufen Sie für mich einen Krankenwagen.",
      "qTr": {
       "vi": "Em muốn chị gọi xe cấp cứu không?",
       "th": "ให้ฉันเรียกรถพยาบาลไหมคะ",
       "es": "¿Quiere que llame a una ambulancia?",
       "en": "Do you want me to call an ambulance?"
      },
      "aTr": {
       "vi": "Vâng, chị gọi xe cấp cứu giúp em.",
       "th": "ครับ ช่วยเรียกรถพยาบาลให้ผมด้วยครับ",
       "es": "Sí, llame a una ambulancia, por favor.",
       "en": "Yes, please call an ambulance."
      },
      "wrong": [
       "Nein, ein Krankenwagen ist nicht nötig.",
       "Ich möchte ein Taxi rufen."
      ],
      "alts": [
       "Ja, rufen Sie bitte einen Krankenwagen für mich."
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t4-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t4-a.mp3"
     },
     {
      "q": "Der Krankenwagen ist unterwegs. Bleiben Sie bei Ihrer Freundin.",
      "a": "Ja, ich bleibe hier. Wie lange dauert es, bis der Krankenwagen kommt?",
      "qTr": {
       "vi": "Xe cấp cứu đang đến. Em ở lại với bạn nhé.",
       "th": "รถพยาบาลกำลังมาค่ะ อยู่กับเพื่อนไว้นะคะ",
       "es": "La ambulancia está en camino. Quédese con su amiga.",
       "en": "The ambulance is on its way. Stay with your friend."
      },
      "aTr": {
       "vi": "Vâng, em ở lại đây. Bao lâu thì xe cấp cứu đến?",
       "th": "ครับ ผมจะอยู่ที่นี่ครับ รถพยาบาลจะมาถึงอีกนานไหมครับ",
       "es": "Sí, me quedo aquí. ¿Cuánto tardará la ambulancia?",
       "en": "Yes, I'll stay here. How long until the ambulance arrives?"
      },
      "wrong": [
       "Ja, ich bleibe hier. Wo genau ist das Krankenhaus?",
       "Nein, ich muss jetzt sofort gehen."
      ],
      "alts": [
       "Ja, ich bleibe hier. Wie lange dauert es noch, bis der Krankenwagen kommt?"
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t5-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t5-a.mp3"
     },
     {
      "q": "Noch etwa fünf Minuten.",
      "a": "Vielen Dank!",
      "qTr": {
       "vi": "Khoảng năm phút nữa.",
       "th": "อีกประมาณห้านาทีค่ะ",
       "es": "Unos cinco minutos más.",
       "en": "About five more minutes."
      },
      "aTr": {
       "vi": "Cảm ơn chị nhiều!",
       "th": "ขอบคุณมากครับ",
       "es": "¡Muchas gracias!",
       "en": "Thank you very much!"
      },
      "wrong": [
       "Fünf Minuten sind zu lang.",
       "Ich brauche keine Hilfe mehr."
      ],
      "alts": [
       "Danke!"
      ],
      "qAud": "audio/dlg/de/dlg-notfall-t6-q.mp3",
      "aAud": "audio/dlg/de/dlg-notfall-t6-a.mp3"
     }
    ]
   }
  ],
  "en": [
   {
    "id": "hotel",
    "ico": "🏨",
    "title": "Hotel-Check-in",
    "sub": "Check-in: Reservierung bestätigen, Pass zeigen, drei Nächte, Frühstück, WLAN, Stockwerk (6 Wechsel)",
    "role": "Rezeptionistin",
    "turns": [
     {
      "q": "Hello! Do you have a reservation?",
      "a": "Yes, I have a reservation.",
      "qTr": {
       "vi": "Chào anh! Anh có đặt phòng không ạ?",
       "th": "สวัสดีค่ะ คุณจองห้องไว้ไหมคะ",
       "es": "¡Hola! ¿Tiene una reserva?",
       "de": "Hallo! Haben Sie ein Zimmer reserviert?"
      },
      "aTr": {
       "vi": "Có, tôi có đặt phòng.",
       "th": "ครับ ผมจองห้องไว้ครับ",
       "es": "Sí, tengo una reserva.",
       "de": "Ja, ich habe ein Zimmer reserviert."
      },
      "wrong": [
       "No, I want to book a room.",
       "I haven't booked a room yet."
      ],
      "alts": [
       "Yes, I have booked a room.",
       "Yes, I have a booking."
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-hotel-t1-a.mp3"
     },
     {
      "q": "May I see your passport?",
      "a": "Here is my passport.",
      "qTr": {
       "vi": "Anh cho em xem hộ chiếu được không ạ?",
       "th": "ขอดูหนังสือเดินทางหน่อยได้ไหมคะ",
       "es": "¿Me deja ver su pasaporte?",
       "de": "Darf ich Ihren Reisepass ansehen?"
      },
      "aTr": {
       "vi": "Đây là hộ chiếu của tôi.",
       "th": "นี่คือหนังสือเดินทางของผมครับ",
       "es": "Aquí está mi pasaporte.",
       "de": "Hier ist mein Reisepass."
      },
      "wrong": [
       "I don't have my passport with me.",
       "Here is my key."
      ],
      "alts": [
       "Here's my passport.",
       "This is my passport."
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-hotel-t2-a.mp3"
     },
     {
      "q": "How many nights will you stay?",
      "a": "I will stay three nights.",
      "qTr": {
       "vi": "Anh ở lại mấy đêm ạ?",
       "th": "คุณจะพักกี่คืนคะ",
       "es": "¿Cuántas noches se va a quedar?",
       "de": "Wie viele Nächte bleiben Sie?"
      },
      "aTr": {
       "vi": "Tôi ở lại ba đêm.",
       "th": "ผมพักสามคืนครับ",
       "es": "Me quedo tres noches.",
       "de": "Ich bleibe drei Nächte."
      },
      "wrong": [
       "I will stay three weeks.",
       "I am from Germany."
      ],
      "alts": [
       "Three nights.",
       "I'm staying three nights."
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-hotel-t3-a.mp3"
     },
     {
      "q": "Do you need breakfast?",
      "a": "Yes, I need breakfast.",
      "qTr": {
       "vi": "Anh có cần ăn sáng không ạ?",
       "th": "คุณต้องการอาหารเช้าไหมคะ",
       "es": "¿Necesita desayuno?",
       "de": "Brauchen Sie Frühstück?"
      },
      "aTr": {
       "vi": "Có, tôi cần ăn sáng.",
       "th": "ครับ ผมต้องการอาหารเช้าครับ",
       "es": "Sí, necesito desayuno.",
       "de": "Ja, ich brauche Frühstück."
      },
      "wrong": [
       "No, I don't need breakfast.",
       "I have already had breakfast."
      ],
      "alts": [
       "Yes, I'd like breakfast."
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-hotel-t4-a.mp3"
     },
     {
      "q": "The wifi password is on the room card.",
      "a": "Thank you. Which floor is my room on?",
      "qTr": {
       "vi": "Mật khẩu wifi ở trên thẻ phòng ạ.",
       "th": "รหัสไวไฟอยู่บนคีย์การ์ดค่ะ",
       "es": "La contraseña del wifi está en la tarjeta.",
       "de": "Das WLAN-Passwort ist auf der Zimmerkarte."
      },
      "aTr": {
       "vi": "Cảm ơn em. Phòng tôi ở tầng mấy?",
       "th": "ขอบคุณครับ ห้องผมอยู่ชั้นไหนครับ",
       "es": "Gracias. ¿En qué piso está mi habitación?",
       "de": "Danke. In welchem Stock ist mein Zimmer?"
      },
      "wrong": [
       "Thank you. Which direction is the beach?",
       "Thank you. Which floor is the restaurant on?"
      ],
      "alts": [
       "Thanks. What floor is my room on?"
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-hotel-t5-a.mp3"
     },
     {
      "q": "Your room is on the fourth floor. Here is the room card.",
      "a": "Thank you, goodbye!",
      "qTr": {
       "vi": "Phòng anh ở tầng bốn ạ. Đây là thẻ phòng.",
       "th": "ห้องคุณอยู่ชั้นสี่ค่ะ นี่คีย์การ์ดค่ะ",
       "es": "Su habitación está en el cuarto piso. Aquí tiene la tarjeta.",
       "de": "Ihr Zimmer ist im vierten Stock. Hier ist die Zimmerkarte."
      },
      "aTr": {
       "vi": "Cảm ơn em, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!"
      },
      "wrong": [
       "I want to change rooms.",
       "Which floor is my room on?"
      ],
      "alts": [
       "Thanks, bye!"
      ],
      "qAud": "audio/dlg/en/dlg-hotel-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "restaurant",
    "ico": "🍜",
    "title": "Restaurant bestellen",
    "sub": "Tisch für zwei, Rinder-Phở bestellen, nicht scharf, Wasser, Rechnung, mit Karte zahlen (6 Wechsel)",
    "role": "Kellnerin",
    "turns": [
     {
      "q": "Hello! How many people are you?",
      "a": "We are two people.",
      "qTr": {
       "vi": "Chào anh! Anh đi mấy người ạ?",
       "th": "สวัสดีค่ะ มากี่ท่านคะ",
       "es": "¡Hola! ¿Cuántas personas son?",
       "de": "Hallo! Wie viele Personen sind Sie?"
      },
      "aTr": {
       "vi": "Chúng tôi đi hai người.",
       "th": "เรามาสองคนครับ",
       "es": "Somos dos personas.",
       "de": "Wir sind zwei Personen."
      },
      "wrong": [
       "We are five people.",
       "Give me the menu, please."
      ],
      "alts": [
       "Two people.",
       "Two, please."
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t1-a.mp3"
     },
     {
      "q": "Sit at this table. Here is the menu.",
      "a": "Give me a bowl of beef phở.",
      "qTr": {
       "vi": "Anh ngồi bàn này nhé. Đây là thực đơn.",
       "th": "นั่งโต๊ะนี้ได้เลยค่ะ นี่เมนูค่ะ",
       "es": "Siéntense en esta mesa. Aquí está la carta.",
       "de": "Setzen Sie sich an diesen Tisch. Hier ist die Speisekarte."
      },
      "aTr": {
       "vi": "Cho tôi một bát phở bò.",
       "th": "ขอเฝอเนื้อหนึ่งชามครับ",
       "es": "Deme un tazón de phở con ternera.",
       "de": "Geben Sie mir eine Schale Rinder-Phở."
      },
      "wrong": [
       "Give me a plate of chicken rice.",
       "Give me a bowl of chicken phở."
      ],
      "alts": [
       "A bowl of beef phở, please.",
       "I'd like a bowl of beef phở."
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t2-a.mp3"
     },
     {
      "q": "Can you eat spicy food?",
      "a": "No, I can't eat spicy food.",
      "qTr": {
       "vi": "Anh có ăn được cay không ạ?",
       "th": "ทานเผ็ดได้ไหมคะ",
       "es": "¿Puede comer picante?",
       "de": "Können Sie scharf essen?"
      },
      "aTr": {
       "vi": "Không, tôi không ăn được cay.",
       "th": "ไม่ครับ ผมทานเผ็ดไม่ได้ครับ",
       "es": "No, no puedo comer picante.",
       "de": "Nein, ich kann nicht scharf essen."
      },
      "wrong": [
       "Yes, I eat spicy food very well.",
       "I want to order a dessert."
      ],
      "alts": [
       "No, I don't eat spicy food."
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t3-a.mp3"
     },
     {
      "q": "What would you like to drink?",
      "a": "Give me a bottle of water.",
      "qTr": {
       "vi": "Anh uống gì ạ?",
       "th": "รับเครื่องดื่มอะไรดีคะ",
       "es": "¿Qué quiere beber?",
       "de": "Was trinken Sie?"
      },
      "aTr": {
       "vi": "Cho tôi một chai nước lọc.",
       "th": "ขอน้ำเปล่าหนึ่งขวดครับ",
       "es": "Deme una botella de agua.",
       "de": "Geben Sie mir eine Flasche Wasser."
      },
      "wrong": [
       "Give me two bottles of beer.",
       "I am not hungry."
      ],
      "alts": [
       "A bottle of water, please."
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t4-a.mp3"
     },
     {
      "q": "Here is your beef phở. Enjoy your meal!",
      "a": "Thank you! The bill, please.",
      "qTr": {
       "vi": "Phở bò của anh đây ạ. Chúc anh ngon miệng!",
       "th": "เฝอเนื้อของคุณค่ะ ทานให้อร่อยนะคะ",
       "es": "Aquí tiene su phở con ternera. ¡Buen provecho!",
       "de": "Hier ist Ihr Rinder-Phở. Guten Appetit!"
      },
      "aTr": {
       "vi": "Cảm ơn em! Cho tôi tính tiền.",
       "th": "ขอบคุณครับ เก็บเงินด้วยครับ",
       "es": "¡Gracias! La cuenta, por favor.",
       "de": "Danke! Rechnen Sie für mich ab."
      },
      "wrong": [
       "Thank you! Give me the menu, please.",
       "This is too salty."
      ],
      "alts": [
       "Thanks! Can I have the bill, please?",
       "Thank you! Check, please."
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t5-a.mp3"
     },
     {
      "q": "That's nine dollars.",
      "a": "Can I pay by card?",
      "qTr": {
       "vi": "Của anh hết chín đô la ạ.",
       "th": "ทั้งหมดเก้าดอลลาร์ค่ะ",
       "es": "Son nueve dólares.",
       "de": "Das macht neun Dollar."
      },
      "aTr": {
       "vi": "Tôi trả bằng thẻ được không?",
       "th": "จ่ายด้วยบัตรได้ไหมครับ",
       "es": "¿Puedo pagar con tarjeta?",
       "de": "Kann ich mit Karte zahlen?"
      },
      "wrong": [
       "I pay in cash.",
       "This tastes very good, thank you!"
      ],
      "alts": [
       "Can I pay with a card?",
       "Could I pay by card?"
      ],
      "qAud": "audio/dlg/en/dlg-restaurant-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-restaurant-t6-a.mp3"
     }
    ]
   },
   {
    "id": "markt",
    "ico": "🥭",
    "title": "Markt – Feilschen",
    "sub": "Mangos: Preis pro Kilo fragen, feilschen, zwei Kilo, Tüte, Abschied (6 Wechsel)",
    "role": "Verkäuferin",
    "turns": [
     {
      "q": "Hello! What would you like?",
      "a": "How much is a kilo of these mangoes?",
      "qTr": {
       "vi": "Em ơi, em mua gì?",
       "th": "น้องคะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was kaufen Sie?"
      },
      "aTr": {
       "vi": "Xoài này bao nhiêu tiền một cân?",
       "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el kilo de estos mangos?",
       "de": "Wie viel kostet ein Kilo von diesen Mangos?"
      },
      "wrong": [
       "How much is a box of these mangoes?",
       "Do you have mangoes?"
      ],
      "alts": [
       "How much are these mangoes per kilo?"
      ],
      "qAud": "audio/dlg/en/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t1-a.mp3"
     },
     {
      "q": "Five dollars a kilo.",
      "a": "That's very expensive! Can you give me a discount?",
      "qTr": {
       "vi": "Năm đô la một cân.",
       "th": "กิโลละห้าดอลลาร์ค่ะ",
       "es": "Cinco dólares el kilo.",
       "de": "Fünf Dollar das Kilo."
      },
      "aTr": {
       "vi": "Đắt quá! Bớt cho em được không?",
       "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
       "es": "¡Es muy caro! ¿Me hace un descuento?",
       "de": "Das ist sehr teuer! Machen Sie mir einen Rabatt?"
      },
      "wrong": [
       "That's very cheap! I'll buy ten kilos.",
       "All right, I'll take one kilo."
      ],
      "alts": [
       "That's very expensive! Can you lower the price?"
      ],
      "qAud": "audio/dlg/en/dlg-markt-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t2-a.mp3"
     },
     {
      "q": "And how much will you offer?",
      "a": "Can you do four dollars?",
      "qTr": {
       "vi": "Thế em trả bao nhiêu?",
       "th": "แล้วจะให้เท่าไหร่คะ",
       "es": "¿Y cuánto me ofrece?",
       "de": "Und wie viel zahlen Sie?"
      },
      "aTr": {
       "vi": "Bốn đô la được không chị?",
       "th": "สี่ดอลลาร์ได้ไหมครับ",
       "es": "¿Me lo deja en cuatro dólares?",
       "de": "Geht es für vier Dollar?"
      },
      "wrong": [
       "Can you do ten dollars?",
       "I don't have small change."
      ],
      "alts": [
       "How about four dollars?"
      ],
      "qAud": "audio/dlg/en/dlg-markt-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t3-a.mp3"
     },
     {
      "q": "All right, four dollars a kilo. How many kilos would you like?",
      "a": "Give me two kilos.",
      "qTr": {
       "vi": "Thôi được, bốn đô la một cân. Em lấy mấy cân?",
       "th": "ก็ได้ค่ะ สี่ดอลลาร์ต่อกิโลค่ะ รับกี่กิโลคะ",
       "es": "Está bien, cuatro dólares el kilo. ¿Cuántos kilos quiere?",
       "de": "Na gut, vier Dollar das Kilo. Wie viele Kilo möchten Sie?"
      },
      "aTr": {
       "vi": "Cho em hai cân.",
       "th": "ขอสองกิโลครับ",
       "es": "Deme dos kilos.",
       "de": "Geben Sie mir zwei Kilo."
      },
      "wrong": [
       "Give me two pieces.",
       "I'm just looking."
      ],
      "alts": [
       "Two kilos, please."
      ],
      "qAud": "audio/dlg/en/dlg-markt-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t4-a.mp3"
     },
     {
      "q": "Here you are. That's eight dollars altogether.",
      "a": "Can I have a bag?",
      "qTr": {
       "vi": "Của em đây. Tất cả tám đô la.",
       "th": "นี่ค่ะ ทั้งหมดแปดดอลลาร์ค่ะ",
       "es": "Aquí tiene. Son ocho dólares en total.",
       "de": "Hier, für Sie. Zusammen sind es acht Dollar."
      },
      "aTr": {
       "vi": "Chị cho em xin một cái túi được không?",
       "th": "ขอถุงหนึ่งใบได้ไหมครับ",
       "es": "¿Me da una bolsa?",
       "de": "Können Sie mir eine Tüte geben?"
      },
      "wrong": [
       "Can I have a spoon?",
       "I don't need a bag."
      ],
      "alts": [
       "Could I have a bag, please?"
      ],
      "qAud": "audio/dlg/en/dlg-markt-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t5-a.mp3"
     },
     {
      "q": "Sure, here is the bag. Thank you!",
      "a": "Thank you, see you next time!",
      "qTr": {
       "vi": "Được, túi đây. Cảm ơn em nhé!",
       "th": "ได้ค่ะ นี่ถุงค่ะ ขอบคุณค่ะ",
       "es": "Claro, aquí tiene la bolsa. ¡Gracias!",
       "de": "Natürlich, hier ist die Tüte. Danke!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, hẹn gặp lại!",
       "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
       "es": "¡Gracias, hasta la próxima!",
       "de": "Danke, bis zum nächsten Mal!"
      },
      "wrong": [
       "Thank you, the mangoes are very tasty!",
       "These mangoes are very sour."
      ],
      "alts": [
       "Thanks, see you next time!"
      ],
      "qAud": "audio/dlg/en/dlg-markt-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-markt-t6-a.mp3"
     }
    ]
   },
   {
    "id": "apotheke",
    "ico": "💊",
    "title": "Apotheke / Arzt",
    "sub": "Kopfschmerzen und Fieber seit gestern, keine Allergie, Einnahme fragen, Preis, bezahlen (6 Wechsel)",
    "role": "Apothekerin",
    "turns": [
     {
      "q": "Hello! What do you need?",
      "a": "I have a headache and a fever.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?"
      },
      "aTr": {
       "vi": "Tôi bị đau đầu và sốt.",
       "th": "ผมปวดหัวและมีไข้ครับ",
       "es": "Me duele la cabeza y tengo fiebre.",
       "de": "Ich habe Kopfschmerzen und Fieber."
      },
      "wrong": [
       "I have a stomachache and a cough.",
       "I have a toothache."
      ],
      "alts": [
       "I've got a headache and a fever."
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t1-a.mp3"
     },
     {
      "q": "Since when have you been like this?",
      "a": "Since yesterday.",
      "qTr": {
       "vi": "Anh bị như thế từ bao giờ?",
       "th": "เป็นแบบนี้ตั้งแต่เมื่อไหร่คะ",
       "es": "¿Desde cuándo está así?",
       "de": "Seit wann geht es Ihnen so?"
      },
      "aTr": {
       "vi": "Từ hôm qua.",
       "th": "ตั้งแต่เมื่อวานครับ",
       "es": "Desde ayer.",
       "de": "Seit gestern."
      },
      "wrong": [
       "Since last month.",
       "Since this morning."
      ],
      "alts": [
       "It started yesterday."
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t2-a.mp3"
     },
     {
      "q": "Are you allergic to any medicine?",
      "a": "No, I am not allergic to any medicine.",
      "qTr": {
       "vi": "Anh có bị dị ứng thuốc không?",
       "th": "คุณแพ้ยาไหมคะ",
       "es": "¿Es alérgico a algún medicamento?",
       "de": "Sind Sie gegen ein Medikament allergisch?"
      },
      "aTr": {
       "vi": "Không, tôi không bị dị ứng thuốc.",
       "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
       "es": "No, no soy alérgico a ningún medicamento.",
       "de": "Nein, ich bin gegen kein Medikament allergisch."
      },
      "wrong": [
       "Yes, I am allergic to antibiotics.",
       "I don't know."
      ],
      "alts": [
       "No, I'm not allergic to any medication."
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t3-a.mp3"
     },
     {
      "q": "Take this medicine. One tablet each time.",
      "a": "How many times a day do I take it?",
      "qTr": {
       "vi": "Anh uống thuốc này nhé. Mỗi lần một viên.",
       "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ดค่ะ",
       "es": "Tome este medicamento. Una pastilla cada vez.",
       "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette."
      },
      "aTr": {
       "vi": "Tôi uống mấy lần một ngày?",
       "th": "ผมต้องทานวันละกี่ครั้งครับ",
       "es": "¿Cuántas veces al día lo tomo?",
       "de": "Wie oft am Tag nehme ich es?"
      },
      "wrong": [
       "How many tablets do I take each time?",
       "Is this medicine bitter?"
      ],
      "alts": [
       "How often do I take it a day?",
       "How many times a day should I take it?"
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t4-a.mp3"
     },
     {
      "q": "Twice a day, after eating.",
      "a": "Understood. How much is this medicine?",
      "qTr": {
       "vi": "Mỗi ngày hai lần, sau khi ăn.",
       "th": "วันละสองครั้ง หลังอาหารค่ะ",
       "es": "Dos veces al día, después de comer.",
       "de": "Zweimal am Tag, nach dem Essen."
      },
      "aTr": {
       "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
       "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
       "es": "Entendido. ¿Cuánto cuesta este medicamento?",
       "de": "Verstanden. Wie viel kostet dieses Medikament?"
      },
      "wrong": [
       "Understood. Where is the doctor?",
       "I still don't understand. Can you repeat it?"
      ],
      "alts": [
       "Got it. How much does this medicine cost?",
       "Understood. How much does this medicine cost?"
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t5-a.mp3"
     },
     {
      "q": "That's six dollars.",
      "a": "Here is the money. Thank you!",
      "qTr": {
       "vi": "Sáu đô la ạ.",
       "th": "หกดอลลาร์ค่ะ",
       "es": "Son seis dólares.",
       "de": "Das macht sechs Dollar."
      },
      "aTr": {
       "vi": "Đây là tiền. Cảm ơn chị!",
       "th": "นี่เงินครับ ขอบคุณครับ",
       "es": "Aquí tiene el dinero. ¡Gracias!",
       "de": "Hier ist das Geld. Danke!"
      },
      "wrong": [
       "I don't have any cash.",
       "I want to see the doctor."
      ],
      "alts": [
       "Here's the money. Thank you!"
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-apotheke-t6-a.mp3"
     }
    ]
   },
   {
    "id": "weg",
    "ico": "🧭",
    "title": "Weg fragen",
    "sub": "Nach dem Bahnhof fragen, Weg wiederholen, wie weit, zu Fuß gehen, bedanken (5 Wechsel)",
    "role": "Passantin",
    "turns": [
     {
      "q": "Do you need help?",
      "a": "Excuse me, where is the train station?",
      "qTr": {
       "vi": "Em cần giúp gì không?",
       "th": "ต้องการความช่วยเหลือไหมคะ",
       "es": "¿Necesita ayuda?",
       "de": "Brauchen Sie Hilfe?"
      },
      "aTr": {
       "vi": "Chị ơi, nhà ga ở đâu ạ?",
       "th": "ขอโทษครับ สถานีรถไฟอยู่ที่ไหนครับ",
       "es": "Disculpe, ¿dónde está la estación de tren?",
       "de": "Entschuldigung, wo ist der Bahnhof?"
      },
      "wrong": [
       "Excuse me, where is the bus station?",
       "Excuse me, what time is it?"
      ],
      "alts": [
       "Excuse me, where is the railway station?"
      ],
      "qAud": "audio/dlg/en/dlg-weg-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-weg-t1-a.mp3"
     },
     {
      "q": "Go straight, then turn left at the intersection.",
      "a": "Straight, then left at the intersection, right?",
      "qTr": {
       "vi": "Em đi thẳng, rồi rẽ trái ở ngã tư.",
       "th": "เดินตรงไป แล้วเลี้ยวซ้ายที่สี่แยกค่ะ",
       "es": "Siga recto y luego gire a la izquierda en el cruce.",
       "de": "Gehen Sie geradeaus, dann biegen Sie an der Kreuzung links ab."
      },
      "aTr": {
       "vi": "Đi thẳng, rồi rẽ trái ở ngã tư, đúng không chị?",
       "th": "ตรงไป แล้วเลี้ยวซ้ายที่สี่แยก ใช่ไหมครับ",
       "es": "¿Recto y luego a la izquierda en el cruce, verdad?",
       "de": "Geradeaus, dann an der Kreuzung links ab, richtig?"
      },
      "wrong": [
       "Straight, then right at the intersection, right?",
       "Straight to the train station, right?"
      ],
      "alts": [
       "Go straight, then turn left at the intersection, right?"
      ],
      "qAud": "audio/dlg/en/dlg-weg-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-weg-t2-a.mp3"
     },
     {
      "q": "Yes, that's right.",
      "a": "Is the train station far from here?",
      "qTr": {
       "vi": "Đúng rồi.",
       "th": "ใช่ค่ะ",
       "es": "Sí, así es.",
       "de": "Ja, genau so."
      },
      "aTr": {
       "vi": "Từ đây đến nhà ga có xa không chị?",
       "th": "จากที่นี่ไปสถานีรถไฟไกลไหมครับ",
       "es": "¿Está lejos la estación de tren desde aquí?",
       "de": "Ist der Bahnhof von hier weit?"
      },
      "wrong": [
       "Is the airport far from here?",
       "What time does the train leave?"
      ],
      "alts": [
       "Is it far to the train station from here?"
      ],
      "qAud": "audio/dlg/en/dlg-weg-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-weg-t3-a.mp3"
     },
     {
      "q": "Not far, about ten minutes on foot.",
      "a": "I can walk. Thank you!",
      "qTr": {
       "vi": "Không xa, đi bộ khoảng mười phút.",
       "th": "ไม่ไกลค่ะ เดินประมาณสิบนาทีค่ะ",
       "es": "No está lejos, unos diez minutos a pie.",
       "de": "Nicht weit, zu Fuß etwa zehn Minuten."
      },
      "aTr": {
       "vi": "Em đi bộ được. Cảm ơn chị!",
       "th": "ผมเดินไปได้ครับ ขอบคุณครับ",
       "es": "Puedo ir a pie. ¡Gracias!",
       "de": "Ich kann zu Fuß gehen. Danke!"
      },
      "wrong": [
       "I can take a taxi. Thank you!",
       "Too far, I'll take a taxi. Thank you!"
      ],
      "alts": [
       "I can go on foot. Thank you!"
      ],
      "qAud": "audio/dlg/en/dlg-weg-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-weg-t4-a.mp3"
     },
     {
      "q": "You're welcome, have a good trip!",
      "a": "Thank you, goodbye!",
      "qTr": {
       "vi": "Không có gì, chúc em đi vui vẻ!",
       "th": "ไม่เป็นไรค่ะ ขอให้เดินทางสนุกนะคะ",
       "es": "De nada, ¡buen viaje!",
       "de": "Keine Ursache, gute Reise!"
      },
      "aTr": {
       "vi": "Cảm ơn chị, tạm biệt!",
       "th": "ขอบคุณครับ ลาก่อนครับ",
       "es": "¡Gracias, adiós!",
       "de": "Danke, auf Wiedersehen!"
      },
      "wrong": [
       "Sorry, I don't understand.",
       "The station is closed."
      ],
      "alts": [
       "Thanks, goodbye!",
       "Thank you, bye!"
      ],
      "qAud": "audio/dlg/en/dlg-weg-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-cafe-t5-a.mp3"
     }
    ]
   },
   {
    "id": "friseur",
    "ico": "💇",
    "title": "Friseur",
    "sub": "Haarschnitt ohne Termin, wie kurz, Haare waschen, Preis, bezahlen, bedanken (6 Wechsel)",
    "role": "Friseurin",
    "turns": [
     {
      "q": "Hello! What would you like?",
      "a": "I want to get a haircut.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ รับอะไรดีคะ",
       "es": "¡Hola! ¿Qué desea?",
       "de": "Hallo! Was möchten Sie?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt tóc.",
       "th": "ผมต้องการตัดผมครับ",
       "es": "Quiero cortarme el pelo.",
       "de": "Ich möchte mir die Haare schneiden lassen."
      },
      "wrong": [
       "I want to dye my hair.",
       "I want to get my hair washed."
      ],
      "alts": [
       "I'd like a haircut.",
       "I want a haircut."
      ],
      "qAud": "audio/dlg/en/dlg-markt-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t1-a.mp3"
     },
     {
      "q": "Do you have an appointment?",
      "a": "No, I don't have an appointment.",
      "qTr": {
       "vi": "Anh có đặt lịch trước không ạ?",
       "th": "คุณจองคิวไว้ไหมคะ",
       "es": "¿Tiene cita previa?",
       "de": "Haben Sie einen Termin?"
      },
      "aTr": {
       "vi": "Không, tôi không đặt lịch trước.",
       "th": "ไม่ครับ ผมไม่ได้จองคิวไว้ครับ",
       "es": "No, no tengo cita previa.",
       "de": "Nein, ich habe keinen Termin."
      },
      "wrong": [
       "Yes, I have an appointment at three.",
       "I have been waiting for a very long time."
      ],
      "alts": [
       "No, I haven't booked."
      ],
      "qAud": "audio/dlg/en/dlg-friseur-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t2-a.mp3"
     },
     {
      "q": "Would you like it short or long?",
      "a": "I want it a little shorter.",
      "qTr": {
       "vi": "Anh muốn cắt ngắn hay để dài?",
       "th": "ต้องการตัดสั้นหรือไว้ยาวคะ",
       "es": "¿Lo quiere corto o largo?",
       "de": "Möchten Sie es kurz oder lang?"
      },
      "aTr": {
       "vi": "Tôi muốn cắt ngắn một chút.",
       "th": "ผมต้องการตัดสั้นนิดหน่อยครับ",
       "es": "Lo quiero un poco más corto.",
       "de": "Ich möchte es etwas kürzer."
      },
      "wrong": [
       "I want it a little longer.",
       "I want it the same as now."
      ],
      "alts": [
       "Just a little shorter, please."
      ],
      "qAud": "audio/dlg/en/dlg-friseur-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t3-a.mp3"
     },
     {
      "q": "Would you like your hair washed too?",
      "a": "Yes, wash my hair too.",
      "qTr": {
       "vi": "Anh có muốn gội đầu không ạ?",
       "th": "สระผมด้วยไหมคะ",
       "es": "¿Quiere lavarse el pelo también?",
       "de": "Möchten Sie auch die Haare waschen?"
      },
      "aTr": {
       "vi": "Có, cho tôi gội đầu.",
       "th": "ครับ สระผมด้วยครับ",
       "es": "Sí, láveme el pelo también.",
       "de": "Ja, waschen Sie mir auch die Haare."
      },
      "wrong": [
       "No, just a cut.",
       "Yes, but cut first."
      ],
      "alts": [
       "Yes, please wash my hair too."
      ],
      "qAud": "audio/dlg/en/dlg-friseur-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t4-a.mp3"
     },
     {
      "q": "All done. Do you like it?",
      "a": "Very nice! How much is it?",
      "qTr": {
       "vi": "Xong rồi ạ. Anh thấy được không?",
       "th": "เสร็จแล้วค่ะ ถูกใจไหมคะ",
       "es": "Ya está. ¿Le gusta?",
       "de": "Fertig. Gefällt es Ihnen?"
      },
      "aTr": {
       "vi": "Đẹp lắm! Bao nhiêu tiền ạ?",
       "th": "สวยมากครับ เท่าไหร่ครับ",
       "es": "¡Muy bien! ¿Cuánto es?",
       "de": "Sehr schön! Wie viel macht es?"
      },
      "wrong": [
       "Very nice! See you next time!",
       "I want it cut again."
      ],
      "alts": [
       "Very nice! How much do I owe you?"
      ],
      "qAud": "audio/dlg/en/dlg-friseur-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t5-a.mp3"
     },
     {
      "q": "That's ten dollars.",
      "a": "Here is the money. The hair looks great, thank you!",
      "qTr": {
       "vi": "Của anh hết mười đô la ạ.",
       "th": "ทั้งหมดสิบดอลลาร์ค่ะ",
       "es": "Son diez dólares.",
       "de": "Das macht zehn Dollar."
      },
      "aTr": {
       "vi": "Đây là tiền. Tóc đẹp quá, cảm ơn em!",
       "th": "นี่เงินครับ ผมสวยมาก ขอบคุณครับ",
       "es": "Aquí tiene. ¡El pelo quedó muy bien, gracias!",
       "de": "Hier ist das Geld. Die Haare sind sehr schön, danke!"
      },
      "wrong": [
       "Here is the money. I want to change the hairstyle.",
       "Can I pay by card?"
      ],
      "alts": [
       "Here you go. The hair looks great, thank you!"
      ],
      "qAud": "audio/dlg/en/dlg-friseur-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-friseur-t6-a.mp3"
     }
    ]
   },
   {
    "id": "post",
    "ico": "📦",
    "title": "Post – Paket schicken",
    "sub": "Paket nach Deutschland schicken, normaler Versand, Preis, Dauer, Adresse, bar zahlen (6 Wechsel)",
    "role": "Postangestellte",
    "turns": [
     {
      "q": "Hello! What do you need?",
      "a": "I want to send this to Germany.",
      "qTr": {
       "vi": "Chào anh! Anh cần gì ạ?",
       "th": "สวัสดีค่ะ ต้องการอะไรคะ",
       "es": "¡Hola! ¿Qué necesita?",
       "de": "Hallo! Was brauchen Sie?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi cái này về Đức.",
       "th": "ผมต้องการส่งสิ่งนี้ไปเยอรมนีครับ",
       "es": "Quiero enviar esto a Alemania.",
       "de": "Ich möchte das nach Deutschland schicken."
      },
      "wrong": [
       "I want to send this to America.",
       "I want to buy stamps."
      ],
      "alts": [
       "I'd like to send this to Germany."
      ],
      "qAud": "audio/dlg/en/dlg-apotheke-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t1-a.mp3"
     },
     {
      "q": "Do you want to send it regular or express?",
      "a": "I want to send it regular.",
      "qTr": {
       "vi": "Anh muốn gửi thường hay gửi nhanh?",
       "th": "จะส่งแบบธรรมดาหรือแบบด่วนคะ",
       "es": "¿Lo quiere enviar normal o urgente?",
       "de": "Möchten Sie es normal oder schnell schicken?"
      },
      "aTr": {
       "vi": "Tôi muốn gửi thường.",
       "th": "ผมต้องการส่งแบบธรรมดาครับ",
       "es": "Quiero enviarlo normal.",
       "de": "Ich möchte es normal schicken."
      },
      "wrong": [
       "I want to send it express.",
       "I haven't packed it yet."
      ],
      "alts": [
       "Regular, please."
      ],
      "qAud": "audio/dlg/en/dlg-post-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t2-a.mp3"
     },
     {
      "q": "Sending it regular is cheaper.",
      "a": "How much is the shipping?",
      "qTr": {
       "vi": "Gửi thường thì rẻ hơn.",
       "th": "ส่งแบบธรรมดาถูกกว่าค่ะ",
       "es": "El envío normal es más barato.",
       "de": "Normal schicken ist billiger."
      },
      "aTr": {
       "vi": "Phí gửi bao nhiêu tiền?",
       "th": "ค่าส่งเท่าไหร่ครับ",
       "es": "¿Cuánto cuesta el envío?",
       "de": "Wie viel kostet der Versand?"
      },
      "wrong": [
       "How much is express shipping?",
       "What time does the post office open?"
      ],
      "alts": [
       "How much does shipping cost?",
       "How much is postage?"
      ],
      "qAud": "audio/dlg/en/dlg-post-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t3-a.mp3"
     },
     {
      "q": "That's fifty dollars.",
      "a": "How long does it take?",
      "qTr": {
       "vi": "Năm mươi đô la ạ.",
       "th": "ห้าสิบดอลลาร์ค่ะ",
       "es": "Son cincuenta dólares.",
       "de": "Das macht fünfzig Dollar."
      },
      "aTr": {
       "vi": "Gửi mất bao lâu?",
       "th": "ใช้เวลานานเท่าไหร่ครับ",
       "es": "¿Cuánto tiempo tarda?",
       "de": "Wie lange dauert es?"
      },
      "wrong": [
       "How much does it cost to send?",
       "I need a box."
      ],
      "alts": [
       "How long will it take?"
      ],
      "qAud": "audio/dlg/en/dlg-post-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t4-a.mp3"
     },
     {
      "q": "About two weeks. Write the address here.",
      "a": "Yes, I'll write it right now.",
      "qTr": {
       "vi": "Khoảng hai tuần. Anh viết địa chỉ vào đây nhé.",
       "th": "ประมาณสองสัปดาห์ค่ะ เขียนที่อยู่ตรงนี้นะคะ",
       "es": "Unas dos semanas. Escriba la dirección aquí.",
       "de": "Etwa zwei Wochen. Schreiben Sie die Adresse hierhin."
      },
      "aTr": {
       "vi": "Vâng, tôi viết ngay.",
       "th": "ครับ ผมจะเขียนเดี๋ยวนี้ครับ",
       "es": "Sí, la escribo ahora mismo.",
       "de": "Ja, ich schreibe sie sofort."
      },
      "wrong": [
       "Yes, I'll sign it right now.",
       "I don't have the address."
      ],
      "alts": [
       "Yes, I'll write it now."
      ],
      "qAud": "audio/dlg/en/dlg-post-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t5-a.mp3"
     },
     {
      "q": "All done. Will you pay cash or by card?",
      "a": "I'll pay cash.",
      "qTr": {
       "vi": "Xong rồi ạ. Anh trả tiền mặt hay thẻ?",
       "th": "เรียบร้อยค่ะ จ่ายเงินสดหรือบัตรคะ",
       "es": "Listo. ¿Paga en efectivo o con tarjeta?",
       "de": "Fertig. Zahlen Sie bar oder mit Karte?"
      },
      "aTr": {
       "vi": "Tôi trả tiền mặt.",
       "th": "ผมจ่ายเงินสดครับ",
       "es": "Pago en efectivo.",
       "de": "Ich zahle bar."
      },
      "wrong": [
       "I'll pay by card.",
       "I need to send a letter."
      ],
      "alts": [
       "Cash, please."
      ],
      "qAud": "audio/dlg/en/dlg-post-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-post-t6-a.mp3"
     }
    ]
   },
   {
    "id": "einladung",
    "ico": "💌",
    "title": "Einladung & Smalltalk",
    "sub": "Neue Bekannte lädt zum Kaffee ein, Uhrzeit, Treffpunkt, wie lange schon in Vietnam, Verabschiedung (6 Wechsel)",
    "role": "Bekannte",
    "turns": [
     {
      "q": "Are you free this weekend?",
      "a": "Yes, I'm free.",
      "qTr": {
       "vi": "Cuối tuần này bạn có rảnh không?",
       "th": "สุดสัปดาห์นี้คุณว่างไหมคะ",
       "es": "¿Estás libre este fin de semana?",
       "de": "Hast du dieses Wochenende Zeit?"
      },
      "aTr": {
       "vi": "Có, mình rảnh.",
       "th": "ครับ ผมว่างครับ",
       "es": "Sí, estoy libre.",
       "de": "Ja, ich habe Zeit."
      },
      "wrong": [
       "No, I'm busy.",
       "I don't know."
      ],
      "alts": [
       "Yes, I have time."
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t1-a.mp3"
     },
     {
      "q": "Shall we have a coffee?",
      "a": "Sure, good idea!",
      "qTr": {
       "vi": "Mình đi uống cà phê nhé?",
       "th": "ไปดื่มกาแฟกันไหมคะ",
       "es": "¿Tomamos un café?",
       "de": "Trinken wir einen Kaffee?"
      },
      "aTr": {
       "vi": "Được, ý kiến hay!",
       "th": "ได้ครับ ความคิดดีครับ",
       "es": "¡Vale, buena idea!",
       "de": "Gerne, gute Idee!"
      },
      "wrong": [
       "No, I don't like coffee.",
       "I have to go to work."
      ],
      "alts": [
       "Yes, good idea!",
       "Sure, that's a good idea!"
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t2-a.mp3"
     },
     {
      "q": "Saturday at seven in the evening?",
      "a": "Sure, Saturday at seven in the evening.",
      "qTr": {
       "vi": "Bảy giờ tối thứ Bảy được không?",
       "th": "วันเสาร์หนึ่งทุ่มได้ไหมคะ",
       "es": "¿El sábado a las siete de la tarde?",
       "de": "Samstag um sieben Uhr abends?"
      },
      "aTr": {
       "vi": "Được, bảy giờ tối thứ Bảy.",
       "th": "ได้ครับ วันเสาร์หนึ่งทุ่มครับ",
       "es": "Vale, el sábado a las siete de la tarde.",
       "de": "Gerne, Samstag um sieben Uhr abends."
      },
      "wrong": [
       "Sure, Friday at eight in the evening.",
       "On Saturday I'm going to Hanoi."
      ],
      "alts": [
       "OK, Saturday at seven p.m."
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t3-a.mp3"
     },
     {
      "q": "Where shall we meet?",
      "a": "Let's meet at the café near the lake.",
      "qTr": {
       "vi": "Mình gặp nhau ở đâu?",
       "th": "เจอกันที่ไหนดีคะ",
       "es": "¿Dónde quedamos?",
       "de": "Wo treffen wir uns?"
      },
      "aTr": {
       "vi": "Mình gặp nhau ở quán cà phê gần hồ nhé.",
       "th": "เจอกันที่ร้านกาแฟใกล้ทะเลสาบนะครับ",
       "es": "Quedamos en la cafetería cerca del lago.",
       "de": "Wir treffen uns im Café in der Nähe des Sees."
      },
      "wrong": [
       "Let's meet at the café near the market.",
       "I haven't had coffee yet."
      ],
      "alts": [
       "Let's meet at the coffee shop near the lake."
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t4-a.mp3"
     },
     {
      "q": "How long have you been in Vietnam?",
      "a": "I have been in Vietnam for two months.",
      "qTr": {
       "vi": "Bạn đến Việt Nam bao lâu rồi?",
       "th": "คุณมาเวียดนามนานแค่ไหนแล้วคะ",
       "es": "¿Cuánto tiempo llevas en Vietnam?",
       "de": "Wie lange bist du schon in Vietnam?"
      },
      "aTr": {
       "vi": "Mình đến Việt Nam được hai tháng rồi.",
       "th": "ผมมาเวียดนามได้สองเดือนแล้วครับ",
       "es": "Llevo dos meses en Vietnam.",
       "de": "Ich bin seit zwei Monaten in Vietnam."
      },
      "wrong": [
       "I have been in Vietnam for two years.",
       "I like Vietnamese food."
      ],
      "alts": [
       "I've been in Vietnam for two months."
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t5-a.mp3"
     },
     {
      "q": "Great! See you on Saturday!",
      "a": "See you on Saturday!",
      "qTr": {
       "vi": "Hay quá! Hẹn gặp bạn vào thứ Bảy nhé!",
       "th": "เยี่ยมเลยค่ะ แล้วเจอกันวันเสาร์นะคะ",
       "es": "¡Qué bien! ¡Nos vemos el sábado!",
       "de": "Wie schön! Wir sehen uns am Samstag!"
      },
      "aTr": {
       "vi": "Hẹn gặp lại bạn vào thứ Bảy!",
       "th": "แล้วเจอกันวันเสาร์ครับ",
       "es": "¡Nos vemos el sábado!",
       "de": "Wir sehen uns am Samstag!"
      },
      "wrong": [
       "See you on Sunday!",
       "I have to go now."
      ],
      "alts": [
       "See you Saturday!"
      ],
      "qAud": "audio/dlg/en/dlg-einladung-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-einladung-t6-a.mp3"
     }
    ]
   },
   {
    "id": "notfall",
    "ico": "🆘",
    "title": "Notfall – Hilfe holen",
    "sub": "Um Hilfe rufen: Freundin vor dem Hotel gestürzt, Bein schmerzt, Krankenwagen, warten, danken (6 Wechsel)",
    "role": "Passantin / Helferin",
    "turns": [
     {
      "q": "What happened?",
      "a": "Help me, please! My friend has fallen.",
      "qTr": {
       "vi": "Có chuyện gì thế em?",
       "th": "เกิดอะไรขึ้นคะ",
       "es": "¿Qué ha pasado?",
       "de": "Was ist passiert?"
      },
      "aTr": {
       "vi": "Chị ơi, giúp em với! Bạn em bị ngã.",
       "th": "ช่วยด้วยครับ เพื่อนผมล้มครับ",
       "es": "¡Ayúdeme, por favor! Mi amiga se ha caído.",
       "de": "Helfen Sie mir! Meine Freundin ist gestürzt."
      },
      "wrong": [
       "Help me, please! I have lost my wallet.",
       "Nothing happened, my friend is fine."
      ],
      "alts": [
       "Please help me! My friend fell."
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t1-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t1-a.mp3"
     },
     {
      "q": "Where did your friend fall?",
      "a": "My friend fell in front of the hotel.",
      "qTr": {
       "vi": "Bạn em ngã ở đâu?",
       "th": "เพื่อนคุณล้มที่ไหนคะ",
       "es": "¿Dónde se ha caído su amiga?",
       "de": "Wo ist Ihre Freundin gestürzt?"
      },
      "aTr": {
       "vi": "Bạn em ngã ở trước cửa khách sạn.",
       "th": "เพื่อนผมล้มอยู่หน้าโรงแรมครับ",
       "es": "Mi amiga se ha caído delante del hotel.",
       "de": "Meine Freundin ist vor dem Hotel gestürzt."
      },
      "wrong": [
       "My friend fell in front of the station.",
       "My friend has already gone back to the hotel."
      ],
      "alts": [
       "In front of the hotel."
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t2-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t2-a.mp3"
     },
     {
      "q": "Is your friend in pain?",
      "a": "Yes, her leg hurts.",
      "qTr": {
       "vi": "Bạn em có đau không?",
       "th": "เพื่อนคุณเจ็บไหมคะ",
       "es": "¿Le duele algo a su amiga?",
       "de": "Hat Ihre Freundin Schmerzen?"
      },
      "aTr": {
       "vi": "Có, bạn em đau chân.",
       "th": "ครับ เพื่อนผมเจ็บขาครับ",
       "es": "Sí, le duele la pierna.",
       "de": "Ja, ihr Bein tut weh."
      },
      "wrong": [
       "Yes, her arm hurts.",
       "No, my friend is just tired."
      ],
      "alts": [
       "Yes, her leg is hurting."
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t3-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t3-a.mp3"
     },
     {
      "q": "Do you want me to call an ambulance?",
      "a": "Yes, please call an ambulance.",
      "qTr": {
       "vi": "Em muốn chị gọi xe cấp cứu không?",
       "th": "ให้ฉันเรียกรถพยาบาลไหมคะ",
       "es": "¿Quiere que llame a una ambulancia?",
       "de": "Soll ich einen Krankenwagen rufen?"
      },
      "aTr": {
       "vi": "Vâng, chị gọi xe cấp cứu giúp em.",
       "th": "ครับ ช่วยเรียกรถพยาบาลให้ผมด้วยครับ",
       "es": "Sí, llame a una ambulancia, por favor.",
       "de": "Ja, rufen Sie für mich einen Krankenwagen."
      },
      "wrong": [
       "No, an ambulance is not necessary.",
       "I want to call a taxi."
      ],
      "alts": [
       "Yes, call an ambulance, please."
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t4-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t4-a.mp3"
     },
     {
      "q": "The ambulance is on its way. Stay with your friend.",
      "a": "Yes, I'll stay here. How long until the ambulance arrives?",
      "qTr": {
       "vi": "Xe cấp cứu đang đến. Em ở lại với bạn nhé.",
       "th": "รถพยาบาลกำลังมาค่ะ อยู่กับเพื่อนไว้นะคะ",
       "es": "La ambulancia está en camino. Quédese con su amiga.",
       "de": "Der Krankenwagen ist unterwegs. Bleiben Sie bei Ihrer Freundin."
      },
      "aTr": {
       "vi": "Vâng, em ở lại đây. Bao lâu thì xe cấp cứu đến?",
       "th": "ครับ ผมจะอยู่ที่นี่ครับ รถพยาบาลจะมาถึงอีกนานไหมครับ",
       "es": "Sí, me quedo aquí. ¿Cuánto tardará la ambulancia?",
       "de": "Ja, ich bleibe hier. Wie lange dauert es, bis der Krankenwagen kommt?"
      },
      "wrong": [
       "Yes, I'll stay here. Where exactly is the hospital?",
       "No, I have to leave right now."
      ],
      "alts": [
       "Yes, I'll stay here. How long will the ambulance take?"
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t5-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t5-a.mp3"
     },
     {
      "q": "About five more minutes.",
      "a": "Thank you very much!",
      "qTr": {
       "vi": "Khoảng năm phút nữa.",
       "th": "อีกประมาณห้านาทีค่ะ",
       "es": "Unos cinco minutos más.",
       "de": "Noch etwa fünf Minuten."
      },
      "aTr": {
       "vi": "Cảm ơn chị nhiều!",
       "th": "ขอบคุณมากครับ",
       "es": "¡Muchas gracias!",
       "de": "Vielen Dank!"
      },
      "wrong": [
       "Five minutes is too long.",
       "I don't need help anymore."
      ],
      "alts": [
       "Thanks a lot!",
       "Thank you!"
      ],
      "qAud": "audio/dlg/en/dlg-notfall-t6-q.mp3",
      "aAud": "audio/dlg/en/dlg-notfall-t6-a.mp3"
     }
    ]
   }
  ]
 }
};
