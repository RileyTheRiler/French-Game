import {expect} from '@playwright/test';
import {callAt} from '../src/learning/data/rehearsal.js';

const button=(el,name)=>el.getByRole('button',{name,exact:true});
const pass=number=>number===1?'One pass':'Two passes';
const choice=(page,text)=>page.getByRole('group',{name:text,exact:true});

export async function hearCall(page,lang,listen,index=0,people=null) {
    const card=page.locator('.cast-card');
    const incoming=card.locator('.cast-audio');
    const transcript=card.locator('.cast-transcript');
    const pick=n=>button(card,pass(n)).click();
    const expectStep=async name=>{
        await expect(card.locator('h2')).toHaveText(name);
        await expect(card.locator('h2')).toBeFocused();
    };
    const first=callAt(lang,index,1);
    await expect(page.locator('.cast-event h1')).toHaveText(first.event);
    await expect(button(card,'Ask how many')).toBeDisabled();
    await expect(button(card,pass(1))).toBeDisabled();
    await expect(transcript).toBeEmpty();
    await expect(card.locator('.cast-note')).toHaveCount(0);
    if (!first.shared && !people) {
        // Production chooses the visitor count randomly. Read what the
        // player can see and verify that the recording agrees with it.
        await button(card,'Read message').click();
        people=(await transcript.textContent())===first.notes[0]?1:2;
        await button(card,'Hide message').click();
    }
    await listen(incoming,callAt(lang,index,people??1).message);
    await expect(transcript).toBeEmpty();
    if (first.shared) {
        for(const n of [1,2]) {
            await pick(n);
            await expect(card.getByRole('status')).toContainText('Ask Lina');
            await expect(card).toHaveAttribute('data-step','message');
        }
        await button(card,'Read message').click();
        if (lang==='fr') {
            await expect(transcript.locator('strong')).toHaveText(first.notes);
        } else {
            await expect(transcript).toHaveText(first.shared);
        }
    } else {
        await pick(3-people);
        await expect(card.getByRole('status')).toContainText('Listen again');
        await listen(incoming,first.notes[people-1],'Listen slowly');
    }
    if (first.shared || index===0) {
        await button(card,'Ask how many').click();
        await expectStep('Check with Lina');
        await expect(card.locator('.cast-phrase')).toHaveCount(0);
        await button(card,'Show a question').press('Enter');
        await listen(card,first.ask);
        await button(card,'Ask Lina').click();
        await expectStep('Lina replies');
        await expect(transcript).toBeEmpty();
        await expect(button(card,pass(2))).toBeDisabled();
        await button(card,'Read message').click();
        if (!people) people=(await transcript.textContent())===first.reply?1:2;
        const reply=callAt(lang,index,people).reply;
        await expect(transcript).toHaveText(reply);
        await listen(incoming,reply,'Listen slowly');
        await pick(3-people);
        await expect(card.getByRole('status')).toContainText('Look for the number');
    }
    const call=callAt(lang,index,people);
    await pick(people);
    await expectStep('Leave a note for Sam');
    await expect(card.locator('.cast-confirm')).toContainText(pass(people));
    for(const text of call.notes) await listen(choice(card,text),text);
    await button(choice(card,call.notes[2-people]),'Leave this note').click();
    await expect(card.getByRole('status')).toContainText('different number');
    await button(choice(card,call.note),'Leave this note').click();
    await expectStep('On the rehearsal list');
    await expect(card.locator('.cast-phrase:visible strong')).toHaveText(call.note);
    await card.locator('summary').click();
    if(call.example) await listen(card.locator('.cast-compare>.cast-phrase'),call.example);
    for(const [i,word] of call.words.entries()){
        const box=card.locator('.cast-words .cast-phrase').nth(i);
        await listen(box,word);
        await button(box,word).press('Enter');
        const panel=page.getByRole('dialog');
        await expect(panel.locator('.sound-heading strong')).toHaveText(word);
        await listen(panel,word,'Slowly');
        await page.keyboard.press('Escape');
        await expect(button(box,word)).toBeFocused();
        await listen(card.locator('.cast-lines .cast-phrase').nth(i),call.notes[i]);
    }
    return call;
}
