import { predictionWords } from '../learning/data/trySounds.js';
import { markedReading } from './spellingPatterns.js';

const key=word=>word.normalize('NFC').toLowerCase();

// Use isolated recordings for both sides. Comparing a linked consonant
// or a reading from inside a sentence would need a different recording.
export function predictionItems(lang,source,nearby,{letters,models}) {
    const seen=new Set([source,...nearby.map(item=>item.word),...models.map(item=>item.word)].map(key));
    const items=[];
    for(const entry of predictionWords(lang)){
        const {word,meaning}=entry;
        if(letters!==entry.letters||seen.has(key(word))) continue;
        const target=markedReading(word,lang,letters);
        if(!target) continue;
        const match=models.filter(model=>model.sound===target.sound);
        if(match.length!==1) continue;
        seen.add(key(word));
        items.push({target,meaning,match:match[0]});
    }
    return items;
}
