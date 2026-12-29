import { expect, test } from '@playwright/test';
import { control, exchange, getAssignment, missing } from './exchange';
import { start, audit } from './recordedExamples';
import { getProfile } from './helpers';
import { enlargeText } from './reading';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { appointment, updateLine, places, hours } from '../src/learning/exchange/lines';

test.use({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'});
test.afterEach(async({page})=>{
    expect(await page.pageErrors()).toEqual([]);
    expect((await page.consoleMessages()).filter(m=>m.type()==='error').map(m=>m.text())).toEqual([]);
});
const visit=(page,lang='fr')=>start(page,lang,'/book-exchange','.bs-card');

for(const lang of ['fr','es']){
    test(lang+' · a different listener can rescue an arrangement without seeing the answer',async({page})=>{
        test.setTimeout(90_000);
        await visit(page,lang);
        const profile=await getProfile(page,lang);
        const listen=await recordingCheck(page,lang);
        const press=el=>el.tap();
        const a=await exchange(page,lang,{pair:true,press,listen,check:audit});
        await control(page,'Another collection').tap();
        const b=await exchange(page,lang,{listen,press,full:true});
        expect(a.change).not.toEqual(b.change);
        expect(a.target).not.toEqual(b.target);
        expect(await getProfile(page,lang)).toEqual(profile);
    });

    test(lang+' · pass on Alex’s original plan, then repair it with the exact follow-up',async({page})=>{
        test.setTimeout(60_000);
        await visit(page,lang);
        const profile=await getProfile(page,lang);
        const card=await getAssignment(page,lang);
        const send=async text=>{
            await page.locator('#bs-text').fill(text);
            await control(page,'Send to Noa').tap();
        };
        const note=appointment(lang,card.original)[0].replace(
            lang==='fr'?'On se retrouve':'Nos vemos',
            lang==='fr'?'Noa, Alex t’attend':'Noa, Alex te espera');
        await send(note);
        const plan=page.locator('.bs-plan');
        await expect(plan).toContainText(places[card.original.place]);
        await expect(plan).toContainText(hours[card.original.time]);
        await control(page,'Correct a detail').tap();
        await send(lang==='fr'?'À trois heures, à la même heure.':'A las tres, a la misma hora.');
        await expect(page.locator('#bs-text')).toBeFocused();
        await expect(plan).toContainText(hours[card.original.time]);
        await send(updateLine(lang,card)[0]);
        await expect(page.locator('.bs-card')).toContainText('The book made it!');
        await expect(page.locator('.bs-result').last().locator('[data-outcome=same]')).toHaveCount(2);
        expect(await getProfile(page,lang)).toEqual(profile);
    });

    test(lang+' · the listener can leave a detail unknown and keep the first choice',async({page})=>{
        await visit(page,lang);
        const {target}=await getAssignment(page,lang,{pair:true});
        const tap=name=>control(page,name).tap();
        await tap('Say it aloud');
        await tap('Pass to listener');
        await tap('I’m the listener');
        await page.getByRole('radio',{name:places[target.place]}).check();
        await page.getByRole('group',{name:'When?'}).getByLabel('Not sure').check();
        await tap('Set first plan');
        await tap('I’m the speaker');
        await expect(page.locator('.bs-plan')).toContainText('Time unclear');
        await tap('Compare anyway');
        await expect(page.getByRole('heading',{name:'A missed collection'})).toBeVisible();
        await expect(page.locator('[data-outcome=unclear]')).toHaveText('TimeUnclear');
        await expect(page.locator('[data-outcome=same]')).toContainText(places[target.place]);
        await expect(page.locator('.bs-message h3')).toContainText(hours[target.time]);
    });

    test(lang+' · an unsupported reply, a clarification and a word inspection work with enlarged text',async({page})=>{
        test.setTimeout(60_000);
        await page.setViewportSize({width:320,height:720});
        await visit(page,lang);
        await enlargeText(page);
        const {target}=await getAssignment(page,lang);
        const input=page.locator('#bs-text');
        const write=async text=>{await input.fill(text);await control(page,'Send to Noa').tap();};
        await write('Unrecognised 765');
        await missing(page,lang,await recordingCheck(page,lang));
        await expect(page.locator('.bs-card')).toContainText('Noa asks');
        await control(page,'Help the listener').tap();
        await write('??');
        await expect(input).toBeFocused();
        await expect(page.locator('.bs-card')).toContainText('Try a shorter message');
        await write(appointment(lang,target)[0]);
        await expect(page.locator('.bs-card')).toContainText('The book made it!');
        const word=page.locator('.bs-line [data-pronounce]').first();
        await word.press('Enter');
        await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(word).toBeFocused();
        await expect(page.locator('.bs-page')).not.toContainText('Unrecognised');
    });
}

test('unopened messages stay hidden while listening, with no word or plan carried across languages',async({page})=>{
    await visit(page);
    await page.locator('.bs-choice button').first().press('Enter');
    for(const label of ['Next message','Pass on the plan']){
        const next=control(page,label);
        await expect(next).toBeDisabled();
        await control(page,'Listen').first().press('Enter');
        await expect(next).toBeEnabled();
        await expect(page.locator('.bs-line')).toHaveCount(0);
        await next.press('Enter');
    }
    const input=page.locator('#bs-text');
    const phrase='Unsent plan 1946';
    await input.fill(phrase);
    const language=page.getByLabel('Learning language');
    await language.selectOption('es');
    await expect(page.locator('.bs-layout')).toHaveAttribute('data-phase','start');
    await language.selectOption('fr');
    await expect(page.locator('.bs-layout')).toHaveAttribute('data-phase','start');
    expect(await page.evaluate(text=>[localStorage,sessionStorage].some(s=>JSON.stringify(s).includes(text)),phrase)).toBe(false);
});

for(const [width,height] of [[320,665],[568,320]]){
    test('private handovers keep keyboard focus in view at '+width+' × '+height,async({page})=>{
        test.setTimeout(80_000);
        await page.setViewportSize({width,height});
        await visit(page,'es');
        await enlargeText(page);
        const visible=async()=>{
            const title=page.locator('#bs-title');
            await expect(title).toBeFocused();
            const space=await title.evaluate(el=>{
                const r=el.getBoundingClientRect();
                const nav=document.querySelector('.ll-nav');
                const bottom=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight;
                return {top:r.top,visible:Math.min(r.bottom,bottom)-Math.max(0,r.top),height:r.height,bottom};
            });
            // A long enlarged heading can exceed a landscape screen.
            expect(space.visible).toBeGreaterThanOrEqual(Math.min(50,space.height-1,space.bottom-18));
        };
        await page.locator('.bs-choice button').nth(1).press('Enter');
        await visible();
        for(const label of ['Next message','Pass on the plan']){
            await control(page,'Read message').first().press('Enter');
            await control(page,label).press('Enter');
            await visible();
        }
        const secret='Clave privada 732 · ' + 'a'.repeat(148);
        await page.locator('#bs-text').fill(secret);
        const outgoing=[];
        page.on('request',r=>{
            if(/privada|732(?:%20|\s)(?:%C2%B7|·)/i.test(r.url()+' '+(r.postData()||''))) outgoing.push(r.method());
        });
        await control(page,'Hide and pass').press('Enter');
        await visible();
        await expect(page.locator('body')).not.toContainText('Clave privada');
        await control(page,'I’m the listener').press('Enter');
        await visible();
        const note=page.locator('[data-private-reading]');
        await expect(note).toContainText('Clave privada');
        await note.locator('[data-pronounce]').first().press('Enter');
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        for(const name of ['Where?','When?']) {
            await page.getByRole('group',{name}).getByRole('radio',{name:'Not sure'}).press('Space');
        }
        await control(page,'Set first plan').press('Enter');
        await visible();
        await expect(page.locator('body')).not.toContainText('Clave privada');
        await control(page,'I’m the speaker').press('Enter');
        await visible();
        await expect(page.locator('.bs-card')).toContainText('A question your partner can try');
        await control(page,'Compare anyway').press('Enter');
        await visible();
        expect(outgoing).toEqual([]);
        expect(await page.evaluate(()=>[localStorage,sessionStorage].some(s=>JSON.stringify(s).includes('Clave privada')))).toBe(false);
    });
}
