/* Deutsch lernen — interactive German lessons with click-to-speak.
   Content + rendering + Web Speech API (de-DE). No dependencies. */

"use strict";

/* ------------------------------------------------------------------ *
 *  LESSON CONTENT
 *  Each lesson = { id, title, intro, blocks:[...] }
 *  block types:
 *    rule    { title, body(html) }              -> explanation card
 *    ex      { de, en, note? }                  -> clickable example sentence
 *    table   { caption, head:[...], rows:[[...]] , speakCol }  -> conjugation/case table
 * ------------------------------------------------------------------ */

const LESSONS = [
  /* ========================= ALPHABET & SOUNDS ========================= */
  {
    id: "alphabet",
    title: "Das Alphabet",
    nav: "⓪ Alphabet & sounds",
    intro: "Start here: the 30 letters of German, each with its name to tap and hear, how it sounds inside words, and example words. Below are the letter combinations, a tool that spells out any word, and two kinds of practice: read words aloud and check yourself, or listen and pick the word you heard.",
    blocks: [ { type: "alphabet" } ]
  },

  /* ========================= SENTENCE STRUCTURE ========================= */
  {
    id: "satzbau",
    title: "Satzbau",
    nav: "① Sentence structure",
    intro: "How German sentences are ordered. The golden rule: in a normal main clause the conjugated verb is always the second idea.",
    blocks: [
      {
        type: "rule",
        num: "1",
        title: "Basic order: Subject – Verb – Object",
        body: "The default main-clause order is <b>subject → verb → rest</b>, just like English. The person doing the action comes first, then the verb."
      },
      { type: "ex", de: "Der Mann liest ein Buch.", en: "The man reads a book." },
      { type: "ex", de: "Ich lerne heute Deutsch.", en: "I am learning German today." },

      {
        type: "rule",
        num: "2",
        title: "The V2 rule — verb in position two",
        body: "This is the heart of German word order. <b>Exactly one</b> element sits before the conjugated verb, and the verb is always in <b>second position</b>. If you move something else to the front (like a time word), the subject jumps to <b>after</b> the verb."
      },
      { type: "ex", de: "Heute lerne ich Deutsch.", en: "Today I am learning German.", note: "“Heute” took first place, so the verb “lerne” stays 2nd and the subject “ich” moves after it. Not “Heute ich lerne”." },
      { type: "ex", de: "Morgen fahren wir nach Berlin.", en: "Tomorrow we are going to Berlin." },

      {
        type: "rule",
        num: "3",
        title: "Order of extras: Te-Ka-Mo-Lo",
        body: "When you add details, the usual order is <b>Te</b>mporal (when) → <b>Ka</b>usal (why) → <b>Mo</b>dal (how) → <b>Lo</b>kal (where). Remember <code>TeKaMoLo</code>."
      },
      { type: "ex", de: "Ich fahre morgen mit dem Zug nach Berlin.", en: "I am travelling tomorrow by train to Berlin.", note: "morgen = when (Te) · mit dem Zug = how (Mo) · nach Berlin = where (Lo)." },

      {
        type: "rule",
        num: "4",
        title: "Modal verbs → main verb to the end",
        body: "With a modal verb (<i>können, müssen, wollen, sollen, dürfen, mögen</i>), the modal takes position 2 and the <b>main verb goes to the very end as an infinitive</b>. This is the German “sentence bracket” (Satzklammer)."
      },
      { type: "ex", de: "Ich kann sehr gut schwimmen.", en: "I can swim very well." },
      { type: "ex", de: "Wir müssen heute leider arbeiten.", en: "Unfortunately we have to work today." },

      {
        type: "rule",
        num: "5",
        title: "Separable verbs split apart",
        body: "Many verbs have a detachable prefix (e.g. <code>aufstehen</code> = to get up). In the present tense the prefix flies to the <b>end</b> of the clause: <i>stehe … auf</i>."
      },
      { type: "ex", de: "Ich stehe jeden Tag um sieben Uhr auf.", en: "I get up every day at seven o'clock.", note: "aufstehen → stehe … auf. Other examples: anrufen (to call), einkaufen (to shop), fernsehen (to watch TV)." },

      {
        type: "rule",
        num: "6",
        title: "Subordinate clauses — verb to the end",
        body: "After a subordinating conjunction like <code>weil</code> (because), <code>dass</code> (that), <code>wenn</code> (if/when), <code>obwohl</code> (although), the conjugated <b>verb jumps to the final position</b>. A comma separates the two clauses."
      },
      { type: "ex", de: "Ich bleibe heute zu Hause, weil ich müde bin.", en: "I am staying home today because I am tired.", note: "Main clause normal; after “weil”, the verb “bin” goes last." },
      { type: "ex", de: "Sie sagt, dass sie jeden Tag Deutsch lernt.", en: "She says that she learns German every day." },

      {
        type: "rule",
        num: "7",
        title: "Questions",
        body: "<b>Yes/no questions:</b> put the verb <b>first</b>. <b>W-questions:</b> start with a question word (wer, was, wann, wo, warum, wie) and the verb comes second."
      },
      { type: "ex", de: "Lernst du gern Deutsch?", en: "Do you like learning German?" },
      { type: "ex", de: "Wann kommst du nach Hause?", en: "When are you coming home?" },
      { type: "ex", de: "Warum ist Deutsch so schwer?", en: "Why is German so hard?" }
    ]
  },

  /* ============================== TENSES ============================== */
  {
    id: "zeiten",
    title: "Zeitformen",
    nav: "② Tenses",
    intro: "German gets by with six tenses. In everyday speech you mostly need three: Präsens, Perfekt, and Futur I. Here they all are, with the verb machen (to do/make) as a model.",
    blocks: [
      {
        type: "rule",
        num: "1",
        title: "Präsens — present (and near future)",
        body: "The workhorse tense. German has <b>no continuous form</b>: <i>ich mache</i> means both “I do” and “I am doing”. It's also used for the <b>future</b> when a time word makes it clear."
      },
      {
        type: "table", caption: "machen — Präsens", head: ["Person", "Form"], speakCol: 1,
        rows: [
          ["ich", "mache"], ["du", "machst"], ["er / sie / es", "macht"],
          ["wir", "machen"], ["ihr", "macht"], ["sie / Sie", "machen"]
        ]
      },
      { type: "ex", de: "Ich mache gerade meine Hausaufgaben.", en: "I am doing my homework right now." },
      { type: "ex", de: "Morgen fliege ich nach Rom.", en: "Tomorrow I'm flying to Rome.", note: "Present form, but “morgen” makes it future — totally normal in German." },

      {
        type: "rule",
        num: "2",
        title: "Perfekt — the spoken past",
        body: "This is how Germans normally talk about the past. Build it with <b>haben</b> or <b>sein</b> (conjugated) + the <b>past participle</b> at the end. Most verbs use <i>haben</i>; verbs of <b>movement or change of state</b> use <i>sein</i> (gehen, kommen, fahren, werden, sein…)."
      },
      { type: "ex", de: "Ich habe gestern Deutsch gelernt.", en: "I learned German yesterday.", note: "haben + gelernt (participle of lernen = ge-lern-t)." },
      { type: "ex", de: "Wir sind nach Hause gegangen.", en: "We went home.", note: "“gehen” = movement, so it takes sein → sind … gegangen." },

      {
        type: "rule",
        num: "3",
        title: "Präteritum — the written / narrative past",
        body: "The simple past. Used mainly in <b>writing</b> (books, news). In speech it survives for a few very common verbs: <b>sein</b> (war), <b>haben</b> (hatte), and the <b>modal verbs</b> (konnte, musste, wollte…)."
      },
      {
        type: "table", caption: "Common Präteritum you'll actually say", head: ["Infinitive", "Präteritum (ich)"], speakCol: 1,
        rows: [
          ["sein (to be)", "war"], ["haben (to have)", "hatte"],
          ["können (can)", "konnte"], ["müssen (must)", "musste"], ["machen (to do)", "machte"]
        ]
      },
      { type: "ex", de: "Ich war gestern leider krank.", en: "Unfortunately I was ill yesterday." },
      { type: "ex", de: "Es gab ein großes Problem.", en: "There was a big problem." },

      {
        type: "rule",
        num: "4",
        title: "Plusquamperfekt — the past-before-the-past",
        body: "For something that happened <b>before</b> another past event. Like English “had done”. Build it with <b>hatte / war</b> + past participle."
      },
      { type: "ex", de: "Ich hatte schon gegessen, als sie kam.", en: "I had already eaten when she came." },

      {
        type: "rule",
        num: "5",
        title: "Futur I — the future",
        body: "Formed with <b>werden</b> (conjugated) + the <b>infinitive</b> at the end. Often used for predictions, promises, or intentions. (For plans, Germans very often just use the present + a time word instead.)"
      },
      {
        type: "table", caption: "werden — the future helper", head: ["Person", "Form"], speakCol: 1,
        rows: [
          ["ich", "werde"], ["du", "wirst"], ["er / sie / es", "wird"],
          ["wir", "werden"], ["ihr", "werdet"], ["sie / Sie", "werden"]
        ]
      },
      { type: "ex", de: "Ich werde nächstes Jahr Deutsch sprechen.", en: "I will speak German next year.", note: "werde … sprechen: the infinitive goes to the end." },
      { type: "ex", de: "Es wird morgen regnen.", en: "It will rain tomorrow." },

      {
        type: "rule",
        num: "6",
        title: "Futur II — will have done",
        body: "Rare in speech. For something that <b>will be finished</b> by a point in the future: <b>werden</b> + past participle + <b>haben/sein</b>."
      },
      { type: "ex", de: "Bis morgen werde ich es gemacht haben.", en: "By tomorrow I will have done it." }
    ]
  },

  /* ============================== CASES ============================== */
  {
    id: "faelle",
    title: "Die vier Fälle",
    nav: "③ Cases & articles",
    intro: "German nouns (and their articles) change shape depending on their role in the sentence. These four cases are why “the” has so many forms. Here's the map.",
    blocks: [
      {
        type: "rule",
        num: "1",
        title: "What the four cases do",
        body: "<b>Nominativ</b> = the subject (who does it). <b>Akkusativ</b> = the direct object (what is affected). <b>Dativ</b> = the indirect object (to/for whom). <b>Genitiv</b> = possession (whose)."
      },
      { type: "ex", de: "Der Hund schläft.", en: "The dog sleeps.", note: "Nominativ — der Hund is the subject." },
      { type: "ex", de: "Ich sehe den Hund.", en: "I see the dog.", note: "Akkusativ — “der” becomes “den” because the dog is the direct object." },
      { type: "ex", de: "Ich gebe dem Hund einen Knochen.", en: "I give the dog a bone.", note: "Dativ — “dem Hund” (to the dog) + Akkusativ “einen Knochen” (a bone)." },
      { type: "ex", de: "Das ist das Haus des Mannes.", en: "That is the man's house.", note: "Genitiv — “des Mannes” shows possession." },

      {
        type: "rule",
        num: "2",
        title: "The definite article “the” in every case",
        body: "This little table is one of the most useful things to memorise in all of German. Tap any form to hear it."
      },
      {
        type: "table", caption: "Definite article (der/die/das)", head: ["Case", "masc.", "fem.", "neut.", "plural"], speakCol: "all",
        rows: [
          ["Nominativ", "der", "die", "das", "die"],
          ["Akkusativ", "den", "die", "das", "die"],
          ["Dativ", "dem", "der", "dem", "den"],
          ["Genitiv", "des", "der", "des", "der"]
        ]
      },
      {
        type: "rule",
        num: "3",
        title: "Next steps",
        body: "From here: learn the <b>indefinite article</b> (ein/eine) which follows the same pattern, the common <b>Akkusativ vs. Dativ prepositions</b>, and build vocabulary by tapping words everywhere on this page. Viel Erfolg! 🎉"
      },
      { type: "ex", de: "Übung macht den Meister.", en: "Practice makes perfect.", note: "Literally: practice makes the master." }
    ]
  },

  /* ========================= WORD CONSTRUCTION ========================= */
  {
    id: "wortbildung",
    title: "Wortbildung",
    nav: "④ Word construction",
    intro: "German loves gluing words together. Where English says “the key to the front door of the house”, German just says Haustürschlüssel. These compounds (Komposita) look scary, but they're built from pieces you already know. Learn to take them apart and even the monsters at the bottom of this page become readable.",
    blocks: [
      {
        type: "rule",
        num: "1",
        title: "Read it right to left — the last word is the boss",
        body: "In a compound the <b>last piece is the head</b> (das Grundwort). It says <b>what the thing is</b>, and it decides the <b>gender</b> of the whole word. Every piece before it just narrows it down: a <i>Blumentopf</i> is a kind of <b>pot</b>, a <i>Topfblume</i> is a kind of <b>flower</b>. Swap the order and you get a different thing — and maybe a different <code>der/die/das</code>."
      },
      {
        type: "table", caption: "Same pieces, different boss", head: ["Word", "Pieces", "What it is"], speakCol: 0,
        rows: [
          ["der Blumentopf", "die Blume<span class=\"fuge\">n</span> + <b>der Topf</b>", "a flower pot — a kind of pot"],
          ["die Topfblume", "der Topf + <b>die Blume</b>", "a potted plant — a kind of flower"],
          ["die Bierflasche", "das Bier + <b>die Flasche</b>", "a beer bottle — a kind of bottle"],
          ["das Flaschenbier", "die Flasche<span class=\"fuge\">n</span> + <b>das Bier</b>", "bottled beer — a kind of beer"]
        ]
      },
      { type: "ex", de: "Die Bierflasche ist leer.", en: "The beer bottle is empty.", note: "<i>die</i> Bierflasche, because the boss is <i>die</i> Flasche. The first piece (das Bier) has no say in the gender." },

      {
        type: "rule",
        num: "2",
        title: "The glue: linking letters (Fugenlaute)",
        body: "Often a small sound slips in between the pieces — the <b>Fugenlaut</b> (“joint sound”). The most common is <b>-s-</b>: after anything ending in <code>-ung</code>, <code>-heit</code>, <code>-keit</code>, <code>-schaft</code>, <code>-ion</code> or <code>-tät</code> it is almost always there. Feminine words ending in <i>-e</i> often add <b>-n-</b>. There's no perfect rule for the rest — you learn them by ear, so tap and listen."
      },
      {
        type: "table", caption: "Spot the glue", head: ["Word", "Pieces", "Meaning"], speakCol: 0,
        rows: [
          ["der Geburtstag", "Geburt + <span class=\"fuge\">s</span> + Tag", "birthday (“birth's day”)"],
          ["das Arbeitszimmer", "Arbeit + <span class=\"fuge\">s</span> + Zimmer", "study, home office (“work room”)"],
          ["die Zeitungsseite", "Zeitung + <span class=\"fuge\">s</span> + Seite", "newspaper page (-ung → s)"],
          ["der Sonnenschein", "Sonne + <span class=\"fuge\">n</span> + Schein", "sunshine"],
          ["die Straßenbahn", "Straße + <span class=\"fuge\">n</span> + Bahn", "tram (“street railway”)"],
          ["das Kinderzimmer", "Kind + <span class=\"fuge\">er</span> + Zimmer", "children's room"],
          ["die Hundehütte", "Hund + <span class=\"fuge\">e</span> + Hütte", "doghouse, kennel"],
          ["das Schulbuch", "Schul<s>e</s> + Buch", "school book — here a letter <i>drops</i> instead"]
        ]
      },
      { type: "ex", de: "Ich habe morgen Geburtstag.", en: "It's my birthday tomorrow.", note: "Literally “I have birthday tomorrow” — that's how Germans say it." },
      { type: "ex", de: "Auf der Autobahn gibt es oft keine Geschwindigkeitsbegrenzung.", en: "On the Autobahn there is often no speed limit.", note: "Long, but only <b>two</b> pieces: Geschwindigkeit + <span class=\"fuge\">s</span> + Begrenzung. Each piece is already long because it's built with suffixes (geschwind-ig-<b>keit</b>, be-grenz-<b>ung</b>) — and after <code>-keit</code> the <span class=\"fuge\">s</span> is automatic." },

      {
        type: "rule",
        num: "🪜",
        title: "The ladder, rung 1 — two pieces",
        body: "Now let's climb. Every word below is built from smaller words — read the <b>literal</b> column out loud and the real meaning usually makes sense. Tap any word to hear it."
      },
      {
        type: "table", caption: "2 pieces", head: ["Word", "Pieces", "Literally", "Meaning"], speakCol: 0,
        rows: [
          ["der Handschuh", "Hand + Schuh", "hand-shoe", "glove"],
          ["der Kühlschrank", "kühl + Schrank", "cool-cupboard", "fridge"],
          ["der Fußball", "Fuß + Ball", "foot-ball", "football, soccer"],
          ["das Flugzeug", "Flug + Zeug", "flight-stuff", "aeroplane"],
          ["die Glühbirne", "glüh(en) + Birne", "glow-pear", "light bulb"],
          ["die Schildkröte", "Schild + Kröte", "shield-toad", "tortoise, turtle"]
        ]
      },
      { type: "ex", de: "Im Winter trage ich Handschuhe.", en: "In winter I wear gloves.", note: "The first piece doesn't have to be a noun: <i>kühl</i> is an adjective (cool), <i>glüh-</i> is the stem of the verb <i>glühen</i> (to glow)." },

      {
        type: "rule",
        num: "🪜",
        title: "Rung 2 — three pieces",
        body: "Add one more piece in front and the word just gets more specific. Notice how these grow out of the two-piece words above: <i>Handschuh</i> → <i>Handschuhfach</i>."
      },
      {
        type: "table", caption: "3 pieces", head: ["Word", "Pieces", "Literally", "Meaning"], speakCol: 0,
        rows: [
          ["der Haustürschlüssel", "Haus + Tür + Schlüssel", "house-door-key", "front-door key"],
          ["das Handschuhfach", "Hand + Schuh + Fach", "hand-shoe-compartment", "glove compartment (in a car)"],
          ["der Kühlschrankmagnet", "kühl + Schrank + Magnet", "cool-cupboard-magnet", "fridge magnet"],
          ["der Fußballspieler", "Fuß + Ball + Spieler", "foot-ball-player", "football player"],
          ["das Lebensmittelgeschäft", "Leben + <span class=\"fuge\">s</span> + Mittel + Geschäft", "life-means-shop", "grocery store"]
        ]
      },
      { type: "ex", de: "Wo ist mein Haustürschlüssel?", en: "Where is my front-door key?", note: "<i>der</i> Haustürschlüssel — das Haus and die Tür don't matter, the boss is <i>der</i> Schlüssel." },

      {
        type: "rule",
        num: "🪜",
        title: "Rung 3 — four pieces",
        body: "This is everyday German: you'll see words like these on signs, forms and letters from your insurance company. Read them right to left: a <i>Kraftfahrzeugversicherung</i> is an <b>insurance</b> — for a <b>Kraftfahrzeug</b> (motor vehicle)."
      },
      {
        type: "table", caption: "4 pieces", head: ["Word", "Pieces", "Literally", "Meaning"], speakCol: 0,
        rows: [
          ["die Kraftfahrzeugversicherung", "Kraft + Fahr + Zeug + Versicherung", "power-drive-stuff-insurance", "car insurance (Kraftfahrzeug = motor vehicle, “Kfz”)"],
          ["die Straßenbahnhaltestelle", "Straße + <span class=\"fuge\">n</span> + Bahn + Halt<span class=\"fuge\">e</span> + Stelle", "street-railway-stop-place", "tram stop"],
          ["die Fußballweltmeisterschaft", "Fuß + Ball + Welt + Meisterschaft", "foot-ball-world-mastership", "the football World Cup"]
        ]
      },
      { type: "ex", de: "Die Straßenbahnhaltestelle ist gleich um die Ecke.", en: "The tram stop is just around the corner." },

      {
        type: "rule",
        num: "🪜",
        title: "Rung 4 — six pieces",
        body: "Now it starts to get silly — but these are real words people actually use. Find the boss at the end first, then peel the pieces off the front one by one."
      },
      {
        type: "table", caption: "6 pieces", head: ["Word", "Pieces", "Meaning"], speakCol: 0,
        rows: [
          ["die Kraftfahrzeughaftpflichtversicherung", "Kraft + Fahr + Zeug + Haft + Pflicht + Versicherung", "third-party car insurance (Haftpflicht = liability). 36 letters — Germans just say “Kfz-Haftpflicht”."],
          ["das Fußballweltmeisterschaftsendspiel", "Fuß + Ball + Welt + Meisterschaft + <span class=\"fuge\">s</span> + End + Spiel", "the World Cup final (“end-game”). Note the <span class=\"fuge\">s</span> after <code>-schaft</code>."]
        ]
      },

      {
        type: "rule",
        num: "🚢",
        title: "The famous monster: Donaudampfschifffahrtsgesellschaft",
        body: "Every German knows this one. It was a real company: the <b>Danube Steamship Company</b>, founded in Vienna in 1829. Press ▶ and let your browser have a go. Spot the <b>three f's</b> in a row: <i>Schiff</i> + <i>Fahrt</i> keeps every letter (since the 1996 spelling reform)."
      },
      { type: "ex", de: "die Donaudampfschifffahrtsgesellschaft", en: "the Danube Steamship Company", note: "Donau + Dampf + Schiff + Fahrt + <span class=\"fuge\">s</span> + Gesellschaft<br>Literally: “Danube-steam-ship-voyage-company”. 34 letters." },
      {
        type: "table", caption: "Take it apart — tap each piece", head: ["Piece", "Meaning"], speakCol: 0,
        rows: [
          ["Donau", "the Danube (river)"],
          ["Dampf", "steam"],
          ["Schiff", "ship"],
          ["Fahrt", "trip, voyage"],
          ["Gesellschaft", "company, society — the boss (die Gesellschaft, so: die)"]
        ]
      },
      { type: "ex", de: "der Donaudampfschifffahrtsgesellschaftskapitän", en: "the captain of the Danube Steamship Company", note: "German kids turn this into a game: just keep adding pieces. Add <i>der Kapitän</i> and the word becomes <b>der</b> — the new last piece is the boss now. (-schaft → <span class=\"fuge\">s</span>, as always.)" },
      { type: "ex", de: "die Donaudampfschifffahrtsgesellschaftskapitänsmütze", en: "the cap of the captain of the Danube Steamship Company", note: "One more piece, <i>die Mütze</i> (cap), and it's <b>die</b> again. 48 letters, and the game can go on forever." },

      {
        type: "rule",
        num: "🏆",
        title: "The legend: 63 letters",
        body: "The champion. This was the name of a real law in the state of <b>Mecklenburg-Vorpommern</b> (1999) about monitoring how beef is labelled. The law was repealed in 2013, and the word died with it — but it lives on here. Good luck, speech engine. 😄"
      },
      { type: "ex", de: "das Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz", en: "the law on delegating the task of monitoring beef labelling", note: "Rind + Fleisch + Etikettierung + <span class=\"fuge\">s</span> + Überwachung + <span class=\"fuge\">s</span> + Aufgabe<span class=\"fuge\">n</span> + Übertragung + <span class=\"fuge\">s</span> + Gesetz<br>Literally: “cattle-meat-labelling-monitoring-tasks-transfer-law”." },
      {
        type: "table", caption: "Take it apart — read it right to left", head: ["Piece", "Meaning"], speakCol: 0,
        rows: [
          ["Rindfleisch", "beef (Rind = cattle, Fleisch = meat)"],
          ["Etikettierung", "labelling"],
          ["Überwachung", "monitoring, supervision"],
          ["Aufgaben", "tasks (plural of die Aufgabe)"],
          ["Übertragung", "transfer, delegation"],
          ["Gesetz", "law — the boss (das Gesetz, so: das)"]
        ]
      },
      { type: "ex", de: "Das ist ein Gesetz.", en: "That is a law.", note: "Read it right to left and it's simple: it's a <b>law</b> → about <b>transferring</b> → the <b>tasks</b> → of <b>monitoring</b> → the <b>labelling</b> → of <b>beef</b>." },

      {
        type: "rule",
        num: "3",
        title: "Make your own — Germans do it all the time",
        body: "Compounds aren't a fixed list: Germans invent new ones on the spot, and some have become little poems. If you meet a word you can't find in the dictionary, cut it up from the right. Here are a few favourites — tap to hear them."
      },
      {
        type: "table", caption: "Compounds with a wink", head: ["Word", "Literally", "Meaning"], speakCol: 0,
        rows: [
          ["der Kummerspeck", "grief-bacon", "the weight you put on from comfort eating"],
          ["der Ohrwurm", "ear-worm", "a song stuck in your head"],
          ["der Treppenwitz", "staircase-joke", "the perfect reply you think of too late"],
          ["das Drachenfutter", "dragon-food", "a peace offering for an angry partner"],
          ["die Schnapsidee", "schnapps-idea", "a crazy idea (that seemed good after a drink)"],
          ["der Handschuhschneeballwerfer", "glove-snowball-thrower", "a coward who attacks from a safe distance"]
        ]
      },
      { type: "ex", de: "Ich habe seit Tagen einen Ohrwurm.", en: "I've had a song stuck in my head for days." }
    ]
  },

  /* ============================ DICTIONARY ============================ */
  {
    id: "woerterbuch",
    title: "Wörterbuch",
    nav: "⑤ Dictionary",
    intro: "The everyday words you'll meet first, each with its pronunciation in IPA (see “How to read the pronunciation”) and real example sentences, with the meaning of every word underneath. Search in German, English or Chinese, filter by word type, and tap anything to hear it.",
    blocks: [ { type: "dict" } ]
  },

  /* ======================== ENGLISH LOOK-ALIKES ======================== */
  {
    id: "aehnlich",
    title: "Ähnliche Wörter",
    nav: "⑥ English look-alikes",
    intro: "German and English are sisters, so you already know thousands of German words. Many are spelled exactly like English. Many more turn into English with one small, regular change. But watch out for false friends: words that look English and mean something else.",
    blocks: [
      {
        type: "rule",
        num: "1",
        title: "Four ways a German word becomes English",
        body: "<b>Spelled the same:</b> just read it. <b>Drop -e or -en:</b> the German ending falls off. <b>A regular ending:</b> -ität becomes -ity, -ik becomes -ic, and so on. <b>English spelling:</b> k and z become c, sch becomes sh, f sometimes becomes ph, and umlauts lose their dots. Some words need two of these changes."
      },
      {
        type: "table", caption: "How it works", head: ["Way", "German", "English"], speakCol: 1,
        rows: [
          ["spelled the same", "die Hand", "hand"],
          ["spelled the same", "der Name", "name"],
          ["-e off", "die Lampe", "lamp"],
          ["-e off", "das Ende", "end"],
          ["-e off + k → c", "die Klasse", "class"],
          ["k → c", "die Kamera", "camera"],
          ["k, z → c", "das Konzert", "concert"],
          ["sch → sh", "der Fisch", "fish"],
          ["f → ph", "das Foto", "photo"]
        ]
      },
      {
        type: "table", caption: "Regular endings", head: ["German ending", "German", "English"], speakCol: 1,
        rows: [
          ["-ität → -ity", "die Universität", "university"],
          ["-ik → -ic", "die Musik", "music"],
          ["-ur → -ure", "die Kultur", "culture"],
          ["-ie → -y", "die Philosophie", "philosophy"],
          ["-ismus → -ism", "der Tourismus", "tourism"],
          ["-enz → -ence", "die Konferenz", "conference"],
          ["-anz → -ance", "die Distanz", "distance"],
          ["-ös → -ous", "nervös", "nervous"],
          ["-iv → -ive", "positiv", "positive"],
          ["-ell → -al", "generell", "general"],
          ["-isch → -ical", "typisch", "typical"],
          ["-ieren → (gone)", "investieren", "to invest"]
        ]
      },
      { type: "ex", de: "Die Musik im Konzert war fantastisch.", en: "The music at the concert was fantastic.", note: "Musik (-ik → -ic), Konzert (k, z → c), fantastisch (-isch → -ic). Three look-alikes in one sentence." },

      {
        type: "rule",
        num: "2",
        title: "False friends (falsche Freunde)",
        body: "Some words look English but mean something completely different. The list below marks these as <b>false friends</b>. Here are the classics. Learn them before they embarrass you!"
      },
      {
        type: "table", caption: "Looks English, isn't", head: ["German", "Looks like", "Really means"], speakCol: 0,
        rows: [
          ["das Gift", "gift", "poison"],
          ["das Kind", "kind", "child"],
          ["der Rat", "rat", "advice"],
          ["der Chef", "chef", "boss"],
          ["also", "also", "so, therefore"],
          ["fast", "fast", "almost"],
          ["bald", "bald", "soon"],
          ["der Brief", "brief", "letter"],
          ["die Art", "art", "kind, type"],
          ["der Mist", "mist", "rubbish; damn!"]
        ]
      },
      { type: "ex", de: "Ich bin fast fertig.", en: "I'm almost finished.", note: "Not “I'm fast finished”: <b>fast</b> = almost." },

      {
        type: "rule",
        num: "3",
        title: "Explore all of them",
        body: "These are all the matches from the 46,000 most common German words, most common first. Tap the German word to hear it in German and the English word to hear it in English. Showing <b>Same meaning</b> by default; switch to <b>False friends</b> for the traps."
      },
      { type: "similar" }
    ]
  },

  /* ========================= COMMON SENTENCES ========================= */
  {
    id: "saetze",
    title: "Alltagssätze",
    nav: "⑦ Common sentences",
    intro: "90 sentences you'll actually use, side by side with English and Chinese (中文; turn it off with the button at the top). Tap any word to hear it, ▶ to hear the whole sentence, and use 🐢 Slow to hear it clearly. Under each sentence are the sounds to notice. Tap one to hear an example. Then press 🎧 Listen & repeat and say each sentence out loud after the voice.",
    blocks: [ { type: "phrases" } ]
  },

  /* ========================== GRAMMAR VS ENGLISH ========================== */
  {
    id: "grammatik",
    title: "Grammatik ↔ English",
    nav: "⑧ Grammar vs English",
    intro: "The whole of German grammar, from A1 to C1, mapped onto the English you already know: 96 topics in 9 sections (nouns and their genders, pronouns, tenses, verbs, adjectives, prepositions, word order, linking sentences, numbers and particles). Each topic puts the German rule next to the English one and says whether they're the same, similar or different. Below each are example pairs to tap and hear, the typical mistake English speakers make, and a link to the full lesson where there is one.",
    blocks: [ { type: "grammar" } ]
  },

  /* ========================== SENTENCE PATTERNS ========================== */
  {
    id: "satzmuster",
    title: "Satzmuster",
    nav: "⑨ Sentence patterns",
    intro: "54 sentence patterns every beginner needs for everyday talk, in 11 groups. Each one is a formula: the coloured boxes are the parts of the sentence (subject, verb, object, time, place…) and German words show the forms to put in. Below each are examples to tap and hear; tap any word to see its meaning. All the formulas are listed at the top.",
    blocks: [ { type: "patterns" } ]
  },

  /* ========================== EVERYDAY PHRASES ========================== */
  {
    id: "alltag",
    title: "Alltag: kurze Sätze",
    nav: "⑩ Everyday phrases",
    intro: "214 short sentences and phrases for everyday life, in 15 situations, each with English and Chinese. Press ▶ to hear one, tap any word to hear it and see its meaning. To practise: choose Hide German, say each sentence yourself from the translation, then tap to check; press 🎧 Listen & repeat to say them after the voice; or press 🃏 Flashcards for random cards.",
    blocks: [ { type: "alltag" } ]
  }
];

