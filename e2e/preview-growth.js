import { expect } from '@playwright/test';
import { moves } from '../src/learning/growth/moves.js';
import { previewLine } from '../src/learning/growth/preview.js';

const control=(scope,name)=>scope.getByRole('button',{name,exact:true});

// Start at the beginning of the story. Jump into the future without
// unlocking a move. These steps must also work on a fresh offline visit.
export async function previewGrowth(page,lang,{press=el=>el.click(),listen,check}={}) {
    const view=page.getByRole('region',{name:'Story preview'});
    const slider=view.getByRole('slider',{name:'Story moment'});
    const move=async position=>{
        const {id,age}=moves[position-1];
        await expect(slider).toHaveValue(String(position));
        await expect(view.locator('.age-top h3')).toContainText(age);
        await expect(view.locator('.age-frame')).toHaveCount(1);
        await expect(view.locator('.age-source')).toHaveCount(1);
        await expect(view.locator('.mp-park')).toHaveAttribute('data-move',id);
    };
    const listenTo=async (position,action)=>{
        const {text,focus}=previewLine(lang,moves[position-1].id);
        await expect(view.locator('.age-model')).toHaveText(text);
        const labels=await view.locator('[data-word-state=pattern]').allTextContents();
        expect(labels.map(s=>s.toLowerCase())).toEqual(focus);
        await listen?.(view,text,action);
    };
    await press(control(page,'Preview all ages'));
    await move(1);
    await expect(slider).toBeFocused();
    await expect(view).toContainText('Your family says');
    await listenTo(1);
    await slider.fill('6');
    await move(6);
    await expect(view).toContainText('Your character says');
    await listenTo(6,'Listen slowly');
    const source=view.locator('.age-source');
    await press(source.locator('summary'));
    await expect(source).toContainText(lang==='fr'?'35 of 193':'51 of 126');
    await check?.(page);
    await press(control(view,'Hide the words'));
    await press(control(view,'Later moment'));
    await move(7);
    await expect(source.locator('p').first()).toBeHidden();
    await expect(view.locator('.age-model')).toHaveCount(0);
    await expect(view.locator('.age-task')).toContainText('Ask Lina');
    await press(control(view,'Show the words'));
    await listenTo(7);
    await slider.fill('13');
    await move(13);
    await press(control(view,'Watch move'));
    await expect(view.locator('.mp-park')).toHaveAttribute('data-run','1');
    await listenTo(13);
    await press(control(view,'Back to now'));
    await move(1);
    await press(control(page,'Close preview'));
    await expect(view).toHaveCount(0);
}
