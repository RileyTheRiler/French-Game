import { expect } from '@playwright/test';

// Stress both text resizing and the reader's spacing overrides. Keep the
// SVG artwork intact, like a text-only browser preference would.
export async function enlargeText(page, root = '.ll-main') {
    await page.locator(root).waitFor();
    await page.addStyleTag({content:`
        html { font-size:200% !important }
        body :is(h1,h2,h3,h4,p,table,tr,td,th,code,div,button,span,a,select,ol,ul,li,small,b,strong,label,input,textarea,summary,pre,em,dd,dl,dt) {
            word-spacing:.16em !important;
            letter-spacing:.12em !important;
            line-height:1.5 !important;
        }
        body p { margin-bottom:2em !important }
    `});
    await page.evaluate(()=>document.fonts.ready);
}

// Padding alone can make an input look "visible" to a browser test, even
// when there is no space for the short word the learner needs to edit.
export async function checkAnswerSpace(page) {
    const collapsed=await page.locator('.ll-answer-line input').evaluateAll(inputs=>inputs.filter(input=>{
        if (!input.getClientRects().length) return false;
        const style=getComputedStyle(input);
        const width=input.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
        return width<2*parseFloat(style.fontSize);
    }).map(input=>input.id));
    expect(collapsed,'answer fields with less than two em of typing space').toEqual([]);
}

// The same exchange on the first page of The Paper Bird also exercises the
// deployed build. There the optional listener checks the exact audio bytes.
export async function findBird(page,lang,press,listen) {
    const [name,letters,sound]=lang==='fr'?['oiseau','eau','/o/']:['pájaro','j','/x/'];
    const panel=page.locator('.sound-popover');
    const heading=panel.locator('.sound-heading strong');
    const button=name=>panel.getByRole('button',{name,exact:true});
    await page.getByLabel('Learning language').selectOption(lang);
    const article=page.locator('.ll-passage [data-pronounce="un"]').first();
    await expect(article).toHaveAttribute('lang',lang);
    await press(article);
    await expect(heading).toHaveText('un');
    for (const [label,word] of [['Next word',name],['Previous word','un']]) {
        const move=button(label);
        await move.scrollIntoViewIfNeeded();
        const {offset,extra}=await panel.evaluate(el=>({offset:el.scrollTop,extra:el.scrollWidth-el.clientWidth}));
        expect(offset).toBeGreaterThan(0);
        expect(extra).toBeLessThanOrEqual(1);
        await press(move);
        await expect(heading).toHaveText(word);
        await expect.poll(()=>panel.evaluate(el=>[el.scrollLeft,el.scrollTop])).toEqual([0,0]);
        if (word===name) {
            const tile=panel.locator('.pair').filter({has:page.getByText(letters,{exact:true})});
            await press(tile);
            await expect(tile).toHaveAttribute('aria-pressed','true');
            await expect(tile.locator('.ipa')).toHaveText(sound);
            if (listen) await listen(panel,name);
        }
    }
    await press(button('Close pronunciation'));
    await expect(panel).toBeHidden();
}
