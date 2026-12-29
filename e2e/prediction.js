import assert from 'node:assert/strict';
import { analyzeWord } from '../src/pronunciation/analyze.js';
import { walks } from '../src/learning/data/soundWalks.js';
import { markedReading, patternSets } from '../src/pronunciation/spellingPatterns.js';

const button=(box,name)=>box.getByRole('button',{name,exact:true});

export async function lookUp(box,word){
    const field=box.getByRole('textbox');
    await field.fill(word);
    await field.press('Enter');
    await box.locator('.sound-heading').getByText(word,{exact:true}).waitFor();
}

export async function checkMap(scope,lang,word,letters){
    const {ipa,parts}=analyzeWord(word,lang);
    const expected=parts.map(part=>[
        part.letters,part.sounds.length?part.sounds.map(s=>'/'+s+'/').join(' '):'silent',
        String(part.letters.toLowerCase()===letters),part.stress===true
    ]);
    const result=await scope.locator('.sound-try-map').evaluate(node=>({
        word:node.querySelector('div > strong').textContent,
        ipa:node.querySelector('div > .ipa').textContent,
        groups:[...node.querySelectorAll('li')].map(tile=>[
            tile.querySelector('strong').textContent,tile.querySelector('span').textContent,tile.dataset.match,tile.dataset.stress==='true'
        ])
    }));
    assert.deepEqual(result,{word,ipa:'/'+ipa+'/',groups:expected});
    if(lang==='es'&&/y$/i.test(word)){
        assert.match(await scope.locator('.sound-try-map small').textContent(),/same syllable/);
    }
}

async function tryWords(box,lang,{used,words,letters,press,listen,check,all,source}){
    const page=box.page();
    const section=box.locator('.sound-try');
    const options=section.locator('.sound-try-options');
    const trigger=box.locator('.sound-try-open');
    await press(button(box,'Predict a sound'));
    const tried=[];
    for (let attempt=0;attempt<16;attempt++){
        await box.getByRole('region',{name:'Predict the sound',exact:true}).waitFor();
        const prompt=section.locator('.sound-try-word [lang]');
        const target=await prompt.textContent();
        if(source)assert.equal(await box.locator('.sound-source strong').textContent(),source);
        else assert.equal(await box.locator('.sound-source').count(),0);
        assert.equal((await prompt.locator('b').textContent()).toLowerCase(),letters);
        assert(!used.has(target.toLowerCase()),'Answer given away or repeated '+target);
        used.add(target.toLowerCase());
        tried.push(target);
        const read=word=>markedReading(word,lang,letters).sound;
        const right=words.find(o=>read(o)===read(target));
        assert(right);
        const guess=attempt%2===0?words.find(word=>word!==right):right;
        assert.deepEqual((await options.getByRole('button').allTextContents()).sort(),[...words].sort());
        assert.equal(await section.locator('.ipa,.sound-try-map').count(),0);
        assert(await section.evaluate(n=>n===document.activeElement));
        if (check) await check(page,section);
        await press(button(options,guess));
        await box.getByRole('region',{name:'Sound comparison',exact:true}).waitFor();
        assert(await section.evaluate(n=>n===document.activeElement));
        const feedback=await section.locator('p').textContent();
        assert.equal(feedback.includes('That matches'),guess===right);
        assert(feedback.includes('as in '+right+'.'));
        const expected=read(target)?'/'+markedReading(target,lang,letters).sounds.join('/ /')+'/':'silent';
        assert(feedback.includes('is '+expected+', as in '));
        const clips=[...new Set([target,right,guess])];
        assert.equal(await options.getByRole('button').count(),clips.length);
        if (check) await check(page,section);
        await checkMap(section,lang,target,letters);
        if (listen) {
            for(const word of clips){
                await listen(options,word,'Hear '+word);
                await checkMap(section,lang,word,letters);
            }
        } else {
            await press(button(options,'Hear '+guess));
            await checkMap(section,lang,guess,letters);
        }
        const end=await button(section,'Finish').count()>0;
        if (end||all) await press(button(section,end?'Finish':'Another word'));
        else await press(button(box,'Close prediction'));
        if (end||!all){
            await button(box,'Predict a sound').waitFor();
            if (end) assert(await trigger.evaluate(n=>n===document.activeElement));
            assert.equal(await section.count(),0);
            return tried;
        }
    }
    throw new Error('The prediction set did not finish');
}

// An independent answer key in predictions.test.js checks the shared
// readings. Here we also test the real button, context and playback.
export async function predict(page,lang,{
    press=b=>b.click(),listen,letters=lang==='fr'?'ll':'g',all=false,check,example=0
}={}){
    const box=page.locator('.ll-lookup');
    const {words}=patternSets[lang][letters];
    if (lang==='es'&&letters==='g'&&listen&&example===0){
        await lookUp(box,'giro');
        await listen(box,'giro');
    }
    const source=words[example];
    await lookUp(box,source);
    const group=box.locator('.pair').filter({has:page.getByText(letters,{exact:true})}).first();
    await press(group);
    const summary=box.locator('.sound-pattern summary');
    await press(summary);
    const shown=await box.locator('.sound-comparisons button').allTextContents();
    const used=new Set([...shown,...words].map(word=>word.toLowerCase()));
    const tried=await tryWords(box,lang,{used,words,letters,press,listen,check,all,source});
    await press(group);
    await summary.waitFor({state:'hidden'});
    return tried;
}

export async function predictFromKey(page,lang,letters,{press=b=>b.click(),listen,all=false,check}={}){
    const box=page.locator('.walk-key');
    const {words}=patternSets[lang][letters];
    const clues=walks[lang].flatMap(story=>story.steps.map(([,word])=>word));
    const used=new Set([...words,...clues].map(w=>w.toLowerCase()));
    await press(button(box.locator('.walk-spellings'),letters));
    return tryWords(box,lang,{used,words,letters,press,listen,all,check});
}
