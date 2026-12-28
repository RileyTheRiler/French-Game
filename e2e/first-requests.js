// Follow the same path on a fresh production page or an installed copy.
// These steps only use public controls and never edit a learner record.
const click=(page,name)=>page.getByRole('button',{name,exact:true}).click();
const choose=(page,phrase)=>page.locator('.kite-turn .ll-choice').filter({hasText:phrase}).click();

async function write(page,text) {
    await page.locator('#response').fill(text);
    await click(page,'Check');
    await page.locator('.kite-success').waitFor();
}

export async function finishGreeting(page,lang) {
    await choose(page,lang==='fr'?'Coucou !':'¡Hola!');
    await click(page,'Next turn');
    await click(page,'Type instead');
    await write(page,lang==='fr'?'Maman':'Mamá');
    await click(page,'Next turn');
    await write(page,lang==='fr'?"De l'eau":'Agua');
}

export async function askForWater(page) {
    await page.goto('/grow/more');
    await click(page,'Read instead');
    await click(page,'teddy bear');
    await click(page,'Next turn');
    await choose(page,'¡Otra vez!');
    await click(page,'Next turn');
    await click(page,'Type instead');
    await write(page,'Más agua');
    await click(page,'Next turn');
    await write(page,'Más pan');
    await page.locator('.kite-after a').click();
    await click(page,'Read instead');
    await click(page,'apple');
    await click(page,'Next turn');
    await choose(page,'¡Ahorita no!');
    await click(page,'Next turn');
    await click(page,'Type instead');
    await write(page,'Quiero la pelota');
    await click(page,'Next turn');
    await write(page,'Yo quiero agua');
}
