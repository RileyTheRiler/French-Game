import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { cases } from '../src/learning/work/content';

const link = (page,name) => page.getByRole('link',{name,exact:true});

async function start(page,lang,url='/work') {
    await page.addInitScript(lang=>{
        localStorage.setItem('lingolift.language',lang);
        Object.defineProperty(window,'speechSynthesis',{value:undefined});
        window.played=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=async function(){
            await play.call(this);
            if (this.src.startsWith('blob:') && this.duration > 0) window.played.push(this.duration);
        };
    },lang);
    await page.goto(url);
    await expect(page.locator('.gl-book')).toBeVisible();
}

async function hear(page,location,slow=false) {
    const before = await page.evaluate(()=>window.played.length);
    await button(location,slow?'Listen slowly':'Listen').first().click();
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(before+1);
}

async function audit(page) {
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
}

async function decide(page,turn,advance,retry=false) {
    const area = page.locator('.wk-options');
    const chosen = turn.choices.find(option=>option.fits);
    if(retry) {
        const wrong=turn.choices.filter(option=>!option.fits).at(-1);
        await button(area,wrong.text).click();
        await expect(page.locator('.wk-feedback')).toHaveAttribute('data-fits','false');
        await expect(page.locator('.wk-feedback')).toContainText(wrong.feedback);
        await expect(page.locator('.wk-paper')).not.toContainText(wrong.text);
        await button(page,'Try again').click();
    }
    await button(area,chosen.text).click();
    await expect(page.locator('.wk-feedback')).toHaveAttribute('data-fits','true');
    await expect(page.locator('.wk-feedback')).toContainText(chosen.feedback);
    await button(page,advance).click();
    await expect(page.locator('.wk-paper')).toContainText(chosen.text);
}

for(const [lang,jobs] of Object.entries(cases)) for(const job of jobs) {
    test(lang+' · '+job.title+' · recall terms, revise a letter and resolve both turns at work',async({page})=>{
        await page.setViewportSize({width:lang==='fr'?1220:380,height:803});
        await start(page,lang);
        const before = await getProfile(page,lang);
        await link(page,job.title).press('Enter');
        await expect(page.locator('h1')).toHaveText(job.name);
        await link(page,'Vocabulary').click();
        await expect(page.locator('.wk-words .gl-model')).toHaveCount(0);
        await button(page,'Reveal all terms').click();
        await expect(page.locator('.wk-words .gl-model')).toHaveCount(10);
        for(const word of job.words) {
            await expect(page.locator('.wk-words')).toContainText(word.term);
            await expect(page.locator('.wk-words')).toContainText(word.example);
        }
        await hear(page,page.locator('.wk-words'));
        await button(page,'Hide all terms').click();
        await expect(page.locator('.wk-words .gl-model')).toHaveCount(0);
        await link(page,'Build the email').click();
        await expect(page.locator('.wk-paper')).toContainText(job.subject);
        await hear(page,page.locator('.wk-paper'));
        for(const [i,row] of job.email.entries()) {
            await expect(page.getByRole('heading',{name:row.label,exact:true})).toBeVisible();
            await decide(page,row,'Add to draft',i===1);
        }
        await expect(page.locator('.wk-complete')).toContainText('3 of 4 lines');
        await expect(page.locator('.wk-paper .gl-model')).toHaveCount(5);
        await link(page,'Start the meeting').click();
        for(const [i,row] of job.meeting.entries()) {
            const prompt=page.locator('.wk-prompt');
            await expect(prompt).toContainText(row.line);
            await expect(page.locator('.wk-options')).toHaveCount(0);
            await hear(page,prompt,true);
            await prompt.locator('summary').click();
            await expect(prompt.locator('details p')).toHaveText(row.label);
            await button(page,'Show replies').click();
            await decide(page,row,i?'See the outcome':'Next turn',i===0);
        }
        const closing=page.locator('.wk-complete');
        await expect(closing).toContainText('1 of 2 replies');
        await expect(closing).toContainText(job.reply);
        await expect(page.locator('.wk-paper .gl-model')).toHaveCount(5);
        await hear(page,closing);
        expect(await getProfile(page,lang)).toEqual(before);
        await closing.locator('a.ll-btn').click();
        await expect(page).toHaveURL('/mission/'+job.mission);
        expect(await page.pageErrors()).toEqual([]);
    });
}

