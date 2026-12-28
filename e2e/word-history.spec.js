import { test, expect } from '@playwright/test';
import { audit, hear, start } from './recordedExamples';
import { getProfile } from './helpers';
import { initialProfile, place, record, recordScene } from '../src/learning/model';
import { firstWords } from '../src/learning/data/first';
import { scenes, turnsPerScene } from '../src/learning/growth/steps';

for (const lang of ['fr','es']) {
    test.describe('One word across ages · '+lang,()=>{
        test.use({viewport:lang==='fr'?{width:1280,height:850}:{width:320,height:710},reducedMotion:'reduce'});
        test('recall, reveal, hear and inspect earlier uses without changing the learner record',async({page})=>{
            let profile=place(initialProfile(),'C2',[]);
            for(const word of firstWords(lang)) profile=record(profile,word,{correct:true});
            for(const scene of scenes) for(let i=0;i<turnsPerScene;i++) profile=recordScene(profile,scene.id,i,true);
            await page.addInitScript(({lang,profile})=>{
                localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(profile));
            },{lang,profile});
            await start(page,lang,'/grow','.kite-word-history');
            const history=page.locator('.kite-word-history');
            await history.locator('> summary').press('Enter');
            await expect(history.locator('section')).toHaveCount(3);
            const models=history.locator('.kite-example');
            await expect(models.first()).toBeHidden();
            const first=history.locator('li summary').first();
            await expect(first).toHaveAccessibleName(/^Show model/);
            for(const summary of await history.locator('li summary').all()) await summary.click();
            await expect(first).toHaveAccessibleName(/^Hide model/);
            await expect(models.first()).toContainText(lang==='fr'?'Maman !':'el agua');
            await expect(models.last()).toContainText(lang==='fr'?'réparerait':'arreglaría');
            await audit(page);
            await hear(page,models.first());
            await hear(page,models.last());
            await models.last().locator('[data-pronounce]').last().click();
            await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
            await page.keyboard.press('Escape');
            expect(await getProfile(page,lang)).toEqual(JSON.parse(JSON.stringify(profile)));
        });
    });
}
