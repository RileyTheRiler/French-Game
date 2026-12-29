import {test,expect} from '@playwright/test';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const names=['LingoLift-three-games.html','LingoLift-one-turn.html'];
const files=names.map(n=>pathToFileURL(resolve('dist/downloads',n)).href);
const act=locator=>test.info().project.use.hasTouch?locator.tap():locator.click();
for(const order of ['game-first','sheet-first']){
    test('open generated standalone files offline · '+order,async({page,context})=>{
        const faults=[];
        const prepare=p=>{
            p.on('pageerror',e=>faults.push(e.message));
            p.on('console',m=>{if(m.type()==='error')faults.push(m.text().slice(0,120))});
            p.on('request',r=>{if(!files.includes(r.url())&&!/^(data|blob):/.test(r.url()))faults.push(r.url().slice(0,120))});
        };
        const sheet=async p=>{
            await p.goto(files[1]);
            await act(p.getByLabel('Offline file',{exact:true}));
            await act(p.getByLabel('Spanish',{exact:true}));
            await act(p.getByRole('button',{name:/One letter in context/}));
            await expect(p.locator('main')).toContainText('Which n in nunca?');
            await expect(p.locator('a')).toHaveCount(0);
        };
        const games=async p=>{
            await p.goto(files[0]);
            await p.getByLabel('Learning language').selectOption('es');
            await act(p.getByRole('button',{name:'Which n is it?'}));
            await expect(p.locator('.ll-lookup .sound-heading strong')).toHaveText('pingüino');
        };
        await context.setOffline(true);
        prepare(page);
        if(order==='game-first'){
            await games(page);
            await sheet(page);
        }else{
            await sheet(page);
            const other=await context.newPage();prepare(other);
            await games(other);await page.bringToFront();
            await expect(page.locator('main')).toContainText('Which n in nunca?');
        }
        expect(faults).toEqual([]);
    });
}
