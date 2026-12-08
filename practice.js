// DeutschPower — ko‘p darajali mashqlar markazi (telc uslubidagi mustaqil mashqlar; rasmiy telc materiali emas).
import {S, addXp, bump} from './store.js?v=2';
import {esc, hap, confetti, speak, toast} from './ui.js';
import {V} from './data.js?v=3';
import {COURSE} from './course-content.js?v=2';

const SETS = {
  grammar: {
    title: 'Grammatika', icon: '🧩',
    intro: 'A1 darajasidagi asosiy grammatikani mashq qiling.',
    questions: [
      ['Ich ___ Abdulaziz.', ['bin','bist','ist'], 0, 'ich + sein → bin'],
      ['Du ___ sehr nett.', ['bin','bist','sind'], 1, 'du + sein → bist'],
      ['Wir ___ Deutsch.', ['lerne','lernt','lernen'], 2, 'wir bilan fe’l: lernen'],
      ['Er ___ aus Deutschland.', ['komme','kommst','kommt'], 2, 'er bilan fe’l oxiri ko‘pincha -t'],
      ['Ich habe ___ Bruder.', ['ein','einen','eine'], 1, 'der Bruder → Akkusativ: einen'],
      ['Das ist ___ Tasche.', ['ein','eine','einen'], 1, 'die Tasche → eine'],
      ['Ich ___ einen Apfel.', ['esse','isst','essen'], 0, 'ich esse'],
      ['___ heißt du?', ['Wie','Wo','Was'], 0, 'Ism so‘rash: Wie heißt du?'],
      ['Ich fahre ___ Bus.', ['mit dem','mit den','mit der'], 0, 'der Bus → Dativ: dem Bus'],
      ['Am Montag ___ ich keine Zeit.', ['habe','hat','haben'], 0, 'ich habe'],

      ['Die Kinder ___ in Berlin.', ['wohne','wohnt','wohnen'], 2, 'Die Kinder = ular; ko‘plikda wohnen ishlatiladi.'],
      ['Meine Mutter ___ Ärztin.', ['bin','ist','sind'], 1, 'meine Mutter = sie → ist'],
      ['Ihr ___ sehr schnell.', ['laufe','lauft','laufen'], 1, 'ihr bilan fe’l oxiri -t: lauft'],
      ['___ du Geschwister?', ['Hast','Hat','Haben'], 0, 'du + haben → hast'],
      ['Wir ___ heute keine Schule.', ['habe','habt','haben'], 2, 'wir + haben → haben'],
      ['Das ist ___ Vater.', ['mein','meine','meinen'], 0, 'der Vater → mein Vater'],
      ['Ich sehe ___ Hund.', ['der','den','dem'], 1, 'Akkusativ: der Hund → den Hund'],
      ['Sie kauft ___ Banane.', ['ein','eine','einen'], 1, 'die Banane → eine Banane'],
      ['Der Tisch steht ___ Zimmer.', ['im','in den','ins'], 0, 'in dem = im; joylashuv uchun Dativ'],
      ['Ich gehe ___ Schule.', ['zur','zum','im'], 0, 'die Schule → zu der = zur'],
      ['Der Kurs beginnt ___ 9 Uhr.', ['um','am','im'], 0, 'Soat bilan um ishlatiladi.'],
      ['___ Wochenende spiele ich Fußball.', ['Am','Um','Im'], 0, 'am Wochenende = dam olish kunlari'],
      ['Heute ist ___ Montag.', ['ein','der','—'], 2, 'Hafta kuni oldidan artikl shart emas.'],
      ['Ich ___ heute nicht arbeiten.', ['kann','kannst','können'], 0, 'ich + können → kann'],
      ['Du ___ hier nicht parken.', ['darf','darfst','dürfen'], 1, 'du + dürfen → darfst'],
      ['Wir ___ morgen lernen.', ['muss','müssen','müsst'], 1, 'wir + müssen → müssen'],
      ['Er ___ gern Musik.', ['hört','höre','hörst'], 0, 'er + hören → hört'],
      ['Was ___ ihr am Abend?', ['machst','macht','machen'], 1, 'ihr + machen → macht'],
      ['Ich stehe um 7 Uhr ___.', ['auf','an','ein'], 0, 'aufstehen ajraladigan fe’l: stehe ... auf'],
      ['Er ___ jeden Tag fern.', ['sieht','sehe','sehen'], 0, 'er + sehen → sieht'],
      ['Es ist ___ heute.', ['kalt','kalte','kalten'], 0, 'sein fe’lidan keyin sifat o‘zgarmaydi: kalt'],
      ['Ich trinke ___ Kaffee.', ['kein','keine','keinen'], 2, 'der Kaffee → Akkusativ: keinen Kaffee'],
      ['Das sind ___ Bücher.', ['ein','eine','—'], 2, 'Ko‘plikda noaniq artikl yo‘q.'],
      ['___ kostet das Brot?', ['Wie viel','Wo','Wann'], 0, 'Narx so‘rash: Wie viel kostet ...?'],
      ['Ich komme ___ Usbekistan.', ['aus','nach','bei'], 0, 'kelib chiqish: aus Usbekistan']
    ]
  },
  vocabulary: {
    title: 'Lug‘at', icon: '🔤',
    intro: 'Kundalik hayotga oid A1 so‘zlarini mustahkamlang.',
    questions: [
      ['das Fenster', ['Eshik','Deraza','Stol'], 1, 'das Fenster = deraza'],
      ['die Schwester', ['Opa yoki singil','Ona','Qiz farzand'], 0, 'die Schwester = opa yoki singil'],
      ['der Bahnhof', ['Aeroport','Bekat / vokzal','Shifoxona'], 1, 'der Bahnhof = vokzal'],
      ['das Frühstück', ['Tushlik','Kechki ovqat','Nonushta'], 2, 'das Frühstück = nonushta'],
      ['teuer', ['Arzon','Qimmat','Yangi'], 1, 'teuer = qimmat'],
      ['gestern', ['Bugun','Ertaga','Kecha'], 2, 'gestern = kecha'],
      ['die Rechnung', ['Hisob','Chipta','Savol'], 0, 'die Rechnung = hisob'],
      ['langsam', ['Tez','Sekin','Chiroyli'], 1, 'langsam = sekin'],
      ['der Schlüssel', ['Kalit','Sumka','Daftar'], 0, 'der Schlüssel = kalit'],
      ['Guten Appetit!', ['Xayrli tun!','Yoqimli ishtaha!','Xush kelibsiz!'], 1, 'Guten Appetit! = Yoqimli ishtaha!'],

      ['die Küche', ['Oshxona','Yotoqxona','Hammom'], 0, 'die Küche = oshxona'],
      ['das Badezimmer', ['Mehmonxona','Hammom','Oshxona'], 1, 'das Badezimmer = hammom'],
      ['der Kühlschrank', ['Muzlatkich','Pech','Stul'], 0, 'der Kühlschrank = muzlatkich'],
      ['das Bett', ['Deraza','Karavot','Gilam'], 1, 'das Bett = karavot'],
      ['die Kleidung', ['Kiyim-kechak','Oziq-ovqat','Transport'], 0, 'die Kleidung = kiyim-kechak'],
      ['die Jacke', ['Shim','Ko‘ylak','Kurtka'], 2, 'die Jacke = kurtka'],
      ['die Schuhe', ['Paypoqlar','Oyoq kiyimlar','Qo‘lqoplar'], 1, 'die Schuhe = oyoq kiyimlar'],
      ['der Supermarkt', ['Maktab','Supermarket','Dorixona'], 1, 'der Supermarkt = supermarket'],
      ['das Gemüse', ['Meva','Go‘sht','Sabzavot'], 2, 'das Gemüse = sabzavot'],
      ['das Obst', ['Meva','Sabzavot','Non'], 0, 'das Obst = meva'],
      ['das Fleisch', ['Baliq','Go‘sht','Sut'], 1, 'das Fleisch = go‘sht'],
      ['die Milch', ['Suv','Sharbat','Sut'], 2, 'die Milch = sut'],
      ['das Wasser', ['Suv','Choy','Qahva'], 0, 'das Wasser = suv'],
      ['der Apfel', ['Banan','Olma','Nok'], 1, 'der Apfel = olma'],
      ['die Straße', ['Ko‘cha','Bekat','Do‘kon'], 0, 'die Straße = ko‘cha'],
      ['die Haltestelle', ['Bekat','Vokzal','Aeroport'], 0, 'die Haltestelle = bekat'],
      ['der Arzt', ['O‘qituvchi','Shifokor','Haydovchi'], 1, 'der Arzt = shifokor'],
      ['die Schule', ['Universitet','Maktab','Kutubxona'], 1, 'die Schule = maktab'],
      ['das Krankenhaus', ['Shifoxona','Mehmonxona','Bank'], 0, 'das Krankenhaus = shifoxona'],
      ['die Familie', ['Do‘stlar','Oila','Qo‘shnilar'], 1, 'die Familie = oila'],
      ['der Geburtstag', ['Bayram','Tug‘ilgan kun','Ta’til'], 1, 'der Geburtstag = tug‘ilgan kun'],
      ['morgen', ['Kecha','Bugun','Ertaga'], 2, 'morgen = ertaga'],
      ['heute', ['Bugun','Ertaga','Indin'], 0, 'heute = bugun'],
      ['oft', ['Hech qachon','Tez-tez','Kamdan-kam'], 1, 'oft = tez-tez'],
      ['müde', ['Charchagan','Xursand','Och'], 0, 'müde = charchagan']
    ]
  },
  reading: {
    title: 'Lesen', icon: '📖',
    intro: 'Taklifnoma va shaxsiy xabarlarni o‘qib tushunishni mashq qiling.',
    passage: 'Hallo Sara,\\nam Samstag mache ich eine kleine Geburtstagsfeier. Wir treffen uns um 16 Uhr bei mir zu Hause. Bitte bring etwas zu trinken mit. Viele Grüße, Anna\\n\\nHallo! Ich heiße Sara und bin 20 Jahre alt. Ich wohne in Hamburg und arbeite am Vormittag. Zur Arbeit fahre ich mit dem Bus.\\n\\nAm Dienstag habe ich Deutschkurs im Sprachzentrum. Ich esse gern Salat. Am Wochenende besuche ich meine Eltern. Am Sonntag fahre ich auch zu ihnen. Meine Freundin heißt Lisa.',
    questions: [
      ['Wer schreibt die Einladung?', ['Sara','Anna','Tom'], 1, 'Xabar oxirida Anna deb yozilgan.'],
      ['Wann ist die Geburtstagsfeier?', ['Am Freitag','Am Samstag','Am Sonntag'], 1, 'am Samstag = shanba kuni.'],
      ['Um wie viel Uhr treffen sie sich?', ['Um 15 Uhr','Um 16 Uhr','Um 17 Uhr'], 1, 'Uchrashuv soat 16:00 da.'],
      ['Wo treffen sie sich?', ['Im Café','In der Schule','Bei Anna zu Hause'], 2, '„Bei mir zu Hause“ — Anna ning uyida.'],
      ['Was soll Sara mitbringen?', ['Etwas zu trinken','Ein Buch','Einen Kuchen'], 0, 'Anna ichimlik olib kelishni so‘raydi.'],
      ['Wie alt ist Sara?', ['18 Jahre','20 Jahre','25 Jahre'], 1, 'Sara 20 yoshda.'],
      ['Wo wohnt Sara?', ['In Hamburg','In Berlin','In München'], 0, 'Sara Hamburgda yashaydi.'],
      ['Was macht Sara am Vormittag?', ['Sie arbeitet','Sie schläft','Sie spielt Tennis'], 0, 'U ertalab ishlaydi.'],
      ['Wann hat Sara Deutschkurs?', ['Am Montag','Am Dienstag','Am Freitag'], 1, 'Nemis tili kursi seshanba kuni.'],
      ['Wie fährt Sara zur Arbeit?', ['Mit dem Auto','Mit dem Bus','Mit dem Fahrrad'], 1, 'U ishga avtobusda boradi.'],
      ['Was isst Sara gern?', ['Pizza','Fisch','Salat'], 2, 'U salatni yaxshi ko‘radi.'],
      ['Wann besucht Sara ihre Eltern?', ['Am Wochenende','Jeden Morgen','Im Winter'], 0, 'U dam olish kunlari ota-onasinikiga boradi.'],
      ['Was macht Sara am Sonntag?', ['Sie lernt Deutsch','Sie besucht ihre Eltern','Sie arbeitet'], 1, 'Yakshanba kuni ota-onasinikiga boradi.'],
      ['Wo ist der Deutschkurs?', ['In der Schule','Im Sprachzentrum','Zu Hause'], 1, 'Kurs til markazida bo‘ladi.'],
      ['Wie heißt Saras Freundin?', ['Anna','Mia','Lisa'], 2, 'Saras dugonasining ismi Lisa.']
    ]
  },

  listening: {
    title: 'Hören', icon: '🎧',
    intro: 'Nemischa gaplarni tinglang va tushunganingizni tekshiring. Brauzer ovozidan foydalaniladi.',
    questions: [
      ['Wie spät ist es?', ['Es ist sieben Uhr.','Es ist acht Uhr.','Es ist neun Uhr.'], 0, 'Ovozda: Es ist sieben Uhr.', 'Es ist sieben Uhr.', 'audio'],
      ['Wo wohnt Tim?', ['In Berlin','In Hamburg','In Wien'], 1, 'Tim Hamburgda yashaydi.', 'Tim wohnt in Hamburg.', 'audio'],
      ['Was trinkt Anna?', ['Einen Kaffee','Einen Tee','Wasser'], 1, 'Anna choy ichadi.', 'Anna trinkt einen Tee.', 'audio'],
      ['Wann kommt der Bus?', ['Um neun Uhr','Um zehn Uhr','Um elf Uhr'], 1, 'Avtobus soat o‘nda keladi.', 'Der Bus kommt um zehn Uhr.', 'audio'],
      ['Wie viele Geschwister hat Paul?', ['Ein Geschwister','Zwei Geschwister','Drei Geschwister'], 1, 'Paulning ikkita aka-uka yoki opa-singlisi bor.', 'Paul hat zwei Geschwister.', 'audio'],
      ['Was kauft Maria?', ['Drei Äpfel','Zwei Bananen','Ein Brot'], 0, 'Maria uchta olma sotib oladi.', 'Maria kauft drei Äpfel.', 'audio'],
      ['Welcher Tag ist heute?', ['Montag','Mittwoch','Freitag'], 1, 'Bugun chorshanba.', 'Heute ist Mittwoch.', 'audio'],
      ['Wo arbeitet Herr Klein?', ['Im Hotel','In einer Schule','Im Krankenhaus'], 0, 'Herr Klein mehmonxonada ishlaydi.', 'Herr Klein arbeitet im Hotel.', 'audio'],
      ['Wie fährt Lea zur Schule?', ['Mit dem Bus','Mit dem Fahrrad','Zu Fuß'], 1, 'Lea maktabga velosipedda boradi.', 'Lea fährt mit dem Fahrrad zur Schule.', 'audio'],
      ['Was macht die Familie am Sonntag?', ['Sie kocht zusammen.','Sie spielt Fußball im Park.','Sie besucht ein Museum.'], 1, 'Oila yakshanba kuni parkda futbol o‘ynaydi.', 'Am Sonntag spielt die Familie im Park Fußball.', 'audio']
    ]
  },
  everyday: {
    title: 'Kundalik vaziyatlar', icon: '💬',
    intro: 'Salomlashish, xarid, yo‘l so‘rash va oddiy suhbatlar.',
    questions: [
      ['Du triffst einen Freund am Morgen. Was sagst du?', ['Guten Morgen!','Gute Nacht!','Auf Wiedersehen!'], 0, 'Ertalab: Guten Morgen!'],
      ['Wie fragst du nach dem Namen?', ['Wie alt bist du?','Wie heißt du?','Wo wohnst du?'], 1, 'Wie heißt du? = Isming nima?'],
      ['Wie bittest du höflich um Wasser?', ['Ich bin Wasser.','Ein Wasser, bitte.','Wasser ist gut.'], 1, 'Xarid yoki buyurtmada: Ein Wasser, bitte.'],
      ['Im Café: Wie bestellst du einen Tee?', ['Ich möchte einen Tee, bitte.','Ich heiße Tee.','Tee wohnt hier.'], 0, 'Ich möchte ... = Men ... xohlayman.'],
      ['Wie fragst du nach dem Weg?', ['Wie spät ist es?','Wo ist der Bahnhof?','Was kostet das?'], 1, 'Wo ist ...? = ... qayerda?'],
      ['Jemand sagt „Danke“. Was antwortest du?', ['Bitte!','Guten Morgen!','Entschuldigung!'], 0, 'Danke ga javob: Bitte!'],
      ['Du verstehst etwas nicht. Was sagst du?', ['Noch einmal, bitte.','Gute Reise!','Bis morgen!'], 0, 'Takrorlashni so‘rash: Noch einmal, bitte.'],
      ['Wie verabschiedest du dich?', ['Guten Appetit!','Auf Wiedersehen!','Willkommen!'], 1, 'Auf Wiedersehen! = Xayr!'],
      ['Wie fragst du nach der Uhrzeit?', ['Wie spät ist es?','Wie viel kostet das?','Wer ist das?'], 0, 'Wie spät ist es? = Soat necha?'],
      ['Du kommst zu spät. Was sagst du?', ['Es tut mir leid.','Guten Appetit.','Ich bin 16.'], 0, 'Kechikkaningda uzr so‘rash: Es tut mir leid.'],
      ['Im Geschäft: Wie fragst du nach dem Preis?', ['Was kostet das?','Woher kommst du?','Wie heißt das?'], 0, 'Was kostet das? = Bu qancha turadi?'],
      ['Wie sagst du „Men tushunmayapman“?', ['Ich verstehe nicht.','Ich weiß nicht wo.','Ich komme nicht.'], 0, 'Ich verstehe nicht = Men tushunmayapman.'],
      ['Du möchtest zahlen. Was sagst du?', ['Die Rechnung, bitte.','Gute Nacht, bitte.','Ein Zimmer, bitte.'], 0, 'Hisobni so‘rash: Die Rechnung, bitte.'],
      ['Wie stellst du eine Person vor?', ['Das ist mein Freund Ali.','Ich bin müde.','Bis später.'], 0, 'Das ist ... = Bu ...'],
      ['Jemand fragt „Wie geht es dir?“. Welche Antwort passt?', ['Danke, gut. Und dir?','Ich heiße gut.','Um acht Uhr.'], 0, 'Wie geht es dir? ga: Danke, gut. Und dir?']
    ]
  },

  a2_grammar: { title:'A2 · Grammatik',icon:'🧩',intro:'Perfekt, Dativ, taqqoslash va ergash gaplar.',questions:[
    ['Gestern ___ ich meine Hausaufgaben gemacht.',['habe','bin','hat'],0,'Perfekt: haben + Partizip II.'],
    ['Ich bleibe zu Hause, ___ ich krank bin.',['weil','aber','oder'],0,'weil sababni bildiradi; fe’l gap oxirida turadi.'],
    ['Kannst du mir bitte ___ Buch geben?',['das','dem','den'],0,'geben + Akkusativ: das Buch.'],
    ['Mein Bruder ist ___ als ich.',['groß','größer','am größten'],1,'Taqqoslash: groß → größer.'],
    ['Wir freuen uns ___ den Urlaub.',['auf','an','mit'],0,'sich freuen auf + Akkusativ.'],
    ['Sie ___ um 6 Uhr aufgestanden.',['hat','ist','haben'],1,'aufstehen Perfektda sein bilan ishlatiladi.']
  ]},
  a2_vocabulary: { title:'A2 · Wortschatz',icon:'🔤',intro:'Sayohat, ish, sog‘liq va kundalik hayot.',questions:[
    ['die Verspätung',['Kechikish','Uchrashuv','Safar'],0,'die Verspätung = kechikish.'],
    ['einen Termin vereinbaren',['Uchrashuv vaqtini belgilamoq','Uchrashuvni unutmoq','Ishdan ketmoq'],0,'einen Termin vereinbaren = uchrashuv belgilamoq.'],
    ['die Unterkunft',['Turar joy','Chipta','Chegara'],0,'die Unterkunft = turar joy.'],
    ['umtauschen',['Almashtirmoq','Sotib olmoq','Tozalamoq'],0,'umtauschen = xarid qilingan narsani almashtirmoq.'],
    ['sich erkälten',['Shamollab qolmoq','Dam olmoq','Mashq qilmoq'],0,'sich erkälten = shamollab qolmoq.'],
    ['der Arbeitgeber',['Ish beruvchi','Hamkasb','Mijoz'],0,'der Arbeitgeber = ish beruvchi.']
  ]},
  a2_reading: { title:'A2 · Lesen',icon:'📖',intro:'Qisqa xabar va kundalik matnlarni tushunish.',passage:'Liebe Kursteilnehmer, am Freitag fällt der Deutschkurs aus. Unsere Lehrerin ist krank. Der Ersatzunterricht findet am Montag um 17 Uhr in Raum 204 statt. Bitte bringt das Arbeitsbuch mit. Viele Grüße, das Sprachzentrum.',questions:[
    ['Warum fällt der Kurs am Freitag aus?',['Die Lehrerin ist krank.','Der Raum ist geschlossen.','Die Schüler haben Urlaub.'],0,'O‘qituvchi kasal bo‘lgani uchun dars bekor qilingan.'],
    ['Wann findet der Ersatzunterricht statt?',['Am Freitag','Am Montag','Am Dienstag'],1,'O‘rnini bosuvchi dars dushanba kuni.'],
    ['Um wie viel Uhr beginnt der Unterricht?',['Um 15 Uhr','Um 16 Uhr','Um 17 Uhr'],2,'Matnda soat 17:00 deb yozilgan.'],
    ['In welchem Raum findet der Kurs statt?',['Raum 104','Raum 204','Raum 240'],1,'Dars 204-xonada bo‘ladi.'],
    ['Was sollen die Teilnehmer mitbringen?',['Das Arbeitsbuch','Einen Pass','Ein Wörterbuch'],0,'Arbeitsbuch = ish daftari.'],
    ['Wer schreibt die Nachricht?',['Die Lehrerin','Das Sprachzentrum','Ein Schüler'],1,'Xabar til markazi nomidan yozilgan.']
  ]},
  a2_listening: { title:'A2 · Hören',icon:'🎧',intro:'Nemischa e’lonlarni tinglab asosiy ma’lumotni toping.',questions:[
    ['Wann fährt der Zug ab?',['Um 8:15 Uhr','Um 8:30 Uhr','Um 8:45 Uhr'],1,'Ovozda: Der Zug fährt um halb neun ab.','Der Zug fährt um halb neun ab.','audio'],
    ['Wo treffen sich die Freunde?',['Vor dem Kino','Im Park','Am Bahnhof'],0,'Ovoz: Wir treffen uns vor dem Kino.','Wir treffen uns vor dem Kino.','audio'],
    ['Was soll Lea kaufen?',['Brot und Milch','Äpfel und Käse','Wasser und Saft'],1,'Ovoz: Lea soll Äpfel und Käse kaufen.','Lea soll Äpfel und Käse kaufen.','audio'],
    ['Wie ist das Wetter morgen?',['Sonnig','Regnerisch','Schneereich'],1,'Ovoz: Morgen wird es regnerisch.','Morgen wird es regnerisch.','audio'],
    ['Wann beginnt die Besprechung?',['Um 10 Uhr','Um 11 Uhr','Um 12 Uhr'],2,'Ovoz: Die Besprechung beginnt um zwölf Uhr.','Die Besprechung beginnt um zwölf Uhr.','audio'],
    ['Wie kommt Paul zur Arbeit?',['Mit dem Fahrrad','Mit dem Bus','Zu Fuß'],0,'Ovoz: Paul fährt mit dem Fahrrad zur Arbeit.','Paul fährt mit dem Fahrrad zur Arbeit.','audio']
  ]},
  b1_grammar: { title:'B1 · Grammatik',icon:'🧠',intro:'Passiv, Konjunktiv II, Relativsätze va bog‘lovchilar.',questions:[
    ['Wenn ich mehr Zeit hätte, ___ ich öfter lesen.',['würde','werde','wurde'],0,'Konjunktiv II: würde + Infinitiv.'],
    ['Das ist der Mann, ___ neben mir wohnt.',['der','den','dem'],0,'Relativsatz: der — Nominativ, chunki u gapning egasi.'],
    ['Die E-Mail ___ gestern geschrieben.',['wurde','wird','hat'],0,'Passiv Präteritum: wurde + Partizip II.'],
    ['Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.',['weil','obwohl','damit'],0,'weil sababni bildiradi; fe’l oxirga boradi.'],
    ['Er interessiert sich ___ moderne Technik.',['für','an','mit'],0,'sich interessieren für + Akkusativ.'],
    ['Obwohl es regnete, ___ wir spazieren.',['gingen','gehen','gegangen'],0,'obwohl bilan ergash gap, bosh gapda Präteritum: gingen.']
  ]},
  b1_vocabulary: { title:'B1 · Wortschatz',icon:'📘',intro:'Ta’lim, ish va jamiyatga oid muhim iboralar.',questions:[
    ['eine Entscheidung treffen',['Qaror qabul qilmoq','Savol bermoq','Yordam taklif qilmoq'],0,'eine Entscheidung treffen = qaror qabul qilmoq.'],
    ['die Voraussetzung',['Zarur shart','Natija','Muammo'],0,'die Voraussetzung = oldindan bajarilishi kerak bo‘lgan shart.'],
    ['zuverlässig',['Ishonchli','Shoshilinch','Qimmat'],0,'zuverlässig = ishonchli, mas’uliyatli.'],
    ['sich bewerben um + Akk.',['... uchun ariza bermoq','... dan voz kechmoq','... bilan bahslashmoq'],0,'sich bewerben um = ish yoki o‘qish uchun ariza bermoq.'],
    ['die Herausforderung',['Murakkab vazifa','Bayram','Imkoniyat'],0,'die Herausforderung = qiyin vazifa yoki sinov.'],
    ['Rücksicht nehmen auf + Akk.',['... ni hisobga olmoq','... ni unutmoq','... ni sotib olmoq'],0,'Rücksicht nehmen auf = boshqalarni yoki vaziyatni hisobga olmoq.']
  ]},
  b1_reading: { title:'B1 · Lesen',icon:'📖',intro:'Kasb va ta’lim mavzusidagi matnlarni tushunish.',passage:'Viele junge Menschen machen nach der Schule ein Praktikum. So können sie verschiedene Berufe kennenlernen und herausfinden, welche Arbeit zu ihnen passt. Ein Praktikum dauert oft nur einige Wochen. Trotzdem kann man in dieser Zeit viel lernen: Man arbeitet im Team, übernimmt kleine Aufgaben und sammelt erste Erfahrungen. Wer pünktlich und zuverlässig ist, hinterlässt einen guten Eindruck.',questions:[
    ['Warum machen viele junge Menschen ein Praktikum?',['Um Berufe kennenzulernen','Um eine Reise zu machen','Um eine Prüfung zu vermeiden'],0,'Amaliyot turli kasblarni tanib olishga yordam beradi.'],
    ['Wie lange dauert ein Praktikum oft?',['Einige Tage','Einige Wochen','Ein Jahr'],1,'Matnda bir necha hafta deb yozilgan.'],
    ['Was lernt man während des Praktikums?',['Im Team zu arbeiten','Ein Unternehmen zu kaufen','Eine Sprache zu unterrichten'],0,'Jamoada ishlash va vazifalarni bajarish o‘rganiladi.'],
    ['Was bedeutet „Erfahrungen sammeln“?',['Tajriba orttirmoq','Pul sarflamoq','Savol bermoq'],0,'Erfahrungen sammeln = tajriba orttirmoq.'],
    ['Wie macht man einen guten Eindruck?',['Pünktlich und zuverlässig sein','Immer allein arbeiten','Keine Fragen stellen'],0,'Vaqtida kelish va ishonchli bo‘lish yaxshi taassurot qoldiradi.'],
    ['Was kann man durch ein Praktikum herausfinden?',['Welche Arbeit zu einem passt','Wie man Urlaub bekommt','Wo man wohnen soll'],0,'Amaliyot qaysi kasb mos kelishini aniqlashga yordam beradi.']
  ]},
  b1_listening: { title:'B1 · Hören',icon:'🎧',intro:'E’lon va suhbatlardan kerakli ma’lumotni ajrating.',questions:[
    ['Warum ruft Frau Meier an?',['Sie möchte einen Termin verschieben.','Sie sucht eine Wohnung.','Sie bestellt ein Taxi.'],0,'Ovoz: Ich muss unseren Termin leider verschieben.','Ich muss unseren Termin leider verschieben.','audio'],
    ['Wann soll Tom zurückrufen?',['Heute Vormittag','Nach 15 Uhr','Morgen früh'],1,'Ovoz: Bitte ruf mich nach fünfzehn Uhr zurück.','Bitte ruf mich nach fünfzehn Uhr zurück.','audio'],
    ['Was ist im Büro passiert?',['Der Computer funktioniert nicht.','Das Fenster ist kaputt.','Der Bus ist ausgefallen.'],0,'Ovoz: Mein Computer funktioniert seit heute Morgen nicht.','Mein Computer funktioniert seit heute Morgen nicht.','audio'],
    ['Worüber sprechen die Personen?',['Über eine Weiterbildung','Über einen Urlaub','Über ein Fußballspiel'],0,'Ovoz: Ich möchte an einer Weiterbildung teilnehmen.','Ich möchte an einer Weiterbildung teilnehmen.','audio'],
    ['Was soll man zum Treffen mitbringen?',['Die Unterlagen','Einen Kuchen','Sportkleidung'],0,'Ovoz: Bitte bringen Sie alle Unterlagen mit.','Bitte bringen Sie alle Unterlagen mit.','audio'],
    ['Warum kommt der Bus später?',['Wegen einer Baustelle','Wegen des Wetters','Wegen eines Unfalls'],0,'Ovoz: Wegen einer Baustelle kommt der Bus später.','Wegen einer Baustelle kommt der Bus später.','audio']
  ]},
  b2_grammar: {
    title: 'B2 · Grammatik', icon: '🧠',
    intro: 'Passiv, Konjunktiv II, Nebensätze und anspruchsvolle Satzstrukturen.',
    questions: [
      ['Obwohl er krank war, ___ er zur Arbeit.', ['ging','geht','gegangen'], 0, 'Obwohl bilan ergash gapda fe’l oxirga boradi; bosh gapda Präteritum: ging.'],
      ['Je mehr man übt, ___ sicherer spricht man.', ['desto','obwohl','damit'], 0, 'Je ..., desto ... = Qanchalik ..., shunchalik ...'],
      ['Der Antrag ___ gestern eingereicht.', ['wurde','wird','worden'], 0, 'Passiv Präteritum: wurde + Partizip II.'],
      ['Wenn ich mehr Zeit hätte, ___ ich einen Sprachkurs besuchen.', ['würde','werde','wurde'], 0, 'Konjunktiv II: würde + Infinitiv.'],
      ['Das ist die Kollegin, ___ ich gestern gesprochen habe.', ['mit der','deren','die'], 0, 'sprechen mit + Dativ; Relativpronomen: mit der.'],
      ['Wegen ___ starken Regens fiel das Spiel aus.', ['des','dem','den'], 0, 'Wegen + Genitiv: des starken Regens.'],
      ['Er lernt intensiv, ___ die Prüfung zu bestehen.', ['um','damit','obwohl'], 0, 'Bir xil ega bo‘lsa: um ... zu + Infinitiv.'],
      ['Nachdem sie die E-Mail ___ hatte, rief sie mich an.', ['geschrieben','schreibt','schreiben'], 0, 'Plusquamperfekt: hatte + Partizip II.'],
      ['Es ist wichtig, dass alle pünktlich ___.', ['kommen','kommt','gekommen'], 0, 'dass-ergash gapida fe’l oxirda; alle = ko‘plik.'],
      ['Die Ergebnisse müssen bis Freitag ___ werden.', ['veröffentlicht','veröffentlichen','veröffentlichte'], 0, 'Passiv Präsens: müssen + Partizip II + werden.'],
      ['Er behauptete, er ___ davon nichts gewusst.', ['habe','hat','ist'], 0, 'Bilvosita nutqda Konjunktiv I: er habe gewusst.'],
      ['Anstatt lange zu diskutieren, ___ wir eine Lösung finden.', ['sollten','soll','solltest'], 0, 'wir bilan sollten; anstatt ... zu + Infinitiv.']
    ]
  },
  b2_vocabulary: {
    title: 'B2 · Wortschatz', icon: '📘',
    intro: 'Ta’lim, ish, jamiyat va kundalik munozaralardagi muhim iboralar.',
    questions: [
      ['Was bedeutet „eine Entscheidung treffen“?', ['Qaror qabul qilmoq','Uchrashuvni bekor qilmoq','Maslahat so‘ramoq'], 0, 'eine Entscheidung treffen = qaror qabul qilmoq.'],
      ['Was ist eine „Voraussetzung“?', ['Shart / zarur talab','Natija','Tasodif'], 0, 'Voraussetzung = biror ish uchun oldindan zarur bo‘lgan shart.'],
      ['„nachhaltig“ bedeutet ...', ['uzoq muddat foydali va tabiatga mos','juda tez','faqat vaqtinchalik'], 0, 'nachhaltig = barqaror, uzoq muddatli.'],
      ['Was bedeutet „etwas berücksichtigen“?', ['Biror narsani hisobga olmoq','Biror narsani unutmoq','Biror narsani rad etmoq'], 0, 'berücksichtigen = hisobga olmoq.'],
      ['„eine Herausforderung“ ist ...', ['qiyin vazifa yoki sinov','oson javob','aniq qoida'], 0, 'Herausforderung = murakkab vazifa, chaqiriq.'],
      ['Was bedeutet „zur Verfügung stehen“?', ['foydalanish uchun mavjud bo‘lmoq','yo‘qolib qolmoq','qarshi chiqmoq'], 0, 'zur Verfügung stehen = ixtiyorda / foydalanish uchun mavjud bo‘lmoq.'],
      ['„sich mit einem Thema auseinandersetzen“ bedeutet ...', ['mavzuni chuqur o‘rganib, tahlil qilmoq','mavzudan qochmoq','mavzuni tarjima qilmoq'], 0, 'sich auseinandersetzen mit + Dativ = chuqur shug‘ullanmoq, tahlil qilmoq.'],
      ['Was bedeutet „zuverlässig“?', ['ishonchli','shovqinli','shoshilinch'], 0, 'zuverlässig = ishonchli, va’dasida turadigan.'],
      ['„eine Maßnahme ergreifen“ bedeutet ...', ['chora ko‘rmoq','ta’tilga chiqmoq','fikrni o‘zgartirmoq'], 0, 'eine Maßnahme ergreifen = chora ko‘rmoq.'],
      ['Was bedeutet „etwas in Anspruch nehmen“?', ['biror xizmat yoki imkoniyatdan foydalanmoq','biror narsani rad etmoq','biror narsani taqdim etmoq'], 0, 'in Anspruch nehmen = foydalanmoq, murojaat qilmoq.']
    ]
  },
  b2_reading: {
    title: 'B2 · Lesen', icon: '📖',
    intro: 'Ish va kasbiy rivojlanish haqidagi matnni tushunish.',
    passage: 'Berufliche Weiterbildung gewinnt zunehmend an Bedeutung. Viele Unternehmen bieten ihren Beschäftigten inzwischen Online-Kurse an, damit sie neue Kenntnisse erwerben können. Allerdings reicht es nicht aus, lediglich an einem Kurs teilzunehmen. Entscheidend ist, das Gelernte regelmäßig im Berufsalltag anzuwenden.\n\nAuch die Eigeninitiative der Mitarbeitenden spielt eine wichtige Rolle. Wer seine beruflichen Ziele kennt und sich realistische Etappen setzt, kann passende Angebote gezielter auswählen. Gleichzeitig sollten Arbeitgeber genügend Zeit zur Verfügung stellen, denn Weiterbildung neben einer vollen Arbeitswoche kann eine große Herausforderung sein.',
    questions: [
      ['Worum geht es hauptsächlich im Text?', ['Um berufliche Weiterbildung','Um Urlaubsplanung','Um die Gründung eines Unternehmens'], 0, 'Matn kasbiy malaka oshirishning ahamiyati haqida.'],
      ['Was reicht laut Text nicht aus?', ['Nur an einem Kurs teilzunehmen','Das Gelernte anzuwenden','Ziele zu formulieren'], 0, 'Kursda qatnashishning o‘zi yetarli emas.'],
      ['Was sollte man mit neuen Kenntnissen machen?', ['Sie regelmäßig im Alltag anwenden','Sie sofort vergessen','Sie nur sammeln'], 0, 'O‘rganilgan bilimni ish jarayonida qo‘llash kerak.'],
      ['Welche Rolle spielt Eigeninitiative?', ['Sie hilft, passende Angebote auszuwählen','Sie ist unwichtig','Sie ersetzt jede Weiterbildung'], 0, 'Maqsadlarni bilish va tashabbus mos kursni tanlashga yordam beradi.'],
      ['Was sollten Arbeitgeber ermöglichen?', ['Genügend Zeit für Weiterbildung','Weniger Urlaub','Nur Präsenzunterricht'], 0, 'Ish beruvchilar malaka oshirish uchun yetarli vaqt ajratishi kerak.'],
      ['Was kann neben einer vollen Arbeitswoche schwierig sein?', ['Weiterbildung','Eine kurze Pause','Ein Gespräch'], 0, 'To‘liq ish haftasi bilan birga o‘qish qiyin bo‘lishi mumkin.']
    ]
  },
};
Object.assign(SETS, COURSE);

