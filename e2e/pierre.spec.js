import { expect, test } from '@playwright/test';
import { dayVoices, playStop, startDay } from './pierre';
import { stops } from '../src/games/SentenceBuilder/scenarios';
import { button } from './helpers';
import { enlargeText } from './reading';

test.use({viewport:{width:340,height:740},reducedMotion:'reduce'});
test.beforeEach(async({page})=>{
    await page.addInitScript(()=>{
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        if(!localStorage.getItem('frenchApp_progress'))
            localStorage.setItem('frenchApp_progress',JSON.stringify({xp:0,inventory:{hint_token:2}}));
    });
});
test.afterEach(async({page})=>expect(await page.pageErrors()).toEqual([]));

const route='/game/sentence-builder/pierre';
async function progress(page) {
    return page.evaluate(()=>{
        const {xp,inventory}=JSON.parse(localStorage.getItem('frenchApp_progress'));
        return {xp,inventory,fr:localStorage.getItem('lingolift.v1.fr'),es:localStorage.getItem('lingolift.v1.es')};
    });
}
for(const [index,stop] of stops.entries()) {
    test('A day with Pierre · '+stop.title+' · learn the replies, recover a clue and change a detail',async({page})=>{
        test.setTimeout(80_000);
        await page.goto(route);
        await expect(button(page,stop.title)).toBeEnabled();
        const before=await progress(page);
        await playStop(page,stop,await dayVoices(page),{review:true});
        if(index===stops.length-1){
            await button(page,'All three stops').click();
            await expect(button(page,stop.title)).toBeFocused();
        }else{
            const next=stops[index+1];
            await button(page,next.title).click();
            await expect(page.getByRole('heading',{name:next.turns[0].translation})).toBeVisible();
            await button(page,'Go back to previous page').click();
            await expect(button(page,next.title)).toBeFocused();
        }
        expect(await progress(page)).toEqual(before);
    });
}

test('reach Pierre from Sentence Builder and go back without triggering a timer',async({page})=>{
    await page.goto('/game/sentence-builder');
    await page.getByRole('link',{name:'A day with Pierre'}).click();
    await expect(page).toHaveURL(/sentence-builder\/pierre$/);
    await startDay(page);
    await button(page,'Go back to previous page').click();
    await expect(button(page,'The late arrival')).toBeFocused();
    await button(page,'Go back to previous page').click();
    await expect(page).toHaveURL(/sentence-builder$/);
    await expect(button(page,'Speed Run')).toBeVisible();
    await expect(page.getByRole('timer')).toHaveCount(0);
});

test('an unfamiliar greeting can be repaired without a token or a score',async({page})=>{
    await page.goto(route);
    await button(page,'The late arrival').click();
    const before=await progress(page);
    await button(page,'Type my answer').click();
    const answer=page.getByRole('textbox',{name:'Your French translation'});
    await answer.fill('Je suis Lina.');
    await answer.press('Enter');
    await button(page,'Show the model').click();
    await expect(page.getByText('Use this model, then try it yourself.')).toBeVisible();
    await (await dayVoices(page)).line(page,stops[0].turns[0].targetSentence);
    await button(page,'Hide model').click();
    await button(page,'Use word tiles').click();
    await expect(page.getByRole('button',{name:/^Hint/})).toHaveCount(0);
    await button(page,'Type my answer').click();
    await expect(answer).toHaveValue('Je suis Lina.');
    await answer.fill("Je m'appelle Pierre");
    await answer.press('Enter');
    await page.locator('[data-reply] [data-pronounce=parles]').press('Enter');
    await expect(page.getByRole('dialog')).toContainText('/paʁl/');
    await page.keyboard.press('Escape');
    expect(await progress(page)).toEqual(before);
});

test('grammar help and long phrases stay readable with 200% text and extra spacing',async({page})=>{
    await page.setViewportSize({width:320,height:700});
    await page.goto(route);
    await enlargeText(page,'.pierre-day');
    await button(page,'The surprise').click();
    await expect(page.getByText('Build the French sentence',{exact:true})).toBeVisible();
    // Visually hidden labels such as “Earlier form” deliberately occupy one pixel.
    const width=()=>page.locator('main,main *').evaluateAll(nodes=>nodes.filter(n=>!n.closest('svg,.sr-only')&&
        n.clientWidth&&n.scrollWidth-n.clientWidth>2).map(n=>[n.className,n.textContent.slice(0,20),n.scrollWidth-n.clientWidth]));
    expect(await width()).toEqual([]);
    await button(page,'Type my answer').click();
    const input=page.getByRole('textbox',{name:'Your French translation'});
    await input.fill('un pomme');
    await button(page,'Check answer').click();
    const close=button(page,'Close grammar help');
    await expect(close).toBeVisible();
    await expect(page.getByRole('complementary',{name:'Grammar help'})).toContainText('Earlier form');
    expect((await close.boundingBox()).width).toBeGreaterThanOrEqual(44);
    expect(await width()).toEqual([]);
    await close.click();
    await expect(input).toBeFocused();
    await input.fill('Il fait beau ce matin');
    await button(page,'Check answer').click();
    await button(page,'Show meaning').click();
    expect(await width()).toEqual([]);
});
