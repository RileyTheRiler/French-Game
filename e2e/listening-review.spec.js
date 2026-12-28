import { test, expect } from '@playwright/test';
import { readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { makeReview } from '../scripts/listening-review.mjs';

test('unlabelled listening packets play without a server or device voice',async({page,context})=>{
    const folder=makeReview(tmpdir());
    try {
        await context.setOffline(true);
        await page.setViewportSize({width:320,height:710});
        const external=[];
        page.on('request',req=>{if(/^https?:/.test(req.url()))external.push(req.url());});
        for(const id of ['es-1','es-2','es-3','es-4','es-5','fr-1','fr-2','fr-3','fr-4','fr-5']) {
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
            expect(started.length).toBeGreaterThan(0);
            expect(started.every(Boolean)).toBe(true);
            expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        }
        expect(external).toEqual([]);
        expect((await page.pageErrors()).map(error=>error.message)).toEqual([]);
    } finally {rmSync(folder,{recursive:true});}
});
