import { expect, test } from '@playwright/test';
import { initialProfile } from '../src/learning/model';
import { storyRequest } from '../src/learning/garden/storyRole';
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
        await page.locator('.gd-insight>summary').tap();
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
        await listen(guide.locator('.gd-words>span').nth(1),words.ask);
        await listen(guide.locator('.gd-words>span').nth(2),words.callPoint);
        await listen(guide.locator('.gd-words>span').last(),words.callAsk);
        await button(guide,'Mum').tap();
        await button(guide,'24 months').tap();
        await expect(guide.locator('.gd-count b')).toHaveText(lang==='fr'?
            ['117 of 193','84 of 193']:['72 of 126','46 of 126']);
        await guide.locator('.gd-owner summary').tap();
        await listen(guide.locator('.gd-owner'),words.mine(selected));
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

for (const lang of ['fr','es']) {
    test(lang+' · a baby can ask, gesture twice and hear Mum name the place without typing',async({page})=>{
        test.setTimeout(60_000);
        await start(page,lang,'/garden','.gd-game');
        const words=gardenWords(lang);
        const action=label=>button(page,label).tap();
        const before=await getProfile(page,lang);
        const target=await point(page,lang);
        const other=objects.find(obj=>obj!==target);
        await action('Let Mum hide it');
        await action('Show Mum the picture');
        await action('Read message');
        for(let i=0;i<3 && await page.locator('[data-do=look]').count();i++) {
            await page.locator('[data-do=look]').first().tap();
        }
        await action('Take the '+words.name(other));
        await action('Hide it on the bench');
        await action('Point for Lina');
        await expect(page.locator('.gd-spot[data-do=show]')).toHaveCount(3);
        await action('Point under the bench');
        await expect(page.locator('.gd-repair')).toContainText('You pointed under the bench.');
        await action('Point for Lina');
        await action('Point on the bench');
        await expect(page.locator('.gd-game h2')).toHaveText('Together again');
        const model=page.getByRole('group',{name:'Mum explains your gesture'});
        await expect(model).toContainText(words.report(other,'seat'));
        await (await recordingCheck(page,lang))(model,words.report(other,'seat'));
        await audit(page);
        expect(await getProfile(page,lang)).toEqual(before);
    });
}

for (const [name,lang,done,role] of [
    ['a first noun','fr',0,'bare'],
    ['two words in Spanish','es',1,'pair'],
    ['two words in French','fr',1,'pair'],
    ['a request','es',2,'want'],
    ['a question','fr',3,'question']
]) {
    test('walk out of the bakery and use '+name,async({page})=>{
        test.setTimeout(60_000);
        const stages=['hello','more','my-turn'];
        const growing=Object.fromEntries(stages.slice(0,done).map(id=>[id,{done:4,help:[]}]));
        const profile={...initialProfile(),level:'B2',highest:1,position:1,growing};
        await page.addInitScript(({lang,profile})=>{
            localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(profile));
        },{lang,profile});
        await start(page,lang,'/','.ll-street-view');
        await page.locator('.ll-garden-link').tap();
        const before=await getProfile(page,lang);
        const target=await point(page,lang);
        const words=gardenWords(lang);
        if (role==='pair') {
            await expect(page.locator('.gd-utterance').first()).toHaveText(words.callPoint);
            await (await recordingCheck(page,lang))(page.locator('.gd-speech').first(),words.callPoint);
        }
        await button(page,'Let Mum hide it').tap();
        const turn=storyRequest(words,role,target);
        const family=page.locator('.gd-family');
        const listen=await recordingCheck(page,lang);
        if(role==='question') {
            await expect(family).toHaveCount(0);
            await page.locator('.gd-write input').fill(turn.line);
            await button(page,'Ask Mum').tap();
        } else {
            await expect(family).toContainText(turn.line);
            await listen(family,turn.line);
            await button(family,turn.button).tap();
        }
        await expect(page.locator('.gd-game h2')).toHaveText('Where did Mum put it?');
        expect(await getProfile(page,lang)).toEqual(before);
    });
}

test('a Spanish reply can move Lina and show just the words that need an accent',async({page})=>{
    await start(page,'es','/garden','.gd-game');
    const id=await point(page,'es');
    await button(page,'Let Mum hide it').click();
    const input=page.locator('.gd-write input');
    await input.fill('¿Dónde esta '+gardenWords('es').noun(id)+'?');
    await button(page,'Ask Mum').click();
    const word=page.locator('.gd-write [role=status] [data-pronounce]');
    await expect(word).toHaveText('está');
    await word.click();
    await expect(page.getByRole('dialog',{name:'Pronunciation of está'})).toBeVisible();
    await button(page,'Close pronunciation').click();
    await input.fill('¿Dónde?');
    await button(page,'Ask Mum').click();
    for(let i=0;i<3 && await page.locator('[data-do=look]').count();i++) {
        await page.locator('[data-do=look]').first().click();
    }
    await page.locator('.gd-pick .ll-btn').first().click();
    await button(page,'Hide it behind the tree').click();
    await input.fill('Esta bajo el banco.');
    await button(page,'Tell Lina').click();
    await expect(page.locator('.gd-repair p [data-pronounce]')).toHaveText('está');
    await input.fill('Está detras del arbol.');
    await button(page,'Tell Lina').click();
    await expect(page.locator('.gd-game h2')).toHaveText('Together again');
    await expect(page.locator('.gd-round>p [data-pronounce]')).toHaveText(['detrás','árbol']);
});

test('the three garden tap targets have separate edges at the narrowest phone sizes',async({page})=>{
    await start(page,'fr','/garden','.gd-scene');
    for(const width of [280,300,320,340,360,375,414,530]) {
        await page.setViewportSize({width,height:695});
        const dots=await page.locator('button.gd-spot').evaluateAll(nodes=>nodes.map(node=>{
            const {top,bottom,width,height}=node.getBoundingClientRect();
            return {top,bottom,width,height};
        }));
        expect(dots).toHaveLength(3);
        for(const spot of dots) {
            expect(Math.min(spot.width,spot.height)).toBeGreaterThanOrEqual(44);
        }
        expect.soft(dots[1].top-dots[0].bottom,'gap at '+width+' pixels').toBeGreaterThanOrEqual(4);
    }
});
