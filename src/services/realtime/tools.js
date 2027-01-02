import { termKey } from '../../utils/libraryRecommendations';
import { sceneReward } from './protocol';

const unsupported = { ok: false, reason: 'Unsupported call' };

function phrase(value, limit) {
    if (typeof value !== 'string' || value.length > limit) return '';
    const text = value.normalize('NFC').trim();
    if (!/^[\p{Script=Latin}][\p{Script=Latin}\p{Zs}'’“”«»,.?!():…–-]*$/u.test(text)) return '';
    if (/\w\.\w|https?:|www\./i.test(text)) return '';
    return text;
}

function cardFrom(args, scene) {
    const term = phrase(args.term, 80);
    const translation = phrase(args.translation, 140);
    const context = phrase(args.context, 240);
    if (!term || !translation || !context || Object.keys(args).length !== 3) return null;
    const target = termKey(term).replace(/^(?:(?:un|une|le|la|les) |l')/u, '');
    const authored = scene.items.find(item => termKey(item.term) === termKey(term) ||
        termKey(item.term).replace(/^(?:(?:un|une|le|la|les) |l')/u, '') === target);
    return {
        french: authored?.term ?? term, english: authored?.meaning ?? translation,
        context, voiceExample: true, chapterId: scene.chapterId
    };
}

// A tool request is untrusted. Bind rewards to the screen that opened this
// call and limit review additions, independently of the model's instructions.
export function sceneTools(scene, { scheduleWord, finishVoiceScene }) {
    let completed = false;
    const saved = new Set();
    return (name, args) => {
        if (!args || typeof args !== 'object' || Array.isArray(args)) return unsupported;
        if (name === 'flag_vocabulary_gap') {
            const entry = cardFrom(args, scene);
            if (!entry) return unsupported;
            const key = termKey(entry.french);
            if (saved.has(key)) return { ok: true, duplicate: true };
            if (saved.size >= 12) return unsupported;
            scheduleWord(entry);
            saved.add(key);
            return { ok: true, term: entry.french };
        }
        if (name === 'complete_scene_objective' && Object.keys(args).length === 2 &&
            args.sceneId === scene.id && args.rewardCoins === sceneReward) {
            if (completed) return { ok: true, duplicate: true };
            finishVoiceScene(scene.id);
            completed = true;
            return { ok: true, complete: true };
        }
        return unsupported;
    };
}
