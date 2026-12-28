import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { courses, placementCards } from '../src/learning/course';
import { initialProfile } from '../src/learning/model';
import { playChapterScenes } from './kite';
import { button, cardId, complete, getProfile } from './helpers';

const next = page => button(page,'Next').click();
const fits = async page => expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);

async function playChapter(page, chapter, path) {
    const route = chapter.routes[path];
    await expect(page.getByRole('heading',{name:chapter.title})).toBeVisible();
    await complete(page, chapter.reading);
    await next(page);
    await expect(page.locator('.story-fork')).toHaveCount(2);
    await button(page,'Translate the paths').click();
    await expect(page.locator('.story-fork small').nth(path)).toHaveText(route.gloss);
    await page.locator('.story-fork .ll-choice').nth(path).click();
    await expect(page.locator('.story-chosen')).toHaveText(route.action);
    await expect(page.locator('.ll-bubble-line')).toHaveText(route.reply.text);
    await fits(page);
    await complete(page,route.reply);
    await next(page);
    await expect(page.locator('.ll-passage')).toHaveText(route.result);
    await complete(page,chapter.build);
    await next(page);
    await expect(page.locator('.ll-passage')).toHaveText(chapter.echo.text);
    await complete(page,chapter.echo);
    await next(page);
    await expect(page.locator('.story-end')).toContainText(chapter.close);
    await expect(page.locator('.story-continue')).toContainText('situation handled');
    await fits(page);
}

for (const lang of ['fr','es']) {
    const {book,index} = courses[lang];
    test.describe('The Paper Bird · '+lang, () => {
        test.beforeEach(async ({page})=>{
            await page.emulateMedia({reducedMotion:'reduce'});
            await page.addInitScript(l=>localStorage.setItem('lingolift.language',l),lang);
            if(lang==='es') await page.setViewportSize({width:375,height:812});
        });
        for (const [i,chapter] of book.entries()) {
            for (const [path,route] of chapter.routes.entries()) {
                test(chapter.level+' · '+route.gloss,async ({page})=>{
                    const errors=[];
                    page.on('pageerror',e=>errors.push(e.message));
                    await page.goto('/story/'+chapter.level);
                    await playChapter(page,chapter,path);
                    const {records} = await getProfile(page,lang);
                    expect(Object.keys(records).sort()).toEqual(
                        [chapter.reading.id,route.reply.id,chapter.build.id,chapter.echo.id].sort());
                    const event = text => page.locator('.story-retell .ll-choice').filter({hasText:text});
                    await event(route.events[2]).click();
                    await expect(page.getByText(/That happens later/)).toBeVisible();
                    for(const text of route.events) await event(text).click();
                    await expect(page.getByRole('heading',{name:'Tell it your way'})).toBeFocused();
                    await button(page,'Compare with an example').click();
                    await expect(page.locator('.story-model li')).toHaveText(route.events);
                    await fits(page);
                    if (book[i+1]) {
                        await page.getByRole('link',{name:/Next chapter/}).click();
                        await expect(page.locator('.story-carried')).toContainText(route.next);
                        await expect(page.getByRole('heading',{name:book[i+1].title})).toBeVisible();
                    } else {
                        await expect(page.locator('.story-carried')).toContainText(route.next);
                        await button(page,'Try the other path').click();
                        await expect(page.getByRole('heading',{name:chapter.reading.prompt})).toBeVisible();
                    }
                    expect(errors).toEqual([]);
                });
            }
        }

        async function playMission(page,unit,path) {
            for(let i=0;i<10;i++) {
                const item=index[await cardId(page)];
                expect(item.unit).toBe(unit);
                await complete(page,item,path);
                await button(page,i<9?'Next':'See results').click();
            }
        }

        test('early scenes, a story and a street mission unlock the market together',async ({page})=>{
            test.setTimeout(120000);
            await page.addInitScript(({lang,profile})=>{
                const key='lingolift.v1.'+lang;
                if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
            },{lang,profile:{...initialProfile(),highest:1,position:1}});
            await page.goto('/');
            await playChapterScenes(page,lang,1);
            await page.locator('.bird-invite').click();
            await playChapter(page,book[0],1);
            await page.getByRole('link',{name:/A1 mission/}).click();
            await button(page,'Start mission').click();
            await playMission(page,'directions',1);
            await expect(page.getByRole('heading',{name:'New stage · Child'})).toBeVisible();
            await page.getByRole('link',{name:'Explore the market'}).click();
            await expect(page.locator('h1')).toContainText('The market');
            await page.reload();
            await expect(page.locator('.bird-invite')).toContainText(book[1].title);
            await expect(page.locator('.ll-who')).toContainText('Child');
        });

        test('the agreement, mediation and the C1 story unlock the theatre and a delivery',async ({page})=>{
            test.setTimeout(110000);
            await page.goto('/check-in');
            await page.getByRole('button',{name:/C1/}).click();
            for(const item of placementCards(lang,4)) {
                if(item.options) await page.locator('.ll-choice').filter({hasText:item.answer}).click();
                else {
                    await page.locator('#response').fill(item.answer);
                    await button(page,'Check').click();
                }
            }
            await button(page,'Use this starting point').click();
            await expect(page.locator('h1')).toHaveText('City hall');
            await playChapterScenes(page,lang,5);
            await page.locator('[href="/mission/mediation"]').click();
            await button(page,'Start mission').click();
            await playMission(page,'mediation',lang==='fr'?0:1);
            await page.getByRole('link',{name:'My world'}).click();
            await page.locator('.bird-invite').click();
            await playChapter(page,book[4],0);
            await page.getByRole('link',{name:/New stage · Mentor/}).click();
            await expect(page.locator('h1')).toHaveText('The theatre');
            await expect(page.locator('.ll-walker.with-car')).toBeVisible();
            await button(page,'Pick up').click();
            await button(page,'Get off').click();
            await page.keyboard.press('ArrowLeft');
            await expect(page.locator('h1')).toHaveText('City hall');
            await button(page,'Hand it over').click();
            await expect(page.getByText('Delivery complete')).toBeVisible();
            await button(page,'Explore freely').click();
            for (const [destination,title] of [[4,'The studio'],[3,'The station'],[2,'The market'],[1,'The bakery'],[6,'The theatre'],[0,'The playroom']]) {
                await page.locator('.ll-dest select').selectOption(String(destination));
                await expect(page.locator('h1')).toHaveText(title);
                await fits(page);
            }
            const profile=await getProfile(page,lang);
            expect(profile.highest).toBe(6);
            expect(profile.journeys).toEqual({invite:true});
        });

    });
}

