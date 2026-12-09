/* Wörterbuch — core everyday German words with example sentences.
   Loaded before app.js; rendered by renderDictionary() in the ⑤ Dictionary tab.

   Entry fields:
     t   type: "noun" | "verb" | "adj" | "adv" | "func" (little words) | "phrase"
     de  the word (nouns without article)
     g   nouns: "der" | "die" | "das"
     pl  nouns: plural without article (null = no plural in everyday use)
     plOnly  nouns that only exist in the plural
     f   verbs: [er/sie/es present, Präteritum, Perfekt]
         adj/adv: [comparative, superlative] (only where it's useful)
     en  English meaning
     ex  example sentences: [German, English, note?]  (note may contain HTML)
*/

"use strict";

const DICTIONARY = [
  /* ============================ PHRASES ============================ */
  { t: "phrase", de: "Hallo", en: "hello, hi", ex: [
    ["Hallo, wie geht's?", "Hi, how are you?"] ] },
  { t: "phrase", de: "Guten Morgen", en: "good morning", ex: [
    ["Guten Morgen! Hast du gut geschlafen?", "Good morning! Did you sleep well?"] ] },
  { t: "phrase", de: "Guten Tag", en: "hello, good day (polite)", ex: [
    ["Guten Tag, Frau Müller!", "Hello, Mrs Müller!"] ] },
  { t: "phrase", de: "Guten Abend", en: "good evening", ex: [
    ["Guten Abend, schön, Sie zu sehen.", "Good evening, nice to see you."] ] },
  { t: "phrase", de: "Gute Nacht", en: "good night", ex: [
    ["Gute Nacht und schlaf gut!", "Good night, sleep well!"] ] },
  { t: "phrase", de: "Tschüss", en: "bye", ex: [
    ["Tschüss, bis morgen!", "Bye, see you tomorrow!"] ] },
  { t: "phrase", de: "Auf Wiedersehen", en: "goodbye (polite)", ex: [
    ["Auf Wiedersehen und vielen Dank!", "Goodbye and thank you very much!"] ] },
  { t: "phrase", de: "Danke", en: "thank you, thanks", ex: [
    ["Danke schön!", "Thank you very much!"],
    ["Nein, danke.", "No, thank you."] ] },
  { t: "phrase", de: "Bitte", en: "please; you're welcome; pardon?", ex: [
    ["Einen Kaffee, bitte.", "A coffee, please."],
    ["Wie bitte?", "Pardon? / Sorry, what did you say?"] ] },
  { t: "phrase", de: "Entschuldigung", en: "excuse me; sorry", ex: [
    ["Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the station?"] ] },
  { t: "phrase", de: "Wie geht's?", en: "how are you?", ex: [
    ["Wie geht es dir?", "How are you? (informal)"],
    ["Wie geht es Ihnen?", "How are you? (polite)"] ] },
  { t: "phrase", de: "Es tut mir leid", en: "I'm sorry", ex: [
    ["Es tut mir leid, ich bin zu spät.", "I'm sorry, I'm late."] ] },
  { t: "phrase", de: "Alles klar", en: "all right, got it", ex: [
    ["Alles klar, bis später!", "All right, see you later!"] ] },
  { t: "phrase", de: "Keine Ahnung", en: "no idea", ex: [
    ["Ich habe keine Ahnung.", "I have no idea."] ] },
  { t: "phrase", de: "Prost", en: "cheers!", ex: [
    ["Prost! Auf dich!", "Cheers! To you!"] ] },

  /* ========================== LITTLE WORDS ========================== */
  { t: "func", de: "der, die, das", en: "the", ex: [
    ["Der Tisch, die Lampe, das Bett.", "The table, the lamp, the bed.", "Every noun has its own article. Learn them together: der Tisch, not just Tisch."] ] },
  { t: "func", de: "ein, eine", en: "a, an", ex: [
    ["Ich habe einen Bruder und eine Schwester.", "I have a brother and a sister.", "ein becomes <b>einen</b> for a masculine object (Akkusativ)."] ] },
  { t: "func", de: "kein", en: "no, not a, not any", ex: [
    ["Ich habe kein Auto.", "I don't have a car."],
    ["Das ist keine gute Idee.", "That's not a good idea."] ] },
  { t: "func", de: "ich", en: "I", ex: [
    ["Ich heiße Anna.", "My name is Anna."],
    ["Ich komme aus Italien.", "I come from Italy."] ] },
  { t: "func", de: "du", en: "you (one person, informal)", ex: [
    ["Du bist mein bester Freund.", "You are my best friend."],
    ["Hast du Zeit?", "Do you have time?"] ] },
  { t: "func", de: "er", en: "he; it (for der-words)", ex: [
    ["Er arbeitet in Berlin.", "He works in Berlin."],
    ["Wo ist der Schlüssel? Er liegt auf dem Tisch.", "Where is the key? It's on the table.", "der Schlüssel is masculine, so “it” is <b>er</b>."] ] },
  { t: "func", de: "sie", en: "she; it (for die-words); they", ex: [
    ["Sie ist meine Schwester.", "She is my sister."],
    ["Sie wohnen in Wien.", "They live in Vienna.", "The verb tells you which: <b>ist</b> = she, <b>wohnen</b> = they."] ] },
  { t: "func", de: "es", en: "it", ex: [
    ["Es regnet.", "It's raining."],
    ["Es gibt hier ein gutes Café.", "There's a good café here.", "<b>es gibt</b> = there is / there are."] ] },
  { t: "func", de: "wir", en: "we", ex: [
    ["Wir lernen zusammen Deutsch.", "We're learning German together."] ] },
  { t: "func", de: "ihr", en: "you (several people, informal)", ex: [
    ["Kommt ihr heute Abend?", "Are you (all) coming tonight?"] ] },
  { t: "func", de: "Sie", en: "you (polite, one or more people)", ex: [
    ["Sprechen Sie Englisch?", "Do you speak English?"],
    ["Können Sie mir helfen?", "Can you help me?"] ] },
  { t: "func", de: "man", en: "one, you, people in general", ex: [
    ["Hier darf man nicht rauchen.", "You're not allowed to smoke here."],
    ["Wie sagt man das auf Deutsch?", "How do you say that in German?"] ] },
  { t: "func", de: "mein", en: "my", ex: [
    ["Das ist mein Bruder.", "That's my brother."],
    ["Meine Mutter kommt aus Hamburg.", "My mother is from Hamburg."] ] },
  { t: "func", de: "dein", en: "your (informal)", ex: [
    ["Ist das dein Handy?", "Is that your phone?"] ] },
  { t: "func", de: "und", en: "and", ex: [
    ["Peter und Maria sind verheiratet.", "Peter and Maria are married."] ] },
  { t: "func", de: "oder", en: "or", ex: [
    ["Möchtest du Tee oder Kaffee?", "Would you like tea or coffee?"] ] },
  { t: "func", de: "aber", en: "but", ex: [
    ["Das Hotel ist klein, aber schön.", "The hotel is small but nice."] ] },
  { t: "func", de: "denn", en: "because, for (verb stays 2nd)", ex: [
    ["Ich bleibe zu Hause, denn ich bin krank.", "I'm staying at home, because I'm ill.", "After <b>denn</b> the verb stays in position 2. After <b>weil</b> it goes to the end."] ] },
  { t: "func", de: "weil", en: "because (verb to the end)", ex: [
    ["Ich lerne Deutsch, weil ich in Berlin arbeite.", "I'm learning German because I work in Berlin."] ] },
  { t: "func", de: "dass", en: "that (verb to the end)", ex: [
    ["Ich glaube, dass er recht hat.", "I think that he's right."] ] },
  { t: "func", de: "wenn", en: "if; when, whenever", ex: [
    ["Wenn es regnet, bleibe ich zu Hause.", "If it rains, I stay at home."] ] },
  { t: "func", de: "ob", en: "whether, if", ex: [
    ["Weißt du, ob der Laden heute offen ist?", "Do you know if the shop is open today?"] ] },
  { t: "func", de: "nicht", en: "not", ex: [
    ["Ich verstehe das nicht.", "I don't understand that."],
    ["Das ist nicht schlecht.", "That's not bad."] ] },
  { t: "func", de: "ja", en: "yes", ex: [
    ["Ja, gerne!", "Yes, I'd love to!"] ] },
  { t: "func", de: "nein", en: "no", ex: [
    ["Nein, das stimmt nicht.", "No, that's not right."] ] },
  { t: "func", de: "doch", en: "yes (contradicting a “no”); but, after all", ex: [
    ["Kommst du nicht mit? Doch, ich komme mit!", "Aren't you coming? Yes, I am!", "<b>doch</b> is the “yes” you use to answer a negative question."] ] },
  { t: "func", de: "in", en: "in, into", ex: [
    ["Ich wohne in München.", "I live in Munich."],
    ["Wir gehen ins Kino.", "We're going to the cinema.", "<b>ins</b> = in das (Akkusativ, because you are moving into it)."] ] },
  { t: "func", de: "mit", en: "with; by (transport)", ex: [
    ["Ich fahre mit dem Bus.", "I'm going by bus."],
    ["Kommst du mit mir?", "Are you coming with me?", "<b>mit</b> is always followed by the Dativ."] ] },
  { t: "func", de: "auf", en: "on, onto", ex: [
    ["Das Buch liegt auf dem Tisch.", "The book is on the table."] ] },
  { t: "func", de: "für", en: "for", ex: [
    ["Das Geschenk ist für dich.", "The present is for you."] ] },
  { t: "func", de: "von", en: "from; of; by", ex: [
    ["Das ist ein Brief von meiner Oma.", "That's a letter from my grandma."] ] },
  { t: "func", de: "zu", en: "to; too", ex: [
    ["Ich gehe zum Arzt.", "I'm going to the doctor.", "<b>zum</b> = zu dem."],
    ["Das ist zu teuer.", "That's too expensive."] ] },
  { t: "func", de: "an", en: "at, on (a surface like a wall), to", ex: [
    ["Das Bild hängt an der Wand.", "The picture is hanging on the wall."],
    ["Wir fahren an den See.", "We're driving to the lake."] ] },
  { t: "func", de: "nach", en: "to (cities, countries); after", ex: [
    ["Morgen fahre ich nach Berlin.", "Tomorrow I'm going to Berlin."],
    ["Nach dem Essen trinken wir Kaffee.", "After the meal we have coffee."] ] },
  { t: "func", de: "aus", en: "from, out of", ex: [
    ["Ich komme aus Spanien.", "I'm from Spain."],
    ["Er nimmt das Handy aus der Tasche.", "He takes the phone out of his bag."] ] },
  { t: "func", de: "bei", en: "at (someone's place), near, with", ex: [
    ["Ich wohne bei meinen Eltern.", "I live with my parents."],
    ["Potsdam liegt bei Berlin.", "Potsdam is near Berlin."] ] },
  { t: "func", de: "ohne", en: "without", ex: [
    ["Ich trinke Kaffee ohne Zucker.", "I drink coffee without sugar."] ] },
  { t: "func", de: "um", en: "at (clock time); around", ex: [
    ["Der Film beginnt um acht Uhr.", "The film starts at eight o'clock."] ] },
  { t: "func", de: "was", en: "what", ex: [
    ["Was machst du heute?", "What are you doing today?"],
    ["Was ist das?", "What's that?"] ] },
  { t: "func", de: "wer", en: "who", ex: [
    ["Wer ist das?", "Who's that?"] ] },
  { t: "func", de: "wie", en: "how; like, as", ex: [
    ["Wie heißt du?", "What's your name?", "Literally: how are you called?"],
    ["Wie alt bist du?", "How old are you?"] ] },
  { t: "func", de: "wo", en: "where", ex: [
    ["Wo wohnst du?", "Where do you live?"] ] },
  { t: "func", de: "woher", en: "where from", ex: [
    ["Woher kommst du?", "Where are you from?"] ] },
  { t: "func", de: "wohin", en: "where to", ex: [
    ["Wohin fährst du im Sommer?", "Where are you going in the summer?"] ] },
  { t: "func", de: "wann", en: "when", ex: [
    ["Wann beginnt der Kurs?", "When does the course start?"] ] },
  { t: "func", de: "warum", en: "why", ex: [
    ["Warum lernst du Deutsch?", "Why are you learning German?"] ] },
  { t: "func", de: "etwas", en: "something; a little", ex: [
    ["Möchtest du etwas trinken?", "Would you like something to drink?"],
    ["Ich spreche etwas Deutsch.", "I speak a little German."] ] },
  { t: "func", de: "nichts", en: "nothing", ex: [
    ["Ich habe nichts gesehen.", "I didn't see anything."] ] },
  { t: "func", de: "alle", en: "all, everyone", ex: [
    ["Alle Kinder spielen draußen.", "All the children are playing outside."] ] },

  /* ============================ ADVERBS ============================ */
  { t: "adv", de: "hier", en: "here", ex: [
    ["Ich wohne seit zwei Jahren hier.", "I've lived here for two years.", "With <b>seit</b> (since/for) German uses the present tense."] ] },
  { t: "adv", de: "dort", en: "there", ex: [
    ["Dort drüben ist die Haltestelle.", "The stop is over there."] ] },
  { t: "adv", de: "jetzt", en: "now", ex: [
    ["Ich habe jetzt keine Zeit.", "I don't have time now."] ] },
  { t: "adv", de: "heute", en: "today", ex: [
    ["Heute ist Montag.", "Today is Monday."],
    ["Was machst du heute Abend?", "What are you doing tonight?"] ] },
  { t: "adv", de: "morgen", en: "tomorrow", ex: [
    ["Bis morgen!", "See you tomorrow!"],
    ["Morgen habe ich frei.", "I'm off tomorrow."] ] },
  { t: "adv", de: "gestern", en: "yesterday", ex: [
    ["Gestern war ich im Kino.", "Yesterday I was at the cinema."] ] },
  { t: "adv", de: "immer", en: "always", ex: [
    ["Er kommt immer zu spät.", "He's always late."] ] },
  { t: "adv", de: "nie", en: "never", ex: [
    ["Ich trinke nie Alkohol.", "I never drink alcohol."] ] },
  { t: "adv", de: "oft", en: "often", ex: [
    ["Wir gehen oft spazieren.", "We often go for walks."] ] },
  { t: "adv", de: "manchmal", en: "sometimes", ex: [
    ["Manchmal koche ich am Abend.", "Sometimes I cook in the evening."] ] },
  { t: "adv", de: "schon", en: "already", ex: [
    ["Bist du schon fertig?", "Are you finished already?"],
    ["Ich war schon zweimal in Wien.", "I've been to Vienna twice already."] ] },
  { t: "adv", de: "noch", en: "still; another, more", ex: [
    ["Ich bin noch müde.", "I'm still tired."],
    ["Noch ein Bier, bitte!", "Another beer, please!"] ] },
  { t: "adv", de: "auch", en: "also, too", ex: [
    ["Ich komme auch.", "I'm coming too."] ] },
  { t: "adv", de: "nur", en: "only, just", ex: [
    ["Ich habe nur fünf Euro.", "I only have five euros."] ] },
  { t: "adv", de: "sehr", en: "very", ex: [
    ["Das Essen ist sehr gut.", "The food is very good."],
    ["Danke sehr!", "Thanks a lot!"] ] },
  { t: "adv", de: "gern", en: "gladly; to like doing", f: ["lieber", "am liebsten"], ex: [
    ["Ich spiele gern Fußball.", "I like playing football.", "verb + <b>gern</b> = to like doing something."],
    ["Ich trinke lieber Tee.", "I prefer tea.", "<b>lieber</b> = rather, I'd prefer."] ] },
  { t: "adv", de: "vielleicht", en: "maybe, perhaps", ex: [
    ["Vielleicht regnet es morgen.", "Maybe it'll rain tomorrow."] ] },
  { t: "adv", de: "bald", en: "soon", ex: [
    ["Bis bald!", "See you soon!"] ] },
  { t: "adv", de: "wieder", en: "again", ex: [
    ["Ich komme bald wieder.", "I'll be back soon."] ] },
  { t: "adv", de: "zusammen", en: "together", ex: [
    ["Wir wohnen zusammen.", "We live together."],
    ["Zusammen oder getrennt?", "Together or separately?", "What the waiter asks when you pay as a group."] ] },
  { t: "adv", de: "leider", en: "unfortunately", ex: [
    ["Leider kann ich nicht kommen.", "Unfortunately I can't come."] ] },
  { t: "adv", de: "dann", en: "then", ex: [
    ["Zuerst arbeite ich, dann gehe ich ins Kino.", "First I work, then I go to the cinema."] ] },
  { t: "adv", de: "natürlich", en: "of course; natural", ex: [
    ["Natürlich helfe ich dir!", "Of course I'll help you!"] ] },
  { t: "adv", de: "genau", en: "exactly", ex: [
    ["Genau!", "Exactly!"],
    ["Weißt du das genau?", "Do you know that for sure?"] ] },
  { t: "adv", de: "gleich", en: "right away; the same", ex: [
    ["Ich komme gleich!", "I'll be right there!"] ] },

  /* =========================== ADJECTIVES =========================== */
  { t: "adj", de: "gut", en: "good; well", f: ["besser", "am besten"], ex: [
    ["Das Wetter ist heute gut.", "The weather is good today."],
    ["Du sprichst sehr gut Deutsch!", "You speak German very well!"] ] },
  { t: "adj", de: "schlecht", en: "bad", f: ["schlechter", "am schlechtesten"], ex: [
    ["Mir ist schlecht.", "I feel sick.", "Literally: “to me is bad”."],
    ["Das ist keine schlechte Idee.", "That's not a bad idea."] ] },
  { t: "adj", de: "viel", en: "much, a lot", f: ["mehr", "am meisten"], ex: [
    ["Er arbeitet viel.", "He works a lot."],
    ["Vielen Dank!", "Thank you very much!"] ] },
  { t: "adj", de: "wenig", en: "little, not much", f: ["weniger", "am wenigsten"], ex: [
    ["Ich habe wenig Zeit.", "I have little time."] ] },
  { t: "adj", de: "ganz", en: "whole; quite, really", ex: [
    ["Das ist ganz einfach.", "That's really simple."],
    ["Ich habe den ganzen Tag gearbeitet.", "I worked all day."] ] },
  { t: "adj", de: "groß", en: "big; tall", f: ["größer", "am größten"], ex: [
    ["Berlin ist sehr groß.", "Berlin is very big."],
    ["Mein Bruder ist größer als ich.", "My brother is taller than me."] ] },
  { t: "adj", de: "klein", en: "small, little", f: ["kleiner", "am kleinsten"], ex: [
    ["Wir haben eine kleine Wohnung.", "We have a small flat."] ] },
  { t: "adj", de: "neu", en: "new", f: ["neuer", "am neuesten"], ex: [
    ["Ich habe ein neues Handy.", "I have a new phone."] ] },
  { t: "adj", de: "alt", en: "old", f: ["älter", "am ältesten"], ex: [
    ["Das Haus ist sehr alt.", "The house is very old."],
    ["Meine Schwester ist älter als ich.", "My sister is older than me."] ] },
  { t: "adj", de: "jung", en: "young", f: ["jünger", "am jüngsten"], ex: [
    ["Er ist noch sehr jung.", "He's still very young."] ] },
  { t: "adj", de: "lang", en: "long", f: ["länger", "am längsten"], ex: [
    ["Der Film ist zu lang.", "The film is too long."] ] },
  { t: "adj", de: "kurz", en: "short", f: ["kürzer", "am kürzesten"], ex: [
    ["Ich habe nur eine kurze Frage.", "I just have a quick question."] ] },
  { t: "adj", de: "schön", en: "beautiful, nice", f: ["schöner", "am schönsten"], ex: [
    ["Was für ein schöner Tag!", "What a beautiful day!"],
    ["Schönes Wochenende!", "Have a nice weekend!"] ] },
  { t: "adj", de: "warm", en: "warm", f: ["wärmer", "am wärmsten"], ex: [
    ["Heute ist es warm.", "It's warm today."] ] },
  { t: "adj", de: "kalt", en: "cold", f: ["kälter", "am kältesten"], ex: [
    ["Mir ist kalt.", "I'm cold.", "Not “Ich bin kalt”. That would mean you're a cold person!"] ] },
  { t: "adj", de: "heiß", en: "hot", f: ["heißer", "am heißesten"], ex: [
    ["Vorsicht, der Tee ist heiß!", "Careful, the tea is hot!"] ] },
  { t: "adj", de: "schnell", en: "fast, quick", f: ["schneller", "am schnellsten"], ex: [
    ["Der Zug ist sehr schnell.", "The train is very fast."],
    ["Kannst du bitte nicht so schnell sprechen?", "Could you please not speak so fast?"] ] },
  { t: "adj", de: "langsam", en: "slow", f: ["langsamer", "am langsamsten"], ex: [
    ["Bitte sprechen Sie langsam.", "Please speak slowly."] ] },
  { t: "adj", de: "richtig", en: "right, correct", ex: [
    ["Das ist richtig.", "That's correct."] ] },
  { t: "adj", de: "falsch", en: "wrong", ex: [
    ["Die Antwort ist leider falsch.", "Unfortunately the answer is wrong."] ] },
  { t: "adj", de: "wichtig", en: "important", f: ["wichtiger", "am wichtigsten"], ex: [
    ["Das ist sehr wichtig.", "That's very important."] ] },
  { t: "adj", de: "einfach", en: "easy, simple; just", f: ["einfacher", "am einfachsten"], ex: [
    ["Die Übung ist einfach.", "The exercise is easy."],
    ["Mach es einfach!", "Just do it!"] ] },
  { t: "adj", de: "schwer", en: "difficult; heavy", f: ["schwerer", "am schwersten"], ex: [
    ["Deutsch ist nicht so schwer.", "German isn't that hard."],
    ["Der Koffer ist sehr schwer.", "The suitcase is very heavy."] ] },
  { t: "adj", de: "leicht", en: "easy; light", f: ["leichter", "am leichtesten"], ex: [
    ["Die Tasche ist leicht.", "The bag is light."] ] },
  { t: "adj", de: "müde", en: "tired", ex: [
    ["Ich bin so müde.", "I'm so tired."] ] },
  { t: "adj", de: "krank", en: "ill, sick", f: ["kränker", "am kränksten"], ex: [
    ["Ich bin krank und bleibe im Bett.", "I'm ill and staying in bed."] ] },
  { t: "adj", de: "glücklich", en: "happy", ex: [
    ["Wir sind sehr glücklich.", "We're very happy."] ] },
  { t: "adj", de: "teuer", en: "expensive", f: ["teurer", "am teuersten"], ex: [
    ["Das ist mir zu teuer.", "That's too expensive for me."] ] },
  { t: "adj", de: "billig", en: "cheap", f: ["billiger", "am billigsten"], ex: [
    ["Das Essen hier ist gut und billig.", "The food here is good and cheap."] ] },
  { t: "adj", de: "früh", en: "early", f: ["früher", "am frühesten"], ex: [
    ["Ich stehe früh auf.", "I get up early."],
    ["Früher habe ich in Rom gewohnt.", "I used to live in Rome.", "<b>früher</b> = earlier, in the past."] ] },
  { t: "adj", de: "spät", en: "late", f: ["später", "am spätesten"], ex: [
    ["Wie spät ist es?", "What time is it?", "Literally: how late is it?"],
    ["Bis später!", "See you later!"] ] },
  { t: "adj", de: "fertig", en: "finished, ready", ex: [
    ["Das Essen ist fertig!", "Dinner's ready!"] ] },
  { t: "adj", de: "laut", en: "loud, noisy", f: ["lauter", "am lautesten"], ex: [
    ["Die Musik ist zu laut.", "The music is too loud."] ] },
  { t: "adj", de: "voll", en: "full", ex: [
    ["Der Zug ist heute sehr voll.", "The train is very full today."] ] },
  { t: "adj", de: "frei", en: "free; vacant", ex: [
    ["Ist der Platz noch frei?", "Is this seat free?"] ] },
  { t: "adj", de: "nett", en: "nice, kind", f: ["netter", "am nettesten"], ex: [
    ["Deine Eltern sind sehr nett.", "Your parents are very nice."] ] },
  { t: "adj", de: "lecker", en: "tasty, delicious", ex: [
    ["Der Kuchen ist lecker!", "The cake is delicious!"] ] },

  /* ============================== NOUNS ============================== */
  { t: "noun", g: "der", de: "Mann", pl: "Männer", en: "man; husband", ex: [
    ["Der Mann dort ist mein Lehrer.", "The man over there is my teacher."],
    ["Das ist mein Mann.", "That's my husband."] ] },
  { t: "noun", g: "die", de: "Frau", pl: "Frauen", en: "woman; wife; Mrs", ex: [
    ["Die Frau spricht drei Sprachen.", "The woman speaks three languages."],
    ["Guten Tag, Frau Schmidt!", "Hello, Mrs Schmidt!"] ] },
  { t: "noun", g: "das", de: "Kind", pl: "Kinder", en: "child", ex: [
    ["Wir haben zwei Kinder.", "We have two children."] ] },
  { t: "noun", g: "die", de: "Familie", pl: "Familien", en: "family", ex: [
    ["Meine Familie wohnt in Köln.", "My family lives in Cologne."] ] },
  { t: "noun", g: "die", de: "Mutter", pl: "Mütter", en: "mother", ex: [
    ["Meine Mutter ist Ärztin.", "My mother is a doctor."] ] },
  { t: "noun", g: "der", de: "Vater", pl: "Väter", en: "father", ex: [
    ["Mein Vater kocht sehr gut.", "My father cooks very well."] ] },
  { t: "noun", g: "der", de: "Freund", pl: "Freunde", en: "friend; boyfriend", ex: [
    ["Er ist ein guter Freund.", "He's a good friend."],
    ["Das ist mein Freund Tom.", "This is my (boy)friend Tom."] ] },
  { t: "noun", g: "die", de: "Freundin", pl: "Freundinnen", en: "(female) friend; girlfriend", ex: [
    ["Meine Freundin wohnt in Wien.", "My girlfriend (or friend) lives in Vienna."] ] },
  { t: "noun", g: "der", de: "Mensch", pl: "Menschen", en: "person, human being", ex: [
    ["Er ist ein netter Mensch.", "He's a nice person."] ] },
  { t: "noun", g: "die", de: "Leute", plOnly: true, en: "people", ex: [
    ["Hier sind viele Leute.", "There are lots of people here."] ] },
  { t: "noun", g: "das", de: "Haus", pl: "Häuser", en: "house", ex: [
    ["Unser Haus hat einen Garten.", "Our house has a garden."],
    ["Ich bin zu Hause.", "I'm at home."],
    ["Ich gehe nach Hause.", "I'm going home.", "<b>zu Hause</b> = at home · <b>nach Hause</b> = (to) home."] ] },
  { t: "noun", g: "die", de: "Wohnung", pl: "Wohnungen", en: "flat, apartment", ex: [
    ["Die Wohnung hat drei Zimmer.", "The flat has three rooms."] ] },
  { t: "noun", g: "das", de: "Zimmer", pl: "Zimmer", en: "room", ex: [
    ["Mein Zimmer ist klein, aber hell.", "My room is small but bright."] ] },
  { t: "noun", g: "die", de: "Stadt", pl: "Städte", en: "town, city", ex: [
    ["Hamburg ist eine schöne Stadt.", "Hamburg is a beautiful city."],
    ["Ich gehe in die Stadt.", "I'm going into town."] ] },
  { t: "noun", g: "das", de: "Land", pl: "Länder", en: "country; countryside", ex: [
    ["Deutschland ist ein großes Land.", "Germany is a big country."],
    ["Meine Eltern wohnen auf dem Land.", "My parents live in the countryside."] ] },
  { t: "noun", g: "die", de: "Straße", pl: "Straßen", en: "street, road", ex: [
    ["In welcher Straße wohnst du?", "Which street do you live on?"] ] },
  { t: "noun", g: "die", de: "Arbeit", pl: "Arbeiten", en: "work; job", ex: [
    ["Ich gehe zur Arbeit.", "I'm going to work."],
    ["Die Arbeit macht mir Spaß.", "I enjoy my work."] ] },
  { t: "noun", g: "die", de: "Schule", pl: "Schulen", en: "school", ex: [
    ["Die Kinder sind in der Schule.", "The children are at school."] ] },
  { t: "noun", g: "das", de: "Geld", pl: null, en: "money", ex: [
    ["Ich habe kein Geld dabei.", "I don't have any money on me."] ] },
  { t: "noun", g: "die", de: "Zeit", pl: "Zeiten", en: "time", ex: [
    ["Hast du heute Zeit?", "Are you free today?", "Literally: do you have time today?"],
    ["Ich habe keine Zeit.", "I have no time."] ] },
  { t: "noun", g: "der", de: "Tag", pl: "Tage", en: "day", ex: [
    ["Ich arbeite acht Stunden am Tag.", "I work eight hours a day."],
    ["Schönen Tag noch!", "Have a nice day!"] ] },
  { t: "noun", g: "die", de: "Woche", pl: "Wochen", en: "week", ex: [
    ["Nächste Woche habe ich Urlaub.", "Next week I'm on holiday."] ] },
  { t: "noun", g: "der", de: "Monat", pl: "Monate", en: "month", ex: [
    ["Ich lerne seit drei Monaten Deutsch.", "I've been learning German for three months."] ] },
  { t: "noun", g: "das", de: "Jahr", pl: "Jahre", en: "year", ex: [
    ["Ich bin dreißig Jahre alt.", "I'm thirty years old."],
    ["Frohes neues Jahr!", "Happy New Year!"] ] },
  { t: "noun", g: "die", de: "Stunde", pl: "Stunden", en: "hour; lesson", ex: [
    ["Der Film dauert zwei Stunden.", "The film lasts two hours."] ] },
  { t: "noun", g: "die", de: "Minute", pl: "Minuten", en: "minute", ex: [
    ["Der Bus kommt in fünf Minuten.", "The bus comes in five minutes."] ] },
  { t: "noun", g: "die", de: "Uhr", pl: "Uhren", en: "clock, watch; o'clock", ex: [
    ["Es ist drei Uhr.", "It's three o'clock."],
    ["Wie viel Uhr ist es?", "What time is it?"] ] },
  { t: "noun", g: "der", de: "Morgen", pl: "Morgen", en: "morning", ex: [
    ["Am Morgen trinke ich Kaffee.", "In the morning I drink coffee."] ] },
  { t: "noun", g: "der", de: "Abend", pl: "Abende", en: "evening", ex: [
    ["Am Abend sehe ich fern.", "In the evening I watch TV."] ] },
  { t: "noun", g: "die", de: "Nacht", pl: "Nächte", en: "night", ex: [
    ["In der Nacht schlafe ich schlecht.", "I sleep badly at night."] ] },
  { t: "noun", g: "das", de: "Wasser", pl: null, en: "water", ex: [
    ["Ein Glas Wasser, bitte.", "A glass of water, please."] ] },
  { t: "noun", g: "das", de: "Brot", pl: "Brote", en: "bread", ex: [
    ["Ich kaufe Brot beim Bäcker.", "I buy bread at the bakery."] ] },
  { t: "noun", g: "der", de: "Kaffee", pl: null, en: "coffee", ex: [
    ["Trinken wir einen Kaffee?", "Shall we have a coffee?"] ] },
  { t: "noun", g: "das", de: "Bier", pl: "Biere", en: "beer", ex: [
    ["Zwei Bier, bitte!", "Two beers, please!", "When ordering, Germans usually keep the singular: <b>zwei Bier</b>, <b>drei Kaffee</b>."] ] },
  { t: "noun", g: "das", de: "Essen", pl: null, en: "food; meal", ex: [
    ["Guten Appetit! Das Essen ist lecker.", "Enjoy your meal! The food is delicious."] ] },
  { t: "noun", g: "das", de: "Auto", pl: "Autos", en: "car", ex: [
    ["Wir fahren mit dem Auto.", "We're going by car."] ] },
  { t: "noun", g: "der", de: "Zug", pl: "Züge", en: "train", ex: [
    ["Der Zug hat Verspätung.", "The train is delayed."] ] },
  { t: "noun", g: "der", de: "Bus", pl: "Busse", en: "bus", ex: [
    ["Ich nehme den Bus.", "I'll take the bus."] ] },
  { t: "noun", g: "der", de: "Bahnhof", pl: "Bahnhöfe", en: "(train) station", ex: [
    ["Wie komme ich zum Bahnhof?", "How do I get to the station?"] ] },
  { t: "noun", g: "das", de: "Buch", pl: "Bücher", en: "book", ex: [
    ["Ich lese gerade ein spannendes Buch.", "I'm reading an exciting book right now."] ] },
  { t: "noun", g: "die", de: "Sprache", pl: "Sprachen", en: "language", ex: [
    ["Welche Sprachen sprichst du?", "Which languages do you speak?"] ] },
  { t: "noun", g: "das", de: "Wort", pl: "Wörter", en: "word", ex: [
    ["Was bedeutet dieses Wort?", "What does this word mean?"] ] },
  { t: "noun", g: "die", de: "Frage", pl: "Fragen", en: "question", ex: [
    ["Ich habe eine Frage.", "I have a question."] ] },
  { t: "noun", g: "die", de: "Antwort", pl: "Antworten", en: "answer, reply", ex: [
    ["Danke für die schnelle Antwort!", "Thanks for the quick reply!"] ] },
  { t: "noun", g: "der", de: "Name", pl: "Namen", en: "name", ex: [
    ["Mein Name ist Lukas.", "My name is Lukas."] ] },
  { t: "noun", g: "das", de: "Problem", pl: "Probleme", en: "problem", ex: [
    ["Kein Problem!", "No problem!"] ] },
  { t: "noun", g: "die", de: "Idee", pl: "Ideen", en: "idea", ex: [
    ["Gute Idee!", "Good idea!"] ] },
  { t: "noun", g: "der", de: "Spaß", pl: null, en: "fun", ex: [
    ["Viel Spaß!", "Have fun!"],
    ["Deutsch macht Spaß!", "German is fun!"] ] },
  { t: "noun", g: "die", de: "Lust", pl: null, en: "desire; to feel like", ex: [
    ["Hast du Lust auf Pizza?", "Do you fancy pizza?"],
    ["Ich habe keine Lust.", "I don't feel like it."] ] },
  { t: "noun", g: "der", de: "Hund", pl: "Hunde", en: "dog", ex: [
    ["Der Hund spielt im Garten.", "The dog is playing in the garden."] ] },
  { t: "noun", g: "die", de: "Katze", pl: "Katzen", en: "cat", ex: [
    ["Unsere Katze schläft den ganzen Tag.", "Our cat sleeps all day."] ] },
  { t: "noun", g: "das", de: "Handy", pl: "Handys", en: "mobile phone", ex: [
    ["Mein Handy ist kaputt.", "My phone is broken.", "Looks English, but it isn't: in English it's a mobile or cell phone."] ] },
  { t: "noun", g: "der", de: "Tisch", pl: "Tische", en: "table", ex: [
    ["Das Essen steht auf dem Tisch.", "The food is on the table."] ] },
  { t: "noun", g: "die", de: "Tür", pl: "Türen", en: "door", ex: [
    ["Mach bitte die Tür zu.", "Please close the door."] ] },
  { t: "noun", g: "das", de: "Wetter", pl: null, en: "weather", ex: [
    ["Wie ist das Wetter heute?", "What's the weather like today?"] ] },
  { t: "noun", g: "der", de: "Weg", pl: "Wege", en: "way, path", ex: [
    ["Kannst du mir den Weg zeigen?", "Can you show me the way?"] ] },
  { t: "noun", g: "der", de: "Arzt", pl: "Ärzte", en: "doctor", ex: [
    ["Ich muss zum Arzt.", "I have to go to the doctor.", "After <b>müssen</b> the verb <i>gehen</i> is often left out."] ] },
  { t: "noun", g: "das", de: "Leben", pl: "Leben", en: "life", ex: [
    ["So ist das Leben.", "That's life."] ] },
  { t: "noun", g: "die", de: "Hand", pl: "Hände", en: "hand", ex: [
    ["Wasch dir die Hände!", "Wash your hands!"] ] },
  { t: "noun", g: "der", de: "Kopf", pl: "Köpfe", en: "head", ex: [
    ["Ich habe Kopfschmerzen.", "I have a headache.", "Kopf + Schmerzen (pains): a compound, like in lesson ④."] ] },
  { t: "noun", g: "das", de: "Ding", pl: "Dinge", en: "thing", ex: [
    ["Was ist das für ein Ding?", "What kind of thing is that?"] ] },
  { t: "noun", g: "das", de: "Beispiel", pl: "Beispiele", en: "example", ex: [
    ["Kannst du ein Beispiel geben?", "Can you give an example?", "<b>zum Beispiel</b> (z. B.) = for example."] ] },
  { t: "noun", g: "der", de: "Urlaub", pl: "Urlaube", en: "holiday, vacation", ex: [
    ["Wir machen Urlaub in Italien.", "We're on holiday in Italy."] ] },

  /* ============================== VERBS ============================== */
  { t: "verb", de: "sein", en: "to be", f: ["ist", "war", "ist gewesen"], ex: [
    ["Ich bin Student.", "I'm a student."],
    ["Wir waren gestern im Park.", "We were in the park yesterday."] ] },
  { t: "verb", de: "haben", en: "to have", f: ["hat", "hatte", "hat gehabt"], ex: [
    ["Ich habe einen Bruder.", "I have a brother."],
    ["Hast du Hunger?", "Are you hungry?", "Germans <i>have</i> hunger, thirst and fear: Hunger, Durst, Angst <b>haben</b>."] ] },
  { t: "verb", de: "werden", en: "to become, to get; will", f: ["wird", "wurde", "ist geworden"], ex: [
    ["Es wird kalt.", "It's getting cold."],
    ["Sie wird Ärztin.", "She's going to be a doctor."] ] },
  { t: "verb", de: "können", en: "can, to be able to", f: ["kann", "konnte", "hat gekonnt"], ex: [
    ["Kannst du schwimmen?", "Can you swim?"],
    ["Ich kann heute nicht kommen.", "I can't come today."] ] },
  { t: "verb", de: "müssen", en: "must, to have to", f: ["muss", "musste", "hat gemusst"], ex: [
    ["Ich muss jetzt gehen.", "I have to go now."],
    ["Du musst das nicht machen.", "You don't have to do that.", "<b>nicht müssen</b> = don't have to (not “must not”)."] ] },
  { t: "verb", de: "wollen", en: "to want to", f: ["will", "wollte", "hat gewollt"], ex: [
    ["Ich will nach Japan reisen.", "I want to travel to Japan."] ] },
  { t: "verb", de: "sollen", en: "should, to be supposed to", f: ["soll", "sollte", "hat gesollt"], ex: [
    ["Was soll ich machen?", "What should I do?"] ] },
  { t: "verb", de: "dürfen", en: "may, to be allowed to", f: ["darf", "durfte", "hat gedurft"], ex: [
    ["Darf ich hier parken?", "May I park here?"],
    ["Du darfst das nicht vergessen.", "You mustn't forget that.", "<b>nicht dürfen</b> = must not."] ] },
  { t: "verb", de: "mögen", en: "to like; möchte = would like", f: ["mag", "mochte", "hat gemocht"], ex: [
    ["Ich mag Schokolade.", "I like chocolate."],
    ["Ich möchte einen Kaffee, bitte.", "I'd like a coffee, please.", "<b>möchte</b> = would like: the polite form you'll use all the time."] ] },
  { t: "verb", de: "machen", en: "to do, to make", f: ["macht", "machte", "hat gemacht"], ex: [
    ["Was machst du am Wochenende?", "What are you doing at the weekend?"],
    ["Das macht nichts.", "Never mind, it doesn't matter."] ] },
  { t: "verb", de: "gehen", en: "to go, to walk", f: ["geht", "ging", "ist gegangen"], ex: [
    ["Ich gehe zu Fuß.", "I'm walking.", "<b>zu Fuß gehen</b> = to go on foot."],
    ["Das geht nicht.", "That won't work."] ] },
  { t: "verb", de: "kommen", en: "to come", f: ["kommt", "kam", "ist gekommen"], ex: [
    ["Der Bus kommt gleich.", "The bus is coming any minute."],
    ["Kommst du mit?", "Are you coming along?"] ] },
  { t: "verb", de: "sagen", en: "to say, to tell", f: ["sagt", "sagte", "hat gesagt"], ex: [
    ["Was hast du gesagt?", "What did you say?"],
    ["Kannst du das noch einmal sagen?", "Can you say that again?"] ] },
  { t: "verb", de: "geben", en: "to give", f: ["gibt", "gab", "hat gegeben"], ex: [
    ["Gib mir bitte das Salz.", "Please pass me the salt."],
    ["Es gibt keine Milch mehr.", "There's no milk left."] ] },
  { t: "verb", de: "sehen", en: "to see", f: ["sieht", "sah", "hat gesehen"], ex: [
    ["Wir sehen uns morgen!", "See you tomorrow!"],
    ["Hast du den Film gesehen?", "Have you seen the film?"] ] },
  { t: "verb", de: "wissen", en: "to know (a fact)", f: ["weiß", "wusste", "hat gewusst"], ex: [
    ["Ich weiß es nicht.", "I don't know."],
    ["Weißt du, wo der Bahnhof ist?", "Do you know where the station is?", "<b>wissen</b> = to know a fact · <b>kennen</b> = to know a person or place."] ] },
  { t: "verb", de: "kennen", en: "to know (a person, place)", f: ["kennt", "kannte", "hat gekannt"], ex: [
    ["Kennst du Maria?", "Do you know Maria?"],
    ["Ich kenne Berlin sehr gut.", "I know Berlin very well."] ] },
  { t: "verb", de: "finden", en: "to find; to think (opinion)", f: ["findet", "fand", "hat gefunden"], ex: [
    ["Ich finde meine Brille nicht.", "I can't find my glasses."],
    ["Wie findest du das Buch?", "What do you think of the book?"] ] },
  { t: "verb", de: "nehmen", en: "to take; to have (order)", f: ["nimmt", "nahm", "hat genommen"], ex: [
    ["Ich nehme die Suppe.", "I'll have the soup."],
    ["Nimm dir ein Stück Kuchen!", "Help yourself to a piece of cake!"] ] },
  { t: "verb", de: "bleiben", en: "to stay, to remain", f: ["bleibt", "blieb", "ist geblieben"], ex: [
    ["Wie lange bleibst du in Deutschland?", "How long are you staying in Germany?"] ] },
  { t: "verb", de: "stehen", en: "to stand; to suit", f: ["steht", "stand", "hat gestanden"], ex: [
    ["Warum stehst du? Setz dich!", "Why are you standing? Sit down!"],
    ["Das Kleid steht dir gut.", "That dress suits you."] ] },
  { t: "verb", de: "sitzen", en: "to sit, to be sitting", f: ["sitzt", "saß", "hat gesessen"], ex: [
    ["Wir sitzen im Garten.", "We're sitting in the garden."] ] },
  { t: "verb", de: "liegen", en: "to lie, to be (lying)", f: ["liegt", "lag", "hat gelegen"], ex: [
    ["Das Handy liegt auf dem Tisch.", "The phone is on the table."],
    ["Ich liege noch im Bett.", "I'm still in bed."] ] },
  { t: "verb", de: "heißen", en: "to be called; to mean", f: ["heißt", "hieß", "hat geheißen"], ex: [
    ["Ich heiße Jonas.", "My name is Jonas."],
    ["Was heißt das auf Englisch?", "What does that mean in English?"] ] },
  { t: "verb", de: "sprechen", en: "to speak, to talk", f: ["spricht", "sprach", "hat gesprochen"], ex: [
    ["Sprichst du Deutsch?", "Do you speak German?"],
    ["Kann ich bitte mit Frau Weber sprechen?", "Can I speak to Mrs Weber, please?"] ] },
  { t: "verb", de: "essen", en: "to eat", f: ["isst", "aß", "hat gegessen"], ex: [
    ["Was isst du gern?", "What do you like to eat?"],
    ["Wir essen um sieben Uhr.", "We eat at seven o'clock."] ] },
  { t: "verb", de: "trinken", en: "to drink", f: ["trinkt", "trank", "hat getrunken"], ex: [
    ["Was möchtest du trinken?", "What would you like to drink?"],
    ["Ich trinke keinen Alkohol.", "I don't drink alcohol."] ] },
  { t: "verb", de: "schlafen", en: "to sleep", f: ["schläft", "schlief", "hat geschlafen"], ex: [
    ["Hast du gut geschlafen?", "Did you sleep well?"],
    ["Das Baby schläft.", "The baby is sleeping."] ] },
  { t: "verb", de: "arbeiten", en: "to work", f: ["arbeitet", "arbeitete", "hat gearbeitet"], ex: [
    ["Wo arbeitest du?", "Where do you work?"],
    ["Ich arbeite als Lehrerin.", "I work as a teacher."] ] },
  { t: "verb", de: "wohnen", en: "to live (somewhere)", f: ["wohnt", "wohnte", "hat gewohnt"], ex: [
    ["Ich wohne in einer kleinen Wohnung.", "I live in a small flat.", "<b>wohnen</b> = to live at an address · <b>leben</b> = to be alive, to live your life."] ] },
  { t: "verb", de: "leben", en: "to live, to be alive", f: ["lebt", "lebte", "hat gelebt"], ex: [
    ["Meine Oma lebt noch.", "My grandma is still alive."],
    ["Wir leben seit zehn Jahren in Deutschland.", "We've been living in Germany for ten years."] ] },
  { t: "verb", de: "lernen", en: "to learn, to study", f: ["lernt", "lernte", "hat gelernt"], ex: [
    ["Ich lerne jeden Tag Deutsch.", "I learn German every day."],
    ["Wo hast du das gelernt?", "Where did you learn that?"] ] },
  { t: "verb", de: "spielen", en: "to play", f: ["spielt", "spielte", "hat gespielt"], ex: [
    ["Die Kinder spielen draußen.", "The children are playing outside."],
    ["Spielst du ein Instrument?", "Do you play an instrument?"] ] },
  { t: "verb", de: "kaufen", en: "to buy", f: ["kauft", "kaufte", "hat gekauft"], ex: [
    ["Ich muss noch Milch kaufen.", "I still need to buy milk."],
    ["Wo hast du die Schuhe gekauft?", "Where did you buy the shoes?"] ] },
  { t: "verb", de: "fahren", en: "to go (by vehicle), to drive", f: ["fährt", "fuhr", "ist gefahren"], ex: [
    ["Ich fahre mit dem Fahrrad zur Arbeit.", "I cycle to work.", "<b>fahren</b> = to go by vehicle · <b>gehen</b> = to go on foot."],
    ["Fährst du am Wochenende weg?", "Are you going away at the weekend?"] ] },
  { t: "verb", de: "lesen", en: "to read", f: ["liest", "las", "hat gelesen"], ex: [
    ["Ich lese gern Krimis.", "I like reading crime novels."],
    ["Hast du die Nachricht gelesen?", "Did you read the message?"] ] },
  { t: "verb", de: "schreiben", en: "to write", f: ["schreibt", "schrieb", "hat geschrieben"], ex: [
    ["Schreib mir eine Nachricht!", "Send me a message!"],
    ["Wie schreibt man das?", "How do you spell that?"] ] },
  { t: "verb", de: "hören", en: "to hear, to listen to", f: ["hört", "hörte", "hat gehört"], ex: [
    ["Hörst du das?", "Can you hear that?"],
    ["Ich höre gern Musik.", "I like listening to music."] ] },
  { t: "verb", de: "verstehen", en: "to understand", f: ["versteht", "verstand", "hat verstanden"], ex: [
    ["Ich verstehe dich nicht.", "I don't understand you."],
    ["Verstehen Sie Englisch?", "Do you understand English?"] ] },
  { t: "verb", de: "brauchen", en: "to need", f: ["braucht", "brauchte", "hat gebraucht"], ex: [
    ["Ich brauche Hilfe.", "I need help."],
    ["Brauchst du noch etwas?", "Do you need anything else?"] ] },
  { t: "verb", de: "denken", en: "to think", f: ["denkt", "dachte", "hat gedacht"], ex: [
    ["Ich denke oft an dich.", "I often think of you.", "<b>denken an</b> = to think of / about."],
    ["Was denkst du?", "What do you think?"] ] },
  { t: "verb", de: "glauben", en: "to believe; to think", f: ["glaubt", "glaubte", "hat geglaubt"], ex: [
    ["Ich glaube, es regnet morgen.", "I think it'll rain tomorrow."],
    ["Das glaube ich nicht!", "I don't believe that!"] ] },
  { t: "verb", de: "fragen", en: "to ask", f: ["fragt", "fragte", "hat gefragt"], ex: [
    ["Darf ich dich etwas fragen?", "May I ask you something?"] ] },
  { t: "verb", de: "helfen", en: "to help", f: ["hilft", "half", "hat geholfen"], ex: [
    ["Kann ich Ihnen helfen?", "Can I help you?", "<b>helfen</b> takes the Dativ: mir, dir, Ihnen."],
    ["Hilfst du mir?", "Will you help me?"] ] },
  { t: "verb", de: "lieben", en: "to love", f: ["liebt", "liebte", "hat geliebt"], ex: [
    ["Ich liebe dich.", "I love you."] ] },
  { t: "verb", de: "warten", en: "to wait", f: ["wartet", "wartete", "hat gewartet"], ex: [
    ["Ich warte auf den Bus.", "I'm waiting for the bus.", "<b>warten auf</b> = to wait for."],
    ["Warte mal!", "Wait a moment!"] ] },
  { t: "verb", de: "bringen", en: "to bring", f: ["bringt", "brachte", "hat gebracht"], ex: [
    ["Bringst du mir ein Glas Wasser?", "Will you bring me a glass of water?"] ] },
  { t: "verb", de: "beginnen", en: "to begin, to start", f: ["beginnt", "begann", "hat begonnen"], ex: [
    ["Der Kurs beginnt am Montag.", "The course starts on Monday."] ] },
  { t: "verb", de: "aufstehen", en: "to get up", f: ["steht auf", "stand auf", "ist aufgestanden"], ex: [
    ["Ich stehe um sieben Uhr auf.", "I get up at seven.", "A separable verb: the prefix <b>auf</b> goes to the end."],
    ["Wann bist du aufgestanden?", "When did you get up?"] ] },
  { t: "verb", de: "anrufen", en: "to call, to phone", f: ["ruft an", "rief an", "hat angerufen"], ex: [
    ["Ich rufe dich morgen an.", "I'll call you tomorrow."] ] },
  { t: "verb", de: "einkaufen", en: "to go shopping", f: ["kauft ein", "kaufte ein", "hat eingekauft"], ex: [
    ["Am Samstag kaufen wir ein.", "We go shopping on Saturday."] ] },
  { t: "verb", de: "gefallen", en: "to please (= to like)", f: ["gefällt", "gefiel", "hat gefallen"], ex: [
    ["Das Bild gefällt mir.", "I like the picture.", "Literally: the picture pleases me. The thing you like is the subject."],
    ["Wie gefällt dir Berlin?", "How do you like Berlin?"] ] },
  { t: "verb", de: "schmecken", en: "to taste", f: ["schmeckt", "schmeckte", "hat geschmeckt"], ex: [
    ["Die Suppe schmeckt gut.", "The soup tastes good."],
    ["Schmeckt es dir?", "Do you like it? (food)"] ] },
  { t: "verb", de: "gehören", en: "to belong to", f: ["gehört", "gehörte", "hat gehört"], ex: [
    ["Wem gehört das Auto?", "Who does the car belong to?"] ] },
  { t: "verb", de: "tun", en: "to do", f: ["tut", "tat", "hat getan"], ex: [
    ["Was kann ich für Sie tun?", "What can I do for you?"] ] },
  { t: "verb", de: "laufen", en: "to run; to walk; to go (well/badly)", f: ["läuft", "lief", "ist gelaufen"], ex: [
    ["Ich laufe jeden Morgen fünf Kilometer.", "I run five kilometres every morning."],
    ["Wie läuft's?", "How's it going?"] ] },
  { t: "verb", de: "suchen", en: "to look for, to search", f: ["sucht", "suchte", "hat gesucht"], ex: [
    ["Ich suche meinen Schlüssel.", "I'm looking for my key."] ] },
  { t: "verb", de: "bezahlen", en: "to pay", f: ["bezahlt", "bezahlte", "hat bezahlt"], ex: [
    ["Kann ich mit Karte bezahlen?", "Can I pay by card?"],
    ["Ich möchte bitte bezahlen.", "I'd like to pay, please."] ] },
  { t: "verb", de: "kochen", en: "to cook", f: ["kocht", "kochte", "hat gekocht"], ex: [
    ["Heute koche ich Spaghetti.", "Today I'm cooking spaghetti."] ] },
  { t: "verb", de: "treffen", en: "to meet", f: ["trifft", "traf", "hat getroffen"], ex: [
    ["Wir treffen uns um acht vor dem Kino.", "We're meeting at eight in front of the cinema."] ] },
  { t: "verb", de: "vergessen", en: "to forget", f: ["vergisst", "vergaß", "hat vergessen"], ex: [
    ["Ich habe seinen Namen vergessen.", "I've forgotten his name."] ] },
  { t: "verb", de: "zeigen", en: "to show", f: ["zeigt", "zeigte", "hat gezeigt"], ex: [
    ["Kannst du mir das zeigen?", "Can you show me that?"] ] },
  { t: "verb", de: "öffnen", en: "to open", f: ["öffnet", "öffnete", "hat geöffnet"], ex: [
    ["Wann öffnet der Supermarkt?", "When does the supermarket open?"] ] },
  { t: "verb", de: "reisen", en: "to travel", f: ["reist", "reiste", "ist gereist"], ex: [
    ["Ich reise sehr gern.", "I love travelling."] ] }
];
