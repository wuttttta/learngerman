/* ⓪ Alphabet & sounds: the letters, a pinyin comparison for Chinese speakers, practice words and listening pairs.
   Every item has English and Chinese (中文) text. Words are [German, English, 中文]. Load after zh.js. */

"use strict";

// [letter, name as Germans say it, IPA, how it sounds in words (English), the same in Chinese, example words]
const ALPHABET = [
  ["A", "ah", "aː", "Long like <i>a</i> in “father”, short like a quick version of it (never like <i>a</i> in “cat”).", "长音像“啊”，短音是短促的“啊”。",
    [["der Apfel", "apple", "苹果"], ["der Abend", "evening", "晚上"], ["der Name", "name", "名字"]]],
  ["B", "beh", "beː", "Like English <i>b</i>. At the end of a word it turns into <i>p</i>: <i>gelb</i> = “gelp”.", "像拼音 b。在词尾读成 p：gelb 读作“gelp”。",
    [["das Brot", "bread", "面包"], ["das Buch", "book", "书"], ["gelb", "yellow", "黄色"]]],
  ["C", "tseh", "tseː", "Rare on its own: mostly in <i>ch</i>, <i>ck</i>, <i>sch</i> and borrowed words, where it is a <i>k</i> (or <i>ts</i>).", "单独出现很少，主要在 ch、ck、sch 和外来词里，读 k（有时读 ts）。",
    [["das Café", "café", "咖啡馆"], ["der Computer", "computer", "电脑"], ["circa", "about", "大约"]]],
  ["D", "deh", "deː", "Like English <i>d</i>. At the end of a word it turns into <i>t</i>: <i>Hund</i> = “hunt”.", "像拼音 d。在词尾读成 t：Hund 读作“hunt”。",
    [["danke", "thank you", "谢谢"], ["das Dorf", "village", "村庄"], ["der Hund", "dog", "狗"]]],
  ["E", "eh", "eː", "Long like <i>ay</i> in “day” (without the glide), short like <i>e</i> in “bed”. An unstressed <i>e</i> at the end is a soft “uh”: <i>Ente</i> = “EN-tuh”.", "长音像“诶”（不滑音），短音像英语 bed 的 e。词尾不重读的 e 读轻声“呃”：Ente 读作“EN-te”。",
    [["der Tee", "tea", "茶"], ["das Bett", "bed", "床"], ["die Ente", "duck", "鸭子"]]],
  ["F", "eff", "ɛf", "Like English <i>f</i>.", "像拼音 f。",
    [["der Fisch", "fish", "鱼"], ["fünf", "five", "五"], ["das Fenster", "window", "窗户"]]],
  ["G", "geh", "ɡeː", "Always hard, as in “go” (never as in “gem”). At the end it turns into <i>k</i>: <i>Tag</i> = “tahk”. The ending <i>-ig</i> sounds like <i>-ich</i>.", "永远像拼音 g（不像英语 gem）。在词尾读成 k：Tag 读作“tahk”。词尾 -ig 读作 -ich。",
    [["gut", "good", "好"], ["der Garten", "garden", "花园"], ["der Tag", "day", "天"]]],
  ["H", "hah", "haː", "At the start of a syllable like English <i>h</i>. After a vowel it is silent and just makes the vowel long: <i>Uhr</i>, <i>sehen</i>.", "在音节开头像拼音 h（但更轻）。在元音后面不发音，只表示元音是长音：Uhr、sehen。",
    [["die Hand", "hand", "手"], ["die Uhr", "clock", "钟表"], ["sehen", "to see", "看见"]]],
  ["I", "ee", "iː", "Long like <i>ee</i> in “see”, short like <i>i</i> in “bit”. <i>ie</i> is always a long “ee”.", "长音像拼音 i（衣），短音像英语 bit 的 i。ie 永远读长音 i。",
    [["der Igel", "hedgehog", "刺猬"], ["die Insel", "island", "岛"], ["die Liebe", "love", "爱"]]],
  ["J", "yott", "jɔt", "Like English <i>y</i> in “yes”, never like <i>j</i> in “jam”.", "像拼音 y（呀），不像英语 jam 的 j。",
    [["ja", "yes", "是"], ["das Jahr", "year", "年"], ["jung", "young", "年轻"]]],
  ["K", "kah", "kaː", "Like English <i>k</i>, with a puff of air.", "像拼音 k（送气）。",
    [["die Katze", "cat", "猫"], ["das Kind", "child", "孩子"], ["der Kaffee", "coffee", "咖啡"]]],
  ["L", "ell", "ɛl", "A clear <i>l</i>, as in “leaf” (also at the end of a word).", "清晰的 l，像拼音 l（在词尾也一样清楚）。",
    [["die Lampe", "lamp", "灯"], ["lernen", "to learn", "学习"], ["das Licht", "light", "光"]]],
  ["M", "emm", "ɛm", "Like English <i>m</i>.", "像拼音 m。",
    [["die Mutter", "mother", "母亲"], ["die Milch", "milk", "牛奶"], ["der Mond", "moon", "月亮"]]],
  ["N", "enn", "ɛn", "Like English <i>n</i>. <i>ng</i> is one sound, as in “singer” (never “finger”).", "像拼音 n。ng 是一个音，像拼音 -ng（不单独读出 g）。",
    [["die Nase", "nose", "鼻子"], ["neu", "new", "新"], ["die Nacht", "night", "夜晚"]]],
  ["O", "oh", "oː", "Long like <i>o</i> in “go” (without the glide), short like <i>o</i> in British “lot”.", "长音像“哦”（不滑音，双唇圆），短音更短更开。",
    [["rot", "red", "红色"], ["das Ohr", "ear", "耳朵"], ["die Sonne", "sun", "太阳"]]],
  ["P", "peh", "peː", "Like English <i>p</i>, with a puff of air.", "像拼音 p（送气）。",
    [["der Park", "park", "公园"], ["die Pizza", "pizza", "披萨"], ["das Papier", "paper", "纸"]]],
  ["Q", "koo", "kuː", "Always <i>qu</i>, said “kv”: <i>Quadrat</i> = “kva-DRAHT”.", "永远写作 qu，读作“kv”：Quadrat 读作“kva-DRAHT”。",
    [["die Qualität", "quality", "质量"], ["das Quadrat", "square", "正方形"], ["quer", "across", "横着"]]],
  ["R", "err", "ɛʁ", "At the start: made at the back of the throat, a soft gargle (like French <i>r</i>). After a vowel it softens to an “a”: <i>Bruder</i> = “BROO-da”.", "开头的 r 在喉咙后面发，像轻轻漱口（拼音里没有这个音，接近拼音 h 但带振动）。元音后的 r 弱化成“啊”：Bruder 读作“BROO-da”。",
    [["rot", "red", "红色"], ["das Radio", "radio", "收音机"], ["der Bruder", "brother", "兄弟"]]],
  ["S", "ess", "ɛs", "Before a vowel it buzzes like <i>z</i> in “zoo”: <i>sieben</i>. At the end it's a normal <i>s</i>. <i>sp</i>/<i>st</i> at the start of a word = “shp”/“sht”.", "在元音前读浊音，像英语 zoo 的 z：sieben。在词尾读清音 s。词首的 sp/st 读作“shp”/“sht”。",
    [["sieben", "seven", "七"], ["das Haus", "house", "房子"], ["die Straße", "street", "街道"]]],
  ["T", "teh", "teː", "Like English <i>t</i>, with a puff of air.", "像拼音 t（送气）。",
    [["der Tisch", "table", "桌子"], ["die Tür", "door", "门"], ["die Tomate", "tomato", "番茄"]]],
  ["U", "oo", "uː", "Long like <i>oo</i> in “food”, short like <i>u</i> in “put”.", "长音像拼音 u（乌），短音更短。",
    [["gut", "good", "好"], ["der Zug", "train", "火车"], ["die Mutter", "mother", "母亲"]]],
  ["V", "fow", "faʊ", "Usually an <i>f</i>: <i>Vater</i> = “FAH-ta”. In borrowed words a <i>v</i>: <i>Vase</i>.", "一般读 f：Vater 读作“FAH-ta”。外来词里读英语的 v：Vase。",
    [["der Vater", "father", "父亲"], ["der Vogel", "bird", "鸟"], ["die Vase", "vase", "花瓶"]]],
  ["W", "veh", "veː", "Like English <i>v</i>: <i>Wasser</i> = “VAS-ser”. Never like English <i>w</i>.", "像英语的 v（上齿碰下唇）：Wasser 读作“VAS-ser”。不像拼音 w。",
    [["das Wasser", "water", "水"], ["der Wein", "wine", "葡萄酒"], ["die Woche", "week", "星期"]]],
  ["X", "iks", "ɪks", "Like <i>ks</i>, as in English “box”.", "读作 ks，像英语 box。",
    [["das Taxi", "taxi", "出租车"], ["die Hexe", "witch", "女巫"], ["boxen", "to box", "拳击"]]],
  ["Y", "ÜP-see-lon", "ˈʏpsilɔn", "Mostly like <i>ü</i>: <i>Typ</i>. In English words as in English: <i>Handy</i>.", "大多读作 ü：Typ。英语外来词按英语读：Handy。",
    [["der Typ", "guy", "家伙"], ["die Physik", "physics", "物理"], ["das Handy", "mobile phone", "手机"]]],
  ["Z", "tsett", "tsɛt", "Always <i>ts</i>, as in “cats”: <i>Zeit</i> = “tsite”.", "永远读 ts，像拼音 c（猜）：Zeit 读作“tsait”。",
    [["die Zeit", "time", "时间"], ["zehn", "ten", "十"], ["die Pizza", "pizza", "披萨"]]],
  ["Ä", "eh (a-umlaut)", "ɛː", "Like <i>e</i> in “bed”; long, like “air” without the r.", "像英语 bed 的 e；长音像英语 air（不带 r）。",
    [["der Käse", "cheese", "奶酪"], ["der Bär", "bear", "熊"], ["spät", "late", "晚"]]],
  ["Ö", "ö (o-umlaut)", "øː", "Say “ay” as in “day”, then round your lips as for “oh”. No English sound like it.", "先发“诶”的音，再把嘴唇撅圆像发“哦”。英语和汉语里都没有这个音。",
    [["schön", "beautiful", "美丽"], ["hören", "to hear", "听"], ["Österreich", "Austria", "奥地利"]]],
  ["Ü", "ü (u-umlaut)", "yː", "Say “ee”, then round your lips as for “oo”. It's the <i>ü</i> of Chinese pinyin (绿 lǜ, 鱼 yú).", "就是拼音的 ü（绿 lǜ、鱼 yú）！先发 i，嘴唇撅圆。",
    [["über", "over", "在……上方"], ["grün", "green", "绿色"], ["die Tür", "door", "门"]]],
  ["ß", "ess-TSETT", "ɛsˈtsɛt", "A sharp <i>ss</i>, used after long vowels and <i>ei</i>/<i>au</i>: <i>Straße</i>, <i>heiß</i>. In capitals and in Switzerland it's written SS.", "清音 ss，用在长元音和 ei/au 后面：Straße、heiß。大写时和在瑞士写作 SS。",
    [["die Straße", "street", "街道"], ["groß", "big", "大"], ["heiß", "hot", "热"]]]
];

