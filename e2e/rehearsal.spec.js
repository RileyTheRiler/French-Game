import {test,expect} from '@playwright/test';
import {button,getProfile} from './helpers';
import {audit,start} from './recordedExamples';
import {enlargeText} from './reading';
import {recordingCheck} from '../scripts/recording-check.mjs';
import {hearCall} from './rehearsal';

test.use({viewport:{width:360,height:740},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{expect(await page.pageErrors()).toEqual([]);});

for(const lang of ['fr','es']) for(const people of [1,2]) {
    test(lang+' · backstage passes for '+people+' · four calls, repair, note and replay',async({page})=>{
        test.setTimeout(120000);
        await page.addInitScript(n=>{Math.random=()=>n===1?.25:.75;},people);
        await start(page,lang,'/sounds/rehearsal','.cast-card');
        const before=await getProfile(page,lang);
        const listen=await recordingCheck(page,lang);
        for(let i=0;i<4;i++) {
            await expect(page.locator('.cast-top>span')).toContainText((i+1)+' of 4');
            await hearCall(page,lang,listen,i,people);
            if ((people===1 && i===0)||(people===2&&i===3)) await audit(page);
            await button(page,i===3?'Play again':'Next message').tap();
            await expect(page.locator('.cast-card h2')).toBeFocused();
            await expect(page.locator('.cast-transcript')).toBeEmpty();
        }
        await expect(page.locator('.cast-top>span')).toContainText('1 of 4');
        await expect(button(page,'Two passes')).toBeDisabled();
        expect(await getProfile(page,lang)).toEqual(before);
        const errors=(await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text());
        expect(errors).toEqual([]);
    });
}

test('keyboard, silent play, word help, return to the message and change language',async({page})=>{
    await page.addInitScript(()=>{Math.random=()=>.83;});
    await start(page,'fr','/sounds','.ll-lookup');
    await page.getByRole('link',{name:'Backstage passes'}).press('Enter');
    await expect(page.locator('.cast-card')).toBeVisible();
    await page.setViewportSize({width:320,height:704});
    await enlargeText(page);
    const choose=name=>button(page,name).press('Enter');
    await choose('Read message');
    await audit(page);
    await choose('Ask how many');
    await choose('Hear the message again');
    await expect(button(page,'One pass')).toBeDisabled();
    await choose('Read message');
    await choose('Ask how many');
    await choose('Show a question');
    await audit(page);
    await choose('Hide question');
    await choose('Ask Lina');
    await choose('Read message');
    await expect(page.locator('.cast-transcript')).toHaveText('Les deux.');
    await choose('Two passes');
    const plural=page.getByRole('group',{name:'Elles dansent ce soir.'});
    await button(plural,'Elles').focus();
    await page.keyboard.press('ArrowRight');
    await expect(button(plural,'dansent')).toBeFocused();
    await page.keyboard.press('Enter');
    const panel=page.getByRole('dialog');
    await expect(panel.locator('.sound-heading .ipa')).toHaveText('/dɑ̃s/');
    await page.keyboard.press('Escape');
    await expect(button(plural,'dansent')).toBeFocused();
    await audit(page);
    await button(plural,'Leave this note').press('Space');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.cast-top')).toContainText('Spanish · 1 of 4');
    await expect(page.locator('.cast-card')).toHaveAttribute('data-step','message');
    await choose('Read message');
    await expect(page.locator('.cast-transcript')).toHaveText('Bailan esta noche.');
    await choose('Two passes');
    await button(page.getByRole('group',{name:'Bailan esta noche.'}),'Leave this note').press('Enter');
    await page.locator('.cast-compare summary').press('Enter');
    await audit(page);
    expect(await page.evaluate(()=>window.played)).toEqual([]);
});

test('failed audio still allows the whole exchange by text',async({page})=>{
    await page.route('**/speech/*.bin',route=>route.abort());
    await page.addInitScript(()=>{Math.random=()=>.15;});
    await start(page,'fr','/sounds/rehearsal','.cast-card');
    const choose=name=>button(page,name).tap();
    await choose('Listen');
    await expect(page.locator('.cast-card').getByRole('status')).toContainText('Audio unavailable');
    await choose('Read message');
    await choose('Ask how many');
    await choose('Ask Lina');
    await choose('Read message');
    await choose('One pass');
    await button(page.getByRole('group',{name:'Elle danse ce soir.'}),'Leave this note').tap();
    await expect(button(page,'Next message')).toBeVisible();
    expect(await page.evaluate(()=>window.played)).toEqual([]);
});
