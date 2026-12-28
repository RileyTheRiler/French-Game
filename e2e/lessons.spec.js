import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { lessonBooks, topicSlugs } from '../src/learning/lessons/library';
import { button, getProfile } from './helpers';

async function start(page, lang, url = '/lessons') {
    await page.addInitScript(lang => {
        localStorage.setItem('lingolift.language',lang);
        Object.defineProperty(window,'speechSynthesis',{ value:undefined });
        window.played = [];
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function() {
            await play.call(this);
            if (this.src.startsWith('blob:') && this.duration > 0) window.played.push(this.duration);
        };
    }, lang);
    await page.goto(url);
    await expect(page.locator('.gl-book')).toBeVisible();
}

async function accessibility(page) {
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v => [v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
}

async function toQuiz(page) {
    for(let i=0;i<2;i++) await button(page,'Next section').click();
    await button(page,'Practise the forms').click();
}

async function nextQuestion(page,i,lesson) {
    await expect(page.locator('.gl-model').first()).toHaveText(lesson.quiz[i].model);
    await button(page,i === lesson.quiz.length-1 ? 'Use it in a message' : 'Next question').click();
}

for (const [lang,book] of Object.entries(lessonBooks)) {
    for (const lesson of book) {
        test(lang+' · grammar lesson · '+ lesson.title, async({page})=>{
            await page.setViewportSize({width:lang==='fr'?1130:390,height:780});
            await start(page,lang);
            const before=await getProfile(page,lang);
            await page.getByRole('link',{name:lesson.title,exact:true}).press('Enter');
            await expect(page).toHaveURL('/lessons?topic='+topicSlugs[lesson.id]);
            const pageBody=page.locator('.gl-page');
            for (const [i,section] of lesson.sections.entries()) {
                await expect(pageBody.getByRole('heading')).toHaveText(section.title);
                await expect(pageBody).not.toContainText(/[‹›*|]/u);
                await expect(pageBody.locator('.gl-model')).toHaveCount(section.examples.length);
                await button(pageBody,'Listen').first().click();
                await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(i+1);
                await button(pageBody,i===2?'Practise the forms':'Next section').click();
            }
            for(const [i,item] of lesson.quiz.entries()){
                await expect(pageBody.locator('.gl-gap')).toBeVisible();
                await expect(pageBody.locator('.ll-choice,.gl-model')).toHaveCount(0);
                if (i===1) {
                    await button(pageBody,'Show choices').click();
                    await page.locator('.ll-choice').filter({ hasText:new RegExp('^.[ ]*'+item.answer+'$','u') }).click();
                } else {
                    await page.locator('#response').fill(item.answer);
                    await page.locator('#response').press('Enter');
                }
                await expect(pageBody.getByRole('heading')).toHaveText('That fits');
                await nextQuestion(page,i,lesson);
            }
            await expect(pageBody).not.toContainText(lesson.transfer.model);
            await page.locator('#gl-reply').fill(lesson.transfer.model);
            await button(page,'Compare reply').click();
            await expect(pageBody.locator('.gl-model')).toContainText(lesson.transfer.model);
            await button(page,'Edit my reply').click();
            await expect(page.locator('#gl-reply')).toHaveValue(lesson.transfer.model);
            await button(page,'Compare reply').click();
            await button(page,'Finish lesson').click();
            const counts=page.locator('.gl-results dd');
            const written = lesson.quiz.length-1;
            await expect(counts).toHaveText([written+' of '+written,'1 of 1','0']);
            expect(await getProfile(page,lang)).toEqual(before);
            expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain(lesson.transfer.model);
            await page.locator('.gl-page a.ll-btn').click();
            await expect(page).toHaveURL('/mission/'+lesson.transfer.place);
            expect(await page.pageErrors()).toEqual([]);
        });
    }
}

test('grammar with a phone keyboard · revise a missing accent, inspect a choice, compare another reply', async({page})=>{
    await page.setViewportSize({width:320,height:740});
    await start(page,'es','/lessons?topic=questions');
    await accessibility(page);
    const lesson=lessonBooks.es.find(item=>item.id==='questions');
    await button(page,'Next section').click();
    await button(page,'Previous').click();
    await toQuiz(page);
    const input=page.locator('#response');
    await input.fill('Donde');
    await input.press('Enter');
    await expect(page.getByRole('status')).toContainText('Check the accents');
    await expect(page.locator('.gl-model')).toHaveCount(0);
    await expect(input).toBeFocused();
    expect(await input.evaluate(field => field.getBoundingClientRect().bottom <= document.querySelector('.ll-nav').getBoundingClientRect().top)).toBe(true);
    await input.fill('Dnde');
    await input.press('Home');
    await input.press('ArrowRight');
    await button(page,'ó').click();
    await expect(input).toHaveValue('Dónde');
    await input.press('Enter');
    await expect(page.getByRole('heading',{name:'You revised it'})).toBeFocused();
    await nextQuestion(page,0,lesson);
    await input.fill('Por');
    await button(page,'Show choices').click();
    await button(page,'Word sounds').click();
    await page.locator('.ll-options').getByText('qué',{exact:true}).click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of qué'});
    await expect(panel).toBeVisible();
    await button(panel,'Listen').click();
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(1);
    await page.keyboard.press('Escape');
    await button(page,'Inspecting words').click();
    await expect(page.locator('.gl-model')).toHaveCount(0);
    await button(page,'Type my answer').click();
    await expect(input).toHaveValue('Por');
    await input.fill('Por qué');
    await button(page,'Check').click();
    await nextQuestion(page,1,lesson);
    await button(page,'Show answer').click();
    await nextQuestion(page,2,lesson);
    await page.locator('#gl-reply').fill('Hola, ¿sabe dónde queda el mercado?');
    await button(page,'Compare reply').click();
    await expect(page.locator('.gl-answer')).toHaveText('Hola, ¿sabe dónde queda el mercado?');
    await expect(page.locator('.gl-page')).not.toContainText(/wrong|incorrect|mistake/i);
    await accessibility(page);
    await button(page,'Finish lesson').click();
    await expect(page.locator('.gl-results dd')).toHaveText(['0 of 1','1 of 1','1']);
    await button(page,'Review lesson').click();
    await expect(page.getByRole('heading',{name:lesson.sections[0].title})).toBeVisible();
    await page.getByRole('link',{name:'Other topics'}).click();
    await expect(page.locator('.gl-topic')).toHaveCount(6);
    await accessibility(page);
    expect(await page.pageErrors()).toEqual([]);
});

test('the topic survives a language switch but the answer and correction stay in their own language',async({page})=>{
    await start(page,'fr','/lessons?topic=present');
    await expect(page.getByRole('heading',{name:'Regular -er verbs'})).toBeVisible();
    await toQuiz(page);
    await page.locator('#response').fill('manges');
    await button(page,'Check').click();
    await expect(page.locator('.gl-tip')).toContainText('Try a revision');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.getByRole('heading',{name:'Regular -ar verbs'})).toBeVisible();
    await expect(page.locator('.gl-book')).not.toContainText('manges');
    await button(page.locator('.gl-models'),'hablo').press('Enter');
    await expect(page.getByRole('dialog',{name:'Pronunciation of hablo'})).toBeVisible();
    await page.keyboard.press('Escape');
    await toQuiz(page);
    await expect(page.locator('#response')).toHaveValue('');
    await expect(page.locator('#response')).toHaveAttribute('lang','es');
    await expect(page.locator('.gl-tip')).toHaveCount(0);
    await accessibility(page);
    expect(await page.pageErrors()).toEqual([]);
});

