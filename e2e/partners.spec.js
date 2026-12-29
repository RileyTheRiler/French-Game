import { test, expect } from '@playwright/test';
import { audit, hear, start } from './recordedExamples';
import { button, getProfile } from './helpers';
import { hiddenSticker, noLocation, privatePlace } from './stickers';
import { direction, echo, objectLabel, opposite, places, placeLabel } from '../src/learning/stickers/lines';

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

for(const lang of ['fr','es']) {
    test(lang+' · a pair can check a guess, give another clue and finish all four pages',async({page})=>{
        test.setTimeout(85_000);
        await page.setViewportSize(lang==='fr'?{width:1180,height:810}:{width:320,height:640});
        if(lang==='fr') await start(page,lang,'/stickers','.sb-book');
        else await start(page,lang,'/practice','.ll-library');
        const saved=()=>Promise.all(['fr','es'].map(l=>getProfile(page,l)));
        const before=await saved();
        await page.getByRole('link',{name:lang==='fr'?'Play together on one device':'Play together',exact:true}).click();
        const h=page.locator('#pt-heading');
        const area=page.locator('.pt-book .sb-turn');
        const press=name=>button(area,name).press('Enter');
        await expect(h).toHaveText('Choose your roles');
        await press('Start with Sun');
        const used=new Set();
        for(let i=0;i<4;i++) {
            const asking=i%2?'Moon':'Sun';
            const giving=i%2?'Sun':'Moon';
            const {thing,line}=await hiddenSticker(page,lang);
            used.add(thing);
            await expect(h).toContainText(asking);
            await expect(h).toBeFocused();
            await expect(area.locator('.pt-sample')).toHaveCount(0);
            await expect(page.locator('.sb-page')).toHaveText('Page '+(i+1)+' of 4');
            if(i===0) {
                await press('How to ask');
                await expect(area.locator('.pt-model')).toHaveText(line);
                await hear(page,area,true);
                const word=area.locator('.pt-model .sound-word').first();
                await word.press('Enter');
                await expect(page.getByRole('dialog')).toBeVisible();
                await page.keyboard.press('Escape');
                await expect(word).toBeFocused();
                await audit(page);
            }
            await press('Pass to '+giving);
            await expect(page.locator('.sb-scene,.pt-sample,.sound-popover')).toHaveCount(0);
            await press(giving+', open your picture');
            const answer=await privatePlace(page,thing);
            if(i===0) {
                await button(page,'Text view').press('Enter');
                await expect(page.locator('.sb-text li')).toHaveCount(4);
                await press('Help with my clue');
                await expect(area.locator('.pt-model')).toHaveText(direction(lang,thing,answer).text);
                await hear(page,area);
                await audit(page);
            }
            await press('Hide and pass to '+asking);
            await noLocation(page);
            await expect(page.locator('.sb-text li')).toHaveCount(0);
            if(i===0) {
                await audit(page);
                await press('Go to numbered spots');
                await expect(page.locator('.sb-pin').first()).toBeFocused();
                const wrong=opposite[answer];
                await page.locator('.sb-pin').nth(places.indexOf(wrong)).press('Space');
                await press('How to check');
                await expect(area.locator('.pt-model')).toHaveText(echo(lang,wrong).text);
                await press('Check together');
                await expect(h).toContainText('Try another clue');
                await expect(page.locator('.sb-text')).not.toContainText(placeLabel[answer]);
                await hear(page,area);
                await press('Ask for another clue');
                await expect(page.locator('.sb-text,.pt-sample,.sb-scene')).toHaveCount(0);
                await press(giving+', open your picture');
                expect(await privatePlace(page,thing)).toBe(answer);
                await press('Help with my clue');
                await expect(area.locator('.pt-model')).toHaveText(direction(lang,thing,answer,true).text);
                await press('Hide and pass to '+asking);
                await noLocation(page);
            }
            if(i===2) {
                await press('Compare without guessing');
                await expect(h).toHaveText('Take a look');
            } else {
                const location=page.locator('.sb-text button').nth(places.indexOf(answer));
                await location.press('Space');
                if(i===1) {
                    await press('Move sticker');
                    await noLocation(page);
                    await location.press('Enter');
                }
                await press('Check together');
                await expect(h).toHaveText('Same spot!');
            }
            await expect(area).toContainText('The '+objectLabel[thing]+' is '+placeLabel[answer]+'.');
            await press(i===3?'See the album':'Swap roles');
        }
        expect(used.size).toBe(4);
        await expect(h).toHaveText('The album is ready!');
        await expect(area.locator('li')).toHaveCount(4);
        await expect(area).toContainText('Moved after a mix-up');
        await expect(area).toContainText('Compared the pictures');
        await audit(page);
        await press('New pictures');
        await expect(h).toContainText('Sun');
        await expect(page.locator('.sb-page')).toHaveText('Page 1 of 4');
        await page.getByRole('link',{name:'Play with Lina'}).click();
        await expect(page.locator('#sb-title')).toHaveText('Help Lina');
        expect(await saved()).toEqual(before);
    });
}

test('switching languages or going back removes the private drawing, clue and current turn',async({page})=>{
    await start(page,'es','/stickers','.sb-book');
    await page.getByRole('link',{name:'Play together on one device'}).click();
    for(const lang of ['es','fr']) {
        for(const step of ['Start with Sun','Pass to Moon','Moon, open your picture','Help with my clue']) {
            await button(page,step).click();
        }
        await expect(page.locator('.pt-model [data-pronounce]').first()).toHaveAttribute('lang',lang);
        await hear(page,page.locator('.pt-sample'));
        if(lang==='es') await page.getByLabel('Learning language').selectOption('fr');
        else {
            await page.goBack();
            await expect(page.locator('#sb-title')).toHaveText('Help Lina');
            await page.goForward();
        }
        await expect(page.locator('#pt-heading')).toHaveText('Choose your roles');
        await expect(page.locator('.sb-landed,.pt-sample,.sb-text')).toHaveCount(0);
    }
});
