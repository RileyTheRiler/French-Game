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
