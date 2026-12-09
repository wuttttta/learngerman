/* Alltagssätze — common everyday sentences, and the sound rules used to teach how to read them.
   Loaded before app.js; rendered by renderPhrases() in the ⑦ Common sentences tab.

   SOUND_RULES: German spelling → sound, in the order they are shown. Each sentence automatically gets
   chips for the rules its words use (first matching word as the example), so the two always agree.
   SENTENCES: groups of [German, English, note?] (note may contain HTML).
*/

"use strict";

// words the simple rules would get wrong
const SOUND_EXCEPT = {
  v: new Set(["vegetarier", "vegetarierin", "video", "november", "universität", "klavier", "vase", "privat", "nervös", "interview", "vanille"]),
  ie: new Set(["familie", "familien", "vegetarier", "vegetarierin", "italien", "ferien", "spanien", "linie"]),
  eu: new Set(["museum"]),
  j: new Set(["job", "jeans", "jazz"]),
  ch: new Set(["chef", "chefin", "chance", "chips"]),
  final: new Set(["job"]),
  her: new Set(["woher", "wohin", "daher", "dahin", "vorher", "nachher", "bisher", "hierher", "seither"])   // h is spoken, -her is stressed
};
const CHS_KS = new Set(["sechs", "wachsen", "fuchs", "lachs", "ochse", "wechseln", "gewechselt", "wechsel"]);

// which kinds of "ch" a word has: "hard" (after a/o/u/au: Buch) or "soft" (ich, nicht, China)
function chKinds(w) {
  const kinds = new Set();
  if (SOUND_EXCEPT.ch.has(w) || CHS_KS.has(w)) return kinds;
  for (let i = w.indexOf("ch"); i >= 0; i = w.indexOf("ch", i + 1)) {
    const p = w[i - 1] || "", pp = w[i - 2] || "";
    if (p === "s") continue;                                   // sch
    if (p && "aou".includes(p) && !(p === "u" && pp && "eä".includes(pp))) kinds.add("hard");   // not euch
    else kinds.add("soft");
  }
  return kinds;
}

const SOUND_RULES = [
  { id: "w", chip: "w → v", label: "w", sounds: "like English v", examples: "Wasser, wie, Wein", test: w => /w/.test(w) },
  { id: "v", chip: "v → f", label: "v", sounds: "usually like f", examples: "Vater, viel, vier", test: w => /v/.test(w) && !SOUND_EXCEPT.v.has(w) },
  { id: "z", chip: "z → ts", label: "z, tz", sounds: "ts, as in cats", examples: "Zeit, zehn, jetzt", test: w => /z/.test(w) },
  { id: "ei", chip: "ei → eye", label: "ei, ai", sounds: "eye", examples: "mein, drei, Mai", test: w => /ei|ai/.test(w) },
  { id: "ie", chip: "ie → ee", label: "ie", sounds: "ee (long)", examples: "die, vier, Liebe", test: w => /ie/.test(w) && !SOUND_EXCEPT.ie.has(w) },
  { id: "eu", chip: "eu → oy", label: "eu, äu", sounds: "oy, as in boy", examples: "neu, heute, Häuser", test: w => /eu|äu/.test(w) && !SOUND_EXCEPT.eu.has(w) },
  { id: "au", chip: "au → ow", label: "au", sounds: "ow, as in how", examples: "Haus, auch, Frau", test: w => /au/.test(w) },
  { id: "sch", chip: "sch → sh", label: "sch", sounds: "sh", examples: "Schule, schön, Deutsch", test: w => /sch/.test(w) },
  { id: "st", chip: "st/sp → sht/shp", label: "st, sp (at the start)", sounds: "sht, shp", examples: "Stadt, Straße, sprechen", test: w => /^(st|sp)/.test(w) || /^(ver|auf|aus)st/.test(w) },
  { id: "chh", chip: "ch → throaty", label: "ch after a, o, u, au", sounds: "throaty, like Scottish loch", examples: "Buch, acht, auch", test: w => chKinds(w).has("hard") },
  { id: "chs", chip: "ch → soft", label: "ch elsewhere", sounds: "soft hiss, like the h in huge", examples: "ich, nicht, Milch", test: w => chKinds(w).has("soft") },
  { id: "ks", chip: "chs → ks", label: "chs", sounds: "ks", examples: "sechs, wachsen", test: w => CHS_KS.has(w) },
  { id: "ig", chip: "-ig → -ich", label: "-ig (at the end)", sounds: "like -ich", examples: "richtig, zwanzig, fertig", test: w => /ig$/.test(w) },
  { id: "j", chip: "j → y", label: "j", sounds: "y, as in yes", examples: "ja, jetzt, Jahr", test: w => /j/.test(w) && !SOUND_EXCEPT.j.has(w) },
  { id: "s", chip: "s → z", label: "s + vowel (at the start)", sounds: "z, as in zoo", examples: "Sie, sehr, sagen", test: w => /^s[aeiouäöü]/.test(w) },
  { id: "ae", chip: "ä → e (bed)", label: "ä", sounds: "e as in bed (long: like air)", examples: "spät, Männer, Käse", test: w => /ä(?!u)/.test(w) },
  { id: "oe", chip: "ö → round “ay”", label: "ö", sounds: "say ay with rounded lips", examples: "schön, hören, Größe", test: w => /ö/.test(w) },
  { id: "ue", chip: "ü → round “ee”", label: "ü", sounds: "say ee with rounded lips", examples: "über, für, fünf", test: w => /ü/.test(w) },
  { id: "ss", chip: "ß → ss", label: "ß", sounds: "ss", examples: "Straße, heißen, weiß", test: w => /ß/.test(w) },
  { id: "fin", chip: "b/d/g → p/t/k", label: "b, d, g (at the end)", sounds: "p, t, k", examples: "und, Tag, gelb", test: w => /[bdg]$/.test(w) && !/(ng|ig)$/.test(w) && !SOUND_EXCEPT.final.has(w) },
  { id: "h", chip: "h → silent", label: "h after a vowel", sounds: "silent, makes the vowel long", examples: "sehr, Uhr, gehen", test: w => /[aeiouäöüy]h/.test(w) && !SOUND_EXCEPT.her.has(w) },
  { id: "er", chip: "-er → uh", label: "-er (at the end)", sounds: "uh, like the a in sofa", examples: "aber, Vater, immer", test: w => w.length >= 4 && /er$/.test(w) && !/ier$/.test(w) && !SOUND_EXCEPT.her.has(w) },
  { id: "pf", chip: "pf → p+f", label: "pf", sounds: "p and f together", examples: "Apfel, Kopf, empfehlen", test: w => /pf/.test(w) },
  { id: "qu", chip: "qu → kv", label: "qu", sounds: "kv", examples: "Quatsch, bequem", test: w => /qu/.test(w) },
  { id: "tion", chip: "-tion → tsyohn", label: "-tion", sounds: "tsyohn", examples: "Station, Information", test: w => /tion/.test(w) }
];

