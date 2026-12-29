import { test, expect } from '@playwright/test';
import { reviewerHTML } from '../scripts/listening-review.mjs';
import { soundForms } from '../scripts/sound-review.mjs';
import { enlargeText } from './reading';

test('offline listener pages keep instructions, clip codes and controls inside a narrow screen',async({page,context})=>{
    await page.setViewportSize({width:320,height:720});
    await context.setOffline(true);
    for(const lang of ['fr','es']) {
        const forms=soundForms(lang);
        expect(forms.length).toBeGreaterThan(0);
        for(const form of forms){
            await page.setContent(reviewerHTML(form,'0123456789ab'));
            await enlargeText(page,'main');
            await expect(page.locator('audio[controls]')).toHaveCount(form.rows.length);
            const clipped=await page.evaluate(()=>{
                const issues=[];
                const root=document.documentElement;
                if(root.scrollWidth>innerWidth+1)issues.push('page');
                for(const node of document.querySelectorAll('header,small,h1,p,section,b,audio')){
                    const box=node.getBoundingClientRect();
                    if(!box.width || box.left<0 || box.right>innerWidth+1 ||
                       (node.clientWidth && node.scrollWidth>node.clientWidth+1)){
                        issues.push(node.localName);
                    }
                }
                return issues;
            });
            expect(clipped,form.id).toEqual([]);
        }
    }
    expect(await page.pageErrors()).toEqual([]);
});
