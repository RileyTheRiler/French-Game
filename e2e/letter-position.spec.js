import { test,expect } from '@playwright/test';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { start,audit } from './recordedExamples';
import { compareNasals,lookupWord } from './letter-position';
import { enlargeText } from './reading';

const profile=page=>page.evaluate(()=>localStorage.getItem('lingolift.v1.es'));
const letterButton=(scope,name)=>scope.getByRole('button',{name,exact:true});

test('each n of pingüino has its own tip and recordings without changing the spelling or profile',async({page})=>{
    await start(page,'es','/sounds','.ll-lookup');
    const before=await profile(page);
    const lookup=page.locator('.ll-lookup');
    await compareNasals(lookup,await recordingCheck(page,'es'));
    await expect(lookup.locator('.sound-sample b')).toHaveText('n');
    await lookup.locator('.sound-swap').press('Space');
    await expect(lookup.locator('.sound-tip')).toContainText('First n');
    await lookup.locator('.pair[aria-pressed=true]').click();
    await expect(lookup.locator('.pair[aria-pressed=true]')).toHaveCount(0);
    await lookupWord(lookup,'nunca');
    await expect(lookup.locator('.sound-swap')).toHaveAccessibleName('Show the first n');
    await letterButton(lookup,'Show the first n').click();
    await expect(lookup.locator('.sound-tip')).toContainText('ridge');
    await letterButton(lookup,'Show the second n').click();
    await expect(lookup.locator('.sound-tip')).toContainText('[ŋ]');
    await audit(page);
    expect(await profile(page)).toEqual(before);
});

test('position changes tips and spoken examples for the intended consonant',async({page})=>{
    await start(page,'es','/sounds','.ll-lookup');
    const lookup=page.locator('.ll-lookup');
    const listen=await recordingCheck(page,'es');
    for(const [word,i,ipa,variant,other] of [
        ['enviar',0,'b','', 'vaca'],
        ['enviar',0,'n','m','conviene'],
        ['confianza',0,'n','ɱ','confirmar'],
        ['agua',0,'g','ɣ','amigo'],
        ['tienda',0,'n','n̪','mundo'],
        ['dado',1,'d','ð','helado'],
        ['vivir',1,'b','β','hablar']
    ]){
        await lookupWord(lookup,word);
        const letters=lookup.locator('.pair').filter({has:page.getByText('/'+ipa+'/',{exact:true})});
        await letters.nth(i).click();
        const tip=lookup.locator('.sound-tip');
        await expect(tip).toContainText('/'+ipa+'/');
        if(variant)await expect(tip).toContainText('['+variant+']');
        else await expect(tip).not.toContainText('can sound like');
        await listen(lookup.locator('.sound-comparisons'),other,other);
    }
    await page.getByLabel('Learning language').selectOption('fr');
    await lookupWord(lookup,'gagner');
    await expect(lookup.locator('.sound-swap')).toHaveCount(0);
    await expect(lookup.locator('.sound-heading')).toContainText('/gaɲe/');
});

test.describe('with enlarged type',()=>{
    test.use({viewport:{width:320,height:712},hasTouch:true,reducedMotion:'reduce'});
    test('the two n letters are reachable inside Lina’s message and the panel closes on the word',async({page})=>{
        await start(page,'es','/sounds','.stall');
        await enlargeText(page);
        await letterButton(page,'Start order').tap();
        await letterButton(page,'Read message').tap();
        const word=letterButton(page.locator('.stall-quote'),'pingüino');
        await word.tap();
        const panel=page.getByRole('dialog');
        await page.evaluate(()=>document.fonts.ready);
        const buttonOffset=()=>panel.locator('.sound-swap').evaluate(button=>
            button.getBoundingClientRect().top-button.closest('.sound-panel').getBoundingClientRect().top);
        const top=await buttonOffset();
        for(const position of ['first','second','first']){
            await letterButton(panel,'Show the '+position+' n').tap();
            await expect(panel.locator('.sound-tip')).toContainText(position==='first'?'[ŋ]':'ridge');
            await expect(panel.locator('.pair[aria-pressed=true]')).toHaveAccessibleName(new RegExp(position+' n'));
            expect(await panel.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
            expect(Math.abs(await buttonOffset()-top)).toBeLessThanOrEqual(1);
        }
        await audit(page);
        await letterButton(panel,'Close pronunciation').tap();
        await expect(word).toBeFocused();
        await expect(panel).toHaveCount(0);
        await expect(page.locator('.stall h3')).toHaveText('A message from Lina');
    });
});
