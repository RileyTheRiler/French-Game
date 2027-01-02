import assert from 'node:assert/strict';
import { appendFile, readFile } from 'node:fs/promises';
import { gamesFile, sheetFile, downloadPath } from '../src/learning/portable.js';
import { comparisonPath } from '../src/learning/speechPacks.js';
import { hearCall } from '../e2e/rehearsal.js';
import { shareBook } from '../e2e/family.js';
import { previewGrowth } from '../e2e/preview-growth.js';
import { predict } from '../e2e/prediction.js';
import { changeLine } from '../e2e/syntax.js';
import { sayChange } from '../e2e/corrections.js';
import { tryNunca } from '../e2e/letter-position.js';
import { compareNumbers } from '../e2e/number-sounds.js';
import { lantern } from '../e2e/lantern.js';
import { exchange } from '../e2e/exchange.js';
import { returnKite } from '../e2e/return-kite.js';
import { findToy } from '../e2e/garden.js';
import { playReader } from '../e2e/passage.js';
import { startDay } from '../e2e/pierre.js';
import { helpLina } from '../e2e/album.js';
import { readBook } from '../e2e/six-stories.js';
import { STORIES } from '../src/data/stories.js';
import { checkWords, helpGuest } from '../e2e/travel.js';
import { useFrenchList } from '../e2e/french-list.js';
import { pickOrder } from '../e2e/order.js';
import { firstStop } from '../e2e/walk-through.js';
import { compareX } from '../e2e/compare-x.js';
import { recordingCheck } from './recording-check.mjs';
import { checkFrenchLibrary, checkVoiceEndpoint } from './verify-library.mjs';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from '@playwright/test';
import { GRAMMAR_DRILLS, grammarExamples } from '../src/data/grammar.js';
import { sentences } from '../src/systems/ExerciseGenerator.js';
import { french } from '../src/learning/data/fr.js';
import { playPartnerPage, playStickerBook } from '../e2e/stickers.js';
import { askForWater, useLaterSample } from '../e2e/first-requests.js';
import { enlargeText, findBird } from '../e2e/reading.js';

const repository = 'RileyTheRiler/French-Game';
const team = 'rileys-projects-5252c03b';
const sha = process.env.GITHUB_SHA;
const production = process.argv.includes('--production');

async function github(path) {
    const response = await fetch('https://api.github.com/repos/' + repository + path, {
        headers: process.env.GH_TOKEN ? { Authorization: 'Bearer ' + process.env.GH_TOKEN } : {},
        redirect: 'error', signal: AbortSignal.timeout(15000)
    });
    assert.equal(response.status, 200, 'Deployment lookup failed');
    return response.json();
}

async function deploymentURL() {
    assert.equal(process.env.GITHUB_REPOSITORY, repository);
    assert.equal(process.env.GITHUB_REF, 'refs/heads/main');
    assert.match(sha, /^[0-9a-f]{40}$/);
    for (let index = 0; index < 24; index++) {
        const deployments = await github('/deployments?environment=Production&sha=' + sha);
        const deploy = deployments.find(item => item.creator?.login === 'vercel[bot]' && item.sha === sha);
        if (deploy) {
            const [status] = await github('/deployments/' + deploy.id + '/statuses');
            if (status?.state === 'success') {
                const url = new URL(status.environment_url);
                assert.equal(url.protocol, 'https:');
                assert.match(url.host, new RegExp('^french-game-[a-z0-9]+-' + team + '\\.vercel\\.app$'));
                console.log('Vercel deployment', deploy.id, url.origin);
                return url.origin;
            }
            if (['error', 'failure'].includes(status?.state)) throw new Error('Production deployment failed');
        }
        await wait(5000);
    }
    throw new Error('No successful production deployment for ' + sha);
}

const canonical = 'https://french-game-beryl.vercel.app';

async function publicURL() {
    const port = Number(process.argv.find(arg=>arg.startsWith('--port='))?.slice(7) ?? 4173);
    assert(Number.isInteger(port) && port>0 && port<=65535,'Specify a local port between 1 and 65535');
    const address = production ? canonical : 'http://localhost:'+port;
    const response = await fetch(address + '/manifest.webmanifest', {
        redirect: 'manual', signal: AbortSignal.timeout(15000)
    });
    assert.equal(response.status, 200, 'Manifest at ' + address + ' returned ' + response.status);
    const manifest = await response.json();
    assert.equal(manifest.short_name, 'LingoLift');
    assert.match(manifest.name, /Spanish/);
    if (production) {
        const release = await fetch(address + '/release.json', { redirect: 'error', signal: AbortSignal.timeout(15000) });
        assert.equal(release.status, 200, 'Production version check returned ' + release.status);
        assert.match(release.headers.get('content-type') ?? '', /json/, 'Missing production version marker');
        assert.equal((await release.json()).commit, sha, 'The public address has a different build');
        console.log('Confirmed production alias for commit', sha);
        await checkVoiceEndpoint(address);
    }
    // The browser walk below deliberately bypasses the service worker.
    // Verify every comparison pack used by a new installation, so
    // a fallback page at a missing asset URL cannot pass with HTTP 200.
    const index=await readFile(new URL('../dist'+comparisonPath,import.meta.url));
    const first=JSON.parse(index);
    const files=[first,...first.additions].map(group=>group.file);
    for(const file of files) assert.match(file,/^\/speech\/comparisons-[a-f0-9]{12}\.bin$/);
    for(const path of [comparisonPath,...files]) {
        const expected=path===comparisonPath ? index : await readFile(new URL('../dist'+path,import.meta.url));
        const source=await fetch(address+path,{redirect:'error',signal:AbortSignal.timeout(15000)});
        assert.equal(source.status,200,'Missing '+path);
        assert(expected.equals(new Uint8Array(await source.arrayBuffer())),'Unexpected comparison data in '+path);
    }
    console.log('The installed spelling examples match the build.');
    // Downloads are separate from the installation. A navigation fallback
    // with status 200 or a file from a different release would both be broken.
    for(const name of [gamesFile,sheetFile]) {
        const path=downloadPath(name);
        const source=await fetch(address+path,{redirect:'error',signal:AbortSignal.timeout(30000)});
        assert.equal(source.status,200,'Missing '+name);
        if(production) {
            assert.equal(source.headers.get('content-disposition'),'attachment; filename="'+name+'"');
        }
        const expected=await readFile(new URL('../dist'+path,import.meta.url));
        assert(expected.equals(new Uint8Array(await source.arrayBuffer())),'Unexpected download for '+name);
    }
    console.log('Both offline files match the build.');
    return address;
}

