import { expect, test } from '@playwright/test';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { objects, gardenWords } from '../src/learning/garden/lines';
import locations from '../src/learning/garden/locationReports.json' with {type:'json'};
import { button, getProfile } from './helpers';
import { audit, start } from './recordedExamples';
import { enlargeText } from './reading';
import { findToy } from './garden';

test.use({viewport:{width:360,height:740},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect(await page.pageErrors()).toEqual([]);
    expect((await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text())).toEqual([]);
});

async function point(page,lang) {
    const words=gardenWords(lang);
    await button(page,'Read message').click();
    const cue=await page.locator('.gd-utterance').textContent();
    const id=objects.find(obj=>words.cue(obj)===cue);
    await button(page,'Point to the '+words.name(id)).click();
    return id;
}

for(const lang of ['fr','es']) {
    test(lang+' · move, listen, get lost and give clearer directions without changing a profile',async({page})=>{
        test.setTimeout(80_000);
        await start(page,lang,'/garden','.gd-scene');
        const before=await getProfile(page,lang);
        const listen=await recordingCheck(page,lang);
        const {selected,target}=await findToy(page,lang,{listen,press:el=>el.tap(),check:audit});
        await page.locator('.gd-insight summary').tap();
        const guide=page.locator('.gd-insight');
        const {items,reports}=locations[lang];
        for(const age of Object.keys(reports)) {
            await button(guide,age+' months').tap();
            const pairs=guide.locator('.gd-count');
            await expect(pairs.locator('b')).toHaveText(['withPlace','withQuestion'].map(key=>items[selected][key][age]+' of '+reports[age]));
            await expect(pairs.first()).toContainText(items[selected].word+' + '+items.point.word);
            await expect(pairs.last()).toContainText(items[selected].word+' + '+items.ask.word);
        }
        const words=gardenWords(lang);
        await listen(guide.locator('.gd-words>span').first(),words.point);
        await listen(guide.locator('.gd-words>span').last(),words.ask);
        await audit(page);
        await button(page,'Play again').tap();
        await expect(page.locator('.gd-game h2')).toBeFocused();
        expect(await point(page,lang)).not.toBe(target);
        expect(await getProfile(page,lang)).toEqual(before);
    });

    test(lang+' · a complete exchange by keyboard without audio, with examples and a change of language',async({page})=>{
        test.setTimeout(65_000);
        await start(page,lang,'/grow','.kite-journal');
        await page.getByRole('link',{name:'Hide and seek'}).press('Enter');
        await findToy(page,lang,{press:el=>el.press('Enter'),examples:true,spot:'seat'});
        expect(await page.evaluate(()=>window.played)).toEqual([]);
        await page.getByLabel('Learning language').selectOption(lang==='fr'?'es':'fr');
        await expect(page.locator('.gd-game h2')).toHaveText('What can Mum see?');
        await expect(page.locator('.gd-again')).toHaveCount(0);
        await expect(page.locator('.gd-scene [data-do=point]')).toHaveCount(3);
    });

    test(lang+' · enter a missing accent on a small screen and inspect the question before trying again',async({page})=>{
        test.setTimeout(60_000);
        await page.setViewportSize({width:320,height:655});
        await start(page,lang,'/garden','.gd-scene');
        await enlargeText(page);
        const words=gardenWords(lang);
        const id=await point(page,lang);
        await button(page,'Let Mum hide it').tap();
        const input=page.locator('.gd-write input');
        await button(page,'Ask Mum').tap();
        await expect(input).toBeFocused();
        await input.fill(words.question(objects.find(other=>id!==other)));
        await button(page,'Ask Mum').tap();
        await expect(page.getByRole('status').filter({hasText:'This round'})).toContainText(words.name(id));
        await input.fill(lang==='fr'?'ou':'donde');
        await button(page,'Ask Mum').tap();
        await expect(page.locator('.gd-write [role=status]')).toContainText('Check the accent');
        await button(page,'Use an example').tap();
        const word=lang==='fr'?'Où':'Dónde';
        await page.locator('.gd-model .sound-word').first().tap();
        await expect(page.getByRole('dialog',{name:'Pronunciation of '+word})).toBeVisible();
        await button(page,'Close pronunciation').tap();
        await page.locator('.gd-accents summary').tap();
        const keys=page.locator('.gd-accents button');
        expect(await keys.evaluateAll(els=>els.every(el=>el.offsetWidth>=44 && el.offsetHeight>=44))).toBe(true);
        await input.fill(lang==='fr'?'O':'Dnde');
        await input.evaluate(el=>el.setSelectionRange(1,1));
        await button(page,lang==='fr'?'ù':'ó').tap();
        await expect(input).toHaveValue(word);
        await button(page,'Ask Mum').tap();
        await expect(page.locator('.gd-game h2')).toHaveText('Where did Mum put it?');
        await audit(page);
    });
}
