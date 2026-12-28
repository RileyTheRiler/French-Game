import { test,expect } from '@playwright/test';
import { audit,hear,start } from './recordedExamples';
import { getProfile,button } from './helpers';
import { playroomWords } from '../src/learning/data/first';

for(const lang of ['fr','es']) {
    test.describe('Caregiver reports · '+lang,()=>{
        test.use({viewport:lang==='fr'?{width:1280,height:840}:{width:320,height:710},reducedMotion:'reduce',hasTouch:lang==='es'});
        test('explore eight reported words by keyboard or touch without completing a match',async({page})=>{
            await start(page,lang,'/grow','.kite-about');
            const original=await getProfile(page,lang);
            const about=page.locator('.kite-about');
            const sample=about.getByRole('region',{name:'Why start by pointing?'});
            await expect(sample).toBeHidden();
            await about.locator('summary').press('Enter');
            await expect(sample).toBeVisible();
            await expect(sample.getByRole('definition')).toHaveText(lang==='fr'?['33 of 99','10 of 99']:['65 of 89','8 of 89']);
            const objects=sample.getByRole('group',{name:'Choose a playroom word'});
            await expect(objects.getByRole('button')).toHaveCount(8);
            for(const word of playroomWords(lang)) {
                const picture=button(objects,'Reports for '+word.meaning);
                if(lang==='es') await picture.tap();
                else await picture.press('Space');
                await expect(picture).toHaveAttribute('aria-pressed','true');
                await expect(objects.getByRole('button',{pressed:true})).toHaveCount(1);
                await expect(sample.locator('.kite-sample-label')).toContainText(word.answer);
                if(word.object==='book') await expect(sample.getByRole('definition')).toHaveText(
                    lang==='fr'?['56 of 99','22 of 99']:['17 of 89','1 of 89']);
                const smallTargets=await sample.locator('button').evaluateAll(nodes=>nodes.filter(node=>{
                    const {width,height}=node.getBoundingClientRect();
                    return width<40||height<40;
                }).map(node=>node.getAttribute('aria-label')||node.innerText));
                expect(smallTargets).toEqual([]);
                await hear(page,sample);
            }
            await audit(page);
            const noun=sample.locator('[data-pronounce]').last();
            await noun.click();
            await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('.kite-word-history')).toHaveCount(0);
            await expect(sample.getByRole('link')).toHaveAttribute('href',/GROWTH.md#what-the-observations-support$/);
            expect(await getProfile(page,lang)).toEqual(original);
            expect(await page.pageErrors()).toEqual([]);
        });
    });
}