// German sounds a Chinese speaker already knows from pinyin: [German, pinyin, explanation (中文), German example, 中文 example]
const PINYIN = [
  ["z, tz", "c", "德语 z = 拼音 c（送气的 ts）", "Zeit", "菜 cài"],
  ["ü", "ü", "完全一样", "grün", "绿 lǜ"],
  ["ch（a, o, u, au 后）", "h", "像拼音 h，但更用力，喉咙有摩擦", "Buch", "喝 hē"],
  ["ch（i, e, ä, ö, ü 后和 -ig）", "x", "很接近拼音 x", "ich", "西 xī"],
  ["j", "y", "一样", "ja", "呀 ya"],
  ["ei, ai", "ai", "一样", "drei", "爱 ài"],
  ["au", "ao", "一样", "Haus", "好 hǎo"],
  ["ie", "i", "长音 i", "vier", "衣 yī"],
  ["eu, äu", "oi", "拼音没有，像“哦伊”连读", "heute", "—"],
  ["p, t, k", "p, t, k", "一样，都送气", "Tee", "他 tā"],
  ["b, d, g", "b, d, g", "一样，不送气（词尾变成 p, t, k）", "Buch", "爸 bà"],
  ["sch", "sh", "像拼音 sh，嘴唇再撅圆一点", "Schule", "书 shū"],
  ["w", "—", "拼音没有：上齿轻碰下唇（英语的 v），不是拼音 w", "Wasser", "—"],
  ["r（开头）", "—", "拼音没有：在喉咙后面发，像轻轻漱口", "rot", "—"],
  ["ö", "—", "拼音没有：发“诶”时把嘴唇撅圆", "schön", "—"]
];

