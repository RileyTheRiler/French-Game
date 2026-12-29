// Give listeners the information a real addressee has (who is speaking),
// while keeping the script and the intended recipient in a separate key.
import { mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { firstWords } from '../src/learning/data/first.js';
import { family } from '../src/learning/data/family.js';
import { ordered, reviewCatalog, writeForms } from './listening-review.mjs';

export function bookForms(lang) {
    const { record }=reviewCatalog(lang);
    const script=family[lang];
    const lists=[];
    function sheet(letter,task,cards,instructions) {
        const id=lang+'-book-'+letter;
        const rows=ordered(cards,id).map((trial,i)=>record(id,{voice:'A',speaker:'',...trial},i));
        lists.push({lang,id,task,rows,instructions});
    }
    // Split redundant sentence frames. A listener need not anticipate the
    // next four questions or hear the isolated words before identifying them.
    const pictures=firstWords(lang);
    for (const [index,letter] of ['a','b'].entries()) {
        const items=pictures.filter((_,i)=>i%2===index);
        sheet(letter,'picture',items.map(({answer,meaning})=>({
            speaker:'Mum', text:script.question(answer), target:meaning, intent:'asks who gets it'
        })),'Mum cannot see the book you are holding. Listen to each message once. Write what you think she said and what you would look for in the book. Use any language. Mark uncertainty before replaying.');
    }
    const tell=[
        {speaker:'Mum',text:script.mum.answer,target:'Mum',intent:'names recipient'},
        {speaker:'Helper',text:script.mum.reply,target:'Mum',intent:'names recipient'},
        {speaker:'Mum',text:script.baby.answer,target:'baby',intent:'names recipient'}
    ];
    const check=[
        {speaker:'Helper',text:script.me.check,target:'helper',intent:'checks recipient'},
        {speaker:'Helper',text:script.mum.check,target:'Mum',intent:'checks recipient'},
        {speaker:'Helper',text:script.baby.check,target:'baby',intent:'checks recipient'},
        {speaker:'Helper',text:script.ask,target:'unspecified',intent:'asks who gets it'}
    ];
    const task='Mum and another adult are putting pictures in a baby’s book. They are talking to each other. The label says who is speaking. Each line stands alone. Listen once. Write what you heard and who the picture might be for. Say if the line leaves it open. Include any uncertainty before replaying.';
    sheet('c','person',tell,task);
    sheet('d','person',check,task);
    const repair=['mum','baby'].flatMap(person=>['yes','no'].map(type=>({
        speaker:'Mum',text:script[person][type],target:person==='mum'?'Mum':'baby',
        intent:type==='yes'?'agrees':'corrects'
    })));
    sheet('e','repair',repair,'Mum is speaking to a helper. Each line is a separate reply to a suggestion about a picture. Play each line once. Write what you heard, whether Mum agrees and who she wants to have the picture. Use your own words. Mark uncertainty before replaying.');
    const words=lang==='fr'?['toi','moi','tu','lui','me','vous','le','qui']:['ti','mí','tú','le','me','te','ella','lo'];
    sheet('f','words',words.map(text=>({text,target:'',intent:'isolated word'})),
        'Play each recording once and write what you heard. Give more than one spelling if they fit the same sound. Note any uncertainty before replaying.');
    return lists;
}

export function makeBookReview(base) {
    const extra={picture:['picture'],person:['possible_recipient'],repair:['agrees','recipient'],words:[]};
    return writeForms(mkdtempSync(join(base,'picture-book-')),['fr','es'].flatMap(bookForms),{
        guide:'docs/PICTURE_BOOK.md',
        keyColumns:['version','code','speaker','intended_text','target','intent','clip_sha256'],
        answer:row=>[row.speaker,row.text,row.target,row.intent,row.sha256],
        fields:({task})=>['version','code','first_hearing',...extra[task],'uncertain','after_replay','audio_issue']
    });
}
if (process.argv[1] && fileURLToPath(import.meta.url)===resolve(process.argv[1])) {
    console.log('Materials created in',makeBookReview(process.argv[2]??process.cwd()));
    console.log('Use one folder per listener. Keep the key and Read first.md with the coordinator.');
}
