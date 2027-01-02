import { test, expect } from '@playwright/test';
import { hearNumber } from '../e2e/number-sounds';
import { tryNunca } from '../e2e/letter-position';
import { predict } from '../e2e/prediction';
import { previewGrowth } from '../e2e/preview-growth';
import { changeLine } from '../e2e/syntax.js';
import { lantern } from '../e2e/lantern.js';
import { exchange } from '../e2e/exchange';
import { returnKite } from '../e2e/return-kite';
import { findToy } from '../e2e/garden';
import { shareBook } from '../e2e/family';
import { playReader } from '../e2e/passage';
import { checkAnswerSpace, enlargeText, findBird } from '../e2e/reading';
import { firstSticker, heading, hiddenSticker, noLocation, privatePlace, reply, secondSticker } from '../e2e/stickers';
import { direction, places } from '../src/learning/stickers/lines';
import { seedMix } from '../e2e/mix';
import { orderAt } from '../src/learning/data/orders';
import { helpGuest } from '../e2e/travel';
import { firstStop } from '../e2e/walk-through';
import { finishGreeting } from '../e2e/first-requests';

function press(locator) {
    return test.info().project.use.hasTouch ? locator.tap() : locator.click();
}
const button=(page,name)=>page.getByRole('button',{name,exact:true});
async function fits(page) {
    await page.evaluate(()=>document.fonts.ready);
    const {width,viewport,overhang} = await page.evaluate(()=>{
        const viewport=window.innerWidth;
        const width=document.documentElement.scrollWidth;
        const overhang=width>viewport+1 ? [...document.querySelectorAll('body *')].flatMap(node=>{
            const rect=node.getBoundingClientRect();
            if (rect.right<=viewport+1 || node.closest('svg') || node.closest('.ll-blocks')) return [];
            return [[node.tagName,node.className,Math.round(rect.left),Math.round(rect.right)]];
        }).slice(0,15) : [];
        return {width,viewport,overhang};
    });
    expect(width,JSON.stringify({width,viewport,overhang})).toBeLessThanOrEqual(viewport+1);
}

test.beforeEach(async({page})=>{
    // Exercise the supplied model audio independently of a speech engine.
    await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined}));
});
test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

test('grow, meet a neighbour, switch languages and keep the worlds separate',async({page})=>{
    await page.goto('/');
    await expect(page.getByRole('heading',{name:'The playroom'})).toBeVisible();
    await fits(page);
    for (const [i,name] of ['ball','milk','water','book','cat'].entries()){
        await press(button(page,name));
        await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow',String((i+1)%5));
        await press(button(page,i===4?'Go outside':'Next'));
    }
    await expect(page.getByRole('heading',{name:'Toddler',exact:true})).toBeVisible();
    await press(page.locator('.ll-map-link'));
    await expect(page.locator('.map-pin[aria-current=location]')).toHaveText('Boulangerie');
    await press(page.locator('.map-pin').first());
    await fits(page);
    await press(button(page,'Walk here'));
    await expect(page.locator('.ll-crawler')).toHaveAttribute('data-stage','1');
    await press(button(page,'Go outside'));
    await press(page.getByRole('link',{name:'Talk to Luc'}));
    await expect(page.locator('.town-byline')).toContainText('Luc');
    await fits(page);
    await press(page.locator('.town-choice').first());
    await expect(page.locator('.town-line')).toContainText('Autre chose');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.town-byline')).toContainText('Mateo');
    await press(button(page,'Try your own words'));
    await page.getByLabel('Reply in Spanish').fill('Un bolillo, por favor.');
    await press(button(page,'Send'));
    await expect(page.locator('.town-line')).toContainText('¿Algo más?');
    await page.goto('/');
    await expect(page.getByRole('heading',{name:'Baby',exact:true})).toBeVisible();
    await page.getByLabel('Learning language').selectOption('fr');
    // Keep the immediate reload. Check the stored selection separately so
    // a slow world render can be distinguished from an unsaved change.
    await page.reload();
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('fr');
    await expect(page.getByLabel('Learning language')).toHaveValue('fr');
    await expect(page.getByRole('heading',{name:'Toddler',exact:true})).toBeVisible();
});

test('read a clue, inspect a word inside an answer and choose it deliberately',async({page})=>{
    await page.goto('/story/A1');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.ll-passage')).toContainText('En la panadería');
    await press(page.locator('.ll-choice').filter({hasText:'In the park'}));
    await press(button(page,'Next'));
    await expect(page.locator('.story-fork')).toHaveCount(2);
    await fits(page);
    await press(page.locator('.story-fork button').filter({hasText:'Cruzar el puente'}));
    await expect(page.locator('.ll-passage')).toContainText('¿Te puedo ayudar?');
    await page.goto('/practice/talk');
    const answer=page.locator('.ll-choice').filter({hasText:'Dos bolillos, por favor.'});
    await press(page.locator('.ll-lens'));
    await press(answer.locator('[data-pronounce=bolillos]'));
    const panel=page.getByRole('dialog');
    await expect(panel).toContainText('/ʝ/');
    await expect(panel.locator('.pair[data-stress=true]')).toContainText('i');
    await expect(page.locator('.ll-feedback')).toHaveCount(0);
    await press(panel.getByRole('button',{name:'Next word'}));
    await expect(panel.locator('.sound-heading strong')).toHaveText('por');
    await press(button(panel,'Close pronunciation'));
    await press(page.locator('.ll-lens'));
    await press(answer);
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','correct');
    await fits(page);
});

test('hear a listening prompt in each language and access the guiding text',async({page})=>{
    await page.goto('/practice/listen');
    for(const lang of ['fr','es']){
        if(lang==='es') await page.getByLabel('Learning language').selectOption(lang);
        await expect(page.locator('.ll-round')).toContainText(lang==='fr'?'French':'Spanish');
        await press(button(page,'Listen'));
        await expect(page.locator('.ll-choice')).toHaveCount(3,{timeout:12000});
        await press(button(page,'Read transcript · guided'));
        await expect(page.locator('.ll-passage [data-pronounce]').first()).toHaveAttribute('lang',lang);
        await press(page.locator('.ll-choice').first());
        await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','guided');
        await fits(page);
    }
});

test('French text chat, keyboard entry and review',async({page})=>{
    await page.goto('/game/free-chat');
    await press(page.getByText('Ordering at a Café',{exact:true}));
    const input=page.getByLabel('Write a reply in French');
    await input.fill('Je voudrais un café.');
    await press(button(page,'Send message'));
    await expect(page.getByRole('log')).toContainText('Autre chose');
    await press(button(page,'Review conversation'));
    await expect(page.getByRole('heading',{name:'Topics spotted'})).toBeVisible();
    await fits(page);
});

test('play a French challenge and revisit the regional, memory and dictation controls',async({page})=>{
    await page.goto('/survival-challenge');
    await press(button(page,'Untimed'));
    await press(page.getByText('The metro strike',{exact:true}));
    for (const line of ['Excusez-moi','Y a-t-il','Merci beaucoup']) {
        await press(page.getByRole('group',{name:'Responses'}).getByRole('button').filter({hasText:line}));
    }
    await expect(page.getByRole('heading',{name:'Mission complete!'})).toBeVisible();
    await fits(page);
    await page.goto('/culture-map');
    await press(button(page,'Visit Paris'));
    await press(button(page,'Cuisine'));
    await press(button(page,'Mark reviewed Croque-monsieur'));
    await expect(button(page,'Reviewed Croque-monsieur')).toBeDisabled();
    await fits(page);
    await page.goto('/game/memory-match');
    await press(button(page,'Face-down card 1'));
    await expect(page.getByRole('button',{name:/Face-down card/})).toHaveCount(11);
    await fits(page);
    await page.goto('/game/dictation');
    await press(button(page,'Reveal sentence'));
    await expect(page.getByRole('heading',{name:'Guided practice'})).toBeVisible();
    await press(button(page,'Try again'));
    await expect(page.getByRole('textbox')).toBeEditable();
    await fits(page);
});

