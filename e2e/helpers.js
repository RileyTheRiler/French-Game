import { expect } from '@playwright/test';
import { followStory } from '../src/learning/course';

export const button = (page,name) => page.getByRole('button',{name,exact:true});
export const cardId = page => page.locator('.ll-round').getAttribute('data-card');
export const getProfile = (page,lang) => page.evaluate(l => JSON.parse(localStorage.getItem('lingolift.v1.'+l)),lang);

export async function complete(page, item, path=0) {
    if (item.kind==='story') {
        const branch=followStory(item,path);
        await page.locator('.ll-choice').filter({hasText:branch.action}).click();
        await expect(page.locator('.ll-passage').last()).toHaveText(branch.scene);
        item=branch;
    }
    if (item.kind==='listen') await button(page,'Read transcript · guided').click();
    if (item.kind==='speak') {
        await button(page,'I practised aloud').click();
    } else if (item.options) {
        const choices=page.locator('.ll-choice');
        const index=(await choices.allTextContents()).findIndex(text=>text.slice(1).trim()===item.answer);
        expect(index, item.id).toBeGreaterThanOrEqual(0);
        await choices.nth(index).click();
    } else if (item.kind==='build') {
        const available=page.locator('.ll-pool button:enabled');
        let rest=item.answer;
        while (rest) {
            const tokens=await available.allTextContents();
            const index=tokens.findIndex(word=>word===rest || rest.startsWith(word+' '));
            expect(index,rest).toBeGreaterThanOrEqual(0);
            expect(tokens[index]).toMatch(/\p{L}/u);
            await available.nth(index).click();
            rest=rest.slice(tokens[index].length).trimStart();
        }
        await button(page,'Check').click();
    } else {
        await page.locator('#response').fill(item.answer);
        await button(page,'Check').click();
    }
    const assisted = ['listen','speak'].includes(item.kind);
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result',assisted ? 'guided' : 'correct');
}