/* ------------------------------------------------------------------ *
 *  SPEECH (Web Speech API)
 * ------------------------------------------------------------------ */
const synth = window.speechSynthesis;
let deVoice = null;
let enVoice = null; // for the English side of the look-alikes tab
let slow = false;

function pickVoice() {
  if (!synth) return;
  const voices = synth.getVoices();
  // prefer de-DE, then any German
  deVoice =
    voices.find(v => /^de[-_]DE/i.test(v.lang)) ||
    voices.find(v => /^de/i.test(v.lang)) ||
    null;
  enVoice =
    voices.find(v => /^en[-_]US/i.test(v.lang)) ||
    voices.find(v => /^en/i.test(v.lang)) ||
    null;
  const state = document.getElementById("voiceState");
  if (!voices.length) { state.textContent = "…"; return; }
  if (deVoice) { state.textContent = "🔊"; state.title = "German voice: " + deVoice.name; }
  else {
    state.textContent = "🔈";
    state.title = "No German voice installed";
    const hint = document.getElementById("noVoiceHint");
    if (hint) hint.hidden = false;
  }
}

function cleanWord(raw) {
  // strip surrounding punctuation for a cleaner spoken token
  return raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "") || raw;
}

// iPhone/iPad (iPadOS reports itself as a Mac, so also check for touch)
const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let iosHintShown = false;
let currentUtterance = null; // keep a reference: Safari can drop onend for garbage-collected utterances

