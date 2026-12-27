// Generate a list of public course strings only. User input, private decks,
// microphone recordings and language records do not enter the speech pack.
import { freeChatLines } from '../src/data/conversationReplies.js';
import { french } from '../src/learning/data/fr.js';
import { spanish } from '../src/learning/data/es.js';
import { firstWords } from '../src/learning/data/first.js';
import { placement } from '../src/learning/data/placement.js';
import { examples, soundExamples } from '../src/learning/data/patterns.js';
import { birdLines } from '../src/learning/data/bird.js';
import { townLines } from '../src/learning/data/town.js';
import { contrastWords } from '../src/learning/data/contrasts.js';
import { signs } from '../src/learning/data/signs.js';
import { SHADOWING_PHRASES } from '../src/data/shadowingData.js';
import { vocabularyList } from '../src/data/vocabulary.js';
import { prosodyDrills, rhythmWords } from '../src/data/speechDrills.js';
import { errands } from '../src/learning/data/errands.js';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

for (const [lang, units] of Object.entries({ fr:french, es:spanish })) {
    const phrases = new Set();
    const parts = new Set();
    const add = (...items) => items.forEach(line => {
        if (!line) return;
        line = line.normalize('NFC').trim();
        if (!line.includes('___')) phrases.add(line);
        for (const token of line.match(/\p{L}+(?:[’'‐‑-]\p{L}+)*/gu)??[]) parts.add(token);
    });
    firstWords(lang).forEach(word=>add(word.answer));
    units.forEach(u=>add(u.listen[0],...u.lines.map(line=>line[0])));
    for (const u of units) {
        u.words.forEach(([word])=>add(word));
        u.talk.forEach(turn=>add(turn[0],turn[2],turn[3],turn[4]));
        const [opening,...paths]=u.story;
        add(u.read[0],opening);
        paths.forEach(([action,scene])=>add(action,scene));
        add(u.fix[1],u.grammar[0].replace('___',u.grammar[2]),u.verb[0].replace('___',u.verb[2]));
        add(u.verb[1].split(' ')[0],u.verb[2],...u.grammar.slice(2,5));
        for (const token of u.fix[0].match(/\p{L}+(?:[’'‐‑-]\p{L}+)*/gu)??[]) parts.add(token);
    }
    placement[lang].forEach(group=>group.forEach(([line,,answer,b,c],i)=>{
        add(line); if (i>0) add(answer,b,c);
    }));
    errands.forEach(task=>add(...task[lang]));
    examples[lang].forEach(row=>add(row[2]));
    const unique = new Map();
    function appendBatch(extra = []) {
        if (lang==='fr') {
            // Add common liaison contexts as units for the pronunciation panel.
            for (const line of phrases) {
                for (const link of line.matchAll(/(?<!\p{L})(?:les|mes|tes|ses|ces|des|nos|vos|aux|leurs|deux|trois|ils|elles|nous|vous|très|on|en|un|mon|ton|son)\s+[aàâæeéèêëiîïoôœuùûüh]\p{L}*/giu)) {
                    parts.add(link[0]);
                }
            }
        }
        for (const text of [...phrases,...parts,...extra]) {
            if (!unique.has(text.toLowerCase())) unique.set(text.toLowerCase(),text);
        }
        phrases.clear();
        parts.clear();
    }
    appendBatch(soundExamples[lang]);
    // Append episodes last so existing speech packs keep their content hashes.
    add(...birdLines(lang));
    appendBatch();
    add(...contrastWords(lang),...signs[lang]);
    if (lang==='fr') {
        add(...[...vocabularyList,...SHADOWING_PHRASES,...rhythmWords].map(item=>item.french),
            ...prosodyDrills.map(item=>item.text));
    }
    appendBatch();
    if (lang==='fr') {
        add('mes yeux','neuf heures','neuf ans','comment allez-vous','quand il','quand est-ce','Bravo');
        appendBatch();
    }
    add(...townLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...freeChatLines());
        appendBatch();
    }
    const list = [...unique.values()];
    writeFileSync(join(process.argv[2], lang+'.json'),JSON.stringify(list,null,2));
    console.log(lang,list.length,'clips');
}