async function playScene(page) {
    await page.getByRole('button', { name:'Play scene', exact:true }).click();
    await page.waitForFunction(() => {
        const track = document.querySelector('.scene-window audio');
        return track?.duration > 10 && track.currentTime > 0.05;
    });
}

async function playRestaurantModel(page) {
    await page.goto('/practice');
    await page.getByLabel('Learning language').selectOption('fr');
    await page.getByRole('group',{name:'French practice level'}).getByRole('button',{name:'B1'}).click();
    await page.locator('.ll-mode[href="/practice/verbs"]').click();
    // Shuffling is part of ordinary play. Finish all four forms to exercise
    // the elision in the restaurant request without seeding a profile.
    const remaining = new Map(french.filter(unit=>unit.level==='B1').map(unit=>[unit.id+'-verbs-0',unit]));
    assert(remaining.has('restaurant-verbs-0'));
    while (remaining.size) {
        const input = page.locator('#response');
        await input.waitFor();
        const id = await page.locator('.ll-round').getAttribute('data-card');
        const unit = remaining.get(id);
        assert(unit, 'Expected a different B1 French verb card');
        remaining.delete(id);
        await input.fill(unit.verb[2]);
        await page.getByRole('button',{name:'Check',exact:true}).click();
        const solution = page.locator('.ll-feedback[data-result=correct] .ll-solution');
        await solution.waitFor();
        if (unit.id==='restaurant') {
            await solution.filter({hasText:'J’aimerais savoir si ce plat contient du lait.'}).waitFor();
            await page.evaluate(() => {
                const play = HTMLMediaElement.prototype.play;
                HTMLMediaElement.prototype.play = async function () {
                    await play.call(this);
                    if (this.src.startsWith('blob:') && this.duration > 1.5) window.requestPlayed = true;
                };
            });
            await solution.getByRole('button',{name:'Listen',exact:true}).click();
            await page.waitForFunction(()=>window.requestPlayed);
            await solution.locator('[data-pronounce="J’aimerais"]').click();
            await page.getByRole('dialog').locator('.sound-heading').filter({hasText:'ʒ'}).waitFor();
            await page.keyboard.press('Escape');
        }
        await page.getByRole('button',{name:remaining.size ? 'Next' : 'See results',exact:true}).click();
    }
    await page.getByRole('heading',{name:'Practice complete'}).waitFor();
}

async function checkFrenchEndings(page) {
    await page.goto('/sounds');
    const listen=await recordingCheck(page,'fr');
    await compareX(page,'fr',listen);
    await compareNumbers(page,{listen});
    await predict(page,'fr',{listen});
    await pickOrder(page,'fr',listen);
    await firstStop(page,'fr',listen);
    const examples=page.locator('.ll-examples');
    const guide=page.getByRole('dialog');
    for (const [word,index,ipa,pair] of [
        ['Sans',0,'/sɑ̃/','Sans sucre'], ['Sans',1,'/sɑ̃z/','Sans alcool'],
        ['Trois',0,'/tʁwaz/','trois heures'], ['heures',0,'/œʁ/','heures et']
    ]) {
        await examples.locator('[data-pronounce="'+word+'"]').nth(index).click();
        await guide.locator('.sound-heading .ipa').filter({hasText:ipa}).waitFor();
        await listen(guide,pair);
        await listen(guide,pair,'Slowly');
        await listen(guide,word,'Word alone');
        await page.keyboard.press('Escape');
    }
    await listen(examples.locator('div').filter({has:page.locator('[data-pronounce="Trois"]')}),'Trois heures et demie.');
    const endings=page.locator('.ll-endings');
    await listen(endings.getByRole('group',{name:'Word 1'}),'soleil');
    await listen(endings.getByRole('group',{name:'Word 2'}),'bouteille');
    await endings.getByRole('button',{name:'Same',exact:true}).click();
    await endings.locator('.ending-result').filter({hasText:'Yes. Both end in /j/.'}).waitFor();
    assert.deepEqual(await endings.locator('.ending-sound b').allTextContents(),['il','ill']);
    await endings.locator('summary').click();
    await listen(endings.locator('.ending-context'),'Le soleil est jaune.');
    await endings.locator('.ending-duo [data-pronounce="soleil"]').click();
    const tile=page.getByRole('dialog').locator('.pair').last();
    assert.equal(await tile.locator('b').textContent(),'il');
    assert.equal(await tile.locator('.ipa').textContent(),'/j/');
    await page.keyboard.press('Escape');
    for (const [word,ipa] of [['convainc','/kɔ̃vɛ̃/'],['convaincre','/kɔ̃vɛ̃kʁ/']]) {
        await page.locator('.ll-examples [data-pronounce="'+word+'"]').click();
        const dialog=page.getByRole('dialog');
        await dialog.locator('.sound-heading .ipa').filter({hasText:ipa}).waitFor();
        await listen(dialog,word);
        await page.keyboard.press('Escape');
    }
}

