import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { contrastClip, contrastPrompt, contrastRecordings, contrasts } from './data/contrasts';
import { fullDownload, manifest } from './speechPacks';

const pack=name=>readFileSync('public/speech/'+name);
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');

for (const [lang,groups] of Object.entries(contrasts)) {
    it(lang+' adds licensed contrast audio to full downloads only', async()=>{
        const [main,other,all]=await Promise.all([manifest(lang),manifest(lang,true),fullDownload(lang)]);
        expect(other.core).toBe(0);
        expect(other.files).toHaveLength(1);
        expect(all.files).toEqual([...main.files,...other.files]);
        expect(new Set(all.files).size).toEqual(all.files.length);
        expect(all.bytes).toBe(main.bytes+other.bytes);
        const bytes=pack(other.files[0]);
        expect(bytes.length).toBe(other.bytes);
        expect(other.files[0]).toBe(lang+'-'+digest(bytes).slice(0,12)+'.bin');
        expect(readFileSync('public/speech-credits.txt','utf8')).toContain(other.files[0]);
        const keys=contrastRecordings(lang).map(key=>key.toLowerCase());
        expect(Object.keys(other.clips)).toEqual(keys);
        let offset=0;
        for (const key of keys) {
            const [file,start,length]=main.clips[key];
            const [bin,from,size]=other.clips[key];
            expect([bin,from]).toEqual([0,offset]);
            const clip=bytes.subarray(from,from+size);
            expect(clip[0]).toBe(0xff);
            expect(clip[1]&0xe0).toBe(0xe0);
            expect(digest(clip),key).not.toBe(digest(pack(main.files[file]).subarray(start,start+length)));
            offset+=size;
        }
        expect(offset).toBe(bytes.length);
    });

    it(lang+' uses the exact same prompt for a word in either voice, including the Spanish lead-in',()=>{
        for (const group of groups) {
            for(const [a,,b] of group.pairs) {
                for(const word of [a,b]) {
                    expect(contrastClip(lang,word.toUpperCase().normalize('NFD'))).toBe(contrastPrompt(group,word));
                }
            }
        }
        expect(contrastClip(lang,'xyz')).toBeUndefined();
    });
}