function speak(text, onBoundary, onEnd, lang = "de-DE") {
  if (!synth) { toast("Speech not supported in this browser."); return; }
  if (!deVoice) pickVoice(); // iOS may not have listed its voices at page load
  if (IS_IOS && !iosHintShown) {
    iosHintShown = true;
    toast("🔇 No sound? Turn off silent mode: iPhones mute the speech voice when the side switch is on silent.", 6000);
  }
  // only cancel when something is playing: on Safari a cancel() right before speak() can swallow the new utterance
  if (synth.speaking || synth.pending) synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  currentUtterance = u;
  u.lang = lang;
  const voice = lang.startsWith("en") ? enVoice : deVoice;
  if (voice) u.voice = voice;
  u.rate = slow ? 0.65 : 0.95;
  u.pitch = 1;
  if (onBoundary) u.onboundary = onBoundary;
  u.onend = () => { if (onEnd) onEnd(); };
  u.onerror = () => { if (onEnd) onEnd(); };
  synth.speak(u);
}

/* ------------------------------------------------------------------ *
 *  RENDERING
 * ------------------------------------------------------------------ */
const app = document.getElementById("app");

/* Chinese (zh.js, zh-lessons.js, zh-dict.js). Every Chinese element is hidden by body.no-zh (the 中文 button).
   .zh is a sentence translation (the third column in side-by-side tabs); .zhx is any other Chinese text. */
const HAS_ZH = typeof ZH !== "undefined";
const zhSentence = de => (HAS_ZH && ZH.s[de]) || "";
const zhOf = (map, key) => (HAS_ZH && ZH[map] && ZH[map][key]) || "";
function zhx(tag, html, cls) {
  const el = document.createElement(tag);
  el.className = "zhx" + (cls ? " " + cls : "");
  el.lang = "zh-Hans";
  el.innerHTML = html;
  return el;
}
const tabsEl = document.getElementById("tabs");

function tokenize(sentence) {
  // keep the raw tokens (with punctuation) but remember char offsets for boundary highlight
  const tokens = [];
  const re = /\S+/g; let m;
  while ((m = re.exec(sentence)) !== null) {
    tokens.push({ raw: m[0], start: m.index, end: m.index + m[0].length });
  }
  return tokens;
}

// word-by-word meanings of a sentence, one entry per whitespace token: [word, en, zh], or null for
// punctuation and for words gloss.js doesn't know. Context fixes come from GLOSS_FIX.
function glossSentence(de) {
  if (typeof GLOSS === "undefined") return null;
  const fix = (typeof GLOSS_FIX !== "undefined" && GLOSS_FIX[de]) || {};
  const seen = {};
  const raws = de.trim().split(/\s+/);
  const words = raws.map(t => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""));
  const real = words.map((w, i) => (/\p{L}/u.test(w) ? i : -1)).filter(i => i >= 0);
  return words.map((w, i) => {
    if (!/\p{L}/u.test(w)) return null;
    const k = w.toLowerCase();
    seen[k] = (seen[k] || 0) + 1;
    const fk = seen[k] > 1 ? k + "#" + seen[k] : k;
    const first = i === real[0];
    let g = fix[fk];
    if (!g) {
      // a capital inside the sentence can make it another word: Sie (you), Essen (food), Morgen (morning)
      g = (!first && w !== k && GLOSS[w]) || GLOSS[k];
      // "das" before a noun is the article; anywhere else it means "that"
      const next = words.slice(i + 1).find(x => /\p{L}/u.test(x)) || "";
      if (k === "das" && (!/^\p{Lu}/u.test(next) || /[.!?,;:]$/.test(raws[i]))) g = "that|那、这";
    }
    if (!g) return null;
    const [en, zh] = g.split("|");
    return [w, en, zh];
  });
}

