import { test, expect } from '@playwright/test';
import { start, audit } from './recordedExamples';
import { enlargeText } from './reading';
import { patternSets } from '../src/pronunciation/spellingPatterns';
import { walks } from '../src/learning/data/soundWalks';
import { recordingCheck } from '../scripts/recording-check.mjs';

const hiddenTargets=page=>page.locator('.walk-options button').evaluateAll(controls=>controls.flatMap(el=>{
    const {left,right,top,bottom}=el.getBoundingClientRect();
    const hits=[[left+7,top+7],[right-7,bottom-7],[(left+right)/2,(top+bottom)/2]];
    return hits.every(([x,y])=>el.contains(document.elementFromPoint(x,y)))?[]:[el.getAttribute('aria-label')];
}));

const beforeAndAfter=page=>page.evaluate(()=>['fr','es'].map(lang=>localStorage.getItem('lingolift.v1.'+lang)));
const button=(scope,name)=>scope.getByRole('button',{name,exact:true});
const matches={
    ball:['ville','café','lait','maison','gare','petit','dix','oui'],
    boat:['fille','merci','tapis','deux','merci','genou','salut','rouge'],
    river:['México','casa','rosa','gente','hoy'],
    train:['conexión','pero','gato','yo','cine']
};
for (const lang of Object.keys(walks)) {
    test(lang+' · the first matches are reachable above the phone menu',async({page})=>{
        await page.setViewportSize({width:390,height:844});
        await start(page,lang,'/sounds/walk','.walk-sign');
        await page.evaluate(()=>document.fonts.ready);
        expect(await hiddenTargets(page)).toEqual([]);
    });
}

for (const [lang,stories] of Object.entries(walks)) {
    for (const [i,{id,steps,message}] of stories.entries()) {
        test(id+' · play all clues, repair the reply and give it a new meaning',async({page})=>{
            test.setTimeout(100000);
            await start(page,lang,'/sounds/walk','.walk-sign');
            const record=await beforeAndAfter(page);
            const listen=await recordingCheck(page,lang);
            const play=(target,word)=>listen(target,word,'Play '+word);
            const board=page.locator('.walk-board');
            const options=board.locator('.walk-options');
            await page.locator('.walk-top select').selectOption(String(i));
            await expect(board).toHaveAttribute('data-story',id);
            for (const [j,[letters,word,,,line]] of steps.entries()) {
                const sign=board.locator('.walk-sign');
                const answer=matches[id][j];
                await expect(sign.locator('.sound-word')).toHaveText(word);
                await expect(sign.locator('mark')).toHaveText(letters);
                await play(sign,word);
                if (!j) {
                    await button(sign,word).press('Enter');
                    await expect(page.getByRole('dialog').locator('.sound-heading strong')).toHaveText(word);
                    await page.keyboard.press('Escape');
                    await expect(button(sign,word)).toBeFocused();
                }
                // Open the word panel without picking an answer.
                await button(options,answer).press('Enter');
                await expect(page.getByRole('dialog').locator('.sound-heading strong')).toHaveText(answer);
                await page.keyboard.press('Escape');
                await expect(board.locator('.walk-response')).toHaveCount(0);
                const labels=await options.locator('.sound-word').allTextContents();
                const wrong=labels.find(label=>label!==answer);
                await play(options,wrong);
                await button(options,'Match '+wrong).press('Enter');
                await expect(board.locator('.walk-again')).toContainText('Try another match');
                await expect(board.locator('.walk-model')).toHaveCount(0);
                await play(options,answer);
                await button(options,'Match '+answer).press('Space');
                const response=board.locator('.walk-response');
                await expect(response).toBeFocused();
                await expect(button(board,'Play '+line)).toHaveCount(0);
                await response.locator('summary').press('Space');
                await play(response,line);
                await button(response,j+1===steps.length?'Open the message':'Next stop').press('Enter');
                await expect(board.locator('h1')).toBeFocused();
            }
            await play(board,message.question);
            await expect(options.locator('.walk-pick')).toHaveCount(0);
            await board.locator('.walk-lead summary').press('Space');
            await expect(board.locator('.walk-lead details p')).toHaveText(message.meaning);
            await button(options,'Show replies').press('Enter');
            for (const text of [message.other,message.reply]) await play(options,text);
            await button(options,'Send '+message.other).press('Enter');
            await expect(board.locator('.walk-again')).toContainText(message.hint);
            const clue=board.locator('.walk-model');
            await clue.locator('summary').press('Enter');
            await play(clue,steps[message.turn][4]);
            await button(options,'Send '+message.reply).press('Enter');
            const response=board.locator('.walk-response');
            await expect(response).toContainText(message.ending);
            await response.locator('summary').press('Space');
            await play(response,message.other);
            await expect(response).toContainText(message.change);
            await audit(page);
            await button(response,'Replay').press('Enter');
            await expect(board.locator('.walk-sign .sound-word')).toHaveText(steps[0][1]);
            await expect(board.locator('.walk-again,.walk-model')).toHaveCount(0);
            expect(await beforeAndAfter(page)).toEqual(record);
            expect(await page.pageErrors()).toEqual([]);
        });
    }

    test(lang+' · choose a story at 200% and return to the same stop',async({page})=>{
        await page.setViewportSize({width:320,height:680});
        await start(page,lang,'/sounds/walk','.walk-sign');
        await enlargeText(page);
        const choose=page.locator('.walk-top select');
        await audit(page);
        await button(page,'Match '+matches[stories[0].id][0]).press('Enter');
        await page.locator('.walk-model summary').press('Enter');
        await audit(page);
        await button(page,'Next stop').press('Enter');
        await choose.selectOption('1');
        await expect(page.locator('.walk-sign .sound-word')).toHaveText(stories[1].steps[0][1]);
        await choose.selectOption('0');
        await expect(page.locator('.walk-sign .sound-word')).toHaveText(stories[0].steps[1][1]);
        await expect(page.locator('.walk-model')).toHaveCount(0);
        await audit(page);
    });
}

