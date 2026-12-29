// Make local reviewer materials from the same clips the player hears.
// No network, participant records, speech recognition or auto-grading.
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrastRecordings } from '../src/learning/data/contrasts.js';
import { riverStops } from '../src/learning/data/spanishVowels.js';
import { townSpanish } from '../src/learning/data/town-es.js';
import { spanishMessages } from '../src/learning/messages/spanish.js';
import { notes } from '../src/learning/spelling/notes.js';
import { estLink, phraseTokens } from '../src/pronunciation/tokenize.js';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=file=>readFileSync(join(root,file));
const digest=value=>createHash('sha256').update(value).digest('hex');
const name={fr:'French',es:'Spanish'};

// Content-based ordering makes it possible to rebuild a form from the
// same revision. The two forms use different orders and speakers.
export function ordered(items,label) {
    return items.map(item=>({item,order:digest(label+' '+item.text)}))
        .sort((a,b)=>a.order.localeCompare(b.order)).map(row=>row.item);
}

export function reviewCatalog(lang) {
    if (!Object.hasOwn(name,lang)) throw new Error('Review language must be fr or es');
    const index={};
    for(const [voice,pack] of [['A','speech'],['B','contrasts']]) {
        index[voice]=JSON.parse(read('src/learning/data/'+lang+'-'+pack+'.json'));
    }
    const packs=new Map();
    function record(id,trial,i) {
        const {text,voice}=trial;
        const catalog=index[voice];
        const key=text.normalize('NFC').trim().toLowerCase();
        if(!Object.hasOwn(catalog.clips,key)) throw new Error('Missing recording for '+key);
        const [file,offset,size]=catalog.clips[key];
        const filename=catalog.files[file];
        if(!packs.has(filename)) packs.set(filename,read('public/speech/'+filename));
        const clip=packs.get(filename).subarray(offset,offset+size);
        if(!size||clip.length!==size) throw new Error('Incomplete clip in '+filename);
        return {...trial,code:id+'-'+String(i+1).padStart(3,'0'),clip,sha256:digest(clip)};
    }
    return {index,record};
}