test('keyboard and small-screen use, including a denied microphone and spelling inspection in a choice',async({page})=>{
    await page.setViewportSize({width:320,height:714});
    await page.addInitScript(()=>Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
        throw new DOMException('Denied','NotAllowedError');
    }}));
    await start(page,'es');
    await audit(page);
    await link(page,'Legal services').press('Enter');
    await link(page,'Meeting simulator').click();
    await button(page,'Record a reply').click();
    await expect(page.getByRole('status')).toContainText('Could not record');
    await button(page,'Show replies').click();
    await button(page,'Word sounds').click();
    await page.locator('.wk-options [data-pronounce=principal]').click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of principal'});
    await expect(panel).toBeVisible();
    await hear(page,panel);
    await page.keyboard.press('Escape');
    await button(page,'Inspecting words').click();
    await expect(page.locator('.wk-feedback')).toHaveCount(0);
    await audit(page);
    await decide(page,cases.es[3].meeting[0],'Next turn');
    await button(page,'Show replies').click();
    await button(page.locator('.wk-options'),cases.es[3].meeting[1].choices[1].text).press('Enter');
    await expect(page.locator('.wk-feedback h3')).toBeFocused();
    await audit(page);
    await page.getByLabel('Learning language').selectOption('fr');
    await expect(page.locator('.wk-prompt')).toContainText(cases.fr[3].meeting[0].line);
    await expect(page.locator('.wk-feedback')).toHaveCount(0);
    await expect(page.locator('.wk-paper')).not.toContainText(cases.es[3].meeting[0].line);
    expect(await page.pageErrors()).toEqual([]);
});

test('a practice recording stays local and is released on a new meeting turn or language change',async({page})=>{
    await page.addInitScript(()=>{
        window.revoked=[];
        const revoke=URL.revokeObjectURL;
        URL.revokeObjectURL=function(url){ window.revoked.push(url); revoke.call(URL,url); };
        Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
            const audio = new AudioContext();
            const out = audio.createMediaStreamDestination();
            const silence = audio.createConstantSource();
            silence.offset.value=0;
            silence.connect(out);
            silence.start();
            window.take=out.stream;
            return window.take;
        }});
    });
    const unexpected=[];
    page.on('request',req=>{ if (['PUT','POST','PATCH'].includes(req.method())) unexpected.push(req.url()); });
    await start(page,'fr','/work?case=medical&task=meeting');
    await button(page,'Record a reply').click();
    await expect(button(page,'Stop')).toBeVisible();
    await expect(button(page,'Show replies')).toBeDisabled();
    await page.waitForTimeout(430);
    await button(page,'Stop').click();
    const player=page.getByLabel('Your recorded reply');
    await expect(player).toBeVisible();
    const src=await player.getAttribute('src');
    expect(src).toMatch(/^blob:/);
    expect(await page.evaluate(()=>window.take.getAudioTracks()[0].readyState)).toBe('ended');
    await player.evaluate(element=>element.play());
    await button(page,'Show replies').click();
    await decide(page,cases.fr[2].meeting[0],'Next turn');
    await expect.poll(()=>page.evaluate(()=>window.revoked)).toContain(src);
    await expect(player).toHaveCount(0);
    await button(page,'Record a reply').click();
    await expect(button(page,'Stop')).toBeVisible();
    await page.getByLabel('Learning language').selectOption('es');
    await expect.poll(()=>page.evaluate(()=>window.take.getAudioTracks()[0].readyState)).toBe('ended');
    expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('blob:');
    expect(unexpected).toEqual([]);
    expect(await page.pageErrors()).toEqual([]);
});

test('the original French professional suite keeps its language and gives one reward for the finished tech draft',async({page})=>{
    await page.setViewportSize({width:363,height:720});
    await start(page,'es','/real-world/professional');
    const xp=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress'))?.xp ?? 0);
    const before=await xp();
    const job=cases.fr[1];
    await link(page,'Technology').click();
    await link(page,'Email builder').click();
    await expect(page.locator('.wk-paper')).toContainText(job.subject);
    await audit(page);
    for(const row of job.email) await decide(page,row,'Add to draft',true);
    await expect.poll(xp).toBe(before+50);
    await expect(page.locator('.wk-complete')).toContainText('0 of 4 lines');
    await link(page,'Start the meeting').click();
    await expect(page.locator('.wk-prompt')).toContainText(job.meeting[0].line);
    await button(page,'Show replies').click();
    await decide(page,job.meeting[0],'Next turn',true);
    await button(page,'Show replies').click();
    await decide(page,job.meeting[1],'See the outcome');
    await expect.poll(xp).toBe(before+60);
    await expect(page.locator('.wk-complete')).toContainText(job.reply);
    await link(page,'Other assignments').click();
    await expect(page.locator('.gl-topic')).toHaveCount(4);
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.language'))).toBe('es');
    expect(await page.pageErrors()).toEqual([]);
});
