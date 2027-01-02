import { test, expect } from '@playwright/test';
import { towns } from '../src/learning/data/town';
import { initialProfile } from '../src/learning/model';
import { button, getProfile } from './helpers';

const fits=async page=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
const sceneLine=page=>page.locator('.town-line');
const choices=page=>page.locator('.town-choice');
const classicXP=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp);

async function finish(page, scene, reverse=false) {
    let current=scene.nodes.start;
    let count=0;
    while (!current.done) {
        await expect(sceneLine(page)).toHaveText(current.line);
        await expect(choices(page)).toHaveText(current.choices.map(item=>item.text));
        await fits(page);
        const index=reverse ? current.choices.length-1 : 0;
        const choice=current.choices[index];
        await choices(page).nth(index).click();
        await expect(page.locator('.town-previous')).toContainText(choice.text);
        if(choice.note) await expect(page.locator('.town-note')).toHaveText(choice.note);
        current=scene.nodes[choice.next];
        count++;
    }
    await expect(sceneLine(page)).toHaveText(current.line);
    await expect(page.locator('.town-ending h2')).toContainText(current.success?'complete':'left before ordering');
    await page.getByText('Review the conversation').click();
    await expect(page.locator('.town-recap li')).toHaveCount(2*count+1);
    await fits(page);
}

for(const [lang,scenes] of Object.entries(towns)) {
    test.describe('Residents · '+lang,()=>{
        test.beforeEach(async({page})=>{
            await page.emulateMedia({reducedMotion:'reduce'});
            await page.addInitScript(l=>localStorage.setItem('lingolift.language',l),lang);
            if(lang==='es') await page.setViewportSize({width:360,height:780});
        });
        for(const scene of scenes) {
            test(scene.level+' · '+scene.title,async({page})=>{
                const errors=[];
                page.on('pageerror',error=>errors.push(error.message));
                await page.goto('/meet/'+scene.id);
                await expect(page.getByRole('heading',{name:scene.title,exact:true})).toBeVisible();
                await expect(page.locator('.town-byline')).toContainText(scene.name);
                await button(page,'Meaning').click();
                await expect(page.locator('.town-gloss')).toHaveText(scene.nodes.start.meaning);
                if(scene.place>=3) await button(page,'Choose a reply').click();
                await finish(page,scene,lang==='es');
                await button(page,'Try again').click();
                await expect(sceneLine(page)).toHaveText(scene.nodes.start.line);
                await expect(page.locator('.town-recap')).toHaveCount(0);
                expect(await getProfile(page,lang)).toBeNull();
                expect(errors).toEqual([]);
            });
        }
    });
}

test('a resident offers another chance and recognises a complete alternate wording',async({page})=>{
    await page.setViewportSize({width:320,height:690});
    await page.goto('/meet/bakery');
    await button(page,'Try your own words').click();
    const input=page.getByLabel('Reply in French');
    await input.fill('Deux baguettes, s’il vous plaît.');
    await button(page,'Send').click();
    await expect(page.getByText(/couldn’t match/)).toBeVisible();
    await expect(input).toHaveValue('Deux baguettes, s’il vous plaît.');
    await expect(choices(page)).toHaveCount(2);
    await fits(page);
    await input.fill("Une baguette s'il vous plaît.");
    await input.press('Enter');
    await expect(sceneLine(page)).toContainText('Autre chose');
    await expect(input).toHaveValue('');
    await input.fill('Non merci.');
    await input.press('Enter');
    await expect(sceneLine(page)).toContainText('Un euro vingt');
    await button(page,'Show replies').click();
    await choices(page).first().click();
    await expect(page.getByRole('heading',{name:'Conversation complete'})).toBeVisible();
    await page.getByLabel('Learning language').selectOption('es');
    await expect(sceneLine(page)).toContainText('¿Qué le doy?');
    await expect(page.locator('.town-previous')).toHaveCount(0);
    await choices(page).nth(1).click();
    await expect(page.getByText(/Ask for a kind of bread/)).toBeVisible();
    await choices(page).first().click();
    await expect(sceneLine(page)).toContainText('¿Algo más?');
});

test('walk to the baker, inspect the answer on the keyboard and reach another resident from Practice',async({page})=>{
    await page.addInitScript(p=>localStorage.setItem('lingolift.v1.fr',JSON.stringify(p)),{
        ...initialProfile(),highest:1,position:1
    });
    await page.goto('/');
    await page.getByRole('link',{name:'Talk to Luc'}).click();
    await expect(page).toHaveURL(/meet\/bakery$/);
    await button(page,'Word sounds').click();
    await choices(page).first().focus();
    await page.keyboard.press('Enter');
    const inspector=page.getByRole('dialog');
    await expect(inspector.locator('.sound-heading strong')).toHaveText('Je');
    await page.keyboard.press('ArrowRight');
    await expect(inspector.locator('.sound-heading strong')).toHaveText('voudrais');
    await page.keyboard.press('Escape');
    await expect(choices(page).first()).toBeFocused();
    await button(page,'Inspecting words').click();
    await choices(page).first().click();
    await expect(sceneLine(page)).toContainText('Autre chose');
    await page.getByLabel('Choose a conversation').selectOption('last_bus');
    await expect(page.getByRole('heading',{name:'A ride after the show'})).toBeVisible();
    await page.getByRole('link',{name:'Practice',exact:true}).click();
    await page.locator('.town-list').getByRole('link',{name:/Nora/}).click();
    await expect(page).toHaveURL(/meet\/cafe_basic$/);
    await finish(page,towns.fr[1],true);
    expect((await getProfile(page,'fr')).highest).toBe(1);
});

