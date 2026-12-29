import { expect } from '@playwright/test';
import { passageText } from '../src/data/passage.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';

const button=(page,name)=>page.getByRole('button',{name,exact:true});

export const savedBookStats = page => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
export const cover = (page, story) => page.locator('[data-book="'+story.id+'"]');

export async function startBook(page, story) {
    await cover(page,story).click();
    await expect(page.getByRole('heading',{name:'Read with Luc'})).toBeFocused();
    const passage = page.locator('[data-passage]');
    const text = passageText(story.content);
    await expect(passage).toHaveText(text);
    await expect(passage.locator('button[data-pronounce]')).toHaveCount(phraseTokens(text).length);
}

// Reuse this path offline so a failed request cannot quietly fall back to
// the device's voice. The listener checks the bytes the browser played.
export async function readBook(page, story, listen, retry=false) {
    const { content, quiz, evidence, retell } = story;
    await startBook(page,story);
    await button(page,'Normal speed').click();
    await expect(button(page,'Slow speed')).toHaveAttribute('aria-pressed','true');
    await listen(page,passageText(content),'Listen to passage');
    await button(page,'Check understanding').click();
    await expect(page.getByRole('heading',{name:'Luc’s question'})).toBeFocused();
    await listen(page,quiz.question,'Listen to question');
    for (const [i,option] of quiz.options.entries()) {
        await listen(page,option,'Listen to option '+(i+1));
    }
    if (retry) {
        await button(page,quiz.options.find(option=>option!==quiz.correctAnswer)).click();
        await expect(page.getByText('Take another look')).toBeVisible();
        await expect(button(page,quiz.correctAnswer)).toBeDisabled();
        await expect(page.getByText(evidence.english)).toHaveCount(0);
        await listen(page,evidence.text,'Replay evidence');
        await button(page,'Review passage').click();
        await expect(page.locator('[data-passage]')).toHaveText(passageText(content));
        await button(page,'Hide passage').click();
        await button(page,'Try again').click();
        await expect(button(page,quiz.options[0])).toBeFocused();
    }
    await button(page,quiz.correctAnswer).click();
    await expect(page.getByText(evidence.english)).toBeVisible();
    await listen(page,evidence.text,'Replay evidence');
    await button(page,'Finish reading').click();
    await expect(page.getByRole('heading',{name:'Change one detail'})).toBeFocused();
    await expect(page.locator('main')).toContainText(retell.prompt);
    const model = page.locator('#story-example');
    await expect(model).toBeHidden();
    await expect(model).toBeEmpty();
    await button(page,'Show an example').click();
    await expect(model.getByText(retell.english,{exact:true})).toBeVisible();
    await listen(page,retell.text,'Listen to example');
    await button(page,'Hide example').click();
    await expect(model).toBeEmpty();
    await button(page,'Back to Library').click();
    await expect(cover(page,story)).toBeFocused();
}
