import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { contrasts, contrastPrompt } from '../src/learning/data/contrasts';

for (const [lang,focus] of [['fr','s_z'],['es','stress'],['es','k_g']]) {
    test('identify '+lang+' '+focus+' model audio, compare spellings and finish the round', async ({page})=>{
        const catalog=JSON.parse(readFileSync('src/learning/data/'+lang+'-speech.json','utf8'));
        const group=contrasts[lang].find(g=>g.id===focus);
        if(lang==='es') await page.setViewportSize({width:350,height:730});
        await page.addInitScript(l=>{
            localStorage.setItem('lingolift.language',l);
            Object.defineProperty(window,'speechSynthesis',{ value:undefined });
            const play=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=async function() {
                window.heard=Array.from(new Uint8Array(await (await fetch(this.src)).arrayBuffer()));
                return play.call(this);
            };
        },lang);
        await page.goto('/sounds/practice?focus='+focus);
        await expect(page.getByLabel('Sound pattern')).toHaveValue(focus);
        if (group.cue) await expect(page.locator('.contrast-round')).toContainText(group.cue);
        const words=page.locator('.contrast-option .sound-word');
        for(let i=0;i<group.pairs.length;i++) {
            await expect(page.locator('.contrast-option').first()).toBeDisabled();
            await button(page,'Hear the word').click();
            await expect(page.locator('.contrast-option').first()).toBeEnabled();
            const heard=Buffer.from(await page.evaluate(()=>window.heard));
            const options=await words.allTextContents();
            const answer=options.find(word=>{
                const [file,start,length]=catalog.clips[contrastPrompt(group,word).toLowerCase()];
                const data=readFileSync('public/speech/'+catalog.files[file]);
                return data.subarray(start,start+length).equals(heard);
            });
            expect(answer).toBeTruthy();
            if(i===0) {
                await button(page,'Word sounds').click();
                await words.first().click();
                await expect(page.getByRole('dialog')).toBeVisible();
                await page.keyboard.press('Escape');
                await button(page,'Inspecting words').click();
            }
            await page.locator('.contrast-option').nth(options.indexOf(answer)).click();
            await expect(page.locator('.contrast-answer')).toContainText('You got it');
            const focusLetters = lang==='fr' ? answer.match(/ss?/)[0] : focus==='k_g' ? answer[0] :
                (answer.match(/[áéíóú]/)??answer.match(/[aeiou]/))[0];
            await expect(page.locator('.contrast-example[data-target=true] mark')).toHaveText(focusLetters);
            await expect(page.locator('.contrast-example .sound-word')).toHaveText(options);
            await button(page,'Play '+answer).click();
            await expect(page.locator('.contrast-example mark')).toHaveCount(2);
            expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
            await button(page,i===group.pairs.length-1?'Finish round':'Next pair').click();
        }
        await expect(page.getByRole('heading',{name:'Round complete'})).toBeVisible();
        await expect(page.getByText(/identified 4 of 4 model/)).toBeVisible();
        await button(page,'Play again').click();
        await expect(button(page,'Hear the word')).toBeVisible();
    });
}

test('a phoneme leads into a focused round that works without audio',async ({page})=>{
    await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined}));
    await page.route('**/speech/*.bin',route=>route.abort());
    await page.goto('/sounds');
    await page.locator('#sound-search').fill('rue');
    await button(page,'Show pronunciation').click();
    await page.locator('.ll-lookup .pair').filter({hasText:'/y/'}).click();
    await page.getByRole('link',{name:/Practise \/y\/ and \/u\//}).click();
    await expect(page.getByLabel('Sound pattern')).toHaveValue('u_ou');
    await button(page,'Hear the word').click();
    await expect(page.getByRole('status')).toContainText('Audio is unavailable');
    await button(page,'Compare without answering').click();
    await expect(page.locator('.contrast-example')).toHaveCount(2);
    await button(page,'Practise saying it').click();
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,...v.nodes.map(n=>n.target)])).toEqual([]);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.getByLabel('Sound pattern')).toHaveValue('');
    await expect(page.locator('.contrast-answer')).toHaveCount(0);
});