// the little card that shows a tapped word's meaning
let wordPop = null;
function hideWordInfo() {
  if (wordPop) { wordPop.remove(); wordPop = null; }
}
function showWordInfo(anchor, de, index) {
  hideWordInfo();
  const g = glossSentence(de);
  const m = g && g[index];
  if (!m) return;
  const pop = document.createElement("div");
  pop.className = "wpop";
  pop.setAttribute("role", "status");
  const w = document.createElement("b");
  w.lang = "de";
  w.textContent = m[0];
  const en = document.createElement("span");
  en.className = "wpop-en";
  en.textContent = m[1];
  pop.append(w, en);
  pop.appendChild(zhx("span", "", "wpop-zh")).textContent = m[2];
  document.body.appendChild(pop);
  const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  const left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + r.width / 2 - pw / 2));
  const above = r.top - ph - 8 > 0;
  pop.style.left = left + window.scrollX + "px";
  pop.style.top = (above ? r.top - ph - 8 : r.bottom + 8) + window.scrollY + "px";
  pop.classList.toggle("below", !above);
  wordPop = pop;
}
document.addEventListener("click", e => { if (wordPop && !e.target.closest(".w, .wpop")) hideWordInfo(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") hideWordInfo(); });
window.addEventListener("resize", hideWordInfo);
window.addEventListener("hashchange", hideWordInfo);

function renderGloss(de) {
  const all = glossSentence(de);
  if (!all) return null;
  const words = de.trim().split(/\s+/);
  const g = all.filter((x, i) => x || /\p{L}/u.test(words[i]));
  if (g.some(x => !x)) return null;
  const box = document.createElement("div");
  box.className = "gloss";
  box.setAttribute("aria-label", "Word by word");
  g.forEach(([w, en, zh]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gl";
    const d = document.createElement("b");
    d.lang = "de";
    d.textContent = w;
    const e = document.createElement("span");
    e.className = "gl-en";
    e.textContent = en;
    b.append(d, e, zhx("span", "", "gl-zh"));
    b.lastChild.textContent = zh;
    b.addEventListener("click", () => {
      clearSpeaking();
      b.classList.add("speaking");
      speak(w, null, () => b.classList.remove("speaking"));
    });
    box.appendChild(b);
  });
  return box;
}

function renderExample(ex) {
  const wrap = document.createElement("div");
  wrap.className = "ex";

  const play = document.createElement("button");
  play.className = "play";
  play.textContent = "▶";
  play.setAttribute("aria-label", "Play sentence");

  const de = document.createElement("div");
  de.className = "de";
  de.lang = "de";
  const tokens = tokenize(ex.de);
  const spans = tokens.map((t, ti) => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = t.raw;
    s.dataset.start = t.start;
    s.dataset.end = t.end;
    s.addEventListener("click", () => {
      clearSpeaking();
      s.classList.add("speaking");
      speak(cleanWord(t.raw), null, () => s.classList.remove("speaking"));
      showWordInfo(s, ex.de, ti);
    });
    return s;
  });
  spans.forEach((s, i) => { de.appendChild(s); if (i < spans.length - 1) de.appendChild(document.createTextNode(" ")); });

  play.addEventListener("click", () => {
    if (play.classList.contains("playing")) { synth.cancel(); return; }
    clearSpeaking();
    play.classList.add("playing");
    speak(
      ex.de,
      (e) => {
        if (e.name && e.name !== "word") return;
        const idx = e.charIndex;
        const hit = tokens.findIndex(t => idx >= t.start && idx < t.end);
        spans.forEach(sp => sp.classList.remove("speaking"));
        if (hit >= 0) spans[hit].classList.add("speaking");
      },
      () => { play.classList.remove("playing"); clearSpeaking(); }
    );
  });

  wrap.appendChild(play);
  wrap.appendChild(de);

  const en = document.createElement("div");
  en.className = "en";
  en.textContent = ex.en;
  wrap.appendChild(en);

  const zhText = ex.zh || zhSentence(ex.de);
  if (zhText) {
    const zh = document.createElement("div");
    zh.className = "zh";
    zh.lang = "zh-Hans";
    zh.textContent = zhText;
    wrap.appendChild(zh);
    wrap.classList.add("has-zh");
  }

  if (ex.gloss) {
    const g = renderGloss(ex.de);
    if (g) wrap.appendChild(g);
  }

  if (ex.note) {
    const n = document.createElement("div");
    n.className = "note";
    n.innerHTML = ex.note;
    const nz = ex.noteZh || zhOf("notes", ex.note);
    if (nz) n.appendChild(zhx("div", nz, "zh-note"));
    wrap.appendChild(n);
  }
  return wrap;
}

function renderTable(t) {
  const wrap = document.createElement("div");
  wrap.className = "tbl-wrap";
  const table = document.createElement("table");

  const cap = document.createElement("caption");
  cap.textContent = t.caption;
  const cz = zhOf("cells", t.caption);
  if (cz) cap.appendChild(zhx("span", cz, "zh-inline"));
  table.appendChild(cap);

  const thead = document.createElement("thead");
  const htr = document.createElement("tr");
  t.head.forEach(h => {
    const th = document.createElement("th");
    th.textContent = h;
    const hz = !t.noZh && zhOf("cells", h);
    if (hz) th.appendChild(zhx("span", hz, "zh-cell"));
    htr.appendChild(th);
  });
  thead.appendChild(htr);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  t.rows.forEach(row => {
    const tr = document.createElement("tr");
    row.forEach((cell, ci) => {
      const td = document.createElement("td");
      const speakable = t.speakCol === "all" ? ci > 0 : Array.isArray(t.speakCol) ? t.speakCol.includes(ci) : ci === t.speakCol;
      if (speakable) {
        td.className = "form";
        td.textContent = cell;
        td.lang = "de";
        td.title = "Tap to hear";
        td.tabIndex = 0;
        td.setAttribute("role", "button");
        const say = () => {
          clearSpeaking();
          td.classList.add("speaking");
          speak(cleanWord(cell), null, () => td.classList.remove("speaking"));
        };
        td.addEventListener("click", say);
        td.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); say(); } });
      } else {
        td.innerHTML = cell;
        const z = !t.noZh && (zhOf("cells", cell) || zhOf("sounds", cell.replace(/<[^>]+>/g, "")));
        if (z && z !== cell) td.appendChild(zhx("span", z, "zh-cell"));
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  return wrap;
}

/* ------------------------------------------------------------------ *
 *  DICTIONARY (data in dictionary.js)
 * ------------------------------------------------------------------ */
const DICT_TYPES = [
  ["all", "All"], ["noun", "Nouns"], ["verb", "Verbs"], ["adj", "Adjectives"],
  ["adv", "Adverbs"], ["func", "Little words"], ["phrase", "Phrases"]
];
const DICT_TYPE_LABEL = { noun: "noun", verb: "verb", adj: "adjective", adv: "adverb", func: "little word", phrase: "phrase" };
const FORM_LABELS = { verb: ["er/sie/es", "Präteritum", "Perfekt"], adj: ["comparative", "superlative"], adv: ["comparative", "superlative"] };

// search folding: "fuss" finds Fuß, "uber"/"ueber" find über
function foldPlain(s) { return s.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
function foldUmlaut(s) { return s.toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue"); }

// a button that speaks `say` when tapped
function speakButton(cls, say, build) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.title = "Tap to hear";
  b.lang = "de";
  build(b);
  b.addEventListener("click", () => {
    clearSpeaking();
    b.classList.add("speaking");
    speak(say, null, () => b.classList.remove("speaking"));
  });
  return b;
}

function renderDictEntry(e) {
  const card = document.createElement("article");
  card.className = "dict-entry";

  const head = document.createElement("div");
  head.className = "dict-head";
  const full = e.g ? e.g + " " + e.de : e.de;
  head.appendChild(speakButton("dict-word", full, b => {
    if (e.g) {
      const a = document.createElement("span");
      a.className = "art art-" + e.g;
      a.textContent = e.g;
      b.append(a, " ");
    }
    b.append(e.de);
  }));
  if (typeof IPA !== "undefined" && IPA[e.de]) {
    const ipa = document.createElement("span");
    ipa.className = "dict-ipa";
    ipa.title = "Pronunciation (IPA) · 国际音标";
    ipa.textContent = "/" + IPA[e.de] + "/";
    head.appendChild(ipa);
  }
  const type = document.createElement("span");
  type.className = "dict-type";
  type.textContent = DICT_TYPE_LABEL[e.t];
  head.appendChild(type);
  card.appendChild(head);

  const en = document.createElement("div");
  en.className = "dict-en";
  en.textContent = e.en;
  const wz = zhOf("words", e.de);
  if (wz) en.appendChild(zhx("span", wz, "zh-inline"));
  card.appendChild(en);

  // grammar line: plural for nouns, principal parts for verbs, comparison for adjectives
  const forms = [];
  if (e.t === "noun") {
    if (e.plOnly) forms.push(["", null, "plural only"]);
    else if (e.pl) forms.push(["plural", "die " + e.pl]);
    else forms.push(["", null, "no plural"]);
  } else if (e.f) {
    e.f.forEach((f, i) => forms.push([FORM_LABELS[e.t][i], f]));
  }
  if (forms.length) {
    const fl = document.createElement("div");
    fl.className = "dict-forms";
    forms.forEach(([label, form, text]) => {
      const item = document.createElement("span");
      if (label) { const l = document.createElement("span"); l.className = "lbl"; l.textContent = label; item.append(l, " "); }
      if (form) item.appendChild(speakButton("form-chip", form, b => { b.textContent = form; }));
      else { item.className = "lbl"; item.textContent = text; }
      fl.appendChild(item);
    });
    card.appendChild(fl);
  }

  (e.ex || []).forEach(([de, enS, note]) => card.appendChild(renderExample({ de, en: enS, note, gloss: true })));
  return card;
}

function renderDictionary() {
  const root = document.createElement("div");
  root.className = "dict";
  if (typeof DICTIONARY === "undefined") { root.textContent = "Dictionary failed to load."; return root; }

  // toolbar
  const bar = document.createElement("div");
  bar.className = "dict-bar";
  const input = document.createElement("input");
  input.type = "search";
  input.className = "dict-search";
  input.placeholder = "Search German, English or 中文…";
  input.setAttribute("aria-label", "Search the dictionary");
  input.autocomplete = "off";
  input.spellcheck = false;
  bar.appendChild(input);

  const chips = document.createElement("div");
  chips.className = "chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Filter by word type");
  let type = "all";
  const chipEls = DICT_TYPES.map(([key, label]) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (key === "all" ? " active" : "");
    c.setAttribute("aria-pressed", String(key === "all"));
    const n = key === "all" ? DICTIONARY.length : DICTIONARY.filter(e => e.t === key).length;
    c.textContent = label + " " + n;
    c.addEventListener("click", () => {
      type = key;
      chipEls.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
      apply();
    });
    chips.appendChild(c);
    return c;
  });
  bar.appendChild(chips);

  const meta = document.createElement("div");
  meta.className = "dict-meta";
  const count = document.createElement("span");
  const legend = document.createElement("span");
  legend.className = "legend";
  legend.innerHTML = 'Nouns by gender: <span class="art art-der">der</span> · <span class="art art-die">die</span> · <span class="art art-das">das</span>';
  const random = document.createElement("button");
  random.type = "button";
  random.className = "pill";
  random.textContent = "🎲 Random word";
  meta.append(count, legend, random);
  bar.appendChild(meta);
  root.appendChild(bar);

  // how to read the IPA after each word
  if (typeof IPA_KEY !== "undefined") {
    const key = document.createElement("details");
    key.className = "block dict-ipakey";
    const sum = document.createElement("summary");
    sum.textContent = "How to read the pronunciation /…/";
    sum.appendChild(zhx("span", "", "zh-inline")).textContent = "怎么看音标";
    key.appendChild(sum);
    const p = document.createElement("p");
    p.className = "abc-tip";
    p.innerHTML = "After each word is its pronunciation in the International Phonetic Alphabet (IPA), as in German dictionaries. Most letters mean what they look like; these are the ones to learn. Tap an example to hear it.";
    p.appendChild(zhx("span", "每个单词后面是国际音标（IPA），和德语词典里的写法一样。大部分符号和字母读音相同，需要记住的是下面这些。点击例词可以听读音。", "zh-cell"));
    key.appendChild(p);
    const t = renderTable({
      caption: "IPA symbols", head: ["Symbol", "Example (tap)", "Meaning"], speakCol: 1, noZh: true,
      rows: IPA_KEY.map(([sym, ex, en, zh]) => [sym, ex.split(" ").pop(), en + '<span class="zhx zh-cell" lang="zh-Hans">' + zh + "</span>"])
    });
    // show the example's IPA next to the word it speaks
    t.querySelectorAll("tbody tr").forEach((tr, i) => {
      const td = tr.children[1];
      const ipa = document.createElement("span");
      ipa.className = "dict-ipa";
      ipa.textContent = " /" + IPA_KEY[i][1].split(" ").slice(0, -1).join(" ") + "/";
      td.appendChild(ipa);
      tr.children[0].classList.add("ipa-sym");
    });
    key.appendChild(t);
    root.appendChild(key);
  }

  // alphabetical list with letter headers
  const list = document.createElement("div");
  list.className = "dict-list";
  const sorted = DICTIONARY.slice().sort((a, b) => a.de.localeCompare(b.de, "de", { sensitivity: "base" }));
  const groups = [];
  sorted.forEach(e => {
    const letter = foldPlain(e.de)[0].toUpperCase();
    if (!groups.length || groups[groups.length - 1].letter !== letter) {
      const h = document.createElement("h3");
      h.className = "dict-letter";
      h.textContent = letter;
      list.appendChild(h);
      groups.push({ letter, h, items: [] });
    }
    const node = renderDictEntry(e);
    list.appendChild(node);
    const words = [e.de, e.pl || "", ...(e.f || [])].join(" | ");
    groups[groups.length - 1].items.push({ e, node, plain: foldPlain(words), uml: foldUmlaut(words), en: (e.en + " " + zhOf("words", e.de)).toLowerCase() });
  });
  root.appendChild(list);

  const empty = document.createElement("p");
  empty.className = "dict-empty";
  empty.hidden = true;
  root.appendChild(empty);

  function apply() {
    const raw = input.value.trim();
    const qPlain = foldPlain(raw), qUml = foldUmlaut(raw), qEn = raw.toLowerCase();
    let shown = 0;
    groups.forEach(g => {
      let any = false;
      g.items.forEach(it => {
        const ok = (type === "all" || it.e.t === type) &&
          (!raw || it.plain.includes(qPlain) || it.uml.includes(qUml) || it.en.includes(qEn));
        it.node.hidden = !ok;
        if (ok) { any = true; shown++; }
      });
      g.h.hidden = !any;
    });
    count.textContent = shown === DICTIONARY.length ? DICTIONARY.length + " words" : shown + " of " + DICTIONARY.length + " words";
    empty.hidden = shown > 0;
    empty.textContent = "No match for “" + raw + "”. Try the other language, or fewer letters.";
  }

  let searchTimer;
  input.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(apply, 80); });

  random.addEventListener("click", () => {
    const visible = groups.flatMap(g => g.items).filter(it => !it.node.hidden);
    if (!visible.length) return;
    const it = visible[Math.floor(Math.random() * visible.length)];
    it.node.scrollIntoView({ behavior: "smooth", block: "center" });
    it.node.classList.remove("flash");
    void it.node.offsetWidth; // restart the animation
    it.node.classList.add("flash");
    it.node.querySelector(".dict-word").click();
  });

  apply();
  return root;
}

/* ------------------------------------------------------------------ *
 *  ENGLISH LOOK-ALIKES (data in similar.js, built by tools/build_similar.mjs)
 * ------------------------------------------------------------------ */
const SIM_FILTERS = [["1", "Same meaning"], ["0", "False friends"], ["-1", "Not checked"], ["all", "All"]];
const SIM_PAGE = 60;
let simRows = null; // parsed once