test('read a French passage, inspect a translation, answer a question and flip a review card',async({page})=>{
    await page.goto('/reading-room');
    await press(page.locator('main button').filter({hasText:'Le petit lapin blanc'}));
    const word=page.locator('[data-passage] [data-pronounce=lapin]');
    await press(word);
    const help=page.getByRole('dialog',{name:'Pronunciation of lapin'});
    await expect(help).toContainText('rabbit');
    await expect(help).toContainText('/lapɛ̃/');
    await press(button(help,'Next word'));
    await expect(page.getByRole('dialog')).toContainText('white');
    await press(button(page,'Close pronunciation'));
    await press(button(page,'Check understanding'));
    await press(button(page,'Noir'));
    await press(button(page,'Try again'));
    await press(button(page,'Blanc'));
    await press(button(page,'Next question'));
    await expect(page.locator('main h2')).toHaveText('Question 2 of 2');
    await fits(page);
    await page.goto('/game/flashcards');
    await press(page.locator('#flashcard-container h2 [data-pronounce]').first());
    await press(button(page,'Close pronunciation'));
    await press(button(page,'Reveal translation'));
    await fits(page);
    await press(button(page,'Good'));
    await expect(page.locator('header')).toContainText('2 / 10');
});

test('play an illustrated scene, seek, inspect a word and follow the clue',async({page})=>{
    await page.goto('/scenes/cafe_order');
    await page.getByLabel('Learning language').selectOption('es');
    const caption=page.getByRole('region',{name:'Current caption'});
    const track=page.locator('.scene-window audio');
    await expect(caption).toContainText('¡Buenos días!');
    await expect(button(page,'Play scene')).toBeEnabled({timeout:12000});
    await press(button(page,'Play scene'));
    await expect.poll(()=>track.evaluate(audio=>audio.currentTime)).toBeGreaterThan(0);
    await press(button(page,'Start over'));
    await expect.poll(()=>track.evaluate(audio=>audio.paused)).toBe(true);
    await press(button(page,'Next line'));
    await expect(caption).toContainText('Un café, por favor.');
    await press(caption.locator('[data-pronounce=café]'));
    await expect(page.getByRole('dialog',{name:'Pronunciation of café'})).toBeVisible();
    await press(button(page,'Close pronunciation'));
    await fits(page);
    await press(button(page,'Check understanding'));
    await press(page.locator('.ll-choice').filter({hasText:'Con leche'}));
    await expect(page.locator('main')).toContainText('With milk, please.');
    await fits(page);
    await press(button(page,'Next question'));
    await expect(page.locator('.ll-choice')).toHaveCount(3);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(caption).toContainText('Bonjour ! Je peux vous aider ?');
});

test('type a French verb form, hear the correction and inspect a completed table',async({page})=>{
    await page.goto('/game/conjugation-blitz');
    await press(button(page,'Untimed practice'));
    const input=page.getByRole('textbox',{name:'Verb form'});
    await input.fill('xxx');
    await press(button(page,'ê'));
    await expect(input).toHaveValue('xxxê');
    await input.press('Enter');
    const content=page.locator('main');
    await expect(content).toContainText('Check the form');
    await fits(page);
    await press(button(page,'Next verb'));
    await expect(input).toHaveValue('');
    await page.goto('/learn/pattern-drills');
    await press(button(page,'Conjugation Tables'));
    await press(button(page,'Start 10 exercises'));
    await expect(content.getByRole('textbox')).toHaveCount(2);
    await press(button(page,'Show table · guided'));
    const forms=page.locator('[data-pronoun]');
    await expect(forms).toHaveCount(6);
    await page.evaluate(()=>{
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function(){
            await play.call(this);
            if(this.src.startsWith('blob:')) window.spoken = true;
        };
    });
    await press(forms.last().getByRole('button',{name:/^Hear /}));
    await expect.poll(()=>page.evaluate(()=>!!window.spoken)).toBe(true);
    await press(forms.last().locator('[data-pronounce]').last());
    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
    await press(button(page,'Close pronunciation'));
    await fits(page);
});

test('switch between taps and typing, inspect the article correction and reveal a grammar hint',async({page})=>{
    await page.goto('/game/sentence-builder');
    const chosen=page.getByRole('group',{name:'Your sentence'});
    const pool=page.getByRole('group',{name:'Available words'});
    await press(pool.getByRole('button').first());
    await expect(chosen.getByRole('button')).toHaveCount(1);
    await press(button(page,'Type my answer'));
    const input=page.getByRole('textbox',{name:'Your French translation'});
    await input.fill('la café');
    await press(button(page,'Check answer'));
    const lesson=page.getByRole('complementary',{name:'Grammar help'});
    await expect(lesson).toContainText('le café');
    await press(lesson.locator('[data-pronounce="café"]').first());
    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
    await press(button(page,'Close pronunciation'));
    await fits(page);
    await press(button(page,'Use word tiles'));
    await expect(chosen.getByRole('button')).toHaveCount(1);
    await press(chosen.getByRole('button'));
    await expect(chosen.getByRole('button')).toHaveCount(0);
    await page.goto('/game/grammar');
    await press(button(page,'Show hint'));
    const card=page.locator('[data-question]');
    await expect(card.getByRole('status')).toContainText('Guided practice');
    await press(card.getByRole('group',{name:'Answer choices'}).getByRole('button').first());
    await expect(button(page,'Next question')).toBeVisible();
    await press(card.getByRole('button',{name:/Grammar Insight/i}));
    await expect(card.getByRole('button',{name:/Deep Dive/})).toBeVisible();
    await fits(page);
});

test('review a French word in context and control a timed round on a phone',async({page})=>{
    await page.goto('/game/srs-review');
    const card=page.locator('main [data-word]');
    await press(button(page,'Reveal translation'));
    await expect(card.getByRole('button',{name:/^Hear /})).toHaveCount(2);
    await fits(page);
    await press(page.getByRole('button',{name:/^Good/}));
    await press(page.getByRole('group',{name:'Missing word'}).getByRole('button').first());
    await expect(card.getByRole('button',{name:/^Hear /})).toBeVisible();
    await press(card.locator('[data-pronounce]').last());
    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
    await press(button(page,'Close pronunciation'));
    await fits(page);
    await page.goto('/game/falling-words');
    await expect(page.getByRole('timer')).toBeVisible();
    await fits(page);
    await press(button(page,'Pause'));
    await press(button(page,'Resume'));
    await press(button(page,'Pause'));
    await press(button(page,'Finish round'));
    await expect(page.getByRole('heading',{name:'Round complete'})).toBeVisible();
    await fits(page);
    await press(button(page,'Return to Menu'));
    await expect(page).toHaveURL(/\/french$/);
});

test('revise a festival reply and distinguish the first attempt from the correction',async({page})=>{
    await page.goto('/messages/pharmacy');
    await page.getByLabel('Learning language').selectOption('es');
    const field=page.getByRole('textbox');
    await field.fill('Si, me duelen los pies.');
    await press(button(page,'Check draft'));
    await expect(page.locator('#fm-feedback')).toContainText('Check the accents');
    await field.evaluate(input=>input.setSelectionRange(1,2));
    await press(button(page,'í'));
    await expect(field).toHaveValue('Sí, me duelen los pies.');
    await press(button(page,'Check draft'));
    const comparison=page.locator('.fm-comparison');
    await expect(comparison).toContainText('You matched an example');
    await expect(comparison).toContainText('First draft differed in spelling');
    await press(comparison.locator('.fm-model [data-pronounce=duelen]'));
    const dialog=page.getByRole('dialog');
    await expect(dialog).toContainText('ˈdwelen');
    await press(button(dialog,'Close pronunciation'));
    await fits(page);
    await page.goto('/progress');
    await press(button(page,'A2'));
    const reports=page.getByRole('region',{name:'Festival messages'});
    await expect(reports).toContainText('Spelling to check');
    await press(reports.getByRole('link',{name:/Write a reply/}));
    await expect(page.locator('.fm-banner')).toContainText('1 of 4');
    await fits(page);
});

test('open a topic from the French practice plan and inspect vocabulary activity',async({page})=>{
    await page.goto('/mastery');
    await expect(page.locator('main')).toContainText('You’ve tried 0 of');
    await fits(page);
    await press(page.getByRole('link',{name:'Your practice plan'}));
    await press(page.getByRole('link',{name:'Review suggested cards'}));
    await press(button(page,'Reveal translation'));
    await press(button(page,'Again'));
    await press(button(page,'Go back to previous page'));
    await expect(page.locator('main')).toContainText('1 recorded miss');
    await press(page.getByRole('link',{name:'See vocabulary history'}));
    await expect(page.locator('main')).toContainText('You’ve tried 1 of');
    await expect(page.locator('main')).toContainText('Self-rated cards');
    await fits(page);
});