const GRAMMAR_GUIDES = {
  grammar: {level:'A1',title:'Asosiy gap tuzilishi',intro:'Nemis tilida sodda gap tuzish, fe’lni shaxsga moslash va artikl tanlashni o‘rganing.',topics:['sein va haben fe’llari','Präsens: fe’lning shaxsga mos shakli','der, die, das artikllari','Nominativ va Akkusativ','Modal fe’llar: können, müssen, dürfen','Ajraladigan fe’llar va vaqt predloglari'],example:'Ich lerne Deutsch. / Ich habe einen Bruder. / Der Bus fährt um acht Uhr.',tip:'Oddiy darak gapda tuslangan fe’l odatda ikkinchi o‘rinda turadi.'},
  a2_grammar: {level:'A2',title:'Gaplarni bog‘lash va o‘tgan zamon',intro:'Perfekt, Dativ, taqqoslash va ergash gaplarda fe’l tartibini mustahkamlang.',topics:['Perfekt: haben yoki sein + Partizip II','Dativ va Akkusativ fe’llari','Komparativ va Superlativ','weil, dass va wenn ergash gaplari','zu + Infinitiv','Wechselpräpositionen va vaqt ifodalari'],example:'Ich bin nach Hause gegangen, weil ich müde war. / Ich helfe meinem Bruder.',tip:'weil, dass va wenn bilan kelgan ergash gapda tuslangan fe’l oxiriga o‘tadi.'},
  b1_grammar: {level:'B1',title:'Murakkab gaplar va Konjunktiv II',intro:'Passiv, nisbiy gaplar, bilvosita savollar va bog‘lovchilarni to‘g‘ri qo‘llang.',topics:['Konjunktiv II: würde, hätte, wäre','Passiv Präsens va Präteritum','Relativsätze va relativ olmoshlar','ob bilan bilvosita savollar','obwohl, während, damit, da','zu-Infinitiv va fe’l predloglari'],example:'Wenn ich mehr Zeit hätte, würde ich mehr lesen. / Das ist der Mann, der hier arbeitet.',tip:'Relativ olmoshni tanlashda uning jinsi va sonidan tashqari, nisbiy gap ichidagi kelishigini ham tekshiring.'},
  b2_grammar: {level:'B2',title:'Murakkab sintaksis va rasmiy uslub',intro:'Nominalizatsiya, kengaytirilgan passiv, Konjunktiv va murakkab bog‘lanishlarni mashq qiling.',topics:['Nominalisierung va Funktionsverbgefüge','Passiv va Passiversatzformen','Konjunktiv I: bilvosita nutq','Plusquamperfekt va zamonlar ketma-ketligi','Genitiv predloglari','je … desto …, sofern, indem, wohingegen'],example:'Die Ergebnisse müssen bis Freitag veröffentlicht werden. / Je konsequenter man übt, desto sicherer wird man.',tip:'B2 matnlarida faqat grammatik jihatdan to‘g‘ri gap emas, balki uslubga mos va aniq bog‘langan gap ham muhim.'},
  c1_grammar: {level:'C1',title:'Akademik grammatika va uslub',intro:'Nozik ma’no farqlari, murakkab sintaksis va rasmiy-akademik ifodalarni o‘zlashtiring.',topics:['Konjunktiv I va bilvosita bayon','Nominal uslub va ixchamlashtirish','Murakkab Partizipialattribute','Kengaytirilgan infinitiv konstruksiyalari','Genitiv boshqaruvi va murakkab predloglar','insofern … als, ungeachtet, vorbehaltlich kabi bog‘lovchi birliklar'],example:'Die Befunde legen nahe, dass weitere Untersuchungen erforderlich seien. / Die Maßnahme ist vorbehaltlich einer Prüfung umzusetzen.',tip:'C1 da grammatik shakl bilan birga registr, aniqlik va fikrning ehtiyotkor ifodalanishiga e’tibor bering.'}
};


