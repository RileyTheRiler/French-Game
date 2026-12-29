import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { checkAnswerSpace, enlargeText } from '../e2e/reading';
import { levels, modes } from '../src/learning/model';
import { notes } from '../src/learning/spelling/notes';
import { residentsAt } from '../src/learning/data/residents';
import { briefs } from '../src/learning/work/briefs';
import { stops } from '../src/learning/relay/content';
import { lessonBooks, topicSlugs } from '../src/learning/lessons/library';

const sizes = [[320,736], [568,320], [768,1024], [1440,920]];
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa'];

// Exercise route entry from a blank profile. Activity-specific checks in e2e
// and compatibility handle interactions, keyboard order and later screens.
function entries(lang) {
    return [
        '/', '/map', '/grow', '/grow/moves', '/grow/hello', '/picnic', '/picnic/kite', '/book-exchange', '/lantern-night', '/garden', '/stickers', '/stickers/together', '/practice', '/progress', '/check-in', '/sounds',
        '/sounds/read', ...(lang==='fr'?['/smart-import']:[]),
        '/sounds/walk', '/sounds/rehearsal', '/sounds/travel', '/sounds/practice?voices=mixed', '/lessons', '/spelling', '/work', '/relay',
        '/messages', '/messages/bakery', '/messages/meet', '/mission/bakery',
        '/scenes', '/scenes/cafe_order', '/evidence',
        ...Object.keys(modes).map(mode=>'/practice/'+mode),
        ...notes[lang].map(note=>'/spelling/'+note.id),
        ...levels.map(level=>'/story/'+level),
        ...residentsAt(lang).map(person=>'/meet/'+person.id),
        ...stops.map(stop=>'/relay/'+stop.id),
        ...lessonBooks[lang].map(book=>'/lessons?topic='+topicSlugs[book.id]),
        ...briefs.flatMap(({id})=>['','&task=words','&task=email','&task=meeting'].map(task=>'/work?case='+id+task))
    ];
}

// A clipped label inside a card can be invisible without making the page
// wider. Native text inputs may scroll their value independently.
async function checkLargeText(page,width,height) {
    await page.setViewportSize({width,height});
    const problems=await page.evaluate(async()=>{
        await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
        const found=[];
        if (document.documentElement.scrollWidth>innerWidth+1) found.push('horizontal page overflow');
        const controls=document.querySelectorAll('button, a[href], select, input, label, summary, h1, h2, h3, h4, p');
        for (const node of controls) {
            const r=node.getBoundingClientRect();
            if (!r.width || !r.height || node.closest('[aria-hidden=true],.sr-only,[inert],.ll-skip')) continue;
            const style=getComputedStyle(node);
            if (style.visibility==='hidden' || (r.width<=1 && r.height<=1 && style.clipPath!=='none')) continue;
            const label=node.tagName+' '+node.textContent.trim().slice(0,40);
            if (r.left < -1 || r.right>innerWidth+1) found.push('outside screen · '+label);
            if (style.overflowX==='hidden' && node.clientWidth && !node.matches('input,select') &&
                node.scrollWidth>node.clientWidth+3) found.push('text clipped · '+label);
        }
        return found;
    });
    expect.soft(problems).toEqual([]);
    await checkAnswerSpace(page);
}

for (const lang of ['fr','es']) {
    for (const route of entries(lang)) {
        test(lang+' · '+route,async({page})=>{
            const errors=[];
            page.on('pageerror',error=>errors.push(error.message));
            page.on('response',response=>{
                if(response.status()>=400) errors.push(response.status()+' '+response.url());
            });
            await page.addInitScript(lang=>{
                localStorage.setItem('lingolift.language',lang);
                Object.defineProperty(window,'speechSynthesis',{value:undefined});
            },lang);
            await page.goto(route,{waitUntil:'domcontentloaded'});
            if (route==='/smart-import') {
                await expect(page.getByRole('heading',{name:'Smart Content Importer'})).toBeVisible();
            } else {
                await expect(page.getByLabel('Learning language')).toHaveValue(lang);
            }
            const main = page.getByRole('main');
            const actions = main.locator(':is(button,a[href],input,select,textarea):visible');
            await expect(actions.first()).toBeVisible();
            expect(new URL(page.url()).pathname).toBe(route.split('?')[0]);
            await page.evaluate(()=>document.fonts.ready);
            for (const [width,height] of sizes) {
                await test.step(width+' × '+height, async()=>{
                    await page.setViewportSize({width,height});
                    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
                    const overflow = await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
                    expect.soft(overflow,'horizontal overflow in pixels').toBeLessThanOrEqual(1);
                    await expect.soft(actions.first()).toBeVisible();
                    await checkAnswerSpace(page);
                    await expect.soft(page.getByRole('button',{name:/^\s*$/u})).toHaveCount(0);
                    if (width===320 || width===1440) {
                        const {violations} = await new AxeBuilder({page}).withTags(tags).analyze();
                        expect.soft(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
                    }
                });
            }
            await enlargeText(page,'main');
            for (const [width,height] of [[320,736],[801,690]]) {
                await test.step('200% text and wider spacing at '+width+' px',()=>checkLargeText(page,width,height));
            }
            expect(errors).toEqual([]);
        });
    }
}
