// The same cue appears in Word recall and in independent translation reviews.
export function articleCue(answer) {
    if (/^(l[’']|le |la |les |el |los |las )/i.test(answer)) return 'the';
    if (/^(un |une |una )/i.test(answer)) return 'a/an';
    return null;
}
