import {test,expect} from '@playwright/test';
import {shareBook} from './family';
import {family} from '../src/learning/data/family';
import {playroomWords} from '../src/learning/data/first';
import {button,getProfile} from './helpers';
import {start,audit} from './recordedExamples';
import {enlargeText} from './reading';
import {recordingCheck} from '../scripts/recording-check.mjs';

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

for (const lang of ['fr','es']) {
    test(lang+' · give each picture to the right person, repair a mix-up and change speakers',async({page})=>{
        test.setTimeout(75_000);
        await start(page,lang,'/','.ll-toys');
        const listen=await recordingCheck(page,lang);
        await shareBook(page,lang,{listen,repair:true,check:audit});
        const before=await getProfile(page,lang);
        expect(before.highest).toBe(0);
        expect(Object.keys(before.records)).toHaveLength(4);
        await button(page,'Make another book').click();
        await expect(page.locator('.family-intro')).toContainText('1 of 4');
        expect(await getProfile(page,lang)).toEqual(before);
        await shareBook(page,lang,{offset:4});
        expect((await getProfile(page,lang)).highest).toBe(1);
        await button(page,'Go outside').click();
        await expect(page.getByRole('heading',{name:'The bakery'})).toBeVisible();
    });

    test(lang+' · asking a closed question, changing roles and the first five pictures',async({page})=>{
        await start(page,lang,'/','.ll-toys');
        const choose=name=>button(page,name).press('Enter');
        await choose('Grown-up');
        const ball=await button(page,'ball').getAttribute('aria-keyshortcuts');
        await page.keyboard.press(ball);
        const snapshot=await getProfile(page,lang);
        expect(snapshot.records['first-ball'].attempts).toBe(1);
        const field=page.getByLabel('Ask who it’s for');
        await field.fill('123');
        await field.press('Enter');
        await expect(page.locator('.family-ask')).toBeVisible();
        await expect(page.locator('.family-table')).toContainText('I can follow a few');
        await field.fill(lang==='fr'?'C’est pour moi ?':'¿Para mi?');
        await field.press('Enter');
        await expect(page.locator('.family-cue')).toBeFocused();
        await expect(page.locator('.family-question strong')).toHaveText(family[lang].me.check);
        if (lang==='es') await expect(page.locator('.family-question')).toContainText('accent');
        await choose('Read answer');
        const answer=page.locator('.family-text strong');
        const message=await answer.textContent();
        expect([family[lang].mum.no,family[lang].baby.no]).toContain(message);
        await choose('Child');
        await expect(button(page,'Next')).toBeFocused();
        await expect(button(page,'ball')).toBeDisabled();
        await choose('Grown-up');
        await expect(answer).toBeVisible();
        await expect(answer).toHaveText(message);
        await choose(message===family[lang].mum.no?'Mum’s page':'Baby’s page');
        await choose('Child');
        expect(await getProfile(page,lang)).toEqual(snapshot);
        await choose('Next');
        for (const item of playroomWords(lang).slice(1,5)) {
            await choose(item.meaning);
            if (item.object!=='cat') await choose('Next');
        }
        await expect(page.getByRole('heading',{name:'Toddler'})).toBeVisible();
        await choose('Grown-up');
        // The ball is already pasted. Mum volunteers the second recipient.
        await expect(page.locator('.family-picture')).toContainText('Picture 2 of 4');
        await expect(button(page,'Use an example')).toHaveCount(0);
        await choose('Read answer');
        await choose((await answer.textContent())===family[lang].mum.answer?'Mum’s page':'Baby’s page');
        await expect(page.locator('.family-table')).toContainText('First steps!');
        expect((await getProfile(page,lang)).highest).toBe(1);
        await choose('Go outside');
        await expect(page.getByRole('heading',{name:'The bakery'})).toBeVisible();
    });
}

