import { test, expect } from '@playwright/test';
import { audit, hear, start } from './recordedExamples';
import { enlargeText } from './reading';
import { button, getProfile } from './helpers';
import { playroomWords } from '../src/learning/data/first';
import { picturePhrase } from '../src/learning/growth/picturePhrases';
import { familyRequest, wantVerb } from '../src/learning/growth/requests';
import { readFileSync } from 'node:fs';
import { recordingCheck } from '../scripts/recording-check.mjs';

const nouns=JSON.parse(readFileSync('src/learning/growth/firstReports.json','utf8'));
const later=JSON.parse(readFileSync('src/learning/growth/laterReports.json','utf8'));
test.use({viewport:{width:320,height:725},hasTouch:true,reducedMotion:'reduce'});
for (const lang of ['fr','es']) {
    test(lang+' · each noun has three speech samples and an optional unscored model',async({page})=>{
        await start(page,lang,'/grow','.kite-about');
        const profile=await getProfile(page,lang);
        await page.locator('.kite-about summary').press('Enter');
        const panel=page.locator('.kite-reports');
        const laterPanel=panel.locator('.kite-later');
        const {reports,items}=later[lang];
        await expect(laterPanel.locator('dl')).toHaveCount(0);
        await button(panel,'18 to 30 months').press('Space');
        await expect(button(laterPanel,'Noun')).toHaveAttribute('aria-pressed','true');
        await expect(laterPanel).not.toContainText('more complex options');
        const listen=await recordingCheck(page,lang);
        for (const {meaning,object} of playroomWords(lang)) {
            const {prompt,line}=picturePhrase(lang,object);
            await button(panel,'Reports for '+meaning).tap();
            await expect(laterPanel.locator('dt')).toHaveText(['18 months','24 months','30 months']);
            await expect(laterPanel.locator('dd')).toHaveText(
                Object.entries(reports).map(([age,n])=>items[object].said[age]+' of '+n));
            const noun=nouns[lang].items[object].word;
            const term=laterPanel.locator('button[data-pronounce]');
            await expect(term).toHaveText(noun);
            if (object==='water') {
                await term.tap();
                await expect(page.locator('.sound-heading strong')).toHaveText(noun);
                await listen(page.getByRole('dialog'),noun);
                await page.keyboard.press('Escape');
            }
            await expect(panel.locator('.phrase-model')).toHaveCount(0);
            await button(panel,'Try a phrase').press('Space');
            await expect(panel.locator('.phrase-cue')).toHaveText(prompt);
            await expect(panel.locator('.phrase-model')).toHaveCount(0);
            await button(panel,'Show an example').press('Enter');
            await expect(panel.locator('.phrase-text')).toHaveText(line);
            await listen(panel.locator('.phrase-model'),line);
        }
        await audit(page);
        await button(panel,'18 to 30 months').tap();
        await expect(laterPanel.locator('dl')).toBeHidden();
        expect(await getProfile(page,lang)).toEqual(profile);
        expect(await page.pageErrors()).toEqual([]);
    });

    test(lang+' · rehearsing a phrase after a picture match keeps exactly one attempt',async({page})=>{
        await start(page,lang,'/','.ll-nursery');
        const nursery=page.locator('.ll-nursery');
        await expect(button(nursery,'Try a phrase')).toHaveCount(0);
        await button(nursery,'ball').tap();
        await expect(button(nursery,'Next')).toBeFocused();
        const profile=await getProfile(page,lang);
        await button(nursery,'Try a phrase').tap();
        await button(nursery,'Show an example').tap();
        await expect(nursery.locator('.phrase-text')).toHaveText(picturePhrase(lang,'ball').line);
        await hear(page,nursery.locator('.phrase-model'),true);
        const noun=nursery.locator('.phrase-text [data-pronounce]').last();
        await noun.tap();
        await expect(page.locator('.sound-heading strong')).toHaveText(lang==='fr'?'ballon':'pelota');
        await page.keyboard.press('Escape');
        await button(nursery,'Hide example').tap();
        await expect(nursery.locator('.phrase-text')).toHaveCount(0);
        await button(nursery,'Try a phrase').tap();
        await expect(nursery.locator('.phrase-cue')).toBeHidden();
        await button(nursery,'Next').tap();
        await expect(button(nursery,'Try a phrase')).toHaveCount(0);
        expect(await getProfile(page,lang)).toEqual(profile);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('enlarged word reports and phrases stay readable and reset when switching languages',async({page})=>{
    await start(page,'fr','/grow','.kite-about');
    await enlargeText(page);
    const panel=page.locator('.kite-reports');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await page.locator('.kite-about summary').tap();
        await expect(button(panel,'Reports for ball')).toHaveAttribute('aria-pressed','true');
        await expect(button(panel,'18 to 30 months')).toHaveAttribute('aria-expanded','false');
        await button(panel,'Reports for cat').tap();
        await button(panel,'18 to 30 months').tap();
        await button(panel,'Try a phrase').tap();
        await button(panel,'Show an example').tap();
        await expect(panel.locator('.phrase-text')).toHaveText(picturePhrase(lang,'cat').line);
        for(const width of [320,440,568,800,1280]) {
            await page.setViewportSize({width,height:725});
            const bad=await panel.evaluate(root=>{
                const panel=root.getBoundingClientRect();
                return [...root.querySelectorAll('button,dt,dd,.kite-scale,strong,a')].filter(node=>{
                    const box=node.getBoundingClientRect();
                    return box.left<panel.left-1 || box.right>panel.right+1 ||
                        box.left< -1 || box.right>innerWidth+1 || node.scrollWidth>node.clientWidth+1;
                }).map(n=>n.textContent);
            });
            expect(bad,lang+' at '+width).toEqual([]);
        }
        await page.setViewportSize({width:320,height:725});
        await audit(page);
    }
});

for (const lang of ['fr','es']) {
    test(lang+' · compare the same checklists, change the request and keep it unscored',async({page})=>{
        await start(page,lang,'/grow','.kite-about');
        const profile=await getProfile(page,lang);
        const hearClip=await recordingCheck(page,lang);
        await page.locator('.kite-about summary').press('Enter');
        const panel=page.locator('.kite-reports');
        const laterPanel=panel.locator('.kite-later');
        await button(panel,'18 to 30 months').press('Enter');
        await button(laterPanel,'Noun and verb').press('Space');
        await expect(button(laterPanel,'Noun and verb')).toHaveAttribute('aria-pressed','true');
        await expect(laterPanel).toContainText('separate words');
        await expect(laterPanel.locator('dd')).toHaveText(lang==='fr'?
            ['1 of 64','35 of 193','35 of 82']:['11 of 75','51 of 126','167 of 297']);
        await expect(laterPanel).toContainText(lang==='fr'?'12 of these 35':'79 of 89');
        await expect(laterPanel).not.toContainText(lang==='fr'?'79 of 89':'12 of these 35');
        const verb=laterPanel.locator('.kite-verb');
        await hearClip(verb,wantVerb[lang]);
        await verb.locator('[data-pronounce]').tap();
        await expect(page.locator('.sound-heading strong')).toHaveText(wantVerb[lang]);
        await hearClip(page.getByRole('dialog'),wantVerb[lang]);
        await page.keyboard.press('Escape');
        const request=laterPanel.locator('.kite-request');
        const {reports,items}=later[lang];
        const pictures=playroomWords(lang);
        for (const [i,{meaning,object}] of pictures.entries()){
            const {line,prompt}=familyRequest(lang,object);
            await button(panel,'Reports for '+meaning).tap();
            await expect(laterPanel.locator('dd')).toHaveText(
                Object.entries(reports).map(([age,n])=>items[object].withVerb[age]+' of '+n));
            await expect(request).toContainText(prompt);
            await expect(request.locator('.request-line')).toHaveCount(0);
            await button(request,'Show request').tap();
            await expect(request.locator('.request-line')).toHaveText(line);
            await hearClip(request,line,i%2===0?'Listen':'Listen slowly');
            if(object==='ball')await audit(page);
            await button(request,'Another picture').press('Enter');
            await expect(request.locator('h4')).toBeFocused();
            await expect(request.locator('.request-line')).toHaveCount(0);
            await expect(request).toContainText(familyRequest(lang,pictures[(i+1)%pictures.length].object).prompt);
        }
        await button(laterPanel,'Noun').tap();
        await expect(verb).toHaveCount(0);
        await expect(laterPanel.locator('dd')).toHaveText(lang==='fr'?
            ['26 of 64','162 of 193','77 of 82']:['43 of 75','100 of 126','224 of 297']);
        expect(await getProfile(page,lang)).toEqual(profile);
    });
}
