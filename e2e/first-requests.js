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

export async function listenToComparisons(page,lang,listen) {
    const chart=page.locator('.kite-reports');
    await click(chart,'Reports for teddy bear');
    await click(chart,'Try a phrase');
    await click(chart,'Show an example');
    const [word,first,last]=lang==='fr'?['Regarde','bonjour','chaise']:['Mira','llamar','hola'];
    await chart.locator('.phrase-text [data-pronounce="'+word+'"]').click();
    const panel=page.getByRole('dialog',{name:'Pronunciation of '+word});
    const tiles=panel.locator('.pair');
    await tiles.first().click();
    await tiles.last().focus();
    await listen(panel,first,first);
    await tiles.last().click();
    await listen(panel,last,last);
    await click(panel,'Close pronunciation');
}

// The current and installed releases should use the same two examples,
// including the word recordings and counts from the second checklist.
export async function useLaterSample(page,lang,listen) {
    const journal=page.locator('.kite-journal');
    const chart=journal.locator('.kite-reports');
    const word=lang==='fr'?'book':'apple';
    const counts=lang==='fr'?['56 of 99','22 of 99','134 of 193']:['44 of 89','1 of 89','84 of 126'];
    await journal.locator('.ll-kicker').filter({hasText:lang==='fr'?'French':'Spanish'}).waitFor();
    await journal.locator('.kite-about summary').click();
    await click(chart,'Reports for '+word);
    await chart.getByText(counts[0],{exact:true}).waitFor();
    await chart.getByText(counts[1],{exact:true}).waitFor();
    await listen(chart,lang==='fr'?'le livre':'la manzana');
    await click(chart,'18 to 30 months');
    const later=chart.locator('.kite-later');
    await later.getByText(counts[2],{exact:true}).waitFor();
    await click(later,'Noun and verb');
    await later.getByText(lang==='fr'?'33 of 193':'49 of 126',{exact:true}).waitFor();
    await listen(later.locator('.kite-verb'),lang==='fr'?'vouloir':'querer');
    await click(later,'Show request');
    await listen(later.locator('.kite-request'),lang==='fr'?'Je veux le livre.':'Quiero la manzana.');
    await click(later,'Hide request');
    await click(later,'Noun');
    await click(chart,'Try a phrase');
    await click(chart,'Show an example');
    await listen(chart.locator('.phrase-model'),lang==='fr'?'Le livre est sur la table.':'¿Quieres una manzana?');

    // The first and last groups have different comparison recordings.
    // A focus change while reaching the chosen word must not swap them.
    await listenToComparisons(page,lang,listen);
}