test('inspect a linked French verb and revise a Spanish question without changing languages mid-answer',async({page})=>{
    await page.goto('/lessons?topic=subjunctive');
    await press(button(page,'Next section'));
    await press(button(page,'Next section'));
    const last=page.locator('.gl-model').last();
    await press(button(last,'qu’ils').last());
    const panel=page.getByRole('dialog',{name:'Pronunciation of qu’ils'});
    await expect(panel.locator('.sound-heading')).toContainText('/kilz/');
    await press(button(panel,'Close pronunciation'));
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.getByRole('heading',{name:'Whose action is it?'})).toBeVisible();
    await press(page.getByRole('link',{name:'Grammar lessons'}));
    await press(page.getByRole('link',{name:'Asking questions'}));
    await press(button(page,'Next section'));
    await press(button(page,'Next section'));
    await press(button(page,'Practise the forms'));
    await page.locator('#response').fill('Donde');
    await press(button(page,'Check'));
    await expect(page.locator('.gl-tip')).toContainText('Check the accents');
    await fits(page);
    await page.locator('#response').fill('Dónde');
    await press(button(page,'Check'));
    await expect(page.getByRole('heading',{name:'You revised it'})).toBeVisible();
    await expect(page.locator('.gl-model')).toHaveText('¿Dónde está la panadería?');
    await fits(page);
});

test('build a workplace draft and retry a meeting response in Spanish',async({page})=>{
    await page.goto('/practice');
    await page.getByLabel('Learning language').selectOption('es');
    await press(page.getByRole('link',{name:'At work'}));
    await press(page.getByRole('link',{name:'Technology'}));
    await press(page.getByRole('link',{name:'Email builder'}));
    await fits(page);
    for(const text of ['Hola, equipo','En los teléfonos','¿Pueden probar','Gracias por su ayuda']) {
        await press(page.locator('.wk-options .ll-choice').filter({hasText:text}));
        await press(button(page,'Add to draft'));
    }
    await expect(page.locator('.wk-complete')).toContainText('4 of 4');
    await fits(page);
    await press(page.getByRole('link',{name:'Start the meeting'}));
    await press(button(page,'Show replies'));
    await press(page.locator('.wk-options .ll-choice').filter({hasText:'martes'}));
    await expect(page.locator('.wk-feedback')).toHaveAttribute('data-fits','false');
    await press(button(page,'Try again'));
    await press(page.locator('.wk-options .ll-choice').filter({hasText:'el lunes en un teléfono'}));
    await press(button(page,'Next turn'));
    await expect(page.locator('.wk-prompt')).toContainText('la fecha sigue mal');
    await fits(page);
});

test('use a French texting hint and keep the result separate from unassisted choices',async({page})=>{
    await page.goto('/real-world/slang?group=texting');
    await page.getByRole('searchbox').fill('Tkt');
    await press(button(page,'Play 1 message'));
    await press(button(page,'Expand Tkt for a hint'));
    await expect(page.locator('.fu-message')).toContainText('T’inquiète pas, je gère.');
    await press(button(page,'Show choices'));
    await fits(page);
    await press(button(page,'Ne t’inquiète pas, je m’en occupe.'));
    await press(button(page,'See results'));
    await expect(page.locator('.fu-round')).toContainText('With a hint or model');
    await fits(page);
});

test('revise a French sentence after a prompt without saving a draft',async({page})=>{
    await page.goto('/french?studio=writing');
    const studio=page.locator('.studio-scroll');
    await press(studio.locator('.st-pick').filter({hasText:'Introduce Yourself'}));
    const reply=studio.getByRole('textbox',{name:'Your French reply'});
    await reply.fill('Je suis 22 ans.');
    await press(button(page,'Check draft'));
    await expect(studio).toContainText('Which verb do you use to give your age?');
    await press(studio.locator('summary').filter({hasText:'Show a suggestion'}));
    await expect(studio.locator('.st-change')).toContainText('J’ai 22 ans');
    await press(button(page,'Revise this phrase'));
    await expect(reply).toBeFocused();
    expect(await reply.evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd))).toBe('Je suis 22 ans');
    await reply.fill('J’ai 22 ans.');
    await press(button(page,'Check draft'));
    await expect(studio).toContainText('No patterns matched');
    expect(await studio.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
});

test('ask a follow-up question and deliver a Spanish picnic order',async({page})=>{
    await page.goto('/relay/picnic');
    await page.getByLabel('Learning language').selectOption('es');
    await press(button(page,'Play solo'));
    await press(button(page,'Show text'));
    const first=await page.locator('.relay-transcript').textContent();
    const ask=/sándwich/i.test(first)?'¿Y para tomar?':'¿Cuántos sándwiches quiere?';
    await press(button(page.locator('.relay-question').filter({hasText:ask}),'Ask'));
    await press(button(page,'Show text'));
    const message=(await page.locator('.relay-transcript').allTextContents()).join(' ');
    await press(button(page,'Pack a tray'));
    await fits(page);
    const count=/dos sándwiches/i.test(message)?'Dos sándwiches':'Un sándwich';
    const drink=/agua/i.test(message)?'Agua':'Jugo de manzana';
    await press(page.locator('.relay-action').filter({hasText:count}).filter({hasText:drink}));
    await expect(page.locator('.relay-success')).toContainText('Both details match');
    await press(button(page,'New request'));
    await expect(page.locator('.relay-transcript')).toHaveCount(0);
});

test('pass a French word, review the example and continue at your own pace',async({page})=>{
    await page.goto('/placement');
    const group=page.getByRole('group',{name:'Which meaning fits?'});
    await expect(group.getByRole('button')).toHaveCount(4);
    await fits(page);
    await press(button(page,'I’m not sure'));
    const feedback=page.locator('.rc-feedback');
    await expect(feedback).toHaveText(/Here’s the meaning/);
    await expect(feedback.getByRole('button',{name:/^Hear /})).toBeVisible();
    await press(feedback.locator('[data-pronounce]').first());
    await expect(page.getByRole('dialog',{name:/Pronunciation of/i})).toBeVisible();
    await press(button(page,'Close pronunciation'));
    await press(button(page,'Next word'));
    await expect(page.locator('.rc-progress')).toContainText('2 of 9');
    await expect(group.getByRole('button').first()).toBeEnabled();
    await fits(page);
});

test('use a spelling cue in Focus and try the untimed vocabulary round',async({page})=>{
    await page.goto('/focus/listeningLab');
    const choices=page.getByRole('group',{name:'Answer choices'});
    await expect(button(page,'Listen to the word')).toBeVisible();
    await expect(choices).toHaveCount(0);
    await press(button(page,'Show word · guided'));
    await expect(page.locator('main')).toContainText('Guided practice');
    await press(choices.getByRole('button').first());
    await press(button(page,'Continue'));
    await expect(page.locator('main')).toContainText('Question 2 of');
    await fits(page);
    await press(page.getByRole('link',{name:'Focus Training',exact:true}));
    await press(page.getByRole('link',{name:/Vocab Sprint/}));
    await press(button(page,'12 prompts without a timer'));
    await expect(page.locator('[data-speed]')).toContainText('Word 1 of 12');
    await press(choices.getByRole('button').first());
    await press(button(page,'Finish early'));
    await press(button(page,'Finish round'));
    await expect(page.locator('main')).toContainText('Untimed practice');
    await fits(page);
});

