import { describe, expect, it } from 'vitest';
import { courses } from '../course';
import { initialProfile, DAY, checkAnswer, normalize, record, spellingChanges } from '../model';
import { validProfile } from '../storage';
import { analyzeWord } from '../../pronunciation/analyze';
import { phraseTokens } from '../../pronunciation/tokenize';
import { notes, spellingLines } from './notes';
import { names, spellingPatterns } from './patterns';
import { manifest } from '../speechPacks';

function typed(profile,item,input,now=1,assisted=false) {
    const match=checkAnswer(item,input);
    return record(profile,item,{input,match,correct:match==='correct',assisted},now);
}

for(const lang of ['fr','es']) {
    const course=courses[lang];
    describe(lang+' spelling in context',()=>{
        it('offers a whole scene for each recommendation and maps every word and link to a recording',async()=>{
            const {clips}=await manifest(lang);
            expect(notes[lang].map(note=>note.focus).sort()).toEqual(Object.keys(names[lang]).sort());
            expect(new Set(notes[lang].map(note=>note.id)).size).toBe(notes[lang].length);
            for(const note of notes[lang]) {
                expect(note.turns).toHaveLength(4);
                for(const turn of note.turns) {
                    expect(turn.answer).toMatch(/^\p{L}+$/u);
                    expect(turn.text).not.toMatch(/[[\]]/);
                    expect(turn.text).toBe(turn.before+turn.answer+turn.after);
                    expect(checkAnswer(turn,turn.answer.toUpperCase().normalize('NFD'))).toBe('correct');
                    if(turn.other) expect(checkAnswer(turn,turn.other)).toBe('accent');
                }
            }
            for(const line of spellingLines(lang)) {
                expect(clips[line.toLowerCase()],line).toBeDefined();
                for(const {word,next} of phraseTokens(line)) {
                    const read=analyzeWord(word,lang,next);
                    expect(read.approximate,word).toBe(false);
                    expect(clips[word.toLowerCase()],word).toBeDefined();
                    if(read.link||read.muted) expect(clips[(word+' '+next).toLowerCase()],line).toBeDefined();
                }
            }
        });

        it('counts separate model words on different cards and clears them only after a delayed success',()=>{
            const pairs=lang==='fr'?[['bakery-recall-2','le cafe'],['meet-recall-3','le prenom']]:
                [['meet-recall-5','hasta manana'],['meet-fix-0','Tengo ocho anos.']];
            const [[first,one],[second,two]]=pairs.map(([id,text])=>[course.index[id],text]);
            let p=typed(initialProfile(),first,one);
            p=typed(p,first,one,2);
            expect(spellingPatterns(course,p)).toEqual([]);
            p=typed(p,second,two,3,true);
            expect(spellingPatterns(course,p)).toEqual([]);
            p=typed(p,second,two,4);
            expect(validProfile(p)).toBe(true);
            expect(JSON.stringify(p)).not.toContain(one);
            expect(JSON.stringify(p)).not.toContain(two);
            const [group]=spellingPatterns(course,p);
            expect(group.key).toBe(lang==='fr'?'acute':'enye');
            expect(group.cards).toBe(2);
            expect(group.words).toEqual(lang==='fr'?['café','prénom']:['mañana','años']);
            p=typed(p,first,first.answer,5);
            expect(spellingPatterns(course,p)).toEqual([group]);
            p=typed(p,first,first.answer,5+DAY,true);
            expect(spellingPatterns(course,p)).toEqual([group]);
            p=typed(p,first,first.answer,5+2*DAY);
            expect(p.records[first.id].markTargets).toBeUndefined();
            expect(spellingPatterns(course,p)).toEqual([]);
        });

        it('requires both more than one word and more than one unresolved card',()=>{
            const cards=lang==='fr'?['directions-recall-2','directions-recall-3']:['meet-recall-5','time-recall-1'];
            let p=initialProfile();
            for(const id of cards) {
                const item=course.index[id];
                p=typed(p,item,item.answer.normalize('NFD').replace(/\p{M}/gu,''));
            }
            expect(spellingPatterns(course,p)).toEqual([]);
            const entry=p.records[cards[0]];
            entry.markTargets=[{},null,{word:'bogus',to:'á'}];
            expect(spellingPatterns(course,p)).toEqual([]);
            delete entry.markTargets;
            expect(validProfile(p)).toBe(true);
            expect(spellingPatterns(course,p)).toEqual([]);
        });
    });
}

it('groups interrogatives separately and leaves unseen wording and single sentences unclassified',()=>{
    const course=courses.es;
    const location=course.index['directions-everyday-0'];
    const price=course.index['bakery-everyday-1'];
    let p=typed(initialProfile(),location,'Donde esta el parque');
    expect(spellingPatterns(course,p)).toEqual([]);
    p=typed(p,price,'¿Me dice el precio?');
    expect(p.records[price.id].markTargets).toBeUndefined();
    p=typed(p,price,'Cuanto cuesta este pan');
    expect(spellingPatterns(course,p).map(g=>g.key)).toEqual(['question']);
});

it('accepts the 1990 French variants while preserving distinctions in meaning and grammatical form',()=>{
    for(const [id,input] of [['bakery-everyday-1','Combien coute ce pain ?'],['bakery-everyday-1','Ce pain coute combien ?'],['press-recall-5','de source sure']]) {
        const card=courses.fr.index[id];
        expect(normalize(card.answer)).not.toEqual(normalize(input));
        expect(checkAnswer(card,input)).toBe('correct');
        expect(spellingChanges(card,input)).toEqual([]);
    }
    for(const [answer,other] of [['sûr','sur'],['supprimât','supprimat'],['tâche','tache'],['à','a']]) {
        expect(checkAnswer({answer},other)).toBe('accent');
    }
});

it('shows the connecting t on est before the checked vowels but keeps the s silent',()=>{
    for(const next of ['ouvert','à','au-dessus','en','arrivée']) {
        const reading=analyzeWord('est','fr',next);
        expect(reading.ipa).toBe('ɛt');
        expect(reading.parts.map(part=>part.sound)).toEqual(['ɛ','','t']);
    }
    for(const next of [undefined,'huit','onze','prêt','loin']) expect(analyzeWord('est','fr',next).ipa).toBe('ɛ');
});