// practice words by sound: { id, en, zh, words: [German, English, 中文] }
const ABC_PRACTICE = [
  { id: "len", en: "long vs short", zh: "长音和短音", words: [
    ["der Staat", "state", "国家"], ["die Stadt", "city", "城市"], ["das Beet", "flower bed", "花坛"], ["das Bett", "bed", "床"],
    ["die Miete", "rent", "房租"], ["die Mitte", "middle", "中间"], ["der Ofen", "oven", "烤箱"], ["offen", "open", "开着的"],
    ["der Schal", "scarf", "围巾"], ["der Schall", "sound", "声音"], ["die Höhle", "cave", "山洞"], ["die Hölle", "hell", "地狱"],
    ["fühlen", "to feel", "感觉"], ["füllen", "to fill", "填满"], ["das Mus", "purée", "果泥"], ["muss", "must", "必须"]] },
  { id: "uml", en: "ä ö ü", zh: "变元音", words: [
    ["das Mädchen", "girl", "女孩"], ["der Käse", "cheese", "奶酪"], ["spät", "late", "晚"], ["der Bär", "bear", "熊"],
    ["ähnlich", "similar", "相似"], ["schön", "beautiful", "美丽"], ["das Brötchen", "bread roll", "小面包"], ["der Löffel", "spoon", "勺子"],
    ["hören", "to hear", "听"], ["zwölf", "twelve", "十二"], ["müde", "tired", "累"], ["die Tür", "door", "门"],
    ["das Frühstück", "breakfast", "早餐"], ["grün", "green", "绿色"], ["fünf", "five", "五"], ["die Brücke", "bridge", "桥"],
    ["üben", "to practise", "练习"]] },
  { id: "eie", en: "ei · ie", zh: "", words: [
    ["drei", "three", "三"], ["die Zeit", "time", "时间"], ["der Wein", "wine", "葡萄酒"], ["klein", "small", "小"],
    ["schreiben", "to write", "写"], ["weiß", "white", "白色"], ["mein", "my", "我的"], ["vier", "four", "四"],
    ["der Brief", "letter", "信"], ["die Liebe", "love", "爱"], ["spielen", "to play", "玩"], ["wieder", "again", "再、又"],
    ["die Wiese", "meadow", "草地"], ["Wien", "Vienna", "维也纳"], ["sieben", "seven", "七"]] },
  { id: "aeu", en: "au · eu · äu", zh: "", words: [
    ["das Haus", "house", "房子"], ["die Frau", "woman", "女士"], ["auch", "also", "也"], ["kaufen", "to buy", "买"],
    ["blau", "blue", "蓝色"], ["der Baum", "tree", "树"], ["heute", "today", "今天"], ["neu", "new", "新"],
    ["der Freund", "friend", "朋友"], ["teuer", "expensive", "贵"], ["Deutsch", "German", "德语"], ["die Leute", "people", "人们"],
    ["der Läufer", "runner", "跑步者"], ["träumen", "to dream", "做梦"]] },
  { id: "ach", en: "ch (ach)", zh: "喉音 ch", words: [
    ["das Buch", "book", "书"], ["die Nacht", "night", "夜晚"], ["acht", "eight", "八"], ["der Kuchen", "cake", "蛋糕"],
    ["lachen", "to laugh", "笑"], ["der Bauch", "belly", "肚子"], ["kochen", "to cook", "做饭"], ["der Koch", "cook", "厨师"],
    ["noch", "still", "还"], ["die Woche", "week", "星期"], ["suchen", "to look for", "找"], ["das Dach", "roof", "屋顶"],
    ["die Sprache", "language", "语言"]] },
  { id: "ich", en: "ch (ich) · -ig", zh: "轻 ch", words: [
    ["ich", "I", "我"], ["nicht", "not", "不"], ["die Milch", "milk", "牛奶"], ["die Küche", "kitchen", "厨房"],
    ["sprechen", "to speak", "说"], ["leicht", "easy, light", "容易；轻"], ["das Licht", "light", "光"], ["die Kirche", "church", "教堂"],
    ["durch", "through", "穿过"], ["manchmal", "sometimes", "有时"], ["der König", "king", "国王"], ["richtig", "right, correct", "正确"],
    ["wichtig", "important", "重要"], ["billig", "cheap", "便宜"], ["zwanzig", "twenty", "二十"], ["ruhig", "quiet", "安静"]] },
  { id: "sch", en: "sch · tsch", zh: "", words: [
    ["die Schule", "school", "学校"], ["der Tisch", "table", "桌子"], ["schnell", "fast", "快"], ["der Schuh", "shoe", "鞋"],
    ["schwer", "heavy, difficult", "重；难"], ["die Tasche", "bag", "包"], ["waschen", "to wash", "洗"], ["das Schwein", "pig", "猪"],
    ["der Fisch", "fish", "鱼"], ["die Flasche", "bottle", "瓶子"], ["der Mensch", "person", "人"], ["tschüss", "bye", "再见"]] },
  { id: "spst", en: "sp · st", zh: "", words: [
    ["das Spiel", "game", "游戏"], ["spazieren", "to go for a walk", "散步"], ["der Spiegel", "mirror", "镜子"], ["springen", "to jump", "跳"],
    ["der Sport", "sport", "运动"], ["der Stuhl", "chair", "椅子"], ["die Straße", "street", "街道"], ["stehen", "to stand", "站"],
    ["der Stern", "star", "星星"], ["verstehen", "to understand", "理解"], ["der Bleistift", "pencil", "铅笔"],
    ["das Fenster", "window (st = s + t here)", "窗户（这里 st 读 s + t）"], ["die Wurst", "sausage (s + t)", "香肠（读 s + t）"],
    ["die Knospe", "bud (s + p)", "花苞（读 s + p）"]] },
  { id: "s", en: "s · ss · ß", zh: "", words: [
    ["die Sonne", "sun", "太阳"], ["sagen", "to say", "说"], ["die Suppe", "soup", "汤"], ["die Hose", "trousers", "裤子"],
    ["lesen", "to read", "读"], ["das Glas", "glass", "玻璃杯"], ["essen", "to eat", "吃"], ["das Wasser", "water", "水"],
    ["der Fluss", "river", "河"], ["groß", "big", "大"], ["heiß", "hot", "热"], ["der Fuß", "foot", "脚"], ["süß", "sweet", "甜"]] },
  { id: "z", en: "z · tz · -tion", zh: "", words: [
    ["zehn", "ten", "十"], ["zwei", "two", "二"], ["der Zug", "train", "火车"], ["das Zimmer", "room", "房间"],
    ["der Zucker", "sugar", "糖"], ["die Katze", "cat", "猫"], ["jetzt", "now", "现在"], ["der Platz", "seat, square", "座位；广场"],
    ["die Pizza", "pizza", "披萨"], ["das Herz", "heart", "心"], ["nachts", "at night", "夜里"], ["die Station", "station", "车站"],
    ["die Information", "information", "信息"]] },
  { id: "wvf", en: "w · v · pf · ph", zh: "", words: [
    ["die Welt", "world", "世界"], ["wohnen", "to live (somewhere)", "住"], ["warum", "why", "为什么"], ["der Wein", "wine", "葡萄酒"],
    ["der Vater", "father", "父亲"], ["viel", "a lot", "多"], ["der Vogel", "bird", "鸟"], ["die Vase", "vase", "花瓶"],
    ["das Video", "video", "视频"], ["der Apfel", "apple", "苹果"], ["der Kopf", "head", "头"], ["das Pferd", "horse", "马"],
    ["die Physik", "physics", "物理"], ["das Foto", "photo", "照片"]] },
  { id: "jqx", en: "j · y · qu · x", zh: "", words: [
    ["das Jahr", "year", "年"], ["jung", "young", "年轻"], ["der Januar", "January", "一月"], ["die Jacke", "jacket", "夹克"],
    ["der Typ", "guy", "家伙"], ["das Handy", "mobile phone", "手机"], ["bequem", "comfortable", "舒服"], ["die Qualität", "quality", "质量"],
    ["das Taxi", "taxi", "出租车"], ["die Hexe", "witch", "女巫"], ["sechs", "six", "六"], ["wachsen", "to grow", "生长"],
    ["links", "left", "左边"]] },
  { id: "r", en: "r · -er", zh: "", words: [
    ["rot", "red", "红色"], ["der Regen", "rain", "雨"], ["das Brot", "bread", "面包"], ["die Reise", "trip", "旅行"],
    ["fahren", "to drive, to go", "开车；乘车"], ["warm", "warm", "温暖"], ["der Bruder", "brother", "兄弟"], ["das Wetter", "weather", "天气"],
    ["der Lehrer", "teacher", "老师"], ["immer", "always", "总是"], ["die Uhr", "clock", "钟表"], ["hier", "here", "这里"],
    ["das Ohr", "ear", "耳朵"], ["der Winter", "winter", "冬天"]] },
  { id: "h", en: "h (spoken or silent)", zh: "h 读或不读", words: [
    ["hallo", "hello", "你好"], ["die Hand", "hand", "手"], ["helfen", "to help", "帮助"], ["woher", "where from", "从哪里"],
    ["sehen", "to see", "看见"], ["gehen", "to go", "去"], ["die Zahl", "number", "数字"], ["der Sohn", "son", "儿子"],
    ["das Huhn", "chicken", "鸡"], ["das Theater", "theatre", "剧院"], ["das Thema", "topic", "主题"], ["der Rhein", "the Rhine", "莱茵河"]] },
  { id: "end", en: "b d g at the end", zh: "词尾清化", words: [
    ["gelb", "yellow", "黄色"], ["das Lob", "praise", "表扬"], ["der Urlaub", "holiday", "假期"], ["lebt", "lives", "生活（第三人称）"],
    ["der Hund", "dog", "狗"], ["das Kind", "child", "孩子"], ["das Geld", "money", "钱"], ["und", "and", "和"],
    ["der Tag", "day", "天"], ["der Berg", "mountain", "山"], ["der Weg", "way", "路"], ["sagt", "says", "说（第三人称）"],
    ["aktiv", "active", "积极"]] },
  { id: "ng", en: "ng · nk", zh: "", words: [
    ["singen", "to sing", "唱歌"], ["lang", "long", "长"], ["die Zeitung", "newspaper", "报纸"], ["der Hunger", "hunger", "饥饿"],
    ["der Finger", "finger", "手指"], ["der Ring", "ring", "戒指"], ["danke", "thank you", "谢谢"], ["trinken", "to drink", "喝"],
    ["die Bank", "bank, bench", "银行；长凳"], ["krank", "ill", "生病"], ["der Schrank", "cupboard", "柜子"], ["denken", "to think", "想"]] },
  { id: "e", en: "weak e · -en", zh: "轻读的 e", words: [
    ["bitte", "please", "请"], ["die Tante", "aunt", "阿姨"], ["die Blume", "flower", "花"], ["die Lampe", "lamp", "灯"],
    ["der Name", "name", "名字"], ["machen", "to do, to make", "做"], ["lernen", "to learn", "学习"], ["haben", "to have", "有"],
    ["besuchen", "to visit", "拜访"], ["beginnen", "to begin", "开始"], ["das Gesicht", "face", "脸"], ["genug", "enough", "足够"]] },
  { id: "acc", en: "stress at the end", zh: "外来词重音在后", words: [
    ["der Student", "student", "大学生"], ["die Universität", "university", "大学"], ["studieren", "to study", "上大学"], ["telefonieren", "to phone", "打电话"],
    ["das Restaurant", "restaurant", "餐厅"], ["das Hotel", "hotel", "酒店"], ["die Musik", "music", "音乐"], ["das Büro", "office", "办公室"],
    ["die Polizei", "police", "警察"], ["die Bäckerei", "bakery", "面包店"], ["das Café", "café", "咖啡馆"], ["die Familie", "family", "家庭"]] },
  { id: "num", en: "numbers", zh: "数字", words: [
    ["eins", "one", "一"], ["zwei", "two", "二"], ["drei", "three", "三"], ["vier", "four", "四"], ["fünf", "five", "五"],
    ["sechs", "six", "六"], ["sieben", "seven", "七"], ["acht", "eight", "八"], ["neun", "nine", "九"], ["zehn", "ten", "十"],
    ["elf", "eleven", "十一"], ["zwölf", "twelve", "十二"], ["zwanzig", "twenty", "二十"], ["dreißig", "thirty", "三十"],
    ["hundert", "a hundred", "一百"], ["tausend", "a thousand", "一千"]] },
  { id: "cal", en: "days & months", zh: "星期和月份", words: [
    ["Montag", "Monday", "星期一"], ["Dienstag", "Tuesday", "星期二"], ["Mittwoch", "Wednesday", "星期三"], ["Donnerstag", "Thursday", "星期四"],
    ["Freitag", "Friday", "星期五"], ["Samstag", "Saturday", "星期六"], ["Sonntag", "Sunday", "星期日"],
    ["Januar", "January", "一月"], ["Februar", "February", "二月"], ["März", "March", "三月"], ["April", "April", "四月"],
    ["Mai", "May", "五月"], ["Juni", "June", "六月"], ["Juli", "July", "七月"], ["August", "August", "八月"],
    ["September", "September", "九月"], ["Oktober", "October", "十月"], ["November", "November", "十一月"], ["Dezember", "December", "十二月"]] },
  { id: "long", en: "long words", zh: "长单词", words: [
    ["das Krankenhaus", "hospital", "医院"], ["das Flugzeug", "aeroplane", "飞机"], ["der Kühlschrank", "fridge", "冰箱"],
    ["der Geburtstag", "birthday", "生日"], ["das Wörterbuch", "dictionary", "词典"], ["die Haltestelle", "stop (bus, tram)", "车站"],
    ["die Waschmaschine", "washing machine", "洗衣机"], ["der Staubsauger", "vacuum cleaner", "吸尘器"], ["der Schmetterling", "butterfly", "蝴蝶"],
    ["das Eichhörnchen", "squirrel", "松鼠"], ["die Sehenswürdigkeit", "sight, attraction", "名胜"], ["der Zungenbrecher", "tongue twister", "绕口令"]] },
  { id: "twist", en: "tongue twisters", zh: "绕口令", words: [
    ["Fischers Fritz fischt frische Fische.", "Fisher's Fritz fishes fresh fish.", "渔夫家的弗里茨捕新鲜的鱼。"],
    ["Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.", "Red cabbage stays red cabbage and a wedding dress stays a wedding dress.", "紫甘蓝还是紫甘蓝，婚纱还是婚纱。"],
    ["Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.", "Between two plum branches two swallows are twittering.", "两根李子树枝之间，两只燕子在叽叽喳喳。"],
    ["Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.", "The Cottbus mail-coach driver cleans the Cottbus mail coach.", "科特布斯的邮车夫擦洗科特布斯的邮车。"],
    ["Hinter Hermanns Hannes Haus hängen hundert Hemden raus.", "Behind Hermann's Hannes's house a hundred shirts hang out.", "赫尔曼家汉内斯的房子后面挂着一百件衬衫。"],
    ["Wenn Fliegen hinter Fliegen fliegen, fliegen Fliegen Fliegen nach.", "When flies fly behind flies, flies fly after flies.", "苍蝇在苍蝇后面飞，就是苍蝇追着苍蝇飞。"],
    ["Esel essen Nesseln nicht, Nesseln essen Esel nicht.", "Donkeys don't eat nettles, nettles don't eat donkeys.", "驴不吃荨麻，荨麻也不吃驴。"],
    ["Klitzekleine Kinder können keinen Kirschkern knacken.", "Teeny-tiny children can't crack a cherry stone.", "小小的孩子咬不开樱桃核。"]] }
];

