// Only parse JSON from the pinned npm distribution. Never import supplied code.
import { createHash } from 'node:crypto';

export function readFrenchDictionary(source) {
    const digest='64e5ceabb83f5d86b196a5331ff3443749f665f3c874326c8f1b3a0f6dfc20e6';
    if (createHash('sha256').update(source).digest('hex')!==digest) {
        throw Error('Expected the original package/lib/fr_FR.js from ipa-dict@1.0.3.');
    }
    const dictionary = new Map();
    for (const line of source.split('\n')) {
        const match = line.match(/^module.exports = JSON.parse\((.*)\);/);
        if (!match) continue;
        for (const [key, values] of Object.entries(JSON.parse(JSON.parse(match[1])))) {
            if (key.toLowerCase() === key) {
                dictionary.set(key, values.map(value => value.trim().replaceAll('/', '').replaceAll('ɡ', 'g').normalize('NFC')));
            }
        }
    }
    if (dictionary.size < 100000) throw Error('Unexpected dictionary format');
    return dictionary;
}