test('compare two voices, inspect a word and repeat it slowly',async({page})=>{
    await page.addInitScript(()=>{
        window.clipRates=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function() {
            await play.call(this);
            if(!this.src.startsWith('blob:')) return;
            window.clipRates.push(this.playbackRate);
            if(this.playbackRate<.8) {
                this.addEventListener('ended',()=>{window.slowFinished=true;},{once:true});
            }
        };
    });
    await page.goto('/sounds/practice?focus=s_z&voices=mixed');
    await expect(page.locator('.contrast-speakers')).toContainText('Voice B');
    await press(button(page,'Hear the word'));
    const option=page.locator('.contrast-option').first();
    await expect(option).toBeEnabled();
    await press(option);
    await expect(button(page,'Voice B')).toHaveAttribute('aria-pressed','true');
    await press(button(page,'Voice A'));
    await expect(button(page,'Voice A')).toHaveAttribute('aria-pressed','true');
    await press(button(page,'Slowly'));
    await expect.poll(()=>page.evaluate(()=>window.slowFinished)).toBe(true);
    const rates=await page.evaluate(()=>window.clipRates);
    expect(rates.slice(0,2)).toEqual([1,1]);
    expect(rates[2]).toBeCloseTo(.62/.92,2);
    await press(page.locator('.contrast-answer [data-pronounce]'));
    const panel=page.getByRole('dialog');
    await press(button(panel,'Second voice'));
    await expect.poll(()=>page.evaluate(()=>window.clipRates[3])).toBe(1);
    await expect(panel.locator('.sound-heading strong')).toBeVisible();
    await fits(page);
});

test('use the touch keyboard to revise a spelling and inspect a linking consonant',async({page})=>{
    await page.setViewportSize({width:320,height:735});
    await page.goto('/spelling/meeting');
    await page.getByRole('textbox').fill('Ou');
    await checkAnswerSpace(page);
    await press(button(page,'Check'));
    await expect(page.locator('.sp-clue')).toBeVisible();
    await page.getByRole('textbox').fill('o');
    await press(button(page,'ù'));
    await expect(page.getByRole('textbox')).toHaveValue('où');
    await press(button(page,'Check'));
    await expect(page.locator('.sp-prompt')).toHaveText('That revision fits');
    await press(button(page,'Next message'));
    await press(button(page,'Show model'));
    await press(page.locator('.sp-line [data-pronounce=est]'));
    const dialog=page.getByRole('dialog');
    await expect(dialog.locator('.sound-heading')).toContainText('ɛt');
    await press(button(dialog,'Listen'));
    await fits(page);
});

test('use a physical key or touch to inspect a word anywhere in a longer passage',async({page})=>{
    await page.goto('/practice/read');
    const group=page.locator('.ll-passage').getByRole('toolbar');
    const words=group.locator('button[data-pronounce]');
    await expect(group.locator('button[tabindex="0"]')).toHaveCount(1);
    await words.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(words.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await expect(words.last()).toBeFocused();
    await page.keyboard.press('Enter');
    const dialog=page.getByRole('dialog');
    await expect(dialog.locator('.sound-heading strong')).toHaveText(await words.last().textContent());
    await page.keyboard.press('Escape');
    await expect(words.last()).toBeFocused();
    await press(words.first());
    await expect(dialog.locator('.sound-heading strong')).toHaveText(await words.first().textContent());
    await press(button(dialog,'Close pronunciation'));
    await expect(dialog).toHaveCount(0);
    await fits(page);
});

test('compare both n positions in nunca without making a guess',async({page})=>{
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    await tryNunca(page.locator('.ll-lookup'),{press,answer:'Compare without choosing',check:()=>fits(page)});
});

test('switch language in the portable game and follow its offline directions',async({page,context,request})=>{
    // Keep each file in its own tab, as in the activity instructions. A second
    // document.write on a page with a different policy can block inline code.
    const payloads=[];
    for(const name of ['LingoLift-three-games.html','LingoLift-one-turn.html']){
        const response=await request.get('/downloads/'+name);
        expect(response.status()).toBe(200);
        expect(response.headers()['content-disposition']).toBe('attachment; filename="'+name+'"');
        payloads.push(await response.text());
    }
    await context.setOffline(true);
    const issues=[];
    const open=async(tab,source)=>{
        tab.on('pageerror',error=>issues.push(error.message));
        tab.on('console',message=>{
            if(message.type()==='error')issues.push(message.text().slice(0,160));
        });
        tab.on('request',r=>{
            if(!/^(data|blob):/.test(r.url()))issues.push(r.url().slice(0,128));
        });
        await tab.setContent(source);
        expect(issues).toEqual([]);
    };
    await open(page,payloads[0]);
    const language=page.getByLabel('Learning language');
    await language.selectOption('es');
    await press(button(page,'Which n is it?'));
    const panel=page.locator('.ll-lookup');
    await tryNunca(panel,{press,check:()=>fits(page)});
    await language.selectOption('fr');
    await hearNumber(panel,'six',{press,check:()=>fits(page)});
    await press(button(page,'All games'));
    await expect(language).toHaveValue('fr');

    const sheet=await context.newPage();
    await open(sheet,payloads[1]);
    const offline=sheet.getByLabel('Offline file',{exact:true});
    await expect(offline).toBeVisible();
    await press(offline);
    await expect(offline).toBeChecked();
    await press(sheet.getByRole('button',{name:/One letter in context/}));
    await expect(sheet.locator('main')).toContainText('Show dix');
    await expect(sheet.locator('a')).toHaveCount(0);
    await fits(sheet);

    await page.bringToFront();
    await expect(language).toHaveValue('fr');
    await expect(button(page,'Three ways to read x')).toBeVisible();
    await sheet.bringToFront();
    await expect(sheet.locator('main')).toContainText('Show dix');
    expect(issues).toEqual([]);
});

test('tap a Spanish syllable and compare its glide with the full vowel',async({page})=>{
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    const trip=page.getByRole('region',{name:'A day by the river'});
    await press(button(trip,'Town'));
    for (const [word,ipa,split] of [['barrio','/ˈbarjo/','ba·rrio'],['río','/ˈrio/','rí·o']]) {
        await press(trip.getByRole('group',{name:word,exact:true}).locator('.ll-river-syllables'));
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.sound-heading .ipa')).toHaveText(ipa);
        await expect(dialog.locator('.sound-vowels strong')).toHaveText(split);
        await press(dialog.locator('.pair').last());
        await expect(dialog.locator('[data-vowel-partner=true] b')).toHaveText(word==='río'?'í':'i');
        await fits(page);
        await press(button(dialog,'Close pronunciation'));
    }
    await press(button(trip,'Check in English'));
    await expect(trip.locator('.ll-subtle').last()).toContainText('keep going straight');
    await fits(page);
});

test('from first words to a new move with a separate French childhood',async({page})=>{
    await page.goto('/');
    await page.getByLabel('Learning language').selectOption('es');
    const choose=name=>press(button(page,name));
    for (const [i,name] of ['ball','milk','water','apple','cat'].entries()){
        await choose(name);
        await expect(page.locator('.ll-crawler .character')).toHaveAttribute('data-pose',
            ['reach','crawl','crawl','stand','walk'][i]);
        await choose(i===4?'Go outside':'Next');
    }
    await press(page.locator('.ll-kite-invite'));
    await fits(page);
    await press(button(page.locator('.kite-speaker'),'Listen'));
    await choose('cat');
    await choose('Next turn');
    await press(page.locator('.kite-turn .ll-choice').filter({hasText:'¡Hola!'}));
    await choose('Next turn');
    await choose('mamá');
    await choose('Check');
    await choose('Next turn');
    await page.locator('#response').fill('Agua');
    await choose('Check');
    await expect(page.locator('.kite-after')).toContainText('18–24 months');
    await fits(page);
    await press(page.locator('.kite-success a[href="/grow/moves"]'));
    await expect(page.locator('#move')).toHaveValue('more');
    await press(button(page.locator('.mp-line'),'Listen'));
    const picture=page.locator('.mp-park');
    await expect(picture).toHaveAttribute('data-run','1');
    await page.locator('#move').selectOption('stand');
    await choose('Pull up to stand');
    await expect(picture).toHaveAttribute('data-move','stand');
    await expect(picture).toHaveAttribute('data-run','1');
    await fits(page);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(picture).toHaveAttribute('data-move','reach');
    await expect(page.locator('#move option')).toHaveCount(1);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(picture).toHaveAttribute('data-move','more');
});

test('plan an afternoon in French by touch or keyboard, then correct a friend',async({page})=>{
    await page.goto('/');
    await press(page.locator('.ll-picnic-call'));
    const reply=phrase=>press(page.locator('.pc-choice .ll-btn').filter({hasText:phrase}));
    await reply('On sera combien');
    await press(button(page,'Write to Lina'));
    await press(page.locator('.pc-bank summary'));
    await press(page.locator('.pc-piece .ll-btn').filter({hasText:'À la bibliothèque.'}));
    await press(button(page,'Send to Lina'));
    await expect(page.locator('.pc-chat .pc-speech')).toContainText('À quelle heure');
    await page.locator('#pc-message').fill('16h');
    await press(button(page,'Send to Lina'));
    await fits(page);
    await reply('Oui, c’est ça.');
    await expect(page.locator('.pc-grid')).toHaveAttribute('data-phase','meet');
    await page.reload();
    await press(button(page,'Read Sam’s message'));
    await page.locator('#pc-message').fill('À quatre heures, pas à cinq.');
    await press(button(page,'Send to Sam'));
    await expect(page.locator('.pc-grid')).toHaveAttribute('data-phase','done');
    await fits(page);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.pc-grid')).toHaveAttribute('data-phase','ask');
});

test('compare a playroom word in both samples without completing a match',async({page})=>{
    await page.goto('/grow');
    const chart=page.locator('.kite-reports');
    const journal=page.locator('.kite-about');
    for (const [lang,word,counts] of [['fr','livre',['56 of 99','22 of 99']],['es','libro',['17 of 89','1 of 89']]]) {
        await page.getByLabel('Learning language').selectOption(lang);
        await expect(page.locator('.kite-journal .ll-kicker')).toContainText(lang==='fr'?'French':'Spanish');
        await press(journal.locator('summary'));
        await press(button(chart,'Reports for book'));
        await expect(chart.locator('dd')).toHaveText(counts);
        await press(chart.locator('[data-pronounce="'+word+'"]'));
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.pair').first()).toBeVisible();
        await press(button(dialog,'Close pronunciation'));
        await expect(button(chart,'Reports for book')).toHaveAttribute('aria-pressed','true');
        await fits(page);
    }
    await press(page.getByRole('link',{name:'Play first words'}));
    await expect(page.locator('.ll-bubble')).toContainText('la pelota');
    await expect(page.locator('.ll-crawler .character')).toHaveAttribute('data-pose','reach');
});

test('compare French ending sounds, open both spellings and listen in context',async({page})=>{
    await page.goto('/sounds');
    const game=page.locator('.ll-endings');
    await expect(button(game,'Same')).toBeDisabled();
    for(const n of [1,2]) {
        const word=game.getByRole('group',{name:'Word '+n});
        await press(button(word,'Listen'));
        await expect(word).toContainText('Played');
    }
    await press(button(game,'Same'));
    await expect(game.locator('.ending-result')).toContainText('Yes. Both end in /j/.');
    await expect(game.locator('.ending-sound b')).toHaveText(['il','ill']);
    await press(game.locator('summary'));
    await press(button(game.locator('.ending-context'),'Listen'));
    await fits(page);
    for(const [w,last] of [['soleil','il'],['bouteille','ill']]){
        await press(game.locator('.ending-duo [data-pronounce="'+w+'"]'));
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.pair:not(.quiet)').last().locator('b')).toHaveText(last);
        await page.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
    }
    await press(button(game,'Next pair'));
    await press(button(game,'Show words'));
    await expect(game.locator('.ending-sound .ipa')).toHaveText(['/j/','/l/']);
    await fits(page);
});

test('compare a French request with its one-word model and reopen it in the journal',async({page})=>{
    await page.goto('/');
    for(const [i,name] of ['ball','milk','water','book','cat'].entries()) {
        await press(button(page,name));
        await press(button(page,i===4?'Go outside':'Next'));
    }
    await press(page.locator('.ll-kite-invite'));
    await press(button(page,'Read instead'));
    await press(button(page,'cat'));
    await press(button(page,'Next turn'));
    await finishGreeting(page,'fr');
    const match=page.locator('.kite-matched');
    await expect(match).toContainText('De l’eau !');
    await expect(page.locator('.kite-example').nth(1)).toContainText('Eau !');
    await expect(page.locator('.kite-difference')).toContainText('longer request');
    await press(match.locator('[data-pronounce]').last());
    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await fits(page);
    await page.reload();
    await press(page.getByRole('link',{name:'Growth journal',exact:true}));
    const review=page.locator('.kite-entry').filter({has:page.getByRole('heading',{name:'First words'})}).locator('.kite-review');
    await press(review.locator('summary'));
    await press(button(review,'Another way to say it').last());
    await expect(review.locator('.kite-wording')).toContainText('De l’eau !');
    await expect(review).not.toContainText('Your wording');
    await fits(page);
});

test('choose a Spanish mix, inspect a reason, switch to French and opt for B1 only on return',async({page})=>{
    const p=await seedMix(page,'es');
    await page.goto('/practice');
    const plan=page.getByRole('region',{name:'Your next mix'});
    await expect(plan.locator('.mix-adjustment')).toHaveCount(2);
    await press(plan.locator('summary'));
    await fits(page);
    await press(plan.getByRole('link',{name:'Start my mix'}));
    const reason=page.locator('.mix-reason');
    await press(reason.locator('summary'));
    await expect(reason).toContainText('1 of 3 correct at B1');
    await fits(page);
    await press(page.locator('.ll-passage [data-pronounce]').first());
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(page.locator('.ll-round-top')).toContainText('French · A1');
    await press(page.getByRole('link',{name:'Activities',exact:true}));
    await page.getByLabel('Learning language').selectOption('es');
    await press(plan.getByRole('link',{name:'B1 only'}));
    await expect(reason.locator('summary')).toContainText('B1 only');
    await expect(page.locator('.ll-kicker')).toContainText('Spanish · B1');
    await fits(page);
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('lingolift.v1.es')))).toEqual(p);
    expect(await page.pageErrors()).toEqual([]);
});

