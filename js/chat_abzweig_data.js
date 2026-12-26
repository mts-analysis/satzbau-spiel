/* easy Talk v72 – Chat mit Abzweig: 4 Szenen mit Abzweigungen (Grab-Fahrt, Restaurant, Markt, Apotheke)
   für alle 5 Zielsprachen. Jede Zeile: t = Text in der Zielsprache, tr = Übersetzung in die anderen Sprachen
   (Währung der Zielsprache), aud = Google-TTS-MP3 in audio/dlg/chat/<zielsprache>/. */
window.CHAT_ABZWEIG = {
 "scenes": [
  {
   "id": "grab",
   "ico": "🛵",
   "title": {
    "vi": "Grab-Fahrt",
    "th": "Grab-Fahrt",
    "es": "Grab-Fahrt",
    "de": "Grab-Fahrt",
    "en": "Grab-Fahrt"
   },
   "role": {
    "vi": "Tài xế Grab",
    "th": "คนขับ Grab",
    "es": "Conductora de Grab",
    "de": "Grab-Fahrerin",
    "en": "Grab driver"
   },
   "start": "s",
   "byTgt": {
    "vi": {
     "s": {
      "p": {
       "t": "Chào anh! Anh muốn đi đâu ạ?",
       "tr": {
        "th": "สวัสดีค่ะ จะไปไหนคะ",
        "es": "¡Hola! ¿Adónde quiere ir?",
        "de": "Hallo! Wohin möchten Sie fahren?",
        "en": "Hello! Where would you like to go?"
       },
       "aud": "audio/dlg/chat/vi/chat-ca86962449.mp3"
      },
      "c": [
       {
        "t": "Cho tôi đến khách sạn Hoa Sen.",
        "tr": {
         "th": "พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Lléveme al hotel Hoa Sen.",
         "de": "Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/vi/chat-6dcf4ac3a7.mp3",
        "next": "g2",
        "k": 0,
        "alts": [
         "Đến khách sạn Hoa Sen."
        ]
       },
       {
        "t": "Cho tôi đến sân bay.",
        "tr": {
         "th": "พาผมไปสนามบินครับ",
         "es": "Lléveme al aeropuerto.",
         "de": "Bringen Sie mich zum Flughafen.",
         "en": "Take me to the airport."
        },
        "aud": "audio/dlg/chat/vi/chat-69772fce59.mp3",
        "next": "g7",
        "k": 1,
        "alts": [
         "Đến sân bay."
        ]
       }
      ]
     },
     "g2": {
      "p": {
       "t": "Vâng, đi khoảng hai mươi phút ạ.",
       "tr": {
        "th": "ได้ค่ะ ไปประมาณยี่สิบนาทีค่ะ",
        "es": "Sí, unos veinte minutos.",
        "de": "Ja, ungefähr zwanzig Minuten.",
        "en": "Yes, about twenty minutes."
       },
       "aud": "audio/dlg/chat/vi/chat-3b31888ce2.mp3"
      },
      "c": [
       {
        "t": "Hết bao nhiêu tiền?",
        "tr": {
         "th": "ทั้งหมดเท่าไหร่ครับ",
         "es": "¿Cuánto es en total?",
         "de": "Wie viel ist es insgesamt?",
         "en": "How much is it in total?"
        },
        "aud": "audio/dlg/chat/vi/chat-aab5109070.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Chị đi đường nhanh nhất nhé.",
        "tr": {
         "th": "ไปเส้นทางที่เร็วที่สุดนะครับ",
         "es": "Vaya por el camino más rápido.",
         "de": "Fahren Sie die schnellste Strecke.",
         "en": "Take the fastest route."
        },
        "aud": "audio/dlg/chat/vi/chat-1f08a5f69c.mp3",
        "next": "g4",
        "k": 1
       }
      ]
     },
     "g3": {
      "p": {
       "t": "Khoảng một trăm nghìn đồng ạ.",
       "tr": {
        "th": "ประมาณหนึ่งแสนดองค่ะ",
        "es": "Unos cien mil dongs.",
        "de": "Ungefähr einhunderttausend Dong.",
        "en": "About one hundred thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-e12dc98015.mp3"
      },
      "c": [
       {
        "t": "Được, đi thôi.",
        "tr": {
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/vi/chat-4d0ad5a4e9.mp3",
        "next": "g5",
        "k": 0
       },
       {
        "t": "Đắt quá. Tôi đi xe khác.",
        "tr": {
         "th": "แพงไปครับ ผมไปรถคันอื่น",
         "es": "Es muy caro. Tomo otro coche.",
         "de": "Zu teuer. Ich nehme ein anderes Auto.",
         "en": "Too expensive. I'll take another car."
        },
        "aud": "audio/dlg/chat/vi/chat-fd57774b93.mp3",
        "next": "e_teuer",
        "k": 1
       }
      ]
     },
     "g4": {
      "p": {
       "t": "Vâng, tôi sẽ đi đường nhanh nhất.",
       "tr": {
        "th": "ได้ค่ะ จะไปเส้นทางที่เร็วที่สุดค่ะ",
        "es": "Vale, iré por el camino más rápido.",
        "de": "Ja, ich werde die schnellste Strecke fahren.",
        "en": "OK, I'll take the fastest route."
       },
       "aud": "audio/dlg/chat/vi/chat-8034ff0205.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn chị. Hết bao nhiêu tiền?",
        "tr": {
         "th": "ขอบคุณครับ ทั้งหมดเท่าไหร่ครับ",
         "es": "Gracias. ¿Cuánto es en total?",
         "de": "Danke. Wie viel ist es insgesamt?",
         "en": "Thank you. How much is it in total?"
        },
        "aud": "audio/dlg/chat/vi/chat-cc3f766533.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Được, đi thôi.",
        "tr": {
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/vi/chat-4d0ad5a4e9.mp3",
        "next": "g5",
        "k": 1
       }
      ]
     },
     "g5": {
      "p": {
       "t": "Đến khách sạn rồi ạ. Hết một trăm nghìn đồng.",
       "tr": {
        "th": "ถึงโรงแรมแล้วค่ะ หนึ่งแสนดองค่ะ",
        "es": "Ya estamos en el hotel. Son cien mil dongs.",
        "de": "Wir sind am Hotel. Das macht einhunderttausend Dong.",
        "en": "We're at the hotel. That's one hundred thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-83fe41326a.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "g6",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "g9",
        "k": 1
       }
      ]
     },
     "g6": {
      "p": {
       "t": "Cảm ơn anh! Tạm biệt anh!",
       "tr": {
        "th": "ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "¡Gracias! ¡Adiós!",
        "de": "Danke! Auf Wiedersehen!",
        "en": "Thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-775c46e122.mp3"
      },
      "c": [
       {
        "t": "Tạm biệt chị!",
        "tr": {
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-99603c78e7.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Chị cho tôi xin hóa đơn.",
        "tr": {
         "th": "ขอใบเสร็จด้วยครับ",
         "es": "Deme un recibo.",
         "de": "Geben Sie mir eine Quittung.",
         "en": "Give me a receipt."
        },
        "aud": "audio/dlg/chat/vi/chat-fb4f80dc9f.mp3",
        "next": "g8",
        "k": 1
       }
      ]
     },
     "g8": {
      "p": {
       "t": "Vâng, hóa đơn của anh đây.",
       "tr": {
        "th": "ได้ค่ะ นี่ใบเสร็จค่ะ",
        "es": "Sí, aquí tiene su recibo.",
        "de": "Ja, hier ist Ihre Quittung.",
        "en": "Yes, here is your receipt."
       },
       "aud": "audio/dlg/chat/vi/chat-05d6cbac8d.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn chị, tạm biệt chị!",
        "tr": {
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-2cab22ce33.mp3",
        "next": "e_quittung",
        "k": 0
       },
       {
        "t": "Hóa đơn này bị sai.",
        "tr": {
         "th": "ใบเสร็จนี้ผิดครับ",
         "es": "Este recibo está mal.",
         "de": "Diese Quittung ist falsch.",
         "en": "This receipt is wrong."
        },
        "aud": "audio/dlg/chat/vi/chat-2819ebea66.mp3",
        "next": "e_quittung_falsch",
        "k": 1
       }
      ]
     },
     "g9": {
      "p": {
       "t": "Được ạ, anh thanh toán thẻ ở đây.",
       "tr": {
        "th": "ได้ค่ะ จ่ายด้วยบัตรตรงนี้ค่ะ",
        "es": "Sí, paga con tarjeta aquí.",
        "de": "Ja, Sie zahlen hier mit Karte.",
        "en": "Yes, you pay by card here."
       },
       "aud": "audio/dlg/chat/vi/chat-68d4f97813.mp3"
      },
      "c": [
       {
        "t": "Xong rồi. Cảm ơn chị!",
        "tr": {
         "th": "เรียบร้อยครับ ขอบคุณครับ",
         "es": "Listo. ¡Gracias!",
         "de": "Fertig. Danke!",
         "en": "Done. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-0f49d9f720.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Thẻ của tôi không dùng được.",
        "tr": {
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/vi/chat-9586a3bbd6.mp3",
        "next": "g10",
        "k": 1
       }
      ]
     },
     "g10": {
      "p": {
       "t": "Vậy anh trả tiền mặt nhé.",
       "tr": {
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/vi/chat-b7a9c9951a.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "Tôi không có tiền mặt.",
        "tr": {
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/vi/chat-39cc628519.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "g7": {
      "p": {
       "t": "Sân bay hơi xa. Giá khoảng hai trăm nghìn đồng.",
       "tr": {
        "th": "สนามบินค่อนข้างไกลค่ะ ราคาประมาณสองแสนดองค่ะ",
        "es": "El aeropuerto está un poco lejos. Cuesta unos doscientos mil dongs.",
        "de": "Der Flughafen ist etwas weit. Es kostet ungefähr zweihunderttausend Dong.",
        "en": "The airport is a bit far. It costs about two hundred thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-bf3bd52d30.mp3"
      },
      "c": [
       {
        "t": "Được, đi thôi.",
        "tr": {
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/vi/chat-4d0ad5a4e9.mp3",
        "next": "g11",
        "k": 0
       },
       {
        "t": "Đắt quá. Cho tôi đến khách sạn Hoa Sen.",
        "tr": {
         "th": "แพงไปครับ พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Es muy caro. Lléveme al hotel Hoa Sen.",
         "de": "Zu teuer. Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Too expensive. Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/vi/chat-78461b60d1.mp3",
        "next": "g2",
        "k": 1
       }
      ]
     },
     "g11": {
      "p": {
       "t": "Đến sân bay rồi ạ. Hết hai trăm nghìn đồng.",
       "tr": {
        "th": "ถึงสนามบินแล้วค่ะ สองแสนดองค่ะ",
        "es": "Ya estamos en el aeropuerto. Son doscientos mil dongs.",
        "de": "Wir sind am Flughafen. Das macht zweihunderttausend Dong.",
        "en": "We're at the airport. That's two hundred thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-6336d79ee5.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_flughafen",
        "k": 0
       },
       {
        "t": "Chị đợi tôi ở đây được không?",
        "tr": {
         "th": "รอผมที่นี่ได้ไหมครับ",
         "es": "¿Puede esperarme aquí?",
         "de": "Können Sie hier auf mich warten?",
         "en": "Can you wait for me here?"
        },
        "aud": "audio/dlg/chat/vi/chat-c66401ba55.mp3",
        "next": "g12",
        "k": 1
       }
      ]
     },
     "g12": {
      "p": {
       "t": "Được ạ, tôi đợi anh mười phút.",
       "tr": {
        "th": "ได้ค่ะ จะรอคุณสิบนาทีค่ะ",
        "es": "Sí, le espero diez minutos.",
        "de": "Ja, ich warte zehn Minuten auf Sie.",
        "en": "Yes, I'll wait for you for ten minutes."
       },
       "aud": "audio/dlg/chat/vi/chat-a5dbf9c524.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn chị, tạm biệt chị!",
        "tr": {
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-2cab22ce33.mp3",
        "next": "e_warten",
        "k": 0
       },
       {
        "t": "Thôi, chị không cần đợi đâu.",
        "tr": {
         "th": "ไม่เป็นไร ไม่ต้องรอหรอกครับ",
         "es": "No, no hace falta que espere.",
         "de": "Nein, Sie müssen nicht warten.",
         "en": "No, you don't need to wait."
        },
        "aud": "audio/dlg/chat/vi/chat-06f5154782.mp3",
        "next": "e_nicht_warten",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Cảm ơn anh, chúc anh một ngày tốt lành!",
       "tr": {
        "th": "ขอบคุณค่ะ ขอให้เป็นวันที่ดีนะคะ",
        "es": "¡Gracias, que tenga un buen día!",
        "de": "Danke, ich wünsche Ihnen einen schönen Tag!",
        "en": "Thank you, have a nice day!"
       },
       "aud": "audio/dlg/chat/vi/chat-dbb185869f.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Đến khách sạn và trả tiền mặt",
       "tr": {
        "th": "ถึงโรงแรมและจ่ายเงินสด",
        "es": "Llegaste al hotel y pagaste en efectivo",
        "de": "Am Hotel angekommen und bar bezahlt",
        "en": "Arrived at the hotel and paid in cash"
       }
      }
     },
     "e_quittung": {
      "p": {
       "t": "Tạm biệt anh, hẹn gặp lại!",
       "tr": {
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-6ab1efa184.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Chào tạm biệt và nhận hóa đơn",
       "tr": {
        "th": "รับใบเสร็จแล้วบอกลา",
        "es": "Te despediste con el recibo",
        "de": "Mit Quittung verabschiedet",
        "en": "Said goodbye with a receipt"
       }
      }
     },
     "e_quittung_falsch": {
      "p": {
       "t": "Xin lỗi anh, để tôi kiểm tra lại hóa đơn.",
       "tr": {
        "th": "ขอโทษค่ะ จะตรวจสอบใบเสร็จใหม่อีกครั้งค่ะ",
        "es": "Perdone, voy a revisar el recibo.",
        "de": "Entschuldigung, ich prüfe die Quittung noch einmal.",
        "en": "Sorry, I'll check the receipt again."
       },
       "aud": "audio/dlg/chat/vi/chat-67c3c2f6d5.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Hóa đơn bị sai",
       "tr": {
        "th": "ใบเสร็จผิด",
        "es": "El recibo estaba mal",
        "de": "Die Quittung war falsch",
        "en": "The receipt was wrong"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Thanh toán thành công. Cảm ơn anh!",
       "tr": {
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/vi/chat-ed18641d83.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Trả bằng thẻ",
       "tr": {
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Vâng, cảm ơn anh! Tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-19edb233b9.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Thẻ không dùng được, trả tiền mặt",
       "tr": {
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Thế thì anh chuyển khoản cho tôi nhé.",
       "tr": {
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/vi/chat-607a05f8a3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Không có tiền mặt",
       "tr": {
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_teuer": {
      "p": {
       "t": "Vâng, tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-ccf59ce14d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Vì giá cao nên đi xe khác",
       "tr": {
        "th": "เพราะราคาแพง จึงไปรถคันอื่น",
        "es": "Por el precio tomaste otro coche",
        "de": "Wegen des Preises ein anderes Auto genommen",
        "en": "Took another car because of the price"
       }
      }
     },
     "e_flughafen": {
      "p": {
       "t": "Cảm ơn anh, chúc anh đi đường bình an!",
       "tr": {
        "th": "ขอบคุณค่ะ ขอให้เดินทางปลอดภัยนะคะ",
        "es": "¡Gracias, le deseo un buen viaje!",
        "de": "Danke, ich wünsche Ihnen eine gute Reise!",
        "en": "Thank you, I wish you a good trip!"
       },
       "aud": "audio/dlg/chat/vi/chat-35403d994e.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Đến sân bay",
       "tr": {
        "th": "ถึงสนามบิน",
        "es": "Llegaste al aeropuerto",
        "de": "Am Flughafen angekommen",
        "en": "Arrived at the airport"
       }
      }
     },
     "e_warten": {
      "p": {
       "t": "Vâng, tôi đợi anh ở đây.",
       "tr": {
        "th": "ได้ค่ะ จะรอตรงนี้ค่ะ",
        "es": "Sí, le espero aquí.",
        "de": "Ja, ich warte hier auf Sie.",
        "en": "Yes, I'll wait for you here."
       },
       "aud": "audio/dlg/chat/vi/chat-99b082515f.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Tài xế đợi bạn",
       "tr": {
        "th": "คนขับรอคุณอยู่",
        "es": "La conductora te espera",
        "de": "Die Fahrerin wartet auf dich",
        "en": "The driver is waiting for you"
       }
      }
     },
     "e_nicht_warten": {
      "p": {
       "t": "Vâng, tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-ccf59ce14d.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Chào tạm biệt, không cần đợi",
       "tr": {
        "th": "บอกลาโดยไม่ให้รอ",
        "es": "Te despediste sin que esperara",
        "de": "Ohne Warten verabschiedet",
        "en": "Said goodbye without waiting"
       }
      }
     }
    },
    "th": {
     "s": {
      "p": {
       "t": "สวัสดีค่ะ จะไปไหนคะ",
       "tr": {
        "vi": "Chào anh! Anh muốn đi đâu ạ?",
        "es": "¡Hola! ¿Adónde quiere ir?",
        "de": "Hallo! Wohin möchten Sie fahren?",
        "en": "Hello! Where would you like to go?"
       },
       "aud": "audio/dlg/chat/th/chat-cc5ae0bf12.mp3"
      },
      "c": [
       {
        "t": "พาผมไปโรงแรม Hoa Sen ครับ",
        "tr": {
         "vi": "Cho tôi đến khách sạn Hoa Sen.",
         "es": "Lléveme al hotel Hoa Sen.",
         "de": "Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/th/chat-4237dbf85b.mp3",
        "next": "g2",
        "k": 0,
        "alts": [
         "ไปโรงแรม Hoa Sen"
        ]
       },
       {
        "t": "พาผมไปสนามบินครับ",
        "tr": {
         "vi": "Cho tôi đến sân bay.",
         "es": "Lléveme al aeropuerto.",
         "de": "Bringen Sie mich zum Flughafen.",
         "en": "Take me to the airport."
        },
        "aud": "audio/dlg/chat/th/chat-5fef8a8559.mp3",
        "next": "g7",
        "k": 1,
        "alts": [
         "ไปสนามบิน"
        ]
       }
      ]
     },
     "g2": {
      "p": {
       "t": "ได้ค่ะ ไปประมาณยี่สิบนาทีค่ะ",
       "tr": {
        "vi": "Vâng, đi khoảng hai mươi phút ạ.",
        "es": "Sí, unos veinte minutos.",
        "de": "Ja, ungefähr zwanzig Minuten.",
        "en": "Yes, about twenty minutes."
       },
       "aud": "audio/dlg/chat/th/chat-4f37e7b462.mp3"
      },
      "c": [
       {
        "t": "ทั้งหมดเท่าไหร่ครับ",
        "tr": {
         "vi": "Hết bao nhiêu tiền?",
         "es": "¿Cuánto es en total?",
         "de": "Wie viel ist es insgesamt?",
         "en": "How much is it in total?"
        },
        "aud": "audio/dlg/chat/th/chat-87e8c61364.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "ไปเส้นทางที่เร็วที่สุดนะครับ",
        "tr": {
         "vi": "Chị đi đường nhanh nhất nhé.",
         "es": "Vaya por el camino más rápido.",
         "de": "Fahren Sie die schnellste Strecke.",
         "en": "Take the fastest route."
        },
        "aud": "audio/dlg/chat/th/chat-fd9456a60b.mp3",
        "next": "g4",
        "k": 1
       }
      ]
     },
     "g3": {
      "p": {
       "t": "ประมาณหนึ่งร้อยบาทค่ะ",
       "tr": {
        "vi": "Khoảng một trăm bạt ạ.",
        "es": "Unos cien bahts.",
        "de": "Ungefähr hundert Baht.",
        "en": "About one hundred baht."
       },
       "aud": "audio/dlg/chat/th/chat-236b0b15e2.mp3"
      },
      "c": [
       {
        "t": "ได้ครับ ไปกันเลย",
        "tr": {
         "vi": "Được, đi thôi.",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/th/chat-bc25e21109.mp3",
        "next": "g5",
        "k": 0
       },
       {
        "t": "แพงไปครับ ผมไปรถคันอื่น",
        "tr": {
         "vi": "Đắt quá. Tôi đi xe khác.",
         "es": "Es muy caro. Tomo otro coche.",
         "de": "Zu teuer. Ich nehme ein anderes Auto.",
         "en": "Too expensive. I'll take another car."
        },
        "aud": "audio/dlg/chat/th/chat-f492c57229.mp3",
        "next": "e_teuer",
        "k": 1
       }
      ]
     },
     "g4": {
      "p": {
       "t": "ได้ค่ะ จะไปเส้นทางที่เร็วที่สุดค่ะ",
       "tr": {
        "vi": "Vâng, tôi sẽ đi đường nhanh nhất.",
        "es": "Vale, iré por el camino más rápido.",
        "de": "Ja, ich werde die schnellste Strecke fahren.",
        "en": "OK, I'll take the fastest route."
       },
       "aud": "audio/dlg/chat/th/chat-24b458749c.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ทั้งหมดเท่าไหร่ครับ",
        "tr": {
         "vi": "Cảm ơn chị. Hết bao nhiêu tiền?",
         "es": "Gracias. ¿Cuánto es en total?",
         "de": "Danke. Wie viel ist es insgesamt?",
         "en": "Thank you. How much is it in total?"
        },
        "aud": "audio/dlg/chat/th/chat-f8038b616d.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "ได้ครับ ไปกันเลย",
        "tr": {
         "vi": "Được, đi thôi.",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/th/chat-bc25e21109.mp3",
        "next": "g5",
        "k": 1
       }
      ]
     },
     "g5": {
      "p": {
       "t": "ถึงโรงแรมแล้วค่ะ หนึ่งร้อยบาทค่ะ",
       "tr": {
        "vi": "Đến khách sạn rồi ạ. Hết một trăm bạt.",
        "es": "Ya estamos en el hotel. Son cien bahts.",
        "de": "Wir sind am Hotel. Das macht hundert Baht.",
        "en": "We're at the hotel. That's one hundred baht."
       },
       "aud": "audio/dlg/chat/th/chat-a68add6420.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "g6",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "g9",
        "k": 1
       }
      ]
     },
     "g6": {
      "p": {
       "t": "ขอบคุณค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Cảm ơn anh! Tạm biệt anh!",
        "es": "¡Gracias! ¡Adiós!",
        "de": "Danke! Auf Wiedersehen!",
        "en": "Thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-a6d69fd52b.mp3"
      },
      "c": [
       {
        "t": "ลาก่อนครับ",
        "tr": {
         "vi": "Tạm biệt chị!",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-165edb1eed.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "ขอใบเสร็จด้วยครับ",
        "tr": {
         "vi": "Chị cho tôi xin hóa đơn.",
         "es": "Deme un recibo.",
         "de": "Geben Sie mir eine Quittung.",
         "en": "Give me a receipt."
        },
        "aud": "audio/dlg/chat/th/chat-d202c92b27.mp3",
        "next": "g8",
        "k": 1
       }
      ]
     },
     "g8": {
      "p": {
       "t": "ได้ค่ะ นี่ใบเสร็จค่ะ",
       "tr": {
        "vi": "Vâng, hóa đơn của anh đây.",
        "es": "Sí, aquí tiene su recibo.",
        "de": "Ja, hier ist Ihre Quittung.",
        "en": "Yes, here is your receipt."
       },
       "aud": "audio/dlg/chat/th/chat-f21c5246b6.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ลาก่อนครับ",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-e5660e25a1.mp3",
        "next": "e_quittung",
        "k": 0
       },
       {
        "t": "ใบเสร็จนี้ผิดครับ",
        "tr": {
         "vi": "Hóa đơn này bị sai.",
         "es": "Este recibo está mal.",
         "de": "Diese Quittung ist falsch.",
         "en": "This receipt is wrong."
        },
        "aud": "audio/dlg/chat/th/chat-2222bde294.mp3",
        "next": "e_quittung_falsch",
        "k": 1
       }
      ]
     },
     "g9": {
      "p": {
       "t": "ได้ค่ะ จ่ายด้วยบัตรตรงนี้ค่ะ",
       "tr": {
        "vi": "Được ạ, anh thanh toán thẻ ở đây.",
        "es": "Sí, paga con tarjeta aquí.",
        "de": "Ja, Sie zahlen hier mit Karte.",
        "en": "Yes, you pay by card here."
       },
       "aud": "audio/dlg/chat/th/chat-712350a910.mp3"
      },
      "c": [
       {
        "t": "เรียบร้อยครับ ขอบคุณครับ",
        "tr": {
         "vi": "Xong rồi. Cảm ơn chị!",
         "es": "Listo. ¡Gracias!",
         "de": "Fertig. Danke!",
         "en": "Done. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-7408c40da3.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "บัตรของผมใช้ไม่ได้ครับ",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/th/chat-2f57a3eac8.mp3",
        "next": "g10",
        "k": 1
       }
      ]
     },
     "g10": {
      "p": {
       "t": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/th/chat-070517382c.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "ผมไม่มีเงินสดครับ",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/th/chat-5ca4b31f66.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "g7": {
      "p": {
       "t": "สนามบินค่อนข้างไกลค่ะ ราคาประมาณสองร้อยบาทค่ะ",
       "tr": {
        "vi": "Sân bay hơi xa. Giá khoảng hai trăm bạt.",
        "es": "El aeropuerto está un poco lejos. Cuesta unos doscientos bahts.",
        "de": "Der Flughafen ist etwas weit. Es kostet ungefähr zweihundert Baht.",
        "en": "The airport is a bit far. It costs about two hundred baht."
       },
       "aud": "audio/dlg/chat/th/chat-39c8f94448.mp3"
      },
      "c": [
       {
        "t": "ได้ครับ ไปกันเลย",
        "tr": {
         "vi": "Được, đi thôi.",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/th/chat-bc25e21109.mp3",
        "next": "g11",
        "k": 0
       },
       {
        "t": "แพงไปครับ พาผมไปโรงแรม Hoa Sen ครับ",
        "tr": {
         "vi": "Đắt quá. Cho tôi đến khách sạn Hoa Sen.",
         "es": "Es muy caro. Lléveme al hotel Hoa Sen.",
         "de": "Zu teuer. Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Too expensive. Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/th/chat-8f8103b961.mp3",
        "next": "g2",
        "k": 1
       }
      ]
     },
     "g11": {
      "p": {
       "t": "ถึงสนามบินแล้วค่ะ สองร้อยบาทค่ะ",
       "tr": {
        "vi": "Đến sân bay rồi ạ. Hết hai trăm bạt.",
        "es": "Ya estamos en el aeropuerto. Son doscientos bahts.",
        "de": "Wir sind am Flughafen. Das macht zweihundert Baht.",
        "en": "We're at the airport. That's two hundred baht."
       },
       "aud": "audio/dlg/chat/th/chat-0e74727276.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_flughafen",
        "k": 0
       },
       {
        "t": "รอผมที่นี่ได้ไหมครับ",
        "tr": {
         "vi": "Chị đợi tôi ở đây được không?",
         "es": "¿Puede esperarme aquí?",
         "de": "Können Sie hier auf mich warten?",
         "en": "Can you wait for me here?"
        },
        "aud": "audio/dlg/chat/th/chat-c5d94a98a8.mp3",
        "next": "g12",
        "k": 1
       }
      ]
     },
     "g12": {
      "p": {
       "t": "ได้ค่ะ จะรอคุณสิบนาทีค่ะ",
       "tr": {
        "vi": "Được ạ, tôi đợi anh mười phút.",
        "es": "Sí, le espero diez minutos.",
        "de": "Ja, ich warte zehn Minuten auf Sie.",
        "en": "Yes, I'll wait for you for ten minutes."
       },
       "aud": "audio/dlg/chat/th/chat-f74d9ed9ec.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ลาก่อนครับ",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-e5660e25a1.mp3",
        "next": "e_warten",
        "k": 0
       },
       {
        "t": "ไม่เป็นไร ไม่ต้องรอหรอกครับ",
        "tr": {
         "vi": "Thôi, chị không cần đợi đâu.",
         "es": "No, no hace falta que espere.",
         "de": "Nein, Sie müssen nicht warten.",
         "en": "No, you don't need to wait."
        },
        "aud": "audio/dlg/chat/th/chat-3c04222cee.mp3",
        "next": "e_nicht_warten",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "ขอบคุณค่ะ ขอให้เป็นวันที่ดีนะคะ",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh một ngày tốt lành!",
        "es": "¡Gracias, que tenga un buen día!",
        "de": "Danke, ich wünsche Ihnen einen schönen Tag!",
        "en": "Thank you, have a nice day!"
       },
       "aud": "audio/dlg/chat/th/chat-db9c82ce13.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ถึงโรงแรมและจ่ายเงินสด",
       "tr": {
        "vi": "Đến khách sạn và trả tiền mặt",
        "es": "Llegaste al hotel y pagaste en efectivo",
        "de": "Am Hotel angekommen und bar bezahlt",
        "en": "Arrived at the hotel and paid in cash"
       }
      }
     },
     "e_quittung": {
      "p": {
       "t": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-1d091ddb8e.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "รับใบเสร็จแล้วบอกลา",
       "tr": {
        "vi": "Chào tạm biệt và nhận hóa đơn",
        "es": "Te despediste con el recibo",
        "de": "Mit Quittung verabschiedet",
        "en": "Said goodbye with a receipt"
       }
      }
     },
     "e_quittung_falsch": {
      "p": {
       "t": "ขอโทษค่ะ จะตรวจสอบใบเสร็จใหม่อีกครั้งค่ะ",
       "tr": {
        "vi": "Xin lỗi anh, để tôi kiểm tra lại hóa đơn.",
        "es": "Perdone, voy a revisar el recibo.",
        "de": "Entschuldigung, ich prüfe die Quittung noch einmal.",
        "en": "Sorry, I'll check the receipt again."
       },
       "aud": "audio/dlg/chat/th/chat-89952454ce.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ใบเสร็จผิด",
       "tr": {
        "vi": "Hóa đơn bị sai",
        "es": "El recibo estaba mal",
        "de": "Die Quittung war falsch",
        "en": "The receipt was wrong"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/th/chat-6d5d9dda18.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "จ่ายด้วยบัตร",
       "tr": {
        "vi": "Trả bằng thẻ",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-199cd48a8a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/th/chat-60e9c56d80.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ไม่มีเงินสด",
       "tr": {
        "vi": "Không có tiền mặt",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_teuer": {
      "p": {
       "t": "ได้ค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-0ca0ca9a8d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "เพราะราคาแพง จึงไปรถคันอื่น",
       "tr": {
        "vi": "Vì giá cao nên đi xe khác",
        "es": "Por el precio tomaste otro coche",
        "de": "Wegen des Preises ein anderes Auto genommen",
        "en": "Took another car because of the price"
       }
      }
     },
     "e_flughafen": {
      "p": {
       "t": "ขอบคุณค่ะ ขอให้เดินทางปลอดภัยนะคะ",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh đi đường bình an!",
        "es": "¡Gracias, le deseo un buen viaje!",
        "de": "Danke, ich wünsche Ihnen eine gute Reise!",
        "en": "Thank you, I wish you a good trip!"
       },
       "aud": "audio/dlg/chat/th/chat-9d053f5f7d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ถึงสนามบิน",
       "tr": {
        "vi": "Đến sân bay",
        "es": "Llegaste al aeropuerto",
        "de": "Am Flughafen angekommen",
        "en": "Arrived at the airport"
       }
      }
     },
     "e_warten": {
      "p": {
       "t": "ได้ค่ะ จะรอตรงนี้ค่ะ",
       "tr": {
        "vi": "Vâng, tôi đợi anh ở đây.",
        "es": "Sí, le espero aquí.",
        "de": "Ja, ich warte hier auf Sie.",
        "en": "Yes, I'll wait for you here."
       },
       "aud": "audio/dlg/chat/th/chat-03c46c5e55.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "คนขับรอคุณอยู่",
       "tr": {
        "vi": "Tài xế đợi bạn",
        "es": "La conductora te espera",
        "de": "Die Fahrerin wartet auf dich",
        "en": "The driver is waiting for you"
       }
      }
     },
     "e_nicht_warten": {
      "p": {
       "t": "ได้ค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-0ca0ca9a8d.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "บอกลาโดยไม่ให้รอ",
       "tr": {
        "vi": "Chào tạm biệt, không cần đợi",
        "es": "Te despediste sin que esperara",
        "de": "Ohne Warten verabschiedet",
        "en": "Said goodbye without waiting"
       }
      }
     }
    },
    "es": {
     "s": {
      "p": {
       "t": "¡Hola! ¿Adónde quiere ir?",
       "tr": {
        "vi": "Chào anh! Anh muốn đi đâu ạ?",
        "th": "สวัสดีค่ะ จะไปไหนคะ",
        "de": "Hallo! Wohin möchten Sie fahren?",
        "en": "Hello! Where would you like to go?"
       },
       "aud": "audio/dlg/chat/es/chat-639a7df06e.mp3"
      },
      "c": [
       {
        "t": "Lléveme al hotel Hoa Sen.",
        "tr": {
         "vi": "Cho tôi đến khách sạn Hoa Sen.",
         "th": "พาผมไปโรงแรม Hoa Sen ครับ",
         "de": "Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/es/chat-747e9856b8.mp3",
        "next": "g2",
        "k": 0,
        "alts": [
         "Al hotel Hoa Sen."
        ]
       },
       {
        "t": "Lléveme al aeropuerto.",
        "tr": {
         "vi": "Cho tôi đến sân bay.",
         "th": "พาผมไปสนามบินครับ",
         "de": "Bringen Sie mich zum Flughafen.",
         "en": "Take me to the airport."
        },
        "aud": "audio/dlg/chat/es/chat-4000655237.mp3",
        "next": "g7",
        "k": 1,
        "alts": [
         "Al aeropuerto."
        ]
       }
      ]
     },
     "g2": {
      "p": {
       "t": "Sí, unos veinte minutos.",
       "tr": {
        "vi": "Vâng, đi khoảng hai mươi phút ạ.",
        "th": "ได้ค่ะ ไปประมาณยี่สิบนาทีค่ะ",
        "de": "Ja, ungefähr zwanzig Minuten.",
        "en": "Yes, about twenty minutes."
       },
       "aud": "audio/dlg/chat/es/chat-8a28ec1296.mp3"
      },
      "c": [
       {
        "t": "¿Cuánto es en total?",
        "tr": {
         "vi": "Hết bao nhiêu tiền?",
         "th": "ทั้งหมดเท่าไหร่ครับ",
         "de": "Wie viel ist es insgesamt?",
         "en": "How much is it in total?"
        },
        "aud": "audio/dlg/chat/es/chat-6b633aeb60.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Vaya por el camino más rápido.",
        "tr": {
         "vi": "Chị đi đường nhanh nhất nhé.",
         "th": "ไปเส้นทางที่เร็วที่สุดนะครับ",
         "de": "Fahren Sie die schnellste Strecke.",
         "en": "Take the fastest route."
        },
        "aud": "audio/dlg/chat/es/chat-a582524f88.mp3",
        "next": "g4",
        "k": 1
       }
      ]
     },
     "g3": {
      "p": {
       "t": "Unos diez euros.",
       "tr": {
        "vi": "Khoảng mười euro ạ.",
        "th": "ประมาณสิบยูโรค่ะ",
        "de": "Ungefähr zehn Euro.",
        "en": "About ten euros."
       },
       "aud": "audio/dlg/chat/es/chat-de87e1b149.mp3"
      },
      "c": [
       {
        "t": "Vale, vamos.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/es/chat-07b9898ff5.mp3",
        "next": "g5",
        "k": 0
       },
       {
        "t": "Es muy caro. Tomo otro coche.",
        "tr": {
         "vi": "Đắt quá. Tôi đi xe khác.",
         "th": "แพงไปครับ ผมไปรถคันอื่น",
         "de": "Zu teuer. Ich nehme ein anderes Auto.",
         "en": "Too expensive. I'll take another car."
        },
        "aud": "audio/dlg/chat/es/chat-2777864aa1.mp3",
        "next": "e_teuer",
        "k": 1
       }
      ]
     },
     "g4": {
      "p": {
       "t": "Vale, iré por el camino más rápido.",
       "tr": {
        "vi": "Vâng, tôi sẽ đi đường nhanh nhất.",
        "th": "ได้ค่ะ จะไปเส้นทางที่เร็วที่สุดค่ะ",
        "de": "Ja, ich werde die schnellste Strecke fahren.",
        "en": "OK, I'll take the fastest route."
       },
       "aud": "audio/dlg/chat/es/chat-6da48d1bd4.mp3"
      },
      "c": [
       {
        "t": "Gracias. ¿Cuánto es en total?",
        "tr": {
         "vi": "Cảm ơn chị. Hết bao nhiêu tiền?",
         "th": "ขอบคุณครับ ทั้งหมดเท่าไหร่ครับ",
         "de": "Danke. Wie viel ist es insgesamt?",
         "en": "Thank you. How much is it in total?"
        },
        "aud": "audio/dlg/chat/es/chat-7354ddce29.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Vale, vamos.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/es/chat-07b9898ff5.mp3",
        "next": "g5",
        "k": 1
       }
      ]
     },
     "g5": {
      "p": {
       "t": "Ya estamos en el hotel. Son diez euros.",
       "tr": {
        "vi": "Đến khách sạn rồi ạ. Hết mười euro.",
        "th": "ถึงโรงแรมแล้วค่ะ สิบยูโรค่ะ",
        "de": "Wir sind am Hotel. Das macht zehn Euro.",
        "en": "We're at the hotel. That's ten euros."
       },
       "aud": "audio/dlg/chat/es/chat-b65dc838f3.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "g6",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "g9",
        "k": 1
       }
      ]
     },
     "g6": {
      "p": {
       "t": "¡Gracias! ¡Adiós!",
       "tr": {
        "vi": "Cảm ơn anh! Tạm biệt anh!",
        "th": "ขอบคุณค่ะ ลาก่อนค่ะ",
        "de": "Danke! Auf Wiedersehen!",
        "en": "Thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-1c16130820.mp3"
      },
      "c": [
       {
        "t": "¡Adiós!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-0312d7cc4e.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Deme un recibo.",
        "tr": {
         "vi": "Chị cho tôi xin hóa đơn.",
         "th": "ขอใบเสร็จด้วยครับ",
         "de": "Geben Sie mir eine Quittung.",
         "en": "Give me a receipt."
        },
        "aud": "audio/dlg/chat/es/chat-79e31da29f.mp3",
        "next": "g8",
        "k": 1
       }
      ]
     },
     "g8": {
      "p": {
       "t": "Sí, aquí tiene su recibo.",
       "tr": {
        "vi": "Vâng, hóa đơn của anh đây.",
        "th": "ได้ค่ะ นี่ใบเสร็จค่ะ",
        "de": "Ja, hier ist Ihre Quittung.",
        "en": "Yes, here is your receipt."
       },
       "aud": "audio/dlg/chat/es/chat-b79c86153c.mp3"
      },
      "c": [
       {
        "t": "Gracias, ¡adiós!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-3c6a7a9f92.mp3",
        "next": "e_quittung",
        "k": 0
       },
       {
        "t": "Este recibo está mal.",
        "tr": {
         "vi": "Hóa đơn này bị sai.",
         "th": "ใบเสร็จนี้ผิดครับ",
         "de": "Diese Quittung ist falsch.",
         "en": "This receipt is wrong."
        },
        "aud": "audio/dlg/chat/es/chat-bd62549611.mp3",
        "next": "e_quittung_falsch",
        "k": 1
       }
      ]
     },
     "g9": {
      "p": {
       "t": "Sí, paga con tarjeta aquí.",
       "tr": {
        "vi": "Được ạ, anh thanh toán thẻ ở đây.",
        "th": "ได้ค่ะ จ่ายด้วยบัตรตรงนี้ค่ะ",
        "de": "Ja, Sie zahlen hier mit Karte.",
        "en": "Yes, you pay by card here."
       },
       "aud": "audio/dlg/chat/es/chat-b86416ba00.mp3"
      },
      "c": [
       {
        "t": "Listo. ¡Gracias!",
        "tr": {
         "vi": "Xong rồi. Cảm ơn chị!",
         "th": "เรียบร้อยครับ ขอบคุณครับ",
         "de": "Fertig. Danke!",
         "en": "Done. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-ef898af180.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Mi tarjeta no funciona.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/es/chat-4b356d905c.mp3",
        "next": "g10",
        "k": 1
       }
      ]
     },
     "g10": {
      "p": {
       "t": "Entonces pague en efectivo.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/es/chat-46e0b5d6c2.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "No tengo efectivo.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/es/chat-f742b2a2a3.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "g7": {
      "p": {
       "t": "El aeropuerto está un poco lejos. Cuesta unos veinte euros.",
       "tr": {
        "vi": "Sân bay hơi xa. Giá khoảng hai mươi euro.",
        "th": "สนามบินค่อนข้างไกลค่ะ ราคาประมาณยี่สิบยูโรค่ะ",
        "de": "Der Flughafen ist etwas weit. Es kostet ungefähr zwanzig Euro.",
        "en": "The airport is a bit far. It costs about twenty euros."
       },
       "aud": "audio/dlg/chat/es/chat-ff7fbb8cd3.mp3"
      },
      "c": [
       {
        "t": "Vale, vamos.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "de": "Gut, fahren wir los.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/es/chat-07b9898ff5.mp3",
        "next": "g11",
        "k": 0
       },
       {
        "t": "Es muy caro. Lléveme al hotel Hoa Sen.",
        "tr": {
         "vi": "Đắt quá. Cho tôi đến khách sạn Hoa Sen.",
         "th": "แพงไปครับ พาผมไปโรงแรม Hoa Sen ครับ",
         "de": "Zu teuer. Bringen Sie mich zum Hotel Hoa Sen.",
         "en": "Too expensive. Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/es/chat-f22d286fa7.mp3",
        "next": "g2",
        "k": 1
       }
      ]
     },
     "g11": {
      "p": {
       "t": "Ya estamos en el aeropuerto. Son veinte euros.",
       "tr": {
        "vi": "Đến sân bay rồi ạ. Hết hai mươi euro.",
        "th": "ถึงสนามบินแล้วค่ะ ยี่สิบยูโรค่ะ",
        "de": "Wir sind am Flughafen. Das macht zwanzig Euro.",
        "en": "We're at the airport. That's twenty euros."
       },
       "aud": "audio/dlg/chat/es/chat-56a4f9199a.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_flughafen",
        "k": 0
       },
       {
        "t": "¿Puede esperarme aquí?",
        "tr": {
         "vi": "Chị đợi tôi ở đây được không?",
         "th": "รอผมที่นี่ได้ไหมครับ",
         "de": "Können Sie hier auf mich warten?",
         "en": "Can you wait for me here?"
        },
        "aud": "audio/dlg/chat/es/chat-2a2cb108e7.mp3",
        "next": "g12",
        "k": 1
       }
      ]
     },
     "g12": {
      "p": {
       "t": "Sí, le espero diez minutos.",
       "tr": {
        "vi": "Được ạ, tôi đợi anh mười phút.",
        "th": "ได้ค่ะ จะรอคุณสิบนาทีค่ะ",
        "de": "Ja, ich warte zehn Minuten auf Sie.",
        "en": "Yes, I'll wait for you for ten minutes."
       },
       "aud": "audio/dlg/chat/es/chat-e25d0d4103.mp3"
      },
      "c": [
       {
        "t": "Gracias, ¡adiós!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-3c6a7a9f92.mp3",
        "next": "e_warten",
        "k": 0
       },
       {
        "t": "No, no hace falta que espere.",
        "tr": {
         "vi": "Thôi, chị không cần đợi đâu.",
         "th": "ไม่เป็นไร ไม่ต้องรอหรอกครับ",
         "de": "Nein, Sie müssen nicht warten.",
         "en": "No, you don't need to wait."
        },
        "aud": "audio/dlg/chat/es/chat-0d96a183d5.mp3",
        "next": "e_nicht_warten",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "¡Gracias, que tenga un buen día!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh một ngày tốt lành!",
        "th": "ขอบคุณค่ะ ขอให้เป็นวันที่ดีนะคะ",
        "de": "Danke, ich wünsche Ihnen einen schönen Tag!",
        "en": "Thank you, have a nice day!"
       },
       "aud": "audio/dlg/chat/es/chat-2c8ff999ed.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Llegaste al hotel y pagaste en efectivo",
       "tr": {
        "vi": "Đến khách sạn và trả tiền mặt",
        "th": "ถึงโรงแรมและจ่ายเงินสด",
        "de": "Am Hotel angekommen und bar bezahlt",
        "en": "Arrived at the hotel and paid in cash"
       }
      }
     },
     "e_quittung": {
      "p": {
       "t": "¡Adiós, hasta la próxima!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-e38ae9ce72.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Te despediste con el recibo",
       "tr": {
        "vi": "Chào tạm biệt và nhận hóa đơn",
        "th": "รับใบเสร็จแล้วบอกลา",
        "de": "Mit Quittung verabschiedet",
        "en": "Said goodbye with a receipt"
       }
      }
     },
     "e_quittung_falsch": {
      "p": {
       "t": "Perdone, voy a revisar el recibo.",
       "tr": {
        "vi": "Xin lỗi anh, để tôi kiểm tra lại hóa đơn.",
        "th": "ขอโทษค่ะ จะตรวจสอบใบเสร็จใหม่อีกครั้งค่ะ",
        "de": "Entschuldigung, ich prüfe die Quittung noch einmal.",
        "en": "Sorry, I'll check the receipt again."
       },
       "aud": "audio/dlg/chat/es/chat-6336700c9f.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "El recibo estaba mal",
       "tr": {
        "vi": "Hóa đơn bị sai",
        "th": "ใบเสร็จผิด",
        "de": "Die Quittung war falsch",
        "en": "The receipt was wrong"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Pago realizado. ¡Gracias!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/es/chat-bc239adf95.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Pagaste con tarjeta",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Sí, ¡gracias! ¡Adiós!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-30a4aaf5ea.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "La tarjeta no funcionó, pagaste en efectivo",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Entonces hágame una transferencia.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/es/chat-c8696fa103.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No tenía efectivo",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_teuer": {
      "p": {
       "t": "Sí, ¡adiós!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-0e07f982fe.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Por el precio tomaste otro coche",
       "tr": {
        "vi": "Vì giá cao nên đi xe khác",
        "th": "เพราะราคาแพง จึงไปรถคันอื่น",
        "de": "Wegen des Preises ein anderes Auto genommen",
        "en": "Took another car because of the price"
       }
      }
     },
     "e_flughafen": {
      "p": {
       "t": "¡Gracias, le deseo un buen viaje!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh đi đường bình an!",
        "th": "ขอบคุณค่ะ ขอให้เดินทางปลอดภัยนะคะ",
        "de": "Danke, ich wünsche Ihnen eine gute Reise!",
        "en": "Thank you, I wish you a good trip!"
       },
       "aud": "audio/dlg/chat/es/chat-1a05678a91.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Llegaste al aeropuerto",
       "tr": {
        "vi": "Đến sân bay",
        "th": "ถึงสนามบิน",
        "de": "Am Flughafen angekommen",
        "en": "Arrived at the airport"
       }
      }
     },
     "e_warten": {
      "p": {
       "t": "Sí, le espero aquí.",
       "tr": {
        "vi": "Vâng, tôi đợi anh ở đây.",
        "th": "ได้ค่ะ จะรอตรงนี้ค่ะ",
        "de": "Ja, ich warte hier auf Sie.",
        "en": "Yes, I'll wait for you here."
       },
       "aud": "audio/dlg/chat/es/chat-e17dcc8723.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "La conductora te espera",
       "tr": {
        "vi": "Tài xế đợi bạn",
        "th": "คนขับรอคุณอยู่",
        "de": "Die Fahrerin wartet auf dich",
        "en": "The driver is waiting for you"
       }
      }
     },
     "e_nicht_warten": {
      "p": {
       "t": "Sí, ¡adiós!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-0e07f982fe.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Te despediste sin que esperara",
       "tr": {
        "vi": "Chào tạm biệt, không cần đợi",
        "th": "บอกลาโดยไม่ให้รอ",
        "de": "Ohne Warten verabschiedet",
        "en": "Said goodbye without waiting"
       }
      }
     }
    },
    "de": {
     "s": {
      "p": {
       "t": "Hallo! Wohin möchten Sie fahren?",
       "tr": {
        "vi": "Chào anh! Anh muốn đi đâu ạ?",
        "th": "สวัสดีค่ะ จะไปไหนคะ",
        "es": "¡Hola! ¿Adónde quiere ir?",
        "en": "Hello! Where would you like to go?"
       },
       "aud": "audio/dlg/chat/de/chat-a31f2fc448.mp3"
      },
      "c": [
       {
        "t": "Bringen Sie mich zum Hotel Hoa Sen.",
        "tr": {
         "vi": "Cho tôi đến khách sạn Hoa Sen.",
         "th": "พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Lléveme al hotel Hoa Sen.",
         "en": "Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/de/chat-eb18d0ff65.mp3",
        "next": "g2",
        "k": 0,
        "alts": [
         "Zum Hotel Hoa Sen."
        ]
       },
       {
        "t": "Bringen Sie mich zum Flughafen.",
        "tr": {
         "vi": "Cho tôi đến sân bay.",
         "th": "พาผมไปสนามบินครับ",
         "es": "Lléveme al aeropuerto.",
         "en": "Take me to the airport."
        },
        "aud": "audio/dlg/chat/de/chat-97eb2f9b2f.mp3",
        "next": "g7",
        "k": 1,
        "alts": [
         "Zum Flughafen."
        ]
       }
      ]
     },
     "g2": {
      "p": {
       "t": "Ja, ungefähr zwanzig Minuten.",
       "tr": {
        "vi": "Vâng, đi khoảng hai mươi phút ạ.",
        "th": "ได้ค่ะ ไปประมาณยี่สิบนาทีค่ะ",
        "es": "Sí, unos veinte minutos.",
        "en": "Yes, about twenty minutes."
       },
       "aud": "audio/dlg/chat/de/chat-c3b665a317.mp3"
      },
      "c": [
       {
        "t": "Wie viel ist es insgesamt?",
        "tr": {
         "vi": "Hết bao nhiêu tiền?",
         "th": "ทั้งหมดเท่าไหร่ครับ",
         "es": "¿Cuánto es en total?",
         "en": "How much is it in total?"
        },
        "aud": "audio/dlg/chat/de/chat-86374e187b.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Fahren Sie die schnellste Strecke.",
        "tr": {
         "vi": "Chị đi đường nhanh nhất nhé.",
         "th": "ไปเส้นทางที่เร็วที่สุดนะครับ",
         "es": "Vaya por el camino más rápido.",
         "en": "Take the fastest route."
        },
        "aud": "audio/dlg/chat/de/chat-0e42ccdd39.mp3",
        "next": "g4",
        "k": 1
       }
      ]
     },
     "g3": {
      "p": {
       "t": "Ungefähr zehn Euro.",
       "tr": {
        "vi": "Khoảng mười euro ạ.",
        "th": "ประมาณสิบยูโรค่ะ",
        "es": "Unos diez euros.",
        "en": "About ten euros."
       },
       "aud": "audio/dlg/chat/de/chat-38e865c23e.mp3"
      },
      "c": [
       {
        "t": "Gut, fahren wir los.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/de/chat-0d7fb29810.mp3",
        "next": "g5",
        "k": 0
       },
       {
        "t": "Zu teuer. Ich nehme ein anderes Auto.",
        "tr": {
         "vi": "Đắt quá. Tôi đi xe khác.",
         "th": "แพงไปครับ ผมไปรถคันอื่น",
         "es": "Es muy caro. Tomo otro coche.",
         "en": "Too expensive. I'll take another car."
        },
        "aud": "audio/dlg/chat/de/chat-9d09ab5d19.mp3",
        "next": "e_teuer",
        "k": 1
       }
      ]
     },
     "g4": {
      "p": {
       "t": "Ja, ich werde die schnellste Strecke fahren.",
       "tr": {
        "vi": "Vâng, tôi sẽ đi đường nhanh nhất.",
        "th": "ได้ค่ะ จะไปเส้นทางที่เร็วที่สุดค่ะ",
        "es": "Vale, iré por el camino más rápido.",
        "en": "OK, I'll take the fastest route."
       },
       "aud": "audio/dlg/chat/de/chat-35551ef2fd.mp3"
      },
      "c": [
       {
        "t": "Danke. Wie viel ist es insgesamt?",
        "tr": {
         "vi": "Cảm ơn chị. Hết bao nhiêu tiền?",
         "th": "ขอบคุณครับ ทั้งหมดเท่าไหร่ครับ",
         "es": "Gracias. ¿Cuánto es en total?",
         "en": "Thank you. How much is it in total?"
        },
        "aud": "audio/dlg/chat/de/chat-a112b69719.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Gut, fahren wir los.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/de/chat-0d7fb29810.mp3",
        "next": "g5",
        "k": 1
       }
      ]
     },
     "g5": {
      "p": {
       "t": "Wir sind am Hotel. Das macht zehn Euro.",
       "tr": {
        "vi": "Đến khách sạn rồi ạ. Hết mười euro.",
        "th": "ถึงโรงแรมแล้วค่ะ สิบยูโรค่ะ",
        "es": "Ya estamos en el hotel. Son diez euros.",
        "en": "We're at the hotel. That's ten euros."
       },
       "aud": "audio/dlg/chat/de/chat-e3c1fe2508.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "g6",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "g9",
        "k": 1
       }
      ]
     },
     "g6": {
      "p": {
       "t": "Danke! Auf Wiedersehen!",
       "tr": {
        "vi": "Cảm ơn anh! Tạm biệt anh!",
        "th": "ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "¡Gracias! ¡Adiós!",
        "en": "Thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-002c016226.mp3"
      },
      "c": [
       {
        "t": "Auf Wiedersehen!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-bebce1ec10.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Geben Sie mir eine Quittung.",
        "tr": {
         "vi": "Chị cho tôi xin hóa đơn.",
         "th": "ขอใบเสร็จด้วยครับ",
         "es": "Deme un recibo.",
         "en": "Give me a receipt."
        },
        "aud": "audio/dlg/chat/de/chat-8496520a4a.mp3",
        "next": "g8",
        "k": 1
       }
      ]
     },
     "g8": {
      "p": {
       "t": "Ja, hier ist Ihre Quittung.",
       "tr": {
        "vi": "Vâng, hóa đơn của anh đây.",
        "th": "ได้ค่ะ นี่ใบเสร็จค่ะ",
        "es": "Sí, aquí tiene su recibo.",
        "en": "Yes, here is your receipt."
       },
       "aud": "audio/dlg/chat/de/chat-60acb9d53f.mp3"
      },
      "c": [
       {
        "t": "Danke, auf Wiedersehen!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-4a43748c4a.mp3",
        "next": "e_quittung",
        "k": 0
       },
       {
        "t": "Diese Quittung ist falsch.",
        "tr": {
         "vi": "Hóa đơn này bị sai.",
         "th": "ใบเสร็จนี้ผิดครับ",
         "es": "Este recibo está mal.",
         "en": "This receipt is wrong."
        },
        "aud": "audio/dlg/chat/de/chat-354721ff7a.mp3",
        "next": "e_quittung_falsch",
        "k": 1
       }
      ]
     },
     "g9": {
      "p": {
       "t": "Ja, Sie zahlen hier mit Karte.",
       "tr": {
        "vi": "Được ạ, anh thanh toán thẻ ở đây.",
        "th": "ได้ค่ะ จ่ายด้วยบัตรตรงนี้ค่ะ",
        "es": "Sí, paga con tarjeta aquí.",
        "en": "Yes, you pay by card here."
       },
       "aud": "audio/dlg/chat/de/chat-2959a8f8de.mp3"
      },
      "c": [
       {
        "t": "Fertig. Danke!",
        "tr": {
         "vi": "Xong rồi. Cảm ơn chị!",
         "th": "เรียบร้อยครับ ขอบคุณครับ",
         "es": "Listo. ¡Gracias!",
         "en": "Done. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-ea84b1f672.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Meine Karte funktioniert nicht.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/de/chat-c607c3a839.mp3",
        "next": "g10",
        "k": 1
       }
      ]
     },
     "g10": {
      "p": {
       "t": "Dann zahlen Sie bar.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/de/chat-53234e33d7.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "Ich habe kein Bargeld.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/de/chat-2078d62b12.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "g7": {
      "p": {
       "t": "Der Flughafen ist etwas weit. Es kostet ungefähr zwanzig Euro.",
       "tr": {
        "vi": "Sân bay hơi xa. Giá khoảng hai mươi euro.",
        "th": "สนามบินค่อนข้างไกลค่ะ ราคาประมาณยี่สิบยูโรค่ะ",
        "es": "El aeropuerto está un poco lejos. Cuesta unos veinte euros.",
        "en": "The airport is a bit far. It costs about twenty euros."
       },
       "aud": "audio/dlg/chat/de/chat-03aa1136d8.mp3"
      },
      "c": [
       {
        "t": "Gut, fahren wir los.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "en": "OK, let's go."
        },
        "aud": "audio/dlg/chat/de/chat-0d7fb29810.mp3",
        "next": "g11",
        "k": 0
       },
       {
        "t": "Zu teuer. Bringen Sie mich zum Hotel Hoa Sen.",
        "tr": {
         "vi": "Đắt quá. Cho tôi đến khách sạn Hoa Sen.",
         "th": "แพงไปครับ พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Es muy caro. Lléveme al hotel Hoa Sen.",
         "en": "Too expensive. Take me to the Hoa Sen hotel."
        },
        "aud": "audio/dlg/chat/de/chat-b7e2e7736e.mp3",
        "next": "g2",
        "k": 1
       }
      ]
     },
     "g11": {
      "p": {
       "t": "Wir sind am Flughafen. Das macht zwanzig Euro.",
       "tr": {
        "vi": "Đến sân bay rồi ạ. Hết hai mươi euro.",
        "th": "ถึงสนามบินแล้วค่ะ ยี่สิบยูโรค่ะ",
        "es": "Ya estamos en el aeropuerto. Son veinte euros.",
        "en": "We're at the airport. That's twenty euros."
       },
       "aud": "audio/dlg/chat/de/chat-612ed1e8bb.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_flughafen",
        "k": 0
       },
       {
        "t": "Können Sie hier auf mich warten?",
        "tr": {
         "vi": "Chị đợi tôi ở đây được không?",
         "th": "รอผมที่นี่ได้ไหมครับ",
         "es": "¿Puede esperarme aquí?",
         "en": "Can you wait for me here?"
        },
        "aud": "audio/dlg/chat/de/chat-8c401c1384.mp3",
        "next": "g12",
        "k": 1
       }
      ]
     },
     "g12": {
      "p": {
       "t": "Ja, ich warte zehn Minuten auf Sie.",
       "tr": {
        "vi": "Được ạ, tôi đợi anh mười phút.",
        "th": "ได้ค่ะ จะรอคุณสิบนาทีค่ะ",
        "es": "Sí, le espero diez minutos.",
        "en": "Yes, I'll wait for you for ten minutes."
       },
       "aud": "audio/dlg/chat/de/chat-ebc819345e.mp3"
      },
      "c": [
       {
        "t": "Danke, auf Wiedersehen!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-4a43748c4a.mp3",
        "next": "e_warten",
        "k": 0
       },
       {
        "t": "Nein, Sie müssen nicht warten.",
        "tr": {
         "vi": "Thôi, chị không cần đợi đâu.",
         "th": "ไม่เป็นไร ไม่ต้องรอหรอกครับ",
         "es": "No, no hace falta que espere.",
         "en": "No, you don't need to wait."
        },
        "aud": "audio/dlg/chat/de/chat-27956c1e11.mp3",
        "next": "e_nicht_warten",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Danke, ich wünsche Ihnen einen schönen Tag!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh một ngày tốt lành!",
        "th": "ขอบคุณค่ะ ขอให้เป็นวันที่ดีนะคะ",
        "es": "¡Gracias, que tenga un buen día!",
        "en": "Thank you, have a nice day!"
       },
       "aud": "audio/dlg/chat/de/chat-244a43c508.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Am Hotel angekommen und bar bezahlt",
       "tr": {
        "vi": "Đến khách sạn và trả tiền mặt",
        "th": "ถึงโรงแรมและจ่ายเงินสด",
        "es": "Llegaste al hotel y pagaste en efectivo",
        "en": "Arrived at the hotel and paid in cash"
       }
      }
     },
     "e_quittung": {
      "p": {
       "t": "Auf Wiedersehen, bis zum nächsten Mal!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-2b4c87f5ee.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Mit Quittung verabschiedet",
       "tr": {
        "vi": "Chào tạm biệt và nhận hóa đơn",
        "th": "รับใบเสร็จแล้วบอกลา",
        "es": "Te despediste con el recibo",
        "en": "Said goodbye with a receipt"
       }
      }
     },
     "e_quittung_falsch": {
      "p": {
       "t": "Entschuldigung, ich prüfe die Quittung noch einmal.",
       "tr": {
        "vi": "Xin lỗi anh, để tôi kiểm tra lại hóa đơn.",
        "th": "ขอโทษค่ะ จะตรวจสอบใบเสร็จใหม่อีกครั้งค่ะ",
        "es": "Perdone, voy a revisar el recibo.",
        "en": "Sorry, I'll check the receipt again."
       },
       "aud": "audio/dlg/chat/de/chat-875f251c06.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Die Quittung war falsch",
       "tr": {
        "vi": "Hóa đơn bị sai",
        "th": "ใบเสร็จผิด",
        "es": "El recibo estaba mal",
        "en": "The receipt was wrong"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Die Zahlung hat geklappt. Danke!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/de/chat-fee082c977.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Mit Karte bezahlt",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Ja, danke! Auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-49e731630d.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Karte ging nicht, bar bezahlt",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Dann überweisen Sie mir.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/de/chat-cdf728ab70.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Kein Bargeld",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "en": "No cash"
       }
      }
     },
     "e_teuer": {
      "p": {
       "t": "Ja, auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-ce068a1037.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Wegen des Preises ein anderes Auto genommen",
       "tr": {
        "vi": "Vì giá cao nên đi xe khác",
        "th": "เพราะราคาแพง จึงไปรถคันอื่น",
        "es": "Por el precio tomaste otro coche",
        "en": "Took another car because of the price"
       }
      }
     },
     "e_flughafen": {
      "p": {
       "t": "Danke, ich wünsche Ihnen eine gute Reise!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh đi đường bình an!",
        "th": "ขอบคุณค่ะ ขอให้เดินทางปลอดภัยนะคะ",
        "es": "¡Gracias, le deseo un buen viaje!",
        "en": "Thank you, I wish you a good trip!"
       },
       "aud": "audio/dlg/chat/de/chat-0be04f08c6.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Am Flughafen angekommen",
       "tr": {
        "vi": "Đến sân bay",
        "th": "ถึงสนามบิน",
        "es": "Llegaste al aeropuerto",
        "en": "Arrived at the airport"
       }
      }
     },
     "e_warten": {
      "p": {
       "t": "Ja, ich warte hier auf Sie.",
       "tr": {
        "vi": "Vâng, tôi đợi anh ở đây.",
        "th": "ได้ค่ะ จะรอตรงนี้ค่ะ",
        "es": "Sí, le espero aquí.",
        "en": "Yes, I'll wait for you here."
       },
       "aud": "audio/dlg/chat/de/chat-ec772a0554.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Die Fahrerin wartet auf dich",
       "tr": {
        "vi": "Tài xế đợi bạn",
        "th": "คนขับรอคุณอยู่",
        "es": "La conductora te espera",
        "en": "The driver is waiting for you"
       }
      }
     },
     "e_nicht_warten": {
      "p": {
       "t": "Ja, auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-ce068a1037.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Ohne Warten verabschiedet",
       "tr": {
        "vi": "Chào tạm biệt, không cần đợi",
        "th": "บอกลาโดยไม่ให้รอ",
        "es": "Te despediste sin que esperara",
        "en": "Said goodbye without waiting"
       }
      }
     }
    },
    "en": {
     "s": {
      "p": {
       "t": "Hello! Where would you like to go?",
       "tr": {
        "vi": "Chào anh! Anh muốn đi đâu ạ?",
        "th": "สวัสดีค่ะ จะไปไหนคะ",
        "es": "¡Hola! ¿Adónde quiere ir?",
        "de": "Hallo! Wohin möchten Sie fahren?"
       },
       "aud": "audio/dlg/chat/en/chat-53685a88b4.mp3"
      },
      "c": [
       {
        "t": "Take me to the Hoa Sen hotel.",
        "tr": {
         "vi": "Cho tôi đến khách sạn Hoa Sen.",
         "th": "พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Lléveme al hotel Hoa Sen.",
         "de": "Bringen Sie mich zum Hotel Hoa Sen."
        },
        "aud": "audio/dlg/chat/en/chat-7c20b797ce.mp3",
        "next": "g2",
        "k": 0,
        "alts": [
         "To the Hoa Sen hotel."
        ]
       },
       {
        "t": "Take me to the airport.",
        "tr": {
         "vi": "Cho tôi đến sân bay.",
         "th": "พาผมไปสนามบินครับ",
         "es": "Lléveme al aeropuerto.",
         "de": "Bringen Sie mich zum Flughafen."
        },
        "aud": "audio/dlg/chat/en/chat-3727d51c51.mp3",
        "next": "g7",
        "k": 1,
        "alts": [
         "To the airport."
        ]
       }
      ]
     },
     "g2": {
      "p": {
       "t": "Yes, about twenty minutes.",
       "tr": {
        "vi": "Vâng, đi khoảng hai mươi phút ạ.",
        "th": "ได้ค่ะ ไปประมาณยี่สิบนาทีค่ะ",
        "es": "Sí, unos veinte minutos.",
        "de": "Ja, ungefähr zwanzig Minuten."
       },
       "aud": "audio/dlg/chat/en/chat-2397866041.mp3"
      },
      "c": [
       {
        "t": "How much is it in total?",
        "tr": {
         "vi": "Hết bao nhiêu tiền?",
         "th": "ทั้งหมดเท่าไหร่ครับ",
         "es": "¿Cuánto es en total?",
         "de": "Wie viel ist es insgesamt?"
        },
        "aud": "audio/dlg/chat/en/chat-ef19ac8d68.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "Take the fastest route.",
        "tr": {
         "vi": "Chị đi đường nhanh nhất nhé.",
         "th": "ไปเส้นทางที่เร็วที่สุดนะครับ",
         "es": "Vaya por el camino más rápido.",
         "de": "Fahren Sie die schnellste Strecke."
        },
        "aud": "audio/dlg/chat/en/chat-7361c21ae7.mp3",
        "next": "g4",
        "k": 1
       }
      ]
     },
     "g3": {
      "p": {
       "t": "About ten dollars.",
       "tr": {
        "vi": "Khoảng mười đô la ạ.",
        "th": "ประมาณสิบดอลลาร์ค่ะ",
        "es": "Unos diez dólares.",
        "de": "Ungefähr zehn Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-80ba31e4dc.mp3"
      },
      "c": [
       {
        "t": "OK, let's go.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los."
        },
        "aud": "audio/dlg/chat/en/chat-c14f54fc2a.mp3",
        "next": "g5",
        "k": 0
       },
       {
        "t": "Too expensive. I'll take another car.",
        "tr": {
         "vi": "Đắt quá. Tôi đi xe khác.",
         "th": "แพงไปครับ ผมไปรถคันอื่น",
         "es": "Es muy caro. Tomo otro coche.",
         "de": "Zu teuer. Ich nehme ein anderes Auto."
        },
        "aud": "audio/dlg/chat/en/chat-9802d493be.mp3",
        "next": "e_teuer",
        "k": 1
       }
      ]
     },
     "g4": {
      "p": {
       "t": "OK, I'll take the fastest route.",
       "tr": {
        "vi": "Vâng, tôi sẽ đi đường nhanh nhất.",
        "th": "ได้ค่ะ จะไปเส้นทางที่เร็วที่สุดค่ะ",
        "es": "Vale, iré por el camino más rápido.",
        "de": "Ja, ich werde die schnellste Strecke fahren."
       },
       "aud": "audio/dlg/chat/en/chat-ba9ab93ae8.mp3"
      },
      "c": [
       {
        "t": "Thank you. How much is it in total?",
        "tr": {
         "vi": "Cảm ơn chị. Hết bao nhiêu tiền?",
         "th": "ขอบคุณครับ ทั้งหมดเท่าไหร่ครับ",
         "es": "Gracias. ¿Cuánto es en total?",
         "de": "Danke. Wie viel ist es insgesamt?"
        },
        "aud": "audio/dlg/chat/en/chat-b89e5106cd.mp3",
        "next": "g3",
        "k": 0
       },
       {
        "t": "OK, let's go.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los."
        },
        "aud": "audio/dlg/chat/en/chat-c14f54fc2a.mp3",
        "next": "g5",
        "k": 1
       }
      ]
     },
     "g5": {
      "p": {
       "t": "We're at the hotel. That's ten dollars.",
       "tr": {
        "vi": "Đến khách sạn rồi ạ. Hết mười đô la.",
        "th": "ถึงโรงแรมแล้วค่ะ สิบดอลลาร์ค่ะ",
        "es": "Ya estamos en el hotel. Son diez dólares.",
        "de": "Wir sind am Hotel. Das macht zehn Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-c28a129e14.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "g6",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "g9",
        "k": 1
       }
      ]
     },
     "g6": {
      "p": {
       "t": "Thank you! Goodbye!",
       "tr": {
        "vi": "Cảm ơn anh! Tạm biệt anh!",
        "th": "ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "¡Gracias! ¡Adiós!",
        "de": "Danke! Auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-fb7aecc857.mp3"
      },
      "c": [
       {
        "t": "Goodbye!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-91009092e4.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Give me a receipt.",
        "tr": {
         "vi": "Chị cho tôi xin hóa đơn.",
         "th": "ขอใบเสร็จด้วยครับ",
         "es": "Deme un recibo.",
         "de": "Geben Sie mir eine Quittung."
        },
        "aud": "audio/dlg/chat/en/chat-dd623b04c6.mp3",
        "next": "g8",
        "k": 1
       }
      ]
     },
     "g8": {
      "p": {
       "t": "Yes, here is your receipt.",
       "tr": {
        "vi": "Vâng, hóa đơn của anh đây.",
        "th": "ได้ค่ะ นี่ใบเสร็จค่ะ",
        "es": "Sí, aquí tiene su recibo.",
        "de": "Ja, hier ist Ihre Quittung."
       },
       "aud": "audio/dlg/chat/en/chat-6f1f0e181b.mp3"
      },
      "c": [
       {
        "t": "Thank you, goodbye!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-15986166e4.mp3",
        "next": "e_quittung",
        "k": 0
       },
       {
        "t": "This receipt is wrong.",
        "tr": {
         "vi": "Hóa đơn này bị sai.",
         "th": "ใบเสร็จนี้ผิดครับ",
         "es": "Este recibo está mal.",
         "de": "Diese Quittung ist falsch."
        },
        "aud": "audio/dlg/chat/en/chat-6bb5707f34.mp3",
        "next": "e_quittung_falsch",
        "k": 1
       }
      ]
     },
     "g9": {
      "p": {
       "t": "Yes, you pay by card here.",
       "tr": {
        "vi": "Được ạ, anh thanh toán thẻ ở đây.",
        "th": "ได้ค่ะ จ่ายด้วยบัตรตรงนี้ค่ะ",
        "es": "Sí, paga con tarjeta aquí.",
        "de": "Ja, Sie zahlen hier mit Karte."
       },
       "aud": "audio/dlg/chat/en/chat-6dd34e9738.mp3"
      },
      "c": [
       {
        "t": "Done. Thank you!",
        "tr": {
         "vi": "Xong rồi. Cảm ơn chị!",
         "th": "เรียบร้อยครับ ขอบคุณครับ",
         "es": "Listo. ¡Gracias!",
         "de": "Fertig. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-ca68c96f80.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "My card doesn't work.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht."
        },
        "aud": "audio/dlg/chat/en/chat-e295cad50b.mp3",
        "next": "g10",
        "k": 1
       }
      ]
     },
     "g10": {
      "p": {
       "t": "Then pay in cash.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar."
       },
       "aud": "audio/dlg/chat/en/chat-2f3a97dc07.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "I have no cash.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld."
        },
        "aud": "audio/dlg/chat/en/chat-f8c91a760f.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "g7": {
      "p": {
       "t": "The airport is a bit far. It costs about twenty dollars.",
       "tr": {
        "vi": "Sân bay hơi xa. Giá khoảng hai mươi đô la.",
        "th": "สนามบินค่อนข้างไกลค่ะ ราคาประมาณยี่สิบดอลลาร์ค่ะ",
        "es": "El aeropuerto está un poco lejos. Cuesta unos veinte dólares.",
        "de": "Der Flughafen ist etwas weit. Es kostet ungefähr zwanzig Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-75808a4804.mp3"
      },
      "c": [
       {
        "t": "OK, let's go.",
        "tr": {
         "vi": "Được, đi thôi.",
         "th": "ได้ครับ ไปกันเลย",
         "es": "Vale, vamos.",
         "de": "Gut, fahren wir los."
        },
        "aud": "audio/dlg/chat/en/chat-c14f54fc2a.mp3",
        "next": "g11",
        "k": 0
       },
       {
        "t": "Too expensive. Take me to the Hoa Sen hotel.",
        "tr": {
         "vi": "Đắt quá. Cho tôi đến khách sạn Hoa Sen.",
         "th": "แพงไปครับ พาผมไปโรงแรม Hoa Sen ครับ",
         "es": "Es muy caro. Lléveme al hotel Hoa Sen.",
         "de": "Zu teuer. Bringen Sie mich zum Hotel Hoa Sen."
        },
        "aud": "audio/dlg/chat/en/chat-06842e4ad9.mp3",
        "next": "g2",
        "k": 1
       }
      ]
     },
     "g11": {
      "p": {
       "t": "We're at the airport. That's twenty dollars.",
       "tr": {
        "vi": "Đến sân bay rồi ạ. Hết hai mươi đô la.",
        "th": "ถึงสนามบินแล้วค่ะ ยี่สิบดอลลาร์ค่ะ",
        "es": "Ya estamos en el aeropuerto. Son veinte dólares.",
        "de": "Wir sind am Flughafen. Das macht zwanzig Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-3ab150d5b9.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_flughafen",
        "k": 0
       },
       {
        "t": "Can you wait for me here?",
        "tr": {
         "vi": "Chị đợi tôi ở đây được không?",
         "th": "รอผมที่นี่ได้ไหมครับ",
         "es": "¿Puede esperarme aquí?",
         "de": "Können Sie hier auf mich warten?"
        },
        "aud": "audio/dlg/chat/en/chat-df59ca00eb.mp3",
        "next": "g12",
        "k": 1
       }
      ]
     },
     "g12": {
      "p": {
       "t": "Yes, I'll wait for you for ten minutes.",
       "tr": {
        "vi": "Được ạ, tôi đợi anh mười phút.",
        "th": "ได้ค่ะ จะรอคุณสิบนาทีค่ะ",
        "es": "Sí, le espero diez minutos.",
        "de": "Ja, ich warte zehn Minuten auf Sie."
       },
       "aud": "audio/dlg/chat/en/chat-f4ff2b7b56.mp3"
      },
      "c": [
       {
        "t": "Thank you, goodbye!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-15986166e4.mp3",
        "next": "e_warten",
        "k": 0
       },
       {
        "t": "No, you don't need to wait.",
        "tr": {
         "vi": "Thôi, chị không cần đợi đâu.",
         "th": "ไม่เป็นไร ไม่ต้องรอหรอกครับ",
         "es": "No, no hace falta que espere.",
         "de": "Nein, Sie müssen nicht warten."
        },
        "aud": "audio/dlg/chat/en/chat-3d84a6f0c5.mp3",
        "next": "e_nicht_warten",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Thank you, have a nice day!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh một ngày tốt lành!",
        "th": "ขอบคุณค่ะ ขอให้เป็นวันที่ดีนะคะ",
        "es": "¡Gracias, que tenga un buen día!",
        "de": "Danke, ich wünsche Ihnen einen schönen Tag!"
       },
       "aud": "audio/dlg/chat/en/chat-71e4251962.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Arrived at the hotel and paid in cash",
       "tr": {
        "vi": "Đến khách sạn và trả tiền mặt",
        "th": "ถึงโรงแรมและจ่ายเงินสด",
        "es": "Llegaste al hotel y pagaste en efectivo",
        "de": "Am Hotel angekommen und bar bezahlt"
       }
      }
     },
     "e_quittung": {
      "p": {
       "t": "Goodbye, see you next time!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-e1435ffb5c.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Said goodbye with a receipt",
       "tr": {
        "vi": "Chào tạm biệt và nhận hóa đơn",
        "th": "รับใบเสร็จแล้วบอกลา",
        "es": "Te despediste con el recibo",
        "de": "Mit Quittung verabschiedet"
       }
      }
     },
     "e_quittung_falsch": {
      "p": {
       "t": "Sorry, I'll check the receipt again.",
       "tr": {
        "vi": "Xin lỗi anh, để tôi kiểm tra lại hóa đơn.",
        "th": "ขอโทษค่ะ จะตรวจสอบใบเสร็จใหม่อีกครั้งค่ะ",
        "es": "Perdone, voy a revisar el recibo.",
        "de": "Entschuldigung, ich prüfe die Quittung noch einmal."
       },
       "aud": "audio/dlg/chat/en/chat-0ea6ce0d0d.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "The receipt was wrong",
       "tr": {
        "vi": "Hóa đơn bị sai",
        "th": "ใบเสร็จผิด",
        "es": "El recibo estaba mal",
        "de": "Die Quittung war falsch"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Payment successful. Thank you!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!"
       },
       "aud": "audio/dlg/chat/en/chat-4725456a99.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Paid by card",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Yes, thank you! Goodbye!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-5156f86ae8.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Card didn't work, paid in cash",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Then transfer to me.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir."
       },
       "aud": "audio/dlg/chat/en/chat-1dd1eac2d3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No cash",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld"
       }
      }
     },
     "e_teuer": {
      "p": {
       "t": "Yes, goodbye!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-3060c6ebba.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Took another car because of the price",
       "tr": {
        "vi": "Vì giá cao nên đi xe khác",
        "th": "เพราะราคาแพง จึงไปรถคันอื่น",
        "es": "Por el precio tomaste otro coche",
        "de": "Wegen des Preises ein anderes Auto genommen"
       }
      }
     },
     "e_flughafen": {
      "p": {
       "t": "Thank you, I wish you a good trip!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh đi đường bình an!",
        "th": "ขอบคุณค่ะ ขอให้เดินทางปลอดภัยนะคะ",
        "es": "¡Gracias, le deseo un buen viaje!",
        "de": "Danke, ich wünsche Ihnen eine gute Reise!"
       },
       "aud": "audio/dlg/chat/en/chat-40b99095d4.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Arrived at the airport",
       "tr": {
        "vi": "Đến sân bay",
        "th": "ถึงสนามบิน",
        "es": "Llegaste al aeropuerto",
        "de": "Am Flughafen angekommen"
       }
      }
     },
     "e_warten": {
      "p": {
       "t": "Yes, I'll wait for you here.",
       "tr": {
        "vi": "Vâng, tôi đợi anh ở đây.",
        "th": "ได้ค่ะ จะรอตรงนี้ค่ะ",
        "es": "Sí, le espero aquí.",
        "de": "Ja, ich warte hier auf Sie."
       },
       "aud": "audio/dlg/chat/en/chat-955a2dc750.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "The driver is waiting for you",
       "tr": {
        "vi": "Tài xế đợi bạn",
        "th": "คนขับรอคุณอยู่",
        "es": "La conductora te espera",
        "de": "Die Fahrerin wartet auf dich"
       }
      }
     },
     "e_nicht_warten": {
      "p": {
       "t": "Yes, goodbye!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-3060c6ebba.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Said goodbye without waiting",
       "tr": {
        "vi": "Chào tạm biệt, không cần đợi",
        "th": "บอกลาโดยไม่ให้รอ",
        "es": "Te despediste sin que esperara",
        "de": "Ohne Warten verabschiedet"
       }
      }
     }
    }
   }
  },
  {
   "id": "restaurant",
   "ico": "🍜",
   "title": {
    "vi": "Đi ăn nhà hàng",
    "th": "สั่งอาหารที่ร้าน",
    "es": "Pedir en el restaurante",
    "de": "Im Restaurant bestellen",
    "en": "Ordering at a restaurant"
   },
   "role": {
    "vi": "Nhân viên phục vụ",
    "th": "พนักงานเสิร์ฟ",
    "es": "Camarera",
    "de": "Kellnerin",
    "en": "Waitress"
   },
   "start": "s",
   "byTgt": {
    "vi": {
     "s": {
      "p": {
       "t": "Chào anh! Anh muốn ăn gì ạ?",
       "tr": {
        "th": "สวัสดีค่ะ อยากทานอะไรคะ",
        "es": "¡Hola! ¿Qué quiere comer?",
        "de": "Hallo! Was möchten Sie essen?",
        "en": "Hello! What would you like to eat?"
       },
       "aud": "audio/dlg/chat/vi/chat-bc3da6f17a.mp3"
      },
      "c": [
       {
        "t": "Cho tôi một bát phở bò.",
        "tr": {
         "th": "ขอเฝอเนื้อหนึ่งชามครับ",
         "es": "Deme un tazón de phở con ternera.",
         "de": "Geben Sie mir eine Schale Rinder-Phở.",
         "en": "Give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/vi/chat-7ff9d14069.mp3",
        "next": "r2",
        "k": 0
       },
       {
        "t": "Cho tôi một đĩa cơm rang.",
        "tr": {
         "th": "ขอข้าวผัดหนึ่งจานครับ",
         "es": "Deme un plato de arroz frito.",
         "de": "Geben Sie mir einen Teller gebratenen Reis.",
         "en": "Give me a plate of fried rice."
        },
        "aud": "audio/dlg/chat/vi/chat-ad93f0241e.mp3",
        "next": "r3",
        "k": 1
       }
      ]
     },
     "r2": {
      "p": {
       "t": "Anh có muốn ăn phở cay không ạ?",
       "tr": {
        "th": "ทานเฝอเผ็ดไหมคะ",
        "es": "¿Quiere comer el phở picante?",
        "de": "Möchten Sie die Phở scharf essen?",
        "en": "Would you like to eat the phở spicy?"
       },
       "aud": "audio/dlg/chat/vi/chat-f3d9822a2c.mp3"
      },
      "c": [
       {
        "t": "Không, không cay.",
        "tr": {
         "th": "ไม่เผ็ดครับ",
         "es": "No, no picante.",
         "de": "Nein, nicht scharf.",
         "en": "No, not spicy."
        },
        "aud": "audio/dlg/chat/vi/chat-ea377b314d.mp3",
        "next": "r4",
        "k": 0
       },
       {
        "t": "Có, cay.",
        "tr": {
         "th": "เผ็ดครับ",
         "es": "Sí, picante.",
         "de": "Ja, scharf.",
         "en": "Yes, spicy."
        },
        "aud": "audio/dlg/chat/vi/chat-c5797a78e5.mp3",
        "next": "r5",
        "k": 1
       }
      ]
     },
     "r3": {
      "p": {
       "t": "Hôm nay hết cơm rang rồi ạ. Anh dùng mì xào nhé?",
       "tr": {
        "th": "วันนี้ข้าวผัดหมดแล้วค่ะ รับผัดหมี่ไหมคะ",
        "es": "Hoy se acabó el arroz frito. ¿Toma fideos salteados?",
        "de": "Heute ist der gebratene Reis aus. Nehmen Sie gebratene Nudeln?",
        "en": "Today the fried rice is finished. Do you take fried noodles?"
       },
       "aud": "audio/dlg/chat/vi/chat-9dbd6a0517.mp3"
      },
      "c": [
       {
        "t": "Vâng, cho tôi mì xào.",
        "tr": {
         "th": "ครับ ขอผัดหมี่ครับ",
         "es": "Sí, deme fideos salteados.",
         "de": "Ja, geben Sie mir gebratene Nudeln.",
         "en": "Yes, give me fried noodles."
        },
        "aud": "audio/dlg/chat/vi/chat-d6b9661fe9.mp3",
        "next": "r6",
        "k": 0
       },
       {
        "t": "Không, vậy cho tôi một bát phở bò.",
        "tr": {
         "th": "ไม่ครับ ถ้าอย่างนั้นขอเฝอเนื้อหนึ่งชามครับ",
         "es": "No, entonces deme un tazón de phở con ternera.",
         "de": "Nein, dann geben Sie mir eine Schale Rinder-Phở.",
         "en": "No, then give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/vi/chat-e5ac1e06d1.mp3",
        "next": "r2",
        "k": 1
       }
      ]
     },
     "r4": {
      "p": {
       "t": "Vâng, không cay. Anh uống gì không ạ?",
       "tr": {
        "th": "ได้ค่ะ ไม่เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, no picante. ¿Bebe algo?",
        "de": "Ja, nicht scharf. Trinken Sie etwas?",
        "en": "Yes, not spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/vi/chat-787f015f48.mp3"
      },
      "c": [
       {
        "t": "Cho tôi một cốc trà đá.",
        "tr": {
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/vi/chat-5510f49823.mp3",
        "next": "r7",
        "k": 0
       },
       {
        "t": "Không, cảm ơn.",
        "tr": {
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/vi/chat-115eca78bd.mp3",
        "next": "r8",
        "k": 1
       }
      ]
     },
     "r5": {
      "p": {
       "t": "Vâng, cay. Anh uống gì không ạ?",
       "tr": {
        "th": "ได้ค่ะ เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, picante. ¿Bebe algo?",
        "de": "Ja, scharf. Trinken Sie etwas?",
        "en": "Yes, spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/vi/chat-a85e33c816.mp3"
      },
      "c": [
       {
        "t": "Cho tôi một cốc trà đá.",
        "tr": {
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/vi/chat-5510f49823.mp3",
        "next": "r9",
        "k": 0
       },
       {
        "t": "Cho tôi một cốc nước lọc.",
        "tr": {
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/vi/chat-589abfeb2e.mp3",
        "next": "r10",
        "k": 1
       }
      ]
     },
     "r6": {
      "p": {
       "t": "Vâng, mì xào. Anh uống gì không ạ?",
       "tr": {
        "th": "ได้ค่ะ ผัดหมี่นะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, fideos salteados. ¿Bebe algo?",
        "de": "Ja, gebratene Nudeln. Trinken Sie etwas?",
        "en": "Yes, fried noodles. Do you drink something?"
       },
       "aud": "audio/dlg/chat/vi/chat-8ecd516b3e.mp3"
      },
      "c": [
       {
        "t": "Cho tôi một cốc trà đá.",
        "tr": {
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/vi/chat-5510f49823.mp3",
        "next": "r11",
        "k": 0
       },
       {
        "t": "Không, cảm ơn.",
        "tr": {
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/vi/chat-115eca78bd.mp3",
        "next": "r12",
        "k": 1
       }
      ]
     },
     "r7": {
      "p": {
       "t": "Phở bò không cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "เฝอเนื้อไม่เผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf, und Ihr Eistee. Guten Appetit!",
        "en": "Here is your beef phở, not spicy, and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-0f6150da2a.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Đây không phải món tôi gọi.",
        "tr": {
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/vi/chat-3b1e37f27f.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r8": {
      "p": {
       "t": "Phở bò không cay của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "เฝอเนื้อไม่เผ็ดของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf. Guten Appetit!",
        "en": "Here is your beef phở, not spicy. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-a5317c781a.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Đây không phải món tôi gọi.",
        "tr": {
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/vi/chat-3b1e37f27f.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r9": {
      "p": {
       "t": "Phở bò cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "เฝอเนื้อเผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Eistee. Guten Appetit!",
        "en": "Here is your spicy beef phở and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-92170eac9a.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Món này cay quá!",
        "tr": {
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/vi/chat-2318ea3ee5.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r10": {
      "p": {
       "t": "Phở bò cay và nước lọc của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "เฝอเนื้อเผ็ดกับน้ำเปล่าของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su agua. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Wasser. Guten Appetit!",
        "en": "Here is your spicy beef phở and your water. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-282036cabe.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Món này cay quá!",
        "tr": {
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/vi/chat-2318ea3ee5.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r11": {
      "p": {
       "t": "Mì xào và trà đá của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "ผัดหมี่กับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados y su té frío. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln und Ihr Eistee. Guten Appetit!",
        "en": "Here are your fried noodles and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-024fdc2006.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Đây không phải món tôi gọi.",
        "tr": {
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/vi/chat-3b1e37f27f.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r12": {
      "p": {
       "t": "Mì xào của anh đây ạ. Chúc anh ngon miệng!",
       "tr": {
        "th": "ผัดหมี่ของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln. Guten Appetit!",
        "en": "Here are your fried noodles. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/vi/chat-010326eec4.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Đây không phải món tôi gọi.",
        "tr": {
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/vi/chat-3b1e37f27f.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r14": {
      "p": {
       "t": "Xin lỗi anh! Tôi sẽ mang món đúng đến ngay.",
       "tr": {
        "th": "ขอโทษค่ะ จะนำอาหารที่ถูกต้องมาให้ทันทีค่ะ",
        "es": "¡Perdone! Le traigo el plato correcto enseguida.",
        "de": "Entschuldigung! Ich bringe Ihnen sofort das richtige Essen.",
        "en": "Sorry! I'll bring you the right dish right away."
       },
       "aud": "audio/dlg/chat/vi/chat-ec843061a0.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn, bây giờ đúng rồi.",
        "tr": {
         "th": "ขอบคุณครับ ตอนนี้ถูกต้องแล้วครับ",
         "es": "Gracias, ahora está bien.",
         "de": "Danke, jetzt stimmt es.",
         "en": "Thank you, now it's right."
        },
        "aud": "audio/dlg/chat/vi/chat-516caef2d7.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Tôi không muốn ăn nữa.",
        "tr": {
         "th": "ผมไม่อยากทานแล้วครับ",
         "es": "Ya no quiero comer.",
         "de": "Ich möchte nichts mehr essen.",
         "en": "I don't want to eat anymore."
        },
        "aud": "audio/dlg/chat/vi/chat-053c8b115d.mp3",
        "next": "e_falsches_essen",
        "k": 1
       }
      ]
     },
     "r15": {
      "p": {
       "t": "Xin lỗi anh! Anh có muốn đổi món không cay không ạ?",
       "tr": {
        "th": "ขอโทษค่ะ เปลี่ยนเป็นแบบไม่เผ็ดไหมคะ",
        "es": "¡Perdone! ¿Quiere cambiarlo por un plato no picante?",
        "de": "Entschuldigung! Möchten Sie zu einem Essen ohne Schärfe wechseln?",
        "en": "Sorry! Would you like to change to a dish that isn't spicy?"
       },
       "aud": "audio/dlg/chat/vi/chat-5073b7589c.mp3"
      },
      "c": [
       {
        "t": "Vâng, cho tôi món không cay.",
        "tr": {
         "th": "ครับ ขอแบบไม่เผ็ดครับ",
         "es": "Sí, deme un plato no picante.",
         "de": "Ja, geben Sie mir ein Essen ohne Schärfe.",
         "en": "Yes, give me a dish that isn't spicy."
        },
        "aud": "audio/dlg/chat/vi/chat-b4740f1b07.mp3",
        "next": "r19",
        "k": 0
       },
       {
        "t": "Không sao, tôi ăn được cay.",
        "tr": {
         "th": "ไม่เป็นไรครับ ผมทานเผ็ดได้ครับ",
         "es": "No pasa nada, puedo comer picante.",
         "de": "Kein Problem, ich kann scharf essen.",
         "en": "No problem, I can eat spicy food."
        },
        "aud": "audio/dlg/chat/vi/chat-cf1e236afa.mp3",
        "next": "r20",
        "k": 1
       }
      ]
     },
     "r19": {
      "p": {
       "t": "Vâng, món không cay của anh đây ạ. Anh có muốn tính tiền không?",
       "tr": {
        "th": "ได้ค่ะ นี่แบบไม่เผ็ดค่ะ รับบิลไหมคะ",
        "es": "Sí, aquí tiene el plato no picante. ¿Quiere la cuenta?",
        "de": "Ja, hier ist Ihr Essen ohne Schärfe. Möchten Sie die Rechnung?",
        "en": "Yes, here is your dish that isn't spicy. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/vi/chat-44110cc098.mp3"
      },
      "c": [
       {
        "t": "Vâng, cho tôi tính tiền.",
        "tr": {
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-270660a669.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Cho tôi một cốc nước lọc.",
        "tr": {
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/vi/chat-589abfeb2e.mp3",
        "next": "r21",
        "k": 1
       }
      ]
     },
     "r21": {
      "p": {
       "t": "Nước lọc của anh đây ạ. Anh có muốn tính tiền không?",
       "tr": {
        "th": "นี่น้ำเปล่าค่ะ รับบิลไหมคะ",
        "es": "Aquí tiene su agua. ¿Quiere la cuenta?",
        "de": "Hier ist Ihr Wasser. Möchten Sie die Rechnung?",
        "en": "Here is your water. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/vi/chat-995657b2a9.mp3"
      },
      "c": [
       {
        "t": "Vâng, cho tôi tính tiền.",
        "tr": {
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-270660a669.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Cảm ơn, lát nữa.",
        "tr": {
         "th": "ขอบคุณครับ ทีหลังครับ",
         "es": "Gracias, más tarde.",
         "de": "Danke, später.",
         "en": "Thank you, later."
        },
        "aud": "audio/dlg/chat/vi/chat-511a459a3f.mp3",
        "next": "r23",
        "k": 1
       }
      ]
     },
     "r20": {
      "p": {
       "t": "Vâng, chúc anh ngon miệng! Anh gọi tôi khi cần tính tiền nhé.",
       "tr": {
        "th": "ได้ค่ะ ทานให้อร่อยนะคะ เรียกได้เลยนะคะเมื่อต้องการบิล",
        "es": "Sí, ¡buen provecho! Llámeme cuando necesite la cuenta.",
        "de": "Ja, guten Appetit! Rufen Sie mich, wenn Sie die Rechnung brauchen.",
        "en": "Yes, enjoy your meal! Call me when you need the bill."
       },
       "aud": "audio/dlg/chat/vi/chat-2bdbfc507d.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Cho tôi thêm một cốc trà đá.",
        "tr": {
         "th": "ขอชาเย็นเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de té frío.",
         "de": "Geben Sie mir noch ein Glas Eistee.",
         "en": "Give me another glass of iced tea."
        },
        "aud": "audio/dlg/chat/vi/chat-c97df44356.mp3",
        "next": "r22",
        "k": 1
       }
      ]
     },
     "r22": {
      "p": {
       "t": "Trà đá của anh đây ạ.",
       "tr": {
        "th": "นี่ชาเย็นค่ะ",
        "es": "Aquí tiene su té frío.",
        "de": "Hier ist Ihr Eistee.",
        "en": "Here is your iced tea."
       },
       "aud": "audio/dlg/chat/vi/chat-5bdf577e3b.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn! Cho tôi tính tiền.",
        "tr": {
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-94bbbacdb9.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Món ăn rất ngon.",
        "tr": {
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/vi/chat-4eb54e0e4e.mp3",
        "next": "r24",
        "k": 1
       }
      ]
     },
     "r23": {
      "p": {
       "t": "Vâng, anh cứ gọi tôi nhé.",
       "tr": {
        "th": "ได้ค่ะ เรียกได้เลยนะคะ",
        "es": "Sí, llámeme cuando quiera.",
        "de": "Ja, rufen Sie mich einfach.",
        "en": "Yes, just call me."
       },
       "aud": "audio/dlg/chat/vi/chat-cd2a886773.mp3"
      },
      "c": [
       {
        "t": "Cho tôi tính tiền.",
        "tr": {
         "th": "ขอเก็บเงินด้วยครับ",
         "es": "Deme la cuenta.",
         "de": "Geben Sie mir die Rechnung.",
         "en": "Give me the bill."
        },
        "aud": "audio/dlg/chat/vi/chat-ae2a07d848.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Cho tôi thêm một cốc nước lọc.",
        "tr": {
         "th": "ขอน้ำเปล่าเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de agua.",
         "de": "Geben Sie mir noch ein Glas Wasser.",
         "en": "Give me another glass of water."
        },
        "aud": "audio/dlg/chat/vi/chat-68a7e26e72.mp3",
        "next": "r25",
        "k": 1
       }
      ]
     },
     "r25": {
      "p": {
       "t": "Nước lọc nữa của anh đây ạ. Hết tám mươi nghìn đồng.",
       "tr": {
        "th": "นี่น้ำเปล่าอีกแก้วค่ะ ทั้งหมดแปดหมื่นดองค่ะ",
        "es": "Aquí tiene otro vaso de agua. Son ochenta mil dongs.",
        "de": "Hier ist noch ein Glas Wasser. Das macht achtzigtausend Dong.",
        "en": "Here is another glass of water. That's eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-e99c9e27a1.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r24": {
      "p": {
       "t": "Cảm ơn anh! Hết tám mươi nghìn đồng.",
       "tr": {
        "th": "ขอบคุณค่ะ ทั้งหมดแปดหมื่นดองค่ะ",
        "es": "¡Gracias! Son ochenta mil dongs.",
        "de": "Danke! Das macht achtzigtausend Dong.",
        "en": "Thank you! That's eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-2fbe5ed4b2.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r13": {
      "p": {
       "t": "Của anh hết tám mươi nghìn đồng ạ.",
       "tr": {
        "th": "ทั้งหมดแปดหมื่นดองค่ะ",
        "es": "Son ochenta mil dongs.",
        "de": "Das macht achtzigtausend Dong.",
        "en": "That's eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-acaee4b2e9.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r16": {
      "p": {
       "t": "Cảm ơn anh! Hẹn gặp lại anh!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias! ¡Hasta la próxima!",
        "de": "Danke! Bis zum nächsten Mal!",
        "en": "Thank you! See you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-84a46c1fc5.mp3"
      },
      "c": [
       {
        "t": "Tạm biệt chị!",
        "tr": {
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-99603c78e7.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Món ăn rất ngon.",
        "tr": {
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/vi/chat-4eb54e0e4e.mp3",
        "next": "e_lob",
        "k": 1
       }
      ]
     },
     "r17": {
      "p": {
       "t": "Được ạ, anh quẹt thẻ ở đây.",
       "tr": {
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ",
        "es": "Sí, pasa la tarjeta aquí.",
        "de": "Ja, Sie ziehen die Karte hier durch.",
        "en": "Yes, you swipe your card here."
       },
       "aud": "audio/dlg/chat/vi/chat-bc2748c24d.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn chị, tạm biệt chị!",
        "tr": {
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-2cab22ce33.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Thẻ của tôi không dùng được.",
        "tr": {
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/vi/chat-9586a3bbd6.mp3",
        "next": "r18",
        "k": 1
       }
      ]
     },
     "r18": {
      "p": {
       "t": "Vậy anh trả tiền mặt nhé.",
       "tr": {
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/vi/chat-b7a9c9951a.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "Tôi không có tiền mặt.",
        "tr": {
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/vi/chat-39cc628519.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Tạm biệt anh, hẹn gặp lại!",
       "tr": {
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-6ab1efa184.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Ăn xong và trả tiền mặt",
       "tr": {
        "th": "ทานเสร็จและจ่ายเงินสด",
        "es": "Comiste y pagaste en efectivo",
        "de": "Gegessen und bar bezahlt",
        "en": "Ate and paid in cash"
       }
      }
     },
     "e_lob": {
      "p": {
       "t": "Cảm ơn anh nhiều! Hẹn gặp lại anh!",
       "tr": {
        "th": "ขอบคุณมากค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Muchas gracias! ¡Hasta la próxima!",
        "de": "Vielen Dank! Bis zum nächsten Mal!",
        "en": "Thank you very much! See you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-77352e2dd7.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Khen món ăn",
       "tr": {
        "th": "ชมอาหาร",
        "es": "Elogiaste la comida",
        "de": "Das Essen gelobt",
        "en": "Praised the food"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Thanh toán thành công. Cảm ơn anh!",
       "tr": {
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/vi/chat-ed18641d83.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Trả bằng thẻ",
       "tr": {
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Vâng, cảm ơn anh! Tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-19edb233b9.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Thẻ không dùng được, trả tiền mặt",
       "tr": {
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Thế thì anh chuyển khoản cho tôi nhé.",
       "tr": {
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/vi/chat-607a05f8a3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Không có tiền mặt",
       "tr": {
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_falsches_essen": {
      "p": {
       "t": "Tôi rất tiếc ạ. Mong anh thông cảm!",
       "tr": {
        "th": "เสียใจมากค่ะ หวังว่าคุณจะเข้าใจนะคะ",
        "es": "Lo siento mucho. ¡Espero su comprensión!",
        "de": "Das tut mir sehr leid. Ich hoffe, Sie haben Verständnis!",
        "en": "I'm very sorry. I hope you understand!"
       },
       "aud": "audio/dlg/chat/vi/chat-24c5f137ee.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Bỏ đi vì món ăn bị sai",
       "tr": {
        "th": "ออกจากร้านเพราะได้อาหารผิด",
        "es": "Te fuiste por el plato equivocado",
        "de": "Wegen des falschen Essens gegangen",
        "en": "Left because of the wrong dish"
       }
      }
     }
    },
    "th": {
     "s": {
      "p": {
       "t": "สวัสดีค่ะ อยากทานอะไรคะ",
       "tr": {
        "vi": "Chào anh! Anh muốn ăn gì ạ?",
        "es": "¡Hola! ¿Qué quiere comer?",
        "de": "Hallo! Was möchten Sie essen?",
        "en": "Hello! What would you like to eat?"
       },
       "aud": "audio/dlg/chat/th/chat-2bb391cf9c.mp3"
      },
      "c": [
       {
        "t": "ขอเฝอเนื้อหนึ่งชามครับ",
        "tr": {
         "vi": "Cho tôi một bát phở bò.",
         "es": "Deme un tazón de phở con ternera.",
         "de": "Geben Sie mir eine Schale Rinder-Phở.",
         "en": "Give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/th/chat-65f53eea2b.mp3",
        "next": "r2",
        "k": 0
       },
       {
        "t": "ขอข้าวผัดหนึ่งจานครับ",
        "tr": {
         "vi": "Cho tôi một đĩa cơm rang.",
         "es": "Deme un plato de arroz frito.",
         "de": "Geben Sie mir einen Teller gebratenen Reis.",
         "en": "Give me a plate of fried rice."
        },
        "aud": "audio/dlg/chat/th/chat-5dea55a4f2.mp3",
        "next": "r3",
        "k": 1
       }
      ]
     },
     "r2": {
      "p": {
       "t": "ทานเฝอเผ็ดไหมคะ",
       "tr": {
        "vi": "Anh có muốn ăn phở cay không ạ?",
        "es": "¿Quiere comer el phở picante?",
        "de": "Möchten Sie die Phở scharf essen?",
        "en": "Would you like to eat the phở spicy?"
       },
       "aud": "audio/dlg/chat/th/chat-5cc418f9be.mp3"
      },
      "c": [
       {
        "t": "ไม่เผ็ดครับ",
        "tr": {
         "vi": "Không, không cay.",
         "es": "No, no picante.",
         "de": "Nein, nicht scharf.",
         "en": "No, not spicy."
        },
        "aud": "audio/dlg/chat/th/chat-f01f00e4e5.mp3",
        "next": "r4",
        "k": 0
       },
       {
        "t": "เผ็ดครับ",
        "tr": {
         "vi": "Có, cay.",
         "es": "Sí, picante.",
         "de": "Ja, scharf.",
         "en": "Yes, spicy."
        },
        "aud": "audio/dlg/chat/th/chat-735f6b8a7f.mp3",
        "next": "r5",
        "k": 1
       }
      ]
     },
     "r3": {
      "p": {
       "t": "วันนี้ข้าวผัดหมดแล้วค่ะ รับผัดหมี่ไหมคะ",
       "tr": {
        "vi": "Hôm nay hết cơm rang rồi ạ. Anh dùng mì xào nhé?",
        "es": "Hoy se acabó el arroz frito. ¿Toma fideos salteados?",
        "de": "Heute ist der gebratene Reis aus. Nehmen Sie gebratene Nudeln?",
        "en": "Today the fried rice is finished. Do you take fried noodles?"
       },
       "aud": "audio/dlg/chat/th/chat-e71d8a55ef.mp3"
      },
      "c": [
       {
        "t": "ครับ ขอผัดหมี่ครับ",
        "tr": {
         "vi": "Vâng, cho tôi mì xào.",
         "es": "Sí, deme fideos salteados.",
         "de": "Ja, geben Sie mir gebratene Nudeln.",
         "en": "Yes, give me fried noodles."
        },
        "aud": "audio/dlg/chat/th/chat-8073cf2b3e.mp3",
        "next": "r6",
        "k": 0
       },
       {
        "t": "ไม่ครับ ถ้าอย่างนั้นขอเฝอเนื้อหนึ่งชามครับ",
        "tr": {
         "vi": "Không, vậy cho tôi một bát phở bò.",
         "es": "No, entonces deme un tazón de phở con ternera.",
         "de": "Nein, dann geben Sie mir eine Schale Rinder-Phở.",
         "en": "No, then give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/th/chat-ff1a473c7d.mp3",
        "next": "r2",
        "k": 1
       }
      ]
     },
     "r4": {
      "p": {
       "t": "ได้ค่ะ ไม่เผ็ดนะคะ ดื่มอะไรไหมคะ",
       "tr": {
        "vi": "Vâng, không cay. Anh uống gì không ạ?",
        "es": "Sí, no picante. ¿Bebe algo?",
        "de": "Ja, nicht scharf. Trinken Sie etwas?",
        "en": "Yes, not spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/th/chat-303ec14efa.mp3"
      },
      "c": [
       {
        "t": "ขอชาเย็นหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/th/chat-a58d4a5737.mp3",
        "next": "r7",
        "k": 0
       },
       {
        "t": "ไม่ครับ ขอบคุณครับ",
        "tr": {
         "vi": "Không, cảm ơn.",
         "es": "No, gracias.",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/th/chat-e9b4bdbfc1.mp3",
        "next": "r8",
        "k": 1
       }
      ]
     },
     "r5": {
      "p": {
       "t": "ได้ค่ะ เผ็ดนะคะ ดื่มอะไรไหมคะ",
       "tr": {
        "vi": "Vâng, cay. Anh uống gì không ạ?",
        "es": "Sí, picante. ¿Bebe algo?",
        "de": "Ja, scharf. Trinken Sie etwas?",
        "en": "Yes, spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/th/chat-6671268b8a.mp3"
      },
      "c": [
       {
        "t": "ขอชาเย็นหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/th/chat-a58d4a5737.mp3",
        "next": "r9",
        "k": 0
       },
       {
        "t": "ขอน้ำเปล่าหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/th/chat-5f6c65f627.mp3",
        "next": "r10",
        "k": 1
       }
      ]
     },
     "r6": {
      "p": {
       "t": "ได้ค่ะ ผัดหมี่นะคะ ดื่มอะไรไหมคะ",
       "tr": {
        "vi": "Vâng, mì xào. Anh uống gì không ạ?",
        "es": "Sí, fideos salteados. ¿Bebe algo?",
        "de": "Ja, gebratene Nudeln. Trinken Sie etwas?",
        "en": "Yes, fried noodles. Do you drink something?"
       },
       "aud": "audio/dlg/chat/th/chat-28c9033407.mp3"
      },
      "c": [
       {
        "t": "ขอชาเย็นหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/th/chat-a58d4a5737.mp3",
        "next": "r11",
        "k": 0
       },
       {
        "t": "ไม่ครับ ขอบคุณครับ",
        "tr": {
         "vi": "Không, cảm ơn.",
         "es": "No, gracias.",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/th/chat-e9b4bdbfc1.mp3",
        "next": "r12",
        "k": 1
       }
      ]
     },
     "r7": {
      "p": {
       "t": "เฝอเนื้อไม่เผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Phở bò không cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene su phở con ternera no picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf, und Ihr Eistee. Guten Appetit!",
        "en": "Here is your beef phở, not spicy, and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-b9e52867da.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/th/chat-c768e89eb0.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r8": {
      "p": {
       "t": "เฝอเนื้อไม่เผ็ดของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Phở bò không cay của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene su phở con ternera no picante. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf. Guten Appetit!",
        "en": "Here is your beef phở, not spicy. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-618fef4014.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/th/chat-c768e89eb0.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r9": {
      "p": {
       "t": "เฝอเนื้อเผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Phở bò cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene su phở con ternera picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Eistee. Guten Appetit!",
        "en": "Here is your spicy beef phở and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-d07c2f20f6.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "อาหารนี้เผ็ดเกินไปครับ",
        "tr": {
         "vi": "Món này cay quá!",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/th/chat-4bd858de66.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r10": {
      "p": {
       "t": "เฝอเนื้อเผ็ดกับน้ำเปล่าของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Phở bò cay và nước lọc của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene su phở con ternera picante y su agua. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Wasser. Guten Appetit!",
        "en": "Here is your spicy beef phở and your water. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-a06a2bec87.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "อาหารนี้เผ็ดเกินไปครับ",
        "tr": {
         "vi": "Món này cay quá!",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/th/chat-4bd858de66.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r11": {
      "p": {
       "t": "ผัดหมี่กับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Mì xào và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene sus fideos salteados y su té frío. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln und Ihr Eistee. Guten Appetit!",
        "en": "Here are your fried noodles and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-6ae8470e1f.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/th/chat-c768e89eb0.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r12": {
      "p": {
       "t": "ผัดหมี่ของคุณค่ะ ทานให้อร่อยนะคะ",
       "tr": {
        "vi": "Mì xào của anh đây ạ. Chúc anh ngon miệng!",
        "es": "Aquí tiene sus fideos salteados. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln. Guten Appetit!",
        "en": "Here are your fried noodles. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/th/chat-2f5116aff8.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/th/chat-c768e89eb0.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r14": {
      "p": {
       "t": "ขอโทษค่ะ จะนำอาหารที่ถูกต้องมาให้ทันทีค่ะ",
       "tr": {
        "vi": "Xin lỗi anh! Tôi sẽ mang món đúng đến ngay.",
        "es": "¡Perdone! Le traigo el plato correcto enseguida.",
        "de": "Entschuldigung! Ich bringe Ihnen sofort das richtige Essen.",
        "en": "Sorry! I'll bring you the right dish right away."
       },
       "aud": "audio/dlg/chat/th/chat-82ed0ba15a.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ตอนนี้ถูกต้องแล้วครับ",
        "tr": {
         "vi": "Cảm ơn, bây giờ đúng rồi.",
         "es": "Gracias, ahora está bien.",
         "de": "Danke, jetzt stimmt es.",
         "en": "Thank you, now it's right."
        },
        "aud": "audio/dlg/chat/th/chat-116c0636c6.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "ผมไม่อยากทานแล้วครับ",
        "tr": {
         "vi": "Tôi không muốn ăn nữa.",
         "es": "Ya no quiero comer.",
         "de": "Ich möchte nichts mehr essen.",
         "en": "I don't want to eat anymore."
        },
        "aud": "audio/dlg/chat/th/chat-64e8f8b995.mp3",
        "next": "e_falsches_essen",
        "k": 1
       }
      ]
     },
     "r15": {
      "p": {
       "t": "ขอโทษค่ะ เปลี่ยนเป็นแบบไม่เผ็ดไหมคะ",
       "tr": {
        "vi": "Xin lỗi anh! Anh có muốn đổi món không cay không ạ?",
        "es": "¡Perdone! ¿Quiere cambiarlo por un plato no picante?",
        "de": "Entschuldigung! Möchten Sie zu einem Essen ohne Schärfe wechseln?",
        "en": "Sorry! Would you like to change to a dish that isn't spicy?"
       },
       "aud": "audio/dlg/chat/th/chat-714a8bb301.mp3"
      },
      "c": [
       {
        "t": "ครับ ขอแบบไม่เผ็ดครับ",
        "tr": {
         "vi": "Vâng, cho tôi món không cay.",
         "es": "Sí, deme un plato no picante.",
         "de": "Ja, geben Sie mir ein Essen ohne Schärfe.",
         "en": "Yes, give me a dish that isn't spicy."
        },
        "aud": "audio/dlg/chat/th/chat-10e28188d1.mp3",
        "next": "r19",
        "k": 0
       },
       {
        "t": "ไม่เป็นไรครับ ผมทานเผ็ดได้ครับ",
        "tr": {
         "vi": "Không sao, tôi ăn được cay.",
         "es": "No pasa nada, puedo comer picante.",
         "de": "Kein Problem, ich kann scharf essen.",
         "en": "No problem, I can eat spicy food."
        },
        "aud": "audio/dlg/chat/th/chat-3ead2edcf9.mp3",
        "next": "r20",
        "k": 1
       }
      ]
     },
     "r19": {
      "p": {
       "t": "ได้ค่ะ นี่แบบไม่เผ็ดค่ะ รับบิลไหมคะ",
       "tr": {
        "vi": "Vâng, món không cay của anh đây ạ. Anh có muốn tính tiền không?",
        "es": "Sí, aquí tiene el plato no picante. ¿Quiere la cuenta?",
        "de": "Ja, hier ist Ihr Essen ohne Schärfe. Möchten Sie die Rechnung?",
        "en": "Yes, here is your dish that isn't spicy. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/th/chat-4c9ef4e9d6.mp3"
      },
      "c": [
       {
        "t": "ครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-b41450c629.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "ขอน้ำเปล่าหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/th/chat-5f6c65f627.mp3",
        "next": "r21",
        "k": 1
       }
      ]
     },
     "r21": {
      "p": {
       "t": "นี่น้ำเปล่าค่ะ รับบิลไหมคะ",
       "tr": {
        "vi": "Nước lọc của anh đây ạ. Anh có muốn tính tiền không?",
        "es": "Aquí tiene su agua. ¿Quiere la cuenta?",
        "de": "Hier ist Ihr Wasser. Möchten Sie die Rechnung?",
        "en": "Here is your water. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/th/chat-aec5a4e6a9.mp3"
      },
      "c": [
       {
        "t": "ครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-b41450c629.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "ขอบคุณครับ ทีหลังครับ",
        "tr": {
         "vi": "Cảm ơn, lát nữa.",
         "es": "Gracias, más tarde.",
         "de": "Danke, später.",
         "en": "Thank you, later."
        },
        "aud": "audio/dlg/chat/th/chat-f61659b209.mp3",
        "next": "r23",
        "k": 1
       }
      ]
     },
     "r20": {
      "p": {
       "t": "ได้ค่ะ ทานให้อร่อยนะคะ เรียกได้เลยนะคะเมื่อต้องการบิล",
       "tr": {
        "vi": "Vâng, chúc anh ngon miệng! Anh gọi tôi khi cần tính tiền nhé.",
        "es": "Sí, ¡buen provecho! Llámeme cuando necesite la cuenta.",
        "de": "Ja, guten Appetit! Rufen Sie mich, wenn Sie die Rechnung brauchen.",
        "en": "Yes, enjoy your meal! Call me when you need the bill."
       },
       "aud": "audio/dlg/chat/th/chat-2895d3cf9a.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "ขอชาเย็นเพิ่มหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi thêm một cốc trà đá.",
         "es": "Deme otro vaso de té frío.",
         "de": "Geben Sie mir noch ein Glas Eistee.",
         "en": "Give me another glass of iced tea."
        },
        "aud": "audio/dlg/chat/th/chat-915c09c1f5.mp3",
        "next": "r22",
        "k": 1
       }
      ]
     },
     "r22": {
      "p": {
       "t": "นี่ชาเย็นค่ะ",
       "tr": {
        "vi": "Trà đá của anh đây ạ.",
        "es": "Aquí tiene su té frío.",
        "de": "Hier ist Ihr Eistee.",
        "en": "Here is your iced tea."
       },
       "aud": "audio/dlg/chat/th/chat-4ba7ce80dc.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-579e0c5da0.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "อาหารอร่อยมากครับ",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/th/chat-d8bcf73a07.mp3",
        "next": "r24",
        "k": 1
       }
      ]
     },
     "r23": {
      "p": {
       "t": "ได้ค่ะ เรียกได้เลยนะคะ",
       "tr": {
        "vi": "Vâng, anh cứ gọi tôi nhé.",
        "es": "Sí, llámeme cuando quiera.",
        "de": "Ja, rufen Sie mich einfach.",
        "en": "Yes, just call me."
       },
       "aud": "audio/dlg/chat/th/chat-2edfbac528.mp3"
      },
      "c": [
       {
        "t": "ขอเก็บเงินด้วยครับ",
        "tr": {
         "vi": "Cho tôi tính tiền.",
         "es": "Deme la cuenta.",
         "de": "Geben Sie mir die Rechnung.",
         "en": "Give me the bill."
        },
        "aud": "audio/dlg/chat/th/chat-3a68146503.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "ขอน้ำเปล่าเพิ่มหนึ่งแก้วครับ",
        "tr": {
         "vi": "Cho tôi thêm một cốc nước lọc.",
         "es": "Deme otro vaso de agua.",
         "de": "Geben Sie mir noch ein Glas Wasser.",
         "en": "Give me another glass of water."
        },
        "aud": "audio/dlg/chat/th/chat-cc2a13e22d.mp3",
        "next": "r25",
        "k": 1
       }
      ]
     },
     "r25": {
      "p": {
       "t": "นี่น้ำเปล่าอีกแก้วค่ะ ทั้งหมดแปดสิบบาทค่ะ",
       "tr": {
        "vi": "Nước lọc nữa của anh đây ạ. Hết tám mươi bạt.",
        "es": "Aquí tiene otro vaso de agua. Son ochenta bahts.",
        "de": "Hier ist noch ein Glas Wasser. Das macht achtzig Baht.",
        "en": "Here is another glass of water. That's eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-89de3875d3.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r24": {
      "p": {
       "t": "ขอบคุณค่ะ ทั้งหมดแปดสิบบาทค่ะ",
       "tr": {
        "vi": "Cảm ơn anh! Hết tám mươi bạt.",
        "es": "¡Gracias! Son ochenta bahts.",
        "de": "Danke! Das macht achtzig Baht.",
        "en": "Thank you! That's eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-cfd3997004.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r13": {
      "p": {
       "t": "ทั้งหมดแปดสิบบาทค่ะ",
       "tr": {
        "vi": "Của anh hết tám mươi bạt ạ.",
        "es": "Son ochenta bahts.",
        "de": "Das macht achtzig Baht.",
        "en": "That's eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-8bc3e36df9.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r16": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh! Hẹn gặp lại anh!",
        "es": "¡Gracias! ¡Hasta la próxima!",
        "de": "Danke! Bis zum nächsten Mal!",
        "en": "Thank you! See you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "c": [
       {
        "t": "ลาก่อนครับ",
        "tr": {
         "vi": "Tạm biệt chị!",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-165edb1eed.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "อาหารอร่อยมากครับ",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/th/chat-d8bcf73a07.mp3",
        "next": "e_lob",
        "k": 1
       }
      ]
     },
     "r17": {
      "p": {
       "t": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây.",
        "es": "Sí, pasa la tarjeta aquí.",
        "de": "Ja, Sie ziehen die Karte hier durch.",
        "en": "Yes, you swipe your card here."
       },
       "aud": "audio/dlg/chat/th/chat-9842c8b3a2.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ลาก่อนครับ",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-e5660e25a1.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "บัตรของผมใช้ไม่ได้ครับ",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/th/chat-2f57a3eac8.mp3",
        "next": "r18",
        "k": 1
       }
      ]
     },
     "r18": {
      "p": {
       "t": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/th/chat-070517382c.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "ผมไม่มีเงินสดครับ",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/th/chat-5ca4b31f66.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-1d091ddb8e.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ทานเสร็จและจ่ายเงินสด",
       "tr": {
        "vi": "Ăn xong và trả tiền mặt",
        "es": "Comiste y pagaste en efectivo",
        "de": "Gegessen und bar bezahlt",
        "en": "Ate and paid in cash"
       }
      }
     },
     "e_lob": {
      "p": {
       "t": "ขอบคุณมากค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh nhiều! Hẹn gặp lại anh!",
        "es": "¡Muchas gracias! ¡Hasta la próxima!",
        "de": "Vielen Dank! Bis zum nächsten Mal!",
        "en": "Thank you very much! See you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-1aa523b152.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ชมอาหาร",
       "tr": {
        "vi": "Khen món ăn",
        "es": "Elogiaste la comida",
        "de": "Das Essen gelobt",
        "en": "Praised the food"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/th/chat-6d5d9dda18.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "จ่ายด้วยบัตร",
       "tr": {
        "vi": "Trả bằng thẻ",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-199cd48a8a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/th/chat-60e9c56d80.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ไม่มีเงินสด",
       "tr": {
        "vi": "Không có tiền mặt",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_falsches_essen": {
      "p": {
       "t": "เสียใจมากค่ะ หวังว่าคุณจะเข้าใจนะคะ",
       "tr": {
        "vi": "Tôi rất tiếc ạ. Mong anh thông cảm!",
        "es": "Lo siento mucho. ¡Espero su comprensión!",
        "de": "Das tut mir sehr leid. Ich hoffe, Sie haben Verständnis!",
        "en": "I'm very sorry. I hope you understand!"
       },
       "aud": "audio/dlg/chat/th/chat-161a8d14de.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ออกจากร้านเพราะได้อาหารผิด",
       "tr": {
        "vi": "Bỏ đi vì món ăn bị sai",
        "es": "Te fuiste por el plato equivocado",
        "de": "Wegen des falschen Essens gegangen",
        "en": "Left because of the wrong dish"
       }
      }
     }
    },
    "es": {
     "s": {
      "p": {
       "t": "¡Hola! ¿Qué quiere comer?",
       "tr": {
        "vi": "Chào anh! Anh muốn ăn gì ạ?",
        "th": "สวัสดีค่ะ อยากทานอะไรคะ",
        "de": "Hallo! Was möchten Sie essen?",
        "en": "Hello! What would you like to eat?"
       },
       "aud": "audio/dlg/chat/es/chat-a133536389.mp3"
      },
      "c": [
       {
        "t": "Deme un tazón de phở con ternera.",
        "tr": {
         "vi": "Cho tôi một bát phở bò.",
         "th": "ขอเฝอเนื้อหนึ่งชามครับ",
         "de": "Geben Sie mir eine Schale Rinder-Phở.",
         "en": "Give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/es/chat-a47dc6a730.mp3",
        "next": "r2",
        "k": 0
       },
       {
        "t": "Deme un plato de arroz frito.",
        "tr": {
         "vi": "Cho tôi một đĩa cơm rang.",
         "th": "ขอข้าวผัดหนึ่งจานครับ",
         "de": "Geben Sie mir einen Teller gebratenen Reis.",
         "en": "Give me a plate of fried rice."
        },
        "aud": "audio/dlg/chat/es/chat-790d0087e5.mp3",
        "next": "r3",
        "k": 1
       }
      ]
     },
     "r2": {
      "p": {
       "t": "¿Quiere comer el phở picante?",
       "tr": {
        "vi": "Anh có muốn ăn phở cay không ạ?",
        "th": "ทานเฝอเผ็ดไหมคะ",
        "de": "Möchten Sie die Phở scharf essen?",
        "en": "Would you like to eat the phở spicy?"
       },
       "aud": "audio/dlg/chat/es/chat-2223b264fe.mp3"
      },
      "c": [
       {
        "t": "No, no picante.",
        "tr": {
         "vi": "Không, không cay.",
         "th": "ไม่เผ็ดครับ",
         "de": "Nein, nicht scharf.",
         "en": "No, not spicy."
        },
        "aud": "audio/dlg/chat/es/chat-89bfcb17b1.mp3",
        "next": "r4",
        "k": 0
       },
       {
        "t": "Sí, picante.",
        "tr": {
         "vi": "Có, cay.",
         "th": "เผ็ดครับ",
         "de": "Ja, scharf.",
         "en": "Yes, spicy."
        },
        "aud": "audio/dlg/chat/es/chat-328dff878b.mp3",
        "next": "r5",
        "k": 1
       }
      ]
     },
     "r3": {
      "p": {
       "t": "Hoy se acabó el arroz frito. ¿Toma fideos salteados?",
       "tr": {
        "vi": "Hôm nay hết cơm rang rồi ạ. Anh dùng mì xào nhé?",
        "th": "วันนี้ข้าวผัดหมดแล้วค่ะ รับผัดหมี่ไหมคะ",
        "de": "Heute ist der gebratene Reis aus. Nehmen Sie gebratene Nudeln?",
        "en": "Today the fried rice is finished. Do you take fried noodles?"
       },
       "aud": "audio/dlg/chat/es/chat-3c38b11f44.mp3"
      },
      "c": [
       {
        "t": "Sí, deme fideos salteados.",
        "tr": {
         "vi": "Vâng, cho tôi mì xào.",
         "th": "ครับ ขอผัดหมี่ครับ",
         "de": "Ja, geben Sie mir gebratene Nudeln.",
         "en": "Yes, give me fried noodles."
        },
        "aud": "audio/dlg/chat/es/chat-fe9cf587b5.mp3",
        "next": "r6",
        "k": 0
       },
       {
        "t": "No, entonces deme un tazón de phở con ternera.",
        "tr": {
         "vi": "Không, vậy cho tôi một bát phở bò.",
         "th": "ไม่ครับ ถ้าอย่างนั้นขอเฝอเนื้อหนึ่งชามครับ",
         "de": "Nein, dann geben Sie mir eine Schale Rinder-Phở.",
         "en": "No, then give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/es/chat-48aff20c5b.mp3",
        "next": "r2",
        "k": 1
       }
      ]
     },
     "r4": {
      "p": {
       "t": "Sí, no picante. ¿Bebe algo?",
       "tr": {
        "vi": "Vâng, không cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ไม่เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "de": "Ja, nicht scharf. Trinken Sie etwas?",
        "en": "Yes, not spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/es/chat-2df60c9408.mp3"
      },
      "c": [
       {
        "t": "Deme un vaso de té frío.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/es/chat-e776a0563a.mp3",
        "next": "r7",
        "k": 0
       },
       {
        "t": "No, gracias.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/es/chat-b039f687d0.mp3",
        "next": "r8",
        "k": 1
       }
      ]
     },
     "r5": {
      "p": {
       "t": "Sí, picante. ¿Bebe algo?",
       "tr": {
        "vi": "Vâng, cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "de": "Ja, scharf. Trinken Sie etwas?",
        "en": "Yes, spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/es/chat-e2aaa126ea.mp3"
      },
      "c": [
       {
        "t": "Deme un vaso de té frío.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/es/chat-e776a0563a.mp3",
        "next": "r9",
        "k": 0
       },
       {
        "t": "Deme un vaso de agua.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/es/chat-633dc2b11c.mp3",
        "next": "r10",
        "k": 1
       }
      ]
     },
     "r6": {
      "p": {
       "t": "Sí, fideos salteados. ¿Bebe algo?",
       "tr": {
        "vi": "Vâng, mì xào. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ผัดหมี่นะคะ ดื่มอะไรไหมคะ",
        "de": "Ja, gebratene Nudeln. Trinken Sie etwas?",
        "en": "Yes, fried noodles. Do you drink something?"
       },
       "aud": "audio/dlg/chat/es/chat-25aa391651.mp3"
      },
      "c": [
       {
        "t": "Deme un vaso de té frío.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "de": "Geben Sie mir ein Glas Eistee.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/es/chat-e776a0563a.mp3",
        "next": "r11",
        "k": 0
       },
       {
        "t": "No, gracias.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "de": "Nein, danke.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/es/chat-b039f687d0.mp3",
        "next": "r12",
        "k": 1
       }
      ]
     },
     "r7": {
      "p": {
       "t": "Aquí tiene su phở con ternera no picante y su té frío. ¡Buen provecho!",
       "tr": {
        "vi": "Phở bò không cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf, und Ihr Eistee. Guten Appetit!",
        "en": "Here is your beef phở, not spicy, and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-fea82affa3.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Esto no es lo que pedí.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/es/chat-366526c744.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r8": {
      "p": {
       "t": "Aquí tiene su phở con ternera no picante. ¡Buen provecho!",
       "tr": {
        "vi": "Phở bò không cay của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf. Guten Appetit!",
        "en": "Here is your beef phở, not spicy. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-6d59d8112e.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Esto no es lo que pedí.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/es/chat-366526c744.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r9": {
      "p": {
       "t": "Aquí tiene su phở con ternera picante y su té frío. ¡Buen provecho!",
       "tr": {
        "vi": "Phở bò cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Eistee. Guten Appetit!",
        "en": "Here is your spicy beef phở and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-664b2bc57d.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "¡Este plato está demasiado picante!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/es/chat-a83a9fe636.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r10": {
      "p": {
       "t": "Aquí tiene su phở con ternera picante y su agua. ¡Buen provecho!",
       "tr": {
        "vi": "Phở bò cay và nước lọc của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับน้ำเปล่าของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Wasser. Guten Appetit!",
        "en": "Here is your spicy beef phở and your water. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-09c9f17ada.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "¡Este plato está demasiado picante!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "de": "Dieses Essen ist zu scharf!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/es/chat-a83a9fe636.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r11": {
      "p": {
       "t": "Aquí tiene sus fideos salteados y su té frío. ¡Buen provecho!",
       "tr": {
        "vi": "Mì xào và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่กับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier sind Ihre gebratenen Nudeln und Ihr Eistee. Guten Appetit!",
        "en": "Here are your fried noodles and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-193e3de817.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Esto no es lo que pedí.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/es/chat-366526c744.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r12": {
      "p": {
       "t": "Aquí tiene sus fideos salteados. ¡Buen provecho!",
       "tr": {
        "vi": "Mì xào của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่ของคุณค่ะ ทานให้อร่อยนะคะ",
        "de": "Hier sind Ihre gebratenen Nudeln. Guten Appetit!",
        "en": "Here are your fried noodles. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/es/chat-92b78d4238.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Esto no es lo que pedí.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "de": "Das ist nicht das Essen, das ich bestellt habe.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/es/chat-366526c744.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r14": {
      "p": {
       "t": "¡Perdone! Le traigo el plato correcto enseguida.",
       "tr": {
        "vi": "Xin lỗi anh! Tôi sẽ mang món đúng đến ngay.",
        "th": "ขอโทษค่ะ จะนำอาหารที่ถูกต้องมาให้ทันทีค่ะ",
        "de": "Entschuldigung! Ich bringe Ihnen sofort das richtige Essen.",
        "en": "Sorry! I'll bring you the right dish right away."
       },
       "aud": "audio/dlg/chat/es/chat-2a253ace16.mp3"
      },
      "c": [
       {
        "t": "Gracias, ahora está bien.",
        "tr": {
         "vi": "Cảm ơn, bây giờ đúng rồi.",
         "th": "ขอบคุณครับ ตอนนี้ถูกต้องแล้วครับ",
         "de": "Danke, jetzt stimmt es.",
         "en": "Thank you, now it's right."
        },
        "aud": "audio/dlg/chat/es/chat-e91e068d7b.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Ya no quiero comer.",
        "tr": {
         "vi": "Tôi không muốn ăn nữa.",
         "th": "ผมไม่อยากทานแล้วครับ",
         "de": "Ich möchte nichts mehr essen.",
         "en": "I don't want to eat anymore."
        },
        "aud": "audio/dlg/chat/es/chat-c7c802638b.mp3",
        "next": "e_falsches_essen",
        "k": 1
       }
      ]
     },
     "r15": {
      "p": {
       "t": "¡Perdone! ¿Quiere cambiarlo por un plato no picante?",
       "tr": {
        "vi": "Xin lỗi anh! Anh có muốn đổi món không cay không ạ?",
        "th": "ขอโทษค่ะ เปลี่ยนเป็นแบบไม่เผ็ดไหมคะ",
        "de": "Entschuldigung! Möchten Sie zu einem Essen ohne Schärfe wechseln?",
        "en": "Sorry! Would you like to change to a dish that isn't spicy?"
       },
       "aud": "audio/dlg/chat/es/chat-e94a069589.mp3"
      },
      "c": [
       {
        "t": "Sí, deme un plato no picante.",
        "tr": {
         "vi": "Vâng, cho tôi món không cay.",
         "th": "ครับ ขอแบบไม่เผ็ดครับ",
         "de": "Ja, geben Sie mir ein Essen ohne Schärfe.",
         "en": "Yes, give me a dish that isn't spicy."
        },
        "aud": "audio/dlg/chat/es/chat-2829880f90.mp3",
        "next": "r19",
        "k": 0
       },
       {
        "t": "No pasa nada, puedo comer picante.",
        "tr": {
         "vi": "Không sao, tôi ăn được cay.",
         "th": "ไม่เป็นไรครับ ผมทานเผ็ดได้ครับ",
         "de": "Kein Problem, ich kann scharf essen.",
         "en": "No problem, I can eat spicy food."
        },
        "aud": "audio/dlg/chat/es/chat-5a8af67056.mp3",
        "next": "r20",
        "k": 1
       }
      ]
     },
     "r19": {
      "p": {
       "t": "Sí, aquí tiene el plato no picante. ¿Quiere la cuenta?",
       "tr": {
        "vi": "Vâng, món không cay của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "ได้ค่ะ นี่แบบไม่เผ็ดค่ะ รับบิลไหมคะ",
        "de": "Ja, hier ist Ihr Essen ohne Schärfe. Möchten Sie die Rechnung?",
        "en": "Yes, here is your dish that isn't spicy. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/es/chat-551e1a95b9.mp3"
      },
      "c": [
       {
        "t": "Sí, deme la cuenta.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-2db9abd018.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Deme un vaso de agua.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "de": "Geben Sie mir ein Glas Wasser.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/es/chat-633dc2b11c.mp3",
        "next": "r21",
        "k": 1
       }
      ]
     },
     "r21": {
      "p": {
       "t": "Aquí tiene su agua. ¿Quiere la cuenta?",
       "tr": {
        "vi": "Nước lọc của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "นี่น้ำเปล่าค่ะ รับบิลไหมคะ",
        "de": "Hier ist Ihr Wasser. Möchten Sie die Rechnung?",
        "en": "Here is your water. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/es/chat-44cf3c68bb.mp3"
      },
      "c": [
       {
        "t": "Sí, deme la cuenta.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "de": "Ja, geben Sie mir die Rechnung.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-2db9abd018.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Gracias, más tarde.",
        "tr": {
         "vi": "Cảm ơn, lát nữa.",
         "th": "ขอบคุณครับ ทีหลังครับ",
         "de": "Danke, später.",
         "en": "Thank you, later."
        },
        "aud": "audio/dlg/chat/es/chat-c2b919a7cb.mp3",
        "next": "r23",
        "k": 1
       }
      ]
     },
     "r20": {
      "p": {
       "t": "Sí, ¡buen provecho! Llámeme cuando necesite la cuenta.",
       "tr": {
        "vi": "Vâng, chúc anh ngon miệng! Anh gọi tôi khi cần tính tiền nhé.",
        "th": "ได้ค่ะ ทานให้อร่อยนะคะ เรียกได้เลยนะคะเมื่อต้องการบิล",
        "de": "Ja, guten Appetit! Rufen Sie mich, wenn Sie die Rechnung brauchen.",
        "en": "Yes, enjoy your meal! Call me when you need the bill."
       },
       "aud": "audio/dlg/chat/es/chat-f211308fe8.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Deme otro vaso de té frío.",
        "tr": {
         "vi": "Cho tôi thêm một cốc trà đá.",
         "th": "ขอชาเย็นเพิ่มหนึ่งแก้วครับ",
         "de": "Geben Sie mir noch ein Glas Eistee.",
         "en": "Give me another glass of iced tea."
        },
        "aud": "audio/dlg/chat/es/chat-1bcde1283d.mp3",
        "next": "r22",
        "k": 1
       }
      ]
     },
     "r22": {
      "p": {
       "t": "Aquí tiene su té frío.",
       "tr": {
        "vi": "Trà đá của anh đây ạ.",
        "th": "นี่ชาเย็นค่ะ",
        "de": "Hier ist Ihr Eistee.",
        "en": "Here is your iced tea."
       },
       "aud": "audio/dlg/chat/es/chat-8ce635511e.mp3"
      },
      "c": [
       {
        "t": "¡Gracias! Deme la cuenta.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "de": "Danke! Geben Sie mir die Rechnung.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-facf06f33a.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "La comida está muy rica.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/es/chat-392569cc0b.mp3",
        "next": "r24",
        "k": 1
       }
      ]
     },
     "r23": {
      "p": {
       "t": "Sí, llámeme cuando quiera.",
       "tr": {
        "vi": "Vâng, anh cứ gọi tôi nhé.",
        "th": "ได้ค่ะ เรียกได้เลยนะคะ",
        "de": "Ja, rufen Sie mich einfach.",
        "en": "Yes, just call me."
       },
       "aud": "audio/dlg/chat/es/chat-8980d5d949.mp3"
      },
      "c": [
       {
        "t": "Deme la cuenta.",
        "tr": {
         "vi": "Cho tôi tính tiền.",
         "th": "ขอเก็บเงินด้วยครับ",
         "de": "Geben Sie mir die Rechnung.",
         "en": "Give me the bill."
        },
        "aud": "audio/dlg/chat/es/chat-ba66d3de2e.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Deme otro vaso de agua.",
        "tr": {
         "vi": "Cho tôi thêm một cốc nước lọc.",
         "th": "ขอน้ำเปล่าเพิ่มหนึ่งแก้วครับ",
         "de": "Geben Sie mir noch ein Glas Wasser.",
         "en": "Give me another glass of water."
        },
        "aud": "audio/dlg/chat/es/chat-c5cef80778.mp3",
        "next": "r25",
        "k": 1
       }
      ]
     },
     "r25": {
      "p": {
       "t": "Aquí tiene otro vaso de agua. Son ocho euros.",
       "tr": {
        "vi": "Nước lọc nữa của anh đây ạ. Hết tám euro.",
        "th": "นี่น้ำเปล่าอีกแก้วค่ะ ทั้งหมดแปดยูโรค่ะ",
        "de": "Hier ist noch ein Glas Wasser. Das macht acht Euro.",
        "en": "Here is another glass of water. That's eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-23decd8994.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r24": {
      "p": {
       "t": "¡Gracias! Son ocho euros.",
       "tr": {
        "vi": "Cảm ơn anh! Hết tám euro.",
        "th": "ขอบคุณค่ะ ทั้งหมดแปดยูโรค่ะ",
        "de": "Danke! Das macht acht Euro.",
        "en": "Thank you! That's eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-f544ce3c07.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r13": {
      "p": {
       "t": "Son ocho euros.",
       "tr": {
        "vi": "Của anh hết tám euro ạ.",
        "th": "ทั้งหมดแปดยูโรค่ะ",
        "de": "Das macht acht Euro.",
        "en": "That's eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-8ad190ab09.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r16": {
      "p": {
       "t": "¡Gracias! ¡Hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh! Hẹn gặp lại anh!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke! Bis zum nächsten Mal!",
        "en": "Thank you! See you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-1169734e97.mp3"
      },
      "c": [
       {
        "t": "¡Adiós!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "de": "Auf Wiedersehen!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-0312d7cc4e.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "La comida está muy rica.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "de": "Das Essen ist sehr lecker.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/es/chat-392569cc0b.mp3",
        "next": "e_lob",
        "k": 1
       }
      ]
     },
     "r17": {
      "p": {
       "t": "Sí, pasa la tarjeta aquí.",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây.",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ",
        "de": "Ja, Sie ziehen die Karte hier durch.",
        "en": "Yes, you swipe your card here."
       },
       "aud": "audio/dlg/chat/es/chat-20919ce0ae.mp3"
      },
      "c": [
       {
        "t": "Gracias, ¡adiós!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-3c6a7a9f92.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Mi tarjeta no funciona.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "de": "Meine Karte funktioniert nicht.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/es/chat-4b356d905c.mp3",
        "next": "r18",
        "k": 1
       }
      ]
     },
     "r18": {
      "p": {
       "t": "Entonces pague en efectivo.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "de": "Dann zahlen Sie bar.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/es/chat-46e0b5d6c2.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "No tengo efectivo.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "de": "Ich habe kein Bargeld.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/es/chat-f742b2a2a3.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "¡Adiós, hasta la próxima!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-e38ae9ce72.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Comiste y pagaste en efectivo",
       "tr": {
        "vi": "Ăn xong và trả tiền mặt",
        "th": "ทานเสร็จและจ่ายเงินสด",
        "de": "Gegessen und bar bezahlt",
        "en": "Ate and paid in cash"
       }
      }
     },
     "e_lob": {
      "p": {
       "t": "¡Muchas gracias! ¡Hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh nhiều! Hẹn gặp lại anh!",
        "th": "ขอบคุณมากค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Vielen Dank! Bis zum nächsten Mal!",
        "en": "Thank you very much! See you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-05e6b35c44.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Elogiaste la comida",
       "tr": {
        "vi": "Khen món ăn",
        "th": "ชมอาหาร",
        "de": "Das Essen gelobt",
        "en": "Praised the food"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Pago realizado. ¡Gracias!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "de": "Die Zahlung hat geklappt. Danke!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/es/chat-bc239adf95.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Pagaste con tarjeta",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "de": "Mit Karte bezahlt",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Sí, ¡gracias! ¡Adiós!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "de": "Ja, danke! Auf Wiedersehen!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-30a4aaf5ea.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "La tarjeta no funcionó, pagaste en efectivo",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "de": "Karte ging nicht, bar bezahlt",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Entonces hágame una transferencia.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "de": "Dann überweisen Sie mir.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/es/chat-c8696fa103.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No tenía efectivo",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "de": "Kein Bargeld",
        "en": "No cash"
       }
      }
     },
     "e_falsches_essen": {
      "p": {
       "t": "Lo siento mucho. ¡Espero su comprensión!",
       "tr": {
        "vi": "Tôi rất tiếc ạ. Mong anh thông cảm!",
        "th": "เสียใจมากค่ะ หวังว่าคุณจะเข้าใจนะคะ",
        "de": "Das tut mir sehr leid. Ich hoffe, Sie haben Verständnis!",
        "en": "I'm very sorry. I hope you understand!"
       },
       "aud": "audio/dlg/chat/es/chat-057e1dea17.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Te fuiste por el plato equivocado",
       "tr": {
        "vi": "Bỏ đi vì món ăn bị sai",
        "th": "ออกจากร้านเพราะได้อาหารผิด",
        "de": "Wegen des falschen Essens gegangen",
        "en": "Left because of the wrong dish"
       }
      }
     }
    },
    "de": {
     "s": {
      "p": {
       "t": "Hallo! Was möchten Sie essen?",
       "tr": {
        "vi": "Chào anh! Anh muốn ăn gì ạ?",
        "th": "สวัสดีค่ะ อยากทานอะไรคะ",
        "es": "¡Hola! ¿Qué quiere comer?",
        "en": "Hello! What would you like to eat?"
       },
       "aud": "audio/dlg/chat/de/chat-bb09b42b25.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir eine Schale Rinder-Phở.",
        "tr": {
         "vi": "Cho tôi một bát phở bò.",
         "th": "ขอเฝอเนื้อหนึ่งชามครับ",
         "es": "Deme un tazón de phở con ternera.",
         "en": "Give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/de/chat-b53509b9ab.mp3",
        "next": "r2",
        "k": 0
       },
       {
        "t": "Geben Sie mir einen Teller gebratenen Reis.",
        "tr": {
         "vi": "Cho tôi một đĩa cơm rang.",
         "th": "ขอข้าวผัดหนึ่งจานครับ",
         "es": "Deme un plato de arroz frito.",
         "en": "Give me a plate of fried rice."
        },
        "aud": "audio/dlg/chat/de/chat-9df2a11f22.mp3",
        "next": "r3",
        "k": 1
       }
      ]
     },
     "r2": {
      "p": {
       "t": "Möchten Sie die Phở scharf essen?",
       "tr": {
        "vi": "Anh có muốn ăn phở cay không ạ?",
        "th": "ทานเฝอเผ็ดไหมคะ",
        "es": "¿Quiere comer el phở picante?",
        "en": "Would you like to eat the phở spicy?"
       },
       "aud": "audio/dlg/chat/de/chat-6a557fbc80.mp3"
      },
      "c": [
       {
        "t": "Nein, nicht scharf.",
        "tr": {
         "vi": "Không, không cay.",
         "th": "ไม่เผ็ดครับ",
         "es": "No, no picante.",
         "en": "No, not spicy."
        },
        "aud": "audio/dlg/chat/de/chat-96034c03be.mp3",
        "next": "r4",
        "k": 0
       },
       {
        "t": "Ja, scharf.",
        "tr": {
         "vi": "Có, cay.",
         "th": "เผ็ดครับ",
         "es": "Sí, picante.",
         "en": "Yes, spicy."
        },
        "aud": "audio/dlg/chat/de/chat-f9fa687f4e.mp3",
        "next": "r5",
        "k": 1
       }
      ]
     },
     "r3": {
      "p": {
       "t": "Heute ist der gebratene Reis aus. Nehmen Sie gebratene Nudeln?",
       "tr": {
        "vi": "Hôm nay hết cơm rang rồi ạ. Anh dùng mì xào nhé?",
        "th": "วันนี้ข้าวผัดหมดแล้วค่ะ รับผัดหมี่ไหมคะ",
        "es": "Hoy se acabó el arroz frito. ¿Toma fideos salteados?",
        "en": "Today the fried rice is finished. Do you take fried noodles?"
       },
       "aud": "audio/dlg/chat/de/chat-5230884f67.mp3"
      },
      "c": [
       {
        "t": "Ja, geben Sie mir gebratene Nudeln.",
        "tr": {
         "vi": "Vâng, cho tôi mì xào.",
         "th": "ครับ ขอผัดหมี่ครับ",
         "es": "Sí, deme fideos salteados.",
         "en": "Yes, give me fried noodles."
        },
        "aud": "audio/dlg/chat/de/chat-9484e468e7.mp3",
        "next": "r6",
        "k": 0
       },
       {
        "t": "Nein, dann geben Sie mir eine Schale Rinder-Phở.",
        "tr": {
         "vi": "Không, vậy cho tôi một bát phở bò.",
         "th": "ไม่ครับ ถ้าอย่างนั้นขอเฝอเนื้อหนึ่งชามครับ",
         "es": "No, entonces deme un tazón de phở con ternera.",
         "en": "No, then give me a bowl of beef phở."
        },
        "aud": "audio/dlg/chat/de/chat-09e6bdd92d.mp3",
        "next": "r2",
        "k": 1
       }
      ]
     },
     "r4": {
      "p": {
       "t": "Ja, nicht scharf. Trinken Sie etwas?",
       "tr": {
        "vi": "Vâng, không cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ไม่เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, no picante. ¿Bebe algo?",
        "en": "Yes, not spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/de/chat-c730600c55.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir ein Glas Eistee.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/de/chat-bbaec42255.mp3",
        "next": "r7",
        "k": 0
       },
       {
        "t": "Nein, danke.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/de/chat-cca19b8f03.mp3",
        "next": "r8",
        "k": 1
       }
      ]
     },
     "r5": {
      "p": {
       "t": "Ja, scharf. Trinken Sie etwas?",
       "tr": {
        "vi": "Vâng, cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, picante. ¿Bebe algo?",
        "en": "Yes, spicy. Do you drink something?"
       },
       "aud": "audio/dlg/chat/de/chat-fd760c4db3.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir ein Glas Eistee.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/de/chat-bbaec42255.mp3",
        "next": "r9",
        "k": 0
       },
       {
        "t": "Geben Sie mir ein Glas Wasser.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/de/chat-e1da6cb8bc.mp3",
        "next": "r10",
        "k": 1
       }
      ]
     },
     "r6": {
      "p": {
       "t": "Ja, gebratene Nudeln. Trinken Sie etwas?",
       "tr": {
        "vi": "Vâng, mì xào. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ผัดหมี่นะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, fideos salteados. ¿Bebe algo?",
        "en": "Yes, fried noodles. Do you drink something?"
       },
       "aud": "audio/dlg/chat/de/chat-ce3bc4c42a.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir ein Glas Eistee.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "en": "Give me a glass of iced tea."
        },
        "aud": "audio/dlg/chat/de/chat-bbaec42255.mp3",
        "next": "r11",
        "k": 0
       },
       {
        "t": "Nein, danke.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "en": "No, thank you."
        },
        "aud": "audio/dlg/chat/de/chat-cca19b8f03.mp3",
        "next": "r12",
        "k": 1
       }
      ]
     },
     "r7": {
      "p": {
       "t": "Hier ist Ihre Rinder-Phở, nicht scharf, und Ihr Eistee. Guten Appetit!",
       "tr": {
        "vi": "Phở bò không cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante y su té frío. ¡Buen provecho!",
        "en": "Here is your beef phở, not spicy, and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-6bef3471e2.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Das ist nicht das Essen, das ich bestellt habe.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/de/chat-d07b6748c9.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r8": {
      "p": {
       "t": "Hier ist Ihre Rinder-Phở, nicht scharf. Guten Appetit!",
       "tr": {
        "vi": "Phở bò không cay của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante. ¡Buen provecho!",
        "en": "Here is your beef phở, not spicy. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-6625613e33.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Das ist nicht das Essen, das ich bestellt habe.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/de/chat-d07b6748c9.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r9": {
      "p": {
       "t": "Hier ist Ihre scharfe Rinder-Phở und Ihr Eistee. Guten Appetit!",
       "tr": {
        "vi": "Phở bò cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su té frío. ¡Buen provecho!",
        "en": "Here is your spicy beef phở and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-2b02687edc.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Dieses Essen ist zu scharf!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/de/chat-4c4125597e.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r10": {
      "p": {
       "t": "Hier ist Ihre scharfe Rinder-Phở und Ihr Wasser. Guten Appetit!",
       "tr": {
        "vi": "Phở bò cay và nước lọc của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับน้ำเปล่าของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su agua. ¡Buen provecho!",
        "en": "Here is your spicy beef phở and your water. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-4e9d6d2cb3.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Dieses Essen ist zu scharf!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "en": "This dish is too spicy!"
        },
        "aud": "audio/dlg/chat/de/chat-4c4125597e.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r11": {
      "p": {
       "t": "Hier sind Ihre gebratenen Nudeln und Ihr Eistee. Guten Appetit!",
       "tr": {
        "vi": "Mì xào và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่กับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados y su té frío. ¡Buen provecho!",
        "en": "Here are your fried noodles and your iced tea. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-274bcc0ed4.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Das ist nicht das Essen, das ich bestellt habe.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/de/chat-d07b6748c9.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r12": {
      "p": {
       "t": "Hier sind Ihre gebratenen Nudeln. Guten Appetit!",
       "tr": {
        "vi": "Mì xào của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่ของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados. ¡Buen provecho!",
        "en": "Here are your fried noodles. Enjoy your meal!"
       },
       "aud": "audio/dlg/chat/de/chat-ded3946675.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Das ist nicht das Essen, das ich bestellt habe.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "en": "This is not the food I ordered."
        },
        "aud": "audio/dlg/chat/de/chat-d07b6748c9.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r14": {
      "p": {
       "t": "Entschuldigung! Ich bringe Ihnen sofort das richtige Essen.",
       "tr": {
        "vi": "Xin lỗi anh! Tôi sẽ mang món đúng đến ngay.",
        "th": "ขอโทษค่ะ จะนำอาหารที่ถูกต้องมาให้ทันทีค่ะ",
        "es": "¡Perdone! Le traigo el plato correcto enseguida.",
        "en": "Sorry! I'll bring you the right dish right away."
       },
       "aud": "audio/dlg/chat/de/chat-f83e852adf.mp3"
      },
      "c": [
       {
        "t": "Danke, jetzt stimmt es.",
        "tr": {
         "vi": "Cảm ơn, bây giờ đúng rồi.",
         "th": "ขอบคุณครับ ตอนนี้ถูกต้องแล้วครับ",
         "es": "Gracias, ahora está bien.",
         "en": "Thank you, now it's right."
        },
        "aud": "audio/dlg/chat/de/chat-da17a30566.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Ich möchte nichts mehr essen.",
        "tr": {
         "vi": "Tôi không muốn ăn nữa.",
         "th": "ผมไม่อยากทานแล้วครับ",
         "es": "Ya no quiero comer.",
         "en": "I don't want to eat anymore."
        },
        "aud": "audio/dlg/chat/de/chat-59fd45b287.mp3",
        "next": "e_falsches_essen",
        "k": 1
       }
      ]
     },
     "r15": {
      "p": {
       "t": "Entschuldigung! Möchten Sie zu einem Essen ohne Schärfe wechseln?",
       "tr": {
        "vi": "Xin lỗi anh! Anh có muốn đổi món không cay không ạ?",
        "th": "ขอโทษค่ะ เปลี่ยนเป็นแบบไม่เผ็ดไหมคะ",
        "es": "¡Perdone! ¿Quiere cambiarlo por un plato no picante?",
        "en": "Sorry! Would you like to change to a dish that isn't spicy?"
       },
       "aud": "audio/dlg/chat/de/chat-db76ca6b8e.mp3"
      },
      "c": [
       {
        "t": "Ja, geben Sie mir ein Essen ohne Schärfe.",
        "tr": {
         "vi": "Vâng, cho tôi món không cay.",
         "th": "ครับ ขอแบบไม่เผ็ดครับ",
         "es": "Sí, deme un plato no picante.",
         "en": "Yes, give me a dish that isn't spicy."
        },
        "aud": "audio/dlg/chat/de/chat-cb5e41c56d.mp3",
        "next": "r19",
        "k": 0
       },
       {
        "t": "Kein Problem, ich kann scharf essen.",
        "tr": {
         "vi": "Không sao, tôi ăn được cay.",
         "th": "ไม่เป็นไรครับ ผมทานเผ็ดได้ครับ",
         "es": "No pasa nada, puedo comer picante.",
         "en": "No problem, I can eat spicy food."
        },
        "aud": "audio/dlg/chat/de/chat-44816dfd8e.mp3",
        "next": "r20",
        "k": 1
       }
      ]
     },
     "r19": {
      "p": {
       "t": "Ja, hier ist Ihr Essen ohne Schärfe. Möchten Sie die Rechnung?",
       "tr": {
        "vi": "Vâng, món không cay của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "ได้ค่ะ นี่แบบไม่เผ็ดค่ะ รับบิลไหมคะ",
        "es": "Sí, aquí tiene el plato no picante. ¿Quiere la cuenta?",
        "en": "Yes, here is your dish that isn't spicy. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/de/chat-a7086aba17.mp3"
      },
      "c": [
       {
        "t": "Ja, geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-86f44211dd.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Geben Sie mir ein Glas Wasser.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "en": "Give me a glass of water."
        },
        "aud": "audio/dlg/chat/de/chat-e1da6cb8bc.mp3",
        "next": "r21",
        "k": 1
       }
      ]
     },
     "r21": {
      "p": {
       "t": "Hier ist Ihr Wasser. Möchten Sie die Rechnung?",
       "tr": {
        "vi": "Nước lọc của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "นี่น้ำเปล่าค่ะ รับบิลไหมคะ",
        "es": "Aquí tiene su agua. ¿Quiere la cuenta?",
        "en": "Here is your water. Would you like the bill?"
       },
       "aud": "audio/dlg/chat/de/chat-a9ca0e9d35.mp3"
      },
      "c": [
       {
        "t": "Ja, geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "en": "Yes, give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-86f44211dd.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Danke, später.",
        "tr": {
         "vi": "Cảm ơn, lát nữa.",
         "th": "ขอบคุณครับ ทีหลังครับ",
         "es": "Gracias, más tarde.",
         "en": "Thank you, later."
        },
        "aud": "audio/dlg/chat/de/chat-d3e76d201d.mp3",
        "next": "r23",
        "k": 1
       }
      ]
     },
     "r20": {
      "p": {
       "t": "Ja, guten Appetit! Rufen Sie mich, wenn Sie die Rechnung brauchen.",
       "tr": {
        "vi": "Vâng, chúc anh ngon miệng! Anh gọi tôi khi cần tính tiền nhé.",
        "th": "ได้ค่ะ ทานให้อร่อยนะคะ เรียกได้เลยนะคะเมื่อต้องการบิล",
        "es": "Sí, ¡buen provecho! Llámeme cuando necesite la cuenta.",
        "en": "Yes, enjoy your meal! Call me when you need the bill."
       },
       "aud": "audio/dlg/chat/de/chat-793c28c0b7.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Geben Sie mir noch ein Glas Eistee.",
        "tr": {
         "vi": "Cho tôi thêm một cốc trà đá.",
         "th": "ขอชาเย็นเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de té frío.",
         "en": "Give me another glass of iced tea."
        },
        "aud": "audio/dlg/chat/de/chat-b6d718b6ac.mp3",
        "next": "r22",
        "k": 1
       }
      ]
     },
     "r22": {
      "p": {
       "t": "Hier ist Ihr Eistee.",
       "tr": {
        "vi": "Trà đá của anh đây ạ.",
        "th": "นี่ชาเย็นค่ะ",
        "es": "Aquí tiene su té frío.",
        "en": "Here is your iced tea."
       },
       "aud": "audio/dlg/chat/de/chat-66c58c4d6f.mp3"
      },
      "c": [
       {
        "t": "Danke! Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "en": "Thank you! Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-8bf4431cfe.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Das Essen ist sehr lecker.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/de/chat-665a11ab73.mp3",
        "next": "r24",
        "k": 1
       }
      ]
     },
     "r23": {
      "p": {
       "t": "Ja, rufen Sie mich einfach.",
       "tr": {
        "vi": "Vâng, anh cứ gọi tôi nhé.",
        "th": "ได้ค่ะ เรียกได้เลยนะคะ",
        "es": "Sí, llámeme cuando quiera.",
        "en": "Yes, just call me."
       },
       "aud": "audio/dlg/chat/de/chat-7f99ab45e1.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir die Rechnung.",
        "tr": {
         "vi": "Cho tôi tính tiền.",
         "th": "ขอเก็บเงินด้วยครับ",
         "es": "Deme la cuenta.",
         "en": "Give me the bill."
        },
        "aud": "audio/dlg/chat/de/chat-04c209423e.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Geben Sie mir noch ein Glas Wasser.",
        "tr": {
         "vi": "Cho tôi thêm một cốc nước lọc.",
         "th": "ขอน้ำเปล่าเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de agua.",
         "en": "Give me another glass of water."
        },
        "aud": "audio/dlg/chat/de/chat-5d6a67871e.mp3",
        "next": "r25",
        "k": 1
       }
      ]
     },
     "r25": {
      "p": {
       "t": "Hier ist noch ein Glas Wasser. Das macht acht Euro.",
       "tr": {
        "vi": "Nước lọc nữa của anh đây ạ. Hết tám euro.",
        "th": "นี่น้ำเปล่าอีกแก้วค่ะ ทั้งหมดแปดยูโรค่ะ",
        "es": "Aquí tiene otro vaso de agua. Son ocho euros.",
        "en": "Here is another glass of water. That's eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-d35a3127db.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r24": {
      "p": {
       "t": "Danke! Das macht acht Euro.",
       "tr": {
        "vi": "Cảm ơn anh! Hết tám euro.",
        "th": "ขอบคุณค่ะ ทั้งหมดแปดยูโรค่ะ",
        "es": "¡Gracias! Son ocho euros.",
        "en": "Thank you! That's eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-b0ec0dc45a.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r13": {
      "p": {
       "t": "Das macht acht Euro.",
       "tr": {
        "vi": "Của anh hết tám euro ạ.",
        "th": "ทั้งหมดแปดยูโรค่ะ",
        "es": "Son ocho euros.",
        "en": "That's eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-c67b3f8923.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r16": {
      "p": {
       "t": "Danke! Bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh! Hẹn gặp lại anh!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias! ¡Hasta la próxima!",
        "en": "Thank you! See you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-717b0cbc86.mp3"
      },
      "c": [
       {
        "t": "Auf Wiedersehen!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "en": "Goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-bebce1ec10.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Das Essen ist sehr lecker.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "en": "The food is very delicious."
        },
        "aud": "audio/dlg/chat/de/chat-665a11ab73.mp3",
        "next": "e_lob",
        "k": 1
       }
      ]
     },
     "r17": {
      "p": {
       "t": "Ja, Sie ziehen die Karte hier durch.",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây.",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ",
        "es": "Sí, pasa la tarjeta aquí.",
        "en": "Yes, you swipe your card here."
       },
       "aud": "audio/dlg/chat/de/chat-196b13ec99.mp3"
      },
      "c": [
       {
        "t": "Danke, auf Wiedersehen!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-4a43748c4a.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "Meine Karte funktioniert nicht.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "en": "My card doesn't work."
        },
        "aud": "audio/dlg/chat/de/chat-c607c3a839.mp3",
        "next": "r18",
        "k": 1
       }
      ]
     },
     "r18": {
      "p": {
       "t": "Dann zahlen Sie bar.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "en": "Then pay in cash."
       },
       "aud": "audio/dlg/chat/de/chat-53234e33d7.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "Ich habe kein Bargeld.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "en": "I have no cash."
        },
        "aud": "audio/dlg/chat/de/chat-2078d62b12.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Auf Wiedersehen, bis zum nächsten Mal!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "en": "Goodbye, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-2b4c87f5ee.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Gegessen und bar bezahlt",
       "tr": {
        "vi": "Ăn xong và trả tiền mặt",
        "th": "ทานเสร็จและจ่ายเงินสด",
        "es": "Comiste y pagaste en efectivo",
        "en": "Ate and paid in cash"
       }
      }
     },
     "e_lob": {
      "p": {
       "t": "Vielen Dank! Bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh nhiều! Hẹn gặp lại anh!",
        "th": "ขอบคุณมากค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Muchas gracias! ¡Hasta la próxima!",
        "en": "Thank you very much! See you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-b912be44f0.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Das Essen gelobt",
       "tr": {
        "vi": "Khen món ăn",
        "th": "ชมอาหาร",
        "es": "Elogiaste la comida",
        "en": "Praised the food"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Die Zahlung hat geklappt. Danke!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "en": "Payment successful. Thank you!"
       },
       "aud": "audio/dlg/chat/de/chat-fee082c977.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Mit Karte bezahlt",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "en": "Paid by card"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Ja, danke! Auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "en": "Yes, thank you! Goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-49e731630d.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Karte ging nicht, bar bezahlt",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "en": "Card didn't work, paid in cash"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Dann überweisen Sie mir.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "en": "Then transfer to me."
       },
       "aud": "audio/dlg/chat/de/chat-cdf728ab70.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Kein Bargeld",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "en": "No cash"
       }
      }
     },
     "e_falsches_essen": {
      "p": {
       "t": "Das tut mir sehr leid. Ich hoffe, Sie haben Verständnis!",
       "tr": {
        "vi": "Tôi rất tiếc ạ. Mong anh thông cảm!",
        "th": "เสียใจมากค่ะ หวังว่าคุณจะเข้าใจนะคะ",
        "es": "Lo siento mucho. ¡Espero su comprensión!",
        "en": "I'm very sorry. I hope you understand!"
       },
       "aud": "audio/dlg/chat/de/chat-ecab74f8d6.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Wegen des falschen Essens gegangen",
       "tr": {
        "vi": "Bỏ đi vì món ăn bị sai",
        "th": "ออกจากร้านเพราะได้อาหารผิด",
        "es": "Te fuiste por el plato equivocado",
        "en": "Left because of the wrong dish"
       }
      }
     }
    },
    "en": {
     "s": {
      "p": {
       "t": "Hello! What would you like to eat?",
       "tr": {
        "vi": "Chào anh! Anh muốn ăn gì ạ?",
        "th": "สวัสดีค่ะ อยากทานอะไรคะ",
        "es": "¡Hola! ¿Qué quiere comer?",
        "de": "Hallo! Was möchten Sie essen?"
       },
       "aud": "audio/dlg/chat/en/chat-e1cb2f9711.mp3"
      },
      "c": [
       {
        "t": "Give me a bowl of beef phở.",
        "tr": {
         "vi": "Cho tôi một bát phở bò.",
         "th": "ขอเฝอเนื้อหนึ่งชามครับ",
         "es": "Deme un tazón de phở con ternera.",
         "de": "Geben Sie mir eine Schale Rinder-Phở."
        },
        "aud": "audio/dlg/chat/en/chat-0ad5a6f2e8.mp3",
        "next": "r2",
        "k": 0
       },
       {
        "t": "Give me a plate of fried rice.",
        "tr": {
         "vi": "Cho tôi một đĩa cơm rang.",
         "th": "ขอข้าวผัดหนึ่งจานครับ",
         "es": "Deme un plato de arroz frito.",
         "de": "Geben Sie mir einen Teller gebratenen Reis."
        },
        "aud": "audio/dlg/chat/en/chat-134692978e.mp3",
        "next": "r3",
        "k": 1
       }
      ]
     },
     "r2": {
      "p": {
       "t": "Would you like to eat the phở spicy?",
       "tr": {
        "vi": "Anh có muốn ăn phở cay không ạ?",
        "th": "ทานเฝอเผ็ดไหมคะ",
        "es": "¿Quiere comer el phở picante?",
        "de": "Möchten Sie die Phở scharf essen?"
       },
       "aud": "audio/dlg/chat/en/chat-dcf2ffc911.mp3"
      },
      "c": [
       {
        "t": "No, not spicy.",
        "tr": {
         "vi": "Không, không cay.",
         "th": "ไม่เผ็ดครับ",
         "es": "No, no picante.",
         "de": "Nein, nicht scharf."
        },
        "aud": "audio/dlg/chat/en/chat-befe74b637.mp3",
        "next": "r4",
        "k": 0
       },
       {
        "t": "Yes, spicy.",
        "tr": {
         "vi": "Có, cay.",
         "th": "เผ็ดครับ",
         "es": "Sí, picante.",
         "de": "Ja, scharf."
        },
        "aud": "audio/dlg/chat/en/chat-e7a45a1e4e.mp3",
        "next": "r5",
        "k": 1
       }
      ]
     },
     "r3": {
      "p": {
       "t": "Today the fried rice is finished. Do you take fried noodles?",
       "tr": {
        "vi": "Hôm nay hết cơm rang rồi ạ. Anh dùng mì xào nhé?",
        "th": "วันนี้ข้าวผัดหมดแล้วค่ะ รับผัดหมี่ไหมคะ",
        "es": "Hoy se acabó el arroz frito. ¿Toma fideos salteados?",
        "de": "Heute ist der gebratene Reis aus. Nehmen Sie gebratene Nudeln?"
       },
       "aud": "audio/dlg/chat/en/chat-8cf40b0b7c.mp3"
      },
      "c": [
       {
        "t": "Yes, give me fried noodles.",
        "tr": {
         "vi": "Vâng, cho tôi mì xào.",
         "th": "ครับ ขอผัดหมี่ครับ",
         "es": "Sí, deme fideos salteados.",
         "de": "Ja, geben Sie mir gebratene Nudeln."
        },
        "aud": "audio/dlg/chat/en/chat-1f0d15809b.mp3",
        "next": "r6",
        "k": 0
       },
       {
        "t": "No, then give me a bowl of beef phở.",
        "tr": {
         "vi": "Không, vậy cho tôi một bát phở bò.",
         "th": "ไม่ครับ ถ้าอย่างนั้นขอเฝอเนื้อหนึ่งชามครับ",
         "es": "No, entonces deme un tazón de phở con ternera.",
         "de": "Nein, dann geben Sie mir eine Schale Rinder-Phở."
        },
        "aud": "audio/dlg/chat/en/chat-470fe4d45c.mp3",
        "next": "r2",
        "k": 1
       }
      ]
     },
     "r4": {
      "p": {
       "t": "Yes, not spicy. Do you drink something?",
       "tr": {
        "vi": "Vâng, không cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ไม่เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, no picante. ¿Bebe algo?",
        "de": "Ja, nicht scharf. Trinken Sie etwas?"
       },
       "aud": "audio/dlg/chat/en/chat-861ff0c962.mp3"
      },
      "c": [
       {
        "t": "Give me a glass of iced tea.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee."
        },
        "aud": "audio/dlg/chat/en/chat-4392553ed8.mp3",
        "next": "r7",
        "k": 0
       },
       {
        "t": "No, thank you.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "de": "Nein, danke."
        },
        "aud": "audio/dlg/chat/en/chat-ea612d30a7.mp3",
        "next": "r8",
        "k": 1
       }
      ]
     },
     "r5": {
      "p": {
       "t": "Yes, spicy. Do you drink something?",
       "tr": {
        "vi": "Vâng, cay. Anh uống gì không ạ?",
        "th": "ได้ค่ะ เผ็ดนะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, picante. ¿Bebe algo?",
        "de": "Ja, scharf. Trinken Sie etwas?"
       },
       "aud": "audio/dlg/chat/en/chat-e245ed0389.mp3"
      },
      "c": [
       {
        "t": "Give me a glass of iced tea.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee."
        },
        "aud": "audio/dlg/chat/en/chat-4392553ed8.mp3",
        "next": "r9",
        "k": 0
       },
       {
        "t": "Give me a glass of water.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser."
        },
        "aud": "audio/dlg/chat/en/chat-ddcdea526a.mp3",
        "next": "r10",
        "k": 1
       }
      ]
     },
     "r6": {
      "p": {
       "t": "Yes, fried noodles. Do you drink something?",
       "tr": {
        "vi": "Vâng, mì xào. Anh uống gì không ạ?",
        "th": "ได้ค่ะ ผัดหมี่นะคะ ดื่มอะไรไหมคะ",
        "es": "Sí, fideos salteados. ¿Bebe algo?",
        "de": "Ja, gebratene Nudeln. Trinken Sie etwas?"
       },
       "aud": "audio/dlg/chat/en/chat-ea4655f4d1.mp3"
      },
      "c": [
       {
        "t": "Give me a glass of iced tea.",
        "tr": {
         "vi": "Cho tôi một cốc trà đá.",
         "th": "ขอชาเย็นหนึ่งแก้วครับ",
         "es": "Deme un vaso de té frío.",
         "de": "Geben Sie mir ein Glas Eistee."
        },
        "aud": "audio/dlg/chat/en/chat-4392553ed8.mp3",
        "next": "r11",
        "k": 0
       },
       {
        "t": "No, thank you.",
        "tr": {
         "vi": "Không, cảm ơn.",
         "th": "ไม่ครับ ขอบคุณครับ",
         "es": "No, gracias.",
         "de": "Nein, danke."
        },
        "aud": "audio/dlg/chat/en/chat-ea612d30a7.mp3",
        "next": "r12",
        "k": 1
       }
      ]
     },
     "r7": {
      "p": {
       "t": "Here is your beef phở, not spicy, and your iced tea. Enjoy your meal!",
       "tr": {
        "vi": "Phở bò không cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf, und Ihr Eistee. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-8e51167b53.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This is not the food I ordered.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe."
        },
        "aud": "audio/dlg/chat/en/chat-3a02b997ae.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r8": {
      "p": {
       "t": "Here is your beef phở, not spicy. Enjoy your meal!",
       "tr": {
        "vi": "Phở bò không cay của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อไม่เผ็ดของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera no picante. ¡Buen provecho!",
        "de": "Hier ist Ihre Rinder-Phở, nicht scharf. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-abd5a48b8a.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This is not the food I ordered.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe."
        },
        "aud": "audio/dlg/chat/en/chat-3a02b997ae.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r9": {
      "p": {
       "t": "Here is your spicy beef phở and your iced tea. Enjoy your meal!",
       "tr": {
        "vi": "Phở bò cay và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su té frío. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Eistee. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-450d4d2ab2.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This dish is too spicy!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!"
        },
        "aud": "audio/dlg/chat/en/chat-774f776247.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r10": {
      "p": {
       "t": "Here is your spicy beef phở and your water. Enjoy your meal!",
       "tr": {
        "vi": "Phở bò cay và nước lọc của anh đây ạ. Chúc anh ngon miệng!",
        "th": "เฝอเนื้อเผ็ดกับน้ำเปล่าของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene su phở con ternera picante y su agua. ¡Buen provecho!",
        "de": "Hier ist Ihre scharfe Rinder-Phở und Ihr Wasser. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-1b1e9dd3d8.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This dish is too spicy!",
        "tr": {
         "vi": "Món này cay quá!",
         "th": "อาหารนี้เผ็ดเกินไปครับ",
         "es": "¡Este plato está demasiado picante!",
         "de": "Dieses Essen ist zu scharf!"
        },
        "aud": "audio/dlg/chat/en/chat-774f776247.mp3",
        "next": "r15",
        "k": 1
       }
      ]
     },
     "r11": {
      "p": {
       "t": "Here are your fried noodles and your iced tea. Enjoy your meal!",
       "tr": {
        "vi": "Mì xào và trà đá của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่กับชาเย็นของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados y su té frío. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln und Ihr Eistee. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-22951b966c.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This is not the food I ordered.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe."
        },
        "aud": "audio/dlg/chat/en/chat-3a02b997ae.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r12": {
      "p": {
       "t": "Here are your fried noodles. Enjoy your meal!",
       "tr": {
        "vi": "Mì xào của anh đây ạ. Chúc anh ngon miệng!",
        "th": "ผัดหมี่ของคุณค่ะ ทานให้อร่อยนะคะ",
        "es": "Aquí tiene sus fideos salteados. ¡Buen provecho!",
        "de": "Hier sind Ihre gebratenen Nudeln. Guten Appetit!"
       },
       "aud": "audio/dlg/chat/en/chat-9eb94b6a23.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "This is not the food I ordered.",
        "tr": {
         "vi": "Đây không phải món tôi gọi.",
         "th": "นี่ไม่ใช่อาหารที่ผมสั่งครับ",
         "es": "Esto no es lo que pedí.",
         "de": "Das ist nicht das Essen, das ich bestellt habe."
        },
        "aud": "audio/dlg/chat/en/chat-3a02b997ae.mp3",
        "next": "r14",
        "k": 1
       }
      ]
     },
     "r14": {
      "p": {
       "t": "Sorry! I'll bring you the right dish right away.",
       "tr": {
        "vi": "Xin lỗi anh! Tôi sẽ mang món đúng đến ngay.",
        "th": "ขอโทษค่ะ จะนำอาหารที่ถูกต้องมาให้ทันทีค่ะ",
        "es": "¡Perdone! Le traigo el plato correcto enseguida.",
        "de": "Entschuldigung! Ich bringe Ihnen sofort das richtige Essen."
       },
       "aud": "audio/dlg/chat/en/chat-391fea3844.mp3"
      },
      "c": [
       {
        "t": "Thank you, now it's right.",
        "tr": {
         "vi": "Cảm ơn, bây giờ đúng rồi.",
         "th": "ขอบคุณครับ ตอนนี้ถูกต้องแล้วครับ",
         "es": "Gracias, ahora está bien.",
         "de": "Danke, jetzt stimmt es."
        },
        "aud": "audio/dlg/chat/en/chat-a8c7a11a35.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "I don't want to eat anymore.",
        "tr": {
         "vi": "Tôi không muốn ăn nữa.",
         "th": "ผมไม่อยากทานแล้วครับ",
         "es": "Ya no quiero comer.",
         "de": "Ich möchte nichts mehr essen."
        },
        "aud": "audio/dlg/chat/en/chat-ba8d4e82b8.mp3",
        "next": "e_falsches_essen",
        "k": 1
       }
      ]
     },
     "r15": {
      "p": {
       "t": "Sorry! Would you like to change to a dish that isn't spicy?",
       "tr": {
        "vi": "Xin lỗi anh! Anh có muốn đổi món không cay không ạ?",
        "th": "ขอโทษค่ะ เปลี่ยนเป็นแบบไม่เผ็ดไหมคะ",
        "es": "¡Perdone! ¿Quiere cambiarlo por un plato no picante?",
        "de": "Entschuldigung! Möchten Sie zu einem Essen ohne Schärfe wechseln?"
       },
       "aud": "audio/dlg/chat/en/chat-122bdd9a7b.mp3"
      },
      "c": [
       {
        "t": "Yes, give me a dish that isn't spicy.",
        "tr": {
         "vi": "Vâng, cho tôi món không cay.",
         "th": "ครับ ขอแบบไม่เผ็ดครับ",
         "es": "Sí, deme un plato no picante.",
         "de": "Ja, geben Sie mir ein Essen ohne Schärfe."
        },
        "aud": "audio/dlg/chat/en/chat-f0bed9ec82.mp3",
        "next": "r19",
        "k": 0
       },
       {
        "t": "No problem, I can eat spicy food.",
        "tr": {
         "vi": "Không sao, tôi ăn được cay.",
         "th": "ไม่เป็นไรครับ ผมทานเผ็ดได้ครับ",
         "es": "No pasa nada, puedo comer picante.",
         "de": "Kein Problem, ich kann scharf essen."
        },
        "aud": "audio/dlg/chat/en/chat-f8381e30a3.mp3",
        "next": "r20",
        "k": 1
       }
      ]
     },
     "r19": {
      "p": {
       "t": "Yes, here is your dish that isn't spicy. Would you like the bill?",
       "tr": {
        "vi": "Vâng, món không cay của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "ได้ค่ะ นี่แบบไม่เผ็ดค่ะ รับบิลไหมคะ",
        "es": "Sí, aquí tiene el plato no picante. ¿Quiere la cuenta?",
        "de": "Ja, hier ist Ihr Essen ohne Schärfe. Möchten Sie die Rechnung?"
       },
       "aud": "audio/dlg/chat/en/chat-e3c2723ef6.mp3"
      },
      "c": [
       {
        "t": "Yes, give me the bill.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-85b8a89e06.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Give me a glass of water.",
        "tr": {
         "vi": "Cho tôi một cốc nước lọc.",
         "th": "ขอน้ำเปล่าหนึ่งแก้วครับ",
         "es": "Deme un vaso de agua.",
         "de": "Geben Sie mir ein Glas Wasser."
        },
        "aud": "audio/dlg/chat/en/chat-ddcdea526a.mp3",
        "next": "r21",
        "k": 1
       }
      ]
     },
     "r21": {
      "p": {
       "t": "Here is your water. Would you like the bill?",
       "tr": {
        "vi": "Nước lọc của anh đây ạ. Anh có muốn tính tiền không?",
        "th": "นี่น้ำเปล่าค่ะ รับบิลไหมคะ",
        "es": "Aquí tiene su agua. ¿Quiere la cuenta?",
        "de": "Hier ist Ihr Wasser. Möchten Sie die Rechnung?"
       },
       "aud": "audio/dlg/chat/en/chat-ee03cb5e35.mp3"
      },
      "c": [
       {
        "t": "Yes, give me the bill.",
        "tr": {
         "vi": "Vâng, cho tôi tính tiền.",
         "th": "ครับ ขอเก็บเงินด้วยครับ",
         "es": "Sí, deme la cuenta.",
         "de": "Ja, geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-85b8a89e06.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Thank you, later.",
        "tr": {
         "vi": "Cảm ơn, lát nữa.",
         "th": "ขอบคุณครับ ทีหลังครับ",
         "es": "Gracias, más tarde.",
         "de": "Danke, später."
        },
        "aud": "audio/dlg/chat/en/chat-7b5887200c.mp3",
        "next": "r23",
        "k": 1
       }
      ]
     },
     "r20": {
      "p": {
       "t": "Yes, enjoy your meal! Call me when you need the bill.",
       "tr": {
        "vi": "Vâng, chúc anh ngon miệng! Anh gọi tôi khi cần tính tiền nhé.",
        "th": "ได้ค่ะ ทานให้อร่อยนะคะ เรียกได้เลยนะคะเมื่อต้องการบิล",
        "es": "Sí, ¡buen provecho! Llámeme cuando necesite la cuenta.",
        "de": "Ja, guten Appetit! Rufen Sie mich, wenn Sie die Rechnung brauchen."
       },
       "aud": "audio/dlg/chat/en/chat-5e67fe969d.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Give me another glass of iced tea.",
        "tr": {
         "vi": "Cho tôi thêm một cốc trà đá.",
         "th": "ขอชาเย็นเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de té frío.",
         "de": "Geben Sie mir noch ein Glas Eistee."
        },
        "aud": "audio/dlg/chat/en/chat-6f9dc386df.mp3",
        "next": "r22",
        "k": 1
       }
      ]
     },
     "r22": {
      "p": {
       "t": "Here is your iced tea.",
       "tr": {
        "vi": "Trà đá của anh đây ạ.",
        "th": "นี่ชาเย็นค่ะ",
        "es": "Aquí tiene su té frío.",
        "de": "Hier ist Ihr Eistee."
       },
       "aud": "audio/dlg/chat/en/chat-a57b08ea8e.mp3"
      },
      "c": [
       {
        "t": "Thank you! Give me the bill.",
        "tr": {
         "vi": "Cảm ơn! Cho tôi tính tiền.",
         "th": "ขอบคุณครับ ขอเก็บเงินด้วยครับ",
         "es": "¡Gracias! Deme la cuenta.",
         "de": "Danke! Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-639ef6a1a8.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "The food is very delicious.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker."
        },
        "aud": "audio/dlg/chat/en/chat-2c6356e4be.mp3",
        "next": "r24",
        "k": 1
       }
      ]
     },
     "r23": {
      "p": {
       "t": "Yes, just call me.",
       "tr": {
        "vi": "Vâng, anh cứ gọi tôi nhé.",
        "th": "ได้ค่ะ เรียกได้เลยนะคะ",
        "es": "Sí, llámeme cuando quiera.",
        "de": "Ja, rufen Sie mich einfach."
       },
       "aud": "audio/dlg/chat/en/chat-2da4848884.mp3"
      },
      "c": [
       {
        "t": "Give me the bill.",
        "tr": {
         "vi": "Cho tôi tính tiền.",
         "th": "ขอเก็บเงินด้วยครับ",
         "es": "Deme la cuenta.",
         "de": "Geben Sie mir die Rechnung."
        },
        "aud": "audio/dlg/chat/en/chat-ab1cf46daa.mp3",
        "next": "r13",
        "k": 0
       },
       {
        "t": "Give me another glass of water.",
        "tr": {
         "vi": "Cho tôi thêm một cốc nước lọc.",
         "th": "ขอน้ำเปล่าเพิ่มหนึ่งแก้วครับ",
         "es": "Deme otro vaso de agua.",
         "de": "Geben Sie mir noch ein Glas Wasser."
        },
        "aud": "audio/dlg/chat/en/chat-b0733c9200.mp3",
        "next": "r25",
        "k": 1
       }
      ]
     },
     "r25": {
      "p": {
       "t": "Here is another glass of water. That's eight dollars.",
       "tr": {
        "vi": "Nước lọc nữa của anh đây ạ. Hết tám đô la.",
        "th": "นี่น้ำเปล่าอีกแก้วค่ะ ทั้งหมดแปดดอลลาร์ค่ะ",
        "es": "Aquí tiene otro vaso de agua. Son ocho dólares.",
        "de": "Hier ist noch ein Glas Wasser. Das macht acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-027b698a17.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r24": {
      "p": {
       "t": "Thank you! That's eight dollars.",
       "tr": {
        "vi": "Cảm ơn anh! Hết tám đô la.",
        "th": "ขอบคุณค่ะ ทั้งหมดแปดดอลลาร์ค่ะ",
        "es": "¡Gracias! Son ocho dólares.",
        "de": "Danke! Das macht acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-96132b95ec.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r13": {
      "p": {
       "t": "That's eight dollars.",
       "tr": {
        "vi": "Của anh hết tám đô la ạ.",
        "th": "ทั้งหมดแปดดอลลาร์ค่ะ",
        "es": "Son ocho dólares.",
        "de": "Das macht acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-35375cfc0f.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "r16",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "r17",
        "k": 1
       }
      ]
     },
     "r16": {
      "p": {
       "t": "Thank you! See you next time!",
       "tr": {
        "vi": "Cảm ơn anh! Hẹn gặp lại anh!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias! ¡Hasta la próxima!",
        "de": "Danke! Bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-166b71ad34.mp3"
      },
      "c": [
       {
        "t": "Goodbye!",
        "tr": {
         "vi": "Tạm biệt chị!",
         "th": "ลาก่อนครับ",
         "es": "¡Adiós!",
         "de": "Auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-91009092e4.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "The food is very delicious.",
        "tr": {
         "vi": "Món ăn rất ngon.",
         "th": "อาหารอร่อยมากครับ",
         "es": "La comida está muy rica.",
         "de": "Das Essen ist sehr lecker."
        },
        "aud": "audio/dlg/chat/en/chat-2c6356e4be.mp3",
        "next": "e_lob",
        "k": 1
       }
      ]
     },
     "r17": {
      "p": {
       "t": "Yes, you swipe your card here.",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây.",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ",
        "es": "Sí, pasa la tarjeta aquí.",
        "de": "Ja, Sie ziehen die Karte hier durch."
       },
       "aud": "audio/dlg/chat/en/chat-9a11109e7b.mp3"
      },
      "c": [
       {
        "t": "Thank you, goodbye!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-15986166e4.mp3",
        "next": "e_karte",
        "k": 0
       },
       {
        "t": "My card doesn't work.",
        "tr": {
         "vi": "Thẻ của tôi không dùng được.",
         "th": "บัตรของผมใช้ไม่ได้ครับ",
         "es": "Mi tarjeta no funciona.",
         "de": "Meine Karte funktioniert nicht."
        },
        "aud": "audio/dlg/chat/en/chat-e295cad50b.mp3",
        "next": "r18",
        "k": 1
       }
      ]
     },
     "r18": {
      "p": {
       "t": "Then pay in cash.",
       "tr": {
        "vi": "Vậy anh trả tiền mặt nhé.",
        "th": "ถ้าอย่างนั้นจ่ายเงินสดค่ะ",
        "es": "Entonces pague en efectivo.",
        "de": "Dann zahlen Sie bar."
       },
       "aud": "audio/dlg/chat/en/chat-2f3a97dc07.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "e_karte_bar",
        "k": 0
       },
       {
        "t": "I have no cash.",
        "tr": {
         "vi": "Tôi không có tiền mặt.",
         "th": "ผมไม่มีเงินสดครับ",
         "es": "No tengo efectivo.",
         "de": "Ich habe kein Bargeld."
        },
        "aud": "audio/dlg/chat/en/chat-f8c91a760f.mp3",
        "next": "e_kein_geld",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Goodbye, see you next time!",
       "tr": {
        "vi": "Tạm biệt anh, hẹn gặp lại!",
        "th": "ลาก่อนค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Adiós, hasta la próxima!",
        "de": "Auf Wiedersehen, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-e1435ffb5c.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Ate and paid in cash",
       "tr": {
        "vi": "Ăn xong và trả tiền mặt",
        "th": "ทานเสร็จและจ่ายเงินสด",
        "es": "Comiste y pagaste en efectivo",
        "de": "Gegessen und bar bezahlt"
       }
      }
     },
     "e_lob": {
      "p": {
       "t": "Thank you very much! See you next time!",
       "tr": {
        "vi": "Cảm ơn anh nhiều! Hẹn gặp lại anh!",
        "th": "ขอบคุณมากค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Muchas gracias! ¡Hasta la próxima!",
        "de": "Vielen Dank! Bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-ecaa57d549.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Praised the food",
       "tr": {
        "vi": "Khen món ăn",
        "th": "ชมอาหาร",
        "es": "Elogiaste la comida",
        "de": "Das Essen gelobt"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Payment successful. Thank you!",
       "tr": {
        "vi": "Thanh toán thành công. Cảm ơn anh!",
        "th": "ชำระเงินเรียบร้อยค่ะ ขอบคุณค่ะ",
        "es": "Pago realizado. ¡Gracias!",
        "de": "Die Zahlung hat geklappt. Danke!"
       },
       "aud": "audio/dlg/chat/en/chat-4725456a99.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Paid by card",
       "tr": {
        "vi": "Trả bằng thẻ",
        "th": "จ่ายด้วยบัตร",
        "es": "Pagaste con tarjeta",
        "de": "Mit Karte bezahlt"
       }
      }
     },
     "e_karte_bar": {
      "p": {
       "t": "Yes, thank you! Goodbye!",
       "tr": {
        "vi": "Vâng, cảm ơn anh! Tạm biệt anh!",
        "th": "ได้ค่ะ ขอบคุณค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡gracias! ¡Adiós!",
        "de": "Ja, danke! Auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-5156f86ae8.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Card didn't work, paid in cash",
       "tr": {
        "vi": "Thẻ không dùng được, trả tiền mặt",
        "th": "บัตรใช้ไม่ได้ จึงจ่ายเงินสด",
        "es": "La tarjeta no funcionó, pagaste en efectivo",
        "de": "Karte ging nicht, bar bezahlt"
       }
      }
     },
     "e_kein_geld": {
      "p": {
       "t": "Then transfer to me.",
       "tr": {
        "vi": "Thế thì anh chuyển khoản cho tôi nhé.",
        "th": "ถ้าอย่างนั้นโอนเงินให้ก็ได้ค่ะ",
        "es": "Entonces hágame una transferencia.",
        "de": "Dann überweisen Sie mir."
       },
       "aud": "audio/dlg/chat/en/chat-1dd1eac2d3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No cash",
       "tr": {
        "vi": "Không có tiền mặt",
        "th": "ไม่มีเงินสด",
        "es": "No tenía efectivo",
        "de": "Kein Bargeld"
       }
      }
     },
     "e_falsches_essen": {
      "p": {
       "t": "I'm very sorry. I hope you understand!",
       "tr": {
        "vi": "Tôi rất tiếc ạ. Mong anh thông cảm!",
        "th": "เสียใจมากค่ะ หวังว่าคุณจะเข้าใจนะคะ",
        "es": "Lo siento mucho. ¡Espero su comprensión!",
        "de": "Das tut mir sehr leid. Ich hoffe, Sie haben Verständnis!"
       },
       "aud": "audio/dlg/chat/en/chat-58d83624a6.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Left because of the wrong dish",
       "tr": {
        "vi": "Bỏ đi vì món ăn bị sai",
        "th": "ออกจากร้านเพราะได้อาหารผิด",
        "es": "Te fuiste por el plato equivocado",
        "de": "Wegen des falschen Essens gegangen"
       }
      }
     }
    }
   }
  },
  {
   "id": "markt",
   "ico": "🥭",
   "title": {
    "vi": "Mặc cả ở chợ",
    "th": "ต่อราคาที่ตลาด",
    "es": "Regatear en el mercado",
    "de": "Auf dem Markt handeln",
    "en": "Haggling at the market"
   },
   "role": {
    "vi": "Người bán hàng",
    "th": "แม่ค้า",
    "es": "Vendedora",
    "de": "Verkäuferin",
    "en": "Vendor"
   },
   "start": "s",
   "byTgt": {
    "vi": {
     "s": {
      "p": {
       "t": "Chào anh! Anh muốn mua gì?",
       "tr": {
        "th": "สวัสดีค่ะ รับอะไรดีคะ",
        "es": "¡Hola! ¿Qué desea comprar?",
        "de": "Hallo! Was möchten Sie kaufen?",
        "en": "Hello! What would you like to buy?"
       },
       "aud": "audio/dlg/chat/vi/chat-2837a9a35d.mp3"
      },
      "c": [
       {
        "t": "Xoài này bao nhiêu tiền một cân?",
        "tr": {
         "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/vi/chat-c77b3a7902.mp3",
        "next": "m2",
        "k": 0
       },
       {
        "t": "Thanh long này bao nhiêu tiền một cân?",
        "tr": {
         "th": "แก้วมังกรนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de esta pitahaya?",
         "de": "Wie viel kostet ein Kilo von dieser Drachenfrucht?",
         "en": "How much is a kilo of this dragon fruit?"
        },
        "aud": "audio/dlg/chat/vi/chat-31af475ef5.mp3",
        "next": "m3",
        "k": 1
       }
      ]
     },
     "m2": {
      "p": {
       "t": "Năm mươi nghìn đồng một cân.",
       "tr": {
        "th": "กิโลละห้าหมื่นดองค่ะ",
        "es": "Cincuenta mil dongs el kilo.",
        "de": "Fünfzigtausend Dong das Kilo.",
        "en": "Fifty thousand dong a kilo."
       },
       "aud": "audio/dlg/chat/vi/chat-9a47dd855d.mp3"
      },
      "c": [
       {
        "t": "Đắt quá. bốn mươi nghìn đồng được không?",
        "tr": {
         "th": "แพงไปครับ สี่หมื่นดองได้ไหมครับ",
         "es": "Es muy caro. ¿Me lo deja en cuarenta mil dongs?",
         "de": "Zu teuer. Geht es für vierzigtausend Dong?",
         "en": "Too expensive. Can you do forty thousand dong?"
        },
        "aud": "audio/dlg/chat/vi/chat-e309b1f983.mp3",
        "next": "m4",
        "k": 0
       },
       {
        "t": "Được, cho tôi hai cân.",
        "tr": {
         "th": "ได้ครับ ขอสองกิโลครับ",
         "es": "Vale, deme dos kilos.",
         "de": "Gut, geben Sie mir zwei Kilo.",
         "en": "OK, give me two kilos."
        },
        "aud": "audio/dlg/chat/vi/chat-802cf7b57a.mp3",
        "next": "m5",
        "k": 1
       },
       {
        "t": "Đắt quá. Tạm biệt chị!",
        "tr": {
         "th": "แพงไปครับ ลาก่อนครับ",
         "es": "Es muy caro. ¡Adiós!",
         "de": "Zu teuer. Auf Wiedersehen!",
         "en": "Too expensive. Goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-f569371d2a.mp3",
        "next": "e_weg",
        "k": 2
       }
      ]
     },
     "m3": {
      "p": {
       "t": "Thanh long ba mươi nghìn đồng một cân.",
       "tr": {
        "th": "แก้วมังกรกิโลละสามหมื่นดองค่ะ",
        "es": "La pitahaya cuesta treinta mil dongs el kilo.",
        "de": "Drachenfrucht kostet dreißigtausend Dong das Kilo.",
        "en": "Dragon fruit is thirty thousand dong a kilo."
       },
       "aud": "audio/dlg/chat/vi/chat-783558bcc2.mp3"
      },
      "c": [
       {
        "t": "Cho tôi một cân thanh long.",
        "tr": {
         "th": "ขอแก้วมังกรหนึ่งกิโลครับ",
         "es": "Deme un kilo de pitahaya.",
         "de": "Geben Sie mir ein Kilo Drachenfrucht.",
         "en": "Give me a kilo of dragon fruit."
        },
        "aud": "audio/dlg/chat/vi/chat-1d49586498.mp3",
        "next": "m6",
        "k": 0
       },
       {
        "t": "Vậy tôi mua xoài. Xoài này bao nhiêu tiền một cân?",
        "tr": {
         "th": "ถ้าอย่างนั้นผมซื้อมะม่วงครับ มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "Entonces compro mangos. ¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Dann kaufe ich Mangos. Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "Then I'll buy mangoes. How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/vi/chat-be3e6aef8a.mp3",
        "next": "m2",
        "k": 1
       }
      ]
     },
     "m6": {
      "p": {
       "t": "Của anh đây. Hết ba mươi nghìn đồng.",
       "tr": {
        "th": "นี่ค่ะ สามหมื่นดองค่ะ",
        "es": "Aquí está lo suyo. Son treinta mil dongs.",
        "de": "Hier ist Ihres. Das macht dreißigtausend Dong.",
        "en": "Here is yours. That's thirty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-fb48ccfd4c.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_thanhlong",
        "k": 0
       },
       {
        "t": "Chị cho tôi xin một cái túi.",
        "tr": {
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/vi/chat-7ea4033a2e.mp3",
        "next": "m7",
        "k": 1
       }
      ]
     },
     "m7": {
      "p": {
       "t": "Vâng, túi đây ạ.",
       "tr": {
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/vi/chat-afd3c974a7.mp3"
      },
      "c": [
       {
        "t": "Cảm ơn chị, tạm biệt chị!",
        "tr": {
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-2cab22ce33.mp3",
        "next": "e_thanhlong_tuete",
        "k": 0
       },
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "e_thanhlong",
        "k": 1
       }
      ]
     },
     "m4": {
      "p": {
       "t": "Bốn mươi lăm nghìn đồng một cân là giá cuối cùng.",
       "tr": {
        "th": "กิโลละสี่หมื่นห้าพันดองเป็นราคาสุดท้ายค่ะ",
        "es": "Cuarenta y cinco mil dongs el kilo es mi último precio.",
        "de": "Fünfundvierzigtausend Dong das Kilo ist mein letzter Preis.",
        "en": "Forty-five thousand dong a kilo is my last price."
       },
       "aud": "audio/dlg/chat/vi/chat-9ddec85b3d.mp3"
      },
      "c": [
       {
        "t": "Được, bốn mươi lăm nghìn đồng. Cho tôi hai cân.",
        "tr": {
         "th": "ได้ครับ สี่หมื่นห้าพันดอง ขอสองกิโลครับ",
         "es": "Vale, cuarenta y cinco mil dongs. Deme dos kilos.",
         "de": "Gut, fünfundvierzigtausend Dong. Geben Sie mir zwei Kilo.",
         "en": "OK, forty-five thousand dong. Give me two kilos."
        },
        "aud": "audio/dlg/chat/vi/chat-ab5e25aff2.mp3",
        "next": "m8",
        "k": 0
       },
       {
        "t": "Không, bốn mươi nghìn đồng thôi.",
        "tr": {
         "th": "ไม่ครับ สี่หมื่นดองเท่านั้นครับ",
         "es": "No, solo cuarenta mil dongs.",
         "de": "Nein, nur vierzigtausend Dong.",
         "en": "No, only forty thousand dong."
        },
        "aud": "audio/dlg/chat/vi/chat-99fa7fdea3.mp3",
        "next": "m9",
        "k": 1
       },
       {
        "t": "Vậy tôi không mua. Tạm biệt chị!",
        "tr": {
         "th": "ถ้าอย่างนั้นผมไม่ซื้อครับ ลาก่อนครับ",
         "es": "Entonces no compro. ¡Adiós!",
         "de": "Dann kaufe ich nicht. Auf Wiedersehen!",
         "en": "Then I won't buy. Goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-c900b425d6.mp3",
        "next": "e_weg2",
        "k": 2
       }
      ]
     },
     "m9": {
      "p": {
       "t": "Thôi được, bốn mươi nghìn đồng một cân. Anh lấy mấy cân?",
       "tr": {
        "th": "ก็ได้ค่ะ กิโลละสี่หมื่นดองค่ะ รับกี่กิโลคะ",
        "es": "Está bien, cuarenta mil dongs el kilo. ¿Cuántos kilos toma?",
        "de": "Na gut, vierzigtausend Dong das Kilo. Wie viele Kilo nehmen Sie?",
        "en": "All right, forty thousand dong a kilo. How many kilos do you take?"
       },
       "aud": "audio/dlg/chat/vi/chat-bd291f8153.mp3"
      },
      "c": [
       {
        "t": "Cho tôi hai cân.",
        "tr": {
         "th": "ขอสองกิโลครับ",
         "es": "Deme dos kilos.",
         "de": "Geben Sie mir zwei Kilo.",
         "en": "Give me two kilos."
        },
        "aud": "audio/dlg/chat/vi/chat-f34d733422.mp3",
        "next": "m10",
        "k": 0
       },
       {
        "t": "Cho tôi một cân.",
        "tr": {
         "th": "ขอหนึ่งกิโลครับ",
         "es": "Deme un kilo.",
         "de": "Geben Sie mir ein Kilo.",
         "en": "Give me one kilo."
        },
        "aud": "audio/dlg/chat/vi/chat-8b08eef582.mp3",
        "next": "m11",
        "k": 1
       }
      ]
     },
     "m10": {
      "p": {
       "t": "Hai cân của anh đây. Hết tám mươi nghìn đồng.",
       "tr": {
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดแปดหมื่นดองค่ะ",
        "es": "Aquí tiene sus dos kilos. Son ochenta mil dongs.",
        "de": "Hier sind Ihre zwei Kilo. Das macht achtzigtausend Dong.",
        "en": "Here are your two kilos. That's eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-349f914305.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_guter_preis",
        "k": 0
       },
       {
        "t": "Chị cho tôi xin một cái túi.",
        "tr": {
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/vi/chat-7ea4033a2e.mp3",
        "next": "m12",
        "k": 1
       }
      ]
     },
     "m12": {
      "p": {
       "t": "Vâng, túi đây ạ. Hết tám mươi nghìn đồng.",
       "tr": {
        "th": "ได้ค่ะ นี่ถุงค่ะ ทั้งหมดแปดหมื่นดองค่ะ",
        "es": "Sí, aquí tiene la bolsa. Son ochenta mil dongs.",
        "de": "Ja, hier ist die Tüte. Das macht achtzigtausend Dong.",
        "en": "Yes, here is the bag. That's eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-acfc20762b.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị, tạm biệt chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ ลาก่อนครับ",
         "es": "Aquí tiene el dinero. Gracias, ¡adiós!",
         "de": "Hier ist das Geld. Danke, auf Wiedersehen!",
         "en": "Here is the money. Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/vi/chat-5be6c7b7d3.mp3",
        "next": "e_guter_preis_tuete",
        "k": 0
       },
       {
        "t": "Chị bán rẻ quá, cảm ơn chị!",
        "tr": {
         "th": "ขายถูกมากครับ ขอบคุณครับ",
         "es": "Vende muy barato, ¡gracias!",
         "de": "Sie verkaufen sehr günstig, danke!",
         "en": "You sell very cheaply, thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-e97a09c19d.mp3",
        "next": "e_guter_preis",
        "k": 1
       }
      ]
     },
     "m11": {
      "p": {
       "t": "Một cân của anh đây. Hết bốn mươi nghìn đồng.",
       "tr": {
        "th": "นี่หนึ่งกิโลของคุณค่ะ สี่หมื่นดองค่ะ",
        "es": "Aquí tiene su kilo. Son cuarenta mil dongs.",
        "de": "Hier ist Ihr Kilo. Das macht vierzigtausend Dong.",
        "en": "Here is your kilo. That's forty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-d14fcfe5c5.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_ein_kilo",
        "k": 0
       },
       {
        "t": "Cho tôi thêm một cân.",
        "tr": {
         "th": "ขอเพิ่มอีกหนึ่งกิโลครับ",
         "es": "Deme un kilo más.",
         "de": "Geben Sie mir noch ein Kilo.",
         "en": "Give me one more kilo."
        },
        "aud": "audio/dlg/chat/vi/chat-993ff5e44e.mp3",
        "next": "m10",
        "k": 1
       }
      ]
     },
     "m8": {
      "p": {
       "t": "Hai cân của anh đây. Hết chín mươi nghìn đồng.",
       "tr": {
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดเก้าหมื่นดองค่ะ",
        "es": "Aquí tiene sus dos kilos. Son noventa mil dongs.",
        "de": "Hier sind Ihre zwei Kilo. Das macht neunzigtausend Dong.",
        "en": "Here are your two kilos. That's ninety thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-a332a54d49.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Chị cho tôi xin một cái túi.",
        "tr": {
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/vi/chat-7ea4033a2e.mp3",
        "next": "m13",
        "k": 1
       }
      ]
     },
     "m13": {
      "p": {
       "t": "Vâng, túi đây ạ.",
       "tr": {
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/vi/chat-afd3c974a7.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Cảm ơn chị, hẹn gặp lại!",
        "tr": {
         "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
         "es": "¡Gracias, hasta la próxima!",
         "de": "Danke, bis zum nächsten Mal!",
         "en": "Thank you, see you next time!"
        },
        "aud": "audio/dlg/chat/vi/chat-e74d540806.mp3",
        "next": "m14",
        "k": 1
       }
      ]
     },
     "m14": {
      "p": {
       "t": "Hết chín mươi nghìn đồng. Anh trả tiền mặt nhé?",
       "tr": {
        "th": "ทั้งหมดเก้าหมื่นดองค่ะ จ่ายเงินสดไหมคะ",
        "es": "Son noventa mil dongs. ¿Paga en efectivo?",
        "de": "Das macht neunzigtausend Dong. Zahlen Sie bar?",
        "en": "That's ninety thousand dong. Are you paying in cash?"
       },
       "aud": "audio/dlg/chat/vi/chat-152d3dc029.mp3"
      },
      "c": [
       {
        "t": "Vâng, đây là tiền.",
        "tr": {
         "th": "ครับ นี่เงินครับ",
         "es": "Sí, aquí tiene el dinero.",
         "de": "Ja, hier ist das Geld.",
         "en": "Yes, here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-78cdde7bf5.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "e_mittel_karte",
        "k": 1
       }
      ]
     },
     "m5": {
      "p": {
       "t": "Hai cân của anh đây. Hết một trăm nghìn đồng.",
       "tr": {
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดหนึ่งแสนดองค่ะ",
        "es": "Aquí tiene sus dos kilos. Son cien mil dongs.",
        "de": "Hier sind Ihre zwei Kilo. Das macht einhunderttausend Dong.",
        "en": "Here are your two kilos. That's one hundred thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-80109cb25f.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền.",
        "tr": {
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/vi/chat-a825a15352.mp3",
        "next": "e_voller_preis",
        "k": 0
       },
       {
        "t": "Đắt quá. Bớt cho tôi được không?",
        "tr": {
         "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
         "es": "Es muy caro. ¿Me hace un descuento?",
         "de": "Zu teuer. Machen Sie mir einen Rabatt?",
         "en": "Too expensive. Can you give me a discount?"
        },
        "aud": "audio/dlg/chat/vi/chat-f5805ecafb.mp3",
        "next": "e_spaet",
        "k": 1
       }
      ]
     },
     "e_guter_preis": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Giá tốt: hai cân với giá tám mươi nghìn đồng",
       "tr": {
        "th": "ราคาดี: สองกิโลราคา แปดหมื่นดอง",
        "es": "Buen precio: dos kilos por ochenta mil dongs",
        "de": "Guter Preis: zwei Kilo für achtzigtausend Dong",
        "en": "Good price: two kilos for eighty thousand dong"
       }
      }
     },
     "e_guter_preis_tuete": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Giá tốt và có túi",
       "tr": {
        "th": "ราคาดีและได้ถุง",
        "es": "Buen precio y una bolsa",
        "de": "Guter Preis und eine Tüte",
        "en": "Good price and a bag"
       }
      }
     },
     "e_ein_kilo": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Giá tốt: một cân với giá bốn mươi nghìn đồng",
       "tr": {
        "th": "ราคาดี: หนึ่งกิโลราคา สี่หมื่นดอง",
        "es": "Buen precio: un kilo por cuarenta mil dongs",
        "de": "Guter Preis: ein Kilo für vierzigtausend Dong",
        "en": "Good price: one kilo for forty thousand dong"
       }
      }
     },
     "e_mittel": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Giá trung bình: hai cân với giá chín mươi nghìn đồng",
       "tr": {
        "th": "ราคากลาง ๆ: สองกิโลราคา เก้าหมื่นดอง",
        "es": "Precio medio: dos kilos por noventa mil dongs",
        "de": "Mittlerer Preis: zwei Kilo für neunzigtausend Dong",
        "en": "Middle price: two kilos for ninety thousand dong"
       }
      }
     },
     "e_mittel_karte": {
      "p": {
       "t": "Ở đây chỉ nhận tiền mặt thôi ạ.",
       "tr": {
        "th": "ที่นี่รับเฉพาะเงินสดนะคะ",
        "es": "Aquí solo aceptamos efectivo.",
        "de": "Hier nehmen wir nur Bargeld.",
        "en": "We only take cash here."
       },
       "aud": "audio/dlg/chat/vi/chat-0b1a9b7a0e.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Giá trung bình, trả tiền mặt",
       "tr": {
        "th": "ราคากลาง ๆ จ่ายเงินสด",
        "es": "Precio medio, pagado en efectivo",
        "de": "Mittlerer Preis, bar bezahlt",
        "en": "Middle price, paid in cash"
       }
      }
     },
     "e_voller_preis": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Giá gốc: hai cân với giá một trăm nghìn đồng",
       "tr": {
        "th": "ราคาเต็ม: สองกิโลราคา หนึ่งแสนดอง",
        "es": "Precio completo: dos kilos por cien mil dongs",
        "de": "Voller Preis: zwei Kilo für einhunderttausend Dong",
        "en": "Full price: two kilos for one hundred thousand dong"
       }
      }
     },
     "e_spaet": {
      "p": {
       "t": "Xin lỗi anh, giá này là giá cố định.",
       "tr": {
        "th": "ขอโทษค่ะ ราคานี้เป็นราคาคงที่ค่ะ",
        "es": "Lo siento, este precio es fijo.",
        "de": "Tut mir leid, dieser Preis ist fest.",
        "en": "Sorry, this price is fixed."
       },
       "aud": "audio/dlg/chat/vi/chat-8fd61898f2.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Mặc cả quá muộn",
       "tr": {
        "th": "ต่อราคาช้าเกินไป",
        "es": "Regateaste demasiado tarde",
        "de": "Zu spät gehandelt",
        "en": "Haggled too late"
       }
      }
     },
     "e_thanhlong": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Mua thanh long",
       "tr": {
        "th": "ซื้อแก้วมังกร",
        "es": "Compraste pitahaya",
        "de": "Drachenfrucht gekauft",
        "en": "Bought dragon fruit"
       }
      }
     },
     "e_thanhlong_tuete": {
      "p": {
       "t": "Cảm ơn anh, hẹn gặp lại!",
       "tr": {
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-9c41a77495.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Mua thanh long và lấy túi",
       "tr": {
        "th": "ซื้อแก้วมังกรและได้ถุง",
        "es": "Compraste pitahaya con bolsa",
        "de": "Drachenfrucht mit Tüte gekauft",
        "en": "Bought dragon fruit with a bag"
       }
      }
     },
     "e_weg": {
      "p": {
       "t": "Tạm biệt anh, lần sau quay lại nhé!",
       "tr": {
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-01da2f5614.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Bỏ đi vì giá quá cao",
       "tr": {
        "th": "เดินออกไปเพราะราคาแพงเกินไป",
        "es": "Te fuiste porque era muy caro",
        "de": "Weggegangen, weil der Preis zu hoch war",
        "en": "Left because it was too expensive"
       }
      }
     },
     "e_weg2": {
      "p": {
       "t": "Tạm biệt anh, lần sau quay lại nhé!",
       "tr": {
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/vi/chat-01da2f5614.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Không mua gì",
       "tr": {
        "th": "ไม่ได้ซื้ออะไร",
        "es": "No compraste nada",
        "de": "Nichts gekauft",
        "en": "Bought nothing"
       }
      }
     }
    },
    "th": {
     "s": {
      "p": {
       "t": "สวัสดีค่ะ รับอะไรดีคะ",
       "tr": {
        "vi": "Chào anh! Anh muốn mua gì?",
        "es": "¡Hola! ¿Qué desea comprar?",
        "de": "Hallo! Was möchten Sie kaufen?",
        "en": "Hello! What would you like to buy?"
       },
       "aud": "audio/dlg/chat/th/chat-170e47bbef.mp3"
      },
      "c": [
       {
        "t": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
        "tr": {
         "vi": "Xoài này bao nhiêu tiền một cân?",
         "es": "¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/th/chat-be8d4175ca.mp3",
        "next": "m2",
        "k": 0
       },
       {
        "t": "แก้วมังกรนี่กิโลละเท่าไหร่ครับ",
        "tr": {
         "vi": "Thanh long này bao nhiêu tiền một cân?",
         "es": "¿Cuánto cuesta el kilo de esta pitahaya?",
         "de": "Wie viel kostet ein Kilo von dieser Drachenfrucht?",
         "en": "How much is a kilo of this dragon fruit?"
        },
        "aud": "audio/dlg/chat/th/chat-6a72a6f8e9.mp3",
        "next": "m3",
        "k": 1
       }
      ]
     },
     "m2": {
      "p": {
       "t": "กิโลละห้าสิบบาทค่ะ",
       "tr": {
        "vi": "Năm mươi bạt một cân.",
        "es": "Cincuenta bahts el kilo.",
        "de": "Fünfzig Baht das Kilo.",
        "en": "Fifty baht a kilo."
       },
       "aud": "audio/dlg/chat/th/chat-1f6527d6bd.mp3"
      },
      "c": [
       {
        "t": "แพงไปครับ สี่สิบบาทได้ไหมครับ",
        "tr": {
         "vi": "Đắt quá. bốn mươi bạt được không?",
         "es": "Es muy caro. ¿Me lo deja en cuarenta bahts?",
         "de": "Zu teuer. Geht es für vierzig Baht?",
         "en": "Too expensive. Can you do forty baht?"
        },
        "aud": "audio/dlg/chat/th/chat-68df0f4a8c.mp3",
        "next": "m4",
        "k": 0
       },
       {
        "t": "ได้ครับ ขอสองกิโลครับ",
        "tr": {
         "vi": "Được, cho tôi hai cân.",
         "es": "Vale, deme dos kilos.",
         "de": "Gut, geben Sie mir zwei Kilo.",
         "en": "OK, give me two kilos."
        },
        "aud": "audio/dlg/chat/th/chat-0e0a71da32.mp3",
        "next": "m5",
        "k": 1
       },
       {
        "t": "แพงไปครับ ลาก่อนครับ",
        "tr": {
         "vi": "Đắt quá. Tạm biệt chị!",
         "es": "Es muy caro. ¡Adiós!",
         "de": "Zu teuer. Auf Wiedersehen!",
         "en": "Too expensive. Goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-6011ce95e2.mp3",
        "next": "e_weg",
        "k": 2
       }
      ]
     },
     "m3": {
      "p": {
       "t": "แก้วมังกรกิโลละสามสิบบาทค่ะ",
       "tr": {
        "vi": "Thanh long ba mươi bạt một cân.",
        "es": "La pitahaya cuesta treinta bahts el kilo.",
        "de": "Drachenfrucht kostet dreißig Baht das Kilo.",
        "en": "Dragon fruit is thirty baht a kilo."
       },
       "aud": "audio/dlg/chat/th/chat-659eb110d1.mp3"
      },
      "c": [
       {
        "t": "ขอแก้วมังกรหนึ่งกิโลครับ",
        "tr": {
         "vi": "Cho tôi một cân thanh long.",
         "es": "Deme un kilo de pitahaya.",
         "de": "Geben Sie mir ein Kilo Drachenfrucht.",
         "en": "Give me a kilo of dragon fruit."
        },
        "aud": "audio/dlg/chat/th/chat-e70c7ff0a8.mp3",
        "next": "m6",
        "k": 0
       },
       {
        "t": "ถ้าอย่างนั้นผมซื้อมะม่วงครับ มะม่วงนี่กิโลละเท่าไหร่ครับ",
        "tr": {
         "vi": "Vậy tôi mua xoài. Xoài này bao nhiêu tiền một cân?",
         "es": "Entonces compro mangos. ¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Dann kaufe ich Mangos. Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "Then I'll buy mangoes. How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/th/chat-4f37411992.mp3",
        "next": "m2",
        "k": 1
       }
      ]
     },
     "m6": {
      "p": {
       "t": "นี่ค่ะ สามสิบบาทค่ะ",
       "tr": {
        "vi": "Của anh đây. Hết ba mươi bạt.",
        "es": "Aquí está lo suyo. Son treinta bahts.",
        "de": "Hier ist Ihres. Das macht dreißig Baht.",
        "en": "Here is yours. That's thirty baht."
       },
       "aud": "audio/dlg/chat/th/chat-f6892eda8c.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_thanhlong",
        "k": 0
       },
       {
        "t": "ขอถุงหนึ่งใบครับ",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/th/chat-a99bdda8a6.mp3",
        "next": "m7",
        "k": 1
       }
      ]
     },
     "m7": {
      "p": {
       "t": "ได้ค่ะ นี่ถุงค่ะ",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/th/chat-3564644a78.mp3"
      },
      "c": [
       {
        "t": "ขอบคุณครับ ลาก่อนครับ",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-e5660e25a1.mp3",
        "next": "e_thanhlong_tuete",
        "k": 0
       },
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "e_thanhlong",
        "k": 1
       }
      ]
     },
     "m4": {
      "p": {
       "t": "กิโลละสี่สิบห้าบาทเป็นราคาสุดท้ายค่ะ",
       "tr": {
        "vi": "Bốn mươi lăm bạt một cân là giá cuối cùng.",
        "es": "Cuarenta y cinco bahts el kilo es mi último precio.",
        "de": "Fünfundvierzig Baht das Kilo ist mein letzter Preis.",
        "en": "Forty-five baht a kilo is my last price."
       },
       "aud": "audio/dlg/chat/th/chat-978c9a6fc5.mp3"
      },
      "c": [
       {
        "t": "ได้ครับ สี่สิบห้าบาท ขอสองกิโลครับ",
        "tr": {
         "vi": "Được, bốn mươi lăm bạt. Cho tôi hai cân.",
         "es": "Vale, cuarenta y cinco bahts. Deme dos kilos.",
         "de": "Gut, fünfundvierzig Baht. Geben Sie mir zwei Kilo.",
         "en": "OK, forty-five baht. Give me two kilos."
        },
        "aud": "audio/dlg/chat/th/chat-052f227fdc.mp3",
        "next": "m8",
        "k": 0
       },
       {
        "t": "ไม่ครับ สี่สิบบาทเท่านั้นครับ",
        "tr": {
         "vi": "Không, bốn mươi bạt thôi.",
         "es": "No, solo cuarenta bahts.",
         "de": "Nein, nur vierzig Baht.",
         "en": "No, only forty baht."
        },
        "aud": "audio/dlg/chat/th/chat-b8c8d336f2.mp3",
        "next": "m9",
        "k": 1
       },
       {
        "t": "ถ้าอย่างนั้นผมไม่ซื้อครับ ลาก่อนครับ",
        "tr": {
         "vi": "Vậy tôi không mua. Tạm biệt chị!",
         "es": "Entonces no compro. ¡Adiós!",
         "de": "Dann kaufe ich nicht. Auf Wiedersehen!",
         "en": "Then I won't buy. Goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-d82b3f0645.mp3",
        "next": "e_weg2",
        "k": 2
       }
      ]
     },
     "m9": {
      "p": {
       "t": "ก็ได้ค่ะ กิโลละสี่สิบบาทค่ะ รับกี่กิโลคะ",
       "tr": {
        "vi": "Thôi được, bốn mươi bạt một cân. Anh lấy mấy cân?",
        "es": "Está bien, cuarenta bahts el kilo. ¿Cuántos kilos toma?",
        "de": "Na gut, vierzig Baht das Kilo. Wie viele Kilo nehmen Sie?",
        "en": "All right, forty baht a kilo. How many kilos do you take?"
       },
       "aud": "audio/dlg/chat/th/chat-d8dcf34bfc.mp3"
      },
      "c": [
       {
        "t": "ขอสองกิโลครับ",
        "tr": {
         "vi": "Cho tôi hai cân.",
         "es": "Deme dos kilos.",
         "de": "Geben Sie mir zwei Kilo.",
         "en": "Give me two kilos."
        },
        "aud": "audio/dlg/chat/th/chat-fd00700e6b.mp3",
        "next": "m10",
        "k": 0
       },
       {
        "t": "ขอหนึ่งกิโลครับ",
        "tr": {
         "vi": "Cho tôi một cân.",
         "es": "Deme un kilo.",
         "de": "Geben Sie mir ein Kilo.",
         "en": "Give me one kilo."
        },
        "aud": "audio/dlg/chat/th/chat-133c5abaf9.mp3",
        "next": "m11",
        "k": 1
       }
      ]
     },
     "m10": {
      "p": {
       "t": "นี่สองกิโลของคุณค่ะ ทั้งหมดแปดสิบบาทค่ะ",
       "tr": {
        "vi": "Hai cân của anh đây. Hết tám mươi bạt.",
        "es": "Aquí tiene sus dos kilos. Son ochenta bahts.",
        "de": "Hier sind Ihre zwei Kilo. Das macht achtzig Baht.",
        "en": "Here are your two kilos. That's eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-97da2259e4.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_guter_preis",
        "k": 0
       },
       {
        "t": "ขอถุงหนึ่งใบครับ",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/th/chat-a99bdda8a6.mp3",
        "next": "m12",
        "k": 1
       }
      ]
     },
     "m12": {
      "p": {
       "t": "ได้ค่ะ นี่ถุงค่ะ ทั้งหมดแปดสิบบาทค่ะ",
       "tr": {
        "vi": "Vâng, túi đây ạ. Hết tám mươi bạt.",
        "es": "Sí, aquí tiene la bolsa. Son ochenta bahts.",
        "de": "Ja, hier ist die Tüte. Das macht achtzig Baht.",
        "en": "Yes, here is the bag. That's eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-91a71f6a85.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ ลาก่อนครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị, tạm biệt chị!",
         "es": "Aquí tiene el dinero. Gracias, ¡adiós!",
         "de": "Hier ist das Geld. Danke, auf Wiedersehen!",
         "en": "Here is the money. Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/th/chat-c0a59a710b.mp3",
        "next": "e_guter_preis_tuete",
        "k": 0
       },
       {
        "t": "ขายถูกมากครับ ขอบคุณครับ",
        "tr": {
         "vi": "Chị bán rẻ quá, cảm ơn chị!",
         "es": "Vende muy barato, ¡gracias!",
         "de": "Sie verkaufen sehr günstig, danke!",
         "en": "You sell very cheaply, thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-e9b47a67b9.mp3",
        "next": "e_guter_preis",
        "k": 1
       }
      ]
     },
     "m11": {
      "p": {
       "t": "นี่หนึ่งกิโลของคุณค่ะ สี่สิบบาทค่ะ",
       "tr": {
        "vi": "Một cân của anh đây. Hết bốn mươi bạt.",
        "es": "Aquí tiene su kilo. Son cuarenta bahts.",
        "de": "Hier ist Ihr Kilo. Das macht vierzig Baht.",
        "en": "Here is your kilo. That's forty baht."
       },
       "aud": "audio/dlg/chat/th/chat-56ad60b8ac.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_ein_kilo",
        "k": 0
       },
       {
        "t": "ขอเพิ่มอีกหนึ่งกิโลครับ",
        "tr": {
         "vi": "Cho tôi thêm một cân.",
         "es": "Deme un kilo más.",
         "de": "Geben Sie mir noch ein Kilo.",
         "en": "Give me one more kilo."
        },
        "aud": "audio/dlg/chat/th/chat-8bb42f3ceb.mp3",
        "next": "m10",
        "k": 1
       }
      ]
     },
     "m8": {
      "p": {
       "t": "นี่สองกิโลของคุณค่ะ ทั้งหมดเก้าสิบบาทค่ะ",
       "tr": {
        "vi": "Hai cân của anh đây. Hết chín mươi bạt.",
        "es": "Aquí tiene sus dos kilos. Son noventa bahts.",
        "de": "Hier sind Ihre zwei Kilo. Das macht neunzig Baht.",
        "en": "Here are your two kilos. That's ninety baht."
       },
       "aud": "audio/dlg/chat/th/chat-ef37067366.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "ขอถุงหนึ่งใบครับ",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/th/chat-a99bdda8a6.mp3",
        "next": "m13",
        "k": 1
       }
      ]
     },
     "m13": {
      "p": {
       "t": "ได้ค่ะ นี่ถุงค่ะ",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/th/chat-3564644a78.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
        "tr": {
         "vi": "Cảm ơn chị, hẹn gặp lại!",
         "es": "¡Gracias, hasta la próxima!",
         "de": "Danke, bis zum nächsten Mal!",
         "en": "Thank you, see you next time!"
        },
        "aud": "audio/dlg/chat/th/chat-2558373c3f.mp3",
        "next": "m14",
        "k": 1
       }
      ]
     },
     "m14": {
      "p": {
       "t": "ทั้งหมดเก้าสิบบาทค่ะ จ่ายเงินสดไหมคะ",
       "tr": {
        "vi": "Hết chín mươi bạt. Anh trả tiền mặt nhé?",
        "es": "Son noventa bahts. ¿Paga en efectivo?",
        "de": "Das macht neunzig Baht. Zahlen Sie bar?",
        "en": "That's ninety baht. Are you paying in cash?"
       },
       "aud": "audio/dlg/chat/th/chat-d409aa9650.mp3"
      },
      "c": [
       {
        "t": "ครับ นี่เงินครับ",
        "tr": {
         "vi": "Vâng, đây là tiền.",
         "es": "Sí, aquí tiene el dinero.",
         "de": "Ja, hier ist das Geld.",
         "en": "Yes, here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-c1517b2ad2.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "e_mittel_karte",
        "k": 1
       }
      ]
     },
     "m5": {
      "p": {
       "t": "นี่สองกิโลของคุณค่ะ ทั้งหมดหนึ่งร้อยบาทค่ะ",
       "tr": {
        "vi": "Hai cân của anh đây. Hết một trăm bạt.",
        "es": "Aquí tiene sus dos kilos. Son cien bahts.",
        "de": "Hier sind Ihre zwei Kilo. Das macht hundert Baht.",
        "en": "Here are your two kilos. That's one hundred baht."
       },
       "aud": "audio/dlg/chat/th/chat-52d9a4ce91.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ",
        "tr": {
         "vi": "Đây là tiền.",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/th/chat-14358ae693.mp3",
        "next": "e_voller_preis",
        "k": 0
       },
       {
        "t": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
        "tr": {
         "vi": "Đắt quá. Bớt cho tôi được không?",
         "es": "Es muy caro. ¿Me hace un descuento?",
         "de": "Zu teuer. Machen Sie mir einen Rabatt?",
         "en": "Too expensive. Can you give me a discount?"
        },
        "aud": "audio/dlg/chat/th/chat-a7b5ad82d1.mp3",
        "next": "e_spaet",
        "k": 1
       }
      ]
     },
     "e_guter_preis": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ราคาดี: สองกิโลราคา แปดสิบบาท",
       "tr": {
        "vi": "Giá tốt: hai cân với giá tám mươi bạt",
        "es": "Buen precio: dos kilos por ochenta bahts",
        "de": "Guter Preis: zwei Kilo für achtzig Baht",
        "en": "Good price: two kilos for eighty baht"
       }
      }
     },
     "e_guter_preis_tuete": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ราคาดีและได้ถุง",
       "tr": {
        "vi": "Giá tốt và có túi",
        "es": "Buen precio y una bolsa",
        "de": "Guter Preis und eine Tüte",
        "en": "Good price and a bag"
       }
      }
     },
     "e_ein_kilo": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ราคาดี: หนึ่งกิโลราคา สี่สิบบาท",
       "tr": {
        "vi": "Giá tốt: một cân với giá bốn mươi bạt",
        "es": "Buen precio: un kilo por cuarenta bahts",
        "de": "Guter Preis: ein Kilo für vierzig Baht",
        "en": "Good price: one kilo for forty baht"
       }
      }
     },
     "e_mittel": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ราคากลาง ๆ: สองกิโลราคา เก้าสิบบาท",
       "tr": {
        "vi": "Giá trung bình: hai cân với giá chín mươi bạt",
        "es": "Precio medio: dos kilos por noventa bahts",
        "de": "Mittlerer Preis: zwei Kilo für neunzig Baht",
        "en": "Middle price: two kilos for ninety baht"
       }
      }
     },
     "e_mittel_karte": {
      "p": {
       "t": "ที่นี่รับเฉพาะเงินสดนะคะ",
       "tr": {
        "vi": "Ở đây chỉ nhận tiền mặt thôi ạ.",
        "es": "Aquí solo aceptamos efectivo.",
        "de": "Hier nehmen wir nur Bargeld.",
        "en": "We only take cash here."
       },
       "aud": "audio/dlg/chat/th/chat-b655f45de5.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ราคากลาง ๆ จ่ายเงินสด",
       "tr": {
        "vi": "Giá trung bình, trả tiền mặt",
        "es": "Precio medio, pagado en efectivo",
        "de": "Mittlerer Preis, bar bezahlt",
        "en": "Middle price, paid in cash"
       }
      }
     },
     "e_voller_preis": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ราคาเต็ม: สองกิโลราคา หนึ่งร้อยบาท",
       "tr": {
        "vi": "Giá gốc: hai cân với giá một trăm bạt",
        "es": "Precio completo: dos kilos por cien bahts",
        "de": "Voller Preis: zwei Kilo für hundert Baht",
        "en": "Full price: two kilos for one hundred baht"
       }
      }
     },
     "e_spaet": {
      "p": {
       "t": "ขอโทษค่ะ ราคานี้เป็นราคาคงที่ค่ะ",
       "tr": {
        "vi": "Xin lỗi anh, giá này là giá cố định.",
        "es": "Lo siento, este precio es fijo.",
        "de": "Tut mir leid, dieser Preis ist fest.",
        "en": "Sorry, this price is fixed."
       },
       "aud": "audio/dlg/chat/th/chat-2256d389d7.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ต่อราคาช้าเกินไป",
       "tr": {
        "vi": "Mặc cả quá muộn",
        "es": "Regateaste demasiado tarde",
        "de": "Zu spät gehandelt",
        "en": "Haggled too late"
       }
      }
     },
     "e_thanhlong": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ซื้อแก้วมังกร",
       "tr": {
        "vi": "Mua thanh long",
        "es": "Compraste pitahaya",
        "de": "Drachenfrucht gekauft",
        "en": "Bought dragon fruit"
       }
      }
     },
     "e_thanhlong_tuete": {
      "p": {
       "t": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/th/chat-46e3c08ec1.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ซื้อแก้วมังกรและได้ถุง",
       "tr": {
        "vi": "Mua thanh long và lấy túi",
        "es": "Compraste pitahaya con bolsa",
        "de": "Drachenfrucht mit Tüte gekauft",
        "en": "Bought dragon fruit with a bag"
       }
      }
     },
     "e_weg": {
      "p": {
       "t": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/th/chat-4b44c7fb8f.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "เดินออกไปเพราะราคาแพงเกินไป",
       "tr": {
        "vi": "Bỏ đi vì giá quá cao",
        "es": "Te fuiste porque era muy caro",
        "de": "Weggegangen, weil der Preis zu hoch war",
        "en": "Left because it was too expensive"
       }
      }
     },
     "e_weg2": {
      "p": {
       "t": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/th/chat-4b44c7fb8f.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ไม่ได้ซื้ออะไร",
       "tr": {
        "vi": "Không mua gì",
        "es": "No compraste nada",
        "de": "Nichts gekauft",
        "en": "Bought nothing"
       }
      }
     }
    },
    "es": {
     "s": {
      "p": {
       "t": "¡Hola! ¿Qué desea comprar?",
       "tr": {
        "vi": "Chào anh! Anh muốn mua gì?",
        "th": "สวัสดีค่ะ รับอะไรดีคะ",
        "de": "Hallo! Was möchten Sie kaufen?",
        "en": "Hello! What would you like to buy?"
       },
       "aud": "audio/dlg/chat/es/chat-d638924970.mp3"
      },
      "c": [
       {
        "t": "¿Cuánto cuesta el kilo de estos mangos?",
        "tr": {
         "vi": "Xoài này bao nhiêu tiền một cân?",
         "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "de": "Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/es/chat-d327be6e07.mp3",
        "next": "m2",
        "k": 0
       },
       {
        "t": "¿Cuánto cuesta el kilo de esta pitahaya?",
        "tr": {
         "vi": "Thanh long này bao nhiêu tiền một cân?",
         "th": "แก้วมังกรนี่กิโลละเท่าไหร่ครับ",
         "de": "Wie viel kostet ein Kilo von dieser Drachenfrucht?",
         "en": "How much is a kilo of this dragon fruit?"
        },
        "aud": "audio/dlg/chat/es/chat-55582ef7d0.mp3",
        "next": "m3",
        "k": 1
       }
      ]
     },
     "m2": {
      "p": {
       "t": "Cinco euros el kilo.",
       "tr": {
        "vi": "Năm euro một cân.",
        "th": "กิโลละห้ายูโรค่ะ",
        "de": "Fünf Euro das Kilo.",
        "en": "Five euros a kilo."
       },
       "aud": "audio/dlg/chat/es/chat-22beaa307b.mp3"
      },
      "c": [
       {
        "t": "Es muy caro. ¿Me lo deja en cuatro euros?",
        "tr": {
         "vi": "Đắt quá. bốn euro được không?",
         "th": "แพงไปครับ สี่ยูโรได้ไหมครับ",
         "de": "Zu teuer. Geht es für vier Euro?",
         "en": "Too expensive. Can you do four euros?"
        },
        "aud": "audio/dlg/chat/es/chat-93f31067cc.mp3",
        "next": "m4",
        "k": 0
       },
       {
        "t": "Vale, deme dos kilos.",
        "tr": {
         "vi": "Được, cho tôi hai cân.",
         "th": "ได้ครับ ขอสองกิโลครับ",
         "de": "Gut, geben Sie mir zwei Kilo.",
         "en": "OK, give me two kilos."
        },
        "aud": "audio/dlg/chat/es/chat-089c0b9d71.mp3",
        "next": "m5",
        "k": 1
       },
       {
        "t": "Es muy caro. ¡Adiós!",
        "tr": {
         "vi": "Đắt quá. Tạm biệt chị!",
         "th": "แพงไปครับ ลาก่อนครับ",
         "de": "Zu teuer. Auf Wiedersehen!",
         "en": "Too expensive. Goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-6c065fdbd5.mp3",
        "next": "e_weg",
        "k": 2
       }
      ]
     },
     "m3": {
      "p": {
       "t": "La pitahaya cuesta tres euros el kilo.",
       "tr": {
        "vi": "Thanh long ba euro một cân.",
        "th": "แก้วมังกรกิโลละสามยูโรค่ะ",
        "de": "Drachenfrucht kostet drei Euro das Kilo.",
        "en": "Dragon fruit is three euros a kilo."
       },
       "aud": "audio/dlg/chat/es/chat-370a1cb1c8.mp3"
      },
      "c": [
       {
        "t": "Deme un kilo de pitahaya.",
        "tr": {
         "vi": "Cho tôi một cân thanh long.",
         "th": "ขอแก้วมังกรหนึ่งกิโลครับ",
         "de": "Geben Sie mir ein Kilo Drachenfrucht.",
         "en": "Give me a kilo of dragon fruit."
        },
        "aud": "audio/dlg/chat/es/chat-48c80ddc1b.mp3",
        "next": "m6",
        "k": 0
       },
       {
        "t": "Entonces compro mangos. ¿Cuánto cuesta el kilo de estos mangos?",
        "tr": {
         "vi": "Vậy tôi mua xoài. Xoài này bao nhiêu tiền một cân?",
         "th": "ถ้าอย่างนั้นผมซื้อมะม่วงครับ มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "de": "Dann kaufe ich Mangos. Wie viel kostet ein Kilo von diesen Mangos?",
         "en": "Then I'll buy mangoes. How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/es/chat-5273ada729.mp3",
        "next": "m2",
        "k": 1
       }
      ]
     },
     "m6": {
      "p": {
       "t": "Aquí está lo suyo. Son tres euros.",
       "tr": {
        "vi": "Của anh đây. Hết ba euro.",
        "th": "นี่ค่ะ สามยูโรค่ะ",
        "de": "Hier ist Ihres. Das macht drei Euro.",
        "en": "Here is yours. That's three euros."
       },
       "aud": "audio/dlg/chat/es/chat-96d5c7b938.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_thanhlong",
        "k": 0
       },
       {
        "t": "Deme una bolsa.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/es/chat-07251f1a53.mp3",
        "next": "m7",
        "k": 1
       }
      ]
     },
     "m7": {
      "p": {
       "t": "Sí, aquí tiene la bolsa.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/es/chat-be379a9c55.mp3"
      },
      "c": [
       {
        "t": "Gracias, ¡adiós!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "de": "Danke, auf Wiedersehen!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-3c6a7a9f92.mp3",
        "next": "e_thanhlong_tuete",
        "k": 0
       },
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "e_thanhlong",
        "k": 1
       }
      ]
     },
     "m4": {
      "p": {
       "t": "Cuatro euros cincuenta el kilo es mi último precio.",
       "tr": {
        "vi": "Bốn euro rưỡi một cân là giá cuối cùng.",
        "th": "กิโลละสี่ยูโรห้าสิบเซนต์เป็นราคาสุดท้ายค่ะ",
        "de": "Vier Euro fünfzig das Kilo ist mein letzter Preis.",
        "en": "Four euros fifty a kilo is my last price."
       },
       "aud": "audio/dlg/chat/es/chat-92e320e725.mp3"
      },
      "c": [
       {
        "t": "Vale, cuatro euros cincuenta. Deme dos kilos.",
        "tr": {
         "vi": "Được, bốn euro rưỡi. Cho tôi hai cân.",
         "th": "ได้ครับ สี่ยูโรห้าสิบเซนต์ ขอสองกิโลครับ",
         "de": "Gut, vier Euro fünfzig. Geben Sie mir zwei Kilo.",
         "en": "OK, four euros fifty. Give me two kilos."
        },
        "aud": "audio/dlg/chat/es/chat-636f35d8ba.mp3",
        "next": "m8",
        "k": 0
       },
       {
        "t": "No, solo cuatro euros.",
        "tr": {
         "vi": "Không, bốn euro thôi.",
         "th": "ไม่ครับ สี่ยูโรเท่านั้นครับ",
         "de": "Nein, nur vier Euro.",
         "en": "No, only four euros."
        },
        "aud": "audio/dlg/chat/es/chat-0cd930468c.mp3",
        "next": "m9",
        "k": 1
       },
       {
        "t": "Entonces no compro. ¡Adiós!",
        "tr": {
         "vi": "Vậy tôi không mua. Tạm biệt chị!",
         "th": "ถ้าอย่างนั้นผมไม่ซื้อครับ ลาก่อนครับ",
         "de": "Dann kaufe ich nicht. Auf Wiedersehen!",
         "en": "Then I won't buy. Goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-ff49cef17a.mp3",
        "next": "e_weg2",
        "k": 2
       }
      ]
     },
     "m9": {
      "p": {
       "t": "Está bien, cuatro euros el kilo. ¿Cuántos kilos toma?",
       "tr": {
        "vi": "Thôi được, bốn euro một cân. Anh lấy mấy cân?",
        "th": "ก็ได้ค่ะ กิโลละสี่ยูโรค่ะ รับกี่กิโลคะ",
        "de": "Na gut, vier Euro das Kilo. Wie viele Kilo nehmen Sie?",
        "en": "All right, four euros a kilo. How many kilos do you take?"
       },
       "aud": "audio/dlg/chat/es/chat-e0436663c7.mp3"
      },
      "c": [
       {
        "t": "Deme dos kilos.",
        "tr": {
         "vi": "Cho tôi hai cân.",
         "th": "ขอสองกิโลครับ",
         "de": "Geben Sie mir zwei Kilo.",
         "en": "Give me two kilos."
        },
        "aud": "audio/dlg/chat/es/chat-4bf38b85e7.mp3",
        "next": "m10",
        "k": 0
       },
       {
        "t": "Deme un kilo.",
        "tr": {
         "vi": "Cho tôi một cân.",
         "th": "ขอหนึ่งกิโลครับ",
         "de": "Geben Sie mir ein Kilo.",
         "en": "Give me one kilo."
        },
        "aud": "audio/dlg/chat/es/chat-e89548059f.mp3",
        "next": "m11",
        "k": 1
       }
      ]
     },
     "m10": {
      "p": {
       "t": "Aquí tiene sus dos kilos. Son ocho euros.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết tám euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดแปดยูโรค่ะ",
        "de": "Hier sind Ihre zwei Kilo. Das macht acht Euro.",
        "en": "Here are your two kilos. That's eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-21ba973906.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_guter_preis",
        "k": 0
       },
       {
        "t": "Deme una bolsa.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/es/chat-07251f1a53.mp3",
        "next": "m12",
        "k": 1
       }
      ]
     },
     "m12": {
      "p": {
       "t": "Sí, aquí tiene la bolsa. Son ocho euros.",
       "tr": {
        "vi": "Vâng, túi đây ạ. Hết tám euro.",
        "th": "ได้ค่ะ นี่ถุงค่ะ ทั้งหมดแปดยูโรค่ะ",
        "de": "Ja, hier ist die Tüte. Das macht acht Euro.",
        "en": "Yes, here is the bag. That's eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-f7b9947ee6.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. Gracias, ¡adiós!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị, tạm biệt chị!",
         "th": "นี่เงินครับ ขอบคุณครับ ลาก่อนครับ",
         "de": "Hier ist das Geld. Danke, auf Wiedersehen!",
         "en": "Here is the money. Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/es/chat-b58b606a7a.mp3",
        "next": "e_guter_preis_tuete",
        "k": 0
       },
       {
        "t": "Vende muy barato, ¡gracias!",
        "tr": {
         "vi": "Chị bán rẻ quá, cảm ơn chị!",
         "th": "ขายถูกมากครับ ขอบคุณครับ",
         "de": "Sie verkaufen sehr günstig, danke!",
         "en": "You sell very cheaply, thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-1fdb8f3a0f.mp3",
        "next": "e_guter_preis",
        "k": 1
       }
      ]
     },
     "m11": {
      "p": {
       "t": "Aquí tiene su kilo. Son cuatro euros.",
       "tr": {
        "vi": "Một cân của anh đây. Hết bốn euro.",
        "th": "นี่หนึ่งกิโลของคุณค่ะ สี่ยูโรค่ะ",
        "de": "Hier ist Ihr Kilo. Das macht vier Euro.",
        "en": "Here is your kilo. That's four euros."
       },
       "aud": "audio/dlg/chat/es/chat-4f6e2681c9.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_ein_kilo",
        "k": 0
       },
       {
        "t": "Deme un kilo más.",
        "tr": {
         "vi": "Cho tôi thêm một cân.",
         "th": "ขอเพิ่มอีกหนึ่งกิโลครับ",
         "de": "Geben Sie mir noch ein Kilo.",
         "en": "Give me one more kilo."
        },
        "aud": "audio/dlg/chat/es/chat-327124309f.mp3",
        "next": "m10",
        "k": 1
       }
      ]
     },
     "m8": {
      "p": {
       "t": "Aquí tiene sus dos kilos. Son nueve euros.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết chín euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดเก้ายูโรค่ะ",
        "de": "Hier sind Ihre zwei Kilo. Das macht neun Euro.",
        "en": "Here are your two kilos. That's nine euros."
       },
       "aud": "audio/dlg/chat/es/chat-842c38042a.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Deme una bolsa.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "de": "Geben Sie mir eine Tüte.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/es/chat-07251f1a53.mp3",
        "next": "m13",
        "k": 1
       }
      ]
     },
     "m13": {
      "p": {
       "t": "Sí, aquí tiene la bolsa.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "de": "Ja, hier ist die Tüte.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/es/chat-be379a9c55.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "¡Gracias, hasta la próxima!",
        "tr": {
         "vi": "Cảm ơn chị, hẹn gặp lại!",
         "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
         "de": "Danke, bis zum nächsten Mal!",
         "en": "Thank you, see you next time!"
        },
        "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3",
        "next": "m14",
        "k": 1
       }
      ]
     },
     "m14": {
      "p": {
       "t": "Son nueve euros. ¿Paga en efectivo?",
       "tr": {
        "vi": "Hết chín euro. Anh trả tiền mặt nhé?",
        "th": "ทั้งหมดเก้ายูโรค่ะ จ่ายเงินสดไหมคะ",
        "de": "Das macht neun Euro. Zahlen Sie bar?",
        "en": "That's nine euros. Are you paying in cash?"
       },
       "aud": "audio/dlg/chat/es/chat-2a75d8e373.mp3"
      },
      "c": [
       {
        "t": "Sí, aquí tiene el dinero.",
        "tr": {
         "vi": "Vâng, đây là tiền.",
         "th": "ครับ นี่เงินครับ",
         "de": "Ja, hier ist das Geld.",
         "en": "Yes, here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-55c5c2b4fd.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "e_mittel_karte",
        "k": 1
       }
      ]
     },
     "m5": {
      "p": {
       "t": "Aquí tiene sus dos kilos. Son diez euros.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết mười euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดสิบยูโรค่ะ",
        "de": "Hier sind Ihre zwei Kilo. Das macht zehn Euro.",
        "en": "Here are your two kilos. That's ten euros."
       },
       "aud": "audio/dlg/chat/es/chat-3a694246b5.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "de": "Hier ist das Geld.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/es/chat-815862993a.mp3",
        "next": "e_voller_preis",
        "k": 0
       },
       {
        "t": "Es muy caro. ¿Me hace un descuento?",
        "tr": {
         "vi": "Đắt quá. Bớt cho tôi được không?",
         "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
         "de": "Zu teuer. Machen Sie mir einen Rabatt?",
         "en": "Too expensive. Can you give me a discount?"
        },
        "aud": "audio/dlg/chat/es/chat-c59c25f35d.mp3",
        "next": "e_spaet",
        "k": 1
       }
      ]
     },
     "e_guter_preis": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Buen precio: dos kilos por ocho euros",
       "tr": {
        "vi": "Giá tốt: hai cân với giá tám euro",
        "th": "ราคาดี: สองกิโลราคา แปดยูโร",
        "de": "Guter Preis: zwei Kilo für acht Euro",
        "en": "Good price: two kilos for eight euros"
       }
      }
     },
     "e_guter_preis_tuete": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Buen precio y una bolsa",
       "tr": {
        "vi": "Giá tốt và có túi",
        "th": "ราคาดีและได้ถุง",
        "de": "Guter Preis und eine Tüte",
        "en": "Good price and a bag"
       }
      }
     },
     "e_ein_kilo": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Buen precio: un kilo por cuatro euros",
       "tr": {
        "vi": "Giá tốt: một cân với giá bốn euro",
        "th": "ราคาดี: หนึ่งกิโลราคา สี่ยูโร",
        "de": "Guter Preis: ein Kilo für vier Euro",
        "en": "Good price: one kilo for four euros"
       }
      }
     },
     "e_mittel": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Precio medio: dos kilos por nueve euros",
       "tr": {
        "vi": "Giá trung bình: hai cân với giá chín euro",
        "th": "ราคากลาง ๆ: สองกิโลราคา เก้ายูโร",
        "de": "Mittlerer Preis: zwei Kilo für neun Euro",
        "en": "Middle price: two kilos for nine euros"
       }
      }
     },
     "e_mittel_karte": {
      "p": {
       "t": "Aquí solo aceptamos efectivo.",
       "tr": {
        "vi": "Ở đây chỉ nhận tiền mặt thôi ạ.",
        "th": "ที่นี่รับเฉพาะเงินสดนะคะ",
        "de": "Hier nehmen wir nur Bargeld.",
        "en": "We only take cash here."
       },
       "aud": "audio/dlg/chat/es/chat-a950838cee.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Precio medio, pagado en efectivo",
       "tr": {
        "vi": "Giá trung bình, trả tiền mặt",
        "th": "ราคากลาง ๆ จ่ายเงินสด",
        "de": "Mittlerer Preis, bar bezahlt",
        "en": "Middle price, paid in cash"
       }
      }
     },
     "e_voller_preis": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Precio completo: dos kilos por diez euros",
       "tr": {
        "vi": "Giá gốc: hai cân với giá mười euro",
        "th": "ราคาเต็ม: สองกิโลราคา สิบยูโร",
        "de": "Voller Preis: zwei Kilo für zehn Euro",
        "en": "Full price: two kilos for ten euros"
       }
      }
     },
     "e_spaet": {
      "p": {
       "t": "Lo siento, este precio es fijo.",
       "tr": {
        "vi": "Xin lỗi anh, giá này là giá cố định.",
        "th": "ขอโทษค่ะ ราคานี้เป็นราคาคงที่ค่ะ",
        "de": "Tut mir leid, dieser Preis ist fest.",
        "en": "Sorry, this price is fixed."
       },
       "aud": "audio/dlg/chat/es/chat-42acd722b8.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Regateaste demasiado tarde",
       "tr": {
        "vi": "Mặc cả quá muộn",
        "th": "ต่อราคาช้าเกินไป",
        "de": "Zu spät gehandelt",
        "en": "Haggled too late"
       }
      }
     },
     "e_thanhlong": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Compraste pitahaya",
       "tr": {
        "vi": "Mua thanh long",
        "th": "ซื้อแก้วมังกร",
        "de": "Drachenfrucht gekauft",
        "en": "Bought dragon fruit"
       }
      }
     },
     "e_thanhlong_tuete": {
      "p": {
       "t": "¡Gracias, hasta la próxima!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "de": "Danke, bis zum nächsten Mal!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/es/chat-afc9036a6a.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Compraste pitahaya con bolsa",
       "tr": {
        "vi": "Mua thanh long và lấy túi",
        "th": "ซื้อแก้วมังกรและได้ถุง",
        "de": "Drachenfrucht mit Tüte gekauft",
        "en": "Bought dragon fruit with a bag"
       }
      }
     },
     "e_weg": {
      "p": {
       "t": "¡Adiós, vuelva la próxima vez!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/es/chat-e0fcda4c89.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Te fuiste porque era muy caro",
       "tr": {
        "vi": "Bỏ đi vì giá quá cao",
        "th": "เดินออกไปเพราะราคาแพงเกินไป",
        "de": "Weggegangen, weil der Preis zu hoch war",
        "en": "Left because it was too expensive"
       }
      }
     },
     "e_weg2": {
      "p": {
       "t": "¡Adiós, vuelva la próxima vez!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/es/chat-e0fcda4c89.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No compraste nada",
       "tr": {
        "vi": "Không mua gì",
        "th": "ไม่ได้ซื้ออะไร",
        "de": "Nichts gekauft",
        "en": "Bought nothing"
       }
      }
     }
    },
    "de": {
     "s": {
      "p": {
       "t": "Hallo! Was möchten Sie kaufen?",
       "tr": {
        "vi": "Chào anh! Anh muốn mua gì?",
        "th": "สวัสดีค่ะ รับอะไรดีคะ",
        "es": "¡Hola! ¿Qué desea comprar?",
        "en": "Hello! What would you like to buy?"
       },
       "aud": "audio/dlg/chat/de/chat-fcd97f51b9.mp3"
      },
      "c": [
       {
        "t": "Wie viel kostet ein Kilo von diesen Mangos?",
        "tr": {
         "vi": "Xoài này bao nhiêu tiền một cân?",
         "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de estos mangos?",
         "en": "How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/de/chat-1388c007cf.mp3",
        "next": "m2",
        "k": 0
       },
       {
        "t": "Wie viel kostet ein Kilo von dieser Drachenfrucht?",
        "tr": {
         "vi": "Thanh long này bao nhiêu tiền một cân?",
         "th": "แก้วมังกรนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de esta pitahaya?",
         "en": "How much is a kilo of this dragon fruit?"
        },
        "aud": "audio/dlg/chat/de/chat-9f5f0fbd78.mp3",
        "next": "m3",
        "k": 1
       }
      ]
     },
     "m2": {
      "p": {
       "t": "Fünf Euro das Kilo.",
       "tr": {
        "vi": "Năm euro một cân.",
        "th": "กิโลละห้ายูโรค่ะ",
        "es": "Cinco euros el kilo.",
        "en": "Five euros a kilo."
       },
       "aud": "audio/dlg/chat/de/chat-5eb63a8023.mp3"
      },
      "c": [
       {
        "t": "Zu teuer. Geht es für vier Euro?",
        "tr": {
         "vi": "Đắt quá. bốn euro được không?",
         "th": "แพงไปครับ สี่ยูโรได้ไหมครับ",
         "es": "Es muy caro. ¿Me lo deja en cuatro euros?",
         "en": "Too expensive. Can you do four euros?"
        },
        "aud": "audio/dlg/chat/de/chat-d7b5f5a7db.mp3",
        "next": "m4",
        "k": 0
       },
       {
        "t": "Gut, geben Sie mir zwei Kilo.",
        "tr": {
         "vi": "Được, cho tôi hai cân.",
         "th": "ได้ครับ ขอสองกิโลครับ",
         "es": "Vale, deme dos kilos.",
         "en": "OK, give me two kilos."
        },
        "aud": "audio/dlg/chat/de/chat-d45cb55969.mp3",
        "next": "m5",
        "k": 1
       },
       {
        "t": "Zu teuer. Auf Wiedersehen!",
        "tr": {
         "vi": "Đắt quá. Tạm biệt chị!",
         "th": "แพงไปครับ ลาก่อนครับ",
         "es": "Es muy caro. ¡Adiós!",
         "en": "Too expensive. Goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-4401a7bf85.mp3",
        "next": "e_weg",
        "k": 2
       }
      ]
     },
     "m3": {
      "p": {
       "t": "Drachenfrucht kostet drei Euro das Kilo.",
       "tr": {
        "vi": "Thanh long ba euro một cân.",
        "th": "แก้วมังกรกิโลละสามยูโรค่ะ",
        "es": "La pitahaya cuesta tres euros el kilo.",
        "en": "Dragon fruit is three euros a kilo."
       },
       "aud": "audio/dlg/chat/de/chat-cae46ad824.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir ein Kilo Drachenfrucht.",
        "tr": {
         "vi": "Cho tôi một cân thanh long.",
         "th": "ขอแก้วมังกรหนึ่งกิโลครับ",
         "es": "Deme un kilo de pitahaya.",
         "en": "Give me a kilo of dragon fruit."
        },
        "aud": "audio/dlg/chat/de/chat-054656aa1a.mp3",
        "next": "m6",
        "k": 0
       },
       {
        "t": "Dann kaufe ich Mangos. Wie viel kostet ein Kilo von diesen Mangos?",
        "tr": {
         "vi": "Vậy tôi mua xoài. Xoài này bao nhiêu tiền một cân?",
         "th": "ถ้าอย่างนั้นผมซื้อมะม่วงครับ มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "Entonces compro mangos. ¿Cuánto cuesta el kilo de estos mangos?",
         "en": "Then I'll buy mangoes. How much is a kilo of these mangoes?"
        },
        "aud": "audio/dlg/chat/de/chat-691a2e455b.mp3",
        "next": "m2",
        "k": 1
       }
      ]
     },
     "m6": {
      "p": {
       "t": "Hier ist Ihres. Das macht drei Euro.",
       "tr": {
        "vi": "Của anh đây. Hết ba euro.",
        "th": "นี่ค่ะ สามยูโรค่ะ",
        "es": "Aquí está lo suyo. Son tres euros.",
        "en": "Here is yours. That's three euros."
       },
       "aud": "audio/dlg/chat/de/chat-16c9a9f648.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_thanhlong",
        "k": 0
       },
       {
        "t": "Geben Sie mir eine Tüte.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/de/chat-b9a59f2c97.mp3",
        "next": "m7",
        "k": 1
       }
      ]
     },
     "m7": {
      "p": {
       "t": "Ja, hier ist die Tüte.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/de/chat-4c79af8852.mp3"
      },
      "c": [
       {
        "t": "Danke, auf Wiedersehen!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "en": "Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-4a43748c4a.mp3",
        "next": "e_thanhlong_tuete",
        "k": 0
       },
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "e_thanhlong",
        "k": 1
       }
      ]
     },
     "m4": {
      "p": {
       "t": "Vier Euro fünfzig das Kilo ist mein letzter Preis.",
       "tr": {
        "vi": "Bốn euro rưỡi một cân là giá cuối cùng.",
        "th": "กิโลละสี่ยูโรห้าสิบเซนต์เป็นราคาสุดท้ายค่ะ",
        "es": "Cuatro euros cincuenta el kilo es mi último precio.",
        "en": "Four euros fifty a kilo is my last price."
       },
       "aud": "audio/dlg/chat/de/chat-c482824d88.mp3"
      },
      "c": [
       {
        "t": "Gut, vier Euro fünfzig. Geben Sie mir zwei Kilo.",
        "tr": {
         "vi": "Được, bốn euro rưỡi. Cho tôi hai cân.",
         "th": "ได้ครับ สี่ยูโรห้าสิบเซนต์ ขอสองกิโลครับ",
         "es": "Vale, cuatro euros cincuenta. Deme dos kilos.",
         "en": "OK, four euros fifty. Give me two kilos."
        },
        "aud": "audio/dlg/chat/de/chat-1d7665c8be.mp3",
        "next": "m8",
        "k": 0
       },
       {
        "t": "Nein, nur vier Euro.",
        "tr": {
         "vi": "Không, bốn euro thôi.",
         "th": "ไม่ครับ สี่ยูโรเท่านั้นครับ",
         "es": "No, solo cuatro euros.",
         "en": "No, only four euros."
        },
        "aud": "audio/dlg/chat/de/chat-5ce2b3faa3.mp3",
        "next": "m9",
        "k": 1
       },
       {
        "t": "Dann kaufe ich nicht. Auf Wiedersehen!",
        "tr": {
         "vi": "Vậy tôi không mua. Tạm biệt chị!",
         "th": "ถ้าอย่างนั้นผมไม่ซื้อครับ ลาก่อนครับ",
         "es": "Entonces no compro. ¡Adiós!",
         "en": "Then I won't buy. Goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-1e44f3249b.mp3",
        "next": "e_weg2",
        "k": 2
       }
      ]
     },
     "m9": {
      "p": {
       "t": "Na gut, vier Euro das Kilo. Wie viele Kilo nehmen Sie?",
       "tr": {
        "vi": "Thôi được, bốn euro một cân. Anh lấy mấy cân?",
        "th": "ก็ได้ค่ะ กิโลละสี่ยูโรค่ะ รับกี่กิโลคะ",
        "es": "Está bien, cuatro euros el kilo. ¿Cuántos kilos toma?",
        "en": "All right, four euros a kilo. How many kilos do you take?"
       },
       "aud": "audio/dlg/chat/de/chat-8792a73969.mp3"
      },
      "c": [
       {
        "t": "Geben Sie mir zwei Kilo.",
        "tr": {
         "vi": "Cho tôi hai cân.",
         "th": "ขอสองกิโลครับ",
         "es": "Deme dos kilos.",
         "en": "Give me two kilos."
        },
        "aud": "audio/dlg/chat/de/chat-db00efbb4a.mp3",
        "next": "m10",
        "k": 0
       },
       {
        "t": "Geben Sie mir ein Kilo.",
        "tr": {
         "vi": "Cho tôi một cân.",
         "th": "ขอหนึ่งกิโลครับ",
         "es": "Deme un kilo.",
         "en": "Give me one kilo."
        },
        "aud": "audio/dlg/chat/de/chat-d210e96e49.mp3",
        "next": "m11",
        "k": 1
       }
      ]
     },
     "m10": {
      "p": {
       "t": "Hier sind Ihre zwei Kilo. Das macht acht Euro.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết tám euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดแปดยูโรค่ะ",
        "es": "Aquí tiene sus dos kilos. Son ocho euros.",
        "en": "Here are your two kilos. That's eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-6615be5267.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_guter_preis",
        "k": 0
       },
       {
        "t": "Geben Sie mir eine Tüte.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/de/chat-b9a59f2c97.mp3",
        "next": "m12",
        "k": 1
       }
      ]
     },
     "m12": {
      "p": {
       "t": "Ja, hier ist die Tüte. Das macht acht Euro.",
       "tr": {
        "vi": "Vâng, túi đây ạ. Hết tám euro.",
        "th": "ได้ค่ะ นี่ถุงค่ะ ทั้งหมดแปดยูโรค่ะ",
        "es": "Sí, aquí tiene la bolsa. Son ocho euros.",
        "en": "Yes, here is the bag. That's eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-4bcdf73c5f.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke, auf Wiedersehen!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị, tạm biệt chị!",
         "th": "นี่เงินครับ ขอบคุณครับ ลาก่อนครับ",
         "es": "Aquí tiene el dinero. Gracias, ¡adiós!",
         "en": "Here is the money. Thank you, goodbye!"
        },
        "aud": "audio/dlg/chat/de/chat-08248ca017.mp3",
        "next": "e_guter_preis_tuete",
        "k": 0
       },
       {
        "t": "Sie verkaufen sehr günstig, danke!",
        "tr": {
         "vi": "Chị bán rẻ quá, cảm ơn chị!",
         "th": "ขายถูกมากครับ ขอบคุณครับ",
         "es": "Vende muy barato, ¡gracias!",
         "en": "You sell very cheaply, thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-aa3d67f6eb.mp3",
        "next": "e_guter_preis",
        "k": 1
       }
      ]
     },
     "m11": {
      "p": {
       "t": "Hier ist Ihr Kilo. Das macht vier Euro.",
       "tr": {
        "vi": "Một cân của anh đây. Hết bốn euro.",
        "th": "นี่หนึ่งกิโลของคุณค่ะ สี่ยูโรค่ะ",
        "es": "Aquí tiene su kilo. Son cuatro euros.",
        "en": "Here is your kilo. That's four euros."
       },
       "aud": "audio/dlg/chat/de/chat-6e160251a1.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_ein_kilo",
        "k": 0
       },
       {
        "t": "Geben Sie mir noch ein Kilo.",
        "tr": {
         "vi": "Cho tôi thêm một cân.",
         "th": "ขอเพิ่มอีกหนึ่งกิโลครับ",
         "es": "Deme un kilo más.",
         "en": "Give me one more kilo."
        },
        "aud": "audio/dlg/chat/de/chat-eb60ce3010.mp3",
        "next": "m10",
        "k": 1
       }
      ]
     },
     "m8": {
      "p": {
       "t": "Hier sind Ihre zwei Kilo. Das macht neun Euro.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết chín euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดเก้ายูโรค่ะ",
        "es": "Aquí tiene sus dos kilos. Son nueve euros.",
        "en": "Here are your two kilos. That's nine euros."
       },
       "aud": "audio/dlg/chat/de/chat-fa76f1e6b2.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Geben Sie mir eine Tüte.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "en": "Give me a bag."
        },
        "aud": "audio/dlg/chat/de/chat-b9a59f2c97.mp3",
        "next": "m13",
        "k": 1
       }
      ]
     },
     "m13": {
      "p": {
       "t": "Ja, hier ist die Tüte.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "en": "Yes, here is the bag."
       },
       "aud": "audio/dlg/chat/de/chat-4c79af8852.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Danke, bis zum nächsten Mal!",
        "tr": {
         "vi": "Cảm ơn chị, hẹn gặp lại!",
         "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
         "es": "¡Gracias, hasta la próxima!",
         "en": "Thank you, see you next time!"
        },
        "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3",
        "next": "m14",
        "k": 1
       }
      ]
     },
     "m14": {
      "p": {
       "t": "Das macht neun Euro. Zahlen Sie bar?",
       "tr": {
        "vi": "Hết chín euro. Anh trả tiền mặt nhé?",
        "th": "ทั้งหมดเก้ายูโรค่ะ จ่ายเงินสดไหมคะ",
        "es": "Son nueve euros. ¿Paga en efectivo?",
        "en": "That's nine euros. Are you paying in cash?"
       },
       "aud": "audio/dlg/chat/de/chat-675b9bd88c.mp3"
      },
      "c": [
       {
        "t": "Ja, hier ist das Geld.",
        "tr": {
         "vi": "Vâng, đây là tiền.",
         "th": "ครับ นี่เงินครับ",
         "es": "Sí, aquí tiene el dinero.",
         "en": "Yes, here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-b8dd5abef4.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "e_mittel_karte",
        "k": 1
       }
      ]
     },
     "m5": {
      "p": {
       "t": "Hier sind Ihre zwei Kilo. Das macht zehn Euro.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết mười euro.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดสิบยูโรค่ะ",
        "es": "Aquí tiene sus dos kilos. Son diez euros.",
        "en": "Here are your two kilos. That's ten euros."
       },
       "aud": "audio/dlg/chat/de/chat-d6d155f34b.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "en": "Here is the money."
        },
        "aud": "audio/dlg/chat/de/chat-e57cbe87b3.mp3",
        "next": "e_voller_preis",
        "k": 0
       },
       {
        "t": "Zu teuer. Machen Sie mir einen Rabatt?",
        "tr": {
         "vi": "Đắt quá. Bớt cho tôi được không?",
         "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
         "es": "Es muy caro. ¿Me hace un descuento?",
         "en": "Too expensive. Can you give me a discount?"
        },
        "aud": "audio/dlg/chat/de/chat-979c42e4ea.mp3",
        "next": "e_spaet",
        "k": 1
       }
      ]
     },
     "e_guter_preis": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Guter Preis: zwei Kilo für acht Euro",
       "tr": {
        "vi": "Giá tốt: hai cân với giá tám euro",
        "th": "ราคาดี: สองกิโลราคา แปดยูโร",
        "es": "Buen precio: dos kilos por ocho euros",
        "en": "Good price: two kilos for eight euros"
       }
      }
     },
     "e_guter_preis_tuete": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Guter Preis und eine Tüte",
       "tr": {
        "vi": "Giá tốt và có túi",
        "th": "ราคาดีและได้ถุง",
        "es": "Buen precio y una bolsa",
        "en": "Good price and a bag"
       }
      }
     },
     "e_ein_kilo": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Guter Preis: ein Kilo für vier Euro",
       "tr": {
        "vi": "Giá tốt: một cân với giá bốn euro",
        "th": "ราคาดี: หนึ่งกิโลราคา สี่ยูโร",
        "es": "Buen precio: un kilo por cuatro euros",
        "en": "Good price: one kilo for four euros"
       }
      }
     },
     "e_mittel": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Mittlerer Preis: zwei Kilo für neun Euro",
       "tr": {
        "vi": "Giá trung bình: hai cân với giá chín euro",
        "th": "ราคากลาง ๆ: สองกิโลราคา เก้ายูโร",
        "es": "Precio medio: dos kilos por nueve euros",
        "en": "Middle price: two kilos for nine euros"
       }
      }
     },
     "e_mittel_karte": {
      "p": {
       "t": "Hier nehmen wir nur Bargeld.",
       "tr": {
        "vi": "Ở đây chỉ nhận tiền mặt thôi ạ.",
        "th": "ที่นี่รับเฉพาะเงินสดนะคะ",
        "es": "Aquí solo aceptamos efectivo.",
        "en": "We only take cash here."
       },
       "aud": "audio/dlg/chat/de/chat-9ad25343ff.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Mittlerer Preis, bar bezahlt",
       "tr": {
        "vi": "Giá trung bình, trả tiền mặt",
        "th": "ราคากลาง ๆ จ่ายเงินสด",
        "es": "Precio medio, pagado en efectivo",
        "en": "Middle price, paid in cash"
       }
      }
     },
     "e_voller_preis": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Voller Preis: zwei Kilo für zehn Euro",
       "tr": {
        "vi": "Giá gốc: hai cân với giá mười euro",
        "th": "ราคาเต็ม: สองกิโลราคา สิบยูโร",
        "es": "Precio completo: dos kilos por diez euros",
        "en": "Full price: two kilos for ten euros"
       }
      }
     },
     "e_spaet": {
      "p": {
       "t": "Tut mir leid, dieser Preis ist fest.",
       "tr": {
        "vi": "Xin lỗi anh, giá này là giá cố định.",
        "th": "ขอโทษค่ะ ราคานี้เป็นราคาคงที่ค่ะ",
        "es": "Lo siento, este precio es fijo.",
        "en": "Sorry, this price is fixed."
       },
       "aud": "audio/dlg/chat/de/chat-e2c5635168.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Zu spät gehandelt",
       "tr": {
        "vi": "Mặc cả quá muộn",
        "th": "ต่อราคาช้าเกินไป",
        "es": "Regateaste demasiado tarde",
        "en": "Haggled too late"
       }
      }
     },
     "e_thanhlong": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Drachenfrucht gekauft",
       "tr": {
        "vi": "Mua thanh long",
        "th": "ซื้อแก้วมังกร",
        "es": "Compraste pitahaya",
        "en": "Bought dragon fruit"
       }
      }
     },
     "e_thanhlong_tuete": {
      "p": {
       "t": "Danke, bis zum nächsten Mal!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "en": "Thank you, see you next time!"
       },
       "aud": "audio/dlg/chat/de/chat-1c31ad6649.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Drachenfrucht mit Tüte gekauft",
       "tr": {
        "vi": "Mua thanh long và lấy túi",
        "th": "ซื้อแก้วมังกรและได้ถุง",
        "es": "Compraste pitahaya con bolsa",
        "en": "Bought dragon fruit with a bag"
       }
      }
     },
     "e_weg": {
      "p": {
       "t": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/de/chat-498a5da8ba.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Weggegangen, weil der Preis zu hoch war",
       "tr": {
        "vi": "Bỏ đi vì giá quá cao",
        "th": "เดินออกไปเพราะราคาแพงเกินไป",
        "es": "Te fuiste porque era muy caro",
        "en": "Left because it was too expensive"
       }
      }
     },
     "e_weg2": {
      "p": {
       "t": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "en": "Goodbye, come again next time!"
       },
       "aud": "audio/dlg/chat/de/chat-498a5da8ba.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Nichts gekauft",
       "tr": {
        "vi": "Không mua gì",
        "th": "ไม่ได้ซื้ออะไร",
        "es": "No compraste nada",
        "en": "Bought nothing"
       }
      }
     }
    },
    "en": {
     "s": {
      "p": {
       "t": "Hello! What would you like to buy?",
       "tr": {
        "vi": "Chào anh! Anh muốn mua gì?",
        "th": "สวัสดีค่ะ รับอะไรดีคะ",
        "es": "¡Hola! ¿Qué desea comprar?",
        "de": "Hallo! Was möchten Sie kaufen?"
       },
       "aud": "audio/dlg/chat/en/chat-b5857024d7.mp3"
      },
      "c": [
       {
        "t": "How much is a kilo of these mangoes?",
        "tr": {
         "vi": "Xoài này bao nhiêu tiền một cân?",
         "th": "มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Wie viel kostet ein Kilo von diesen Mangos?"
        },
        "aud": "audio/dlg/chat/en/chat-83a6c04242.mp3",
        "next": "m2",
        "k": 0
       },
       {
        "t": "How much is a kilo of this dragon fruit?",
        "tr": {
         "vi": "Thanh long này bao nhiêu tiền một cân?",
         "th": "แก้วมังกรนี่กิโลละเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta el kilo de esta pitahaya?",
         "de": "Wie viel kostet ein Kilo von dieser Drachenfrucht?"
        },
        "aud": "audio/dlg/chat/en/chat-2365a4a9c3.mp3",
        "next": "m3",
        "k": 1
       }
      ]
     },
     "m2": {
      "p": {
       "t": "Five dollars a kilo.",
       "tr": {
        "vi": "Năm đô la một cân.",
        "th": "กิโลละห้าดอลลาร์ค่ะ",
        "es": "Cinco dólares el kilo.",
        "de": "Fünf Dollar das Kilo."
       },
       "aud": "audio/dlg/chat/en/chat-6ac5af3696.mp3"
      },
      "c": [
       {
        "t": "Too expensive. Can you do four dollars?",
        "tr": {
         "vi": "Đắt quá. bốn đô la được không?",
         "th": "แพงไปครับ สี่ดอลลาร์ได้ไหมครับ",
         "es": "Es muy caro. ¿Me lo deja en cuatro dólares?",
         "de": "Zu teuer. Geht es für vier Dollar?"
        },
        "aud": "audio/dlg/chat/en/chat-7fce86a76b.mp3",
        "next": "m4",
        "k": 0
       },
       {
        "t": "OK, give me two kilos.",
        "tr": {
         "vi": "Được, cho tôi hai cân.",
         "th": "ได้ครับ ขอสองกิโลครับ",
         "es": "Vale, deme dos kilos.",
         "de": "Gut, geben Sie mir zwei Kilo."
        },
        "aud": "audio/dlg/chat/en/chat-146ae52ac5.mp3",
        "next": "m5",
        "k": 1
       },
       {
        "t": "Too expensive. Goodbye!",
        "tr": {
         "vi": "Đắt quá. Tạm biệt chị!",
         "th": "แพงไปครับ ลาก่อนครับ",
         "es": "Es muy caro. ¡Adiós!",
         "de": "Zu teuer. Auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-b8e4c529ec.mp3",
        "next": "e_weg",
        "k": 2
       }
      ]
     },
     "m3": {
      "p": {
       "t": "Dragon fruit is three dollars a kilo.",
       "tr": {
        "vi": "Thanh long ba đô la một cân.",
        "th": "แก้วมังกรกิโลละสามดอลลาร์ค่ะ",
        "es": "La pitahaya cuesta tres dólares el kilo.",
        "de": "Drachenfrucht kostet drei Dollar das Kilo."
       },
       "aud": "audio/dlg/chat/en/chat-4acffd4ada.mp3"
      },
      "c": [
       {
        "t": "Give me a kilo of dragon fruit.",
        "tr": {
         "vi": "Cho tôi một cân thanh long.",
         "th": "ขอแก้วมังกรหนึ่งกิโลครับ",
         "es": "Deme un kilo de pitahaya.",
         "de": "Geben Sie mir ein Kilo Drachenfrucht."
        },
        "aud": "audio/dlg/chat/en/chat-68b798a634.mp3",
        "next": "m6",
        "k": 0
       },
       {
        "t": "Then I'll buy mangoes. How much is a kilo of these mangoes?",
        "tr": {
         "vi": "Vậy tôi mua xoài. Xoài này bao nhiêu tiền một cân?",
         "th": "ถ้าอย่างนั้นผมซื้อมะม่วงครับ มะม่วงนี่กิโลละเท่าไหร่ครับ",
         "es": "Entonces compro mangos. ¿Cuánto cuesta el kilo de estos mangos?",
         "de": "Dann kaufe ich Mangos. Wie viel kostet ein Kilo von diesen Mangos?"
        },
        "aud": "audio/dlg/chat/en/chat-1348996b25.mp3",
        "next": "m2",
        "k": 1
       }
      ]
     },
     "m6": {
      "p": {
       "t": "Here is yours. That's three dollars.",
       "tr": {
        "vi": "Của anh đây. Hết ba đô la.",
        "th": "นี่ค่ะ สามดอลลาร์ค่ะ",
        "es": "Aquí está lo suyo. Son tres dólares.",
        "de": "Hier ist Ihres. Das macht drei Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-21af4cad75.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_thanhlong",
        "k": 0
       },
       {
        "t": "Give me a bag.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte."
        },
        "aud": "audio/dlg/chat/en/chat-cdaea34194.mp3",
        "next": "m7",
        "k": 1
       }
      ]
     },
     "m7": {
      "p": {
       "t": "Yes, here is the bag.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte."
       },
       "aud": "audio/dlg/chat/en/chat-a9f2705733.mp3"
      },
      "c": [
       {
        "t": "Thank you, goodbye!",
        "tr": {
         "vi": "Cảm ơn chị, tạm biệt chị!",
         "th": "ขอบคุณครับ ลาก่อนครับ",
         "es": "Gracias, ¡adiós!",
         "de": "Danke, auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-15986166e4.mp3",
        "next": "e_thanhlong_tuete",
        "k": 0
       },
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "e_thanhlong",
        "k": 1
       }
      ]
     },
     "m4": {
      "p": {
       "t": "Four dollars fifty a kilo is my last price.",
       "tr": {
        "vi": "Bốn đô la rưỡi một cân là giá cuối cùng.",
        "th": "กิโลละสี่ดอลลาร์ห้าสิบเซนต์เป็นราคาสุดท้ายค่ะ",
        "es": "Cuatro dólares cincuenta el kilo es mi último precio.",
        "de": "Vier Dollar fünfzig das Kilo ist mein letzter Preis."
       },
       "aud": "audio/dlg/chat/en/chat-70e2989458.mp3"
      },
      "c": [
       {
        "t": "OK, four dollars fifty. Give me two kilos.",
        "tr": {
         "vi": "Được, bốn đô la rưỡi. Cho tôi hai cân.",
         "th": "ได้ครับ สี่ดอลลาร์ห้าสิบเซนต์ ขอสองกิโลครับ",
         "es": "Vale, cuatro dólares cincuenta. Deme dos kilos.",
         "de": "Gut, vier Dollar fünfzig. Geben Sie mir zwei Kilo."
        },
        "aud": "audio/dlg/chat/en/chat-d5df9a384b.mp3",
        "next": "m8",
        "k": 0
       },
       {
        "t": "No, only four dollars.",
        "tr": {
         "vi": "Không, bốn đô la thôi.",
         "th": "ไม่ครับ สี่ดอลลาร์เท่านั้นครับ",
         "es": "No, solo cuatro dólares.",
         "de": "Nein, nur vier Dollar."
        },
        "aud": "audio/dlg/chat/en/chat-c45de8a13c.mp3",
        "next": "m9",
        "k": 1
       },
       {
        "t": "Then I won't buy. Goodbye!",
        "tr": {
         "vi": "Vậy tôi không mua. Tạm biệt chị!",
         "th": "ถ้าอย่างนั้นผมไม่ซื้อครับ ลาก่อนครับ",
         "es": "Entonces no compro. ¡Adiós!",
         "de": "Dann kaufe ich nicht. Auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-9232326482.mp3",
        "next": "e_weg2",
        "k": 2
       }
      ]
     },
     "m9": {
      "p": {
       "t": "All right, four dollars a kilo. How many kilos do you take?",
       "tr": {
        "vi": "Thôi được, bốn đô la một cân. Anh lấy mấy cân?",
        "th": "ก็ได้ค่ะ กิโลละสี่ดอลลาร์ค่ะ รับกี่กิโลคะ",
        "es": "Está bien, cuatro dólares el kilo. ¿Cuántos kilos toma?",
        "de": "Na gut, vier Dollar das Kilo. Wie viele Kilo nehmen Sie?"
       },
       "aud": "audio/dlg/chat/en/chat-8e53f2561e.mp3"
      },
      "c": [
       {
        "t": "Give me two kilos.",
        "tr": {
         "vi": "Cho tôi hai cân.",
         "th": "ขอสองกิโลครับ",
         "es": "Deme dos kilos.",
         "de": "Geben Sie mir zwei Kilo."
        },
        "aud": "audio/dlg/chat/en/chat-2ca9beb5b6.mp3",
        "next": "m10",
        "k": 0
       },
       {
        "t": "Give me one kilo.",
        "tr": {
         "vi": "Cho tôi một cân.",
         "th": "ขอหนึ่งกิโลครับ",
         "es": "Deme un kilo.",
         "de": "Geben Sie mir ein Kilo."
        },
        "aud": "audio/dlg/chat/en/chat-e831ee3e0f.mp3",
        "next": "m11",
        "k": 1
       }
      ]
     },
     "m10": {
      "p": {
       "t": "Here are your two kilos. That's eight dollars.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết tám đô la.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดแปดดอลลาร์ค่ะ",
        "es": "Aquí tiene sus dos kilos. Son ocho dólares.",
        "de": "Hier sind Ihre zwei Kilo. Das macht acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-2d8ecbf9db.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_guter_preis",
        "k": 0
       },
       {
        "t": "Give me a bag.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte."
        },
        "aud": "audio/dlg/chat/en/chat-cdaea34194.mp3",
        "next": "m12",
        "k": 1
       }
      ]
     },
     "m12": {
      "p": {
       "t": "Yes, here is the bag. That's eight dollars.",
       "tr": {
        "vi": "Vâng, túi đây ạ. Hết tám đô la.",
        "th": "ได้ค่ะ นี่ถุงค่ะ ทั้งหมดแปดดอลลาร์ค่ะ",
        "es": "Sí, aquí tiene la bolsa. Son ocho dólares.",
        "de": "Ja, hier ist die Tüte. Das macht acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-3430438e1e.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you, goodbye!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị, tạm biệt chị!",
         "th": "นี่เงินครับ ขอบคุณครับ ลาก่อนครับ",
         "es": "Aquí tiene el dinero. Gracias, ¡adiós!",
         "de": "Hier ist das Geld. Danke, auf Wiedersehen!"
        },
        "aud": "audio/dlg/chat/en/chat-e9937b50c2.mp3",
        "next": "e_guter_preis_tuete",
        "k": 0
       },
       {
        "t": "You sell very cheaply, thank you!",
        "tr": {
         "vi": "Chị bán rẻ quá, cảm ơn chị!",
         "th": "ขายถูกมากครับ ขอบคุณครับ",
         "es": "Vende muy barato, ¡gracias!",
         "de": "Sie verkaufen sehr günstig, danke!"
        },
        "aud": "audio/dlg/chat/en/chat-a80d3abbfd.mp3",
        "next": "e_guter_preis",
        "k": 1
       }
      ]
     },
     "m11": {
      "p": {
       "t": "Here is your kilo. That's four dollars.",
       "tr": {
        "vi": "Một cân của anh đây. Hết bốn đô la.",
        "th": "นี่หนึ่งกิโลของคุณค่ะ สี่ดอลลาร์ค่ะ",
        "es": "Aquí tiene su kilo. Son cuatro dólares.",
        "de": "Hier ist Ihr Kilo. Das macht vier Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-6513caa380.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_ein_kilo",
        "k": 0
       },
       {
        "t": "Give me one more kilo.",
        "tr": {
         "vi": "Cho tôi thêm một cân.",
         "th": "ขอเพิ่มอีกหนึ่งกิโลครับ",
         "es": "Deme un kilo más.",
         "de": "Geben Sie mir noch ein Kilo."
        },
        "aud": "audio/dlg/chat/en/chat-d56a7217ce.mp3",
        "next": "m10",
        "k": 1
       }
      ]
     },
     "m8": {
      "p": {
       "t": "Here are your two kilos. That's nine dollars.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết chín đô la.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดเก้าดอลลาร์ค่ะ",
        "es": "Aquí tiene sus dos kilos. Son nueve dólares.",
        "de": "Hier sind Ihre zwei Kilo. Das macht neun Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-760d3e382c.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Give me a bag.",
        "tr": {
         "vi": "Chị cho tôi xin một cái túi.",
         "th": "ขอถุงหนึ่งใบครับ",
         "es": "Deme una bolsa.",
         "de": "Geben Sie mir eine Tüte."
        },
        "aud": "audio/dlg/chat/en/chat-cdaea34194.mp3",
        "next": "m13",
        "k": 1
       }
      ]
     },
     "m13": {
      "p": {
       "t": "Yes, here is the bag.",
       "tr": {
        "vi": "Vâng, túi đây ạ.",
        "th": "ได้ค่ะ นี่ถุงค่ะ",
        "es": "Sí, aquí tiene la bolsa.",
        "de": "Ja, hier ist die Tüte."
       },
       "aud": "audio/dlg/chat/en/chat-a9f2705733.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Thank you, see you next time!",
        "tr": {
         "vi": "Cảm ơn chị, hẹn gặp lại!",
         "th": "ขอบคุณครับ แล้วพบกันใหม่ครับ",
         "es": "¡Gracias, hasta la próxima!",
         "de": "Danke, bis zum nächsten Mal!"
        },
        "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3",
        "next": "m14",
        "k": 1
       }
      ]
     },
     "m14": {
      "p": {
       "t": "That's nine dollars. Are you paying in cash?",
       "tr": {
        "vi": "Hết chín đô la. Anh trả tiền mặt nhé?",
        "th": "ทั้งหมดเก้าดอลลาร์ค่ะ จ่ายเงินสดไหมคะ",
        "es": "Son nueve dólares. ¿Paga en efectivo?",
        "de": "Das macht neun Dollar. Zahlen Sie bar?"
       },
       "aud": "audio/dlg/chat/en/chat-fd36479c70.mp3"
      },
      "c": [
       {
        "t": "Yes, here is the money.",
        "tr": {
         "vi": "Vâng, đây là tiền.",
         "th": "ครับ นี่เงินครับ",
         "es": "Sí, aquí tiene el dinero.",
         "de": "Ja, hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-aef21cd837.mp3",
        "next": "e_mittel",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "e_mittel_karte",
        "k": 1
       }
      ]
     },
     "m5": {
      "p": {
       "t": "Here are your two kilos. That's ten dollars.",
       "tr": {
        "vi": "Hai cân của anh đây. Hết mười đô la.",
        "th": "นี่สองกิโลของคุณค่ะ ทั้งหมดสิบดอลลาร์ค่ะ",
        "es": "Aquí tiene sus dos kilos. Son diez dólares.",
        "de": "Hier sind Ihre zwei Kilo. Das macht zehn Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-6b64f02167.mp3"
      },
      "c": [
       {
        "t": "Here is the money.",
        "tr": {
         "vi": "Đây là tiền.",
         "th": "นี่เงินครับ",
         "es": "Aquí tiene el dinero.",
         "de": "Hier ist das Geld."
        },
        "aud": "audio/dlg/chat/en/chat-f6c395d8a0.mp3",
        "next": "e_voller_preis",
        "k": 0
       },
       {
        "t": "Too expensive. Can you give me a discount?",
        "tr": {
         "vi": "Đắt quá. Bớt cho tôi được không?",
         "th": "แพงไปครับ ลดให้หน่อยได้ไหมครับ",
         "es": "Es muy caro. ¿Me hace un descuento?",
         "de": "Zu teuer. Machen Sie mir einen Rabatt?"
        },
        "aud": "audio/dlg/chat/en/chat-68db7c789a.mp3",
        "next": "e_spaet",
        "k": 1
       }
      ]
     },
     "e_guter_preis": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Good price: two kilos for eight dollars",
       "tr": {
        "vi": "Giá tốt: hai cân với giá tám đô la",
        "th": "ราคาดี: สองกิโลราคา แปดดอลลาร์",
        "es": "Buen precio: dos kilos por ocho dólares",
        "de": "Guter Preis: zwei Kilo für acht Dollar"
       }
      }
     },
     "e_guter_preis_tuete": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Good price and a bag",
       "tr": {
        "vi": "Giá tốt và có túi",
        "th": "ราคาดีและได้ถุง",
        "es": "Buen precio y una bolsa",
        "de": "Guter Preis und eine Tüte"
       }
      }
     },
     "e_ein_kilo": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Good price: one kilo for four dollars",
       "tr": {
        "vi": "Giá tốt: một cân với giá bốn đô la",
        "th": "ราคาดี: หนึ่งกิโลราคา สี่ดอลลาร์",
        "es": "Buen precio: un kilo por cuatro dólares",
        "de": "Guter Preis: ein Kilo für vier Dollar"
       }
      }
     },
     "e_mittel": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Middle price: two kilos for nine dollars",
       "tr": {
        "vi": "Giá trung bình: hai cân với giá chín đô la",
        "th": "ราคากลาง ๆ: สองกิโลราคา เก้าดอลลาร์",
        "es": "Precio medio: dos kilos por nueve dólares",
        "de": "Mittlerer Preis: zwei Kilo für neun Dollar"
       }
      }
     },
     "e_mittel_karte": {
      "p": {
       "t": "We only take cash here.",
       "tr": {
        "vi": "Ở đây chỉ nhận tiền mặt thôi ạ.",
        "th": "ที่นี่รับเฉพาะเงินสดนะคะ",
        "es": "Aquí solo aceptamos efectivo.",
        "de": "Hier nehmen wir nur Bargeld."
       },
       "aud": "audio/dlg/chat/en/chat-7ef4cf92e3.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Middle price, paid in cash",
       "tr": {
        "vi": "Giá trung bình, trả tiền mặt",
        "th": "ราคากลาง ๆ จ่ายเงินสด",
        "es": "Precio medio, pagado en efectivo",
        "de": "Mittlerer Preis, bar bezahlt"
       }
      }
     },
     "e_voller_preis": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Full price: two kilos for ten dollars",
       "tr": {
        "vi": "Giá gốc: hai cân với giá mười đô la",
        "th": "ราคาเต็ม: สองกิโลราคา สิบดอลลาร์",
        "es": "Precio completo: dos kilos por diez dólares",
        "de": "Voller Preis: zwei Kilo für zehn Dollar"
       }
      }
     },
     "e_spaet": {
      "p": {
       "t": "Sorry, this price is fixed.",
       "tr": {
        "vi": "Xin lỗi anh, giá này là giá cố định.",
        "th": "ขอโทษค่ะ ราคานี้เป็นราคาคงที่ค่ะ",
        "es": "Lo siento, este precio es fijo.",
        "de": "Tut mir leid, dieser Preis ist fest."
       },
       "aud": "audio/dlg/chat/en/chat-a8915e883d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Haggled too late",
       "tr": {
        "vi": "Mặc cả quá muộn",
        "th": "ต่อราคาช้าเกินไป",
        "es": "Regateaste demasiado tarde",
        "de": "Zu spät gehandelt"
       }
      }
     },
     "e_thanhlong": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Bought dragon fruit",
       "tr": {
        "vi": "Mua thanh long",
        "th": "ซื้อแก้วมังกร",
        "es": "Compraste pitahaya",
        "de": "Drachenfrucht gekauft"
       }
      }
     },
     "e_thanhlong_tuete": {
      "p": {
       "t": "Thank you, see you next time!",
       "tr": {
        "vi": "Cảm ơn anh, hẹn gặp lại!",
        "th": "ขอบคุณค่ะ แล้วพบกันใหม่นะคะ",
        "es": "¡Gracias, hasta la próxima!",
        "de": "Danke, bis zum nächsten Mal!"
       },
       "aud": "audio/dlg/chat/en/chat-5aa40e0270.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Bought dragon fruit with a bag",
       "tr": {
        "vi": "Mua thanh long và lấy túi",
        "th": "ซื้อแก้วมังกรและได้ถุง",
        "es": "Compraste pitahaya con bolsa",
        "de": "Drachenfrucht mit Tüte gekauft"
       }
      }
     },
     "e_weg": {
      "p": {
       "t": "Goodbye, come again next time!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!"
       },
       "aud": "audio/dlg/chat/en/chat-772fe8b9b3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Left because it was too expensive",
       "tr": {
        "vi": "Bỏ đi vì giá quá cao",
        "th": "เดินออกไปเพราะราคาแพงเกินไป",
        "es": "Te fuiste porque era muy caro",
        "de": "Weggegangen, weil der Preis zu hoch war"
       }
      }
     },
     "e_weg2": {
      "p": {
       "t": "Goodbye, come again next time!",
       "tr": {
        "vi": "Tạm biệt anh, lần sau quay lại nhé!",
        "th": "ลาก่อนค่ะ คราวหน้าแวะมาใหม่นะคะ",
        "es": "¡Adiós, vuelva la próxima vez!",
        "de": "Auf Wiedersehen, kommen Sie das nächste Mal wieder!"
       },
       "aud": "audio/dlg/chat/en/chat-772fe8b9b3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Bought nothing",
       "tr": {
        "vi": "Không mua gì",
        "th": "ไม่ได้ซื้ออะไร",
        "es": "No compraste nada",
        "de": "Nichts gekauft"
       }
      }
     }
    }
   }
  },
  {
   "id": "apotheke",
   "ico": "💊",
   "title": {
    "vi": "Ở hiệu thuốc",
    "th": "ที่ร้านขายยา",
    "es": "En la farmacia",
    "de": "In der Apotheke",
    "en": "At the pharmacy"
   },
   "role": {
    "vi": "Dược sĩ",
    "th": "เภสัชกร",
    "es": "Farmacéutica",
    "de": "Apothekerin",
    "en": "Pharmacist"
   },
   "start": "s",
   "byTgt": {
    "vi": {
     "s": {
      "p": {
       "t": "Chào anh! Anh cần gì ạ?",
       "tr": {
        "th": "สวัสดีค่ะ ต้องการอะไรคะ",
        "es": "¡Hola! ¿Qué necesita?",
        "de": "Hallo! Was brauchen Sie?",
        "en": "Hello! What do you need?"
       },
       "aud": "audio/dlg/chat/vi/chat-cf86351288.mp3"
      },
      "c": [
       {
        "t": "Tôi bị đau đầu.",
        "tr": {
         "th": "ผมปวดหัวครับ",
         "es": "Me duele la cabeza.",
         "de": "Ich habe Kopfschmerzen.",
         "en": "I have a headache."
        },
        "aud": "audio/dlg/chat/vi/chat-8d691e8dba.mp3",
        "next": "a2",
        "k": 0
       },
       {
        "t": "Tôi bị đau bụng.",
        "tr": {
         "th": "ผมปวดท้องครับ",
         "es": "Me duele el estómago.",
         "de": "Ich habe Bauchschmerzen.",
         "en": "I have a stomachache."
        },
        "aud": "audio/dlg/chat/vi/chat-f963ad1e66.mp3",
        "next": "a3",
        "k": 1
       }
      ]
     },
     "a2": {
      "p": {
       "t": "Anh bị đau đầu từ bao giờ?",
       "tr": {
        "th": "ปวดหัวตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele la cabeza?",
        "de": "Seit wann haben Sie Kopfschmerzen?",
        "en": "Since when have you had a headache?"
       },
       "aud": "audio/dlg/chat/vi/chat-932aeca4ce.mp3"
      },
      "c": [
       {
        "t": "Từ hôm qua.",
        "tr": {
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/vi/chat-7d6d5adbf4.mp3",
        "next": "a4",
        "k": 0
       },
       {
        "t": "Từ một tuần trước.",
        "tr": {
         "th": "ตั้งแต่หนึ่งสัปดาห์ก่อนครับ",
         "es": "Desde hace una semana.",
         "de": "Seit einer Woche.",
         "en": "Since a week ago."
        },
        "aud": "audio/dlg/chat/vi/chat-9ebf9e9b71.mp3",
        "next": "a5",
        "k": 1
       }
      ]
     },
     "a3": {
      "p": {
       "t": "Anh bị đau bụng từ bao giờ?",
       "tr": {
        "th": "ปวดท้องตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele el estómago?",
        "de": "Seit wann haben Sie Bauchschmerzen?",
        "en": "Since when have you had a stomachache?"
       },
       "aud": "audio/dlg/chat/vi/chat-ac55061464.mp3"
      },
      "c": [
       {
        "t": "Từ sáng nay.",
        "tr": {
         "th": "ตั้งแต่เช้านี้ครับ",
         "es": "Desde esta mañana.",
         "de": "Seit heute Morgen.",
         "en": "Since this morning."
        },
        "aud": "audio/dlg/chat/vi/chat-de3d310163.mp3",
        "next": "a6",
        "k": 0
       },
       {
        "t": "Từ hôm qua.",
        "tr": {
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/vi/chat-7d6d5adbf4.mp3",
        "next": "a7",
        "k": 1
       }
      ]
     },
     "a4": {
      "p": {
       "t": "Anh có bị sốt không?",
       "tr": {
        "th": "มีไข้ไหมคะ",
        "es": "¿Tiene fiebre?",
        "de": "Haben Sie Fieber?",
        "en": "Do you have a fever?"
       },
       "aud": "audio/dlg/chat/vi/chat-d045a59cad.mp3"
      },
      "c": [
       {
        "t": "Có, tôi bị sốt.",
        "tr": {
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/vi/chat-3f1d95bae6.mp3",
        "next": "a8",
        "k": 0
       },
       {
        "t": "Không, tôi không bị sốt.",
        "tr": {
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/vi/chat-c1f3e17454.mp3",
        "next": "a9",
        "k": 1
       }
      ]
     },
     "a5": {
      "p": {
       "t": "Anh đau lâu rồi. Anh nên đi khám bác sĩ.",
       "tr": {
        "th": "ปวดมานานแล้วนะคะ ควรไปหาหมอค่ะ",
        "es": "Le duele desde hace mucho. Debería ir al médico.",
        "de": "Sie haben schon lange Schmerzen. Sie sollten zum Arzt gehen.",
        "en": "You've had pain for a long time. You should see a doctor."
       },
       "aud": "audio/dlg/chat/vi/chat-94816236bf.mp3"
      },
      "c": [
       {
        "t": "Vâng, bệnh viện ở đâu?",
        "tr": {
         "th": "ครับ โรงพยาบาลอยู่ที่ไหนครับ",
         "es": "Sí, ¿dónde está el hospital?",
         "de": "Ja, wo ist das Krankenhaus?",
         "en": "Yes, where is the hospital?"
        },
        "aud": "audio/dlg/chat/vi/chat-f45b555082.mp3",
        "next": "e_arzt",
        "k": 0
       },
       {
        "t": "Tôi muốn mua thuốc trước.",
        "tr": {
         "th": "ผมอยากซื้อยาก่อนครับ",
         "es": "Quiero comprar un medicamento primero.",
         "de": "Ich möchte zuerst ein Medikament kaufen.",
         "en": "I want to buy medicine first."
        },
        "aud": "audio/dlg/chat/vi/chat-c46de81570.mp3",
        "next": "a4",
        "k": 1
       }
      ]
     },
     "a8": {
      "p": {
       "t": "Anh có bị dị ứng thuốc không?",
       "tr": {
        "th": "แพ้ยาไหมคะ",
        "es": "¿Es alérgico a algún medicamento?",
        "de": "Sind Sie gegen ein Medikament allergisch?",
        "en": "Are you allergic to any medicine?"
       },
       "aud": "audio/dlg/chat/vi/chat-8e28a8d383.mp3"
      },
      "c": [
       {
        "t": "Không, tôi không bị dị ứng thuốc.",
        "tr": {
         "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
         "es": "No, no soy alérgico a ningún medicamento.",
         "de": "Nein, ich bin gegen kein Medikament allergisch.",
         "en": "No, I'm not allergic to any medicine."
        },
        "aud": "audio/dlg/chat/vi/chat-00b1c18ee5.mp3",
        "next": "a10",
        "k": 0
       },
       {
        "t": "Có, tôi bị dị ứng thuốc kháng sinh.",
        "tr": {
         "th": "ครับ ผมแพ้ยาปฏิชีวนะครับ",
         "es": "Sí, soy alérgico a los antibióticos.",
         "de": "Ja, ich bin gegen Antibiotika allergisch.",
         "en": "Yes, I'm allergic to antibiotics."
        },
        "aud": "audio/dlg/chat/vi/chat-fbe115d657.mp3",
        "next": "a11",
        "k": 1
       }
      ]
     },
     "a9": {
      "p": {
       "t": "Anh uống thuốc này nhé. Mỗi ngày hai lần, sau khi ăn.",
       "tr": {
        "th": "ทานยานี้นะคะ วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Tome este medicamento. Dos veces al día, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Zweimal am Tag, nach dem Essen.",
        "en": "Take this medicine. Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/vi/chat-663beebc99.mp3"
      },
      "c": [
       {
        "t": "Thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-e783bc587d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Tôi uống mấy lần một ngày?",
        "tr": {
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/vi/chat-f429fd0cfe.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a10": {
      "p": {
       "t": "Anh uống thuốc này nhé. Mỗi lần một viên, sau khi ăn.",
       "tr": {
        "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ด หลังอาหารค่ะ",
        "es": "Tome este medicamento. Una pastilla cada vez, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette, nach dem Essen.",
        "en": "Take this medicine. One tablet each time, after eating."
       },
       "aud": "audio/dlg/chat/vi/chat-6d84449066.mp3"
      },
      "c": [
       {
        "t": "Thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-e783bc587d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Tôi uống mấy lần một ngày?",
        "tr": {
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/vi/chat-f429fd0cfe.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a11": {
      "p": {
       "t": "Vậy tôi đưa anh thuốc khác, không có kháng sinh.",
       "tr": {
        "th": "ถ้าอย่างนั้นจะให้ยาตัวอื่นที่ไม่มีปฏิชีวนะค่ะ",
        "es": "Entonces le doy otro medicamento, sin antibióticos.",
        "de": "Dann gebe ich Ihnen ein anderes Medikament, ohne Antibiotika.",
        "en": "Then I'll give you another medicine, without antibiotics."
       },
       "aud": "audio/dlg/chat/vi/chat-a25a4aad75.mp3"
      },
      "c": [
       {
        "t": "Vâng, thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-d670583873.mp3",
        "next": "a14",
        "k": 0
       },
       {
        "t": "Tôi không muốn uống thuốc.",
        "tr": {
         "th": "ผมไม่อยากทานยาครับ",
         "es": "No quiero tomar medicamentos.",
         "de": "Ich möchte kein Medikament nehmen.",
         "en": "I don't want to take medicine."
        },
        "aud": "audio/dlg/chat/vi/chat-7b8014cb98.mp3",
        "next": "e_kein_medikament",
        "k": 1
       }
      ]
     },
     "a13": {
      "p": {
       "t": "Mỗi ngày hai lần, sau khi ăn.",
       "tr": {
        "th": "วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Dos veces al día, después de comer.",
        "de": "Zweimal am Tag, nach dem Essen.",
        "en": "Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/vi/chat-0fcff6033b.mp3"
      },
      "c": [
       {
        "t": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Verstanden. Wie viel kostet dieses Medikament?",
         "en": "Understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-83f913ecd4.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Tôi uống trước khi ăn được không?",
        "tr": {
         "th": "ทานก่อนอาหารได้ไหมครับ",
         "es": "¿Puedo tomarlo antes de comer?",
         "de": "Kann ich es vor dem Essen nehmen?",
         "en": "Can I take it before eating?"
        },
        "aud": "audio/dlg/chat/vi/chat-678eed25ff.mp3",
        "next": "a15",
        "k": 1
       }
      ]
     },
     "a15": {
      "p": {
       "t": "Không, anh uống sau khi ăn nhé.",
       "tr": {
        "th": "ไม่ได้ค่ะ ทานหลังอาหารนะคะ",
        "es": "No, tómelo después de comer.",
        "de": "Nein, nehmen Sie es nach dem Essen.",
        "en": "No, take it after eating."
       },
       "aud": "audio/dlg/chat/vi/chat-d54a99bc1b.mp3"
      },
      "c": [
       {
        "t": "Vâng, tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ครับ เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Ja, verstanden. Wie viel kostet dieses Medikament?",
         "en": "Yes, understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-e6879b1f7d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Cảm ơn chị.",
        "tr": {
         "th": "ขอบคุณครับ",
         "es": "Gracias.",
         "de": "Danke.",
         "en": "Thank you."
        },
        "aud": "audio/dlg/chat/vi/chat-e65ccef8d2.mp3",
        "next": "a19",
        "k": 1
       }
      ]
     },
     "a19": {
      "p": {
       "t": "Không có gì ạ. Thuốc này sáu mươi nghìn đồng.",
       "tr": {
        "th": "ไม่เป็นไรค่ะ ยานี้หกหมื่นดองค่ะ",
        "es": "De nada. Este medicamento cuesta sesenta mil dongs.",
        "de": "Gern geschehen. Dieses Medikament kostet sechzigtausend Dong.",
        "en": "You're welcome. This medicine costs sixty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-14c571a4f4.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a20": {
      "p": {
       "t": "Không có gì ạ. Thuốc đau bụng này bốn mươi nghìn đồng.",
       "tr": {
        "th": "ไม่เป็นไรค่ะ ยาแก้ปวดท้องนี้สี่หมื่นดองค่ะ",
        "es": "De nada. Este medicamento para el estómago cuesta cuarenta mil dongs.",
        "de": "Gern geschehen. Dieses Medikament gegen Bauchschmerzen kostet vierzigtausend Dong.",
        "en": "You're welcome. This stomachache medicine costs forty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-f7070dceb9.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "a12": {
      "p": {
       "t": "Hết sáu mươi nghìn đồng ạ.",
       "tr": {
        "th": "หกหมื่นดองค่ะ",
        "es": "Son sesenta mil dongs.",
        "de": "Das macht sechzigtausend Dong.",
        "en": "That's sixty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-938148fdbc.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a14": {
      "p": {
       "t": "Thuốc này tám mươi nghìn đồng ạ.",
       "tr": {
        "th": "ยานี้แปดหมื่นดองค่ะ",
        "es": "Este medicamento cuesta ochenta mil dongs.",
        "de": "Dieses Medikament kostet achtzigtausend Dong.",
        "en": "This medicine costs eighty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-329460ba00.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_allergie",
        "k": 0
       },
       {
        "t": "Đắt quá. Có thuốc rẻ hơn không?",
        "tr": {
         "th": "แพงไปครับ มียาที่ถูกกว่าไหมครับ",
         "es": "Es muy caro. ¿Hay un medicamento más barato?",
         "de": "Zu teuer. Gibt es ein billigeres Medikament?",
         "en": "Too expensive. Is there a cheaper medicine?"
        },
        "aud": "audio/dlg/chat/vi/chat-3dffe44058.mp3",
        "next": "a16",
        "k": 1
       }
      ]
     },
     "a16": {
      "p": {
       "t": "Có, thuốc này bốn mươi nghìn đồng ạ.",
       "tr": {
        "th": "มีค่ะ ยานี้สี่หมื่นดองค่ะ",
        "es": "Sí, este medicamento cuesta cuarenta mil dongs.",
        "de": "Ja, dieses Medikament kostet vierzigtausend Dong.",
        "en": "Yes, this medicine costs forty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-ce2abc21cf.mp3"
      },
      "c": [
       {
        "t": "Được, tôi lấy thuốc này.",
        "tr": {
         "th": "ได้ครับ ผมเอาตัวนี้ครับ",
         "es": "Vale, me llevo este medicamento.",
         "de": "Gut, ich nehme dieses Medikament.",
         "en": "OK, I'll take this medicine."
        },
        "aud": "audio/dlg/chat/vi/chat-6d4597047e.mp3",
        "next": "e_billiger",
        "k": 0
       },
       {
        "t": "Thôi, tôi không mua.",
        "tr": {
         "th": "ช่างเถอะครับ ผมไม่ซื้อครับ",
         "es": "Déjelo, no lo compro.",
         "de": "Lassen Sie es, ich kaufe es nicht.",
         "en": "Never mind, I won't buy it."
        },
        "aud": "audio/dlg/chat/vi/chat-a368c65008.mp3",
        "next": "e_nicht_gekauft",
        "k": 1
       }
      ]
     },
     "a6": {
      "p": {
       "t": "Anh uống thuốc này nhé. Mỗi ngày ba lần, trước khi ăn.",
       "tr": {
        "th": "ทานยานี้นะคะ วันละสามครั้ง ก่อนอาหารค่ะ",
        "es": "Tome este medicamento. Tres veces al día, antes de comer.",
        "de": "Nehmen Sie dieses Medikament. Dreimal am Tag, vor dem Essen.",
        "en": "Take this medicine. Three times a day, before eating."
       },
       "aud": "audio/dlg/chat/vi/chat-fa2a2f1875.mp3"
      },
      "c": [
       {
        "t": "Thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-e783bc587d.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Tôi cần kiêng ăn gì không?",
        "tr": {
         "th": "ผมต้องงดอาหารอะไรไหมครับ",
         "es": "¿Tengo que evitar alguna comida?",
         "de": "Muss ich bestimmte Speisen meiden?",
         "en": "Do I need to avoid any food?"
        },
        "aud": "audio/dlg/chat/vi/chat-19b9efda12.mp3",
        "next": "a18",
        "k": 1
       }
      ]
     },
     "a7": {
      "p": {
       "t": "Anh đau từ hôm qua. Anh có bị sốt không?",
       "tr": {
        "th": "ปวดตั้งแต่เมื่อวานนะคะ มีไข้ไหมคะ",
        "es": "Le duele desde ayer. ¿Tiene fiebre?",
        "de": "Sie haben seit gestern Schmerzen. Haben Sie Fieber?",
        "en": "You've had pain since yesterday. Do you have a fever?"
       },
       "aud": "audio/dlg/chat/vi/chat-52b782ec45.mp3"
      },
      "c": [
       {
        "t": "Có, tôi bị sốt.",
        "tr": {
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/vi/chat-3f1d95bae6.mp3",
        "next": "e_bauch_fieber",
        "k": 0
       },
       {
        "t": "Không, tôi không bị sốt.",
        "tr": {
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/vi/chat-c1f3e17454.mp3",
        "next": "a6",
        "k": 1
       }
      ]
     },
     "a18": {
      "p": {
       "t": "Anh không nên ăn đồ cay và đồ dầu mỡ.",
       "tr": {
        "th": "ไม่ควรทานอาหารเผ็ดและอาหารมันค่ะ",
        "es": "No debería comer comida picante ni grasienta.",
        "de": "Sie sollten kein scharfes und kein fettiges Essen essen.",
        "en": "You shouldn't eat spicy or greasy food."
       },
       "aud": "audio/dlg/chat/vi/chat-6e6eb54d8e.mp3"
      },
      "c": [
       {
        "t": "Vâng, thuốc này bao nhiêu tiền?",
        "tr": {
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/vi/chat-d670583873.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Cảm ơn chị, tôi hiểu rồi.",
        "tr": {
         "th": "ขอบคุณครับ เข้าใจแล้วครับ",
         "es": "Gracias, entendido.",
         "de": "Danke, verstanden.",
         "en": "Thank you, understood."
        },
        "aud": "audio/dlg/chat/vi/chat-41fd30e56b.mp3",
        "next": "a20",
        "k": 1
       }
      ]
     },
     "a17": {
      "p": {
       "t": "Hết bốn mươi nghìn đồng ạ.",
       "tr": {
        "th": "สี่หมื่นดองค่ะ",
        "es": "Son cuarenta mil dongs.",
        "de": "Das macht vierzigtausend Dong.",
        "en": "That's forty thousand dong."
       },
       "aud": "audio/dlg/chat/vi/chat-456467797f.mp3"
      },
      "c": [
       {
        "t": "Đây là tiền. Cảm ơn chị!",
        "tr": {
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/vi/chat-1f767c5533.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Tôi trả bằng thẻ được không?",
        "tr": {
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/vi/chat-9ba7498674.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Cảm ơn anh, chúc anh mau khỏe!",
       "tr": {
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-1146b04c5d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Thuốc đau đầu, trả tiền mặt",
       "tr": {
        "th": "ยาแก้ปวดหัว จ่ายเงินสด",
        "es": "Medicamento para el dolor de cabeza, pagado en efectivo",
        "de": "Medikament gegen Kopfschmerzen, bar bezahlt",
        "en": "Headache medicine, paid in cash"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
       "tr": {
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-5ccf950f22.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Thuốc đau đầu, trả bằng thẻ",
       "tr": {
        "th": "ยาแก้ปวดหัว จ่ายด้วยบัตร",
        "es": "Medicamento para el dolor de cabeza, pagado con tarjeta",
        "de": "Medikament gegen Kopfschmerzen, mit Karte bezahlt",
        "en": "Headache medicine, paid by card"
       }
      }
     },
     "e_arzt": {
      "p": {
       "t": "Bệnh viện ở cuối đường này, bên tay phải.",
       "tr": {
        "th": "โรงพยาบาลอยู่สุดถนนนี้ ทางขวามือค่ะ",
        "es": "El hospital está al final de esta calle, a la derecha.",
        "de": "Das Krankenhaus ist am Ende dieser Straße, auf der rechten Seite.",
        "en": "The hospital is at the end of this street, on the right."
       },
       "aud": "audio/dlg/chat/vi/chat-ea20cf6279.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Dược sĩ khuyên bạn đi khám bác sĩ",
       "tr": {
        "th": "เภสัชกรแนะนำให้ไปหาหมอ",
        "es": "La farmacéutica te mandó al médico",
        "de": "Die Apothekerin hat dich zum Arzt geschickt",
        "en": "The pharmacist sent you to the doctor"
       }
      }
     },
     "e_allergie": {
      "p": {
       "t": "Cảm ơn anh, chúc anh mau khỏe!",
       "tr": {
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-1146b04c5d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Thuốc khác vì bạn bị dị ứng",
       "tr": {
        "th": "ยาตัวอื่นเพราะคุณแพ้ยา",
        "es": "Otro medicamento por tu alergia",
        "de": "Anderes Medikament wegen deiner Allergie",
        "en": "A different medicine because of your allergy"
       }
      }
     },
     "e_billiger": {
      "p": {
       "t": "Vâng, của anh đây. Chúc anh mau khỏe!",
       "tr": {
        "th": "ได้ค่ะ นี่ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, aquí está lo suyo. ¡Que se mejore pronto!",
        "de": "Ja, hier ist Ihres. Gute Besserung!",
        "en": "Yes, here is yours. Get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-71ae499561.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Mua thuốc rẻ hơn",
       "tr": {
        "th": "ซื้อยาที่ถูกกว่า",
        "es": "Compraste el medicamento más barato",
        "de": "Das billigere Medikament gekauft",
        "en": "Bought the cheaper medicine"
       }
      }
     },
     "e_nicht_gekauft": {
      "p": {
       "t": "Vâng, tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-ccf59ce14d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Không mua thuốc nào",
       "tr": {
        "th": "ไม่ได้ซื้อยา",
        "es": "No compraste ningún medicamento",
        "de": "Kein Medikament gekauft",
        "en": "Bought no medicine"
       }
      }
     },
     "e_kein_medikament": {
      "p": {
       "t": "Vâng, anh nghỉ ngơi nhiều nhé. Tạm biệt anh!",
       "tr": {
        "th": "ได้ค่ะ พักผ่อนเยอะ ๆ นะคะ ลาก่อนค่ะ",
        "es": "Sí, descanse mucho. ¡Adiós!",
        "de": "Ja, ruhen Sie sich viel aus. Auf Wiedersehen!",
        "en": "Yes, rest a lot. Goodbye!"
       },
       "aud": "audio/dlg/chat/vi/chat-4ee06f318d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Bạn không muốn uống thuốc",
       "tr": {
        "th": "คุณไม่อยากทานยา",
        "es": "No quisiste tomar medicamentos",
        "de": "Du wolltest kein Medikament nehmen",
        "en": "You didn't want to take medicine"
       }
      }
     },
     "e_bauch": {
      "p": {
       "t": "Cảm ơn anh, chúc anh mau khỏe!",
       "tr": {
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-1146b04c5d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Thuốc đau bụng, trả tiền mặt",
       "tr": {
        "th": "ยาแก้ปวดท้อง จ่ายเงินสด",
        "es": "Medicamento para el estómago, pagado en efectivo",
        "de": "Medikament gegen Bauchschmerzen, bar bezahlt",
        "en": "Stomach medicine, paid in cash"
       }
      }
     },
     "e_bauch_karte": {
      "p": {
       "t": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
       "tr": {
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/vi/chat-5ccf950f22.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Thuốc đau bụng, trả bằng thẻ",
       "tr": {
        "th": "ยาแก้ปวดท้อง จ่ายด้วยบัตร",
        "es": "Medicamento para el estómago, pagado con tarjeta",
        "de": "Medikament gegen Bauchschmerzen, mit Karte bezahlt",
        "en": "Stomach medicine, paid by card"
       }
      }
     },
     "e_bauch_fieber": {
      "p": {
       "t": "Đau bụng kèm sốt thì anh nên đi khám bác sĩ.",
       "tr": {
        "th": "ถ้าปวดท้องและมีไข้ ควรไปหาหมอนะคะ",
        "es": "Si le duele el estómago y tiene fiebre, debería ir al médico.",
        "de": "Bei Bauchschmerzen und Fieber sollten Sie zum Arzt gehen.",
        "en": "If you have a stomachache and a fever, you should see a doctor."
       },
       "aud": "audio/dlg/chat/vi/chat-70489e38b5.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Đau bụng kèm sốt: đi khám bác sĩ",
       "tr": {
        "th": "ปวดท้องและมีไข้: ไปหาหมอ",
        "es": "Dolor de estómago con fiebre: al médico",
        "de": "Bauchschmerzen mit Fieber: zum Arzt",
        "en": "Stomachache with fever: see a doctor"
       }
      }
     }
    },
    "th": {
     "s": {
      "p": {
       "t": "สวัสดีค่ะ ต้องการอะไรคะ",
       "tr": {
        "vi": "Chào anh! Anh cần gì ạ?",
        "es": "¡Hola! ¿Qué necesita?",
        "de": "Hallo! Was brauchen Sie?",
        "en": "Hello! What do you need?"
       },
       "aud": "audio/dlg/chat/th/chat-c9af1e02b2.mp3"
      },
      "c": [
       {
        "t": "ผมปวดหัวครับ",
        "tr": {
         "vi": "Tôi bị đau đầu.",
         "es": "Me duele la cabeza.",
         "de": "Ich habe Kopfschmerzen.",
         "en": "I have a headache."
        },
        "aud": "audio/dlg/chat/th/chat-2febb5c67b.mp3",
        "next": "a2",
        "k": 0
       },
       {
        "t": "ผมปวดท้องครับ",
        "tr": {
         "vi": "Tôi bị đau bụng.",
         "es": "Me duele el estómago.",
         "de": "Ich habe Bauchschmerzen.",
         "en": "I have a stomachache."
        },
        "aud": "audio/dlg/chat/th/chat-8e795d8f45.mp3",
        "next": "a3",
        "k": 1
       }
      ]
     },
     "a2": {
      "p": {
       "t": "ปวดหัวตั้งแต่เมื่อไหร่คะ",
       "tr": {
        "vi": "Anh bị đau đầu từ bao giờ?",
        "es": "¿Desde cuándo le duele la cabeza?",
        "de": "Seit wann haben Sie Kopfschmerzen?",
        "en": "Since when have you had a headache?"
       },
       "aud": "audio/dlg/chat/th/chat-9d1d8915bc.mp3"
      },
      "c": [
       {
        "t": "ตั้งแต่เมื่อวานครับ",
        "tr": {
         "vi": "Từ hôm qua.",
         "es": "Desde ayer.",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/th/chat-c9daeb3e72.mp3",
        "next": "a4",
        "k": 0
       },
       {
        "t": "ตั้งแต่หนึ่งสัปดาห์ก่อนครับ",
        "tr": {
         "vi": "Từ một tuần trước.",
         "es": "Desde hace una semana.",
         "de": "Seit einer Woche.",
         "en": "Since a week ago."
        },
        "aud": "audio/dlg/chat/th/chat-f5480f5e60.mp3",
        "next": "a5",
        "k": 1
       }
      ]
     },
     "a3": {
      "p": {
       "t": "ปวดท้องตั้งแต่เมื่อไหร่คะ",
       "tr": {
        "vi": "Anh bị đau bụng từ bao giờ?",
        "es": "¿Desde cuándo le duele el estómago?",
        "de": "Seit wann haben Sie Bauchschmerzen?",
        "en": "Since when have you had a stomachache?"
       },
       "aud": "audio/dlg/chat/th/chat-ccaf4f3547.mp3"
      },
      "c": [
       {
        "t": "ตั้งแต่เช้านี้ครับ",
        "tr": {
         "vi": "Từ sáng nay.",
         "es": "Desde esta mañana.",
         "de": "Seit heute Morgen.",
         "en": "Since this morning."
        },
        "aud": "audio/dlg/chat/th/chat-2266b73ab7.mp3",
        "next": "a6",
        "k": 0
       },
       {
        "t": "ตั้งแต่เมื่อวานครับ",
        "tr": {
         "vi": "Từ hôm qua.",
         "es": "Desde ayer.",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/th/chat-c9daeb3e72.mp3",
        "next": "a7",
        "k": 1
       }
      ]
     },
     "a4": {
      "p": {
       "t": "มีไข้ไหมคะ",
       "tr": {
        "vi": "Anh có bị sốt không?",
        "es": "¿Tiene fiebre?",
        "de": "Haben Sie Fieber?",
        "en": "Do you have a fever?"
       },
       "aud": "audio/dlg/chat/th/chat-2188580747.mp3"
      },
      "c": [
       {
        "t": "ครับ ผมมีไข้ครับ",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/th/chat-0316b2ad66.mp3",
        "next": "a8",
        "k": 0
       },
       {
        "t": "ไม่ครับ ผมไม่มีไข้ครับ",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/th/chat-389f418626.mp3",
        "next": "a9",
        "k": 1
       }
      ]
     },
     "a5": {
      "p": {
       "t": "ปวดมานานแล้วนะคะ ควรไปหาหมอค่ะ",
       "tr": {
        "vi": "Anh đau lâu rồi. Anh nên đi khám bác sĩ.",
        "es": "Le duele desde hace mucho. Debería ir al médico.",
        "de": "Sie haben schon lange Schmerzen. Sie sollten zum Arzt gehen.",
        "en": "You've had pain for a long time. You should see a doctor."
       },
       "aud": "audio/dlg/chat/th/chat-912b42ac41.mp3"
      },
      "c": [
       {
        "t": "ครับ โรงพยาบาลอยู่ที่ไหนครับ",
        "tr": {
         "vi": "Vâng, bệnh viện ở đâu?",
         "es": "Sí, ¿dónde está el hospital?",
         "de": "Ja, wo ist das Krankenhaus?",
         "en": "Yes, where is the hospital?"
        },
        "aud": "audio/dlg/chat/th/chat-c61a087d70.mp3",
        "next": "e_arzt",
        "k": 0
       },
       {
        "t": "ผมอยากซื้อยาก่อนครับ",
        "tr": {
         "vi": "Tôi muốn mua thuốc trước.",
         "es": "Quiero comprar un medicamento primero.",
         "de": "Ich möchte zuerst ein Medikament kaufen.",
         "en": "I want to buy medicine first."
        },
        "aud": "audio/dlg/chat/th/chat-e84ef3858e.mp3",
        "next": "a4",
        "k": 1
       }
      ]
     },
     "a8": {
      "p": {
       "t": "แพ้ยาไหมคะ",
       "tr": {
        "vi": "Anh có bị dị ứng thuốc không?",
        "es": "¿Es alérgico a algún medicamento?",
        "de": "Sind Sie gegen ein Medikament allergisch?",
        "en": "Are you allergic to any medicine?"
       },
       "aud": "audio/dlg/chat/th/chat-86c6f0b5ff.mp3"
      },
      "c": [
       {
        "t": "ไม่ครับ ผมไม่แพ้ยาครับ",
        "tr": {
         "vi": "Không, tôi không bị dị ứng thuốc.",
         "es": "No, no soy alérgico a ningún medicamento.",
         "de": "Nein, ich bin gegen kein Medikament allergisch.",
         "en": "No, I'm not allergic to any medicine."
        },
        "aud": "audio/dlg/chat/th/chat-7e3d0499dc.mp3",
        "next": "a10",
        "k": 0
       },
       {
        "t": "ครับ ผมแพ้ยาปฏิชีวนะครับ",
        "tr": {
         "vi": "Có, tôi bị dị ứng thuốc kháng sinh.",
         "es": "Sí, soy alérgico a los antibióticos.",
         "de": "Ja, ich bin gegen Antibiotika allergisch.",
         "en": "Yes, I'm allergic to antibiotics."
        },
        "aud": "audio/dlg/chat/th/chat-fa48e32ae9.mp3",
        "next": "a11",
        "k": 1
       }
      ]
     },
     "a9": {
      "p": {
       "t": "ทานยานี้นะคะ วันละสองครั้ง หลังอาหารค่ะ",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày hai lần, sau khi ăn.",
        "es": "Tome este medicamento. Dos veces al día, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Zweimal am Tag, nach dem Essen.",
        "en": "Take this medicine. Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/th/chat-5ecc7893aa.mp3"
      },
      "c": [
       {
        "t": "ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-2f0b1be3b0.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "ผมทานวันละกี่ครั้งครับ",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/th/chat-2d72e5f667.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a10": {
      "p": {
       "t": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ด หลังอาหารค่ะ",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi lần một viên, sau khi ăn.",
        "es": "Tome este medicamento. Una pastilla cada vez, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette, nach dem Essen.",
        "en": "Take this medicine. One tablet each time, after eating."
       },
       "aud": "audio/dlg/chat/th/chat-13e9da1056.mp3"
      },
      "c": [
       {
        "t": "ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-2f0b1be3b0.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "ผมทานวันละกี่ครั้งครับ",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/th/chat-2d72e5f667.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a11": {
      "p": {
       "t": "ถ้าอย่างนั้นจะให้ยาตัวอื่นที่ไม่มีปฏิชีวนะค่ะ",
       "tr": {
        "vi": "Vậy tôi đưa anh thuốc khác, không có kháng sinh.",
        "es": "Entonces le doy otro medicamento, sin antibióticos.",
        "de": "Dann gebe ich Ihnen ein anderes Medikament, ohne Antibiotika.",
        "en": "Then I'll give you another medicine, without antibiotics."
       },
       "aud": "audio/dlg/chat/th/chat-3fa886123a.mp3"
      },
      "c": [
       {
        "t": "ครับ ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-ba9bee4ae3.mp3",
        "next": "a14",
        "k": 0
       },
       {
        "t": "ผมไม่อยากทานยาครับ",
        "tr": {
         "vi": "Tôi không muốn uống thuốc.",
         "es": "No quiero tomar medicamentos.",
         "de": "Ich möchte kein Medikament nehmen.",
         "en": "I don't want to take medicine."
        },
        "aud": "audio/dlg/chat/th/chat-793d782841.mp3",
        "next": "e_kein_medikament",
        "k": 1
       }
      ]
     },
     "a13": {
      "p": {
       "t": "วันละสองครั้ง หลังอาหารค่ะ",
       "tr": {
        "vi": "Mỗi ngày hai lần, sau khi ăn.",
        "es": "Dos veces al día, después de comer.",
        "de": "Zweimal am Tag, nach dem Essen.",
        "en": "Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/th/chat-e5f8f01fde.mp3"
      },
      "c": [
       {
        "t": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "es": "Entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Verstanden. Wie viel kostet dieses Medikament?",
         "en": "Understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-389e77f19d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "ทานก่อนอาหารได้ไหมครับ",
        "tr": {
         "vi": "Tôi uống trước khi ăn được không?",
         "es": "¿Puedo tomarlo antes de comer?",
         "de": "Kann ich es vor dem Essen nehmen?",
         "en": "Can I take it before eating?"
        },
        "aud": "audio/dlg/chat/th/chat-609f461dba.mp3",
        "next": "a15",
        "k": 1
       }
      ]
     },
     "a15": {
      "p": {
       "t": "ไม่ได้ค่ะ ทานหลังอาหารนะคะ",
       "tr": {
        "vi": "Không, anh uống sau khi ăn nhé.",
        "es": "No, tómelo después de comer.",
        "de": "Nein, nehmen Sie es nach dem Essen.",
        "en": "No, take it after eating."
       },
       "aud": "audio/dlg/chat/th/chat-253af754e4.mp3"
      },
      "c": [
       {
        "t": "ครับ เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Vâng, tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "es": "Sí, entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Ja, verstanden. Wie viel kostet dieses Medikament?",
         "en": "Yes, understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-44aab31ecf.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "ขอบคุณครับ",
        "tr": {
         "vi": "Cảm ơn chị.",
         "es": "Gracias.",
         "de": "Danke.",
         "en": "Thank you."
        },
        "aud": "audio/dlg/chat/th/chat-183b7d3f85.mp3",
        "next": "a19",
        "k": 1
       }
      ]
     },
     "a19": {
      "p": {
       "t": "ไม่เป็นไรค่ะ ยานี้หกสิบบาทค่ะ",
       "tr": {
        "vi": "Không có gì ạ. Thuốc này sáu mươi bạt.",
        "es": "De nada. Este medicamento cuesta sesenta bahts.",
        "de": "Gern geschehen. Dieses Medikament kostet sechzig Baht.",
        "en": "You're welcome. This medicine costs sixty baht."
       },
       "aud": "audio/dlg/chat/th/chat-850c5d24e5.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a20": {
      "p": {
       "t": "ไม่เป็นไรค่ะ ยาแก้ปวดท้องนี้สี่สิบบาทค่ะ",
       "tr": {
        "vi": "Không có gì ạ. Thuốc đau bụng này bốn mươi bạt.",
        "es": "De nada. Este medicamento para el estómago cuesta cuarenta bahts.",
        "de": "Gern geschehen. Dieses Medikament gegen Bauchschmerzen kostet vierzig Baht.",
        "en": "You're welcome. This stomachache medicine costs forty baht."
       },
       "aud": "audio/dlg/chat/th/chat-e62aa92588.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "a12": {
      "p": {
       "t": "หกสิบบาทค่ะ",
       "tr": {
        "vi": "Hết sáu mươi bạt ạ.",
        "es": "Son sesenta bahts.",
        "de": "Das macht sechzig Baht.",
        "en": "That's sixty baht."
       },
       "aud": "audio/dlg/chat/th/chat-b8ca87c78e.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a14": {
      "p": {
       "t": "ยานี้แปดสิบบาทค่ะ",
       "tr": {
        "vi": "Thuốc này tám mươi bạt ạ.",
        "es": "Este medicamento cuesta ochenta bahts.",
        "de": "Dieses Medikament kostet achtzig Baht.",
        "en": "This medicine costs eighty baht."
       },
       "aud": "audio/dlg/chat/th/chat-40b7455ae2.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_allergie",
        "k": 0
       },
       {
        "t": "แพงไปครับ มียาที่ถูกกว่าไหมครับ",
        "tr": {
         "vi": "Đắt quá. Có thuốc rẻ hơn không?",
         "es": "Es muy caro. ¿Hay un medicamento más barato?",
         "de": "Zu teuer. Gibt es ein billigeres Medikament?",
         "en": "Too expensive. Is there a cheaper medicine?"
        },
        "aud": "audio/dlg/chat/th/chat-14435dd9d1.mp3",
        "next": "a16",
        "k": 1
       }
      ]
     },
     "a16": {
      "p": {
       "t": "มีค่ะ ยานี้สี่สิบบาทค่ะ",
       "tr": {
        "vi": "Có, thuốc này bốn mươi bạt ạ.",
        "es": "Sí, este medicamento cuesta cuarenta bahts.",
        "de": "Ja, dieses Medikament kostet vierzig Baht.",
        "en": "Yes, this medicine costs forty baht."
       },
       "aud": "audio/dlg/chat/th/chat-51893f3c19.mp3"
      },
      "c": [
       {
        "t": "ได้ครับ ผมเอาตัวนี้ครับ",
        "tr": {
         "vi": "Được, tôi lấy thuốc này.",
         "es": "Vale, me llevo este medicamento.",
         "de": "Gut, ich nehme dieses Medikament.",
         "en": "OK, I'll take this medicine."
        },
        "aud": "audio/dlg/chat/th/chat-3c341e18d8.mp3",
        "next": "e_billiger",
        "k": 0
       },
       {
        "t": "ช่างเถอะครับ ผมไม่ซื้อครับ",
        "tr": {
         "vi": "Thôi, tôi không mua.",
         "es": "Déjelo, no lo compro.",
         "de": "Lassen Sie es, ich kaufe es nicht.",
         "en": "Never mind, I won't buy it."
        },
        "aud": "audio/dlg/chat/th/chat-5e6304acaf.mp3",
        "next": "e_nicht_gekauft",
        "k": 1
       }
      ]
     },
     "a6": {
      "p": {
       "t": "ทานยานี้นะคะ วันละสามครั้ง ก่อนอาหารค่ะ",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày ba lần, trước khi ăn.",
        "es": "Tome este medicamento. Tres veces al día, antes de comer.",
        "de": "Nehmen Sie dieses Medikament. Dreimal am Tag, vor dem Essen.",
        "en": "Take this medicine. Three times a day, before eating."
       },
       "aud": "audio/dlg/chat/th/chat-9c398469ec.mp3"
      },
      "c": [
       {
        "t": "ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-2f0b1be3b0.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "ผมต้องงดอาหารอะไรไหมครับ",
        "tr": {
         "vi": "Tôi cần kiêng ăn gì không?",
         "es": "¿Tengo que evitar alguna comida?",
         "de": "Muss ich bestimmte Speisen meiden?",
         "en": "Do I need to avoid any food?"
        },
        "aud": "audio/dlg/chat/th/chat-3db89e3361.mp3",
        "next": "a18",
        "k": 1
       }
      ]
     },
     "a7": {
      "p": {
       "t": "ปวดตั้งแต่เมื่อวานนะคะ มีไข้ไหมคะ",
       "tr": {
        "vi": "Anh đau từ hôm qua. Anh có bị sốt không?",
        "es": "Le duele desde ayer. ¿Tiene fiebre?",
        "de": "Sie haben seit gestern Schmerzen. Haben Sie Fieber?",
        "en": "You've had pain since yesterday. Do you have a fever?"
       },
       "aud": "audio/dlg/chat/th/chat-c169c5d7e4.mp3"
      },
      "c": [
       {
        "t": "ครับ ผมมีไข้ครับ",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/th/chat-0316b2ad66.mp3",
        "next": "e_bauch_fieber",
        "k": 0
       },
       {
        "t": "ไม่ครับ ผมไม่มีไข้ครับ",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/th/chat-389f418626.mp3",
        "next": "a6",
        "k": 1
       }
      ]
     },
     "a18": {
      "p": {
       "t": "ไม่ควรทานอาหารเผ็ดและอาหารมันค่ะ",
       "tr": {
        "vi": "Anh không nên ăn đồ cay và đồ dầu mỡ.",
        "es": "No debería comer comida picante ni grasienta.",
        "de": "Sie sollten kein scharfes und kein fettiges Essen essen.",
        "en": "You shouldn't eat spicy or greasy food."
       },
       "aud": "audio/dlg/chat/th/chat-82220a72e2.mp3"
      },
      "c": [
       {
        "t": "ครับ ยานี้ราคาเท่าไหร่ครับ",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/th/chat-ba9bee4ae3.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "ขอบคุณครับ เข้าใจแล้วครับ",
        "tr": {
         "vi": "Cảm ơn chị, tôi hiểu rồi.",
         "es": "Gracias, entendido.",
         "de": "Danke, verstanden.",
         "en": "Thank you, understood."
        },
        "aud": "audio/dlg/chat/th/chat-54a9273e68.mp3",
        "next": "a20",
        "k": 1
       }
      ]
     },
     "a17": {
      "p": {
       "t": "สี่สิบบาทค่ะ",
       "tr": {
        "vi": "Hết bốn mươi bạt ạ.",
        "es": "Son cuarenta bahts.",
        "de": "Das macht vierzig Baht.",
        "en": "That's forty baht."
       },
       "aud": "audio/dlg/chat/th/chat-8c531f4db1.mp3"
      },
      "c": [
       {
        "t": "นี่เงินครับ ขอบคุณครับ",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/th/chat-07b740dcd8.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "จ่ายด้วยบัตรได้ไหมครับ",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/th/chat-65559b3648.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-b9cbbb2dd3.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ยาแก้ปวดหัว จ่ายเงินสด",
       "tr": {
        "vi": "Thuốc đau đầu, trả tiền mặt",
        "es": "Medicamento para el dolor de cabeza, pagado en efectivo",
        "de": "Medikament gegen Kopfschmerzen, bar bezahlt",
        "en": "Headache medicine, paid in cash"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-faee812db8.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ยาแก้ปวดหัว จ่ายด้วยบัตร",
       "tr": {
        "vi": "Thuốc đau đầu, trả bằng thẻ",
        "es": "Medicamento para el dolor de cabeza, pagado con tarjeta",
        "de": "Medikament gegen Kopfschmerzen, mit Karte bezahlt",
        "en": "Headache medicine, paid by card"
       }
      }
     },
     "e_arzt": {
      "p": {
       "t": "โรงพยาบาลอยู่สุดถนนนี้ ทางขวามือค่ะ",
       "tr": {
        "vi": "Bệnh viện ở cuối đường này, bên tay phải.",
        "es": "El hospital está al final de esta calle, a la derecha.",
        "de": "Das Krankenhaus ist am Ende dieser Straße, auf der rechten Seite.",
        "en": "The hospital is at the end of this street, on the right."
       },
       "aud": "audio/dlg/chat/th/chat-f467dd750f.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "เภสัชกรแนะนำให้ไปหาหมอ",
       "tr": {
        "vi": "Dược sĩ khuyên bạn đi khám bác sĩ",
        "es": "La farmacéutica te mandó al médico",
        "de": "Die Apothekerin hat dich zum Arzt geschickt",
        "en": "The pharmacist sent you to the doctor"
       }
      }
     },
     "e_allergie": {
      "p": {
       "t": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-b9cbbb2dd3.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ยาตัวอื่นเพราะคุณแพ้ยา",
       "tr": {
        "vi": "Thuốc khác vì bạn bị dị ứng",
        "es": "Otro medicamento por tu alergia",
        "de": "Anderes Medikament wegen deiner Allergie",
        "en": "A different medicine because of your allergy"
       }
      }
     },
     "e_billiger": {
      "p": {
       "t": "ได้ค่ะ นี่ค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Vâng, của anh đây. Chúc anh mau khỏe!",
        "es": "Sí, aquí está lo suyo. ¡Que se mejore pronto!",
        "de": "Ja, hier ist Ihres. Gute Besserung!",
        "en": "Yes, here is yours. Get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-a07b1272bf.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ซื้อยาที่ถูกกว่า",
       "tr": {
        "vi": "Mua thuốc rẻ hơn",
        "es": "Compraste el medicamento más barato",
        "de": "Das billigere Medikament gekauft",
        "en": "Bought the cheaper medicine"
       }
      }
     },
     "e_nicht_gekauft": {
      "p": {
       "t": "ได้ค่ะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-0ca0ca9a8d.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "ไม่ได้ซื้อยา",
       "tr": {
        "vi": "Không mua thuốc nào",
        "es": "No compraste ningún medicamento",
        "de": "Kein Medikament gekauft",
        "en": "Bought no medicine"
       }
      }
     },
     "e_kein_medikament": {
      "p": {
       "t": "ได้ค่ะ พักผ่อนเยอะ ๆ นะคะ ลาก่อนค่ะ",
       "tr": {
        "vi": "Vâng, anh nghỉ ngơi nhiều nhé. Tạm biệt anh!",
        "es": "Sí, descanse mucho. ¡Adiós!",
        "de": "Ja, ruhen Sie sich viel aus. Auf Wiedersehen!",
        "en": "Yes, rest a lot. Goodbye!"
       },
       "aud": "audio/dlg/chat/th/chat-f87a49daf3.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "คุณไม่อยากทานยา",
       "tr": {
        "vi": "Bạn không muốn uống thuốc",
        "es": "No quisiste tomar medicamentos",
        "de": "Du wolltest kein Medikament nehmen",
        "en": "You didn't want to take medicine"
       }
      }
     },
     "e_bauch": {
      "p": {
       "t": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-b9cbbb2dd3.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ยาแก้ปวดท้อง จ่ายเงินสด",
       "tr": {
        "vi": "Thuốc đau bụng, trả tiền mặt",
        "es": "Medicamento para el estómago, pagado en efectivo",
        "de": "Medikament gegen Bauchschmerzen, bar bezahlt",
        "en": "Stomach medicine, paid in cash"
       }
      }
     },
     "e_bauch_karte": {
      "p": {
       "t": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/th/chat-faee812db8.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "ยาแก้ปวดท้อง จ่ายด้วยบัตร",
       "tr": {
        "vi": "Thuốc đau bụng, trả bằng thẻ",
        "es": "Medicamento para el estómago, pagado con tarjeta",
        "de": "Medikament gegen Bauchschmerzen, mit Karte bezahlt",
        "en": "Stomach medicine, paid by card"
       }
      }
     },
     "e_bauch_fieber": {
      "p": {
       "t": "ถ้าปวดท้องและมีไข้ ควรไปหาหมอนะคะ",
       "tr": {
        "vi": "Đau bụng kèm sốt thì anh nên đi khám bác sĩ.",
        "es": "Si le duele el estómago y tiene fiebre, debería ir al médico.",
        "de": "Bei Bauchschmerzen und Fieber sollten Sie zum Arzt gehen.",
        "en": "If you have a stomachache and a fever, you should see a doctor."
       },
       "aud": "audio/dlg/chat/th/chat-d91cb8fb78.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "ปวดท้องและมีไข้: ไปหาหมอ",
       "tr": {
        "vi": "Đau bụng kèm sốt: đi khám bác sĩ",
        "es": "Dolor de estómago con fiebre: al médico",
        "de": "Bauchschmerzen mit Fieber: zum Arzt",
        "en": "Stomachache with fever: see a doctor"
       }
      }
     }
    },
    "es": {
     "s": {
      "p": {
       "t": "¡Hola! ¿Qué necesita?",
       "tr": {
        "vi": "Chào anh! Anh cần gì ạ?",
        "th": "สวัสดีค่ะ ต้องการอะไรคะ",
        "de": "Hallo! Was brauchen Sie?",
        "en": "Hello! What do you need?"
       },
       "aud": "audio/dlg/chat/es/chat-3e70f3b606.mp3"
      },
      "c": [
       {
        "t": "Me duele la cabeza.",
        "tr": {
         "vi": "Tôi bị đau đầu.",
         "th": "ผมปวดหัวครับ",
         "de": "Ich habe Kopfschmerzen.",
         "en": "I have a headache."
        },
        "aud": "audio/dlg/chat/es/chat-3e2e69c1f7.mp3",
        "next": "a2",
        "k": 0
       },
       {
        "t": "Me duele el estómago.",
        "tr": {
         "vi": "Tôi bị đau bụng.",
         "th": "ผมปวดท้องครับ",
         "de": "Ich habe Bauchschmerzen.",
         "en": "I have a stomachache."
        },
        "aud": "audio/dlg/chat/es/chat-173cfac7f4.mp3",
        "next": "a3",
        "k": 1
       }
      ]
     },
     "a2": {
      "p": {
       "t": "¿Desde cuándo le duele la cabeza?",
       "tr": {
        "vi": "Anh bị đau đầu từ bao giờ?",
        "th": "ปวดหัวตั้งแต่เมื่อไหร่คะ",
        "de": "Seit wann haben Sie Kopfschmerzen?",
        "en": "Since when have you had a headache?"
       },
       "aud": "audio/dlg/chat/es/chat-fa33187910.mp3"
      },
      "c": [
       {
        "t": "Desde ayer.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/es/chat-b7cb2aba6b.mp3",
        "next": "a4",
        "k": 0
       },
       {
        "t": "Desde hace una semana.",
        "tr": {
         "vi": "Từ một tuần trước.",
         "th": "ตั้งแต่หนึ่งสัปดาห์ก่อนครับ",
         "de": "Seit einer Woche.",
         "en": "Since a week ago."
        },
        "aud": "audio/dlg/chat/es/chat-b1187064fa.mp3",
        "next": "a5",
        "k": 1
       }
      ]
     },
     "a3": {
      "p": {
       "t": "¿Desde cuándo le duele el estómago?",
       "tr": {
        "vi": "Anh bị đau bụng từ bao giờ?",
        "th": "ปวดท้องตั้งแต่เมื่อไหร่คะ",
        "de": "Seit wann haben Sie Bauchschmerzen?",
        "en": "Since when have you had a stomachache?"
       },
       "aud": "audio/dlg/chat/es/chat-f42d2a11e7.mp3"
      },
      "c": [
       {
        "t": "Desde esta mañana.",
        "tr": {
         "vi": "Từ sáng nay.",
         "th": "ตั้งแต่เช้านี้ครับ",
         "de": "Seit heute Morgen.",
         "en": "Since this morning."
        },
        "aud": "audio/dlg/chat/es/chat-6f181bebf2.mp3",
        "next": "a6",
        "k": 0
       },
       {
        "t": "Desde ayer.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "de": "Seit gestern.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/es/chat-b7cb2aba6b.mp3",
        "next": "a7",
        "k": 1
       }
      ]
     },
     "a4": {
      "p": {
       "t": "¿Tiene fiebre?",
       "tr": {
        "vi": "Anh có bị sốt không?",
        "th": "มีไข้ไหมคะ",
        "de": "Haben Sie Fieber?",
        "en": "Do you have a fever?"
       },
       "aud": "audio/dlg/chat/es/chat-3f5f65ce73.mp3"
      },
      "c": [
       {
        "t": "Sí, tengo fiebre.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/es/chat-585944a238.mp3",
        "next": "a8",
        "k": 0
       },
       {
        "t": "No, no tengo fiebre.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/es/chat-3f6bc23c3b.mp3",
        "next": "a9",
        "k": 1
       }
      ]
     },
     "a5": {
      "p": {
       "t": "Le duele desde hace mucho. Debería ir al médico.",
       "tr": {
        "vi": "Anh đau lâu rồi. Anh nên đi khám bác sĩ.",
        "th": "ปวดมานานแล้วนะคะ ควรไปหาหมอค่ะ",
        "de": "Sie haben schon lange Schmerzen. Sie sollten zum Arzt gehen.",
        "en": "You've had pain for a long time. You should see a doctor."
       },
       "aud": "audio/dlg/chat/es/chat-239548c8a2.mp3"
      },
      "c": [
       {
        "t": "Sí, ¿dónde está el hospital?",
        "tr": {
         "vi": "Vâng, bệnh viện ở đâu?",
         "th": "ครับ โรงพยาบาลอยู่ที่ไหนครับ",
         "de": "Ja, wo ist das Krankenhaus?",
         "en": "Yes, where is the hospital?"
        },
        "aud": "audio/dlg/chat/es/chat-0ea07e463d.mp3",
        "next": "e_arzt",
        "k": 0
       },
       {
        "t": "Quiero comprar un medicamento primero.",
        "tr": {
         "vi": "Tôi muốn mua thuốc trước.",
         "th": "ผมอยากซื้อยาก่อนครับ",
         "de": "Ich möchte zuerst ein Medikament kaufen.",
         "en": "I want to buy medicine first."
        },
        "aud": "audio/dlg/chat/es/chat-506fc6ff42.mp3",
        "next": "a4",
        "k": 1
       }
      ]
     },
     "a8": {
      "p": {
       "t": "¿Es alérgico a algún medicamento?",
       "tr": {
        "vi": "Anh có bị dị ứng thuốc không?",
        "th": "แพ้ยาไหมคะ",
        "de": "Sind Sie gegen ein Medikament allergisch?",
        "en": "Are you allergic to any medicine?"
       },
       "aud": "audio/dlg/chat/es/chat-8bea309180.mp3"
      },
      "c": [
       {
        "t": "No, no soy alérgico a ningún medicamento.",
        "tr": {
         "vi": "Không, tôi không bị dị ứng thuốc.",
         "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
         "de": "Nein, ich bin gegen kein Medikament allergisch.",
         "en": "No, I'm not allergic to any medicine."
        },
        "aud": "audio/dlg/chat/es/chat-e0d875ee15.mp3",
        "next": "a10",
        "k": 0
       },
       {
        "t": "Sí, soy alérgico a los antibióticos.",
        "tr": {
         "vi": "Có, tôi bị dị ứng thuốc kháng sinh.",
         "th": "ครับ ผมแพ้ยาปฏิชีวนะครับ",
         "de": "Ja, ich bin gegen Antibiotika allergisch.",
         "en": "Yes, I'm allergic to antibiotics."
        },
        "aud": "audio/dlg/chat/es/chat-4392a23688.mp3",
        "next": "a11",
        "k": 1
       }
      ]
     },
     "a9": {
      "p": {
       "t": "Tome este medicamento. Dos veces al día, después de comer.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày hai lần, sau khi ăn.",
        "th": "ทานยานี้นะคะ วันละสองครั้ง หลังอาหารค่ะ",
        "de": "Nehmen Sie dieses Medikament. Zweimal am Tag, nach dem Essen.",
        "en": "Take this medicine. Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/es/chat-05a9f53ea7.mp3"
      },
      "c": [
       {
        "t": "¿Cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-f4b9f25423.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "¿Cuántas veces al día lo tomo?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/es/chat-424c4733ad.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a10": {
      "p": {
       "t": "Tome este medicamento. Una pastilla cada vez, después de comer.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi lần một viên, sau khi ăn.",
        "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ด หลังอาหารค่ะ",
        "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette, nach dem Essen.",
        "en": "Take this medicine. One tablet each time, after eating."
       },
       "aud": "audio/dlg/chat/es/chat-f029842e14.mp3"
      },
      "c": [
       {
        "t": "¿Cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-f4b9f25423.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "¿Cuántas veces al día lo tomo?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "de": "Wie oft am Tag nehme ich es?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/es/chat-424c4733ad.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a11": {
      "p": {
       "t": "Entonces le doy otro medicamento, sin antibióticos.",
       "tr": {
        "vi": "Vậy tôi đưa anh thuốc khác, không có kháng sinh.",
        "th": "ถ้าอย่างนั้นจะให้ยาตัวอื่นที่ไม่มีปฏิชีวนะค่ะ",
        "de": "Dann gebe ich Ihnen ein anderes Medikament, ohne Antibiotika.",
        "en": "Then I'll give you another medicine, without antibiotics."
       },
       "aud": "audio/dlg/chat/es/chat-ed7346f470.mp3"
      },
      "c": [
       {
        "t": "Sí, ¿cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-1e6e9bcb71.mp3",
        "next": "a14",
        "k": 0
       },
       {
        "t": "No quiero tomar medicamentos.",
        "tr": {
         "vi": "Tôi không muốn uống thuốc.",
         "th": "ผมไม่อยากทานยาครับ",
         "de": "Ich möchte kein Medikament nehmen.",
         "en": "I don't want to take medicine."
        },
        "aud": "audio/dlg/chat/es/chat-76b96c4095.mp3",
        "next": "e_kein_medikament",
        "k": 1
       }
      ]
     },
     "a13": {
      "p": {
       "t": "Dos veces al día, después de comer.",
       "tr": {
        "vi": "Mỗi ngày hai lần, sau khi ăn.",
        "th": "วันละสองครั้ง หลังอาหารค่ะ",
        "de": "Zweimal am Tag, nach dem Essen.",
        "en": "Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/es/chat-70b30f6a8a.mp3"
      },
      "c": [
       {
        "t": "Entendido. ¿Cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "de": "Verstanden. Wie viel kostet dieses Medikament?",
         "en": "Understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-dd977414d8.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "¿Puedo tomarlo antes de comer?",
        "tr": {
         "vi": "Tôi uống trước khi ăn được không?",
         "th": "ทานก่อนอาหารได้ไหมครับ",
         "de": "Kann ich es vor dem Essen nehmen?",
         "en": "Can I take it before eating?"
        },
        "aud": "audio/dlg/chat/es/chat-0f7e443b8f.mp3",
        "next": "a15",
        "k": 1
       }
      ]
     },
     "a15": {
      "p": {
       "t": "No, tómelo después de comer.",
       "tr": {
        "vi": "Không, anh uống sau khi ăn nhé.",
        "th": "ไม่ได้ค่ะ ทานหลังอาหารนะคะ",
        "de": "Nein, nehmen Sie es nach dem Essen.",
        "en": "No, take it after eating."
       },
       "aud": "audio/dlg/chat/es/chat-501df1d18d.mp3"
      },
      "c": [
       {
        "t": "Sí, entendido. ¿Cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Vâng, tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "ครับ เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "de": "Ja, verstanden. Wie viel kostet dieses Medikament?",
         "en": "Yes, understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-bd95735c08.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Gracias.",
        "tr": {
         "vi": "Cảm ơn chị.",
         "th": "ขอบคุณครับ",
         "de": "Danke.",
         "en": "Thank you."
        },
        "aud": "audio/dlg/chat/es/chat-8abfc61b69.mp3",
        "next": "a19",
        "k": 1
       }
      ]
     },
     "a19": {
      "p": {
       "t": "De nada. Este medicamento cuesta seis euros.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc này sáu euro.",
        "th": "ไม่เป็นไรค่ะ ยานี้หกยูโรค่ะ",
        "de": "Gern geschehen. Dieses Medikament kostet sechs Euro.",
        "en": "You're welcome. This medicine costs six euros."
       },
       "aud": "audio/dlg/chat/es/chat-01e32d2399.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a20": {
      "p": {
       "t": "De nada. Este medicamento para el estómago cuesta cuatro euros.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc đau bụng này bốn euro.",
        "th": "ไม่เป็นไรค่ะ ยาแก้ปวดท้องนี้สี่ยูโรค่ะ",
        "de": "Gern geschehen. Dieses Medikament gegen Bauchschmerzen kostet vier Euro.",
        "en": "You're welcome. This stomachache medicine costs four euros."
       },
       "aud": "audio/dlg/chat/es/chat-d7781a8408.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "a12": {
      "p": {
       "t": "Son seis euros.",
       "tr": {
        "vi": "Hết sáu euro ạ.",
        "th": "หกยูโรค่ะ",
        "de": "Das macht sechs Euro.",
        "en": "That's six euros."
       },
       "aud": "audio/dlg/chat/es/chat-72193e5a8d.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a14": {
      "p": {
       "t": "Este medicamento cuesta ocho euros.",
       "tr": {
        "vi": "Thuốc này tám euro ạ.",
        "th": "ยานี้แปดยูโรค่ะ",
        "de": "Dieses Medikament kostet acht Euro.",
        "en": "This medicine costs eight euros."
       },
       "aud": "audio/dlg/chat/es/chat-a1bd4537ab.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_allergie",
        "k": 0
       },
       {
        "t": "Es muy caro. ¿Hay un medicamento más barato?",
        "tr": {
         "vi": "Đắt quá. Có thuốc rẻ hơn không?",
         "th": "แพงไปครับ มียาที่ถูกกว่าไหมครับ",
         "de": "Zu teuer. Gibt es ein billigeres Medikament?",
         "en": "Too expensive. Is there a cheaper medicine?"
        },
        "aud": "audio/dlg/chat/es/chat-9069742234.mp3",
        "next": "a16",
        "k": 1
       }
      ]
     },
     "a16": {
      "p": {
       "t": "Sí, este medicamento cuesta cuatro euros.",
       "tr": {
        "vi": "Có, thuốc này bốn euro ạ.",
        "th": "มีค่ะ ยานี้สี่ยูโรค่ะ",
        "de": "Ja, dieses Medikament kostet vier Euro.",
        "en": "Yes, this medicine costs four euros."
       },
       "aud": "audio/dlg/chat/es/chat-c68e76dd1b.mp3"
      },
      "c": [
       {
        "t": "Vale, me llevo este medicamento.",
        "tr": {
         "vi": "Được, tôi lấy thuốc này.",
         "th": "ได้ครับ ผมเอาตัวนี้ครับ",
         "de": "Gut, ich nehme dieses Medikament.",
         "en": "OK, I'll take this medicine."
        },
        "aud": "audio/dlg/chat/es/chat-820dfee5af.mp3",
        "next": "e_billiger",
        "k": 0
       },
       {
        "t": "Déjelo, no lo compro.",
        "tr": {
         "vi": "Thôi, tôi không mua.",
         "th": "ช่างเถอะครับ ผมไม่ซื้อครับ",
         "de": "Lassen Sie es, ich kaufe es nicht.",
         "en": "Never mind, I won't buy it."
        },
        "aud": "audio/dlg/chat/es/chat-0ceaccf749.mp3",
        "next": "e_nicht_gekauft",
        "k": 1
       }
      ]
     },
     "a6": {
      "p": {
       "t": "Tome este medicamento. Tres veces al día, antes de comer.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày ba lần, trước khi ăn.",
        "th": "ทานยานี้นะคะ วันละสามครั้ง ก่อนอาหารค่ะ",
        "de": "Nehmen Sie dieses Medikament. Dreimal am Tag, vor dem Essen.",
        "en": "Take this medicine. Three times a day, before eating."
       },
       "aud": "audio/dlg/chat/es/chat-ad9970b48d.mp3"
      },
      "c": [
       {
        "t": "¿Cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "de": "Wie viel kostet dieses Medikament?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-f4b9f25423.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "¿Tengo que evitar alguna comida?",
        "tr": {
         "vi": "Tôi cần kiêng ăn gì không?",
         "th": "ผมต้องงดอาหารอะไรไหมครับ",
         "de": "Muss ich bestimmte Speisen meiden?",
         "en": "Do I need to avoid any food?"
        },
        "aud": "audio/dlg/chat/es/chat-bd4bb0254c.mp3",
        "next": "a18",
        "k": 1
       }
      ]
     },
     "a7": {
      "p": {
       "t": "Le duele desde ayer. ¿Tiene fiebre?",
       "tr": {
        "vi": "Anh đau từ hôm qua. Anh có bị sốt không?",
        "th": "ปวดตั้งแต่เมื่อวานนะคะ มีไข้ไหมคะ",
        "de": "Sie haben seit gestern Schmerzen. Haben Sie Fieber?",
        "en": "You've had pain since yesterday. Do you have a fever?"
       },
       "aud": "audio/dlg/chat/es/chat-80eaa03a81.mp3"
      },
      "c": [
       {
        "t": "Sí, tengo fiebre.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "de": "Ja, ich habe Fieber.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/es/chat-585944a238.mp3",
        "next": "e_bauch_fieber",
        "k": 0
       },
       {
        "t": "No, no tengo fiebre.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "de": "Nein, ich habe kein Fieber.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/es/chat-3f6bc23c3b.mp3",
        "next": "a6",
        "k": 1
       }
      ]
     },
     "a18": {
      "p": {
       "t": "No debería comer comida picante ni grasienta.",
       "tr": {
        "vi": "Anh không nên ăn đồ cay và đồ dầu mỡ.",
        "th": "ไม่ควรทานอาหารเผ็ดและอาหารมันค่ะ",
        "de": "Sie sollten kein scharfes und kein fettiges Essen essen.",
        "en": "You shouldn't eat spicy or greasy food."
       },
       "aud": "audio/dlg/chat/es/chat-bd1ff48483.mp3"
      },
      "c": [
       {
        "t": "Sí, ¿cuánto cuesta este medicamento?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "de": "Ja, wie viel kostet dieses Medikament?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/es/chat-1e6e9bcb71.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Gracias, entendido.",
        "tr": {
         "vi": "Cảm ơn chị, tôi hiểu rồi.",
         "th": "ขอบคุณครับ เข้าใจแล้วครับ",
         "de": "Danke, verstanden.",
         "en": "Thank you, understood."
        },
        "aud": "audio/dlg/chat/es/chat-7562969084.mp3",
        "next": "a20",
        "k": 1
       }
      ]
     },
     "a17": {
      "p": {
       "t": "Son cuatro euros.",
       "tr": {
        "vi": "Hết bốn euro ạ.",
        "th": "สี่ยูโรค่ะ",
        "de": "Das macht vier Euro.",
        "en": "That's four euros."
       },
       "aud": "audio/dlg/chat/es/chat-ece77dc530.mp3"
      },
      "c": [
       {
        "t": "Aquí tiene el dinero. ¡Gracias!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "de": "Hier ist das Geld. Danke!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/es/chat-7ad57485fd.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "¿Puedo pagar con tarjeta?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "de": "Kann ich mit Karte zahlen?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/es/chat-530bcd9e05.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "¡Gracias, que se mejore pronto!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-adc943fb0d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medicamento para el dolor de cabeza, pagado en efectivo",
       "tr": {
        "vi": "Thuốc đau đầu, trả tiền mặt",
        "th": "ยาแก้ปวดหัว จ่ายเงินสด",
        "de": "Medikament gegen Kopfschmerzen, bar bezahlt",
        "en": "Headache medicine, paid in cash"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-75ce7dd6be.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medicamento para el dolor de cabeza, pagado con tarjeta",
       "tr": {
        "vi": "Thuốc đau đầu, trả bằng thẻ",
        "th": "ยาแก้ปวดหัว จ่ายด้วยบัตร",
        "de": "Medikament gegen Kopfschmerzen, mit Karte bezahlt",
        "en": "Headache medicine, paid by card"
       }
      }
     },
     "e_arzt": {
      "p": {
       "t": "El hospital está al final de esta calle, a la derecha.",
       "tr": {
        "vi": "Bệnh viện ở cuối đường này, bên tay phải.",
        "th": "โรงพยาบาลอยู่สุดถนนนี้ ทางขวามือค่ะ",
        "de": "Das Krankenhaus ist am Ende dieser Straße, auf der rechten Seite.",
        "en": "The hospital is at the end of this street, on the right."
       },
       "aud": "audio/dlg/chat/es/chat-5f666b19e2.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "La farmacéutica te mandó al médico",
       "tr": {
        "vi": "Dược sĩ khuyên bạn đi khám bác sĩ",
        "th": "เภสัชกรแนะนำให้ไปหาหมอ",
        "de": "Die Apothekerin hat dich zum Arzt geschickt",
        "en": "The pharmacist sent you to the doctor"
       }
      }
     },
     "e_allergie": {
      "p": {
       "t": "¡Gracias, que se mejore pronto!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-adc943fb0d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Otro medicamento por tu alergia",
       "tr": {
        "vi": "Thuốc khác vì bạn bị dị ứng",
        "th": "ยาตัวอื่นเพราะคุณแพ้ยา",
        "de": "Anderes Medikament wegen deiner Allergie",
        "en": "A different medicine because of your allergy"
       }
      }
     },
     "e_billiger": {
      "p": {
       "t": "Sí, aquí está lo suyo. ¡Que se mejore pronto!",
       "tr": {
        "vi": "Vâng, của anh đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ นี่ค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Ja, hier ist Ihres. Gute Besserung!",
        "en": "Yes, here is yours. Get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-efcdb5c05b.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Compraste el medicamento más barato",
       "tr": {
        "vi": "Mua thuốc rẻ hơn",
        "th": "ซื้อยาที่ถูกกว่า",
        "de": "Das billigere Medikament gekauft",
        "en": "Bought the cheaper medicine"
       }
      }
     },
     "e_nicht_gekauft": {
      "p": {
       "t": "Sí, ¡adiós!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "de": "Ja, auf Wiedersehen!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-0e07f982fe.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No compraste ningún medicamento",
       "tr": {
        "vi": "Không mua thuốc nào",
        "th": "ไม่ได้ซื้อยา",
        "de": "Kein Medikament gekauft",
        "en": "Bought no medicine"
       }
      }
     },
     "e_kein_medikament": {
      "p": {
       "t": "Sí, descanse mucho. ¡Adiós!",
       "tr": {
        "vi": "Vâng, anh nghỉ ngơi nhiều nhé. Tạm biệt anh!",
        "th": "ได้ค่ะ พักผ่อนเยอะ ๆ นะคะ ลาก่อนค่ะ",
        "de": "Ja, ruhen Sie sich viel aus. Auf Wiedersehen!",
        "en": "Yes, rest a lot. Goodbye!"
       },
       "aud": "audio/dlg/chat/es/chat-fd79638c03.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "No quisiste tomar medicamentos",
       "tr": {
        "vi": "Bạn không muốn uống thuốc",
        "th": "คุณไม่อยากทานยา",
        "de": "Du wolltest kein Medikament nehmen",
        "en": "You didn't want to take medicine"
       }
      }
     },
     "e_bauch": {
      "p": {
       "t": "¡Gracias, que se mejore pronto!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Danke, gute Besserung!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-adc943fb0d.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medicamento para el estómago, pagado en efectivo",
       "tr": {
        "vi": "Thuốc đau bụng, trả tiền mặt",
        "th": "ยาแก้ปวดท้อง จ่ายเงินสด",
        "de": "Medikament gegen Bauchschmerzen, bar bezahlt",
        "en": "Stomach medicine, paid in cash"
       }
      }
     },
     "e_bauch_karte": {
      "p": {
       "t": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/es/chat-75ce7dd6be.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medicamento para el estómago, pagado con tarjeta",
       "tr": {
        "vi": "Thuốc đau bụng, trả bằng thẻ",
        "th": "ยาแก้ปวดท้อง จ่ายด้วยบัตร",
        "de": "Medikament gegen Bauchschmerzen, mit Karte bezahlt",
        "en": "Stomach medicine, paid by card"
       }
      }
     },
     "e_bauch_fieber": {
      "p": {
       "t": "Si le duele el estómago y tiene fiebre, debería ir al médico.",
       "tr": {
        "vi": "Đau bụng kèm sốt thì anh nên đi khám bác sĩ.",
        "th": "ถ้าปวดท้องและมีไข้ ควรไปหาหมอนะคะ",
        "de": "Bei Bauchschmerzen und Fieber sollten Sie zum Arzt gehen.",
        "en": "If you have a stomachache and a fever, you should see a doctor."
       },
       "aud": "audio/dlg/chat/es/chat-a254a0ed9c.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Dolor de estómago con fiebre: al médico",
       "tr": {
        "vi": "Đau bụng kèm sốt: đi khám bác sĩ",
        "th": "ปวดท้องและมีไข้: ไปหาหมอ",
        "de": "Bauchschmerzen mit Fieber: zum Arzt",
        "en": "Stomachache with fever: see a doctor"
       }
      }
     }
    },
    "de": {
     "s": {
      "p": {
       "t": "Hallo! Was brauchen Sie?",
       "tr": {
        "vi": "Chào anh! Anh cần gì ạ?",
        "th": "สวัสดีค่ะ ต้องการอะไรคะ",
        "es": "¡Hola! ¿Qué necesita?",
        "en": "Hello! What do you need?"
       },
       "aud": "audio/dlg/chat/de/chat-46347df323.mp3"
      },
      "c": [
       {
        "t": "Ich habe Kopfschmerzen.",
        "tr": {
         "vi": "Tôi bị đau đầu.",
         "th": "ผมปวดหัวครับ",
         "es": "Me duele la cabeza.",
         "en": "I have a headache."
        },
        "aud": "audio/dlg/chat/de/chat-3e7afaecc4.mp3",
        "next": "a2",
        "k": 0
       },
       {
        "t": "Ich habe Bauchschmerzen.",
        "tr": {
         "vi": "Tôi bị đau bụng.",
         "th": "ผมปวดท้องครับ",
         "es": "Me duele el estómago.",
         "en": "I have a stomachache."
        },
        "aud": "audio/dlg/chat/de/chat-a042de602c.mp3",
        "next": "a3",
        "k": 1
       }
      ]
     },
     "a2": {
      "p": {
       "t": "Seit wann haben Sie Kopfschmerzen?",
       "tr": {
        "vi": "Anh bị đau đầu từ bao giờ?",
        "th": "ปวดหัวตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele la cabeza?",
        "en": "Since when have you had a headache?"
       },
       "aud": "audio/dlg/chat/de/chat-a17c24f5b5.mp3"
      },
      "c": [
       {
        "t": "Seit gestern.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/de/chat-944f54e68a.mp3",
        "next": "a4",
        "k": 0
       },
       {
        "t": "Seit einer Woche.",
        "tr": {
         "vi": "Từ một tuần trước.",
         "th": "ตั้งแต่หนึ่งสัปดาห์ก่อนครับ",
         "es": "Desde hace una semana.",
         "en": "Since a week ago."
        },
        "aud": "audio/dlg/chat/de/chat-533507a9d1.mp3",
        "next": "a5",
        "k": 1
       }
      ]
     },
     "a3": {
      "p": {
       "t": "Seit wann haben Sie Bauchschmerzen?",
       "tr": {
        "vi": "Anh bị đau bụng từ bao giờ?",
        "th": "ปวดท้องตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele el estómago?",
        "en": "Since when have you had a stomachache?"
       },
       "aud": "audio/dlg/chat/de/chat-f66e6b6e79.mp3"
      },
      "c": [
       {
        "t": "Seit heute Morgen.",
        "tr": {
         "vi": "Từ sáng nay.",
         "th": "ตั้งแต่เช้านี้ครับ",
         "es": "Desde esta mañana.",
         "en": "Since this morning."
        },
        "aud": "audio/dlg/chat/de/chat-877a0cd9ed.mp3",
        "next": "a6",
        "k": 0
       },
       {
        "t": "Seit gestern.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "en": "Since yesterday."
        },
        "aud": "audio/dlg/chat/de/chat-944f54e68a.mp3",
        "next": "a7",
        "k": 1
       }
      ]
     },
     "a4": {
      "p": {
       "t": "Haben Sie Fieber?",
       "tr": {
        "vi": "Anh có bị sốt không?",
        "th": "มีไข้ไหมคะ",
        "es": "¿Tiene fiebre?",
        "en": "Do you have a fever?"
       },
       "aud": "audio/dlg/chat/de/chat-d23d596b01.mp3"
      },
      "c": [
       {
        "t": "Ja, ich habe Fieber.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/de/chat-3f854e6cba.mp3",
        "next": "a8",
        "k": 0
       },
       {
        "t": "Nein, ich habe kein Fieber.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/de/chat-2baabf7827.mp3",
        "next": "a9",
        "k": 1
       }
      ]
     },
     "a5": {
      "p": {
       "t": "Sie haben schon lange Schmerzen. Sie sollten zum Arzt gehen.",
       "tr": {
        "vi": "Anh đau lâu rồi. Anh nên đi khám bác sĩ.",
        "th": "ปวดมานานแล้วนะคะ ควรไปหาหมอค่ะ",
        "es": "Le duele desde hace mucho. Debería ir al médico.",
        "en": "You've had pain for a long time. You should see a doctor."
       },
       "aud": "audio/dlg/chat/de/chat-c15cc35a89.mp3"
      },
      "c": [
       {
        "t": "Ja, wo ist das Krankenhaus?",
        "tr": {
         "vi": "Vâng, bệnh viện ở đâu?",
         "th": "ครับ โรงพยาบาลอยู่ที่ไหนครับ",
         "es": "Sí, ¿dónde está el hospital?",
         "en": "Yes, where is the hospital?"
        },
        "aud": "audio/dlg/chat/de/chat-4456029d6c.mp3",
        "next": "e_arzt",
        "k": 0
       },
       {
        "t": "Ich möchte zuerst ein Medikament kaufen.",
        "tr": {
         "vi": "Tôi muốn mua thuốc trước.",
         "th": "ผมอยากซื้อยาก่อนครับ",
         "es": "Quiero comprar un medicamento primero.",
         "en": "I want to buy medicine first."
        },
        "aud": "audio/dlg/chat/de/chat-00df5ea6b7.mp3",
        "next": "a4",
        "k": 1
       }
      ]
     },
     "a8": {
      "p": {
       "t": "Sind Sie gegen ein Medikament allergisch?",
       "tr": {
        "vi": "Anh có bị dị ứng thuốc không?",
        "th": "แพ้ยาไหมคะ",
        "es": "¿Es alérgico a algún medicamento?",
        "en": "Are you allergic to any medicine?"
       },
       "aud": "audio/dlg/chat/de/chat-e0cbf02724.mp3"
      },
      "c": [
       {
        "t": "Nein, ich bin gegen kein Medikament allergisch.",
        "tr": {
         "vi": "Không, tôi không bị dị ứng thuốc.",
         "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
         "es": "No, no soy alérgico a ningún medicamento.",
         "en": "No, I'm not allergic to any medicine."
        },
        "aud": "audio/dlg/chat/de/chat-1d3a53dc9c.mp3",
        "next": "a10",
        "k": 0
       },
       {
        "t": "Ja, ich bin gegen Antibiotika allergisch.",
        "tr": {
         "vi": "Có, tôi bị dị ứng thuốc kháng sinh.",
         "th": "ครับ ผมแพ้ยาปฏิชีวนะครับ",
         "es": "Sí, soy alérgico a los antibióticos.",
         "en": "Yes, I'm allergic to antibiotics."
        },
        "aud": "audio/dlg/chat/de/chat-2cdd57e9f2.mp3",
        "next": "a11",
        "k": 1
       }
      ]
     },
     "a9": {
      "p": {
       "t": "Nehmen Sie dieses Medikament. Zweimal am Tag, nach dem Essen.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày hai lần, sau khi ăn.",
        "th": "ทานยานี้นะคะ วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Tome este medicamento. Dos veces al día, después de comer.",
        "en": "Take this medicine. Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/de/chat-3a895a1317.mp3"
      },
      "c": [
       {
        "t": "Wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-d40e7a1f24.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Wie oft am Tag nehme ich es?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/de/chat-4fadb5858e.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a10": {
      "p": {
       "t": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette, nach dem Essen.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi lần một viên, sau khi ăn.",
        "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ด หลังอาหารค่ะ",
        "es": "Tome este medicamento. Una pastilla cada vez, después de comer.",
        "en": "Take this medicine. One tablet each time, after eating."
       },
       "aud": "audio/dlg/chat/de/chat-7c47effcea.mp3"
      },
      "c": [
       {
        "t": "Wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-d40e7a1f24.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Wie oft am Tag nehme ich es?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "en": "How many times a day do I take it?"
        },
        "aud": "audio/dlg/chat/de/chat-4fadb5858e.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a11": {
      "p": {
       "t": "Dann gebe ich Ihnen ein anderes Medikament, ohne Antibiotika.",
       "tr": {
        "vi": "Vậy tôi đưa anh thuốc khác, không có kháng sinh.",
        "th": "ถ้าอย่างนั้นจะให้ยาตัวอื่นที่ไม่มีปฏิชีวนะค่ะ",
        "es": "Entonces le doy otro medicamento, sin antibióticos.",
        "en": "Then I'll give you another medicine, without antibiotics."
       },
       "aud": "audio/dlg/chat/de/chat-2530b18775.mp3"
      },
      "c": [
       {
        "t": "Ja, wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-1b6446624c.mp3",
        "next": "a14",
        "k": 0
       },
       {
        "t": "Ich möchte kein Medikament nehmen.",
        "tr": {
         "vi": "Tôi không muốn uống thuốc.",
         "th": "ผมไม่อยากทานยาครับ",
         "es": "No quiero tomar medicamentos.",
         "en": "I don't want to take medicine."
        },
        "aud": "audio/dlg/chat/de/chat-3aa9d373a1.mp3",
        "next": "e_kein_medikament",
        "k": 1
       }
      ]
     },
     "a13": {
      "p": {
       "t": "Zweimal am Tag, nach dem Essen.",
       "tr": {
        "vi": "Mỗi ngày hai lần, sau khi ăn.",
        "th": "วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Dos veces al día, después de comer.",
        "en": "Twice a day, after eating."
       },
       "aud": "audio/dlg/chat/de/chat-6d050029b5.mp3"
      },
      "c": [
       {
        "t": "Verstanden. Wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Entendido. ¿Cuánto cuesta este medicamento?",
         "en": "Understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-baf3252f17.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Kann ich es vor dem Essen nehmen?",
        "tr": {
         "vi": "Tôi uống trước khi ăn được không?",
         "th": "ทานก่อนอาหารได้ไหมครับ",
         "es": "¿Puedo tomarlo antes de comer?",
         "en": "Can I take it before eating?"
        },
        "aud": "audio/dlg/chat/de/chat-ada0fc845d.mp3",
        "next": "a15",
        "k": 1
       }
      ]
     },
     "a15": {
      "p": {
       "t": "Nein, nehmen Sie es nach dem Essen.",
       "tr": {
        "vi": "Không, anh uống sau khi ăn nhé.",
        "th": "ไม่ได้ค่ะ ทานหลังอาหารนะคะ",
        "es": "No, tómelo después de comer.",
        "en": "No, take it after eating."
       },
       "aud": "audio/dlg/chat/de/chat-82a7ba070d.mp3"
      },
      "c": [
       {
        "t": "Ja, verstanden. Wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Vâng, tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "ครับ เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, entendido. ¿Cuánto cuesta este medicamento?",
         "en": "Yes, understood. How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-9cb1fea411.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Danke.",
        "tr": {
         "vi": "Cảm ơn chị.",
         "th": "ขอบคุณครับ",
         "es": "Gracias.",
         "en": "Thank you."
        },
        "aud": "audio/dlg/chat/de/chat-4d700bcef4.mp3",
        "next": "a19",
        "k": 1
       }
      ]
     },
     "a19": {
      "p": {
       "t": "Gern geschehen. Dieses Medikament kostet sechs Euro.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc này sáu euro.",
        "th": "ไม่เป็นไรค่ะ ยานี้หกยูโรค่ะ",
        "es": "De nada. Este medicamento cuesta seis euros.",
        "en": "You're welcome. This medicine costs six euros."
       },
       "aud": "audio/dlg/chat/de/chat-eb5882b700.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a20": {
      "p": {
       "t": "Gern geschehen. Dieses Medikament gegen Bauchschmerzen kostet vier Euro.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc đau bụng này bốn euro.",
        "th": "ไม่เป็นไรค่ะ ยาแก้ปวดท้องนี้สี่ยูโรค่ะ",
        "es": "De nada. Este medicamento para el estómago cuesta cuatro euros.",
        "en": "You're welcome. This stomachache medicine costs four euros."
       },
       "aud": "audio/dlg/chat/de/chat-55f65f5278.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "a12": {
      "p": {
       "t": "Das macht sechs Euro.",
       "tr": {
        "vi": "Hết sáu euro ạ.",
        "th": "หกยูโรค่ะ",
        "es": "Son seis euros.",
        "en": "That's six euros."
       },
       "aud": "audio/dlg/chat/de/chat-1f6698e02a.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a14": {
      "p": {
       "t": "Dieses Medikament kostet acht Euro.",
       "tr": {
        "vi": "Thuốc này tám euro ạ.",
        "th": "ยานี้แปดยูโรค่ะ",
        "es": "Este medicamento cuesta ocho euros.",
        "en": "This medicine costs eight euros."
       },
       "aud": "audio/dlg/chat/de/chat-5dc118384d.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_allergie",
        "k": 0
       },
       {
        "t": "Zu teuer. Gibt es ein billigeres Medikament?",
        "tr": {
         "vi": "Đắt quá. Có thuốc rẻ hơn không?",
         "th": "แพงไปครับ มียาที่ถูกกว่าไหมครับ",
         "es": "Es muy caro. ¿Hay un medicamento más barato?",
         "en": "Too expensive. Is there a cheaper medicine?"
        },
        "aud": "audio/dlg/chat/de/chat-caf139e1d9.mp3",
        "next": "a16",
        "k": 1
       }
      ]
     },
     "a16": {
      "p": {
       "t": "Ja, dieses Medikament kostet vier Euro.",
       "tr": {
        "vi": "Có, thuốc này bốn euro ạ.",
        "th": "มีค่ะ ยานี้สี่ยูโรค่ะ",
        "es": "Sí, este medicamento cuesta cuatro euros.",
        "en": "Yes, this medicine costs four euros."
       },
       "aud": "audio/dlg/chat/de/chat-ef5ad383ed.mp3"
      },
      "c": [
       {
        "t": "Gut, ich nehme dieses Medikament.",
        "tr": {
         "vi": "Được, tôi lấy thuốc này.",
         "th": "ได้ครับ ผมเอาตัวนี้ครับ",
         "es": "Vale, me llevo este medicamento.",
         "en": "OK, I'll take this medicine."
        },
        "aud": "audio/dlg/chat/de/chat-23eeb20569.mp3",
        "next": "e_billiger",
        "k": 0
       },
       {
        "t": "Lassen Sie es, ich kaufe es nicht.",
        "tr": {
         "vi": "Thôi, tôi không mua.",
         "th": "ช่างเถอะครับ ผมไม่ซื้อครับ",
         "es": "Déjelo, no lo compro.",
         "en": "Never mind, I won't buy it."
        },
        "aud": "audio/dlg/chat/de/chat-629de66e88.mp3",
        "next": "e_nicht_gekauft",
        "k": 1
       }
      ]
     },
     "a6": {
      "p": {
       "t": "Nehmen Sie dieses Medikament. Dreimal am Tag, vor dem Essen.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày ba lần, trước khi ăn.",
        "th": "ทานยานี้นะคะ วันละสามครั้ง ก่อนอาหารค่ะ",
        "es": "Tome este medicamento. Tres veces al día, antes de comer.",
        "en": "Take this medicine. Three times a day, before eating."
       },
       "aud": "audio/dlg/chat/de/chat-80f80a92fa.mp3"
      },
      "c": [
       {
        "t": "Wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "en": "How much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-d40e7a1f24.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Muss ich bestimmte Speisen meiden?",
        "tr": {
         "vi": "Tôi cần kiêng ăn gì không?",
         "th": "ผมต้องงดอาหารอะไรไหมครับ",
         "es": "¿Tengo que evitar alguna comida?",
         "en": "Do I need to avoid any food?"
        },
        "aud": "audio/dlg/chat/de/chat-5acd464410.mp3",
        "next": "a18",
        "k": 1
       }
      ]
     },
     "a7": {
      "p": {
       "t": "Sie haben seit gestern Schmerzen. Haben Sie Fieber?",
       "tr": {
        "vi": "Anh đau từ hôm qua. Anh có bị sốt không?",
        "th": "ปวดตั้งแต่เมื่อวานนะคะ มีไข้ไหมคะ",
        "es": "Le duele desde ayer. ¿Tiene fiebre?",
        "en": "You've had pain since yesterday. Do you have a fever?"
       },
       "aud": "audio/dlg/chat/de/chat-30bda4297e.mp3"
      },
      "c": [
       {
        "t": "Ja, ich habe Fieber.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "en": "Yes, I have a fever."
        },
        "aud": "audio/dlg/chat/de/chat-3f854e6cba.mp3",
        "next": "e_bauch_fieber",
        "k": 0
       },
       {
        "t": "Nein, ich habe kein Fieber.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "en": "No, I don't have a fever."
        },
        "aud": "audio/dlg/chat/de/chat-2baabf7827.mp3",
        "next": "a6",
        "k": 1
       }
      ]
     },
     "a18": {
      "p": {
       "t": "Sie sollten kein scharfes und kein fettiges Essen essen.",
       "tr": {
        "vi": "Anh không nên ăn đồ cay và đồ dầu mỡ.",
        "th": "ไม่ควรทานอาหารเผ็ดและอาหารมันค่ะ",
        "es": "No debería comer comida picante ni grasienta.",
        "en": "You shouldn't eat spicy or greasy food."
       },
       "aud": "audio/dlg/chat/de/chat-9bb7bac894.mp3"
      },
      "c": [
       {
        "t": "Ja, wie viel kostet dieses Medikament?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "en": "Yes, how much does this medicine cost?"
        },
        "aud": "audio/dlg/chat/de/chat-1b6446624c.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Danke, verstanden.",
        "tr": {
         "vi": "Cảm ơn chị, tôi hiểu rồi.",
         "th": "ขอบคุณครับ เข้าใจแล้วครับ",
         "es": "Gracias, entendido.",
         "en": "Thank you, understood."
        },
        "aud": "audio/dlg/chat/de/chat-aa670de9db.mp3",
        "next": "a20",
        "k": 1
       }
      ]
     },
     "a17": {
      "p": {
       "t": "Das macht vier Euro.",
       "tr": {
        "vi": "Hết bốn euro ạ.",
        "th": "สี่ยูโรค่ะ",
        "es": "Son cuatro euros.",
        "en": "That's four euros."
       },
       "aud": "audio/dlg/chat/de/chat-9ecf02f050.mp3"
      },
      "c": [
       {
        "t": "Hier ist das Geld. Danke!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "en": "Here is the money. Thank you!"
        },
        "aud": "audio/dlg/chat/de/chat-77b16f7ca9.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Kann ich mit Karte zahlen?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "en": "Can I pay by card?"
        },
        "aud": "audio/dlg/chat/de/chat-45b9192c0f.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Danke, gute Besserung!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-e8f907b860.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medikament gegen Kopfschmerzen, bar bezahlt",
       "tr": {
        "vi": "Thuốc đau đầu, trả tiền mặt",
        "th": "ยาแก้ปวดหัว จ่ายเงินสด",
        "es": "Medicamento para el dolor de cabeza, pagado en efectivo",
        "en": "Headache medicine, paid in cash"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-d399655b45.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medikament gegen Kopfschmerzen, mit Karte bezahlt",
       "tr": {
        "vi": "Thuốc đau đầu, trả bằng thẻ",
        "th": "ยาแก้ปวดหัว จ่ายด้วยบัตร",
        "es": "Medicamento para el dolor de cabeza, pagado con tarjeta",
        "en": "Headache medicine, paid by card"
       }
      }
     },
     "e_arzt": {
      "p": {
       "t": "Das Krankenhaus ist am Ende dieser Straße, auf der rechten Seite.",
       "tr": {
        "vi": "Bệnh viện ở cuối đường này, bên tay phải.",
        "th": "โรงพยาบาลอยู่สุดถนนนี้ ทางขวามือค่ะ",
        "es": "El hospital está al final de esta calle, a la derecha.",
        "en": "The hospital is at the end of this street, on the right."
       },
       "aud": "audio/dlg/chat/de/chat-ccefa775d6.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Die Apothekerin hat dich zum Arzt geschickt",
       "tr": {
        "vi": "Dược sĩ khuyên bạn đi khám bác sĩ",
        "th": "เภสัชกรแนะนำให้ไปหาหมอ",
        "es": "La farmacéutica te mandó al médico",
        "en": "The pharmacist sent you to the doctor"
       }
      }
     },
     "e_allergie": {
      "p": {
       "t": "Danke, gute Besserung!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-e8f907b860.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Anderes Medikament wegen deiner Allergie",
       "tr": {
        "vi": "Thuốc khác vì bạn bị dị ứng",
        "th": "ยาตัวอื่นเพราะคุณแพ้ยา",
        "es": "Otro medicamento por tu alergia",
        "en": "A different medicine because of your allergy"
       }
      }
     },
     "e_billiger": {
      "p": {
       "t": "Ja, hier ist Ihres. Gute Besserung!",
       "tr": {
        "vi": "Vâng, của anh đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ นี่ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, aquí está lo suyo. ¡Que se mejore pronto!",
        "en": "Yes, here is yours. Get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-2afa1a9c82.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Das billigere Medikament gekauft",
       "tr": {
        "vi": "Mua thuốc rẻ hơn",
        "th": "ซื้อยาที่ถูกกว่า",
        "es": "Compraste el medicamento más barato",
        "en": "Bought the cheaper medicine"
       }
      }
     },
     "e_nicht_gekauft": {
      "p": {
       "t": "Ja, auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "en": "Yes, goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-ce068a1037.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Kein Medikament gekauft",
       "tr": {
        "vi": "Không mua thuốc nào",
        "th": "ไม่ได้ซื้อยา",
        "es": "No compraste ningún medicamento",
        "en": "Bought no medicine"
       }
      }
     },
     "e_kein_medikament": {
      "p": {
       "t": "Ja, ruhen Sie sich viel aus. Auf Wiedersehen!",
       "tr": {
        "vi": "Vâng, anh nghỉ ngơi nhiều nhé. Tạm biệt anh!",
        "th": "ได้ค่ะ พักผ่อนเยอะ ๆ นะคะ ลาก่อนค่ะ",
        "es": "Sí, descanse mucho. ¡Adiós!",
        "en": "Yes, rest a lot. Goodbye!"
       },
       "aud": "audio/dlg/chat/de/chat-bdab1dfaa9.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Du wolltest kein Medikament nehmen",
       "tr": {
        "vi": "Bạn không muốn uống thuốc",
        "th": "คุณไม่อยากทานยา",
        "es": "No quisiste tomar medicamentos",
        "en": "You didn't want to take medicine"
       }
      }
     },
     "e_bauch": {
      "p": {
       "t": "Danke, gute Besserung!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "en": "Thank you, get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-e8f907b860.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medikament gegen Bauchschmerzen, bar bezahlt",
       "tr": {
        "vi": "Thuốc đau bụng, trả tiền mặt",
        "th": "ยาแก้ปวดท้อง จ่ายเงินสด",
        "es": "Medicamento para el estómago, pagado en efectivo",
        "en": "Stomach medicine, paid in cash"
       }
      }
     },
     "e_bauch_karte": {
      "p": {
       "t": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "en": "Yes, you swipe your card here. Get well soon!"
       },
       "aud": "audio/dlg/chat/de/chat-d399655b45.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Medikament gegen Bauchschmerzen, mit Karte bezahlt",
       "tr": {
        "vi": "Thuốc đau bụng, trả bằng thẻ",
        "th": "ยาแก้ปวดท้อง จ่ายด้วยบัตร",
        "es": "Medicamento para el estómago, pagado con tarjeta",
        "en": "Stomach medicine, paid by card"
       }
      }
     },
     "e_bauch_fieber": {
      "p": {
       "t": "Bei Bauchschmerzen und Fieber sollten Sie zum Arzt gehen.",
       "tr": {
        "vi": "Đau bụng kèm sốt thì anh nên đi khám bác sĩ.",
        "th": "ถ้าปวดท้องและมีไข้ ควรไปหาหมอนะคะ",
        "es": "Si le duele el estómago y tiene fiebre, debería ir al médico.",
        "en": "If you have a stomachache and a fever, you should see a doctor."
       },
       "aud": "audio/dlg/chat/de/chat-335356a0d9.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Bauchschmerzen mit Fieber: zum Arzt",
       "tr": {
        "vi": "Đau bụng kèm sốt: đi khám bác sĩ",
        "th": "ปวดท้องและมีไข้: ไปหาหมอ",
        "es": "Dolor de estómago con fiebre: al médico",
        "en": "Stomachache with fever: see a doctor"
       }
      }
     }
    },
    "en": {
     "s": {
      "p": {
       "t": "Hello! What do you need?",
       "tr": {
        "vi": "Chào anh! Anh cần gì ạ?",
        "th": "สวัสดีค่ะ ต้องการอะไรคะ",
        "es": "¡Hola! ¿Qué necesita?",
        "de": "Hallo! Was brauchen Sie?"
       },
       "aud": "audio/dlg/chat/en/chat-724bc15f2d.mp3"
      },
      "c": [
       {
        "t": "I have a headache.",
        "tr": {
         "vi": "Tôi bị đau đầu.",
         "th": "ผมปวดหัวครับ",
         "es": "Me duele la cabeza.",
         "de": "Ich habe Kopfschmerzen."
        },
        "aud": "audio/dlg/chat/en/chat-a2f1870c5c.mp3",
        "next": "a2",
        "k": 0
       },
       {
        "t": "I have a stomachache.",
        "tr": {
         "vi": "Tôi bị đau bụng.",
         "th": "ผมปวดท้องครับ",
         "es": "Me duele el estómago.",
         "de": "Ich habe Bauchschmerzen."
        },
        "aud": "audio/dlg/chat/en/chat-213dda34ec.mp3",
        "next": "a3",
        "k": 1
       }
      ]
     },
     "a2": {
      "p": {
       "t": "Since when have you had a headache?",
       "tr": {
        "vi": "Anh bị đau đầu từ bao giờ?",
        "th": "ปวดหัวตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele la cabeza?",
        "de": "Seit wann haben Sie Kopfschmerzen?"
       },
       "aud": "audio/dlg/chat/en/chat-c4ee18e343.mp3"
      },
      "c": [
       {
        "t": "Since yesterday.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "de": "Seit gestern."
        },
        "aud": "audio/dlg/chat/en/chat-00945f5fb0.mp3",
        "next": "a4",
        "k": 0
       },
       {
        "t": "Since a week ago.",
        "tr": {
         "vi": "Từ một tuần trước.",
         "th": "ตั้งแต่หนึ่งสัปดาห์ก่อนครับ",
         "es": "Desde hace una semana.",
         "de": "Seit einer Woche."
        },
        "aud": "audio/dlg/chat/en/chat-0dcfde3606.mp3",
        "next": "a5",
        "k": 1
       }
      ]
     },
     "a3": {
      "p": {
       "t": "Since when have you had a stomachache?",
       "tr": {
        "vi": "Anh bị đau bụng từ bao giờ?",
        "th": "ปวดท้องตั้งแต่เมื่อไหร่คะ",
        "es": "¿Desde cuándo le duele el estómago?",
        "de": "Seit wann haben Sie Bauchschmerzen?"
       },
       "aud": "audio/dlg/chat/en/chat-fc9e59efbc.mp3"
      },
      "c": [
       {
        "t": "Since this morning.",
        "tr": {
         "vi": "Từ sáng nay.",
         "th": "ตั้งแต่เช้านี้ครับ",
         "es": "Desde esta mañana.",
         "de": "Seit heute Morgen."
        },
        "aud": "audio/dlg/chat/en/chat-37718a53d9.mp3",
        "next": "a6",
        "k": 0
       },
       {
        "t": "Since yesterday.",
        "tr": {
         "vi": "Từ hôm qua.",
         "th": "ตั้งแต่เมื่อวานครับ",
         "es": "Desde ayer.",
         "de": "Seit gestern."
        },
        "aud": "audio/dlg/chat/en/chat-00945f5fb0.mp3",
        "next": "a7",
        "k": 1
       }
      ]
     },
     "a4": {
      "p": {
       "t": "Do you have a fever?",
       "tr": {
        "vi": "Anh có bị sốt không?",
        "th": "มีไข้ไหมคะ",
        "es": "¿Tiene fiebre?",
        "de": "Haben Sie Fieber?"
       },
       "aud": "audio/dlg/chat/en/chat-87bf7c215a.mp3"
      },
      "c": [
       {
        "t": "Yes, I have a fever.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber."
        },
        "aud": "audio/dlg/chat/en/chat-703ee5ee5a.mp3",
        "next": "a8",
        "k": 0
       },
       {
        "t": "No, I don't have a fever.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber."
        },
        "aud": "audio/dlg/chat/en/chat-f11271bcac.mp3",
        "next": "a9",
        "k": 1
       }
      ]
     },
     "a5": {
      "p": {
       "t": "You've had pain for a long time. You should see a doctor.",
       "tr": {
        "vi": "Anh đau lâu rồi. Anh nên đi khám bác sĩ.",
        "th": "ปวดมานานแล้วนะคะ ควรไปหาหมอค่ะ",
        "es": "Le duele desde hace mucho. Debería ir al médico.",
        "de": "Sie haben schon lange Schmerzen. Sie sollten zum Arzt gehen."
       },
       "aud": "audio/dlg/chat/en/chat-48ab4b27e7.mp3"
      },
      "c": [
       {
        "t": "Yes, where is the hospital?",
        "tr": {
         "vi": "Vâng, bệnh viện ở đâu?",
         "th": "ครับ โรงพยาบาลอยู่ที่ไหนครับ",
         "es": "Sí, ¿dónde está el hospital?",
         "de": "Ja, wo ist das Krankenhaus?"
        },
        "aud": "audio/dlg/chat/en/chat-37a8b17da2.mp3",
        "next": "e_arzt",
        "k": 0
       },
       {
        "t": "I want to buy medicine first.",
        "tr": {
         "vi": "Tôi muốn mua thuốc trước.",
         "th": "ผมอยากซื้อยาก่อนครับ",
         "es": "Quiero comprar un medicamento primero.",
         "de": "Ich möchte zuerst ein Medikament kaufen."
        },
        "aud": "audio/dlg/chat/en/chat-b2b9182b5c.mp3",
        "next": "a4",
        "k": 1
       }
      ]
     },
     "a8": {
      "p": {
       "t": "Are you allergic to any medicine?",
       "tr": {
        "vi": "Anh có bị dị ứng thuốc không?",
        "th": "แพ้ยาไหมคะ",
        "es": "¿Es alérgico a algún medicamento?",
        "de": "Sind Sie gegen ein Medikament allergisch?"
       },
       "aud": "audio/dlg/chat/en/chat-65513eacc6.mp3"
      },
      "c": [
       {
        "t": "No, I'm not allergic to any medicine.",
        "tr": {
         "vi": "Không, tôi không bị dị ứng thuốc.",
         "th": "ไม่ครับ ผมไม่แพ้ยาครับ",
         "es": "No, no soy alérgico a ningún medicamento.",
         "de": "Nein, ich bin gegen kein Medikament allergisch."
        },
        "aud": "audio/dlg/chat/en/chat-db4ac414fd.mp3",
        "next": "a10",
        "k": 0
       },
       {
        "t": "Yes, I'm allergic to antibiotics.",
        "tr": {
         "vi": "Có, tôi bị dị ứng thuốc kháng sinh.",
         "th": "ครับ ผมแพ้ยาปฏิชีวนะครับ",
         "es": "Sí, soy alérgico a los antibióticos.",
         "de": "Ja, ich bin gegen Antibiotika allergisch."
        },
        "aud": "audio/dlg/chat/en/chat-322bd14728.mp3",
        "next": "a11",
        "k": 1
       }
      ]
     },
     "a9": {
      "p": {
       "t": "Take this medicine. Twice a day, after eating.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày hai lần, sau khi ăn.",
        "th": "ทานยานี้นะคะ วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Tome este medicamento. Dos veces al día, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Zweimal am Tag, nach dem Essen."
       },
       "aud": "audio/dlg/chat/en/chat-6e32a296b6.mp3"
      },
      "c": [
       {
        "t": "How much does this medicine cost?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-3cdcbcc70d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "How many times a day do I take it?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?"
        },
        "aud": "audio/dlg/chat/en/chat-1e858726a5.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a10": {
      "p": {
       "t": "Take this medicine. One tablet each time, after eating.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi lần một viên, sau khi ăn.",
        "th": "ทานยานี้นะคะ ครั้งละหนึ่งเม็ด หลังอาหารค่ะ",
        "es": "Tome este medicamento. Una pastilla cada vez, después de comer.",
        "de": "Nehmen Sie dieses Medikament. Jedes Mal eine Tablette, nach dem Essen."
       },
       "aud": "audio/dlg/chat/en/chat-dbd16d5042.mp3"
      },
      "c": [
       {
        "t": "How much does this medicine cost?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-3cdcbcc70d.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "How many times a day do I take it?",
        "tr": {
         "vi": "Tôi uống mấy lần một ngày?",
         "th": "ผมทานวันละกี่ครั้งครับ",
         "es": "¿Cuántas veces al día lo tomo?",
         "de": "Wie oft am Tag nehme ich es?"
        },
        "aud": "audio/dlg/chat/en/chat-1e858726a5.mp3",
        "next": "a13",
        "k": 1
       }
      ]
     },
     "a11": {
      "p": {
       "t": "Then I'll give you another medicine, without antibiotics.",
       "tr": {
        "vi": "Vậy tôi đưa anh thuốc khác, không có kháng sinh.",
        "th": "ถ้าอย่างนั้นจะให้ยาตัวอื่นที่ไม่มีปฏิชีวนะค่ะ",
        "es": "Entonces le doy otro medicamento, sin antibióticos.",
        "de": "Dann gebe ich Ihnen ein anderes Medikament, ohne Antibiotika."
       },
       "aud": "audio/dlg/chat/en/chat-3be123f6ce.mp3"
      },
      "c": [
       {
        "t": "Yes, how much does this medicine cost?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-bdc59e2a89.mp3",
        "next": "a14",
        "k": 0
       },
       {
        "t": "I don't want to take medicine.",
        "tr": {
         "vi": "Tôi không muốn uống thuốc.",
         "th": "ผมไม่อยากทานยาครับ",
         "es": "No quiero tomar medicamentos.",
         "de": "Ich möchte kein Medikament nehmen."
        },
        "aud": "audio/dlg/chat/en/chat-178ae882a2.mp3",
        "next": "e_kein_medikament",
        "k": 1
       }
      ]
     },
     "a13": {
      "p": {
       "t": "Twice a day, after eating.",
       "tr": {
        "vi": "Mỗi ngày hai lần, sau khi ăn.",
        "th": "วันละสองครั้ง หลังอาหารค่ะ",
        "es": "Dos veces al día, después de comer.",
        "de": "Zweimal am Tag, nach dem Essen."
       },
       "aud": "audio/dlg/chat/en/chat-9b1d67ca12.mp3"
      },
      "c": [
       {
        "t": "Understood. How much does this medicine cost?",
        "tr": {
         "vi": "Tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Verstanden. Wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-f7fdb09eb8.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Can I take it before eating?",
        "tr": {
         "vi": "Tôi uống trước khi ăn được không?",
         "th": "ทานก่อนอาหารได้ไหมครับ",
         "es": "¿Puedo tomarlo antes de comer?",
         "de": "Kann ich es vor dem Essen nehmen?"
        },
        "aud": "audio/dlg/chat/en/chat-d2c2a838e2.mp3",
        "next": "a15",
        "k": 1
       }
      ]
     },
     "a15": {
      "p": {
       "t": "No, take it after eating.",
       "tr": {
        "vi": "Không, anh uống sau khi ăn nhé.",
        "th": "ไม่ได้ค่ะ ทานหลังอาหารนะคะ",
        "es": "No, tómelo después de comer.",
        "de": "Nein, nehmen Sie es nach dem Essen."
       },
       "aud": "audio/dlg/chat/en/chat-658fb2f060.mp3"
      },
      "c": [
       {
        "t": "Yes, understood. How much does this medicine cost?",
        "tr": {
         "vi": "Vâng, tôi hiểu rồi. Thuốc này bao nhiêu tiền?",
         "th": "ครับ เข้าใจแล้วครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, entendido. ¿Cuánto cuesta este medicamento?",
         "de": "Ja, verstanden. Wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-ce861396a3.mp3",
        "next": "a12",
        "k": 0
       },
       {
        "t": "Thank you.",
        "tr": {
         "vi": "Cảm ơn chị.",
         "th": "ขอบคุณครับ",
         "es": "Gracias.",
         "de": "Danke."
        },
        "aud": "audio/dlg/chat/en/chat-e279440017.mp3",
        "next": "a19",
        "k": 1
       }
      ]
     },
     "a19": {
      "p": {
       "t": "You're welcome. This medicine costs six dollars.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc này sáu đô la.",
        "th": "ไม่เป็นไรค่ะ ยานี้หกดอลลาร์ค่ะ",
        "es": "De nada. Este medicamento cuesta seis dólares.",
        "de": "Gern geschehen. Dieses Medikament kostet sechs Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-ad6728d80c.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a20": {
      "p": {
       "t": "You're welcome. This stomachache medicine costs four dollars.",
       "tr": {
        "vi": "Không có gì ạ. Thuốc đau bụng này bốn đô la.",
        "th": "ไม่เป็นไรค่ะ ยาแก้ปวดท้องนี้สี่ดอลลาร์ค่ะ",
        "es": "De nada. Este medicamento para el estómago cuesta cuatro dólares.",
        "de": "Gern geschehen. Dieses Medikament gegen Bauchschmerzen kostet vier Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-f3a0e9130c.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "a12": {
      "p": {
       "t": "That's six dollars.",
       "tr": {
        "vi": "Hết sáu đô la ạ.",
        "th": "หกดอลลาร์ค่ะ",
        "es": "Son seis dólares.",
        "de": "Das macht sechs Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-3286cad6e1.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_gut",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "e_karte",
        "k": 1
       }
      ]
     },
     "a14": {
      "p": {
       "t": "This medicine costs eight dollars.",
       "tr": {
        "vi": "Thuốc này tám đô la ạ.",
        "th": "ยานี้แปดดอลลาร์ค่ะ",
        "es": "Este medicamento cuesta ocho dólares.",
        "de": "Dieses Medikament kostet acht Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-6bb8e01a8b.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_allergie",
        "k": 0
       },
       {
        "t": "Too expensive. Is there a cheaper medicine?",
        "tr": {
         "vi": "Đắt quá. Có thuốc rẻ hơn không?",
         "th": "แพงไปครับ มียาที่ถูกกว่าไหมครับ",
         "es": "Es muy caro. ¿Hay un medicamento más barato?",
         "de": "Zu teuer. Gibt es ein billigeres Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-1dbfc4b370.mp3",
        "next": "a16",
        "k": 1
       }
      ]
     },
     "a16": {
      "p": {
       "t": "Yes, this medicine costs four dollars.",
       "tr": {
        "vi": "Có, thuốc này bốn đô la ạ.",
        "th": "มีค่ะ ยานี้สี่ดอลลาร์ค่ะ",
        "es": "Sí, este medicamento cuesta cuatro dólares.",
        "de": "Ja, dieses Medikament kostet vier Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-19a315f885.mp3"
      },
      "c": [
       {
        "t": "OK, I'll take this medicine.",
        "tr": {
         "vi": "Được, tôi lấy thuốc này.",
         "th": "ได้ครับ ผมเอาตัวนี้ครับ",
         "es": "Vale, me llevo este medicamento.",
         "de": "Gut, ich nehme dieses Medikament."
        },
        "aud": "audio/dlg/chat/en/chat-39085b33a3.mp3",
        "next": "e_billiger",
        "k": 0
       },
       {
        "t": "Never mind, I won't buy it.",
        "tr": {
         "vi": "Thôi, tôi không mua.",
         "th": "ช่างเถอะครับ ผมไม่ซื้อครับ",
         "es": "Déjelo, no lo compro.",
         "de": "Lassen Sie es, ich kaufe es nicht."
        },
        "aud": "audio/dlg/chat/en/chat-ce18c5668d.mp3",
        "next": "e_nicht_gekauft",
        "k": 1
       }
      ]
     },
     "a6": {
      "p": {
       "t": "Take this medicine. Three times a day, before eating.",
       "tr": {
        "vi": "Anh uống thuốc này nhé. Mỗi ngày ba lần, trước khi ăn.",
        "th": "ทานยานี้นะคะ วันละสามครั้ง ก่อนอาหารค่ะ",
        "es": "Tome este medicamento. Tres veces al día, antes de comer.",
        "de": "Nehmen Sie dieses Medikament. Dreimal am Tag, vor dem Essen."
       },
       "aud": "audio/dlg/chat/en/chat-cab05da17b.mp3"
      },
      "c": [
       {
        "t": "How much does this medicine cost?",
        "tr": {
         "vi": "Thuốc này bao nhiêu tiền?",
         "th": "ยานี้ราคาเท่าไหร่ครับ",
         "es": "¿Cuánto cuesta este medicamento?",
         "de": "Wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-3cdcbcc70d.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Do I need to avoid any food?",
        "tr": {
         "vi": "Tôi cần kiêng ăn gì không?",
         "th": "ผมต้องงดอาหารอะไรไหมครับ",
         "es": "¿Tengo que evitar alguna comida?",
         "de": "Muss ich bestimmte Speisen meiden?"
        },
        "aud": "audio/dlg/chat/en/chat-24bdb77e85.mp3",
        "next": "a18",
        "k": 1
       }
      ]
     },
     "a7": {
      "p": {
       "t": "You've had pain since yesterday. Do you have a fever?",
       "tr": {
        "vi": "Anh đau từ hôm qua. Anh có bị sốt không?",
        "th": "ปวดตั้งแต่เมื่อวานนะคะ มีไข้ไหมคะ",
        "es": "Le duele desde ayer. ¿Tiene fiebre?",
        "de": "Sie haben seit gestern Schmerzen. Haben Sie Fieber?"
       },
       "aud": "audio/dlg/chat/en/chat-31b99cba69.mp3"
      },
      "c": [
       {
        "t": "Yes, I have a fever.",
        "tr": {
         "vi": "Có, tôi bị sốt.",
         "th": "ครับ ผมมีไข้ครับ",
         "es": "Sí, tengo fiebre.",
         "de": "Ja, ich habe Fieber."
        },
        "aud": "audio/dlg/chat/en/chat-703ee5ee5a.mp3",
        "next": "e_bauch_fieber",
        "k": 0
       },
       {
        "t": "No, I don't have a fever.",
        "tr": {
         "vi": "Không, tôi không bị sốt.",
         "th": "ไม่ครับ ผมไม่มีไข้ครับ",
         "es": "No, no tengo fiebre.",
         "de": "Nein, ich habe kein Fieber."
        },
        "aud": "audio/dlg/chat/en/chat-f11271bcac.mp3",
        "next": "a6",
        "k": 1
       }
      ]
     },
     "a18": {
      "p": {
       "t": "You shouldn't eat spicy or greasy food.",
       "tr": {
        "vi": "Anh không nên ăn đồ cay và đồ dầu mỡ.",
        "th": "ไม่ควรทานอาหารเผ็ดและอาหารมันค่ะ",
        "es": "No debería comer comida picante ni grasienta.",
        "de": "Sie sollten kein scharfes und kein fettiges Essen essen."
       },
       "aud": "audio/dlg/chat/en/chat-d47c4866c8.mp3"
      },
      "c": [
       {
        "t": "Yes, how much does this medicine cost?",
        "tr": {
         "vi": "Vâng, thuốc này bao nhiêu tiền?",
         "th": "ครับ ยานี้ราคาเท่าไหร่ครับ",
         "es": "Sí, ¿cuánto cuesta este medicamento?",
         "de": "Ja, wie viel kostet dieses Medikament?"
        },
        "aud": "audio/dlg/chat/en/chat-bdc59e2a89.mp3",
        "next": "a17",
        "k": 0
       },
       {
        "t": "Thank you, understood.",
        "tr": {
         "vi": "Cảm ơn chị, tôi hiểu rồi.",
         "th": "ขอบคุณครับ เข้าใจแล้วครับ",
         "es": "Gracias, entendido.",
         "de": "Danke, verstanden."
        },
        "aud": "audio/dlg/chat/en/chat-422b5dbb59.mp3",
        "next": "a20",
        "k": 1
       }
      ]
     },
     "a17": {
      "p": {
       "t": "That's four dollars.",
       "tr": {
        "vi": "Hết bốn đô la ạ.",
        "th": "สี่ดอลลาร์ค่ะ",
        "es": "Son cuatro dólares.",
        "de": "Das macht vier Dollar."
       },
       "aud": "audio/dlg/chat/en/chat-e2100c270e.mp3"
      },
      "c": [
       {
        "t": "Here is the money. Thank you!",
        "tr": {
         "vi": "Đây là tiền. Cảm ơn chị!",
         "th": "นี่เงินครับ ขอบคุณครับ",
         "es": "Aquí tiene el dinero. ¡Gracias!",
         "de": "Hier ist das Geld. Danke!"
        },
        "aud": "audio/dlg/chat/en/chat-bea4b30344.mp3",
        "next": "e_bauch",
        "k": 0
       },
       {
        "t": "Can I pay by card?",
        "tr": {
         "vi": "Tôi trả bằng thẻ được không?",
         "th": "จ่ายด้วยบัตรได้ไหมครับ",
         "es": "¿Puedo pagar con tarjeta?",
         "de": "Kann ich mit Karte zahlen?"
        },
        "aud": "audio/dlg/chat/en/chat-e17916b379.mp3",
        "next": "e_bauch_karte",
        "k": 1
       }
      ]
     },
     "e_gut": {
      "p": {
       "t": "Thank you, get well soon!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-0aed81d7c4.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Headache medicine, paid in cash",
       "tr": {
        "vi": "Thuốc đau đầu, trả tiền mặt",
        "th": "ยาแก้ปวดหัว จ่ายเงินสด",
        "es": "Medicamento para el dolor de cabeza, pagado en efectivo",
        "de": "Medikament gegen Kopfschmerzen, bar bezahlt"
       }
      }
     },
     "e_karte": {
      "p": {
       "t": "Yes, you swipe your card here. Get well soon!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-f5375312fc.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Headache medicine, paid by card",
       "tr": {
        "vi": "Thuốc đau đầu, trả bằng thẻ",
        "th": "ยาแก้ปวดหัว จ่ายด้วยบัตร",
        "es": "Medicamento para el dolor de cabeza, pagado con tarjeta",
        "de": "Medikament gegen Kopfschmerzen, mit Karte bezahlt"
       }
      }
     },
     "e_arzt": {
      "p": {
       "t": "The hospital is at the end of this street, on the right.",
       "tr": {
        "vi": "Bệnh viện ở cuối đường này, bên tay phải.",
        "th": "โรงพยาบาลอยู่สุดถนนนี้ ทางขวามือค่ะ",
        "es": "El hospital está al final de esta calle, a la derecha.",
        "de": "Das Krankenhaus ist am Ende dieser Straße, auf der rechten Seite."
       },
       "aud": "audio/dlg/chat/en/chat-803cd3fbf4.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "The pharmacist sent you to the doctor",
       "tr": {
        "vi": "Dược sĩ khuyên bạn đi khám bác sĩ",
        "th": "เภสัชกรแนะนำให้ไปหาหมอ",
        "es": "La farmacéutica te mandó al médico",
        "de": "Die Apothekerin hat dich zum Arzt geschickt"
       }
      }
     },
     "e_allergie": {
      "p": {
       "t": "Thank you, get well soon!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-0aed81d7c4.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "A different medicine because of your allergy",
       "tr": {
        "vi": "Thuốc khác vì bạn bị dị ứng",
        "th": "ยาตัวอื่นเพราะคุณแพ้ยา",
        "es": "Otro medicamento por tu alergia",
        "de": "Anderes Medikament wegen deiner Allergie"
       }
      }
     },
     "e_billiger": {
      "p": {
       "t": "Yes, here is yours. Get well soon!",
       "tr": {
        "vi": "Vâng, của anh đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ นี่ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, aquí está lo suyo. ¡Que se mejore pronto!",
        "de": "Ja, hier ist Ihres. Gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-33cfe88a03.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Bought the cheaper medicine",
       "tr": {
        "vi": "Mua thuốc rẻ hơn",
        "th": "ซื้อยาที่ถูกกว่า",
        "es": "Compraste el medicamento más barato",
        "de": "Das billigere Medikament gekauft"
       }
      }
     },
     "e_nicht_gekauft": {
      "p": {
       "t": "Yes, goodbye!",
       "tr": {
        "vi": "Vâng, tạm biệt anh!",
        "th": "ได้ค่ะ ลาก่อนค่ะ",
        "es": "Sí, ¡adiós!",
        "de": "Ja, auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-3060c6ebba.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "Bought no medicine",
       "tr": {
        "vi": "Không mua thuốc nào",
        "th": "ไม่ได้ซื้อยา",
        "es": "No compraste ningún medicamento",
        "de": "Kein Medikament gekauft"
       }
      }
     },
     "e_kein_medikament": {
      "p": {
       "t": "Yes, rest a lot. Goodbye!",
       "tr": {
        "vi": "Vâng, anh nghỉ ngơi nhiều nhé. Tạm biệt anh!",
        "th": "ได้ค่ะ พักผ่อนเยอะ ๆ นะคะ ลาก่อนค่ะ",
        "es": "Sí, descanse mucho. ¡Adiós!",
        "de": "Ja, ruhen Sie sich viel aus. Auf Wiedersehen!"
       },
       "aud": "audio/dlg/chat/en/chat-9e35c4cdcd.mp3"
      },
      "end": true,
      "stars": 1,
      "label": {
       "t": "You didn't want to take medicine",
       "tr": {
        "vi": "Bạn không muốn uống thuốc",
        "th": "คุณไม่อยากทานยา",
        "es": "No quisiste tomar medicamentos",
        "de": "Du wolltest kein Medikament nehmen"
       }
      }
     },
     "e_bauch": {
      "p": {
       "t": "Thank you, get well soon!",
       "tr": {
        "vi": "Cảm ơn anh, chúc anh mau khỏe!",
        "th": "ขอบคุณค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "¡Gracias, que se mejore pronto!",
        "de": "Danke, gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-0aed81d7c4.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Stomach medicine, paid in cash",
       "tr": {
        "vi": "Thuốc đau bụng, trả tiền mặt",
        "th": "ยาแก้ปวดท้อง จ่ายเงินสด",
        "es": "Medicamento para el estómago, pagado en efectivo",
        "de": "Medikament gegen Bauchschmerzen, bar bezahlt"
       }
      }
     },
     "e_bauch_karte": {
      "p": {
       "t": "Yes, you swipe your card here. Get well soon!",
       "tr": {
        "vi": "Được ạ, anh quẹt thẻ ở đây. Chúc anh mau khỏe!",
        "th": "ได้ค่ะ รูดบัตรตรงนี้ค่ะ ขอให้หายไว ๆ นะคะ",
        "es": "Sí, pasa la tarjeta aquí. ¡Que se mejore pronto!",
        "de": "Ja, Sie ziehen die Karte hier durch. Gute Besserung!"
       },
       "aud": "audio/dlg/chat/en/chat-f5375312fc.mp3"
      },
      "end": true,
      "stars": 3,
      "label": {
       "t": "Stomach medicine, paid by card",
       "tr": {
        "vi": "Thuốc đau bụng, trả bằng thẻ",
        "th": "ยาแก้ปวดท้อง จ่ายด้วยบัตร",
        "es": "Medicamento para el estómago, pagado con tarjeta",
        "de": "Medikament gegen Bauchschmerzen, mit Karte bezahlt"
       }
      }
     },
     "e_bauch_fieber": {
      "p": {
       "t": "If you have a stomachache and a fever, you should see a doctor.",
       "tr": {
        "vi": "Đau bụng kèm sốt thì anh nên đi khám bác sĩ.",
        "th": "ถ้าปวดท้องและมีไข้ ควรไปหาหมอนะคะ",
        "es": "Si le duele el estómago y tiene fiebre, debería ir al médico.",
        "de": "Bei Bauchschmerzen und Fieber sollten Sie zum Arzt gehen."
       },
       "aud": "audio/dlg/chat/en/chat-09db520b53.mp3"
      },
      "end": true,
      "stars": 2,
      "label": {
       "t": "Stomachache with fever: see a doctor",
       "tr": {
        "vi": "Đau bụng kèm sốt: đi khám bác sĩ",
        "th": "ปวดท้องและมีไข้: ไปหาหมอ",
        "es": "Dolor de estómago con fiebre: al médico",
        "de": "Bauchschmerzen mit Fieber: zum Arzt"
       }
      }
     }
    }
   }
  }
 ]
};