// listening pairs: two words that differ in one sound. Each word is [German, English, 中文]
const ABC_PAIRS = [
  [["schon", "already", "已经"], ["schön", "beautiful", "美丽"]],
  [["Bett", "bed", "床"], ["Beet", "flower bed", "花坛"]],
  [["Stadt", "city", "城市"], ["Staat", "state", "国家"]],
  [["Kirche", "church", "教堂"], ["Kirsche", "cherry", "樱桃"]],
  [["Mutter", "mother", "母亲"], ["Mütter", "mothers", "母亲们"]],
  [["Bruder", "brother", "兄弟"], ["Brüder", "brothers", "兄弟们"]],
  [["vier", "four", "四"], ["für", "for", "为了"]],
  [["Tier", "animal", "动物"], ["Tür", "door", "门"]],
  [["Buch", "book", "书"], ["Bauch", "belly", "肚子"]],
  [["lesen", "to read", "读"], ["lösen", "to solve", "解决"]],
  [["Ofen", "oven", "烤箱"], ["offen", "open", "开着的"]],
  [["Hüte", "hats", "帽子（复数）"], ["Hütte", "hut", "小屋"]],
  [["Liter", "litre", "升"], ["Leiter", "ladder", "梯子"]],
  [["Biene", "bee", "蜜蜂"], ["Bühne", "stage", "舞台"]],
  [["Kuchen", "cake", "蛋糕"], ["Küchen", "kitchens", "厨房（复数）"]],
  [["Hölle", "hell", "地狱"], ["Hülle", "cover", "外壳"]],
  [["Wein", "wine", "葡萄酒"], ["Wien", "Vienna", "维也纳"]],
  [["Nacht", "night", "夜晚"], ["nackt", "naked", "裸体的"]],
  [["Zahl", "number", "数字"], ["Saal", "hall", "大厅"]],
  [["Zeit", "time", "时间"], ["seit", "since", "自从"]],
  [["wir", "we", "我们"], ["vier", "four", "四"]],
  [["Lücke", "gap", "空隙"], ["Locke", "curl", "卷发"]],
  [["reisen", "to travel", "旅行"], ["reißen", "to tear", "撕"]],
  [["Ecke", "corner", "角落"], ["Echse", "lizard", "蜥蜴"]],
  [["Kasse", "till", "收银台"], ["Gasse", "alley", "小巷"]],
  [["Tank", "tank", "油箱"], ["Dank", "thanks", "感谢"]],
  [["Miete", "rent", "房租"], ["Mitte", "middle", "中间"]],
  [["Hund", "dog", "狗"], ["Hand", "hand", "手"]]
];

