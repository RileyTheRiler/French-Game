import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';

async function read(page,lang,width,height) {
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.setViewportSize({width,height});
    await page.goto('/practice');
    await page.getByLabel('Learning language').selectOption(lang);
    await button(page,'C2').click();
    await page.goto('/practice/read');
    await expect(page.getByRole('heading',{name:'Reading',exact:true})).toBeFocused();
    await page.evaluate(()=>document.fonts.ready);
}

for(const [lang,width,height] of [['fr',320,676],['es',568,320],['fr',1280,840]]) {
    test(lang+' · '+width+'px · reach the first answer in four Tabs and revisit any passage word', async({page})=>{
        await read(page,lang,width,height);
        const passage=page.locator('.ll-question .ll-passage');
        const toolbar=passage.getByRole('toolbar');
        const words=toolbar.locator('button[data-pronounce]');
        const legend=toolbar.locator('.sound-keys');
        const reading=await toolbar.textContent();
        expect(await words.count()).toBeGreaterThan(20);
        await expect(toolbar.locator('button[tabindex="0"]')).toHaveCount(1);
        await expect(legend).toBeHidden();
        const key=name=>page.keyboard.press(name);
        await key('Tab');
        await expect(button(page,'Save for later')).toBeFocused();
        await key('Tab');
        await expect(words.first()).toBeFocused();
        await expect(legend).toBeVisible();
        await expect(toolbar).toHaveText(reading);
        await key('Tab');
        await expect(button(passage,'Listen')).toBeFocused();
        await expect(legend).toBeVisible();
        await key('Tab');
        await expect(page.locator('.ll-question .ll-choice').first()).toBeFocused();
        await key('Shift+Tab');
        await key('Shift+Tab');
        await expect(words.first()).toBeFocused();

        // Walk the whole passage so a fixed navigation bar cannot hide a line.
        const count=await words.count();
        const bounds=[];
        for(let i=0;i<count;i++) {
            if(i) await key('ArrowRight');
            const state=await toolbar.evaluate(group=>{
                const selected=document.activeElement;
                const rect=selected.getBoundingClientRect();
                const nav=document.querySelector('.ll-nav');
                const limit=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight;
                const list=[...group.querySelectorAll('button[data-pronounce]')];
                return {index:list.indexOf(selected),top:rect.top,bottom:rect.bottom,limit};
            });
            if(state.index!==i || state.top < -1 || state.bottom>state.limit+1) bounds.push([i,state]);
        }
        expect(bounds).toEqual([]);
        await key('ArrowRight');
        await expect(words.last()).toBeFocused();
        await key('Home');
        await expect(words.first()).toBeFocused();
        await key('End');
        await expect(words.last()).toBeFocused();
        await key('Enter');
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.sound-heading strong')).toHaveText(await words.last().textContent());
        await key('ArrowLeft');
        await expect(dialog.locator('.sound-heading strong')).toHaveText(await words.nth(count-2).textContent());
        await key('Escape');
        await expect(words.nth(count-2)).toBeFocused();
        await expect(toolbar.locator('button[tabindex="0"]')).toHaveCount(1);
        await key('Tab');
        await expect(button(passage,'Listen')).toBeFocused();
        await key('Shift+Tab');
        await expect(words.nth(count-2)).toBeFocused();
        await expect(toolbar).toHaveText(reading);
        if(width===320) {
            const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
            expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
        }
        expect((await getProfile(page,lang)).recent).toHaveLength(0);
        await key('Tab');
        await key('Tab');
        await key('Enter');
        await expect(page.locator('.ll-feedback')).toBeVisible();
        expect((await getProfile(page,lang)).recent).toHaveLength(1);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('mouse inspection still reaches a word outside the Tab sequence',async({page})=>{
    await read(page,'es',375,770);
    const group=page.locator('.ll-passage').getByRole('toolbar');
    const word=group.getByRole('button').nth(3);
    await expect(word).toHaveAttribute('tabindex','-1');
    const title=await word.textContent();
    await word.hover();
    await expect(page.getByRole('dialog').locator('.sound-heading strong')).toHaveText(title);
    await word.click();
    await expect(group.locator('.sound-keys')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(word).toBeFocused();
    await expect(word).toHaveAttribute('tabindex','0');
});

test('switching from Escape to a mouse press keeps Next under the pointer',async({page})=>{
    await page.setViewportSize({width:375,height:812});
    await page.goto('/practice/verbs');
    const before=await page.locator('.ll-round').getAttribute('data-card');
    await button(page,'Show answer').click();
    const solution=page.locator('.ll-solution');
    const first=solution.locator('button[data-pronounce]').first();
    await first.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(first).toBeFocused();
    await expect(solution.locator('.sound-keys')).toBeVisible();
    const next=button(page,'Next');
    await next.scrollIntoViewIfNeeded();
    const box=await next.boundingBox();
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
    await page.mouse.down();
    expect((await next.boundingBox()).y).toBeCloseTo(box.y,0);
    await page.mouse.up();
    await expect(page.locator('.ll-round')).not.toHaveAttribute('data-card',before);
    await expect(page.locator('#response')).toBeVisible();
});

test('the accessible heading and phrase match the visible French shadowing model',async({page})=>{
    await page.goto('/pronunciation');
    await button(page,'Shadow').click();
    const heading=page.locator('h2:has([data-phrase])').first();
    await expect(heading).toBeVisible();
    const phrase=(await heading.textContent()).trim();
    await expect(heading).toHaveAccessibleName(phrase);
    await expect(heading.getByRole('toolbar')).toHaveAccessibleName(phrase);
});
