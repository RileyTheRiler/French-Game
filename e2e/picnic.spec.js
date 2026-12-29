import { test, expect } from '@playwright/test';
import { button, getProfile } from './helpers';
import { start, hear, audit } from './recordedExamples';
import { recordingCheck } from '../scripts/recording-check.mjs';
import { sayChange } from './corrections';
import { enlargeText } from './reading';
import { initialProfile } from '../src/learning/model';
import { lines } from '../src/learning/picnic/lines';
import { slots } from '../src/learning/picnic/plans';

const option=(page,text)=>page.locator('.pc-choice .ll-btn').filter({hasText:text});
const phrase=(page,text)=>page.locator('.pc-piece .ll-btn').filter({hasText:text});
const phase=(page,key)=>expect(page.locator('.pc-grid')).toHaveAttribute('data-phase',key);
const send=async (page,text)=>{
    await page.locator('#pc-message').fill(text);
    await page.locator('#pc-message').press('Enter');
};

test.afterEach(async({page})=>{
    expect((await page.pageErrors()).map(e=>e.message)).toEqual([]);
});

for (const lang of ['fr','es']) {
    const words=id=>lines[lang][id][0];
    test.describe(lang+' · Lina’s picnic',()=>{
        test.use({viewport:{width:lang==='fr'?1220:320,height:820},hasTouch:lang==='es'});
        for(const place of ['library','market']) {
            const {label,time,needed}=slots[place];
            const other=place==='library'?'market':'library';
            test('make and correct a plan at the '+place+' with no practice credit',async({page})=>{
                test.setTimeout(80000);
                await start(page,lang,'/','.ll-picnic-call');
                await expect(page.locator('.ll-picnic-call')).toBeInViewport({ratio:1});
                await page.locator('.ll-picnic-call').click();
                await phase(page,'ask');
                await expect(page.locator('.pc-speech')).toContainText(words('opening'));
                await hear(page,page.locator('.pc-speech'));
                if(place==='market') {
                    await button(page,'Word sounds').click();
                    await page.locator('.pc-choice [data-pronounce]').first().click();
                    await expect(page.getByRole('dialog').locator('.pair').first()).toBeVisible();
                    await page.keyboard.press('Escape');
                    await button(page,'Inspecting words').click();
                    await expect(page.locator('.pc-choice')).toHaveCount(2);
                    await hear(page,page.locator('.pc-choice').first());
                }
                await option(page,words('bus')).click();
                await expect(page.locator('.pc-speech')).toContainText(words('busReply'));
                await option(page,words('guests')).press('Enter');
                await button(page,'English help').click();
                await expect(page.locator('.pc-gloss').last()).toContainText('six of us');
                await button(page,'Write to Lina').click();
                await phase(page,'write');
                await expect(page.locator('.pc-grid .pc-slots')).toContainText('17:00');
                await expect(button(page,'Send to Lina')).toBeDisabled();
                await send(page,'private draft');
                await expect(page.locator('#pc-message')).toHaveValue('private draft');
                await expect(page.locator('.pc-speech:visible').last()).toContainText(words('clarify'));
                await send(page,words(other+'Plan'));
                await phase(page,'confirm');
                await option(page,words('change')).click();
                await expect(page.locator('.pc-heard')).toHaveCount(0);
                if(place==='market') {
                    await send(page,words(time));
                    await expect(page.locator('.pc-heard')).toHaveText(/Place\?/);
                    await send(page,words(other));
                    await expect(page.locator('.pc-chat h2')).toHaveText('That slot is taken');
                    await send(page,words(place));
                } else {
                    await send(page,words(place));
                    await expect(page.locator('.pc-heard')).toContainText(label);
                    await expect(page.locator('.pc-chat .pc-speech')).toContainText(words('askTime'));
                    await send(page,lang==='fr'?'16 h':'4 p.m.');
                }
                await phase(page,'confirm');
                await expect(page.locator('.pc-chat .pc-speech')).toContainText(words(place+'Confirm'));
                expect((await getProfile(page,lang))?.picnic).toBeUndefined();
                await option(page,words('yes')).click();
                await phase(page,'meet');
                await expect(page.locator('.pc-chat .pc-speech')).toContainText(words(place+'Outcome'));
                await expect(page.locator('.pc-scene .town-person')).toHaveCount(place==='market'?6:4);
                await hear(page,page.locator('.pc-chat .pc-speech'),true);
                expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:false}});
                await page.locator('.pc-foot a[href="/"]').click();
                await expect(page.locator('.ll-picnic-call')).toContainText('Sam');
                await page.reload();
                await page.locator('.ll-picnic-call').click();
                await phase(page,'meet');
                await button(page,'Read Sam’s message').click();
                await expect(page.locator('.pc-chat .pc-speech')).toContainText(words(place+'Problem'));
                await send(page,words(other+'Plan'));
                await expect(page.locator('.pc-chat .pc-speech').last()).toContainText(words('check'));
                if(place==='market') await audit(page);
                await send(page,words(needed==='time'?time:place));
                await phase(page,'done');
                await expect(page.locator('.pc-chat .pc-speech').first()).toContainText(words(place+'End'));
                await page.locator('.pc-recall summary').click();
                await hear(page,page.locator('.pc-recall .pc-speech'));
                expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:true}});
                if(place==='library') await audit(page);
                const change=slots[place].needed;
                const target={place,time};
                const original={...target,[change]:place==='library'?'five':'library'};
                await sayChange(page,lang,{target,original,change},{
                    press:b=>b.press('Enter'),listen:await recordingCheck(page,lang),check:audit
                });
                expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:true}});
                await button(page,'Try the other plan').click();
                await phase(page,'ask');
                expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('private draft');
            });
        }
    });
}

