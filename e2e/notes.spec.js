import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { initialProfile } from '../src/learning/model';
import { courses } from '../src/learning/course';
import { towns } from '../src/learning/data/town';

for(const lang of ['fr','es']) {
    test(lang+' · hear a lesson example from the hint and answer without submitting or grading twice',async({page})=>{
        await page.setViewportSize({width:lang==='es'?320:1050,height:740});
        const item=courses[lang].index['debate-fix-0'];
        const term=lang==='fr'?'Permettre':'Permitir';
        await page.addInitScript(({lang,p})=>{
            localStorage.setItem('lingolift.language',lang);
            localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(p));
            Object.defineProperty(window,'speechSynthesis',{value:undefined});
            window.heard=[];
            const play=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=async function(){
                await play.call(this);
                if (this.src.startsWith('blob:') && this.duration>0.15) window.heard.push(this.duration);
            };
        },{lang,p:{...initialProfile(),level:'B2',saved:[item.id]}});
        await page.goto('/practice/saved');
        await button(page,'Hint').click();
        const hint=page.locator('.ll-hint');
        await expect(hint).toHaveText(item.why);
        const word=button(hint,term);
        if(lang==='fr') {
            await word.hover();
            await expect(page.getByRole('dialog',{name:'Pronunciation of '+term})).toBeVisible();
        }
        await word.click();
        const panel=page.getByRole('dialog',{name:'Pronunciation of '+term});
        await expect(panel.locator('.pair').first()).toBeVisible();
        await button(panel,'Listen').click();
        await expect.poll(()=>page.evaluate(()=>window.heard.length)).toBe(1);
        await page.keyboard.press('Escape');
        await expect(panel).toBeHidden();
        expect((await getProfile(page,lang)).records).toEqual({});
        await page.locator('#response').fill(item.answer);
        await button(page,'Check').click();
        const feedback=page.locator('.ll-feedback');
        await expect(feedback).toHaveAttribute('data-result','guided');
        await expect(feedback).toContainText(item.why);
        await expect(feedback).not.toContainText(/[‹›]/u);
        await button(feedback,term).press('Enter');
        await expect(panel).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(button(feedback,term)).toBeFocused();
        const profile=await getProfile(page,lang);
        expect(profile.records[item.id]).toMatchObject({attempts:0,correct:0,assisted:1});
        expect(profile.recent).toEqual([]);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
        const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        expect(scan.violations.map(v=>v.id)).toEqual([]);
        expect(await page.pageErrors()).toEqual([]);
    });

    test(lang+' · a town correction keeps its wording and word sounds',async ({page})=>{
        await page.setViewportSize({width:375,height:720});
        const person=towns[lang].find(scene=>scene.nodes.start.choices.some(item=>item.noteParts));
        const i=person.nodes.start.choices.findIndex(item=>item.noteParts);
        const choice=person.nodes.start.choices[i];
        await page.addInitScript(lang=>localStorage.setItem('lingolift.language',lang),lang);
        await page.goto('/meet/'+person.id);
        if (person.place>=3) await button(page,'Choose a reply').click();
        await page.locator('.town-choice').nth(i).click();
        const note=page.locator('.town-note');
        await expect(note).toHaveText(choice.note);
        const word=note.locator('[data-pronounce]').first();
        const text=await word.textContent();
        await word.click();
        await expect(page.getByRole('dialog',{name:'Pronunciation of '+text})).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(note).toHaveText(choice.note);
        expect(await page.pageErrors()).toEqual([]);
    });
}