test('use sticker phrases, swap roles and place a sticker by touch or pointer',async({page})=>{
    await page.goto('/stickers');
    for(const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        const first=await firstSticker(page,lang);
        await fits(page);
        await press(button(page,'Choose a phrase'));
        const phrase=page.locator('.sb-option').filter({hasText:first.short}).locator('button').first();
        await press(button(page,'Word sounds'));
        await press(phrase.locator('[data-pronounce]').first());
        const dialog=page.getByRole('dialog');
        await expect(dialog.locator('.pair').first()).toBeVisible();
        await page.keyboard.press('Escape');
        await press(button(page,'Inspecting words'));
        await expect(reply(page)).toHaveValue('');
        await press(phrase);
        await expect(reply(page)).toHaveValue(first.short);
        await press(button(page,'Send'));
        await press(button(page,'Swap roles'));
        const next=await secondSticker(page,lang);
        await reply(page).fill(next.line);
        await press(button(page,'Send'));
        await press(button(page,'Listen slowly'));
        const pins=page.locator('.sb-pin');
        await expect(pins).toHaveCount(4);
        await press(button(page,'Read clue'));
        const line=await page.locator('.sb-speech .sb-line').textContent();
        const spot=places.findIndex(p=>direction(lang,next.thing,p).text===line);
        expect(spot).toBeGreaterThanOrEqual(0);
        await fits(page);
        await press(pins.nth((spot+1)%4));
        await expect(heading(page)).toHaveText('Look again');
        await press(pins.nth(spot));
        await expect(heading(page)).toHaveText('Book complete!');
        await press(page.locator('.sb-question summary'));
        await expect(page.locator('.sb-question')).toContainText(next.line);
        await fits(page);
    }
});

test('follow two French words and compare a linked consonant with a silent ending',async({page})=>{
    await page.goto('/sounds');
    await press(page.locator('.ll-examples [data-pronounce="Trois"]'));
    const panel=page.getByRole('dialog');
    await expect(panel.locator('[data-liaison=true] b')).toHaveText('s');
    await press(button(panel,'Listen'));
    await press(button(panel,'Word alone'));
    await press(button(panel,'Next word'));
    await expect(panel.locator('.sound-example')).toContainText('no liaison before et');
    await expect(panel.locator('.quiet').last().locator('b')).toHaveText('es');
    await press(button(panel,'Slowly'));
    await fits(page);
    await press(button(panel,'Close pronunciation'));
    await expect(panel).toHaveCount(0);
});

