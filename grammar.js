/* Grammatik ↔ English — German grammar mapped onto English grammar, topic by topic.
   Loaded before app.js; rendered by renderGrammar() in the ⑧ Grammar vs English tab.

   GRAMMAR_SECTIONS: [id, German title, English title, Chinese title]
   GRAMMAR topic fields:
     sec      section id
     de, en   topic name in German and English
     zh       optional Chinese topic name (else ZH.titles in zh.js)
     lvl      "same" | "similar" | "different": how close German is to English here
     deRule   the German rule (HTML)
     enRule   the English rule it maps onto (HTML)
     deZh, enZh  optional Chinese of the two rules (else ZH.grammar in zh-lessons.js)
     table    optional { caption, head, rows, speakCol, zh } (or tables: a list of them) (same as a lesson table block; speakCol may be a
              column number, a list of them or "all"; zh maps its English caption, heads and cells to Chinese)
     ex       example pairs [German, English, note?, Chinese?, Chinese note?] (Chinese else from ZH.s / ZH.notes)
     trap     optional [wrong German, right German]: the typical mistake of an English speaker
     more     optional lesson id with a deeper lesson on this
*/

"use strict";

const GRAMMAR_SECTIONS = [
  ["nouns","Nomen und Artikel","Nouns and articles","名词和冠词"],
  ["pron","Pronomen","Pronouns","代词"],
  ["tense","Verbformen und Zeiten","Verb forms and tenses","动词形式和时态"],
  ["verbs","Mehr über Verben","More about verbs","动词的更多用法"],
  ["adj","Adjektive und Adverbien","Adjectives and adverbs","形容词和副词"],
  ["prep","Präpositionen","Prepositions","介词"],
  ["order","Satzbau","Word order","语序"],
  ["clauses","Sätze verbinden","Linking sentences","连接句子"],
  ["more","Zahlen, Partikeln und Wortbildung","Numbers, particles and word building","数字、语气词和构词"]
];

