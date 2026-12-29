// A reply from each first story. Use the playback probe on the deployed
// site and in an offline installation to catch a missing or stale pack.
import assert from 'node:assert/strict';

export async function firstStop(page,lang,listen,press=button=>button.click()) {
    const [word,retry,answer,line,next]=lang==='fr'?
        ['ballon','fille','ville','Où est le ballon ?','cour']:
        ['Oaxaca','conexión','México','Lina vive en Oaxaca.','calle'];
    const button=name=>page.getByRole('button',{name,exact:true});
    await press(page.getByRole('link',{name:'Take a sound walk'}));
    const sign=page.locator('.walk-sign');
    const options=page.locator('.walk-options');
    await sign.locator('[data-pronounce="'+word+'"]').waitFor();
    if (listen) await listen(sign,word,'Play '+word);
    await press(button('Match '+retry));
    await page.locator('.walk-again').waitFor();
    assert.equal(await page.locator('.walk-response').count(),0);
    if (listen) await listen(options,answer,'Play '+answer);
    await press(button('Match '+answer));
    const example=page.locator('.walk-model');
    await press(example.locator('summary'));
    if (listen) await listen(example,line,'Play '+line);
    else await button('Play '+line).waitFor();
    await press(button('Next stop'));
    await sign.locator('[data-pronounce="'+next+'"]').waitFor();
    await press(page.locator('.walk-top a'));
    await page.locator('.ll-lookup').waitFor();
}