test('play a two-person sticker turn and ask for the private picture again',async({page})=>{
    await page.goto('/stickers/together');
    await page.getByLabel('Learning language').selectOption('es');
    const tap=name=>press(button(page,name));
    await tap('Start with Sun');
    const {thing}=await hiddenSticker(page,'es');
    await tap('Pass to Moon');
    await tap('Moon, open your picture');
    const place=await privatePlace(page,thing);
    await tap('Help with my clue');
    await expect(page.locator('.pt-model')).toHaveText(direction('es',thing,place).text);
    await tap('Hide and pass to Sun');
    await noLocation(page);
    await tap('Ask for another clue');
    await expect(page.locator('.sb-scene,.pt-sample')).toHaveCount(0);
    await tap('Moon, open your picture');
    expect(await privatePlace(page,thing)).toBe(place);
    await tap('Hide and pass to Sun');
    await press(page.locator('.sb-pin').nth(places.indexOf(place)));
    await tap('Check together');
    await expect(page.locator('#pt-heading')).toHaveText('Same spot!');
    await fits(page);
    await tap('Swap roles');
    await expect(page.locator('#pt-heading')).toContainText('Moon');
});

test('large text leaves room to edit accented answers and submit them on a narrow screen',async({page})=>{
    await page.setViewportSize({width:320,height:724});
    await page.goto('/practice/recall');
    await enlargeText(page);
    const answer=page.locator('#response');
    for (const [lang,accent] of [['fr','é'],['es','ñ']]) {
        await page.getByLabel('Learning language').selectOption(lang);
        await expect(answer).toHaveAttribute('lang',lang);
        await fits(page);
        await answer.fill('ab');
        await answer.evaluate(field=>field.setSelectionRange(1,1));
        await press(button(page,accent));
        await expect(answer).toHaveValue('a'+accent+'b');
        await press(button(page,'Check'));
        await expect(button(page,'Next')).toBeVisible();
        await fits(page);
    }
});

for (const [name,path,lang,word] of [
    ['French spelling','/spelling/meeting','fr','où'],
    ['Spanish grammar','/lessons?topic=questions','es','Dónde']
]) {
    test('large text keeps Check below the answer in '+name,async({page})=>{
        await page.setViewportSize({width:320,height:724});
        await page.goto(path);
        await page.getByLabel('Learning language').selectOption(lang);
        await enlargeText(page);
        if (lang==='es') {
            for (const next of ['Next section','Next section','Practise the forms']) await press(button(page,next));
        }
        const answer=page.locator('#response');
        const check=button(page,'Check');
        await answer.fill(word);
        await checkAnswerSpace(page);
        await fits(page);
        const input=await answer.boundingBox();
        const submit=await check.boundingBox();
        expect(submit.y).toBeGreaterThanOrEqual(input.y+input.height-1);
        await press(check);
        if (lang==='fr') await expect(page.locator('.sp-prompt')).toHaveText('That spelling fits');
        else await expect(page.locator('.gl-model')).toHaveText('¿Dónde está la panadería?');
        await fits(page);
    });
}

test('large text shows the word and its sounds after moving through a scrolled passage',async({page})=>{
    await page.setViewportSize({width:320,height:670});
    await page.goto('/story/A1');
    await enlargeText(page);
    for (const lang of ['fr','es']) await findBird(page,lang,press);
});

test('large text keeps the choice and the listening control together in a conversation',async({page})=>{
    await page.setViewportSize({width:320,height:720});
    for (const [lang,id] of [['fr','directions'],['fr','pharmacy'],['es','market_bag']]) {
        await page.goto('/meet/'+id);
        await page.getByLabel('Learning language').selectOption(lang);
        await enlargeText(page);
        const replies=page.locator('.town-choices');
        await expect(replies).toBeVisible();
        const choices=replies.locator('.town-choice');
        await expect(choices).toHaveCount(2);
        const outside=await replies.evaluate(group=>{
            const r=group.getBoundingClientRect();
            return [...group.querySelectorAll('button')].filter(node=>{
                const box=node.getBoundingClientRect();
                return box.left<r.left-1 || box.right>r.right+1 || node.scrollWidth>node.clientWidth+1;
            }).map(node=>node.textContent);
        });
        expect(outside).toEqual([]);
        const response=await choices.first().textContent();
        await press(button(replies,'Listen to reply 1'));
        await expect(choices.first()).toHaveText(response);
        await press(choices.first());
        await expect(page.locator('.town-previous')).toContainText(response);
        await fits(page);
    }
});

test('a missing activity file offers a way home and a fresh load without losing progress',async({page})=>{
    // No service worker in this suite. A player may still have an old page
    // open when a deployment replaces one of its lazy activity bundles.
    await page.setViewportSize({width:320,height:720});
    await page.goto('/');
    await press(button(page,'ball'));
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
    const profile=()=>page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'));
    const saved=await profile();
    expect(saved).toBeTruthy();
    const activity=/\/assets\/Practice-[\w-]+\.js$/;
    let interrupted=0;
    await page.route(activity,async route=>{
        interrupted++;
        await route.fulfill({status:404,contentType:'text/plain',body:'No longer available'});
    });
    const practice=page.getByRole('navigation',{name:'Main'}).getByRole('link',{name:'Practice'});
    await press(practice);
    const problem=page.getByRole('heading',{name:'This activity couldn’t open'});
    await expect(problem).toBeVisible();
    expect(interrupted).toBeGreaterThan(0);
    await page.unroute(activity);
    await enlargeText(page);
    await fits(page);
    await press(page.getByRole('link',{name:'Back to the world'}));
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
    await press(practice);
    // The rejected lazy import stays in memory until the document reloads.
    await expect(problem).toBeVisible();
    await press(button(page,'Reload activity'));
    await expect(button(page,'A1')).toBeVisible();
    expect(await profile()).toBe(saved);
});

test('a missing French collection file can be retried on the original game route',async({page})=>{
    await page.setViewportSize({width:320,height:720});
    // A module preload and the actual import can be two separate requests.
    const collection=/\/assets\/App-[\w-]+\.js$/;
    await page.route(collection,route=>route.abort());
    await page.goto('/game/falling-words');
    await expect(page.getByRole('heading',{name:'This activity couldn’t open'})).toBeVisible();
    await page.unroute(collection);
    await enlargeText(page);
    await fits(page);
    const retry=button(page,'Reload activity');
    await retry.focus();
    await retry.press('Enter');
    await expect(page.getByRole('timer')).toBeVisible();
    await expect(page).toHaveURL(/\/game\/falling-words$/);
    await press(button(page,'Pause'));
});

test('use a picture phrase, then read the later reports without gaining a second match',async({page})=>{
    await page.setViewportSize({width:320,height:730});
    await page.goto('/');
    const nursery=page.locator('.ll-nursery');
    await expect(button(nursery,'Try a phrase')).toHaveCount(0);
    await press(button(nursery,'ball'));
    const record=()=>page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'));
    const saved=await record();
    expect(saved).toBeTruthy();
    await press(button(nursery,'Try a phrase'));
    await press(button(nursery,'Show an example'));
    await expect(nursery.locator('.phrase-text')).toHaveText('Il est où, mon ballon ?');
    await press(nursery.locator('[data-pronounce="ballon"]').last());
    await expect(page.locator('.sound-heading strong')).toHaveText('ballon');
    const panel=page.getByRole('dialog');
    const first=panel.locator('.pair').first(),last=panel.locator('.pair').last();
    await press(first);
    await last.focus();
    await expect(first).toHaveAttribute('aria-pressed','true');
    await expect(panel.locator('.sound-tip')).toContainText('/b/');
    await press(last);
    await expect(last).toHaveAttribute('aria-pressed','true');
    await expect(panel.locator('.sound-tip')).toContainText('/ɔ̃/');
    await press(last);
    await expect(panel.locator('.pair[aria-pressed=true]')).toHaveCount(0);
    await press(button(panel,'Close pronunciation'));
    await press(button(nursery,'Next'));
    await expect(nursery.locator('.picture-phrase')).toHaveCount(0);
    await page.goto('/grow');
    await enlargeText(page);
    await press(page.locator('.kite-about summary'));
    const chart=page.locator('.kite-reports');
    await press(button(chart,'18 to 30 months'));
    await expect(chart.locator('.kite-later dd')).toHaveText(['26 of 64','162 of 193','77 of 82']);
    await press(button(chart,'Noun and verb'));
    await expect(chart.locator('.kite-later dd')).toHaveText(['1 of 64','35 of 193','35 of 82']);
    await press(button(chart,'Show request'));
    await expect(chart.locator('.request-line')).toHaveText('Je veux le ballon.');
    await fits(page);
    await press(button(chart,'Another picture'));
    await expect(chart.locator('.kite-request h4')).toBeFocused();
    await expect(chart.locator('.request-line')).toHaveCount(0);
    await press(button(chart,'Show request'));
    await expect(chart.locator('.request-line')).toHaveText('Je veux du lait.');
    await fits(page);
    expect(await record()).toBe(saved);
    await page.getByLabel('Learning language').selectOption('es');
    await press(page.locator('.kite-about summary'));
    await expect(button(chart,'18 to 30 months')).toHaveAttribute('aria-expanded','false');
    await press(button(chart,'18 to 30 months'));
    await expect(chart.locator('.kite-later dd')).toHaveText(['43 of 75','100 of 126','224 of 297']);
    await press(button(chart,'Noun and verb'));
    await expect(chart.locator('.kite-later dd')).toHaveText(['11 of 75','51 of 126','167 of 297']);
    await press(button(chart,'Show request'));
    await expect(chart.locator('.request-line')).toHaveText('Quiero la pelota.');
    await fits(page);
    await press(button(chart,'Try a phrase'));
    await press(button(chart,'Show an example'));
    await expect(chart.locator('.phrase-text')).toHaveText('¿Dónde está mi pelota?');
    await fits(page);
    expect(await record()).toBe(saved);
});

