// Positions use the park's 500 × 272 view. Height is measured from the
// ground. A quadratic flight path keeps the highest point midway in time.
const clamp=n=>Math.min(1,Math.max(0,n));
const interval=(t,start,end)=>clamp((t-start)/(end-start));
export const arc=t=>4*clamp(t)*(1-clamp(t));
export const ease=t=>clamp(t)**2*(3-2*clamp(t));

export function ballAt(t) {
    // At each impact the vertical velocity roughly halves. Keep the
    // horizontal velocity through the bounce, then let the ball roll out.
    const u=interval(t,.22,1);
    const flight=arc(u/.48)*81+arc((u-.48)/.25)*22+arc((u-.73)/.13)*6;
    const dx=u<.86 ? u : .86+(u-.86)*(1-(u-.86)/.28);
    return {x:171+295*dx,height:flight,spin:dx*295/18*180/Math.PI};
}

export const vehicleFor=id=>({
    plans:3, bargain:3, studio:4, pitch:4, hearing:5, agreement:5
})[id];

export function poseAt(id,t) {
    const progress=ease(t);
    const vehicle=vehicleFor(id);
    const running=id==='list';
    const walking=!vehicle && !['reach','stand','my-turn','yesterday','directions','permission','closing'].includes(id);
    const distance=({
        crawl:215, hello:222, more:206, 'my-turn':20, where:225, why:300,
        list:212, promise:215, plans:137, bargain:145, studio:258, pitch:250, hearing:267,
        agreement:180, coach:201
    })[id] ?? 0;
    const x=(vehicle?98:id==='yesterday'?170:id==='closing'?199:115)+
        distance*(id==='my-turn'?ease(t/.22):progress);
    let lift=0;
    if(id==='why') lift=arc((x-193)/145)*56;
    if(id==='where') {
        // Begin each step before the riser so the leading foot clears it.
        for(const edge of [211,242,273]) lift+=12*ease((x-edge+24)/23);
    }
    const phase=progress*Math.PI*(running?10:8);
    const stride=walking ? (running?36:24)*Math.sin(phase) : 0;
    const bob=walking ? (running?7:2.5)*Math.sin(phase)**2 : 0;
    const kick=id==='my-turn' ? 34*arc(t/.15)-62*arc((t-.15)/.21) : 0;
    return {x,lift:lift+bob,stride,kick,vehicle,progress,
        pull:id==='stand'?ease(interval(t,.14,.8)):1};
}