async function checkSpanishStress(page) {
    await page.goto('/meet/making_plans');
    const reply = page.getByLabel('Reply in Spanish');
    await reply.fill('Todavía no sé. ¿Tienes algún plan?');
    await reply.press('Enter');
    const line = page.locator('.town-line');
    const noun = line.locator('[data-pronounce="pícnic"]');
    await noun.waitFor();
    const listen = await recordingCheck(page,'es');
    await listen(page,await line.textContent());
    await noun.click();
    const dialog = page.getByRole('dialog');
    await dialog.locator('.sound-heading .ipa').filter({hasText:'/ˈpiknik/'}).waitFor();
    assert.equal(await dialog.locator('[data-stress=true] b').textContent(),'í');
    await listen(dialog,'pícnic');
    await page.keyboard.press('Escape');
}

async function checkSpanishVowels(page) {
    await page.goto('/sounds');
    const trip=page.getByRole('region',{name:'A day by the river'});
    const listen=await recordingCheck(page,'es');
    const stops=[
        ['Station','vía','/ˈbia/','viaje','/ˈbjaxe/','De la vía dos. ¡Buen viaje!'],
        ['Town','río','/ˈrio/','barrio','/ˈbarjo/','Cruza el barrio y sigue todo recto.'],
        ['River','día','/ˈdia/','diez','/djes/','Podemos quedarnos hasta las diez.']
    ];
    for (const [stop,first,firstIPA,second,secondIPA,reply] of stops) {
        await trip.getByRole('button',{name:stop,exact:true}).click();
        for(const [word,ipa,letter,sound] of [[first,firstIPA,'í','/i/'],[second,secondIPA,'i','/j/']]) {
            await trip.locator('strong [data-pronounce="'+word+'"]').click();
            const dialog=page.getByRole('dialog');
            await dialog.locator('.sound-heading .ipa').filter({hasText:ipa}).waitFor();
            const syllables=await trip.locator('.ll-river-syllables[data-pronounce="'+word+'"] span').textContent();
            assert.equal(await dialog.locator('.sound-vowels strong').textContent(),syllables);
            const tile=dialog.locator('.pair').filter({has:page.getByText(letter,{exact:true})});
            assert.equal(await tile.locator('.ipa').textContent(),sound);
            await listen(dialog,word);
            await page.keyboard.press('Escape');
        }
        await listen(trip.getByRole('group',{name:reply,exact:true}),reply);
    }
    const lookup=page.locator('.ll-lookup');
    await lookup.getByRole('textbox').fill('pingüino');
    await lookup.getByRole('textbox').press('Enter');
    for(const [position,cue,example] of [['first','[ŋ]','cinco'],['second','ridge','noche']]) {
        await lookup.getByRole('button',{name:'Show the '+position+' n',exact:true}).click();
        await lookup.locator('.sound-tip').filter({hasText:cue}).waitFor();
        await listen(lookup.locator('.sound-comparisons'),example,example);
    }
    await tryNunca(lookup,{listen});
    for (const word of ['hoy','voy','soy','doy','estoy','muy','ley']) {
        await lookup.getByRole('textbox').fill(word);
        await lookup.getByRole('textbox').press('Enter');
        await lookup.locator('.sound-vowels').filter({hasText:'final y'}).waitFor();
        await listen(lookup,word);
    }
}

async function checkSpanishAlternatives(page) {
    // The first mission card has an accepted variant that shifts the stress.
    // Use the ordinary interface to check scoring and both recorded forms.
    await page.goto('/mission/reviewer');
    await page.getByRole('button',{name:'Start mission',exact:true}).click();
    const answer=page.getByRole('textbox');
    await answer.fill('Una litote.');
    await answer.press('Enter');
    const correct=page.locator('.ll-feedback[data-result=correct]');
    const match=correct.locator('.ll-solution');
    await match.locator('p').filter({hasText:'una litote'}).waitFor();
    await correct.locator('.ll-word-note').filter({hasText:'stress the second'}).waitFor();
    const listen=await recordingCheck(page,'es');
    await listen(match,'una litote');
    await correct.locator('.ll-other-answers summary').click();
    const taught=correct.getByRole('group',{name:'una lítote',exact:true});
    await listen(taught,'una lítote');
    for (const [area,word,vowel] of [[match,'litote','o'],[taught,'lítote','í']]) {
        await area.locator('[data-pronounce="'+word+'"]').click();
        const dialog=page.getByRole('dialog');
        assert.equal(await dialog.locator('[data-stress=true] b').textContent(),vowel);
        await page.keyboard.press('Escape');
    }
}