test.describe('A rainy afternoon on a phone',()=>{
    test.use({viewport:{width:320,height:640},hasTouch:true,reducedMotion:'reduce'});
    test('use phrase pieces with audio and keep each language’s plan separate',async({page})=>{
        test.setTimeout(80000);
        const choose=id=>option(page,lines.es[id][0]).tap();
        const piece=id=>phrase(page,lines.es[id][0]).tap();
        const language=lang=>page.getByLabel('Learning language').selectOption(lang);
        await start(page,'es','/picnic','.pc-chat');
        await choose('guests');
        await button(page,'Write to Lina').tap();
        const draft=page.locator('#pc-message');
        await send(page,'?'.repeat(180));
        await expect(draft).toHaveValue('?'.repeat(180));
        await page.locator('.pc-bank summary').tap();
        await expect(page.locator('.pc-bank')).toContainText('replace your last try');
        await hear(page,page.locator('.pc-piece').first());
        await piece('market');
        await expect(draft).toHaveValue('En el mercado');
        await piece('five');
        await expect(page.locator('#pc-message')).toHaveValue('En el mercado a las cinco');
        await audit(page);
        await button(page,'Send to Lina').tap();
        await choose('yes');
        await phase(page,'meet');
        await language('fr');
        await phase(page,'ask');
        await expect(page.locator('.pc-speech')).toContainText(lines.fr.opening[0]);
        await option(page,lines.fr.bus[0]).tap();
        await button(page,'Write to Lina').tap();
        await send(page,'RDV à la bibliothèque à 16h');
        await option(page,lines.fr.yes[0]).tap();
        await language('es');
        await phase(page,'meet');
        await expect(page.locator('.pc-description h2')).toContainText('Covered market');
        await button(page,'Read Sam’s message').tap();
        await send(page,'En la biblioteca');
        await page.locator('.pc-bank summary').tap();
        await expect(page.locator('.pc-bank')).toContainText('replace your last try');
        await draft.fill('Nos vemos');
        await piece('market');
        await expect(draft).toHaveValue('Nos vemos en el mercado');
        await button(page,'Send to Sam').tap();
        await phase(page,'done');
        expect((await getProfile(page,'fr')).picnic).toEqual({place:'library',settled:false});
        expect((await getProfile(page,'es')).picnic).toEqual({place:'market',settled:true});
        await language('fr');
        await phase(page,'meet');
        await expect(page.locator('.pc-description h2')).toContainText('Library');
    });
});

