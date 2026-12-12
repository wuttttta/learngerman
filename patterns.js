/* Satzmuster — the sentence patterns a beginner needs for everyday talk, each as a formula with examples.
   Loaded before app.js; rendered by renderPatterns() in the ⑨ Sentence patterns tab.

   PATTERN_GROUPS: [id, German title, English title, Chinese title]
   PATTERN_SLOTS: the parts a formula is built from: kind → [Chinese name, English name]
   PATTERNS fields:
     g        group id
     t, tz    pattern name in English and Chinese
     f        the formula: a list of slots [kind, German text?, "中文|English" label?]. A slot with German text
              shows that text (e.g. the verb forms); one without shows the name of its kind.
     n, nz    how it works, in English and Chinese (HTML)
     table    optional table, as in a lesson ({ caption, head, rows, speakCol, zh })
     ex       examples [German, English, Chinese]
*/

"use strict";

const PATTERN_GROUPS = [
  ["basics", "Grundbausteine", "The building blocks", "基本句型"],
  ["me", "Sich vorstellen", "Introducing yourself", "自我介绍"],
  ["ask", "Fragen", "Asking questions", "提问"],
  ["neg", "Verneinen", "Saying no", "否定"],
  ["want", "Wünsche und Vorlieben", "Wants and likes", "想要和喜欢"],
  ["modal", "Können, müssen, dürfen", "Can, must, may", "能、必须、可以"],
  ["time", "Zeit und Pläne", "Time and plans", "时间和计划"],
  ["place", "Orte und Wege", "Places and directions", "地点和方向"],
  ["ask2", "Bitten und Vorschläge", "Requests and suggestions", "请求和建议"],
  ["link", "Sätze verbinden", "Joining sentences", "连接句子"],
  ["opinion", "Meinung und Vergleich", "Opinions and comparing", "看法和比较"]
];

const PATTERN_SLOTS = {
  S: ["主语", "subject"],
  V: ["动词", "verb"],
  E: ["动词第二部分（句末）", "2nd verb part (end)"],
  O: ["宾语（第四格）", "object (Akk)"],
  D: ["第三格", "Dativ"],
  P: ["表语", "complement"],
  T: ["时间", "time"],
  L: ["地点", "place"],
  W: ["疑问词", "question word"],
  N: ["否定", "negation"],
  K: ["连词", "conjunction"],
  R: ["其他成分", "the rest"],
  X: ["", ""]
};

