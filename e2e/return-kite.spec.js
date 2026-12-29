import { expect,test } from '@playwright/test';
import { returnKite } from './return-kite';
import { start, audit } from './recordedExamples';
import { button, getProfile } from './helpers';
import { enlargeText } from './reading';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { dialogue } from '../src/learning/return/lines';
import { initialProfile } from '../src/learning/model';

test.use({viewport:{width:375,height:795},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect(await page.pageErrors()).toEqual([]);
    expect((await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text())).toEqual([]);
});

for (const lang of ['fr','es']) {
    test(lang+' · deliver a changed plan, listen, correct one detail and try the other change',async({page})=>{
        test.setTimeout(90_000);
        await start(page,lang,'/picnic/kite','.kt-card');
        const before=await getProfile(page,lang);
        const first=await returnKite(page,lang,{full:true,listen:await recordingCheck(page,lang),press:el=>el.tap(),check:audit});
        await button(page,'Try another change').tap();
        const other=await returnKite(page,lang,{models:true});
        expect(first.moved).not.toBe(other.moved);
        expect(await getProfile(page,lang)).toEqual(before);
        await page.getByRole('link',{name:'Visit the garden'}).click();
        await expect(page.locator('.gd-scene')).toBeVisible();
    });

    for (const place of ['market','library']) {
        test(lang+' · the picnic at the '+place+' determines how Sam found the kite',async({page})=>{
            const saved={...initialProfile(),picnic:{place,settled:true}};
            await page.addInitScript(({lang,saved})=>{
                localStorage.setItem('lingolift.v1.'+lang,JSON.stringify(saved));
            },{lang,saved});
            await start(page,lang,'/picnic','.pc-chat');
            const before=await getProfile(page,lang);
            await page.getByRole('link',{name:'Sam found your kite'}).tap();
            await expect(page.locator('.kt-text').first()).toHaveText(dialogue(lang)[place][0]);
            const hear=await recordingCheck(page,lang);
            await hear(page.locator('.kt-note').first(),dialogue(lang)[place][0]);
            await page.locator('#kt-letter').fill('Never save the name Clover Tea');
            await button(page,'Send to Sam').tap();
            await expect(page.locator('#kt-letter')).toBeFocused();
            await expect(page.locator('.kt-unclear')).toContainText('Other wording may be fine');
            await page.getByLabel('Learning language').selectOption(lang==='es'?'fr':'es');
            await expect(page.locator('#kt-letter')).toHaveValue('');
            await expect(page.locator('.kt-text').first()).toHaveText(dialogue(lang==='es'?'fr':'es').new[0]);
            expect(await getProfile(page,lang)).toEqual(before);
            expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage,location.href]))).not.toContain('Clover Tea');
        });
    }

    test(lang+' · inspect the map signs by keyboard and revise the first stop with enlarged text',async({page})=>{
        await page.setViewportSize({width:320,height:665});
        await start(page,lang,'/picnic/kite','.kt-card');
        await enlargeText(page);
        const sign=page.locator('.kt-signs [data-pronounce]').first();
        await sign.focus();
        await page.keyboard.press('Enter');
        await expect(page.getByRole('dialog',{name:'Pronunciation of '+(lang==='fr'?'Boulangerie':'Panadería')})).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(sign).toBeFocused();
        const field=page.getByRole('textbox');
        await field.fill(lang==='fr'?'Rendez-vous au marché à seize heures':'En el mercado a las cuatro');
        await field.press('Enter');
        await expect(page.locator('#kt-title')).toHaveText('Check Sam’s plan');
        await button(page,'Change a detail').press('Enter');
        await field.fill(lang==='fr'?'Pas au marché, à la boulangerie':'No en el mercado, sino en la panadería');
        await field.press('Enter');
        await expect(page.locator('.kt-itinerary')).toContainText('Bakery');
        await expect(page.locator('.kt-itinerary')).toContainText('16:00');
        await audit(page);
    });
}

for(const large of [false,true]){
    test('focus follows what was heard above the phone menu at '+(large?'200':'100')+'%',async({page})=>{
        await page.setViewportSize({width:320,height:665});
        await start(page,'fr','/picnic/kite','.kt-card');
        if(large) await enlargeText(page);
        const input=page.getByRole('textbox');
        const focus=async()=>{
            const result=await page.evaluate(()=>{
                const {top,bottom}=document.activeElement.getBoundingClientRect();
                const nav=document.querySelector('.ll-nav');
                const edge=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight;
                return {tag:document.activeElement.tagName,top,bottom,edge};
            });
            expect(result.top,JSON.stringify(result)).toBeGreaterThanOrEqual(-1);
            expect(result.bottom,JSON.stringify(result)).toBeLessThanOrEqual(result.edge+1);
        };
        await input.fill('Au marché');
        await input.press('Enter');
        await expect(page.locator('.kt-kept')).toContainText('Au marché.');
        await focus();
        await input.fill('À cinq heures');
        await input.press('Enter');
        await expect(page.locator('#kt-title')).toHaveText('Check Sam’s plan');
        await focus();
        await button(page,'Make this plan').press('Enter');
        await expect(page.locator('#kt-title')).toHaveText('Sam changes one detail');
        await focus();
        await button(page,'Message Lina').press('Enter');
        await input.fill('C’est jeudi');
        await input.press('Enter');
        await expect(input).toBeFocused();
        await focus();
    });
}