const GRAMMAR = [

  /* ==================== NOUNS AND ARTICLES ==================== */
  { sec: "nouns", de: "Großschreibung", en: "Capital letters", lvl: "different",
    deRule: "<b>Every noun</b> starts with a capital letter, not just names: <i>der Hund, die Liebe, das Essen</i>. The polite <b>Sie</b> (you) is capitalized too, but <i>ich</i> (I) is not.",
    enRule: "Only names, the start of a sentence and the word <b>I</b> get a capital: <i>the dog, love, food</i>.",
    ex: [
      ["Der Hund spielt mit dem Ball im Garten.","The dog is playing with the ball in the garden.","Three nouns, three capitals: a big help when reading, because you can spot the nouns at a glance."]
    ],
    trap: ["Ich habe einen hund.","Ich habe einen Hund."] },

  { sec: "nouns", de: "Genus", en: "Gender", lvl: "different",
    deRule: "Every noun is <b>masculine, feminine or neuter</b>, and the word for “the” changes with it: <b>der</b> Tisch, <b>die</b> Lampe, <b>das</b> Bett. Gender is often not logical (<i>das Mädchen</i>, the girl, is neuter), so learn every noun together with its article.",
    enRule: "Nouns have no grammatical gender: one word, <b>the</b>, for everything. <i>He</i> and <i>she</i> are only for people and animals; things are always <i>it</i>.",
    ex: [
      ["Der Tisch ist neu. Er ist aus Holz.","The table is new. It's made of wood.","der Tisch is masculine, so “it” is <b>er</b> (he). In German a table is a “he”."]
    ],
    more: "woerterbuch" },

  { sec: "nouns", de: "Genus erkennen", en: "Clues to gender", zh: "怎样判断词性", lvl: "different",
    deRule: "Many endings tell you the gender. <b>die</b>: -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, and most nouns in -e. <b>das</b>: -chen, -lein, -ment, -um, and verbs used as nouns. <b>der</b>: -er for people and tools, -ling, -ismus, and days, months and seasons. In a compound the <b>last</b> word decides.",
    enRule: "Nothing to learn: there is no gender. Endings like <i>-ness</i>, <i>-tion</i>, <i>-ism</i> only change the meaning, never the word for “the”.",
    deZh: "很多词尾可以看出词性。<b>die</b>：-ung、-heit、-keit、-schaft、-ion、-tät、-ie、-ik，以及大多数以 -e 结尾的名词。<b>das</b>：-chen、-lein、-ment、-um，以及动词变来的名词。<b>der</b>：表示人和工具的 -er、-ling、-ismus，以及星期、月份和季节。复合词的词性由<b>最后一个词</b>决定。",
    enZh: "没有要学的：英语名词没有词性。<i>-ness</i>、<i>-tion</i>、<i>-ism</i> 这类词尾只改变意思，不改变 the。",
    table: { caption: "Endings that tell the gender", head: ["Ending","Gender","Examples"], speakCol: 2,
      rows: [
        ["-ung, -heit, -keit, -schaft","die","die Wohnung, die Freiheit, die Freundschaft"],
        ["-ion, -tät, -ie, -ik","die","die Nation, die Universität, die Musik"],
        ["-chen, -lein","das","das Mädchen, das Brötchen"],
        ["-ment, -um","das","das Instrument, das Zentrum"],
        ["verb as a noun","das","das Essen, das Leben"],
        ["-er (people, tools), -ling, -ismus","der","der Lehrer, der Computer, der Frühling"],
        ["days, months, seasons","der","der Montag, der Mai, der Sommer"]
      ],
      zh: {"Endings that tell the gender":"能看出词性的词尾","Ending":"词尾","Gender":"词性","Examples":"例词","verb as a noun":"动词作名词","-er (people, tools), -ling, -ismus":"-er（人、工具）、-ling、-ismus","days, months, seasons":"星期、月份、季节"}
    },
    ex: [
      ["Die Zeitung liegt auf dem Tisch.","The newspaper is on the table.","<i>Zeitung</i> ends in -ung, so it is <b>die</b>.","报纸在桌子上。","<i>Zeitung</i> 以 -ung 结尾，所以是 <b>die</b>。"],
      ["Das Mädchen liest ein Buch.","The girl is reading a book.","-chen always makes a noun neuter, even a girl.","那个女孩在看书。","-chen 结尾的名词永远是中性，即使指女孩。"]
    ],
    trap: ["Der Zeitung ist neu.","Die Zeitung ist neu."] },

  { sec: "nouns", de: "Maskulinum: der", en: "Masculine nouns", zh: "阳性名词：der", lvl: "different",
    deRule: "Masculine nouns take <b>der</b> (Akk <b>den</b>, Dat <b>dem</b>, Gen <b>des</b> + -s); on this site they are <span class=\"art art-der\">blue</span>. Clues by <b>meaning</b>: male people and animals, days, months, seasons, times of day, weather and the points of the compass, alcoholic drinks, car makes, and nouns made from a bare verb stem (<i>der Anfang</i>). Clues by <b>ending</b>: -er for a person or tool, -ling, -ismus, -ig, -ich, -ant, -ent, -ist, -or, -eur.",
    enRule: "No masculine words for things: a table, a day, rain are all <b>it</b>. <b>he</b> is only for men, boys and male animals, and English rarely marks it in the noun (<i>actor</i>, <i>waiter</i> serve for everyone).",
    deZh: "阳性名词用 <b>der</b>（第四格 <b>den</b>，第三格 <b>dem</b>，第二格 <b>des</b> + -s）；本网站用<span class=\"art art-der\">蓝色</span>标示。按<b>意思</b>判断：男人和雄性动物、星期、月份、季节、一天中的时段、天气和方位、酒类、汽车品牌，以及由动词词干直接构成的名词（<i>der Anfang</i>）。按<b>词尾</b>判断：表示人或工具的 -er、-ling、-ismus、-ig、-ich、-ant、-ent、-ist、-or、-eur。",
    enZh: "英语里东西没有阳性：桌子、日子、雨都是 <b>it</b>。<b>he</b> 只用于男人、男孩和雄性动物，名词本身也很少区分性别（<i>actor</i>、<i>waiter</i> 男女通用）。",
    tables: [
      { caption: "When a noun is masculine", head: ["Rule","Examples","Exceptions"], speakCol: 1,
        rows: [
          ["male people and animals","der Mann, der Sohn, der Löwe","–"],
          ["days, months, seasons","der Montag, der Mai, der Winter","das Frühjahr"],
          ["times of day","der Morgen, der Mittag, der Abend","die Nacht"],
          ["weather, points of the compass","der Regen, der Schnee, der Norden","das Wetter, das Gewitter"],
          ["alcoholic drinks","der Wein, der Sekt, der Whisky","das Bier"],
          ["car makes","der BMW, der Audi, der VW","–"],
          ["noun from a bare verb stem","der Anfang, der Besuch, der Schlaf","das Spiel"],
          ["-er (a person or tool that does something)","der Lehrer, der Fahrer, der Computer","die Butter, das Fenster, das Zimmer"],
          ["-ling, -ismus","der Frühling, der Tourismus","–"],
          ["-ig, -ich","der König, der Honig, der Teppich","–"],
          ["-ant, -ent, -ist (people)","der Praktikant, der Student, der Polizist","das Talent"],
          ["-or, -eur","der Motor, der Professor, der Friseur","das Labor"]
        ],
        zh: {"When a noun is masculine":"哪些名词是阳性","male people and animals":"男人和雄性动物","days, months, seasons":"星期、月份、季节","times of day":"一天中的时段","weather, points of the compass":"天气、方位","alcoholic drinks":"酒类","car makes":"汽车品牌","noun from a bare verb stem":"由动词词干构成的名词","-er (a person or tool that does something)":"-er（做某事的人或工具）","-ant, -ent, -ist (people)":"-ant、-ent、-ist（人）","Rule":"规律","Examples":"例词","Exceptions":"例外","Noun":"名词","English":"英语"}
      },
      { caption: "16 everyday masculine nouns", head: ["Noun","English"], speakCol: 0,
        rows: [
          ["der Tag","day"],
          ["der Mann","man"],
          ["der Vater","father"],
          ["der Freund","friend"],
          ["der Tisch","table"],
          ["der Stuhl","chair"],
          ["der Hund","dog"],
          ["der Kaffee","coffee"],
          ["der Tee","tea"],
          ["der Zug","train"],
          ["der Bus","bus"],
          ["der Bahnhof","station"],
          ["der Weg","way"],
          ["der Kopf","head"],
          ["der Fuß","foot"],
          ["der Schlüssel","key"]
        ],
        zh: {"16 everyday masculine nouns":"16 个常用阳性名词","day":"天","man":"男人","father":"父亲","friend":"朋友","table":"桌子","chair":"椅子","dog":"狗","coffee":"咖啡","tea":"茶","train":"火车","bus":"公交车","station":"火车站","way":"路","head":"头","foot":"脚","key":"钥匙"}
      }
    ],
    ex: [
      ["Der Sommer war heiß, aber der Winter ist kalt.","The summer was hot, but the winter is cold.","Seasons are masculine.","夏天很热，但冬天很冷。","季节都是阳性。"],
      ["Der Lehrer und der Student trinken einen Kaffee.","The teacher and the student are having a coffee.","-er, -ent and the drink: all <b>der</b> (<i>einen</i> because it is the object).","老师和学生在喝咖啡。","-er、-ent 和饮品都是 <b>der</b>（作宾语，所以用 <i>einen</i>）。"]
    ],
    trap: ["Das Montag ist frei.","Der Montag ist frei."] },

  { sec: "nouns", de: "Femininum: die", en: "Feminine nouns", zh: "阴性名词：die", lvl: "different",
    deRule: "Feminine nouns take <b>die</b> (Akk <b>die</b>, Dat and Gen <b>der</b>; the noun never adds -s); on this site they are <span class=\"art art-die\">red</span>. Clues by <b>meaning</b>: women and female animals, numbers used as nouns, most trees, flowers and fruits, many German rivers, names of ships, planes and motorbikes. Clues by <b>ending</b>: -ung, -heit, -keit, -schaft, -ion, -tät, -ie, -ik, -ur, -enz, -anz, -ei, -in for women, and about nine in ten nouns in <b>-e</b>.",
    enRule: "<b>she</b> for women and female animals, and traditionally for ships and countries (<i>the Titanic and her crew</i>), like <i>die Titanic</i>. Female word forms are few and fading: <i>actress, waitress, lioness</i>.",
    deZh: "阴性名词用 <b>die</b>（第四格 <b>die</b>，第三格和第二格 <b>der</b>；名词本身不加 -s）；本网站用<span class=\"art art-die\">红色</span>标示。按<b>意思</b>判断：女人和雌性动物、作名词用的数字、大多数树木、花和水果、很多德国河流、船只、飞机和摩托车的名字。按<b>词尾</b>判断：-ung、-heit、-keit、-schaft、-ion、-tät、-ie、-ik、-ur、-enz、-anz、-ei、表示女性的 -in，以及大约九成以 <b>-e</b> 结尾的名词。",
    enZh: "<b>she</b> 用于女人和雌性动物，传统上也用于船只和国家（<i>the Titanic and her crew</i>），和 <i>die Titanic</i> 一样。专门的女性词形很少，而且越来越少用：<i>actress、waitress、lioness</i>。",
    tables: [
      { caption: "When a noun is feminine", head: ["Rule","Examples","Exceptions"], speakCol: 1,
        rows: [
          ["women and female animals","die Frau, die Tochter, die Kuh","das Mädchen, das Fräulein"],
          ["numbers as nouns","die Eins, die Zehn, die Million","das Hundert, das Tausend"],
          ["most trees, flowers, fruits","die Eiche, die Rose, die Banane","der Baum, der Apfel, der Pfirsich"],
          ["many German rivers","die Donau, die Elbe, die Spree","der Rhein, der Main, der Neckar"],
          ["names of ships, planes, motorbikes","die Titanic, die Boeing, die Harley","–"],
          ["-ung","die Wohnung, die Zeitung, die Übung","–"],
          ["-heit, -keit, -schaft","die Freiheit, die Möglichkeit, die Freundschaft","–"],
          ["-ion, -tät","die Information, die Nation, die Universität","der Spion"],
          ["-ie, -ik, -ur","die Familie, die Musik, die Kultur","das Genie, das Abitur"],
          ["-enz, -anz, -ei","die Konferenz, die Distanz, die Bäckerei","das Ei, der Papagei"],
          ["-in (a woman)","die Lehrerin, die Ärztin, die Freundin","das Benzin, der Termin (not this -in)"],
          ["-e (about 90 %)","die Lampe, die Straße, die Woche","der Junge, der Name, der Käse, das Ende, das Auge"],
          ["-t made from a verb","die Fahrt, die Ankunft, die Sicht","–"]
        ],
        zh: {"When a noun is feminine":"哪些名词是阴性","women and female animals":"女人和雌性动物","numbers as nouns":"作名词用的数字","most trees, flowers, fruits":"大多数树木、花和水果","many German rivers":"很多德国河流","names of ships, planes, motorbikes":"船只、飞机、摩托车的名字","-in (a woman)":"-in（女性）","-e (about 90 %)":"-e（约 90%）","-t made from a verb":"由动词构成的 -t 名词","das Benzin, der Termin (not this -in)":"das Benzin、der Termin（不是表示女性的 -in）","Rule":"规律","Examples":"例词","Exceptions":"例外","Noun":"名词","English":"英语"}
      },
      { caption: "16 everyday feminine nouns", head: ["Noun","English"], speakCol: 0,
        rows: [
          ["die Frau","woman"],
          ["die Mutter","mother"],
          ["die Stadt","town, city"],
          ["die Straße","street"],
          ["die Wohnung","flat"],
          ["die Arbeit","work"],
          ["die Schule","school"],
          ["die Zeit","time"],
          ["die Woche","week"],
          ["die Uhr","clock, watch"],
          ["die Nacht","night"],
          ["die Familie","family"],
          ["die Sprache","language"],
          ["die Frage","question"],
          ["die Tür","door"],
          ["die Hand","hand"]
        ],
        zh: {"16 everyday feminine nouns":"16 个常用阴性名词","woman":"女人","mother":"母亲","town, city":"城市","street":"街道","flat":"公寓","work":"工作","school":"学校","time":"时间","week":"星期","clock, watch":"钟、手表","night":"夜晚","family":"家庭","language":"语言","question":"问题","door":"门","hand":"手"}
      }
    ],
    ex: [
      ["Die Zeitung liegt neben der Lampe.","The newspaper is next to the lamp.","-ung and -e: both <b>die</b> (<i>der Lampe</i> is the Dativ).","报纸在台灯旁边。","-ung 和 -e 结尾：都是 <b>die</b>（<i>der Lampe</i> 是第三格）。"],
      ["Die Polizei sucht die Lehrerin.","The police are looking for the teacher.","<i>die Polizei</i> is singular in German: <i>sucht</i>.","警察在找那位女老师。","<i>die Polizei</i> 在德语里是单数：<i>sucht</i>。"]
    ],
    trap: ["Der Information ist wichtig.","Die Information ist wichtig."] },

  { sec: "nouns", de: "Neutrum: das", en: "Neuter nouns", zh: "中性名词：das", lvl: "different",
    deRule: "Neuter nouns take <b>das</b> (Akk <b>das</b>, Dat <b>dem</b>, Gen <b>des</b> + -s); on this site they are <span class=\"art art-das\">green</span>. Clues by <b>meaning</b>: young people and animals, little things (-chen, -lein, even a girl), verbs and colours used as nouns, metals, most countries and towns, letters, hotels, cafés and cinemas, fractions. Clues by <b>ending</b>: -chen, -lein, -um, -ment, -tum, -nis, -ma, -o, and Ge- for groups of things.",
    enRule: "<b>it</b> is the normal pronoun for every thing. Like German, English sometimes says <i>it</i> for a baby or a small animal (<i>The baby is hungry, it's crying</i>), just as <i>das Baby</i>.",
    deZh: "中性名词用 <b>das</b>（第四格 <b>das</b>，第三格 <b>dem</b>，第二格 <b>des</b> + -s）；本网站用<span class=\"art art-das\">绿色</span>标示。按<b>意思</b>判断：幼小的人和动物、小东西（-chen、-lein，女孩也是）、作名词用的动词和颜色、金属、大多数国家和城市、字母、酒店、咖啡馆和电影院、分数。按<b>词尾</b>判断：-chen、-lein、-um、-ment、-tum、-nis、-ma、-o，以及表示集合的 Ge-。",
    enZh: "<b>it</b> 是所有东西通用的代词。和德语一样，英语有时也用 <i>it</i> 指婴儿或小动物（<i>The baby is hungry, it's crying</i>），正如 <i>das Baby</i>。",
    tables: [
      { caption: "When a noun is neuter", head: ["Rule","Examples","Exceptions"], speakCol: 1,
        rows: [
          ["young people and animals","das Kind, das Baby, das Kalb","–"],
          ["-chen, -lein (small), even for people","das Mädchen, das Brötchen, das Fräulein","–"],
          ["verbs used as nouns","das Essen, das Leben, das Schwimmen","–"],
          ["colours and languages as nouns","das Rot, das Blau, das Deutsch","–"],
          ["metals","das Gold, das Silber, das Eisen","der Stahl, die Bronze"],
          ["most countries and towns","das schöne Berlin, das alte Rom","die Schweiz, die Türkei, die USA, der Iran"],
          ["letters of the alphabet","das A, das B, das Z","–"],
          ["hotels, cafés, cinemas","das Hotel, das Café, das Kino","die Bar, die Kneipe"],
          ["fractions","das Viertel, das Drittel","die Hälfte"],
          ["-um","das Zentrum, das Museum, das Datum","–"],
          ["-ment","das Instrument, das Dokument, das Medikament","der Moment, der Zement"],
          ["-tum","das Eigentum, das Christentum","der Reichtum, der Irrtum"],
          ["-nis","das Ergebnis, das Zeugnis, das Geheimnis","die Erlaubnis, die Kenntnis"],
          ["-ma, -o","das Thema, das Klima, das Auto, das Radio","die Firma, die Oma"],
          ["Ge- (a group of things)","das Gemüse, das Gebäude, das Gebirge","der Geschmack, die Geschichte"]
        ],
        zh: {"When a noun is neuter":"哪些名词是中性","young people and animals":"幼小的人和动物","-chen, -lein (small), even for people":"-chen、-lein（小），指人也是中性","verbs used as nouns":"作名词用的动词","colours and languages as nouns":"作名词用的颜色和语言","metals":"金属","most countries and towns":"大多数国家和城市","letters of the alphabet":"字母","hotels, cafés, cinemas":"酒店、咖啡馆、电影院","fractions":"分数","Ge- (a group of things)":"Ge-（一类东西的集合）","Rule":"规律","Examples":"例词","Exceptions":"例外","Noun":"名词","English":"英语"}
      },
      { caption: "16 everyday neuter nouns", head: ["Noun","English"], speakCol: 0,
        rows: [
          ["das Kind","child"],
          ["das Haus","house"],
          ["das Zimmer","room"],
          ["das Land","country"],
          ["das Jahr","year"],
          ["das Wasser","water"],
          ["das Brot","bread"],
          ["das Bier","beer"],
          ["das Auto","car"],
          ["das Buch","book"],
          ["das Wort","word"],
          ["das Problem","problem"],
          ["das Handy","mobile phone"],
          ["das Wetter","weather"],
          ["das Bett","bed"],
          ["das Fenster","window"]
        ],
        zh: {"16 everyday neuter nouns":"16 个常用中性名词","child":"孩子","house":"房子","room":"房间","country":"国家","year":"年","water":"水","bread":"面包","beer":"啤酒","car":"汽车","book":"书","word":"词","problem":"问题","mobile phone":"手机","weather":"天气","bed":"床","window":"窗户"}
      }
    ],
    ex: [
      ["Das Mädchen trinkt ein Glas Wasser.","The girl is drinking a glass of water.","-chen makes it <b>das</b>, even for a girl. The pronoun is <i>es</i> (in speech often <i>sie</i>).","那个女孩在喝一杯水。","-chen 让它成为 <b>das</b>，即使指女孩。代词用 <i>es</i>（口语里常用 <i>sie</i>）。"],
      ["Das Wetter ist schön und das Essen ist gut.","The weather is nice and the food is good.","<i>das Essen</i>: a verb used as a noun.","天气很好，饭菜也很好吃。","<i>das Essen</i>：动词变成的名词。"]
    ],
    trap: ["Die Mädchen ist nett.","Das Mädchen ist nett."] },

  { sec: "nouns", de: "Ein Wort, zwei Artikel", en: "Same word, different gender", zh: "同一个词，不同词性", lvl: "different",
    deRule: "Some nouns exist with two genders and two meanings: only the article tells them apart. <i>der See</i> is a lake, <i>die See</i> the sea. One more reason to learn every noun with its article.",
    enRule: "English has words with two meanings too (<i>bat</i>, <i>bank</i>), but only the context tells them apart.",
    deZh: "有些名词有两种词性和两种意思，只能靠冠词来区分。<i>der See</i> 是湖，<i>die See</i> 是海。这也是每个名词都要连同冠词一起记的又一个理由。",
    enZh: "英语也有一词多义的词（<i>bat</i>、<i>bank</i>），但只能靠上下文区分。",
    table: { caption: "One word, two genders", head: ["Word","Meaning","Word","Meaning"], speakCol: [0,2],
      rows: [
        ["der See","lake","die See","sea"],
        ["der Leiter","leader, head","die Leiter","ladder"],
        ["die Steuer","tax","das Steuer","steering wheel"],
        ["der Kiefer","jaw","die Kiefer","pine tree"],
        ["das Schild","sign","der Schild","shield"],
        ["der Band","volume (book)","die Band","band (music)"],
        ["der Golf","gulf","das Golf","golf"],
        ["der Tau","dew","das Tau","rope"]
      ],
      zh: {"One word, two genders":"同一个词，两种词性","Word":"词","Meaning":"意思","lake":"湖","sea":"海","leader, head":"领导、负责人","ladder":"梯子","tax":"税","steering wheel":"方向盘","jaw":"颌骨","pine tree":"松树","sign":"牌子、标志","shield":"盾牌","volume (book)":"（书的）卷、册","band (music)":"乐队","gulf":"海湾","golf":"高尔夫球","dew":"露水","rope":"缆绳"}
    },
    ex: [
      ["Im Sommer fahren wir an den See, nicht an die See.","In summer we go to the lake, not to the sea.","<i>den See</i> (der See, lake) vs. <i>die See</i> (the sea).","夏天我们去湖边，不去海边。","<i>den See</i>（der See，湖）和 <i>die See</i>（海）。"],
      ["Der Leiter steht auf der Leiter.","The manager is standing on the ladder.",null,"负责人站在梯子上。"]
    ] },

  { sec: "nouns", de: "Plural", en: "Plural", lvl: "different",
    deRule: "Several plural endings: <b>-e</b> (Tage), <b>-er</b> (Kinder), <b>-n/-en</b> (Frauen), <b>-s</b> (Autos), or none (Zimmer), often with an umlaut (Mann → Männer). The plural article is always <b>die</b>.",
    enRule: "Almost always add <b>-s</b> (days, cars), with a few old exceptions that work like German ones: men, children, feet, mice.",
    ex: [
      ["Ein Buch, zwei Bücher.","One book, two books."],
      ["Das Kind spielt. Die Kinder spielen.","The child is playing. The children are playing.","English child → children kept the same old -er/-en plural as German Kind → Kinder."]
    ] },

  { sec: "nouns", de: "Artikel ein, kein", en: "a / an, no", lvl: "similar",
    deRule: "<b>ein / eine</b> = a / an; <b>kein / keine</b> = no, not a, not any. No article before a job or nationality: <i>Ich bin Lehrerin</i>.",
    enRule: "<b>a / an</b>; <i>no</i> or <i>not a / not any</i>. Jobs take “a”: <i>I am a teacher</i>.",
    ex: [
      ["Ich bin Lehrerin.","I'm a teacher.","No “a” before a job in German."],
      ["Ich habe keine Zeit.","I don't have any time. / I have no time."]
    ] },

  { sec: "nouns", de: "Artikelgebrauch", en: "When to use an article", zh: "什么时候用冠词", lvl: "similar",
    deRule: "Like English, no article for things you can't count (<i>Ich trinke Kaffee</i>) or for jobs (<i>Ich bin Arzt</i>). But German uses <b>der/die/das</b> where English has none: abstract ideas (<i>das Leben</i>, life), seasons and months (<i>im Sommer</i>), meals (<i>zum Frühstück</i>), streets, and some countries (<i>die Schweiz, die Türkei, die USA</i>).",
    enRule: "No article for things you can't count, ideas, seasons, meals and most countries: <i>Life is short. In summer. For breakfast. In Switzerland.</i> Jobs take <i>a</i>: <i>I'm a doctor</i>.",
    deZh: "和英语一样，不可数的东西（<i>Ich trinke Kaffee</i>）和职业（<i>Ich bin Arzt</i>）前不加冠词。但德语在一些英语不加冠词的地方要加 <b>der/die/das</b>：抽象概念（<i>das Leben</i>，人生）、季节和月份（<i>im Sommer</i>）、三餐（<i>zum Frühstück</i>）、街道，以及一些国家（<i>die Schweiz、die Türkei、die USA</i>）。",
    enZh: "不可数的东西、抽象概念、季节、三餐和大多数国家前都不加冠词：<i>Life is short. In summer. For breakfast. In Switzerland.</i> 职业前要加 <i>a</i>：<i>I'm a doctor</i>。",
    ex: [
      ["Das Leben ist schön.","Life is beautiful.","Abstract nouns take the article: <b>das</b> Leben, <b>die</b> Liebe, <b>die</b> Zeit.","人生是美好的。","抽象名词要加冠词：<b>das</b> Leben、<b>die</b> Liebe、<b>die</b> Zeit。"],
      ["Im Sommer fahren wir in die Schweiz.","In summer we're going to Switzerland.",null,"夏天我们去瑞士。"],
      ["Was isst du zum Frühstück?","What do you have for breakfast?",null,"你早饭吃什么？"]
    ],
    trap: ["Ich fahre in Schweiz.","Ich fahre in die Schweiz."] },

  { sec: "nouns", de: "Die vier Fälle", en: "The four cases", lvl: "different",
    deRule: "Four cases show what each noun is doing, and the articles change to show it: <b>der</b> Mann (subject) → <b>den</b> Mann (object) → <b>dem</b> Mann (to the man) → <b>des</b> Mannes (of the man). Because the article carries the meaning, the word order can change.",
    enRule: "Word <b>order</b> shows the role: subject before the verb, object after it. Cases survive only in pronouns (<i>he / him / his</i>, <i>who / whom / whose</i>) and in <i>'s</i>.",
    table: { caption: "Each case and its English clue", head: ["Case","Job","English clue","Example"], speakCol: 3,
      rows: [
        ["Nominativ","subject: who does it","he, she, who","der Mann"],
        ["Akkusativ","direct object: who/what is affected","him, her, whom","den Mann"],
        ["Dativ","indirect object: to/for whom","to him, to her","dem Mann"],
        ["Genitiv","owner: whose","his, her, 's, of","des Mannes"]
      ]
    },
    ex: [
      ["Der Mann sieht den Hund.","The man sees the dog."],
      ["Den Hund sieht der Mann.","The man sees the dog.","Same meaning! <b>der</b> = subject, <b>den</b> = object, whatever the order. In English, “the dog sees the man” would flip the meaning."]
    ],
    more: "faelle" },

  { sec: "nouns", de: "Genitiv", en: "Whose? ’s and of", zh: "第二格（所属）", lvl: "similar",
    deRule: "The Genitiv shows whose something is. Names just add <b>-s</b>, <b>with no apostrophe</b>: <i>Peters Auto</i>. Otherwise the owner comes <b>after</b> the thing, with <b>des / der</b>, and masculine and neuter nouns add <b>-s</b> or <b>-es</b>: <i>das Auto meines Vaters</i>. In speech <b>von + Dativ</b> is more common: <i>das Auto von meinem Vater</i>.",
    enRule: "<b>’s</b> before the thing (<i>my father’s car</i>), or <b>of</b> after it (<i>the end of the film</i>).",
    deZh: "第二格表示东西属于谁。人名直接加 <b>-s</b>，<b>不加撇号</b>：<i>Peters Auto</i>。其他情况下所有者放在东西<b>后面</b>，用 <b>des / der</b>，阳性和中性名词加 <b>-s</b> 或 <b>-es</b>：<i>das Auto meines Vaters</i>。口语里更常用 <b>von + 第三格</b>：<i>das Auto von meinem Vater</i>。",
    enZh: "所有者在前加 <b>’s</b>（<i>my father’s car</i>），或者在后面用 <b>of</b>（<i>the end of the film</i>）。",
    ex: [
      ["Das ist Annas Fahrrad.","That's Anna's bike.","Name + s, no apostrophe.","这是安娜的自行车。","人名加 s，不加撇号。"],
      ["Das Ende des Films war gut.","The end of the film was good.","<i>der Film</i> → <i>des Film<b>s</b></i>.","电影的结尾很好。","<i>der Film</i> → <i>des Film<b>s</b></i>。"],
      ["Das ist das Auto von meinem Bruder.","That's my brother's car.","Everyday speech: von + Dativ.","这是我哥哥的车。","日常口语：von + 第三格。"]
    ],
    trap: ["Das ist Peter's Auto.","Das ist Peters Auto."] },

  { sec: "nouns", de: "n-Deklination", en: "Nouns that add -n", zh: "弱变化名词（加 -n）", lvl: "different",
    deRule: "A group of masculine nouns adds <b>-n</b> or <b>-en</b> in every case except the subject: <i>der Student → den Studenten, dem Studenten</i>. They are mostly people and animals ending in -e (<i>der Junge, der Kollege, der Löwe</i>) or borrowed words ending in -ent, -ant, -ist (<i>der Student, der Präsident, der Journalist</i>), plus <i>der Herr</i> (→ Herrn) and <i>der Mensch</i>.",
    enRule: "Nouns never change for case: <i>the student</i>, <i>I see the student</i>, <i>I give the student a book</i>.",
    deZh: "一组阳性名词除了作主语以外，在所有格里都要加 <b>-n</b> 或 <b>-en</b>：<i>der Student → den Studenten, dem Studenten</i>。它们大多是以 -e 结尾的人和动物（<i>der Junge、der Kollege、der Löwe</i>），或以 -ent、-ant、-ist 结尾的外来词（<i>der Student、der Präsident、der Journalist</i>），还有 <i>der Herr</i>（→ Herrn）和 <i>der Mensch</i>。",
    enZh: "名词从不随格变化：<i>the student</i>、<i>I see the student</i>、<i>I give the student a book</i>。",
    ex: [
      ["Ich kenne den Studenten nicht.","I don't know the student.",null,"我不认识那个大学生。"],
      ["Wir helfen dem Jungen.","We're helping the boy.",null,"我们在帮那个男孩。"],
      ["Sehr geehrter Herr Schmidt, …","Dear Mr Schmidt, …","In a letter: <i>Herr</i>. Talking to him: <i>Guten Tag, Herr Schmidt</i>. About him: <i>Ich rufe Herr<b>n</b> Schmidt an</i>.","尊敬的施密特先生：……","写信时用 <i>Herr</i>。打招呼：<i>Guten Tag, Herr Schmidt</i>。说到他时：<i>Ich rufe Herr<b>n</b> Schmidt an</i>。"]
    ],
    trap: ["Ich frage den Student.","Ich frage den Studenten."] },

  { sec: "nouns", de: "Komposita", en: "Compound nouns", zh: "复合名词", lvl: "similar",
    deRule: "Nouns join into <b>one word</b>, as long as you like. The <b>last</b> word is the main one: it gives the meaning and the gender. Often an <b>-s-</b> or <b>-n-</b> joins them: <i>der Geburt<b>s</b>tag</i>, <i>die Tasche<b>n</b>lampe</i>.",
    enRule: "The same idea, but usually written as <b>separate words</b>: <i>front door</i>, <i>birthday party</i>. The last word is the main one here too.",
    deZh: "名词可以连成<b>一个词</b>，想多长就多长。<b>最后一个词</b>是核心：决定意思和词性。中间常加 <b>-s-</b> 或 <b>-n-</b>：<i>der Geburt<b>s</b>tag</i>、<i>die Tasche<b>n</b>lampe</i>。",
    enZh: "思路一样，但通常<b>分开写</b>：<i>front door</i>、<i>birthday party</i>。英语里也是最后一个词是核心。",
    table: { caption: "Building compounds", head: ["Parts","Compound","Meaning"], speakCol: 1,
      rows: [
        ["das Haus + die Tür","die Haustür","front door"],
        ["der Geburtstag + die Party","die Geburtstagsparty","birthday party"],
        ["die Kinder + der Garten","der Kindergarten","nursery school"],
        ["das Wasser + die Flasche","die Wasserflasche","water bottle"]
      ],
      zh: {"Building compounds":"构成复合词","Parts":"组成部分","Compound":"复合词","Meaning":"意思","front door":"前门、大门","birthday party":"生日聚会","nursery school":"幼儿园","water bottle":"水瓶"}
    },
    ex: [
      ["Die Haustür ist offen.","The front door is open.","<i>das Haus + die Tür</i>: the last word gives <b>die</b>.","大门开着。","<i>das Haus + die Tür</i>：最后一个词决定了是 <b>die</b>。"],
      ["Ich brauche eine neue Wasserflasche.","I need a new water bottle.",null,"我需要一个新水瓶。"]
    ] },

  { sec: "nouns", de: "Nominalisierung", en: "Verbs and adjectives as nouns", zh: "名词化", lvl: "similar",
    deRule: "Any verb becomes a noun: put <b>das</b> in front and a capital letter on it: <i>lesen → das Lesen</i>. Adjectives too: <i>gut → das Gute</i> (the good thing).",
    enRule: "The <b>-ing</b> form does the same job: <i>reading</i>, <i>swimming</i>. Adjectives: <i>the good</i>, <i>the best</i>.",
    deZh: "任何动词都能变成名词：前面加 <b>das</b>，首字母大写：<i>lesen → das Lesen</i>。形容词也可以：<i>gut → das Gute</i>（好的东西）。",
    enZh: "<b>-ing</b> 形式起同样的作用：<i>reading</i>、<i>swimming</i>。形容词：<i>the good</i>、<i>the best</i>。",
    ex: [
      ["Das Lesen macht mir Spaß.","I enjoy reading.",null,"我喜欢阅读。"],
      ["Beim Essen sprechen wir nicht.","We don't talk while eating.","<i>beim</i> + noun = while doing it.","吃饭的时候我们不说话。","<i>beim</i> + 名词化的动词 = 在做某事的时候。"]
    ] },


  /* ==================== PRONOUNS ==================== */
  { sec: "pron", de: "Personalpronomen", en: "Personal pronouns", zh: "人称代词", lvl: "similar",
    deRule: "Personal pronouns change with the <b>case</b>, like English <i>I / me</i>, but with a third form for the Dativ (<i>mir</i> = to me). Three words for “you”: <b>du</b> (one person you know well), <b>ihr</b> (several of them), <b>Sie</b> (polite, one or more people, always capitalized). <b>er / sie / es</b> follow the noun's <b>grammatical gender</b>, also for things: <i>der Tisch → er</i>, <i>die Lampe → sie</i>, <i>das Buch → es</i>. When two pronouns meet, the Akkusativ comes first: <i>Ich gebe es ihm.</i>",
    enRule: "Two forms only: <i>I / me, he / him, she / her, we / us, they / them</i>; “to me” needs the word <i>to</i>. One <b>you</b> for everyone. Every thing is <b>it</b>.",
    deZh: "人称代词随<b>格</b>变化，和英语的 <i>I / me</i> 一样，但多一个第三格形式（<i>mir</i> = 给我）。“你”有三个词：<b>du</b>（熟悉的一个人）、<b>ihr</b>（熟悉的几个人）、<b>Sie</b>（礼貌称呼，一个或几个人都用，永远大写）。<b>er / sie / es</b> 跟着名词的<b>语法性别</b>走，指东西时也一样：<i>der Tisch → er</i>、<i>die Lampe → sie</i>、<i>das Buch → es</i>。两个代词在一起时，第四格在前：<i>Ich gebe es ihm.</i>",
    enZh: "英语只有两种形式：<i>I / me、he / him、she / her、we / us、they / them</i>；“给我”要加 <i>to</i>。所有人都用一个 <b>you</b>。东西一律是 <b>it</b>。",
    tables: [
      { caption: "All personal pronouns (tap to hear)", head: ["English","Nominativ","Akkusativ","Dativ"], speakCol: [1,2,3],
        rows: [
          ["I · me · to me","ich","mich","mir"],
          ["you (friend)","du","dich","dir"],
          ["he · him","er","ihn","ihm"],
          ["she · her","sie","sie","ihr"],
          ["it","es","es","ihm"],
          ["we · us","wir","uns","uns"],
          ["you (friends)","ihr","euch","euch"],
          ["they · them","sie","sie","ihnen"],
          ["you (polite)","Sie","Sie","Ihnen"]
        ],
        zh: { "All personal pronouns (tap to hear)": "全部人称代词（点击发音）", "English": "英语", "Nominativ": "第一格（主语）", "Akkusativ": "第四格（直接宾语）", "Dativ": "第三格（间接宾语）",
          "I · me · to me": "我", "you (friend)": "你", "he · him": "他", "she · her": "她", "it": "它", "we · us": "我们", "you (friends)": "你们", "they · them": "他们、她们、它们", "you (polite)": "您、您们" } },
      { caption: "Things are er, sie or es", head: ["Noun","Pronoun","English"], speakCol: [0,1],
        rows: [
          ["der Tisch","er","it"],
          ["die Lampe","sie","it"],
          ["das Buch","es","it"],
          ["das Mädchen","es","she"],
          ["die Bücher","sie","they"]
        ],
        zh: { "Things are er, sie or es": "东西也分 er、sie、es", "Noun": "名词", "Pronoun": "代词", "she": "她（但德语用 es）", "they": "它们" } },
      { caption: "Which case when", head: ["Case","When","Examples"], speakCol: 2,
        rows: [
          ["Nominativ","the subject: who does it","Ich komme. Er schläft."],
          ["Akkusativ","the direct object; after für, ohne, gegen, durch, um","Ich sehe dich. Das ist für ihn."],
          ["Dativ","who gets something; after mit, bei, zu, von, aus, nach, seit; after helfen, danken, gefallen, gehören","Ich gebe dir das Buch. Das gehört mir."]
        ],
        zh: { "Which case when": "什么时候用哪个格", "Case": "格", "When": "什么时候用", "Examples": "例子",
          "the subject: who does it": "主语：做事的人",
          "the direct object; after für, ohne, gegen, durch, um": "直接宾语；在 für、ohne、gegen、durch、um 后面",
          "who gets something; after mit, bei, zu, von, aus, nach, seit; after helfen, danken, gefallen, gehören": "得到东西的人；在 mit、bei、zu、von、aus、nach、seit 后面；在 helfen、danken、gefallen、gehören 后面" } }
    ],
    ex: [
      ["Ich sehe ihn, und er gibt mir das Buch.","I see him, and he gives me the book.",null,"我看见他，他把书给我。"],
      ["Wo ist der Schlüssel? – Er liegt auf dem Tisch.","Where's the key? – It's on the table.","<i>der Schlüssel</i> is masculine, so “it” is <b>er</b>.","钥匙在哪儿？——在桌子上。","<i>der Schlüssel</i> 是阳性，所以“它”用 <b>er</b>。"],
      ["Sie kommt. Sie kommen. Kommen Sie?","She's coming. They're coming. Are you coming?","At the start of a sentence all three are written <i>Sie</i>: the verb tells them apart (<i>kommt</i> = she, <i>kommen</i> = they or you).","她来。他们来。您来吗？","在句首三个词都写成 <i>Sie</i>：要靠动词区分（<i>kommt</i> = 她，<i>kommen</i> = 他们或您）。"],
      ["Kommt ihr mit uns?","Are you coming with us?","<i>mit</i> takes the Dativ: <i>uns</i>.","你们和我们一起去吗？","<i>mit</i> 后面用第三格：<i>uns</i>。"],
      ["Hilfst du mir?","Will you help me?","<i>helfen</i> takes the Dativ: <i>mir</i>, not <i>mich</i>.","你帮我吗？","<i>helfen</i> 要求第三格：用 <i>mir</i>，不用 <i>mich</i>。"],
      ["Ich gebe es ihm.","I give it to him.","Two pronouns: Akkusativ first (<i>es</i>), then Dativ (<i>ihm</i>). With two nouns it is the other way round: <i>Ich gebe dem Mann das Buch.</i>","我把它给他。","两个代词：第四格在前（<i>es</i>），第三格在后（<i>ihm</i>）。两个名词时正好相反：<i>Ich gebe dem Mann das Buch.</i>"]
    ],
    trap: ["Die Lampe ist kaputt. Es ist alt.","Die Lampe ist kaputt. Sie ist alt."] },

  { sec: "pron", de: "du oder Sie", en: "Informal or polite “you”", zh: "du 还是 Sie", lvl: "different",
    deRule: "<b>du</b> for friends, family, children, animals and often among young people and colleagues. <b>Sie</b> (always capital, verb like “they”) for adults you don't know, in shops, offices and at formal work. When unsure, start with <b>Sie</b>; the older or more senior person offers <i>du</i>.",
    enRule: "One <b>you</b> for everyone. Politeness is shown in other ways: <i>Mr / Mrs</i>, <i>sir</i>, first name or surname, <i>could you possibly…</i>.",
    deZh: "<b>du</b> 用于朋友、家人、孩子、动物，年轻人之间和同事之间也常用。<b>Sie</b>（永远大写，动词变位和“他们”相同）用于不认识的成年人、商店、办公室和正式的工作场合。拿不准时先用 <b>Sie</b>；由年长或职位高的人提出改用 <i>du</i>。",
    enZh: "所有人都用一个 <b>you</b>。礼貌靠别的方式表达：<i>Mr / Mrs</i>、<i>sir</i>、叫名字还是姓、<i>could you possibly…</i>。",
    ex: [
      ["Kannst du mir helfen?","Can you help me? (to a friend)",null,"你能帮我一下吗？（对朋友）"],
      ["Können Sie mir helfen?","Can you help me? (polite)","<b>Sie</b> takes the same verb as <i>sie</i> (they): <i>können</i>.","您能帮我一下吗？（礼貌）","<b>Sie</b> 的动词变位和 <i>sie</i>（他们）相同：<i>können</i>。"],
      ["Wollen wir uns duzen?","Shall we say “du” to each other?","<i>duzen</i> = to say du, <i>siezen</i> = to say Sie.","我们以 du 相称吧？","<i>duzen</i> = 用 du 称呼，<i>siezen</i> = 用 Sie 称呼。"]
    ],
    trap: ["Können du mir helfen?","Kannst du mir helfen?"] },

  { sec: "pron", de: "Possessivartikel", en: "Possessives: my, your, his…", zh: "物主冠词：我的、你的、他的……", lvl: "similar",
    deRule: "Every personal pronoun has a possessive: <b>ich → mein, du → dein, er → sein, sie → ihr, es → sein, wir → unser, ihr → euer, sie → ihr, Sie → Ihr</b>. Two things decide the form. <b>The owner</b> picks the word: <i>sein</i> for a masculine or neuter owner, <i>ihr</i> for a feminine owner or several owners. <b>The thing owned</b> picks the ending, exactly as with <i>ein</i>: <i>mein Bruder, meine Schwester, mein Kind, meine Eltern</i>.",
    enRule: "<b>my, your, his, her, its, our, their</b>: only the owner picks the word, and it never changes, whatever noun follows.",
    deZh: "每个人称代词都有对应的物主冠词：<b>ich → mein、du → dein、er → sein、sie → ihr、es → sein、wir → unser、ihr → euer、sie → ihr、Sie → Ihr</b>。形式由两件事决定。<b>拥有者</b>决定用哪个词：拥有者是阳性或中性用 <i>sein</i>，是阴性或复数用 <i>ihr</i>。<b>被拥有的东西</b>决定词尾，和 <i>ein</i> 完全一样：<i>mein Bruder、meine Schwester、mein Kind、meine Eltern</i>。",
    enZh: "<b>my、your、his、her、its、our、their</b>：只由拥有者决定用哪个词，后面不管跟什么名词都不变。",
    table: { caption: "Who owns it → which word", head: ["Owner","Possessive","English","Example"], speakCol: [0,1,3],
      rows: [
        ["ich","mein","my","mein Buch"],
        ["du","dein","your","dein Handy"],
        ["er","sein","his","sein Auto"],
        ["sie","ihr","her","ihr Fahrrad"],
        ["es","sein","its","sein Spielzeug"],
        ["wir","unser","our","unser Haus"],
        ["ihr","euer","your (several)","euer Zimmer"],
        ["sie","ihr","their","ihr Garten"],
        ["Sie","Ihr","your (polite)","Ihr Pass"]
      ],
      zh: { "Who owns it → which word": "谁拥有 → 用哪个词", "Owner": "拥有者", "Possessive": "物主冠词", "English": "英语", "Example": "例子",
        "my": "我的", "your": "你的", "his": "他的", "her": "她的", "its": "它的", "our": "我们的", "your (several)": "你们的", "their": "他们的", "your (polite)": "您的" } },
    ex: [
      ["Das ist mein Bruder und das ist meine Schwester.","That's my brother and that's my sister.","mein + feminine noun → meine, just as ein → eine.","这是我哥哥，这是我姐姐。","mein + 阴性名词 → meine，就像 ein → eine。"],
      ["Peter sucht seinen Schlüssel.","Peter is looking for his key.","The owner, Peter, picks <i>sein</i>; <i>der Schlüssel</i> as the object (Akkusativ) adds <i>-en</i>.","彼得在找他的钥匙。","拥有者彼得决定用 <i>sein</i>；<i>der Schlüssel</i> 作宾语（第四格），加 <i>-en</i>。"],
      ["Anna sucht ihren Schlüssel.","Anna is looking for her key.","The owner, Anna, picks <i>ihr</i>; the ending still comes from <i>der Schlüssel</i>: <i>ihren</i>.","安娜在找她的钥匙。","拥有者安娜决定用 <i>ihr</i>；词尾仍然由 <i>der Schlüssel</i> 决定：<i>ihren</i>。"],
      ["Die Kinder spielen mit ihrem Hund.","The children are playing with their dog.","Several owners → <i>ihr</i>; <i>mit</i> + Dativ, <i>der Hund</i>: <i>ihrem</i>.","孩子们在和他们的狗玩。","几个拥有者 → <i>ihr</i>；<i>mit</i> + 第三格，<i>der Hund</i>：<i>ihrem</i>。"],
      ["Wie ist Ihr Name?","What's your name?","Polite <b>Ihr</b> is capitalized, like <b>Sie</b>.","您叫什么名字？","礼貌的 <b>Ihr</b> 和 <b>Sie</b> 一样要大写。"]
    ],
    trap: ["Das ist mein Schwester.","Das ist meine Schwester."] },

  { sec: "pron", de: "Possessivartikel: Endungen", en: "Possessive endings", zh: "物主冠词的词尾", lvl: "different",
    deRule: "The endings are the same as for <i>ein</i> and <i>kein</i>, and the plural takes the endings of <i>die</i>. Learn the endings of <i>mein</i> and you know them all: <i>dein, sein, ihr, unser, euer, Ihr</i> follow the same pattern. No ending in three places: masculine Nominativ, neuter Nominativ and Akkusativ. <b>euer</b> drops its middle e when it gets an ending: <i>eure, euren, eurem</i>.",
    enRule: "No endings at all: <i>my father, my mother, my children</i>, in every position in the sentence.",
    deZh: "词尾和 <i>ein</i>、<i>kein</i> 一样，复数用 <i>die</i> 的词尾。记住 <i>mein</i> 的词尾就全会了：<i>dein、sein、ihr、unser、euer、Ihr</i> 都按同样的规律变化。有三个地方没有词尾：阳性第一格、中性第一格和第四格。<b>euer</b> 加词尾时去掉中间的 e：<i>eure、euren、eurem</i>。",
    enZh: "完全没有词尾：<i>my father、my mother、my children</i>，在句子的任何位置都一样。",
    table: { caption: "mein in every case", head: ["","der (masculine)","die (feminine)","das (neuter)","die (plural)"], speakCol: [1,2,3,4],
      rows: [
        ["Nominativ","mein Vater","meine Mutter","mein Kind","meine Eltern"],
        ["Akkusativ","meinen Vater","meine Mutter","mein Kind","meine Eltern"],
        ["Dativ","meinem Vater","meiner Mutter","meinem Kind","meinen Eltern"],
        ["Genitiv","meines Vaters","meiner Mutter","meines Kindes","meiner Eltern"]
      ],
      zh: { "mein in every case": "mein 在各个格中的形式", "der (masculine)": "der（阳性）", "die (feminine)": "die（阴性）", "das (neuter)": "das（中性）", "die (plural)": "die（复数）",
        "Nominativ": "第一格（主语）", "Akkusativ": "第四格（直接宾语）", "Dativ": "第三格（间接宾语）", "Genitiv": "第二格（所属）" } },
    ex: [
      ["Ich wohne bei meinen Eltern.","I live with my parents.","<i>bei</i> + Dativ plural: <i>meinen</i>.","我和父母住在一起。","<i>bei</i> + 第三格复数：<i>meinen</i>。"],
      ["Wir fahren mit unserem Auto.","We're going in our car.","<i>mit</i> + Dativ, <i>das Auto</i>: <i>unserem</i>.","我们开我们的车去。","<i>mit</i> + 第三格，<i>das Auto</i>：<i>unserem</i>。"],
      ["Ist das eure Wohnung?","Is that your flat?","<i>euer</i> + e → <b>eure</b>: the middle e drops.","这是你们的公寓吗？","<i>euer</i> + e → <b>eure</b>：中间的 e 去掉。"],
      ["Das ist das Auto meiner Schwester.","That's my sister's car.","Genitiv, <i>die Schwester</i>: <i>meiner</i>. In speech people often say <i>von meiner Schwester</i>.","这是我姐姐的车。","第二格，<i>die Schwester</i>：<i>meiner</i>。口语里常说 <i>von meiner Schwester</i>。"]
    ],
    trap: ["Ich helfe mein Bruder.","Ich helfe meinem Bruder."] },

  { sec: "pron", de: "Possessivpronomen: meiner, meins", en: "mine, yours, his…", zh: "物主代词：我的（东西）", lvl: "different",
    deRule: "Without a noun after it (“mine”, “yours”), the possessive takes the full endings of <i>der, die, das</i>, also where <i>mein</i> has none: <b>meiner</b> (der), <b>meine</b> (die), <b>meins</b> (das), <b>meine</b> (plural). The ending still shows the gender of the thing it stands for.",
    enRule: "A separate set of words: <b>mine, yours, his, hers, ours, theirs</b>, the same whatever the thing is.",
    deZh: "后面不跟名词时（“我的”“你的”），物主代词要用 <i>der、die、das</i> 的完整词尾，连 <i>mein</i> 本来没有词尾的地方也要加：<b>meiner</b>（der）、<b>meine</b>（die）、<b>meins</b>（das）、<b>meine</b>（复数）。词尾仍然表示它所代替的东西的性别。",
    enZh: "英语有另一套词：<b>mine、yours、his、hers、ours、theirs</b>，不管指什么东西都一样。",
    table: { caption: "mine, yours… without a noun (Nominativ)", head: ["English","der","die","das","plural"], speakCol: [1,2,3,4],
      rows: [
        ["mine","meiner","meine","meins","meine"],
        ["yours (du)","deiner","deine","deins","deine"],
        ["his","seiner","seine","seins","seine"],
        ["hers · theirs","ihrer","ihre","ihres","ihre"],
        ["ours","unserer","unsere","unseres","unsere"],
        ["yours (ihr)","eurer","eure","eures","eure"]
      ],
      zh: { "mine, yours… without a noun (Nominativ)": "后面不跟名词的“我的、你的……”（第一格）", "English": "英语", "plural": "复数",
        "mine": "我的", "yours (du)": "你的", "his": "他的", "hers · theirs": "她的、他们的", "ours": "我们的", "yours (ihr)": "你们的" } },
    ex: [
      ["Ist das dein Schirm? – Ja, das ist meiner.","Is that your umbrella? – Yes, it's mine.","<i>der Schirm</i> → <b>meiner</b>.","这是你的伞吗？——是的，是我的。","<i>der Schirm</i> → <b>meiner</b>。"],
      ["Mein Handy ist leer. Kann ich deins benutzen?","My phone is dead. Can I use yours?","<i>das Handy</i> → <b>deins</b>.","我的手机没电了。我能用你的吗？","<i>das Handy</i> → <b>deins</b>。"],
      ["Unsere Kinder spielen mit euren.","Our children are playing with yours.","Dativ plural: <b>euren</b>.","我们的孩子在和你们的孩子玩。","第三格复数：<b>euren</b>。"]
    ],
    trap: ["Das Buch? Das ist mein.","Das Buch? Das ist meins."] },

  { sec: "pron", de: "Reflexivpronomen", en: "myself, yourself…", zh: "反身代词", lvl: "similar",
    deRule: "<b>mich, dich, sich, uns, euch, sich</b> (Akkusativ) and <b>mir, dir, sich, uns, euch, sich</b> (Dativ). The Dativ form is used when there is another object: <i>Ich wasche <b>mich</b></i> but <i>Ich wasche <b>mir</b> die Hände</i>. <b>sich</b> covers him-, her-, it-, themselves and the polite Sie.",
    enRule: "<b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b>. Body parts take <i>my</i>: <i>I wash my hands</i>.",
    deZh: "第四格：<b>mich、dich、sich、uns、euch、sich</b>；第三格：<b>mir、dir、sich、uns、euch、sich</b>。句子里还有另一个宾语时用第三格：<i>Ich wasche <b>mich</b></i>，但 <i>Ich wasche <b>mir</b> die Hände</i>。<b>sich</b> 对应他自己、她自己、它自己、他们自己和礼貌的“您自己”。",
    enZh: "<b>myself、yourself、himself、herself、itself、ourselves、yourselves、themselves</b>。说身体部位时用物主代词：<i>I wash my hands</i>。",
    table: { caption: "Reflexive pronouns", head: ["","Akkusativ","Dativ","English"], speakCol: [1,2],
      rows: [
        ["ich","mich","mir","myself"],
        ["du","dich","dir","yourself"],
        ["er / sie / es","sich","sich","himself, herself, itself"],
        ["wir","uns","uns","ourselves"],
        ["ihr","euch","euch","yourselves"],
        ["sie / Sie","sich","sich","themselves, yourself (polite)"]
      ],
      zh: {"Reflexive pronouns":"反身代词","myself":"我自己","yourself":"你自己","himself, herself, itself":"他自己、她自己、它自己","ourselves":"我们自己","yourselves":"你们自己","themselves, yourself (polite)":"他们自己、您自己"}
    },
    ex: [
      ["Ich wasche mir die Hände.","I wash my hands.","Two objects (me, the hands), so <b>mir</b>; no “my”.","我洗手。","有两个宾语（我、手），所以用 <b>mir</b>；不说“我的”。"],
      ["Setz dich!","Sit down!",null,"坐下！"]
    ] },

  { sec: "pron", de: "Demonstrativpronomen", en: "this, that, that one", zh: "指示代词", lvl: "similar",
    deRule: "<b>dieser, diese, dieses</b> = this (with endings like <i>der/die/das</i>). For “that one” Germans just stress <b>der, die, das</b>: <i>Der ist gut!</i> (<i>jener</i> exists but is rare.) <i>Das</i> alone = that / this: <i>Das ist mein Bruder</i>.",
    enRule: "<b>this / these</b> (near) and <b>that / those</b> (far). <i>That one</i>, <i>this one</i>.",
    deZh: "<b>dieser、diese、dieses</b> = 这个（词尾变化和 <i>der/die/das</i> 一样）。表示“那个”时，德国人一般直接重读 <b>der、die、das</b>：<i>Der ist gut!</i>（<i>jener</i> 存在，但很少用。）单独的 <i>das</i> = 这、那：<i>Das ist mein Bruder</i>。",
    enZh: "<b>this / these</b>（近）和 <b>that / those</b>（远）。还有 <i>that one</i>、<i>this one</i>。",
    ex: [
      ["Dieser Pullover ist schön.","This jumper is nice.",null,"这件毛衣很好看。"],
      ["Welche Jacke nimmst du? – Die da.","Which jacket are you taking? – That one.","<i>die da</i> = that one (there).","你要哪件夹克？——那件。","<i>die da</i> = （那里的）那个。"]
    ] },

  { sec: "pron", de: "Fragewörter", en: "Question words", zh: "疑问词", lvl: "different",
    deRule: "<b>wer</b> (who) changes by case: <b>wen</b> (whom), <b>wem</b> (to whom), <b>wessen</b> (whose). “Where” has three words: <b>wo</b> (where), <b>wohin</b> (where to), <b>woher</b> (where from). <b>welcher</b> (which) takes article endings; <b>was für ein</b> = what kind of. Watch out: <b>wer</b> is who, <b>wo</b> is where.",
    enRule: "<i>who / whom / whose</i>, one <i>where</i> (with optional <i>to</i> / <i>from</i>), <i>which</i>, <i>what kind of</i>.",
    deZh: "<b>wer</b>（谁）随格变化：<b>wen</b>（谁，第四格）、<b>wem</b>（给谁）、<b>wessen</b>（谁的）。“哪里”有三个词：<b>wo</b>（在哪里）、<b>wohin</b>（去哪里）、<b>woher</b>（从哪里来）。<b>welcher</b>（哪个）带冠词词尾；<b>was für ein</b> = 什么样的。注意：<b>wer</b> 是“谁”，<b>wo</b> 是“哪里”。",
    enZh: "<i>who / whom / whose</i>，一个 <i>where</i>（可以加 <i>to</i> / <i>from</i>），<i>which</i>，<i>what kind of</i>。",
    table: { caption: "Question words", head: ["German","English","Example"], speakCol: 2,
      rows: [
        ["wer / wen / wem / wessen","who / whom / to whom / whose","Wem gehört das?"],
        ["was","what","Was machst du?"],
        ["wo / wohin / woher","where / where to / where from","Woher kommst du?"],
        ["wann","when","Wann kommst du?"],
        ["warum","why","Warum lachst du?"],
        ["wie / wie viel / wie viele","how / how much / how many","Wie viele Kinder hast du?"],
        ["welcher, welche, welches","which","Welches Buch liest du?"],
        ["was für ein","what kind of","Was für ein Auto hast du?"]
      ],
      zh: {"Question words":"疑问词","who / whom / to whom / whose":"谁 / 谁（宾格）/ 给谁 / 谁的","what":"什么","where / where to / where from":"在哪里 / 去哪里 / 从哪里来","when":"什么时候","why":"为什么","how / how much / how many":"怎样 / 多少（不可数）/ 多少（可数）","which":"哪个","what kind of":"什么样的"}
    },
    ex: [
      ["Wohin fährst du im Urlaub?","Where are you going on holiday?","Going somewhere: <b>wohin</b>.","你假期去哪里？","去某处：<b>wohin</b>。"],
      ["Wen hast du gestern gesehen?","Who did you see yesterday?","Object: <b>wen</b>, not <i>wer</i>.","你昨天见到谁了？","作宾语：用 <b>wen</b>，不用 <i>wer</i>。"]
    ],
    trap: ["Wo gehst du?","Wohin gehst du?"] },

  { sec: "pron", de: "Indefinitpronomen", en: "someone, nothing, everyone…", zh: "不定代词", lvl: "similar",
    deRule: "<b>man</b> (one, you, people: verb like <i>er</i>), <b>jemand</b> (someone), <b>niemand</b> (no one), <b>etwas</b> (something), <b>nichts</b> (nothing), <b>alles</b> (everything), <b>alle</b> (everyone), <b>jeder</b> (each, everyone), <b>viele</b> (many), <b>einige</b> (some). <b>man</b> is used far more than English <i>one</i>.",
    enRule: "<i>someone, no one, something, nothing, everything, everyone, each, many, some</i>. For people in general English says <i>you</i> or <i>they</i>; <i>one</i> sounds formal.",
    deZh: "<b>man</b>（人们、一个人，动词变位同 <i>er</i>）、<b>jemand</b>（某人）、<b>niemand</b>（没有人）、<b>etwas</b>（某事、某物）、<b>nichts</b>（什么都没有）、<b>alles</b>（一切）、<b>alle</b>（所有人）、<b>jeder</b>（每个人）、<b>viele</b>（很多）、<b>einige</b>（一些）。<b>man</b> 比英语的 <i>one</i> 常用得多。",
    enZh: "<i>someone、no one、something、nothing、everything、everyone、each、many、some</i>。泛指人们时英语说 <i>you</i> 或 <i>they</i>；<i>one</i> 听起来很正式。",
    ex: [
      ["Hier spricht man Deutsch.","German is spoken here.","<i>man</i> often replaces a passive.","这里说德语。","<i>man</i> 常常代替被动态。"],
      ["Ist jemand zu Hause?","Is anyone at home?",null,"有人在家吗？"],
      ["Niemand hat angerufen.","No one called.",null,"没有人打过电话。"]
    ],
    trap: ["Hier sprechen man Deutsch.","Hier spricht man Deutsch."] },

  { sec: "pron", de: "Das Wort „es“", en: "it, there", zh: "es 的用法", lvl: "similar",
    deRule: "<b>es</b> fills the subject slot when there is no real subject: weather (<i>Es regnet</i>), time (<i>Es ist spät</i>), how you are (<i>Wie geht es dir?</i>), <i>es gibt</i> (there is). It can also stand in first place to make room: <i>Es kommen viele Leute</i> (a lot of people are coming).",
    enRule: "<b>it</b> for weather and time (<i>It's raining. It's late.</i>), <b>there</b> for existence (<i>There are a lot of people</i>).",
    deZh: "没有真正的主语时，<b>es</b> 占据主语的位置：天气（<i>Es regnet</i>）、时间（<i>Es ist spät</i>）、状况（<i>Wie geht es dir?</i>）、<i>es gibt</i>（有）。它也可以放在句首占位：<i>Es kommen viele Leute</i>（会来很多人）。",
    enZh: "天气和时间用 <b>it</b>（<i>It's raining. It's late.</i>），表示存在用 <b>there</b>（<i>There are a lot of people</i>）。",
    ex: [
      ["Es ist kalt heute.","It's cold today.",null,"今天很冷。"],
      ["Mir geht es gut.","I'm fine.","Literally “to me it goes well”.","我很好。","字面意思是“对我来说，它进展得好”。"]
    ] },

  { sec: "pron", de: "es gibt", en: "there is / there are", lvl: "different",
    deRule: "<b>es gibt</b> + Akkusativ (literally “it gives”) for both singular and plural.",
    enRule: "<b>there is</b> (one) / <b>there are</b> (several).",
    ex: [
      ["Es gibt hier ein gutes Restaurant.","There's a good restaurant here."],
      ["Gibt es noch Tickets?","Are there any tickets left?"]
    ] },

  { sec: "pron", de: "da- und wo- Wörter", en: "about it, what … for", zh: "da- 和 wo- 复合词", lvl: "different",
    deRule: "After a preposition, a <b>thing</b> is not <i>es</i> but <b>da(r)- + preposition</b>: <i>Ich warte auf den Bus → Ich warte <b>darauf</b></i>. Questions about things use <b>wo(r)-</b>: <i><b>Worauf</b> wartest du?</i> An <b>r</b> is added before a vowel. For <b>people</b> keep preposition + pronoun: <i>auf ihn</i>, <i>auf wen?</i>",
    enRule: "Preposition + <b>it</b> or <b>what</b>: <i>I'm waiting for it. What are you waiting for?</i> (English puts the preposition at the end of the question.)",
    deZh: "介词后面如果指<b>东西</b>，不用 <i>es</i>，而用 <b>da(r)- + 介词</b>：<i>Ich warte auf den Bus → Ich warte <b>darauf</b></i>。问东西时用 <b>wo(r)-</b>：<i><b>Worauf</b> wartest du?</i> 介词以元音开头时加 <b>r</b>。指<b>人</b>时仍然用介词 + 代词：<i>auf ihn</i>、<i>auf wen?</i>",
    enZh: "介词 + <b>it</b> 或 <b>what</b>：<i>I'm waiting for it. What are you waiting for?</i>（英语问句把介词放到句末。）",
    table: { caption: "da- and wo- words", head: ["Preposition","Thing","Question"], speakCol: "all",
      rows: [
        ["mit","damit","womit?"],
        ["für","dafür","wofür?"],
        ["auf","darauf","worauf?"],
        ["an","daran","woran?"],
        ["über","darüber","worüber?"],
        ["von","davon","wovon?"]
      ],
      zh: {"da- and wo- words":"da- 和 wo- 复合词","Preposition":"介词","Thing":"指东西","Question":"问句"}
    },
    ex: [
      ["Worüber sprecht ihr? – Über den Film. Wir sprechen darüber.","What are you talking about? – About the film. We're talking about it.",null,"你们在聊什么？——聊那部电影。我们在聊它。"],
      ["Ich freue mich darauf.","I'm looking forward to it.","<i>sich freuen auf</i> = to look forward to.","我很期待。","<i>sich freuen auf</i> = 期待。"]
    ],
    trap: ["Ich denke an es.","Ich denke daran."] },


  /* ==================== VERB FORMS AND TENSES ==================== */
  { sec: "tense", de: "Die Zeiten im Überblick", en: "All the tenses at a glance", zh: "时态一览", lvl: "different",
    deRule: "Six tenses, and <b>no continuous forms</b>: <i>ich mache</i> is both <i>I do</i> and <i>I am doing</i>. In everyday speech you mostly need three: <b>Präsens</b> (present and future), <b>Perfekt</b> (past) and, for a few verbs, <b>Präteritum</b> (<i>war, hatte</i>, the modals).",
    enRule: "Twelve forms: each tense has a simple and a continuous (<i>-ing</i>) version, and the choice between <i>I did</i> and <i>I have done</i> matters.",
    deZh: "六个时态，<b>没有进行时</b>：<i>ich mache</i> 既是 <i>I do</i> 也是 <i>I am doing</i>。日常口语主要用三个：<b>现在时</b>（表示现在和将来）、<b>现在完成时</b>（表示过去），以及少数动词的<b>过去时</b>（<i>war、hatte</i>、情态动词）。",
    enZh: "有十二种形式：每个时态都有一般式和进行式（<i>-ing</i>），而且 <i>I did</i> 和 <i>I have done</i> 的区别很重要。",
    table: { caption: "The six tenses", head: ["Tense","German","English"], speakCol: 1,
      rows: [
        ["Präsens","ich mache","I do, I am doing, (I will do)"],
        ["Präteritum","ich machte","I did, I was doing"],
        ["Perfekt","ich habe gemacht","I did, I have done"],
        ["Plusquamperfekt","ich hatte gemacht","I had done"],
        ["Futur I","ich werde machen","I will do"],
        ["Futur II","ich werde gemacht haben","I will have done"]
      ],
      zh: {"The six tenses":"六个时态","Tense":"时态","Präsens":"现在时","Präteritum":"过去时","Perfekt":"现在完成时","Plusquamperfekt":"过去完成时","Futur I":"将来时","Futur II":"将来完成时","I do, I am doing, (I will do)":"我做、我正在做、（我将做）","I did, I was doing":"我做了、我当时正在做","I did, I have done":"我做了、我已经做了","I had done":"我（那时）已经做了","I will do":"我将做","I will have done":"我将已经做完"}
    },
    ex: [
      ["Ich lese gerade.","I'm reading (right now).","No -ing form: add <i>gerade</i> if you need to.","我正在看书。","没有进行时：需要强调时加 <i>gerade</i>。"],
      ["Gestern habe ich viel gelesen.","I read a lot yesterday.",null,"我昨天看了很多书。"]
    ],
    more: "zeiten" },

  { sec: "tense", de: "Konjugation", en: "Verb endings", lvl: "different",
    deRule: "The verb changes for almost every person: ich lern<b>e</b>, du lern<b>st</b>, er lern<b>t</b>, wir lern<b>en</b>, ihr lern<b>t</b>, sie lern<b>en</b>.",
    enRule: "Only one change: he / she / it adds <b>-s</b> (I learn, he learns).",
    table: { caption: "lernen ↔ to learn", head: ["Person","German","English"], speakCol: 1,
      rows: [
        ["I","ich lerne","I learn"],
        ["you (friend)","du lernst","you learn"],
        ["he / she / it","er lernt","he learns"],
        ["we","wir lernen","we learn"],
        ["you (friends)","ihr lernt","you learn"],
        ["they / you (polite)","sie lernen","they learn"]
      ]
    },
    ex: [
      ["Du lernst schnell.","You learn fast."]
    ] },

  { sec: "tense", de: "sein und haben", en: "to be and to have", lvl: "same",
    deRule: "Irregular in German, too: <b>ich bin, du bist, er ist, wir sind, ihr seid, sie sind</b>. <b>haben</b>: ich habe, du hast, er hat.",
    enRule: "<b>I am, you are, he is, we are, they are</b>. <b>to have</b>: I have, he has.",
    ex: [
      ["Ich bin müde, aber du bist wach.","I'm tired, but you're awake."],
      ["Er hat einen Hund.","He has a dog."]
    ] },

  { sec: "tense", de: "Vokalwechsel", en: "Verbs that change their vowel", zh: "变元音动词", lvl: "different",
    deRule: "Many strong verbs change their vowel in the <b>du</b> and <b>er/sie/es</b> forms of the present: <b>e → i</b> (sprechen → du sprichst), <b>e → ie</b> (lesen → er liest), <b>a → ä</b> (fahren → er fährt), <b>au → äu</b> (laufen → er läuft). The other forms are regular.",
    enRule: "No vowel changes in the present: <i>I speak, he speaks</i>. (English vowel changes happen only in the past: <i>speak – spoke</i>.)",
    deZh: "很多强变化动词在现在时的 <b>du</b> 和 <b>er/sie/es</b> 形式里要变元音：<b>e → i</b>（sprechen → du sprichst）、<b>e → ie</b>（lesen → er liest）、<b>a → ä</b>（fahren → er fährt）、<b>au → äu</b>（laufen → er läuft）。其他人称照常变化。",
    enZh: "现在时没有元音变化：<i>I speak, he speaks</i>。（英语的元音变化只出现在过去时：<i>speak – spoke</i>。）",
    table: { caption: "Stem-changing verbs", head: ["Change","Infinitive","du","er / sie / es"], speakCol: [1,2,3],
      rows: [
        ["e → i","sprechen","du sprichst","er spricht"],
        ["e → i","essen","du isst","er isst"],
        ["e → i","nehmen","du nimmst","er nimmt"],
        ["e → ie","lesen","du liest","er liest"],
        ["e → ie","sehen","du siehst","er sieht"],
        ["a → ä","fahren","du fährst","er fährt"],
        ["a → ä","schlafen","du schläfst","er schläft"],
        ["au → äu","laufen","du läufst","er läuft"]
      ],
      zh: {"Stem-changing verbs":"变元音动词","Change":"变化","Infinitive":"不定式"}
    },
    ex: [
      ["Sprichst du Englisch?","Do you speak English?",null,"你说英语吗？"],
      ["Mein Sohn schläft noch.","My son is still asleep.",null,"我儿子还在睡觉。"]
    ],
    trap: ["Er fahrt nach Hause.","Er fährt nach Hause."] },

  { sec: "tense", de: "Präsens", en: "Present tense", lvl: "different",
    deRule: "Only <b>one</b> present tense: <i>ich arbeite</i> = I work <b>and</b> I am working. Add <i>gerade</i> (right now) to stress that it's happening now.",
    enRule: "Two present tenses: simple (<i>I work</i>) and continuous (<i>I am working</i>).",
    ex: [
      ["Ich arbeite gerade.","I'm working right now."],
      ["Ich arbeite jeden Tag.","I work every day."]
    ],
    trap: ["Ich bin lernend.","Ich lerne gerade."] },

  { sec: "tense", de: "seit + Präsens", en: "have been doing (since / for)", zh: "seit + 现在时", lvl: "different",
    deRule: "Something that started in the past and is <b>still going on</b> takes the <b>present</b> tense with <b>seit</b> (since / for): <i>Ich wohne seit drei Jahren hier</i>.",
    enRule: "Present perfect (continuous) with <b>since</b> or <b>for</b>: <i>I have lived / have been living here for three years</i>.",
    deZh: "过去开始、<b>现在还在继续</b>的事，用 <b>seit</b>（自从、已经……）+ <b>现在时</b>：<i>Ich wohne seit drei Jahren hier</i>。",
    enZh: "用现在完成（进行）时加 <b>since</b> 或 <b>for</b>：<i>I have lived / have been living here for three years</i>。",
    ex: [
      ["Ich lerne seit einem Jahr Deutsch.","I've been learning German for a year.",null,"我学德语已经一年了。"],
      ["Wir warten seit zehn Minuten.","We've been waiting for ten minutes.",null,"我们已经等了十分钟。"]
    ],
    trap: ["Ich habe hier seit drei Jahren gewohnt.","Ich wohne seit drei Jahren hier."] },

  { sec: "tense", de: "Starke und schwache Verben", en: "Regular and irregular verbs", zh: "强变化和弱变化动词", lvl: "similar",
    deRule: "<b>Weak</b> (regular) verbs add <b>-te</b> in the past and <b>ge-…-t</b> in the participle: <i>machen – machte – gemacht</i>. <b>Strong</b> (irregular) verbs change their vowel and the participle ends in <b>-en</b>: <i>trinken – trank – getrunken</i>. A few <b>mixed</b> verbs do both: <i>bringen – brachte – gebracht</i>. Learn the three forms of strong verbs together.",
    enRule: "The same system, because English is a Germanic language too: <i>walk – walked – walked</i> (weak) and <i>drink – drank – drunk</i> (strong). Often the vowels even match: <i>singen – sang – gesungen</i> = <i>sing – sang – sung</i>.",
    deZh: "<b>弱变化</b>（规则）动词过去时加 <b>-te</b>，过去分词是 <b>ge-…-t</b>：<i>machen – machte – gemacht</i>。<b>强变化</b>（不规则）动词要变元音，过去分词以 <b>-en</b> 结尾：<i>trinken – trank – getrunken</i>。少数<b>混合变化</b>动词两者兼有：<i>bringen – brachte – gebracht</i>。强变化动词的三个形式要一起记。",
    enZh: "英语也是日耳曼语言，所以体系相同：<i>walk – walked – walked</i>（弱变化）和 <i>drink – drank – drunk</i>（强变化）。元音变化常常都一样：<i>singen – sang – gesungen</i> = <i>sing – sang – sung</i>。",
    table: { caption: "Three forms", head: ["Infinitive","Präteritum","Perfekt","English"], speakCol: [0,1,2],
      rows: [
        ["machen","machte","hat gemacht","make – made – made"],
        ["trinken","trank","hat getrunken","drink – drank – drunk"],
        ["singen","sang","hat gesungen","sing – sang – sung"],
        ["gehen","ging","ist gegangen","go – went – gone"],
        ["sehen","sah","hat gesehen","see – saw – seen"],
        ["schreiben","schrieb","hat geschrieben","write – wrote – written"],
        ["bringen","brachte","hat gebracht","bring – brought – brought"],
        ["denken","dachte","hat gedacht","think – thought – thought"]
      ],
      zh: {"Three forms":"动词的三个形式","make – made – made":"做","drink – drank – drunk":"喝","sing – sang – sung":"唱","go – went – gone":"去","see – saw – seen":"看见","write – wrote – written":"写","bring – brought – brought":"带来","think – thought – thought":"想"}
    },
    ex: [
      ["Wir haben gestern zusammen gesungen.","We sang together yesterday.",null,"我们昨天一起唱了歌。"],
      ["Er hat mir Blumen gebracht.","He brought me flowers.","Mixed verb: vowel change <b>and</b> -t.","他给我带了花。","混合变化：既变元音，又加 -t。"]
    ] },

  { sec: "tense", de: "Perfekt", en: "Talking about the past", lvl: "different",
    deRule: "When speaking, Germans use the <b>Perfekt</b>: <i>haben</i> or <i>sein</i> + past participle at the end. It's fine even with <i>gestern</i> (yesterday). The simple past (Präteritum, <i>ich aß</i>) is mostly for writing, except <i>war</i>, <i>hatte</i> and the modal verbs.",
    enRule: "Simple past for a finished time: <i>I ate pizza yesterday</i>. The present perfect (<i>I have eaten</i>) can't be used with <i>yesterday</i>.",
    ex: [
      ["Ich habe gestern Pizza gegessen.","I ate pizza yesterday.","Built like “I have eaten”, but used for any past event."],
      ["Wir sind nach Berlin gefahren.","We went to Berlin.","Verbs of movement or change use <b>sein</b> (to be), not haben. Old English did the same: “Christ is risen”."]
    ],
    more: "zeiten" },

  { sec: "tense", de: "Partizip II", en: "The past participle", zh: "过去分词", lvl: "different",
    deRule: "Weak verbs: <b>ge- + stem + -t</b> (<i>gemacht, gekauft</i>). Strong verbs: <b>ge- + stem + -en</b>, often with a new vowel (<i>gefahren, getrunken</i>). Separable verbs put <i>ge</i> in the middle (<i>aufgestanden, eingekauft</i>). <b>No ge-</b> for verbs ending in <b>-ieren</b> (<i>studiert</i>) or starting with <b>be-, ver-, er-, ent-, emp-, zer-, ge-</b> (<i>besucht, verstanden</i>).",
    enRule: "Regular verbs add <b>-ed</b> (<i>worked</i>); irregular ones must be learned (<i>driven, drunk</i>). No prefix.",
    deZh: "弱变化动词：<b>ge- + 词干 + -t</b>（<i>gemacht、gekauft</i>）。强变化动词：<b>ge- + 词干 + -en</b>，常常变元音（<i>gefahren、getrunken</i>）。可分动词把 <i>ge</i> 放在中间（<i>aufgestanden、eingekauft</i>）。以 <b>-ieren</b> 结尾的动词（<i>studiert</i>）和以 <b>be-、ver-、er-、ent-、emp-、zer-、ge-</b> 开头的动词（<i>besucht、verstanden</i>）<b>不加 ge-</b>。",
    enZh: "规则动词加 <b>-ed</b>（<i>worked</i>），不规则动词要单独记（<i>driven、drunk</i>）。没有前缀。",
    table: { caption: "Making the participle", head: ["Type","Infinitive","Partizip II"], speakCol: [1,2],
      rows: [
        ["weak","kaufen","gekauft"],
        ["strong","fahren","gefahren"],
        ["separable","einkaufen","eingekauft"],
        ["separable, strong","aufstehen","aufgestanden"],
        ["be-, ver-, er- …","verstehen","verstanden"],
        ["-ieren","studieren","studiert"]
      ],
      zh: {"Making the participle":"过去分词的构成","Type":"类型","weak":"弱变化","strong":"强变化","separable":"可分动词","separable, strong":"可分、强变化","be-, ver-, er- …":"be-、ver-、er- 等前缀"}
    },
    ex: [
      ["Ich habe in Berlin studiert.","I studied in Berlin.",null,"我在柏林上过大学。"],
      ["Hast du das verstanden?","Did you understand that?",null,"你听懂了吗？"]
    ],
    trap: ["Ich habe das geverstanden.","Ich habe das verstanden."] },

  { sec: "tense", de: "Perfekt mit sein", en: "Perfect with “sein”", zh: "用 sein 构成的完成时", lvl: "different",
    deRule: "Most verbs form the Perfekt with <b>haben</b>, but verbs of <b>moving from A to B</b> (<i>gehen, fahren, kommen, fliegen</i>) and of <b>change of state</b> (<i>aufstehen, einschlafen, werden, sterben</i>) take <b>sein</b>. So do <i>sein, bleiben</i> and <i>passieren</i>.",
    enRule: "Always <b>have</b>: <i>I have gone, I have stayed</i>. (Old English had both, which survives in <i>he is gone</i>.)",
    deZh: "大多数动词用 <b>haben</b> 构成现在完成时，但表示<b>从 A 移动到 B</b> 的动词（<i>gehen、fahren、kommen、fliegen</i>）和表示<b>状态变化</b>的动词（<i>aufstehen、einschlafen、werden、sterben</i>）要用 <b>sein</b>。<i>sein、bleiben</i> 和 <i>passieren</i> 也用 <b>sein</b>。",
    enZh: "永远用 <b>have</b>：<i>I have gone, I have stayed</i>。（古英语两种都有，今天的 <i>he is gone</i> 就是遗留。）",
    ex: [
      ["Wir sind nach Hamburg gefahren.","We drove to Hamburg.",null,"我们开车去了汉堡。"],
      ["Ich bin um sechs aufgestanden.","I got up at six.","A change of state: lying → up.","我六点起的床。","状态变化：从躺着到起来。"],
      ["Was ist passiert?","What happened?",null,"发生了什么？"]
    ],
    trap: ["Ich habe nach Berlin gefahren.","Ich bin nach Berlin gefahren."] },

  { sec: "tense", de: "Präteritum", en: "Simple past", zh: "过去时", lvl: "different",
    deRule: "The written past: in books, news and stories. In speech, use it only for <b>sein</b> (<i>war</i>), <b>haben</b> (<i>hatte</i>), the <b>modal verbs</b> (<i>konnte, musste, wollte</i>) and <i>es gab</i>; everything else goes in the Perfekt. Weak verbs add <b>-te</b>; strong verbs change their vowel and have no ending for ich and er.",
    enRule: "The simple past (<i>I was, I went</i>) is the normal past in speech and writing.",
    deZh: "书面语的过去时：用于书籍、新闻和故事。口语里只有 <b>sein</b>（<i>war</i>）、<b>haben</b>（<i>hatte</i>）、<b>情态动词</b>（<i>konnte、musste、wollte</i>）和 <i>es gab</i> 用过去时，其他动词都用现在完成时。弱变化动词加 <b>-te</b>；强变化动词变元音，ich 和 er 的形式没有词尾。",
    enZh: "一般过去时（<i>I was, I went</i>）在口语和书面语里都是最常用的过去时。",
    table: { caption: "Präteritum of sein, haben, können", head: ["","sein","haben","können"], speakCol: [1,2,3],
      rows: [
        ["ich","war","hatte","konnte"],
        ["du","warst","hattest","konntest"],
        ["er / sie / es","war","hatte","konnte"],
        ["wir","waren","hatten","konnten"],
        ["ihr","wart","hattet","konntet"],
        ["sie / Sie","waren","hatten","konnten"]
      ],
      zh: {"Präteritum of sein, haben, können":"sein、haben、können 的过去时"}
    },
    ex: [
      ["Gestern war ich krank und hatte keine Zeit.","Yesterday I was ill and had no time.",null,"我昨天病了，没有时间。"],
      ["Es war einmal ein König.","Once upon a time there was a king.","Fairy tales are told in the Präteritum.","从前有一个国王。","童话故事用过去时讲述。"]
    ],
    more: "zeiten" },

  { sec: "tense", de: "Plusquamperfekt", en: "Past perfect: had done", zh: "过去完成时", lvl: "same",
    deRule: "<b>hatte / war</b> + past participle, for something that happened before another past event: <i>Als ich ankam, war der Zug schon abgefahren</i>.",
    enRule: "<b>had</b> + past participle: <i>When I arrived, the train had already left</i>.",
    deZh: "<b>hatte / war</b> + 过去分词，表示发生在另一个过去事件之前的事：<i>Als ich ankam, war der Zug schon abgefahren</i>。",
    enZh: "<b>had</b> + 过去分词：<i>When I arrived, the train had already left</i>。",
    ex: [
      ["Als ich ankam, war der Zug schon abgefahren.","When I arrived, the train had already left.",null,"我到的时候，火车已经开走了。"],
      ["Ich hatte das Buch schon gelesen.","I had already read the book.",null,"我那时已经读过这本书了。"]
    ] },

  { sec: "tense", de: "Futur", en: "Future", lvl: "similar",
    deRule: "<b>werden</b> + infinitive at the end: <i>Es wird regnen</i>. But for plans Germans usually just use the <b>present + a time word</b>: <i>Ich komme morgen</i>.",
    enRule: "<b>will</b> + verb, <i>going to</i>, or the present continuous: <i>I'm coming tomorrow</i>.",
    ex: [
      ["Ich komme morgen.","I'm coming tomorrow."],
      ["Es wird regnen.","It will rain."],
      ["Ich will morgen kommen.","I want to come tomorrow.","False friend: <b>ich will</b> comes from <i>wollen</i> and means “I want”. “I will” is <b>ich werde</b>."]
    ],
    more: "zeiten" },

  { sec: "tense", de: "Futur II", en: "will have done", zh: "将来完成时", lvl: "similar",
    deRule: "<b>werden</b> + participle + <b>haben / sein</b>: <i>Bis Montag werde ich es gemacht haben</i>. It is mostly used to guess about the past: <i>Er wird den Zug verpasst haben</i> (he has probably missed the train).",
    enRule: "<b>will have</b> + participle: <i>By Monday I will have done it</i>. Guesses also work: <i>He'll have missed the train</i>.",
    deZh: "<b>werden</b> + 过去分词 + <b>haben / sein</b>：<i>Bis Montag werde ich es gemacht haben</i>。它主要用来推测过去发生的事：<i>Er wird den Zug verpasst haben</i>（他大概是没赶上火车）。",
    enZh: "<b>will have</b> + 过去分词：<i>By Monday I will have done it</i>。也可以表示推测：<i>He'll have missed the train</i>。",
    ex: [
      ["Bis Montag werde ich es gemacht haben.","By Monday I will have done it.",null,"到星期一我就会做完。"],
      ["Er ist nicht da. Er wird den Zug verpasst haben.","He's not here. He'll have missed the train.","A guess, not a future.","他不在。他大概是没赶上火车。","表示推测，不是将来。"]
    ] },


  /* ==================== MORE ABOUT VERBS ==================== */
  { sec: "verbs", de: "Modalverben", en: "Modal verbs", lvl: "similar",
    deRule: "Like English modals, they take a bare infinitive (no <i>zu</i>), but the infinitive goes to the <b>end</b>. Watch the two traps: <b>muss nicht</b> and <b>will</b>.",
    enRule: "<i>can, must, may, should</i> + bare verb: <i>I can swim</i>.",
    table: { caption: "Modal verbs", head: ["German","English"], speakCol: 0,
      rows: [
        ["können","can, be able to"],
        ["müssen","must, have to"],
        ["nicht müssen","don't have to (not “mustn't”!)"],
        ["dürfen","may, be allowed to"],
        ["nicht dürfen","mustn't, not be allowed to"],
        ["wollen","want to (not “will”!)"],
        ["sollen","should, be supposed to"],
        ["möchten","would like to"]
      ]
    },
    ex: [
      ["Ich kann heute nicht kommen.","I can't come today."],
      ["Du musst das nicht machen.","You don't have to do that."],
      ["Hier darf man nicht parken.","You mustn't park here."]
    ] },

  { sec: "verbs", de: "Modalverben in der Vergangenheit", en: "could, had to, wanted to", zh: "情态动词的过去时", lvl: "similar",
    deRule: "Modal verbs use the <b>Präteritum</b> even in speech: <i>konnte, musste, wollte, durfte, sollte</i> (no umlaut). <i>möchte</i> has no past: use <b>wollte</b>. The Perfekt exists but is clumsy: two infinitives at the end (<i>Ich habe arbeiten müssen</i>).",
    enRule: "<b>could</b>, <b>had to</b>, <b>wanted to</b>, <b>was allowed to</b>, <b>was supposed to</b>.",
    deZh: "情态动词在口语里也用<b>过去时</b>：<i>konnte、musste、wollte、durfte、sollte</i>（去掉变元音）。<i>möchte</i> 没有过去时，用 <b>wollte</b>。现在完成时也有，但很拗口：句末是两个不定式（<i>Ich habe arbeiten müssen</i>）。",
    enZh: "<b>could</b>、<b>had to</b>、<b>wanted to</b>、<b>was allowed to</b>、<b>was supposed to</b>。",
    ex: [
      ["Ich konnte gestern nicht kommen.","I couldn't come yesterday.",null,"我昨天没能来。"],
      ["Wir mussten lange warten.","We had to wait a long time.",null,"我们不得不等了很久。"],
      ["Er wollte nach Hause gehen.","He wanted to go home.",null,"他想回家。"]
    ],
    trap: ["Ich möchtete einen Kaffee.","Ich wollte einen Kaffee."] },

  { sec: "verbs", de: "Trennbare Verben", en: "Separable verbs ↔ phrasal verbs", lvl: "similar",
    deRule: "Many verbs have a prefix that breaks off and goes to the <b>end</b>: <i>aufstehen</i> → <i>Ich stehe um sieben <b>auf</b></i>.",
    enRule: "Phrasal verbs work the same way: <i>get up</i>, <i>turn off</i>, <i>call back</i>. English moves the little word to the end too: <i>turn the light off</i>.",
    ex: [
      ["Ich stehe um sieben Uhr auf.","I get up at seven o'clock."],
      ["Mach bitte das Licht aus.","Please turn the light off.","ausmachen ≈ turn off: in both languages the particle ends up after the object."],
      ["Ich rufe dich morgen an.","I'll call you tomorrow."]
    ],
    more: "satzbau" },

  { sec: "verbs", de: "Untrennbare Verben", en: "Prefixes that never split", zh: "不可分动词", lvl: "similar",
    deRule: "The prefixes <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b> stay attached, are never stressed, and the participle has <b>no ge-</b>: <i>verstehen → Ich verstehe → verstanden</i>. Watch the false friend <b>bekommen</b> = to get (not “become”).",
    enRule: "Prefixes like <i>under-</i>, <i>be-</i>, <i>for-</i> also stay attached: <i>understand, become, forget</i>.",
    deZh: "前缀 <b>be-、emp-、ent-、er-、ge-、miss-、ver-、zer-</b> 永远不分开，不重读，过去分词<b>不加 ge-</b>：<i>verstehen → Ich verstehe → verstanden</i>。注意“假朋友” <b>bekommen</b> = 得到（不是 become“成为”）。",
    enZh: "<i>under-</i>、<i>be-</i>、<i>for-</i> 这类前缀也不分开：<i>understand、become、forget</i>。",
    ex: [
      ["Ich habe einen Brief bekommen.","I got a letter.","<i>bekommen</i> = to get, receive.","我收到了一封信。","<i>bekommen</i> = 得到、收到。"],
      ["Ich vergesse immer seinen Namen.","I always forget his name.",null,"我总是忘记他的名字。"]
    ],
    trap: ["Ich habe das Geld gebekommen.","Ich habe das Geld bekommen."] },

  { sec: "verbs", de: "Reflexive Verben", en: "Reflexive verbs", lvl: "different",
    deRule: "Many verbs need <b>sich</b> (oneself) where English has nothing: <i>sich freuen</i> (to be glad), <i>sich setzen</i> (to sit down), <i>sich erinnern</i> (to remember).",
    enRule: "<i>myself, yourself</i> only when the action really turns back on you: <i>I hurt myself</i>.",
    ex: [
      ["Ich freue mich auf das Wochenende.","I'm looking forward to the weekend."],
      ["Setz dich!","Sit down!"],
      ["Ich erinnere mich nicht.","I don't remember."]
    ] },

  { sec: "verbs", de: "Verben mit Dativ", en: "Verbs that take the Dativ", zh: "支配第三格的动词", lvl: "different",
    deRule: "Some common verbs take a <b>Dativ</b> object where English has a plain object: <b>helfen, danken, gefallen, gehören, antworten, gratulieren, schmecken, passen, glauben</b> (someone), <b>folgen, fehlen</b>.",
    enRule: "A plain object: <i>help him, thank her, answer me</i>. <i>like</i> works the other way round from <i>gefallen</i>: <i>I like the picture</i> = <i>Das Bild gefällt mir</i> (the picture pleases me).",
    deZh: "一些常用动词的宾语要用<b>第三格</b>，而英语用普通宾语：<b>helfen、danken、gefallen、gehören、antworten、gratulieren、schmecken、passen、glauben</b>（相信某人）、<b>folgen、fehlen</b>。",
    enZh: "英语用普通宾语：<i>help him, thank her, answer me</i>。<i>like</i> 和 <i>gefallen</i> 的方向正好相反：<i>I like the picture</i> = <i>Das Bild gefällt mir</i>（这幅画让我喜欢）。",
    ex: [
      ["Kannst du mir helfen?","Can you help me?","<b>mir</b>, not <i>mich</i>.","你能帮我吗？","用 <b>mir</b>，不用 <i>mich</i>。"],
      ["Ich danke Ihnen für die Hilfe.","Thank you for your help.",null,"谢谢您的帮助。"],
      ["Du fehlst mir.","I miss you.","Literally “you are missing to me”.","我想你。","字面意思是“你对我来说缺失了”。"]
    ],
    trap: ["Ich helfe dich.","Ich helfe dir."] },

  { sec: "verbs", de: "Verben mit Präposition", en: "Verbs with a fixed preposition", zh: "固定搭配介词的动词", lvl: "similar",
    deRule: "Many verbs come with a fixed preposition and case, and it is often <b>not</b> the one English uses. Learn them as a unit: <i>warten <b>auf</b> + Akk</i> (wait for).",
    enRule: "English has the same thing: <i>wait for, think of, be interested in, look forward to</i>. Only the prepositions differ.",
    deZh: "很多动词带有固定的介词和格，而且往往<b>不是</b>英语用的那个介词。要整体记忆：<i>warten <b>auf</b> + 第四格</i>（等待）。",
    enZh: "英语也有固定搭配：<i>wait for、think of、be interested in、look forward to</i>。只是介词不同。",
    table: { caption: "Common verbs with prepositions", head: ["German","English","Example"], speakCol: [0,2],
      rows: [
        ["warten auf + Akk","wait for","Ich warte auf dich."],
        ["denken an + Akk","think of","Ich denke oft an dich."],
        ["sich freuen auf + Akk","look forward to","Ich freue mich auf den Urlaub."],
        ["sich freuen über + Akk","be happy about","Sie freut sich über das Geschenk."],
        ["sich interessieren für + Akk","be interested in","Er interessiert sich für Musik."],
        ["Angst haben vor + Dat","be afraid of","Das Kind hat Angst vor dem Hund."],
        ["träumen von + Dat","dream of","Ich träume von einem Haus am Meer."],
        ["fragen nach + Dat","ask about","Er fragt nach dem Weg."]
      ],
      zh: {"Common verbs with prepositions":"常用的动词与介词搭配","German":"德语","English":"英语","Example":"例句","wait for":"等待","think of":"想念、想到","look forward to":"期待","be happy about":"为……高兴","be interested in":"对……感兴趣","be afraid of":"害怕","dream of":"梦想","ask about":"询问"}
    },
    ex: [
      ["Ich freue mich auf das Wochenende.","I'm looking forward to the weekend.","<i>auf</i> = something coming; <i>über</i> = something that has happened.","我很期待周末。","<i>auf</i> 指将要发生的事；<i>über</i> 指已经发生的事。"],
      ["Er interessiert sich für Fußball.","He's interested in football.",null,"他对足球感兴趣。"]
    ],
    trap: ["Ich warte für den Bus.","Ich warte auf den Bus."] },

  { sec: "verbs", de: "stellen – stehen, legen – liegen", en: "put vs. be", zh: "放置与位置动词", lvl: "different",
    deRule: "German says <b>how</b> something is placed. Put it somewhere (+ Akk): <b>stellen</b> (upright), <b>legen</b> (flat), <b>setzen</b> (sitting), <b>hängen</b>. Where it is (+ Dat): <b>stehen</b>, <b>liegen</b>, <b>sitzen</b>, <b>hängen</b>. A bottle <i>steht</i>, a book on its side <i>liegt</i>.",
    enRule: "One verb for all: <b>put</b>, and <b>be</b> for where it is: <i>Put the bottle on the table. The bottle is on the table.</i>",
    deZh: "德语要说明东西<b>以什么姿态</b>放置。把东西放到某处（+ 第四格）：<b>stellen</b>（竖着放）、<b>legen</b>（平放）、<b>setzen</b>（让……坐）、<b>hängen</b>（挂）。东西在某处（+ 第三格）：<b>stehen</b>（立着）、<b>liegen</b>（躺着）、<b>sitzen</b>（坐着）、<b>hängen</b>（挂着）。瓶子是 <i>steht</i>，平放的书是 <i>liegt</i>。",
    enZh: "一个词通用：放用 <b>put</b>，在哪里用 <b>be</b>：<i>Put the bottle on the table. The bottle is on the table.</i>",
    table: { caption: "Putting and being", head: ["Put (where to? + Akk)","Be (where? + Dat)","How"], speakCol: [0,1],
      rows: [
        ["stellen","stehen","upright"],
        ["legen","liegen","lying flat"],
        ["setzen","sitzen","sitting"],
        ["hängen","hängen","hanging"]
      ],
      zh: {"Putting and being":"放置与位置","Put (where to? + Akk)":"放（去哪里？+ 第四格）","Be (where? + Dat)":"在（在哪里？+ 第三格）","How":"姿态","upright":"竖着","lying flat":"平躺","sitting":"坐着","hanging":"挂着"}
    },
    ex: [
      ["Ich stelle die Flasche auf den Tisch. Jetzt steht sie auf dem Tisch.","I put the bottle on the table. Now it's on the table.",null,"我把瓶子放到桌子上。现在它立在桌子上。"],
      ["Ich lege das Handy aufs Bett. Es liegt auf dem Bett.","I put the phone on the bed. It's on the bed.",null,"我把手机放到床上。它在床上。"]
    ],
    trap: ["Das Buch steht auf dem Boden.","Das Buch liegt auf dem Boden."] },

  { sec: "verbs", de: "kennen, wissen, können", en: "Three ways to “know”", zh: "三种“知道”", lvl: "different",
    deRule: "<b>kennen</b> = to know a person, place or thing (be familiar with it). <b>wissen</b> = to know a fact (often + dass, ob, wo…): <i>ich weiß, du weißt, er weiß</i>. <b>können</b> = to know how to, also a language: <i>Ich kann Deutsch</i>.",
    enRule: "One verb, <b>know</b>, for all three: <i>I know Berlin. I know that he's here. I know German.</i>",
    deZh: "<b>kennen</b> = 认识某人、某地或某物（熟悉）。<b>wissen</b> = 知道某个事实（常接 dass、ob、wo 等）：<i>ich weiß、du weißt、er weiß</i>。<b>können</b> = 会（做某事），也可以指会一门语言：<i>Ich kann Deutsch</i>。",
    enZh: "一个 <b>know</b> 表示全部三种意思：<i>I know Berlin. I know that he's here. I know German.</i>",
    ex: [
      ["Kennst du meinen Bruder?","Do you know my brother?",null,"你认识我哥哥吗？"],
      ["Weißt du, wo er wohnt?","Do you know where he lives?",null,"你知道他住在哪里吗？"],
      ["Sie kann sehr gut Englisch.","She knows English very well.",null,"她英语很好。"]
    ],
    trap: ["Ich kenne, dass er krank ist.","Ich weiß, dass er krank ist."] },

  { sec: "verbs", de: "werden", en: "become, will, is being", zh: "werden 的三种用法", lvl: "similar",
    deRule: "<b>werden</b> has three jobs. Alone: <b>to become</b> (<i>Er wird Arzt</i>). + infinitive: <b>future</b> (<i>Es wird regnen</i>). + participle: <b>passive</b> (<i>Das Auto wird repariert</i>). Its Konjunktiv <b>würde</b> = would. Forms: ich werde, du wirst, er wird.",
    enRule: "Three different words: <b>become / get</b>, <b>will</b>, and <b>be</b> + participle for the passive.",
    deZh: "<b>werden</b> 有三种用法。单独用：<b>成为、变得</b>（<i>Er wird Arzt</i>）。+ 不定式：<b>将来时</b>（<i>Es wird regnen</i>）。+ 过去分词：<b>被动态</b>（<i>Das Auto wird repariert</i>）。它的虚拟式 <b>würde</b> = would。变位：ich werde、du wirst、er wird。",
    enZh: "英语用三个不同的词：<b>become / get</b>、<b>will</b>，以及被动态的 <b>be</b> + 过去分词。",
    ex: [
      ["Es wird dunkel.","It's getting dark.","become / get","天黑了。","变得"],
      ["Ich werde dich anrufen.","I will call you.","future","我会给你打电话。","将来"],
      ["Hier wird ein Haus gebaut.","A house is being built here.","passive","这里在盖一栋房子。","被动"]
    ],
    trap: ["Er wird ein Arzt.","Er wird Arzt."] },

  { sec: "verbs", de: "lassen", en: "let, have something done", zh: "lassen 的用法", lvl: "similar",
    deRule: "<b>lassen</b> + infinitive = <b>let</b> someone do something, or <b>have</b> something done by someone else: <i>Ich lasse mir die Haare schneiden</i>. Alone it means to leave: <i>Ich lasse das Auto zu Hause</i>. <b>Lass uns …</b> = let's …",
    enRule: "<b>let</b> + verb (<i>let me go</i>), <b>have / get</b> something done (<i>I'm having my hair cut</i>), <b>leave</b>, <b>let's</b>.",
    deZh: "<b>lassen</b> + 不定式 = <b>让</b>某人做某事，或者<b>请别人</b>做某事：<i>Ich lasse mir die Haare schneiden</i>（我去理发）。单独用是“留下”：<i>Ich lasse das Auto zu Hause</i>。<b>Lass uns …</b> = 我们……吧。",
    enZh: "<b>let</b> + 动词（<i>let me go</i>）、<b>have / get</b> something done（<i>I'm having my hair cut</i>）、<b>leave</b>、<b>let's</b>。",
    ex: [
      ["Ich lasse mein Auto reparieren.","I'm having my car repaired.",null,"我把车送去修。"],
      ["Lass mich in Ruhe!","Leave me alone!",null,"别烦我！"],
      ["Lass uns gehen!","Let's go!",null,"我们走吧！"]
    ] },

  { sec: "verbs", de: "Infinitiv ohne zu", en: "go shopping, hear him sing", zh: "不带 zu 的不定式", lvl: "similar",
    deRule: "Besides the modal verbs, a few verbs take an infinitive <b>without zu</b>: <b>gehen</b> (<i>Ich gehe schwimmen</i>), <b>sehen, hören</b> (<i>Ich höre ihn singen</i>), <b>lassen</b>, <b>bleiben</b> (<i>Bleib sitzen!</i>), <b>lernen</b>.",
    enRule: "<i>go</i> + <b>-ing</b> (<i>go swimming</i>), <i>see / hear</i> + bare verb (<i>I hear him sing</i>), <i>stay</i> + -ing (<i>stay sitting</i>).",
    deZh: "除了情态动词，还有几个动词后面接<b>不带 zu</b> 的不定式：<b>gehen</b>（<i>Ich gehe schwimmen</i>）、<b>sehen、hören</b>（<i>Ich höre ihn singen</i>）、<b>lassen</b>、<b>bleiben</b>（<i>Bleib sitzen!</i>）、<b>lernen</b>。",
    enZh: "<i>go</i> + <b>-ing</b>（<i>go swimming</i>）、<i>see / hear</i> + 原形动词（<i>I hear him sing</i>）、<i>stay</i> + -ing（<i>stay sitting</i>）。",
    ex: [
      ["Wir gehen heute Abend essen.","We're going out to eat tonight.",null,"我们今晚出去吃饭。"],
      ["Ich sehe die Kinder im Garten spielen.","I see the children playing in the garden.",null,"我看见孩子们在花园里玩。"]
    ],
    trap: ["Ich gehe zu schwimmen.","Ich gehe schwimmen."] },

  { sec: "verbs", de: "Imperativ", en: "Commands", lvl: "similar",
    deRule: "Verb first, with a form for each “you”: <i>Komm!</i> (du), <i>Kommt!</i> (ihr), <i>Kommen Sie!</i> (polite). <i>bitte</i> softens it.",
    enRule: "<i>Come!</i> for everyone; <i>please</i> softens it.",
    ex: [
      ["Komm bitte her!","Please come here!"],
      ["Warten Sie bitte einen Moment.","Please wait a moment."]
    ] },

  { sec: "verbs", de: "Passiv", en: "Passive", lvl: "similar",
    deRule: "<b>werden</b> + past participle at the end: <i>Das Haus wird gebaut</i>. (<i>Das Haus ist gebaut</i> means it is already finished.)",
    enRule: "<b>be</b> + past participle: <i>The house is being built</i>.",
    ex: [
      ["Das Haus wird gebaut.","The house is being built."],
      ["Das Auto wurde repariert.","The car was repaired."],
      ["Hier wird Deutsch gesprochen.","German is spoken here."]
    ] },

  { sec: "verbs", de: "Passiv: weitere Formen", en: "More passive forms", zh: "被动态的其他形式", lvl: "similar",
    deRule: "Past: <b>wurde</b> + participle (<i>Das Haus wurde 1900 gebaut</i>) or <b>ist … worden</b> (Perfekt). With a modal: participle + <b>werden</b> at the end (<i>Das muss gemacht werden</i>). A <b>state</b> (the result) uses <b>sein</b>: <i>Der Laden ist geschlossen</i>. In speech <b>man</b> often replaces the passive.",
    enRule: "<i>was built</i>, <i>has been built</i>, <i>must be done</i>. English uses <b>be</b> for both action and state: <i>the shop is closed</i> (state), <i>the shop is being closed</i> (action).",
    deZh: "过去：<b>wurde</b> + 过去分词（<i>Das Haus wurde 1900 gebaut</i>），或现在完成时 <b>ist … worden</b>。和情态动词连用：过去分词 + <b>werden</b> 放在句末（<i>Das muss gemacht werden</i>）。表示<b>状态</b>（结果）用 <b>sein</b>：<i>Der Laden ist geschlossen</i>。口语里常用 <b>man</b> 代替被动态。",
    enZh: "<i>was built</i>、<i>has been built</i>、<i>must be done</i>。英语的动作和状态都用 <b>be</b>：<i>the shop is closed</i>（状态）、<i>the shop is being closed</i>（动作）。",
    ex: [
      ["Das Haus wurde 1900 gebaut.","The house was built in 1900.",null,"这栋房子建于 1900 年。"],
      ["Das Fenster muss repariert werden.","The window must be repaired.",null,"窗户必须修理。"],
      ["Die Tür ist geschlossen.","The door is closed.","A state: <b>sein</b>. The action would be <i>Die Tür wird geschlossen</i>.","门是关着的。","表示状态：用 <b>sein</b>。表示动作则是 <i>Die Tür wird geschlossen</i>。"]
    ] },

  { sec: "verbs", de: "Konjunktiv II", en: "would, could, if I were", lvl: "similar",
    deRule: "<b>würde</b> + infinitive = would + verb. With <i>sein</i> and <i>haben</i> use <b>wäre</b> (would be, were) and <b>hätte</b> (would have, had). <b>könnte</b> = could.",
    enRule: "<b>would</b> + verb; <i>if I were / if I had</i>; <i>could</i>.",
    ex: [
      ["Wenn ich Zeit hätte, würde ich kommen.","If I had time, I would come."],
      ["Ich wäre gern reich.","I'd like to be rich."],
      ["Könnten Sie mir helfen?","Could you help me?","The polite way to ask, as in English."]
    ] },

  { sec: "verbs", de: "Höfliche Bitten", en: "Polite requests", zh: "礼貌的请求", lvl: "similar",
    deRule: "The Konjunktiv II makes a request polite: <b>Könnten Sie …?</b> (could you), <b>Würden Sie …?</b> (would you), <b>Ich hätte gern …</b> (I'd like, when ordering), <b>Ich würde gern …</b> (I'd like to), <b>Wäre es möglich, …?</b> Add <i>bitte</i>.",
    enRule: "Exactly the same idea: <i>Could you…? Would you…? I'd like… Would it be possible…?</i>",
    deZh: "用第二虚拟式让请求更礼貌：<b>Könnten Sie …?</b>（您能……吗）、<b>Würden Sie …?</b>（您愿意……吗）、<b>Ich hätte gern …</b>（我想要……，点餐时用）、<b>Ich würde gern …</b>（我想做……）、<b>Wäre es möglich, …?</b>（……可以吗）。再加上 <i>bitte</i>。",
    enZh: "思路完全相同：<i>Could you…? Would you…? I'd like… Would it be possible…?</i>",
    ex: [
      ["Ich hätte gern ein Stück Kuchen.","I'd like a piece of cake.",null,"我想要一块蛋糕。"],
      ["Könnten Sie bitte das Fenster schließen?","Could you please close the window?",null,"您能把窗户关上吗？"],
      ["Würden Sie mir bitte helfen?","Would you help me, please?",null,"您能帮我一下吗？"]
    ] },

  { sec: "verbs", de: "Konjunktiv II der Vergangenheit", en: "would have, could have", zh: "过去虚拟式", lvl: "similar",
    deRule: "<b>hätte / wäre</b> + past participle for things that did not happen: <i>Wenn ich Zeit gehabt hätte, wäre ich gekommen</i>. With modals: <b>hätte</b> + two infinitives (<i>Du hättest anrufen können</i>).",
    enRule: "<i>If I <b>had had</b> time, I <b>would have</b> come.</i> <i>You <b>could have</b> called.</i>",
    deZh: "<b>hätte / wäre</b> + 过去分词，表示没有发生的事：<i>Wenn ich Zeit gehabt hätte, wäre ich gekommen</i>。和情态动词连用：<b>hätte</b> + 两个不定式（<i>Du hättest anrufen können</i>）。",
    enZh: "<i>If I <b>had had</b> time, I <b>would have</b> come.</i> <i>You <b>could have</b> called.</i>",
    ex: [
      ["Wenn ich Zeit gehabt hätte, wäre ich gekommen.","If I had had time, I would have come.",null,"如果我当时有时间，我就来了。"],
      ["Du hättest mich anrufen können.","You could have called me.",null,"你本可以给我打电话的。"]
    ] },

  { sec: "verbs", de: "Konjunktiv I", en: "Reported speech", zh: "第一虚拟式（间接引语）", lvl: "different",
    deRule: "News and formal writing report what someone said with the <b>Konjunktiv I</b>, mostly the er/sie form: <i>Er sagt, er <b>sei</b> krank</i>; <i>sie <b>habe</b> keine Zeit</i>. It shows “this is what they said, not what we claim”. In speech, people use the normal form: <i>Er sagt, dass er krank ist</i>.",
    enRule: "No special form: English shifts the tense back (<i>He said he <b>was</b> ill</i>) or just reports normally.",
    deZh: "新闻和正式书面语用<b>第一虚拟式</b>转述别人的话，主要是 er/sie 形式：<i>Er sagt, er <b>sei</b> krank</i>；<i>sie <b>habe</b> keine Zeit</i>。它表示“这是他说的，不是我们断定的”。口语里用普通形式：<i>Er sagt, dass er krank ist</i>。",
    enZh: "没有专门的形式：英语把时态往后推（<i>He said he <b>was</b> ill</i>），或者直接正常转述。",
    ex: [
      ["Der Minister sagte, er habe nichts gewusst.","The minister said he had known nothing.","Typical of the news.","部长说，他什么都不知道。","新闻里的典型用法。"],
      ["Sie sagt, sie sei müde.","She says she's tired.",null,"她说她累了。"]
    ] },

  { sec: "verbs", de: "Partizipien als Adjektive", en: "Participles as adjectives", zh: "分词作形容词", lvl: "similar",
    deRule: "Both participles can stand before a noun, <b>with adjective endings</b>. Partizip I = infinitive + <b>-d</b>, an action going on: <i>das lachende Kind</i>. Partizip II = finished, often passive: <i>das gekochte Ei</i>.",
    enRule: "<b>-ing</b> and <b>-ed</b> forms before a noun, without endings: <i>the laughing child</i>, <i>the boiled egg</i>.",
    deZh: "两种分词都可以放在名词前面，<b>要加形容词词尾</b>。第一分词 = 不定式 + <b>-d</b>，表示正在进行的动作：<i>das lachende Kind</i>。第二分词表示完成，常有被动意味：<i>das gekochte Ei</i>。",
    enZh: "名词前的 <b>-ing</b> 和 <b>-ed</b> 形式，不加词尾：<i>the laughing child</i>、<i>the boiled egg</i>。",
    ex: [
      ["Das schlafende Baby ist süß.","The sleeping baby is sweet.",null,"那个睡着的宝宝很可爱。"],
      ["Ich esse gern gekochte Eier.","I like boiled eggs.",null,"我喜欢吃煮鸡蛋。"]
    ] },


  /* ==================== ADJECTIVES AND ADVERBS ==================== */
  { sec: "adj", de: "Adjektivendungen", en: "Adjective endings", lvl: "different",
    deRule: "Before a noun, an adjective takes an <b>ending</b> that depends on gender, case and article: <i>der gut<b>e</b> Wein</i>, <i>ein gut<b>er</b> Wein</i>. After the noun (with <i>sein</i>) there is no ending: <i>Der Wein ist gut</i>.",
    enRule: "Adjectives never change: <i>good wine, the good wine, a good wine</i>.",
    table: { caption: "Adjective endings", head: ["","after der, die, das","after ein, kein, mein","no article"], speakCol: [1,2,3],
      rows: [
        ["Nom. masc.","der gute Wein","ein guter Wein","guter Wein"],
        ["Nom. fem.","die gute Milch","eine gute Milch","gute Milch"],
        ["Nom. neut.","das gute Brot","ein gutes Brot","gutes Brot"],
        ["Akk. masc.","den guten Wein","einen guten Wein","guten Wein"],
        ["Dat. masc.","dem guten Wein","einem guten Wein","gutem Wein"],
        ["Dat. fem.","der guten Milch","einer guten Milch","guter Milch"],
        ["Gen. masc.","des guten Weins","eines guten Weins","guten Weins"],
        ["Plural Nom./Akk.","die guten Weine","keine guten Weine","gute Weine"],
        ["Plural Dat.","den guten Weinen","keinen guten Weinen","guten Weinen"]
      ],
      zh: {"Adjective endings":"形容词词尾","after der, die, das":"在 der、die、das 之后","after ein, kein, mein":"在 ein、kein、mein 之后","no article":"没有冠词","Nom. masc.":"第一格 阳性","Nom. fem.":"第一格 阴性","Nom. neut.":"第一格 中性","Akk. masc.":"第四格 阳性","Dat. masc.":"第三格 阳性","Dat. fem.":"第三格 阴性","Gen. masc.":"第二格 阳性","Plural Nom./Akk.":"复数 第一格/第四格","Plural Dat.":"复数 第三格"}
    },
    ex: [
      ["Das ist ein guter Wein.","That's a good wine."],
      ["Der Wein ist gut.","The wine is good.","No ending after <i>sein</i>, just like English."]
    ] },

  { sec: "adj", de: "Steigerung", en: "Comparing", lvl: "similar",
    deRule: "Always <b>-er</b> and <b>am -sten</b>, even for long words: <i>interessant → interessanter</i>. Short words often add an umlaut (<i>alt → älter</i>). “Than” = <b>als</b>; “as … as” = <b>so … wie</b>. And just like English: <i>gut, besser, am besten</i> = good, better, best.",
    enRule: "<i>-er / -est</i> for short words, <i>more / most</i> for long ones: <i>more interesting</i>.",
    ex: [
      ["Berlin ist größer als München.","Berlin is bigger than Munich."],
      ["Dieses Buch ist interessanter.","This book is more interesting."],
      ["Er ist so alt wie ich.","He's as old as me."]
    ],
    trap: ["Das ist mehr interessant.","Das ist interessanter."] },

  { sec: "adj", de: "Adjektive als Nomen", en: "Adjectives as nouns", zh: "形容词名词化", lvl: "similar",
    deRule: "An adjective becomes a noun with a <b>capital letter</b> and keeps its <b>adjective ending</b>: <i>der Deutsche, ein Deutscher, die Deutschen</i>; <i>der Kranke</i> (the sick man). After <b>etwas, nichts, viel, wenig</b> it is neuter: <i>etwas Neues</i>, <i>nichts Besonderes</i>, <i>alles Gute</i>.",
    enRule: "Only for groups (<i>the rich, the young</i>) and a few fixed words. Otherwise <i>a German</i>, <i>a sick man</i>, <i>something new</i>, <i>nothing special</i>.",
    deZh: "形容词首字母<b>大写</b>就变成名词，并保留<b>形容词词尾</b>：<i>der Deutsche、ein Deutscher、die Deutschen</i>；<i>der Kranke</i>（病人）。在 <b>etwas、nichts、viel、wenig</b> 后面用中性：<i>etwas Neues</i>（新东西）、<i>nichts Besonderes</i>（没什么特别的）、<i>alles Gute</i>（一切顺利）。",
    enZh: "英语只用于群体（<i>the rich, the young</i>）和少数固定说法。其他情况说 <i>a German</i>、<i>a sick man</i>、<i>something new</i>、<i>nothing special</i>。",
    ex: [
      ["Gibt es etwas Neues?","Is there anything new?",null,"有什么新消息吗？"],
      ["Alles Gute zum Geburtstag!","Happy birthday!","Literally “all good for the birthday”.","生日快乐！","字面意思是“祝生日一切都好”。"],
      ["Mein Nachbar ist ein Deutscher.","My neighbour is (a) German.",null,"我的邻居是德国人。"]
    ] },

  { sec: "adj", de: "Adverbien", en: "Adverbs: no -ly", zh: "副词：不加 -ly", lvl: "different",
    deRule: "Most adjectives work as adverbs <b>unchanged</b>: <i>Er fährt schnell</i> (he drives fast), <i>Sie singt schön</i> (she sings beautifully). No ending, no -ly.",
    enRule: "Adverbs usually add <b>-ly</b>: <i>quick → quickly</i>, <i>beautiful → beautifully</i> (with a few exceptions like <i>fast, hard, well</i>).",
    deZh: "大多数形容词可以<b>原样</b>当副词用：<i>Er fährt schnell</i>（他开得快）、<i>Sie singt schön</i>（她唱得好听）。不加词尾，也没有 -ly。",
    enZh: "副词一般加 <b>-ly</b>：<i>quick → quickly</i>、<i>beautiful → beautifully</i>（少数例外如 <i>fast、hard、well</i>）。",
    ex: [
      ["Sprich bitte langsam!","Please speak slowly!",null,"请说慢一点！"],
      ["Das hast du gut gemacht.","You did that well.","<i>gut</i> = good and well.","你做得很好。","<i>gut</i> 既是“好的”也是“好地”。"]
    ],
    trap: ["Er fährt schnelle.","Er fährt schnell."] },

  { sec: "adj", de: "gern, lieber, am liebsten", en: "to like doing, prefer, like best", zh: "喜欢、更喜欢、最喜欢", lvl: "different",
    deRule: "To say you like <b>doing</b> something, add <b>gern</b> to the verb: <i>Ich schwimme gern</i>. Prefer: <b>lieber</b>; like best: <b>am liebsten</b>. For liking <b>things</b> use <b>mögen</b> (<i>Ich mag Katzen</i>) or <b>gefallen</b>.",
    enRule: "A verb: <i>I <b>like</b> swimming</i>, <i>I <b>prefer</b> tea</i>, <i>I like coffee <b>best</b></i>.",
    deZh: "说喜欢<b>做</b>某事，在动词后加 <b>gern</b>：<i>Ich schwimme gern</i>。更喜欢：<b>lieber</b>；最喜欢：<b>am liebsten</b>。喜欢<b>某样东西</b>用 <b>mögen</b>（<i>Ich mag Katzen</i>）或 <b>gefallen</b>。",
    enZh: "英语用动词：<i>I <b>like</b> swimming</i>、<i>I <b>prefer</b> tea</i>、<i>I like coffee <b>best</b></i>。",
    ex: [
      ["Ich trinke gern Tee, lieber Kaffee und am liebsten Kakao.","I like tea, prefer coffee and like cocoa best.",null,"我喜欢喝茶，更喜欢咖啡，最喜欢可可。"],
      ["Was machst du gern?","What do you like doing?",null,"你喜欢做什么？"]
    ],
    trap: ["Ich gern schwimme.","Ich schwimme gern."] },

  { sec: "adj", de: "Adjektive mit Präposition", en: "Adjectives with a preposition", zh: "固定搭配介词的形容词", lvl: "similar",
    deRule: "Like verbs, many adjectives have a fixed preposition: <b>stolz auf</b> (proud of), <b>zufrieden mit</b> (happy with), <b>verheiratet mit</b> (married to), <b>interessiert an</b> (interested in), <b>fertig mit</b> (finished with), <b>bekannt für</b> (known for).",
    enRule: "The same pattern with different prepositions: <i>proud of, happy with, married to, interested in, known for</i>.",
    deZh: "和动词一样，很多形容词有固定搭配的介词：<b>stolz auf</b>（为……自豪）、<b>zufrieden mit</b>（对……满意）、<b>verheiratet mit</b>（和……结婚）、<b>interessiert an</b>（对……感兴趣）、<b>fertig mit</b>（做完）、<b>bekannt für</b>（以……出名）。",
    enZh: "英语也一样，只是介词不同：<i>proud of、happy with、married to、interested in、known for</i>。",
    ex: [
      ["Ich bin stolz auf dich.","I'm proud of you.",null,"我为你骄傲。"],
      ["Sie ist mit einem Italiener verheiratet.","She's married to an Italian.","<i>mit</i>, not “zu”.","她嫁给了一个意大利人。","用 <i>mit</i>，不用 zu。"]
    ],
    trap: ["Er ist verheiratet zu Maria.","Er ist mit Maria verheiratet."] },


  /* ==================== PREPOSITIONS ==================== */
  { sec: "prep", de: "Präpositionen und Fälle", en: "Prepositions", lvl: "different",
    deRule: "Each preposition decides the case: <b>mit, nach, bei, von, zu, aus</b> + Dativ; <b>für, ohne, durch, gegen, um</b> + Akkusativ; <b>in, an, auf</b> and a few others take Akkusativ for movement (where to?) and Dativ for location (where?).",
    enRule: "Prepositions never change the noun: <i>with the man, for the man</i>. English sometimes shows movement with a different word: <i>into</i> vs <i>in</i>.",
    ex: [
      ["Ich gehe in die Stadt.","I'm going into town.","Movement → Akkusativ (<b>die</b> Stadt)."],
      ["Ich bin in der Stadt.","I'm in town.","Location → Dativ (<b>der</b> Stadt)."],
      ["Ich fahre mit dem Bus.","I'm going by bus.","mit always takes the Dativ."]
    ],
    more: "faelle" },

  { sec: "prep", de: "Wechselpräpositionen", en: "Two-way prepositions", zh: "双向介词", lvl: "different",
    deRule: "Nine prepositions take <b>Akkusativ</b> for movement towards a place (<b>wohin?</b>) and <b>Dativ</b> for a position (<b>wo?</b>): <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>. <i>Ich gehe in <b>den</b> Park</i> / <i>Ich bin in <b>dem</b> (im) Park</i>.",
    enRule: "Sometimes two words: <i>into</i> / <i>in</i>, <i>onto</i> / <i>on</i>. Usually the same word for both: <i>I'm going in the park / I'm in the park</i>.",
    deZh: "九个介词表示朝某处移动（<b>wohin?</b> 去哪里）时接<b>第四格</b>，表示位置（<b>wo?</b> 在哪里）时接<b>第三格</b>：<b>in、an、auf、über、unter、vor、hinter、neben、zwischen</b>。<i>Ich gehe in <b>den</b> Park</i>（我去公园）/ <i>Ich bin in <b>dem</b>（im）Park</i>（我在公园里）。",
    enZh: "有时用两个词：<i>into</i> / <i>in</i>、<i>onto</i> / <i>on</i>。通常两种情况用同一个词：<i>I'm going in the park / I'm in the park</i>。",
    table: { caption: "Where to? or where?", head: ["Preposition","Wohin? + Akk","Wo? + Dat"], speakCol: [1,2],
      rows: [
        ["in (in, into)","Ich gehe in die Küche.","Ich bin in der Küche."],
        ["an (at, on a side)","Ich hänge das Bild an die Wand.","Das Bild hängt an der Wand."],
        ["auf (on top of)","Ich lege das Buch auf den Tisch.","Das Buch liegt auf dem Tisch."],
        ["unter (under)","Die Katze läuft unter das Bett.","Die Katze schläft unter dem Bett."],
        ["neben (next to)","Setz dich neben mich!","Er sitzt neben mir."],
        ["zwischen (between)","Ich stelle die Lampe zwischen die Stühle.","Die Lampe steht zwischen den Stühlen."]
      ],
      zh: {"Where to? or where?":"去哪里？还是在哪里？","Preposition":"介词","Wohin? + Akk":"Wohin? 去哪里 + 第四格","Wo? + Dat":"Wo? 在哪里 + 第三格","in (in, into)":"in（在……里，进入）","an (at, on a side)":"an（在……旁边、侧面）","auf (on top of)":"auf（在……上面）","unter (under)":"unter（在……下面）","neben (next to)":"neben（在……旁边）","zwischen (between)":"zwischen（在……之间）"}
    },
    ex: [
      ["Wir gehen ins Kino. Wir sind im Kino.","We're going to the cinema. We're at the cinema.","<i>ins</i> = in das (Akk), <i>im</i> = in dem (Dat).","我们去电影院。我们在电影院。","<i>ins</i> = in das（第四格），<i>im</i> = in dem（第三格）。"]
    ],
    trap: ["Ich gehe in dem Park.","Ich gehe in den Park."],
    more: "faelle" },

  { sec: "prep", de: "Präposition + Artikel", en: "Short forms: im, am, zum…", zh: "介词与冠词的缩合", lvl: "different",
    deRule: "Some prepositions merge with <b>dem</b> or <b>das</b>: <b>im</b> (in dem), <b>am</b> (an dem), <b>zum</b> (zu dem), <b>zur</b> (zu der), <b>beim</b> (bei dem), <b>vom</b> (von dem), <b>ins</b> (in das), <b>ans</b> (an das). In fixed phrases only the short form is used: <i>am Montag, im Mai, zum Arzt</i>.",
    enRule: "No short forms: <i>in the park, on Monday, to the station</i>.",
    deZh: "一些介词会和 <b>dem</b> 或 <b>das</b> 合成一个词：<b>im</b>（in dem）、<b>am</b>（an dem）、<b>zum</b>（zu dem）、<b>zur</b>（zu der）、<b>beim</b>（bei dem）、<b>vom</b>（von dem）、<b>ins</b>（in das）、<b>ans</b>（an das）。固定说法里只用缩合形式：<i>am Montag、im Mai、zum Arzt</i>。",
    enZh: "英语没有这种缩合形式：<i>in the park、on Monday、to the station</i>。",
    table: { caption: "Short forms", head: ["Short","Long","Example"], speakCol: [0,2],
      rows: [
        ["im","in dem","im Park"],
        ["am","an dem","am Montag"],
        ["ins","in das","ins Kino"],
        ["zum","zu dem","zum Bahnhof"],
        ["zur","zu der","zur Arbeit"],
        ["beim","bei dem","beim Arzt"],
        ["vom","von dem","vom Bahnhof"]
      ],
      zh: {"Short forms":"缩合形式","Short":"缩合","Long":"完整形式"}
    },
    ex: [
      ["Ich gehe zum Bahnhof und dann zur Arbeit.","I'm going to the station and then to work.",null,"我先去火车站，然后去上班。"]
    ] },

  { sec: "prep", de: "nach, zu, in, bei", en: "Going places: one “to”, four words", zh: "去哪里：nach、zu、in、bei", lvl: "different",
    deRule: "Where to? <b>nach</b> + cities and countries without an article (<i>nach Berlin</i>) and <i>nach Hause</i>; <b>zu</b> + people, shops and buildings you visit (<i>zu mir, zum Arzt</i>); <b>in</b> + Akk to go inside or for countries with an article (<i>ins Kino, in die Schweiz</i>). Where? <b>in</b> (<i>in Berlin</i>), <b>bei</b> + people (<i>bei mir</i> = at my place), <i>zu Hause</i>. Where from? <b>aus</b> (out of a place), <b>von</b> (from a person or point).",
    enRule: "<b>to</b> for every destination, <b>at / in</b> for every position, <b>from</b> for every origin.",
    deZh: "去哪里？<b>nach</b> + 不带冠词的城市和国家（<i>nach Berlin</i>），以及 <i>nach Hause</i>（回家）；<b>zu</b> + 要拜访的人、商店和建筑（<i>zu mir、zum Arzt</i>）；<b>in</b> + 第四格，表示进到里面，或用于带冠词的国家（<i>ins Kino、in die Schweiz</i>）。在哪里？<b>in</b>（<i>in Berlin</i>）、<b>bei</b> + 人（<i>bei mir</i> = 在我家）、<i>zu Hause</i>（在家）。从哪里来？<b>aus</b>（从某地里面出来）、<b>von</b>（从某人或某点）。",
    enZh: "所有目的地都用 <b>to</b>，所有位置都用 <b>at / in</b>，所有来源都用 <b>from</b>。",
    table: { caption: "Where to, where, where from", head: ["","Wohin?","Wo?","Woher?"], speakCol: [1,2,3],
      rows: [
        ["city, country","nach Berlin","in Berlin","aus Berlin"],
        ["home","nach Hause","zu Hause","von zu Hause"],
        ["person","zu Anna","bei Anna","von Anna"],
        ["doctor, shop","zum Arzt","beim Arzt","vom Arzt"],
        ["building (inside)","ins Kino","im Kino","aus dem Kino"],
        ["country with article","in die Schweiz","in der Schweiz","aus der Schweiz"]
      ],
      zh: {"Where to, where, where from":"去哪里、在哪里、从哪里来","city, country":"城市、国家","home":"家","person":"人","doctor, shop":"医生、商店","building (inside)":"建筑（进到里面）","country with article":"带冠词的国家"}
    },
    ex: [
      ["Ich fahre nach Wien und wohne bei meiner Tante.","I'm going to Vienna and staying with my aunt.",null,"我要去维也纳，住在我姑姑家。"],
      ["Nach der Arbeit gehe ich nach Hause.","After work I go home.","<i>nach</i> also means after.","下班后我回家。","<i>nach</i> 也有“在……之后”的意思。"]
    ],
    trap: ["Ich gehe zu Hause.","Ich gehe nach Hause."] },

  { sec: "prep", de: "Zeitangaben", en: "Time: at, on, in, ago", zh: "时间介词", lvl: "different",
    deRule: "<b>um</b> + clock time (<i>um acht</i>), <b>am</b> + days and dates (<i>am Montag, am 3. Mai</i>), <b>im</b> + months and seasons (<i>im Mai, im Winter</i>), years with no preposition (<i>2024</i>) or <i>im Jahr 2024</i>. <b>vor</b> + Dat = ago (<i>vor zwei Jahren</i>), <b>in</b> = in (from now), <b>seit</b> = since / for, <b>ab</b> = from, <b>bis</b> = until.",
    enRule: "<i>at eight, on Monday, in May, in 2024, two years ago, in a week, since, from, until</i>. “Ago” comes after the time.",
    deZh: "<b>um</b> + 钟点（<i>um acht</i>），<b>am</b> + 星期几和日期（<i>am Montag、am 3. Mai</i>），<b>im</b> + 月份和季节（<i>im Mai、im Winter</i>），年份不加介词（<i>2024</i>）或说 <i>im Jahr 2024</i>。<b>vor</b> + 第三格 = ……以前（<i>vor zwei Jahren</i>），<b>in</b> = ……以后（从现在算起），<b>seit</b> = 自从、已经，<b>ab</b> = 从……起，<b>bis</b> = 到……为止。",
    enZh: "<i>at eight、on Monday、in May、in 2024、two years ago、in a week、since、from、until</i>。ago 放在时间后面。",
    table: { caption: "Time prepositions", head: ["German","English"], speakCol: 0,
      rows: [
        ["um acht Uhr","at eight o'clock"],
        ["am Montag","on Monday"],
        ["am Wochenende","at the weekend"],
        ["im Mai","in May"],
        ["im Sommer","in summer"],
        ["vor zwei Jahren","two years ago"],
        ["in einer Woche","in a week"],
        ["seit Montag","since Monday"],
        ["ab morgen","from tomorrow"],
        ["bis Freitag","until Friday"]
      ],
      zh: {"Time prepositions":"时间介词","at eight o'clock":"八点","on Monday":"星期一","at the weekend":"周末","in May":"五月","in summer":"夏天","two years ago":"两年前","in a week":"一周后","since Monday":"从星期一起（至今）","from tomorrow":"从明天起","until Friday":"到星期五为止"}
    },
    ex: [
      ["Ich war vor drei Jahren in Berlin.","I was in Berlin three years ago.",null,"我三年前去过柏林。"],
      ["Der Kurs beginnt am Montag um neun Uhr.","The course starts on Monday at nine.","Time before place, and <i>am</i> + day, <i>um</i> + hour.","课程星期一九点开始。","<i>am</i> + 星期几，<i>um</i> + 钟点。"]
    ],
    trap: ["Ich war in Berlin zwei Jahre vor.","Ich war vor zwei Jahren in Berlin."] },

  { sec: "prep", de: "Präpositionen mit Genitiv", en: "Prepositions with the Genitiv", zh: "支配第二格的介词", lvl: "similar",
    deRule: "<b>wegen</b> (because of), <b>trotz</b> (despite), <b>während</b> (during), <b>statt</b> (instead of), <b>innerhalb / außerhalb</b> (inside / outside of) take the <b>Genitiv</b> in writing. In speech the Dativ is common: <i>wegen dem Wetter</i>.",
    enRule: "<i>because of, despite, during, instead of, within, outside</i>, followed by a normal noun.",
    deZh: "<b>wegen</b>（因为）、<b>trotz</b>（尽管）、<b>während</b>（在……期间）、<b>statt</b>（代替）、<b>innerhalb / außerhalb</b>（在……之内 / 之外）在书面语里接<b>第二格</b>。口语里常用第三格：<i>wegen dem Wetter</i>。",
    enZh: "<i>because of、despite、during、instead of、within、outside</i>，后面接普通名词。",
    ex: [
      ["Wegen des Regens bleiben wir zu Hause.","Because of the rain we're staying at home.",null,"因为下雨，我们待在家里。"],
      ["Während des Essens klingelte das Telefon.","During the meal the phone rang.",null,"吃饭的时候电话响了。"]
    ] },


  /* ==================== WORD ORDER ==================== */
  { sec: "order", de: "Verb an Position 2", en: "Verb in second place", lvl: "different",
    deRule: "In a main clause the verb is <b>always the second element</b>. If anything else comes first (a time, a place, an object), the subject moves behind the verb.",
    enRule: "Subject – verb – object, always. Putting a time word first changes nothing: <i>Today I learn German</i>.",
    ex: [
      ["Ich lerne heute Deutsch.","I'm learning German today."],
      ["Heute lerne ich Deutsch.","Today I'm learning German.","Heute takes first place, so the verb stays second and <i>ich</i> moves after it."]
    ],
    trap: ["Heute ich lerne Deutsch.","Heute lerne ich Deutsch."],
    more: "satzbau" },

  { sec: "order", de: "Satzklammer", en: "The sentence bracket", lvl: "different",
    deRule: "When the verb has two parts (modal + infinitive, haben + participle, a separable verb), part one is in position 2 and part two goes to the <b>very end</b>. Everything else goes in between.",
    enRule: "The two parts stay together: <i>I can swim</i>, <i>I have read</i>.",
    ex: [
      ["Ich kann heute leider nicht ins Kino gehen.","Unfortunately I can't go to the cinema today.","kann … gehen: the rest of the sentence sits inside the bracket."],
      ["Ich habe das Buch gestern gelesen.","I read the book yesterday."]
    ],
    trap: ["Ich kann gehen heute.","Ich kann heute gehen."],
    more: "satzbau" },

  { sec: "order", de: "Fragen und Verneinung", en: "Questions and “not”", lvl: "different",
    deRule: "No helper verb: just put the verb <b>first</b> to ask (<i>Sprichst du Deutsch?</i>), and add <b>nicht</b> to say no (<i>Ich spreche nicht</i>). Before a noun use <b>kein</b>.",
    enRule: "Needs the helper <b>do</b>: <i>Do you speak German? I don't speak German.</i>",
    ex: [
      ["Sprichst du Deutsch?","Do you speak German?"],
      ["Wo wohnst du?","Where do you live?"],
      ["Ich trinke keinen Kaffee.","I don't drink coffee.","kein = not a, no: used with nouns."]
    ],
    trap: ["Tust du sprechen Deutsch?","Sprichst du Deutsch?"] },

  { sec: "order", de: "Die Stellung von nicht", en: "Where “nicht” goes", zh: "nicht 的位置", lvl: "different",
    deRule: "To deny the whole sentence, <b>nicht</b> goes <b>near the end</b>: after the object and time words, but <b>before</b> the second verb part, an adjective after <i>sein</i>, or a place: <i>Ich kenne ihn <b>nicht</b>. Ich habe ihn <b>nicht</b> gesehen. Ich bin <b>nicht</b> müde.</i> To deny just one part, put <b>nicht</b> right before it: <i><b>nicht</b> heute, sondern morgen</i>.",
    enRule: "<b>not</b> comes right after the helper verb: <i>I do <b>not</b> know him. I have <b>not</b> seen him.</i>",
    deZh: "否定整个句子时，<b>nicht</b> 放在<b>靠近句末</b>的位置：在宾语和时间词后面，但在第二个动词部分、<i>sein</i> 后的形容词或地点<b>前面</b>：<i>Ich kenne ihn <b>nicht</b>. Ich habe ihn <b>nicht</b> gesehen. Ich bin <b>nicht</b> müde.</i> 只否定某一部分时，把 <b>nicht</b> 直接放在它前面：<i><b>nicht</b> heute, sondern morgen</i>（不是今天，而是明天）。",
    enZh: "<b>not</b> 紧跟在助动词后面：<i>I do <b>not</b> know him. I have <b>not</b> seen him.</i>",
    ex: [
      ["Ich habe das Buch nicht gelesen.","I haven't read the book.",null,"我没读过这本书。"],
      ["Wir fahren nicht heute, sondern morgen.","We're not going today but tomorrow.","Only <i>heute</i> is denied.","我们不是今天走，而是明天走。","只否定 <i>heute</i>。"]
    ],
    trap: ["Ich nicht verstehe das.","Ich verstehe das nicht."] },

  { sec: "order", de: "Ja, nein, doch", en: "Answering “yes” to a negative question", zh: "ja、nein、doch", lvl: "different",
    deRule: "<b>doch</b> means “yes” when you <b>contradict a negative</b> question or statement: <i>Kommst du nicht? – <b>Doch!</b></i> (yes, I am). After a negative question, <i>ja</i> would sound like agreement with the “not”.",
    enRule: "No special word: <i>Aren't you coming? – Yes, I am!</i> The added <i>I am</i> makes it clear.",
    deZh: "<b>反驳否定的问题或说法</b>时用 <b>doch</b> 表示“不，是……”：<i>Kommst du nicht? – <b>Doch!</b></i>（不，我来！）。否定问句后面回答 <i>ja</i>，听起来像是同意那个“不”。",
    enZh: "英语没有专门的词：<i>Aren't you coming? – Yes, I am!</i> 靠后面的 <i>I am</i> 说清楚。",
    ex: [
      ["Hast du keinen Hunger? – Doch, ich habe Hunger!","Aren't you hungry? – Yes, I am!",null,"你不饿吗？——不，我饿了！"],
      ["Das stimmt nicht! – Doch, das stimmt!","That's not true! – It is true!",null,"这不对！——不，这是对的！"]
    ],
    trap: ["Bist du nicht müde? – Ja, ich bin müde.","Bist du nicht müde? – Doch, ich bin müde."] },

  { sec: "order", de: "Zeit – Grund – Art – Ort", en: "Time before place", zh: "时间、原因、方式、地点的顺序", lvl: "different",
    deRule: "In the middle of the sentence the order is usually <b>time – reason – manner – place</b> (in schools: <i>TeKaMoLo</i>, temporal, kausal, modal, lokal): <i>Ich fahre <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Berlin</b></i>.",
    enRule: "The reverse: <b>place before time</b>: <i>I'm going to Berlin by train tomorrow</i>.",
    deZh: "句子中间的顺序通常是 <b>时间 – 原因 – 方式 – 地点</b>（学校里叫 <i>TeKaMoLo</i>：temporal、kausal、modal、lokal）：<i>Ich fahre <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Berlin</b></i>。",
    enZh: "正好相反：<b>地点在时间前面</b>：<i>I'm going to Berlin by train tomorrow</i>。",
    ex: [
      ["Ich fahre morgen mit dem Zug nach Berlin.","I'm going to Berlin by train tomorrow.",null,"我明天坐火车去柏林。"],
      ["Wir essen heute im Restaurant.","We're eating at the restaurant today.",null,"我们今天在餐馆吃饭。"]
    ],
    trap: ["Ich gehe ins Kino heute.","Ich gehe heute ins Kino."] },

  { sec: "order", de: "Reihenfolge der Objekte", en: "Order of two objects", zh: "两个宾语的顺序", lvl: "similar",
    deRule: "Two nouns: <b>Dativ before Akkusativ</b> (<i>Ich gebe dem Kind den Ball</i>). A pronoun comes before a noun (<i>Ich gebe ihm den Ball</i>, <i>Ich gebe ihn dem Kind</i>). Two pronouns: <b>Akkusativ before Dativ</b> (<i>Ich gebe ihn ihm</i>).",
    enRule: "<i>I give the child the ball</i> (person first) or <i>I give the ball to the child</i>. With pronouns: <i>I give it to him</i>.",
    deZh: "两个名词：<b>第三格在第四格前面</b>（<i>Ich gebe dem Kind den Ball</i>）。代词在名词前面（<i>Ich gebe ihm den Ball</i>、<i>Ich gebe ihn dem Kind</i>）。两个代词：<b>第四格在第三格前面</b>（<i>Ich gebe ihn ihm</i>）。",
    enZh: "<i>I give the child the ball</i>（人在前），或者 <i>I give the ball to the child</i>。用代词时：<i>I give it to him</i>。",
    ex: [
      ["Ich schenke meiner Mutter Blumen.","I'm giving my mother flowers.",null,"我送妈妈花。"],
      ["Ich schenke sie ihr.","I'm giving them to her.","Two pronouns: Akk (sie) before Dat (ihr).","我把它们送给她。","两个代词：第四格（sie）在第三格（ihr）前面。"]
    ] },

  { sec: "order", de: "Indirekte Fragen", en: "Indirect questions", zh: "间接疑问句", lvl: "similar",
    deRule: "A question inside a sentence is a subordinate clause: the question word (or <b>ob</b> for yes/no questions) starts it and the verb goes to the <b>end</b>: <i>Weißt du, wo der Bahnhof <b>ist</b>?</i> <i>Ich frage, ob er <b>kommt</b>.</i>",
    enRule: "Statement order too: <i>Do you know where the station <b>is</b>?</i> <i>I'm asking <b>if / whether</b> he's coming.</i>",
    deZh: "句子里套着的问句是从句：由疑问词（是非问句用 <b>ob</b>）开头，动词放在<b>句末</b>：<i>Weißt du, wo der Bahnhof <b>ist</b>?</i> <i>Ich frage, ob er <b>kommt</b>.</i>",
    enZh: "英语也用陈述句语序：<i>Do you know where the station <b>is</b>?</i> <i>I'm asking <b>if / whether</b> he's coming.</i>",
    ex: [
      ["Können Sie mir sagen, wie spät es ist?","Can you tell me what time it is?",null,"您能告诉我现在几点吗？"],
      ["Ich weiß nicht, ob er heute kommt.","I don't know if he's coming today.",null,"我不知道他今天来不来。"]
    ],
    trap: ["Weißt du, wo ist der Bahnhof?","Weißt du, wo der Bahnhof ist?"] },


  /* ==================== LINKING SENTENCES ==================== */
  { sec: "clauses", de: "und, aber, oder, denn, sondern", en: "and, but, or, because", zh: "und、aber、oder、denn、sondern", lvl: "similar",
    deRule: "These five join two main clauses <b>without changing the word order</b>: they stand “in position 0”. <b>sondern</b> = but (rather), only after a negative: <i>nicht Tee, sondern Kaffee</i>. <b>denn</b> = because, but with normal order (<i>weil</i> sends the verb to the end).",
    enRule: "<i>and, but, or, for</i>: normal order after all of them. English has one <i>but</i> for both <i>aber</i> and <i>sondern</i>.",
    deZh: "这五个词连接两个主句，<b>不改变语序</b>：它们占“第 0 位”。<b>sondern</b> = 而是，只用在否定之后：<i>nicht Tee, sondern Kaffee</i>（不是茶，而是咖啡）。<b>denn</b> = 因为，但后面是正常语序（<i>weil</i> 则把动词放到句末）。",
    enZh: "<i>and、but、or、for</i>：后面都是正常语序。英语只有一个 <i>but</i>，对应德语的 <i>aber</i> 和 <i>sondern</i> 两个词。",
    ex: [
      ["Ich bleibe zu Hause, denn ich bin krank.","I'm staying at home, because I'm ill.","Same meaning as <i>weil ich krank bin</i>.","我待在家里，因为我病了。","和 <i>weil ich krank bin</i> 意思相同。"],
      ["Das ist kein Hund, sondern eine Katze.","That's not a dog but a cat.",null,"这不是狗，而是猫。"]
    ],
    trap: ["Ich trinke nicht Tee, aber Kaffee.","Ich trinke nicht Tee, sondern Kaffee."] },

  { sec: "clauses", de: "Nebensätze", en: "Subordinate clauses", lvl: "different",
    deRule: "After <b>weil, dass, wenn, ob, als</b> and friends, the conjugated verb goes to the <b>end</b> of the clause, and a comma separates the clauses.",
    enRule: "Normal order after <i>because, that, if</i>: <i>because I am tired</i>.",
    ex: [
      ["Ich bleibe zu Hause, weil ich müde bin.","I'm staying at home because I am tired."],
      ["Ich weiß, dass du recht hast.","I know (that) you're right."]
    ],
    trap: ["Ich bleibe zu Hause, weil ich bin müde.","Ich bleibe zu Hause, weil ich müde bin."],
    more: "satzbau" },

  { sec: "clauses", de: "Nebensatz am Anfang", en: "Starting with the subordinate clause", zh: "从句在前", lvl: "different",
    deRule: "A subordinate clause at the start counts as <b>position 1</b>, so the main clause starts with its <b>verb</b>: verb, comma, verb. <i>Weil es regnet, <b>bleibe</b> ich zu Hause.</i>",
    enRule: "Nothing changes: <i>Because it's raining, <b>I stay</b> at home.</i>",
    deZh: "从句放在句首时算作<b>第 1 位</b>，所以主句要以<b>动词</b>开头：动词、逗号、动词。<i>Weil es regnet, <b>bleibe</b> ich zu Hause.</i>",
    enZh: "英语语序不变：<i>Because it's raining, <b>I stay</b> at home.</i>",
    ex: [
      ["Wenn ich Zeit habe, komme ich.","If I have time, I'll come.","…habe, komme… : verb, comma, verb.","如果我有时间，我就来。","……habe, komme……：动词、逗号、动词。"],
      ["Als ich jung war, wohnte ich in Köln.","When I was young, I lived in Cologne.",null,"我年轻的时候住在科隆。"]
    ],
    trap: ["Weil es regnet, ich bleibe zu Hause.","Weil es regnet, bleibe ich zu Hause."],
    more: "satzbau" },

  { sec: "clauses", de: "als, wenn, wann", en: "Three words for “when”", zh: "三个“当……时”", lvl: "different",
    deRule: "<b>als</b> = when, for <b>one event</b> or period <b>in the past</b>. <b>wenn</b> = when(ever) for repeated events and the present / future, and also <b>if</b>. <b>wann</b> = when as a <b>question</b> (also indirect).",
    enRule: "One word, <b>when</b>, for all three (plus <i>if</i> and <i>whenever</i>).",
    deZh: "<b>als</b> = 当……时，用于<b>过去的一次性事件</b>或一段时期。<b>wenn</b> = 每当……时，用于反复发生的事和现在、将来，也表示<b>如果</b>。<b>wann</b> = 什么时候，用于<b>提问</b>（包括间接疑问）。",
    enZh: "英语一个 <b>when</b> 包括这三种（另有 <i>if</i> 和 <i>whenever</i>）。",
    ex: [
      ["Als ich in Berlin war, habe ich viel gesehen.","When I was in Berlin, I saw a lot.","One time in the past: <b>als</b>.","我在柏林的时候，看了很多东西。","过去的一次：<b>als</b>。"],
      ["Wenn ich in Berlin bin, besuche ich immer meine Tante.","When(ever) I'm in Berlin, I always visit my aunt.","Every time: <b>wenn</b>.","每次去柏林，我都会去看我姑姑。","每一次：<b>wenn</b>。"],
      ["Weißt du, wann der Zug kommt?","Do you know when the train is coming?","A question: <b>wann</b>.","你知道火车什么时候来吗？","问句：<b>wann</b>。"]
    ],
    trap: ["Wenn ich ein Kind war, …","Als ich ein Kind war, …"] },

  { sec: "clauses", de: "Zeitliche Nebensätze", en: "before, after, while, until", zh: "时间从句", lvl: "similar",
    deRule: "<b>bevor</b> (before), <b>nachdem</b> (after, usually with the tense one step further back), <b>während</b> (while), <b>seit(dem)</b> (since), <b>bis</b> (until), <b>sobald</b> (as soon as). All send the verb to the end.",
    enRule: "<i>before, after, while, since, until, as soon as</i>, with normal order. <i>After</i> + simple past is fine in English.",
    deZh: "<b>bevor</b>（在……之前）、<b>nachdem</b>（在……之后，时态通常比主句早一级）、<b>während</b>（在……期间）、<b>seit(dem)</b>（自从）、<b>bis</b>（直到）、<b>sobald</b>（一……就）。都把动词放到句末。",
    enZh: "<i>before、after、while、since、until、as soon as</i>，后面是正常语序。英语 <i>after</i> 后面用一般过去时就可以。",
    ex: [
      ["Bevor ich ins Bett gehe, lese ich.","Before I go to bed, I read.",null,"我睡觉前会看书。"],
      ["Nachdem wir gegessen hatten, gingen wir spazieren.","After we had eaten, we went for a walk.","<i>nachdem</i> + Plusquamperfekt, main clause in the Präteritum.","我们吃完饭后去散了步。","<i>nachdem</i> + 过去完成时，主句用过去时。"],
      ["Ruf mich an, sobald du da bist.","Call me as soon as you're there.",null,"你一到就给我打电话。"]
    ] },

  { sec: "clauses", de: "deshalb, trotzdem, dann", en: "therefore, still, then", zh: "deshalb、trotzdem、dann", lvl: "different",
    deRule: "Linking <b>adverbs</b> like <b>deshalb</b> (so, that's why), <b>trotzdem</b> (still, anyway), <b>dann</b> (then), <b>außerdem</b> (besides), <b>sonst</b> (otherwise) take <b>position 1</b>, so the <b>verb follows immediately</b>: <i>Es regnet, deshalb <b>bleibe</b> ich zu Hause.</i>",
    enRule: "Normal order: <i>It's raining, so <b>I'm staying</b> at home. It's raining. Still, <b>I'm going</b> out.</i>",
    deZh: "<b>deshalb</b>（所以）、<b>trotzdem</b>（尽管如此、还是）、<b>dann</b>（然后）、<b>außerdem</b>（此外）、<b>sonst</b>（否则）这类连接<b>副词</b>占<b>第 1 位</b>，所以<b>动词紧跟在后面</b>：<i>Es regnet, deshalb <b>bleibe</b> ich zu Hause.</i>",
    enZh: "英语是正常语序：<i>It's raining, so <b>I'm staying</b> at home. It's raining. Still, <b>I'm going</b> out.</i>",
    ex: [
      ["Ich bin müde, trotzdem gehe ich zur Party.","I'm tired, but I'm still going to the party.",null,"我很累，但还是要去聚会。"],
      ["Beeil dich, sonst verpassen wir den Zug!","Hurry up, otherwise we'll miss the train!",null,"快点，不然我们要赶不上火车了！"]
    ],
    trap: ["Es regnet, deshalb ich bleibe zu Hause.","Es regnet, deshalb bleibe ich zu Hause."] },

  { sec: "clauses", de: "obwohl, damit, um … zu", en: "although, so that, in order to", zh: "obwohl、damit、um … zu", lvl: "similar",
    deRule: "<b>obwohl</b> (although) is a subordinating word: verb to the end. Purpose: <b>um … zu</b> + infinitive when the subject is the same (<i>Ich lerne, um in Deutschland zu arbeiten</i>), <b>damit</b> + clause when it is different (<i>Ich spreche langsam, damit du mich verstehst</i>).",
    enRule: "<i>although</i>; <i>(in order) to</i> for the same subject, <i>so that</i> for a different one.",
    deZh: "<b>obwohl</b>（虽然）引导从句：动词放句末。表示目的：主语相同时用 <b>um … zu</b> + 不定式（<i>Ich lerne, um in Deutschland zu arbeiten</i>），主语不同时用 <b>damit</b> + 从句（<i>Ich spreche langsam, damit du mich verstehst</i>）。",
    enZh: "<i>although</i>；主语相同用 <i>(in order) to</i>，主语不同用 <i>so that</i>。",
    ex: [
      ["Obwohl es kalt ist, gehen wir schwimmen.","Although it's cold, we're going swimming.",null,"虽然很冷，我们还是去游泳。"],
      ["Ich spreche langsam, damit du mich verstehst.","I'm speaking slowly so that you understand me.",null,"我说得慢一点，好让你听懂。"]
    ],
    trap: ["Obwohl es regnet, wir gehen spazieren.","Obwohl es regnet, gehen wir spazieren."] },

  { sec: "clauses", de: "ohne … zu, statt … zu", en: "without doing, instead of doing", zh: "ohne … zu、statt … zu", lvl: "different",
    deRule: "<b>ohne … zu</b> + infinitive = without doing; <b>(an)statt … zu</b> = instead of doing. The infinitive with <i>zu</i> goes to the end: <i>Er ging, ohne etwas <b>zu sagen</b>.</i>",
    enRule: "Preposition + <b>-ing</b>: <i>He left without saying anything. Instead of working, he slept.</i>",
    deZh: "<b>ohne … zu</b> + 不定式 = 没有做……；<b>(an)statt … zu</b> = 不做……而是。带 <i>zu</i> 的不定式放在最后：<i>Er ging, ohne etwas <b>zu sagen</b>.</i>",
    enZh: "介词 + <b>-ing</b>：<i>He left without saying anything. Instead of working, he slept.</i>",
    ex: [
      ["Er ist gegangen, ohne tschüss zu sagen.","He left without saying goodbye.",null,"他没说再见就走了。"],
      ["Statt zu lernen, hat sie den ganzen Tag gespielt.","Instead of studying, she played all day.",null,"她没有学习，而是玩了一整天。"]
    ],
    trap: ["Er ging ohne sagen etwas.","Er ging, ohne etwas zu sagen."] },

  { sec: "clauses", de: "Zweiteilige Konnektoren", en: "either … or, both … and", zh: "成对的连词", lvl: "similar",
    deRule: "<b>entweder … oder</b> (either … or), <b>sowohl … als auch</b> (both … and), <b>weder … noch</b> (neither … nor), <b>nicht nur … sondern auch</b> (not only … but also), <b>zwar … aber</b> (admittedly … but), <b>je … desto</b> (the more … the more; the <i>je</i> part sends its verb to the end).",
    enRule: "The same pairs: <i>either … or, both … and, neither … nor, not only … but also, the more … the better</i>.",
    deZh: "<b>entweder … oder</b>（要么……要么）、<b>sowohl … als auch</b>（既……又）、<b>weder … noch</b>（既不……也不）、<b>nicht nur … sondern auch</b>（不仅……而且）、<b>zwar … aber</b>（虽然……但是）、<b>je … desto</b>（越……越；<i>je</i> 那部分的动词放到末尾）。",
    enZh: "英语有同样的成对结构：<i>either … or、both … and、neither … nor、not only … but also、the more … the better</i>。",
    ex: [
      ["Wir fahren entweder ans Meer oder in die Berge.","We're going either to the sea or to the mountains.",null,"我们要么去海边，要么去山里。"],
      ["Ich trinke weder Kaffee noch Tee.","I drink neither coffee nor tea.",null,"我既不喝咖啡也不喝茶。"],
      ["Je mehr ich übe, desto besser spreche ich.","The more I practise, the better I speak.",null,"我练得越多，说得越好。"]
    ] },

  { sec: "clauses", de: "Relativsätze", en: "Relative clauses", lvl: "similar",
    deRule: "<b>der / die / das</b> (matching the noun) = who, which, that. The verb goes to the end, there is always a comma, and the relative pronoun can <b>never</b> be left out.",
    enRule: "<i>who, which, that</i>, often left out: <i>the book I read</i>.",
    table: { caption: "Relative pronouns", head: ["","masc.","fem.","neut.","plural"], speakCol: [1,2,3,4],
      rows: [
        ["Nom.","der","die","das","die"],
        ["Akk.","den","die","das","die"],
        ["Dat.","dem","der","dem","denen"],
        ["Gen.","dessen","deren","dessen","deren"]
      ],
      zh: {"Relative pronouns":"关系代词","masc.":"阳性","fem.":"阴性","neut.":"中性","plural":"复数","Nom.":"第一格","Akk.":"第四格","Dat.":"第三格","Gen.":"第二格"}
    },
    ex: [
      ["Der Mann, der dort steht, ist mein Vater.","The man who is standing there is my father."],
      ["Das ist das Buch, das ich gelesen habe.","That's the book (that) I read."]
    ],
    trap: ["Das ist das Buch ich gelesen habe.","Das ist das Buch, das ich gelesen habe."] },

  { sec: "clauses", de: "Relativsätze mit was und wo", en: "everything that, the place where", zh: "以 was 和 wo 引导的关系从句", lvl: "similar",
    deRule: "After <b>alles, etwas, nichts, das</b> and superlatives the relative word is <b>was</b>: <i>alles, <b>was</b> ich weiß</i>; <i>das Beste, <b>was</b> …</i>. After places (and times) you can use <b>wo</b>: <i>die Stadt, <b>wo</b> ich wohne</i>.",
    enRule: "<i>everything (that) I know</i>, <i>the best thing (that)…</i>, <i>the town where I live</i>. <i>that</i> is often left out.",
    deZh: "在 <b>alles、etwas、nichts、das</b> 和最高级后面，关系词用 <b>was</b>：<i>alles, <b>was</b> ich weiß</i>（我知道的一切）；<i>das Beste, <b>was</b> …</i>。在地点（和时间）后面可以用 <b>wo</b>：<i>die Stadt, <b>wo</b> ich wohne</i>（我住的城市）。",
    enZh: "<i>everything (that) I know</i>、<i>the best thing (that)…</i>、<i>the town where I live</i>。英语常常省略 <i>that</i>。",
    ex: [
      ["Das ist alles, was ich weiß.","That's all I know.",null,"我知道的就这些。"],
      ["Das ist das Haus, wo ich geboren bin.","That's the house where I was born.",null,"这就是我出生的房子。"]
    ],
    trap: ["Das ist alles, das ich weiß.","Das ist alles, was ich weiß."] },

  { sec: "clauses", de: "Infinitiv mit zu", en: "to + verb", lvl: "same",
    deRule: "<b>zu</b> + infinitive (at the end) = to + verb; <b>um … zu</b> = in order to. Just as in English, modal verbs never take <i>zu</i>: <i>Ich kann schwimmen</i>.",
    enRule: "<b>to</b> + verb; <i>in order to</i>. No <i>to</i> after modals: <i>I can swim</i>.",
    ex: [
      ["Ich versuche, jeden Tag Deutsch zu lernen.","I try to learn German every day."],
      ["Ich lerne Deutsch, um in Berlin zu arbeiten.","I'm learning German in order to work in Berlin."]
    ] },


  /* ==================== NUMBERS, PARTICLES AND WORD BUILDING ==================== */
  { sec: "more", de: "Zahlen und Uhrzeit", en: "Numbers and time", lvl: "different",
    deRule: "From 21 the ones come <b>first</b>: <i>einundzwanzig</i> = one-and-twenty. <i>halb drei</i> means half-way <b>to</b> three, so 2:30.",
    enRule: "Tens first: <i>twenty-one</i> (the old “four-and-twenty blackbirds” is the German order). <i>Half past two</i> = 2:30.",
    ex: [
      ["Ich bin einunddreißig.","I'm thirty-one."],
      ["Es ist halb acht.","It's half past seven.","halb acht = half-way to eight = 7:30."]
    ] },

  { sec: "more", de: "Ordinalzahlen und Datum", en: "first, second… and dates", zh: "序数词和日期", lvl: "different",
    deRule: "Number + <b>-te</b> up to 19, <b>-ste</b> from 20, with adjective endings: <i>der zweite, der zwanzigste</i>. Irregular: <b>erste, dritte, siebte, achte</b>. Written with a <b>full stop</b>: <i>der 3. Mai</i>. Dates: <i>Heute ist der dritte Mai</i>; <i>am dritten Mai</i> (on 3 May).",
    enRule: "<i>-th</i>, with <i>first, second, third</i> irregular; written <i>3rd May</i> or <i>May 3</i>.",
    deZh: "19 以内加 <b>-te</b>，20 起加 <b>-ste</b>，并且带形容词词尾：<i>der zweite、der zwanzigste</i>。不规则的有：<b>erste、dritte、siebte、achte</b>。书写时在数字后加<b>句点</b>：<i>der 3. Mai</i>。日期：<i>Heute ist der dritte Mai</i>（今天是五月三日）；<i>am dritten Mai</i>（在五月三日）。",
    enZh: "加 <i>-th</i>，<i>first、second、third</i> 不规则；写作 <i>3rd May</i> 或 <i>May 3</i>。",
    table: { caption: "Ordinal numbers", head: ["","German","English"], speakCol: 1,
      rows: [
        ["1.","der erste","first"],
        ["2.","der zweite","second"],
        ["3.","der dritte","third"],
        ["4.","der vierte","fourth"],
        ["7.","der siebte","seventh"],
        ["8.","der achte","eighth"],
        ["20.","der zwanzigste","twentieth"],
        ["31.","der einunddreißigste","thirty-first"]
      ],
      zh: {"Ordinal numbers":"序数词","first":"第一","second":"第二","third":"第三","fourth":"第四","seventh":"第七","eighth":"第八","twentieth":"第二十","thirty-first":"第三十一"}
    },
    ex: [
      ["Mein Geburtstag ist am siebten Juli.","My birthday is on the seventh of July.",null,"我的生日是七月七日。"],
      ["Wir wohnen im dritten Stock.","We live on the third floor.","Floors are counted from the ground floor (<i>Erdgeschoss</i>), as in British English.","我们住在四楼。","德国的楼层从地面层（Erdgeschoss）开始算，所以“dritter Stock”相当于中国的四楼。"]
    ] },

  { sec: "more", de: "Modalpartikeln", en: "Little words that add tone", zh: "语气词", lvl: "different",
    deRule: "Small unstressed words give a sentence its <b>tone</b>, and Germans use them all the time. <b>mal</b> softens a request (<i>Komm mal her!</i>), <b>doch</b> adds urging or “you know” (<i>Komm doch mit!</i>), <b>denn</b> makes a question friendly or surprised (<i>Was ist denn los?</i>), <b>ja</b> = as we both know / wow (<i>Das ist ja toll!</i>), <b>eben / halt</b> = that's just how it is.",
    enRule: "English uses tone of voice, tag questions and words like <i>just, then, really, you know, after all</i>: <i>Just come here! Why don't you come along? What's wrong, then?</i>",
    deZh: "一些不重读的小词给句子加上<b>语气</b>，德国人说话时经常用。<b>mal</b> 让请求更柔和（<i>Komm mal her!</i>），<b>doch</b> 表示催促或“你也知道”（<i>Komm doch mit!</i>），<b>denn</b> 让问句显得友好或惊讶（<i>Was ist denn los?</i>），<b>ja</b> = 大家都知道 / 哇（<i>Das ist ja toll!</i>），<b>eben / halt</b> = 就是这样，没办法。",
    enZh: "英语靠语调、反意疑问句以及 <i>just、then、really、you know、after all</i> 这类词：<i>Just come here! Why don't you come along? What's wrong, then?</i>",
    ex: [
      ["Kannst du mal kurz helfen?","Could you just help me for a moment?",null,"你能帮我一下吗？"],
      ["Was ist denn los?","What's wrong, then?",null,"怎么了？"],
      ["Das ist halt so.","That's just the way it is.",null,"就是这样嘛。"]
    ] },

  { sec: "more", de: "Wortbildung", en: "Building words", zh: "构词法", lvl: "similar",
    deRule: "Suffixes and prefixes make new words: <b>-in</b> for a woman (<i>Lehrer → Lehrerin</i>), <b>-chen / -lein</b> small, always <i>das</i> (<i>Haus → Häuschen</i>), <b>un-</b> = un- (<i>unklar</i>), <b>-bar</b> = -able (<i>machbar</i>), <b>-los</b> = -less (<i>arbeitslos</i>), <b>-lich, -ig</b> make adjectives (<i>freundlich, sonnig</i>), <b>-ung, -heit, -keit</b> make <i>die</i> nouns (<i>Wohnung, Freiheit</i>).",
    enRule: "Similar tools, partly the same ones: <i>un-, -able, -less, -ly, -y, -ness, -hood</i>. Female forms are rare (<i>actress</i>); English mostly uses one word for both.",
    deZh: "加前缀和后缀可以构成新词：<b>-in</b> 表示女性（<i>Lehrer → Lehrerin</i>），<b>-chen / -lein</b> 表示小，永远是 <i>das</i>（<i>Haus → Häuschen</i>），<b>un-</b> = 不（<i>unklar</i>），<b>-bar</b> = 可……的（<i>machbar</i>），<b>-los</b> = 无……的（<i>arbeitslos</i> 失业），<b>-lich、-ig</b> 构成形容词（<i>freundlich、sonnig</i>），<b>-ung、-heit、-keit</b> 构成 <i>die</i> 名词（<i>Wohnung、Freiheit</i>）。",
    enZh: "英语有类似的手段，有些甚至相同：<i>un-、-able、-less、-ly、-y、-ness、-hood</i>。英语很少有女性形式（<i>actress</i>），大多男女同一个词。",
    table: { caption: "Word building", head: ["Part","Example","English"], speakCol: 1,
      rows: [
        ["-in","die Lehrerin","(female) teacher"],
        ["-chen","das Häuschen","little house"],
        ["un-","unfreundlich","unfriendly"],
        ["-bar","trinkbar","drinkable"],
        ["-los","arbeitslos","unemployed"],
        ["-ig","sonnig","sunny"],
        ["-ung","die Erklärung","explanation"],
        ["-heit","die Freiheit","freedom"]
      ],
      zh: {"Word building":"构词","Part":"构词成分","(female) teacher":"女老师","little house":"小房子","unfriendly":"不友好的","drinkable":"可以喝的","unemployed":"失业的","sunny":"晴朗的","explanation":"解释","freedom":"自由"}
    },
    ex: [
      ["Meine Ärztin ist sehr freundlich.","My doctor (a woman) is very friendly.",null,"我的（女）医生非常友好。"],
      ["Das ist leider nicht machbar.","Unfortunately that's not doable.",null,"很遗憾，这做不到。"]
    ],
    more: "wortbildung" },

  { sec: "more", de: "Zeichensetzung", en: "Punctuation", zh: "标点符号", lvl: "different",
    deRule: "A <b>comma before every subordinate clause</b> (<i>dass, weil, wenn, ob</i>, relative clauses) and before <i>um … zu</i>, <i>ohne … zu</i>. No comma before <i>und / oder</i> joining two short clauses. Quotation marks are <b>„low and high“</b>. Numbers swap the marks: <b>1.000,50</b> (one thousand point five).",
    enRule: "Commas are often optional: <i>I think (that) he's right</i> has none. Quotation marks “high”. Numbers: <b>1,000.50</b>.",
    deZh: "<b>每个从句前都要加逗号</b>（<i>dass、weil、wenn、ob</i> 和关系从句），<i>um … zu</i>、<i>ohne … zu</i> 前面也加。用 <i>und / oder</i> 连接两个短句时不加逗号。引号是<b>„下 上“</b>。数字的点和逗号与英语相反：<b>1.000,50</b>（一千点五）。",
    enZh: "逗号常常可加可不加：<i>I think (that) he's right</i> 没有逗号。引号在上方 “”。数字写作 <b>1,000.50</b>。",
    ex: [
      ["Ich glaube, dass er recht hat.","I think he's right.","German needs the comma.","我认为他是对的。","德语必须加逗号。"],
      ["Das kostet 2,50 Euro.","That costs 2.50 euros.","Said: <i>zwei Euro fünfzig</i>.","这个 2.50 欧元。","读作 <i>zwei Euro fünfzig</i>。"]
    ],
    trap: ["Ich weiß dass du recht hast.","Ich weiß, dass du recht hast."] }
];
