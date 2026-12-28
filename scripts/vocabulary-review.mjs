// Independent reviewers see the situation and cue before seeing any answer.
// This script never opens browser storage, calls a service or logs translations.
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { french } from '../src/learning/data/fr.js';
import { spanish } from '../src/learning/data/es.js';
import { articleCue } from '../src/learning/recallCue.js';
import { checkAnswer } from '../src/learning/spelling/forms.js';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const scoring=readFileSync(join(root,'src/learning/spelling/forms.js'));
const headings=['version','code','language','situation','meaning','include_article','reply','judgment'];
const header=headings.join('\t');
const judgments=['valid','invalid','uncertain'];

function makeForms(lang,units) {
    // One term per situation per sheet. Distribute the positions so a
    // reviewer does not always get the first (often simplest) word.
    const count=units[0].words.length;
    return Array.from({length:count},(_,index)=>{
        const id=lang+'-'+(index+1);
        const items=units.map((unit,n)=>{
            if(unit.words.length!==count) throw new Error('Uneven vocabulary sets. Rebalance the forms.');
            const slot=(index+n)%count;
            const [answer,meaning,...also]=unit.words[slot];
            const code=id+'-'+String(n+1).padStart(2,'0');
            const fields=[code,lang==='fr'?'French':'Spanish',unit.title,meaning,articleCue(answer)??''];
            if(fields.some(value=>/[\r\n\t]/.test(value))) throw new Error('Invalid prompt at '+code);
            return {code,fields,answer,also,card:unit.id+'-recall-'+slot,level:unit.level};
        });
        // Report only against the exact prompts, answer list and matcher used
        // to make the forms. Keep this checkout for subsequent adjudication.
        const version=createHash('sha256').update(scoring).update(JSON.stringify(items)).digest('hex').slice(0,16);
        const prompts=items.map(item=>[version,...item.fields,'',''].join('\t'));
        return {id,lang,version,items,sheet:[header,...prompts].join('\n')+'\n'};
    });
}

export const forms=[...makeForms('fr',french),...makeForms('es',spanish)];

export function makeVocabularyReview(parent) {
    const folder=mkdtempSync(join(parent,'vocabulary-review-'));
    const key=['version\tcode\tcard\tpractice_band\tmodel\talternatives'];
    for(const {id,version,items,sheet} of forms) {
        writeFileSync(join(folder,id+'.tsv'),sheet);
        for(const {code,card,level,answer,also} of items) {
            key.push([version,code,card,level,answer,also.join(' | ')].join('\t'));
        }
    }
    writeFileSync(join(folder,'coordinator-key.tsv'),key.join('\n')+'\n');
    return folder;
}

export function readSheet(text) {
    const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/);
    if(lines.at(-1)==='') lines.pop();
    if(lines.shift()!==header) throw new Error('Use the original tab-separated header.');
    const form=forms.find(x=>x.version===lines[0]?.split('\t')[0]);
    if(!form) throw new Error('Unknown version. Use the checkout that generated the sheet.');
    const pending=new Map(form.items.map(item=>[item.code,item]));
    const results=[];
    for(const line of lines) {
        const cells=line.split('\t');
        const [version,code]=cells;
        const item=pending.get(code);
        if(!item||version!==form.version||cells.length<6||cells.length>8||
            item.fields.some((value,i)=>value!==cells[i+1])) {
            throw new Error('Altered, duplicate or malformed prompt on line '+(results.length+2));
        }
        pending.delete(code);
        const reply=(cells[6]??'').trim();
        const judgment=(cells[7]??'').trim().toLowerCase();
        if((judgment && (!reply || !judgments.includes(judgment))) || reply.length>320) {
            throw new Error('Check reply length and judgment for '+item.code);
        }
        results.push({
            code,lang:form.lang,
            judgment:judgment || (reply?'unrated':'skipped'),
            match:reply?checkAnswer(item,reply):null
        });
    }
    if(pending.size) throw new Error('Missing rows. Keep skipped prompts blank.');
    return results;
}

export function summarize(entries) {
    const counts=[],disagreements=[];
    for(const lang of ['fr','es']) {
        const rows=entries.filter(row=>row.lang===lang);
        if(!rows.length) continue;
        for(const judgment of [...judgments,'unrated','skipped']) {
            const group=rows.filter(row=>row.judgment===judgment);
            const count=type=>group.filter(row=>row.match===type).length;
            counts.push({lang,judgment,rows:group.length,accepted:count('correct'),accent:count('accent'),different:count('different')});
        }
        for(const {code,judgment,match} of rows) {
            if((judgment==='valid'&&match!=='correct')||(judgment==='invalid'&&match==='correct')) {
                disagreements.push({code,judgment,match});
            }
        }
    }
    return {counts,disagreements};
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    const [option,...paths]=process.argv.slice(2);
    if(!option) {
        console.log('Offline vocabulary forms created at',makeVocabularyReview(process.cwd()));
        console.log('Separate the coordinator key. Read docs/VALIDATION.md before collecting replies.');
    } else if(option==='--check' && paths.length) {
        if(new Set(paths.map(p=>resolve(p))).size!==paths.length) throw new Error('Use each submission only once.');
        const rows=paths.flatMap(path=>readSheet(readFileSync(path,'utf8')));
        const {counts,disagreements}=summarize(rows);
        console.log('Rows are submitted items. Only valid and invalid are judgments about acceptability.');
        console.table(counts);
        console.log('Disagreements for review',disagreements.length);
        if(disagreements.length) console.table(disagreements);
    } else throw new Error('Run without options to create forms, or use --check followed by completed TSV paths.');
}
