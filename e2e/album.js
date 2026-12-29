import { expect } from '@playwright/test';
import { album } from '../src/data/album.js';
import { phraseTokens } from '../src/pronunciation/tokenize.js';

const button=(page,name)=>page.getByRole('button',{name,exact:true});

export async function helpLina(page,index,listen,{retry=false, checkOptions=false}={}) {
    const stop=album[index];
    const passage=page.locator('[data-passage]');
    await expect(page.getByRole('heading',{name:new RegExp('Photo '+(index+1)+' of 5')})).toBeVisible();
    await expect(passage).toBeHidden();
    const text=await passage.textContent();
    const side=stop.notes.findIndex(note=>note.text===text);
    expect(side,'a complete message').toBeGreaterThanOrEqual(0);
    const other=stop.notes[1-side].reply;
    await listen(page,text,'Listen to message');
    await button(page,'Read message').click();
    await expect(passage).toHaveText(text);
    await expect(passage.locator('[data-pronounce]')).toHaveCount(phraseTokens(text).length);
    if(checkOptions) {
        const choices=page.locator('.album-choices > div');
        for(let i=0;i<2;i++) {
            const choice=choices.nth(i);
            const label=await choice.locator('[data-phrase]').textContent();
            expect(stop.labels).toContain(label);
            await listen(choice,label,'Listen to option '+(i+1));
            await expect(button(choice,label)).toBeEnabled();
        }
    }
    if(retry) {
        await button(page,stop.labels[1-side]).click();
        await expect(page.getByText(stop.hint)).toBeVisible();
        await expect(button(page,'Add to album')).toHaveCount(0);
        await expect(button(page,stop.labels[side])).toBeDisabled();
        await button(page,'Try again').click();
    }
    await button(page,stop.labels[side]).click();
    await expect(page.getByText(stop.notes[side].content.map(p=>p.translation).join(' '))).toBeVisible();
    await button(page,'Add to album').click();
    await expect(page.locator('figure figcaption')).toHaveText(stop.labels[1-side]);
    const request=page.locator('#album-example');
    await expect(request).toBeEmpty();
    await button(page,'Show a request').click();
    await expect(request).toContainText(other.text);
    await expect(request).toContainText(other.english);
    await listen(request,other.text,'Listen to request');
    await button(page,'Hide a request').click();
    await expect(request).toBeEmpty();
    await button(page,index===4?'Open album':'Next message').click();
    return stop.labels[side];
}

export async function fillAlbum(page,listen,first=true) {
    const labels=[];
    for(let i=0;i<album.length;i++)labels.push(await helpLina(page,i,listen,{retry:i===1&&first,checkOptions:first}));
    await expect(page.locator('.album-finished figcaption')).toHaveText(labels);
    await expect(page.getByRole('heading',{name:'Lina’s album',exact:true})).toBeFocused();
    return labels;
}
