/* Grammatik ↔ English — German grammar mapped onto English grammar, topic by topic.
   Loaded before app.js; rendered by renderGrammar() in the ⑧ Grammar vs English tab.

   GRAMMAR_SECTIONS: [id, German title, English title]
   GRAMMAR topic fields:
     sec      section id
     de, en   topic name in German and English
     lvl      "same" | "similar" | "different": how close German is to English here
     deRule   the German rule (HTML)
     enRule   the English rule it maps onto (HTML)
     table    optional { caption, head, rows, speakCol } (same as a lesson table block)
     ex       example pairs [German, English, note?]
     trap     optional [wrong German, right German]: the typical mistake of an English speaker
     more     optional lesson id with a deeper lesson on this
*/

"use strict";

const GRAMMAR_SECTIONS = [
  ["nouns", "Nomen und Artikel", "Nouns and articles"],
  ["verbs", "Verben", "Verbs"],
  ["order", "Satzbau", "Word order"],
  ["more", "Adjektive und mehr", "Adjectives and more"]
];

const GRAMMAR = [
  /* ========================= NOUNS AND ARTICLES ========================= */
  { sec: "nouns", de: "Großschreibung", en: "Capital letters", lvl: "different",
    deRule: "<b>Every noun</b> starts with a capital letter, not just names: <i>der Hund, die Liebe, das Essen</i>. The polite <b>Sie</b> (you) is capitalized too, but <i>ich</i> (I) is not.",
    enRule: "Only names, the start of a sentence and the word <b>I</b> get a capital: <i>the dog, love, food</i>.",
    ex: [["Der Hund spielt mit dem Ball im Garten.", "The dog is playing with the ball in the garden.", "Three nouns, three capitals: a big help when reading, because you can spot the nouns at a glance."]],
    trap: ["Ich habe einen hund.", "Ich habe einen Hund."] },

  { sec: "nouns", de: "Genus", en: "Gender", lvl: "different",
    deRule: "Every noun is <b>masculine, feminine or neuter</b>, and the word for “the” changes with it: <b>der</b> Tisch, <b>die</b> Lampe, <b>das</b> Bett. Gender is often not logical (<i>das Mädchen</i>, the girl, is neuter), so learn every noun together with its article.",
    enRule: "Nouns have no grammatical gender: one word, <b>the</b>, for everything. <i>He</i> and <i>she</i> are only for people and animals; things are always <i>it</i>.",
    ex: [["Der Tisch ist neu. Er ist aus Holz.", "The table is new. It's made of wood.", "der Tisch is masculine, so “it” is <b>er</b> (he). In German a table is a “he”."]],
    more: "woerterbuch" },

  { sec: "nouns", de: "Plural", en: "Plural", lvl: "different",
    deRule: "Several plural endings: <b>-e</b> (Tage), <b>-er</b> (Kinder), <b>-n/-en</b> (Frauen), <b>-s</b> (Autos), or none (Zimmer), often with an umlaut (Mann → Männer). The plural article is always <b>die</b>.",
    enRule: "Almost always add <b>-s</b> (days, cars), with a few old exceptions that work like German ones: men, children, feet, mice.",
    ex: [["Ein Buch, zwei Bücher.", "One book, two books."],
         ["Das Kind spielt. Die Kinder spielen.", "The child is playing. The children are playing.", "English child → children kept the same old -er/-en plural as German Kind → Kinder."]] },

  { sec: "nouns", de: "Artikel ein, kein", en: "a / an, no", lvl: "similar",
    deRule: "<b>ein / eine</b> = a / an; <b>kein / keine</b> = no, not a, not any. No article before a job or nationality: <i>Ich bin Lehrerin</i>.",
    enRule: "<b>a / an</b>; <i>no</i> or <i>not a / not any</i>. Jobs take “a”: <i>I am a teacher</i>.",
    ex: [["Ich bin Lehrerin.", "I'm a teacher.", "No “a” before a job in German."],
         ["Ich habe keine Zeit.", "I don't have any time. / I have no time."]] },

  { sec: "nouns", de: "Die vier Fälle", en: "The four cases", lvl: "different",
    deRule: "Four cases show what each noun is doing, and the articles change to show it: <b>der</b> Mann (subject) → <b>den</b> Mann (object) → <b>dem</b> Mann (to the man) → <b>des</b> Mannes (of the man). Because the article carries the meaning, the word order can change.",
    enRule: "Word <b>order</b> shows the role: subject before the verb, object after it. Cases survive only in pronouns (<i>he / him / his</i>, <i>who / whom / whose</i>) and in <i>'s</i>.",
    table: { caption: "Each case and its English clue", head: ["Case", "Job", "English clue", "Example"], speakCol: 3,
      rows: [["Nominativ", "subject: who does it", "he, she, who", "der Mann"],
             ["Akkusativ", "direct object: who/what is affected", "him, her, whom", "den Mann"],
             ["Dativ", "indirect object: to/for whom", "to him, to her", "dem Mann"],
             ["Genitiv", "owner: whose", "his, her, 's, of", "des Mannes"]] },
    ex: [["Der Mann sieht den Hund.", "The man sees the dog."],
         ["Den Hund sieht der Mann.", "The man sees the dog.", "Same meaning! <b>der</b> = subject, <b>den</b> = object, whatever the order. In English, “the dog sees the man” would flip the meaning."]],
    more: "faelle" },

  { sec: "nouns", de: "Personalpronomen", en: "Personal pronouns", lvl: "similar",
    deRule: "Pronouns change by case just like English <i>I / me</i>, only with one more form (Dativ). Three words for “you”: <b>du</b> (one friend), <b>ihr</b> (several friends), <b>Sie</b> (polite, always capitalized).",
    enRule: "I / me, he / him, she / her, we / us, they / them. One <b>you</b> for everyone.",
    table: { caption: "English → German pronouns (tap to hear)", head: ["English", "Nominativ", "Akkusativ", "Dativ"], speakCol: "all",
      rows: [["I · me · to me", "ich", "mich", "mir"], ["you (friend)", "du", "dich", "dir"], ["he · him", "er", "ihn", "ihm"],
             ["she · her", "sie", "sie", "ihr"], ["it", "es", "es", "ihm"], ["we · us", "wir", "uns", "uns"],
             ["you (friends)", "ihr", "euch", "euch"], ["they · them", "sie", "sie", "ihnen"], ["you (polite)", "Sie", "Sie", "Ihnen"]] },
    ex: [["Ich sehe ihn, und er gibt mir das Buch.", "I see him, and he gives me the book."]] },

  { sec: "nouns", de: "Possessivartikel", en: "Possessives", lvl: "similar",
    deRule: "<b>mein, dein, sein, ihr, unser, euer, ihr, Ihr</b> = my, your, his, her, our, your, their, your (polite). They take the same endings as <i>ein</i>: <i>mein</i> Bruder, <i>meine</i> Schwester.",
    enRule: "<b>my, your, his, her, its, our, their</b>, which never change.",
    ex: [["Das ist mein Bruder und das ist meine Schwester.", "That's my brother and that's my sister.", "mein + feminine noun → meine, just as ein → eine."]] },

  /* ================================ VERBS ================================ */
  { sec: "verbs", de: "Konjugation", en: "Verb endings", lvl: "different",
    deRule: "The verb changes for almost every person: ich lern<b>e</b>, du lern<b>st</b>, er lern<b>t</b>, wir lern<b>en</b>, ihr lern<b>t</b>, sie lern<b>en</b>.",
    enRule: "Only one change: he / she / it adds <b>-s</b> (I learn, he learns).",
    table: { caption: "lernen ↔ to learn", head: ["Person", "German", "English"], speakCol: 1,
      rows: [["I", "ich lerne", "I learn"], ["you (friend)", "du lernst", "you learn"], ["he / she / it", "er lernt", "he learns"],
             ["we", "wir lernen", "we learn"], ["you (friends)", "ihr lernt", "you learn"], ["they / you (polite)", "sie lernen", "they learn"]] },
    ex: [["Du lernst schnell.", "You learn fast."]] },

  { sec: "verbs", de: "sein und haben", en: "to be and to have", lvl: "same",
    deRule: "Irregular in German, too: <b>ich bin, du bist, er ist, wir sind, ihr seid, sie sind</b>. <b>haben</b>: ich habe, du hast, er hat.",
    enRule: "<b>I am, you are, he is, we are, they are</b>. <b>to have</b>: I have, he has.",
    ex: [["Ich bin müde, aber du bist wach.", "I'm tired, but you're awake."],
         ["Er hat einen Hund.", "He has a dog."]] },

  { sec: "verbs", de: "Präsens", en: "Present tense", lvl: "different",
    deRule: "Only <b>one</b> present tense: <i>ich arbeite</i> = I work <b>and</b> I am working. Add <i>gerade</i> (right now) to stress that it's happening now.",
    enRule: "Two present tenses: simple (<i>I work</i>) and continuous (<i>I am working</i>).",
    ex: [["Ich arbeite gerade.", "I'm working right now."],
         ["Ich arbeite jeden Tag.", "I work every day."]],
    trap: ["Ich bin lernend.", "Ich lerne gerade."] },

  { sec: "verbs", de: "Perfekt", en: "Talking about the past", lvl: "different",
    deRule: "When speaking, Germans use the <b>Perfekt</b>: <i>haben</i> or <i>sein</i> + past participle at the end. It's fine even with <i>gestern</i> (yesterday). The simple past (Präteritum, <i>ich aß</i>) is mostly for writing, except <i>war</i>, <i>hatte</i> and the modal verbs.",
    enRule: "Simple past for a finished time: <i>I ate pizza yesterday</i>. The present perfect (<i>I have eaten</i>) can't be used with <i>yesterday</i>.",
    ex: [["Ich habe gestern Pizza gegessen.", "I ate pizza yesterday.", "Built like “I have eaten”, but used for any past event."],
         ["Wir sind nach Berlin gefahren.", "We went to Berlin.", "Verbs of movement or change use <b>sein</b> (to be), not haben. Old English did the same: “Christ is risen”."]],
    more: "zeiten" },

  { sec: "verbs", de: "Futur", en: "Future", lvl: "similar",
    deRule: "<b>werden</b> + infinitive at the end: <i>Es wird regnen</i>. But for plans Germans usually just use the <b>present + a time word</b>: <i>Ich komme morgen</i>.",
    enRule: "<b>will</b> + verb, <i>going to</i>, or the present continuous: <i>I'm coming tomorrow</i>.",
    ex: [["Ich komme morgen.", "I'm coming tomorrow."],
         ["Es wird regnen.", "It will rain."],
         ["Ich will morgen kommen.", "I want to come tomorrow.", "False friend: <b>ich will</b> comes from <i>wollen</i> and means “I want”. “I will” is <b>ich werde</b>."]],
    more: "zeiten" },

  { sec: "verbs", de: "Modalverben", en: "Modal verbs", lvl: "similar",
    deRule: "Like English modals, they take a bare infinitive (no <i>zu</i>), but the infinitive goes to the <b>end</b>. Watch the two traps: <b>muss nicht</b> and <b>will</b>.",
    enRule: "<i>can, must, may, should</i> + bare verb: <i>I can swim</i>.",
    table: { caption: "Modal verbs", head: ["German", "English"], speakCol: 0,
      rows: [["können", "can, be able to"], ["müssen", "must, have to"], ["nicht müssen", "don't have to (not “mustn't”!)"],
             ["dürfen", "may, be allowed to"], ["nicht dürfen", "mustn't, not be allowed to"], ["wollen", "want to (not “will”!)"],
             ["sollen", "should, be supposed to"], ["möchten", "would like to"]] },
    ex: [["Ich kann heute nicht kommen.", "I can't come today."],
         ["Du musst das nicht machen.", "You don't have to do that."],
         ["Hier darf man nicht parken.", "You mustn't park here."]] },

  { sec: "verbs", de: "Trennbare Verben", en: "Separable verbs ↔ phrasal verbs", lvl: "similar",
    deRule: "Many verbs have a prefix that breaks off and goes to the <b>end</b>: <i>aufstehen</i> → <i>Ich stehe um sieben <b>auf</b></i>.",
    enRule: "Phrasal verbs work the same way: <i>get up</i>, <i>turn off</i>, <i>call back</i>. English moves the little word to the end too: <i>turn the light off</i>.",
    ex: [["Ich stehe um sieben Uhr auf.", "I get up at seven o'clock."],
         ["Mach bitte das Licht aus.", "Please turn the light off.", "ausmachen ≈ turn off: in both languages the particle ends up after the object."],
         ["Ich rufe dich morgen an.", "I'll call you tomorrow."]],
    more: "satzbau" },

  { sec: "verbs", de: "Reflexive Verben", en: "Reflexive verbs", lvl: "different",
    deRule: "Many verbs need <b>sich</b> (oneself) where English has nothing: <i>sich freuen</i> (to be glad), <i>sich setzen</i> (to sit down), <i>sich erinnern</i> (to remember).",
    enRule: "<i>myself, yourself</i> only when the action really turns back on you: <i>I hurt myself</i>.",
    ex: [["Ich freue mich auf das Wochenende.", "I'm looking forward to the weekend."],
         ["Setz dich!", "Sit down!"],
         ["Ich erinnere mich nicht.", "I don't remember."]] },

  { sec: "verbs", de: "Passiv", en: "Passive", lvl: "similar",
    deRule: "<b>werden</b> + past participle at the end: <i>Das Haus wird gebaut</i>. (<i>Das Haus ist gebaut</i> means it is already finished.)",
    enRule: "<b>be</b> + past participle: <i>The house is being built</i>.",
    ex: [["Das Haus wird gebaut.", "The house is being built."],
         ["Das Auto wurde repariert.", "The car was repaired."],
         ["Hier wird Deutsch gesprochen.", "German is spoken here."]] },

  { sec: "verbs", de: "Konjunktiv II", en: "would, could, if I were", lvl: "similar",
    deRule: "<b>würde</b> + infinitive = would + verb. With <i>sein</i> and <i>haben</i> use <b>wäre</b> (would be, were) and <b>hätte</b> (would have, had). <b>könnte</b> = could.",
    enRule: "<b>would</b> + verb; <i>if I were / if I had</i>; <i>could</i>.",
    ex: [["Wenn ich Zeit hätte, würde ich kommen.", "If I had time, I would come."],
         ["Ich wäre gern reich.", "I'd like to be rich."],
         ["Könnten Sie mir helfen?", "Could you help me?", "The polite way to ask, as in English."]] },

  { sec: "verbs", de: "Imperativ", en: "Commands", lvl: "similar",
    deRule: "Verb first, with a form for each “you”: <i>Komm!</i> (du), <i>Kommt!</i> (ihr), <i>Kommen Sie!</i> (polite). <i>bitte</i> softens it.",
    enRule: "<i>Come!</i> for everyone; <i>please</i> softens it.",
    ex: [["Komm bitte her!", "Please come here!"],
         ["Warten Sie bitte einen Moment.", "Please wait a moment."]] },

  /* ============================== WORD ORDER ============================== */
  { sec: "order", de: "Verb an Position 2", en: "Verb in second place", lvl: "different",
    deRule: "In a main clause the verb is <b>always the second element</b>. If anything else comes first (a time, a place, an object), the subject moves behind the verb.",
    enRule: "Subject – verb – object, always. Putting a time word first changes nothing: <i>Today I learn German</i>.",
    ex: [["Ich lerne heute Deutsch.", "I'm learning German today."],
         ["Heute lerne ich Deutsch.", "Today I'm learning German.", "Heute takes first place, so the verb stays second and <i>ich</i> moves after it."]],
    trap: ["Heute ich lerne Deutsch.", "Heute lerne ich Deutsch."],
    more: "satzbau" },

  { sec: "order", de: "Satzklammer", en: "The sentence bracket", lvl: "different",
    deRule: "When the verb has two parts (modal + infinitive, haben + participle, a separable verb), part one is in position 2 and part two goes to the <b>very end</b>. Everything else goes in between.",
    enRule: "The two parts stay together: <i>I can swim</i>, <i>I have read</i>.",
    ex: [["Ich kann heute leider nicht ins Kino gehen.", "Unfortunately I can't go to the cinema today.", "kann … gehen: the rest of the sentence sits inside the bracket."],
         ["Ich habe das Buch gestern gelesen.", "I read the book yesterday."]],
    trap: ["Ich kann gehen heute.", "Ich kann heute gehen."],
    more: "satzbau" },

  { sec: "order", de: "Nebensätze", en: "Subordinate clauses", lvl: "different",
    deRule: "After <b>weil, dass, wenn, ob, als</b> and friends, the conjugated verb goes to the <b>end</b> of the clause, and a comma separates the clauses.",
    enRule: "Normal order after <i>because, that, if</i>: <i>because I am tired</i>.",
    ex: [["Ich bleibe zu Hause, weil ich müde bin.", "I'm staying at home because I am tired."],
         ["Ich weiß, dass du recht hast.", "I know (that) you're right."]],
    trap: ["Ich bleibe zu Hause, weil ich bin müde.", "Ich bleibe zu Hause, weil ich müde bin."],
    more: "satzbau" },

  { sec: "order", de: "Fragen und Verneinung", en: "Questions and “not”", lvl: "different",
    deRule: "No helper verb: just put the verb <b>first</b> to ask (<i>Sprichst du Deutsch?</i>), and add <b>nicht</b> to say no (<i>Ich spreche nicht</i>). Before a noun use <b>kein</b>.",
    enRule: "Needs the helper <b>do</b>: <i>Do you speak German? I don't speak German.</i>",
    ex: [["Sprichst du Deutsch?", "Do you speak German?"],
         ["Wo wohnst du?", "Where do you live?"],
         ["Ich trinke keinen Kaffee.", "I don't drink coffee.", "kein = not a, no: used with nouns."]],
    trap: ["Tust du sprechen Deutsch?", "Sprichst du Deutsch?"] },

  { sec: "order", de: "Relativsätze", en: "Relative clauses", lvl: "similar",
    deRule: "<b>der / die / das</b> (matching the noun) = who, which, that. The verb goes to the end, there is always a comma, and the relative pronoun can <b>never</b> be left out.",
    enRule: "<i>who, which, that</i>, often left out: <i>the book I read</i>.",
    ex: [["Der Mann, der dort steht, ist mein Vater.", "The man who is standing there is my father."],
         ["Das ist das Buch, das ich gelesen habe.", "That's the book (that) I read."]],
    trap: ["Das ist das Buch ich gelesen habe.", "Das ist das Buch, das ich gelesen habe."] },

  { sec: "order", de: "Infinitiv mit zu", en: "to + verb", lvl: "same",
    deRule: "<b>zu</b> + infinitive (at the end) = to + verb; <b>um … zu</b> = in order to. Just as in English, modal verbs never take <i>zu</i>: <i>Ich kann schwimmen</i>.",
    enRule: "<b>to</b> + verb; <i>in order to</i>. No <i>to</i> after modals: <i>I can swim</i>.",
    ex: [["Ich versuche, jeden Tag Deutsch zu lernen.", "I try to learn German every day."],
         ["Ich lerne Deutsch, um in Berlin zu arbeiten.", "I'm learning German in order to work in Berlin."]] },

  /* ========================== ADJECTIVES AND MORE ========================== */
  { sec: "more", de: "Adjektivendungen", en: "Adjective endings", lvl: "different",
    deRule: "Before a noun, an adjective takes an <b>ending</b> that depends on gender, case and article: <i>der gut<b>e</b> Wein</i>, <i>ein gut<b>er</b> Wein</i>. After the noun (with <i>sein</i>) there is no ending: <i>Der Wein ist gut</i>.",
    enRule: "Adjectives never change: <i>good wine, the good wine, a good wine</i>.",
    ex: [["Das ist ein guter Wein.", "That's a good wine."],
         ["Der Wein ist gut.", "The wine is good.", "No ending after <i>sein</i>, just like English."]] },

  { sec: "more", de: "Steigerung", en: "Comparing", lvl: "similar",
    deRule: "Always <b>-er</b> and <b>am -sten</b>, even for long words: <i>interessant → interessanter</i>. Short words often add an umlaut (<i>alt → älter</i>). “Than” = <b>als</b>; “as … as” = <b>so … wie</b>. And just like English: <i>gut, besser, am besten</i> = good, better, best.",
    enRule: "<i>-er / -est</i> for short words, <i>more / most</i> for long ones: <i>more interesting</i>.",
    ex: [["Berlin ist größer als München.", "Berlin is bigger than Munich."],
         ["Dieses Buch ist interessanter.", "This book is more interesting."],
         ["Er ist so alt wie ich.", "He's as old as me."]],
    trap: ["Das ist mehr interessant.", "Das ist interessanter."] },

  { sec: "more", de: "Präpositionen und Fälle", en: "Prepositions", lvl: "different",
    deRule: "Each preposition decides the case: <b>mit, nach, bei, von, zu, aus</b> + Dativ; <b>für, ohne, durch, gegen, um</b> + Akkusativ; <b>in, an, auf</b> and a few others take Akkusativ for movement (where to?) and Dativ for location (where?).",
    enRule: "Prepositions never change the noun: <i>with the man, for the man</i>. English sometimes shows movement with a different word: <i>into</i> vs <i>in</i>.",
    ex: [["Ich gehe in die Stadt.", "I'm going into town.", "Movement → Akkusativ (<b>die</b> Stadt)."],
         ["Ich bin in der Stadt.", "I'm in town.", "Location → Dativ (<b>der</b> Stadt)."],
         ["Ich fahre mit dem Bus.", "I'm going by bus.", "mit always takes the Dativ."]],
    more: "faelle" },

  { sec: "more", de: "es gibt", en: "there is / there are", lvl: "different",
    deRule: "<b>es gibt</b> + Akkusativ (literally “it gives”) for both singular and plural.",
    enRule: "<b>there is</b> (one) / <b>there are</b> (several).",
    ex: [["Es gibt hier ein gutes Restaurant.", "There's a good restaurant here."],
         ["Gibt es noch Tickets?", "Are there any tickets left?"]] },

  { sec: "more", de: "Zahlen und Uhrzeit", en: "Numbers and time", lvl: "different",
    deRule: "From 21 the ones come <b>first</b>: <i>einundzwanzig</i> = one-and-twenty. <i>halb drei</i> means half-way <b>to</b> three, so 2:30.",
    enRule: "Tens first: <i>twenty-one</i> (the old “four-and-twenty blackbirds” is the German order). <i>Half past two</i> = 2:30.",
    ex: [["Ich bin einunddreißig.", "I'm thirty-one."],
         ["Es ist halb acht.", "It's half past seven.", "halb acht = half-way to eight = 7:30."]] }
];
