import { describe, expect, it } from 'vitest';
import { recallNotes } from './data/recallNotes';
import { notePhrases } from './lessonNotes';
import { courses } from './course';
import { normalize, checkAnswer, record, initialProfile, DAY } from './model';
import { analyzeWord } from '../pronunciation/analyze';
import { phraseTokens } from '../pronunciation/tokenize';
import { manifest } from './speechPacks';

for(const [lang,course] of Object.entries(courses)) {
    const vocabulary=course.bank.filter(card=>card.kind==='recall');
    describe(lang+' vocabulary choices',()=>{
        it('offers distinct accepted forms with speech and a sound guide for each word',async()=>{
            const {clips}=await manifest(lang);
            expect(vocabulary.length).toBe(144);
            for(const item of vocabulary) {
                const forms=[item.answer,...item.also];
                expect(new Set(forms.map(normalize)).size,item.id).toBe(forms.length);
                for(const phrase of forms) {
                    const value=phrase.toLowerCase();
                    expect(Object.hasOwn(clips,value),phrase).toBe(true);
                    expect(checkAnswer(item,phrase.toUpperCase().normalize('NFD')+'!')).toBe('correct');
                    for(const {word,next} of phraseTokens(value)) {
                        const result=analyzeWord(word,lang,next);
                        expect(result.approximate,word).toBe(false);
                        expect(result.parts.map(part=>part.letters).join('')).toBe(word);
                        expect(Object.hasOwn(clips,word),word).toBe(true);
                        if(result.link || result.muted) expect(Object.hasOwn(clips,word+' '+next),phrase).toBe(true);
                    }
                }
            }
        });

        it('accepts a train ticket and a full phrase for facing a challenge without accepting an unrelated item',()=>{
            const ticket=course.index['train-recall-4'];
            const phrase=course.index['interview-recall-5'];
            for(const answer of lang==='fr'?['le billet','le billet de train']:['el billete','el boleto de tren','el pasaje de tren']) {
                expect(checkAnswer(ticket,answer)).toBe('correct');
            }
            expect(checkAnswer(ticket,lang==='fr'?'le train':'el tren')).toBe('different');
            expect(checkAnswer(phrase,lang==='fr'?'faire face à un défi':'hacer frente a un reto')).toBe('correct');
            expect(checkAnswer(phrase,lang==='fr'?'faire face à un defi':'hacer frente a un desafio')).toBe('accent');
        });

        it('keeps an explicit comparison out of normal and delayed evidence, including a listed answer',()=>{
            const card=course.index['train-recall-4'];
            const initial=record(initialProfile(),card,{correct:true},123);
            const due=initial.records[card.id].srs.dueDate;
            for(const correct of [true,false]) {
                const next=record(initial,card,{review:true,assisted:true,correct,reason:'compare',input:'Private reply'},Math.max(123+DAY,due));
                expect(next.recent).toEqual(initial.recent);
                expect(next.records[card.id]).toMatchObject({attempts:1,correct:1,assisted:1,misses:0,latest:'guided'});
                expect(next.reviewChecks[0]).toMatchObject({format:'written',outcome:'compare'});
                expect(JSON.stringify(next)).not.toContain('Private reply');
            }
        });
    });
}

it('keeps stress variants specific to the Spanish rhetoric term',()=>{
    const item=courses.es.bank.find(card=>card.answer==='una lítote');
    for(const answer of ['una lítote','una litote','una lítotes','una litotes']) {
        expect(checkAnswer(item,answer)).toBe('correct');
    }
    const cafe=courses.es.bank.find(card=>card.answer==='el café');
    expect(checkAnswer(cafe,'el cafe')).toBe('accent');
});

for(const lang of ['fr','es']) {
    it(lang+' comparisons belong to the right card and contain recorded examples',async()=>{
        const {clips}=await manifest(lang);
        const vocabulary=courses[lang].bank.filter(card=>card.kind==='recall');
        for(const [term,note] of Object.entries(recallNotes[lang])) {
            expect(vocabulary.filter(item=>item.answer===term),term).toHaveLength(1);
            const phrases=notePhrases(note);
            expect(phrases.length).toBeGreaterThanOrEqual(2);
            for(const phrase of phrases) {
                expect(Object.hasOwn(clips,phrase.toLowerCase()),phrase).toBe(true);
                for(const {word} of phraseTokens(phrase)) {
                    expect(Object.hasOwn(clips,word.toLowerCase()),word).toBe(true);
                }
            }
        }
    });
    it(lang+' distinguishes a right turn and continuing straight ahead',()=>{
        const right=courses[lang].index['directions-recall-2'];
        const ahead=courses[lang].index['directions-recall-4'];
        const words=lang==='fr'?['tout droit']:['todo recto','todo derecho','recto','derecho'];
        for(const word of words) {
            expect(checkAnswer(right,word)).toBe('different');
            expect(checkAnswer(ahead,word)).toBe('correct');
        }
        expect(checkAnswer(ahead,right.answer)).toBe('different');
    });
}
