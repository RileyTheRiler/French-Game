import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { album } from '../src/data/album';
import { CULTURE_QUESTIONS } from '../src/data/cultureData';
import { button } from './helpers';
import { enlargeText } from './reading';
import { fillAlbum } from './album';

test.use({viewport:{width:340,height:740},reducedMotion:'reduce'});
test.beforeEach(async({page})=>{
    await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined}));
    await page.goto('/game/culture-quest');
    await expect(button(page,'Read message')).toBeEnabled();
});
test.afterEach(async({page})=>expect(await page.pageErrors()).toEqual([]));

const saved = page => page.evaluate(()=>({
    fr:localStorage.getItem('lingolift.v1.fr'),
    es:localStorage.getItem('lingolift.v1.es'),
    xp:JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp||0
}));

test('both albums play the matching messages, labels and changed requests',async({page})=>{
    test.slow();
    const before=await saved(page);
    const listen=await recordingCheck(page,'fr');
    const first=await fillAlbum(page,listen);
    await button(page,'Try five different requests').click();
    const second=await fillAlbum(page,listen,false);
    for(let i=0;i<first.length;i++) expect(new Set([first[i],second[i]])).toEqual(new Set(album[i].labels));
    expect(await saved(page)).toEqual(before);
});

test('a learner can inspect answer words, close with Escape and still choose either photo',async({page})=>{
    await button(page,'Normal speed').click();
    await expect(button(page,'Slow speed')).toHaveAttribute('aria-pressed','true');
    await button(page,'Read message').press('Enter');
    await page.locator('[data-passage] [data-pronounce=celle]').press('Enter');
    await expect(page.getByRole('dialog')).toContainText('the one of the croissant');
    await page.keyboard.press('Escape');
    await button(page,'Sounds').click();
    const choice = button(page,'La baguette');
    await choice.locator('[data-pronounce=baguette]').click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of baguette'});
    await expect(panel).toContainText('/bagɛt/');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
    await expect(choice).toBeEnabled();
    await button(page,'Done').click();
    await choice.press('Enter');
    await expect(choice).toBeDisabled();
});

test('the album fits at 200% text with increased spacing and retains readable labels',async({page})=>{
    // Set the draw for this test only, so the second stop always has
    // d’aujourd’hui followed by the period that used to overflow.
    await page.addInitScript(()=>{Math.random=()=>0.12;});
    await page.reload();
    await page.setViewportSize({width:320,height:700});
    await enlargeText(page,'main');
    await button(page,'Read message').click();
    const transcript=await page.locator('[data-passage]').textContent();
    const side=album[0].notes.findIndex(note=>note.text===transcript);
    await button(page,album[0].labels[side]).click();
    const check=async()=>{
        const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        expect(scan.violations).toEqual([]);
        const wide=await page.locator('main,main *').evaluateAll(nodes=>nodes.filter(node=>
            !node.closest('svg')&&node.clientWidth&&node.scrollWidth>node.clientWidth+2).map(n=>({
                name:n.className,text:n.textContent.slice(0,27),width:n.clientWidth,scroll:n.scrollWidth,
                children:[...n.children].map(el=>[el.className,el.getBoundingClientRect().width,getComputedStyle(el).transform])
            })));
        expect(wide).toEqual([]);
    };
    await check();
    await button(page,'Add to album').click();
    await button(page,'Show a request').click();
    await check();
    await button(page,'Next message').click();
    await button(page,'Read message').click();
    await expect(page.locator('[data-passage]')).toContainText('d’aujourd’hui.');
    await button(page,'Hide message').hover();
    await check();
    await expect(button(page,'Hide message')).toHaveCSS('transform','none');
});

test('original trivia credits one round, shows facts and restarts in place',async({page})=>{
    const before=await saved(page);
    await page.evaluate(()=>window.keptDocument=true);
    await button(page,'Play classic trivia').click();
    const seen=[];
    for(let i=0;i<5;i++) {
        const prompt=page.locator('main h3');
        await expect(prompt).toBeVisible();
        const label=await prompt.textContent();
        const card=CULTURE_QUESTIONS.find(q=>q.question===label);
        seen.push(card.id);
        const answer=i===1?card.options.find(s=>s!==card.answer):card.answer;
        await button(page,answer).press('Enter');
        await expect(button(page,answer)).toBeDisabled();
        await expect(page.getByText(card.fact)).toBeVisible();
        await expect(page.locator('main [tabindex="-1"]').last()).toBeFocused();
        expect(await saved(page)).toEqual(before);
        const next=button(page,i===4?'Finish quiz':'Next question');
        if(i===4)await next.evaluate(b=>{ b.click(); b.click(); });
        else await next.press('Enter');
    }
    expect(new Set(seen).size).toBe(5);
    await expect(page.getByRole('heading',{name:'4 of 5 correct'})).toBeVisible();
    await expect.poll(()=>saved(page)).toEqual({...before,xp:before.xp+60});
    await button(page,'Play again').click();
    await expect(page.getByRole('heading',{name:/Classic trivia · 1 of 5/})).toBeFocused();
    expect(await page.evaluate(()=>window.keptDocument)).toBe(true);
    await button(page,'Go back to previous page').click();
    await expect(button(page,'Read message')).toBeEnabled();
    expect(await saved(page)).toEqual({...before,xp:before.xp+60});
});

test('at 200% text a hover preview leaves baguette clickable in the message',async({page})=>{
    await button(page,'Read message').click();
    await enlargeText(page,'main');
    const word=page.locator('[data-passage] [data-pronounce="baguette"]').first();
    const panel=page.getByRole('dialog',{name:'Pronunciation of baguette'});
    for(const [width,height,position] of [[320,720,.5],[568,320,.5],[360,780,.24],[820,740,.75]]) {
        await page.setViewportSize({width,height});
        await page.mouse.move(1,1);
        await word.evaluate((el,position)=>{
            const rect=el.getBoundingClientRect();
            window.scrollBy(0,rect.top+rect.height/2-innerHeight*position);
        },position);
        await word.hover();
        await expect(panel).toContainText('/bagɛt/');
        const target=await word.boundingBox();
        const preview=await panel.boundingBox();
        const separated=preview.y+preview.height<=target.y||preview.y>=target.y+target.height;
        expect(separated,JSON.stringify({width,height,target,preview})).toBe(true);
        await word.click();
        await expect(panel).toBeFocused();
        await page.keyboard.press('Escape');
        await expect(word).toBeFocused();
        await expect(panel).toHaveCount(0);
    }
});
