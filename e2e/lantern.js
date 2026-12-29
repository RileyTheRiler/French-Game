import { hearNumber } from './number-sounds.js';
import { expect } from '@playwright/test';
import { deal, examples, labels, question } from '../src/learning/lantern/plans.js';

export const button=(scope,name)=>scope.getByRole('button',{name,exact:true});

export async function cover(page,code,press=el=>el.click()){
    const game=page.locator('.ln');
    await expect(game.locator('[data-stage]')).toHaveAttribute('data-stage','start');
    if(code){
        await press(game.locator('summary'));
        await game.locator('#card-choice').selectOption(code);
    }
    await press(button(game,'I’m Lina · Show my plan'));
    const id=(await game.locator('.ln-tag').textContent()).slice(-1);
    if(code) expect(id).toBe(code);
    const card=deal(id);
    expect(card.id).toBe(id);
    const locations=[card.original,card.target].flatMap(p=>[labels[p.place],labels[p.time]]);
    await expect(game.locator('.ln-plan span')).toHaveText(locations);
    await press(button(game,'Cover the plan'));
    await expect(game.locator('.ln-head')).toBeFocused();
    return card;
}

// A listener sees no clues about either option before the two answers
// have been set aside. A pair of humans decides whether to light the square.
export async function lantern(page,lang,{
    code=lang==='fr'?'B':'C', repair=true, press=el=>el.click(), check, listen
}={}){
    const game=page.locator('.ln');
    const act=name=>press(button(game,name));
    const first='First note · still unsure';
    const last='Second note · reply received';
    const blind=async phase=>{
        await expect(game.locator('[data-stage]')).toHaveAttribute('data-stage',phase);
        await expect(game.locator('.ln-plan,.ln-response,select,details,[type=radio]')).toHaveCount(0);
        await expect(game).not.toContainText(/18:00|19:00|Café|Cinema|First note|Second note/);
        await expect(game.locator('.ln-head')).toBeFocused();
        await check?.(page);
    };
    const card=await cover(page,code,press);
    await blind('handover');
    await act('I’m Sam · My turn');
    await blind('first');
    await game.getByLabel(/Your first answer/).fill(first);
    await act('Set first answer aside');
    await blind('ask');
    await expect(game.locator('.ln-words')).toHaveText(question[lang]);
    await listen?.(game,question[lang],'Listen slowly');
    await act('I’ve heard Lina’s reply');
    await blind('second');
    const reply=game.getByLabel(/After asking/);
    await expect(reply).toHaveValue('');
    await reply.fill(last);
    await act('Hear the question again');
    await blind('ask');
    await act('I’ve heard Lina’s reply');
    await expect(reply).toHaveValue(last);
    await act('Keep this answer');
    await blind('ready');
    await act('We’re together · Reveal');
    await expect(game.locator('.ln-text')).toHaveText([first,last]);
    await expect(game.locator('.ln-plan span')).toHaveText([labels[card.target.place],labels[card.target.time]]);
    await expect(game.locator('.ln-final p')).toContainText(labels[card.original[card.change]]);
    await expect(game.locator('[data-pronounce]')).toHaveCount(0);
    if(repair){
        await act('We need another try');
        await expect(game.locator('.ln-night .shade')).toHaveCount(5);
        await check?.(page);
        await act('We agree now · Light up');
    } else await act('Yes · Light the lanterns');
    await expect(game.locator('.ln-night .shine')).toHaveCount(7);
    await expect(game.locator('.ln-words')).toHaveCount(0);
    for(const [i,line] of examples(card,lang).entries()){
        await act('Show a model');
        await expect(game.locator('.ln-words')).toHaveText(line);
        await listen?.(game,line,i?'Listen slowly':'Listen');
        const word=lang==='fr'?(i?'mais':'pas'):(i?'sino':'no');
        await press(game.locator('[data-pronounce="'+word+'"]'));
        const panel=page.locator('.sound-popover');
        await expect(panel.locator('.sound-heading strong')).toHaveText(word);
        if(lang==='fr'){
            const next=line.split(' '+word+' ')[1].split(' ')[0];
            await expect(panel.locator('[data-liaison=true] .ipa')).toHaveText('/z/');
            await listen?.(panel,word+' '+next);
            await listen?.(panel,word,'Word alone');
        } else await listen?.(panel,word);
        await press(panel.getByRole('button',{name:'Close pronunciation'}));
        await expect(panel).toBeHidden();
        if(lang==='fr' && card.id==='B'){
            await press(game.locator('[data-pronounce="six"]'));
            await expect(panel.locator('.sound-heading .ipa')).toHaveText(i?'/sis/':'/siz/');
            await expect(panel.locator('.pair .ipa').last()).toHaveText(i?'/s/':'/z/');
            if(!i) {
                await listen?.(panel,'six heures');
                await listen?.(panel,'six','Word alone');
            } else await listen?.(panel,'six');
            await hearNumber(panel,'six',{press,listen,check:()=>check?.(page)});
            await press(panel.getByRole('button',{name:'Close pronunciation'}));
            await expect(panel).toBeHidden();
        }
        await check?.(page);
        await act(i?'Cover model':'Try the other order');
        await expect(game.locator('.ln-words')).toHaveCount(0);
        await expect(game.locator('.ln-cue p')).toBeFocused();
    }
    await act('Compare again');
    await expect(game.locator('.ln-text')).toHaveText([first,last]);
    await act('Yes · Light the lanterns');
    await act('Clear notes and play again');
    await expect(game.locator('[data-stage]')).toHaveAttribute('data-stage','start');
    await expect(game).not.toContainText(/First note|Second note/);
    await check?.(page);
}
