import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import samplesFor from './samples.mjs';

// Keep the normal two-voice manifest interface. Point its file names at
// individual recordings in memory instead of shipping entire speech packs.
export function recordings(root) {
    const sources = {};
    const banks = {};
    const data = (name) => readFileSync(new URL(name, root));
    for (const lang of ['fr', 'es']) {
        banks[lang] = samplesFor(lang).map((words, voice) => {
            const type = voice ? 'contrasts' : 'speech';
            const manifest = JSON.parse(data(`src/learning/data/${lang}-${type}.json`));
            const packs = new Map();
            const files = [],
                clips = {};
            for (const word of words) {
                const clip = manifest.clips[word];
                if (!clip) throw new Error(`Missing portable audio for ${lang} · ${word}`);
                const [index, offset, size] = clip;
                if (!packs.has(index)) packs.set(index, data('public/speech/' + manifest.files[index]));
                const bytes = packs.get(index).subarray(offset, offset + size);
                if (!size || bytes.length !== size) throw new Error('Invalid portable recording for ' + word);
                const hash = createHash('sha256').update(bytes).digest('hex');
                sources[hash] = bytes.toString('base64');
                clips[word] = [files.push(hash) - 1, 0, size];
            }
            return { files, clips };
        });
    }
    return { banks, sources };
}
