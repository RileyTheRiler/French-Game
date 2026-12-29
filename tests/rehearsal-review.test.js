import {Buffer} from 'node:buffer';
import {createHash} from 'node:crypto';
import {readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {expect,it} from 'vitest';
import {makeRehearsalReview,rehearsalForms} from '../scripts/rehearsal-review.mjs';
import {rehearsal,callAt,rehearsalLines} from '../src/learning/data/rehearsal';
import {lookupModels} from '../src/learning/data/patterns';

for(const lang of ['fr','es']) {
    const [a,b,words,lines]=rehearsalForms(lang);
    it(lang+' · one message per event with complementary counts only for audible distinctions',()=>{
        const calls=rehearsal[lang].calls;
        for(const deck of [a,b]){
            expect(deck.rows.map(row=>row.event).sort()).toEqual(calls.map(c=>c.event).sort());
            expect(deck.rows.map(row=>row.number)).toEqual(expect.arrayContaining(['1','2','E']));
        }
        expect(a.rows.map(r=>r.event)).not.toEqual(b.rows.map(r=>r.event));
        for(const [i,entry] of calls.entries()) {
            const pair=[a,b].map(sheet=>sheet.rows.find(r=>r.event===entry.event));
            if(entry.shared) {
                expect(pair.map(row=>row.number)).toEqual(['E','E']);
                expect(pair[0].sha256).toBe(pair[1].sha256);
                for(const row of pair) {
                    expect(row.possible).toBe(lang==='fr'?entry.notes.join(' | '):entry.shared);
                }
            } else {
                expect(pair.map(row=>row.number).sort()).toEqual(['1','2']);
                expect(pair[0].sha256).not.toBe(pair[1].sha256);
                for(const row of pair) {
                    expect(row.text).toBe(callAt(lang,i,Number(row.number)).message);
                }
            }
        }
    });
    it(lang+' · separate isolated and connected models, including alternate notes and revised takes',()=>{
        expect(words.rows.every(r=>!r.text.includes(' '))).toBe(true);
        expect(lines.rows.every(r=>r.text.includes(' '))).toBe(true);
        const rows=[...words.rows,...lines.rows],texts=rows.map(r=>r.text.toLowerCase());
        expect(new Set(texts).size).toBe(rows.length);
        expect(texts).toEqual(expect.arrayContaining([...rehearsalLines(lang),...lookupModels[lang]].map(t=>t.toLowerCase())));
        if(lang==='fr')expect(texts).toEqual(expect.arrayContaining(['dehors','attendent','elles arrivent','elles attendent']));
    });
}

it('keeps answers private, supplies empty response rows and embeds the keyed clips without scripts or links to the game',()=>{
    const dir=makeRehearsalReview(tmpdir());
    try {
        const read=(...path)=>readFileSync(join(dir,...path),'utf8');
        const key=read('coordinator-key.tsv').trimEnd().split('\n').slice(1);
        const check=read('Read first.md');
        expect(key.length).toBe(101);
        expect(check).toContain('101 presentations of 85 distinct clips');
        const clips=new Set();
        const byCode=new Map(key.map(line=>{
            const [version,code,event,num,text,sum]=line.split('\t');
            return [code,{version,event,num,text,sum}];
        }));
        for (const {id,desk,rows} of ['fr','es'].flatMap(rehearsalForms)) {
            const html=read(id,'listen.html');
            const paper=new DOMParser().parseFromString(html,'text/html');
            const sheet=read(id,'responses.tsv').split('\n');
            expect(sheet.pop()).toBe('');
            const header=sheet.shift().split('\t');
            expect(header[3]).toBe(desk?'passes_1_2_E_or_?':'uncertain');
            expect(sheet.length).toBe(rows.length);
            expect(paper.querySelectorAll('audio')).toHaveLength(rows.length);
            expect(paper.querySelector('script,form,iframe,link,video,img')).toBeNull();
            expect([...paper.links].map(a=>a.getAttribute('href'))).toEqual(['credits.txt']);
            expect(read(id,'credits.txt')).toContain('LingoLift');
            const visible=paper.body.textContent;
            expect(visible.includes('either number fits')).toBe(desk);
            expect(html).not.toMatch(/coordinator-key|intended|sha256|https?:\/\//);
            for(const [i,row] of rows.entries()) {
                const {version,event,num,text,sum}=byCode.get(row.code);
                expect(sum).toBe(row.sha256);
                expect(text).toBe(row.possible??row.text);
                expect(num).toBe(row.number??'');
                expect(sheet[i].split('\t')).toEqual([version,row.code,'','','','']);
                if(desk){
                    expect(visible).not.toContain(event);
                    expect(visible).not.toContain(row.text);
                }
                const audio=paper.getElementsByTagName('audio')[i];
                expect(audio.getAttribute('aria-label')).toBe('Recording '+row.code);
                const [format,data]=audio.getAttribute('src').split(',');
                expect(format).toBe('data:audio/mpeg;base64');
                expect(createHash('sha256').update(Buffer.from(data,'base64')).digest('hex')).toBe(sum);
                clips.add(sum);
                byCode.delete(row.code);
            }
        }
        expect(byCode.size).toBe(0);
        expect(clips.size).toBe(85);
    }finally{
        rmSync(dir,{recursive:true});
    }
});
