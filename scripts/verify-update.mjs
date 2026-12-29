// Serve two trusted local production builds on a single, temporary origin.
// Usage after npm run build: npm run test:upgrade -- ../previous/dist
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { argv, env } from 'node:process';
import { chromium, expect } from '@playwright/test';
import { playReader } from '../e2e/passage.js';
import { useLaterSample } from '../e2e/first-requests.js';
import { playPartnerPage } from '../e2e/stickers.js';
import { hearCall } from '../e2e/rehearsal.js';
import { startDay } from '../e2e/pierre.js';
import { helpLina } from '../e2e/album.js';
import { readBook } from '../e2e/six-stories.js';
import { STORIES } from '../src/data/stories.js';
import { checkWords, helpGuest } from '../e2e/travel.js';
import { useFrenchList } from '../e2e/french-list.js';
import { pickOrder } from '../e2e/order.js';
import { previewGrowth } from '../e2e/preview-growth.js';
import { predict } from '../e2e/prediction.js';
import { changeLine } from '../e2e/syntax.js';
import { tryNunca } from '../e2e/letter-position.js';
import { compareNumbers } from '../e2e/number-sounds.js';
import { lantern } from '../e2e/lantern.js';
import { exchange } from '../e2e/exchange.js';
import { returnKite } from '../e2e/return-kite.js';
import { findToy } from '../e2e/garden.js';
import { recordingCheck } from './recording-check.mjs';
import { slicePath } from '../src/learning/speechPacks.js';

const contentTypes={
    '.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
    '.woff2':'font/woff2','.webmanifest':'application/manifest+json','.svg':'image/svg+xml',
    '.png':'image/png','.mp3':'audio/mpeg','.json':'application/json',
    '.bin':'application/octet-stream','.txt':'text/plain'
};

function build(directory) {
    const files=new Map();
    function list(folder,prefix) {
        for(const entry of readdirSync(folder,{withFileTypes:true})) {
            if(entry.name.startsWith('.')) continue;
            const file=join(folder,entry.name);
            const path=prefix+'/'+entry.name;
            if(entry.isDirectory()) list(file,path);
            if(entry.isFile() && contentTypes[extname(path)]) files.set(path,file);
        }
    }
    list(resolve(directory),'');
    assert(files.has('/sw.js') && files.has('/index.html'),'Expected an existing LingoLift dist folder');
    const html=readFileSync(files.get('/index.html'),'utf8');
    const entry=html.match(/src="(\/assets\/index-[\w-]+\.js)"/)?.[1];
    assert(files.has(entry),'Missing application bundle in '+directory);
    return {files,entry};
}

const tasks=[
    {lang:'fr',band:'B1',plan:'À la bibliothèque à 16h.',place:'library',reply:'Pas à cinq heures, à quatre heures !'},
    {lang:'es',band:'B2',plan:'En el mercado a las cinco',place:'market',reply:'En el mercado, no en la biblioteca.'}
];
const button=(page,name)=>page.getByRole('button',{name,exact:true});
const language=(page,lang)=>page.getByLabel('Learning language').selectOption(lang);
const profiles=page=>page.evaluate(()=>Object.fromEntries(['fr','es'].map(lang=>
    [lang,localStorage.getItem('lingolift.v1.'+lang)])));
const phase=(page,name)=>page.locator('.pc-grid[data-phase='+name+']').waitFor();
async function send(page,text) {
    await page.locator('#pc-message').fill(text);
    await page.locator('#pc-message').press('Enter');
}

async function saveAudio(page) {
    const saved=page.getByText('Audio saved',{exact:true});
    const save=page.getByRole('button',{name:/Save audio/});
    await expect(save.or(saved).first()).toBeVisible({timeout:30_000});
    if(await save.isVisible()) await save.click();
    await saved.waitFor({timeout:90_000});
}