if (typeof ZH !== "undefined") {
  ZH.intros = ZH.intros || {};
  ZH.intros.alphabet = "从这里开始：德语的 30 个字母，每个都可以点击听读音，并附有发音说明和例词。下面有德语和汉语拼音的发音对照、可以把任何单词拼读出来的工具，以及两种练习：先自己大声读单词，再点击核对；或者听一个词，选出你听到的是哪一个。";
}

/* ---------- pronunciation rules: how each letter sounds inside words ---------- */

// rules for every word: [English (html), 中文 (html), examples to tap]
const PRON_GENERAL = [
  ["<b>Every letter is spoken.</b> The only silent letters are an <i>h</i> after a vowel (it makes the vowel long) and the <i>e</i> in <i>ie</i>.",
   "<b>每个字母都要读出来。</b>不发音的只有元音后面的 h（表示长音）和 ie 里的 e。", "Name, Uhr, Liebe"],
  ["<b>Long or short vowel?</b> Long when the vowel is doubled (<i>Tee</i>), followed by <i>h</i> (<i>Uhr</i>) or by a single consonant (<i>Tag</i>). Short before two or more consonants (<i>Hand</i>, <i>Mutter</i>), including <i>ck</i>, <i>tz</i>, <i>ss</i>. A few exceptions: <i>Buch</i>, <i>Obst</i>.",
   "<b>长音还是短音？</b>元音重复写（Tee）、后面跟 h（Uhr）或只跟一个辅音（Tag）时读长音；后面跟两个以上辅音（Hand、Mutter，包括 ck、tz、ss）时读短音。少数例外：Buch、Obst。", "Tag, Tee, Uhr, Hand, Mutter"],
  ["<b>Stress the first syllable</b> (<i>SPRE-chen</i>). The prefixes be-, ge-, er-, ver-, zer-, ent-, emp- are never stressed (<i>ver-STE-hen</i>); separable prefixes are (<i>AN-ru-fen</i>). Borrowed words often stress the end (<i>Stu-DENT</i>, <i>stu-DIE-ren</i>).",
   "<b>重音一般在第一个音节</b>（SPRE-chen）。前缀 be-、ge-、er-、ver-、zer-、ent-、emp- 永远不重读（ver-STE-hen）；可分前缀要重读（AN-ru-fen）。外来词常常重读最后一个音节（Stu-DENT、stu-DIE-ren）。", "sprechen, verstehen, anrufen, Student"],
  ["<b>End of a word: b, d, g, v lose their voice.</b> b → p, d → t, g → k, v → f, and s is always a sharp s there: <i>gelb</i>, <i>Hund</i>, <i>Tag</i>, <i>aktiv</i>, <i>Haus</i>. The same before an ending like -t: <i>lebt</i>, <i>sagt</i>.",
   "<b>词尾清化：b、d、g、v 在词尾变成清音。</b>b → p、d → t、g → k、v → f，s 在词尾也读清音：gelb、Hund、Tag、aktiv、Haus。在 -t 等词尾前也一样：lebt、sagt。", "gelb, Hund, Tag, lebt, sagt"],
  ["<b>Weak endings.</b> An unstressed <i>e</i> is a short “uh” (<i>bitte</i>); <i>-en</i> is often just “n” (<i>gehen</i> ≈ “geh-n”). <i>-er</i> and an <i>r</i> after a long vowel turn into a soft “a” (<i>Vater</i> ≈ “FAH-ta”, <i>Uhr</i> ≈ “oo-a”).",
   "<b>弱读的词尾。</b>不重读的 e 读轻声“呃”（bitte）；-en 常常只读“n”（gehen ≈“geh-n”）。-er 和长元音后的 r 弱化成“啊”（Vater ≈“FAH-ta”，Uhr ≈“oo-a”）。", "bitte, gehen, Vater, Uhr"],
  ["<b>No linking.</b> A word that starts with a vowel begins with a tiny catch in the throat; it never runs into the word before it: <i>ein | Apfel</i>, <i>am | Abend</i>. The same inside words: <i>be|enden</i>.",
   "<b>不连读。</b>以元音开头的词前面有一个轻微的喉塞音，不和前一个词连在一起：ein | Apfel、am | Abend。词中间也一样：be|enden。", "ein Apfel, am Abend, beenden"],
  ["<b>Double letters are said once.</b> They only tell you the vowel before them is short: <i>Mutter</i> = “MU-ta”, not “mut-ter”.",
   "<b>双写的辅音只读一次。</b>它只表示前面的元音是短音：Mutter 读“MU-ta”，不读“mut-ter”。", "Mutter, Wasser, kommen"],
  ["<b>One sound, several spellings.</b> “ks” = x, chs, ks, cks (<i>Taxi</i>, <i>sechs</i>, <i>links</i>). “ts” = z, tz, -tion (<i>Zeit</i>, <i>Katze</i>, <i>Station</i>). “f” = f, v, ph (<i>fünf</i>, <i>Vater</i>, <i>Physik</i>). “sh” = sch, and s in sp/st (<i>Schule</i>, <i>Stadt</i>).",
   "<b>同一个音，不同写法。</b>“ks” = x、chs、ks、cks（Taxi、sechs、links）。“ts” = z、tz、-tion（Zeit、Katze、Station）。“f” = f、v、ph（fünf、Vater、Physik）。“sh” = sch，以及 sp/st 里的 s（Schule、Stadt）。", "Taxi, sechs, Zeit, Katze, Vater, Physik"]
];

