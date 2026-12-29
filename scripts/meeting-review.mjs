// Listen without the text or answer choices. Give a listener one of the
// six folders. Keep the other orders and the coordinator's key separate.
import { mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { correctionCases } from '../src/learning/picnic/corrections.js';
import { ordered, reviewCatalog, writeForms } from './listening-review.mjs';

const clock={two:'14:00',three:'15:00',four:'16:00',five:'17:00'};
const instructions='A friend has sent you a message about meeting this afternoon. For each recording, listen once. Write where you would go and at what time. Did they rule anything out? Write what you heard in any language. Use ? if unsure. Keep your first answer if you replay. Skip anything or stop at any time.';

export function meetingForms(lang){
    const {record}=reviewCatalog(lang);
    const cases=correctionCases(lang);
    // The picnic and kite both offer the market at five. Keep all six
    // recordings of that outcome on separate forms. Each row indexes six
    // different plans in the fixed speech catalog. The matching form
    // reverses the wording of every item, then shuffles the listening order.
    const groups=[
        [0,2,9,4,10,17],   // library, bakery, market, bakery, station, park
        [1,3,11,6,12,15],  // market, bakery, station, market, station, park
        [5,8,13,7,14,16]   // bakery, market, station, market, park, park
    ];
    const sets=groups.flatMap(group=>[0,1].map(reverse=>group.map((index,j)=>{
        const {scene,target,old,lines}=cases[index];
        const i=(j+reverse)%2;
        return {
            scene,place:target.place,time:clock[target.time],excluded:clock[old]??old,
            order:i?'rejected first':'accepted first',text:lines[i],voice:'A'
        };
    })));
    return sets.map((set,j)=>{
        const id=lang+'-plan-'+(j+1);
        const rows=ordered(set,id).map((trial,k)=>record(id,trial,k));
        return {id,lang,rows,instructions};
    });
}

export function makeMeetingReview(parent) {
    return writeForms(mkdtempSync(join(parent,'meeting-review-')),['fr','es'].flatMap(meetingForms),{
        keyColumns:['version','code','scene','place','time','excluded','order','recording','clip_sha256'],
        answer:r=>[r.scene,r.place,r.time,r.excluded,r.order,r.text,r.sha256],
        fields:()=>['version','code','first_place','first_time','ruled_out','uncertainty','after_replay','audio_notes'],
        guide:'docs/MEETING_REVIEW.md'
    });
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
    console.log(makeMeetingReview(process.argv[2]??process.cwd()));
}
