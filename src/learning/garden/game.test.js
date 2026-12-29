import { expect, it } from 'vitest';
import { startGarden, shownAt, visit, positionOf } from './game';
import { gardenWords, gardenLines, objects, places } from './lines';
import { askFor, tellLina } from './messages';
import locations from './locationReports.json';
import later from '../growth/laterReports.json';
import { phraseTokens } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import { readFileSync } from 'node:fs';

const layouts=objects.flatMap(a=>objects.filter(b=>a!==b).map(b=>({
    seat:a,below:b,tree:objects.find(c=>c!==a && c!==b)
})));
const act=(state,type,place)=>visit(state,{type,place});

it('lets each toy appear once in three games independently of the choice of where to hide it',()=>{
    for (const num of [0,.12,.41,.87,.99999]) {
        let queue=[];
        const seen=[];
        for(let i=0;i<3;i++){
            const state=startGarden(()=>num,queue);
            seen.push(state.target);
            expect(Object.values(state.visible).sort()).toEqual([...objects].sort());
            expect(Object.values(state.concealed).sort()).toEqual([...objects].sort());
            expect([...state.options].sort()).toEqual([...places].sort());
            queue=state.remaining;
        }
        expect(seen.sort()).toEqual([...objects].sort());
    }
});

it('checks 648 journeys through the pictures, including a different return object and every repair',()=>{
    let count=0;
    for(const target of objects) for(const visible of layouts) for(const concealed of layouts) {
        const state={...startGarden(),visible,concealed,target};
        const pick=positionOf(visible,target);
        const goal=positionOf(concealed,target);
        const wrong=act(state,'point',places.find(p=>p!==pick));
        expect(wrong.phase).toBe('point');
        expect(places.map(p=>shownAt(wrong,p))).toEqual(Object.values(visible));
        const named=act(wrong,'point',pick);
        expect(named.phase).toBe('named');
        const ask=act(named,'hide-again');
        expect(places.map(p=>shownAt(ask,p))).toEqual([null,null,null]);
        expect(act(ask,'look',goal)).toBe(ask);
        let search=visit(ask,{type:'ask',guided:true});
        expect(search.guided).toBe(true);
        for(const place of places.filter(p=>p!==goal)){
            search=act(search,'look',place);
            expect(search.phase).toBe('search');
            expect(shownAt(search,place)).toBe(concealed[place]);
            expect(act(search,'look',place)).toBe(search);
        }
        const found=act(search,'look',goal);
        expect(found.phase).toBe('found');
        expect(visit(found,{type:'choose',object:target})).toBe(found);
        for(const object of objects.filter(id=>id!==target)) for (const spot of places) {
            const hide=visit(found,{type:'choose',object});
            expect(hide.phase).toBe('hide');
            const hidden=act(hide,'hide',spot);
            expect(places.map(p=>shownAt(hidden,p)).filter(Boolean)).toEqual([object]);
            expect(visit(hidden,{type:'move'})).toEqual(hide);
            expect(act(hidden,'tell','on or under')).toBe(hidden);
            for (const place of places.filter(p=>p!==spot)) {
                const missed=act(hidden,'tell',place);
                expect(missed).toMatchObject({phase:'direct',attempt:place,spot});
                expect(act(missed,'tell',spot)).toMatchObject({phase:'together',attempt:spot,spot,selected:object});
                expect(hidden.attempt).toBeNull();
            }
            count++;
        }
    }
    expect(count).toBe(648);
});