let active = '';
let taskIndex = 0;
let modelShown = false;
let index = 0;
let answers = [];
let finished = false;
let examTimer = null;
let examDeadline = 0;
const shuffle = list => { const copy=list.slice(); for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];} return copy; };
function clearExamTimer(){if(examTimer)clearInterval(examTimer);examTimer=null;examDeadline=0;}
function startExam(el, level = 'A1'){
  clearExamTimer();
  const prefix=level.toLowerCase()+'_';
  const ids=level==='A1'?['grammar','vocabulary','reading','listening','everyday','a1_vocab_plus']:Object.keys(SETS).filter(id=>id.startsWith(prefix)&&Array.isArray(SETS[id].questions));
  const pool=ids.flatMap(id=>{const set=SETS[id];return set&&set.questions?set.questions.map(q=>set.passage?[...q,set.passage,'reading']:q.slice()):[];});
  const duration={A1:20,A2:25,B1:30,B2:35,C1:40}[level]||25;
  const count={A1:25,A2:30,B1:35,B2:40,C1:45}[level]||30;
  if(pool.length<count){toast('Bu darajadagi imtihon savollari hali yetarli emas.');return;}
  SETS.exam={title:level+' sinov imtihoni',icon:'🧪',intro:count+' ta aralash savol · '+duration+' daqiqa',questions:shuffle(pool).slice(0,count)};
  active='exam';index=0;answers=[];finished=false;delete result.awarded;
  examDeadline=Date.now()+duration*60*1000;
  examTimer=setInterval(()=>{const left=Math.max(0,Math.ceil((examDeadline-Date.now())/1000));const label=el.querySelector('[data-exam-time]');if(label)label.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(left<=0){clearExamTimer();finished=true;quiz(el);}},500);
  quiz(el);
}
function buildVocabularySets(){
  for(const level of ['A1','A2','B1','B2','C1']){
    const list=V[level]||[];if(list.length<4)continue;
    const id=level==='A1'?'vocabulary':level.toLowerCase()+'_vocabulary';
    const set=SETS[id];if(!set||set.vocabBuilt)continue;
    const pool=shuffle(list.filter(w=>w&&w[0]&&w[1]));
    const questions=pool.slice(0,Math.min(45,pool.length)).map(w=>{
      const distractors=shuffle(pool.filter(x=>x[0]!==w[0]&&x[1]!==w[1])).slice(0,3).map(x=>x[1]);
      const opts=shuffle([w[1],...distractors]);
      return [w[0],opts,opts.indexOf(w[1]),w[0]+' — '+w[1]+'.'];
    });
    set.questions.push(...questions);set.vocabBuilt=true;
  }
  const a1=SETS.vocabulary;
  if(a1&&!SETS.a1_vocab_plus){SETS.a1_vocab_plus={title:'A1 · Qo‘shimcha lug‘at',icon:'🔤',intro:'A1 lug‘atidagi qo‘shimcha so‘zlarni mustahkamlang.',questions:a1.questions.slice(35)};a1.questions=a1.questions.slice(0,35);}
}

