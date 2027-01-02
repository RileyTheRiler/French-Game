import { expect, test } from '@playwright/test';
import { previewGrowth } from '../e2e/preview-growth';
import { changeLine } from '../e2e/syntax.js';
import { compareNumbers } from '../e2e/number-sounds.js';
import { lantern } from '../e2e/lantern.js';
import { exchange } from '../e2e/exchange';
import { returnKite } from '../e2e/return-kite';
import { findToy } from '../e2e/garden';
import { shareBook } from '../e2e/family';
import { french } from '../src/learning/data/fr';
import { spanish } from '../src/learning/data/es';
import { playReader } from '../e2e/passage';
import { playStop, dayVoices } from '../e2e/pierre';
import { stops } from '../src/games/SentenceBuilder/scenarios';
import { fillAlbum } from '../e2e/album';
import { readBook, savedBookStats } from '../e2e/six-stories';
import { STORIES } from '../src/data/stories';
import { hearPair, pickOrder } from '../e2e/order';
import { compareNasals, lookupWord, tryNunca } from '../e2e/letter-position';
import { hearCall } from '../e2e/rehearsal';
import { checkWords, helpGuest } from '../e2e/travel';
import { useFrenchList } from '../e2e/french-list';
import { firstStop } from '../e2e/walk-through';
import { predict } from '../e2e/prediction';
import { compareX } from '../e2e/compare-x';
import { playPartnerPage, playStickerBook } from '../e2e/stickers';
import { requestLines, wantVerb, familyRequest } from '../src/learning/growth/requests';
import { pictureLines, picturePhrase } from '../src/learning/growth/picturePhrases';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { stickerLines } from '../src/learning/stickers/lines';
import { phraseTokens } from '../src/pronunciation/tokenize';
import { analyzeWord } from '../src/pronunciation/analyze';
import { slicePath } from '../src/learning/speechPacks';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { cwd } from 'node:process';
import { seedMix } from '../e2e/mix';
import { askForWater, finishGreeting, listenToComparisons } from '../e2e/first-requests';

async function install(page) {
    await page.addInitScript(()=>{
        Object.defineProperty(window,'speechSynthesis',{ value:undefined });
        const play=HTMLMediaElement.prototype.play;
        window.started=[];
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            window.started.push(this.duration);
        };
    });
    await page.goto('/');
    await expect(page.getByRole('heading',{name:'The playroom'})).toBeVisible();
    await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.reload();
    await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
}

async function playSavedScene(page,id,opening) {
    await page.goto('/scenes/'+id);
    const caption=page.getByRole('region',{name:'Current caption'});
    await expect(caption).toContainText(opening);
    await page.getByRole('button',{name:'Play scene',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started[0] || 0)).toBeGreaterThan(8);
    await page.getByRole('button',{name:'Start over'}).click();
    await page.getByRole('button',{name:'Next line'}).click();
    await expect(caption).not.toContainText(opening);
}

async function readOfflinePassage(page,lang) {
    const unit=(lang==='fr'?french:spanish).at(-1);
    await page.goto('/sounds/read');
    await page.getByLabel('Choose a passage').selectOption(unit.id);
    await page.getByRole('button',{name:'Open passage'}).click();
    const listen=await recordingCheck(page,lang);
    await listen(page.locator('.rp-audio'),unit.read[0],'Listen slowly');
    const words=page.locator('.rp-lines button[data-pronounce]');
    const last=await words.last().textContent();
    await words.last().click();
    await listen(page.getByRole('dialog'),last);
    await page.getByRole('button',{name:'Cover in the text'}).click();
    await page.getByLabel('Your word',{exact:true}).fill(last);
    await page.getByRole('button',{name:'Check word'}).click();
    await expect(page.locator('.rp-result .rp-answer')).toHaveText(last);
    await listen(page.locator('.rp-audio'),last,'Hear the word');
}

