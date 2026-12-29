import { test,expect } from '@playwright/test';
import {lookupModels} from '../src/learning/data/patterns';
import {recordingCheck} from '../scripts/recording-check.mjs';
import {start,audit} from './recordedExamples';
import {lookupWord} from './letter-position';
import {extraList,checkLookup,useFrenchList} from './french-list';

test('single local dictionary lookup for every unseen French spelling, no search term in the URL',async({page})=>{
    const requests=[];
    page.on('request',request=>{if(extraList.test(request.url())) requests.push(request.url())});
    await start(page,'fr','/sounds','.ll-lookup');
    const lookup=page.locator('.ll-lookup');
    await lookupWord(lookup,'bonjour');
    expect(requests).toEqual([]);
    await useFrenchList(lookup);
    await checkLookup(lookup,'acceptent','aksɛpt','ent','silent');
    await expect(lookup.locator('.sound-panel > small')).toContainText('French dictionary');
    await audit(page);
    await lookupWord(lookup,'Zûlop');
    await expect(lookup.locator('.sound-gloss')).toContainText('Spelling estimate');
    await page.getByLabel('Learning language').selectOption('es');
    await lookupWord(lookup,'adoptent');
    await expect(lookup.locator('.sound-panel > small')).toContainText('Spanish spelling rules');
    expect(requests).toHaveLength(1);
    expect(new URL(requests[0]).origin).toEqual(new URL(page.url()).origin);
    expect(requests[0]).not.toMatch(/adoptent|crayons|agriculteur/i);
    expect(await page.pageErrors()).toEqual([]);
});

test('a missing list leaves a labelled estimate, core words still work, the next new word can retry',async({page})=>{
    await page.route(extraList,route=>route.abort(),{times:1});
    await start(page,'fr','/sounds','.ll-lookup');
    const lookup=page.locator('.ll-lookup');
    await lookupWord(lookup,'adoptent');
    await expect(lookup.locator('.sound-gloss')).toContainText('could not load');
    await expect(lookup.locator('.sound-panel > small')).toContainText('Spelling estimate');
    await lookupWord(lookup,'souvent');
    await expect(lookup.locator('.sound-heading .ipa')).toHaveText('/suvɑ̃/');
    await expect(lookup.locator('.sound-gloss')).toHaveCount(0);
    await checkLookup(lookup,'acceptent','aksɛpt','ent','silent');
    expect(await page.pageErrors()).toEqual([]);
});

test('a delayed dictionary cannot overwrite the next search or change the chosen language', async({page})=>{
    let finish;
    const pending=new Promise(resolve=>{ finish=resolve; });
    await page.route(extraList,async route=>{
        await pending;
        await route.continue();
    });
    await start(page,'fr','/sounds','.ll-lookup');
    const lookup=page.locator('.ll-lookup');
    await lookup.getByRole('textbox').fill('adoptent');
    await lookup.getByRole('textbox').press('Enter');
    try {
        await expect(lookup.getByRole('status')).toContainText('Looking up adoptent');
        await lookupWord(lookup,'bonjour');
        await page.getByLabel('Learning language').selectOption('es');
        await lookupWord(lookup,'nunca');
    } finally { finish(); }
    await expect(lookup.locator('.sound-heading strong')).toHaveText('nunca');
    await expect(lookup.locator('.sound-panel > small')).toContainText('Spanish spelling rules');
    await page.getByLabel('Learning language').selectOption('fr');
    await checkLookup(lookup,'adoptent','adɔpt','ent','silent');
    expect(await page.pageErrors()).toEqual([]);
});

test('try each tricky spelling with the recorded word and return to the search box',async({page})=>{
    await page.setViewportSize({width:320,height:740});
    await start(page,'fr','/sounds','.ll-lookup');
    const lookup=page.locator('.ll-lookup');
    const chooser=lookup.locator('.ll-spelling-models');
    await chooser.locator('summary').press('Enter');
    const play=await recordingCheck(page,'fr');
    for(const word of lookupModels.fr){
        const field=chooser.locator(':scope>div').getByRole('button',{name:word,exact:true});
        await field.press('Space');
        await expect(field).toHaveAttribute('aria-pressed','true');
        await expect(lookup.getByRole('textbox')).toHaveValue(word);
        await expect(lookup.locator('.sound-heading strong')).toHaveText(word);
        await expect(lookup.locator('.sound-gloss')).toHaveCount(0);
        await play(lookup.locator('.sound-panel'),word);
    }
    await audit(page);
    await checkLookup(lookup,'adoptent','adɔpt','ent','silent');
    await expect(chooser.locator('[aria-pressed=true]')).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(chooser).toHaveCount(0);
    expect(await page.pageErrors()).toEqual([]);
});