for(const lang of ['fr','es']){
    const words=gardenWords(lang);
    const {items,reports}=locations[lang];
    it(lang+' · the object and location marks have the same valid denominator',()=>{
        expect(reports).toEqual(later[lang].reports);
        for (const id of objects) {
            const row=items[id];
            expect(row.said).toEqual(later[lang].items[id].said);
            expect(words.noun(id)).toContain(row.word);
            for(const age of [18,24,30]){
                for(const [mark,key] of [['point','withPlace'],['ask','withQuestion']]){
                    const joint=row[key][age];
                    expect(joint).toBeLessThanOrEqual(Math.min(row.said[age],items[mark].said[age]));
                    expect(joint).toBeGreaterThanOrEqual(Math.max(0,row.said[age]+items[mark].said[age]-reports[age]));
                }
            }
        }
    });

    it(lang+' · the actors understand every model and check who it belongs to',()=>{
        for (const id of objects) {
            for(const form of [words.mine,words.bare,words.noun,words.want]){
                expect(askFor(lang,id,form(id)).status).toBe('named');
                expect(askFor(lang,id,form(objects.find(other=>other!==id))).status).toBe('other');
            }
            expect(askFor(lang,id,words.callAsk).status).toBe('asked');
            expect(askFor(lang,id,words.ask).status).toBe('asked');
            expect(askFor(lang,id,words.question(id)).status).toBe('asked');
            for(const other of objects.filter(item=>item!==id)){
                expect(askFor(lang,id,words.question(other)).status).toBe('other');
                expect(tellLina(lang,id,words.report(other,'seat')).status).toBe('other');
            }
            for(const place of places) {
                for(const text of [words.report(id,place),words.tell(place)]) {
                    expect(tellLina(lang,id,text)).toEqual({status:'sent',place});
                    expect(tellLina(lang,id,text.toUpperCase().replace('’',"'"))).toEqual({status:'sent',place});
                }
            }
        }
    });

    it(lang+' · can inspect and hear each group in every sentence',()=>{
        const {clips}=JSON.parse(readFileSync('src/learning/data/'+lang+'-speech.json'));
        for (const phrase of gardenLines(lang)) {
            expect(clips[phrase.toLowerCase()],phrase).toBeDefined();
            for (const {word,next} of phraseTokens(phrase)) {
                const reading=analyzeWord(word,lang,next);
                expect(reading.parts.map(part=>part.letters).join('').toLowerCase()).toBe(word.toLowerCase());
                expect(reading.approximate,word).toBeFalsy();
                expect(clips[word.toLowerCase()],word).toBeDefined();
                if (reading.link||reading.muted) {
                    const pair=(word+' '+next).toLowerCase();
                    expect(clips[pair],pair).toBeDefined();
                }
            }
        }
    });
}

it('allows common variants but checks the accent on a one-word question',()=>{
    expect(askFor('fr','ball','Il est où, le ballon ?').status).toBe('asked');
    expect(askFor('es','bear','¿En dónde está el osito?').status).toBe('asked');
    expect(askFor('fr','ball','ou').status).toBe('accent');
    expect(askFor('es','book','donde').status).toBe('accent');
    expect(tellLina('es','book','Detras del arbol')).toEqual({status:'marks',place:'tree',correction:'detrás, árbol'});
    expect(tellLina('es','book','está bajo el banco')).toEqual({status:'sent',place:'below'});
    expect(tellLina('fr','book',"Regarde derrière l'arbre !")).toEqual({status:'sent',place:'tree'});
});

it('waits when the player negates a location, gives alternatives or asks a different question',()=>{
    for (const [lang,inputs] of [
        ['es',['No está en la banca','En la banca o detrás del árbol','debajo','¿Quién?','ni encima de la banca']],
        ['fr',["Ce n’est pas sur le banc",'sur ou sous le banc','sur le banc, non, dessous','Là-bas','Où est Lina ?']]
    ]) {
        for (const text of inputs) {
            expect(askFor(lang,'ball',text).status).toBe('unknown');
            expect(tellLina(lang,'ball',text)).toEqual({status:'unknown'});
        }
    }
});

it('points out just the misspelled words, even when a different model has no verb',()=>{
    expect(askFor('es','book','¿Donde esta mi libro?')).toEqual({status:'accent',correction:'dónde, está'});
    expect(askFor('es','book','¿Dónde esta el libro?')).toEqual({status:'accent',correction:'está'});
    expect(askFor('es','ball','¿Dónde, mama?')).toEqual({status:'accent',correction:'mamá'});
    expect(tellLina('es','book','Esta bajo el banco.')).toEqual({status:'marks',place:'below',correction:'está'});
    expect(tellLina('fr','book',"Derriere l'arbre.")).toEqual({status:'marks',place:'tree',correction:'derrière'});
});
