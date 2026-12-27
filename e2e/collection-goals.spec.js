import { expect,test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button, getProfile } from './helpers';
import { french } from '../src/learning/data/fr';
import { levels, initialProfile } from '../src/learning/model';
import { vocabularyList } from '../src/data/vocabulary';

const saved = page=>page.evaluate(()=>JSON.parse(localStorage.getItem('frenchApp_progress')));

test('CEFR choices open the intended French mission at every band, regardless of XP or the previous language',async ({page})=>{
    const untouched={...initialProfile(),highest:2,level:'A2'};
    await page.addInitScript(untouched=>{
        if (!localStorage.getItem('frenchApp_progress')) {
            localStorage.setItem('lingolift.language','es');
            localStorage.setItem('lingolift.v1.es',JSON.stringify(untouched));
            localStorage.setItem('frenchApp_progress',JSON.stringify({xp:23000,onboardingComplete:true}));
        }
    },untouched);
    for (const level of levels) {
        const mission=french.find(row=>row.level===level);
        await page.goto('/french');
        const target=page.getByRole('combobox',{name:'Target CEFR'});
        await target.selectOption(level);
        await expect(page.getByText('XP level',{exact:true}).first()).toBeVisible();
        const label='French '+level+' · '+mission.title;
        await page.getByText(label,{exact:true}).click();
        await expect(page).toHaveURL('/mission/'+mission.id);
        await expect(page.getByLabel('Learning language')).toHaveValue('fr');
        await expect(page.getByRole('heading',{name:mission.title})).toBeVisible();
        expect((await saved(page)).userGoals.targetCEFR).toBe(level);
        expect(await getProfile(page,'es')).toEqual(untouched);
        expect((await getProfile(page,'fr'))?.highest ?? 0).toBe(0);
    }
    expect(await page.pageErrors()).toEqual([]);
});

test('save goals at phone width, reload an older profile and change the target from either control',async ({page})=>{
    await page.setViewportSize({width:320,height:680});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.addInitScript(()=>{
        if (!localStorage.getItem('frenchApp_progress')) localStorage.setItem('frenchApp_progress',
            JSON.stringify({xp:432, targetCefr:'A2', weeklyGoal:{sessionsPerWeek:null}, onboardingComplete:true}));
    });
    await page.goto('/french');
    const target=page.getByRole('combobox',{name:'Target CEFR'});
    await expect(target).toHaveValue('A2');
    const opener=button(page,'Set goals');
    await opener.click();
    const modal=page.getByRole('dialog',{name:'Learning Goals'});
    await expect(modal).toBeVisible();
    await expect(modal.getByRole('button',{name:/^A2/})).toHaveAttribute('aria-pressed','true');
    await modal.getByRole('button',{name:/^C1/}).click();
    await modal.getByRole('slider',{name:'Weekly commitment'}).press('End');
    expect(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth)).toBe(true);
    const scan=await new AxeBuilder({page}).include('dialog').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(scan.violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
    await button(modal,'Game difficulty').click();
    await page.getByRole('slider',{name:'Speed multiplier'}).press('Home');
    await page.getByRole('switch',{name:/Show helper hints/}).click();
    await button(page,'Save Changes').click();
    await expect(target).toHaveValue('C1');
    await page.reload();
    await expect(target).toHaveValue('C1');
    expect(await saved(page)).toMatchObject({xp:432,targetCefr:'C1',userGoals:{targetCEFR:'C1'},
        weeklyGoal:{sessionsPerWeek:7},difficultySettings:{showHints:false,globalMultiplier:0.5}});
    await target.selectOption('B1');
    await opener.click();
    await expect(modal.getByRole('button',{name:/^B1/})).toHaveAttribute('aria-pressed','true');
    await page.keyboard.press('Escape');
    await expect(modal).toHaveCount(0);
    expect(await page.pageErrors()).toEqual([]);
});

test('Falling Words counts catches and drops and respects both helper and speed settings',async ({page})=>{
    await page.setViewportSize({width:1440,height:840});
    await page.clock.install();
    const word=vocabularyList.find(row=>row.id==='f5');
    await page.addInitScript(word=>{
        if (!localStorage.getItem('frenchApp_vocab')) {
            localStorage.setItem('frenchApp_vocab',JSON.stringify([word]));
            localStorage.setItem('frenchApp_progress',JSON.stringify({
                difficultySettings:{fallingWords:2,hintDelay:0,showHints:false,globalMultiplier:0.5}}));
        }
    },word);
    const positions=[];
    for (const speed of [0.5,1]) {
        await page.goto('/game/falling-words');
        const input=page.getByRole('textbox',{name:'Type the matching French word'});
        await expect(input).toBeVisible();
        await expect(page.getByText('No words attempted')).toBeVisible();
        await page.clock.fastForward(4800);
        const drop=page.locator('[data-drop]').first();
        await expect(drop).toContainText('coffee');
        const start=await drop.evaluate(el=>parseFloat(el.style.top));
        await page.clock.fastForward(3200);
        positions.push(await drop.evaluate(el=>parseFloat(el.style.top))-start);
        if (speed===0.5) {
            await expect(drop).toHaveText('coffee');
            await page.evaluate(()=>{
                const data=JSON.parse(localStorage.getItem('frenchApp_progress'));
                data.difficultySettings.showHints=true;
                data.difficultySettings.globalMultiplier=1;
                localStorage.setItem('frenchApp_progress',JSON.stringify(data));
            });
        } else {
            await expect(drop).toHaveText('coffeec');
            await input.fill('café');
            await expect(page.getByText('1 caught · 0 dropped')).toBeVisible();
            await page.clock.fastForward(6000);
            await page.clock.fastForward(26000);
            await expect(page.getByText(/1 caught · [1-9] dropped/)).toBeVisible();
        }
    }
    expect(positions[1]).toBeGreaterThan(positions[0]);
    expect(await page.pageErrors()).toEqual([]);
});

test('a fresh French deck has no review debt and a dated attempt becomes due before new cards',async ({page})=>{
    await page.goto('/french');
    await expect(page.getByText('0 due · '+vocabularyList.length+' new')).toBeVisible();
    await expect(page.getByText('Memory Refresh')).toHaveCount(0);
    await page.evaluate(()=>{
        const words=JSON.parse(localStorage.getItem('frenchApp_vocab'));
        words[2].lastSeen=Date.now()-4000;
        words[7].lastPracticed=Date.now()-86400000;
        words[7].nextReview=Date.now()-7000;
        words[9].nextReview=Date.now()+86400000;
        localStorage.setItem('frenchApp_vocab',JSON.stringify(words));
    });
    await page.reload();
    await expect(page.getByText('1 due · '+(vocabularyList.length-2)+' new')).toBeVisible();
    await expect(page.getByText('One familiar card is due.')).toBeVisible();
    await page.goto('/game/srs-review');
    await expect(page.getByText(/Last practised/)).toBeVisible();
    expect(await page.pageErrors()).toEqual([]);
});
