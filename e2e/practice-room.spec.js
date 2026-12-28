import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { start, hear, simulatedMicrophone } from './recordedExamples';
import { WRITING_PROMPTS, SAMPLE_SUBMISSIONS } from '../src/data/communityWritings';
import { scenes } from '../src/data/penPals';

const room=page=>page.locator('.studio-shell');
const content=page=>room(page).locator('.studio-scroll');
const field=page=>content(page).getByRole('textbox',{name:'Your French reply'});
const stored=(page,key='community')=>page.evaluate(k=>JSON.parse(localStorage.getItem('frenchApp_'+k)),key);
const pick=(page,text)=>content(page).locator('.st-pick').filter({hasText:text}).click();
const click=(page,text)=>button(content(page),text).click();
const openDetail=(page,text)=>content(page).locator('summary').filter({hasText:text}).click();

async function open(page,id,width=980,height=830) {
    await page.setViewportSize({width,height});
    await start(page,'es','/french?studio='+id,'.studio-shell');
    await expect(room(page)).toHaveAttribute('open','');
    await expect(room(page)).toContainText('Fictional players');
}

async function audit(page) {
    await page.evaluate(()=>document.fonts.ready);
    expect(await content(page).evaluate(node=>node.scrollWidth<=node.clientWidth)).toBe(true);
    const {violations}=await new AxeBuilder({page}).include('.studio-shell')
        .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
}

async function play(page,text) {
    const before = await page.evaluate(()=>window.played.length);
    await click(page,'Hear '+text);
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(before+1);
}

for(const prompt of WRITING_PROMPTS) {
    test('write for a reader · '+prompt.id+' · revise and save only the chosen version',async({page})=>{
        await open(page,'writing');
        await pick(page,prompt.title);
        await play(page,prompt.prompt);
        await openDetail(page,'Show sentence starters');
        await play(page,prompt.hints[0]);
        await field(page).fill('Je suis 22 ans.');
        await click(page,'Check draft');
        await expect(content(page)).toContainText('Which verb do you use to give your age?');
        await expect(content(page).locator('.st-change')).toBeHidden();
        await expect(button(content(page),'Save to my writing')).toHaveCount(0);
        await openDetail(page,'Show a suggestion');
        await expect(content(page).locator('.st-change')).toBeVisible();
        await expect(content(page).locator('.st-change')).toContainText('J’ai 22 ans');
        await click(page,'Revise this phrase');
        await expect(field(page)).toBeFocused();
        expect(await field(page).evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd))).toBe('Je suis 22 ans');
        await field(page).fill(prompt.model);
        await expect(content(page).locator('.st-results')).toHaveCount(0);
        await click(page,'Check draft');
        await expect(content(page)).toContainText('No patterns matched');
        await expect(content(page)).toContainText(prompt.check);
        await openDetail(page,'Compare with one example');
        await play(page,prompt.model);
        expect((await stored(page)).myWritings).toEqual([]);
        await click(page,'Save to my writing');
        await expect(content(page).locator('.st-paper')).toHaveText(prompt.model);
        await expect.poll(async()=>(await stored(page)).myWritings.length).toBe(1);
        await page.reload();
        await click(page,'My writing (1)');
        await click(page,'Review and revise');
        await expect(field(page)).toHaveValue(prompt.model);
        expect((await stored(page)).myWritings[0].status).toBe('saved');
        expect(await getProfile(page,'fr')).toBeNull();
        expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('es');
    });
}

test('mobile draft checks preserve valid French, keep text private and restore word focus inside the modal',async({page})=>{
    const external=[];
    const unique='BordDuCanal4682';
    page.on('request',req=>{
        if([req.url(),req.postData()].some(value=>value?.includes(unique))) external.push(req.method());
    });
    await open(page,'writing',320,705);
    await audit(page);
    await pick(page,'My Weekend');
    await click(page,'fait');
    const panel=room(page).getByRole('dialog',{name:'Pronunciation of fait'});
    await hear(page,panel);
    await page.keyboard.press('Escape');
    await expect(panel).toHaveCount(0);
    await expect(button(content(page),'fait')).toBeFocused();
    await field(page).fill('C’est bon ? Je pense que oui. Je suis froid avec mes collègues. '+unique);
    await click(page,'Check draft');
    await expect(content(page)).toContainText('No patterns matched');
    await audit(page);
    await page.keyboard.press('Escape');
    await expect(room(page)).toHaveCount(0);
    expect(await page.evaluate(q=>JSON.stringify(localStorage).includes(q),unique)).toBe(false);
    expect(external).toEqual([]);
});

