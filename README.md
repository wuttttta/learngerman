# Deutsch lernen — Learn German

An interactive, zero-dependency German learning site.

- **Tap any word** to hear it spoken (browser Web Speech API, `de-DE` voice).
- **▶ on a sentence** plays the whole thing and highlights each word as it's read.
- **🐢 Slow** toggles a slower reading speed for learners.

## Lessons
0. **Das Alphabet** (⓪ Alphabet & sounds, the first tab) — the 30 letters (A–Z, Ä Ö Ü ß), each with its spoken name, how it sounds in words and three example words; ▶ plays the whole alphabet. Then **how each letter sounds in words**: 8 rules for every word (long/short vowels, stress, final devoicing, weak endings, no linking, double letters, one sound with several spellings) and 88 rules letter by letter (vowels, then consonants, with a jump bar), every rule in English and Chinese with words to tap. Then the letter combinations, a German ↔ pinyin table for Chinese speakers (shown with 中文 on), a tool that spells any typed word letter by letter, a read-aloud flashcard drill (300 words with English and Chinese meanings in 22 groups that follow the rules, from long/short vowels and ä ö ü to numbers, days & months and tongue twisters, plus a 🔀 Mixed mode) and a listening quiz on 28 pairs that differ in one sound (schon / schön). Every example word in the rules and the letter-combination table shows its article (nouns) and its English and Chinese meaning (`PRON_MEAN` in `alphabet.js` for words not already in the practice data). A jump bar at the top leads to each section. Data in `alphabet.js`, with its Chinese built in.
1. **Satzbau** — sentence structure: SVO, the V2 rule, TeKaMoLo, modal verbs, separable verbs, subordinate clauses, questions.
2. **Zeitformen** — the six German tenses (Präsens, Perfekt, Präteritum, Plusquamperfekt, Futur I & II) with conjugation tables.
3. **Die vier Fälle** — the four cases and the definite-article table.
4. **Wortbildung** — compound words: the last piece is the head, linking letters (Fugenlaute), and a ladder from 2-piece words up to the 63-letter *Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz*.

5. **Wörterbuch** — a searchable dictionary of ~250 everyday words (gender + plural, verb forms, comparatives) with example sentences. Every word shows its standard-German pronunciation in IPA (`ipa.js`, Duden/Wiktionary conventions), with a fold-out key to the symbols in English and Chinese. Under each example sentence every word is glossed in English and Chinese. Data in `dictionary.js`.

6. **Ähnliche Wörter** — German words you already know from English: spelled the same, -e/-en off, regular endings (-ität → -ity…), English spelling (k/z → c, sch → sh), plus false friends. The full list comes from [varie.lol/simile](https://varie.lol/simile/#ende), precomputed into `similar.js` by `tools/build_similar.mjs` (re-run it if simile's lists or rules change).

7. **Alltagssätze** — 90 common sentences in 9 topics, German and English side by side; a sound key (how to read German) and automatic per-sentence pronunciation chips from the same rules; hide either side to test yourself; 🎧 Listen & repeat practice. Data and sound rules in `sentences.js`.

8. **Grammatik ↔ English** — the whole of German grammar (A1–C1) in 98 topics and 9 sections: nouns & articles (with a full summary of masculine, feminine and neuter nouns: rules by meaning and ending, exceptions, 16 everyday nouns each, and words whose gender changes the meaning), pronouns (personal pronouns, possessives with all their endings, and mine / yours), verb forms & tenses, more about verbs, adjectives & adverbs, prepositions, word order, linking sentences, and numbers, particles & word building. Each has the German rule next to the English one, a same/similar/different badge, example pairs, the typical English-speaker mistake, a table where useful, and a link to the full lesson. Data in `grammar.js`; the newer topics carry their Chinese in the same file (`zh`, `deZh`, `enZh`, example columns 4–5, `table.zh`), the first 29 take it from `zh-lessons.js`.
9. **Satzmuster** (⑨ Sentence patterns) — the 54 sentence patterns a beginner needs for everyday talk, in 11 groups (building blocks, introducing yourself, questions, saying no, wants and likes, modal verbs, time and plans, places, requests, joining sentences, opinions). Each is a formula of coloured boxes (subject, verb, object, time, place…, with the German forms to put in), a short rule in English and Chinese, a conjugation table where needed and 2–3 examples to tap. A list of all formulas at the top jumps to each one. Data in `patterns.js`, with its Chinese built in.
10. **Alltag: kurze Sätze** (⑩ Everyday phrases) — 214 short everyday sentences and phrases to practise, in 15 situations (hello and goodbye, being polite, quick replies, feelings, understanding, at home, eating, shopping, getting around, meeting up, phone, work, weather, health, free time), each with English and Chinese. Same practice tools as ⑦ (topic filter, hide German or the translations, Listen & repeat), plus 🃏 Flashcards: a random card shows the Chinese and English, you say it in German, then reveal and hear it and mark it known or again later. Flashcards work on ⑦ too. Data in `alltag.js`.

**Chinese (中文)** runs through the whole site: every example sentence, note, rule card, table, lesson intro, dictionary meaning and grammar rule has a Chinese version. In tabs ⑦ and ⑧ it is a third column on wide screens. The 中文 button in the header turns it all off. The translations live in `zh.js` (titles + tabs ⑦⑧), `zh-lessons.js` (intros, rules, notes, tables, sound key, grammar boxes), `zh-dict.js` (dictionary) and `zh-similar.js` (the real meaning of each of the 4,390 German words in the ⑥ look-alike explorer, so false friends stand out), keyed by the source text, so the content files stay unchanged. The dictionary and the look-alikes can also be searched in Chinese. `zh-similar.js` follows `similar.js`: if that is rebuilt with new words, add their meanings.

## Stack
Plain HTML + CSS + JS. No build step. Deploys as a static site on Vercel.

## Run locally
Just open `index.html`, or serve the folder:
```
python3 -m http.server 8000
```

## Notes on speech
The German voice comes from the device/browser. Desktop Chrome and Android ship German voices;
on some systems you may need to install a German (Deutsch) voice for best quality. If none is
found the page shows a hint and still attempts playback.

**Word meanings everywhere.** Tapping any word in any example sentence on the site (lessons, dictionary, the 90 everyday sentences, grammar) speaks it and pops up its meaning in English and Chinese. The meanings are in `gloss.js`: `GLOSS` has one meaning per word form for all ~780 forms in the site's ~660 sentences (a capitalized key such as `Sie`, `Essen` or `Morgen` is used when the word is capitalized inside a sentence), and `GLOSS_FIX` corrects the words whose meaning differs in a given sentence (an in `Ruf mich an`, zu in `zu teuer`). If you add example sentences, give any new word forms a meaning there.
