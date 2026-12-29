import { test, expect } from '@playwright/test';
import { start, audit } from './recordedExamples';
import { button } from './helpers';

const profiles=page=>page.evaluate(()=>['fr','es'].map(l=>localStorage.getItem('lingolift.v1.'+l)));

async function play(page,panel,action) {
    const count=await page.evaluate(()=>window.played.length);
    await button(panel,action).click();
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(count+1);
}
async function search(page,word) {
    const lookup=page.locator('.ll-lookup');
    await lookup.getByRole('textbox').fill(word);
    await lookup.getByRole('textbox').press('Enter');
    await expect(lookup.locator('.sound-heading strong')).toHaveText(word);
    return lookup;
}

test('compare a French ending alone and in two phrases without awarding credit',async({page})=>{
    await page.setViewportSize({width:320,height:650});
    await start(page,'fr','/sounds','.ll-examples');
    const before=await profiles(page);
    const panel=page.getByRole('dialog');
    const words=page.locator('.ll-examples [data-pronounce="Sans"]');
    for (const i of [0,1]) {
        await words.nth(i).focus();
        await page.keyboard.press('Enter');
        await expect(panel.locator('.sound-heading .ipa')).toHaveText(i?'/sɑ̃z/':'/sɑ̃/');
        await expect(panel.locator('.pair').last().locator('.ipa')).toHaveText(i?'/z/':'silent');
        await expect(panel.locator('.sound-example')).toContainText(i?'Sans alcool':'Sans sucre');
        await play(page,panel,'Listen');
        await play(page,panel,'Slowly');
        await play(page,panel,'Word alone');
        await audit(page);
        await page.keyboard.press('Escape');
        await expect(words.nth(i)).toBeFocused();
    }
    const time=page.locator('.ll-examples [data-pronounce="Trois"]');
    await time.hover();
    await expect(panel.locator('[data-liaison=true] b')).toHaveText('s');
    await time.click();
    await button(panel,'Next word').click();
    await expect(panel.locator('.sound-example')).toContainText('no liaison before et');
    await expect(panel.locator('[data-liaison=true]')).toHaveCount(0);
    await play(page,panel,'Listen');
    await button(panel,'Close pronunciation').click();
    expect(await profiles(page)).toEqual(before);
});

test('inspect the e and the vowel plus glide in the French verb endings',async({page})=>{
    await start(page,'fr','/sounds','.ll-lookup');
    for(const word of ['publierons','vérifierons','justifierait','devrions','maintiendrions']){
        const lookup=await search(page,word);
        const ions=word.endsWith('ions');
        const tile=lookup.locator('.pair').filter({has:page.getByText(ions?'i':'e',{exact:true})}).last();
        await tile.click();
        await expect(tile.locator('.ipa')).toHaveText(ions?'/i/ /j/':'silent');
        await expect(lookup.locator('.sound-tip')).toContainText(ions?'/j/':'silent');
        await play(page,lookup,'Slowly');
    }
    await audit(page);
});

test('follow both Spanish vowel patterns, final y and a word with variable divisions',async({page})=>{
    await page.setViewportSize({width:375,height:667});
    await start(page,'es','/sounds','.ll-lookup');
    const before=await profiles(page);
    const view=await search(page,'mediodía');
    const group=view.locator('.sound-vowels');
    await expect(group.locator('strong')).toHaveText('me·dio·dí·a');
    for (const [letter,neighbour,message] of [['i','o','together'],['í','a','separately']]) {
        const tile=view.locator('.pair').filter({has:page.getByText(letter,{exact:true})});
        await tile.focus();
        await expect(group.locator('[data-highlight=true]')).toContainText(message);
        await expect(view.locator('[data-vowel-partner=true] b')).toHaveText(neighbour);
    }
    await audit(page);
    for (const word of ['hoy','estoy','ley']) {
        await search(page,word);
        await expect(group).toContainText('final y');
        await play(page,view,'Listen');
    }
    await search(page,'cliente');
    await expect(group).toHaveCount(0);
    await play(page,view,'Listen');
    await search(page,'queso');
    await expect(group).toHaveCount(0);
    await expect(view.locator('.pair').first().locator('b')).toHaveText('qu');
    expect(await profiles(page)).toEqual(before);
});