export function reviewLists(lang) {
    const {index,record}=reviewCatalog(lang);
    const contrasts=ordered(contrastRecordings(lang).map(text=>({text})),'assignment');
    const sets=[0,1].map(n=>contrasts.map((row,i)=>({...row,voice:(i+n)%2?'A':'B'})));
    const messages=notes[lang].flatMap(note=>note.turns.map(turn=>turn.text));
    if(lang==='fr') {
        // Add both connected and word-final consonants. Keep the intended
        // readings out of the participant files.
        for(const text of Object.keys(index.A.clips)) {
            const words=phraseTokens(text);
            if(words.length===2&&estLink(words[0].word,words[0].next)) messages.push(text);
        }
        messages.push('est','ouvert','ouverte','s’épuise');
    } else {
        messages.push(townSpanish.making_plans.idea[0],spanishMessages.meet.answer);
    }
    sets.push(messages.map(text=>({text,voice:'A'})));
    if(lang==='fr') {
        // Keep isolated words and their contexts on separate forms. A sentence
        // or article can give away what the listener is trying to identify.
        const words='gourmet marketing convainc convaincre steward porc froment bretzel répétions enverra enverrai enverront s m l'.split(' ');
        const targets=new Set(words.filter(word=>word.length>1));
        const contexts=Object.keys(index.A.clips).filter(line=>line.includes(' ') && (
            line.startsWith('je prends un ') || line.includes('s, m et l') ||
            phraseTokens(line).some(({word})=>targets.has(word))
        ));
        for(const list of [words,contexts]) sets.push(list.map(text=>({text,voice:'A'})));
    } else {
        const words=[
            'vía','río','día','desafío','boletería','frío','todavía','ayudaría',
            'viaje','barrio','diez','abrieron','cliente','riesgo','criterio','prioridad',
            'doctor','litote','libro','cama'
        ];
        const lines=riverStops.flatMap(stop=>stop.lines.map(([spanish])=>spanish));
        for(const list of [words,lines]) sets.push(list.map(text=>({text,voice:'A'})));
    }
    // Do not prime a listener with the spelling or with the cue from
    // the other form. The key describes this model, including consonants
    // that already belong to a word and places with no consonant.
    if (lang==='fr') {
        const phrases=[
            ['sans alcool','z'],['dans une','z'],['tout en','t'],['bien essayer','n'],
            ['aucun engagement','n'],["c'est urgent",'t'],['trois heures','z'],['quelles alternatives','lz'],
            ['lait et','none'],['fruits et','none'],['heures et','ʁ'],['française et','z'],
            ['baguette et','t'],['certains habitants','z'],['plusieurs arrêts','ʁz'],['sous un','z']
        ];
        const isolated=phrases.map(([line])=>line.split(' ')[0]);
        isolated.push('publierons','vérifierons','justifierait','devrions','maintiendrions');
        sets.push(isolated.map(text=>({text,voice:'A'})),phrases.map(([text,boundary])=>({text,boundary,voice:'A'})));
    } else {
        const short='hoy voy soy doy estoy muy hay pay ley sol le dos no con al te la pan'.split(' ');
        const phrases=[
            'El tiempo de hoy','Voy al parque.','Soy Ana.','Buenos días, ¿qué le doy?',
            'Estoy aquí.','No, muy lejos.','Salto porque hay agua.','¿Busca manzanas para el pay de Lina?','La ley'
        ];
        for (const list of [short,phrases]) sets.push(list.map(text=>({text,voice:'A'})));
    }
    return sets.map((set,n)=>{
        const id=lang+'-'+(n+1);
        const trials=ordered(set,id);
        if(id==='es-3') {
            // Hear the individual words before any sentence can suggest a noun
            // or a name. The intended syllables are for the coordinator only.
            const stressWords=[['pícnic',1],['Álex',1],['mesa',1],['hotel',2],['café',2],['menú',2]];
            trials.unshift(...ordered(stressWords.map(([text,stress])=>({text,stress,voice:'A'})),id));
        }
        return {id,lang,rows:trials.map((trial,i)=>record(id,trial,i))};
    });
}

