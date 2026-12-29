import { test, expect } from '@playwright/test';
import { courses } from '../src/learning/course';
import { initialProfile, DAY } from '../src/learning/model';
import { notes } from '../src/learning/spelling/notes';
import { audit, start, hear, simulatedMicrophone } from './recordedExamples';
import { checkAnswerSpace } from './reading';
import { button, cardId, complete, getProfile } from './helpers';

async function write(page,word) {
    await page.getByRole('textbox').fill(word);
    await button(page,'Check').click();
}
const at=Date.parse('2026-04-04T10:00:00Z');

async function savedSet(page,lang,saved) {
    await page.clock.setFixedTime(new Date(at));
    await page.addInitScript(({lang,profile})=>{
        if(localStorage.getItem('lingolift.v1.'+lang)) return;
        localStorage.setItem('lingolift.language',lang);
        localStorage.setItem('lingolift.v1.'+lang, JSON.stringify(profile));
    },{lang,profile:{...initialProfile(),saved}});
    await page.goto('/practice/saved');
}

for(const [lang,book] of Object.entries(notes)) {
    for(const note of book) {
        test(lang+' · write and hear four festival notes in '+note.id,async({page})=>{
            await page.setViewportSize({width:lang==='fr'?995:350,height:735});
            await start(page,lang,'/spelling','.sp-menu');
            const before=await getProfile(page,lang);
            await page.locator('.sp-menu a').filter({hasText:note.title}).click();
            await expect(page.getByRole('heading',{name:note.title})).toBeVisible();
            for(const [index,turn] of note.turns.entries()) {
                await expect(page.locator('.sp-steps')).toContainText('Message '+(index+1)+' of 4');
                await expect(page.locator('.sp-meaning')).toHaveText(turn.meaning);
                await expect(page.locator('.sp-blank')).toHaveCount(1);
                await write(page,turn.answer.toLowerCase());
                await expect(page.locator('.sp-line')).toHaveText(turn.text);
                await expect(page.locator('.sp-prompt')).toHaveText('That spelling fits');
                await hear(page,page.locator('.sp-answer'),index===2);
                await button(page,index===3?'Pass it on':'Next message').click();
            }
            const end=page.locator('.sp-ending');
            await expect(end.locator('dd')).toHaveText(['4','0','0','0']);
            await end.locator('summary').press('Enter');
            await expect(end.locator('.sp-message')).toHaveCount(4);
            await expect(end).toContainText(note.reply);
            await button(page,'Try again').click();
            await expect(page.getByRole('textbox')).toHaveValue('');
            expect(await getProfile(page,lang)).toEqual(before);
        });
    }

    test(lang+' · recommend one group for two independent words until a delayed successful review',async({page})=>{
        const fr=lang==='fr';
        const ids=fr?['bakery-recall-2','meet-recall-3']:['meet-recall-5','meet-fix-0'];
        const words=fr?['le cafe','le prenom']:['hasta manana','tengo ocho anos'];
        const note=fr?'stand':'morning';
        await page.setViewportSize({width:fr?1144:320,height:758});
        await savedSet(page,lang,ids);
        for(const [i,id] of ids.entries()) {
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await write(page,words[i]);
            await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','missed');
            await button(page,i?'See results':'Next').click();
        }
        await page.goto('/progress');
        const patterns=page.locator('.sp-patterns');
        await expect(patterns).toContainText('2 cards · 2 different words');
        await patterns.getByText('See the model spellings').click();
        await expect(patterns.locator('.sound-word')).toHaveText(fr?['café','prénom']:['mañana','años']);
        await patterns.locator('.sound-word').first().press('Enter');
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await audit(page);
        const before=await getProfile(page,lang);
        for(const draft of words) expect(JSON.stringify(before)).not.toContain(draft);
        await patterns.locator('.sp-pattern a').click();
        await expect(page).toHaveURL('/spelling/'+note);
        await button(page,'Show model').click();
        await page.getByRole('link',{name:'All scenes'}).click();
        await expect(page.locator('.sp-menu a').first()).toHaveAttribute('href','/spelling/'+note);
        await expect(page.locator('.sp-menu a').first()).toContainText('Suggested');
        expect(await getProfile(page,lang)).toEqual(before);
        await page.getByLabel('Learning language').selectOption(fr?'es':'fr');
        await page.getByRole('link',{name:'Progress',exact:true}).click();
        await expect(patterns).toHaveCount(0);
        await page.getByLabel('Learning language').selectOption(lang);
        await expect(patterns).toBeVisible();
        await page.goto('/practice/saved');
        await complete(page,courses[lang].index[ids[0]]);
        await page.goto('/progress');
        await expect(patterns).toBeVisible();
        await page.clock.setFixedTime(new Date(at+DAY));
        await page.goto('/practice/review');
        await expect(page.locator('.ll-round')).toBeVisible();
        const card=await cardId(page);
        expect(ids).toContain(card);
        await complete(page,courses[lang].index[card]);
        await page.goto('/progress');
        await expect(page.getByRole('heading',{name:'Your progress'})).toBeVisible();
        await expect(patterns).toHaveCount(0);
        expect((await getProfile(page,lang)).records[card].markTargets).toBeUndefined();
    });
}

