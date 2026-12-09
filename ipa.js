/* IPA (standard German pronunciation) for every ⑤ Dictionary headword, keyed by the entry's German word.
   Conventions as in Duden/Wiktionary: ˈ before the stressed syllable, ː long vowel, ɐ for -er and a vowel-like r,
   n̩ for a syllabic n, ̯ for the second half of a diphthong; the glottal stop before a first vowel is left out. */

"use strict";

const IPA = {
  // phrases
  "Hallo": "haˈloː", "Guten Morgen": "ˈɡuːtn̩ ˈmɔʁɡn̩", "Guten Tag": "ˈɡuːtn̩ ˈtaːk", "Guten Abend": "ˈɡuːtn̩ ˈaːbn̩t",
  "Gute Nacht": "ˈɡuːtə ˈnaxt", "Tschüss": "t͡ʃʏs", "Auf Wiedersehen": "aʊ̯f ˈviːdɐˌzeːən", "Danke": "ˈdaŋkə",
  "Bitte": "ˈbɪtə", "Entschuldigung": "ɛntˈʃʊldɪɡʊŋ", "Wie geht's?": "viː ˈɡeːt͡s", "Es tut mir leid": "ɛs ˈtuːt miːɐ̯ ˈlaɪ̯t",
  "Alles klar": "ˈaləs ˈklaːɐ̯", "Keine Ahnung": "ˈkaɪ̯nə ˈaːnʊŋ", "Prost": "pʁoːst",
  // little words
  "der, die, das": "deːɐ̯, diː, das", "ein, eine": "aɪ̯n, ˈaɪ̯nə", "kein": "kaɪ̯n", "ich": "ɪç", "du": "duː", "er": "eːɐ̯",
  "sie": "ziː", "es": "ɛs", "wir": "viːɐ̯", "ihr": "iːɐ̯", "Sie": "ziː", "man": "man", "mein": "maɪ̯n", "dein": "daɪ̯n",
  "und": "ʊnt", "oder": "ˈoːdɐ", "aber": "ˈaːbɐ", "denn": "dɛn", "weil": "vaɪ̯l", "dass": "das", "wenn": "vɛn", "ob": "ɔp",
  "nicht": "nɪçt", "ja": "jaː", "nein": "naɪ̯n", "doch": "dɔx", "in": "ɪn", "mit": "mɪt", "auf": "aʊ̯f", "für": "fyːɐ̯",
  "von": "fɔn", "zu": "t͡suː", "an": "an", "nach": "naːx", "aus": "aʊ̯s", "bei": "baɪ̯", "ohne": "ˈoːnə", "um": "ʊm",
  "was": "vas", "wer": "veːɐ̯", "wie": "viː", "wo": "voː", "woher": "voˈheːɐ̯", "wohin": "voˈhɪn", "wann": "van",
  "warum": "vaˈʁʊm", "etwas": "ˈɛtvas", "nichts": "nɪçt͡s", "alle": "ˈalə",
  // adverbs
  "hier": "hiːɐ̯", "dort": "dɔʁt", "jetzt": "jɛt͡st", "heute": "ˈhɔɪ̯tə", "morgen": "ˈmɔʁɡn̩", "gestern": "ˈɡɛstɐn",
  "immer": "ˈɪmɐ", "nie": "niː", "oft": "ɔft", "manchmal": "ˈmançmaːl", "schon": "ʃoːn", "noch": "nɔx", "auch": "aʊ̯x",
  "nur": "nuːɐ̯", "sehr": "zeːɐ̯", "gern": "ɡɛʁn", "vielleicht": "fiˈlaɪ̯çt", "bald": "balt", "wieder": "ˈviːdɐ",
  "zusammen": "t͡suˈzamən", "leider": "ˈlaɪ̯dɐ", "dann": "dan", "natürlich": "naˈtyːɐ̯lɪç", "genau": "ɡəˈnaʊ̯", "gleich": "ɡlaɪ̯ç",
  // adjectives
  "gut": "ɡuːt", "schlecht": "ʃlɛçt", "viel": "fiːl", "wenig": "ˈveːnɪç", "ganz": "ɡant͡s", "groß": "ɡʁoːs", "klein": "klaɪ̯n",
  "neu": "nɔɪ̯", "alt": "alt", "jung": "jʊŋ", "lang": "laŋ", "kurz": "kʊʁt͡s", "schön": "ʃøːn", "warm": "vaʁm", "kalt": "kalt",
  "heiß": "haɪ̯s", "schnell": "ʃnɛl", "langsam": "ˈlaŋzaːm", "richtig": "ˈʁɪçtɪç", "falsch": "falʃ", "wichtig": "ˈvɪçtɪç",
  "einfach": "ˈaɪ̯nfax", "schwer": "ʃveːɐ̯", "leicht": "laɪ̯çt", "müde": "ˈmyːdə", "krank": "kʁaŋk", "glücklich": "ˈɡlʏklɪç",
  "teuer": "ˈtɔɪ̯ɐ", "billig": "ˈbɪlɪç", "früh": "fʁyː", "spät": "ʃpɛːt", "fertig": "ˈfɛʁtɪç", "laut": "laʊ̯t", "voll": "fɔl",
  "frei": "fʁaɪ̯", "nett": "nɛt", "lecker": "ˈlɛkɐ",
  // nouns
  "Mann": "man", "Frau": "fʁaʊ̯", "Kind": "kɪnt", "Familie": "faˈmiːli̯ə", "Mutter": "ˈmʊtɐ", "Vater": "ˈfaːtɐ",
  "Freund": "fʁɔɪ̯nt", "Freundin": "ˈfʁɔɪ̯ndɪn", "Mensch": "mɛnʃ", "Leute": "ˈlɔɪ̯tə", "Haus": "haʊ̯s", "Wohnung": "ˈvoːnʊŋ",
  "Zimmer": "ˈt͡sɪmɐ", "Stadt": "ʃtat", "Land": "lant", "Straße": "ˈʃtʁaːsə", "Arbeit": "ˈaʁbaɪ̯t", "Schule": "ˈʃuːlə",
  "Geld": "ɡɛlt", "Zeit": "t͡saɪ̯t", "Tag": "taːk", "Woche": "ˈvɔxə", "Monat": "ˈmoːnat", "Jahr": "jaːɐ̯", "Stunde": "ˈʃtʊndə",
  "Minute": "miˈnuːtə", "Uhr": "uːɐ̯", "Morgen": "ˈmɔʁɡn̩", "Abend": "ˈaːbn̩t", "Nacht": "naxt", "Wasser": "ˈvasɐ",
  "Brot": "bʁoːt", "Kaffee": "ˈkafe", "Bier": "biːɐ̯", "Essen": "ˈɛsn̩", "Auto": "ˈaʊ̯to", "Zug": "t͡suːk", "Bus": "bʊs",
  "Bahnhof": "ˈbaːnhoːf", "Buch": "buːx", "Sprache": "ˈʃpʁaːxə", "Wort": "vɔʁt", "Frage": "ˈfʁaːɡə", "Antwort": "ˈantvɔʁt",
  "Name": "ˈnaːmə", "Problem": "pʁoˈbleːm", "Idee": "iˈdeː", "Spaß": "ʃpaːs", "Lust": "lʊst", "Hund": "hʊnt",
  "Katze": "ˈkat͡sə", "Handy": "ˈhɛndi", "Tisch": "tɪʃ", "Tür": "tyːɐ̯", "Wetter": "ˈvɛtɐ", "Weg": "veːk", "Arzt": "aːɐ̯t͡st",
  "Leben": "ˈleːbn̩", "Hand": "hant", "Kopf": "kɔp͡f", "Ding": "dɪŋ", "Beispiel": "ˈbaɪ̯ʃpiːl", "Urlaub": "ˈuːɐ̯laʊ̯p",
  // verbs
  "sein": "zaɪ̯n", "haben": "ˈhaːbn̩", "werden": "ˈveːɐ̯dn̩", "können": "ˈkœnən", "müssen": "ˈmʏsn̩", "wollen": "ˈvɔlən",
  "sollen": "ˈzɔlən", "dürfen": "ˈdʏʁfn̩", "mögen": "ˈmøːɡn̩", "machen": "ˈmaxn̩", "gehen": "ˈɡeːən", "kommen": "ˈkɔmən",
  "sagen": "ˈzaːɡn̩", "geben": "ˈɡeːbn̩", "sehen": "ˈzeːən", "wissen": "ˈvɪsn̩", "kennen": "ˈkɛnən", "finden": "ˈfɪndn̩",
  "nehmen": "ˈneːmən", "bleiben": "ˈblaɪ̯bn̩", "stehen": "ˈʃteːən", "sitzen": "ˈzɪt͡sn̩", "liegen": "ˈliːɡn̩",
  "heißen": "ˈhaɪ̯sn̩", "sprechen": "ˈʃpʁɛçn̩", "essen": "ˈɛsn̩", "trinken": "ˈtʁɪŋkn̩", "schlafen": "ˈʃlaːfn̩",
  "arbeiten": "ˈaʁbaɪ̯tn̩", "wohnen": "ˈvoːnən", "leben": "ˈleːbn̩", "lernen": "ˈlɛʁnən", "spielen": "ˈʃpiːlən",
  "kaufen": "ˈkaʊ̯fn̩", "fahren": "ˈfaːʁən", "lesen": "ˈleːzn̩", "schreiben": "ˈʃʁaɪ̯bn̩", "hören": "ˈhøːʁən",
  "verstehen": "fɛɐ̯ˈʃteːən", "brauchen": "ˈbʁaʊ̯xn̩", "denken": "ˈdɛŋkn̩", "glauben": "ˈɡlaʊ̯bn̩", "fragen": "ˈfʁaːɡn̩",
  "helfen": "ˈhɛlfn̩", "lieben": "ˈliːbn̩", "warten": "ˈvaʁtn̩", "bringen": "ˈbʁɪŋən", "beginnen": "bəˈɡɪnən",
  "aufstehen": "ˈaʊ̯fˌʃteːən", "anrufen": "ˈanˌʁuːfn̩", "einkaufen": "ˈaɪ̯nˌkaʊ̯fn̩", "gefallen": "ɡəˈfalən",
  "schmecken": "ˈʃmɛkn̩", "gehören": "ɡəˈhøːʁən", "tun": "tuːn", "laufen": "ˈlaʊ̯fn̩", "suchen": "ˈzuːxn̩",
  "bezahlen": "bəˈt͡saːlən", "kochen": "ˈkɔxn̩", "treffen": "ˈtʁɛfn̩", "vergessen": "fɛɐ̯ˈɡɛsn̩", "zeigen": "ˈt͡saɪ̯ɡn̩",
  "öffnen": "ˈœfnən", "reisen": "ˈʁaɪ̯zn̩"
};