test('older local writing stays readable without waiting for a simulated review',async({page})=>{
    const old={id:'w1',promptId:'intro',text:'Je suis 39 ans.',submittedAt:1475230211000,status:'pending',corrections:[]};
    await page.addInitScript(row=>localStorage.setItem('frenchApp_community',JSON.stringify({myWritings:[row]})),old);
    await open(page,'writing');
    await click(page,'My writing (1)');
    await expect(content(page)).toContainText('pending label was a simulation');
    await click(page,'Review and revise');
    await click(page,'Check draft');
    await openDetail(page,'Show a suggestion');
    await expect(content(page)).toContainText('J’ai 39 ans');
    expect((await stored(page)).myWritings[0]).toEqual(old);
});

for (const [i,sample] of SAMPLE_SUBMISSIONS.entries()) {
    test('review a sample · '+sample.id+' · keep offsets, comments and examples',async({page})=>{
        await open(page,'review',i===0?340:760,752);
        await pick(page,sample.promptTitle);
        const change='Nouvelle phrase.';
        if(i!==2) {
            if(i===0) await click(page,'Sentence 2');
            else {
                const editor=content(page).getByRole('textbox',{name:'Original draft'});
                await editor.focus();
                await editor.evaluate(input=>{
                    const start=input.value.indexOf("j'ai resté");
                    input.setSelectionRange(start,start);
                });
                for (let key=0;key<"j'ai resté".length;key++) await editor.press('Shift+ArrowRight');
            }
            const input=content(page).getByRole('textbox',{name:'Your revision'});
            await expect(input).toBeVisible();
            if (i===1) await expect(input).toHaveValue("j'ai resté");
            await input.fill(change);
            if (i===1) {
                // Touch keyboards and some browsers dispatch select asynchronously.
                const original=content(page).getByRole('textbox',{name:'Original draft'});
                await original.dispatchEvent('select');
                await expect(input).toHaveValue(change);
            }
            await click(page,'Add change');
        }
        await content(page).getByRole('textbox',{name:'Your comment'}).fill('Revisit the second sentence.');
        await click(page,'Compare with a model');
        await play(page,sample.model);
        if(!i)await audit(page);
        await click(page,'Save review');
        await expect(content(page)).toContainText('Revisit the second sentence.');
        await expect.poll(async()=>(await stored(page)).myCorrections.length).toBe(1);
        const [note]=(await stored(page)).myCorrections;
        expect(note.writingId).toBe(sample.id);
        if(i!==2) {
            expect(note.items[0].start).toBeGreaterThan(0);
            if(i===1) expect(note.items[0].original).toBe("j'ai resté");
            expect(note.items[0].correction).toBe(change);
            expect(sample.text.slice(note.items[0].start,note.items[0].end)).toBe(note.items[0].original);
        } else expect(note.items).toEqual([]);
        await page.reload();
        const card=content(page).locator('.st-pick').filter({hasText:sample.promptTitle});
        await expect(card).toContainText('Review again');
        await click(page,'My reviews (1)');
        await openDetail(page,'Read the sample and compare');
        await expect(content(page)).toContainText(sample.model);
    });
}

for(const [id,scene] of Object.entries(scenes)) {
    test('scripted partner · '+id+' · rehearse, compare and save three replies',async({page})=>{
        await open(page,'partners',id==='ns_sophie'?340:912);
        await pick(page,scene.title);
        await click(page,'Start exchange');
        for (const [i,turn] of scene.turns.entries()) {
            await expect(content(page)).toContainText(turn.cue);
            await play(page,turn.line);
            if (!i) {
                await openDetail(page,'Show possible replies');
                await play(page,turn.examples[0]);
                await button(content(page),'Use as a starting point').first().click();
                await expect(field(page)).toHaveValue(turn.examples[0]);
                await expect(button(content(page),'Use as a starting point').first()).toBeDisabled();
            }
            await field(page).fill(turn.examples[1]);
            await click(page,'Check draft');
            await expect(content(page)).toContainText('No patterns matched');
            const prior=(await stored(page,'messaging')).conversations[id]??[];
            expect(prior).toHaveLength(i*2);
            await click(page,'Save reply');
        }
        await expect(content(page)).toContainText(scene.check);
        await expect(content(page).locator('[data-user=true]')).toHaveCount(3);
        await expect.poll(async()=>(await stored(page,'messaging')).conversations[id].length).toBe(6);
        const saved=await stored(page,'messaging');
        expect(saved.conversations[id].map(row=>row.text)).toEqual(scene.turns.flatMap(row=>[row.line,row.examples[1]]));
        expect(saved.messagingStats.totalMessages).toBe(3);
        await click(page,'Saved exchange');
        await expect(content(page)).toContainText(scene.turns[1].examples[1]);
        await click(page,'Back to practice');
        await click(page,'Try again');
        await expect(field(page)).toHaveValue('');
        await click(page,'Partners');
        await expect(content(page)).toContainText('1 visited');
    });
}

