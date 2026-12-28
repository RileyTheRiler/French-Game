import { expect, it } from 'vitest';
import { pedalPosition } from './cycling';

it('keeps knees connected to the saddle and pedals over a complete cycle',()=>{
    for(let d=0;d<250;d+=3) {
        const a=pedalPosition(d,0);
        const b=pedalPosition(d,1);
        for (const {footX,footY,kneeX,kneeY} of [a,b]) {
            expect(Math.hypot(footX-kneeX,footY-kneeY)).toBeCloseTo(34);
            expect(Math.hypot(65-kneeX,88-kneeY)).toBeCloseTo(34);
            expect(Math.hypot(footX-88,footY-133)).toBeCloseTo(14);
        }
        expect(a.footX+b.footX).toBeCloseTo(176);
        expect(a.footY+b.footY).toBeCloseTo(266);
    }
});