function renderSimilar() {
  const root = document.createElement("div");
  root.className = "sim";
  if (typeof SIMILAR === "undefined") { root.textContent = "Word list failed to load."; return root; }
  if (!simRows) simRows = SIMILAR.rows.split("\n").map(l => {
    const [de, en, r, rule, how, same] = l.split("|");
    return { de, en: en || de, r: +r, how: SIMILAR.hows[+how], same: +same, plain: foldPlain(de), uml: foldUmlaut(de), zh: zhOf("sim", de) };
  });

  const stat = document.createElement("div");
  stat.className = "sim-stat";
  const pct = document.createElement("b");
  const tot = document.createElement("span");
  stat.append(pct, tot);

  const row = document.createElement("div");
  row.className = "sim-row";
  const input = document.createElement("input");
  input.type = "search";
  input.className = "dict-search";
  input.placeholder = "Search German, English or 中文…";
  input.setAttribute("aria-label", "Search the look-alikes");
  input.autocomplete = "off";
  input.spellcheck = false;
  const minLbl = document.createElement("label");
  minLbl.className = "sim-min";
  const min = document.createElement("select");
  [3, 4, 5, 6, 7, 8].forEach(n => { const o = document.createElement("option"); o.value = n; o.textContent = n + "+ letters"; if (n === 4) o.selected = true; min.appendChild(o); });
  min.setAttribute("aria-label", "Minimum word length");
  minLbl.appendChild(min);
  row.append(input, minLbl);

  const chips = document.createElement("div");
  chips.className = "chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Which matches");
  let which = "1";
  const chipEls = SIM_FILTERS.map(([key, label]) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (key === which ? " active" : "");
    c.setAttribute("aria-pressed", String(key === which));
    c.dataset.label = label;
    c.addEventListener("click", () => {
      which = key;
      chipEls.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
      apply();
    });
    chips.appendChild(c);
    return c;
  });

  const list = document.createElement("ol");
  list.className = "sim-list";
  const more = document.createElement("button");
  more.type = "button";
  more.className = "pill sim-more";
  more.textContent = "Show more";

  const foot = document.createElement("p");
  foot.className = "sim-foot";
  foot.innerHTML = 'From <a href="https://varie.lol/simile/#ende" target="_blank" rel="noopener">varie.lol/simile</a>. Word lists: <a href="https://github.com/hermitdave/FrequencyWords" target="_blank" rel="noopener">FrequencyWords</a> (OpenSubtitles 2018, CC BY-SA 4.0), filtered through SCOWL. Meanings checked against <a href="https://freedict.org" target="_blank" rel="noopener">FreeDict</a>\'s German–English dictionary: a word it knows with another meaning is a false friend; one it doesn\'t know is “not checked”. Words appear in lower case, as in the frequency list. The number is the German word\'s frequency rank.';

  root.append(stat, row, chips, list, more, foot);

  let hits = [], shown = 0;
  function card(h) {
    const li = document.createElement("li");
    li.className = "sim-card" + (h.same === 0 ? " false" : h.same === -1 ? " unk" : "");
    if (h.same === 0) li.title = "False friend: the English word means something else";
    else if (h.same === -1) li.title = "Not checked: the dictionary doesn't say";
    const de = speakButton("sim-de", h.de, b => { b.textContent = h.de; });
    const en = document.createElement("button");
    en.type = "button";
    en.className = "sim-en";
    en.title = "Tap to hear (English)";
    en.textContent = h.en;
    en.addEventListener("click", () => {
      clearSpeaking();
      en.classList.add("speaking");
      speak(h.en, null, () => en.classList.remove("speaking"), "en-US");
    });
    const arrow = document.createElement("span");
    arrow.className = "sim-arrow";
    arrow.textContent = "→";
    const rank = document.createElement("small");
    rank.textContent = "#" + h.r.toLocaleString("en-US");
    const how = document.createElement("span");
    how.className = "sim-how";
    how.textContent = h.same === 0 ? h.how + " · false friend" : h.how;
    li.append(de, arrow, en, rank);
    if (h.zh) li.appendChild(zhx("span", "", "sim-zh")).textContent = h.zh;
    li.appendChild(how);
    return li;
  }
  function page() {
    const frag = document.createDocumentFragment();
    hits.slice(shown, shown + SIM_PAGE).forEach(h => frag.appendChild(card(h)));
    list.appendChild(frag);
    shown += SIM_PAGE;
    more.hidden = shown >= hits.length;
  }
  function apply() {
    const n = +min.value;
    const pool = simRows.filter(h => h.de.length >= n);
    pct.textContent = (pool.length / SIMILAR.poolByLen[n] * 100).toFixed(1) + "%";
    tot.textContent = "of the " + SIMILAR.poolByLen[n].toLocaleString("en-US") + " most common German words with " + n + "+ letters are, or become, an English word: " + pool.length.toLocaleString("en-US") + " words.";
    chipEls.forEach((c, i) => {
      const key = SIM_FILTERS[i][0];
      const cnt = key === "all" ? pool.length : pool.filter(h => h.same === +key).length;
      c.textContent = c.dataset.label + " " + cnt.toLocaleString("en-US");
    });
    const raw = input.value.trim(), qPlain = foldPlain(raw), qUml = foldUmlaut(raw), qEn = raw.toLowerCase();
    hits = pool.filter(h => (which === "all" || h.same === +which) &&
      (!raw || h.plain.includes(qPlain) || h.uml.includes(qUml) || h.en.includes(qEn) || (h.zh && h.zh.includes(raw))));
    list.innerHTML = "";
    shown = 0;
    page();
    if (!hits.length) { const li = document.createElement("li"); li.className = "dict-empty"; li.textContent = "No word like that."; list.appendChild(li); }
  }
  let t;
  input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(apply, 120); });
  min.addEventListener("change", apply);
  more.addEventListener("click", page);
  apply();
  return root;
}

/* ------------------------------------------------------------------ *
 *  COMMON SENTENCES (data + sound rules in sentences.js)
 * ------------------------------------------------------------------ */
let activeStop = null; // stops a running Listen & repeat when the tab changes

function zhTitleText(text) {
  if (!text || !HAS_ZH) return null;
  const el = document.createElement("small");
  el.className = "zh zh-title";
  el.lang = "zh-Hans";
  el.textContent = text;
  return el;
}
function zhTitle(de) {
  const t = typeof ZH !== "undefined" && ZH.titles[de];
  if (!t) return null;
  const el = document.createElement("small");
  el.className = "zh zh-title";
  el.lang = "zh-Hans";
  el.textContent = t;
  return el;
}
const MAX_TIPS = 6;

// the sound rules a sentence uses, each with the first word that shows it
function soundTips(sentence) {
  const words = sentence.split(/\s+/).map(cleanWord);
  const tips = [];
  for (const r of SOUND_RULES) {
    const w = words.find(x => r.test(x.toLowerCase()));
    if (w) tips.push({ r, w });
    if (tips.length >= MAX_TIPS) break;
  }
  return tips;
}

// ⑦ Common sentences (SENTENCES: items [de, en, note], Chinese from zh.js, sound tips)
// and ⑩ Everyday phrases (opts.groups: items [de, en, zh], group titles with zh)
function renderPhrases(opts = {}) {
  const root = document.createElement("div");
  root.className = "phr sbs";
  const own = "groups" in opts;
  const data = own ? opts.groups : (typeof SENTENCES !== "undefined" ? SENTENCES : null);
  if (!data) { root.textContent = "Sentences failed to load."; return root; }

  // how to read German: the sound key (same rules as the chips under each sentence)
  if (!own) {
  const key = document.createElement("details");
  key.className = "block phr-key";
  const sum = document.createElement("summary");
  sum.innerHTML = '<span class="num">📖</span> How to read German: the sound key';
  key.appendChild(sum);
  const kb = document.createElement("div");
  kb.className = "body";
  kb.innerHTML = "German is spelled almost exactly as it sounds. Learn these rules once and you can read any word aloud. " +
    "<b>Every letter is spoken</b>: there's no silent e, so <i>Name</i> is “NAH-muh”. " +
    "<b>Stress</b> usually falls on the first syllable (<i>SPRE-chen</i>, <i>AR-bei-ten</i>). The prefixes be-, ge-, er-, ver-, zer- and ent- are never stressed (<i>ver-STE-hen</i>), and borrowed words often stress the end (<i>Stu-DENT</i>, <i>Sta-TION</i>). " +
    "Vowels are <b>long</b> before one consonant or an h (<i>Tag</i>, <i>Uhr</i>) and <b>short</b> before two (<i>Mutter</i>, <i>Bett</i>). Tap the examples to hear them.";
  if (HAS_ZH && ZH.soundKey) kb.appendChild(zhx("div", ZH.soundKey, "zh-body"));
  key.appendChild(kb);
  key.appendChild(renderTable({
    caption: "Letters → sounds", head: ["Letters", "Sounds like", "Examples (tap)"], speakCol: 2,
    rows: SOUND_RULES.map(r => ["<b>" + r.label + "</b>", r.sounds, r.examples])
  }));
  root.appendChild(key);
  }

  // toolbar: category filter, show/hide mode, practice
  const bar = document.createElement("div");
  bar.className = "dict-bar phr-bar";
  const chips = document.createElement("div");
  chips.className = "chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Topic");
  const cats = [["all", "All", "全部"]].concat(data.map(g => [g.id, g.en, own ? g.zh : ""]));
  let cat = "all";
  const chipEls = cats.map(([id, label, zh]) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (id === cat ? " active" : "");
    c.setAttribute("aria-pressed", String(id === cat));
    c.textContent = label;
    if (own && zh) c.appendChild(zhx("span", "", "abc-chip-zh")).textContent = " " + zh;
    c.addEventListener("click", () => {
      if (running) stop();
      closeDeck();
      cat = id;
      chipEls.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
      groups.forEach(g => { g.el.hidden = !(cat === "all" || g.id === cat); });
    });
    chips.appendChild(c);
    return c;
  });
  bar.appendChild(chips);

  const row = document.createElement("div");
  row.className = "phr-row";
  const seg = document.createElement("span");
  seg.className = "seg";
  seg.setAttribute("role", "group");
  seg.setAttribute("aria-label", "What to show");
  const MODES = [["both", "Show all"], ["hide-en", "Hide translations"], ["hide-de", "Hide German"]];
  const modeEls = MODES.map(([m, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-pressed", String(m === "both"));
    b.addEventListener("click", () => {
      modeEls.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      root.classList.remove("hide-en", "hide-de");
      if (m !== "both") root.classList.add(m);
      root.querySelectorAll(".revealed").forEach(x => x.classList.remove("revealed"));
    });
    seg.appendChild(b);
    return b;
  });
  const practice = document.createElement("button");
  practice.type = "button";
  practice.className = "pill phr-practice";
  practice.textContent = "🎧 Listen & repeat";
  practice.setAttribute("aria-pressed", "false");
  const cardsBtn = document.createElement("button");
  cardsBtn.type = "button";
  cardsBtn.className = "pill phr-practice";
  cardsBtn.textContent = "🃏 Flashcards";
  cardsBtn.setAttribute("aria-pressed", "false");
  const status = document.createElement("span");
  status.className = "phr-status";
  status.setAttribute("aria-live", "polite");
  row.append(seg, practice, cardsBtn, status);
  bar.appendChild(row);
  root.appendChild(bar);
  const deck = document.createElement("div");
  deck.className = "block phr-deck";
  deck.hidden = true;
  root.appendChild(deck);

  const cols = document.createElement("div");
  cols.className = "phr-cols";
  cols.innerHTML = '<span>Deutsch</span><span>English</span><span class="zh" lang="zh-Hans">中文</span>';
  root.appendChild(cols);

  // sentence groups
  const groups = [];
  data.forEach(g => {
    const el = document.createElement("section");
    el.className = "phr-group";
    const h = document.createElement("h3");
    h.className = "phr-title";
    h.innerHTML = "";
    const deT = document.createElement("span"); deT.textContent = g.de;
    const enT = document.createElement("small"); enT.textContent = g.en;
    h.append(deT, enT);
    const zt = own ? zhTitleText(g.zh) : zhTitle(g.de); if (zt) h.appendChild(zt);
    el.appendChild(h);
    const items = g.items.map(([de, en, x]) => own ? { de, en, zh: x } : { de, en, note: x, zh: zhSentence(de) });
    const cards = items.map(it => {
      const ex = renderExample(it);
      ex.dataset.de = it.de;
      const tips = own ? [] : soundTips(it.de);
      if (tips.length) {
        const t = document.createElement("div");
        t.className = "phr-tips";
        const l = document.createElement("span");
        l.className = "lbl";
        l.textContent = "Sounds:";
        t.appendChild(l);
        tips.forEach(({ r, w }) => t.appendChild(speakButton("tip", w, b => {
          b.title = r.label + " sounds " + r.sounds + ". Tap to hear “" + w + "”";
          const k = document.createElement("b"); k.textContent = r.chip;
          const ex2 = document.createElement("i"); ex2.textContent = w;
          b.append(k, " · ", ex2);
        })));
        ex.appendChild(t);
      }
      el.appendChild(ex);
      return ex;
    });
    root.appendChild(el);
    groups.push({ id: g.id, el, cards, items });
  });

  // Flashcards: a random card from the topics shown; say the German yourself, then reveal and hear it
  let pile = [], done = 0, total = 0;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function closeDeck() {
    deck.hidden = true;
    deck.replaceChildren();
    cardsBtn.setAttribute("aria-pressed", "false");
    cardsBtn.textContent = "🃏 Flashcards";
  }
  function button(label, cls, fn) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pill " + cls;
    b.textContent = label;
    b.addEventListener("click", fn);
    return b;
  }
  function showCard() {
    deck.replaceChildren();
    const head = document.createElement("div");
    head.className = "deck-head";
    const count = document.createElement("span");
    count.textContent = "✓ " + done + " / " + total;
    head.append(count, button("✕", "deck-close", closeDeck));
    head.lastChild.setAttribute("aria-label", "Close flashcards");
    deck.appendChild(head);
    if (!pile.length) {
      const fin = document.createElement("p");
      fin.className = "deck-done";
      fin.textContent = "Fertig! You know all " + total + " 🎉";
      fin.appendChild(zhx("span", "", "zh-inline")).textContent = "全部完成！";
      deck.append(fin, button("↻ Start again", "", openDeck));
      return;
    }
    const it = pile[0];
    const q = document.createElement("div");
    q.className = "deck-q";
    const zh = zhx("div", "", "deck-zh");
    zh.textContent = it.zh || "";
    const en = document.createElement("div");
    en.className = "deck-en";
    en.textContent = it.en;
    const hint = document.createElement("div");
    hint.className = "deck-hint";
    hint.textContent = "Say it in German, then check.";
    hint.appendChild(zhx("span", "", "zh-inline")).textContent = "先用德语说出来，再看答案。";
    q.append(zh, en, hint);
    deck.appendChild(q);
    const acts = document.createElement("div");
    acts.className = "deck-acts";
    const show = button("👀 Show German", "deck-show", () => {
      acts.replaceChildren(
        button("↻ Again later", "", () => { pile.push(pile.shift()); showCard(); }),
        button("✓ I knew it", "deck-ok", () => { pile.shift(); done++; showCard(); }));
      q.after(renderExample(it));
      speak(it.de);
    });
    acts.appendChild(show);
    deck.appendChild(acts);
    show.focus({ preventScroll: true });
  }
  function openDeck() {
    if (running) stop();
    pile = shuffle(groups.filter(g => !g.el.hidden).flatMap(g => g.items));
    done = 0; total = pile.length;
    deck.hidden = false;
    cardsBtn.setAttribute("aria-pressed", "true");
    cardsBtn.textContent = "🃏 Flashcards ✕";
    showCard();
    deck.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  cardsBtn.addEventListener("click", () => (deck.hidden ? openDeck() : closeDeck()));

  // in a hide mode, the first tap on a hidden side reveals it (instead of speaking)
  root.addEventListener("click", ev => {
    const side = ev.target.closest(".ex .de, .ex .en, .ex .zh");
    if (!side || side.classList.contains("revealed")) return;
    const hidden = (root.classList.contains("hide-de") && side.classList.contains("de")) ||
                   (root.classList.contains("hide-en") && (side.classList.contains("en") || side.classList.contains("zh")));
    if (!hidden) return;
    side.classList.add("revealed");
    ev.stopPropagation();
    ev.preventDefault();
  }, true);

  // Listen & repeat: read each visible sentence, then leave a pause to say it back
  let running = false, timer = null, fallback = null;
  function stop() {
    running = false;
    clearTimeout(timer); clearTimeout(fallback);
    if (synth) synth.cancel();
    root.querySelectorAll(".ex.current").forEach(c => c.classList.remove("current", "your-turn"));
    clearSpeaking();
    practice.textContent = "🎧 Listen & repeat";
    practice.setAttribute("aria-pressed", "false");
    status.textContent = "";
    activeStop = null;
  }
  function step(list, i) {
    if (!running) return;
    if (i >= list.length) { stop(); toast("Fertig! Well done 🎉"); return; }
    const card = list[i];
    card.classList.add("current");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    status.textContent = (i + 1) + " / " + list.length + " · listen…";
    const text = card.dataset.de;
    const spans = [...card.querySelectorAll(".de .w")];
    const t0 = Date.now();
    let done = false;
    const next = () => {
      if (done || !running) return;
      done = true;
      clearTimeout(fallback);
      clearSpeaking();
      card.classList.add("your-turn");
      status.textContent = (i + 1) + " / " + list.length + " · 🗣 your turn: say it out loud";
      const dur = Date.now() - t0;
      timer = setTimeout(() => { card.classList.remove("current", "your-turn"); step(list, i + 1); },
        Math.min(10000, Math.max(1800, dur * 1.3 + 900)));
    };
    // Safari sometimes never fires onend: move on anyway after a generous estimate
    fallback = setTimeout(next, 2500 + text.split(/\s+/).length * (slow ? 900 : 650));
    speak(text, e => {
      if (e.name && e.name !== "word") return;
      spans.forEach(sp => sp.classList.toggle("speaking", e.charIndex >= +sp.dataset.start && e.charIndex < +sp.dataset.end));
    }, next);
  }
  practice.addEventListener("click", () => {
    if (running) { stop(); return; }
    closeDeck();
    const list = groups.filter(g => !g.el.hidden).flatMap(g => g.cards);
    running = true;
    activeStop = stop;
    practice.textContent = "■ Stop";
    practice.setAttribute("aria-pressed", "true");
    step(list, 0);
  });

  return root;
}