function escapeText(text) {
    return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

export function reviewerHTML({id,lang,rows,desk,travel,instructions},stamp) {
    // Keep target wording, voices and answers in the separate key.
    return `<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src data:; style-src 'unsafe-inline'; form-action 'none'">
<title>LingoLift · ${name[lang]} · ${id}</title>
<style>
*{box-sizing:border-box}
body{margin:auto;max-width:52rem;background:#fbfaf4;color:#163d34;font:1rem/1.5 system-ui,sans-serif;padding:min(1rem,5vw);overflow-wrap:anywhere}
h1{font:700 clamp(1.5rem,7vw,2rem)/1.15 Georgia,serif;margin:.5rem 0} header{padding-bottom:.7rem}
small{font-weight:700;letter-spacing:.04em}
section{display:flex;align-items:center;justify-content:space-between;gap:.45rem;flex-wrap:wrap;border-top:1px solid #acbbae;padding:.75rem 0;break-inside:avoid}
audio{max-width:100%;width:min(100%,30rem)} b{font-variant-numeric:tabular-nums}a{color:#065548}
@media print{section{height:14mm}audio{display:none}header p{font-size:.83rem}body{background:white}}
</style>
<header><small>LINGOLIFT · FORM ${id} · ${stamp}</small>
<h1>${name[lang]} listening review</h1>
${instructions ? '<p>'+escapeText(instructions)+'</p>' : travel?
    '<p>Two guests ask for help. Listen once to each message. On paper or on the separate sheet, write what you would do for that person and the other detail they told you. Use your own words in any language. Mark “?” for anything unclear. You may pause or skip any item. Save both first responses before replaying either message. You can then note any changes or audio problems.</p>':desk?
    '<p>Lina is bringing one sister or both to rehearsal. She left you four independent messages. You are reserving a pass for each sister. Ignore Lina herself when you count.</p><p>Play each message once. Write the words you heard. Enter 1 or 2 if the number is clear. Write E if you heard the words but either number fits. Write ? if the sound was unclear or you are unsure. You may skip any item. Keep your first response before replaying. After all four, you can listen again and report any problems.</p>':
    '<p>Play each recording once. Write exactly what you heard on paper or in the separate response sheet. If more than one spelling fits, give both. Mark uncertainty before replaying. Note any clipping, unexpected sounds or unclear words after a second listen. You may pause or skip any item.</p>'}
${id==='es-3'?'<p>For the first six items, record which syllable sounded stronger on first hearing. Write 1 for the first, 2 for the second, or ? if unsure. Leave it blank if you skipped the item.</p>':''}
${id==='fr-7'?'<p>After writing each pair, note any consonant sounds between the last vowel of the first word and the first vowel of the second. Use your own spelling, “none” for no consonant, or “?” for unclear.</p>':''}
${id==='es-6'?'<p>After writing each item, describe its very last sound in your own spelling. Mark “?” if the ending is unclear.</p>':''}
<p>The voices are synthetic. This page sends nothing and saves no responses. Omit names and personal information. See the accompanying <a href="credits.txt">speech credits</a>.</p></header>
<main>${rows.map(({code,clip,speaker})=>`<section><b>${code}${speaker?' · '+escapeText(speaker):''}</b><audio controls preload="none" aria-label="Recording ${code}" src="data:audio/mpeg;base64,${clip.toString('base64')}"></audio></section>`).join('\n')}</main>
</html>\n`;
}

// The version follows the exact ordered audio. Never write key columns
// or suggested answers into a listener's page or response sheet.
export function writeForms(folder,lists,{keyColumns,answer,fields,guide}) {
    const key=[keyColumns.join('\t')];
    for(const list of lists) {
        const {id,rows}=list;
        const stamp=digest(rows.map(row=>row.sha256).join(' ')).slice(0,12);
        const dir=join(folder,id);
        mkdirSync(dir);
        writeFileSync(join(dir,'listen.html'),reviewerHTML(list,stamp));
        writeFileSync(join(dir,'credits.txt'),read('public/speech-credits.txt'));
        const columns=fields(list);
        const sheet=[columns.join('\t')];
        for(const row of rows) {
            key.push([stamp,row.code,...answer(row)].join('\t'));
            sheet.push([stamp,row.code,...columns.slice(2).map(()=>'')].join('\t'));
        }
        writeFileSync(join(dir,'responses.tsv'),sheet.join('\n')+'\n');
    }
    writeFileSync(join(folder,'coordinator-key.tsv'),key.join('\n')+'\n');
    if(guide) {
        const manual=read(guide).toString('utf8').replace(/\]\(([A-Z_]+\.md(?:#[\w-]+)?)\)/g,
            '](https://github.com/RileyTheRiler/French-Game/blob/main/docs/$1)');
        writeFileSync(join(folder,'Read first.md'),manual);
    }
    return folder;
}

export function makeReview(directory) {
    const lists=['fr','es'].flatMap(reviewLists);
    return writeForms(mkdtempSync(join(directory,'listening-review-')),lists,{
        keyColumns:['form_version','code','voice','intended_text','clip_sha256','intended_stress','intended_boundary'],
        answer:row=>[row.voice,row.text,row.sha256,row.stress,row.boundary],
        fields:({id})=>{
            const columns=['form_version','code','first_hearing','uncertain','after_replay','audio_issue'];
            if(id==='es-3') columns.push('first_stress');
            if(id==='fr-7') columns.push('heard_boundary');
            if(id==='es-6') columns.push('heard_ending');
            return columns;
        }
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    const directory=makeReview(process.cwd());
    console.log('Offline listening review created at',directory);
    console.log('Keep coordinator-key.tsv separate from the review folders. See docs/VALIDATION.md.');
}
