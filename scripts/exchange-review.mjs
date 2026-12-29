// A fresh speaker hears an arrangement and an update. The partner page is
// identical across the eight arrangements in a language. No plan, answer
// choices, group labels, network, submission or scoring on that page.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reviewCatalog } from './listening-review.mjs';
import { appointment, askAgain, hours, places, updateLine } from '../src/learning/exchange/lines.js';
import { deal } from '../src/learning/exchange/round.js';

const here=dirname(fileURLToPath(import.meta.url));
const names={fr:'French',es:'Spanish'};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const credits=escape(readFileSync(resolve(here,'../public/speech-credits.txt'),'utf8'));

function document(title,name,content){
    return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src data:; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
<title>${title} · ${name} · LingoLift</title>
<style>
*{box-sizing:border-box}
body{max-width:47rem;padding:clamp(16px,5vw,42px);margin:auto;font:1.09rem/1.52 system-ui,sans-serif;background:#fffdf7;color:#183f39;overflow-wrap:anywhere}
header{display:flex;align-items:center;justify-content:space-between;gap:8px 18px;flex-wrap:wrap;border-bottom:1px solid #b4cfbf;padding-bottom:14px}
header span{font-size:.87em;font-weight:750;color:#076655}
h1,h2,header strong{font:700 1.56rem/1.14 Georgia,serif;letter-spacing:-.024em}
h1{font-size:clamp(2rem,6vw,3rem);margin:24px 0 14px}
h2{margin:0 0 10px}
section{padding:18px 20px;background:#e8f4ea;border-radius:15px;margin-top:14px;break-inside:avoid}
section:nth-of-type(2){background:#fff0d0}
p,ol{margin:10px 0}
ol{padding-left:1.4em}
li+li{margin-top:5px}
summary{cursor:pointer;padding-block:9px;min-height:44px;color:#155044;font-weight:700}
audio{display:block;width:100%;max-width:390px;height:52px;margin-block:7px}
:focus-visible{outline:3px solid #9e431d;outline-offset:4px}
.caption{font-size:1.17em;font-weight:650}
.paper{display:none}
textarea{display:block;width:100%;border-radius:9px;border:1px solid #628472;font:inherit;padding:9px;margin-top:7px;resize:vertical;min-height:4em;background:#fff;color:#132e29}
footer{font-size:.87em;margin-top:22px;padding-top:11px;border-top:1px solid #aeccbc}
pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:22rem){section{padding:14px}}
@page{size:A4;margin:17mm}
@media print{body{background:white;font-size:12pt;padding:0;max-width:none}h1{font-size:24pt;margin-top:14px}
section{padding:10px 16px;margin:10px 0;border:1px solid #88a797}h2{font-size:15pt}audio,details{display:none}.paper{display:block}
p,ol{margin:7px 0}textarea{min-height:16mm;padding:4px}summary{min-height:0;padding:4px 0}
summary::marker{content:''}footer{margin-top:14px}}
</style></head><body>
<header><strong>LingoLift</strong><span>Book club · ${name}</span></header>
<main><h1>${title}</h1>${content}</main>
<footer>Use made-up details only. Your browser handles playback. The page sends nothing.
<details><summary>Speech credits</summary><pre>${credits}</pre></details></footer></body></html>`;
}

function sound(lang,row,label){
    return `<audio controls preload="metadata" aria-label="${label}" src="data:audio/mpeg;base64,${row.clip.toString('base64')}">
    Use the text below if your browser cannot play audio.</audio>
    <details><summary>Read the message</summary><p lang="${lang}" class="caption">${escape(row.text)}</p></details>
    <p lang="${lang}" class="caption paper">${escape(row.text)}</p>`;
}

function speaker(lang,old,news){
    const name=names[lang];
    return document('Collect a book for me',name,`
<p><strong>Speaker only.</strong> Alex has your book. You can’t go this afternoon, so a friend will collect it. They missed both messages. Use headphones or read privately.</p>
<section><h2>1. The first plan</h2>${sound(lang,old,'First arrangement')}</section>
<section><h2>2. A change</h2>${sound(lang,news,'New information')}</section>
<section><h2>3. Tell your friend</h2>
<p>Put this page away. Give your friend the complete plan in ${name}. Use your own words. Speak directly or pass a written note, as agreed.</p>
<p>Let your friend mark what they heard. They will ask you once more. You can confirm the plan or correct something.</p></section>
<p>Use replay or text whenever you need it. Tell the organiser which you used. Please keep your partner’s page out of sight.</p>`);
}

function listener(lang,question){
    const name=names[lang];
    const label='Place, time and anything unclear';
    function answer(title){
        return `<section><h2>${title}</h2><label>${label}
            <textarea autocomplete="off" spellcheck="false" rows="2" aria-label="${title} · ${label}"></textarea></label></section>`;
    }
    return document('Where will you go?',name,`
<p><strong>Listener only.</strong> A friend will tell you how to collect a book this afternoon. Keep their page out of sight. Write what you understood in any language. Use paper or the boxes on this page.</p>
${answer('1. First message')}
<section><h2>2. Ask once</h2>
<p>Keep the first response as it is. Ask the question even if you are sure. Wait for your friend’s answer.</p>
<p lang="${lang}" class="caption">${escape(question.text)}</p>
<audio controls preload="metadata" aria-label="Question for the speaker" src="data:audio/mpeg;base64,${question.clip.toString('base64')}"></audio>
<p>Where and at what time?</p></section>
${answer('3. After the question')}
<p>Show both responses to the organiser before closing. No button sends your answers. Clear any written notes on a shared device.</p>`);
}

export function forms(lang){
    const {record}=reviewCatalog(lang);
    const make=(id,text,i)=>record(id,{text,voice:'A'},i);
    const ask=make(lang+'-listener',askAgain(lang,'both')[0],0);
    const listenerPage=listener(lang,ask);
    const speakers=Array.from({length:8},(_,i)=>{
        const id=lang+'-'+String(i+1).padStart(2,'0');
        const card=deal(null,(i+.5)/8);
        const before=make(id,appointment(lang,card.original)[0],0);
        const update=make(id,updateLine(lang,card)[0],1);
        return {id,card,before,update,html:speaker(lang,before,update)};
    });
    return {ask,listenerPage,speakers};
}

export function makeExchange(base){
    const out=mkdtempSync(join(resolve(base),'exchange-'));
    const put=(file,body)=>writeFileSync(join(out,file),body);
    const rows=[['form','first_place','first_time','changed','final_place','final_time','first_audio','update_audio','question_audio']];
    const source=({place,time})=>[places[place],hours[time]];
    for(const lang of ['fr','es']) {
        mkdirSync(join(out,lang));
        const {ask,listenerPage,speakers}=forms(lang);
        put(lang+'/listener.html',listenerPage);
        for(const {id,card,before,update,html} of speakers){
            put(lang+'/speaker-'+id+'.html',html);
            rows.push([id,...source(card.original),card.change,...source(card.target),before.sha256,update.sha256,ask.sha256]);
        }
    }
    put('coordinator-key.tsv',rows.map(r=>r.join('\t')).join('\n')+'\n');
    put('blank-observations.tsv',['form','language','delay','earlier_practice','returned','spoken_or_written','replays','text_opened','other_support','first_place','first_time','final_place','final_time','comments'].join('\t')+'\n');
    put('Start here.txt',readFileSync(resolve(here,'../docs/EXCHANGE.md'),'utf8'));
    return out;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
    console.log('Materials created in',makeExchange(process.argv[2]??process.cwd()));
    console.log('Share one speaker page and one listener page separately. Keep the key with the organiser.');
}
