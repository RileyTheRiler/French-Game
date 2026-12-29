// A listener receives either isolated words or complete lines. Keep the
// two sets apart so seeing or hearing one cannot supply the answer to another.
import { mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { predictionWords } from '../src/learning/data/trySounds.js';
import { walks } from '../src/learning/data/soundWalks.js';
import { patternSets, markedReading } from '../src/pronunciation/spellingPatterns.js';
import { ordered, reviewCatalog, writeForms } from './listening-review.mjs';

function isolated(lang){
    const byWord=new Map();
    function include(word,letters,role){
        const target=markedReading(word,lang,letters);
        if (!target) throw new Error('Check the reading of '+word);
        const ipa=target.sounds.map(s=>'/'+s+'/').join(' ')||'silent';
        const row=byWord.get(word)??{text:word,role,word,readings:[]};
        row.readings.push(letters+' → '+ipa);
        byWord.set(word,row);
    }
    for(const {word,letters} of predictionWords(lang)) include(word,letters,'practice');
    for(const [letters,{words}] of Object.entries(patternSets[lang])){
        for(const word of words) include(word,letters,'model');
    }
    // French merci models two spellings. Play the recording only once.
    return [...byWord.values()];
}

export function soundForms(lang){
    const {record}=reviewCatalog(lang);
    const forms=[];
    function divide(items,maxSize,prompt){
        const n=Math.ceil(items.length/maxSize);
        const shuffled=ordered(items,lang+' sounds');
        for(let k=0;k<n;k++){
            const id=lang+'-listen-'+String(forms.length+1).padStart(2,'0');
            const rows=shuffled.filter((_,i)=>i%n===k).map((item,i)=>record(id,{...item,voice:'A'},i));
            forms.push({lang,id,rows,instructions:prompt+' Mark uncertainty with ?. Keep your first answer if you replay. Skip anything or stop at any time.'});
        }
    }
    divide(isolated(lang),10,'Listen once to each item. Write the word or sounds you heard. Use any spelling. If several words sound alike, include any that fit. Note anything missing or cut short.');
    const lines=walks[lang].flatMap(story=>story.steps.map(([,word,,,text])=>({text,word,role:'line',readings:[]})));
    divide(lines,8,'Listen once to each item. Write down the message as you heard it. Use your own spelling and mark any unclear part. Note what you understood.');
    return forms;
}

export function makeSoundReview(parent){
    const lists=['fr','es'].flatMap(soundForms);
    return writeForms(mkdtempSync(join(parent,'sound-review-')),lists,{
        keyColumns:['version','code','role','recording','word','reading_in_isolation','clip_sha256'],
        answer:row=>[row.role,row.text,row.word,row.readings.join(' and '),row.sha256],
        fields:()=>['version','code','first_hearing','uncertain','after_replay','notes'],
        guide:'docs/SOUND_REVIEW.md'
    });
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
    console.log(makeSoundReview(process.argv[2]??process.cwd()));
}