async function tryFestivalMessage(page) {
    await page.goto('/messages/pharmacy');
    const field = page.getByRole('textbox');
    const check = page.getByRole('button',{name:'Check draft'});
    await field.fill('Si, me duelen los pies.');
    await check.click();
    await page.locator('#fm-feedback').filter({ hasText:'Check the accents' }).waitFor();
    await field.fill('Sí, me duelen los pies.');
    await check.click();
    await page.locator('.fm-comparison').filter({hasText:'First draft differed in spelling'}).waitFor();
    await page.locator('.fm-answer').filter({hasText:'Te traigo una silla.'}).waitFor();
    await page.evaluate(()=>{
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = async function(){
            await play.call(this);
            if (this.src.startsWith('blob:') && this.duration > 0.3) window.messageHeard = true;
        };
    });
    await page.getByRole('button',{name:'Listen slowly'}).click();
    await page.waitForFunction(()=>window.messageHeard);
    await page.goto('/progress');
    await page.getByRole('heading',{name:'After a day'}).waitFor();
    await page.getByRole('button',{name:'A2',exact:true}).click();
    await page.getByRole('region',{name:'Festival messages'}).filter({hasText:'Spelling to check'}).waitFor();
    await page.getByRole('button',{name:'A1',exact:true}).click();
    await page.getByRole('link',{name:'How practice works'}).click();
    await page.getByRole('heading',{name:'How practice works'}).waitFor();
    await page.locator('summary').filter({hasText:'Read for a reason'}).click();
    await page.getByRole('link',{name:/Vajjala/}).waitFor();
    await page.getByRole('link',{name:'Try reading'}).click();
    await page.locator('.ll-question .ll-choice').first().click();
    await page.locator('.ll-reread summary').click();
    await page.locator('.ll-reread .ll-choice').first().click();
    await page.locator('.ll-reread blockquote [data-pronounce]').first().waitFor();
    await page.goto('/mastery');
    await page.getByRole('heading',{name:'Vocabulary practice'}).waitFor();
    await page.getByRole('link',{name:'Your practice plan'}).click();
    await page.getByRole('link',{name:'Review suggested cards'}).waitFor();
}

async function tryFestivalRelay(page) {
    await page.goto('/relay/picnic');
    const click=name=>page.getByRole('button',{name,exact:true}).click();
    await click('Play solo');
    await click('Show text');
    const first=await page.locator('.relay-transcript').innerText();
    const question=/sándwich/i.test(first)?'¿Y para tomar?':'¿Cuántos sándwiches quiere?';
    await page.locator('.relay-question').filter({hasText:question}).getByRole('button',{name:'Ask',exact:true}).click();
    await click('Show text');
    const message=(await page.locator('.relay-transcript').allTextContents()).join(' ');
    assert.match(message,/Quisiera (un sándwich|dos sándwiches)/i);
    assert.match(message,/Agua|Jugo de manzana/i);
    await click('Pack a tray');
    const count=/dos sándwiches/i.test(message)?'Dos sándwiches':'Un sándwich';
    const drink=/agua/i.test(message)?'Agua':'Jugo de manzana';
    await page.locator('.relay-action').filter({hasText:count}).filter({hasText:drink}).click();
    await page.getByRole('heading',{name:'Request delivered'}).waitFor();
}

async function tryGrammarLesson(page) {
    await page.goto('/lessons?topic=questions');
    const press = name => page.getByRole('button',{name,exact:true}).click();
    await press('Next section');
    await press('Next section');
    await press('Practise the forms');
    await page.locator('#response').fill('Donde');
    await press('Check');
    await page.locator('.gl-tip').filter({hasText:'Check the accents'}).waitFor();
    await page.locator('#response').fill('Dónde');
    await press('Check');
    await page.getByRole('heading',{name:'You revised it'}).waitFor();
    await page.goto('/grammar-deep-dive?topic=subjunctive');
    await press('Next section');
    await press('Next section');
    await page.locator('.gl-model').last().getByRole('button',{name:'qu’ils',exact:true}).last().click();
    await page.locator('.sound-heading').filter({hasText:'/kilz/'}).waitFor();
}

async function tryPicnic(page) {
    await page.goto('/');
    await page.locator('.ll-picnic-call').click();
    const listen=await recordingCheck(page,'es');
    const chat=page.locator('.pc-chat');
    const say=async(text,name)=>{
        await page.locator('#pc-message').fill(text);
        await chat.getByRole('button',{name,exact:true}).click();
    };
    await listen(chat.locator('.pc-speech'),'¡Está lloviendo! Yo llevo la comida. ¿Dónde nos vemos?');
    await chat.locator('.pc-choice .ll-btn').first().click();
    await chat.getByRole('button',{name:'Write to Lina'}).click();
    await say('Nos juntamos en el mercado','Send to Lina');
    await listen(chat.locator('.pc-speech'),'¿A qué hora?');
    await say('A las cinco','Send to Lina');
    await chat.locator('.pc-choice .ll-btn').filter({hasText:'Sí, así es.'}).click();
    await chat.getByRole('button',{name:'Read Sam’s message'}).waitFor();
    await page.reload();
    await chat.getByRole('button',{name:'Read Sam’s message'}).click();
    await say('A las cinco, no en la biblioteca, sino en el mercado.','Send to Sam');
    await page.locator('.pc-grid[data-phase="done"]').waitFor();
    const final=await recordingCheck(page,'es');
    await final(chat.locator('.pc-speech').first(),'¡Gracias! Leo ya llegó a casa.');
    await sayChange(page,'es',{target:{place:'market',time:'five'},original:{place:'library',time:'five'},change:'place'},{listen:final});
    await page.getByLabel('Learning language').selectOption('fr');
    await page.locator('.pc-grid[data-phase="ask"]').waitFor();
    await page.getByLabel('Learning language').selectOption('es');
    await page.locator('.pc-grid[data-phase="done"]').waitFor();
}

