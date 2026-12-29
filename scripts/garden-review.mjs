// Keep the meaning of each recording in the coordinator key.
// Someone who heard the isolated words first would know which toys to expect.
import { mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gardenWords, objects, places, locationNames } from '../src/learning/garden/lines.js';
import { ordered, reviewCatalog, writeForms } from './listening-review.mjs';

export function gardenForms(lang) {
    const words=gardenWords(lang);
    const { record }=reviewCatalog(lang);
    const lists=[];
    function sheet(task,trials,instructions) {
        const id=lang+'-garden-'+String(lists.length+1);
        const rows=ordered(trials,id).map((trial,i)=>record(id,{voice:'A',item:'',location:'',...trial},i));
        lists.push({lang,id,task,rows,instructions});
    }
    // Each list contains one short direction. Repeat a toy and a place so
    // that the last answer cannot be inferred by process of elimination.
    for (let i=0;i<3;i++) {
        const a=objects[i],b=objects[(i+1)%3];
        const first=places[i],next=places[(i+1)%3],last=places[(i+2)%3];
        const sentence=(id,spot)=>({
            text:words.report(id,spot),item:words.name(id),location:locationNames[spot],intent:'reports location'
        });
        sheet('look',[
            sentence(a,first),sentence(a,next),sentence(b,first),
            {text:words.tell(last),location:locationNames[last],intent:'directs'}
        ],'Someone is helping you find things outside. Each clip is a separate message. Listen once. Write what you heard, what you would look for and where. If a detail is missing, leave it open. Items and places may repeat. Use your own words in any language. Mark uncertainty before replaying.');
    }
    // Rotate cues and questions. No participant needs to hear a statement
    // mentioning the same toy before deciding what a speaker is asking for.
    const functions=[['cue','asks about seeing'],['identify','identifies'],['question','asks where']];
    for(let i=0;i<3;i++) {
        const questions=objects.map((id,j)=>{
            const [kind,intent]=functions[(i+j)%3];
            return {text:words[kind](id),item:words.name(id),intent};
        });
        sheet('talk',questions,'A family is outside. Each message stands alone. Listen once, write what you heard and what the person might want you to do next. Mark anything unclear before a replay.');
    }
    const requests=[['bare','names'],['noun','names with article'],['mine','claims'],['want','requests']];
    for(let i=0;i<2;i++) {
        const trials=objects.flatMap((id,j)=>requests.filter((_,k)=>(j+k)%2===i)
            .map(([kind,intent])=>({text:words[kind](id),item:words.name(id),intent})));
        sheet('brief',trials,'Listen once to each word or short message from a family. Write the words you heard and what they might mean. Include any small words at the start. Several interpretations can fit. Mark uncertainty before listening again.');
    }
    const calls=[
        {text:words.point,intent:'points out'},
        {text:words.callAsk,intent:'asks Mum where'},
        {text:words.empty,intent:'cannot see it'}
    ];
    const answers=[
        {text:words.ask,intent:'asks where'},
        {text:words.callPoint,intent:'calls Mum’s attention'},
        {text:words.found,intent:'found it'}
    ];
    for(const group of [calls,answers]) sheet('call',group,
        'You are looking for something together. Listen once to each separate message. Write what you heard, what the person is doing or asking, and who they are speaking to if you can tell. Note uncertainty before replaying.');
    const fragments=lang==='fr'?['l’ai','je','le','vois']:['está','dónde','la','aquí'];
    sheet('words',fragments.map(text=>({text,intent:'isolated fragment'})),
        'Write what you heard on first hearing. Some items are pieces of longer messages. Several spellings may fit the sounds. Mark any uncertainty before a second listen.');
    return lists;
}

export function makeGardenReview(base) {
    return writeForms(mkdtempSync(join(base,'garden-')),['fr','es'].flatMap(gardenForms),{
        guide:'docs/GARDEN.md',
        keyColumns:['version','code','intended_text','item','location','intent','clip_sha256'],
        answer:row=>[row.text,row.item,row.location,row.intent,row.sha256],
        fields:({task})=>['version','code','first_hearing',
            ...task==='look'?['what','where']:task==='words'?[]:['meaning'],
            'uncertain','after_replay','audio_issue']
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    console.log('Materials created in',makeGardenReview(process.argv[2]??process.cwd()));
    console.log('Give each listener one folder. Keep the answer key and guide separate.');
}