function mockSpeech({speech=true,audio=true}) {
    window.calls=[];
    window.plays=[];
    const play=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=async function(){
        await play.call(this);
        window.plays.push({rate:this.playbackRate, duration:this.duration});
    };
    class Recognition {
        start(){window.calls.push(this);}
        abort(){this.ended=true;}
    }
    for(const name of ['SpeechRecognition','webkitSpeechRecognition']) Object.defineProperty(window,name,{value:speech?Recognition:undefined});
    Object.defineProperty(window,'speechSynthesis',{value:undefined});
    if(!audio) Object.defineProperty(window,'Audio',{value:undefined});
}

test('the caller listens only on request, edits a transcript and ends active dictation',async({page})=>{
    await page.setViewportSize({width:360,height:750});
    await page.addInitScript(mockSpeech,{});
    await page.goto('/game/voice-call');
    await expect(sceneLine(page)).toContainText('Bonsoir');
    await button(page,'Listen slowly').click();
    await expect.poll(()=>page.evaluate(()=>window.plays.length)).toBe(1);
    expect(await page.evaluate(()=>window.plays[0].rate)).toBeLessThan(.8);
    expect(await page.evaluate(()=>window.calls.length)).toBe(0);
    await page.getByLabel('Play new lines automatically').check();
    await button(page,'Dictate').click();
    expect(await page.evaluate(()=>window.calls[0].lang)).toBe('fr-FR');
    await page.evaluate(()=>window.calls[0].onresult({results:[[{transcript:'Quatre personnes.'}]]}));
    const input=page.getByLabel('Reply in French');
    await expect(input).toHaveValue('Quatre personnes.');
    await expect(sceneLine(page)).toContainText('Bonsoir');
    await input.fill('Deux personnes.');
    await button(page,'Send').click();
    await expect(sceneLine(page)).toContainText('Suivez-moi');
    await expect.poll(()=>page.evaluate(()=>window.plays.length)).toBe(2);
    await button(page,'Dictate').click();
    await page.evaluate(()=>window.calls[1].onerror({error:'not-allowed'}));
    await expect(page.getByText(/Dictation is unavailable/)).toBeVisible();
    await button(page,'Dictate').click();
    await page.getByRole('link',{name:'Back to collection'}).click();
    await expect(page).toHaveURL(/french$/);
    await expect.poll(()=>page.evaluate(()=>window.calls[2].ended)).toBe(true);
});

test('all original call scenarios are available without speech or a speaker and reward once',async({page})=>{
    await page.addInitScript(mockSpeech,{speech:false,audio:false});
    await page.route('**/speech/*',route=>route.abort());
    await page.goto('/game/voice-call');
    await expect(page.locator('.town-select option')).toHaveCount(8);
    await expect(button(page,'Dictate')).toHaveCount(0);
    await page.getByLabel('Choose a conversation').selectOption('bakery');
    await button(page,'Listen').click();
    await expect(page.getByText(/Audio unavailable/)).toBeVisible();
    await button(page,'Choose a reply').click();
    const initial=await classicXP(page);
    await finish(page,towns.fr[0]);
    await expect.poll(()=>classicXP(page)).toBe(initial+45);
    await button(page,'Try again').click();
    await finish(page,towns.fr[0],true);
    expect(await classicXP(page)).toBe(initial+45);
});

test('changing language terminates dictation and Spanish uses the correct locale', async({page})=>{
    await page.addInitScript(mockSpeech,{});
    await page.goto('/meet/train_station');
    await button(page,'Dictate').click();
    await page.getByLabel('Learning language').selectOption('es');
    await expect.poll(()=>page.evaluate(()=>window.calls[0].ended)).toBe(true);
    await button(page,'Dictate').click();
    expect(await page.evaluate(()=>window.calls[1].lang)).toBe('es-MX');
    await page.evaluate(()=>window.calls[0].onresult({results:[[{transcript:'Trop tard'}]]}));
    await button(page,'Stop').click();
    await expect(page.getByLabel('Reply in Spanish')).toHaveValue('');
    await button(page,'Choose a reply').click();
    await button(page,'Listen to reply 1').click();
    await expect.poll(()=>page.evaluate(()=>window.plays.length)).toBe(1);
    await expect(sceneLine(page)).toHaveText(towns.es[6].nodes.start.line);
});

test('weekend plans keep the old Spanish reply and model first-syllable stress',async({page})=>{
    await page.setViewportSize({width:320,height:710});
    await page.addInitScript(()=>localStorage.setItem('lingolift.language','es'));
    await page.goto('/meet/making_plans');
    const reply=page.getByLabel('Reply in Spanish');
    await reply.fill('Todavía no sé. ¿Tienes algún plan?');
    await reply.press('Enter');
    await sceneLine(page).locator('[data-pronounce="pícnic"]').click();
    const inspector=page.getByRole('dialog');
    await expect(inspector.locator('.sound-heading .ipa')).toHaveText('/ˈpiknik/');
    await expect(inspector.locator('[data-stress=true] b')).toHaveText('í');
    await expect(inspector).toContainText('first i');
    await page.keyboard.press('Escape');
    await reply.fill('¡Un picnic! ¿Dónde nos vemos?');
    await reply.press('Enter');
    await expect(sceneLine(page)).toContainText('junto al lago');
    await expect(page.locator('.town-previous')).toContainText('¡Un pícnic!');
    await fits(page);
});
