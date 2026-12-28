import { WRITING_PROMPTS, SAMPLE_SUBMISSIONS } from './communityWritings.js';
import { NATIVE_SPEAKERS, CONVERSATION_STARTERS } from './nativeSpeakers.js';
import { sceneLines } from './penPals.js';
import { writingRules } from './writingFeedback.js';
import { notePhrases } from '../learning/lessonNotes.js';

export function writingSpeech() {
    return {
        lines:[
            ...WRITING_PROMPTS.flatMap(prompt=>[prompt.prompt,prompt.model,...prompt.hints]),
            ...writingRules.map(rule=>rule.model),
            ...SAMPLE_SUBMISSIONS.map(sample=>sample.model),
            ...sceneLines(),
            ...NATIVE_SPEAKERS.flatMap(person=>person.questions),
            ...Object.values(CONVERSATION_STARTERS).flat()
        ],
        fragments:[
            ...notePhrases(writingRules),
            ...notePhrases(SAMPLE_SUBMISSIONS),
            ...notePhrases(WRITING_PROMPTS),
            ...SAMPLE_SUBMISSIONS.map(sample=>sample.text)
        ]
    };
}