test.describe('small screen on the nursery floor',()=>{
    test.use({viewport:{width:320,height:708},hasTouch:true,reducedMotion:'reduce'});
    test('the prompt, question and open book fit at double text size',async({page})=>{
        test.setTimeout(60_000);
        await start(page,'es','/','.ll-toys');
        await enlargeText(page);
        await shareBook(page,'es',{press:control=>control.tap(),check:audit});
    });
    test('no second credit for correcting a noun and no carry-over to another language',async({page})=>{
        // Let the app choose the language on reload. start() forces one on every navigation.
        await page.goto('/');
        await button(page,'Grown-up').tap();
        await page.locator('.ll-toy:not([aria-label=ball])').first().tap();
        const saved=await getProfile(page,'fr');
        expect(saved.records['first-ball']).toMatchObject({attempts:1,misses:1,correct:0,solved:false});
        await expect(page.locator('.family-picture')).toContainText('You picked');
        await button(page,'Use an example').tap();
        await button(page,'Read answer').tap();
        const reply=await page.locator('.family-text strong').textContent();
        await button(page,reply===family.fr.mum.answer?'Mum’s page':'Baby’s page').tap();
        expect(await getProfile(page,'fr')).toEqual(saved);
        await page.getByLabel('Learning language').selectOption('es');
        await expect(button(page,'Child')).toHaveAttribute('aria-pressed','true');
        await expect(page.locator('.ll-bubble strong')).toHaveText('la pelota');
        await expect(page.locator('.family-table')).toHaveCount(0);
        await button(page,'Grown-up').tap();
        await button(page,'ball').tap();
        expect((await getProfile(page,'es')).records['first-ball'].correct).toBe(1);
        await page.reload();
        await expect(page.locator('.ll-bubble strong')).toHaveText('la leche');
        await expect(button(page,'Child')).toHaveAttribute('aria-pressed','true');
        expect(await getProfile(page,'fr')).toEqual(saved);
    });
});

test('a sticker already on the page stays in the book while playing as the child',async({page})=>{
    await page.goto('/');
    const press=name=>button(page,name).click();
    await press('Grown-up');
    await press('ball');
    await press('Use an example');
    await press('Read answer');
    const reply=await page.locator('.family-text strong').textContent();
    await press(reply===family.fr.mum.answer?'Mum’s page':'Baby’s page');
    await press('Child');
    await press('Next');
    await press('milk');
    await press('Next');
    await press('Grown-up');
    await expect(page.locator('.family-intro')).toContainText('2 of 4');
    await press('water');
    await expect(page.locator('.family-album [aria-label=ball]')).toHaveCount(1);
    expect(Object.keys((await getProfile(page,'fr')).records)).toHaveLength(3);
});

test('a finished book can be checked after switching roles and taking another turn',async({page})=>{
    const click=name=>button(page,name).click();
    await page.goto('/');
    await click('Grown-up');
    for (const [index,name] of ['ball','milk','water','book'].entries()) {
        await click(name);
        if (await page.locator('.family-ask').count()) await click('Use an example');
        await click('Read answer');
        const reply=await page.locator('.family-text strong').textContent();
        await click(reply===family.fr.mum.answer?'Mum’s page':'Baby’s page');
        if (index<3) await click('Next picture');
    }
    await expect(button(page,'Check the book')).toBeVisible();
    await click('Child');
    await click('Next');
    await expect(button(page,'cat')).toBeVisible();
    const before=await getProfile(page,'fr');
    await click('Grown-up');
    await expect(button(page,'Read question')).toBeVisible();
    await expect(page.locator('.family-album button')).toHaveCount(4);
    await click('Child');
    expect(await getProfile(page,'fr')).toEqual(before);
    await click('cat');
    await expect(button(page,'Go outside')).toBeVisible();
    await click('Grown-up');
    await expect(button(page,'Read question')).toBeVisible();
});

async function inSight(control) {
    const offset=await control.evaluate(node=>{
        const nav=document.querySelector('.ll-nav');
        const edge=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight;
        const {top,bottom}=node.getBoundingClientRect();
        return {top,room:edge-bottom};
    });
    expect(offset.top).toBeGreaterThanOrEqual(-1);
    expect(offset.room).toBeGreaterThanOrEqual(-1);
}

for (const [width,height,large] of [[320,665,false],[320,665,true],[568,320,true],[1200,690,false]]) {
    test(`picture prompts and focus stay in view · ${width} × ${height} at ${large?200:100}%`,async({page})=>{
        await page.setViewportSize({width,height});
        await page.goto('/');
        if (large) await enlargeText(page);
        const choose=name=>button(page,name).click();
        await choose('Grown-up');
        await inSight(page.locator('.family-intro strong'));
        await choose('ball');
        await inSight(page.locator('.family-cue'));
        await choose('Use an example');
        await inSight(page.locator('.family-cue'));
        await choose('Read answer');
        const answer=page.locator('.family-text strong');
        await inSight(answer);
        await choose((await answer.textContent())===family.fr.mum.answer?'Mum’s page':'Baby’s page');
        await inSight(page.locator('.family-cue'));
        await choose('Next picture');
        await inSight(page.locator('.ll-bubble strong'));
        await inSight(page.locator(':focus').first());
        await choose('Child');
        await choose('milk');
        await inSight(button(page,'Next'));
        await choose('Next');
        await inSight(page.locator('.ll-bubble strong'));
        await inSight(page.locator(':focus').first());
    });
}
