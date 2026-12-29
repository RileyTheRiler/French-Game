// Export only the audio and a blank response sheet to each reviewer.
// The coordinator keeps separate keys. No external service or grading.
import {createHash} from 'node:crypto';
import {mkdirSync,mkdtempSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ordered,reviewCatalog,reviewerHTML} from './listening-review.mjs';
import {rehearsal,callAt,rehearsalLines} from '../src/learning/data/rehearsal.js';
import {lookupModels} from '../src/learning/data/patterns.js';
import {phraseTokens} from '../src/pronunciation/tokenize.js';
import {analyzeWord} from '../src/pronunciation/analyze.js';

const source=path=>readFileSync(join(dirname(fileURLToPath(import.meta.url)),'..',path));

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
    const dir=mkdtempSync(join(base,'backstage-review-'));
    const credits=source('public/speech-credits.txt');
    const key=['version\tcode\tevent\tpass_information\tmodel_or_possible_texts\tclip_sha256'];
    for(const sheet of ['fr','es'].flatMap(rehearsalForms)) {
        const {id,rows,desk}=sheet;
        const version=createHash('sha256').update(rows.map(r=>r.sha256).join(' ')).digest('hex').slice(0,12);
        const form=join(dir,id);
        const columns=['version','code','first_hearing',...(desk?['passes_1_2_E_or_?']:['uncertain']),'after_replay','audio_issue'];
        const responses=[columns.join('\t')];
        for(const row of rows) {
            key.push([version,row.code,row.event,row.number,row.possible??row.text,row.sha256].join('\t'));
            responses.push([version,row.code,...columns.slice(2).map(()=>'')].join('\t'));
        }
        mkdirSync(form);
        writeFileSync(join(form,'listen.html'),reviewerHTML(sheet,version));
        writeFileSync(join(form,'credits.txt'),credits);
        writeFileSync(join(form,'responses.tsv'),responses.join('\n')+'\n');
    }
    writeFileSync(join(dir,'coordinator-key.tsv'),key.join('\n')+'\n');
    writeFileSync(join(dir,'Read first.md'),source('docs/BACKSTAGE.md'));
    return dir;
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    const where=makeRehearsalReview(process.argv[2]??process.cwd());
    console.log('Review materials created in',where);
    console.log('Keep the key and Read first.md separate. Give each listener just one folder.');
}