/* ------------------------------------------------------------------ *
 *  ALPHABET & SOUNDS (data in alphabet.js)
 * ------------------------------------------------------------------ */
const letterSay = l => (l === "ß" ? "Eszett" : l);

// a heading with an optional Chinese subtitle
function abcHeading(tag, en, zh) {
  const h = document.createElement(tag);
  h.textContent = en;
  if (zh) h.appendChild(zhx("small", zh, "zh-inline"));
  return h;
}

// a German word or phrase to tap, with its English and Chinese meaning underneath
function abcWord(cls, [de, en, zh]) {
  return speakButton(cls, de, b => {
    const w = document.createElement("span");
    w.className = "abc-de";
    const m = de.match(/^(der|die|das) (.+)$/);
    if (m) {
      const a = document.createElement("span");
      a.className = "art art-" + m[1];
      a.textContent = m[1];
      w.append(a, " " + m[2]);
    } else w.textContent = de;
    const mean = document.createElement("span");
    mean.className = "abc-mean";
    mean.lang = "en";
    mean.textContent = en;
    if (zh) mean.appendChild(zhx("span", "", "abc-zh")).textContent = " · " + zh;
    b.append(w, mean);
  });
}

// speak a list of texts one after another, marking each element while it is spoken
function playSequence(items, gap, onDone) {
  let i = 0, alive = true, timer = null, fallback = null;
  const stop = () => {
    alive = false;
    clearTimeout(timer); clearTimeout(fallback);
    if (synth) synth.cancel();
    items.forEach(it => it.el && it.el.classList.remove("speaking"));
    if (activeStop === stop) activeStop = null;
  };
  const next = () => {
    if (!alive) return;
    if (i >= items.length) { stop(); onDone && onDone(); return; }
    const it = items[i++];
    let done = false;
    const after = () => {
      if (done || !alive) return;
      done = true;
      clearTimeout(fallback);
      it.el && it.el.classList.remove("speaking");
      timer = setTimeout(next, gap);
    };
    clearSpeaking();
    if (it.el) { it.el.classList.add("speaking"); if (it.scroll) it.el.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    fallback = setTimeout(after, 1500 + it.text.length * (slow ? 160 : 110)); // Safari can miss onend
    speak(it.text, null, after);
  };
  if (activeStop) activeStop();
  activeStop = stop;
  next();
  return stop;
}

// tappable example words from "Wort, Wort, Wort"
// meaning of an example word: [German (with article for nouns), English, 中文], from the alphabet data
let abcMeanings = null;
function abcMeaning(w) {
  if (!abcMeanings) {
    abcMeanings = new Map();
    const add = x => { const k = x[0].replace(/^(der|die|das) /, ""); if (!abcMeanings.has(k)) abcMeanings.set(k, x); };
    if (typeof ALPHABET !== "undefined") ALPHABET.forEach(a => a[5].forEach(add));
    if (typeof ABC_PRACTICE !== "undefined") ABC_PRACTICE.forEach(g => g.words.forEach(add));
  }
  return (typeof PRON_MEAN !== "undefined" && PRON_MEAN[w]) || abcMeanings.get(w) || null;
}

// tappable example words, each with its article (nouns) and its English and Chinese meaning;
// a tap speaks what is shown, article included, so it can be repeated after
function prExamples(list) {
  const ex = document.createElement("div");
  ex.className = "pr-exs";
  list.split(/,\s*/).forEach(w => { const m = abcMeaning(w); ex.appendChild(speakButton("pr-ex", m ? m[0] : w, b => {
    const top = document.createElement("span");
    top.className = "pr-ex-de";
    const art = m && m[0].match(/^(der|die|das) /);
    if (art) {
      const a = document.createElement("span");
      a.className = "art art-" + art[1];
      a.textContent = art[1] + " ";
      top.appendChild(a);
    }
    top.appendChild(document.createTextNode(w));
    b.appendChild(top);
    if (m) {
      const mean = document.createElement("span");
      mean.className = "abc-mean";
      mean.lang = "en";
      mean.textContent = m[1];
      mean.appendChild(zhx("span", "", "abc-zh")).textContent = " · " + m[2];
      b.appendChild(mean);
    }
  })); });
  return ex;
}

// how each letter sounds inside words: the general rules, then letter by letter
function renderPronRules() {
  const block = document.createElement("div");
  block.className = "block pr";
  block.dataset.nav = "Rules|发音规律";
  block.appendChild(abcHeading("h3", "How each letter sounds in words", "每个字母在单词中的发音规律"));
  const tip = document.createElement("p");
  tip.className = "abc-tip";
  tip.textContent = "German spelling is regular: once you know these rules you can read any word aloud. Start with the 8 rules that apply everywhere, then look up a letter. Tap any example to hear it.";
  tip.appendChild(zhx("span", "德语的拼写很有规律：掌握这些规则，任何单词都能读出来。先看适用于所有单词的 8 条总规律，再按字母查。点击例词可以听读音。", "zh-cell"));
  block.appendChild(tip);

  block.appendChild(abcHeading("h4", "8 rules for every word", "8 条总规律"));
  const ol = document.createElement("ol");
  ol.className = "pr-general";
  PRON_GENERAL.forEach(([en, zh, ex]) => {
    const li = document.createElement("li");
    const t = document.createElement("div");
    t.innerHTML = en;
    li.append(t, zhx("div", zh, "zh-cell"), prExamples(ex));
    ol.appendChild(li);
  });
  block.appendChild(ol);

  block.appendChild(abcHeading("h4", "Letter by letter", "逐个字母"));
  const index = document.createElement("div");
  index.className = "pr-index";
  index.setAttribute("aria-label", "Jump to a letter");
  block.appendChild(index);

  [[true, "Vowels", "元音"], [false, "Consonants", "辅音"]].forEach(([vowel, en, zh]) => {
    const h = abcHeading("h5", en, zh);
    h.className = "pr-group";
    block.appendChild(h);
    PRON_RULES.filter(x => !!x.vowel === vowel).forEach(({ L, r }) => {
      const row = document.createElement("div");
      row.className = "pr-row";
      const lb = speakButton("abc-letter pr-letter", letterSay(L), b => { b.textContent = L === "ß" ? "ß" : L + L.toLowerCase(); b.title = "Tap to hear the letter"; });
      const rules = document.createElement("div");
      rules.className = "pr-rules";
      r.forEach(([wEn, wZh, sEn, sZh, ex]) => {
        const rule = document.createElement("div");
        rule.className = "pr-rule";
        const where = document.createElement("div");
        where.className = "pr-where";
        where.textContent = wEn;
        if (wZh.replace(/、/g, ", ") !== wEn) where.appendChild(zhx("span", wZh, "zh-cell"));
        const sound = document.createElement("div");
        sound.className = "pr-sound";
        const arrow = document.createElement("span");
        arrow.className = "pr-arrow";
        arrow.textContent = "→ ";
        const se = document.createElement("span");
        se.innerHTML = sEn;
        sound.append(arrow, se, zhx("span", sZh, "zh-cell"));
        rule.append(where, sound, prExamples(ex));
        rules.appendChild(rule);
      });
      row.append(lb, rules);
      block.appendChild(row);

      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "pr-jump" + (vowel ? " v" : "");
      jump.textContent = L;
      jump.addEventListener("click", () => {
        row.scrollIntoView({ behavior: "smooth", block: "start" });
        row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
      });
      index.appendChild(jump);
    });
  });
  return block;
}

function renderAlphabet() {
  const root = document.createElement("div");
  root.className = "abc";
  if (typeof ALPHABET === "undefined") { root.textContent = "Alphabet failed to load."; return root; }

  /* --- the letters --- */
  const lettersBlock = document.createElement("div");
  lettersBlock.className = "block";
  lettersBlock.dataset.nav = "Letters|字母";
  lettersBlock.appendChild(abcHeading("h3", "The 30 letters", "30 个字母"));
  const tip = document.createElement("p");
  tip.className = "abc-tip";
  tip.innerHTML = "Tap a letter to hear its name, a word to hear the word. The name in quotes is how you'd say the letter when spelling.";
  tip.appendChild(zhx("span", "点击字母听字母名称，点击单词听单词。引号里是拼写时字母的读法。", "zh-cell"));
  lettersBlock.appendChild(tip);

  const playBar = document.createElement("div");
  playBar.className = "abc-bar";
  const playAll = document.createElement("button");
  playAll.type = "button";
  playAll.className = "pill";
  playAll.textContent = "▶ Play the alphabet";
  playBar.appendChild(playAll);
  lettersBlock.appendChild(playBar);

  const grid = document.createElement("div");
  grid.className = "abc-grid";
  const letterBtns = [];
  ALPHABET.forEach(([L, name, ipa, en, zh, ex]) => {
    const card = document.createElement("div");
    card.className = "abc-card";
    const top = document.createElement("div");
    top.className = "abc-top";
    const lb = speakButton("abc-letter", letterSay(L), b => {
      b.textContent = L === "ß" ? "ß" : L + L.toLowerCase();
      b.title = "Tap to hear the letter";
    });
    letterBtns.push(lb);
    const nm = document.createElement("span");
    nm.className = "abc-name";
    nm.innerHTML = "“" + name + "” <small>/" + ipa + "/</small>";
    top.append(lb, nm);
    const how = document.createElement("div");
    how.className = "abc-how";
    how.innerHTML = en;
    how.appendChild(zhx("div", zh, "zh-cell"));
    const exs = document.createElement("div");
    exs.className = "abc-exs";
    ex.forEach(w => exs.appendChild(abcWord("abc-word", w)));
    card.append(top, how, exs);
    grid.appendChild(card);
  });
  lettersBlock.appendChild(grid);
  root.appendChild(lettersBlock);
  if (typeof PRON_RULES !== "undefined") root.appendChild(renderPronRules());

  let stopAll = null;
  const resetPlay = () => { stopAll = null; playAll.textContent = "▶ Play the alphabet"; };
  playAll.addEventListener("click", () => {
    if (stopAll) { stopAll(); resetPlay(); return; }
    playAll.textContent = "■ Stop";
    stopAll = playSequence(ALPHABET.map(([L], i) => ({ text: letterSay(L), el: letterBtns[i], scroll: true })), 350, resetPlay);
  });

  /* --- letter combinations (the same rules as the sound key in ⑦) --- */
  if (typeof SOUND_RULES !== "undefined") {
    const combo = document.createElement("div");
    combo.className = "block";
    combo.dataset.nav = "Combinations|字母组合";
    combo.appendChild(abcHeading("h3", "Letter combinations", "字母组合"));
    const p = document.createElement("p");
    p.className = "abc-tip";
    p.innerHTML = "Some letters team up into one sound. These are the ones to know; every other letter is read as above. <b>Every letter is spoken</b>: there's no silent e.";
    p.appendChild(zhx("span", "有些字母组合起来只发一个音。需要记住的就是下面这些，其余字母都按上面的读法。<b>每个字母都要读出来</b>：德语没有不发音的 e。", "zh-cell"));
    combo.appendChild(p);
    const ct = renderTable({
      caption: "Letters → sounds", head: ["Letters", "Sounds like", "Examples (tap)"],
      rows: SOUND_RULES.map(r => ["<b>" + r.label + "</b>", r.sounds, ""])
    });
    ct.querySelectorAll("tbody tr").forEach((tr, i) => {
      const td = tr.lastElementChild;
      td.textContent = "";
      td.appendChild(prExamples(SOUND_RULES[i].examples));
    });
    combo.appendChild(ct);
    root.appendChild(combo);
  }

  /* --- German and pinyin (shown only with 中文 on) --- */
  if (typeof PINYIN !== "undefined") {
    const py = document.createElement("div");
    py.className = "block zhx";
    py.dataset.nav = "|拼音对照";
    py.lang = "zh-Hans";
    const h = document.createElement("h3");
    h.textContent = "德语发音 ↔ 汉语拼音";
    py.appendChild(h);
    const p = document.createElement("p");
    p.className = "abc-tip";
    p.textContent = "会说中文的话，很多德语发音你已经会了。下表是可以直接用拼音来记的音，以及拼音里没有、需要专门练的音。";
    py.appendChild(p);
    const t = renderTable({ caption: "对照表", head: ["德语", "拼音", "说明", "德语例词", "拼音例字"], speakCol: 3, rows: PINYIN, noZh: true });
    py.appendChild(t);
    root.appendChild(py);
  }

  /* --- spell any word --- */
  const spell = document.createElement("div");
  spell.className = "block";
  spell.dataset.nav = "Spell it|拼读";
  spell.appendChild(abcHeading("h3", "Spell it", "拼读"));
  const sp = document.createElement("p");
  sp.className = "abc-tip";
  sp.innerHTML = "Germans spell names on the phone all the time: <i>Wie schreibt man das?</i> (How do you spell that?). Type a word, your name for example, and hear it spelled letter by letter.";
  sp.appendChild(zhx("span", "德国人打电话时经常要拼读名字：<i>Wie schreibt man das?</i>（这个怎么拼？）。输入一个词，比如你的名字，听它一个字母一个字母地拼出来。", "zh-cell"));
  spell.appendChild(sp);
  const sRow = document.createElement("div");
  sRow.className = "abc-bar";
  const sIn = document.createElement("input");
  sIn.type = "text";
  sIn.className = "dict-search abc-spell-in";
  sIn.placeholder = "e.g. Müller";
  sIn.value = "Müller";
  sIn.setAttribute("aria-label", "Word to spell");
  sIn.autocomplete = "off";
  sIn.spellcheck = false;
  const sBtn = document.createElement("button");
  sBtn.type = "button";
  sBtn.className = "pill";
  sBtn.textContent = "🔤 Spell it";
  sRow.append(sIn, sBtn);
  const tiles = document.createElement("div");
  tiles.className = "abc-tiles";
  spell.append(sRow, tiles);
  root.appendChild(spell);
  const doSpell = () => {
    const letters = [...sIn.value].filter(c => /\p{L}/u.test(c)).slice(0, 30);
    tiles.innerHTML = "";
    if (!letters.length) return;
    const items = letters.map(c => {
      const t = document.createElement("span");
      t.className = "abc-tile";
      t.textContent = c === "ß" ? "ß" : c.toUpperCase();
      tiles.appendChild(t);
      return { text: letterSay(c === "ß" ? "ß" : c.toUpperCase()), el: t };
    });
    playSequence(items, 220, () => speak(sIn.value.trim()));
  };
  sBtn.addEventListener("click", doSpell);
  sIn.addEventListener("keydown", e => { if (e.key === "Enter") doSpell(); });

  /* --- practice: read words aloud --- */
  const prac = document.createElement("div");
  prac.className = "block";
  prac.dataset.nav = "Word practice|单词练习";
  prac.appendChild(abcHeading("h3", "Practice: read it aloud", "练习：大声读出来"));
  const pp = document.createElement("p");
  pp.className = "abc-tip";
  pp.textContent = "300 words in 22 groups, matching the rules above. Pick a group (or 🔀 Mixed), read the word out loud yourself first, then tap Check to hear it and see what it means. All the words of the group are listed below, with their meaning: tap one to hear it.";
  pp.appendChild(zhx("span", "300 个单词，分成 22 组，和上面的发音规律对应。选一组（或“🔀 随机”），先自己大声读出这个词，再点“Check”听正确读音并看意思。下面列出这一组的所有单词和意思，点击可以听读音。", "zh-cell"));
  prac.appendChild(pp);
  const chips = document.createElement("div");
  chips.className = "chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Sound to practise");
  // "Mixed": every word (not the tongue twisters), each remembering its sound group
  const seenMix = new Set();
  const MIX = { id: "mix", en: "🔀 Mixed", zh: "随机", mix: true, words: [] };
  ABC_PRACTICE.forEach(g => {
    if (g.id === "twist") return;
    g.words.forEach(w => { if (!seenMix.has(w[0])) { seenMix.add(w[0]); MIX.words.push(w); w.group = g; } });
  });
  let group = ABC_PRACTICE[0], order = [], pos = 0;
  const chipEls = ABC_PRACTICE.concat([MIX]).map(g => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (g === group ? " active" : "");
    c.setAttribute("aria-pressed", String(g === group));
    c.textContent = g.en;
    if (g.zh) c.appendChild(zhx("span", "", "abc-chip-zh")).textContent = " " + g.zh;
    c.addEventListener("click", () => {
      group = g;
      chipEls.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
      startGroup();
    });
    chips.appendChild(c);
    return c;
  });
  prac.appendChild(chips);

  const flash = document.createElement("div");
  flash.className = "abc-flash";
  const fCount = document.createElement("div");
  fCount.className = "abc-count";
  const fWord = document.createElement("div");
  fWord.className = "abc-big";
  fWord.lang = "de";
  const fMean = document.createElement("div");
  fMean.className = "abc-reveal";
  const fBtns = document.createElement("div");
  fBtns.className = "abc-bar";
  const check = document.createElement("button");
  check.type = "button";
  check.className = "pill";
  check.textContent = "🔊 Check";
  const next = document.createElement("button");
  next.type = "button";
  next.className = "pill";
  next.textContent = "Next →";
  fBtns.append(check, next);
  flash.append(fCount, fWord, fMean, fBtns);
  prac.appendChild(flash);

  const list = document.createElement("div");
  list.className = "abc-list";
  prac.appendChild(list);
  root.appendChild(prac);

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function showCard() {
    const w = group.words[order[pos]];
    const [de, en, zh] = w;
    fCount.textContent = (pos + 1) + " / " + order.length + (group.mix && w.group ? " · " + w.group.en : "");
    fWord.textContent = de;
    fWord.classList.toggle("abc-long", de.length > 24);
    fMean.innerHTML = "";
    fMean.hidden = true;
    const e = document.createElement("span"); e.textContent = en;
    fMean.appendChild(e);
    if (zh) fMean.appendChild(zhx("span", "", "abc-zh")).textContent = " · " + zh;
  }
  function startGroup() {
    order = shuffle(group.words.map((_, i) => i));
    pos = 0;
    showCard();
    list.innerHTML = "";
    if (group.mix) {
      const n = document.createElement("p");
      n.className = "abc-tip";
      n.textContent = group.words.length + " words from all the sound groups, in random order.";
      n.appendChild(zhx("span", "从所有发音分组中随机抽取的 " + group.words.length + " 个词。", "zh-cell"));
      list.appendChild(n);
      return;
    }
    group.words.forEach(w => list.appendChild(abcWord("abc-word", w)));
  }
  check.addEventListener("click", () => {
    fMean.hidden = false;
    clearSpeaking();
    fWord.classList.add("speaking");
    speak(group.words[order[pos]][0], null, () => fWord.classList.remove("speaking"));
  });
  next.addEventListener("click", () => { pos = (pos + 1) % order.length; if (pos === 0) shuffle(order); showCard(); });
  startGroup();

  /* --- practice: listen and pick --- */
  const quiz = document.createElement("div");
  quiz.className = "block";
  quiz.dataset.nav = "Listening quiz|听音辨词";
  quiz.appendChild(abcHeading("h3", "Practice: which word did you hear?", "练习：你听到的是哪个词？"));
  const qp = document.createElement("p");
  qp.className = "abc-tip";
  qp.textContent = "Each pair differs in just one sound (schon / schön, Bett / Beet). Listen, then tap the word you heard.";
  qp.appendChild(zhx("span", "每组两个词只差一个音（schon / schön、Bett / Beet）。听一遍，然后点你听到的那个词。", "zh-cell"));
  quiz.appendChild(qp);
  const qBar = document.createElement("div");
  qBar.className = "abc-bar";
  const again = document.createElement("button");
  again.type = "button";
  again.className = "pill";
  again.textContent = "🔁 Hear it again";
  const score = document.createElement("span");
  score.className = "abc-score";
  score.setAttribute("aria-live", "polite");
  qBar.append(again, score);
  const opts = document.createElement("div");
  opts.className = "abc-opts";
  const qNext = document.createElement("button");
  qNext.type = "button";
  qNext.className = "pill abc-qnext";
  qNext.textContent = "Next pair →";
  quiz.append(qBar, opts, qNext);
  root.appendChild(quiz);

  let right = 0, tries = 0, target = null, answered = false, pairOrder = shuffle(ABC_PAIRS.map((_, i) => i)), pairPos = -1;
  const showScore = () => { score.textContent = tries ? right + " / " + tries + " right" : ""; if (tries) score.appendChild(zhx("span", "", "")).textContent = "（答对 " + right + " / " + tries + "）"; };
  function newPair() {
    pairPos = (pairPos + 1) % pairOrder.length;
    if (pairPos === 0) shuffle(pairOrder);
    const pair = shuffle(ABC_PAIRS[pairOrder[pairPos]].slice());
    target = pair[Math.floor(Math.random() * 2)];
    answered = false;
    qNext.hidden = true;
    opts.innerHTML = "";
    pair.forEach(w => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "abc-opt";
      const de = document.createElement("span"); de.className = "abc-de"; de.lang = "de"; de.textContent = w[0];
      const m = document.createElement("span"); m.className = "abc-mean"; m.hidden = true; m.textContent = w[1];
      if (w[2]) m.appendChild(zhx("span", "", "abc-zh")).textContent = " · " + w[2];
      b.append(de, m);
      b.addEventListener("click", () => {
        if (!answered) {
          answered = true;
          tries++;
          if (w === target) right++;
          opts.querySelectorAll(".abc-opt").forEach(x => x.classList.add("done"));
          opts.querySelectorAll(".abc-mean").forEach(x => { x.hidden = false; });
          b.classList.add(w === target ? "right" : "wrong");
          if (w !== target) opts.querySelectorAll(".abc-opt")[pair.indexOf(target)].classList.add("right");
          showScore();
          qNext.hidden = false;
          const zhOn = !document.body.classList.contains("no-zh");
          toast(w === target ? "Richtig! ✓" + (zhOn ? " 对了" : "") : "It was “" + target[0] + "”" + (zhOn ? " · 是 " + target[0] : ""));
        }
        clearSpeaking();
        speak(w[0]);
      });
      opts.appendChild(b);
    });
  }
  const play = () => { clearSpeaking(); speak(target[0]); };
  again.addEventListener("click", play);
  qNext.addEventListener("click", () => { newPair(); play(); });
  newPair();
  showScore();
  const startQuiz = document.createElement("button");
  startQuiz.type = "button";
  startQuiz.className = "pill";
  startQuiz.textContent = "▶ Start";
  qBar.prepend(startQuiz);
  again.hidden = true;
  opts.hidden = true;
  startQuiz.addEventListener("click", () => { startQuiz.remove(); again.hidden = false; opts.hidden = false; play(); });

  // jump bar: one button per section (the page is long, especially on phones)
  const nav = document.createElement("nav");
  nav.className = "abc-nav";
  nav.setAttribute("aria-label", "Sections of this page");
  [...root.children].filter(b => b.dataset.nav).forEach(b => {
    const [en, zh] = b.dataset.nav.split("|");
    const j = document.createElement("button");
    j.type = "button";
    j.className = "chip" + (en ? "" : " zhx");
    j.textContent = en;
    if (zh) j.appendChild(zhx("span", "", en ? "abc-chip-zh" : "")).textContent = (en ? " " : "") + zh;
    j.addEventListener("click", () => b.scrollIntoView({ behavior: "smooth", block: "start" }));
    nav.appendChild(j);
  });
  root.prepend(nav);

  return root;
}

