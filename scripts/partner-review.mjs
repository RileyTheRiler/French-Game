// Standard form controls keep choices separate. No script runs on a player's page.
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { argv, cwd, env } from 'node:process';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { allSheets } from './partner/pages.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=(path,format='utf8')=>readFile(join(root,path),format);

async function styles() {
    const faces=await Promise.all(['Manrope','Fraunces'].map(async name=>{
        const key=name.toLowerCase();
        const dir='node_modules/@fontsource-variable/'+key+'/';
        const licence=await read(dir+'LICENSE');
        const font=await read(dir+'files/'+key+'-latin-wght-normal.woff2','base64');
        return `/* ${licence} */
        @font-face{font-family:${name};font-style:normal;font-weight:100 900;
          src:url("data:font/woff2;base64,${font}") format("woff2")}`;
    }));
    return faces.join('\n')+'\n'+await read('scripts/partner/print.css');
}

// Render the game's drawings server-side. The listener never receives
// the other sheet, the schedule of incomplete directions or a marking key.
export async function renderSheets() {
    const vite=await createServer({
        root,configFile:false,
        esbuild:{jsx:'automatic'},
        optimizeDeps:{noDiscovery:true},
        server:{middlewareMode:true,watch:null,hmr:false}
    });
    try {
        const {default:Sheet}=await vite.ssrLoadModule('/scripts/partner/Sheet.jsx');
        const logo='data:image/svg+xml;base64,'+await read('public/lingolift.svg','base64');
        const css=await styles();
        return allSheets().map(sheet=>{
            const {id,language,title}=sheet;
            const page=renderToStaticMarkup(createElement(Sheet,{sheet,logo}));
            const html=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; form-action 'none'; base-uri 'none'; font-src data:; img-src data:; style-src 'unsafe-inline'">
<title>LingoLift · ${title} · ${language} · ${id}</title>
<style>${css}</style></head><body>${page}</body></html>`;
            return {sheet,html};
        });
    } finally {
        await vite.close();
    }
}

async function writeSheets(print) {
    const forms=await renderSheets();
    const folder=await mkdtemp(join(cwd(),'partner-review-'));
    const key=['language\tscene\tsheet\tturn\titem\tlocation\tlandmark_first'];
    const browser=print?await (await import('playwright')).chromium.launch({executablePath:env.CHROMIUM_PATH}):null;
    try {
        const page=await browser?.newPage();
        if(page) await page.context().setOffline(true);
        for(const {sheet,html} of forms){
            const {lang,role,id,scene,turns}=sheet;
            const dir=join(folder,lang,scene,role);
            await mkdir(dir,{recursive:true});
            const base=join(dir,id.replace(' ','-'));
            await writeFile(base+'.html',html);
            if(page) {
                await page.setContent(html);
                await page.evaluate(()=>document.fonts.ready);
                await page.pdf({path:base+'.pdf',preferCSSPageSize:true,printBackground:true,tagged:true});
            }
            for(const turn of turns.filter(t=>t.action==='tell')){
                key.push([lang,scene,id,turn.number,turn.item,turn.place,turn.pause?'yes':'no'].join('\t'));
            }
        }
        await writeFile(join(folder,'coordinator-only.tsv'),key.join('\n')+'\n');
        console.log('Wrote '+forms.length+' standalone sheets in '+folder);
        console.log('Give each person just their own HTML page or a printout. Keep coordinator-only.tsv separate.');
    } finally {
        await browser?.close();
    }
}

if(argv[1] && fileURLToPath(import.meta.url)===resolve(argv[1])) {
    await writeSheets(argv.includes('--pdf'));
}
