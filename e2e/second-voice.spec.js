import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect,test } from '@playwright/test';
import { contrastClip } from '../src/learning/data/contrasts';
import { button } from './helpers';
import { audit } from './recordedExamples';

function catalog(lang,voice) {
    return JSON.parse(readFileSync('src/learning/data/'+lang+(voice==='B'?'-contrasts':'-speech')+'.json','utf8'));
}

function digest(lang,word,voice) {
    const {clips,files}=catalog(lang,voice);
    const [file,start,length]=clips[contrastClip(lang,word).toLowerCase()];
    const data=readFileSync('public/speech/'+files[file]);
    return createHash('sha256').update(data.subarray(start,start+length)).digest('hex');
}

async function start(page,lang,focus) {
    await page.addInitScript(lang=>{
        localStorage.setItem('lingolift.language',lang);
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        window.heard=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function() {
            const bytes=await (await fetch(this.src)).arrayBuffer();
            const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
            const clip=Array.from(sum,n=>n.toString(16).padStart(2,'0')).join('');
            await play.call(this);
            window.heard.push({clip,rate:this.playbackRate});
        };
    },lang);
    await page.goto('/sounds/practice?focus='+focus);
    await expect(page.getByLabel('Sound pattern')).toHaveValue(focus);
}

async function hear(page,action,expected,slow=false) {
    const index=await page.evaluate(()=>window.heard.length);
    await action.click();
    await expect.poll(()=>page.evaluate(i=>window.heard[i]?.clip,index)).toBe(expected);
    const rate=await page.evaluate(i=>window.heard[i].rate,index);
    if(slow) expect(rate).toBeLessThan(1);
    else expect(rate).toBe(1);
}

for(const [lang,focus] of [['fr','s_z'],['es','r_rr']]) {
    test(lang+' · play both real voices, inspect the model and distinguish practice from answers',async({page})=>{
        await page.setViewportSize({width:lang==='es'?320:990,height:735});
        await start(page,lang,focus);
        const mix=page.getByRole('checkbox',{name:'Mix voices'});
        await mix.check();
        const results={A:0,B:0};
        for(let i=0;i<4;i++) {
            await expect(mix).toBeEnabled();
            const voice=(await page.locator('.contrast-speakers .ll-kicker').textContent()).at(-1);
            if(i===0) expect(voice).toBe('B');
            const choices=page.locator('.contrast-option');
            await expect(choices.first()).toBeDisabled();
            await button(page,'Hear the word').click();
            await expect(choices.first()).toBeEnabled();
            await expect(mix).toBeDisabled();
            const words=await choices.locator('.sound-word').allTextContents();
            const clip=await page.evaluate(()=>window.heard.at(-1).clip);
            const word=words.find(entry=>digest(lang,entry,voice)===clip);
            expect(word).toBeTruthy();
            if(i===3) await button(page,'Compare without answering').click();
            else {
                await choices.nth(words.indexOf(word)).click();
                await expect(page.locator('.contrast-answer')).toContainText('You got it');
                results[voice]++;
            }
            await expect(button(page,'Voice '+voice)).toHaveAttribute('aria-pressed','true');
            if(i===0) {
                await hear(page,button(page,'Voice A'),digest(lang,word,'A'));
                await expect(button(page,'Voice A')).toHaveAttribute('aria-pressed','true');
                await hear(page,button(page,'Voice B'),clip);
                await hear(page,button(page,'Slowly'),clip,true);
                const other=words.find(entry=>entry!==word);
                await hear(page,button(page,'Play '+other),digest(lang,other,'B'));
                await page.locator('.contrast-answer [data-pronounce]').click();
                const dialog=page.getByRole('dialog');
                await expect(dialog.locator('.pair').first()).toBeVisible();
                await hear(page,button(dialog,'Second voice'),clip);
                if(lang==='es') await expect(dialog).toContainText(contrastClip(lang,word));
                await page.keyboard.press('Escape');
                await page.locator('.contrast-about summary').press('Enter');
                await expect(page.locator('.contrast-about')).toContainText('synthetic');
                await audit(page);
            }
            await button(page,i===3?'Finish round':'Next pair').click();
        }
        await expect(page.getByText('You identified 3 of 3',{exact:false})).toBeVisible();
        await expect(page.getByText('Compared without answering · 1')).toBeVisible();
        for(const [voice,count] of Object.entries(results)) {
            await expect(page.getByText('Voice '+voice+' · '+count+' of '+count)).toBeVisible();
        }
    });
}