async function tryGrowingUp(page) {
    const click=name=>page.getByRole('button',{name,exact:true}).click();
    // Start from the Spanish playroom. No seeded learner state.
    const names=['ball','milk','water','apple','cat'];
    for(const [i,name] of names.entries()) {
        await click(name);
        assert.equal(await page.locator('.ll-crawler .character').getAttribute('data-pose'),
            ['reach','crawl','crawl','stand','walk'][i]);
        await click(i===4?'Go outside':'Next');
    }
    await page.locator('.ll-kite-invite').click();
    await page.locator('.kite-turn').waitFor();
    const listen=await recordingCheck(page,'es');
    await listen(page.locator('.kite-speaker'),'¿Ves el gato?');
    await click('cat');
    await click('Next turn');
    await page.locator('.kite-turn .ll-choice').filter({hasText:'¡Hola!'}).click();
    await click('Next turn');
    await click('mamá');
    await click('Check');
    await click('Next turn');
    await page.locator('#response').fill('Agua');
    await click('Check');
    await page.locator('.kite-after').filter({hasText:'18–24 months'}).waitFor();
    await listen(page.locator('.kite-example').last(),'¿Quieres agua? ¡Toma!');
    await page.reload();
    await page.getByRole('link',{name:'Growth journal',exact:true}).click();
    const journal=page.locator('.kite-journal');
    await useLaterSample(page,'es',await recordingCheck(page,'es'));
    await page.getByLabel('Learning language').selectOption('fr');
    await useLaterSample(page,'fr',await recordingCheck(page,'fr'));
    await page.getByLabel('Learning language').selectOption('es');
    await journal.locator('.ll-kicker').filter({hasText:'Spanish'}).waitFor();
    await page.getByRole('link',{name:'Play in the park'}).click();
    await page.locator('.mp-park[data-move="more"]').waitFor();
    const replay=await recordingCheck(page,'es');
    await replay(page.locator('.mp-line'),'¡Mi osito!');
    await page.locator('.mp-park[data-run="1"]').waitFor();
    await page.getByLabel('Learning language').selectOption('fr');
    await page.locator('.mp-park[data-move="reach"]').waitFor();
    const french=await recordingCheck(page,'fr');
    await french(page.locator('.mp-line'),'Tu vois le ballon ?');
    await page.getByLabel('Learning language').selectOption('es');
    await page.locator('.mp-park[data-move="more"]').waitFor();
    await askForWater(page);
    const request=await recordingCheck(page,'es');
    const card=page.locator('.kite-success');
    await card.locator('.kite-difference').filter({hasText:'verb ending'}).waitFor();
    await request(card.locator('.kite-matched'),'Yo quiero agua.');
    await request(card.locator('.kite-example').nth(1),'Quiero agua.');
    await request(card.locator('.kite-example').last(),'¿Quieres agua? Aquí tienes tu vaso.');
}

async function tryDailyMix(page) {
    // Use the regular controls in a new browser profile. Three different
    // missed corrections should only adjust this activity.
    await page.goto('/practice');
    const button = name=>page.getByRole('button',{name,exact:true});
    await button('B1').click();
    await page.goto('/practice/fix');
    for (let n=0; n<3; n++) {
        await page.locator('#response').fill('x');
        await button('Check').click();
        await page.locator('.ll-feedback[data-result="missed"]').waitFor();
        await button('Next').click();
    }
    await page.getByRole('link',{name:'Activities',exact:true}).click();
    const plan=page.getByRole('region',{name:'Your next mix'});
    await plan.getByText('Try A2',{exact:true}).waitFor();
    assert.equal(await page.locator('.ll-suggest').getAttribute('href'),'/practice/fix');
    await plan.getByRole('link',{name:'Start my mix'}).click();
    await page.locator('.mix-reason summary').click();
    await page.locator('.mix-reason').filter({hasText:'0 of 3 correct at B1'}).waitFor();
    await page.locator('.ll-round-top').filter({hasText:'French · A2'}).waitFor();
    await page.getByRole('link',{name:'Activities',exact:true}).click();
    await plan.getByRole('link',{name:'B1 only'}).click();
    await page.locator('.mix-reason summary').filter({hasText:'B1 only'}).waitFor();
    await page.locator('.ll-round-top').filter({hasText:'French · B1'}).waitFor();
}

