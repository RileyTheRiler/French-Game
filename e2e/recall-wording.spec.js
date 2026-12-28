import { test, expect } from '@playwright/test';
import { courses } from '../src/learning/course';
import { initialProfile } from '../src/learning/model';
import { button, getProfile } from './helpers';
import { audit, hear, start } from './recordedExamples';

async function openReview(page,lang,saved) {
    await page.setViewportSize({width:lang==='fr'?360:320,height:714});
    await page.addInitScript(({lang,profile})=>{
        const key='lingolift.v1.'+lang;
        if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
    },{lang,profile:{...initialProfile(),saved}});
    await start(page,lang,'/practice/saved','.ll-round');
    await expect(button(page,'Compare without scoring')).toBeDisabled();
}

const answers={
    fr:[['train-recall-4','le billet de train'],['pharmacy-recall-5','le docteur'],['interview-recall-5','faire face à un défi']],
    es:[['train-recall-4','el boleto de tren'],['market-recall-2','la cesta'],['interview-recall-5','hacer frente a un reto']]
};

for (const [lang,rows] of Object.entries(answers)) {
    test(lang+' · credit a known wording and let the learner inspect the other options',async({page})=>{
        await openReview(page,lang,rows.map(([id])=>id));
        const field=page.getByRole('textbox');
        await expect(field).toHaveAccessibleName(/article for “the”/);
        for(const [index,[id,answer]] of rows.entries()) {
            const item=courses[lang].index[id];
            await expect(page.locator('.ll-round')).toHaveAttribute('data-card',id);
            await field.fill(answer.toUpperCase()+'!');
            await field.press('Enter');
            const feedback=page.locator('.ll-feedback');
            await expect(feedback).toHaveAttribute('data-result','correct');
            await expect(feedback.locator('.ll-solution p')).toHaveText(answer);
            await hear(page,feedback.locator('.ll-solution'));
            const others=feedback.locator('details');
            await others.locator('summary').click();
            await expect(others.getByRole('group')).toHaveCount(item.also.length);
            const taught=others.getByRole('group',{name:item.answer,exact:true});
            await expect(taught.locator('p')).toHaveText(item.answer);
            await hear(page,taught);
            await taught.locator('[data-pronounce]').last().click();
            await expect(page.getByRole('dialog')).toBeVisible();
            await page.keyboard.press('Escape');
            if(index===rows.length-1) await audit(page);
            const profile=await getProfile(page,lang);
            expect(profile.records[id]).toMatchObject({attempts:1,correct:1,misses:0,assisted:0,revisit:false});
            expect(profile.recent[0]).toMatchObject({id,correct:true});
            await button(page,index===rows.length-1?'See results':'Next').click();
        }
        await expect(page.getByRole('heading',{name:'Practice complete'})).toBeVisible();
    });

    test(lang+' · opt out of scoring, compare a listed form and distinguish a genuine miss',async({page})=>{
        const ids=['train-recall-4','market-recall-2','pharmacy-recall-5'];
        await openReview(page,lang,ids);
        const field=page.getByRole('textbox');
        const compare=button(page,'Compare without scoring');
        const feedback=page.locator('.ll-feedback');
        const privateText='my private wording';
        const keys=page.getByRole('group',{name:'Accented characters'});
        const sizes=await keys.getByRole('button').evaluateAll(nodes=>nodes.map(el=>{
            const {width,height,top}=el.getBoundingClientRect();
            return [width,height,top,el.lang];
        }));
        expect(sizes.every(([w,h,,voice])=>w>=44 && h>=44 && voice===lang)).toBe(true);
        expect(new Set(sizes.map(s=>s[2])).size).toBe(lang==='fr'?3:2);
        await keys.getByRole('button').last().click();
        await expect(field).toHaveValue(lang==='fr'?'’':'¡');
        await field.fill(privateText);
        await audit(page);
        await compare.click();
        await expect(feedback).toHaveAttribute('data-result','guided');
        await expect(feedback).toContainText('No score was recorded');
        await expect(feedback.locator('.ll-reply')).toContainText(privateText);
        await button(page,'Next').click();
        await field.fill(courses[lang].index[ids[1]].answer);
        await compare.click();
        await expect(feedback).toHaveAttribute('data-result','guided');
        await expect(feedback).toContainText('This answer is on the card');
        await button(page,'Next').click();
        await field.fill(lang==='fr'?'le train':'el tren');
        await button(page,'Check').click();
        await expect(feedback).toHaveAttribute('data-result','missed');
        await expect(feedback).toContainText('Other translations may work');
        const profile=await getProfile(page,lang);
        expect(profile.recent).toHaveLength(1);
        for(const id of ids.slice(0,2)) {
            expect(profile.records[id]).toMatchObject({attempts:0,correct:0,assisted:1,misses:0,revisit:false});
        }
        expect(profile.records[ids[2]]).toMatchObject({attempts:1,correct:0,assisted:0,misses:1,revisit:true});
        expect(JSON.stringify(profile)).not.toContain(privateText);
        await page.reload();
        await expect(field).toBeVisible();
        expect((await getProfile(page,lang)).records).toEqual(profile.records);
    });
}

test('the Spanish accent changes which vowel is stressed in two accepted spellings',async({page})=>{
    const term=courses.es.bank.find(card=>card.answer==='una lítote');
    await openReview(page,'es',[term.id]);
    await page.getByRole('textbox').fill('una litote');
    await button(page,'Check').click();
    const feedback=page.locator('.ll-feedback');
    await expect(feedback).toHaveAttribute('data-result','correct');
    await feedback.locator('summary').click();
    for(const [word,vowel] of [['litote','o'],['lítote','í']]) {
        const form=feedback.locator(word==='litote'?'.ll-solution':'.ll-other-answers');
        await form.locator('[data-pronounce="'+word+'"]').click();
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('[data-stress=true] b')).toHaveText(vowel);
        await hear(page,dialog);
        await page.keyboard.press('Escape');
    }
});

for(const lang of ['fr','es']) {
    test(lang+' · learn straight and right after answering, then inspect the difference', async({page})=>{
        await openReview(page,lang,['directions-recall-4','directions-recall-2']);
        const field=page.getByRole('textbox');
        const straight=lang==='fr'?'tout droit':'derecho';
        await expect(page.locator('.ll-word-note')).toHaveCount(0);
        await field.fill(straight);
        await button(page,'Check').click();
        const feedback=page.locator('.ll-feedback');
        await expect(feedback).toHaveAttribute('data-result','correct');
        const note=feedback.locator('.ll-word-note');
        await expect(note).toContainText(lang==='fr'?'à droite':'a la derecha');
        await expect(note).toContainText(straight);
        await note.locator('[data-pronounce="'+(lang==='fr'?'droite':'derecha')+'"]').first().click();
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.sound-heading')).toContainText(lang==='fr'?'/dʁwat/':'/deˈɾet͡ʃa/');
        await hear(page,dialog);
        await page.keyboard.press('Escape');
        await button(page,'Next').click();
        await field.fill(straight);
        await field.press('Enter');
        await expect(feedback).toHaveAttribute('data-result','missed');
        await expect(note).toBeVisible();
        await audit(page);
    });
}
