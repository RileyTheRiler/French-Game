import {test,expect} from '@playwright/test';
import { useReader } from './passage.js';
import { button } from './helpers.js';
import { audit, start } from './recordedExamples.js';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { enlargeText } from './reading.js';
import { french } from '../src/learning/data/fr';
import { spanish } from '../src/learning/data/es';
import { phraseTokens } from '../src/pronunciation/tokenize';

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

for (const [lang,units] of [['fr',french],['es',spanish]]) {
    test(lang+' · read a passage, inspect a word and recall exactly what the writer used',async({page})=>{
        await start(page,lang,'/sounds','.ll-lookup');
        await page.getByRole('link',{name:'Read a passage'}).click();
        await useReader(page,lang,{listen:await recordingCheck(page,lang),check:audit});
    });

    for(const level of ['A1','A2','B1','B2','C1','C2']) {
        test(lang+' · open each '+level+' sample, hear the recorded text and find the clue',async({page})=>{
            test.setTimeout(60_000);
            await start(page,lang,'/sounds/read','.rp-reader');
            const listen=await recordingCheck(page,lang);
            const samples=units.filter(unit=>unit.level===level);
            expect(samples).toHaveLength(4);
            for(const {id,read:[text,question,answer]} of samples){
                await page.getByLabel('Choose a passage').selectOption(id);
                await button(page,'Open passage').click();
                const paper=page.locator('.rp-lines');
                await expect(paper).toHaveText(text);
                await expect(paper.locator('button[data-pronounce]')).toHaveCount(phraseTokens(text).length);
                await listen(page.locator('.rp-audio'),text,'Listen to page');
                await expect(page.locator('.rp-prompt')).toContainText(question);
                await button(page,'Show an answer').click();
                await expect(page.locator('.rp-prompt')).toContainText(answer);
                await expect(page.locator('.rp-prompt')).not.toContainText('‹');
                await button(page,'Choose text').click();
            }
        });
    }
}

test('a word selected with arrows keeps its neighbour and a linked French reading',async({page})=>{
    await page.goto('/sounds/read');
    await page.locator('textarea').fill('Deux amis. Deux, amis. « L’eau est là ! »');
    await button(page,'Read my text').click();
    const labels=page.locator('.rp-lines button[data-pronounce]');
    await expect(labels.first()).toHaveAttribute('data-next','amis');
    await expect(labels.nth(2)).not.toHaveAttribute('data-next','amis');
    await labels.first().press('Enter');
    await expect(page.locator('.sound-heading strong')).toHaveText('Deux');
    await expect(page.locator('.sound-popover [data-liaison]')).toHaveCount(1);
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('.sound-heading strong')).toHaveText('amis');
    await page.keyboard.press('Escape');
    await expect(page.locator('.rp-side select')).toHaveValue('amis');
    await button(page,'Cover this word').click();
    await expect(page.locator('.rp-lines')).toContainText('Deux ____. Deux, ____.');
    await button(page,'Reveal word').click();
    await expect(page.locator('.rp-answer')).toHaveText('amis');
});

test('edit a long import without leaking the draft into another language or HTML',async({page})=>{
    await page.goto('/sounds/read');
    const source='𐌰 5 ++';
    const field=page.locator('textarea');
    await field.fill(source);
    await button(page,'Read my text').click();
    await expect(page.getByRole('alert')).toContainText('Latin alphabet');
    const text='Je lis « Où est le train ? »\n'.repeat(81)+'<img src=x alt="Dernière page">.';
    await field.fill(text);
    await button(page,'Read my text').click();
    const paper=page.locator('.rp-lines');
    let got=await paper.textContent();
    while(await button(page,'Next page').isEnabled()) {
        await button(page,'Next page').click();
        got+=await paper.textContent();
    }
    expect(got).toBe(text);
    await expect(paper.locator('img')).toHaveCount(0);
    await button(page,'Previous page').click();
    await button(page,'Edit text').click();
    await expect(field).toHaveValue(text);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.rp-main label')).toContainText('Spanish');
    await expect(field).toHaveValue('');
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(field).toHaveValue('');
});

test('a narrow phone can read, cover, type accented letters at the cursor and compare',async({page})=>{
    await page.setViewportSize({width:320,height:686});
    await page.goto('/sounds/read');
    await enlargeText(page);
    await page.locator('textarea').fill('La fête est à la bibliothèque.');
    await button(page,'Read my text').click();
    await audit(page);
    await page.locator('.rp-side select').selectOption('fête');
    await button(page,'Cover this word').click();
    const field=page.getByLabel('Your word',{exact:true});
    await field.fill('fete');
    await field.evaluate(node=>node.setSelectionRange(1,2));
    await button(page,'ê').click();
    await expect(field).toHaveValue('fête');
    await button(page,'Check word').click();
    await expect(page.locator('.rp-result')).toContainText('That’s the word on the page.');
    await audit(page);
});