const SENTENCES = [
  { id: "basics", de: "Grundlagen", en: "The basics", items: [
    ["Hallo, wie geht's?", "Hi, how are you?"],
    ["Mir geht's gut, danke. Und dir?", "I'm fine, thanks. And you?", "Literally: “to me it goes well”."],
    ["Ja, bitte.", "Yes, please."],
    ["Nein, danke.", "No, thank you."],
    ["Vielen Dank!", "Thank you very much!"],
    ["Gern geschehen.", "You're welcome.", "Literally: “gladly done”."],
    ["Entschuldigung!", "Excuse me! / Sorry!"],
    ["Kein Problem.", "No problem."],
    ["Bis später!", "See you later!"],
    ["Schönen Tag noch!", "Have a nice day!"]
  ] },
  { id: "intro", de: "Sich vorstellen", en: "Introducing yourself", items: [
    ["Wie heißt du?", "What's your name?", "Literally: “how are you called?”"],
    ["Ich heiße Lina.", "My name is Lina."],
    ["Woher kommst du?", "Where are you from?"],
    ["Ich komme aus China.", "I'm from China.", "In standard German, China starts with the soft <b>ch</b> of <i>ich</i>."],
    ["Ich wohne in Berlin.", "I live in Berlin."],
    ["Was machst du beruflich?", "What do you do for a living?"],
    ["Ich bin Studentin.", "I'm a student.", "A woman says <b>Studentin</b>, a man says <b>Student</b>."],
    ["Wie alt bist du?", "How old are you?"],
    ["Ich bin fünfundzwanzig Jahre alt.", "I'm twenty-five years old.", "Numbers go backwards: fünf-und-zwanzig = “five-and-twenty”."],
    ["Freut mich!", "Nice to meet you!", "Literally: “(it) pleases me”."]
  ] },
  { id: "learning", de: "Deutsch lernen", en: "Learning German", items: [
    ["Ich lerne Deutsch.", "I'm learning German."],
    ["Sprechen Sie Englisch?", "Do you speak English?"],
    ["Ich verstehe das nicht.", "I don't understand that."],
    ["Können Sie das bitte wiederholen?", "Could you repeat that, please?"],
    ["Können Sie bitte langsamer sprechen?", "Could you speak more slowly, please?"],
    ["Was bedeutet das?", "What does that mean?"],
    ["Wie sagt man das auf Deutsch?", "How do you say that in German?"],
    ["Wie schreibt man das?", "How do you spell that?"],
    ["Mein Deutsch ist nicht so gut.", "My German isn't very good."],
    ["Ich spreche ein bisschen Deutsch.", "I speak a little German."]
  ] },
  { id: "travel", de: "Unterwegs", en: "Getting around", items: [
    ["Wo ist der Bahnhof?", "Where is the train station?"],
    ["Wie komme ich zum Flughafen?", "How do I get to the airport?"],
    ["Ist es weit von hier?", "Is it far from here?"],
    ["Gehen Sie geradeaus und dann links.", "Go straight ahead and then left."],
    ["Wo ist die nächste U-Bahn-Station?", "Where is the nearest underground station?"],
    ["Wann fährt der nächste Zug nach München?", "When does the next train to Munich leave?"],
    ["Eine Fahrkarte nach Hamburg, bitte.", "A ticket to Hamburg, please."],
    ["Hält dieser Bus am Hauptbahnhof?", "Does this bus stop at the main station?"],
    ["Ich habe mich verlaufen.", "I'm lost.", "Literally: “I have walked myself wrong”."],
    ["Können Sie mir das auf der Karte zeigen?", "Can you show me that on the map?"]
  ] },
  { id: "food", de: "Im Café und Restaurant", en: "At the café and restaurant", items: [
    ["Einen Tisch für zwei, bitte.", "A table for two, please."],
    ["Die Speisekarte, bitte.", "The menu, please."],
    ["Ich hätte gern einen Kaffee.", "I'd like a coffee.", "<b>Ich hätte gern</b> = I would like. The polite way to order."],
    ["Was können Sie empfehlen?", "What can you recommend?"],
    ["Ich bin Vegetarier.", "I'm vegetarian.", "A man says <b>Vegetarier</b>, a woman says <b>Vegetarierin</b>. Here the v sounds like English v."],
    ["Ich nehme das Schnitzel.", "I'll have the schnitzel."],
    ["Noch ein Wasser, bitte.", "Another water, please."],
    ["Das schmeckt sehr gut!", "That tastes very good!"],
    ["Die Rechnung, bitte.", "The bill, please."],
    ["Stimmt so.", "Keep the change.", "Said as you hand over the money: the rest is the tip."]
  ] },
  { id: "shopping", de: "Einkaufen", en: "Shopping", items: [
    ["Was kostet das?", "How much is that?"],
    ["Das ist zu teuer.", "That's too expensive."],
    ["Haben Sie das auch in Größe M?", "Do you have this in size M too?"],
    ["Kann ich das anprobieren?", "Can I try this on?"],
    ["Ich schaue nur, danke.", "I'm just looking, thanks."],
    ["Ich nehme es.", "I'll take it."],
    ["Kann ich mit Karte zahlen?", "Can I pay by card?"],
    ["Brauchen Sie eine Tüte?", "Do you need a bag?"],
    ["Wo finde ich die Milch?", "Where can I find the milk?"],
    ["Wann haben Sie geöffnet?", "When are you open?"]
  ] },
  { id: "time", de: "Zeit und Pläne", en: "Time and plans", items: [
    ["Wie spät ist es?", "What time is it?", "Literally: “how late is it?”"],
    ["Es ist halb drei.", "It's half past two.", "Careful: <b>halb drei</b> means half-way <i>to</i> three, so 2:30, not 3:30!"],
    ["Hast du heute Abend Zeit?", "Are you free tonight?"],
    ["Wollen wir ins Kino gehen?", "Shall we go to the cinema?"],
    ["Treffen wir uns um sieben?", "Shall we meet at seven?"],
    ["Ich komme ein bisschen später.", "I'll be a little late."],
    ["Am Wochenende fahre ich nach Hause.", "I'm going home at the weekend."],
    ["Was hast du gestern gemacht?", "What did you do yesterday?"],
    ["Morgen habe ich keine Zeit.", "I don't have time tomorrow."],
    ["Bis nächste Woche!", "See you next week!"]
  ] },
  { id: "smalltalk", de: "Smalltalk und Gefühle", en: "Small talk and feelings", items: [
    ["Wie war dein Tag?", "How was your day?"],
    ["Das Wetter ist heute schön.", "The weather is nice today."],
    ["Ich bin müde.", "I'm tired."],
    ["Ich habe Hunger.", "I'm hungry.", "Literally: “I have hunger”."],
    ["Mir ist kalt.", "I'm cold.", "Not “Ich bin kalt”. That means you're a cold person!"],
    ["Das freut mich!", "I'm glad to hear that!"],
    ["Das ist ja toll!", "That's great!"],
    ["Schade!", "What a pity!"],
    ["Ich habe keine Ahnung.", "I have no idea."],
    ["Alles Gute zum Geburtstag!", "Happy birthday!", "Literally: “all the best for the birthday”."]
  ] },
  { id: "help", de: "Hilfe und Notfälle", en: "Help and emergencies", items: [
    ["Können Sie mir helfen?", "Can you help me?"],
    ["Hilfe!", "Help!"],
    ["Ich brauche einen Arzt.", "I need a doctor."],
    ["Rufen Sie bitte einen Krankenwagen!", "Please call an ambulance!"],
    ["Wo ist die nächste Apotheke?", "Where is the nearest pharmacy?"],
    ["Mir ist schlecht.", "I feel sick."],
    ["Ich habe Kopfschmerzen.", "I have a headache."],
    ["Ich habe meinen Pass verloren.", "I've lost my passport."],
    ["Wo ist die Toilette?", "Where is the toilet?"],
    ["Die Notrufnummer ist eins, eins, zwei.", "The emergency number is 112.", "112 works everywhere in the EU."]
  ] }
];
