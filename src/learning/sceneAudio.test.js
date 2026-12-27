import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { VIDEO_CONTENT } from '../data/videoContent';
import { MEDIA_CLIPS } from '../data/mediaClips';
import catalog from './data/fr-speech.json';
import spanish from './data/es-speech.json';
import { escenas } from '../data/scenesEs';
import { sceneSteps, sceneReplies } from './data/sceneReplies';
import { courses } from './course';
import { towns } from './data/town';
import { clockTime, cueSheet, lineAt } from './sceneAudio';

const library = [...MEDIA_CLIPS, ...VIDEO_CONTENT];
const cache = new Map();

function duration({ file, from, size }) {
    if (!cache.has(file)) cache.set(file, readFileSync('public/speech/' + file));
    const audio = cache.get(file).subarray(from, from + size);
    let byte = 0,
        frames = 0;
    // MPEG-2, Layer III, no tags, 40 kb/s, 22,050 Hz. Reject partial frames
    // or drift if a different encoder or variable bitrate is introduced.
    while (byte < audio.length) {
        if (audio[byte] !== 255 || audio[byte + 1] !== 243 || (audio[byte + 2] & 252) !== 80) {
            throw new Error('Unexpected MP3 frame at ' + file + ' byte ' + (from + byte));
        }
        const padding = (audio[byte + 2] >> 1) & 1;
        byte += Math.floor((72000 * 40) / 22050) + padding;
        frames++;
    }
    expect(byte).toBe(size);
    return (frames * 576) / 22050;
}

describe('Bilingual captioned scenes', () => {
    it('preserves every script ID and every quiz has a spoken clue', () => {
        expect(library.map((clip) => clip.id).sort()).toEqual([
            'cafe_order',
            'cafe_scene',
            'directions',
            'interview_chef',
            'intro',
            'movie_trailer',
            'news_headline',
            'street_interview',
            'weather_report'
        ]);
        expect(escenas.map((clip) => clip.id).sort()).toEqual(library.map((clip) => clip.id).sort());
        expect(escenas.every((clip) => clip.lang === 'es')).toBe(true);
        expect(library.every((clip) => clip.lang === 'fr')).toBe(true);
        const questions = [...library, ...escenas].flatMap((clip) => clip.comprehensionQuestions);
        expect(questions).toHaveLength(50);
        for (const q of questions) {
            expect(q.correctAnswer).toBeTruthy();
            expect(new Set(q.options).size).toBe(q.options.length);
            expect(q.clue).toBeTruthy();
        }
    });
    it.each(['fr', 'es'])('offers a model and a related playable task after each %s scene', (lang) => {
        const course = courses[lang];
        const inventory = lang === 'es' ? spanish : catalog;
        const clips = lang === 'es' ? escenas : library;
        for (const { id, retell } of clips) {
            const [answer, meaning] = sceneReplies[lang][id];
            expect(retell).toBeTruthy();
            expect(meaning).toBeTruthy();
            expect(inventory.clips[answer.toLowerCase()]).toBeDefined();
            const [path, level, task] = sceneSteps[id];
            const [, kind, destination] = path.split('/');
            const choices = { meet: towns[lang], mission: course.units, story: course.book };
            const field = kind === 'story' ? 'level' : 'id';
            const next = choices[kind]?.find((item) => item[field] === destination);
            expect(next?.level, lang + ' ' + path).toBe(level);
            expect(task).toBeTruthy();
        }
    });
    it.each([...library, ...escenas])('aligns each line to actual MP3 frame boundaries in $lang · $id', (clip) => {
        const cues = cueSheet(clip.transcript, clip.lang === 'es' ? spanish : catalog);
        const text = clip.transcript
            .map((t) => t.text)
            .join(' ')
            .toLowerCase();
        for (const term of clip.vocabulary) {
            expect(text).toContain(term.text.toLowerCase());
            expect(term.english).toBeTruthy();
        }
        let running = 0;
        cues.forEach((cue, index) => {
            const turn = clip.transcript[index];
            expect(clip.cast[turn.speaker]).toBeDefined();
            expect(turn.english).toBeTruthy();
            expect(lineAt(cues, cue.start)).toBe(index);
            expect(lineAt(cues, cue.end - 0.01)).toBe(index);
            expect(Math.abs(running - cue.start)).toBeLessThan(0.012);
            running += duration(cue);
            expect(Math.abs(running - cue.end)).toBeLessThan(0.012);
        });
        expect(lineAt(cues, cues.at(-1).end)).toBe(cues.length - 1);
        expect(running).toBeGreaterThan(8);
        for (const question of clip.comprehensionQuestions) {
            expect(clip.transcript[question.line - 1]?.id).toBe(question.line);
        }
    });
    it('does not generate a misleading timeline from a missing take', () => {
        expect(() => cueSheet([{ text: 'invented' }], catalog)).toThrow('Missing scene recording');
        expect(clockTime(122.78)).toBe('2:02');
    });
});
