import {expect,test} from '@playwright/test';
import {button,getProfile} from './helpers';
import {recordingCheck} from '../scripts/recording-check.mjs';
import {dealTrips,travelDesk} from '../src/learning/data/travel';
import {checkWords,helpGuest,otherWord} from './travel';
import {lookupWord} from './letter-position';
import {start,audit} from './recordedExamples';

test.use({viewport:{width:375,height:740},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{expect(await page.pageErrors()).toEqual([]);});

for(const lang of ['fr','es']) {
    test(lang+' · confirm four arrangements, hear the request in both orders and switch roles',async({page})=>{
        test.setTimeout(105000);
        await page.addInitScript(()=>{Math.random=()=>.25;});
        await start(page,lang,'/sounds/travel','.trip-page');
        const expected=dealTrips(lang,()=>.25);
        const before=await getProfile(page,lang);
        const listen=await recordingCheck(page,lang);
        for(const [index,note] of expected.entries()){
            await expect(page.locator('.cast-top>span')).toContainText('Guest '+(index+1)+' of 4');
            await helpGuest(page,lang,{listen,index,expected:note,inspect:index===0,press:el=>el.tap()});
            if(!index) await audit(page);
            await button(page,index===3?'Check the plans':'Next guest').tap();
        }
        await expect(page.locator('.trip-list strong')).toHaveText(travelDesk[lang].guests);
        await expect(page.locator('.trip-list span')).toHaveText(expected.map(n=>n.label));
        await expect(page.locator('.cast-card h2')).toBeFocused();
        const model=page.locator('.cast-compare');
        await expect(model.locator('.cast-phrase')).toBeHidden();
        await model.locator('summary').press('Space');
        const request=lang==='fr'?'Tu peux me réserver un billet de TGV ? J’ai déjà mon VTT.':
            '¿Me llevas a la reunión de marketing? Salgo del camping.';
        await expect(model.locator('strong')).toHaveText(request);
        await listen(model,request);
        await audit(page);
        await button(page,'Play again').press('Enter');
        await expect(page.locator('.cast-top>span')).toContainText('Guest 1 of 4');
        await expect(page.locator('.cast-transcript')).toBeEmpty();
        expect(await getProfile(page,lang)).toEqual(before);
    });

    test(lang+' · hear loanwords and letter names in the guide',async({page})=>{
        await start(page,lang,'/sounds','.ll-lookup');
        const lookup=page.locator('.ll-lookup');
        const listen=await recordingCheck(page,lang);
        await checkWords(lookup,lang,listen);
        const samples=lang==='fr'?[
            ['match','tch','sandwich','ch'],['S','S','SMS','S'],['M','M','SMS','M'],
            ['L','L','LGV','L'],['marketing','ng','parking','ng'],['album','um','forum','um'],
            ['rayon','ay','crayon','ay'],['GPS','P','SVP','P']
        ]:[['camping','ng','marketing','ng']];
        for(const [query,letters,example,marked] of samples){
            await lookupWord(lookup,query);
            await otherWord(lookup,letters,example,marked,listen,el=>el.press('Enter'));
        }
        await audit(page);
    });
}

test('audio failure, keyboard access, text-only reply and a new desk after switching',async({page})=>{
    await page.route('**/speech/*.bin',route=>route.abort());
    await start(page,'fr','/sounds','.ll-lookup');
    await page.getByRole('link',{name:'Travel desk'}).press('Enter');
    const card=page.locator('.cast-card');
    await button(card,'Listen').press('Enter');
    await expect(card.getByRole('status')).toContainText('Audio unavailable');
    await expect(button(card,'Rent a bike')).toBeDisabled();
    const press=el=>el.press('Enter');
    await helpGuest(page,'fr',{press,inspect:true});
    await button(card,'Next guest').press('Enter');
    await expect(card.locator('h2')).toBeFocused();
    await page.getByLabel('Learning language').selectOption('es');
    await expect(card.locator('h2')).toHaveText('Nora’s message');
    await expect(card.locator('.cast-transcript')).toBeEmpty();
    await helpGuest(page,'es',{press,inspect:true});
    expect(await page.evaluate(()=>window.played)).toEqual([]);
});
