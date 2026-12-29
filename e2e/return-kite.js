import { expect } from '@playwright/test';
import { correctionPair } from '../src/learning/picnic/corrections.js';
import { sayChange } from './corrections.js';
import { clocks, dialogue, names } from '../src/learning/return/lines.js';
import { meeting } from '../src/learning/return/meeting.js';
import { signs } from '../src/learning/data/signs.js';

const control=(el,name)=>el.getByRole('button',{name,exact:true});

export async function returnKite(page,lang,{listen,press=el=>el.click(),origin='new',models=false,full=false,check}={}) {
    const game=page.locator('.kt-layout');
    const act=name=>press(control(game,name));
    const state=step=>expect(game).toHaveAttribute('data-phase',step);
    const input=game.locator('#kt-letter');
    const notes=game.locator('.kt-card .kt-note:visible');
    const hear=(box,phrase,button)=>listen?.(box,phrase,button);
    const words=dialogue(lang);
    const screen=async()=>check?.(page);
    const first={place:'bakery',time:'five'};
    const write=async (who,line)=>{
        await input.fill(line);
        await act('Send to '+who);
    };
    await state('invite');
    await expect(notes.first().locator('.kt-text')).toHaveText(words[origin][0]);
    await hear(notes.first(),words[origin][0]);
    const addresses=game.locator('.kt-signs>div');
    for(const i of [1,2]) await hear(addresses.nth(i-1),signs[lang][i]);
    await screen();
    if(models) {
        await press(game.locator('.kt-questions summary'));
        await act('Ask when');
        const reply=game.locator('.kt-questions .kt-note');
        await expect(reply.locator('.kt-text')).toHaveText(words.hours[0]);
        await hear(reply,words.hours[0]);
        await press(game.locator('.kt-models summary'));
        await act('Send bakery');
    } else await write('Sam',meeting(lang,{place:first.place}));
    await expect(notes.last().locator('.kt-text')).toHaveText(words.time[0]);
    await hear(notes.last(),words.time[0]);
    if(models) await act('Send 17:00');
    else await write('Sam',meeting(lang,{time:first.time}));
    await state('confirm');
    await expect(notes.first().locator('.kt-text')).toHaveText(meeting(lang,first));
    await act('Make this plan');
    await state('news');
    await expect(game.locator('.kt-text:visible')).toHaveCount(0);
    await act('Read message');
    const note=await notes.first().locator('.kt-text').textContent();
    const moved=note===words.toMarket[0];
    expect([words.toMarket[0],words.toFour[0]]).toContain(note);
    const second=moved?{...first,place:'market'}:{...first,time:'four'};
    await hear(notes.first(),note,'Listen slowly');
    await act('Message Lina');
    await state('relay');
    await expect(input).toHaveValue('');
    await expect(notes.first().locator('.kt-text')).toHaveText(words.collect[0]);
    await expect(game.locator('.kt-itinerary')).not.toContainText(clocks[second.time]);
    await write('Lina',meeting(lang,first));
    await state('check');
    await expect(game.locator('[data-who=Lina]')).toHaveAttribute('data-where','bakery');
    await act('Compare with Sam');
    await state('relay');
    await expect(game.locator('h2')).toHaveText(moved?'Two different places':'Two different times');
    const repair=words[moved?'checkPlace':'checkTime'][0];
    await expect(notes.first().locator('.kt-text')).toHaveText(repair);
    await hear(notes.first(),repair);
    await screen();
    if(models) {
        await press(game.locator('.kt-models summary'));
        await act(moved?'Send market':'Send 16:00');
    } else if(full) {
        const change=moved?'place':'time';
        const plans=correctionPair(lang,second,change,first[change]);
        await write('Lina',plans[0]+(lang==='fr'?' Ou demain ?':' ¿O mañana?'));
        await state('relay');
        await write('Lina',plans[0]);
    } else await write('Lina',meeting(lang,moved?{place:'market'}:{time:'four'}));
    await state('check');
    await expect(notes.first().locator('.kt-text')).toHaveText(meeting(lang,second));
    await hear(notes.first(),meeting(lang,second));
    await act('Compare with Sam');
    await state('done');
    await expect(game.locator('h2')).toHaveText('The kite is back!');
    await expect(game.locator('h2')).toBeFocused();
    for (const [i,name] of ['Sam','Lina'].entries()) {
        await expect(game.locator('[data-who='+name+']')).toHaveAttribute('data-where',second.place);
        const plan=game.locator('.kt-itinerary p').nth(i);
        await expect(plan).toContainText(names[second.place]);
        await expect(plan).toContainText(clocks[second.time]);
    }
    await hear(notes.first(),words[moved?'display':'garden'][0]);
    await press(game.locator('.kt-recall>details>summary'));
    await expect(game.locator('.kt-recall .kt-text')).toHaveText([meeting(lang,first),meeting(lang,second)]);
    await screen();
    await sayChange(page,lang,{original:first,target:second,change:moved?'place':'time'},{press,listen,check});
    return {first,second,moved};
}