/* ------------------------------------------------------------------ *
 *  GRAMMAR VS ENGLISH (data in grammar.js)
 * ------------------------------------------------------------------ */
const LEVELS = { same: "Same as English", similar: "Similar to English", different: "Different from English" };

function goToLesson(id) {
  const i = LESSONS.findIndex(l => l.id === id);
  const tab = document.querySelectorAll(".tab")[i];
  if (tab) tab.click();
}

function renderGrammar() {
  const root = document.createElement("div");
  root.className = "gram sbs";
  if (typeof GRAMMAR === "undefined") { root.textContent = "Grammar failed to load."; return root; }

  const bar = document.createElement("div");
  bar.className = "dict-bar";
  const chips = document.createElement("div");
  chips.className = "chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Section");
  let sec = "all", lvl = "all";
  const secEls = [["all", "All topics", "全部"]].concat(GRAMMAR_SECTIONS.map(([id, , en, zh]) => [id, en, zh])).map(([id, label, zh]) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip" + (id === sec ? " active" : "");
    c.setAttribute("aria-pressed", String(id === sec));
    c.textContent = label;
    if (zh) c.appendChild(zhx("span", "", "abc-chip-zh")).textContent = " " + zh;
    c.addEventListener("click", () => {
      sec = id;
      secEls.forEach(x => { x.classList.toggle("active", x === c); x.setAttribute("aria-pressed", String(x === c)); });
      apply();
    });
    chips.appendChild(c);
    return c;
  });
  bar.appendChild(chips);

  const row = document.createElement("div");
  row.className = "phr-row";
  const seg = document.createElement("span");
  seg.className = "seg";
  seg.setAttribute("role", "group");
  seg.setAttribute("aria-label", "How close to English");
  const lvlEls = [["all", "All"], ["different", "Different"], ["similar", "Similar"], ["same", "Same"]].map(([id, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-pressed", String(id === lvl));
    const n = id === "all" ? GRAMMAR.length : GRAMMAR.filter(t => t.lvl === id).length;
    b.innerHTML = (id === "all" ? "" : '<i class="dot lvl-' + id + '"></i>') + label + " " + n;
    b.addEventListener("click", () => {
      lvl = id;
      lvlEls.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      apply();
    });
    seg.appendChild(b);
    return b;
  });
  row.appendChild(seg);
  bar.appendChild(row);
  root.appendChild(bar);

  const sections = GRAMMAR_SECTIONS.map(([id, de, en]) => {
    const el = document.createElement("section");
    el.className = "gram-sec";
    const h = document.createElement("h3");
    h.className = "phr-title";
    const a = document.createElement("span"); a.textContent = de;
    const b = document.createElement("small"); b.textContent = en;
    h.append(a, b);
    const zt = zhTitle(de) || zhTitleText(GRAMMAR_SECTIONS.find(x => x[0] === id)[3]); if (zt) h.appendChild(zt);
    el.appendChild(h);
    root.appendChild(el);
    return { id, el, topics: [] };
  });

  GRAMMAR.forEach((t, i) => {
    const card = document.createElement("article");
    card.className = "block gram-topic";

    const h = document.createElement("h3");
    const num = document.createElement("span"); num.className = "num"; num.textContent = String(i + 1);
    const title = document.createElement("span"); title.className = "gram-name"; title.textContent = t.de;
    const sub = document.createElement("small"); sub.textContent = t.en;
    const badge = document.createElement("span"); badge.className = "lvl lvl-" + t.lvl; badge.textContent = LEVELS[t.lvl];
    h.append(num, title, sub);
    const zt = zhTitle(t.de) || zhTitleText(t.zh); if (zt) h.appendChild(zt);
    h.appendChild(badge);
    card.appendChild(h);

    const cmp = document.createElement("div");
    cmp.className = "gram-cmp";
    const gz = t.deZh ? { de: t.deZh, en: t.enZh } : zhOf("grammar", t.de);
    [["de", "Deutsch", t.deRule], ["en", "English", t.enRule]].forEach(([cls, label, html]) => {
      const side = document.createElement("div");
      side.className = "gram-side gram-" + cls;
      const l = document.createElement("div"); l.className = "side-lbl"; l.textContent = label;
      const body = document.createElement("div"); body.innerHTML = html;
      side.append(l, body);
      if (gz && gz[cls]) side.appendChild(zhx("div", gz[cls], "zh-body"));
      cmp.appendChild(side);
    });
    card.appendChild(cmp);

    (t.tables || (t.table ? [t.table] : [])).forEach(tb => {
      if (tb.zh && HAS_ZH) Object.assign(ZH.cells, tb.zh);
      card.appendChild(renderTable(tb));
    });
    t.ex.forEach(([de, en, note, zh, noteZh]) => card.appendChild(renderExample({ de, en, note, zh: zh || zhSentence(de), noteZh })));

    if (t.trap) {
      const trap = document.createElement("div");
      trap.className = "gram-trap";
      const l = document.createElement("span"); l.className = "side-lbl"; l.textContent = "Typical mistake";
      const wrong = document.createElement("s"); wrong.textContent = "✗ " + t.trap[0];
      const arrow = document.createElement("span"); arrow.className = "sim-arrow"; arrow.textContent = "→";
      const right = speakButton("gram-right", t.trap[1], b => { b.textContent = "✓ " + t.trap[1]; });
      trap.append(l, wrong, arrow, right);
      card.appendChild(trap);
    }
    if (t.more) {
      const l = LESSONS.find(x => x.id === t.more);
      if (l) {
        const go = document.createElement("button");
        go.type = "button";
        go.className = "gram-more";
        go.textContent = "More practice in " + l.nav + " →";
        go.addEventListener("click", () => goToLesson(t.more));
        card.appendChild(go);
      }
    }
    const s = sections.find(x => x.id === t.sec);
    s.el.appendChild(card);
    s.topics.push({ t, card });
  });

  function apply() {
    sections.forEach(s => {
      let any = false;
      s.topics.forEach(({ t, card }) => {
        const ok = (sec === "all" || t.sec === sec) && (lvl === "all" || t.lvl === lvl);
        card.hidden = !ok;
        if (ok) any = true;
      });
      s.el.hidden = !any;
    });
  }
  apply();
  return root;
}

