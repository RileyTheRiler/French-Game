import { expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';

export async function start(page,lang,url,selector='.gl-book') {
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
    await expect(page.locator(selector)).toBeVisible();
}

export async function hear(page,location,slow=false) {
    const before = await page.evaluate(()=>window.played.length);
    await button(location,slow?'Listen slowly':'Listen').first().click();
    await expect.poll(()=>page.evaluate(()=>window.played.length)).toBe(before+1);
}

export async function audit(page) {
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const {violations} = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
}

export async function simulatedMicrophone(page) {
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
}