for (const [url, topic, xp] of [['/learn/grammar','articles',50],['/grammar-deep-dive','subjunctive',100]]) {
    test('French collection · complete '+url+' with a Spanish world and no browser voice', async({page})=>{
        await page.setViewportSize({width:375,height:780});
        await start(page,'es',url);
        const score=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp ?? 0);
        const before=await score();
        const lesson=lessonBooks.fr.find(lesson=>topicSlugs[lesson.id]===topic);
        await page.getByRole('link',{name:lesson.title}).press('Enter');
        await expect(page.locator('.gl-models [lang]').first()).toHaveAttribute('lang','fr');
        await button(page,'Listen').first().click();
        await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(1);
        await accessibility(page);
        await toQuiz(page);
        for (const [i,item] of lesson.quiz.entries()) {
            await button(page,'Show choices').click();
            await page.locator('.ll-choice').filter({ hasText:new RegExp('^.[ ]*'+item.answer+'$','u') }).click();
            await nextQuestion(page,i,lesson);
        }
        await button(page,'Show an example').click();
        await expect(page.locator('.gl-model')).toContainText(lesson.transfer.model);
        await button(page,'Finish lesson').click();
        await expect.poll(score).toBe(before+xp);
        await expect(page.locator('.gl-results dd')).toHaveText(['None tried','3 of 3','0']);
        await page.getByRole('link',{name:'Other topics'}).click();
        await expect(page.locator('.gl-index')).toBeVisible();
        expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('es');
        expect(await score()).toBe(before+xp);
        expect(await page.pageErrors()).toEqual([]);
    });
}