async function checkGame(baseURL) {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    try {
        await checkFrenchLibrary(browser, baseURL);
        const page = await browser.newPage({ baseURL, viewport: { width: 375, height: 812 },
            reducedMotion: 'reduce', serviceWorkers: 'block' });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.setDefaultTimeout(15000);
        await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }));
        await page.goto('/');
        await page.getByRole('heading', { name: 'The playroom' }).waitFor();
        await page.getByRole('button', { name: 'ball', exact: true }).click();
        assert.equal(await page.getByRole('progressbar').getAttribute('aria-valuenow'), '1');
        await checkFrenchEndings(page);
        await page.goto('/sounds');
        await useFrenchList(page.locator('.ll-lookup'));
        for (const lang of ['fr','es']) {
            await page.getByLabel('Learning language').selectOption(lang);
            await checkWords(page.locator('.ll-lookup'),lang,await recordingCheck(page,lang));
            await page.getByRole('link',{name:'Travel desk'}).click();
            await helpGuest(page,lang,{listen:await recordingCheck(page,lang),inspect:true});
            await page.locator('.trip-page .cast-top a').click();
        }
        await page.getByRole('link',{name:'Backstage passes'}).click();
        for (const lang of ['fr','es']){
            await page.getByLabel('Learning language').selectOption(lang);
            await hearCall(page,lang,await recordingCheck(page,lang));
        }
        await page.getByLabel('Learning language').selectOption('fr');
        await page.goto('/');
        await page.getByLabel('Learning language').selectOption('es');
        await page.getByText('la pelota', { exact: true }).waitFor();
        await page.locator('.ll-map-link').click();
        await page.getByRole('heading', { name: 'Villa Sol map' }).waitFor();
        await page.locator('.map-pin').nth(2).click();
        await page.locator('.map-name').filter({hasText:'Mercado'}).waitFor();
        await page.locator('.map-locked').filter({hasText:'5 more words'}).waitFor();
        await page.getByRole('button', {name:'Continue growing'}).click();
        await page.getByRole('heading', {name:'The playroom'}).waitFor();
        await tryGrowingUp(page);
        await tryPicnic(page);
        await page.goto('/sounds');
        await compareX(page,'es',await recordingCheck(page,'es'));
        await predict(page,'es',{listen:await recordingCheck(page,'es')});
        await pickOrder(page,'es',await recordingCheck(page,'es'));
        await firstStop(page,'es',await recordingCheck(page,'es'));
        await page.getByLabel('Look up a Spanish word').fill('chocolate');
        await page.getByRole('button', { name: 'Show pronunciation' }).click();
        await page.locator('.ll-lookup .pair').first().waitFor();
        await page.goto('/practice/listen');
        await page.getByRole('button', { name: 'Listen', exact: true }).click();
        await page.locator('.ll-choice').first().waitFor();
        assert.equal(await page.locator('.ll-choice').count(), 3);
        await tryFestivalMessage(page);
        await tryGrammarLesson(page);
        await tryFestivalRelay(page);
        await page.goto('/french?studio=writing');
        const studio = page.locator('.studio-scroll');
        await studio.locator('.st-pick').filter({ hasText: 'Introduce Yourself' }).click();
        await studio.getByRole('textbox', { name: 'Your French reply' }).fill('Je suis 22 ans.');
        await studio.getByRole('button', { name: 'Check draft' }).click();
        await studio.getByText('Which verb do you use to give your age?', { exact: true }).waitFor();
        await studio.locator('summary').filter({ hasText: 'Show a suggestion' }).click();
        await studio.locator('.st-change').filter({ hasText: 'J’ai 22 ans' }).waitFor();
        await page.goto('/real-world/slang?group=verlan');
        await page.getByRole('searchbox').fill('chanme');
        await page.getByRole('button',{name:'Play 1 message',exact:true}).click();
        await page.getByRole('button',{name:'Show choices'}).click();
        await page.getByRole('button',{name:'Ses baskets sont super !',exact:true}).click();
        await page.locator('.fu-feedback[data-state="matched"]').waitFor();
        await page.goto('/work?case=medical&task=meeting');
        await page.getByRole('button',{name:'Show replies'}).click();
        await page.locator('.wk-options button.ll-choice').filter({hasText:'a las nueve'}).click();
        await page.getByRole('button',{name:'Next turn'}).click();
        await page.locator('.wk-prompt').filter({hasText:'cita del jueves'}).waitFor();
        await page.goto('/scenes/cafe_order');
        await page.locator('.scene-title').filter({hasText:'Un desayuno en la plaza'}).waitFor();
        await playScene(page);
        await page.getByRole('button', { name:'Check understanding' }).click();
        await page.locator('.ll-choice').filter({hasText:'Con leche'}).click();
        await page.getByRole('button', { name:'Next question' }).waitFor();
        await page.goto('/story/A1');
        await page.locator('.ll-choice').filter({hasText:'In the park'}).click();
        await page.getByRole('button', { name: 'Next', exact:true }).click();
        await page.locator('.story-fork button').filter({hasText:'Cruzar el puente'}).click();
        await page.locator('.ll-passage').filter({hasText:'¿Te puedo ayudar?'}).waitFor();
        await page.locator('.ll-passage [data-pronounce]').first().click();
        const dialog = page.getByRole('dialog');
        await dialog.getByRole('button', { name: 'Next word' }).click();
        await dialog.locator('.pair').first().waitFor();
        await page.keyboard.press('Escape');
        await page.goto('/check-in');
        await page.locator('.ll-check-list .ll-choice').first().click();
        await page.locator('.ll-choice').filter({hasText:'At six'}).click();
        await page.locator('.ll-choice').filter({hasText:'Me llamo Luz.'}).click();
        await page.locator('.ll-choice').filter({hasText:'vivimos'}).click();
        await page.getByRole('button',{name:'I’m not sure'}).click();
        await page.getByRole('heading',{name:'A1 · 3 of 4 correct'}).waitFor();
        await page.locator('.ll-check-reviews summary').click();
        const correction=page.locator('.ll-check-reviews li').last();
        await correction.getByText('Skipped').waitFor();
        await correction.locator('[data-pronounce=tienes]').click();
        await dialog.locator('.pair').first().waitFor();
        await page.keyboard.press('Escape');
        await page.goto('/sounds/practice?focus=k_g&voices=mixed');
        await page.locator('.contrast-speakers').filter({hasText:'Voice B'}).waitFor();
        await page.locator('.contrast-round').filter({hasText:'La palabra es'}).waitFor();
        await page.getByRole('button', { name: 'Hear the word' }).click();
        await page.locator('.contrast-option:enabled').first().click();
        await page.locator('.contrast-example[data-target=true] mark').waitFor();
        await page.locator('.contrast-switch [aria-pressed=true]').filter({hasText:'Voice B'}).waitFor();
        await page.getByRole('button',{name:'Voice A',exact:true}).click();
        await page.locator('.contrast-switch [aria-pressed=true]').filter({hasText:'Voice A'}).waitFor();
        await page.goto('/spelling/tickets');
        await page.getByRole('textbox').fill('Donde');
        await page.getByRole('button',{name:'Check',exact:true}).click();
        await page.locator('.sp-clue').waitFor();
        await page.getByRole('textbox').fill('Dónde');
        await page.getByRole('button',{name:'Check',exact:true}).click();
        await page.getByText('That revision fits').waitFor();
        await page.locator('.sp-line [data-pronounce="Dónde"]').click();
        await dialog.locator('.pair').first().waitFor();
        await page.keyboard.press('Escape');
        await checkSpanishStress(page);
        await checkSpanishAlternatives(page);
        await checkSpanishVowels(page);
        await page.goto('/meet/bakery');
        await page.getByRole('button',{name:'Listen',exact:true}).click();
        await page.locator('.town-person.speaking').first().waitFor({state:'attached'});
        await page.locator('.town-choice').filter({hasText:'Un bolillo, por favor.'}).click();
        await page.locator('.town-line').filter({hasText:'¿Algo más?'}).waitFor();
        await page.locator('.town-choice').filter({hasText:'No, gracias.'}).click();
        await page.locator('.town-line').filter({hasText:'Son seis pesos.'}).waitFor();
        await page.locator('.town-choice').first().click();
        await page.getByRole('heading',{name:'Conversation complete'}).waitFor();
        await page.goto('/game/free-chat');
        await page.getByText('Ordering at a Café',{exact:true}).click();
        const reply=page.getByLabel('Write a reply in French');
        await reply.fill('Je voudrais un café, merci.');
        await reply.press('Enter');
        await page.getByRole('log').filter({hasText:'Autre chose'}).waitFor();
        await page.getByRole('button',{name:'Review conversation'}).click();
        await page.getByRole('heading',{name:'Topics spotted'}).waitFor();
        await page.goto('/placement');
        await page.getByRole('button',{name:'I’m not sure'}).click();
        await page.locator('.rc-feedback').getByRole('button',{name:/^Hear /}).waitFor();
        await page.getByRole('button',{name:'Next word'}).click();
        await page.locator('.rc-progress').filter({hasText:'2 of 9'}).waitFor();
        await page.goto('/focus/listeningLab');
        await page.getByRole('button',{name:'Listen to the word'}).click();
        await page.getByRole('group',{name:'Answer choices'}).getByRole('button').first().click();
        await page.getByRole('button',{name:'Continue'}).click();
        await page.locator('main').filter({hasText:'Question 2 of'}).waitFor();
        await page.goto('/survival-challenge');
        await page.getByRole('button',{name:'Untimed'}).click();
        await page.getByText('The metro strike',{exact:true}).click();
        for (const line of ['Excusez-moi','Y a-t-il','Merci beaucoup']) {
            await page.getByRole('group',{name:'Responses'}).getByRole('button').filter({hasText:line}).click();
        }
        await page.getByRole('heading',{name:'Mission complete!'}).waitFor();
        await page.goto('/culture-map');
        await page.getByRole('button',{name:'Visit Paris'}).click();
        await page.getByRole('button',{name:'Cuisine'}).click();
        await page.getByRole('button',{name:'Listen to le jambon'}).waitFor();
        await page.goto('/game/memory-match');
        await page.getByRole('button',{name:'Face-down card 1',exact:true}).click();
        await page.getByText(/card 1. Find the translation/).waitFor();
        await page.goto('/game/dictation');
        await page.getByRole('button',{name:'Reveal sentence'}).click();
        await page.getByRole('heading',{name:'Guided practice'}).waitFor();
        await page.goto('/game/grammar');
        await page.getByRole('button', { name:'Show hint' }).click();
        const card = page.locator('[data-question]');
        await card.getByRole('status').filter({hasText:'Guided practice'}).waitFor();
        const question = await card.getAttribute('data-question');
        const {answer} = GRAMMAR_DRILLS.find(d => d.id === question);
        await card.getByRole('group', {name:'Answer choices'}).getByRole('button', {name:answer, exact:true}).click();
        await card.getByRole('heading', {name:'Correct with a hint'}).waitFor();
        await card.getByRole('button', {name:'Hear ' + grammarExamples[question][0],exact:true}).waitFor();
        await page.goto('/game/sentence-builder');
        await page.getByRole('button', {name:'Type my answer'}).click();
        const prompt = await page.locator('main h2').innerText();
        const sentence = sentences.find(item => item.english === prompt);
        const draft = page.getByRole('textbox', {name:'Your French translation'});
        await draft.fill(sentence.french);
        await draft.press('Enter');
        await page.getByRole('button', {name:'Hear ' + sentence.french, exact:true}).waitFor();
        await page.getByRole('button', {name:'Next sentence'}).click();
        await page.getByText('Sentence 2 of 5',{exact:true}).waitFor();
        await page.goto('/game/srs-review');
        await page.getByRole('button',{name:'Reveal translation'}).click();
        const review = page.locator('main [data-word]');
        await review.getByRole('button',{name:/^Hear /}).nth(1).waitFor();
        await page.getByRole('button',{name:/^Good/}).click();
        await page.getByRole('group',{name:'Missing word'}).getByRole('button').first().click();
        await review.getByRole('button',{name:/^Hear /}).waitFor();
        await page.goto('/game/falling-words');
        await page.getByRole('button',{name:'Pause',exact:true}).click();
        await page.getByRole('heading',{name:'Game paused'}).waitFor();
        await page.getByRole('button',{name:'Resume',exact:true}).click();
        await page.getByRole('timer').waitFor();
        await page.goto('/game/story');
        await readBook(page,STORIES[0],await recordingCheck(page,'fr'),true);
        await page.goto('/game/culture-quest');
        await helpLina(page,0,await recordingCheck(page,'fr'),{retry:true,checkOptions:true});
        await page.goto('/game/sentence-builder/pierre');
        await startDay(page);
        await page.goto('/reading-room');
        await page.locator('main button').filter({hasText:'Le petit lapin blanc'}).click();
        await page.evaluate(() => {
            const play = HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play = async function () {
                await play.call(this);
                if (this.src.startsWith('blob:') && this.duration > 3) window.passagePlayed = true;
            };
        });
        await page.getByRole('button', { name:'Listen to passage' }).click();
        await page.waitForFunction(() => window.passagePlayed);
        await page.locator('[data-passage] [data-pronounce=lapin]').click();
        await page.getByRole('dialog', { name:'Pronunciation of lapin' }).filter({hasText:'rabbit'}).waitFor();
        await page.getByRole('button', { name:'Close pronunciation' }).click();
        await page.getByRole('button', { name:'Check understanding' }).click();
        await page.getByRole('button', { name:'Blanc', exact:true }).click();
        await page.getByRole('button', { name:'Next question' }).click();
        await page.locator('main h2').filter({hasText:'Question 2 of 2'}).waitFor();
        await page.goto('/game/branching-story');
        await page.locator('main button').filter({hasText:'Au marché de Provence'}).click();
        await page.getByRole('group',{name:'Story choices'}).getByRole('button').first().click();
        await page.locator('[data-passage]').filter({hasText:'fromage de chèvre'}).waitFor();
        await page.goto('/media-center');
        await page.getByRole('button', { name:'Open Today’s weather' }).click();
        await playScene(page);
        await playRestaurantModel(page);
        const practise = await browser.newPage({baseURL,viewport:{width:375,height:812},serviceWorkers:'block'});
        practise.on('pageerror',error=>errors.push(error.message));
        practise.setDefaultTimeout(15000);
        await tryDailyMix(practise);
        await practise.goto('/stickers');
        for (const lang of ['fr','es']) {
            await practise.getByLabel('Learning language').selectOption(lang);
            await playStickerBook(practise,lang,await recordingCheck(practise,lang));
        }
        await practise.goto('/stickers/together');
        for (const lang of ['fr','es']) {
            await practise.getByLabel('Learning language').selectOption(lang);
            await playPartnerPage(practise,lang,await recordingCheck(practise,lang));
        }
        await practise.setViewportSize({width:320,height:670});
        await practise.goto('/story/A1');
        await enlargeText(practise);
        for (const lang of ['fr','es']) {
            await findBird(practise,lang,control=>control.click(),await recordingCheck(practise,lang));
        }
        const home=await browser.newPage({baseURL,viewport:{width:375,height:812},
            reducedMotion:'reduce',hasTouch:true,serviceWorkers:'block'});
        home.on('pageerror',error=>errors.push(error.message));
        home.setDefaultTimeout(15000);
        await home.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined}));
        await home.goto('/');
        for (const lang of ['fr','es']) {
            await home.getByLabel('Learning language').selectOption(lang);
            await previewGrowth(home,lang,{listen:await recordingCheck(home,lang),press:control=>control.tap()});
            await shareBook(home,lang,{listen:await recordingCheck(home,lang),repair:true,press:control=>control.tap()});
        }
        await home.goto('/sounds/read');
        for (const lang of ['fr','es']) {
            await home.getByLabel('Learning language').selectOption(lang);
            await playReader(home,lang,{listen:await recordingCheck(home,lang),press:control=>control.tap()});
        }
        await home.goto('/garden');
        for (const lang of ['fr','es']) {
            await home.getByLabel('Learning language').selectOption(lang);
            await findToy(home,lang,{listen:await recordingCheck(home,lang),press:control=>control.tap()});
        }
        await home.goto('/picnic/kite');
        for (const lang of ['fr','es']) {
            await home.getByLabel('Learning language').selectOption(lang);
            await returnKite(home,lang,{full:true,listen:await recordingCheck(home,lang),press:control=>control.tap()});
        }
        await home.goto('/book-exchange');
        for (const lang of ['fr','es']) {
            await home.getByLabel('Learning language').selectOption(lang);
            await exchange(home,lang,{full:true,pair:lang==='fr',listen:await recordingCheck(home,lang),press:control=>control.tap()});
        }
        await home.goto('/lab/sentence-blueprint');
        await changeLine(home,1,{press:b=>b.tap(),listen:await recordingCheck(home,'fr')});
        await home.goto('/lantern-night');
        for(const lang of ['fr','es']){
            await home.getByLabel('Learning language').selectOption(lang);
            await lantern(home,lang,{listen:await recordingCheck(home,lang),press:b=>b.tap()});
        }
        assert.deepEqual(errors, []);
        const checks = 'French reading preferences, La Librairie, spaced review, the bakery counter, French and Spanish practice, spelling predictions and contrasts, French sentence trees, solo and paired book collections, both Lantern Night handoffs and their recordings, both orders of the meeting corrections with word audio, a preview of the story ages, the missing kite and revised meeting, hidden toys and repaired directions, gradual growth, caregiver reports, later word counts and recorded picture phrases, joint vocabulary marks and family requests, both roles in the picture book, bilingual reading and word recall, travel arrangements and letter comparisons, backstage passes and note repair in both languages, French dictionary lookups, two changing market orders, spelling comparisons in both languages, six different examples of x, sound walks in both languages, park moves, Lina’s picnic, both sticker pages, two-player handoffs, world travel, story choices, large-text word navigation and letter groups, ' +
            'audio including exact recordings for French glides, liaison, verb endings, Spanish vowels, final y and both n letters in pingüino and nunca, the picnic, accepted vocabulary variants and story wordings, draft revision, messages, relay, ' +
            'grammar, workplace tasks, practice by activity, progress, the evidence guide, Luc’s library, Lina’s photo album, two French voices in A day with Pierre and the original French collection';
        console.log('Verified '+checks+' on '+baseURL);
        if (production) console.log('::notice title=Playable LingoLift::'+baseURL+' passed the mobile production checks');
        if (process.env.GITHUB_STEP_SUMMARY) {
            await appendFile(process.env.GITHUB_STEP_SUMMARY,
                'Verified [LingoLift]('+baseURL+') in mobile Chrome, including '+checks+'.\n');
        }
    } finally {
        await browser.close();
    }
}

try {
    if (production) await deploymentURL();
    delete process.env.GH_TOKEN;
    await checkGame(await publicURL());
} catch (error) {
    const reason = error.message.split('\n')[0].slice(0, 240).replaceAll('%', '%25');
    if (production) console.error('::error title=Production verification::' + reason);
    throw error;
}
