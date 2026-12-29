import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { makeReview, reviewLists } from '../scripts/listening-review.mjs';
import { contrastRecordings } from '../src/learning/data/contrasts';

for(const lang of ['fr','es']) {
    it(lang+' review forms cover each prompt once per speaker without giving the same order',()=>{
        const [first,second,context]=reviewLists(lang);
        expect(first.rows.map(row=>row.text)).not.toEqual(second.rows.map(row=>row.text));
        for(const form of [first,second]) {
            expect(form.rows.map(row=>row.text).sort()).toEqual(contrastRecordings(lang).sort());
            const count=form.rows.filter(row=>row.voice==='A').length;
            expect(Math.abs(form.rows.length-2*count)).toBeLessThanOrEqual(1);
        }
        for(const trial of first.rows) {
            const other=second.rows.find(row=>row.text===trial.text);
            expect(other.voice).not.toBe(trial.voice);
            expect(other.sha256).not.toBe(trial.sha256);
        }
        expect(context.rows.length).toBeGreaterThanOrEqual(16);
        expect(new Set(context.rows.map(row=>row.text)).size).toBe(context.rows.length);
    });
}

it('puts a balanced stress check before any Spanish sentence can reveal the word',()=>{
    const {rows}=reviewLists('es')[2];
    const words=rows.slice(0,6);
    expect(words.filter(row=>row.stress===1).map(row=>row.text).sort()).toEqual(['mesa','pícnic','Álex']);
    expect(words.filter(row=>row.stress===2).map(row=>row.text).sort()).toEqual(['café','hotel','menú']);
    expect(rows.slice(6).every(row=>!row.stress&&row.text.includes(' '))).toBe(true);
    expect(rows.slice(6).some(row=>row.text.includes('pícnic'))).toBe(true);
    expect(rows.slice(6).some(row=>row.text.includes('Álex'))).toBe(true);
});

it('keeps target labels in a separate key and includes credits, blank sheets and the exact offline clips',()=>{
    const root=makeReview(tmpdir());
    try {
        const read=(...path)=>readFileSync(join(root,...path),'utf8');
        const key=read('coordinator-key.tsv').trim().split('\n').slice(1);
        const codes=new Map(key.map(line=>{
            const [stamp,code,voice,text,sha]=line.split('\t');
            return [code,{stamp,voice,text,sha}];
        }));
        expect(codes.size).toBe(key.length);
        for(const id of ['fr-1','fr-2','fr-3','fr-4','fr-5','fr-6','fr-7','es-1','es-2','es-3','es-4','es-5','es-6','es-7']) {
            const html=read(id,'listen.html');
            const view=new DOMParser().parseFromString(html,'text/html');
            expect(view.querySelectorAll('script,form,input,[src^="http"]')).toHaveLength(0);
            expect(view.body.textContent).not.toMatch(/Voice [AB]|La palabra es|coordinator-key|intended_text/);
            expect(read(id,'credits.txt')).toBe(readFileSync('public/speech-credits.txt','utf8'));
            const [columns,...blank]=read(id,'responses.tsv').trimEnd().split('\n');
            expect(columns.includes('first_stress')).toBe(id==='es-3');
            expect(columns.includes('heard_boundary')).toBe(id==='fr-7');
            expect(columns.includes('heard_ending')).toBe(id==='es-6');
            expect(view.body.textContent).not.toMatch(/pícnic|Álex|sans alcool|trois heures|tiempo de hoy|intended_boundary|intended_stress/);
            expect(view.body.textContent.includes('stronger on first hearing')).toBe(id==='es-3');
            const clips=[...view.querySelectorAll('section')];
            expect(clips.length).toBe(blank.length);
            for(const [i,section] of clips.entries()) {
                const code=section.querySelector('b').textContent;
                const target=codes.get(code);
                expect(blank[i].trimEnd()).toBe(target.stamp+'\t'+code);
                expect(section.textContent).toBe(code);
                const audio=section.querySelector('audio');
                expect(audio.getAttribute('aria-label')).toBe('Recording '+code);
                const [type,data]=audio.getAttribute('src').split(',');
                expect(type).toBe('data:audio/mpeg;base64');
                const sha=createHash('sha256').update(Buffer.from(data,'base64')).digest('hex');
                expect(sha).toBe(target.sha);
                codes.delete(code);
            }
        }
        expect(codes.size).toBe(0);
    } finally {
        rmSync(root,{recursive:true});
    }
});

it('separates the French single words from the context prompts after the lexical review',()=>{
    const [,,,isolated,context]=reviewLists('fr');
    const words=isolated.rows.map(({text})=>text);
    expect(words).toEqual(expect.arrayContaining(['convainc','convaincre','froment','porc','marketing','bretzel','steward','répétions','s','m','l']));
    expect(words.some(text=>text.includes(' '))).toBe(false);
    const lines=context.rows.map(({text})=>text);
    expect(lines.every(text=>text.includes(' '))).toBe(true);
    expect(lines.filter(text=>text.startsWith('je prends un '))).toHaveLength(3);
    for(const text of ['le gourmet','convainc ','convaincre','marketing','le froment','le porc','répétions','s, m et l']) {
        expect(lines.some(line=>line.includes(text)),text).toBe(true);
    }
    expect(new Set(lines).size).toBe(lines.length);
});

it('separates the Spanish vowels from dialogues that could reveal the answers',()=>{
    const [,,,isolated,context]=reviewLists('es');
    const words=isolated.rows.map(({text})=>text);
    expect(words).toHaveLength(20);
    expect(new Set(words).size).toBe(20);
    expect(words.some(text=>text.includes(' '))).toBe(false);
    expect(words.filter(text=>/í[aeo]/.test(text))).toHaveLength(8);
    expect(words.filter(text=>/i[aeo]/.test(text))).toHaveLength(8);
    const lines=context.rows.map(({text})=>text);
    expect(new Set(lines).size).toBe(6);
    expect(lines.every(text=>text.includes(' '))).toBe(true);
    for(const word of ['vía','viaje','río','barrio','día','diez']) {
        expect(words).toContain(word);
        expect(lines.some(line=>line.includes(word))).toBe(true);
    }
});

it('separates the connected speech and final vowel forms from isolated words',()=>{
    const [words,pairs]=reviewLists('fr').slice(5);
    expect(words.rows).toHaveLength(21);
    expect(pairs.rows).toHaveLength(16);
    const solo=words.rows.map(row=>row.text);
    const boundaries=Object.fromEntries(pairs.rows.map(row=>[row.text,row.boundary]));
    expect(boundaries).toMatchObject({'trois heures':'z','heures et':'ʁ','lait et':'none','française et':'z'});
    for(const line of Object.keys(boundaries)) expect(solo).toContain(line.split(' ')[0]);
    const [short,contexts]=reviewLists('es').slice(5);
    expect(short.rows).toHaveLength(18);
    expect(contexts.rows).toHaveLength(9);
    const targets=short.rows.map(row=>row.text).filter(text=>text.endsWith('y'));
    expect(targets).toHaveLength(9);
    for (const word of targets) {
        expect(contexts.rows.some(row=>row.text.toLowerCase().split(/[^a-z]+/).includes(word)),word).toBe(true);
    }
});