function renderGrammarGuide(el) {
  const guide=GRAMMAR_GUIDES[active];
  const set=SETS[active];
  if(!guide||!set){quiz(el);return;}
  el.innerHTML=`<div class="pop">
    <div class="row" style="margin-bottom:14px"><button class="btn sm" data-guide-back>← Mashqlar</button><span class="grow"></span><span class="pill">${guide.level} · GRAMMATIK</span></div>
    <section class="card" style="border:1px solid var(--line);padding:18px">
      <div style="font-size:34px;margin-bottom:8px">🧩</div>
      <span class="practice-tag">GRAMMATIK AKADEMIYASI · ${guide.level}</span>
      <h2 style="margin:8px 0 6px">${guide.title}</h2>
      <p class="mute" style="line-height:1.6">${guide.intro}</p>
      <h3 style="margin:18px 0 8px">O‘rganiladigan mavzular</h3>
      <ul style="padding-left:20px;line-height:1.9">${guide.topics.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul>
      <h3 style="margin:18px 0 8px">Misollar</h3>
      <div style="background:var(--soft,rgba(120,120,120,.08));border-radius:12px;padding:12px;line-height:1.8">${esc(guide.example)}</div>
      <p style="margin:14px 0 0;line-height:1.6"><b>💡 Eslab qol:</b> ${esc(guide.tip)}</p>
    </section>
    <div class="row" style="align-items:center;margin-top:12px"><span class="mute grow">${set.questions?.length||0} ta savol · har javobdan keyin izoh</span><button class="btn" data-guide-start>BOSHLASH →</button></div>
  </div>`;
  el.onclick=e=>{
    if(e.target.closest('[data-guide-back]')){active='';render(el);}
    else if(e.target.closest('[data-guide-start]')){index=0;answers=[];finished=false;quiz(el);}
  };
}

