import { expect } from '@playwright/test';
import { SENTENCE_BLUEPRINTS } from '../src/data/sentenceBlueprints.js';

// The same short turn is used in the browser, the offline app and the
// deployment check. Only the latter two need the installed voice data.
export async function changeLine(page, index, {press=b=>b.click(),listen,check}={}) {
    const button=(name,scope=page)=>scope.getByRole('button',{name,exact:true});
    const item=SENTENCE_BLUEPRINTS[index];
    const model=page.locator('.bp-model');
    const turn=page.locator('.bp-try');
    const draft=turn.getByRole('textbox');
    const branch=['chat','viande','lui'][index];
    const fresh=['chien','poisson','livre'][index];
    const inspect=async(scope,word)=>{
        await press(button(word,scope));
        const panel=page.getByRole('dialog',{name:'Pronunciation of '+word});
        await expect(panel).toBeVisible();
        expect((await panel.locator('.pair > b').allTextContents()).join('')).toBe(word);
        if(listen)await listen(panel,word);
        await press(button('Close pronunciation',panel));
        await expect(panel).toHaveCount(0);
    };
    await press(button(item.sentence));
    await expect(model.getByRole('heading')).toHaveText(item.sentence);
    if(listen)await listen(model,item.sentence,'Listen to the sentence');
    await inspect(page.locator('.bp-piece > strong').filter({hasText:new RegExp('^'+branch+'$')}),branch);
    if(check)await check(page);
    await press(button('Try a new line'));
    await expect(turn.getByRole('heading',{name:item.change.title})).toBeFocused();
    await expect(page.locator('.bp-picker,.bp-tree,.bp-model')).toHaveCount(0);
    await press(turn.locator('summary'));
    await expect(turn.locator('details')).toContainText(item.change.hints[0][1]);
    const attempt='Ma première réponse';
    await draft.fill(attempt);
    if(check)await check(page);
    await press(button('Show an example'));
    await expect(model.getByRole('heading')).toHaveText(item.change.sentence);
    await expect(model.getByRole('heading')).toBeFocused();
    await expect(draft).toHaveValue(attempt);
    if(listen)await listen(model,item.change.sentence,'Listen to the sentence');
    await inspect(model,fresh);
    if(check)await check(page);
    await press(button('Cover the example and edit'));
    await expect(model).toHaveCount(0);
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue(attempt);
    await press(button('Back to the tree'));
    await expect(model.getByRole('heading')).toHaveText(item.sentence);
    await expect(draft).toHaveCount(0);
    await press(button('Try a new line'));
    await expect(draft).toHaveValue('');
    await press(button('Back to the tree'));
    await expect(button(item.sentence)).toHaveAttribute('aria-pressed','true');
}