async function playOfflineKite(page,lang) {
    await page.goto('/');
    const choose=name=>page.getByRole('button',{name,exact:true}).click();
    for(const [i,name] of ['ball','milk','water',lang==='fr'?'book':'apple','cat'].entries()) {
        await choose(name);
        await choose(i===4?'Go outside':'Next');
    }
    await page.locator('.ll-kite-invite').click();
    await expect(page.locator('.kite-turn')).toBeVisible();
    await page.reload();
    await page.locator('.kite-speaker').getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await choose('cat');
    await choose('Next turn');
    await expect(page.locator('.kite-turn h2')).toContainText('Mum waves');
    await page.reload();
    await expect(page.locator('.kite-turn h2')).toContainText('Mum waves');
    await page.goto('/grow/moves');
    await expect(page.locator('.mp-park')).toHaveAttribute('data-move','hello');
    await page.locator('.mp-caption button').click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/grow/hello');
    await finishGreeting(page,lang);
    if(lang==='es') await askForWater(page);
    const matched=page.locator('.kite-matched');
    await expect(matched).toContainText(lang==='fr'?'De l’eau !':'Yo quiero agua.');
    await matched.getByRole('button',{name:'Listen slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/picnic');
    await page.locator('.pc-choice .ll-btn').first().click();
    await choose('Write to Lina');
    await page.locator('#pc-message').fill(lang==='fr'?'Je t’attends à 16h à la bibliothèque':'Nos juntamos en el mercado a las cinco');
    await choose('Send to Lina');
    await page.locator('.pc-choice .ll-btn').first().click();
    await expect(page.locator('.pc-grid')).toHaveAttribute('data-phase','meet');
    await page.reload();
    await choose('Read Sam’s message');
    await page.locator('.pc-chat .pc-speech').getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.locator('#pc-message').fill(lang==='fr'?'Pas à cinq heures, à quatre heures !':'En el mercado, no en la biblioteca.');
    await choose('Send to Sam');
    await expect(page.locator('.pc-grid')).toHaveAttribute('data-phase','done');
}

test('manifest, install assets, both voices, routes and progress work offline',async({page,context})=>{
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await install(page);
    const manifest=await page.evaluate(async()=>{
        const href=document.querySelector('link[rel="manifest"]').href;
        return await (await fetch(href)).json();
    });
    expect(manifest.name).toMatch(/LingoLift/);
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.filter(i=>i.purpose==='maskable')).toHaveLength(1);
    for(const icon of manifest.icons) {
        const response=await page.request.get('/'+icon.src);
        expect(response.headers()['content-type']).toContain('image/png');
        expect((await response.body()).length).toBeGreaterThan(512);
    }
    await page.getByRole('button',{name:'ball',exact:true}).click();
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByText('le lait',{exact:true})).toBeVisible();
    await expect(page.getByText(/Offline · Your progress/)).toBeVisible();
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/practice/listen');
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect(page.locator('.ll-choice')).toHaveCount(3);
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.getByText(/Spanish · A1/i)).toBeVisible();
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await expect(page.locator('.ll-choice')).toHaveCount(3);
    await page.goto('/sounds');
    const lookup=page.locator('.ll-lookup');
    await expect(lookup.locator('.sound-heading strong')).toHaveText('pingüino');
    await expect(lookup.getByRole('button',{name:'Show the first n'})).toBeVisible();
    await lookupWord(lookup,'chocolate');
    await expect(lookup.locator('.sound-parts .pair').first()).toContainText('ch');
    await page.goto('/story/A1');
    await expect(page.locator('.ll-passage')).toContainText('En la panadería');
    await page.locator('.ll-choice').filter({hasText:'In the park'}).click();
    await page.getByRole('button',{name:'Next', exact:true}).click();
    await expect(page.locator('.story-fork')).toHaveCount(2);
    await page.goto('/map');
    await expect(page.locator('h1')).toHaveText('Villa Sol map');
    await page.locator('.map-pin').nth(2).click();
    await expect(page.locator('.map-name')).toContainText('Mercado');
    await expect(page.locator('.map-locked')).toContainText('5 more words');
    await page.goto('/meet/bakery');
    await page.locator('.town-choice').filter({hasText:'Un bolillo, por favor.'}).click();
    await expect(page.locator('.town-line')).toContainText('¿Algo más?');
    await page.goto('/evidence');
    await page.locator('summary').filter({hasText:'Come back after a gap'}).click();
    await expect(page.getByRole('link',{name:/Kim & Webb/})).toBeVisible();
    await page.goto('/mission/reviewer');
    await expect(page.getByRole('heading',{name:'Read between the lines'})).toBeVisible();
    expect(errors).toEqual([]);
});