async function learn(page,{lang,plan,place,band}) {
    // Go through the public controls, so this also catches changes to
    // how the preceding release really wrote a learner's local records.
    await page.goto('/practice');
    await language(page,lang);
    await button(page,band).click();
    await page.goto('/practice/fix');
    await page.locator('#response').fill('x');
    await button(page,'Check').click();
    await button(page,'Next').waitFor();
    await page.goto('/picnic');
    await phase(page,'ask');
    const choice=page.locator('.pc-choice .ll-btn').first();
    await choice.click();
    await button(page,'Write to Lina').click();
    await send(page,plan);
    await phase(page,'confirm');
    await choice.click();
    await phase(page,'meet');
    const data=JSON.parse((await profiles(page))[lang]);
    assert.deepEqual(data.picnic,{place,settled:false});
    assert.equal(data.level,band);
    assert(Object.values(data.records).some(r=>r.level===band && r.latest==='missed' && r.srs.dueDate),
        'Expected a scheduled correction in '+lang);
    await page.goto('/sounds');
    await saveAudio(page);
}

async function resume(page,{lang,place,reply},before) {
    const other=lang==='es'?'fr':'es';
    await page.goto('/picnic');
    await language(page,lang);
    await phase(page,'meet');
    await button(page,'Read Sam’s message').click();
    await send(page,reply);
    await phase(page,'done');
    await page.reload();
    await phase(page,'done');
    const after=await profiles(page);
    assert.deepEqual(JSON.parse(after[lang]),{...JSON.parse(before[lang]),picnic:{place,settled:true}});
    assert.equal(after[other],before[other]);
    return after;
}

// An installed game may be opened a second time while files are downloading.
// Workbox cleans up the old lazy routes when the next worker takes over. Keep
// them usable until both documents close, even if the network goes away.
async function finishOldVersion(context,original,switchSite,saved) {
    await original.goto('/practice/fix');
    const draft='¿Dónde está mi pelota?';
    await original.locator('#response').fill(draft);
    const entry=await original.locator('script[type=module]').first().getAttribute('src');
    const other=await context.newPage();
    switchSite();
    await original.evaluate(async()=>{await (await navigator.serviceWorker.ready).update();});
    await other.goto('/');
    await other.getByLabel('Learning language').waitFor();
    // A failed install or an immediate takeover must not count as a wait.
    await expect.poll(()=>other.evaluate(async()=>
        Boolean((await navigator.serviceWorker.ready).installing)
    ),{timeout:120_000}).toBe(false);
    const waiting=await other.evaluate(async()=>(await navigator.serviceWorker.ready).waiting?.state);
    assert.equal(waiting,'installed','The new version should wait until the last game tab closes');
    await context.setOffline(true);
    assert.equal(await original.locator('#response').inputValue(),draft);
    assert.equal(await other.locator('script[type=module]').first().getAttribute('src'),entry);
    const menu=other.getByRole('navigation',{name:'Main'});
    await menu.getByRole('link',{name:'Practice',exact:true}).click();
    await button(other,'A1').waitFor();
    await original.close();
    await menu.getByRole('link',{name:'Progress',exact:true}).click();
    await other.getByRole('heading',{name:'Your progress'}).waitFor();
    assert.deepEqual(await profiles(other),saved);
    await other.close();
    console.log('The draft survived installation. Practice and Progress opened offline before the last tab closed.');
}

