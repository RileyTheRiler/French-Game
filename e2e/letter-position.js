import { expect } from '@playwright/test';

const button=(panel,name)=>panel.getByRole('button',{name,exact:true});

export async function lookupWord(lookup,text) {
    const field=lookup.getByRole('textbox');
    await field.fill(text);
    await field.press('Enter');
    await expect(lookup.locator('.sound-heading strong')).toHaveText(text);
}

export async function compareNasals(lookup,listen) {
    await lookupWord(lookup,'pingüino');
    const tip=lookup.locator('.sound-tip');
    const examples=lookup.locator('.sound-comparisons');
    const tiles=lookup.locator('.sound-parts .pair');
    await expect(lookup.locator('.sound-heading')).toContainText('/pinˈgwino/');
    await expect(tiles.nth(2)).toHaveAccessibleName(/first n/);
    await expect(tiles.nth(6)).toHaveAccessibleName(/second n/);
    await button(lookup,'Show the first n').click();
    await expect(tiles.nth(2)).toHaveAttribute('aria-pressed','true');
    await expect(tip).toContainText('First n');
    await expect(tip).toContainText('[ŋ]');
    await expect(tip).toContainText('back of your tongue');
    await listen(lookup,'pingüino','Slowly');
    await listen(examples,'cinco','cinco');
    await button(lookup,'Show the second n').press('Enter');
    await expect(tiles.nth(2)).toHaveAttribute('aria-pressed','false');
    await expect(tiles.nth(6)).toHaveAttribute('aria-pressed','true');
    await expect(tip).toContainText('Second n');
    await expect(tip).toContainText('ridge');
    await expect(tip).not.toContainText('[ŋ]');
    await expect(button(examples,'cinco')).toHaveCount(0);
    await listen(examples,'noche','noche');
}

// Before the choice, only the reference word is open for inspection.
// The guide for the transfer word would give away the two tongue positions.
export async function tryNunca(lookup, { press=el=>el.click(), answer='Second n', listen, check }={}) {
    const task=lookup.locator('.ll-nasals');
    const title=task.locator('summary');
    const act=name=>press(button(task,name));
    await expect(title).toHaveText('Which n in nunca?');
    await press(title);
    await expect(button(task,'First n')).toBeVisible();
    await expect(task.locator('[data-pronounce="nunca"]')).toHaveCount(0);
    await expect(task).not.toContainText('[ŋ]');
    await expect(task.locator('mark')).toHaveText(['n','n']);
    await listen?.(task,'cinco','Hear cinco');
    await check?.();
    await act(answer);
    const reply=task.locator('.nasal-key');
    await expect(reply).toBeFocused();
    await expect(reply).toContainText('Listen for the second n');
    if (answer==='Compare without choosing') await expect(reply).not.toContainText('You chose');
    else await expect(reply).toContainText('You chose the '+answer.toLowerCase());
    await expect(task.locator('li').first()).toContainText('ridge');
    await expect(task.locator('li').last()).toContainText('[ŋ]');
    for (const word of ['noche','nunca','cinco']) {
        await listen?.(task,word,'Hear '+word);
    }
    await check?.();
    await act('Try again');
    await expect(button(task,'First n')).toBeFocused();
    await expect(task.locator('.nasal-key')).toHaveCount(0);
    await press(title);
    await expect(task.locator('.nasal-task')).toHaveCount(0);
}