/* ------------------------------------------------------------------ *
 *  SENTENCE PATTERNS (data in patterns.js)
 * ------------------------------------------------------------------ */
function patSlotLabel(slot) {
  const [kind, text, label] = slot;
  const [zh, en] = label ? label.split("|") : PATTERN_SLOTS[kind];
  return { kind, text: text || "", zh: zh || "", en: en || "" };
}

// a formula as a row of coloured boxes joined by +
function renderFormula(f) {
  const row = document.createElement("div");
  row.className = "pat-f";
  f.forEach((slot, i) => {
    const s = patSlotLabel(slot);
    if (s.kind === "X" && /^[?!,.]$/.test(s.text)) {   // punctuation: no box
      const p = document.createElement("span");
      p.className = "pat-punct";
      p.textContent = s.text;
      row.appendChild(p);
      return;
    }
    if (i > 0 && !(f[i - 1][0] === "X" && /^[,]$/.test(f[i - 1][1] || ""))) {
      const plus = document.createElement("span");
      plus.className = "pat-plus";
      plus.textContent = "+";
      row.appendChild(plus);
    }
    const box = document.createElement("span");
    box.className = "pat-slot pat-" + s.kind;
    const main = document.createElement("span");
    main.className = "pat-main";
    if (s.text) { main.lang = "de"; main.textContent = s.text; }
    else { main.classList.add("pat-role"); main.textContent = s.en; }
    box.appendChild(main);
    if (s.text && s.en) {
      const en = document.createElement("span");
      en.className = "pat-lbl";
      en.textContent = s.en;
      box.appendChild(en);
    }
    if (s.zh) box.appendChild(zhx("span", "", "pat-lbl pat-lbl-zh")).textContent = s.zh;
    row.appendChild(box);
  });
  return row;
}

// the formula as one line of text, in English and in Chinese
function formulaText(f, lang) {
  return f.map(slot => {
    const s = patSlotLabel(slot);
    return s.text || (lang === "zh" ? s.zh : s.en);
  }).filter(Boolean).join(" + ").replace(/ \+ ([?!,])/g, "$1").replace(/, \+ /g, ", ");
}

function renderPatterns() {
  const root = document.createElement("div");
  root.className = "pat";
  if (typeof PATTERNS === "undefined") { root.textContent = "Sentence patterns failed to load."; return root; }

  // all formulas at a glance
  const all = document.createElement("details");
  all.className = "block pat-all";
  all.open = true;
  const sum = document.createElement("summary");
  sum.textContent = "All " + PATTERNS.length + " formulas at a glance";
  sum.appendChild(zhx("span", "", "zh-inline")).textContent = "全部公式速查";
  all.appendChild(sum);
  const cards = [];
  PATTERN_GROUPS.forEach(([gid, , gen, gzh]) => {
    const h = document.createElement("h4");
    h.textContent = gen;
    h.appendChild(zhx("span", "", "zh-inline")).textContent = gzh;
    all.appendChild(h);
    const ol = document.createElement("ol");
    ol.className = "pat-list";
    PATTERNS.forEach((p, i) => {
      if (p.g !== gid) return;
      const li = document.createElement("li");
      li.value = i + 1;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pat-jump";
      const ft = document.createElement("span");
      ft.className = "pat-ftext";
      ft.textContent = formulaText(p.f, "en");
      b.appendChild(ft);
      b.appendChild(zhx("span", "", "pat-ftext-zh")).textContent = formulaText(p.f, "zh");
      const e = document.createElement("span");
      e.className = "pat-ex1";
      e.lang = "de";
      e.textContent = p.ex[0][0];
      b.appendChild(e);
      b.addEventListener("click", () => cards[i].scrollIntoView({ behavior: "smooth", block: "start" }));
      li.appendChild(b);
      ol.appendChild(li);
    });
    all.appendChild(ol);
  });
  root.appendChild(all);

  // jump bar to the groups
  const nav = document.createElement("nav");
  nav.className = "abc-nav";
  nav.setAttribute("aria-label", "Groups of patterns");
  const secs = {};
  PATTERN_GROUPS.forEach(([gid, , gen, gzh]) => {
    const j = document.createElement("button");
    j.type = "button";
    j.className = "chip";
    j.textContent = gen;
    j.appendChild(zhx("span", "", "abc-chip-zh")).textContent = " " + gzh;
    j.addEventListener("click", () => secs[gid].scrollIntoView({ behavior: "smooth", block: "start" }));
    nav.appendChild(j);
  });
  root.appendChild(nav);

  PATTERN_GROUPS.forEach(([gid, gde, gen, gzh]) => {
    const sec = document.createElement("section");
    sec.className = "pat-sec";
    const h = document.createElement("h3");
    h.className = "phr-title";
    const a = document.createElement("span"); a.textContent = gde;
    const b = document.createElement("small"); b.textContent = gen;
    h.append(a, b);
    const zt = zhTitleText(gzh); if (zt) h.appendChild(zt);
    sec.appendChild(h);
    secs[gid] = sec;
    root.appendChild(sec);
  });

  PATTERNS.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "block pat-card";
    const h = document.createElement("h3");
    const num = document.createElement("span"); num.className = "num"; num.textContent = String(i + 1);
    h.append(num, document.createTextNode(p.t));
    h.appendChild(zhx("small", "", "zh-inline")).textContent = p.tz;
    card.appendChild(h);
    card.appendChild(renderFormula(p.f));
    const n = document.createElement("div");
    n.className = "pat-note";
    n.innerHTML = p.n;
    n.appendChild(zhx("div", p.nz, "zh-body"));
    card.appendChild(n);
    if (p.table) {
      if (p.table.zh && HAS_ZH) Object.assign(ZH.cells, p.table.zh);
      card.appendChild(renderTable(p.table));
    }
    p.ex.forEach(([de, en, zh]) => card.appendChild(renderExample({ de, en, zh })));
    cards[i] = card;
    secs[p.g].appendChild(card);
  });
  return root;
}

function renderLesson(lesson) {
  if (activeStop) activeStop();
  app.innerHTML = "";
  const sec = document.createElement("section");
  sec.className = "lesson";

  const h2 = document.createElement("h2");
  h2.textContent = lesson.title;
  sec.appendChild(h2);

  const intro = document.createElement("p");
  intro.className = "intro";
  intro.textContent = lesson.intro;
  sec.appendChild(intro);
  const iz = zhOf("intros", lesson.id);
  if (iz) sec.appendChild(zhx("p", iz, "intro zh-intro"));

  let card = null;
  lesson.blocks.forEach(b => {
    if (b.type === "rule") {
      card = document.createElement("div");
      card.className = "block rule";
      const h3 = document.createElement("h3");
      if (b.num) { const n = document.createElement("span"); n.className = "num"; n.textContent = b.num; h3.appendChild(n); }
      h3.appendChild(document.createTextNode(b.title));
      const rz = zhOf("rules", b.title);
      if (rz) h3.appendChild(zhx("small", rz.t, "zh-inline"));
      card.appendChild(h3);
      const body = document.createElement("div");
      body.className = "body";
      body.innerHTML = b.body;
      if (rz) body.appendChild(zhx("div", rz.b, "zh-body"));
      card.appendChild(body);
      sec.appendChild(card);
    } else if (b.type === "ex") {
      (card || sec).appendChild(renderExample(b));
    } else if (b.type === "table") {
      (card || sec).appendChild(renderTable(b));
    } else if (b.type === "dict") {
      sec.appendChild(renderDictionary());
    } else if (b.type === "grammar") {
      sec.appendChild(renderGrammar());
    } else if (b.type === "phrases") {
      sec.appendChild(renderPhrases());
    } else if (b.type === "alphabet") {
      sec.appendChild(renderAlphabet());
    } else if (b.type === "alltag") {
      sec.appendChild(renderPhrases({ groups: typeof ALLTAG !== "undefined" ? ALLTAG : null }));
    } else if (b.type === "patterns") {
      sec.appendChild(renderPatterns());
    } else if (b.type === "similar") {
      (card || sec).appendChild(renderSimilar());
    }
  });

  app.appendChild(sec);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clearSpeaking() {
  document.querySelectorAll(".speaking").forEach(e => e.classList.remove("speaking"));
}

function toast(msg, ms = 2600) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), ms);
}

/* ------------------------------------------------------------------ *
 *  TABS + INIT
 * ------------------------------------------------------------------ */
function buildTabs() {
  LESSONS.forEach((l, i) => {
    const b = document.createElement("button");
    b.className = "tab" + (i === 0 ? " active" : "");
    b.textContent = l.nav;
    b.addEventListener("click", () => {
      synth && synth.cancel();
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      b.classList.add("active");
      renderLesson(l);
      location.hash = l.id;
    });
    tabsEl.appendChild(b);
  });
}

function start() {
  buildTabs();
  const hash = location.hash.replace("#", "");
  const idx = Math.max(0, LESSONS.findIndex(l => l.id === hash));
  const start = idx >= 0 && hash ? idx : 0;
  document.querySelectorAll(".tab").forEach((t, i) => t.classList.toggle("active", i === start));
  renderLesson(LESSONS[start]);

  const speedBtn = document.getElementById("speedBtn");
  speedBtn.addEventListener("click", () => {
    slow = !slow;
    speedBtn.setAttribute("aria-pressed", String(slow));
    speedBtn.textContent = slow ? "🐢 Slow ✓" : "🐢 Slow";
    toast(slow ? "Slow speech on" : "Normal speed");
  });

  // 中文 on/off (remembered); on by default
  const zhBtn = document.getElementById("zhBtn");
  let showZh = true;
  try { showZh = localStorage.getItem("showZh") !== "0"; } catch (e) {}
  const setZh = on => {
    showZh = on;
    document.body.classList.toggle("no-zh", !on);
    zhBtn.setAttribute("aria-pressed", String(on));
    zhBtn.textContent = on ? "中文 ✓" : "中文";
    try { localStorage.setItem("showZh", on ? "1" : "0"); } catch (e) {}
  };
  setZh(showZh);
  zhBtn.addEventListener("click", () => { setZh(!showZh); toast(showZh ? "中文翻译：开" : "中文翻译：关"); });

  pickVoice();
  if (synth) synth.onvoiceschanged = pickVoice;
}

document.addEventListener("DOMContentLoaded", start);
