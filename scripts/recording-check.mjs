import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

export async function recordingCheck(page,lang,secondVoice=false) {
    // Check exactly which sound arrived, even when both takes would play.
    await page.evaluate(()=>{
        // A language switch can keep the same document. Install the recorder once.
        if (window.heard) {
            window.heard.length = 0;
            return;
        }
        const play = HTMLMediaElement.prototype.play;
        window.heard = [];
        HTMLMediaElement.prototype.play = async function(){
            const bytes = await (await fetch(this.src)).arrayBuffer();
            const sum = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
            await play.call(this);
            window.heard.push(Array.from(sum,n=>n.toString(16).padStart(2,'0')).join(''));
        };
    });
    const catalog = lang+(secondVoice?'-contrasts.json':'-speech.json');
    const data = JSON.parse(await readFile(new URL('../src/learning/data/'+catalog,import.meta.url),'utf8'));
    return async function listen(scope,text,action='Listen') {
        const [file,start,size] = data.clips[text.toLowerCase()];
        const pack = await readFile(new URL('../public/speech/'+data.files[file],import.meta.url));
        const digest = createHash('sha256').update(pack.subarray(start,start+size)).digest('hex');
        await scope.getByRole('button',{name:action,exact:true}).click();
        await page.waitForFunction(()=>window.heard.length>0);
        assert.equal(await page.evaluate(()=>window.heard.shift()),digest,'Unexpected recording for '+text);
    };
}
