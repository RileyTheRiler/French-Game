import { expect } from '@playwright/test';
import { button, getProfile } from './helpers';
import { growthScene } from '../src/learning/growth/content';
import { stageScenes, turnsPerScene } from '../src/learning/growth/steps';

async function fits(page) {
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
}

export async function playTurn(page, turn, type) {
    const card=page.locator('.kite-turn');
    await expect(card.locator('h2')).toHaveText(turn.prompt);
    await fits(page);
    if(turn.kind==='listen') await button(card,'Listen').click();
    if(turn.pictures) {
        await button(card,turn.answer==='bear'?'teddy bear':turn.answer).click();
    } else if(turn.kind!=='build') {
        const choices=card.locator('.ll-choice>span');
        await expect(choices).toHaveCount(3);
        const i=(await choices.allTextContents()).indexOf(turn.answer);
        expect(i,turn.answer).toBeGreaterThan(-1);
        await choices.nth(i).click();
    } else {
        if(type) {
            await card.locator('input').fill(turn.answer);
        } else {
            for(const word of turn.parts) await button(card.locator('.ll-pool'),word).click();
        }
        await button(card,'Check').click();
    }
    await expect(page.locator('.kite-success .kite-example p').first()).toHaveText(turn.text ?? turn.answer);
    await fits(page);
}

// No writes or jump links. Complete the story from the visible invitation
// and use the audio, reply choices, movable pieces and written response.
export async function playChapterScenes(page,lang,stage) {
    await page.locator('.ll-kite-invite').click();
    for(const scene of stageScenes[stage]) {
        await expect(page.locator('h1')).toHaveText(scene.title);
        const {turns,close}=growthScene(lang,scene.id);
        for (const [i,turn] of turns.entries()) {
            await playTurn(page,turn,i===turnsPerScene-1);
            if(i<turnsPerScene-1) await button(page,'Next turn').click();
        }
        await expect(page.locator('.kite-success .kite-example').last()).toContainText(close[0]);
        const profile=await getProfile(page,lang);
        expect(profile.growing[scene.id]).toEqual({done:turnsPerScene,help:[]});
        if(scene.index+1<stageScenes[stage].length) await page.getByRole('link',{name:/^Next scene/}).click();
    }
    await page.locator('.kite-links').getByRole('link',{name:'My world'}).click();
}
