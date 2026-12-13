/* Alltag — short everyday sentences and phrases to practise, by situation.
   Loaded before app.js; rendered by renderPhrases({ groups: ALLTAG }) in the ⑩ Everyday phrases tab.
   ALLTAG: groups { id, de, en, zh, items: [[German, English, Chinese], …] }.
   None of these repeat the 90 sentences of the ⑦ Common sentences tab.
*/

"use strict";

const ALLTAG = [
  { id: "greet", de: "Begrüßen und verabschieden", en: "Hello and goodbye", zh: "问候和告别", items: [
    ["Guten Morgen!", "Good morning!", "早上好！"],
    ["Guten Tag!", "Hello! (during the day)", "你好！（白天）"],
    ["Guten Abend!", "Good evening!", "晚上好！"],
    ["Gute Nacht!", "Good night!", "晚安！"],
    ["Hallo!", "Hello!", "你好！"],
    ["Moin!", "Hi! (northern Germany)", "你好！（德国北部）"],
    ["Servus!", "Hi! / Bye! (southern Germany, Austria)", "你好！/ 再见！（德国南部、奥地利）"],
    ["Tschüss!", "Bye!", "拜拜！"],
    ["Auf Wiedersehen!", "Goodbye!", "再见！"],
    ["Bis morgen!", "See you tomorrow!", "明天见！"],
    ["Bis bald!", "See you soon!", "回头见！"],
    ["Bis dann!", "See you then!", "到时候见！"],
    ["Herzlich willkommen!", "Welcome!", "热烈欢迎！"],
    ["Schön, dich zu sehen!", "Nice to see you!", "见到你真高兴！"],
    ["Lange nicht gesehen!", "Long time no see!", "好久不见！"],
    ["Schönes Wochenende!", "Have a nice weekend!", "周末愉快！"],
    ["Gute Reise!", "Have a good trip!", "一路顺风！"],
    ["Mach's gut!", "Take care!", "保重！"]
  ] },

  { id: "polite", de: "Höflich sein", en: "Being polite", zh: "礼貌用语", items: [
    ["Bitte.", "Please. / You're welcome.", "请。/ 不客气。"],
    ["Danke schön!", "Thank you!", "谢谢！"],
    ["Bitte schön!", "Here you are! / You're welcome!", "给你！/ 不客气！"],
    ["Danke, gleichfalls!", "Thanks, you too!", "谢谢，你也是！"],
    ["Entschuldigen Sie, bitte!", "Excuse me, please!", "打扰一下！"],
    ["Es tut mir leid.", "I'm sorry.", "对不起。"],
    ["Das macht nichts.", "It doesn't matter.", "没关系。"],
    ["Verzeihung!", "Pardon me!", "抱歉！"],
    ["Wie bitte?", "Pardon? (I didn't hear)", "你说什么？（没听清）"],
    ["Gern!", "With pleasure!", "乐意！"],
    ["Sehr nett von Ihnen!", "That's very kind of you!", "您真好！"],
    ["Nach Ihnen!", "After you!", "您先请！"],
    ["Darf ich vorstellen? Das ist Tom.", "May I introduce Tom?", "我来介绍一下，这是汤姆。"]
  ] },

  { id: "replies", de: "Kurze Antworten", en: "Quick replies", zh: "简短回答", items: [
    ["Ja, gern!", "Yes, I'd love to!", "好啊，乐意！"],
    ["Na klar!", "Of course!", "当然！"],
    ["Natürlich!", "Naturally!", "当然了！"],
    ["Genau!", "Exactly!", "没错！"],
    ["Stimmt!", "That's right!", "对！"],
    ["Alles klar!", "All right! / Got it!", "好的！/ 明白了！"],
    ["Einverstanden.", "Agreed.", "同意。"],
    ["Gute Idee!", "Good idea!", "好主意！"],
    ["Vielleicht.", "Maybe.", "也许。"],
    ["Mal sehen.", "We'll see.", "再看吧。"],
    ["Ich weiß nicht.", "I don't know.", "我不知道。"],
    ["Ich glaube schon.", "I think so.", "我想是的。"],
    ["Ich glaube nicht.", "I don't think so.", "我觉得不是。"],
    ["Wirklich?", "Really?", "真的吗？"],
    ["Egal.", "I don't mind. / Whatever.", "无所谓。"],
    ["Auf keinen Fall!", "No way!", "绝对不行！"]
  ] },

  { id: "feel", de: "Gefühle und Reaktionen", en: "Feelings and reactions", zh: "感受和反应", items: [
    ["Ich bin glücklich.", "I'm happy.", "我很开心。"],
    ["Ich bin traurig.", "I'm sad.", "我很难过。"],
    ["Ich bin nervös.", "I'm nervous.", "我很紧张。"],
    ["Ich bin gestresst.", "I'm stressed.", "我压力很大。"],
    ["Ich habe Angst.", "I'm scared.", "我害怕。"],
    ["Ich langweile mich.", "I'm bored.", "我觉得无聊。"],
    ["Ich vermisse dich.", "I miss you.", "我想你。"],
    ["Das ist mir peinlich.", "I'm embarrassed.", "我很尴尬。"],
    ["Super!", "Great!", "太棒了！"],
    ["Wie schön!", "How lovely!", "真好！"],
    ["Das ist lustig!", "That's funny!", "真好笑！"],
    ["Oh nein!", "Oh no!", "哦不！"],
    ["So ein Pech!", "What bad luck!", "真倒霉！"],
    ["Keine Sorge!", "Don't worry!", "别担心！"],
    ["Viel Glück!", "Good luck!", "祝你好运！"],
    ["Herzlichen Glückwunsch!", "Congratulations!", "恭喜！"]
  ] },

  { id: "talk", de: "Verstehen und nachfragen", en: "Understanding and checking", zh: "沟通和确认", items: [
    ["Ich verstehe.", "I understand.", "我明白了。"],
    ["Ich habe das nicht verstanden.", "I didn't understand that.", "我没听懂。"],
    ["Noch einmal, bitte.", "Once more, please.", "请再说一遍。"],
    ["Langsam, bitte.", "Slowly, please.", "请慢一点。"],
    ["Einen Moment, bitte.", "One moment, please.", "请稍等。"],
    ["Ich habe eine Frage.", "I have a question.", "我有一个问题。"],
    ["Was meinst du?", "What do you mean?", "你是什么意思？"],
    ["Kannst du das erklären?", "Can you explain that?", "你能解释一下吗？"],
    ["Ist das richtig?", "Is that right?", "这样对吗？"],
    ["Wie spricht man das aus?", "How do you pronounce that?", "这个怎么发音？"],
    ["Was heißt das auf Chinesisch?", "What's that in Chinese?", "这个用中文怎么说？"],
    ["Können Sie das bitte aufschreiben?", "Can you write that down, please?", "您能写下来吗？"],
    ["Ich suche das richtige Wort.", "I'm looking for the right word.", "我在想该用哪个词。"]
  ] },

  { id: "home", de: "Zu Hause", en: "At home", zh: "在家里", items: [
    ["Ich stehe jetzt auf.", "I'm getting up now.", "我现在起床。"],
    ["Ich gehe duschen.", "I'm going to have a shower.", "我去洗澡。"],
    ["Das Frühstück ist fertig.", "Breakfast is ready.", "早饭做好了。"],
    ["Ich gehe jetzt los.", "I'm off now.", "我现在出门了。"],
    ["Ich bin wieder da!", "I'm back!", "我回来了！"],
    ["Wer kocht heute?", "Who's cooking today?", "今天谁做饭？"],
    ["Wo ist mein Handy?", "Where's my phone?", "我的手机在哪儿？"],
    ["Ich habe meinen Schlüssel vergessen.", "I forgot my key.", "我忘带钥匙了。"],
    ["Kannst du das Licht anmachen?", "Can you turn the light on?", "你能把灯打开吗？"],
    ["Mach bitte das Fenster zu.", "Please close the window.", "请把窗户关上。"],
    ["Ich räume mein Zimmer auf.", "I'm tidying my room.", "我在收拾房间。"],
    ["Ich muss Wäsche waschen.", "I have to do the washing.", "我得洗衣服。"],
    ["Ich bringe den Müll raus.", "I'll take the rubbish out.", "我去倒垃圾。"],
    ["Ich gehe ins Bett.", "I'm going to bed.", "我去睡觉了。"],
    ["Schlaf gut!", "Sleep well!", "睡个好觉！"]
  ] },

  { id: "eat", de: "Essen und Trinken", en: "Eating and drinking", zh: "吃喝", items: [
    ["Guten Appetit!", "Enjoy your meal!", "祝你用餐愉快！"],
    ["Prost!", "Cheers!", "干杯！"],
    ["Das ist lecker!", "That's delicious!", "真好吃！"],
    ["Ich bin satt.", "I'm full.", "我吃饱了。"],
    ["Was möchtest du trinken?", "What would you like to drink?", "你想喝什么？"],
    ["Ein Wasser, bitte.", "A water, please.", "请来一杯水。"],
    ["Mit Milch und Zucker?", "With milk and sugar?", "加牛奶和糖吗？"],
    ["Ohne Zucker, bitte.", "No sugar, please.", "请不要加糖。"],
    ["Ist hier noch frei?", "Is this seat free?", "这里有人坐吗？"],
    ["Zum Mitnehmen, bitte.", "To take away, please.", "请打包带走。"],
    ["Ich esse kein Fleisch.", "I don't eat meat.", "我不吃肉。"],
    ["Ist das scharf?", "Is it spicy?", "这个辣吗？"],
    ["Ich bin allergisch gegen Nüsse.", "I'm allergic to nuts.", "我对坚果过敏。"],
    ["Zahlen, bitte!", "The bill, please!", "买单！"],
    ["Zusammen oder getrennt?", "Together or separately?", "一起付还是分开付？"],
    ["Getrennt, bitte.", "Separately, please.", "请分开付。"]
  ] },

  { id: "shop", de: "Einkaufen und bezahlen", en: "Shopping and paying", zh: "购物和付钱", items: [
    ["Ich suche eine Jacke.", "I'm looking for a jacket.", "我在找一件夹克。"],
    ["Haben Sie das in Blau?", "Do you have it in blue?", "这个有蓝色的吗？"],
    ["Das ist zu groß.", "It's too big.", "太大了。"],
    ["Das ist zu klein.", "It's too small.", "太小了。"],
    ["Das passt gut.", "It fits well.", "很合身。"],
    ["Das ist billig.", "That's cheap.", "这个很便宜。"],
    ["Ist das im Angebot?", "Is this on special offer?", "这个在打折吗？"],
    ["Das nehme ich.", "I'll take this one.", "我要这个。"],
    ["Wo ist die Kasse?", "Where's the checkout?", "收银台在哪里？"],
    ["Wie viel macht das?", "How much is that altogether?", "一共多少钱？"],
    ["Ich zahle bar.", "I'll pay cash.", "我付现金。"],
    ["Haben Sie Kleingeld?", "Do you have change?", "您有零钱吗？"],
    ["Eine Tüte, bitte.", "A bag, please.", "请给我一个袋子。"],
    ["Die Quittung, bitte.", "The receipt, please.", "请给我收据。"],
    ["Ein Kilo Äpfel, bitte.", "A kilo of apples, please.", "请来一公斤苹果。"],
    ["Sonst noch etwas?", "Anything else?", "还要别的吗？"],
    ["Nein, das ist alles.", "No, that's all.", "不了，就这些。"]
  ] },

  { id: "go", de: "Unterwegs", en: "Getting around", zh: "交通出行", items: [
    ["Wo ist die Bushaltestelle?", "Where's the bus stop?", "公交车站在哪里？"],
    ["Welcher Bus fährt zum Zentrum?", "Which bus goes to the centre?", "哪路公交车去市中心？"],
    ["Wann kommt der Bus?", "When is the bus coming?", "公交车什么时候来？"],
    ["Der Zug hat Verspätung.", "The train is late.", "火车晚点了。"],
    ["Von welchem Gleis fährt der Zug ab?", "Which platform does the train leave from?", "火车从几号站台出发？"],
    ["Ich muss umsteigen.", "I have to change.", "我得换乘。"],
    ["Ich steige hier aus.", "I'm getting off here.", "我在这里下车。"],
    ["Nächste Haltestelle: Rathaus.", "Next stop: Town Hall.", "下一站：市政厅。"],
    ["Hier ist mein Ticket.", "Here's my ticket.", "这是我的票。"],
    ["Wie weit ist es?", "How far is it?", "有多远？"],
    ["Zu Fuß sind es zehn Minuten.", "It's ten minutes on foot.", "走路十分钟。"],
    ["Rechts oder links?", "Right or left?", "右边还是左边？"],
    ["Ich fahre mit dem Fahrrad.", "I'm going by bike.", "我骑自行车去。"],
    ["Ein Taxi, bitte!", "A taxi, please!", "请给我叫一辆出租车！"]
  ] },

  { id: "meet", de: "Zeit und Verabredungen", en: "Time and meeting up", zh: "时间和约会", items: [
    ["Wann treffen wir uns?", "When shall we meet?", "我们什么时候见面？"],
    ["Wo treffen wir uns?", "Where shall we meet?", "我们在哪儿见面？"],
    ["Passt dir Freitag?", "Does Friday suit you?", "星期五你方便吗？"],
    ["Ja, das passt.", "Yes, that works.", "可以，没问题。"],
    ["Leider kann ich nicht.", "Sorry, I can't.", "很遗憾，我去不了。"],
    ["Vielleicht ein anderes Mal.", "Maybe another time.", "也许下次吧。"],
    ["Ich bin gleich da.", "I'll be there in a minute.", "我马上到。"],
    ["Ich warte auf dich.", "I'm waiting for you.", "我在等你。"],
    ["Tut mir leid, ich bin zu spät.", "Sorry I'm late.", "对不起，我迟到了。"],
    ["Kein Stress!", "No rush!", "别着急！"],
    ["Ich habe einen Termin.", "I have an appointment.", "我有个预约。"],
    ["Welcher Tag ist heute?", "What day is it today?", "今天星期几？"],
    ["Heute ist Montag.", "Today is Monday.", "今天是星期一。"],
    ["Bis wann hast du Zeit?", "How long are you free?", "你有空到几点？"],
    ["Ich habe jetzt keine Zeit.", "I don't have time right now.", "我现在没空。"]
  ] },

  { id: "phone", de: "Telefon und Nachrichten", en: "Phone and messages", zh: "电话和消息", items: [
    ["Hallo, hier ist Anna.", "Hello, it's Anna.", "喂，我是安娜。"],
    ["Wer spricht da, bitte?", "Who's speaking, please?", "请问是哪位？"],
    ["Kann ich bitte mit Herrn Müller sprechen?", "Can I speak to Mr Müller, please?", "我可以和米勒先生通话吗？"],
    ["Falsch verbunden.", "Wrong number.", "打错了。"],
    ["Ich rufe später zurück.", "I'll call back later.", "我稍后回电。"],
    ["Ich kann dich nicht hören.", "I can't hear you.", "我听不见你说话。"],
    ["Der Akku ist fast leer.", "My battery is almost dead.", "电快没了。"],
    ["Was ist deine Nummer?", "What's your number?", "你的号码是多少？"],
    ["Schreib mir eine Nachricht!", "Send me a message!", "给我发条消息！"],
    ["Hast du meine Nachricht bekommen?", "Did you get my message?", "你收到我的消息了吗？"],
    ["Ich schicke dir die Adresse.", "I'll send you the address.", "我把地址发给你。"],
    ["Gibt es hier WLAN?", "Is there Wi-Fi here?", "这里有 WiFi 吗？"],
    ["Wie ist das WLAN-Passwort?", "What's the Wi-Fi password?", "WiFi 密码是什么？"]
  ] },

  { id: "work", de: "Arbeit und Studium", en: "Work and study", zh: "工作和学习", items: [
    ["Ich arbeite heute von zu Hause aus.", "I'm working from home today.", "我今天在家办公。"],
    ["Ich habe viel zu tun.", "I have a lot to do.", "我有很多事要做。"],
    ["Ich mache eine Pause.", "I'm taking a break.", "我休息一下。"],
    ["Wann ist die Pause?", "When is the break?", "什么时候休息？"],
    ["Ich bin fertig.", "I'm finished.", "我做完了。"],
    ["Kannst du mir kurz helfen?", "Can you help me for a moment?", "你能帮我一下吗？"],
    ["Das ist eine gute Frage.", "That's a good question.", "这是个好问题。"],
    ["Ich schreibe eine E-Mail.", "I'm writing an email.", "我在写邮件。"],
    ["Ich habe eine Prüfung.", "I have an exam.", "我有考试。"],
    ["Ich habe morgen frei.", "I'm off tomorrow.", "我明天休息。"],
    ["Ich bin im Urlaub.", "I'm on holiday.", "我在休假。"],
    ["Feierabend!", "Time to go home! (work is over)", "下班啦！"],
    ["Viel Erfolg!", "Good luck! / Every success!", "祝你成功！"]
  ] },

  { id: "weather", de: "Das Wetter", en: "The weather", zh: "天气", items: [
    ["Wie ist das Wetter?", "What's the weather like?", "天气怎么样？"],
    ["Es ist sonnig.", "It's sunny.", "天气晴朗。"],
    ["Es regnet.", "It's raining.", "下雨了。"],
    ["Es schneit.", "It's snowing.", "下雪了。"],
    ["Es ist windig.", "It's windy.", "风很大。"],
    ["Es ist heiß.", "It's hot.", "很热。"],
    ["Es ist kalt draußen.", "It's cold outside.", "外面很冷。"],
    ["Nimm einen Regenschirm mit!", "Take an umbrella!", "带把伞吧！"],
    ["Morgen wird es warm.", "It'll be warm tomorrow.", "明天会暖和。"],
    ["Was für ein schöner Tag!", "What a lovely day!", "多好的天气啊！"]
  ] },

  { id: "health", de: "Gesundheit", en: "Health", zh: "健康", items: [
    ["Ich bin krank.", "I'm ill.", "我生病了。"],
    ["Ich fühle mich nicht gut.", "I don't feel well.", "我感觉不舒服。"],
    ["Ich bin erkältet.", "I have a cold.", "我感冒了。"],
    ["Ich habe Fieber.", "I have a temperature.", "我发烧了。"],
    ["Ich habe Husten.", "I have a cough.", "我咳嗽。"],
    ["Mein Hals tut weh.", "My throat hurts.", "我嗓子疼。"],
    ["Ich habe Bauchschmerzen.", "I have a stomach ache.", "我肚子疼。"],
    ["Ich brauche einen Termin beim Arzt.", "I need a doctor's appointment.", "我需要预约看医生。"],
    ["Haben Sie etwas gegen Kopfschmerzen?", "Do you have anything for a headache?", "有治头疼的药吗？"],
    ["Geht es dir besser?", "Are you feeling better?", "你好点了吗？"],
    ["Gute Besserung!", "Get well soon!", "早日康复！"]
  ] },

  { id: "free", de: "Freunde und Freizeit", en: "Friends and free time", zh: "朋友和休闲", items: [
    ["Was machst du am Wochenende?", "What are you doing at the weekend?", "你周末做什么？"],
    ["Hast du Lust?", "Do you fancy it?", "你想去吗？"],
    ["Komm doch mit!", "Come along!", "一起来吧！"],
    ["Ich freue mich schon!", "I'm looking forward to it!", "我已经很期待了！"],
    ["Ich lade dich ein.", "It's my treat.", "我请客。"],
    ["Hast du Hobbys?", "Do you have any hobbies?", "你有什么爱好？"],
    ["Ich lese gern.", "I like reading.", "我喜欢看书。"],
    ["Ich höre gern Musik.", "I like listening to music.", "我喜欢听音乐。"],
    ["Wir gehen spazieren.", "We're going for a walk.", "我们去散步。"],
    ["Lass uns ein Foto machen!", "Let's take a photo!", "我们拍张照吧！"],
    ["Viel Spaß!", "Have fun!", "玩得开心！"],
    ["Wie war der Urlaub?", "How was the holiday?", "假期过得怎么样？"],
    ["Das war ein schöner Abend.", "That was a lovely evening.", "今晚真愉快。"],
    ["Bis zum nächsten Mal!", "Until next time!", "下次见！"]
  ] }
];

if (typeof ZH !== "undefined") {
  ZH.intros = ZH.intros || {};
  ZH.intros.alltag = "214 句日常短句和短语，按 15 个生活场景分组，每句都配有英文和中文。点 ▶ 听整句，点任何一个单词能听发音并看到意思。练习方法：用 Hide German 盖住德语，看中文先自己说，再点开核对；按 🎧 Listen & repeat 跟读；或者按 🃏 Flashcards 随机抽卡练习。";
}