export function render(el) {
  if(active)return quiz(el);
  buildVocabularySets();
  const levels=[
    {id:'A1',name:'Boshlang‘ich',tag:'STARTER',desc:'Kundalik muloqot, sodda gaplar va asosiy grammatika',sets:['grammar','vocabulary','a1_vocab_plus','reading','listening','everyday','a1_speaking','a1_writing'],exam:25},
    {id:'A2',name:'Asosiy',tag:'ELEMENTARY',desc:'Mustaqil kundalik muloqot, sayohat va tajribalar',sets:['a2_grammar','a2_vocabulary','a2_reading','a2_listening','a2_speaking','a2_writing'],exam:30},
    {id:'B1',name:'O‘rta',tag:'INTERMEDIATE',desc:'Fikr bildirish, sabab keltirish, ish va ta’lim',sets:['b1_grammar','b1_vocabulary','b1_reading','b1_listening','b1_speaking','b1_writing'],exam:35},
    {id:'B2',name:'Yuqori',tag:'UPPER-INTERMEDIATE',desc:'Murakkab matnlar, munozara va akademik til',sets:['b2_grammar','b2_vocabulary','b2_reading','b2_listening','b2_speaking','b2_writing'],exam:40},
    {id:'C1',name:'Ilg‘or',tag:'ADVANCED',desc:'Akademik fikrlash, nozik ma’nolar va ravon nutq',sets:['c1_grammar','c1_vocabulary','c1_reading','c1_listening','c1_speaking','c1_writing'],exam:45}
  ];
  const total=Object.entries(SETS).filter(([id])=>id!=='exam').reduce((n,[,set])=>n+(set.questions?.length||0)+(set.tasks?.length||0),0);
  el.innerHTML=`<div class="pop practice-page">
    <div class="practice-head"><div class="practice-kicker">DEUTSCHPOWER ACADEMY</div><h1>A1 dan C1 gacha o‘rgan</h1><p>Har bir darajada grammatika, lug‘at, Lesen, Hören, Sprechen va Schreiben mashqlari.</p><div class="practice-total"><span>🧠</span><b>${total}+</b><small>ta savol va topshiriq</small></div></div>
    <div class="practice-levels">
    ${levels.map((level,i)=>{const sets=level.sets.map(id=>SETS[id]).filter(Boolean);const count=sets.reduce((n,s)=>n+(s.questions?.length||0)+(s.tasks?.length||0),0);return `<section class="practice-level level-${level.id.toLowerCase()}">
      <div class="practice-level-top"><div><span class="practice-tag">${level.tag}</span><h2>${level.id} · ${level.name}</h2><p>${level.desc}</p></div><div class="practice-level-icon">${['🌱','🌿','🚀','👑','🎓'][i]}</div></div>
      <div class="practice-level-meta"><b>${count} ta mashq va topshiriq</b><span>${sets.length} yo‘nalish</span></div>
      <div class="practice-set-grid">${level.sets.map(id=>{const item=SETS[id];return item?`<button class="practice-set" data-set="${id}"><span class="practice-set-icon">${item.icon}</span><span><b>${item.title.replace(level.id+' · ','')}</b><small>${item.questions?.length||item.tasks?.length||0} ta ${item.tasks?'topshiriq':'savol'}</small></span><i>›</i></button>`:''}).join('')}</div>
      <button class="practice-exam" data-exam="${level.id}">🧪 ${level.id} sinov imtihoni <span>· ${level.exam} savol</span><b>→</b></button>
    </section>`}).join('')}
    </div><p class="practice-note">Eslatma: bu mustaqil o‘quv mashqlari, rasmiy Goethe yoki telc imtihoni emas.</p>
  </div>`;
  el.onclick=e=>{const exam=e.target.closest('[data-exam]');if(exam){startExam(el,exam.dataset.exam);return;}const btn=e.target.closest('[data-set]');if(!btn)return;active=btn.dataset.set;index=0;taskIndex=0;modelShown=false;answers=[];finished=false;delete result.awarded;if(GRAMMAR_GUIDES[active]){renderGrammarGuide(el);return;}quiz(el);};
}
function quiz(el) {
  const set = SETS[active];
  if(set&&set.tasks)return renderTask(el,set);
  if (finished) return result(el);
  const q = set.questions[index];
  const progress = Math.round(index / set.questions.length * 100);
  const passage = set.passage || (q[5] === 'reading' ? q[4] : '');
  const audioText = active === 'listening' ? q[4] : q[5] === 'audio' ? q[4] : '';
  const secondsLeft = active === 'exam' ? Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000)) : 900;
  const timeText = String(Math.floor(secondsLeft / 60)).padStart(2, '0') + ':' + String(secondsLeft % 60).padStart(2, '0');
  el.innerHTML = `<div class="pop">
    <div class="row" style="margin-bottom:12px"><button class="btn sm" data-back>← Orqaga</button><span class="grow"></span><span class="pill">${active==='exam' ? set.title.slice(0,2) : active.startsWith('b2_') ? 'B2' : active.startsWith('b1_') ? 'B1' : active.startsWith('a2_') ? 'A2' : active.startsWith('c1_') ? 'C1' : 'A1'} · ${set.title}</span></div>
    ${passage ? `<div class="card" style="white-space:pre-line;line-height:1.6;margin-bottom:14px"><b>Matn</b><p>${esc(passage)}</p></div>` : ''}
    <div class="row"><b class="grow">Savol ${index+1}/${set.questions.length}</b><span class="mute">${active === 'exam' ? '<b data-exam-time>${timeText}</b> · ' : ''}${progress}%</span></div>
    <div class="bar" style="margin:8px 0 18px"><i style="width:${progress}%"></i></div>
    <div class="card"><h2 style="font-size:21px;line-height:1.4">${esc(q[0])}</h2>
      ${audioText ? '<button class="btn" data-speak style="margin:8px 0 12px">🔊 TINGLASH</button>' : ''}
      ${q[1].map((option,i)=>`<button class="opt" data-answer="${i}">${String.fromCharCode(65+i)}. ${esc(option)}</button>`).join('')}
      <div id="feedback" class="mute" style="margin-top:10px"></div>
    </div>
  </div>`;
  el.onclick = e => {
    if (e.target.closest('[data-back]')) { clearExamTimer(); active=''; taskIndex=0; modelShown=false; render(el); return; }
    if (e.target.closest('[data-speak]')) { speak(audioText); return; }
    if (e.target.closest('[data-next]')) { index++; if(index>=set.questions.length) finished=true; quiz(el); return; }
    const b=e.target.closest('[data-answer]');
    if (!b || b.disabled) return;
    const selected=Number(b.dataset.answer), correct=selected===q[2];
    answers.push({selected,correct,question:q,questionIndex:index});
    el.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true; if(Number(x.dataset.answer)===q[2])x.classList.add('right'); else if(x===b)x.classList.add('wrong');});
    const feedback=el.querySelector('#feedback');
    feedback.innerHTML=(correct?'✅ To‘g‘ri! ':'❌ To‘g‘ri javob: '+esc(q[1][q[2]])+'. ')+esc(q[3]);
    hap(correct?'ok':'');
    const next=document.createElement('button'); next.className='btn'; next.style.marginTop='12px'; next.textContent=index===set.questions.length-1?'NATIJANI KO‘RISH':'KEYINGI SAVOL'; next.dataset.next='1'; feedback.append(next);
  };
  
}


