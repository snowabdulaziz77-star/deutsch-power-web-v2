// DeutschPower — ko‘p darajali mashqlar markazi (telc uslubidagi mustaqil mashqlar; rasmiy telc materiali emas).
import {S, addXp, bump} from './store.js';
import {esc, hap, confetti, speak} from './ui.js';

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

let active = '';
let index = 0;
let answers = [];
let finished = false;
let examTimer = null;
let examDeadline = 0;
const shuffle = list => { const copy=list.slice(); for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];} return copy; };
function clearExamTimer(){if(examTimer)clearInterval(examTimer);examTimer=null;examDeadline=0;}
function startExam(el){
  clearExamTimer();
  const pool=[...SETS.grammar.questions.map(q=>q.slice()),...SETS.vocabulary.questions.map(q=>q.slice()),...SETS.reading.questions.map(q=>[...q,SETS.reading.passage,'reading']),...SETS.listening.questions.map(q=>q.slice()),...SETS.everyday.questions.map(q=>q.slice())];
  SETS.exam={title:'A1 sinov imtihoni',icon:'🧪',intro:'20 ta aralash savol · 15 daqiqa',questions:shuffle(pool).slice(0,20)};
  active='exam';index=0;answers=[];finished=false;delete result.awarded;
  examDeadline=Date.now()+15*60*1000;
  examTimer=setInterval(()=>{const left=Math.max(0,Math.ceil((examDeadline-Date.now())/1000));const label=el.querySelector('[data-exam-time]');if(label)label.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(left<=0){clearExamTimer();finished=true;quiz(el);}},500);
  quiz(el);
}

export function render(el) {
  if (active) return quiz(el);
  el.innerHTML = `<div class="pop">
    <div class="top"><h1 class="grow" style="font-size:24px">📝 Mashqlar markazi</h1><span class="pill">A1 · B2</span></div>
    <p class="mute">A1 va B2 darajalariga mos mustaqil mashqlar. A1 sinovi rasmiy telc imtihoni emas.</p>
    <div class="pill" style="display:inline-block;margin:4px 0 14px">🎯 A1: 110 ta · B2: 28 ta</div>
    <button class="btn" data-exam style="margin-bottom:12px">🧪 A1 SINOV IMTIHONI · 20 SAVOL · 15 DAQIQA</button>
    ${Object.entries(SETS).filter(([id]) => id !== 'exam').map(([id,s]) => `<button class="card" data-set="${id}" style="width:100%;text-align:left;color:var(--ink);border:1px solid var(--line);cursor:pointer;margin-bottom:10px">
      <div class="row"><div style="font-size:28px">${s.icon}</div><div class="grow"><b>${s.title}</b><div class="mute">${s.intro}</div></div><span>›</span></div>
      <div class="mute" style="margin-top:8px">${s.questions.length} ta savol</div></button>`).join('')}
    <div class="card"><b>Keyingi bosqichlar</b><p class="mute">Keyingi yangilanishlarda A2, B1, B2.2, C1 va C2 uchun kengaytirilgan kurslar qo‘shiladi.</p></div>
  </div>`;
  el.onclick = e => {
    if (e.target.closest('[data-exam]')) { startExam(el); return; }
    const b = e.target.closest('[data-set]');
    if (!b) return;
    active = b.dataset.set; index = 0; answers = []; finished = false; quiz(el);
  };
}

function quiz(el) {
  const set = SETS[active];
  if (finished) return result(el);
  const q = set.questions[index];
  const progress = Math.round(index / set.questions.length * 100);
  const passage = set.passage || (q[5] === 'reading' ? q[4] : '');
  const audioText = active === 'listening' ? q[4] : q[5] === 'audio' ? q[4] : '';
  const secondsLeft = active === 'exam' ? Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000)) : 900;
  const timeText = String(Math.floor(secondsLeft / 60)).padStart(2, '0') + ':' + String(secondsLeft % 60).padStart(2, '0');
  el.innerHTML = `<div class="pop">
    <div class="row" style="margin-bottom:12px"><button class="btn sm" data-back>← Orqaga</button><span class="grow"></span><span class="pill">${active.startsWith('b2_') ? 'B2' : 'A1'} · ${set.title}</span></div>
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
    if (e.target.closest('[data-back]')) { clearExamTimer(); active=''; render(el); return; }
    if (e.target.closest('[data-speak]')) { speak(audioText); return; }
    if (e.target.closest('[data-next]')) { index++; if(index>=set.questions.length) finished=true; quiz(el); return; }
    const b=e.target.closest('[data-answer]');
    if (!b || b.disabled) return;
    const selected=Number(b.dataset.answer), correct=selected===q[2];
    answers.push({selected,correct});
    el.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true; if(Number(x.dataset.answer)===q[2])x.classList.add('right'); else if(x===b)x.classList.add('wrong');});
    const feedback=el.querySelector('#feedback');
    feedback.innerHTML=(correct?'✅ To‘g‘ri! ':'❌ To‘g‘ri javob: '+esc(q[1][q[2]])+'. ')+esc(q[3]);
    hap(correct?'ok':'');
    const next=document.createElement('button'); next.className='btn'; next.style.marginTop='12px'; next.textContent=index===set.questions.length-1?'NATIJANI KO‘RISH':'KEYINGI SAVOL'; next.dataset.next='1'; feedback.append(next);
  };
  
}

function result(el) {
  clearExamTimer();
  const set=SETS[active], correct=answers.filter(a=>a.correct).length, total=set.questions.length, pct=Math.round(correct/total*100);
  if(!result.awarded){ result.awarded=true; if(pct>=60){addXp(20, 'lesson_step');bump('quiz');} if(pct===100)confetti(); }
  el.innerHTML=`<div class="pop"><div class="card" style="text-align:center"><div style="font-size:48px">${pct>=80?'🏆':pct>=60?'👏':'💪'}</div><h2>${set.title} tugadi!</h2><div style="font-size:34px;font-weight:900;color:var(--pri);margin:12px 0">${correct}/${total}</div><b>${pct}% natija</b><p class="mute">${pct>=60?'Yaxshi natija! 20 XP qo‘shildi.':'Yana mashq qiling. 60% dan boshlab XP beriladi.'}</p></div>
  <button class="btn" data-retry>QAYTA ISHLASH</button><button class="btn" data-home style="margin-top:10px;background:var(--line);color:var(--ink);box-shadow:none">MASHQLAR MENYUSI</button></div>`;
  el.onclick=e=>{if(e.target.closest('[data-retry]')){delete result.awarded;if(active==='exam'){startExam(el);return;}index=0;answers=[];finished=false;quiz(el);} if(e.target.closest('[data-home]')){clearExamTimer();active='';delete result.awarded;render(el);}};
}
