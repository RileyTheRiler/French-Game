import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { makeReview } from '../scripts/listening-review.mjs';
import { makeRehearsalReview } from '../scripts/rehearsal-review.mjs';
import { makeTravelReview } from '../scripts/travel-review.mjs';
import { makeFrenchStoryReview } from '../scripts/french-stories-review.mjs';

const packets = [
    ['Word and phrase review',makeReview,14,412],
    ['Backstage passes',makeRehearsalReview,8,101],
    ['Travel desk',makeTravelReview,10,77],
    ['French stories',makeFrenchStoryReview,15,160]
];

for (const [label,make,forms,count] of packets) test(label+' · unlabelled listening packets play without a server or device voice',async({page,context})=>{
    test.setTimeout(120_000);
    const folder=make(tmpdir());
    try {
        await context.setOffline(true);
        await page.setViewportSize({width:320,height:710});
        const external=[];
        page.on('request',req=>{if(/^https?:/.test(req.url()))external.push(req.url());});
        const folders = readdirSync(folder,{withFileTypes:true}).filter(item=>item.isDirectory());
        expect(folders).toHaveLength(forms);
        let played=0;
        for(const {name:id} of folders) {
            // Use each complete HTML file in a blank document. This also
            // works in managed browsers that restrict file:// navigation.
            await page.setContent(readFileSync(join(folder,id,'listen.html'),'utf8'));
            await expect(page.getByRole('link',{name:'speech credits'})).toHaveAttribute('href','credits.txt');
            const started=await page.evaluate(async()=>{
                const results=[];
                for(const audio of document.querySelectorAll('audio')) {
                    await audio.play();
                    results.push(Number.isFinite(audio.duration)&&audio.duration>0);
                    audio.pause();
                }
                return results;
            });
            played+=started.length;
            expect(started.length).toBeGreaterThan(0);
            expect(started.every(Boolean)).toBe(true);
            expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        }
        expect(played).toBe(count);
        expect(external).toEqual([]);
        expect((await page.pageErrors()).map(error=>error.message)).toEqual([]);
    } finally {rmSync(folder,{recursive:true});}
});