async function check(context,switchSite,entry,packs) {
    const original=await context.newPage();
    await original.goto('/');
    await original.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    await original.reload();
    await original.waitForFunction(()=>navigator.serviceWorker.controller!==null);
    for(const task of tasks) await learn(original,task);
    const saved=await profiles(original);
    assert(saved.fr && saved.es && saved.fr!==saved.es);
    const prior=await original.evaluate(async()=>{
        const cache=await caches.open('lingolift-speech-v1');
        const saved=(await cache.keys()).map(item=>new URL(item.url).pathname);
        const installed=await caches.match('/speech/comparisons.json',{ignoreSearch:true});
        if (installed) {
            const first=await installed.json();
            for(const {file} of [first,...(first.additions??[])]) {
                if(await caches.match(file,{ignoreSearch:true})) saved.push(file);
            }
        }
        return saved;
    });
    assert(prior.some(path=>/^\/speech\/(fr|es)-/.test(path)),'No downloaded audio found before update');
    await finishOldVersion(context,original,switchSite,saved);

    // Reopen the installed game with no network. Its first page must already
    // be served by the replacement worker with the matching entry script.
    const page=await context.newPage();
    const launch=await page.goto('/');
    assert(launch.fromServiceWorker(),'Expected an offline launch after the last tab closed');
    assert.equal(await page.locator('script[type=module]').first().getAttribute('src'),entry);
    await page.getByLabel('Learning language').waitFor({state:'attached'});
    assert.deepEqual(await profiles(page),saved);
    // A full language download can mask a missing clip on the new worker.
    // Check the separate file before refreshing the optional courses.
    const spanish=JSON.parse(readFileSync(new URL('../src/learning/data/es-speech.json',import.meta.url)));
    const [pack,offset,size]=spanish.clips.nunca;
    const path=slicePath(spanish.files[pack],offset,size);
    const bytes=await page.evaluate(async key=>{
        const clip=await caches.match(key,{ignoreSearch:true});
        return clip && (await clip.blob()).size;
    },path);
    assert.equal(bytes,size,'Missing standalone recording for nunca after update');
    console.log('Installed nunca before refreshing optional audio:',bytes,'bytes');
    await context.setOffline(false);
    await page.goto('/sounds');
    for(const {lang} of tasks) {
        await language(page,lang);
        await saveAudio(page);
    }
    const shared=prior.filter(path=>path.startsWith('/speech/comparisons-'));
    const available=await page.evaluate(async paths=>{
        const kept=[];
        for(const path of paths) {
            if(await caches.match(path,{ignoreSearch:true})) kept.push(path);
        }
        return kept;
    },shared);
    console.log('Reused installed comparison packs:',available);
    const repeated=packs.filter(path=>prior.includes(path));
    assert.deepEqual(repeated,[],'Unchanged downloaded audio was requested again');
    console.log('No previously saved speech packs fetched again. New pack requests:',packs.length);

    await context.setOffline(true);
    const response=await page.goto('/stickers/together');
    assert(response.fromServiceWorker(),'Expected the installed copy of the new game');
    assert.equal(await page.locator('script[type=module]').first().getAttribute('src'),entry);
    for(const {lang} of tasks) {
        await language(page,lang);
        await playPartnerPage(page,lang,await recordingCheck(page,lang));
        assert.deepEqual(await profiles(page),saved);
    }
    await page.goto('/grow');
    for(const {lang} of tasks) {
        await language(page,lang);
        await useLaterSample(page,lang,await recordingCheck(page,lang));
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Both picture phrases and later word samples worked offline after the update.');
    console.log('The comparison recordings for Regarde and Mira matched the selected spelling groups.');
    await page.goto('/sounds');
    for(const lang of ['fr','es']){
        await page.getByLabel('Learning language').selectOption(lang);
        await pickOrder(page,lang,await recordingCheck(page,lang));
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Both market orders played the expected recordings offline.');
    await language(page,'fr');
    await useFrenchList(page.locator('.ll-lookup'));
    await compareNumbers(page,{listen:await recordingCheck(page,'fr')});
    await language(page,'es');
    await tryNunca(page.locator('.ll-lookup'),{listen:await recordingCheck(page,'es')});
    console.log('Both n positions and all three Spanish models played offline.');
    for (const {lang} of tasks) {
        await language(page,lang);
        await predict(page,lang,{listen:await recordingCheck(page,lang)});
        await checkWords(page.locator('.ll-lookup'),lang,await recordingCheck(page,lang));
        await page.goto('/sounds/travel');
        await helpGuest(page,lang,{listen:await recordingCheck(page,lang),inspect:true});
        assert.deepEqual(await profiles(page),saved);
        await page.goto('/sounds');
    }
    console.log('Both travel requests and spelling comparisons played offline after the update.');
    await page.goto('/sounds/rehearsal');
    for (const {lang} of tasks) {
        await language(page,lang);
        await hearCall(page,lang,await recordingCheck(page,lang));
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Extra French spellings and both rehearsals worked offline after the update.');
    await page.goto('/game/story');
    await readBook(page,STORIES[4],await recordingCheck(page,'fr'),true);
    assert.deepEqual(await profiles(page),saved);
    console.log('The new French library passage played offline after the update.');
    await page.goto('/game/culture-quest');
    await helpLina(page,0,await recordingCheck(page,'fr'),{checkOptions:true});
    assert.deepEqual(await profiles(page),saved);
    console.log('The new French photo album played offline after the update.');
    await page.goto('/game/sentence-builder/pierre');
    await startDay(page);
    assert.deepEqual(await profiles(page),saved);
    console.log('Pierre and Lina played offline with separate voices after the update.');
    await page.goto('/sounds/read');
    for (const lang of ['fr','es']) {
        await language(page,lang);
        await playReader(page,lang,{listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Both bakery readings played offline. Word recall left the profiles unchanged.');
    await page.goto('/garden');
    for (const lang of ['fr','es']) {
        await language(page,lang);
        await findToy(page,lang,{listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Both searches, corrected clues and final messages worked offline after the update.');
    await page.goto('/');
    for (const lang of ['fr','es']) {
        await language(page,lang);
        await previewGrowth(page,lang,{listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Previewed childhood and cycling without skipping ahead in either story.');
    await page.goto('/picnic/kite');
    for (const lang of ['fr','es']) {
        await language(page,lang);
        await returnKite(page,lang,{full:true,listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('The kite messages worked offline without replacing the two unfinished picnic plans.');
    await page.goto('/book-exchange');
    for (const lang of ['fr','es']) {
        await language(page,lang);
        await exchange(page,lang,{pair:lang==='es',full:true,listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('The book exchange worked offline for two listeners without changing either profile.');
    console.log('Both corrections, connected French words and Spanish contrasts played offline after the update.');
    await page.goto('/lab/sentence-blueprint');
    await changeLine(page,2,{listen:await recordingCheck(page,'fr')});
    assert.deepEqual(await profiles(page),saved);
    console.log('The new French tree and changed message played offline.');
    await page.goto('/lantern-night');
    for(const lang of ['fr','es']){
        await language(page,lang);
        await lantern(page,lang,{code:lang==='fr'?'F':'G',listen:await recordingCheck(page,lang)});
        assert.deepEqual(await profiles(page),saved);
    }
    console.log('Both Lantern Night handoffs played offline. Neither profile changed.');
    let records=saved;
    for(const task of tasks) records=await resume(page,task,records);
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
    console.log('Both profiles survived. Private turns played the expected audio and both plans finished offline.');
}

async function run() {
    assert(argv[2],'Pass the previous trusted build, e.g. npm run test:upgrade -- ../previous/dist');
    let site=build(argv[2]);
    const next=build('dist');
    assert.notEqual(site.entry,next.entry,'Use two different application builds');
    const packs=[],errors=[];
    const server=createServer((req,res)=>{
        const path=req.url.split('?')[0];
        const route=req.headers['sec-fetch-mode']==='navigate' && !extname(path);
        const name=route?'/index.html':path;
        const file=site.files.get(name);
        if(!file) return res.writeHead(404).end();
        if(site===next && path.startsWith('/speech/') && path.endsWith('.bin')) packs.push(path);
        res.writeHead(200,{'Content-Type':contentTypes[extname(name)],'Cache-Control':'no-store'});
        res.end(readFileSync(file));
    });
    await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
    let browser;
    try {
        browser=await chromium.launch({executablePath:env.CHROMIUM_PATH});
        const context=await browser.newContext({baseURL:'http://127.0.0.1:'+server.address().port,
            viewport:{width:375,height:812},reducedMotion:'reduce'});
        context.setDefaultTimeout(45_000);
        context.on('weberror',failure=>errors.push(failure.error().message));
        await context.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{value:undefined}));
        await check(context,()=>{site=next;},next.entry,packs);
        assert.deepEqual(errors,[]);
    } finally {
        await browser?.close();
        server.close();
    }
}

await run();