test('a missing B clip never substitutes the other voice or unlocks a choice silently',async({page})=>{
    const file=catalog('fr','B').files[0];
    await page.route('**/speech/'+file,route=>route.abort());
    await start(page,'fr','s_z');
    await page.getByLabel('Mix voices').check();
    await button(page,'Hear the word').click();
    await expect(page.getByRole('status')).toContainText('second voice is unavailable');
    await expect(page.locator('.contrast-option:enabled')).toHaveCount(0);
    expect(await page.evaluate(()=>window.heard)).toEqual([]);
    await button(page,'Use voice A').click();
    await expect(page.locator('.contrast-option:enabled')).toHaveCount(2);
    await expect(page.locator('.contrast-speakers')).toContainText('Voice A');
    await page.locator('.contrast-option').first().click();
    await expect(button(page,'Voice A')).toHaveAttribute('aria-pressed','true');
    await button(page,'Voice B').click();
    await expect(page.locator('.ll-warning')).toContainText('second voice is unavailable');
    await expect(button(page,'Voice A')).toHaveAttribute('aria-pressed','true');
    await button(page,'Next pair').click();
    await expect(page.locator('.ll-warning')).toHaveCount(0);
});

test('compare every word without answering and start again in mixed mode',async({page})=>{
    await start(page,'es','r_rr');
    for(let i=0;i<4;i++) {
        await button(page,'Compare without answering').click();
        await button(page,i===3?'Finish round':'Next pair').click();
    }
    await expect(page.getByText('Compared without answering · 4')).toBeVisible();
    await expect(page.getByText(/You identified/)).toHaveCount(0);
    await button(page,'Try both voices').click();
    await expect(page.getByLabel('Mix voices')).toBeChecked();
    await expect(page.locator('.contrast-speakers')).toContainText('Voice B');
});

test('vowels that sound close remain available in the second voice after the question',async({page})=>{
    await start(page,'fr','e_eh');
    await expect(page.getByLabel('Mix voices')).toHaveCount(0);
    await expect(page.locator('.contrast-speakers')).toContainText('Voice A');
    await button(page,'Compare without answering').click();
    await expect(page.locator('.contrast-tip')).toContainText('can sound very close');
    const word=await page.locator('.contrast-answer [data-pronounce]').textContent();
    await hear(page,button(page,'Voice B'),digest('fr',word,'B'));
});

test('device fallback is explicit and never presented as a second model recording',async({page})=>{
    await page.route('**/speech/*.bin',route=>route.abort());
    await page.addInitScript(()=>{
        window.deviceCount=0;
        Object.defineProperty(window,'speechSynthesis',{value:{
            // Let the browser use its default. Native utterances reject
            // plain JavaScript objects in the SpeechSynthesisVoice field.
            getVoices:()=>[],
            cancel(){},
            speak(utterance){
                if(!utterance.text) return;
                window.deviceCount++;
                utterance.onstart?.();
                utterance.onend?.();
            }
        }});
    });
    await page.goto('/sounds/practice?focus=s_z&voices=mixed');
    await button(page,'Hear the word').click();
    await expect(button(page,'Use voice A')).toBeVisible();
    expect(await page.evaluate(()=>window.deviceCount)).toBe(0);
    await button(page,'Use voice A').click();
    await expect(page.locator('.contrast-speakers')).toContainText('Device voice');
    await page.locator('.contrast-option').first().click();
    await expect(page.getByText('Your device is reading',{exact:false})).toBeVisible();
    await button(page,'Voice B').click();
    await expect(button(page,'Use voice A')).toBeVisible();
    expect(await page.evaluate(()=>window.deviceCount)).toBe(1);
});
