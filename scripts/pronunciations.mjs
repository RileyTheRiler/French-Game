// Run from the repo root with the path to lib/fr_FR.js extracted from
// npm pack ipa-dict@1.0.3 --ignore-scripts. Read only its JSON data.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
const source = readFileSync(process.argv[2], 'utf8');
const digest='64e5ceabb83f5d86b196a5331ff3443749f665f3c874326c8f1b3a0f6dfc20e6';
if (createHash('sha256').update(source).digest('hex')!==digest) {
    throw Error('Expected the original package/lib/fr_FR.js from ipa-dict@1.0.3.');
}
const dictionary = new Map();
for (const line of source.split('\n')) {
    const match = line.match(/^module.exports = JSON.parse\((.*)\);/);
    if (!match) continue;
    for (const [key, values] of Object.entries(JSON.parse(JSON.parse(match[1])))) {
        if (key.toLowerCase() === key) {
            dictionary.set(key, values.map(value => value.trim().replaceAll('/', '').replaceAll('ɡ', 'g').normalize('NFC')));
        }
    }
}
if (dictionary.size < 100000) throw Error('Unexpected dictionary format');
// A UI edit can remove the last occurrence of a French word in source.
// Existing decks and older speech packs may still use its verified entry.
const entries = JSON.parse(readFileSync('src/pronunciation/fr.json','utf8'));
function collect(dir) {
    for (const file of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, file.name);
        if (file.isDirectory()) {
            if (!['test', 'pronunciation'].includes(file.name)) collect(path);
        } else if (/\.(?:jsx?|json)$/.test(path) && !path.endsWith('.test.js')) {
            const words = readFileSync(path, 'utf8').normalize('NFC').toLowerCase().match(/\p{L}+/gu);
            for (const word of words ?? []) {
                const pronunciations = dictionary.get(word);
                // A course recording may keep a schwa absent from the default
                // dictionary entry, as in ramener. Keep reviewed readings.
                if (pronunciations && !Object.hasOwn(entries, word)) entries[word] = pronunciations.join('|');
            }
        }
    }
}
collect('src');
// Retain readings from previous French collections for returning decks.
for (const word of ['boite','brise','chienne','sache','vise','voile','guides','observe','permissions',
    'considéré','différemment','estimation','facile','intéressante','minus','modèles','passera','voyager']) {
    if (dictionary.has(word)) entries[word] = dictionary.get(word).join('|');
}
// Keep everyday lookups in the il / ill family, including plurals,
// conjugated verbs and exceptions. No new audio is inferred from this list.
const related = [
    'abeille abeilles oreille oreiller oreillers soleils pareil pareils merveilleux',
    'merveilleuse merveille merveilles réveil réveils réveillent appareil appareils bouteilles',
    'milieu veiller veilleur œil œillet feuilles feuilleter orgueil cueillir',
    'écureuil écureuils fauteuil fauteuils seuils seuil chevreuil chèvrefeuille ail',
    'rails rail paille bail portail portails travaillez travaillais tailles',
    'médaille médailles muraille maillot maillots cocktail cocktails grenouille grenouilles',
    'mouiller mouillé brouillard touille nouille nouilles citrouille citrouilles fouille',
    'fouiller fenouil poil poils voiles outil outils profil avril',
    'bille billes filles mille villes milles quille quilles aiguille',
    'aiguilles papillons gorille gorilles grille grilles briller habille habiller',
    'habillée maquillage'
].join(' ').split(' ');
for (const word of related) {
    if (!dictionary.has(word)) throw Error('Missing French entry for '+word);
    entries[word] = dictionary.get(word).join('|');
}
const words = Object.keys(entries).sort();
writeFileSync('src/pronunciation/fr.json', JSON.stringify(entries, words, 2) + '\n');
console.log(words.length, 'French entries selected from', dictionary.size);
