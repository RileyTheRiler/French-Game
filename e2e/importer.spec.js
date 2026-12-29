import { test,expect } from '@playwright/test';
import { button } from './helpers.js';
import { audit } from './recordedExamples.js';
import { enlargeText } from './reading.js';

const list=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_vocab')));
const words=[
    {id:'six',french:'livre',english:'book',gender:'m',level:6},
    {id:'three',french:'livre',english:'pound',gender:'f',level:2},
    {id:'zero',french:"l'eau",english:'water',level:1}
];
const read=async(page,text)=>{
    await page.locator('.rp-main textarea').fill(text);
    await button(page,'Analyze Text').click();
    await expect(page.locator('.rp-lines')).toBeVisible();
};

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

test('the importer displays every matching sense, keeps accents and adds only a confirmed word',async({page})=>{
    test.setTimeout(60_000);
    await page.addInitScript(words=>{
        if (!localStorage.getItem('frenchApp_vocab')) localStorage.setItem('frenchApp_vocab',JSON.stringify(words));
    },words);
    await page.goto('/smart-import');
    const passage='Le livre est près de l’eau. Une barque sur l’eau. Un détail privé.';
    await read(page,passage);
    const paper=page.locator('.rp-lines');
    const side=page.locator('.rp-side');
    const dialog=page.getByRole('dialog',{name:'Add to vocabulary',exact:true});
    await button(paper,'livre').press('Enter');
    await expect(page.locator('.sound-heading strong')).toHaveText('livre');
    await page.keyboard.press('Escape');
    await expect(side).toContainText('book');
    await expect(side).toContainText('pound');
    await expect(side).toContainText('Review level 6');
    await expect(side).toContainText('Review level 2');
    await expect(button(side,'Add to vocabulary')).toHaveCount(0);
    await paper.locator('[data-pronounce="l’eau"]').last().click();
    await expect(page.locator('.sound-heading strong')).toHaveText('l’eau');
    await page.keyboard.press('Escape');
    await expect(side).toContainText('water');
    await expect(button(side,'Add to vocabulary')).toHaveCount(0);
    await side.locator('select').selectOption('barque');
    const add=button(side,'Add to vocabulary');
    await add.click();
    await expect(dialog).toBeVisible();
    const meaning=dialog.getByLabel('English meaning');
    await expect(meaning).toBeFocused();
    await meaning.fill('   ');
    await expect(button(dialog,'Save word')).toBeDisabled();
    await meaning.fill('rough draft');
    await dialog.getByLabel('Part of speech').selectOption('noun');
    await expect(dialog.getByLabel('Gender')).toHaveValue('');
    await dialog.getByLabel('Gender').selectOption('f');
    await button(dialog,'barque').click();
    await expect(dialog.getByRole('dialog',{name:'Pronunciation of barque'})).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(await list(page)).toHaveLength(3);
    await expect(add).toBeFocused();
    await add.press('Enter');
    await expect(meaning).toHaveValue('');
    await expect(dialog.getByLabel('Part of speech')).toHaveValue('');
    await meaning.fill('  small boat  ');
    await dialog.getByLabel('Part of speech').selectOption('noun');
    await dialog.getByLabel('Gender').selectOption('f');
    await button(dialog,'Save word').click();
    await expect(dialog).toHaveCount(0);
    await expect(add).toHaveCount(0);
    await expect(side).toContainText('small boat');
    await expect(side.locator('select')).toBeFocused();
    await expect.poll(()=>list(page)).toHaveLength(4);
    const saved=await list(page);
    expect(saved.at(-1)).toMatchObject({french:'barque',english:'small boat',pos:'noun',gender:'f',level:1,isCustom:true});
    const raw=await page.evaluate(()=>JSON.stringify(localStorage));
    expect(raw).not.toContain('détail privé');
    expect(raw).not.toContain('rough draft');
    await page.reload();
    await expect(page.locator('.rp-main textarea')).toHaveValue('');
    await read(page,'Barque');
    await expect(page.locator('.rp-side')).toContainText('small boat');
    await expect(button(page,'Add to vocabulary')).toHaveCount(0);
    expect(await list(page)).toHaveLength(4);
});

test('malformed saved words stay untouched and an attempted addition reports temporary storage',async({page})=>{
    await page.addInitScript(()=>localStorage.setItem('frenchApp_vocab','[null]'));
    await page.goto('/smart-import');
    await read(page,'calepinbleu');
    await button(page,'Add to vocabulary').click();
    await page.getByLabel('English meaning').fill('a tag in my notes');
    await button(page,'Save word').click();
    await expect(page.locator('.rp-side')).toContainText('may be temporary');
    expect(await list(page)).toEqual([null]);
});

test('a small screen still fits the vocabulary form and a pronunciation card at 200%',async({page})=>{
    test.setTimeout(60_000);
    await page.setViewportSize({width:320,height:680});
    await page.goto('/smart-import');
    await enlargeText(page,'.rp-reader');
    await audit(page);
    await read(page,'Chantebrise. À la gare !');
    await button(page,'Add to vocabulary').click();
    const modal=page.getByRole('dialog',{name:'Add to vocabulary'});
    await modal.getByLabel('Part of speech').selectOption('noun');
    await audit(page);
    await button(modal,'Chantebrise').click();
    await expect(page.locator('.sound-heading strong')).toHaveText('Chantebrise');
    await audit(page);
});
