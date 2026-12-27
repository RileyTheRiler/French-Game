// Render the original vector mark at the exact sizes required by browsers.
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const mark = await readFile('public/lingolift.svg','utf8');
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH });
try {
    const page = await browser.newPage();
    for (const [size,name] of [[16,'favicon-16x16'],[32,'favicon-32x32'],[180,'apple-touch-icon'],[192,'pwa-192x192'],[512,'pwa-512x512'],[512,'maskable']]) {
        await page.setViewportSize({ width:size,height:size });
        await page.setContent('<style>body{margin:0;display:grid;place-items:center;height:100vh;background:#fff6da}svg{height:'+
            (name==='maskable'?68:size<40?98:83)+'vh}</style>'+mark);
        await page.screenshot({path:'public/'+name+'.png'});
    }
} finally {
    await browser.close();
}
