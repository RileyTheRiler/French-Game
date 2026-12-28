// Drawing units, not a medical growth chart. Interpolate through each
// neighbourhood so completed turns change the silhouette between outfits.
export function appearance(stage, progress=0) {
    const fraction=Math.max(0,Math.min(1,progress));
    const between=points=>points[stage]+(points[stage+1]-points[stage])*fraction;
    const bodyLength=between([0,19,28,38,44,47,47,47]);
    const legLength=between([0,13,23,31,37,39,39,39]);
    const faceSize=between([.86,.97,.90,.83,.80,.77,.77,.77]);
    const pose=stage===0 ? (fraction<.4?'reach':fraction<.8?'crawl':'stand') : 'walk';
    const height=stage===0 ? 75+12*fraction : 24+bodyLength+legLength+42*faceSize;
    return {fraction,pose,bodyLength,legLength,faceSize,height};
}
