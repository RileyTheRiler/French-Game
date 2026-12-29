import {expect} from '@playwright/test';
import {lookupWord} from './letter-position.js';

// Vite development serves a small JS module exporting the URL first.
// Only intercept the request for the actual JSON, including a cache key.
export const extraList=/\/fr-lookup(?:-[\w-]+)?\.json(?:\?(?!.*\bimport\b)|$)/;

export async function checkLookup(lookup,word,ipa,letters,sounds) {
    await lookupWord(lookup,word);
    await expect(lookup.locator('.sound-heading .ipa')).toHaveText('/'+ipa+'/');
    const tile=lookup.locator('.sound-parts button').filter({has:lookup.page().getByText(letters,{exact:true})});
    await expect(tile.locator('.ipa')).toHaveText(sounds);
    await tile.press('Enter');
    await expect(tile).toHaveAttribute('aria-pressed','true');
    await expect(lookup.locator('.sound-panel > small')).not.toContainText('Spelling estimate');
}

export async function useFrenchList(lookup) {
    await checkLookup(lookup,'adoptent','adɔpt','ent','silent');
    await expect(lookup.locator('.sound-tip')).toContainText('silent');
    await checkLookup(lookup,'écoutaient','ekutɛ','aient','/ɛ/');
    await checkLookup(lookup,'AGRICULTEUR','agʁikyltœʁ','EU','/œ/');
    await checkLookup(lookup,'CRAYONS','kʁɛjɔ̃','AY','/ɛ/ /j/');
}
