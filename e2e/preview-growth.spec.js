import { expect, test } from '@playwright/test';
import { audit, start } from './recordedExamples';
import { button, getProfile } from './helpers';
import { enlargeText } from './reading';
import { previewGrowth } from './preview-growth';
import { initialProfile, place, recordScene } from '../src/learning/model';
import { moves } from '../src/learning/growth/moves';
import { previewLine } from '../src/learning/growth/preview';
import { recordingCheck } from '../scripts/recording-check.mjs';

test.use({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
    expect((await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text())).toEqual([]);
});

for(const lang of ['fr','es']){
    test(lang+' · see the ball three times and keep the first move and both language profiles',async({page})=>{
        test.setTimeout(60000);
        await start(page,lang,'/','.ll-trail');
        await previewGrowth(page,lang,{listen:await recordingCheck(page,lang),press:el=>el.tap(),check:audit});
        expect(await getProfile(page,'fr')).toBeNull();
        expect(await getProfile(page,'es')).toBeNull();
        await page.getByRole('link',{name:'Play in the park'}).click();
        await expect(page.locator('.mp-park')).toHaveAttribute('data-move','reach');
        await expect(page.locator('#move option')).toHaveCount(1);
    });

    test(lang+' · inspect an example in each of 21 moments by keyboard',async({page})=>{
        test.setTimeout(90000);
        await start(page,lang,'/','.ll-trail');
        const card=page.locator('.age-card');
        await button(page,'Preview all ages').press('Enter');
        const slider=card.getByRole('slider');
        await expect(slider).toBeFocused();
        for (const [i,{id}] of moves.entries()){
            if(i) await slider.press('ArrowRight');
            const line=previewLine(lang,id);
            await expect(card.locator('.age-model')).toHaveText(line.text);
            if(id==='why'){
                const info=card.locator('.age-source');
                await info.locator('summary').press('Enter');
                await expect(info).toContainText(lang==='fr'?'37 of 82':'124 of 297');
                if(lang==='es') await expect(info).toContainText('no separate entry');
            }
            const first=card.locator('.age-model [data-word-state=pattern]').first();
            await expect(first).toHaveAttribute('data-pronounce',new RegExp('^'+line.focus[0]+'$','iu'));
            await first.press('Enter');
            const panel=page.getByRole('dialog');
            await expect(panel.locator('.pair').first()).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(panel).toBeHidden();
            await expect(first).toBeFocused();
        }
        await slider.press('Home');
        await expect(slider).toHaveValue('1');
        expect(await getProfile(page,lang)).toBeNull();
    });
}

for (const [width,height] of [[320,665],[568,320],[375,811]]) {
    test('preview focus stays above the phone bar during a preview at '+width+' × '+height,async({page})=>{
        await page.setViewportSize({width,height});
        await start(page,'fr','/','.ll-trail');
        if(width!==375) await enlargeText(page);
        await button(page,'Preview all ages').click();
        const slider=page.getByRole('slider',{name:'Story moment'});
        async function visible(control) {
            await expect(control).toBeFocused();
            const rect=await control.boundingBox();
            const bar=await page.locator('.ll-nav').boundingBox();
            expect(rect.y).toBeGreaterThanOrEqual(0);
            expect(rect.y+rect.height).toBeLessThanOrEqual(bar.y+1);
        }
        await visible(slider);
        for(const key of ['End','ArrowLeft','ArrowLeft','Home','ArrowRight','ArrowRight','ArrowRight']){
            await slider.press(key);
            await visible(slider);
        }
        await button(page,'Hide the words').tap();
        await slider.fill('19');
        await button(page,'Show the words').tap();
        await visible(button(page,'Hide the words'));
        await expect(page.locator('.age-model')).toHaveText(previewLine('fr','agreement').text);
    });
}

test('an earlier visit, a preview and changing languages leave a partly completed scene where it was',async({page})=>{
    const p=place(initialProfile(),'A1',[]);
    let saved=p;
    for(let i=0;i<4;i++) saved=recordScene(saved,'hello',i,true);
    saved=recordScene(saved,'more',0,true);
    await page.addInitScript(data=>localStorage.setItem('lingolift.v1.fr',JSON.stringify(data)),saved);
    await start(page,'fr','/','.ll-trail');
    await button(page,'Preview all ages').tap();
    const slider=page.getByRole('slider',{name:'Story moment'});
    await expect(slider).toHaveValue('5');
    await page.locator('.ll-trail-items button').nth(3).tap();
    await expect(slider).toHaveValue('13');
    await expect(page.locator('.age-top')).toContainText('Look ahead');
    await button(page,'Back to now').tap();
    await expect(slider).toHaveValue('5');
    await expect(page.locator('.age-top')).toContainText('18–24 months');
    await slider.fill('1');
    await expect(page.locator('.age-top')).toContainText('Earlier in life');
    const lang=page.getByLabel('Learning language');
    await lang.selectOption('es');
    await expect(slider).toHaveCount(0);
    await button(page,'Preview all ages').tap();
    await expect(slider).toHaveValue('1');
    await lang.selectOption('fr');
    await button(page,'Preview all ages').tap();
    await expect(slider).toHaveValue('5');
    expect(await getProfile(page,'fr')).toEqual(saved);
    expect(await getProfile(page,'es')).toBeNull();
});

test('punctuation stays on the card and the line between ages does not extend a button',async({page})=>{
    await page.setViewportSize({width:320,height:665});
    await start(page,'fr','/','.ll-trail');
    await enlargeText(page);
    await button(page,'Preview all ages').tap();
    const slider=page.getByRole('slider',{name:'Story moment'});
    await slider.fill(String(moves.findIndex(m=>m.id==='list')+1));
    const last=page.locator('.age-model .sound-ending');
    await expect(last).toHaveText('pique-nique.');
    const excess=await last.evaluate(el=>el.getBoundingClientRect().right-el.closest('.age-model').getBoundingClientRect().right);
    expect.soft(excess).toBeLessThanOrEqual(1);
    await last.locator('.sound-word').tap();
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Pronunciation of pique-nique');
    await page.keyboard.press('Escape');
    await page.setViewportSize({width:1041,height:720});
    const row=page.locator('.ll-trail-items');
    await row.scrollIntoViewIfNeeded();
    const {connectors,overlaps}=await row.evaluate(el=>{
        const buttons=[...el.querySelectorAll('button')];
        const [a,b]=buttons.slice(0,2).map(e=>e.getBoundingClientRect());
        const point=buttons[0].querySelector('.ll-stage-state').getBoundingClientRect();
        const x=(a.right+b.left)/2;
        const obstacles=[];
        for(let y=point.top;y<point.bottom;y++){
            if(document.elementFromPoint(x,y)?.closest('button')) obstacles.push(y);
        }
        return {connectors:obstacles,overlaps:buttons.filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent)};
    });
    expect.soft(connectors).toEqual([]);
    expect(overlaps).toEqual([]);
});
