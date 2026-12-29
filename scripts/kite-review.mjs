// The second message omits one detail. Can a listener tell someone the
// final plan? Give each person only one form and keep the key separate.
import { mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { changeKey, clocks, dialogue, names } from '../src/learning/return/lines.js';
import { dropoff, meeting, sites, times } from '../src/learning/return/meeting.js';
import { ordered, reviewCatalog, writeForms } from './listening-review.mjs';

export function kiteForms(lang) {
    const {record}=reviewCatalog(lang);
    const lines=dialogue(lang);
    const forms=[];
    function form(task,instructions,items) {
        const id=lang+'-kite-'+(forms.length+1);
        // Only the plan followed by the update has a required order.
        const itemsInOrder=task==='plan'?items:ordered(items,id);
        const rows=itemsInOrder.map((item,i)=>record(id,{voice:'A',meaning:'',place:'',time:'',...item},i));
        forms.push({lang,id,task,instructions,rows});
    }
    const task='You arranged to collect something this afternoon. Listen in order, once per clip. After each one, write where and when you would go, using any language. What did you hear that led you to that plan? Mark anything unclear. Wait until you have both answers before replaying.';
    const route=(text,{place,time},meaning)=>({text,place:names[place],time:clocks[time],meaning});
    for (const place of sites) for(const time of times) for(const change of ['time','place']) {
        const plan={place,time};
        const key=changeKey({plan,change});
        form('plan',task,[
            route(meeting(lang,plan),plan,'original arrangement'),
            route(lines[key][0],dropoff({plan,change}),lines[key][1])
        ]);
    }
    const ask='Each clip is a separate message between friends. Write what you heard and what you would reply or do next, in any language. Indicate uncertainty before replaying.';
    const note=k=>({text:lines[k][0],meaning:lines[k][1]});
    for(const ids of [
        ['market','collect','where','hours','checkTime'],
        ['library','checkPlace','stops','offer','garden'],
        ['new','place','time','clarify','display']
    ]) form('talk',ask,ids.map(note));
    const when=times.map(time=>({text:meeting(lang,{time}),time:clocks[time],meaning:'time only'}));
    const where=sites.map(place=>({text:meeting(lang,{place}),place:names[place],meaning:'place only'}));
    form('brief','Listen once per message. Write what you heard and which details it gives you. Each message stands alone. Note uncertainty before replaying.',[...when,...where]);
    const lists=lang==='fr'
        ?[['ramené','passant','adresses','deux horaires','différentes'],
            ['retrouvé','passes','horaires','deux adresses','différents']]
        :[['llevé','direcciones','distintas','volarlo','lugar'],
            ['pasas','horarios','distintos','mostrarlo','temprano']];
    for(const parts of lists) form('words',
        'Write each word or fragment you hear. '+(lang==='fr'?'Note any consonant you hear at the end or between words. ':'Mark the strongest syllable if you can tell. ')+
        'If different spellings would sound alike, include any that fit. Note uncertainty before replaying.',
        parts.map(text=>({text,meaning:'isolated word or fragment'})));
    return forms;
}

export function makeKiteReview(base) {
    return writeForms(mkdtempSync(join(base,'kite-')),['fr','es'].flatMap(kiteForms),{
        guide:'docs/KITE.md',
        keyColumns:['version','code','intended_text','meaning','destination','clock','clip_sha256'],
        answer:row=>[row.text,row.meaning,row.place,row.time,row.sha256],
        fields:({task,lang})=>['version','code','first_hearing',
            ...task==='plan'?['where','when']:task==='words'?[lang==='fr'?'consonants':'prominence']:['response'],
            'uncertain','after_replay','audio_issue']
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    console.log('Materials created in',makeKiteReview(process.argv[2]??process.cwd()));
    console.log('Give each listener one folder. Keep the answer key and guide separate.');
}
