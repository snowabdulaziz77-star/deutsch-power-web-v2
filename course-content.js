// DeutschPower CEFR kurs banki. Savollar mustaqil tuzilgan; rasmiy imtihon materiali emas.
const q=(text,opts,correct,why)=>[text,opts,correct,why];
const task=(title,prompt,steps,phrases,sample)=>({title,prompt,steps,phrases,sample});
const taskSet=(title,icon,intro,tasks)=>({title,icon,intro,tasks});

export const COURSE={
a1_speaking:taskSet('A1 · Sprechen','🗣️','Oddiy kundalik mavzularda gapirishni mashq qiling.',[
task('O‘zingni tanishtir','Stell dich bitte vor. Isming, yoshing, qayerdan ekaning va tillaring haqida 5–6 gap ayt.', ['Ism va yosh','Shahar yoki mamlakat','Tillar va qiziqishlar'],['Ich heiße …','Ich bin … Jahre alt.','Ich komme aus …','In meiner Freizeit …'], 'Hallo! Ich heiße Ali. Ich bin 18 Jahre alt und komme aus Usbekistan. Ich wohne in Taschkent. Ich spreche Usbekisch und lerne Deutsch. In meiner Freizeit lese ich gern.'),
task('Oilang haqida','Erzähl etwas über deine Familie. Oila a’zolaringni tanishtir.', ['Oila a’zolari soni','Bir yoki ikki kishini tasvirlash','Birga nima qilishingiz'],['Meine Familie besteht aus …','Mein Vater arbeitet als …','Wir verbringen gern Zeit zusammen.'], 'Meine Familie ist nicht sehr groß. Ich habe einen Bruder und eine Schwester. Am Wochenende essen wir oft zusammen.'),
task('Kun tartibing','Beschreibe deinen Tagesablauf. Ertalabdan kechgacha nimalar qilishingni ayt.', ['Qachon uyg‘onishing','O‘qish yoki ish','Kechqurun nima qilishing'],['Ich stehe um … Uhr auf.','Danach …','Am Nachmittag …','Abends …'], 'Ich stehe um sieben Uhr auf. Danach frühstücke ich. Um acht Uhr gehe ich zur Schule. Am Nachmittag mache ich meine Hausaufgaben.'),
task('Do‘konda suhbat','Du bist in einem Geschäft. Verkäuferdan mahsulot narxi va o‘lchamini so‘ra.', ['Salomlashish','Mahsulot va narxni so‘rash','Xarid uchun rahmat aytish'],['Guten Tag!','Wie viel kostet …?','Haben Sie das in Größe …?','Ich nehme es.'], 'Guten Tag! Wie viel kostet diese Jacke? Haben Sie sie in Größe M? Gut, ich nehme sie. Vielen Dank!')]),
a1_writing:taskSet('A1 · Schreiben','✍️','Qisqa xabar va oddiy matnlar yozing.',[
task('Do‘stga taklifnoma','Do‘stingni shanba kuni tug‘ilgan kuningga taklif qil. 30–40 so‘z.', ['Salomlashish va sabab','Kun, vaqt va joy','Javob so‘rash'],['Hallo …,','Ich habe am Samstag Geburtstag.','Die Feier beginnt um …','Kannst du kommen?'], 'Hallo Sara, ich habe am Samstag Geburtstag. Die Feier beginnt um 16 Uhr bei mir zu Hause. Ich mache Pizza und Kuchen. Kannst du kommen? Liebe Grüße, Ali'),
task('Kechikish haqida xabar','Kursga kech qolishingni o‘qituvchiga yoz.', ['Uzr so‘rash','Sababni qisqa aytish','Qachon yetib borishing'],['Entschuldigung,','Ich komme heute leider später.','Der Bus hat Verspätung.','Bis gleich.'], 'Guten Morgen, entschuldigen Sie bitte. Ich komme heute etwa zehn Minuten später, weil der Bus Verspätung hat. Bis gleich!'),
task('Dam olish kuni','Dam olish kuning haqida 5–6 gap yoz.', ['Qayerga borganing','Kim bilan bo‘lganing','Nima qilganing'],['Am Wochenende war ich …','Ich bin mit … gegangen.','Es hat mir gut gefallen.'], 'Am Wochenende war ich im Park. Ich bin mit meiner Familie dorthin gegangen. Wir haben spaziert und Fotos gemacht. Das Wetter war schön.'),
task('Oddiy anketa','O‘zing haqingda qisqa profil yoz.', ['Ism va yashash joyi','O‘qish yoki ish','Qiziqishlar'],['Ich heiße …','Ich wohne in …','Ich interessiere mich für …'], 'Ich heiße Madina und wohne in Andijan. Ich besuche eine Schule und lerne Deutsch. Ich interessiere mich für Musik und Bücher.')]),

a2_grammar:{title:'A2 · Grammatik',icon:'🧩',intro:'Perfekt, Dativ, taqqoslash, predloglar va ergash gaplar.',questions:[
q('Gestern ___ wir ins Kino gegangen.',['haben','sind','werden'],1,'Harakat yo‘nalishini bildirgan gehen Perfektda sein bilan keladi.'),
q('Ich interessiere mich ___ Musik.',['für','mit','über'],0,'sich interessieren für + Akkusativ.'),
q('Kannst du ___ bitte helfen?',['ich','mich','mir'],2,'helfen fe’li Dativ talab qiladi: mir helfen.'),
q('Das ist der ___ Film, den ich kenne.',['interessanteste','interessanter','interessant'],0,'Superlativ: der interessanteste Film.'),
q('Ich lerne Deutsch, ___ ich in Deutschland studieren möchte.',['weil','obwohl','wenn'],0,'weil sababni bildiradi, fe’l ergash gap oxirida.'),
q('Wenn es morgen regnet, ___ wir zu Hause.',['bleiben','blieben','geblieben'],0,'Haqiqiy shart: wenn + Präsens, bosh gap Präsens.'),
q('Sie hat vergessen, die Tür ___.',['abschließen','abzuschließen','abgeschlossen'],1,'vergessen + zu + Infinitiv.'),
q('Wir warten schon ___ einer Stunde.',['seit','vor','für'],0,'seit hozirgacha davom etayotgan vaqt uchun.'),
q('Ich freue mich ___ deinen Besuch.',['auf','an','von'],0,'sich freuen auf + Akkusativ — kelajakdagi voqea.'),
q('Er fährt ___ dem Zug nach Köln.',['mit','bei','zu'],0,'mit + Dativ: mit dem Zug.'),
q('Das Wetter ist heute ___ als gestern.',['gut','besser','am besten'],1,'gut sifatining Komparativi — besser.'),
q('Ich weiß nicht, ___ der Zug ankommt.',['wann','weil','dass'],0,'Bilvosita savol: wann der Zug ankommt.'),
q('Nachdem ich gegessen hatte, ___ ich spazieren.',['ging','gehe','gegangen'],0,'Nachdem + Plusquamperfekt, keyingi harakat Präteritum.'),
q('Du solltest mehr Wasser ___.',['trinken','trinkst','getrunken'],0,'Modal fe’ldan keyin infinitiv keladi.'),
q('Das Paket wird morgen ___.',['geliefert','liefern','lieferte'],0,'Passiv Präsens: werden + Partizip II.')
]},
a2_reading:{title:'A2 · Lesen',icon:'📖',intro:'E’lon, xat va kundalik matnlardan muhim ma’lumotni toping.',passage:'Liebe Bewohnerinnen und Bewohner,\\nam kommenden Samstag findet in unserem Wohnhaus ein gemeinsamer Aufräumtag statt. Wir treffen uns um 9 Uhr im Innenhof. Bitte bringt Handschuhe und, wenn möglich, einen Besen mit. Nach der Arbeit gibt es ab 13 Uhr Getränke und einen kleinen Imbiss. Wer teilnehmen möchte, trägt sich bitte bis Donnerstag in die Liste im Eingangsbereich ein. Bei schlechtem Wetter wird die Aktion um eine Woche verschoben.\\n\\nViele Grüße\\nDie Hausverwaltung',questions:[
q('Wann findet der Aufräumtag statt?',['Am kommenden Samstag','Am Donnerstag','In zwei Wochen'],0,'Matnda kelasi shanba kuni deb yozilgan.'),
q('Wo treffen sich die Bewohner?',['Im Park','Im Innenhof','Vor dem Supermarkt'],1,'Uchrashuv ichki hovlida.'),
q('Was sollen die Teilnehmer mitbringen?',['Handschuhe und möglichst einen Besen','Essen für alle','Eine Liste und Getränke'],0,'Qo‘lqop va imkon bo‘lsa supurgi olib kelish so‘ralgan.'),
q('Wann gibt es einen Imbiss?',['Um 9 Uhr','Um 12 Uhr','Ab 13 Uhr'],2,'Yengil ovqat soat 13:00 dan keyin.'),
q('Bis wann soll man sich anmelden?',['Bis Donnerstag','Bis Samstag','Bis nächste Woche'],0,'Ro‘yxatga payshanbagacha yozilish kerak.'),
q('Was passiert bei schlechtem Wetter?',['Die Aktion fällt ganz aus.','Sie wird um eine Woche verschoben.','Sie findet drinnen statt.'],1,'Yomon ob-havoda tadbir bir haftaga suriladi.'),
q('Wer hat die Nachricht geschrieben?',['Die Hausverwaltung','Ein Nachbar','Die Polizei'],0,'Xabar uy boshqaruvi nomidan yozilgan.'),
q('Worum geht es hauptsächlich?',['Um eine gemeinsame Aufräumaktion','Um eine Wohnungsbesichtigung','Um einen Umzug'],0,'Matn umumiy tozalash kuni haqida.') ]},
a2_listening:{title:'A2 · Hören',icon:'🎧',intro:'Qisqa e’lon va telefon xabarlarini tinglang.',questions:[
q('Wann beginnt der Elternabend?',['Um 17:30 Uhr','Um 18:30 Uhr','Um 19:30 Uhr'],1,'Ovoz: Der Elternabend beginnt um halb sieben.','Der Elternabend beginnt um halb sieben.','audio'),
q('Warum kann Nina heute nicht kommen?',['Sie ist krank.','Sie muss arbeiten.','Der Zug fällt aus.'],0,'Ovozda Nina o‘zini yaxshi his qilmayotganini aytadi.','Ich kann heute leider nicht kommen, weil ich Fieber habe.','audio'),
q('Wo soll Herr Weber warten?',['Vor dem Haupteingang','An der Haltestelle','Im zweiten Stock'],0,'Ovoz: Bitte warten Sie vor dem Haupteingang.','Bitte warten Sie vor dem Haupteingang.','audio'),
q('Was kostet das Monatsticket?',['49 Euro','59 Euro','69 Euro'],1,'Ovoz: Das Monatsticket kostet neunundfünfzig Euro.','Das Monatsticket kostet neunundfünfzig Euro.','audio'),
q('Was soll Amir zum Kurs mitbringen?',['Sein Wörterbuch','Seinen Laptop','Seinen Reisepass'],0,'Ovozda lug‘at olib kelish aytiladi.','Bitte bring dein Wörterbuch zum Kurs mit.','audio'),
q('Wann schließt die Bibliothek heute?',['Um 16 Uhr','Um 18 Uhr','Um 20 Uhr'],1,'Ovoz: Heute schließen wir um achtzehn Uhr.','Heute schließen wir um achtzehn Uhr.','audio'),
q('Wohin fährt der Bus 24?',['Zum Flughafen','Zum Stadtzentrum','Zum Bahnhof'],2,'Ovoz: Der Bus 24 fährt zum Bahnhof.','Der Bus 24 fährt heute direkt zum Bahnhof.','audio'),
q('Was hat die Kundin bestellt?',['Eine Suppe und Tee','Salat und Kaffee','Kuchen und Wasser'],0,'Ovozda sho‘rva va choy buyurtma qilinadi.','Ich nehme eine Suppe und einen Tee, bitte.','audio')
]},

b1_grammar:{title:'B1 · Grammatik',icon:'🧠',intro:'Passiv, Konjunktiv II, Relativsätze va murakkab bog‘lovchilar.',questions:[
q('Wenn ich mehr Zeit hätte, ___ ich öfter Sport treiben.',['würde','werde','wurde'],0,'Konjunktiv II: würde + Infinitiv.'),
q('Das ist die Kollegin, ___ ich gestern geholfen habe.',['der','die','deren'],0,'helfen + Dativ; Relativpronomen der.'),
q('Die Brücke ___ im letzten Jahr renoviert.',['wurde','hat','ist'],0,'Passiv Präteritum: wurde + Partizip II.'),
q('Obwohl er müde war, ___ er weiter.',['arbeitete','arbeitet','gearbeitet'],0,'Obwohl bilan ergash gap, bosh gapda Präteritum.'),
q('Ich spare Geld, ___ ich mir ein Fahrrad kaufen kann.',['damit','obwohl','während'],0,'damit maqsadni bildiradi.'),
q('Nachdem sie die Prüfung bestanden ___, feierte sie mit Freunden.',['hatte','hat','ist'],0,'Plusquamperfekt: hatte bestanden.'),
q('Er bat mich, ihm sofort ___.',['anzurufen','anrufen','angerufen'],0,'bitten + Akkusativ + zu-Infinitiv.'),
q('Je länger man übt, ___ sicherer wird man.',['desto','ob','denn'],0,'Je ..., desto ... tuzilmasi.'),
q('Ich erinnere mich ___ unseren ersten Schultag.',['an','auf','mit'],0,'sich erinnern an + Akkusativ.'),
q('Der Bericht muss bis morgen ___ werden.',['fertiggestellt','fertigstellen','fertigstellte'],0,'Modal + Passiv: muss + Partizip II + werden.'),
q('Er tut so, als ___ er alles verstanden.',['hätte','hat','wird'],0,'als bilan Konjunktiv II: als hätte er verstanden.'),
q('Sie fragte mich, ___ ich am Wochenende Zeit hätte.',['ob','wenn','weil'],0,'Bilvosita ha/yo‘q savoli ob bilan boshlanadi.'),
q('Wegen ___ schlechten Wetters blieb das Spiel aus.',['des','dem','den'],0,'wegen + Genitiv: des schlechten Wetters.'),
q('Nicht nur die Kosten, ___ auch die Qualität ist wichtig.',['sondern','aber','denn'],0,'nicht nur ..., sondern auch ...'),
q('Er hat den Termin abgesagt, ___ er krank geworden ist.',['da','trotzdem','während'],0,'da sababni bildiruvchi ergash bog‘lovchi.')
]},
b1_reading:{title:'B1 · Lesen',icon:'📖',intro:'Ish, ta’lim va jamiyat mavzusidagi maqolalarni tushuning.',passage:'Immer mehr Unternehmen ermöglichen ihren Beschäftigten, teilweise von zu Hause aus zu arbeiten. Viele schätzen die gewonnene Flexibilität: Der Arbeitsweg fällt weg und private Termine lassen sich leichter organisieren. Gleichzeitig berichten einige Beschäftigte, dass ihnen der direkte Austausch mit Kolleginnen und Kollegen fehlt. Fachleute empfehlen deshalb klare Absprachen im Team. Beispielsweise können feste Büro-Tage dafür sorgen, dass persönliche Gespräche weiterhin stattfinden. Entscheidend ist nicht, von welchem Ort aus gearbeitet wird, sondern ob Aufgaben zuverlässig erledigt werden und die Zusammenarbeit funktioniert.',questions:[
q('Was ist ein Vorteil der Arbeit von zu Hause?',['Der Arbeitsweg entfällt.','Man hat keine Aufgaben.','Alle Meetings werden abgesagt.'],0,'Uyda ishlaganda ishga borish yo‘li kerak bo‘lmaydi.'),
q('Was vermissen manche Beschäftigte?',['Den direkten Austausch im Team','Die technischen Geräte','Die Kunden'],0,'Ba’zilarga hamkasblar bilan bevosita muloqot yetishmaydi.'),
q('Was empfehlen Fachleute?',['Klare Absprachen im Team','Jeden Tag Überstunden','Nur schriftliche Kommunikation'],0,'Mutaxassislar jamoada aniq kelishuvlarni tavsiya qiladi.'),
q('Wozu können feste Büro-Tage dienen?',['Persönliche Gespräche zu ermöglichen','Die Arbeitszeit zu verlängern','Urlaub zu planen'],0,'Belgilangan ofis kunlari shaxsiy suhbatlarni saqlab qoladi.'),
q('Was ist laut Text entscheidend?',['Dass Aufgaben und Zusammenarbeit funktionieren','Dass alle zu Hause arbeiten','Dass das Büro geschlossen bleibt'],0,'Asosiy mezon — vazifalar bajarilishi va hamkorlik.'),
q('Was bedeutet „Flexibilität“ im Text?',['Arbeitszeit und Ort besser organisieren können','Immer erreichbar sein müssen','Weniger Verantwortung haben'],0,'Bu yerda moslashuvchanlik ishni qulay tashkil qilishdir.'),
q('Welche Aussage passt zum Text?',['Homeoffice hat Vorteile und Herausforderungen.','Homeoffice ist für alle ungeeignet.','Büroarbeit ist nicht mehr nötig.'],0,'Matn ikki tomonni ham ko‘rsatadi.'),
q('Worum geht es hauptsächlich?',['Um Chancen und Grenzen von Homeoffice','Um eine neue Software','Um die Gehälter im Büro'],0,'Maqola masofadan ishlashning afzalliklari va qiyinchiliklari haqida.')
]},
b1_listening:{title:'B1 · Hören',icon:'🎧',intro:'Suhbat va e’lonlarning asosiy mazmunini ilg‘ang.',questions:[
q('Warum wird der Termin verschoben?',['Die Ärztin ist verhindert.','Der Patient ist im Urlaub.','Die Praxis ist umgezogen.'],0,'Ovoz: Die Ärztin muss heute länger operieren.','Die Ärztin muss heute länger operieren.','audio'),
q('Was soll Frau Lang bis Freitag schicken?',['Die unterschriebenen Unterlagen','Ein Foto','Ihre Rechnung'],0,'Ovoz: Bitte schicken Sie die unterschriebenen Unterlagen bis Freitag.','Bitte schicken Sie die unterschriebenen Unterlagen bis Freitag.','audio'),
q('Welche Änderung gibt es beim Zug?',['Er fährt von einem anderen Gleis.','Er fällt vollständig aus.','Er kommt früher an.'],0,'Ovoz: Der Zug fährt heute von Gleis sieben statt Gleis fünf.','Der Zug fährt heute von Gleis sieben statt Gleis fünf.','audio'),
q('Was hat das Team beschlossen?',['Ein wöchentliches Treffen','Eine längere Mittagspause','Ein neues Büro'],0,'Ovoz: Wir treffen uns ab nächster Woche jeden Montag.','Ab nächster Woche treffen wir uns jeden Montag um neun.','audio'),
q('Warum lernt Jonas online?',['Der Kurs passt besser zu seinem Zeitplan.','Die Schule ist geschlossen.','Er wohnt im Ausland.'],0,'Ovozda uning ish jadvali haqida aytiladi.','Der Onlinekurs passt besser zu meinem wechselnden Arbeitsplan.','audio'),
q('Was ist das Problem der Wohnung?',['Die Heizung funktioniert nicht.','Das Fenster ist zu klein.','Die Miete wurde erhöht.'],0,'Ovoz: Seit gestern funktioniert die Heizung nicht.','Seit gestern funktioniert die Heizung nicht.','audio'),
q('Wann soll die Präsentation abgegeben werden?',['Am Mittwoch','Am Donnerstag','Am Freitag'],1,'Ovoz: Bitte geben Sie die Präsentation bis Donnerstag ab.','Bitte geben Sie die Präsentation bis Donnerstag ab.','audio'),
q('Was empfiehlt die Sprecherin?',['Frühzeitig einen Platz zu reservieren','Mit dem Auto zu kommen','Ein anderes Restaurant zu wählen'],0,'Ovoz: Reservieren Sie am besten frühzeitig.','Reservieren Sie am besten frühzeitig einen Platz.','audio')
]},

b2_grammar:{title:'B2 · Grammatik',icon:'🧠',intro:'Anspruchsvolle Satzstrukturen, Nominalisierung und Konjunktiv.',questions:[
q('Hätte ich die Information früher erhalten, ___ ich anders entschieden.',['hätte','habe','werde'],0,'Irreale Bedingung in der Vergangenheit: hätte + Partizip II.'),
q('Die Maßnahme, ___ Wirksamkeit umstritten ist, wird geprüft.',['deren','die','der'],0,'Relativpronomen Genitiv feminin: deren Wirksamkeit.'),
q('Die Daten müssen sorgfältig ___ werden.',['ausgewertet','auswerten','auswertete'],0,'Passiv mit Modalverb: müssen + Partizip II + werden.'),
q('Er bestand darauf, ___ informiert zu werden.',['rechtzeitig','rechtzeitiger','rechtzeitigem'],0,'Adverb beschreibt, wann informiert werden soll.'),
q('Je stärker die Nachfrage steigt, ___ höher werden die Preise.',['desto','obwohl','während'],0,'Je ..., desto ... korrelative Konjunktion.'),
q('Die Entscheidung wurde getroffen, ___ sämtliche Alternativen geprüft worden waren.',['nachdem','obwohl','damit'],0,'nachdem bilan oldin sodir bo‘lgan ish ifodalanadi.'),
q('Es ist keineswegs sicher, ___ die Reform erfolgreich sein wird.',['ob','dass','denn'],0,'Noaniqlik / ha-yo‘q bilvosita savol: ob.'),
q('Die Ergebnisse lassen ___ darauf schließen, dass ...',['darauf','daran','damit'],0,'auf etwas schließen lassen — xulosa qilishga asos bo‘lmoq.'),
q('Anstatt die Ursachen zu untersuchen, ___ man lediglich die Symptome.',['behandelte','behandeln','behandelt'],0,'Anstatt ... zu bilan qarama-qarshi harakat.'),
q('Die Zahl der Anträge ist deutlich ___ als im Vorjahr.',['höher','am höchsten','hoch'],0,'Ikki holat qiyoslanadi: höher.'),
q('Der Vorschlag wurde angenommen, ___ es zahlreiche Einwände gab.',['obwohl','sodass','indem'],0,'obwohl qarama-qarshilikni bildiradi.'),
q('Die Behörde teilte mit, die Frist ___ verlängert worden.',['sei','ist','wird'],0,'Bilvosita nutq Konjunktiv I: sei verlängert worden.'),
q('Bei konsequenter Umsetzung ___ sich die Kosten senken.',['lassen','lässt','ließ'],0,'sich lassen + Infinitiv — imkoniyat/passiv ma’nosi.'),
q('Die Studie weist darauf hin, ___ weitere Untersuchungen nötig sind.',['dass','ob','wenn'],0,'dass ergash gapida tuslangan fe’l oxirda.'),
q('Ungeachtet ___ Kritik wurde das Vorhaben fortgesetzt.',['der','die','den'],0,'ungeachtet + Genitiv: der Kritik.')
]},
b2_reading:{title:'B2 · Lesen',icon:'📖',intro:'Murakkabroq maqolalardagi dalil va xulosalarni tahlil qiling.',passage:'Die Digitalisierung öffentlicher Dienstleistungen wird häufig als Möglichkeit betrachtet, Verwaltungsabläufe effizienter zu gestalten. Anträge können online eingereicht und Bearbeitungsstände jederzeit eingesehen werden. Dennoch darf die technische Modernisierung nicht mit tatsächlicher Zugänglichkeit gleichgesetzt werden. Menschen mit geringer digitaler Erfahrung oder eingeschränktem Internetzugang benötigen weiterhin alternative Wege. Eine erfolgreiche Digitalstrategie sollte daher nicht nur neue Plattformen bereitstellen, sondern auch verständliche Informationen, barrierearme Gestaltung und persönliche Unterstützung anbieten. Erst wenn diese Voraussetzungen erfüllt sind, kann die Digitalisierung zu mehr Teilhabe führen, statt bestehende Unterschiede zu verstärken.',questions:[
q('Welche Chance bietet die Digitalisierung laut Text?',['Verwaltungsabläufe effizienter zu machen','Alle Behörden abzuschaffen','Persönliche Beratung zu verbieten'],0,'Online-Anträge können Abläufe vereinfachen.'),
q('Wovor warnt der Text?',['Technische Modernisierung mit Zugänglichkeit gleichzusetzen','Zu viele persönliche Gespräche','Zu kurze Bearbeitungszeiten'],0,'Ein digitales Angebot ist nicht automatisch für alle zugänglich.'),
q('Wer benötigt möglicherweise alternative Wege?',['Menschen mit wenig digitaler Erfahrung','Nur IT-Fachkräfte','Ausschließlich Studierende'],0,'Der Text nennt geringe digitale Erfahrung und eingeschränkten Internetzugang.'),
q('Was gehört zu einer erfolgreichen Digitalstrategie?',['Verständliche Informationen und Unterstützung','Nur neue Geräte','Ausschließlich automatisierte Antworten'],0,'Plattformen, Barrierefreiheit und persönliche Hilfe sind nötig.'),
q('Was bedeutet „Teilhabe“ in diesem Zusammenhang?',['Angebote nutzen und am gesellschaftlichen Leben teilnehmen können','Eine technische Prüfung bestehen','Eine Behörde leiten'],0,'Teilhabe bedeutet Zugang und Mitwirkung.'),
q('Welche Aussage fasst die Position des Textes zusammen?',['Digitalisierung muss inklusiv gestaltet werden.','Digitale Dienste lösen jedes Problem.','Analoge Angebote sollten sofort verschwinden.'],0,'Der Text fordert digitale und alternative Zugänge.'),
q('Welche Funktion hat „Dennoch“ im Text?',['Es leitet einen Gegensatz ein.','Es nennt eine Folge.','Es führt ein Beispiel ein.'],0,'Dennoch zeigt den Gegensatz zur vorherigen positiven Möglichkeit.'),
q('Was könnte passieren, wenn Zugänge fehlen?',['Bestehende Unterschiede könnten größer werden.','Alle Verfahren würden schneller.','Niemand würde digitale Dienste nutzen.'],0,'Der letzte Satz warnt vor verstärkten Unterschieden.')
]},
b2_listening:{title:'B2 · Hören',icon:'🎧',intro:'Intervyu va taqdimotlardan nuqtayi nazar va sabablarni aniqlang.',questions:[
q('Was kritisiert der Experte an der Studie?',['Die Stichprobe ist zu klein.','Die Ergebnisse sind zu aktuell.','Die Fragen sind zu einfach.'],0,'Ovoz: Die Stichprobe ist nicht repräsentativ genug.','Die Stichprobe ist nicht repräsentativ genug.','audio'),
q('Welche Voraussetzung nennt die Sprecherin für den Erfolg?',['Eine langfristige Finanzierung','Mehr Werbung','Ein größeres Gebäude'],0,'Ovozda uzoq muddatli moliyalashtirish zarurligi aytiladi.','Ohne eine langfristige Finanzierung ist das Projekt nicht tragfähig.','audio'),
q('Warum wurde der Start verschoben?',['Die technische Prüfung ist noch nicht abgeschlossen.','Das Personal fehlt vollständig.','Die Nachfrage ist gesunken.'],0,'Ovoz: Die technische Prüfung dauert länger als geplant.','Die technische Prüfung dauert länger als geplant.','audio'),
q('Welche Position vertritt der Gast?',['Regeln sollen regelmäßig überprüft werden.','Regeln dürfen nie geändert werden.','Regeln sind grundsätzlich unnötig.'],0,'Ovozda qoidalarni muntazam baholash kerakligi aytiladi.','Regeln sollten regelmäßig überprüft und bei Bedarf angepasst werden.','audio'),
q('Was ist das zentrale Ergebnis der Befragung?',['Viele wünschen sich flexible Arbeitszeiten.','Alle möchten ins Büro zurück.','Niemand nutzt digitale Angebote.'],0,'Ovoz: Die Mehrheit bevorzugt flexible Arbeitszeiten.','Die Mehrheit der Befragten bevorzugt flexible Arbeitszeiten.','audio'),
q('Worauf weist die Forscherin besonders hin?',['Auf die Grenzen der Daten','Auf die Kosten der Reise','Auf die Länge des Berichts'],0,'Ovoz: Die Daten erlauben keine eindeutigen Kausalaussagen.','Die Daten erlauben keine eindeutigen Kausalaussagen.','audio'),
q('Was empfiehlt der Moderator?',['Die unterschiedlichen Perspektiven einzubeziehen','Die Diskussion sofort zu beenden','Nur eine Quelle zu verwenden'],0,'Ovoz: Wir sollten unterschiedliche Perspektiven berücksichtigen.','Wir sollten unterschiedliche Perspektiven berücksichtigen.','audio'),
q('Warum ist die Maßnahme umstritten?',['Nutzen und Kosten werden unterschiedlich bewertet.','Sie wurde noch nicht angekündigt.','Sie betrifft nur eine Person.'],0,'Ovozda foyda va xarajatlar bahosi turlicha ekani aytiladi.','Die Maßnahme ist umstritten, weil Nutzen und Kosten unterschiedlich bewertet werden.','audio')
]},

c1_grammar:{title:'C1 · Grammatik & Stil',icon:'🎓',intro:'Murakkab sintaksis, nominal uslub, Konjunktiv va bog‘lanish vositalari.',questions:[
q('Es sei darauf ___, dass die Ergebnisse vorläufig sind.',['hingewiesen','hinweisen','hinweisend'],0,'Es sei darauf hingewiesen — rasmiy passiv ibora.'),
q('Die These, ___ Plausibilität zunächst überzeugte, wurde später widerlegt.',['deren','die','der'],0,'deren — feminin Genitiv, Plausibilität so‘ziga tegishli.'),
q('Die Daten, ___ sich die Analyse stützt, stammen aus drei Erhebungen.',['auf die','deren','mit denen'],0,'sich stützen auf + Akkusativ; Plural: auf die.'),
q('Unter der Voraussetzung, dass alle Angaben korrekt ___, kann der Antrag bearbeitet werden.',['sind','sein','wären'],0,'Haqiqiy shartda Präsens: Angaben sind korrekt.'),
q('Die Autorin formuliert bewusst zurückhaltend, ___ keine voreiligen Schlüsse entstehen.',['damit','obgleich','indem'],0,'damit maqsadni bildiradi.'),
q('Nicht zuletzt ___ die langfristigen Folgen berücksichtigt werden.',['sollten','sollte','soll'],0,'Ko‘plikdagi Folgen bilan sollten.'),
q('Die Ergebnisse legen nahe, ___ ein weiterer Faktor eine Rolle spielt.',['dass','ob','wobei'],0,'legen nahe, dass — xulosa qilishga asos beradi.'),
q('So überzeugend die Argumentation wirkt, ___ weist sie methodische Schwächen auf.',['so','dennoch','indem'],1,'Qarama-qarshi fikrni dennoch bog‘laydi.'),
q('Die Entscheidung erfolgte ungeachtet ___ erheblichen Bedenken.',['der','die','den'],0,'ungeachtet + Genitiv: der Bedenken.'),
q('Die Studie ist insofern relevant, ___ sie eine Forschungslücke schließt.',['als','ob','wenn'],0,'insofern ..., als ... — shu jihatdan-ki.'),
q('Es bleibt abzuwarten, inwieweit sich die Annahme ___ lässt.',['bestätigen','bestätigt','bestätigend'],0,'sich lassen + Infinitiv.'),
q('Die Maßnahme, deren Umsetzung aufwendig ist, ___ schrittweise eingeführt.',['wird','werden','wurde'],0,'Maßnahme birlik, Passiv Präsens: wird eingeführt.'),
q('Er äußerte Zweifel daran, ___ die Datenlage ausreichend sei.',['ob','dass','weil'],0,'Zweifel daran, ob — shubha ifodasi.'),
q('Die Befunde sind keineswegs eindeutig; ___ bedarf es weiterer Forschung.',['vielmehr','folglich','obwohl'],0,'vielmehr bu yerda oldingi fikrni aniqlashtiradi.'),
q('Die Ergebnisse sind, vorbehaltlich einer unabhängigen Prüfung, als belastbar ___.',['anzusehen','ansehen','angesehen'],0,'als ... anzusehen — rasmiy infinitiv konstruksiyasi.')
]},
c1_reading:{title:'C1 · Lesen',icon:'📖',intro:'Abstrakt va akademik matnlarni chuqur tahlil qiling.',passage:'In öffentlichen Debatten wird wissenschaftliche Evidenz bisweilen als eine Art endgültige Antwort behandelt. Dabei entsteht Erkenntnis nicht unabhängig von den Verfahren, mit denen Daten erhoben, ausgewählt und interpretiert werden. Jede Untersuchung ist an bestimmte Fragestellungen, methodische Entscheidungen und begrenzte Ressourcen gebunden. Daraus folgt keineswegs, dass wissenschaftliche Ergebnisse beliebig wären. Vielmehr verlangt ihre angemessene Einordnung, sowohl die Aussagekraft als auch die Reichweite der jeweiligen Befunde zu berücksichtigen. Problematisch wird es insbesondere dann, wenn vorläufige Korrelationen als eindeutige Kausalzusammenhänge dargestellt werden. Eine differenzierte Wissenschaftskommunikation sollte daher Unsicherheiten transparent machen, ohne die Belastbarkeit gut abgesicherter Erkenntnisse unnötig zu relativieren.',questions:[
q('Welche Vorstellung wird im ersten Satz problematisiert?',['Wissenschaftliche Evidenz als endgültige Antwort zu betrachten','Daten systematisch zu erheben','Forschung öffentlich zu erklären'],0,'Matn dalillarni yakuniy javob sifatida ko‘rish odatini tanqid qiladi.'),
q('Wovon hängt wissenschaftliche Erkenntnis laut Text ab?',['Von Fragestellungen und methodischen Entscheidungen','Nur von persönlichen Meinungen','Ausschließlich von finanziellen Mitteln'],0,'Tadqiqot savollari va metodik tanlovlar natijaga ta’sir qiladi.'),
q('Was bedeutet „keineswegs beliebig“ im Kontext?',['Nicht willkürlich oder völlig frei erfunden','Immer endgültig','Für alle identisch'],0,'Ilmiy natijalar o‘zboshimcha emas, ammo chegaralari bor.'),
q('Was muss bei der Einordnung berücksichtigt werden?',['Aussagekraft und Reichweite der Befunde','Nur die Länge des Berichts','Die Popularität der Forschenden'],0,'Dalil kuchi va qamrovini hisobga olish kerak.'),
q('Welcher Fehler wird ausdrücklich genannt?',['Korrelation als Kausalität darzustellen','Mehrere Methoden zu vergleichen','Unsicherheiten offenzulegen'],0,'Bog‘liqlikni sabab-oqibat deb noto‘g‘ri talqin qilish.'),
q('Welche Haltung vertritt der Text gegenüber Unsicherheit?',['Sie soll transparent gemacht werden.','Sie soll verschwiegen werden.','Sie macht Forschung wertlos.'],0,'Noaniqlikni ochiq ko‘rsatish kerak.'),
q('Was bedeutet „relativieren“ im letzten Satz?',['Die Bedeutung abschwächen oder in Relation setzen','Eine Aussage beweisen','Eine Methode wiederholen'],0,'Bu yerda ishonchli natijalarni ortiqcha zaiflashtirmaslik nazarda tutiladi.'),
q('Welche Überschrift passt am besten?',['Wissenschaftliche Erkenntnisse differenziert einordnen','Warum Daten immer falsch sind','Forschung ohne Methoden'],0,'Matn ilmiy dalillarni ehtiyotkor va aniq talqin qilish haqida.')
]},
c1_listening:{title:'C1 · Hören',icon:'🎧',intro:'Murakkab intervyu va ma’ruzalardagi nozik ma’nolarni ilg‘ang.',questions:[
q('Welche Einschränkung nennt die Forscherin?',['Die Ergebnisse lassen sich nicht ohne Weiteres verallgemeinern.','Die Untersuchung wurde nicht veröffentlicht.','Es gab überhaupt keine Daten.'],0,'Ovoz: Die Stichprobe erlaubt nur begrenzte Verallgemeinerungen.','Die Stichprobe erlaubt nur begrenzte Verallgemeinerungen.','audio'),
q('Was meint der Redner mit „keine monokausale Erklärung“?',['Mehrere Faktoren wirken zusammen.','Es gibt überhaupt keine Ursachen.','Eine Ursache ist bereits bewiesen.'],0,'Ovozda hodisaga bir nechta omil ta’sir qilishi aytiladi.','Das Phänomen lässt sich nicht monokausal erklären; mehrere Faktoren greifen ineinander.','audio'),
q('Worin besteht der zentrale Einwand?',['Die Schlussfolgerung geht über die Daten hinaus.','Die Daten wurden zu spät erhoben.','Die Befragung war zu kurz.'],0,'Ovoz: Die Schlussfolgerung ist durch die Daten nicht gedeckt.','Die Schlussfolgerung ist durch die vorliegenden Daten nicht gedeckt.','audio'),
q('Welche Funktion hat das Beispiel im Vortrag?',['Es veranschaulicht eine abstrakte These.','Es widerlegt sämtliche Ergebnisse.','Es leitet ein neues Thema ein.'],0,'Ovozda misol nazariy fikrni tushuntirish uchun keltiriladi.','Das Beispiel soll die zuvor formulierte These veranschaulichen.','audio'),
q('Wie bewertet die Sprecherin den Kompromiss?',['Er ist pragmatisch, aber nicht vollständig zufriedenstellend.','Er löst alle Probleme endgültig.','Er ist grundsätzlich abzulehnen.'],0,'Ovoz ikki tomonlama, ehtiyotkor baho beradi.','Der Kompromiss ist pragmatisch, auch wenn er nicht alle Fragen löst.','audio'),
q('Worauf legt der Professor besonderen Wert?',['Auf die begriffliche Präzision','Auf möglichst viele Fremdwörter','Auf eine kürzere Präsentation'],0,'Ovoz: Ohne begriffliche Präzision bleibt die Debatte unklar.','Ohne begriffliche Präzision bleibt die Debatte unklar.','audio'),
q('Was wird als unbeabsichtigte Folge beschrieben?',['Eine ursprünglich hilfreiche Regel erschwert den Zugang.','Die Kosten sinken unerwartet.','Die Nachfrage verschwindet.'],0,'Ovoz qoidaning kutilmagan salbiy oqibatini tasvirlaydi.','Eine ursprünglich hilfreiche Regel hat unbeabsichtigt neue Zugangshürden geschaffen.','audio'),
q('Welche Schlussfolgerung zieht die Moderatorin?',['Die Debatte sollte mit weiteren Daten fortgesetzt werden.','Die Frage ist endgültig geklärt.','Weitere Perspektiven sind überflüssig.'],0,'Ovoz: Wir brauchen zusätzliche Daten und weitere Perspektiven.','Wir brauchen zusätzliche Daten und weitere Perspektiven, bevor wir urteilen.','audio')
]}
};