test('optional course packs can be saved, verified and used offline',async({page,context})=>{
    // This flow downloads the whole language and verifies playback across
    // the world and collection with the network and system voice disabled.
    test.setTimeout(120_000);
    await install(page);
    await page.goto('/sounds');
    await page.evaluate(async()=>{
        const cache=await caches.open('lingolift-speech-v1');
        for (const path of ['/speech/fr-000000000000.bin','/speech/es-000000000000.bin','/speech/fr-custom.bin']) {
            await cache.put(path, new Response('old'));
        }
    });
    await page.getByRole('button',{name:/Save audio/}).click();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible({timeout:30000});
    expect(await page.evaluate(async()=>{
        const cache=await caches.open('lingolift-speech-v1');
        return Promise.all(['/speech/fr-000000000000.bin','/speech/es-000000000000.bin','/speech/fr-custom.bin']
            .map(async path=>!!(await cache.match(path))));
    })).toEqual([false,true,true]);
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible();
    await page.locator('.ll-lookup').getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.locator('[data-pronounce=Les]').click();
    await page.getByRole('dialog').getByRole('button',{name:'Slowly',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(2);
    await page.goto('/sounds');
    const endings=page.locator('.ll-endings');
    for (const n of [1,2]) {
        await endings.getByRole('group',{name:'Word '+n}).getByRole('button',{name:'Listen'}).click();
        await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(n);
    }
    await endings.getByRole('button',{name:'Same',exact:true}).click();
    await expect(endings.locator('.ending-duo [data-pronounce]')).toHaveText(['soleil','bouteille']);
    await endings.locator('summary').click();
    await endings.locator('.ending-context').getByRole('button',{name:'Listen'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(3);
    await page.goto('/sounds/practice?focus=s_z&voices=mixed');
    await expect(page.locator('.contrast-speakers')).toContainText('Voice B');
    await page.getByRole('button',{name:'Hear the word'}).click();
    await expect(page.locator('.contrast-option:enabled')).toHaveCount(2);
    await page.goto('/messages/bakery');
    await page.getByRole('textbox').fill('Je voudrais deux sandwichs.');
    await page.getByRole('button',{name:'Check draft'}).click();
    await expect(page.locator('.fm-answer')).toContainText('Je vous les emballe.');
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/lessons?topic=questions');
    await page.locator('.gl-model').last().getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/relay/curtain');
    await page.getByRole('button',{name:'Play solo'}).click();
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await expect(page.locator('.relay-question')).toHaveCount(2);
    await expect(page.locator('.relay-transcript')).toHaveCount(0);
    await page.goto('/french?studio=writing');
    const studio=page.locator('.studio-scroll');
    await studio.locator('.st-pick').filter({hasText:'Introduce Yourself'}).click();
    await studio.getByRole('button',{name:/^Hear Présentez-vous/}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/real-world/dialects?group=senegal');
    await page.getByRole('searchbox').fill('fish');
    await page.getByRole('button',{name:'Play 1 message',exact:true}).click();
    await page.locator('.fu-round .gl-models').getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/work?case=legal&task=meeting');
    await page.locator('.wk-prompt').getByRole('button',{name:'Listen slowly',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.getByRole('button',{name:'Show replies'}).click();
    await page.locator('.wk-options button.ll-choice').filter({hasText:'La grande salle'}).click();
    await page.getByRole('button',{name:'Next turn'}).click();
    await expect(page.locator('.wk-prompt')).toContainText('Pouvez-vous signer');
    await page.goto('/meet/curtain');
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/check-in');
    await page.locator('.ll-check-list .ll-choice').first().click();
    for(let i=0;i<4;i++) await page.getByRole('button',{name:'I’m not sure'}).click();
    await page.locator('.ll-check-reviews summary').click();
    const writing=page.locator('.ll-check-reviews li').last();
    await expect(writing).toContainText('Tu as une sœur ?');
    await writing.getByRole('button',{name:'Listen'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/survival-challenge');
    await page.getByText('The metro strike',{exact:true}).click();
    await page.getByRole('button',{name:'Listen to scene'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/culture-map');
    await page.getByRole('button',{name:'Visit Paris'}).click();
    await page.getByRole('button',{name:'Cuisine'}).click();
    await page.getByRole('button',{name:'Listen to le jambon'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/game/dictation');
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/game/voice-call');
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/game/free-chat');
    await page.getByText('Ordering at a Café',{exact:true}).click();
    const input=page.getByLabel('Write a reply in French');
    await input.fill('Je voudrais un café, merci.');
    await input.press('Enter');
    const chat=page.getByRole('log');
    await expect(chat).toContainText('Autre chose');
    await chat.getByRole('button',{name:'Listen'}).last().click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/pronunciation');
    await page.getByRole('button',{name:'Shadow',exact:true}).click();
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await playSavedScene(page,'cafe_order','Je peux vous aider');
    await page.goto('/learn/pattern-drills');
    await page.getByRole('button',{name:'Conjugation Tables'}).click();
    await page.getByRole('button',{name:'Start 10 exercises'}).click();
    await page.getByRole('button',{name:'Show table · guided'}).click();
    await page.locator('[data-pronoun="vous"]').getByRole('button',{name:/^Hear /}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await playOfflineKite(page,'fr');
    await readOfflinePassage(page,'fr');
});

test('read all six original French books for the first time with only the saved voice',async({page,context})=>{
    test.setTimeout(120_000);
    await install(page);
    await page.goto('/sounds');
    await page.getByRole('button',{name:/Save audio/}).click();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible({timeout:30000});
    await page.evaluate(()=>localStorage.setItem('frenchApp_progress',JSON.stringify({xp:400})));
    const before = await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'));
    await context.setOffline(true);
    await page.goto('/game/story');
    const listen = await recordingCheck(page,'fr');
    for (const [index,story] of STORIES.entries()) {
        await readBook(page,story,listen,index===1);
    }
    await page.reload();
    await expect(page.locator('[data-book]')).toHaveCount(6);
    expect((await savedBookStats(page)).storiesCompleted).toBe(6);
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'))).toBe(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('Spanish audio resumes after a network interruption, including consonant comparisons offline',async({page,context})=>{
    await install(page);
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    await expect(page.getByRole('heading',{name:'Offline Spanish audio'})).toBeVisible();
    let blocked = false;
    await page.route('**/speech/es-*.bin',async route=>{
        blocked = true;
        await route.abort();
    });
    await page.getByRole('button',{name:/Save audio/}).click();
    await expect(page.locator('#offline-audio').getByRole('status')).toContainText('Download interrupted');
    expect(blocked).toBe(true);
    await page.unroute('**/speech/es-*.bin');
    await page.getByRole('button',{name:/Resume/}).click();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible({timeout:30000});
    await context.setOffline(true);
    await page.reload();
    const trip=page.locator('.ll-river');
    await trip.getByRole('button',{name:'Town'}).click();
    await trip.getByRole('group',{name:'barrio',exact:true}).getByRole('button',{name:'Listen'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await trip.getByRole('group',{name:'¿Cómo llego al río?'}).getByRole('button',{name:'Listen'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(2);
    await page.goto('/sounds/practice?focus=k_g&voices=mixed');
    await expect(page.locator('.contrast-speakers')).toContainText('Voice B');
    await expect(page.locator('.contrast-round')).toContainText('La palabra es');
    await page.getByRole('button',{name:'Hear the word'}).click();
    await expect(page.locator('.contrast-option:enabled')).toHaveCount(2);
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.locator('.contrast-option').first().click();
    await expect(page.locator('.contrast-example[data-target=true] mark')).toBeVisible();
    await playSavedScene(page,'directions','Disculpe, señora');
    await page.goto('/spelling/morning');
    await page.getByRole('textbox').fill('Mañana');
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await expect(page.locator('.sp-line')).toHaveText('Mañana toca mi hermano.');
    await page.getByRole('button',{name:'Listen',exact:true}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await page.goto('/messages/reviewer');
    await page.getByRole('button',{name:'Show example'}).click();
    await expect(page.locator('.fm-answer')).toContainText('Me lo tomaré como un cumplido.');
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(1);
    await playOfflineKite(page,'es');
    await readOfflinePassage(page,'es');
});

test('save just one French review topic, play words, examples and tapped sounds offline, then remove it',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    const topic = page.getByLabel('Topic',{exact:true});
    const save=page.getByRole('button',{name:'Download for offline use'});
    const remove=page.getByRole('button',{name:'Remove offline pack'});
    await page.goto('/study-session');
    await topic.selectOption('numbers');
    await save.click();
    await expect(remove).toBeVisible({timeout:25000});
    await page.getByLabel('CEFR Level').selectOption('A1');
    await expect(remove).toBeEnabled();
    await expect(topic).toBeEnabled();
    const summary = await page.evaluate(async()=>{
        const topic=await caches.open('lingolift-topic-fr-numbers');
        const keys=await topic.keys();
        const responses=await Promise.all(keys.map(key=>topic.match(key)));
        return [keys.length,responses.every(response=>response.headers.get('content-type')==='audio/mpeg')];
    });
    expect(summary[0]).toBeGreaterThan(20);
    expect(summary[1]).toBe(true);
    await context.setOffline(true);
    await page.reload();
    await topic.selectOption('numbers');
    await expect(remove).toBeVisible();
    for(let i=0;i<10;i++){
        await page.getByRole('button',{name:/Hear pronunciation for/}).click();
        await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(i*2+1);
        await page.getByRole('button',{name:'Reveal translation'}).click();
        await page.getByRole('button',{name:'Listen to example'}).click();
        await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(i*2+2);
        if(i===9) break;
        await page.getByRole('button',{name:'Good',exact:true}).click();
    }
    await page.locator('#flashcard-container p [data-pronounce]').last().click();
    await page.getByRole('dialog').getByRole('button',{name:'Slowly'}).click();
    await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(21);
    await page.keyboard.press('Escape');
    await remove.click();
    await expect(save).toBeEnabled();
    expect(await page.evaluate(()=>caches.has('lingolift-topic-fr-numbers'))).toBe(false);
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_vocab')).filter(w=>w.reviewHistory?.length).length)).toBe(9);
});

test('playroom samples and all 16 picture labels work offline with the starter audio',async({page,context})=>{
    await install(page);
    await context.setOffline(true);
    await page.goto('/grow');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await expect(page.locator('.kite-journal .ll-kicker')).toContainText(lang==='fr'?'French':'Spanish');
        await page.locator('.kite-about summary').press('Enter');
        const panel=page.locator('.kite-reports');
        const pictures=panel.getByRole('group',{name:'Choose a playroom word'}).getByRole('button');
        await expect(pictures).toHaveCount(8);
        for (const picture of await pictures.all()) {
            await picture.click();
            const count=await page.evaluate(()=>window.started.length);
            await panel.getByRole('button',{name:'Listen',exact:true}).click();
            await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(count+1);
            expect(await page.evaluate(()=>window.started.at(-1))).toBeGreaterThan(0);
        }
    }
    await expect(page.locator('.kite-word-history')).toHaveCount(0);
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

for(const lang of ['fr','es']) {
    test(lang+' · hear a new picture phrase and its words with only the starter audio offline',async({page,context})=>{
        await install(page);
        await context.setOffline(true);
        await page.getByLabel('Learning language').selectOption(lang);
        const scope=page.locator('.ll-nursery');
        const press=name=>scope.getByRole('button',{name,exact:true}).click();
        const listen=await recordingCheck(page,lang);
        for (const picture of ['ball','milk']) {
            await press(picture);
            await press('Try a phrase');
            await press('Show an example');
            await listen(scope.locator('.phrase-model'),picturePhrase(lang,picture).line,'Listen slowly');
            const word=scope.locator('.phrase-text [data-pronounce]').last();
            await word.click();
            await listen(page.getByRole('dialog'),await word.getAttribute('data-pronounce'));
            await page.keyboard.press('Escape');
            await press('Next');
        }
        await page.goto('/grow');
        const chart=page.locator('.kite-reports');
        await page.locator('.kite-about summary').press('Enter');
        await chart.getByRole('button',{name:'Reports for water'}).click();
        await chart.getByRole('button',{name:'18 to 30 months'}).click();
        const laterListen=await recordingCheck(page,lang);
        await chart.locator('.kite-later button[data-pronounce]').click();
        await laterListen(page.getByRole('dialog'),lang==='fr'?'eau':'agua');
        await page.keyboard.press('Escape');
        await chart.getByRole('button',{name:'Noun and verb'}).click();
        await laterListen(chart.locator('.kite-verb'),wantVerb[lang]);
        await chart.getByRole('button',{name:'Show request'}).click();
        const request=chart.locator('.kite-request');
        await laterListen(request,familyRequest(lang,'water').line,'Listen slowly');
        await request.locator('.request-line [data-pronounce]').last().click();
        await laterListen(page.getByRole('dialog'),lang==='fr'?'l’eau':'agua');
        expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('choose targeted practice offline and keep a one-level round separate',async({page,context})=>{
    const p=await seedMix(page,'fr',{position:0});
    await install(page);
    await context.setOffline(true);
    await page.goto('/practice');
    const plan=page.getByRole('region',{name:'Your next mix'});
    await expect(plan).toContainText('Try A2');
    await expect(plan).toContainText('Try B2');
    await plan.getByRole('link',{name:'Start my mix'}).click();
    await page.locator('.mix-reason summary').click();
    await expect(page.locator('.mix-reason')).toContainText('Spot & repair');
    await page.getByRole('link',{name:'Activities',exact:true}).click();
    await plan.getByRole('link',{name:'B1 only'}).click();
    await page.reload();
    await expect(page.locator('.mix-reason summary')).toContainText('B1 only');
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('lingolift.v1.fr')))).toEqual(p);
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('use the sticker book and verify picture phrases and word sounds in the starter download',async({page,context})=>{
    await install(page);
    await context.setOffline(true);
    await page.goto('/stickers');
    for(const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        const root=cwd();
        const index=JSON.parse(await readFile(root+'/src/learning/data/'+lang+'-speech.json','utf8'));
        const samples=JSON.parse(await readFile(root+'/src/learning/growth/firstReports.json','utf8'));
        const needed=new Set(Object.values(samples[lang].items).map(item=>item.word));
        for(const sentence of [...stickerLines(lang),...pictureLines(lang),...requestLines(lang)]) {
            const line=sentence.toLowerCase();
            needed.add(line);
            for(const {word,next,phrase} of phraseTokens(line)) {
                const sound=analyzeWord(word,lang,next,phrase);
                expect(sound.approximate,word).toBe(false);
                needed.add(word);
                if(sound.link||sound.muted) needed.add(word+' '+next);
            }
        }
        const clips=[];
        for(const text of needed) {
            const [i,offset,size]=index.clips[text];
            if(i<index.core) continue;
            const source=await readFile(root+'/public/speech/'+index.files[i]);
            const hash=createHash('sha256').update(source.subarray(offset,offset+size)).digest('hex');
            clips.push({path:slicePath(index.files[i],offset,size),text,hash});
        }
        // Read what was installed before the first visit to the game.
        const wrong=await page.evaluate(async items=>{
            const failed=[];
            for(const {text,path,hash} of items) {
                const file=await caches.match(path,{ignoreSearch:true});
                if(!file) {failed.push(text);continue;}
                const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
                if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==hash) failed.push(text);
            }
            return failed;
        },clips);
        expect(wrong).toEqual([]);
        await playStickerBook(page,lang,async scope=>{
            const before=await page.evaluate(()=>window.started.length);
            await scope.getByRole('button',{name:'Listen',exact:true}).click();
            await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(before+1);
        });
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('pass the device and use the question and clue examples offline in each language',async({page,context})=>{
    await install(page);
    await context.setOffline(true);
    await page.goto('/stickers/together');
    for(const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await playPartnerPage(page,lang,async scope=>{
            const before=await page.evaluate(()=>window.started.length);
            await scope.getByRole('button',{name:'Listen slowly'}).click();
            await expect.poll(()=>page.evaluate(()=>window.started.length)).toBe(before+1);
        });
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

for (const lang of ['fr','es']) {
    test(lang+' · play spelling comparisons before downloading a language offline',async({page,context})=>{
        await page.setViewportSize({width:375,height:810});
        await install(page);
        await context.setOffline(true);
        await page.goto('/grow');
        await page.getByLabel('Learning language').selectOption(lang);
        await page.locator('.kite-about summary').click();
        await page.getByRole('button',{name:'18 to 30 months'}).click();
        await listenToComparisons(page,lang,await recordingCheck(page,lang));
        // The second voice deliberately uses a complete carrier phrase in Spanish.
        if (lang==='es') {
            const chart=page.locator('.kite-reports');
            for (const name of ['Reports for apple','Try a phrase','Show an example']) {
                await chart.getByRole('button',{name,exact:true}).click();
            }
        }
        const word=lang==='fr'?'ton':'una';
        await page.locator('.phrase-text [data-pronounce="'+word+'"]').click();
        const other=await recordingCheck(page,lang,true);
        await other(page.getByRole('dialog'),lang==='fr'?'ton':'La palabra es una.','Second voice');
        expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('compare four French and two Spanish readings of x after installing only the starter audio',async({page,context})=>{
    await page.setViewportSize({width:360,height:720});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await compareX(page,lang,await recordingCheck(page,lang));
        if(lang==='fr') await compareNumbers(page,{listen:await recordingCheck(page,lang)});
        await predict(page,lang,{listen:await recordingCheck(page,lang),all:true});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('try both sound walks after installing only the starter packs',async({page,context})=>{
    await page.setViewportSize({width:390,height:844});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await firstStop(page,lang,await recordingCheck(page,lang));
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('use the new message and compare the dotted vowels offline with just the starter clips',async({page,context})=>{
    await page.setViewportSize({width:360,height:780});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        const listen=await recordingCheck(page,lang);
        await pickOrder(page,lang,listen);
        await hearPair(page,lang,listen);
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('hear the two n positions and a new lip position offline with starter audio',async({page,context})=>{
    await page.setViewportSize({width:360,height:720});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds');
    await page.getByLabel('Learning language').selectOption('es');
    const listen=await recordingCheck(page,'es');
    const lookup=page.locator('.ll-lookup');
    await compareNasals(lookup,listen);
    await tryNunca(lookup,{listen,answer:'First n'});
    await lookupWord(lookup,'nunca');
    await listen(lookup,'nunca');
    await lookupWord(lookup,'enviar');
    await lookup.locator('.pair').filter({has:page.getByText('/n/',{exact:true})}).click();
    await expect(lookup.locator('.sound-tip')).toContainText('[m]');
    await listen(lookup.locator('.sound-comparisons'),'conviene','conviene');
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('the French dictionary opens on a first search made completely offline',async({page,context})=>{
    await page.setViewportSize({width:360,height:740});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds');
    await useFrenchList(page.locator('.ll-lookup'));
    await page.reload();
    await useFrenchList(page.locator('.ll-lookup'));
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('reserve backstage passes, ask for clarification and write both notes on a first offline visit',async({page,context})=>{
    await page.setViewportSize({width:360,height:760});
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds/rehearsal');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await hearCall(page,lang,await recordingCheck(page,lang));
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('an offline guest can ask for a bike, ticket or ride with all comparisons installed',async({page,context})=>{
    await page.setViewportSize({width:360,height:740});
    await install(page);
    await context.setOffline(true);
    for (const lang of ['fr','es']) {
        await page.goto('/sounds');
        await page.getByLabel('Learning language').selectOption(lang);
        await checkWords(page.locator('.ll-lookup'),lang,await recordingCheck(page,lang));
        await page.goto('/sounds/travel');
        await helpGuest(page,lang,{listen:await recordingCheck(page,lang),inspect:true});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('fill both versions of the photo album on a first offline visit',async({page,context})=>{
    test.setTimeout(120_000);
    await install(page);
    await page.goto('/sounds');
    await page.getByRole('button',{name:/Save audio/}).click();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible({timeout:30000});
    const before = await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'));
    await context.setOffline(true);
    await page.goto('/game/culture-quest');
    const listen = await recordingCheck(page,'fr');
    const first=await fillAlbum(page,listen);
    await page.getByRole('button',{name:'Try five different requests'}).click();
    const other=await fillAlbum(page,listen,false);
    expect(first.every((label,i)=>label!==other[i])).toBe(true);
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'))).toBe(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('hear both voices in every Pierre conversation on the first offline visit',async({page,context})=>{
    test.setTimeout(120_000);
    await install(page);
    await page.goto('/sounds');
    await page.getByRole('button',{name:/Save audio/}).click();
    await expect(page.getByText('Audio saved',{exact:true})).toBeVisible({timeout:30000});
    const before = await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'));
    await context.setOffline(true);
    await page.goto('/game/sentence-builder/pierre');
    const voices=await dayVoices(page);
    for(const stop of stops) {
        await playStop(page,stop,voices,{typing:true,review:stop.id==='cafe'});
        await page.getByRole('button',{name:'All three stops'}).click();
    }
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'))).toBe(before);
    expect(await page.pageErrors()).toEqual([]);
});

test('answer Mum about both pages on a first offline visit in both languages',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    await context.setOffline(true);
    await page.reload();
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await shareBook(page,lang,{listen:await recordingCheck(page,lang),repair:true});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('read private text and play the first recorded passages on an initial offline visit',async({page,context})=>{
    await install(page);
    await context.setOffline(true);
    await page.goto('/sounds/read');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await playReader(page,lang,{listen:await recordingCheck(page,lang)});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('give clues and correct Lina on a first offline visit to the garden',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/garden');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await findToy(page,lang,{listen:await recordingCheck(page,lang),examples:true});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('find the missing kite and play Sam’s update on a first offline visit',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/picnic/kite');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await returnKite(page,lang,{models:true,listen:await recordingCheck(page,lang)});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('inspect the story ages and hear a future line before going online',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/');
    for (const lang of ['fr','es']) {
        await page.getByLabel('Learning language').selectOption(lang);
        await previewGrowth(page,lang,{listen:await recordingCheck(page,lang)});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('arrange a book collection with a partner and alone after a fresh install',async({page,context})=>{
    test.setTimeout(120_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/book-exchange');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        await exchange(page,lang,{pair:lang==='es',full:true,listen:await recordingCheck(page,lang)});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('hear both versions of all three French sentence trees after a fresh install',async({page,context})=>{
    test.setTimeout(90_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/lab/sentence-blueprint');
    const listen=await recordingCheck(page,'fr');
    for(const i of [0,1,2]) await changeLine(page,i,{listen});
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

test('first offline visit to Lantern Night keeps the plans covered and plays the two corrections',async({page,context})=>{
    test.setTimeout(120_000);
    await install(page);
    await context.setOffline(true);
    await page.goto('/lantern-night');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        await lantern(page,lang,{code:lang==='fr'?'D':'A',listen:await recordingCheck(page,lang)});
    }
    expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
    expect(await page.pageErrors()).toEqual([]);
});

// The install must work without pulling down a second copy of the game.
// An installed worker must still allow a requested attachment to leave the app.
test('download the portable games on request after installation', async ({page,context})=>{
    const requested = [];
    context.on('request',r=>{if(new URL(r.url()).pathname.startsWith('/downloads/'))requested.push(r.url())});
    await install(page);
    await page.goto('/progress#offline-games');
    const card=page.locator('#offline-games');
    await expect(card).toBeFocused();
    await expect(card.getByRole('link')).toHaveCount(2);
    expect(requested).toEqual([]);
    const inCache=()=>page.evaluate(async()=>{
        const cachesByName=await Promise.all((await caches.keys()).map(key=>caches.open(key)));
        const urls=(await Promise.all(cachesByName.map(c=>c.keys()))).flat();
        return urls.filter(r=>new URL(r.url).pathname.startsWith('/downloads/')).map(r=>r.url);
    });
    expect(await inCache()).toEqual([]);
    await context.setOffline(true);
    await expect(card.getByRole('link')).toHaveCount(0);
    await expect(card.getByRole('status')).toContainText('Connect to download');
    await context.setOffline(false);
    for(const [label,name] of [['Download games','LingoLift-three-games.html'],['Get the optional sheet','LingoLift-one-turn.html']]){
        const link=card.getByRole('link',{name:label,exact:true});
        await expect(link).toHaveAttribute('href','/downloads/'+name);
        await expect(link).toHaveAttribute('download',name);
        const [file]=await Promise.all([page.waitForEvent('download'),link.click()]);
        expect(file.suggestedFilename()).toBe(name);
        const actual=await readFile(await file.path());
        const expected=await readFile('dist/downloads/'+name);
        expect(actual.equals(expected)).toBe(true);
        expect(actual.toString('utf8')).toContain('Content-Security-Policy');
    }
    await expect(page).toHaveURL(/\/progress#offline-games$/);
    expect(await inCache()).toEqual([]);
});

test('the installed bookshop, scheduled reviews, discussions and bakery work without a voice server', async ({ page, context }) => {
    await install(page);
    const button = name => page.getByRole('button', { name, exact: true });
    const chapter = '/librairie/tasse-bleue';
    await page.goto(chapter);
    await button('Listen to paragraph 1').click();
    await expect.poll(() => page.evaluate(() => window.started.length)).toBe(1);
    await context.setOffline(true);
    await page.reload();
    await button('Listen to paragraph 1').click();
    await expect.poll(() => page.evaluate(() => window.started.length)).toBe(1);
    await button('Stop paragraph 1').click();
    const word = page.locator('.book-lines [data-pronounce="tasse"]').first();
    await word.click();
    await button('Add to SRS').click();
    await page.keyboard.press('Escape');
    await expect(word).toHaveAttribute('data-word-state', 'due');
    await page.getByRole('link', { name: 'Discuss This Chapter' }).click();
    await button('Live voice').click();
    await expect(page.locator('.voice-panel')).toContainText('needs a connection');
    await button('Back to practice').click();
    await page.getByLabel('Your reply in French').fill('Paul arrive.');
    await button('Compare replies').click();
    await expect(page.locator('.guided-model')).toContainText('Le frère de Rose');
    await page.goto('/game/voice-call?scene=bakery');
    await button('un croissant').click();
    await expect(page.locator('.counter-selection')).toContainText('a croissant');
    await expect(page.getByLabel('Reply in French')).toBeVisible();
    await page.goto(chapter);
    await expect(word).toHaveAttribute('data-word-state', 'due');
    expect(await page.evaluate(async () => !!await caches.match('/api/realtime-session'))).toBe(false);
});