function renderTask(el,set){
  const item=set.tasks[taskIndex];
  if(!item){
    el.innerHTML='<div class="pop card course-task-done"><div style="font-size:48px">🎉</div><h2>'+esc(set.title)+' yakunlandi!</h2><p class="mute">Topshiriqlarni ovoz chiqarib yoki yozma ravishda bajarib ko‘rding.</p><button class="btn" data-task-done>MENYUGA QAYTISH</button></div>';
    el.onclick=e=>{if(e.target.closest('[data-task-done]')){active='';taskIndex=0;render(el);}};return;
  }
  el.innerHTML='<div class="pop course-task-page"><div class="row" style="margin-bottom:14px"><button class="btn sm" data-task-back>← Orqaga</button><span class="grow"></span><span class="pill">'+esc(set.title)+'</span></div><div class="course-task-progress"><i style="width:'+((taskIndex+1)/set.tasks.length*100)+'%"></i></div><span class="practice-tag">TOPSHIRIQ '+(taskIndex+1)+'/'+set.tasks.length+'</span><section class="card course-task-card"><span class="course-task-icon">'+set.icon+'</span><h2>'+esc(item.title)+'</h2><p>'+esc(item.prompt)+'</p><h3>Reja</h3><ul>'+item.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h3>Foydali iboralar</h3><div class="course-phrase-list">'+item.phrases.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><button class="btn course-model-button" data-model>'+(modelShown?'Namunani yashirish':'Namunaviy javobni ko‘rish')+'</button>'+(modelShown?'<div class="course-model-answer"><b>Namunaviy javob</b><p>'+esc(item.sample)+'</p></div>':'')+'</section><div class="row"><button class="btn" data-task-next>'+(taskIndex===set.tasks.length-1?'YAKUNLASH':'KEYINGI TOPSHIRIQ →')+'</button></div><p class="practice-note">Avval o‘zing mustaqil javob ber. Keyin namunani ko‘rib, farqlarni tekshir.</p></div>';
  el.onclick=e=>{
    if(e.target.closest('[data-task-back]')){active='';taskIndex=0;modelShown=false;render(el);}
    else if(e.target.closest('[data-model]')){modelShown=!modelShown;renderTask(el,set);}
    else if(e.target.closest('[data-task-next]')){taskIndex++;modelShown=false;renderTask(el,set);}
  };
}