// the symbols a learner meets in the list above: [symbol, German example, English, 中文]
const IPA_KEY = [
  ["ˈ", "ˈʃpʁɛçn̩ sprechen", "the next syllable is stressed", "后面的音节重读"],
  ["ː", "taːk Tag", "the vowel before it is long", "前面的元音是长音"],
  ["ə", "ˈbɪtə bitte", "a short, soft “uh” (unstressed e)", "轻声“呃”（不重读的 e）"],
  ["ɐ", "ˈfaːtɐ Vater", "a soft “a”: -er, and r after a long vowel", "弱化的“啊”：-er 和长元音后的 r"],
  ["n̩", "ˈmaxn̩ machen", "n as its own syllable (-en said as just “n”)", "自成音节的 n（-en 只读“n”）"],
  ["ç", "ɪç ich", "the soft ch (like h in “huge”)", "轻的 ch，像拼音 x"],
  ["x", "buːx Buch", "the throaty ch (Scottish “loch”)", "喉音 ch，像拼音 h"],
  ["ʁ", "ʁoːt rot", "the German r, at the back of the throat", "德语的 r，在喉咙后面发"],
  ["ʃ", "ʃuːlə Schule", "sh", "像拼音 sh，嘴唇撅圆"],
  ["ŋ", "laŋ lang", "ng as in “singer”", "像拼音 -ng，不单独读 g"],
  ["z", "ziː sie", "a buzzing s, as in “zoo”", "浊音 s，像英语 zoo"],
  ["v", "vas was", "German w (English v)", "德语的 w（英语的 v）"],
  ["j", "jaː ja", "German j (English y)", "德语的 j（拼音 y）"],
  ["t͡s", "t͡saɪ̯t Zeit", "z, tz: “ts”", "z、tz：读 ts（拼音 c）"],
  ["yː, ʏ", "ɡʁyːn grün", "ü (long, short)", "ü（长、短），同拼音 ü"],
  ["øː, œ", "ʃøːn schön", "ö (long, short)", "ö（长、短）"],
  ["ɛ, ɛː", "bɛt Bett", "short e and ä; long ä", "短音 e 和 ä；长音 ä"],
  ["ɪ, ʊ, ɔ", "kɪnt Kind", "short i, u, o", "短音 i、u、o"],
  ["aɪ̯, aʊ̯, ɔɪ̯", "naɪ̯n nein", "ei, au, eu/äu", "ei、au、eu/äu"]
];
