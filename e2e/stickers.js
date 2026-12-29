import { expect } from '@playwright/test';
import { question, objects, objectLabel, direction, places, placeLabel } from '../src/learning/stickers/lines.js';

const button=(page,name)=>page.getByRole('button',{name,exact:true});

// Work from the same public description a screen reader user gets. The
// shuffled solution for page 2 must not be in the page until Lina answers.
export const heading=page=>page.locator('#sb-title');
export const reply=page=>page.locator('#sb-reply');

export async function sendDirection(page,text) {
    await reply(page).fill(text);
    await button(page,'Send').click();
}

export async function firstSticker(page,lang) {
    await expect(heading(page)).toHaveText('Help Lina');
    const line=await page.locator('.sb-speech .sb-line').textContent();
    const thing=objects.find(t=>question(lang,t,true).text===line);
    expect(thing,line).toBeTruthy();
    const picture=await page.locator('.sb-scene [role=img]').getAttribute('aria-label');
    const place=places.find(p=>picture.includes(`The ${objectLabel[thing]} is ${placeLabel[p]}.`));
    expect(place,picture).toBeTruthy();
    return {thing,place,line,short:direction(lang,thing,place,true).text};
}

export async function secondSticker(page,lang) {
    await expect(heading(page)).toHaveText('Your turn');
    const sticker=await page.locator('.sb-inhand+p strong').textContent();
    const thing=objects.find(t=>objectLabel[t]===sticker);
    expect(thing,sticker).toBeTruthy();
    return {thing,line:question(lang,thing).text};
}

export async function readLocation(page,lang,thing) {
    await button(page,'Read clue').click();
    const line=await page.locator('.sb-speech .sb-line').textContent();
    const place=places.find(p=>direction(lang,thing,p).text===line);
    expect(place,line).toBeTruthy();
    return {place,line,index:places.indexOf(place)};
}

export async function playStickerBook(page,lang,listen) {
    const first=await firstSticker(page,lang);
    const speaker=page.locator('.sb-speech');
    await listen(speaker,first.line);
    await sendDirection(page,first.short);
    await expect(heading(page)).toHaveText('A perfect match!');
    await listen(speaker,direction(lang,first.thing,first.place).text);
    await button(page,'Swap roles').click();
    const second=await secondSticker(page,lang);
    await sendDirection(page,second.line);
    await expect(heading(page)).toHaveText('Lina’s reply');
    const clue=await readLocation(page,lang,second.thing);
    await listen(speaker,clue.line);
    await page.locator('.sb-pin').nth(clue.index).click();
    await expect(heading(page)).toHaveText('Book complete!');
    await page.locator('.sb-question summary').click();
    await listen(page.locator('.sb-question .sb-example').first(),second.line);
}
