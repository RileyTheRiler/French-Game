import { describe, expect, it } from 'vitest';
import { contrasts } from '../learning/data/contrasts';
import { analyzeWord, splitSounds } from './analyze';
import { contrastReading, makePairs } from './pairs';

for (const [lang,groups] of Object.entries(contrasts)) {
    describe(lang+' sound contrasts',()=>{
        for (const group of groups) {
            it(group.title+' changes only the target and keeps both words playable',()=>{
                expect(group.pairs.length).toBeGreaterThanOrEqual(3);
                for (const [a,first,b,second] of group.pairs) {
                    expect(first).not.toBe(second);
                    const [x,y]=[a,b].map(word=>analyzeWord(word,lang));
                    expect(x.approximate||y.approximate).toBe(false);
                    expect(x.ipa).not.toBe(y.ipa);
                    for (const word of [a,b]) {
                        const {before,focus,after}=contrastReading(word,group,lang);
                        expect(focus,word).toBeTruthy();
                        expect(before+focus+after).toBe(word);
                    }
                    if(group.sounds.length) {
                        const l=splitSounds(x.ipa);
                        const r=splitSounds(y.ipa);
                        expect(l.length).toBe(r.length);
                        const diff=l.map((value,i)=>[value,r[i]]).filter(([a,b])=>a!==b);
                        expect(diff,a+' and '+b).toEqual([group.sounds]);
                    } else expect(x.ipa.replace('ˈ','')).toEqual(y.ipa.replace('ˈ',''));
                }
                const questions=makePairs(group);
                expect(new Set(questions.map(q=>q.target.word)).size).toBe(questions.length);
                for (const q of questions) expect(q.choices.filter(c=>c.word===q.target.word)).toHaveLength(1);
            });
        }
    });
}
