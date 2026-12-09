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
  }
];

/* ------------------------------------------------------------------ *
 *  SPEECH (Web Speech API)
 * ------------------------------------------------------------------ */
const synth = window.speechSynthesis;
let deVoice = null;
let slow = false;

function pickVoice() {
  if (!synth) return;
  const voices = synth.getVoices();
  // prefer de-DE, then any German
  deVoice =
    voices.find(v => /^de[-_]DE/i.test(v.lang)) ||
    voices.find(v => /^de/i.test(v.lang)) ||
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

function speak(text, onBoundary, onEnd) {
  if (!synth) { toast("Speech not supported in this browser."); return; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  if (deVoice) u.voice = deVoice;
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

function renderExample(ex) {
  const wrap = document.createElement("div");
  wrap.className = "ex";

  const play = document.createElement("button");
  play.className = "play";
  play.textContent = "▶";
  play.setAttribute("aria-label", "Play sentence");

  const de = document.createElement("div");
  de.className = "de";
  const tokens = tokenize(ex.de);
  const spans = tokens.map(t => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = t.raw;
    s.dataset.start = t.start;
    s.dataset.end = t.end;
    s.addEventListener("click", () => {
      clearSpeaking();
      s.classList.add("speaking");
      speak(cleanWord(t.raw), null, () => s.classList.remove("speaking"));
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

  if (ex.note) {
    const n = document.createElement("div");
    n.className = "note";
    n.innerHTML = ex.note;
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
  table.appendChild(cap);

  const thead = document.createElement("thead");
  const htr = document.createElement("tr");
  t.head.forEach(h => { const th = document.createElement("th"); th.textContent = h; htr.appendChild(th); });
  thead.appendChild(htr);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  t.rows.forEach(row => {
    const tr = document.createElement("tr");
    row.forEach((cell, ci) => {
      const td = document.createElement("td");
      const speakable = t.speakCol === "all" ? ci > 0 : ci === t.speakCol;
      if (speakable) {
        td.className = "form";
        td.textContent = cell;
        td.title = "Tap to hear";
        td.addEventListener("click", () => {
          clearSpeaking();
          td.classList.add("speaking");
          speak(cleanWord(cell), null, () => td.classList.remove("speaking"));
        });
      } else {
        td.innerHTML = cell;
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  return wrap;
}

function renderLesson(lesson) {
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

  let card = null;
  lesson.blocks.forEach(b => {
    if (b.type === "rule") {
      card = document.createElement("div");
      card.className = "block";
      const h3 = document.createElement("h3");
      if (b.num) { const n = document.createElement("span"); n.className = "num"; n.textContent = b.num; h3.appendChild(n); }
      h3.appendChild(document.createTextNode(b.title));
      card.appendChild(h3);
      const body = document.createElement("div");
      body.className = "body";
      body.innerHTML = b.body;
      card.appendChild(body);
      sec.appendChild(card);
    } else if (b.type === "ex") {
      (card || sec).appendChild(renderExample(b));
    } else if (b.type === "table") {
      (card || sec).appendChild(renderTable(b));
    }
  });

  app.appendChild(sec);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clearSpeaking() {
  document.querySelectorAll(".speaking").forEach(e => e.classList.remove("speaking"));
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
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

  pickVoice();
  if (synth) synth.onvoiceschanged = pickVoice;
}

document.addEventListener("DOMContentLoaded", start);
