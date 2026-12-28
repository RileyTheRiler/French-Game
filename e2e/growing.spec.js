import { test, expect } from '@playwright/test';
import { button, getProfile } from './helpers';
import { audit, hear, start } from './recordedExamples';
import { playTurn } from './kite';
import { initialProfile, place, record, recordScene } from '../src/learning/model';
import { placementCards, courses } from '../src/learning/course';
import { stageScenes, sceneCount } from '../src/learning/growth/steps';
import { growthScene } from '../src/learning/growth/content';

async function seed(page,lang,profile) {
    await page.addInitScript(({lang,profile})=>{
        const key='lingolift.v1.'+lang;
        if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify(profile));
        if(!localStorage.getItem('lingolift.language')) localStorage.setItem('lingolift.language',lang);
    },{lang,profile});
}

test.describe('Ages in the red kite story',()=>{
    test.use({viewport:{width:320,height:720},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    for(const lang of ['fr','es']) {
        test(lang+' · grow by one turn, inspect the sounds, retry and switch language',async({page})=>{
            test.setTimeout(110000);
            const errors=[];
            page.on('pageerror',e=>errors.push(e.message));
            const story=growthScene(lang,'hello');
            await start(page,lang,'/grow/hello','.kite-locked');
            await expect(page.getByRole('heading',{name:'First words'})).toBeVisible();
            await audit(page);
            await page.getByRole('link',{name:'Play first words'}).tap();
            const poses=['reach','reach','crawl','crawl','stand','walk'];
            const baby=page.locator('.ll-crawler .character');
            for(const [i,item] of courses[lang].first.slice(0,5).entries()) {
                await expect(baby).toHaveAttribute('data-pose',poses[i]);
                await button(page,item.meaning).tap();
                await expect(baby).toHaveAttribute('data-pose',poses[i+1]);
                await button(page,i===4?'Go outside':'Next').tap();
            }
            await expect(page.locator('.ll-who')).toContainText('12–18 months');
            await page.locator('.ll-kite-invite').tap();
            await hear(page,page.locator('.kite-turn'),true);
            await expect(page.locator('.kite-pictures button')).toHaveCount(3);
            const pictureBottom=await button(page,'cat').evaluate(el=>el.getBoundingClientRect().bottom);
            const navTop=await page.locator('.ll-nav').evaluate(el=>el.getBoundingClientRect().top);
            expect(pictureBottom).toBeLessThan(navTop);
            await audit(page);
            await button(page,'ball').tap();
            await expect(page.getByRole('alert')).toContainText('Try again');
            expect((await getProfile(page,lang)).growing.hello).toEqual({done:0,help:[0]});
            await button(page,'Read instead').tap();
            await page.locator('.kite-speaker [data-pronounce]').last().tap();
            await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
            await page.keyboard.press('Escape');
            await button(page,'cat').tap();
            await expect(page.locator('.kite-example')).toContainText(story.turns[0].text);
            await expect(page.locator('.kite-walker .character')).toHaveAttribute('data-growth','0.042');
            await button(page,'Next turn').tap();
            await button(page,'Word sounds').tap();
            await page.locator('.ll-choice [data-pronounce]').first().tap();
            await expect(page.getByRole('dialog')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('.kite-success')).toHaveCount(0);
            await button(page,'Inspecting words').tap();
            await playTurn(page,story.turns[1]);
            await button(page,'Next turn').tap();
            await page.reload();
            await expect(page.locator('.kite-turn h2')).toHaveText(story.turns[2].prompt);
            await playTurn(page,story.turns[2]);
            await button(page,'Next turn').tap();
            await page.locator('#response').fill('Private custom response');
            await button(page,'Check').tap();
            await expect(page.getByRole('alert')).toContainText('Other phrasings');
            await button(page,'Show tiles').tap();
            await playTurn(page,story.turns[3]);
            await hear(page,page.locator('.kite-example').last());
            await expect(page.locator('.kite-after')).toContainText('18–24 months');
            await audit(page);
            const saved=await getProfile(page,lang);
            expect(saved.growing.hello).toEqual({done:4,help:[0,3]});
            expect(saved.highest).toBe(1);
            expect(Object.keys(saved.records)).toHaveLength(5);
            expect(JSON.stringify(saved)).not.toContain('Private custom response');
            await page.locator('.kite-after a').tap();
            await expect(page.locator('h1')).toHaveText('Two words together');
            const second=lang==='fr'?'es':'fr';
            await page.getByLabel('Learning language').selectOption(second);
            await expect(page.locator('.kite-locked')).toBeVisible();
            expect(await getProfile(page,second)).toBeNull();
            await page.getByLabel('Learning language').selectOption(lang);
            await page.getByRole('link',{name:'Growth journal'}).click();
            const review=page.locator('.kite-chapter[open] .kite-review');
            await review.locator('summary').tap();
            await expect(review).toContainText(story.turns[3].answer);
            await expect(review).toContainText('2 of these turns');
            await audit(page);
            await page.getByRole('link',{name:'Replay First words'}).tap();
            await playTurn(page,story.turns[0]);
            expect(await getProfile(page,lang)).toEqual(saved);
            expect(errors).toEqual([]);
        });
    }
});

test('practice-only starting check leaves childhood intact',async({page})=>{
    await page.goto('/check-in');
    await page.getByRole('button',{name:/B1/}).click();
    for(const card of placementCards('fr',2)) {
        if(card.options) await page.locator('.ll-choice').filter({hasText:card.answer}).click();
        else {
            await page.locator('#response').fill(card.answer);
            await button(page,'Check').click();
        }
    }
    await button(page,'Keep my age and practise B1').click();
    await expect(page).toHaveURL(/\/practice$/);
    const saved=await getProfile(page,'fr');
    expect(saved).toMatchObject({highest:0,position:0,level:'B1',placement:{level:'B1'}});
    await page.locator('.ll-nav a[href="/"]').click();
    await expect(page.locator('.ll-who h2')).toHaveText('Baby');
    await page.locator('.ll-next-up').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('h1')).toHaveText('Growth journal');
    await page.locator('.kite-about summary').press('Enter');
    await expect(page.locator('.kite-about')).toContainText('one fictional character');
    await page.getByRole('link',{name:'Play first words'}).click();
    const playroom=page.getByRole('region',{name:'First words game'});
    await expect(playroom).toBeVisible();
    for(const [i,item] of courses.fr.first.slice(0,5).entries()) {
        await button(playroom,item.meaning).click();
        await button(playroom,i===4?'Go outside':'Next').click();
    }
    await expect(page.locator('.ll-other-role')).toContainText('Take another role');
    expect(await getProfile(page,'fr')).toMatchObject({highest:1,level:'B1'});
    await page.locator('.ll-nav a[href="/practice"]').click();
    await expect(button(page,'B1')).toHaveAttribute('aria-pressed','true');
});

test('a late scene requires both the preceding scenes and town situations',async({page})=>{
    let profile=place(initialProfile(),'A1',[]);
    for (const unit of ['picnic','bread']) {
        for (const kind of ['read','listen','build','talk']) {
            profile=record(profile,{unit,kind,level:'A1',id:unit+kind,skill:'interaction'},{correct:true});
        }
    }
    for (const scene of stageScenes[1].slice(0,-1)) {
        for(let i=0;i<4;i++) profile=recordScene(profile,scene.id,i,true);
    }
    expect(profile.highest).toBe(1);
    await seed(page,'es',{...profile,position:1});
    await page.goto('/grow/list');
    await expect(page.locator('.kite-locked')).toContainText('At the fruit stand');
    await page.getByRole('link',{name:'Play · Tell it again'}).click();
    const turns=growthScene('es','yesterday').turns;
    for (let i=0;i<3;i++) {
        await playTurn(page,turns[i]);
        await button(page,'Next turn').click();
        await expect(page.locator('.kite-turn h2')).toBeFocused();
    }
    await page.locator('#response').fill('Me rei y luego me levante');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('alert')).toContainText('accent marks');
    expect(sceneCount(await getProfile(page,'es'),'yesterday')).toBe(3);
    await playTurn(page,turns[3],true);
    await expect(page.locator('.kite-after')).toContainText('New stage · Child');
    await page.getByRole('link',{name:'Explore the market'}).click();
    await expect(page.locator('h1')).toHaveText('The market');
    await expect(page.locator('.ll-who')).toContainText('6–8 years');
    await expect(page.locator('.ll-kite-invite')).toContainText('At the fruit stand');
});

test('unavailable audio and microphone still allow a complete scene',async({page})=>{
    await seed(page,'fr',place(initialProfile(),'B1',[]));
    await page.addInitScript(()=>{
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        Object.defineProperty(navigator,'mediaDevices',{value:undefined});
    });
    await page.route('**/speech/*.bin',route=>route.abort());
    await page.goto('/grow/plans');
    const {turns}=growthScene('fr','plans');
    await playTurn(page,turns[0]);
    await button(page,'Next turn').click();
    await playTurn(page,turns[1]);
    await page.getByText('Say it aloud').click();
    await button(page,'Record a reply').click();
    await expect(page.locator('.wk-voice [role="status"]')).toContainText(/browser|microphone|recording/i);
    await button(page,'Next turn').click();
    await playTurn(page,turns[2]);
    await button(page,'Next turn').click();
    await playTurn(page,turns[3],true);
    await expect(page.locator('.kite-after')).toContainText('14–16 years');
    expect((await getProfile(page,'fr')).growing.plans.help).toEqual([0]);
});
