import { expect } from '@playwright/test';
import { gardenWords, locationNames, objects, places } from '../src/learning/garden/lines.js';

const control=(el,name)=>el.getByRole('button',{name,exact:true});
const wordsOn=el=>el.locator('.gd-utterance');

// Read what the game actually sent. The prompt, two layouts and order of
// examples are independent. This works for touch, keyboard and installed play.
export async function findToy(page,lang,{listen,press=el=>el.click(),check,examples=false,repair=true,spot='tree'}={}) {
    const game=page.locator('.gd-game');
    const click=name=>press(control(game,name));
    const say=(el,phrase,action)=>listen?.(el,phrase,action);
    const hear=game.locator('.gd-speech').first();
    const line=game.locator('h2');
    const input=game.getByRole('textbox');
    const words=gardenWords(lang);
    await expect(line).toHaveText('What can Mum see?');
    await expect(wordsOn(hear)).toHaveCount(0);
    await click('Read message');
    const cue=await wordsOn(hear).textContent();
    const target=objects.find(id=>cue===words.cue(id));
    expect(target,lang+' cue '+cue).toBeTruthy();
    const selected=objects.find(id=>id!==target);
    await say(hear,cue);
    if(repair) {
        await click('Point to the '+words.name(selected));
        const wrong=game.locator('.gd-repair');
        await expect(wordsOn(wrong)).toHaveText(words.identify(selected));
        await say(wrong,words.identify(selected),'Listen slowly');
    }
    const right=control(game,'Point to the '+words.name(target));
    await press(right);
    await expect(line).toHaveText('There it is!');
    await expect(line).toBeFocused();
    const named=await game.locator('.gd-spot[data-result=match]').getAttribute('class');
    const seenAt=places.find(place=>named.includes('gd-'+place));
    await expect(wordsOn(game)).toHaveText([words.point,words.report(target,seenAt)]);
    await say(hear,words.point);
    await say(game.locator('.gd-speech').last(),words.report(target,seenAt));
    await click('Let Mum hide it');
    await expect(game.locator('.gd-scene .prop')).toHaveCount(0);
    if(examples) {
        await click('Use an example');
        const example=game.locator('.gd-model').last();
        await say(example,words.question(target));
        await click('Ask about the object');
    } else {
        await input.fill(words.ask);
        await click('Ask Mum');
    }
    await expect(line).toHaveText('Where did Mum put it?');
    await expect(wordsOn(hear)).toHaveCount(0);
    await click('Read message');
    const hint=await wordsOn(hear).textContent();
    const goal=places.find(place=>hint===words.tell(place));
    expect(goal,lang+' hint '+hint).toBeTruthy();
    await say(hear,hint,'Listen slowly');
    if(repair) {
        const miss=places.find(place=>place!==goal);
        await click('Look '+locationNames[miss]);
        const result=game.locator('.gd-repair');
        await expect(result).toBeVisible();
        await expect(game.locator('[data-do=look]')).toHaveCount(2);
        await say(result,await wordsOn(result).textContent());
    }
    await click('Look '+locationNames[goal]);
    await expect(line).toHaveText('You found it!');
    await expect(wordsOn(hear)).toHaveText(words.report(target,goal));
    await check?.(page);
    await click('Take the '+words.name(selected));
    await expect(game.locator('[data-do=hide]')).toHaveCount(3);
    await click('Hide it '+locationNames[spot]);
    await expect(wordsOn(hear)).toHaveText(words.question(selected));
    await say(hear,words.question(selected));
    if(repair) {
        const wrong=places.find(place=>place!==spot);
        await input.fill(words.tell(wrong));
        await click('Tell Lina');
        await expect(line).toHaveText('Lina tried that spot');
        await expect(wordsOn(hear)).toHaveText(words.empty);
        await expect(game.locator('.gd-spot[data-result=miss]')).toHaveAccessibleName('Empty spot '+locationNames[wrong]);
        await expect(input).toHaveValue(words.tell(wrong));
        await say(hear,words.empty);
        await check?.(page);
    }
    if(examples) {
        await click('Show short messages');
        const row=game.locator('.gd-model').filter({hasText:words.tell(spot)});
        await expect(row).toHaveCount(1);
        await say(row,words.tell(spot));
        await press(row.locator('.ll-btn'));
    } else {
        await input.fill(words.report(selected,spot));
        await click('Tell Lina');
    }
    await expect(line).toHaveText('Together again');
    await expect(wordsOn(hear)).toHaveText(words.found);
    await say(hear,words.found);
    await press(game.locator('.gd-again>summary'));
    const both=game.locator('.gd-again');
    await expect(wordsOn(both)).toHaveText([words.question(selected),words.report(selected,spot)]);
    await say(both.locator('.gd-speech').last(),words.report(selected,spot));
    await check?.(page);
    return {target,selected,spot};
}
