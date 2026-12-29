import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tryNunca } from '../e2e/letter-position';
import { hearNumber } from '../e2e/number-sounds';
const game=readFileSync('dist/downloads/LingoLift-three-games.html','utf8');
const sheet=readFileSync('dist/downloads/LingoLift-one-turn.html','utf8');
const press=l=>l.tap();
for (const mode of ['sheet-first','switch-blank','switch-tab','game-blank','game-tab','direct-document']){
    test('worksheet trail '+mode,async({page,context})=>{
        const errors=[];
        const record=p=>{
            p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errors.push(m.text().slice(0,235))});
            p.on('pageerror',e=>errors.push(e.message.slice(0,235)));
        };
        record(page);
        let other=page;
        if(mode==='direct-document'){
            await page.route('**/worksheet.html',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:sheet}));
            await page.goto('/worksheet.html');
            await context.setOffline(true);
        }else{
            await context.setOffline(true);
            if(mode!=='sheet-first'){
                await page.setContent(game);
                if(mode.startsWith('switch-')){
                    const lang=page.getByLabel('Learning language');
                    await lang.selectOption('es');
                    await page.getByRole('button',{name:'Which n is it?',exact:true}).tap();
                    const panel=page.locator('.ll-lookup');
                    await tryNunca(panel,{press});
                    await lang.selectOption('fr');
                    await hearNumber(panel,'six',{press});
                    await page.getByRole('button',{name:'All games',exact:true}).tap();
                }
                if(mode.endsWith('-blank'))await page.goto('about:blank');
                else{other=await context.newPage();record(other)}
            }
            await other.setContent(sheet);
        }
        const state=await other.evaluate(()=>({head:document.querySelector('h1')?.textContent,html:document.querySelector('#view')?.childElementCount,script:typeof window.render,
            n:document.querySelectorAll('input[type=radio]').length,host:location.href.slice(0,100),first:document.body.innerText.slice(0,90)}));
        const file=other.getByLabel('Offline file',{exact:true});
        console.log('::notice title=Worksheet '+mode+'::'+JSON.stringify({state,labels:await file.count(),errors}).replaceAll('%','%25').replaceAll('\n','%0A'));
        await expect(file).toBeVisible({timeout:2500});
        await press(file);
        await press(other.getByRole('button',{name:/One letter in context/}));
        await expect(other.locator('main')).toContainText('Show dix');
        await expect(other.locator('a')).toHaveCount(0);
        expect(errors).toEqual([]);
    });
}