test('open a spelling comparison, play its last word and select a different sound',async({page})=>{
    await page.setViewportSize({width:320,height:680});
    await page.goto('/sounds');
    await page.evaluate(()=>{
        window.plays=0;
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            window.plays++;
        };
    });
    for (const [lang,last,symbol,count] of [['fr','deux','silent',1],['es','conexión','/k/ /s/',2]]) {
        await page.getByLabel('Learning language').selectOption(lang);
        await press(page.locator('.ll-spelling-prompt [data-pronounce]'));
        const panel=page.getByRole('dialog');
        const tiles=panel.locator('.pair');
        const x=tiles.filter({has:page.getByText('x',{exact:true})});
        await press(x);
        const pattern=panel.locator('.sound-pattern');
        await press(pattern.locator('summary'));
        const example=button(pattern,last);
        await expect(example.locator('.ipa')).toHaveText(symbol);
        await press(example);
        await expect.poll(()=>page.evaluate(()=>window.plays)).toBe(count);
        await expect(x).toHaveAttribute('aria-pressed','true');
        await fits(page);
        await press(tiles.first());
        await expect(pattern.locator('summary').filter({hasText:'Compare x'})).toHaveCount(0);
        await press(button(panel,'Close pronunciation'));
    }
});

test('retry a sound, open the phrase and take the next step in each language',async({page})=>{
    await page.goto('/sounds');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await firstStop(page,lang,null,press);
        await fits(page);
    }
    expect(await page.pageErrors()).toEqual([]);
});

test('read a stall order, carry one detail forward and open the dotted word',async({page})=>{
    await page.goto('/sounds');
    const stall=page.locator('.stall');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        await press(button(stall,'Start order'));
        const initial=orderAt(lang,0);
        await press(button(stall,'Read message'));
        await press(button(stall,initial.firstLabel));
        await press(button(stall,'Read message'));
        const change=await stall.locator('.stall-quote').textContent();
        const order=initial.update[0]===change?initial:orderAt(lang,0,true);
        await press(button(stall,order.label));
        await expect(stall.locator('.stall-bag')).toContainText(order.label);
        await press(button(stall,'Show an example'));
        await expect(stall.locator('.stall-answer>strong')).toHaveText(order.request);
        const word=lang==='fr'?'Noël':'pingüino';
        await press(button(stall.locator('.stall-notes'),word));
        const panel=page.getByRole('dialog');
        const letters=panel.locator('.sound-parts b');
        await expect(letters).toHaveText(lang==='fr'?['N','o','ë','l']:['p','i','n','g','ü','i','n','o']);
        await press(letters.nth(lang==='fr'?2:4));
        await expect(panel.locator('.sound-tip')).toContainText(lang==='fr'?'/ɛ/':'/w/');
        await fits(page);
        await press(button(panel,'Close pronunciation'));
    }
});

test('move between the two n letters in Lina’s message and both b letters in a new word',async({page})=>{
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    const stall=page.locator('.stall');
    await press(button(stall,'Start order'));
    await press(button(stall,'Read message'));
    const word=button(stall.locator('.stall-quote'),'pingüino');
    await press(word);
    const panel=page.getByRole('dialog');
    await press(button(panel,'Show the first n'));
    await expect(panel.locator('.sound-tip')).toContainText('[ŋ]');
    await press(button(panel,'Show the second n'));
    await expect(panel.locator('.sound-tip')).toContainText('ridge');
    await fits(page);
    await press(button(panel,'Close pronunciation'));
    await expect(panel).toHaveCount(0);
    const lookup=page.locator('.ll-lookup');
    await lookup.getByRole('textbox').fill('beber');
    await lookup.getByRole('textbox').press('Enter');
    await press(button(lookup,'Show the first b'));
    await expect(lookup.locator('.sound-tip')).toContainText('Bring the lips together');
    await press(button(lookup,'Show the second b'));
    await expect(lookup.locator('.sound-tip')).toContainText('[β]');
    await expect(lookup.locator('.sound-parts .pair[aria-pressed=true]')).toHaveAccessibleName(/second b/);
    await fits(page);
});

test('try French spelling, ask Lina, leave a note and switch the rehearsal to Spanish',async({page})=>{
    await page.goto('/sounds');
    await press(page.locator('.ll-spelling-models summary'));
    const eggs=button(page.locator('.ll-spelling-models>div'),'œufs');
    await press(eggs);
    await expect(eggs).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.ll-lookup .sound-heading .ipa')).toHaveText('/ø/');
    await fits(page);
    await press(page.getByRole('link',{name:'Backstage passes'}));
    const choose=name=>press(button(page,name));
    await choose('Read message');
    await choose('One pass');
    await expect(page.locator('.cast-hint')).toContainText('Both spellings');
    await choose('Ask how many');
    await choose('Show a question');
    await fits(page);
    await choose('Ask Lina');
    await choose('Read message');
    const both=await page.locator('.cast-transcript').textContent()==='Les deux.';
    await choose(both?'Two passes':'One pass');
    const note=page.getByRole('group',{name:both?'Elles dansent ce soir.':'Elle danse ce soir.'});
    await press(button(note,both?'dansent':'danse'));
    await expect(page.getByRole('dialog').locator('.sound-heading .ipa')).toHaveText('/dɑ̃s/');
    await page.keyboard.press('Escape');
    await press(button(note,'Leave this note'));
    await press(page.locator('.cast-compare summary'));
    await fits(page);
    await choose('Next message');
    await expect(page.locator('.cast-event h1')).toHaveText('Noon rehearsal');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.locator('.cast-top')).toContainText('Spanish · 1 of 4');
    await choose('Read message');
    const message=await page.locator('.cast-transcript').textContent();
    expect(['Baila esta noche.','Bailan esta noche.']).toContain(message);
    await choose(message.startsWith('Bailan')?'Two passes':'One pass');
    await press(button(page.getByRole('group',{name:message}),'Leave this note'));
    await expect(button(page,'Next message')).toBeVisible();
    await fits(page);
});

test('read two travel requests, compare the guest’s words and open a reply',async({page})=>{
    await page.goto('/sounds/travel');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        await helpGuest(page,lang,{press,inspect:true});
        await fits(page);
        await press(button(page,'Next guest'));
        await expect(page.locator('.trip-page h2')).toHaveText('Hugo’s message');
        await fits(page);
    }
    expect(await page.pageErrors()).toEqual([]);
});

