import { test, expect } from '@playwright/test';
import { button } from './helpers.js';

const marker='Brisacleta';
const plays=page=>page.evaluate(()=>window.spoken);

async function openText(page,lang,route,content,installed) {
    const requests=[];
    page.on('request',request=>{
        const url=request.url();
        if (/^https?:/.test(url)) requests.push([url,request.postData()]);
    });
    await page.addInitScript(({lang,installed})=>{
        localStorage.setItem('lingolift.language',lang);
        window.spoken=[];
        const voices=[
            {name:'Google Remote',localService:false,lang},
            {name:'Other language',localService:true,lang:'de-DE'},
            ...installed?[{name:'Local',localService:true,lang}]:[]
        ];
        Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {
            constructor(text) { this.text=text; }
        }});
        Object.defineProperty(window,'speechSynthesis',{value:{
            getVoices:()=>voices, cancel(){},
            speak(utterance) {
                if (!utterance.text) return;
                const {text,voice,rate}=utterance;
                window.spoken.push({text,voice:voice?.name,rate});
                utterance.onstart?.();
                window.finish=()=>utterance.onend?.();
            }
        }});
    },{lang,installed});
    await page.goto(route);
    await page.locator('.rp-reader textarea').fill(content);
    await button(page,route==='/smart-import'?'Analyze Text':'Read my text').click();
    await expect(page.locator('.rp-lines')).toBeVisible();
    return async()=>{
        const saved=await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage,location.href]));
        expect(saved).not.toContain(marker);
        expect(JSON.stringify(requests)).not.toContain(marker);
        expect(requests.filter(([url])=>url.includes('/speech/'))).toEqual([]);
        expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
    };
}

for (const [route,lang] of [['/smart-import','fr'],['/sounds/read','es']]) {
    test(route+' · pasted text, sound card and revealed word use only an installed voice',async({page})=>{
        const sentence=lang==='fr'?'Brisacleta rentre à la maison. ':'Brisacleta regresa a casa. ';
        const text=sentence.repeat(9).trim();
        const audit=await openText(page,lang,route,text,true);
        await button(page,'Listen slowly').click();
        await expect.poll(()=>plays(page)).toHaveLength(1);
        await page.evaluate(()=>window.finish());
        await expect.poll(()=>plays(page)).toHaveLength(2);
        const played=await plays(page);
        expect(played.map(u=>u.text).join('')).toBe(text);
        expect(played.map(u=>[u.voice,u.rate])).toEqual([['Local',.62],['Local',.62]]);
        await button(page,'Stop').click();
        await page.evaluate(()=>window.finish());
        await expect(button(page,'Stop')).toHaveCount(0);
        await page.locator('.rp-lines button').first().click();
        const dialog=page.getByRole('dialog',{name:'Pronunciation of '+marker});
        await button(dialog,'Listen').click();
        await expect.poll(()=>plays(page)).toHaveLength(3);
        await page.keyboard.press('Escape');
        await button(page,'Cover this word').click();
        await button(page,'Reveal word').click();
        await button(page,'Hear the word').click();
        await expect.poll(()=>plays(page)).toHaveLength(4);
        expect((await plays(page)).slice(2).map(u=>[u.voice,u.text])).toEqual([['Local',marker],['Local',marker]]);
        await audit();
    });

    test(route+' · with no local voice, a pasted sentence and known word stay private',async({page})=>{
        const word=lang==='fr'?'bonjour':'hola';
        const audit=await openText(page,lang,route,word+' '+marker,false);
        await button(page,'Listen to page').click();
        await expect(page.locator('.rp-audio')).toContainText('No audio for this text');
        await page.locator('.rp-lines button').first().click();
        const dialog=page.getByRole('dialog',{name:'Pronunciation of '+word});
        await button(dialog,'Listen').click();
        await expect(dialog).toContainText('downloaded recording');
        await page.keyboard.press('Escape');
        await button(page,'Cover this word').click();
        await button(page,'Reveal word').click();
        await button(page,'Hear the word').click();
        await expect(page.locator('.rp-audio')).toContainText('No audio for this text');
        expect(await plays(page)).toEqual([]);
        await audit();
    });

    test(route+' · a cancelled page cannot restart a previous paragraph',async({page})=>{
        const audit=await openText(page,lang,route,(marker+' aime le vent. ').repeat(22),true);
        await button(page,'Listen to page').click();
        await expect.poll(()=>plays(page)).toHaveLength(1);
        await button(page,'Edit text').click();
        await page.evaluate(()=>window.finish());
        await expect(page.locator('.rp-main textarea')).toBeFocused();
        expect(await plays(page)).toHaveLength(1);
        await audit();
    });
}
