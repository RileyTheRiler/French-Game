// Run the same spelling and audio checks on the public site and on a
// freshly installed copy with the network and device voices unavailable.
import assert from 'node:assert/strict';

export async function compareX(page,lang,listen) {
    const examples=lang==='fr' ? [
        ['taxi','/k/ /s/'],['exemple','/g/ /z/'],['dix','/s/'],['deux','silent']
    ] : [['México','/x/'],['conexión','/k/ /s/']];
    const word=examples[0][0];
    await page.locator('.ll-spelling-prompt [data-pronounce="'+word+'"]').click();
    const dialog=page.getByRole('dialog',{name:'Pronunciation of '+word});
    await dialog.locator('.pair').filter({has:page.getByText('x',{exact:true})}).click();
    const pattern=dialog.locator('.sound-pattern');
    await pattern.locator('summary').click();
    for (const [label,sounds] of examples) {
        const target=pattern.getByRole('button',{name:label,exact:true});
        assert.equal(await target.locator('b').textContent(),'x');
        assert.equal(await target.locator('.ipa').textContent(),sounds);
        await listen(pattern,label,label);
    }
    await dialog.getByRole('button',{name:'Close pronunciation'}).click();
}
