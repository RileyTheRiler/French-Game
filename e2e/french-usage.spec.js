import { test, expect } from '@playwright/test';
import { button, getProfile } from './helpers';
import { start, hear, audit } from './recordedExamples';
import { sets } from '../src/learning/usage/collections';

const xp = page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp ?? 0);
const route = set=>'/real-world/'+set;
async function open(page,set,group) {
    await start(page,'es',route(set)+'?group='+group);
    await expect(button(page,sets[set].groups.find(option=>option.id===group).title)).toHaveAttribute('aria-pressed','true');
}

for(const [kind,set] of Object.entries(sets)) for(const group of set.groups) {
    test(set.title+' · '+group.title+' keeps the same answers during a retry and finishes each message',async({page})=>{
        await open(page,kind,group.id);
        const items=set.items.filter(item=>item.category===group.id);
        await expect(page.locator('.fu-card')).toHaveCount(items.length);
        const before=await xp(page);
        await button(page,'Play '+items.length+' messages').click();
        const seen=new Set();
        for(let i=0;i<items.length;i++){
            const episode=page.locator('.fu-round .gl-models').first();
            const sentence=await episode.locator('.fu-chat,.gl-model p').first().textContent();
            const item=items.find(row=>row.example===sentence);
            expect(item,sentence).toBeDefined();
            expect(seen.has(item.id)).toBe(false);
            seen.add(item.id);
            await expect(page.locator('.ll-options')).toHaveCount(0);
            if(!item.spoken && !i) await hear(page,episode);
            if(item.spoken) await expect(episode.locator('.fu-code')).toHaveText(item.term);
            await button(page,'Show choices').click();
            const choices=page.locator('.ll-choice');
            await expect(choices).toHaveCount(3);
            if(!i) {
                const order=await choices.allTextContents();
                await hear(page,page.locator('.fu-choice').last());
                await button(page,item.alternatives[1]).click();
                const feedback=page.locator('.fu-feedback');
                await expect(feedback).toHaveAttribute('data-state','missed');
                await expect(feedback).toContainText(item.standard);
                await button(page,'Try again').click();
                await expect(choices).toHaveText(order);
                await expect(button(page,item.alternatives[1])).toBeDisabled();
            }
            await button(page,item.answer).click();
            await expect(page.locator('.fu-feedback')).toHaveAttribute('data-state','matched');
            await expect(page.locator('.fu-feedback')).toContainText(item.note);
            if(item.spoken) {
                await expect(episode).toContainText(item.spoken);
                await hear(page,episode);
            }
            await button(page,i===items.length-1 ? 'See results' : 'Next message').click();
        }
        await expect(page.getByRole('heading',{name:(items.length-1)+' of '+items.length+' matched on the first choice'})).toBeVisible();
        await expect.poll(()=>xp(page)).toBe(before+(items.length-1)*(kind==='dialects'?10:5));
        await button(page,'Play again').click();
        await expect(page.locator('.ll-session-nav')).toContainText('Message 1 of '+items.length);
        await button(page,'Word list').click();
        await expect(button(page,group.title)).toHaveAttribute('aria-pressed','true');
        expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('es');
        expect(await getProfile(page,'fr')).toBeNull();
    });
}

test('search by meaning or unaccented letters, play audio and distinguish written shorthand on a phone',async({page})=>{
    await page.setViewportSize({width:320,height:710});
    await open(page,'slang','verlan');
    const field=page.getByRole('searchbox');
    await field.fill('chanme');
    const card=page.getByRole('article',{name:'Chanmé'});
    await button(card,'See in context').click();
    await expect(card).toContainText('Génial');
    await hear(page,card.locator('.gl-models'));
    await button(card,'Chanmé').first().click();
    const dialog=page.getByRole('dialog',{name:'Pronunciation of Chanmé'});
    await expect(dialog.locator('.sound-heading')).toContainText('/ʃɑ̃me/');
    await hear(page,dialog);
    await page.keyboard.press('Escape');
    await button(page,'Text messages').click();
    await expect(button(page,'No messages')).toBeDisabled();
    await button(page,'Clear search').click();
    await expect(field).toBeFocused();
    await field.fill('laughing');
    await expect(page.locator('.fu-card')).toHaveCount(1);
    await field.fill('jpp');
    await audit(page);
    const before = await xp(page);
    await button(page,'Play 1 message').click();
    await expect(page.locator('.fu-chat [data-pronounce="JPP"]')).toHaveCount(0);
    await button(page,'Expand JPP for a hint').click();
    await expect(page.locator('.fu-message')).toContainText('J’en peux plus de rire !');
    await hear(page,page.locator('.fu-message'));
    await button(page,'Show choices').click();
    await audit(page);
    await button(page,sets.slang.items.find(item=>item.term==='JPP').answer).click();
    await button(page,'See results').click();
    await expect(page.getByRole('heading',{name:'0 of 1 matched on the first choice'})).toBeVisible();
    await expect(page.locator('.fu-round')).toContainText('With a hint or model');
    expect(await xp(page)).toBe(before);
});

test('compare linked numbers without selecting a response, with keyboard, hover and the Sounds switch',async({page})=>{
    await page.setViewportSize({width:375,height:780});
    await open(page,'dialects','belgium');
    await page.getByRole('searchbox').fill('septante');
    await audit(page);
    await button(page,'Play 1 message').click();
    await expect(page.getByRole('heading',{name:'What do they mean?'})).toBeFocused();
    await button(page,'Show choices').click();
    const option=button(page,'Il faut payer quatre-vingts euros.');
    const number=option.locator('[data-pronounce="quatre-vingts"]');
    await number.hover();
    const dialog=page.getByRole('dialog',{name:'Pronunciation of quatre-vingts'});
    await expect(dialog.locator('.sound-heading')).toContainText('/katʁvɛ̃z/');
    await page.keyboard.press('Escape');
    await button(page,'Sounds').click();
    await number.click();
    await hear(page,dialog);
    await expect(page.locator('.fu-feedback')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(option).toBeFocused();
    await button(page,'Done').click();
    await option.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.fu-feedback')).toBeFocused();
    await audit(page);
    await button(page,'Show a model answer').click();
    await expect(page.locator('.fu-feedback')).toContainText('70 euros');
    await button(page,'See results').click();
    await expect(page.locator('.fu-round')).toContainText('First choice changed the meaning');
    expect(await xp(page)).toBe(0);
});

test('a learner can use the word list and reveal a model without starting a timer or receiving credit',async({page})=>{
    await start(page,'fr',route('dialects'));
    await expect(button(page,'Play 8 messages')).toBeEnabled();
    await button(page,'Senegal').click();
    await page.locator('.fu-sources summary').click();
    await expect(page.locator('.fu-sources')).toContainText('Le trajet va durer deux heures.');
    await page.getByRole('searchbox').fill('fish');
    const card=page.getByRole('article',{name:'Le thiéboudiène'});
    await button(card,'See in context').click();
    await hear(page,card);
    await button(card,'thiéboudiène').first().click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of thiéboudiène'});
    await expect(panel.locator('.sound-heading')).toContainText('/tjebudjɛn/');
    await page.keyboard.press('Escape');
    await button(page,'Play 1 message').click();
    await button(page,'Show a model answer').click();
    await expect(page.locator('.fu-feedback')).toHaveAttribute('data-state','shown');
    await button(page,'See results').click();
    await expect(page.locator('.fu-round')).toContainText('With a hint or model');
    expect(await xp(page)).toBe(0);
});