test('partner search, extra questions, audio and microphone cleanup on close',async({page})=>{
    await simulatedMicrophone(page);
    const writes=[];
    page.on('request',req=>{ if(['PUT','POST','PATCH'].includes(req.method())) writes.push(req.url()); });
    await open(page,'partners',375,748);
    await content(page).getByRole('searchbox').fill('montreal');
    await content(page).getByRole('combobox').selectOption('music');
    await expect(content(page).locator('.st-pick')).toHaveCount(1);
    await audit(page);
    await pick(page,scenes.ns_antoine.title);
    await openDetail(page,'More questions to practise');
    await button(content(page),'Try this question').first().click();
    await expect(content(page)).toContainText('Tu connais la poutine ?');
    await click(page,'Record a reply');
    await click(page,'Stop');
    await expect(content(page).locator('audio')).toHaveAttribute('src',/^blob:/);
    await field(page).fill('Je pense que oui.');
    await click(page,'Check draft');
    await click(page,'Save reply');
    await expect(content(page)).toContainText('Je pense que oui.');
    expect(JSON.stringify(await stored(page,'messaging'))).not.toContain('blob:');
    await click(page,'Back to practice');
    await click(page,'Start exchange');
    await click(page,'Record a reply');
    await expect(button(content(page),'Stop')).toBeVisible();
    await button(room(page),'Close practice room').click();
    await expect.poll(()=>page.evaluate(()=>window.take.getAudioTracks()[0].readyState)).toBe('ended');
    expect(writes).toEqual([]);
});

test('the original Friends control opens a modal, labels simulations and launches a local rival',async({page})=>{
    await page.setViewportSize({width:320,height:758});
    await page.goto('/french');
    const trigger=button(page,'Friends');
    await trigger.click();
    await expect(room(page)).toBeVisible();
    await audit(page);
    const code=content(page).getByRole('textbox');
    await code.fill('My local name');
    await click(page,'Add');
    await expect(content(page)).toContainText('My local name · Simulated');
    await code.fill('PIERRE');
    await click(page,'Add');
    await expect(content(page)).toContainText('PolyglotPierre · Simulated');
    await code.fill('PIERRE');
    await click(page,'Add');
    await expect(content(page)).toContainText('already on your team');
    await click(page,'Remove My local name');
    await button(room(page),'Co-op').click();
    await click(page,'Create group');
    await expect(content(page).getByRole('progressbar')).toHaveAttribute('value','0');
    await click(page,'Leave team');
    await page.keyboard.press('Escape');
    await expect(room(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await button(room(page),'Rivals').click();
    await content(page).getByRole('link',{name:'Play against PolyglotPierre'}).click();
    await expect(page).toHaveURL(/falling-words\?mode=rivals&opponent=PolyglotPierre$/);
    const actions=page.getByRole('navigation',{name:'Page actions'});
    await expect(actions).toContainText(/Bot\s*\d+/i);
});

test('weekly game points use the last seven days even offline, independently of lifetime XP',async({page})=>{
    await page.addInitScript(()=>{
        Object.defineProperty(navigator,'onLine',{value:false});
        const now=new Date();
        const old=new Date(now);
        old.setDate(now.getDate()-8);
        localStorage.setItem('frenchApp_progress',JSON.stringify({xp:2500,lastWeeklyRecap:now.toDateString(),dailyStats:{
            [now.toDateString()]:{xp:67},[old.toDateString()]:{xp:540}
        }}));
    });
    await page.goto('/french');
    await button(page,'Leaderboard · 67 XP in the last seven days').click();
    await expect(page.getByText('Your XP alongside fictional players')).toBeVisible();
    await expect(page.getByText('67',{exact:true})).toBeVisible();
    await expect(page.getByText('You are offline')).toHaveCount(0);
    await button(page,'Close leaderboard').click();
});