// letter by letter: { L, vowel, r: [[where (en), where (中文), sound (en), sound (中文), examples to tap]] }
const PRON_RULES = [
  { L: "A", vowel: true, r: [
    ["a, aa, ah (long)", "a、aa、ah（长音）", "like <i>a</i> in “father”", "长音“啊”", "Tag, Name, Haar, Bahn"],
    ["a before two consonants (short)", "两个辅音前（短音）", "a quick, open “a”", "短促的“啊”", "Hand, Stadt, Mann, Katze"],
    ["ai", "ai", "like “eye” (same as ei)", "同 ei，读“爱”（拼音 ai）", "Mai, Kaiser"],
    ["au", "au", "like <i>ow</i> in “how”", "读“奥”（拼音 ao）", "Haus, Frau, auch"]] },
  { L: "E", vowel: true, r: [
    ["e, ee, eh (long)", "e、ee、eh（长音）", "like <i>ay</i> in “day”, without the glide", "长音“诶”，不滑向 i", "Tee, Weg, sehr, leben"],
    ["e before two consonants (short)", "两个辅音前（短音）", "like <i>e</i> in “bed”", "像英语 bed 的 e", "Bett, Ende, essen, Welt"],
    ["unstressed e (endings, be-, ge-)", "不重读的 e（词尾、be-、ge-）", "a short, soft “uh”", "轻声“呃”", "bitte, Name, gehen, Gesicht"],
    ["-er at the end", "词尾 -er", "a soft “a”", "弱化成“啊”", "Vater, aber, Lehrer"],
    ["ei, ey", "ei、ey", "like “eye”", "读“爱”（拼音 ai）", "drei, mein, Zeit"],
    ["eu", "eu", "like <i>oy</i> in “boy”", "读“奥伊”", "heute, neu, Euro"],
    ["ie", "ie", "a long “ee” (the e is silent)", "长音 i（衣），e 不发音", "Liebe, vier, sie"],
    ["-ie at the end of some borrowed words", "部分外来词词尾 -ie", "i and e said separately: “i-uh”", "i 和 e 分开读：“i-e”", "Familie, Ferien"]] },
  { L: "I", vowel: true, r: [
    ["i, ih, ie (long)", "i、ih、ie（长音）", "like <i>ee</i> in “see”", "长音 i（衣）", "Kino, mir, ihn, Liebe"],
    ["i before two consonants (short)", "两个辅音前（短音）", "like <i>i</i> in “bit”", "像英语 bit 的 i", "Kind, bitte, Fisch, ist"]] },
  { L: "O", vowel: true, r: [
    ["o, oo, oh (long)", "o、oo、oh（长音）", "like <i>o</i> in “go”, lips round, no glide", "长音“哦”，双唇圆，不滑音", "rot, Boot, Sohn, Brot"],
    ["o before two consonants (short)", "两个辅音前（短音）", "like <i>o</i> in British “lot”", "短促的“哦”，嘴张大一点", "Sonne, kommen, oft, Gott"]] },
  { L: "U", vowel: true, r: [
    ["u, uh (long)", "u、uh（长音）", "like <i>oo</i> in “food”", "长音 u（乌）", "gut, Uhr, Schuh, Buch"],
    ["u before two consonants (short)", "两个辅音前（短音）", "like <i>u</i> in “put”", "短促的 u", "Mutter, Hund, und, Butter"]] },
  { L: "Ä", vowel: true, r: [
    ["ä, äh (long)", "ä、äh（长音）", "like “air” without the r", "像英语 air（不带 r）", "Käse, spät, Mädchen, ähnlich"],
    ["ä before two consonants (short)", "两个辅音前（短音）", "same as a short e (“bed”)", "同短音 e", "Männer, Hände, Äpfel"],
    ["äu", "äu", "same as eu: <i>oy</i> in “boy”", "同 eu，读“奥伊”", "Häuser, Bäume, läuft"]] },
  { L: "Ö", vowel: true, r: [
    ["ö, öh (long)", "ö、öh（长音）", "say “ay”, then round your lips", "发“诶”时把嘴唇撅圆", "schön, hören, Öl, Söhne"],
    ["ö before two consonants (short)", "两个辅音前（短音）", "the same, shorter and more open", "短音，嘴更开", "können, Wörter, zwölf"]] },
  { L: "Ü", vowel: true, r: [
    ["ü, üh (long)", "ü、üh（长音）", "say “ee”, then round your lips", "就是拼音 ü（绿）", "über, grün, Tür, früh"],
    ["ü before two consonants (short)", "两个辅音前（短音）", "the same, shorter", "短音 ü", "fünf, Glück, müssen"]] },
  { L: "Y", vowel: true, r: [
    ["in Greek words", "希腊语来源的词", "like ü", "读 ü", "Typ, Physik, Gymnasium"],
    ["at the start, before a vowel", "词首、元音前", "like <i>y</i> in “yes”", "读拼音 y", "Yoga, Yacht"],
    ["in English words", "英语外来词", "as in English", "按英语读", "Handy, Party, Hobby"],
    ["ay, ey in names", "人名地名里的 ay、ey", "like “eye”", "读“爱”", "Bayern, Meyer"]] },
  { L: "B", r: [
    ["b", "b", "like English b", "像拼音 b", "Ball, aber, Bruder"],
    ["at the end, or before a consonant", "词尾或辅音前", "p", "读 p", "gelb, Urlaub, lebt, hübsch"]] },
  { L: "C", r: [
    ["c before e, i, y, ä", "c 在 e、i、y、ä 前", "ts", "读 ts（拼音 c）", "Celsius, circa"],
    ["c elsewhere (borrowed words)", "其他位置（外来词）", "k", "读 k", "Café, Computer, Clown"],
    ["ck", "ck", "k; the vowel before it is short", "读 k，前面是短元音", "Zucker, Ecke, dick"],
    ["ch after a, o, u, au", "ch 在 a、o、u、au 后", "a rough sound in the throat (Scottish “loch”)", "喉音，像拼音 h（喝），更用力", "Buch, acht, auch, Nacht"],
    ["ch everywhere else (after i, e, ä, ö, ü, ei, eu, l, n, r, and in -chen)", "ch 在其他位置（i、e、ä、ö、ü、ei、eu、l、n、r 后，以及 -chen）", "a soft hiss, like <i>h</i> in “huge”", "像拼音 x（西）", "ich, Milch, Küche, leicht, durch, Mädchen"],
    ["chs", "chs", "ks", "读 ks", "sechs, wachsen, Fuchs"],
    ["ch at the start of a word", "词首的 ch", "depends on the origin: sh, k, or the soft ch", "看来源：sh、k 或 ich 里的 ch", "Chef, Chor, China"]] },
  { L: "D", r: [
    ["d", "d", "like English d", "像拼音 d", "du, Ende, oder"],
    ["at the end, or before a consonant", "词尾或辅音前", "t", "读 t", "Hund, Kind, und, Geld"],
    ["dt", "dt", "t", "读 t", "Stadt, verwandt"]] },
  { L: "F", r: [
    ["f, ff", "f、ff", "f", "读 f", "fünf, Kaffee, offen"],
    ["pf", "pf", "p and f together", "p 和 f 连读", "Apfel, Kopf, Pferd"],
    ["ph (Greek words)", "ph（希腊语来源的词）", "f", "读 f", "Physik, Alphabet, Philosophie"]] },
  { L: "G", r: [
    ["g", "g", "always hard, as in “go”", "永远像拼音 g，不读英语 gem 的 g", "gut, Auge, Garten, sagen"],
    ["at the end, or before a consonant", "词尾或辅音前", "k", "读 k", "Tag, Weg, Berg, sagt"],
    ["-ig at the end", "词尾 -ig", "like -ich (back to g before a vowel: Könige)", "读 -ich（后面加元音又读 g：Könige）", "König, richtig, zwanzig, ruhig"],
    ["ng", "ng", "one sound, as in “singer” (no g)", "像拼音 -ng，不单独读 g", "singen, lang, Zeitung, Hunger"],
    ["in French words", "法语外来词", "like <i>s</i> in “vision”", "像英语 vision 的 s", "Garage, Etage, Genie"]] },
  { L: "H", r: [
    ["h at the start of a syllable", "音节开头的 h", "h, lighter than in English", "读 h，比拼音 h 轻，没有摩擦", "Haus, Hand, woher"],
    ["h after a vowel", "元音后的 h", "silent: the vowel is long", "不发音，表示前面是长音", "Uhr, Sohn, sehen, fahren"],
    ["th, rh", "th、rh", "t, r (the h is silent)", "读 t、r（h 不发音）", "Theater, Thema, Rhein"]] },
  { L: "J", r: [
    ["j", "j", "like <i>y</i> in “yes”", "像拼音 y", "ja, Jahr, jung, Januar"],
    ["in borrowed words", "外来词", "as in the source language", "按原语言读", "Job, Jeans, Journalist"]] },
  { L: "K", r: [
    ["k", "k", "k with a puff of air", "送气，像拼音 k", "Kind, Kaffee, Kopf"],
    ["kn", "kn", "both letters spoken (not like English “knee”)", "k 和 n 都要读（不像英语 knee）", "Knie, Knopf, Knochen"]] },
  { L: "L", r: [
    ["l", "l", "always a clear l, also at the end", "永远是清晰的 l，词尾也一样", "Licht, alt, Ball, viel"]] },
  { L: "M", r: [
    ["m", "m", "m", "像拼音 m", "Mann, Name, kommen"]] },
  { L: "N", r: [
    ["n", "n", "n", "像拼音 n", "neu, Hand, nein"],
    ["ng", "ng", "one sound, as in “singer”", "像拼音 -ng", "singen, jung, Zeitung"],
    ["nk", "nk", "“ng” + k", "读 ng + k", "danke, trinken, Bank"]] },
  { L: "P", r: [
    ["p", "p", "p with a puff of air", "送气，像拼音 p", "Post, Papier, Suppe"],
    ["pf", "pf", "p and f together", "p 和 f 连读", "Apfel, Pferd"],
    ["ps at the start", "词首的 ps", "both letters spoken", "两个字母都读", "Psychologie, Psalm"]] },
  { L: "Q", r: [
    ["qu", "qu", "kv (not kw)", "读 kv（不是英语的 kw）", "Qualität, bequem, Quatsch, Quelle"]] },
  { L: "R", r: [
    ["r at the start of a syllable or after a consonant", "音节开头或辅音后的 r", "in the throat, like a soft gargle (a rolled r is fine too)", "喉咙后面发，像轻轻漱口（舌尖颤音也可以）", "rot, Reise, Brot, fahren"],
    ["r after a long vowel, at the end", "长元音后、词尾的 r", "a soft “a”", "弱化成“啊”，不卷舌", "Uhr, mir, vier, Tür"],
    ["-er at the end", "词尾 -er", "a soft “a”", "弱化成“啊”", "Vater, Lehrer, besser"]] },
  { L: "S", r: [
    ["s before a vowel", "元音前的 s", "z as in “zoo”", "浊音，像英语 zoo 的 z", "Sonne, sieben, lesen, Hose"],
    ["s at the end, or before a consonant", "词尾或辅音前", "s", "清音 s", "Haus, Glas, ist, Fenster"],
    ["sp, st at the start of a word or word part", "词首或词干开头的 sp、st", "shp, sht", "读 shp、sht", "sprechen, Stadt, verstehen, Bleistift"],
    ["sch", "sch", "sh, with rounded lips", "像拼音 sh，嘴唇撅圆", "Schule, Fisch, schön"],
    ["tsch", "tsch", "like <i>ch</i> in “church”", "像英语 church 的 ch", "Deutsch, tschüss"],
    ["ss", "ss", "sharp s; the vowel before is short", "清音 s，前面是短元音", "essen, Wasser, muss"]] },
  { L: "T", r: [
    ["t", "t", "t with a puff of air", "送气，像拼音 t", "Tag, Tisch, Tante"],
    ["th", "th", "t", "读 t", "Theater, Thema"],
    ["tz", "tz", "ts; the vowel before is short", "读 ts（拼音 c），前面是短元音", "Katze, jetzt, Platz"],
    ["-tion", "-tion", "“tsyohn”", "读“tsiōn”", "Station, Information, Nation"]] },
  { L: "V", r: [
    ["v in German words", "德语本族词", "f", "读 f", "Vater, viel, vier, von, Vogel"],
    ["v in borrowed words", "外来词", "v", "读英语的 v", "Vase, Video, Klavier, November"],
    ["v at the end", "词尾的 v", "f", "读 f", "aktiv, Motiv, positiv"]] },
  { L: "W", r: [
    ["w", "w", "like English v", "读英语的 v（上齿碰下唇），不是拼音 w", "Wasser, wie, Wein, Schwester"]] },
  { L: "X", r: [
    ["x", "x", "ks", "读 ks", "Taxi, Text, Hexe"],
    ["chs, ks, cks", "chs、ks、cks", "the same ks", "同样读 ks", "sechs, links, Klecks"]] },
  { L: "Z", r: [
    ["z", "z", "always ts, as in “cats”", "永远读 ts（拼音 c）", "Zeit, zehn, Pizza, Herz"],
    ["tz", "tz", "the same ts, after a short vowel", "同样读 ts，前面是短元音", "Katze, Platz"]] },
  { L: "ß", r: [
    ["ß", "ß", "a sharp s, after a long vowel or ei, au, eu", "清音 s，前面是长元音或 ei、au、eu", "Straße, Fuß, heißen, außen"],
    ["ss or ß?", "ss 还是 ß？", "the spelling shows the vowel: ss short, ß long", "写法告诉你元音长短：ss 前短，ß 前长", "Fluss, Fuß, Masse, Maße"]] }
];

