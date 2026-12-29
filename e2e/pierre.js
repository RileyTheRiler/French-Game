import { expect } from '@playwright/test';
import { stops } from '../src/games/SentenceBuilder/scenarios.js';
import { chapterDeck, cluesFor } from '../src/games/SentenceBuilder/day.js';
import { recordingCheck } from '../scripts/recording-check.mjs';

const button=(page,name)=>page.getByRole('button',{name,exact:true});
const speaker=turn=> turn.speaker==='Lina'?'Listen to Lina’s reply':'Listen to the server’s reply';

export async function dayVoices(page) {
    const guide=await recordingCheck(page,'fr');
    const pierre=await recordingCheck(page,'fr',true);
    return {
        line: async(scope,text)=>{
            await pierre(scope,text,'Listen to Pierre');
            await guide(scope,text,'Compare the course voice');
        },
        reply: async(scope,turn)=>guide(scope,turn.reply,speaker(turn))
    };
}

export async function speakTurn(page,puzzle,voices,typing=false) {
    const { turn, tokens } = puzzle;
    await expect(page.getByRole('heading',{name:turn.translation,exact:true})).toBeVisible();
    const field=page.getByRole('textbox',{name:'Your French translation'});
    if(typing) {
        if(!await field.count())await button(page,'Type my answer').click();
        await field.fill(turn.targetSentence.toLowerCase().replaceAll('’',"'").replace(/[,.?]/g,'').trim());
        await field.press('Enter');
    } else {
        if(await field.count())await button(page,'Use word tiles').click();
        for(const tile of tokens)await button(page,'Add word '+tile.text).first().press('Enter');
        await button(page,'Check answer').press('Enter');
    }
    await expect(page.locator('[data-reply]')).toHaveText(turn.reply);
    await voices.line(page,turn.targetSentence);
    await voices.reply(page,turn);
    await expect(page.getByText(turn.meaning,{exact:true})).toHaveCount(0);
    await button(page,'Show meaning').click();
    await expect(page.getByText(turn.meaning,{exact:true})).toBeVisible();
}

export async function playStop(page,stop,voices,{start=true,typing=false,review=false}={}) {
    if(start)await button(page,stop.title).click();
    const deck=chapterDeck(stop);
    for(const [i,puzzle] of deck.entries()){
        await speakTurn(page,puzzle,voices,typing || i%2===1);
        await button(page,i===deck.length-1?'Check what happened':'Continue the conversation').click();
    }
    const {recall}=stop;
    await expect(page.getByRole('heading',{name:recall.question})).toBeVisible();
    await expect(button(page,'Show an example')).toHaveCount(0);
    if(review) {
        await button(page,recall.options.find(o=>o!==recall.answer)).click();
        await expect(page.getByText(recall.clue)).toBeVisible();
        await expect(button(page,'Show an example')).toHaveCount(0);
        await button(page,'Review the conversation').click();
        for(const turn of cluesFor(stop)){
            const clue=page.getByRole('group',{name:turn.context});
            await voices.line(clue,turn.targetSentence);
            await voices.reply(clue,turn);
            await button(clue,'Show meaning').click();
            await expect(clue).toContainText(turn.meaning);
        }
        await button(page,'Hide conversation').click();
        await expect(page.locator('#day-review')).toBeEmpty();
    }
    await button(page,recall.answer).click();
    await expect(page.getByText(recall.why)).toBeVisible();
    const example=page.locator('#day-model');
    await expect(example).toBeEmpty();
    await button(page,'Show an example').click();
    await expect(example).toContainText(recall.model);
    await expect(example).toContainText(recall.meaning);
    await voices.line(example,recall.model);
    await button(page,'Hide example').click();
    await expect(example).toBeEmpty();
}

export async function startDay(page) {
    const first=stops[0];
    await button(page, first.title).click();
    await speakTurn(page,chapterDeck(first)[0],await dayVoices(page));
    await button(page,'Continue the conversation').click();
    await expect(page.getByRole('heading',{name:first.turns[1].translation})).toBeVisible();
}
