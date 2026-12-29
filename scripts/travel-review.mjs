// Ask for the action in the listener’s own words, without the two
// illustrated choices. Each complete message occurs first on one form.
import {mkdtempSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ordered,reviewCatalog,writeForms} from './listening-review.mjs';
import {travelDesk,travelLines,travelNotes} from '../src/learning/data/travel.js';
import {catalogExamples,soundExamples} from '../src/learning/data/patterns.js';
import {phraseTokens} from '../src/pronunciation/tokenize.js';

function clips(lang) {
    const prior=new Set(catalogExamples[lang]);
    const extra=soundExamples[lang].filter(word=>!prior.has(word));
    const lines=travelLines(lang);
    const models=new Map();
    function add(text) {
        const key=text.toLowerCase();
        if(!models.has(key))models.set(key,{text});
    }
    for(const word of extra) add(word);
    const controls=lang==='fr'?
        ['rayon','rhum','curriculum','sandwichs','sandwiches','s’il vous plaît']:
        ['pan','banco','pingüino','cinco'];
    for(const word of controls)add(word);
    for(const line of lines)for(const {word} of phraseTokens(line))add(word);
    for(const {reply} of travelDesk[lang].plans)add(reply);
    return [...models.values()];
}

export function travelForms(lang) {
    const {record}=reviewCatalog(lang);
    const notes=travelNotes(lang);
    const sheet=(id,items,travel)=>({
        id,lang,travel,rows:items.map((item,i)=>record(id,{...item,voice:'A'},i))
    });
    // Cross the two roles with the two sentence orders. Each listener
    // hears each request once and both sentence orders across two guests.
    const plans=[[0,3],[1,2],[2,1],[3,0]].map((pair,i)=>{
        const id=lang+'-guest-'+'abcd'[i];
        return sheet(id,pair.map(j=>{
            const note=notes[j];
            return {text:note.text,action:note.action,detail:note.detail,
                position:note.text.startsWith(note.ask)?'first':'last'};
        }),true);
    });
    const id=lang+'-clips';
    return [...plans,sheet(id,ordered(clips(lang),id),false)];
}

export function makeTravelReview(base) {
    return writeForms(mkdtempSync(join(base,'travel-review-')),['fr','es'].flatMap(travelForms),{
        guide:'docs/TRAVEL.md',
        keyColumns:['version','code','requested_action','other_detail','request_position','text','clip_sha256'],
        answer:row=>[row.action,row.detail,row.position,row.text,row.sha256],
        fields:({travel})=>['version','code',...(travel?['first_action','first_detail']:['first_hearing']),
            'uncertain','after_replay','audio_issue']
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    const dir=makeTravelReview(process.argv[2]??process.cwd());
    console.log('Review materials created in',dir);
    console.log('Give each listener one folder. Keep the key and Read first.md private.');
}