// meanings of the example words in PRON_RULES, PRON_GENERAL and the letter-combination table that are not
// already in ALPHABET or ABC_PRACTICE: word as shown → [German with article for nouns, English, 中文]
const PRON_MEAN = {
  "Haar": ["das Haar", "hair", "头发"], "Bahn": ["die Bahn", "railway, train", "铁路、火车"], "Mann": ["der Mann", "man", "男人"],
  "Kaiser": ["der Kaiser", "emperor", "皇帝"], "sehr": ["sehr", "very", "很"], "leben": ["leben", "to live", "生活"],
  "Ende": ["das Ende", "end", "结尾"], "aber": ["aber", "but", "但是"], "Euro": ["der Euro", "euro", "欧元"],
  "sie": ["sie", "she; they", "她；他们"], "Ferien": ["Ferien", "holidays (plural)", "假期（复数）"], "Kino": ["das Kino", "cinema", "电影院"],
  "mir": ["mir", "(to) me", "（给）我"], "ihn": ["ihn", "him", "他（第四格）"], "ist": ["ist", "is", "是"],
  "Boot": ["das Boot", "boat", "小船"], "kommen": ["kommen", "to come", "来"], "oft": ["oft", "often", "经常"],
  "Gott": ["der Gott", "god", "神、上帝"], "Butter": ["die Butter", "butter", "黄油"],
  "Männer": ["Männer", "men (plural of Mann)", "男人（复数）"], "Hände": ["Hände", "hands (plural of Hand)", "手（复数）"],
  "Äpfel": ["Äpfel", "apples (plural of Apfel)", "苹果（复数）"], "Häuser": ["Häuser", "houses (plural of Haus)", "房子（复数）"],
  "Bäume": ["Bäume", "trees (plural of Baum)", "树（复数）"], "läuft": ["läuft", "runs", "跑"], "Öl": ["das Öl", "oil", "油"],
  "Söhne": ["Söhne", "sons (plural of Sohn)", "儿子（复数）"], "können": ["können", "can, to be able to", "能够"],
  "Wörter": ["Wörter", "words (plural of Wort)", "单词（复数）"], "früh": ["früh", "early", "早"],
  "Glück": ["das Glück", "luck, happiness", "运气、幸福"], "müssen": ["müssen", "must, to have to", "必须"],
  "Gymnasium": ["das Gymnasium", "grammar school", "文理中学"], "Yoga": ["das Yoga", "yoga", "瑜伽"],
  "Yacht": ["die Yacht", "yacht", "游艇"], "Party": ["die Party", "party", "派对"], "Hobby": ["das Hobby", "hobby", "爱好"],
  "Bayern": ["Bayern", "Bavaria", "巴伐利亚"], "Meyer": ["Meyer", "Meyer (a surname)", "迈尔（姓）"], "Ball": ["der Ball", "ball", "球"],
  "hübsch": ["hübsch", "pretty", "漂亮"], "Celsius": ["Celsius", "Celsius", "摄氏度"], "Clown": ["der Clown", "clown", "小丑"],
  "Ecke": ["die Ecke", "corner", "角落"], "dick": ["dick", "thick, fat", "厚、胖"], "Fuchs": ["der Fuchs", "fox", "狐狸"],
  "Chef": ["der Chef", "boss", "老板、上司"], "Chor": ["der Chor", "choir", "合唱团"], "China": ["China", "China", "中国"],
  "du": ["du", "you", "你"], "oder": ["oder", "or", "或者"], "verwandt": ["verwandt", "related", "有亲戚关系的"],
  "Alphabet": ["das Alphabet", "alphabet", "字母表"], "Philosophie": ["die Philosophie", "philosophy", "哲学"],
  "Auge": ["das Auge", "eye", "眼睛"], "Garage": ["die Garage", "garage", "车库"], "Etage": ["die Etage", "floor, storey", "楼层"],
  "Genie": ["das Genie", "genius", "天才"], "Job": ["der Job", "job", "工作"], "Jeans": ["die Jeans", "jeans", "牛仔裤"],
  "Journalist": ["der Journalist", "journalist", "记者"], "Knie": ["das Knie", "knee", "膝盖"], "Knopf": ["der Knopf", "button", "纽扣"],
  "Knochen": ["der Knochen", "bone", "骨头"], "alt": ["alt", "old", "老、旧"], "nein": ["nein", "no", "不"],
  "Post": ["die Post", "post, post office", "邮件、邮局"], "Psychologie": ["die Psychologie", "psychology", "心理学"],
  "Psalm": ["der Psalm", "psalm", "赞美诗"], "Quatsch": ["der Quatsch", "nonsense", "胡说"],
  "Quelle": ["die Quelle", "spring, source", "泉水、来源"], "besser": ["besser", "better", "更好"],
  "Nation": ["die Nation", "nation", "国家、民族"], "von": ["von", "from, of", "从、……的"], "Klavier": ["das Klavier", "piano", "钢琴"],
  "Motiv": ["das Motiv", "motive, motif", "动机、主题"], "positiv": ["positiv", "positive", "积极的"], "wie": ["wie", "how; like", "怎样；像"],
  "Schwester": ["die Schwester", "sister", "姐妹"], "Text": ["der Text", "text", "文本"], "Klecks": ["der Klecks", "blot, splodge", "污渍、一小团"],
  "heißen": ["heißen", "to be called", "叫（名字）"], "außen": ["außen", "outside", "在外面"], "Masse": ["die Masse", "mass, crowd", "大量、人群"],
  "Maße": ["Maße", "measurements (plural of Maß)", "尺寸（复数）"], "anrufen": ["anrufen", "to call (on the phone)", "打电话"],
  "ein Apfel": ["ein Apfel", "an apple", "一个苹果"], "am Abend": ["am Abend", "in the evening", "在晚上"],
  "beenden": ["beenden", "to finish, to end", "结束"], "die": ["die", "the (feminine, plural)", "定冠词（阴性、复数）"],
  "fertig": ["fertig", "ready, finished", "完成、准备好"], "Sie": ["Sie", "you (polite)", "您"], "Größe": ["die Größe", "size, height", "尺寸、身高"],
  "für": ["für", "for", "为了、给"], "empfehlen": ["empfehlen", "to recommend", "推荐"]
};