const PATTERNS = [
  /* ============================ building blocks ============================ */
  { g: "basics", t: "Someone is something: sein", tz: "……是……：sein",
    f: [["S"], ["V", "bin · bist · ist · sind · seid"], ["P", "", "名词或形容词|noun or adjective"]],
    n: "<b>sein</b> (to be) links the subject with a noun or an adjective. Jobs and nationalities take <b>no article</b>: <i>Ich bin Student</i>.",
    nz: "<b>sein</b>（是）把主语和名词或形容词连起来。说职业和国籍时<b>不加冠词</b>：<i>Ich bin Student</i>。",
    table: { caption: "sein (to be)", head: ["Singular", "Plural"], speakCol: [0, 1],
      rows: [["ich bin", "wir sind"], ["du bist", "ihr seid"], ["er / sie / es ist", "sie / Sie sind"]], zh: { "sein (to be)": "sein（是）", "Singular": "单数", "Plural": "复数" } },
    ex: [["Ich bin Student.", "I'm a student.", "我是学生。"],
      ["Du bist nett.", "You're nice.", "你人很好。"],
      ["Wir sind müde.", "We're tired.", "我们累了。"]] },

  { g: "basics", t: "Someone has something: haben", tz: "……有……：haben",
    f: [["S"], ["V", "habe · hast · hat · haben · habt"], ["O"]],
    n: "<b>haben</b> (to have) takes an object in the Akkusativ: <i>der</i> becomes <b>den</b> and <i>ein</i> becomes <b>einen</b> for masculine nouns; <i>die</i> and <i>das</i> don't change.",
    nz: "<b>haben</b>（有）后面接第四格宾语：阳性名词的 <i>der</i> 变成 <b>den</b>，<i>ein</i> 变成 <b>einen</b>；<i>die</i> 和 <i>das</i> 不变。",
    table: { caption: "haben (to have)", head: ["Singular", "Plural"], speakCol: [0, 1],
      rows: [["ich habe", "wir haben"], ["du hast", "ihr habt"], ["er / sie / es hat", "sie / Sie haben"]], zh: { "haben (to have)": "haben（有）", "Singular": "单数", "Plural": "复数" } },
    ex: [["Ich habe ein Buch.", "I have a book.", "我有一本书。"],
      ["Er hat einen Kaffee.", "He has a coffee.", "他有一杯咖啡。"],
      ["Hast du eine Schwester?", "Do you have a sister?", "你有姐妹吗？"]] },

  { g: "basics", t: "Every other verb: subject + verb", tz: "主语 + 动词（现在时）",
    f: [["S"], ["V", "-e · -st · -t · -en · -t"], ["R"]],
    n: "The verb takes an ending for each person: <i>ich lern<b>e</b>, du lern<b>st</b>, er lern<b>t</b>, wir lern<b>en</b>, ihr lern<b>t</b>, sie lern<b>en</b></i>. One present tense covers both “I learn” and “I am learning”.",
    nz: "动词按人称加词尾：<i>ich lern<b>e</b>、du lern<b>st</b>、er lern<b>t</b>、wir lern<b>en</b>、ihr lern<b>t</b>、sie lern<b>en</b></i>。一个现在时同时表示“我学”和“我正在学”。",
    ex: [["Ich lerne Deutsch.", "I'm learning German.", "我在学德语。"],
      ["Sie arbeitet in Berlin.", "She works in Berlin.", "她在柏林工作。"],
      ["Wir trinken Tee.", "We're drinking tea.", "我们在喝茶。"]] },

  { g: "basics", t: "Pointing at something: Das ist …", tz: "这是……：Das ist …",
    f: [["X", "Das ist", "这是|this is"], ["P", "", "人或东西|a person or thing"]],
    n: "<b>Das ist</b> introduces people and things, whatever their gender; for several use <b>Das sind</b>.",
    nz: "<b>Das ist</b> 用来介绍人或东西，不管名词是什么词性；复数用 <b>Das sind</b>。",
    ex: [["Das ist mein Bruder.", "This is my brother.", "这是我哥哥。"],
      ["Das ist meine Wohnung.", "This is my flat.", "这是我的公寓。"],
      ["Das sind meine Eltern.", "These are my parents.", "这是我的父母。"]] },

  { g: "basics", t: "There is: es gibt", tz: "有……：es gibt",
    f: [["X", "Es gibt", "有|there is / are"], ["O"], ["L"]],
    n: "<b>es gibt</b> + Akkusativ says that something exists, for one thing or many. In a question: <b>Gibt es …?</b>",
    nz: "<b>es gibt</b> + 第四格表示存在某物，单数复数都一样。问句：<b>Gibt es …?</b>",
    ex: [["Es gibt hier einen Supermarkt.", "There's a supermarket here.", "这里有一家超市。"],
      ["Gibt es noch Kaffee?", "Is there any coffee left?", "还有咖啡吗？"]] },

  /* ============================ introducing yourself ============================ */
  { g: "me", t: "Your name", tz: "说名字",
    f: [["X", "Ich heiße", "我叫|my name is"], ["P", "", "名字|name"]],
    n: "<b>Ich heiße …</b> or <b>Mein Name ist …</b>. To ask: <i>Wie heißt du?</i> / <i>Wie heißen Sie?</i>",
    nz: "<b>Ich heiße …</b> 或 <b>Mein Name ist …</b>。问别人：<i>Wie heißt du?</i> / <i>Wie heißen Sie?</i>",
    ex: [["Ich heiße Anna.", "My name is Anna.", "我叫安娜。"],
      ["Wie heißen Sie?", "What's your name?", "您叫什么名字？"]] },

  { g: "me", t: "Where you are from", tz: "说来自哪里",
    f: [["X", "Ich komme aus", "我来自|I come from"], ["L", "", "国家或城市|country or city"]],
    n: "<b>aus</b> + country or city. Countries with an article keep it, in the Dativ: <i>aus der Schweiz</i>, <i>aus den USA</i>. To ask: <i>Woher kommst du?</i>",
    nz: "<b>aus</b> + 国家或城市。带冠词的国家要保留冠词，用第三格：<i>aus der Schweiz</i>、<i>aus den USA</i>。问别人：<i>Woher kommst du?</i>",
    ex: [["Ich komme aus China.", "I'm from China.", "我来自中国。"],
      ["Woher kommst du?", "Where are you from?", "你从哪里来？"]] },

  { g: "me", t: "Where you live", tz: "说住在哪里",
    f: [["X", "Ich wohne in", "我住在|I live in"], ["L", "", "城市|city"]],
    n: "<b>in</b> + city or country. To ask: <i>Wo wohnst du?</i>",
    nz: "<b>in</b> + 城市或国家。问别人：<i>Wo wohnst du?</i>",
    ex: [["Ich wohne in Hamburg.", "I live in Hamburg.", "我住在汉堡。"],
      ["Wo wohnst du?", "Where do you live?", "你住在哪里？"]] },

  { g: "me", t: "Your age", tz: "说年龄",
    f: [["X", "Ich bin", "我|I am"], ["P", "", "数字|number"], ["X", "Jahre alt", "岁|years old"]],
    n: "<b>Ich bin</b> + number + <b>Jahre alt</b> (or just the number). To ask: <i>Wie alt bist du?</i>",
    nz: "<b>Ich bin</b> + 数字 + <b>Jahre alt</b>（也可以只说数字）。问别人：<i>Wie alt bist du?</i>",
    ex: [["Ich bin dreißig Jahre alt.", "I'm thirty years old.", "我三十岁。"],
      ["Wie alt bist du?", "How old are you?", "你多大了？"]] },

  { g: "me", t: "Your job", tz: "说职业",
    f: [["X", "Ich bin / Ich arbeite als", "我是 / 我的工作是|I am / I work as"], ["P", "", "职业（不加冠词）|job (no article)"]],
    n: "No article before the job. Women add <b>-in</b>: <i>Lehrer → Lehrerin</i>. To ask: <i>Was machst du beruflich?</i>",
    nz: "职业前不加冠词。女性加 <b>-in</b>：<i>Lehrer → Lehrerin</i>。问别人：<i>Was machst du beruflich?</i>",
    ex: [["Ich bin Lehrerin.", "I'm a teacher.", "我是老师。"],
      ["Er arbeitet als Koch.", "He works as a cook.", "他是厨师。"]] },

  { g: "me", t: "Languages you speak", tz: "说会什么语言",
    f: [["X", "Ich spreche", "我说|I speak"], ["O", "", "语言|language"]],
    n: "Languages have no article: <i>Ich spreche Deutsch</i>. <b>ein bisschen</b> = a little. To ask: <i>Sprichst du Englisch?</i>",
    nz: "语言前不加冠词：<i>Ich spreche Deutsch</i>。<b>ein bisschen</b> = 一点儿。问别人：<i>Sprichst du Englisch?</i>",
    ex: [["Ich spreche Chinesisch und ein bisschen Deutsch.", "I speak Chinese and a little German.", "我会说中文和一点儿德语。"],
      ["Sprechen Sie Englisch?", "Do you speak English?", "您会说英语吗？"]] },

  { g: "me", t: "How long you have been doing it: seit", tz: "做某事多久了：seit",
    f: [["S"], ["V", "", "现在时|present"], ["T", "seit + Dativ", "自从、已经|since / for"], ["R"]],
    n: "Something that started in the past and is still going on: <b>present tense + seit</b>. <i>seit einem Jahr</i> (for a year), <i>seit Montag</i> (since Monday).",
    nz: "过去开始、现在还在继续的事：<b>现在时 + seit</b>。<i>seit einem Jahr</i>（已经一年了）、<i>seit Montag</i>（从星期一起）。",
    ex: [["Ich lerne seit einem Jahr Deutsch.", "I've been learning German for a year.", "我学德语已经一年了。"],
      ["Wir wohnen seit drei Jahren hier.", "We've lived here for three years.", "我们在这里住了三年了。"]] },

  /* ============================ questions ============================ */
  { g: "ask", t: "Question with a question word", tz: "特殊疑问句",
    f: [["W", "was · wer · wo · wann · wie · warum"], ["V"], ["S"], ["R"], ["X", "?", "|"]],
    n: "Question word first, the <b>verb second</b>, then the subject. No helper verb like <i>do</i>.",
    nz: "疑问词在最前，<b>动词第二</b>，然后是主语。不需要 <i>do</i> 这样的助动词。",
    table: { caption: "Question words", head: ["German", "English"], speakCol: 0,
      rows: [["was", "what"], ["wer", "who"], ["wo", "where"], ["woher", "where from"], ["wohin", "where to"], ["wann", "when"], ["wie", "how"], ["warum", "why"], ["wie viel", "how much"], ["welcher", "which"]],
      zh: { "Question words": "疑问词", "what": "什么", "who": "谁", "where": "在哪里", "where from": "从哪里", "where to": "去哪里", "when": "什么时候", "how": "怎样", "why": "为什么", "how much": "多少", "which": "哪个" } },
    ex: [["Was machst du heute?", "What are you doing today?", "你今天做什么？"],
      ["Wann beginnt der Kurs?", "When does the course start?", "课程什么时候开始？"],
      ["Warum lernst du Deutsch?", "Why are you learning German?", "你为什么学德语？"]] },

  { g: "ask", t: "Yes / no question", tz: "一般疑问句",
    f: [["V"], ["S"], ["R"], ["X", "?", "|"]],
    n: "Just put the <b>verb first</b>. Answer with <i>ja</i>, <i>nein</i>, or <b>doch</b> (yes, to a negative question).",
    nz: "只要把<b>动词放在最前面</b>。用 <i>ja</i>、<i>nein</i> 回答，回答否定问句时用 <b>doch</b>（不，是……）。",
    ex: [["Kommst du mit?", "Are you coming along?", "你一起来吗？"],
      ["Hast du Zeit?", "Do you have time?", "你有时间吗？"],
      ["Bist du müde?", "Are you tired?", "你累了吗？"]] },

  { g: "ask", t: "How are you?", tz: "问候：你好吗？",
    f: [["X", "Wie geht es", "……怎么样|how is it going"], ["D", "dir · Ihnen", "你 / 您|you"], ["X", "?", "|"]],
    n: "Literally “how goes it to you”: the person is in the <b>Dativ</b>. Answer: <i>Mir geht es gut</i> (I'm fine), <i>Es geht</i> (so-so). Short: <i>Wie geht's?</i>",
    nz: "字面意思是“对你来说情况如何”：人用<b>第三格</b>。回答：<i>Mir geht es gut</i>（我很好）、<i>Es geht</i>（还行）。简短说法：<i>Wie geht's?</i>",
    ex: [["Wie geht es Ihnen?", "How are you? (polite)", "您好吗？"],
      ["Mir geht es gut, danke. Und dir?", "I'm fine, thanks. And you?", "我很好，谢谢。你呢？"]] },

  { g: "ask", t: "What / who is that?", tz: "这是什么 / 这是谁？",
    f: [["W", "Was · Wer"], ["X", "ist das?", "是……？|is that?"]],
    n: "<b>Was ist das?</b> for things, <b>Wer ist das?</b> for people. Answer with <i>Das ist …</i>",
    nz: "问东西用 <b>Was ist das?</b>，问人用 <b>Wer ist das?</b> 回答用 <i>Das ist …</i>",
    ex: [["Was ist das? – Das ist ein Geschenk.", "What's that? – It's a present.", "这是什么？——这是一份礼物。"],
      ["Wer ist das? – Das ist meine Lehrerin.", "Who's that? – That's my teacher.", "这是谁？——这是我的老师。"]] },

  { g: "ask", t: "How much is it?", tz: "问价格",
    f: [["X", "Was kostet / Wie viel kostet", "……多少钱|how much is"], ["S", "", "东西|the thing"], ["X", "?", "|"]],
    n: "<b>kostet</b> for one thing, <b>kosten</b> for several. Answer: <i>Das kostet zwei Euro.</i>",
    nz: "一样东西用 <b>kostet</b>，几样东西用 <b>kosten</b>。回答：<i>Das kostet zwei Euro.</i>",
    ex: [["Was kostet das Brot?", "How much is the bread?", "这个面包多少钱？"],
      ["Wie viel kosten die Äpfel?", "How much are the apples?", "这些苹果多少钱？"]] },

  { g: "ask", t: "What time is it?", tz: "问时间",
    f: [["X", "Wie spät ist es? – Es ist", "几点了？——现在是|what time is it? – it is"], ["T", "", "钟点|time"]],
    n: "<b>Wie spät ist es?</b> or <b>Wie viel Uhr ist es?</b> Answer with <b>Es ist</b> + time. Careful: <i>halb drei</i> = 2:30 (half way to three).",
    nz: "<b>Wie spät ist es?</b> 或 <b>Wie viel Uhr ist es?</b> 回答用 <b>Es ist</b> + 时间。注意：<i>halb drei</i> = 两点半（离三点还差一半）。",
    ex: [["Wie spät ist es? – Es ist drei Uhr.", "What time is it? – It's three o'clock.", "几点了？——三点。"],
      ["Es ist halb acht.", "It's half past seven.", "现在七点半。"]] },

  /* ============================ saying no ============================ */
  { g: "neg", t: "Not: nicht", tz: "不：nicht",
    f: [["S"], ["V"], ["R"], ["N", "nicht"]],
    n: "<b>nicht</b> goes near the end, after the object; but <b>before</b> an adjective, a place or a second verb part: <i>Ich bin nicht müde. Ich habe es nicht gesehen.</i>",
    nz: "<b>nicht</b> 放在靠近句末的位置，在宾语后面；但在形容词、地点或第二个动词部分<b>前面</b>：<i>Ich bin nicht müde. Ich habe es nicht gesehen.</i>",
    ex: [["Ich verstehe das nicht.", "I don't understand that.", "我不明白。"],
      ["Das ist nicht teuer.", "That's not expensive.", "这个不贵。"]] },

  { g: "neg", t: "No / not a: kein", tz: "没有：kein",
    f: [["S"], ["V"], ["N", "kein · keine · keinen"], ["O", "", "名词|noun"]],
    n: "Before a noun without an article (or with <i>ein</i>) use <b>kein</b>, with the endings of <i>ein</i>: <i>Ich habe kein Auto / keine Zeit / keinen Hunger.</i>",
    nz: "名词前没有冠词（或者是 <i>ein</i>）时，用 <b>kein</b> 否定，词尾和 <i>ein</i> 一样：<i>Ich habe kein Auto / keine Zeit / keinen Hunger.</i>",
    ex: [["Ich habe keine Zeit.", "I don't have time.", "我没有时间。"],
      ["Das ist kein Problem.", "That's no problem.", "没问题。"]] },

  { g: "neg", t: "Yes to a negative question: doch", tz: "反驳否定：doch",
    f: [["X", "Doch,", "不，是……|yes (I do)"], ["S"], ["V"], ["R"]],
    n: "After a question or statement with <i>nicht</i> or <i>kein</i>, answer “yes” with <b>doch</b>.",
    nz: "对带 <i>nicht</i> 或 <i>kein</i> 的问句或说法表示反对时，用 <b>doch</b>。",
    ex: [["Kommst du nicht mit? – Doch, ich komme mit!", "Aren't you coming? – Yes, I am!", "你不来吗？——不，我来！"],
      ["Hast du keinen Hunger? – Doch!", "Aren't you hungry? – Yes, I am!", "你不饿吗？——不，我饿！"]] },

  /* ============================ wants and likes ============================ */
  { g: "want", t: "I would like: möchte", tz: "我想要：möchte",
    f: [["S"], ["V", "möchte · möchtest · möchten"], ["O", "", "名词|noun"], ["E", "", "不定式（可选）|infinitive (optional)"]],
    n: "The polite way to say what you want: + a noun, or + a verb at the end. <i>Ich möchte einen Kaffee. Ich möchte nach Hause gehen.</i>",
    nz: "礼貌地说想要什么：+ 名词，或者 + 动词不定式放在句末。<i>Ich möchte einen Kaffee. Ich möchte nach Hause gehen.</i>",
    ex: [["Ich möchte einen Tee, bitte.", "I'd like a tea, please.", "我想要一杯茶。"],
      ["Möchtest du etwas trinken?", "Would you like something to drink?", "你想喝点什么吗？"],
      ["Ich möchte in Deutschland studieren.", "I'd like to study in Germany.", "我想在德国上大学。"]] },

  { g: "want", t: "Ordering: Ich hätte gern …", tz: "点餐：Ich hätte gern …",
    f: [["X", "Ich hätte gern", "我想要|I'd like"], ["O"]],
    n: "The friendliest way to order in a café, a shop or a restaurant. Also: <i>Ich nehme …</i> (I'll have …).",
    nz: "在咖啡馆、商店或餐馆点东西时最友好的说法。也可以说：<i>Ich nehme …</i>（我要……）。",
    ex: [["Ich hätte gern ein Stück Kuchen.", "I'd like a piece of cake.", "我想要一块蛋糕。"],
      ["Ich nehme die Suppe.", "I'll have the soup.", "我要汤。"]] },

  { g: "want", t: "Liking to do something: gern", tz: "喜欢做某事：gern",
    f: [["S"], ["V", "", "做的事|the activity"], ["X", "gern", "喜欢|like to"], ["R"]],
    n: "Add <b>gern</b> after the verb. <b>lieber</b> = prefer, <b>am liebsten</b> = like best, <b>nicht gern</b> = don't like.",
    nz: "在动词后加 <b>gern</b>。<b>lieber</b> = 更喜欢，<b>am liebsten</b> = 最喜欢，<b>nicht gern</b> = 不喜欢。",
    ex: [["Ich koche gern.", "I like cooking.", "我喜欢做饭。"],
      ["Spielst du gern Fußball?", "Do you like playing football?", "你喜欢踢足球吗？"],
      ["Ich trinke lieber Tee.", "I prefer tea.", "我更喜欢喝茶。"]] },

  { g: "want", t: "Liking things: mögen", tz: "喜欢某物：mögen",
    f: [["S"], ["V", "mag · magst · mögen"], ["O"]],
    n: "<b>mögen</b> + a noun for things, food and people you like: <i>Ich mag Katzen.</i>",
    nz: "<b>mögen</b> + 名词，表示喜欢的东西、食物和人：<i>Ich mag Katzen.</i>",
    ex: [["Ich mag Schokolade.", "I like chocolate.", "我喜欢巧克力。"],
      ["Magst du Hunde?", "Do you like dogs?", "你喜欢狗吗？"]] },

  { g: "want", t: "It pleases me: gefallen, schmecken", tz: "我觉得……好：gefallen、schmecken",
    f: [["S", "", "东西|the thing"], ["V", "gefällt · schmeckt"], ["D", "mir · dir · Ihnen"]],
    n: "The thing is the subject and the person is in the <b>Dativ</b>: <i>Das Bild gefällt mir</i> (I like the picture). For food: <b>schmecken</b>.",
    nz: "东西是主语，人用<b>第三格</b>：<i>Das Bild gefällt mir</i>（我喜欢这幅画）。说食物用 <b>schmecken</b>。",
    ex: [["Die Stadt gefällt mir.", "I like the city.", "我喜欢这座城市。"],
      ["Schmeckt dir die Suppe?", "Do you like the soup?", "你觉得汤好喝吗？"]] },

  { g: "want", t: "Hungry, thirsty, in the mood: haben", tz: "饿、渴、想做：haben",
    f: [["S"], ["V", "habe · hast · hat"], ["O", "Hunger · Durst · Zeit · Lust", "名词|noun"]],
    n: "German “has” hunger and thirst: <i>Ich habe Hunger</i> (I'm hungry). <b>Lust haben auf</b> + Akk / <b>zu</b> + infinitive = to feel like.",
    nz: "德语说“有”饥饿和口渴：<i>Ich habe Hunger</i>（我饿了）。<b>Lust haben auf</b> + 第四格 / <b>zu</b> + 不定式 = 想要、有兴致。",
    ex: [["Ich habe Durst.", "I'm thirsty.", "我渴了。"],
      ["Hast du Lust auf Pizza?", "Do you feel like pizza?", "你想吃披萨吗？"]] },

  { g: "want", t: "How you feel: Mir ist …", tz: "身体感觉：Mir ist …",
    f: [["D", "Mir · Dir · Ihm · Ihr"], ["X", "ist", "（感到）|is"], ["P", "kalt · warm · schlecht", "形容词|adjective"]],
    n: "For cold, heat and feeling sick the person is in the <b>Dativ</b>: <i>Mir ist kalt</i> (I'm cold). <i>Ich bin kalt</i> would mean “I am a cold person”.",
    nz: "说冷、热、不舒服时，人用<b>第三格</b>：<i>Mir ist kalt</i>（我冷）。说 <i>Ich bin kalt</i> 意思是“我是个冷漠的人”。",
    ex: [["Mir ist kalt.", "I'm cold.", "我冷。"],
      ["Mir ist schlecht.", "I feel sick.", "我不舒服。"]] },

  /* ============================ modal verbs ============================ */
  { g: "modal", t: "Modal verb + infinitive at the end", tz: "情态动词 + 句末不定式",
    f: [["S"], ["V", "kann · muss · will · darf · soll"], ["R"], ["E", "", "不定式|infinitive"]],
    n: "The modal verb is in position 2 and the main verb goes, unchanged, to the <b>very end</b>. No <i>zu</i>.",
    nz: "情态动词在第二位，主要动词用原形放到<b>句子最后</b>。不加 <i>zu</i>。",
    table: { caption: "Modal verbs", head: ["", "können (can)", "müssen (must)", "wollen (want to)", "dürfen (may)", "möchten (would like)"], speakCol: [1, 2, 3, 4, 5],
      rows: [["ich", "kann", "muss", "will", "darf", "möchte"], ["du", "kannst", "musst", "willst", "darfst", "möchtest"], ["er / sie / es", "kann", "muss", "will", "darf", "möchte"],
        ["wir / sie / Sie", "können", "müssen", "wollen", "dürfen", "möchten"]],
      zh: { "Modal verbs": "情态动词", "können (can)": "能、会", "müssen (must)": "必须", "wollen (want to)": "想要", "dürfen (may)": "可以、允许", "möchten (would like)": "想要（礼貌）" } },
    ex: [["Ich kann gut schwimmen.", "I can swim well.", "我很会游泳。"],
      ["Wir müssen heute arbeiten.", "We have to work today.", "我们今天得工作。"],
      ["Er will ein Auto kaufen.", "He wants to buy a car.", "他想买一辆车。"]] },

  { g: "modal", t: "Asking for help: Können Sie …?", tz: "请别人帮忙：Können Sie …?",
    f: [["V", "Können Sie · Kannst du"], ["D", "mir"], ["R"], ["E", "", "不定式|infinitive"], ["X", "?", "|"]],
    n: "A question with <b>können</b> is a polite request; add <i>bitte</i>. Even more polite: <b>Könnten Sie …?</b>",
    nz: "用 <b>können</b> 提问就是礼貌的请求，再加上 <i>bitte</i>。更礼貌的说法：<b>Könnten Sie …?</b>",
    ex: [["Können Sie mir bitte helfen?", "Can you help me, please?", "您能帮我一下吗？"],
      ["Kannst du das bitte wiederholen?", "Can you repeat that, please?", "你能再说一遍吗？"]] },

  { g: "modal", t: "Asking permission: Darf ich …?", tz: "请求许可：Darf ich …?",
    f: [["X", "Darf ich", "我可以……吗|may I"], ["R"], ["E", "", "不定式|infinitive"], ["X", "?", "|"]],
    n: "<b>Darf ich …?</b> asks for permission. <i>Hier darf man nicht rauchen</i> = you're not allowed to smoke here.",
    nz: "<b>Darf ich …?</b> 用来请求许可。<i>Hier darf man nicht rauchen</i> = 这里不许吸烟。",
    ex: [["Darf ich hier sitzen?", "May I sit here?", "我可以坐这里吗？"],
      ["Darf ich das Fenster öffnen?", "May I open the window?", "我可以开窗吗？"]] },

  { g: "modal", t: "Needing something: brauchen", tz: "需要：brauchen",
    f: [["S"], ["V", "brauche · brauchst · braucht"], ["O"]],
    n: "<b>brauchen</b> + Akkusativ = to need something. To need to do: <b>müssen</b>.",
    nz: "<b>brauchen</b> + 第四格 = 需要某物。需要做某事用 <b>müssen</b>。",
    ex: [["Ich brauche einen Arzt.", "I need a doctor.", "我需要医生。"],
      ["Brauchst du Hilfe?", "Do you need help?", "你需要帮忙吗？"]] },

  /* ============================ time and plans ============================ */
  { g: "time", t: "Starting with the time", tz: "时间放在句首",
    f: [["T"], ["V"], ["S"], ["R"]],
    n: "Anything can come first, but the <b>verb stays second</b>, so the subject moves behind it: <i>Heute gehe ich ins Kino.</i>",
    nz: "什么成分都可以放在句首，但<b>动词仍然是第二位</b>，所以主语要放到动词后面：<i>Heute gehe ich ins Kino.</i>",
    ex: [["Heute gehe ich ins Kino.", "Today I'm going to the cinema.", "今天我去看电影。"],
      ["Am Wochenende besuche ich meine Eltern.", "At the weekend I'm visiting my parents.", "周末我去看父母。"]] },

  { g: "time", t: "When? um, am, im", tz: "什么时候：um、am、im",
    f: [["S"], ["V"], ["T", "um 8 Uhr · am Montag · im Mai"], ["R"]],
    n: "<b>um</b> + clock time, <b>am</b> + day or part of the day, <b>im</b> + month or season. In the middle of the sentence, time comes before place.",
    nz: "<b>um</b> + 钟点，<b>am</b> + 星期几或一天中的时段，<b>im</b> + 月份或季节。在句子中间，时间放在地点前面。",
    table: { caption: "Time words", head: ["German", "English"], speakCol: 0,
      rows: [["um acht Uhr", "at eight o'clock"], ["am Montag", "on Monday"], ["am Abend", "in the evening"], ["im Mai", "in May"], ["im Sommer", "in summer"],
        ["heute / morgen / gestern", "today / tomorrow / yesterday"], ["jeden Tag", "every day"]],
      zh: { "Time words": "时间表达", "at eight o'clock": "八点", "on Monday": "星期一", "in the evening": "晚上", "in May": "五月", "in summer": "夏天",
        "today / tomorrow / yesterday": "今天 / 明天 / 昨天", "every day": "每天" } },
    ex: [["Der Kurs beginnt um neun Uhr.", "The course starts at nine o'clock.", "课程九点开始。"],
      ["Wir fahren im Sommer nach Italien.", "We're going to Italy in summer.", "我们夏天去意大利。"]] },

  { g: "time", t: "Separable verbs: the prefix at the end", tz: "可分动词：前缀放句末",
    f: [["S"], ["V", "", "动词主干|verb"], ["R"], ["E", "auf · an · ein · mit · zu", "前缀|prefix"]],
    n: "Verbs like <i>aufstehen, anrufen, einkaufen, mitkommen</i> split: the prefix goes to the <b>end</b>. <i>aufstehen → Ich stehe um sieben auf.</i>",
    nz: "<i>aufstehen、anrufen、einkaufen、mitkommen</i> 这类动词要拆开：前缀放到<b>句末</b>。<i>aufstehen → Ich stehe um sieben auf.</i>",
    ex: [["Ich stehe um sieben Uhr auf.", "I get up at seven o'clock.", "我七点起床。"],
      ["Ich rufe dich morgen an.", "I'll call you tomorrow.", "我明天给你打电话。"],
      ["Wir kaufen am Samstag ein.", "We go shopping on Saturday.", "我们星期六去买东西。"]] },

  { g: "time", t: "Talking about the past: Perfekt", tz: "说过去的事：现在完成时",
    f: [["S"], ["V", "habe · hast · hat / bin · bist · ist"], ["R"], ["E", "", "过去分词|past participle"]],
    n: "<b>haben</b> or <b>sein</b> + past participle at the end. <b>sein</b> for moving from A to B and for change (<i>gehen, fahren, kommen, aufstehen</i>); <b>haben</b> for everything else.",
    nz: "<b>haben</b> 或 <b>sein</b> + 过去分词放在句末。表示从 A 到 B 的移动和状态变化（<i>gehen、fahren、kommen、aufstehen</i>）用 <b>sein</b>，其他用 <b>haben</b>。",
    ex: [["Ich habe gestern Pizza gegessen.", "I ate pizza yesterday.", "我昨天吃了披萨。"],
      ["Wir sind nach Berlin gefahren.", "We went to Berlin.", "我们去了柏林。"],
      ["Was hast du am Wochenende gemacht?", "What did you do at the weekend?", "你周末做了什么？"]] },

  { g: "time", t: "Was and had: war, hatte", tz: "过去的“是”和“有”：war、hatte",
    f: [["S"], ["V", "war · warst · waren / hatte · hattest · hatten"], ["R"]],
    n: "For <b>sein</b> and <b>haben</b>, speakers use the simple past, not the Perfekt: <i>Ich war krank. Ich hatte keine Zeit.</i>",
    nz: "<b>sein</b> 和 <b>haben</b> 在口语里用过去时，而不用现在完成时：<i>Ich war krank. Ich hatte keine Zeit.</i>",
    ex: [["Ich war gestern im Kino.", "I was at the cinema yesterday.", "我昨天去看电影了。"],
      ["Wir hatten viel Spaß.", "We had a lot of fun.", "我们玩得很开心。"]] },

  { g: "time", t: "Plans: present tense + time word", tz: "计划：现在时 + 时间词",
    f: [["S"], ["V", "", "现在时|present"], ["T", "morgen · nächste Woche"], ["R"]],
    n: "For plans, Germans usually use the <b>present tense</b> with a time word. <b>werden</b> + infinitive is the future too, for promises and predictions.",
    nz: "说计划时，德国人一般用<b>现在时</b>加时间词。<b>werden</b> + 不定式也表示将来，多用于承诺和预测。",
    ex: [["Ich fahre morgen nach München.", "I'm going to Munich tomorrow.", "我明天去慕尼黑。"],
      ["Es wird morgen regnen.", "It will rain tomorrow.", "明天会下雨。"]] },

  /* ============================ places ============================ */
  { g: "place", t: "Where is …?", tz: "……在哪里？",
    f: [["X", "Wo ist", "……在哪里|where is"], ["S"], ["X", "?", "|"]],
    n: "Ask with <b>Wo ist / Wo sind …?</b> Answer: <i>hier</i> (here), <i>dort</i> (there), <i>links</i> (left), <i>rechts</i> (right), <i>geradeaus</i> (straight on).",
    nz: "用 <b>Wo ist / Wo sind …?</b> 提问。回答：<i>hier</i>（这里）、<i>dort</i>（那里）、<i>links</i>（左边）、<i>rechts</i>（右边）、<i>geradeaus</i>（一直往前）。",
    ex: [["Wo ist die Toilette?", "Where's the toilet?", "厕所在哪里？"],
      ["Der Bahnhof ist dort links.", "The station is over there on the left.", "火车站在那边左手边。"]] },

  { g: "place", t: "Going somewhere: nach, zu, in", tz: "去某地：nach、zu、in",
    f: [["S"], ["V", "gehe · fahre · fliege"], ["L", "nach / zu / in + Ort"]],
    n: "<b>nach</b> + city or country (and <i>nach Hause</i>); <b>zu</b> + person, shop or doctor (<i>zum Arzt</i>); <b>in</b> + Akk to go inside (<i>ins Kino</i>). <b>gehen</b> = on foot, <b>fahren</b> = by car, bus or train.",
    nz: "<b>nach</b> + 城市或国家（以及 <i>nach Hause</i> 回家）；<b>zu</b> + 人、商店或医生（<i>zum Arzt</i>）；<b>in</b> + 第四格表示进到里面（<i>ins Kino</i>）。<b>gehen</b> = 走路去，<b>fahren</b> = 坐车去。",
    ex: [["Ich fahre nach Berlin.", "I'm going to Berlin.", "我去柏林。"],
      ["Ich gehe zum Arzt.", "I'm going to the doctor.", "我去看医生。"],
      ["Wir gehen ins Restaurant.", "We're going to the restaurant.", "我们去餐馆。"]] },

  { g: "place", t: "Being somewhere: in, bei, zu Hause", tz: "在某地：in、bei、zu Hause",
    f: [["S"], ["V", "bin · ist · sind"], ["L", "in / bei + Dativ · zu Hause"]],
    n: "<b>in</b> + Dativ for places (<i>im Büro</i>), <b>bei</b> + a person (<i>bei meiner Mutter</i> = at my mother's), <b>zu Hause</b> = at home.",
    nz: "地点用 <b>in</b> + 第三格（<i>im Büro</i>），在某人那里用 <b>bei</b>（<i>bei meiner Mutter</i> = 在我妈妈家），<b>zu Hause</b> = 在家。",
    ex: [["Ich bin zu Hause.", "I'm at home.", "我在家。"],
      ["Sie ist im Büro.", "She's in the office.", "她在办公室。"]] },

  { g: "place", t: "How do I get to …?", tz: "去……怎么走？",
    f: [["X", "Wie komme ich", "我怎么去|how do I get"], ["L", "zum · zur · nach"], ["X", "?", "|"]],
    n: "<b>zum</b> (masculine and neuter places), <b>zur</b> (feminine), <b>nach</b> (cities). Polite start: <i>Entschuldigung, …</i>",
    nz: "阳性和中性地点用 <b>zum</b>，阴性用 <b>zur</b>，城市用 <b>nach</b>。礼貌的开头：<i>Entschuldigung, …</i>",
    ex: [["Entschuldigung, wie komme ich zum Bahnhof?", "Excuse me, how do I get to the station?", "打扰一下，去火车站怎么走？"],
      ["Wie komme ich zur Post?", "How do I get to the post office?", "去邮局怎么走？"]] },

  /* ============================ requests ============================ */
  { g: "ask2", t: "Telling someone to do something", tz: "命令和请求：命令式",
    f: [["V", "", "动词在最前|verb first"], ["S", "(Sie)", "（礼貌时加 Sie）|(Sie when polite)"], ["R"], ["X", "!", "|"]],
    n: "<b>du</b>: verb stem, no <i>du</i> (<i>Komm!</i>); <b>ihr</b>: <i>Kommt!</i>; <b>Sie</b>: verb + <i>Sie</i> (<i>Kommen Sie!</i>). Add <i>bitte</i> to soften it.",
    nz: "对 <b>du</b>：动词词干，不说 <i>du</i>（<i>Komm!</i>）；对 <b>ihr</b>：<i>Kommt!</i>；对 <b>Sie</b>：动词 + <i>Sie</i>（<i>Kommen Sie!</i>）。加 <i>bitte</i> 语气更柔和。",
    ex: [["Komm bitte her!", "Please come here!", "请过来！"],
      ["Warten Sie bitte einen Moment!", "Please wait a moment!", "请稍等！"]] },

  { g: "ask2", t: "Let's …!", tz: "我们……吧！",
    f: [["X", "Lass uns / Wollen wir", "我们……吧|let's"], ["R"], ["E", "", "不定式|infinitive"]],
    n: "<b>Lass uns</b> + infinitive at the end, or the question <b>Wollen wir …?</b>",
    nz: "<b>Lass uns</b> + 句末不定式，或者用问句 <b>Wollen wir …?</b>",
    ex: [["Lass uns ins Kino gehen!", "Let's go to the cinema!", "我们去看电影吧！"],
      ["Wollen wir einen Kaffee trinken?", "Shall we have a coffee?", "我们去喝杯咖啡吧？"]] },

  { g: "ask2", t: "Thanking and apologising", tz: "感谢和道歉",
    f: [["X", "Danke für / Entschuldigung für", "谢谢 / 抱歉|thanks for / sorry for"], ["O"]],
    n: "<b>für</b> + Akkusativ. Answers: <i>Bitte!</i> / <i>Gern geschehen!</i> (you're welcome), <i>Kein Problem!</i>",
    nz: "<b>für</b> + 第四格。回答：<i>Bitte!</i> / <i>Gern geschehen!</i>（不客气）、<i>Kein Problem!</i>（没问题）。",
    ex: [["Danke für die Hilfe!", "Thanks for the help!", "谢谢你的帮助！"],
      ["Entschuldigung für die Verspätung.", "Sorry for being late.", "抱歉，我迟到了。"]] },

  /* ============================ joining sentences ============================ */
  { g: "link", t: "and, but, or, because: normal order", tz: "und、aber、oder、denn：语序不变",
    f: [["R", "", "句子 1|sentence 1"], ["K", "und · aber · oder · denn"], ["S"], ["V"], ["R"]],
    n: "These words join two sentences without changing the word order.",
    nz: "这些词连接两个句子，不改变语序。",
    ex: [["Ich lerne Deutsch und mein Bruder lernt Englisch.", "I'm learning German and my brother is learning English.", "我学德语，我哥哥学英语。"],
      ["Das Hotel ist klein, aber schön.", "The hotel is small but nice.", "这家酒店不大，但很漂亮。"]] },

  { g: "link", t: "because: weil + verb at the end", tz: "因为：weil + 动词在句末",
    f: [["R", "", "主句|main clause"], ["K", ", weil"], ["S"], ["R"], ["E", "", "变位动词|verb"]],
    n: "After <b>weil</b> the conjugated verb goes to the <b>end</b>. To ask why: <i>Warum …?</i>",
    nz: "<b>weil</b> 后面的变位动词要放到<b>句末</b>。问原因用 <i>Warum …?</i>",
    ex: [["Ich bleibe zu Hause, weil ich krank bin.", "I'm staying at home because I'm ill.", "我待在家里，因为我病了。"],
      ["Ich lerne Deutsch, weil ich in Berlin arbeite.", "I'm learning German because I work in Berlin.", "我学德语，因为我在柏林工作。"]] },

  { g: "link", t: "I think that …: dass", tz: "我认为……：dass",
    f: [["X", "Ich glaube / Ich denke / Ich weiß", "我认为 / 我知道|I think / I know"], ["K", ", dass"], ["S"], ["R"], ["E", "", "变位动词|verb"]],
    n: "<b>dass</b> (that) sends the verb to the end, and needs a comma. In speech it can be left out, with normal order: <i>Ich glaube, er kommt.</i>",
    nz: "<b>dass</b>（……这件事）把动词放到句末，前面要加逗号。口语里也可以省略 dass，用正常语序：<i>Ich glaube, er kommt.</i>",
    ex: [["Ich glaube, dass er recht hat.", "I think he's right.", "我认为他是对的。"],
      ["Ich weiß, dass du müde bist.", "I know you're tired.", "我知道你累了。"]] },

  { g: "link", t: "If …: wenn", tz: "如果……：wenn",
    f: [["K", "Wenn"], ["S"], ["R"], ["E", "", "变位动词|verb"], ["X", ",", "|"], ["V"], ["S"], ["R"]],
    n: "After <b>wenn</b> the verb goes to the end. If the wenn-clause comes first, the main clause starts with its verb: <b>verb, comma, verb</b>.",
    nz: "<b>wenn</b> 后面的动词放到句末。wenn 从句在前时，主句以动词开头：<b>动词、逗号、动词</b>。",
    ex: [["Wenn ich Zeit habe, komme ich.", "If I have time, I'll come.", "如果我有时间，我就来。"],
      ["Wenn es regnet, bleiben wir zu Hause.", "If it rains, we'll stay at home.", "如果下雨，我们就待在家里。"]] },

  { g: "link", t: "Do you know where …? Indirect questions", tz: "你知道……在哪里吗？间接疑问句",
    f: [["X", "Weißt du / Wissen Sie", "你知道 / 您知道|do you know"], ["K", ", wo · wann · wie · ob"], ["S"], ["R"], ["E", "", "变位动词|verb"], ["X", "?", "|"]],
    n: "A question inside a sentence: question word (or <b>ob</b> for yes/no) + verb at the end. A polite way to ask strangers.",
    nz: "句子里套着的问句：疑问词（是非问句用 <b>ob</b>）+ 句末动词。这是向陌生人提问的礼貌方式。",
    ex: [["Wissen Sie, wo der Bahnhof ist?", "Do you know where the station is?", "您知道火车站在哪里吗？"],
      ["Ich weiß nicht, ob er heute kommt.", "I don't know if he's coming today.", "我不知道他今天来不来。"]] },

  /* ============================ opinions and comparing ============================ */
  { g: "opinion", t: "Giving your opinion: finden", tz: "表达看法：finden",
    f: [["X", "Ich finde", "我觉得|I find"], ["O"], ["P", "", "形容词|adjective"]],
    n: "<b>finden</b> + Akkusativ + adjective = to think something is … To ask: <i>Wie findest du …?</i>",
    nz: "<b>finden</b> + 第四格 + 形容词 = 觉得某物怎么样。问别人：<i>Wie findest du …?</i>",
    ex: [["Ich finde den Film gut.", "I think the film is good.", "我觉得这部电影很好。"],
      ["Wie findest du die Wohnung?", "What do you think of the flat?", "你觉得这套公寓怎么样？"]] },

  { g: "opinion", t: "Comparing: bigger than", tz: "比较：比……更……",
    f: [["S"], ["V", "ist · sind"], ["P", "-er", "比较级|comparative"], ["X", "als", "比|than"], ["R", "", "比较对象|what you compare with"]],
    n: "Add <b>-er</b> (often with an umlaut: <i>alt → älter</i>) and use <b>als</b> for “than”. Irregular: <i>gut → besser</i>, <i>viel → mehr</i>, <i>gern → lieber</i>.",
    nz: "形容词加 <b>-er</b>（常常变元音：<i>alt → älter</i>），“比”用 <b>als</b>。不规则的有：<i>gut → besser</i>、<i>viel → mehr</i>、<i>gern → lieber</i>。",
    ex: [["Berlin ist größer als München.", "Berlin is bigger than Munich.", "柏林比慕尼黑大。"],
      ["Mein Bruder ist älter als ich.", "My brother is older than me.", "我哥哥比我大。"]] },

  { g: "opinion", t: "As … as: so … wie", tz: "和……一样：so … wie",
    f: [["S"], ["V", "ist · sind"], ["X", "so", "一样|as"], ["P", "", "形容词|adjective"], ["X", "wie", "和……|as"], ["R"]],
    n: "<b>so</b> + adjective + <b>wie</b> = as … as; <b>nicht so … wie</b> = not as … as.",
    nz: "<b>so</b> + 形容词 + <b>wie</b> = 和……一样；<b>nicht so … wie</b> = 不如……",
    ex: [["Er ist so alt wie ich.", "He's as old as me.", "他和我一样大。"],
      ["Deutsch ist nicht so schwer wie Chinesisch.", "German isn't as hard as Chinese.", "德语没有中文那么难。"]] },

  { g: "opinion", t: "Looking forward: sich freuen auf", tz: "期待：sich freuen auf",
    f: [["X", "Ich freue mich", "我很高兴|I'm glad"], ["X", "auf / über", "期待 / 为……|to / about"], ["O"]],
    n: "<b>sich freuen auf</b> + Akk = to look forward to (something coming); <b>sich freuen über</b> + Akk = to be happy about (something that happened).",
    nz: "<b>sich freuen auf</b> + 第四格 = 期待（将要发生的事）；<b>sich freuen über</b> + 第四格 = 为（已经发生的事）高兴。",
    ex: [["Ich freue mich auf den Urlaub.", "I'm looking forward to the holiday.", "我很期待假期。"],
      ["Sie freut sich über das Geschenk.", "She's happy about the present.", "她很喜欢这份礼物。"]] }
];

if (typeof ZH !== "undefined") {
  ZH.intros = ZH.intros || {};
  ZH.intros.satzmuster = "初学者日常交流必背的 54 个句型，分成 11 组。每个句型都有一个公式：彩色方块代表句子的各个成分（主语、动词、宾语、时间、地点……），德语词表示要填入的形式。下面有可以点读的例句，点任何一个单词都能看到它的意思。最上面是全部公式的速查表。";
}
