// Compatibility helpers for an early prototype. No audio is processed
// here. A transcript can match a reference even when the recognizer
// guessed a word. The live practice screens use listening and playback.
import { normalize } from '../learning/spelling/forms';
import { soundTip } from '../pronunciation/analyze';

const phonemes = new Map([
    ['ʁ', ['French R', 'Uvular fricative', ['rouge','Paris','merci']]],
    ['y', ['French U', 'Close front rounded vowel', ['tu','rue','lune']]],
    ['ø', ['Closed EU', 'Close-mid front rounded vowel', ['deux','bleu','feu']]],
    ['œ', ['Open EU', 'Open-mid front rounded vowel', ['cœur','sœur','heure']]],
    ['ɑ̃', ['Nasal AN', 'Back nasal vowel', ['enfant','France','vent']]],
    ['ɛ̃', ['Nasal IN', 'Front nasal vowel', ['vin','pain','main']]],
    ['œ̃', ['Nasal UN', 'Rounded nasal vowel', ['un','brun']]],
    ['ɔ̃', ['Nasal ON', 'Back rounded nasal vowel', ['bon','nom','maison']]],
    ['ʒ', ['French J', 'Voiced postalveolar fricative', ['je','jardin','rouge']]],
    ['ʃ', ['French CH', 'Voiceless postalveolar fricative', ['chat','chaud','chose']]]
]);

export function getPhonemeHints(phoneme) {
    const [name,description,examples] = phonemes.get(phoneme) ?? [phoneme,'French sound',[]];
    return { name,description,tip:soundTip(phoneme),examples:[...examples] };
}

// Preserve the old entry point for callers that compare written forms.
// Leave grades unset, including when the transcript matches perfectly.
export function analyzePronunciation(targetWord, spokenText) {
    const target = normalize(targetWord?.french || '');
    const transcript = normalize(spokenText || '');
    const compared = Boolean(target && transcript);
    const isExactMatch = compared && target === transcript;
    const summary = !compared ? 'No transcript to compare.' : isExactMatch ?
        'The transcript matches the wording.' : 'The transcript differs from the wording.';
    return {
        isExactMatch, compared, audioAssessed:false,
        score:null, phonemeScore:null, rhythmScore:null, problemAreas:[], phonemeBreakdown:[],
        feedback:{ summary, encouragement:'Listen to the model and your own recording.', specificTips:[], focusAreas:[] }
    };
}

// Silence, syllable stress and timing inside an utterance cannot be
// recovered from its total duration. Do not invent a target from letters.
export function analyzeRhythm(targetWord, recordingDurationMs, expectedDurationMs) {
    const valid = ms => Number.isFinite(ms) && ms > 0;
    const comparable = valid(recordingDurationMs) && valid(expectedDurationMs);
    return {
        text:targetWord?.french ?? '',
        audioAssessed:false, rhythmScore:null,
        durationRatio:comparable ? recordingDurationMs / expectedDurationMs : null,
        rhythmFeedback:comparable ? 'Compare the lengths and listen for pauses.' :
            'Both recordings are needed to compare lengths.'
    };
}

// Offer categories where a practice attempt missed. Word and category
// counters contain no observations of a learner's individual sounds.
export function generatePracticeRecommendations({categoryStats={}}={}) {
    const suggestedCategories = Object.entries(categoryStats)
        .filter(([,s])=>Number.isInteger(s?.attempts) && Number.isInteger(s.correct) &&
            s.correct>=0 && s.correct<s.attempts)
        .sort(([,a],[,b])=>a.correct/a.attempts-b.correct/b.attempts)
        .slice(0,3)
        .map(([name])=>name);
    return { suggestedCategories, focusPhonemes:[], dailyGoals:[], insights:[] };
}

export default { analyzePronunciation, getPhonemeHints, generatePracticeRecommendations, analyzeRhythm };
