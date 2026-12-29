import { expect,test } from '@playwright/test';
import { shareBook } from './family';
import { start } from './recordedExamples';

// These buttons switch from white on dark to dark on light. Check the
// first frame, even when an accessibility scan runs after the fade ends.
async function toggle(control) {
    const transitions=await control.evaluate(async node=>{
        getComputedStyle(node).backgroundColor;
        node.click();
        await Promise.resolve();
        const names=node.getAnimations().map(a=>a.transitionProperty);
        return names.filter(value=>value==='color' || value==='background-color');
    });
    expect(transitions).toEqual([]);
}

test.use({reducedMotion:'no-preference'});
test('the order button keeps readable colours while opening and closing',async({page})=>{
    await start(page,'fr','/sounds','.stall');
    const trigger=page.locator('.stall button[aria-controls]').first();
    await expect(trigger).toHaveText('Start order');
    await toggle(trigger);
    await expect(trigger).toHaveText('Close order');
    await toggle(trigger);
    await expect(trigger).toHaveText('Start order');
});

test('Mum’s replies change text and background together, including on a second question',async({page})=>{
    test.setTimeout(75_000);
    await start(page,'fr','/','.ll-toys');
    let opened=0;
    async function press(control) {
        if ((await control.textContent()).trim()!=='Show replies') return control.click();
        const toggleReplies=page.locator('.family-table > button[aria-expanded]');
        await toggle(toggleReplies);
        await expect(toggleReplies).toHaveText('Hide replies');
        await toggle(toggleReplies);
        await expect(toggleReplies).toHaveText('Show replies');
        await toggle(toggleReplies);
        opened++;
    }
    await shareBook(page,'fr',{press});
    expect(opened).toBe(2);
});
