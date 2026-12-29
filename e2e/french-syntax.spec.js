import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { changeLine } from './syntax';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { enlargeText } from './reading';
import { SENTENCE_BLUEPRINTS } from '../src/data/sentenceBlueprints';

const path='/lab/sentence-blueprint';
const scans=async page=>{
    const {violations}=await new AxeBuilder({page})
        .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    return violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>[n.target,n.failureSummary])]);
};
const checkFit=async page=>{
    const problems=await page.locator('.bp-lab, .bp-lab :is(h1,h2,h3,p,ol,li,button,textarea)').evaluateAll(nodes=>
        nodes.filter(e=>{
            if(!e.getClientRects().length) return false;
            const r=e.getBoundingClientRect();
            return r.left< -1 || r.right>innerWidth+1 || (e.clientWidth>0 && e.scrollWidth>e.clientWidth+2);
        }).map(e=>[e.tagName,e.className,e.textContent.slice(0,48)]));
    expect(problems).toEqual([]);
};

for (const width of [320,1280]){
    test('French syntax · every branch stays visible at '+width,async({page})=>{
        await page.setViewportSize({width,height:800});
        await page.goto(path);
        await expect(page.getByRole('heading',{name:/Sentence Architects/})).toBeVisible();
        await page.evaluate(()=>document.fonts.ready);
        expect(await scans(page)).toEqual([]);
        const tree=page.getByRole('region',{name:'Sentence structure'});
        await expect(tree).toBeVisible();
        for(const size of ['normal','large']){
            if(size==='large')await enlargeText(page,'.bp-lab');
            for(const item of SENTENCE_BLUEPRINTS){
                await page.getByRole('button',{name:item.sentence,exact:true}).press('Enter');
                await expect(page.getByRole('heading',{name:item.sentence,exact:true})).toBeFocused();
                await expect(tree.getByRole('list')).toHaveCount(4);
                expect((await tree.locator('.bp-piece > strong button[data-pronounce]').allTextContents()).join(' ')+'.').toBe(item.sentence);
                await checkFit(page);
                if(item.id==='sb2') await expect(tree.locator('.bp-detail')).toContainText('de la viande');
            }
        }
        expect(await page.pageErrors()).toEqual([]);
    });
}

for (const [i,item] of SENTENCE_BLUEPRINTS.entries()){
    test('French syntax · '+item.change.title+' with the keyboard',async({page})=>{
        await page.setViewportSize({width:360,height:718});
        await page.goto(path);
        await expect(page.locator('.bp-tree')).toBeVisible();
        const profiles=()=>page.evaluate(()=>['lingolift.v1.fr','lingolift.v1.es','frenchApp_progress'].map(k=>localStorage.getItem(k)));
        const before=await profiles();
        await changeLine(page,i,{press:b=>b.press('Enter'),check:checkFit,listen:await recordingCheck(page,'fr')});
        await page.getByRole('button',{name:'Choose another sentence'}).press('Enter');
        await expect(page.getByRole('button',{name:item.sentence,exact:true})).toBeFocused();
        expect(await profiles()).toEqual(before);
        expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]))).not.toContain('Ma première réponse');
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('French syntax · hover and inspect without changing the selected tree',async({page})=>{
    await page.goto(path);
    const [first,second]=SENTENCE_BLUEPRINTS;
    const picker=page.locator('.bp-picker');
    const word=picker.locator('[data-pronounce="viande"]');
    const panel=page.getByRole('dialog',{name:'Pronunciation of viande'});
    await word.hover();
    await expect(panel).toBeVisible();
    await expect(panel.locator('.pair.quiet')).toContainText('silent');
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
    await page.locator('.legacy-lens').click();
    await word.click();
    await expect(panel).toBeVisible();
    await expect(page.getByRole('heading',{name:first.sentence,exact:true})).toBeVisible();
    await page.keyboard.press('Escape');
    await page.locator('.legacy-lens').click();
    await word.click();
    await expect(page.getByRole('heading',{name:second.sentence,exact:true})).toBeFocused();
});