test('the playroom story can be guided, inspected and replayed without a score',async ({page})=>{
    await page.setViewportSize({width:320,height:660});
    await page.goto('/');
    await page.locator('.bird-invite').click();
    await page.locator('[data-pronounce="oiseau"]').first().click();
    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
    await page.keyboard.press('Escape');
    for(let i=0;i<4;i++) {
        if(i===1) await page.locator('.story-fork .ll-choice').first().click();
        await button(page,'Hint').click();
        await button(page,'Show answer').click();
        await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','guided');
        await next(page);
        await fits(page);
    }
    await expect(page.locator('.story-continue')).toContainText('independently');
    const profile=await getProfile(page,'fr');
    expect(profile.recent).toEqual([]);
    expect(profile.highest).toBe(0);
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v => [v.id,...v.nodes.map(n=>n.target)])).toEqual([]);
    await button(page,'Go to retelling').click();
    await button(page,'Try the other path').click();
    await page.getByLabel('Story chapter').selectOption('B2');
    await expect(page.locator('h1')).toHaveText(courses.fr.book[3].title);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.ll-passage')).toHaveText(courses.es.book[3].reading.text);
    await expect(page.locator('.story-carried')).toHaveCount(0);
});

test('a pointer at the bottom of Next stays over a stationary button with reduced motion',async({page})=>{
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.addInitScript(()=>localStorage.setItem('lingolift.language','fr'));
    await page.goto('/story/A1');
    await expect(page.getByRole('heading',{name:courses.fr.book[0].title})).toBeVisible();
    await complete(page,courses.fr.book[0].reading);
    const control=button(page,'Next');
    await control.scrollIntoViewIfNeeded();
    const box=await control.boundingBox();
    // Putting the pointer near the lower edge used to lift the button
    // out from underneath it and trigger a new hover on every other frame.
    await page.mouse.move(box.x+box.width/2,box.y+box.height-.5);
    const samples=await control.evaluate(async node=>{
        const frames=[];
        for(let i=0;i<8;i++) {
            await new Promise(done=>requestAnimationFrame(done));
            frames.push([node.getBoundingClientRect().top,node.matches(':hover')]);
        }
        return frames;
    });
    for(const [top,hovered] of samples) {
        expect(top).toBeCloseTo(box.y,1);
        expect(hovered).toBe(true);
    }
    await next(page);
    await expect(page.locator('.story-fork')).toHaveCount(2);
});
