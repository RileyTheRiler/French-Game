import { it,expect } from 'vitest';
import { audibleSpan } from './timing';

it('ignores quiet margins while keeping pauses within the response',()=>{
    const samples=new Float32Array(24000);
    samples.fill(.0001);
    samples.fill(.1,2400,7200);
    samples.fill(-.2,12000,19200);
    expect(audibleSpan(samples,24000)).toBeCloseTo(.7);
});

it('declines to report a duration for empty, silent, tiny or single-click input',()=>{
    for (const value of [new Float32Array(),new Float32Array(12000),new Float32Array(2400).fill(.001)]) {
        expect(audibleSpan(value,12000)).toBeNull();
    }
    const click=new Float32Array(12000);
    click[1200]=1;
    expect(audibleSpan(click,12000)).toBeNull();
});
