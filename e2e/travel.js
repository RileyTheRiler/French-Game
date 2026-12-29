import {expect} from '@playwright/test';
import {travelDesk,travelNotes} from '../src/learning/data/travel.js';
import {lookupWord} from './letter-position.js';

const button=(el,name)=>el.getByRole('button',{name,exact:true});
const touch=el=>el.click();

export async function otherWord(panel,letters,example,marked,listen,press=touch) {
    const tile=panel.locator('.pair').filter({has:panel.page().getByText(letters,{exact:true})}).first();
    await press(tile);
    await expect(tile).toHaveAttribute('aria-pressed','true');
    const list=panel.locator('.sound-comparisons');
    await expect(button(list,example).locator('b')).toHaveText(marked);
    if (listen) await listen(list,example,example);
}

export async function checkWords(lookup,lang,listen) {
    if(lang==='fr'){
        await lookupWord(lookup,'TGV');
        await otherWord(lookup,'V','VTT','V',listen);
        await otherWord(lookup,'G','LGV','G',listen);
        await lookupWord(lookup,'sandwich');
        await otherWord(lookup,'ch','match','tch',listen);
        await lookupWord(lookup,'SVP');
        await otherWord(lookup,'P','GPS','P',listen);
        await listen(lookup,'SVP');
    } else {
        await lookupWord(lookup,'marketing');
        await otherWord(lookup,'ng','camping','ng',listen);
        await expect(lookup.locator('.sound-panel')).toContainText('first syllable');
    }
}

// Production shuffles the guests. Determine the plan from the displayed
// message. With a known deal, also exercise choosing by ear alone.
export async function helpGuest(page,lang,{listen,press=touch,index=0,expected,inspect=false}={}) {
    const desk=travelDesk[lang];
    const card=page.locator('.trip-page .cast-card');
    const transcript=card.locator('.cast-transcript');
    const heading=card.locator('h2');
    await expect(heading).toHaveText(desk.guests[index]+'’s message');
    await expect(transcript).toBeEmpty();
    for(const p of desk.plans)await expect(button(card,p.action)).toBeDisabled();
    if(listen && expected) {
        await listen(card,expected.text);
        await expect(transcript).toBeEmpty();
        await expect(button(card,expected.action)).toBeEnabled();
    }
    await press(button(card,'Read message'));
    const text=await transcript.textContent();
    const note=travelNotes(lang).find(n=>n.text===text);
    expect(note,text).toBeDefined();
    if(expected)expect(note.text).toBe(expected.text);
    if(listen&&!expected)await listen(card,text);
    if(inspect){
        const [word,other]=desk.words;
        await press(button(transcript,word));
        const dialog=page.getByRole('dialog');
        const letters=lang==='fr'?'V':'ng';
        await otherWord(dialog,letters,other,letters,listen,press);
        await press(button(dialog,'Close pronunciation'));
        await expect(dialog).toHaveCount(0);
    }
    await press(button(card,'Hide message'));
    await expect(transcript).toBeEmpty();
    await press(button(card,desk.plans.find(p=>p.icon!==note.icon).action));
    await expect(card.getByRole('status')).toContainText(desk.hint);
    if(listen)await listen(card,text,'Listen slowly');
    await press(button(card,note.action));
    await expect(heading).toHaveText('Reply to '+desk.guests[index]);
    await expect(heading).toBeFocused();
    await expect(card.locator('.cast-confirm')).toHaveText(note.reason);
    await expect(card.locator('.trip-response')).toBeEmpty();
    await press(button(card,'Show a reply'));
    await expect(card.locator('.trip-response strong')).toHaveText(note.reply);
    if(listen)await listen(card.locator('.trip-response'),note.reply);
    await press(card.locator('summary'));
    const words=card.locator('.cast-words .cast-phrase');
    await expect(words.locator('strong')).toHaveText(desk.words);
    if(listen)for(const [i,word] of desk.words.entries())await listen(words.nth(i),word);
    return note;
}
