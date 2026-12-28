// Two fixed-length leg segments connect the saddle to a moving pedal.
// Take the forward solution at the knee. Coordinates are in the bike SVG.
export function pedalPosition(distance, side) {
    const angle=distance/39+side*Math.PI;
    const footX=88+14*Math.cos(angle);
    const footY=133+14*Math.sin(angle);
    const dx=footX-65;
    const dy=footY-88;
    const span=Math.hypot(dx,dy);
    const offset=Math.sqrt(Math.max(0,34**2-(span/2)**2));
    return {
        footX,footY,
        kneeX:65+dx/2+dy*offset/span,
        kneeY:88+dy/2-dx*offset/span
    };
}
