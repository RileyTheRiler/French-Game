import { expect } from '@playwright/test';
import { correctionPair } from '../src/learning/picnic/corrections.js';
import { sayChange } from './corrections.js';
import { appointment, askAgain, hours, places, updateLine } from '../src/learning/exchange/lines.js';
import { deal } from '../src/learning/exchange/round.js';

const scenarios=Array.from({length:8},(_,i)=>deal(null,i/8));
export const control=(scope,name)=>scope.getByRole('button',{name,exact:true});

export async function getAssignment(page,lang,{pair=false,press=el=>el.click(),listen,check}={}) {
    const game=page.locator('.bs-layout');
    const act=name=>press(control(game,name));
    await expect(game).toHaveAttribute('data-phase','start');
    await press(game.locator('.bs-choice button').nth(pair?1:0));
    const read=async(first)=>{
        const box=game.locator('.bs-message').first();
        await expect(box.locator('.bs-line')).toHaveCount(0);
        await expect(control(game,first?'Next message':'Pass on the plan')).toBeDisabled();
        await press(control(box,'Read message'));
        const text=await box.locator('.bs-line').textContent();
        await listen?.(box,text,first?'Listen':'Listen slowly');
        await press(control(box,'Meaning'));
        await check?.(page);
        await act(first?'Next message':'Pass on the plan');
        return text;
    };
    const before=await read(true);
    const update=await read(false);
    await expect(game).toHaveAttribute('data-phase','write');
    await expect(game).not.toContainText(before);
    await expect(game).not.toContainText(update);
    const matching=scenarios.filter(card=>appointment(lang,card.original)[0]===before&&updateLine(lang,card)[0]===update);
    expect(matching).toHaveLength(1);
    return matching[0];
}

export async function exchange(page,lang,{pair=false,full=false,press=el=>el.click(),listen,check}={}) {
    const game=page.locator('.bs-layout');
    const act=name=>press(control(game,name));
    const state=name=>expect(game).toHaveAttribute('data-phase',name);
    const card=await getAssignment(page,lang,{pair,press,listen,check});
    const target=card.target;
    const goal=appointment(lang,target)[0];
    const wrong=appointment(lang,card.original)[0];
    const write=async text=>{
        await game.locator('#bs-text').fill(text);
        await act(pair?'Hide and pass':'Send to Noa');
    };
    const cover=async phase=>{
        await state(phase);
        await expect(game.locator('textarea,[data-pronounce],input,.bs-map,.bs-plan,details')).toHaveCount(0);
        await expect(game).not.toContainText(wrong);
        await expect(game).not.toContainText(goal);
        await check?.(page);
    };
    const radio=(q,name)=>game.getByRole('group',{name:q,exact:true}).getByRole('radio',{name,exact:true});
    const select=(q,name)=>press(radio(q,name).locator('..'));
    await write(wrong);
    if(pair){
        await cover('pass');
        await act('I’m the listener');
        await state('listen');
        await expect(game).not.toContainText(goal);
        await expect(game.locator('[data-private-reading] .bs-line')).toHaveText(wrong);
        await expect(control(game,'Set first plan')).toBeDisabled();
        await select('Where?',places[card.original.place]);
        await select('When?',hours[card.original.time]);
        await act('Set first plan');
        await cover('return');
        await act('I’m the speaker');
    }
    await state('check');
    await expect(game.locator('.bs-plan')).toContainText(places[card.original.place]);
    await expect(game.locator('.bs-plan')).toContainText(hours[card.original.time]);
    await expect(game).not.toContainText(goal);
    await expect(game.locator('.bs-parcel')).toHaveAttribute('data-place',card.original.place);
    await act('Correct a detail');
    await state('repair');
    await check?.(page);
    if(pair){
        await act('Say it aloud');
        await act('Pass to listener');
        await cover('pass');
        await act('I’m the listener');
        await expect(game.locator('[data-private-reading]')).toHaveCount(0);
        await expect(game).toContainText('aloud');
        await expect(radio('Where?',places[card.original.place])).toBeChecked();
        await expect(radio('When?',hours[card.original.time])).toBeChecked();
        if(card.change==='time') await select('When?',hours[target.time]);
        else await select('Where?',places[target.place]);
        await act('Set final plan');
        await cover('together');
        await act('See what happened');
    } else if(full) {
        const plans=correctionPair(lang,target,card.change,card.original[card.change]);
        await write(plans[1]+(lang==='fr'?' Peut-être.':' Tal vez.'));
        await state('repair');
        await write(plans[1]);
    } else {
        const place=lang==='fr'?(target.place==='station'?'À la gare':'Au parc'):
            (target.place==='station'?'En la estación':'En el parque');
        const time=lang==='fr'?(target.time==='two'?'À deux heures':'À trois heures'):
            (target.time==='two'?'A las dos':'A las tres');
        await write(card.change==='time'?time:place);
    }
    await state('done');
    await expect(game).toContainText('The book made it!');
    const result=game.locator('.bs-result');
    await expect(result.first().locator('[data-outcome=different]')).toHaveCount(1);
    await expect(result.last().locator('[data-outcome=same]')).toHaveCount(2);
    await expect(game.locator('.bs-parcel')).toHaveAttribute('data-place',target.place);
    const reply=game.locator('.bs-card>.bs-message');
    await expect(reply.locator('.bs-line')).toHaveText(goal);
    await listen?.(reply,goal);
    await press(game.locator('summary').filter({hasText:'How we played'}));
    await expect(game).toContainText(pair?'written then spoken':'written then written');
    await expect(game).toContainText('text opened');
    await check?.(page);
    await sayChange(page,lang,card,{press,listen,check});
    return card;
}

export async function missing(page,lang,listen){
    const box=page.locator('.bs-message').first();
    const line=askAgain(lang,'both')[0];
    await expect(box.locator('.bs-line')).toHaveText(line);
    await listen?.(box,line);
}
