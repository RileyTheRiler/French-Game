import { readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { forms, makeVocabularyReview, readSheet, summarize } from '../scripts/vocabulary-review.mjs';
import { courses } from '../src/learning/course';
import { articleCue } from '../src/learning/recallCue';

function fill(form,answers) {
    return form.sheet.split('\n').map((line,i)=>{
        if(!answers[i]) return line;
        return [...line.split('\t').slice(0,6),...answers[i]].join('\t');
    }).join('\n');
}

for(const lang of ['fr','es']) {
    it(lang+' forms sample one word per mission and all of the word recall cards exactly once',()=>{
        const lists=forms.filter(form=>form.lang===lang);
        const vocabulary=courses[lang].bank.filter(card=>card.kind==='recall');
        expect(lists).toHaveLength(6);
        expect(lists.flatMap(list=>list.items.map(item=>item.card)).sort()).toEqual(vocabulary.map(item=>item.id).sort());
        for(const form of lists) {
            const units=form.items.map(item=>courses[lang].index[item.card].unit);
            expect(new Set(units).size).toBe(24);
            expect(readSheet(form.sheet).every(row=>row.match===null && row.judgment==='skipped')).toBe(true);
            const answers={};
            for(const [i,item] of form.items.entries()) {
                const card=courses[lang].index[item.card];
                expect([item.answer,...item.also]).toEqual([card.answer,...card.also]);
                expect(item.fields.slice(-2)).toEqual([card.meaning,articleCue(card.answer)??'']);
                for(const other of item.also) expect(articleCue(other)).toBe(articleCue(card.answer));
                answers[i+1]=[item.also.at(-1)??card.answer,'valid'];
            }
            const result=readSheet(fill(form,answers));
            expect(result.every(row=>row.match==='correct' && row.judgment==='valid')).toBe(true);
        }
    });
}

it('keeps the key separate from the reviewer sheets, with stable codes and empty input columns',()=>{
    const directory=makeVocabularyReview(tmpdir());
    try {
        expect(readdirSync(directory)).toHaveLength(13);
        const key=readFileSync(join(directory,'coordinator-key.tsv'),'utf8').trimEnd().split('\n');
        expect(key).toHaveLength(289);
        for(const form of forms) {
            const file=readFileSync(join(directory,form.id+'.tsv'),'utf8');
            expect(file).toBe(form.sheet);
            const lines=file.split('\n');
            for(const [i,item] of form.items.entries()) {
                expect(lines[i+1].split('\t')).toEqual([form.version,...item.fields,'','']);
                expect(key.some(line=>line.startsWith([form.version,item.code,item.card,item.level,item.answer].join('\t')))).toBe(true);
            }
        }
    } finally { rmSync(directory,{recursive:true,force:true}); }
});

it('reports decisions in each language, counting uncertain, unrated and skipped responses separately',()=>{
    // Synthetic labels intentionally conflict with the answer key in two rows.
    const fr=forms.find(form=>form.id==='fr-1');
    const es=forms.find(form=>form.id==='es-1');
    const first=fill(fr,{1:['le pain','invalid'],2:['Merci !','valid'],3:['a droite','uncertain'],4:['private draft','']});
    const second=fill(es,{1:['EL PAN.','valid'],2:['GRACIAS','valid'],3:['derecho','valid'],4:['sin sentido','invalid']});
    const results=[...readSheet('\uFEFF'+first.replaceAll('\n','\r\n')),...readSheet(second)];
    expect(JSON.stringify(results)).not.toContain('private draft');
    const {counts,disagreements}=summarize(results);
    expect(counts).toEqual(expect.arrayContaining([
        {lang:'fr',judgment:'skipped',rows:20,accepted:0,accent:0,different:0},
        {lang:'fr',judgment:'uncertain',rows:1,accepted:0,accent:1,different:0},
        {lang:'fr',judgment:'unrated',rows:1,accepted:0,accent:0,different:1},
        {lang:'es',judgment:'valid',rows:3,accepted:2,accent:0,different:1},
        {lang:'es',judgment:'invalid',rows:1,accepted:0,accent:0,different:1},
    ]));
    expect(disagreements).toEqual([
        {code:'fr-1-01',judgment:'invalid',match:'correct'},
        {code:'es-1-03',judgment:'valid',match:'different'}
    ]);
});

it('rejects stale versions, mixed or repeated prompts, missing rows, damaged cells and ambiguous labels',()=>{
    const form=forms[0];
    const lines=form.sheet.split('\n');
    for(const text of [
        form.sheet.replace(form.version,'other'),form.sheet.replace(lines[2],lines[1]),
        form.sheet.replace('bakery','station'),lines.slice(0,-2).join('\n'),
        form.sheet.replace(lines[4],forms[1].sheet.split('\n')[4]),
        fill(form,{2:['Merci','yes']}),fill(form,{1:['','invalid']}),
        fill(form,{1:['a\tb','valid']}),fill(form,{1:['x'.repeat(321),'valid']})
    ]) expect(()=>readSheet(text)).toThrow();
});
