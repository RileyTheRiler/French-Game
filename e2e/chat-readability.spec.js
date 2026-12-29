import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { enlargeText } from './reading';
import { SCENARIOS } from '../src/data/conversationScenarios';
import { CONVERSATION_PROMPTS } from '../src/data/conversationPrompts';

for(const path of ['/game/conversation','/game/free-chat']){
    test(path+' · all choices are legible when they become focusable',async({page})=>{
        await page.setViewportSize({width:320,height:710});
        await page.emulateMedia({reducedMotion:'reduce'});
        // A check after an animation ends misses cards that were already
        // available to keyboard users while their text was transparent.
        await page.addInitScript(()=>{
            window.faded=[];
            new MutationObserver(()=>{
                for (const b of document.querySelectorAll('main button.glass-panel:not(:disabled)')) {
                    for(let current=b;current;current=current.parentElement) {
                        if(getComputedStyle(current).opacity!=='1'){
                            const title=b.querySelector('h3')?.textContent;
                            if(!window.faded.includes(title))window.faded.push(title);
                            break;
                        }
                    }
                }
            }).observe(document,{childList:true,subtree:true});
        });
        await page.goto(path);
        const buttons=page.locator('main button.glass-panel');
        const free=path.endsWith('/free-chat');
        const sets=free?['Beginner','Intermediate','Advanced']:['All'];
        for(const [i,level] of sets.entries()){
            if(i)await page.getByRole('button',{name:level,exact:true}).press('Enter');
            const items=free?CONVERSATION_PROMPTS.filter(item=>item.difficulty===level):SCENARIOS;
            expect(items.length).toBeGreaterThan(0);
            await expect(buttons.locator('h3')).toHaveText(items.map(item=>item.title));
            await buttons.last().focus();
            await expect(buttons.last()).toBeFocused();
            expect(await page.evaluate(()=>window.faded)).toEqual([]);
            if(!i){
                const {violations}=await new AxeBuilder({page})
                    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
                expect(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
                await enlargeText(page,'main');
            }
            expect(await page.locator('main :is(button,span,h3,p)').evaluateAll(nodes=>nodes.filter(e=>{
                const r=e.getBoundingClientRect();
                return r.x< -1 || r.right>innerWidth+1 || e.clientWidth>0 && e.scrollWidth>e.clientWidth+2;
            }).map(e=>[e.tagName,e.innerText.slice(0,34)]))).toEqual([]);
        }
        expect(await page.pageErrors()).toEqual([]);
    });
}