// A question mark and its word can still run outside
// their own card even when the outer document has no horizontal scroll.
for (const [lang,stories] of Object.entries(walks)) {
    test(lang+' · fit punctuation and words inside the narrowest reply cards',async({page})=>{
        test.setTimeout(60000);
        await page.setViewportSize({width:320,height:720});
        await start(page,lang,'/sounds/walk','.walk-sign');
        await enlargeText(page);
        const board=page.locator('.walk-board');
        const errors=[];
        const read=async()=>{
            await board.locator('.walk-model summary').press('Enter');
            const quote=board.locator('.walk-model .walk-quote');
            await expect(quote).toBeVisible();
            const over=await quote.evaluate(el=>el.scrollWidth-el.clientWidth);
            if (over>1) errors.push([await quote.textContent(),over]);
        };
        for (const [index,{id,steps,message}] of stories.entries()) {
            await page.locator('.walk-top select').selectOption(String(index));
            for (const [i,model] of matches[id].entries()) {
                await button(board,'Match '+model).press('Enter');
                await read();
                await button(board,i+1===steps.length?'Open the message':'Next stop').press('Enter');
            }
            await button(board,'Show replies').press('Enter');
            await button(board,'Send '+message.reply).press('Enter');
            await read();
        }
        expect(errors).toEqual([]);
    });
}

for(const lang of ['fr','es']) {
    test(lang+' · explore the sound key without losing the phrase or changing a profile',async({page})=>{
        test.setTimeout(60000);
        await page.setViewportSize({width:320,height:720});
        await start(page,lang,'/sounds/walk','.walk-sign');
        const record=await beforeAndAfter(page);
        const listen=await recordingCheck(page,lang);
        const {id,steps}=walks[lang][0];
        await button(page,'Match '+matches[id][0]).press('Enter');
        await page.locator('.walk-model summary').press('Enter');
        await button(page,'Sound key').press('Enter');
        const key=page.locator('.walk-key');
        await expect(key.locator('h1')).toBeFocused();
        await expect(key.locator('.walk-spellings button[aria-pressed=true]')).toHaveText(steps[0][0]);
        await expect(page.locator('.walk-board')).toBeHidden();
        await button(key,'Cover sound key').press('Space');
        for (const [letters,{words}] of Object.entries(patternSets[lang])) {
            await button(key,letters).press('Enter');
            await expect(key.locator('.walk-reading')).toHaveCount(0);
            await expect(key.locator('.walk-line .sound-word')).toHaveText(words);
            await button(key,'Show sound key').press('Enter');
            await expect(key.locator('.walk-reading')).toHaveCount(words.length);
            await listen(key,words[0],'Play '+words[0]);
            await button(key,'Cover sound key').press('Enter');
        }
        await button(key,'x').press('Enter');
        await button(key,'Show sound key').press('Enter');
        const last=patternSets[lang].x.words.at(-1);
        await button(key,last).press('Enter');
        const panel=page.getByRole('dialog');
        await expect(panel.locator('.sound-heading strong')).toHaveText(last);
        await listen(panel,last);
        await page.keyboard.press('Escape');
        await expect(button(key,last)).toBeFocused();
        await enlargeText(page);
        await audit(page);
        await button(key,'Back to the walk').press('Enter');
        await expect(button(page,'Sound key')).toBeFocused();
        await expect(page.locator('.walk-model')).toHaveAttribute('open','');
        await expect(page.locator('.walk-model .walk-quote strong')).toHaveText(steps[0][4]);
        expect(await beforeAndAfter(page)).toEqual(record);
    });
}
