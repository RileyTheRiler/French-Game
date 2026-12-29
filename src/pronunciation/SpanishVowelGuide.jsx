// Keeping the vowel tiles separate lets a learner hear which one
// carries stress while the guide shows what belongs to one syllable.
function explain(kind, first, second) {
    if (kind==='glide') return <>Say these together. Glide from <b className="ipa">/{first.sound}/</b> into <b className="ipa">/{second.sound}/</b>.</>;
    if (kind==='tail') return <>In the same syllable, glide from <b lang="es">{first.letters}</b> towards <b lang="es">{second.letters}</b>.</>;
    if (kind==='finalY') return <>The final <b lang="es">y</b> sounds like a short <b lang="es">i</b> in the same syllable.</>;
    if (kind==='accent') return <>Say these separately. The stressed <b lang="es">{first.stress?first.letters:second.letters}</b> gets its own syllable.</>;
    return <>Say these separately. Give each vowel its own beat.</>;
}

export default function SpanishVowelGuide({vowels, parts, activePair}) {
    const {syllables,pairs}=vowels;
    return <div className="sound-vowels">
        <div>
            <strong lang="es">{syllables.join('·')}</strong>
            <span>{syllables.length} {syllables.length===1?'syllable':'syllables'}</span>
        </div>
        {pairs.map(pair=>{
            const {start,kind}=pair;
            const first=parts[start], second=parts[start+1];
            const separate=kind==='accent' || kind==='open';
            return <p key={start} data-highlight={pair===activePair}>
                <b lang="es">{first.letters}{separate?'·':''}{second.letters}</b>
                <span>{explain(kind,first,second)}</span>
            </p>;
        })}
    </div>;
}