test('in Luc’s library read a letter, inspect the whole expression and reply',async({page})=>{
    await page.addInitScript(()=>localStorage.setItem('frenchApp_progress',JSON.stringify({xp:400})));
    await page.goto('/game/story');
    const letter=page.locator('[data-book=story6]');
    await press(letter);
    await press(page.locator('[data-passage] [data-pronounce=manques]'));
    const panel=page.getByRole('dialog',{name:'Pronunciation of manques'});
    await expect(panel).toContainText('tu me manques · I miss you');
    await page.keyboard.press('Escape');
    await press(button(page,'Check understanding'));
    await press(button(page,'Triste mais heureux'));
    await press(button(page,'Finish reading'));
    await press(button(page,'Show an example'));
    await expect(page.locator('#story-example')).toContainText('Tu me manques aussi.');
    await fits(page);
    await press(button(page,'Back to Library'));
    await expect(letter).toBeVisible();
    expect(await page.pageErrors()).toEqual([]);
});

test('hear a photo request and choose the other pastry after a correction',async({page})=>{
    await page.goto('/game/culture-quest');
    await press(button(page,'Listen to message'));
    await press(button(page,'Read message'));
    const note=page.locator('[data-passage]');
    await press(note.locator('[data-pronounce=celle]'));
    const guide=page.getByRole('dialog',{name:'Pronunciation of celle'});
    await expect(guide).toContainText('the one of the croissant');
    await press(button(page,'Close pronunciation'));
    const baguette=(await note.textContent()).startsWith('Envoie-moi');
    const right=baguette?'La baguette':'Le croissant';
    const other=baguette?'Le croissant':'La baguette';
    await press(button(page,other));
    await press(button(page,'Try again'));
    await press(button(page,right));
    await press(button(page,'Add to album'));
    await expect(page.locator('figure figcaption')).toHaveText(other);
    await press(button(page,'Show a request'));
    await expect(page.locator('#album-example')).toContainText(baguette?'du croissant':'de la baguette');
    await fits(page);
    expect(await page.pageErrors()).toEqual([]);
});

test('at the station play Pierre’s line and inspect Lina’s question',async({page})=>{
    await page.goto('/game/sentence-builder/pierre');
    await press(button(page,'The late arrival'));
    for(const tile of ['Je','m’appelle','Pierre.'])await press(button(page,'Add word '+tile));
    await press(button(page,'Check answer'));
    await page.evaluate(()=>{
        window.conversation=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            window.conversation.push(this.src.startsWith('blob:'));
        };
    });
    await press(button(page,'Listen to Pierre'));
    await expect.poll(()=>page.evaluate(()=>window.conversation)).toEqual([true]);
    await press(button(page,'Listen to Lina’s reply'));
    await expect.poll(()=>page.evaluate(()=>window.conversation)).toEqual([true,true]);
    await press(page.locator('[data-reply] [data-pronounce=parles]'));
    const panel=page.getByRole('dialog',{name:'Pronunciation of parles'});
    await expect(panel).toContainText('/paʁl/');
    await press(button(page,'Close pronunciation'));
    await press(button(page,'Show meaning'));
    await expect(page.getByText('I’m Lina. Do you speak English?')).toBeVisible();
    await fits(page);
    await press(button(page,'Continue the conversation'));
    await expect(page.getByRole('heading',{name:'Do you speak French?'})).toBeVisible();
    await fits(page);
    expect(await page.pageErrors()).toEqual([]);
});

for (const lang of ['fr','es']) {
    test(lang+' · ask Mum about a picture and put the book together', async({page})=>{
        await page.goto('/');
        await page.getByLabel('Learning language').selectOption(lang);
        await shareBook(page,lang,{press,repair:true,check:fits});
        await press(button(page,'Make another book'));
        await expect(page.locator('.family-intro')).toContainText('1 of 4');
    });
}

for (const lang of ['fr','es']) {
    test(lang+' · read, cover a repeated word and find a detail in a course passage',async({page})=>{
        await page.goto('/sounds/read');
        await page.getByLabel('Learning language').selectOption(lang);
        await playReader(page,lang,{press,check:fits});
        await fits(page);
        expect(await page.pageErrors()).toEqual([]);
    });
}

for (const lang of ['fr','es']) {
    test(lang+' · hide in the garden, ask for clues and give Lina new directions',async({page})=>{
        await page.goto('/garden');
        await page.getByLabel('Learning language').selectOption(lang);
        await findToy(page,lang,{press,check:fits,examples:true,spot:'below'});
        await fits(page);
        expect(await page.pageErrors()).toEqual([]);
    });
}

for (const lang of ['fr','es']) {
    test(lang+' · pass a change of time or place to Lina, then revise one detail on the map',async({page})=>{
        await page.goto('/picnic/kite');
        await page.getByLabel('Learning language').selectOption(lang);
        await returnKite(page,lang,{models:true,press,check:fits});
        await fits(page);
        expect(await page.pageErrors()).toEqual([]);
    });
}

for (const lang of ['fr','es']) {
    test(lang+' · looking into the future keeps the current body and the same moves',async({page})=>{
        await page.goto('/');
        await page.getByLabel('Learning language').selectOption(lang);
        await previewGrowth(page,lang,{press,check:fits});
        await fits(page);
        expect(await page.evaluate(l=>localStorage.getItem('lingolift.v1.'+l),lang)).toBeNull();
    });
}

for(const lang of ['fr','es']){
    test(lang+' · the first collection and the repair are both visible at the book exchange',async({page})=>{
        test.setTimeout(90_000);
        await page.goto('/book-exchange');
        await page.getByLabel('Learning language').selectOption(lang);
        await exchange(page,lang,{pair:lang==='fr',press,check:fits});
        await fits(page);
        expect(await page.pageErrors()).toEqual([]);
    });
}

for(const lang of ['fr','es']){
    test(lang+' · try a spelling prediction in the word inspector',async({page})=>{
        await page.goto('/sounds');
        await page.getByLabel('Learning language').selectOption(lang);
        await predict(page,lang,{press,check:fits});
        await fits(page);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('read a French tree, cover it and use the pattern for a different lunch order',async({page})=>{
    await page.goto('/lab/sentence-blueprint');
    await changeLine(page,1,{press,check:fits});
    expect(await page.pageErrors()).toEqual([]);
});

for(const lang of ['fr','es']){
    test(lang+' · ask for clarification at Lantern Night without seeing the plan',async({page})=>{
        await page.goto('/lantern-night');
        await page.getByLabel('Learning language').selectOption(lang);
        await lantern(page,lang,{press,check:fits});
        await fits(page);
    });
}

test('pick a French shelf, study one word and keep a discussion draft without live access', async ({ page }) => {
    await page.goto('/');
    const setup = page.locator('.lib-setup');
    await expect(setup).toBeVisible();
    await press(setup.locator('label').filter({ hasText: 'New to reading French' }));
    await press(button(page, 'Choose genres'));
    await press(setup.locator('label').filter({ hasText: 'Cozy Café Slice-of-Life' }));
    await press(button(page, 'Build my library'));
    const words = button(page, 'Suggested words');
    const compact = page.viewportSize().width <= 800;
    if (compact) await press(words);
    await expect(button(page, 'Hear la tasse · the cup')).toBeVisible();
    await fits(page);
    if (compact) await press(words);
    await press(page.getByRole('link', { name: 'La Librairie', exact: true }));
    await fits(page);
    await press(page.locator('a.book-tile[href^="/librairie/tasse-bleue"]'));
    const word = page.locator('.book-lines [data-pronounce="tasse"]').first();
    await press(word);
    await expect(page.locator('.sound-heading')).toContainText('/tas/');
    await press(button(page, 'Add to SRS'));
    await expect(button(page, 'Due for review')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.reload();
    await expect(word).toHaveAttribute('data-word-state', 'due');
    await fits(page);
    await press(page.getByRole('link', { name: 'Discuss This Chapter' }));
    const draft = page.getByLabel('Your reply in French');
    await draft.fill('Paul arrive.');
    await press(button(page, 'Live voice'));
    await expect(page.locator('.voice-panel [role="status"]').first()).toContainText(/practis|off here/);
    await press(button(page, 'Back to practice'));
    await expect(draft).toHaveValue('Paul arrive.');
    await press(button(page, 'Compare replies'));
    await expect(page.locator('.guided-model')).toBeVisible();
    await fits(page);
    await page.goto('/game/voice-call?scene=bakery');
    await press(button(page, 'un croissant'));
    await expect(page.locator('.counter-selection')).toContainText('a croissant');
    await fits(page);
});
