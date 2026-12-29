// Export only the audio and a blank response sheet to each reviewer.
// The coordinator keeps separate keys. No external service or grading.
import {mkdtempSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ordered,reviewCatalog,writeForms} from './listening-review.mjs';
import {rehearsal,callAt,rehearsalLines} from '../src/learning/data/rehearsal.js';
import {lookupModels} from '../src/learning/data/patterns.js';
import {phraseTokens} from '../src/pronunciation/tokenize.js';
import {analyzeWord} from '../src/pronunciation/analyze.js';

function heldWords(lang) {
    const words=new Map(),lines=new Map();
    const keep=(table,text)=>table.set(text.toLowerCase(),{text});
    for(const line of [...rehearsalLines(lang),...lookupModels[lang]]) {
        const tokens=phraseTokens(line);
        if(tokens.length>1)keep(lines,line);
        for(const {word,next,phrase} of tokens) {
            keep(words,word);
            const reading=analyzeWord(word,lang,next,phrase);
            if(reading.link||reading.muted||reading.beforeEt||reading.beforeSucre)keep(lines,word+' '+next);
        }
    }
    return [[...words.values()],[...lines.values()]];
}

export function rehearsalForms(lang) {
    const {record}=reviewCatalog(lang);
    const form=(label,trials,desk=false)=>{
        const id=lang+'-'+label;
        const rows=ordered(trials,id).map((trial,i)=>record(id,{...trial,voice:'A'},i));
        return {id,lang,rows,desk};
    };
    const {calls}=rehearsal[lang];
    // Each listener gets just one version of each situation. Alternate
    // counts only where the actual recording carries that information.
    const desks=['a','b'].map((label,group)=>{
        let at=group;
        return form('desk-'+label,calls.map((entry,i)=>{
            const people=entry.shared?1:1+at++%2;
            const call=callAt(lang,i,people);
            const spellings=lang==='fr'&&entry.shared?entry.notes:[call.message];
            return {text:call.message,event:entry.event,number:entry.shared?'E':String(people),
                possible:spellings.join(' | ')};
        }),true);
    });
    const [words,lines]=heldWords(lang);
    return [...desks,form('words',words),form('lines',lines)];
}

export function makeRehearsalReview(base) {
    return writeForms(mkdtempSync(join(base,'backstage-review-')),['fr','es'].flatMap(rehearsalForms),{
        guide:'docs/BACKSTAGE.md',
        keyColumns:['version','code','event','pass_information','model_or_possible_texts','clip_sha256'],
        answer:row=>[row.event,row.number,row.possible??row.text,row.sha256],
        fields:({desk})=>['version','code','first_hearing',desk?'passes_1_2_E_or_?':'uncertain','after_replay','audio_issue']
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    const where=makeRehearsalReview(process.argv[2]??process.cwd());
    console.log('Review materials created in',where);
    console.log('Keep the key and Read first.md separate. Give each listener just one folder.');
}
