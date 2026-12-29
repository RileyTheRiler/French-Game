import { analyzeWord } from './analyze.js';

// Choose familiar words with one unambiguous occurrence of this spelling.
// The same reader supplies the letters, sounds and silent groups everywhere.
// The notes describe these examples. Other words and accents can differ.
export const patternSets = {
    fr: {
        c: {
            words:['café','merci'],
            note:'Look at the next letter. Listen for /k/ before a and /s/ before i.'
        },
        e: {
            words:['petit','merci','classe'],
            note:'The light vowel in the first word can drop in fast speech. The second word has a more open vowel. The last word ends in a silent e.'
        },
        g: {
            words:['gare','genou'],
            note:'Listen for /g/ before a. Before e, the g here sounds like the middle of “vision”.'
        },
        ll: {
            words:['ville','fille'],
            note:'Both have i before ll. One ends in an l sound, the other in the glide at the start of “yes”. Learn each word with its sound.'
        },
        ou: {
            words:['rouge','oui'],
            note:'Hold the vowel in the first word. In the second, glide straight into the i.'
        },
        s: {
            words:['salut','maison','vous'],
            note:'Listen for /s/ at the start and /z/ between vowels. The last word has a silent s when spoken alone.'
        },
        t: {
            words:['tapis','lait'],
            note:'You hear the first t. The t at the end of the second word is silent.'
        },
        x: {
            words:['taxi','exemple','dix','deux'],
            note:'Listen for two sounds in the middle of each of the first two words. Then compare the numbers spoken alone. A following word can change the ending.'
        }
    },
    es: {
        c: {
            words:['casa','cine'],
            note:'Listen for /k/ before a and /s/ before i. In parts of Spain you may hear the th of “thin” in the second word.'
        },
        g: {
            words:['gato','gente'],
            note:'Listen for /g/ before a. Before e, this g has the same sound as Spanish j.'
        },
        r: {
            words:['rosa','pero'],
            note:'Start the first word with a trill. Between these two vowels the tongue makes one quick tap.'
        },
        x: {
            words:['México','conexión'],
            note:'The place name keeps a traditional spelling. Its x sounds like Spanish j. In the second word, listen for a k sound followed by an s sound.'
        },
        y: {
            words:['yo','hoy'],
            note:'In the first word y starts the syllable. At the end of the second word it sounds like a very short i.'
        }
    }
};

export function markedReading(word,lang,letters) {
    const reading=analyzeWord(word,lang);
    if (!reading || reading.approximate) return;
    const at=reading.parts.findIndex(part=>part.letters.toLowerCase()===letters);
    if (at<0) return;
    const before=reading.parts.slice(0,at).map(p=>p.letters).join('');
    const part=reading.parts[at];
    const after=word.slice(before.length+part.letters.length);
    return {word,before,after,...part};
}

export function spellingPattern(lang,part) {
    if (!part || part.separator || part.link) return;
    const letters=part.letters.toLowerCase();
    const set=patternSets[lang]?.[letters];
    if (!set?.words) return;
    const models=set.words.map(word=>markedReading(word,lang,letters));
    if (models.some(model=>!model) || !models.some(model=>model.sound===part.sound)) return;
    return {letters,models,note:set.note};
}

// A word can have several endings. These are recordings of whole
// phrases, so the player hears the following word with the number.
const counted = {
    six: ['six', 'six heures', 'six pommes'],
    dix: ['dix', 'dix heures', 'dix minutes']
};
export const numberExamples = Object.values(counted).flat();

export function numberPattern(lang, source, part) {
    if (lang !== 'fr' || part?.letters.toLowerCase() !== 'x') return;
    const number = source.toLowerCase();
    if (!Object.hasOwn(counted, number)) return;
    const models = counted[number].map(word => {
        const next = word.split(' ')[1];
        const reading = analyzeWord(number, 'fr', next);
        const final = reading.parts.at(-1);
        return { word, before:number.slice(0,-1), after:word.slice(number.length), ...final };
    });
    const last = number === 'six' ? 'counting apples' : 'counting minutes';
    return {
        number, models,
        note:'Listen to the x when counting, telling the time and '+last+'. What sound comes after the number?'
    };
}
