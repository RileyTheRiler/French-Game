import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';

function setMedia({defer=false,deny=false,speech=false}) {
    Object.defineProperty(window,'speechSynthesis',{value:undefined});
    window.plays=[];
    const play=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=async function() {
        await play.call(this);
        window.plays.push({duration:this.duration,rate:this.playbackRate});
    };
    window.revoked=[];
    const revoke=URL.revokeObjectURL;
    URL.revokeObjectURL=function(url) {window.revoked.push(url);revoke.call(URL,url);};
    window.tracks=[];
    Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
        if (deny) throw new DOMException('Denied','NotAllowedError');
        const ctx=new AudioContext();
        const out=ctx.createMediaStreamDestination();
        const source=ctx.createConstantSource();
        source.offset.value=0;
        source.connect(out);
        source.start();
        const stream=out.stream;
        window.tracks.push(stream.getAudioTracks()[0]);
        if(defer) await new Promise(resolve=>{window.releaseMicrophone=resolve;});
        return stream;
    }});
    class Recognizer {
        start() { window.speechCheck=this; }
        abort() { window.recognitionStopped=true; }
    }
    for (const name of ['SpeechRecognition','webkitSpeechRecognition']) {
        Object.defineProperty(window,name,{value:speech?Recognizer:undefined});
    }
}

const tracks=page=>page.evaluate(()=>window.tracks.map(t=>t.readyState));
const fits=async page=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
const listen = async page=>{
    const played=await page.evaluate(()=>window.plays.length);
    await button(page,'Listen').click();
    await expect.poll(()=>page.evaluate(()=>window.plays.length)).toBe(played+1);
    expect((await page.evaluate(()=>window.plays.at(-1).duration))).toBeGreaterThan(.1);
};

test.beforeEach(async({page})=>{
    await page.setViewportSize({width:360,height:775});
    await page.emulateMedia({reducedMotion:'reduce'});
});

test('French coach, minimal pairs and shadowing finish without dictation or a microphone',async({page})=>{
    await page.addInitScript(setMedia,{deny:true});
    await page.goto('/pronunciation');
    await expect(page.getByRole('heading',{name:'Pronunciation Coach'})).toBeVisible();
    await fits(page);
    await listen(page);
    await button(page,'Record').click();
    await expect(page.getByText(/Could not record/)).toBeVisible();
    await button(page,'Pairs').click();
    for(let i=0;i<5;i++){
        await button(page,'Hear the word').click();
        await page.locator('.contrast-option').first().click();
        await fits(page);
        await button(page,i===4?'Finish round':'Next pair').click();
    }
    await expect(page.getByRole('heading',{name:'Round complete'})).toBeVisible();
    await button(page,'Go back to previous page').click();
    await button(page,'Shadow').click();
    for(let i=0;i<3;i++) {
        await listen(page);
        await fits(page);
        await button(page,i===2?'Finish shadowing':'Next phrase').click();
    }
    await expect(page.getByRole('heading',{name:'Shadowing complete'})).toBeVisible();
    await button(page,'Back to coach').click();
    for(let i=0;i<5;i++) {
        await fits(page);
        await button(page,i===4?'Finish practice':'Next word').click();
    }
    await expect(page.getByRole('heading',{name:'Practice complete'})).toBeVisible();
});

test('a real rhythm recording, playback, silent clip handling, completion and cleanup',async({page})=>{
    await page.addInitScript(setMedia,{});
    await page.goto('/pronunciation');
    await button(page,'Rhythm').click();
    await expect(page.getByLabel('Syllable guide')).toBeVisible();
    await page.getByLabel('Playback speed').focus();
    await page.keyboard.press('ArrowLeft');
    await listen(page);
    expect(await page.evaluate(()=>window.plays[0].rate)).toBeCloseTo(.95);
    await expect(page.getByText(/Last model ·/)).toBeVisible();
    await button(page,'Record').click();
    await expect(button(page,'Stop recording')).toBeVisible();
    await expect(button(page,'Next word')).toBeDisabled();
    await expect(page.locator('#main-content canvas')).toBeVisible();
    expect(await tracks(page)).toEqual(['live']);
    await page.waitForTimeout(350);
    await button(page,'Stop recording').click();
    const clip=page.getByLabel('Your recording');
    await expect(clip).toBeVisible();
    const src=await clip.getAttribute('src');
    await clip.evaluate(audio=>audio.play());
    await expect(page.getByText(/No clear timing reading/)).toBeVisible();
    expect(await tracks(page)).toEqual(['ended']);
    for(let i=0;i<6;i++) await button(page,i===5?'Finish rhythm practice':'Next word').click();
    await expect(page.getByRole('heading',{name:'Rhythm practice complete'})).toBeVisible();
    expect(await page.evaluate(()=>window.revoked)).toContain(src);
    await fits(page);
});

test('leaving a shadowing take releases audio, including permission arriving late',async({page})=>{
    await page.addInitScript(setMedia,{defer:true});
    await page.goto('/pronunciation');
    await button(page,'Shadow').click();
    await button(page,'Record').click();
    await expect(button(page,'Cancel recording')).toBeVisible();
    await button(page,'Cancel recording').click();
    await page.evaluate(()=>window.releaseMicrophone());
    await expect.poll(()=>tracks(page)).toEqual(['ended']);
    await button(page,'Record').click();
    await expect(button(page,'Cancel recording')).toBeVisible();
    await button(page,'Exit shadowing').click();
    await page.evaluate(()=>window.releaseMicrophone());
    await expect.poll(()=>tracks(page)).toEqual(['ended','ended']);
    await button(page,'Shadow').click();
    await button(page,'Record').click();
    await page.evaluate(()=>window.releaseMicrophone());
    await expect(button(page,'Stop recording')).toBeVisible();
    await button(page,'Exit shadowing').click();
    await expect.poll(()=>tracks(page)).toEqual(['ended','ended','ended']);
});

test('prosody phrases play course audio and a changed phrase releases the microphone',async({page})=>{
    await page.addInitScript(setMedia,{});
    await page.goto('/lab/prosody');
    await listen(page);
    await button(page,'Record').click();
    await expect(button(page,'Stop recording')).toBeVisible();
    await button(page,'C’est la vie !').click();
    await expect(page.locator('h2')).toHaveText('C’est la vie !');
    expect(await tracks(page)).toEqual(['ended']);
    await listen(page);
    await fits(page);
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,...v.nodes.map(n=>n.target)])).toEqual([]);
});

test('dictation is optional, handles transcript failures and never requests a separate stream',async({page})=>{
    await page.addInitScript(setMedia,{speech:true});
    await page.goto('/pronunciation');
    await page.locator('summary').filter({hasText:'Optional browser dictation'}).click();
    const check=button(page,'Check what the browser hears');
    await check.click();
    await expect(page.getByText('Listening…')).toBeVisible();
    await page.evaluate(()=>window.speechCheck.onerror({error:'not-allowed'}));
    await expect(page.getByText(/Dictation is unavailable/)).toBeVisible();
    await check.click();
    await page.evaluate(()=>window.speechCheck.onresult({results:[[{transcript:document.querySelector('h2').textContent}]]}));
    await expect(page.getByText(/The words match/)).toBeVisible();
    await check.click();
    await button(page,'Shadow').click();
    await expect.poll(()=>page.evaluate(()=>window.recognitionStopped)).toBe(true);
    expect(await tracks(page)).toEqual([]);
});
