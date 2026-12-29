import { expect, test } from '@playwright/test';
import { patternSets } from '../src/pronunciation/spellingPatterns';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { audit, start } from './recordedExamples';
import { checkMap, predict, predictFromKey } from './prediction';
import { predictionWords } from '../src/learning/data/trySounds';
import { enlargeText } from './reading';

const profiles=page=>page.evaluate(()=>['fr','es'].map(l=>localStorage.getItem('lingolift.v1.'+l)));

for(const lang of ['fr','es']){
    for (const letters of Object.keys(patternSets[lang])){
        test(lang+' · hear every result for '+letters+' using only the keyboard',async({page})=>{
            test.setTimeout(90000);
            await start(page,lang,'/sounds','.ll-lookup');
            const before=await profiles(page);
            const tried=await predict(page,lang,{letters,all:true,
                press:b=>b.press('Enter'),listen:await recordingCheck(page,lang)});
            expect(tried.length).toBeGreaterThan(1);
            const words=predictionWords(lang).filter(p=>p.letters===letters).map(p=>p.word);
            // A nearby hint may have excluded a clue. Use a different
            // source for a second round and check its recordings too.
            if(words.some(word=>!tried.includes(word))){
                tried.push(...await predict(page,lang,{letters,all:true,example:1,
                    press:b=>b.press('Enter'),listen:await recordingCheck(page,lang)}));
            }
            await page.goto('/sounds/walk');
            await page.getByRole('button',{name:'Sound key',exact:true}).press('Enter');
            const key=page.locator('.walk-key');
            const practice=await predictFromKey(page,lang,letters,{all:true,
                press:b=>b.press('Enter'),listen:await recordingCheck(page,lang)});
            expect(practice.length).toBeGreaterThan(1);
            // The key reserves the story clues. Together the two entry
            // points should cover even the words hidden by same-sound hints.
            expect([...new Set([...tried,...practice])].sort()).toEqual(words.sort());
            await key.locator('.sound-try-open').press('Enter');
            await key.getByRole('button',{name:'Cover sound key',exact:true}).press('Enter');
            await expect(key.locator('.sound-try-box')).toHaveCount(0);
            await key.getByRole('button',{name:'Show sound key',exact:true}).press('Enter');
            await expect(key.locator('.sound-try-open')).toHaveAttribute('aria-expanded','false');
            expect(await profiles(page)).toEqual(before);
            expect(await page.pageErrors()).toEqual([]);
        });
    }

    test(lang+' · predict inside a word, hear the contrast and leave the dialog at large text',async({page})=>{
        await page.setViewportSize({width:320,height:665});
        await start(page,lang,'/sounds','.ll-lookup');
        await enlargeText(page);
        const before=await profiles(page);
        const anchor=page.locator('.ll-spelling-prompt [data-pronounce]');
        await anchor.press('Enter');
        const dialog=page.getByRole('dialog');
        await dialog.locator('.pair').filter({has:page.getByText('x',{exact:true})}).press('Enter');
        const summary=dialog.locator('summary');
        await expect(dialog.locator('.sound-try-open')).toHaveCount(0);
        await summary.press('Enter');
        const trigger=dialog.getByRole('button',{name:'Predict a sound'});
        await trigger.press('Space');
        const round=dialog.locator('.sound-try');
        await expect(round).toBeFocused();
        await audit(page);
        await page.keyboard.press('Tab');
        await expect(round.getByRole('button').first()).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(round).toHaveAccessibleName('Sound comparison');
        const word=await round.locator('.sound-try-word [lang]').textContent();
        const listen=await recordingCheck(page,lang);
        await listen(round,word,'Hear '+word);
        await audit(page);
        await summary.press('Enter');
        await expect(round).toHaveCount(0);
        await summary.press('Enter');
        await expect(trigger).toHaveAttribute('aria-expanded','false');
        await trigger.press('Enter');
        await page.keyboard.press('Escape');
        await expect(dialog).toHaveCount(0);
        await expect(anchor).toBeFocused();
        expect(await profiles(page)).toEqual(before);
    });
}

test('compare a full word by hover, by press and by keyboard without playing on hover',async({page})=>{
    await start(page,'fr','/sounds/walk','.walk-sign');
    await page.getByRole('button',{name:'Sound key',exact:true}).click();
    const panel=page.locator('.walk-key');
    const button=name=>panel.getByRole('button',{name,exact:true});
    await button('Predict a sound').click();
    const word=await panel.locator('.sound-try-word [lang]').textContent();
    await panel.locator('.sound-try-options button').first().click();
    const example=panel.locator('.sound-try-options button').nth(1);
    const other=await example.locator('[lang]').textContent();
    await checkMap(panel,'fr',word,'ll');
    await example.hover();
    await checkMap(panel,'fr',other,'ll');
    const tiles=panel.locator('.sound-try-map li');
    await expect(tiles.locator('strong')).toHaveText(other==='ville'?['v','i','ll','e']:['f','i','ll','e']);
    await expect(tiles.locator('span').filter({hasText:'silent'})).toHaveCount(1);
    await expect(tiles.nth(2)).toContainText(other==='ville'?'/l/':'/j/');
    await panel.locator('.sound-try-word').hover();
    await checkMap(panel,'fr',word,'ll');
    expect(await page.evaluate(()=>window.played)).toEqual([]);
    await (await recordingCheck(page,'fr'))(panel,other,'Hear '+other);
    await panel.locator('.sound-try-word').hover();
    await checkMap(panel,'fr',other,'ll');
    await page.keyboard.press('Shift+Tab');
    await expect(button('Hear '+word)).toBeFocused();
    await checkMap(panel,'fr',word,'ll');
    expect(await page.evaluate(()=>window.played.length)).toBe(1);
});
