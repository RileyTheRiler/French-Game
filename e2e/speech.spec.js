import { test,expect } from '@playwright/test';

const button = (page,name) => page.getByRole('button',{name,exact:true});

for (const lang of ['fr','es']) {
    test(lang+' listening starts without device speech, replays slowly and stops on navigation',async({page})=>{
        await page.addInitScript(l=>{
            localStorage.setItem('lingolift.language',l);
            Object.defineProperty(window,'speechSynthesis',{ value:undefined });
            window.clips=[];
            const play=HTMLMediaElement.prototype.play;
            HTMLMediaElement.prototype.play=function() {
                window.clips.push(this);
                return play.call(this);
            };
        },lang);
        await page.goto('/practice/listen');
        await expect(page.locator('.ll-choice')).toHaveCount(0);
        await button(page,'Listen').click();
        await expect(page.locator('.ll-choice')).toHaveCount(3);
        const [duration,src,rate] = await page.evaluate(()=>[window.clips[0].duration,window.clips[0].src,window.clips[0].playbackRate]);
        expect(duration).toBeGreaterThan(1);
        expect(src).toMatch(/^blob:/);
        expect(rate).toBe(1);
        await button(page,'Listen slowly').click();
        await expect.poll(()=>page.evaluate(()=>window.clips[1]?.currentTime??0)).toBeGreaterThan(0);
        expect(await page.evaluate(()=>window.clips[0].paused && window.clips[1].playbackRate<0.8)).toBe(true);
        await page.getByRole('link',{name:'World',exact:true}).click();
        await expect(page.getByRole('heading',{name:'The playroom'})).toBeVisible();
        expect(await page.evaluate(()=>window.clips.every(clip=>clip.paused))).toBe(true);
    });
}
test('an unavailable device and missing pack offer a transcript, with no independent score',async ({page})=>{
    await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{ value:undefined }));
    await page.route('**/speech/*.bin',route=>route.abort());
    await page.goto('/practice/listen');
    await button(page,'Listen').click();
    await expect(page.getByRole('status')).toContainText('No audio');
    await button(page,'Read transcript · guided').click();
    await page.locator('.ll-choice').first().click();
    await expect(page.locator('.ll-feedback')).toHaveAttribute('data-result','guided');
    expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('lingolift.v1.fr')).recent)).toEqual([]);
});

test('a denied microphone still permits self-assessment', async ({page})=>{
    await page.addInitScript(()=>Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
        throw new DOMException('Denied','NotAllowedError');
    }}));
    await page.goto('/practice/speak');
    await button(page,'Record').click();
    await expect(page.getByRole('status')).toContainText('Could not record');
    await button(page,'I practised aloud').click();
    await expect(page.getByRole('heading',{name:'Speaking practice saved'})).toBeVisible();
});

test('a local recording is playable and the track and URL are released', async ({page})=>{
    await page.addInitScript(()=>{
        window.revoked=[];
        const revoke=URL.revokeObjectURL;
        URL.revokeObjectURL=function(url) { window.revoked.push(url); revoke.call(URL,url); };
        Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value: async()=>{
            const ctx = new AudioContext();
            const out = ctx.createMediaStreamDestination();
            const silence = ctx.createConstantSource();
            silence.offset.value=0;
            silence.connect(out);
            silence.start();
            const stream = out.stream;
            window.take=stream;
            return stream;
        }});
    });
    await page.goto('/practice/speak');
    await button(page,'Record').click();
    await expect(button(page,'Stop recording')).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>window.take.getAudioTracks()[0].readyState)).toEqual('live');
    await page.waitForTimeout(400);
    await button(page,'Stop recording').click();
    const clip=page.getByLabel('Your recording');
    await expect(clip).toBeVisible();
    const src=await clip.getAttribute('src');
    expect(src).toMatch(/^blob:/);
    expect(await page.evaluate(()=>window.take.getAudioTracks()[0].readyState)).toBe('ended');
    await clip.evaluate(el=>el.play());
    await button(page,'I practised aloud').click();
    await expect.poll(()=>page.evaluate(()=>window.revoked)).toContain(src);
    expect(await page.evaluate(()=>localStorage.getItem('lingolift.v1.fr'))).not.toContain('blob:');
});