test('phone · revise a French spelling, inspect a linked t and pass on the message locally',async({page})=>{
    await page.setViewportSize({width:320,height:735});
    await simulatedMicrophone(page);
    await start(page,'fr','/spelling/meeting','.sp-scene');
    const before=await getProfile(page,'fr');
    await audit(page);
    await checkAnswerSpace(page);
    await write(page,'Ou');
    await expect(page.getByRole('status')).toContainText('word for a place');
    await page.getByRole('textbox').fill('o');
    await button(page,'ù').click();
    await expect(page.getByRole('textbox')).toHaveValue('où');
    await page.getByRole('textbox').press('Enter');
    await expect(page.locator('.sp-prompt')).toHaveText('That revision fits');
    await button(page,'Next message').click();
    await page.getByText('Read earlier messages').click();
    await expect(page.locator('.sp-history')).toContainText('Où est Lina ?');
    await button(page,'Show letters').press('Enter');
    await expect(page.locator('.sp-clue span')).toHaveText('A');
    await write(page,'à');
    await page.locator('.sp-line [data-pronounce=est]').press('Enter');
    const dialog=page.getByRole('dialog');
    await expect(dialog.locator('.sound-heading')).toContainText('ɛt');
    await expect(dialog.locator('[data-liaison=true]')).toContainText('t');
    await hear(page,dialog);
    await page.keyboard.press('Escape');
    await audit(page);
    await button(page,'Next message').click();
    await write(page,'ou');
    await button(page,'Next message').click();
    await write(page,'pres');
    await write(page,'pres');
    await expect(page.locator('.ll-spelling')).toContainText('change e to è');
    await button(page,'Pass it on').click();
    await expect(page.locator('.sp-ending dd')).toHaveText(['1','1','1','1']);
    await button(page,'Record a reply').click();
    await button(page,'Stop').click();
    const recording=page.locator('audio');
    await expect(recording).toHaveAttribute('src',/^blob:/);
    const url=await recording.getAttribute('src');
    await page.locator('.sp-ending summary').press('Enter');
    await hear(page,page.locator('.sp-message').first());
    await audit(page);
    await page.getByRole('link',{name:'Choose a scene'}).click();
    await expect.poll(()=>page.evaluate(url=>window.revoked.includes(url),url)).toBe(true);
    expect(await getProfile(page,'fr')).toEqual(before);
});

test('phone · changing language clears an unfinished note and preserves the selected course',async({page})=>{
    await page.setViewportSize({width:320,height:760});
    await start(page,'fr','/practice','.ll-library');
    await page.getByRole('link',{name:'Spelling in context'}).click();
    await expect(page.locator('.sp-menu a')).toHaveCount(notes.fr.length);
    await audit(page);
    await page.locator('.sp-menu a').first().click();
    await page.getByRole('textbox').fill('private test');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.sp-menu a')).toHaveCount(notes.es.length);
    await audit(page);
    await page.locator('.sp-menu a').last().click();
    await expect(page.getByRole('textbox')).toHaveValue('');
    await expect(page.locator('.sp-header')).toContainText('Spanish');
    await button(page,'Show model').click();
    await expect(page.locator('.sp-detail')).toContainText('Tu and tú');
    await hear(page,page.locator('.sp-answer'));
    await audit(page);
    expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('private test');
});

test('accept the rectified French spellings and let the learner hear them',async({page})=>{
    await savedSet(page,'fr',['bakery-everyday-1','press-recall-5']);
    for(const [text,word] of [['Combien coute ce pain ?','coute'],['de source sure','sure']]) {
        await write(page,text);
        await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','correct');
        await expect(page.locator('.ll-feedback')).toContainText('1990 spelling recommendations');
        const spelling=page.locator('.ll-feedback p').filter({hasText:'1990 spelling recommendations'});
        await spelling.locator('[data-pronounce='+word+']').click();
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.sound-heading')).toContainText(word==='coute'?'kut':'syʁ');
        await button(dialog,'Listen').click();
        await page.keyboard.press('Escape');
        await button(page,word==='coute'?'Next':'See results').click();
    }
});
