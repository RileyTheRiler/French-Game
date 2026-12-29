import { expect } from '@playwright/test';

// Reference words come from the recorded examples, independently of the
// inspector and its list of patterns.
const sets={
    six:['six','six heures','six pommes'],
    dix:['dix','dix heures','dix minutes']
};
export async function hearNumber(panel,number,{press=b=>b.click(),listen,check}={}) {
    const tile=panel.locator('.pair').last();
    await expect(tile.locator('b')).toHaveText(/^[xX]$/);
    await press(tile);
    const group=panel.locator('.sound-number');
    const title=group.locator('summary');
    await expect(title).toHaveText('Hear '+number+' three ways');
    await expect(group.getByRole('button')).toHaveCount(0);
    await press(title);
    const models=group.getByRole('button');
    await expect(models).toHaveCount(3);
    await expect(models.locator('b')).toHaveText(['x','x','x']);
    await expect(models.locator('.ipa')).toHaveText(['/s/','/z/','silent']);
    for(const [i,label] of sets[number].entries()){
        await expect(models.nth(i)).toHaveAccessibleName(label);
        await listen?.(group,label,label);
    }
    await check?.();
    await press(title);
    await expect(models).toHaveCount(0);
    await expect(tile).toHaveAttribute('aria-pressed','true');
}

export async function compareNumbers(page,options) {
    const area=page.locator('.ll-lookup');
    const input=area.getByRole('textbox');
    for(const word of ['six','dix']){
        await input.fill(word);
        await input.press('Enter');
        await expect(area.locator('.sound-heading strong')).toHaveText(word);
        await hearNumber(area,word,options);
    }
}
