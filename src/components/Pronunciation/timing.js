// Compare the span of audible energy with the model, including internal
// pauses but ignoring quiet lead-in and tail. This does not detect phonemes.
export function audibleSpan(samples, sampleRate) {
    const window = Math.max(1,Math.round(sampleRate*.02));
    const levels = [];
    let peak = 0;
    for (let i=0;i<samples.length;i+=window) {
        const last = Math.min(samples.length,i+window);
        let energy = 0;
        for(let j=i;j<last;j++) energy += samples[j]**2;
        const level = Math.sqrt(energy/(last-i));
        levels.push(level);
        peak=Math.max(peak,level);
    }
    if (peak<.004) return null;
    const threshold=Math.max(.002,peak*.06);
    const first=levels.findIndex(rms=>rms>=threshold);
    const last=levels.findLastIndex(rms=>rms>=threshold);
    return first<0||last-first<2 ? null : (last-first+1)*window/sampleRate;
}

export async function clipSpan(url, signal) {
    const Context=window.AudioContext || window.webkitAudioContext;
    if(!Context) return null;
    const context=new Context();
    try {
        const bytes=await (await fetch(url,{signal})).arrayBuffer();
        const audio=await context.decodeAudioData(bytes);
        return audibleSpan(audio.getChannelData(0),audio.sampleRate);
    } finally {
        await context.close();
    }
}
