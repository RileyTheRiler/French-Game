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

export async function hiddenSticker(page,lang) {
    const name=await page.locator('.pt-book .sb-turn p strong').textContent();
    const thing=objects.find(t=>objectLabel[t]===name);
    expect(thing,name).toBeTruthy();
    return {thing,line:question(lang,thing).text};
}

export async function privatePlace(page,thing) {
    const img=page.locator('.pt-book .sb-scene [role=img]');
    const label=await img.getAttribute('aria-label');
    const place=places.find(p=>label.includes(`The ${objectLabel[thing]} is ${placeLabel[p]}.`));
    expect(place,label).toBeTruthy();
    return place;
}

export async function noLocation(page) {
    await expect(page.locator('.sb-scene [role=img]')).not.toHaveAccessibleName(/ is (on|under|behind|in front)/);
    await expect(page.locator('.pt-sample,.sb-landed,.sound-popover')).toHaveCount(0);
    await expect(page.locator('.sb-pin')).toHaveCount(4);
}

// Share the same real click sequence between the production and installed
// builds. Only the person holding the private picture can read the answer.
export async function playPartnerPage(page,lang,listen) {
    const turn=page.locator('.pt-book .sb-turn');
    const tap=name=>button(page,name).click();
    await tap('Start with Sun');
    const {thing,line}=await hiddenSticker(page,lang);
    await tap('How to ask');
    await listen(turn,line);
    await tap('Pass to Moon');
    await expect(page.locator('.sb-scene,.pt-sample')).toHaveCount(0);
    await tap('Moon, open your picture');
    const place=await privatePlace(page,thing);
    await tap('Help with my clue');
    await listen(turn,direction(lang,thing,place).text);
    await tap('Hide and pass to Sun');
    await noLocation(page);
    await page.locator('.sb-pin').nth(places.indexOf(place)).click();
    await tap('Check together');
    await expect(page.locator('#pt-heading')).toHaveText('Same spot!');
    await tap('Swap roles');
    await expect(page.locator('#pt-heading')).toContainText('Moon');
}
