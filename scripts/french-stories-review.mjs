// Compare the two speakers without giving the same listener two takes
// of one sentence. Test the meaning of messages on separate forms.
import {mkdtempSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ordered,reviewCatalog,writeForms} from './listening-review.mjs';
import {stops} from '../src/games/SentenceBuilder/scenarios.js';
import {album,albumLines} from '../src/data/album.js';
import {storyLines} from '../src/data/stories.js';

// Isolated readings and links added for the three activities. Include
// familiar short words alongside these, away from their full sentences.
const words = [
    'touristes','vois-je',"s'envole",'chère',"j'espère",'Pierre',
    'envoie-moi','Seine','longe','d’aujourd’hui','portrait','roi',
    'sombre','d’Orsay','voulais','défilé','on était','boutique',
    'surprise','nous attendent','allons à','rue','pain','café'
];

export function frenchStoryForms() {
    const {record} = reviewCatalog('fr');
    const forms = [];
    function sheet(id,trials,task='words',instructions) {
        const rows=trials.map((trial,i)=>record(id,{voice:'A',...trial},i));
        forms.push({id,lang:'fr',task,instructions,rows});
    }

    const spoken = stops.flatMap(({turns,recall})=>[...turns.map(t=>t.targetSentence),recall.model]);
    const phrases = ordered(spoken.map(text=>({text})),'fr-speakers');
    for (const [index,letter] of ['a','b'].entries()) {
        const speaker='fr-voices-'+letter;
        const rows=phrases.map(({text},i)=>({text,voice:(i+index)%2?'B':'A'}));
        sheet(speaker,ordered(rows,speaker));
        const pictures='fr-photos-'+letter;
        sheet(pictures,ordered(album.map(({notes,labels},i)=>{
            const choice=(i+index)%2;
            return {text:notes[choice].text,answer:labels[choice]};
        }),pictures),'photo',
        'Lina would like a photo. Listen to each message once. In your own words, write which photo you would send and the detail that helped you decide. Keep your first answer before replaying.');
    }

    for (const [i,{turns,recall}] of stops.entries()) {
        const exchange=recall.evidence.flatMap(id=>{
            const {speaker,targetSentence,reply}=turns.find(t=>t.id===id);
            return [{text:targetSentence,speaker:'Pierre',voice:'B'},{text:reply,speaker}];
        });
        exchange.at(-1).answer=recall.answer;
        sheet('fr-talk-'+(i+1),exchange,'conversation',
            'Play the recordings once in order. Note what you hear for each line. Answer this question on the last row before you replay anything. '+recall.question);
    }

    const reserved = new Set([...spoken,...album.flatMap(item=>item.notes.map(note=>note.text))]);
    const phrasesA = [...new Set([...storyLines(),...albumLines(),...stops.flatMap(stop=>stop.turns.map(t=>t.reply))])];
    const clips=phrasesA.filter(text=>!reserved.has(text)).map(text=>({text}));
    function split(group,items,size) {
        const list=ordered(items,group);
        for(let i=0;i<list.length;i+=size)sheet(group+'-'+(1+i/size),list.slice(i,i+size));
    }
    split('fr-lines',clips,14);
    split('fr-short',words.map(text=>({text})),12);
    return forms;
}

export function makeFrenchStoryReview(base) {
    return writeForms(mkdtempSync(join(base,'french-stories-')),frenchStoryForms(),{
        guide:'docs/FRENCH_STORIES.md',
        keyColumns:['version','code','voice','speaker','intended_text','answer','clip_sha256'],
        answer:row=>[row.voice,row.speaker,row.text.replace(/\s+/gu,' '),row.answer,row.sha256],
        fields:({task})=>['version','code',...(
            task==='photo'?['first_photo','first_clue']:
            task==='conversation'?['first_hearing','answer_on_last_row']:['first_hearing']
        ),'uncertain','after_replay','audio_issue']
    });
}

if(process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    console.log('Review materials created in',makeFrenchStoryReview(process.argv[2]??process.cwd()));
    console.log('Give each listener one folder. Keep the guide and coordinator key private.');
}