function result(el) {
  clearExamTimer();
  const set=SETS[active], correct=answers.filter(a=>a.correct).length, total=set.questions.length, pct=Math.round(correct/total*100);
  if(!result.awarded){ result.awarded=true; if(pct>=60){addXp(20, 'lesson_step');bump('quiz');} if(pct===100)confetti(); }
  const mistakes=answers.filter(a=>!a.correct);
  const review=mistakes.length?mistakes.map((a,i)=>`<article class="card" style="margin-top:10px;text-align:left">
    <span class="practice-tag">XATO ${i+1} · SAVOL ${a.questionIndex+1}</span>
    <h3 style="margin:8px 0">${esc(a.question[0])}</h3>
    <p style="margin:6px 0;color:var(--danger,#d9534f)">Sizning javobingiz: ${esc(a.question[1][a.selected])}</p>
    <p style="margin:6px 0;color:var(--success,#24965b)">To‘g‘ri javob: <b>${esc(a.question[1][a.question[2]])}</b></p>
    <p class="mute" style="margin:8px 0 0">${esc(a.question[3])}</p>
  </article>`).join(''):'<div class="card" style="margin-top:12px;text-align:center"><b>🎉 Barcha savollarga to‘g‘ri javob berdingiz!</b></div>';
  el.innerHTML=`<div class="pop"><div class="card" style="text-align:center"><div style="font-size:48px">${pct>=80?'🏆':pct>=60?'👏':'💪'}</div><h2>${set.title} tugadi!</h2><div style="font-size:34px;font-weight:900;color:var(--pri);margin:12px 0">${correct}/${total}</div><b>${pct}% natija</b><p class="mute">${pct>=60?'Yaxshi natija! 20 XP qo‘shildi.':'Yana mashq qiling. 60% dan boshlab XP beriladi.'}</p></div>
  <section style="margin:16px 0"><h3>📚 Xatolar ustida ishlash · ${mistakes.length}</h3><p class="mute">Noto‘g‘ri javoblaringiz, to‘g‘ri variant va qisqa izohlar.</p>${review}</section>
  <button class="btn" data-retry>QAYTA ISHLASH</button><button class="btn" data-home style="margin-top:10px;background:var(--line);color:var(--ink);box-shadow:none">MASHQLAR MENYUSI</button></div>`;
  el.onclick=e=>{if(e.target.closest('[data-retry]')){delete result.awarded;if(active==='exam'){startExam(el,set.title.slice(0,2));return;}index=0;answers=[];finished=false;quiz(el);} if(e.target.closest('[data-home]')){clearExamTimer();active='';taskIndex=0;modelShown=false;delete result.awarded;render(el);}};
}
