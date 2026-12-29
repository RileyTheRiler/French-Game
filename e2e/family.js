import {expect} from '@playwright/test';
import {family} from '../src/learning/data/family.js';
import {playroomWords} from '../src/learning/data/first.js';
import {phraseTokens} from '../src/pronunciation/tokenize.js';

const button=(page,name)=>page.getByRole('button',{name,exact:true});
const getProfile=(page,lang)=>page.evaluate(l=>JSON.parse(localStorage.getItem('lingolift.v1.'+l)),lang);

export async function shareBook(page,lang,{listen,press=loc=>loc.click(),repair=false,check,offset=0}={}) {
    const click=name=>press(button(page,name));
    const words=playroomWords(lang).slice(offset,offset+4);
    const lines=family[lang];
    const album=page.locator('.family-album');
    const message=page.locator('.family-message');
    const transcript=message.locator('.family-text strong');
    const owners={};
    const pages={mum:'Mum’s page',baby:'Baby’s page'};
    const hear=async (scope,line,action)=>{
        if (listen) await listen(scope,line,action);
    };
    let asked=0;
    if (!offset) await click('Grown-up');
    for (const [index,item] of words.entries()) {
        await expect(page.locator('.ll-bubble strong')).toHaveText(item.answer);
        await click(item.meaning);
        const before=await getProfile(page,lang);
        expect(before.records[item.id]).toMatchObject({correct:1,attempts:1});
        await expect(album).toBeVisible();
        if (await page.locator('.family-ask').count()) {
            asked++;
            await expect(album.getByRole('button')).toHaveCount(0);
            await click('Use an example');
            await expect(page.locator('.family-question strong')).toHaveText(lines.ask);
            await hear(page.locator('.family-question'),lines.ask);
        }
        await expect(transcript).toHaveCount(0);
        await click('Read answer');
        const request=await transcript.textContent();
        expect([lines.mum.answer,lines.baby.answer]).toContain(request);
        const recipient=request===lines.mum.answer?'mum':'baby';
        owners[item.object]=recipient;
        await hear(message,request,'Listen slowly');
        if (repair && !index) {
            await click(recipient==='mum'?pages.baby:pages.mum);
            await expect(page.locator('.family-cue')).toHaveText('Mum stops you. Try again.');
            await expect(transcript).toHaveText(lines[recipient].no);
            await hear(message,lines[recipient].no);
            await expect(album.locator('.family-sticker')).toHaveCount(0);
        }
        await click(pages[recipient]);
        await expect(transcript).toHaveText(lines[recipient].yes);
        await hear(message,lines[recipient].yes);
        await expect(album.locator('.family-sticker')).toHaveCount(index+1);
        await expect(album.locator('[data-person='+recipient+']').getByRole('img',{name:item.meaning,exact:true})).toBeVisible();
        if (check && !index) await check(page);
        expect(await getProfile(page,lang)).toEqual(before);
        await click(index===3?'Check the book':'Next picture');
    }
    expect(asked).toBe(2);
    const before=await getProfile(page,lang);
    const heard=[];
    for (let index=0;index<2;index++) {
        await expect(album.getByRole('button')).toHaveCount(4);
        await click('Read question');
        const question=await transcript.textContent();
        const item=words.find(card=>lines.question(card.answer)===question);
        expect(item,question).toBeTruthy();
        const recipient=owners[item.object];
        heard.push(recipient);
        await expect(transcript.locator('button[data-pronounce]')).toHaveCount(phraseTokens(question).length);
        await hear(message,question);
        if (repair) {
            await click('Show '+words.find(other=>other!==item).meaning);
            await expect(page.locator('.family-table')).toContainText('Try listening for a different picture.');
        }
        await click('Show '+item.meaning);
        await expect(page.locator('.family-option')).toHaveCount(0);
        await click('Show replies');
        const option=id=>page.locator('.family-option').filter({hasText:lines[id].reply});
        if (check && !index) await check(page);
        if (repair) {
            const part=option('me').locator('button[data-pronounce]').last();
            await press(part);
            await expect(page.getByRole('dialog')).toBeVisible();
            await expect(page.locator('.family-option[data-miss=true]')).toHaveCount(0);
            await page.keyboard.press('Escape');
            await press(option('me').locator('button.ll-btn'));
            await expect(page.locator('.family-table')).toContainText('That would make it yours.');
        }
        await hear(option(recipient),lines[recipient].reply);
        await press(option(recipient).locator('button.ll-btn'));
        await expect(transcript).toHaveText(lines[recipient].yes);
        if (recipient==='mum') await expect(page.locator('.family-table')).toContainText('she means herself');
        expect(await getProfile(page,lang)).toEqual(before);
        if (!index) await click('Next question');
    }
    expect(heard.sort()).toEqual(['baby','mum']);
    await expect(button(page,'Make another book')).toBeVisible();
}