test.describe('Correcting a detail in the picnic',()=>{
    const writing={
        fr:{
            first:'Je t’attends à la bibliothèque à quatre heures.',
            last:'On se donne rendez-vous à 16 h à la bibliothèque.',
            ambiguous:'Pas à cinq, pas à quatre.',
            correction:'Non, pas à cinq heures, à quatre heures !',
            place:'library',opposite:'market',missing:'time'
        },
        es:{
            first:'Nos juntamos en el mercado a las cinco.',
            last:'A las cinco nos podemos ver en el mercado.',
            ambiguous:'No en la biblioteca, no en el mercado.',
            correction:'En el mercado, no en la biblioteca.',
            place:'market',opposite:'library',missing:'place'
        }
    };
    for(const [lang,caseData] of Object.entries(writing)) {
        test(lang+' · use a natural arrangement and explicitly reject the mistaken detail',async({page})=>{
            test.setTimeout(80000);
            const {first,last,ambiguous,correction,place,opposite,missing}=caseData;
            const click=id=>option(page,lines[lang][id][0]).click();
            await start(page,lang,'/picnic','.pc-chat');
            await click('guests');
            await button(page,'Write to Lina').click();
            await send(page,first);
            await phase(page,'confirm');
            await expect(page.locator('.pc-chat .pc-speech')).toContainText(lines[lang][place+'Confirm'][0]);
            await click('change');
            await send(page,lines[lang][opposite+'Plan'][0]);
            await click('change');
            await send(page,last);
            await click('yes');
            await phase(page,'meet');
            await button(page,'Read Sam’s message').click();
            await send(page,ambiguous);
            await phase(page,'repair');
            await expect(page.locator('.pc-clarify')).toContainText('Try just the correct '+missing);
            await expect(page.locator('#pc-message')).toHaveValue(ambiguous);
            expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:false}});
            await send(page,correction);
            await phase(page,'done');
            expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:true}});
            expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain(correction);
        });
    }
});

test.describe('Giving the whole revised plan',()=>{
    test.use({viewport:{width:320,height:665},reducedMotion:'reduce',hasTouch:true});
    for(const lang of ['fr','es']){
        test(lang+' · correct Sam in one message and recall both orders at 200% text',async({page})=>{
            test.setTimeout(60_000);
            const fr=lang==='fr';
            const place=fr?'market':'library';
            await start(page,lang,'/picnic','.pc-chat');
            await option(page,lines[lang].guests[0]).tap();
            await button(page,'Write to Lina').tap();
            await send(page,fr?'Au marché à cinq heures, pas à la bibliothèque.':
                'En la biblioteca, no a las cinco, sino a las cuatro.');
            await phase(page,'confirm');
            await option(page,lines[lang].yes[0]).tap();
            await button(page,'Read Sam’s message').tap();
            await send(page,fr?'Au marché à cinq heures, pas au marché.':
                'En la biblioteca a las cuatro, no a las cuatro.');
            await phase(page,'repair');
            await send(page,fr?'À cinq heures, pas à la bibliothèque mais au marché.':
                'En la biblioteca a las cuatro, no a las cinco.');
            await phase(page,'done');
            const target={place,time:slots[place].time};
            const change=slots[place].needed;
            const original={...target,[change]:fr?'library':'five'};
            await enlargeText(page);
            await sayChange(page,lang,{target,original,change},{press:b=>b.tap(),check:audit});
            expect(await getProfile(page,lang)).toEqual({...initialProfile(),picnic:{place,settled:true}});
        });
    }
});
