import { expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';

export async function start(page,lang,url) {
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
