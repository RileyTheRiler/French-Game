import { legacySlot } from './legacyStorage';
import { playExample } from '../learning/courseAudio';
export { speak, warmVoiceCache } from './deviceSpeech';

const AUDIO_CACHE_KEY = 'frenchApp_audioCache';
const OFFLINE_AUDIO_PREF_KEY = 'frenchApp_offlineAudio';

const cache = legacySlot(AUDIO_CACHE_KEY, {});
let cachedAudio = cache.initial;

const saveAudioCache = () => {
    if (typeof window === 'undefined') return;
    cache.save(cachedAudio);
};

const playAudioUrl = (src) => new Promise((resolve, reject) => {
    try {
        const audio = new Audio(src);
        audio.onended = resolve;
        audio.onerror = reject;
        audio.play().catch(reject);
    } catch (error) {
        reject(error);
    }
});

export const cacheWordAudio = async (word) => {
    if (!word?.id) return null;
    if (cachedAudio[word.id]) return cachedAudio[word.id];

    // If we have a recorded URL, fetch and store it locally
    if (word.audioUrl && !word.audioUrl.startsWith('https://translate.google.com/')) {
        try {
            const response = await fetch(word.audioUrl);
            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);

            cachedAudio[word.id] = {
                type: 'file',
                objectUrl,
                cachedAt: Date.now()
            };
            saveAudioCache();
            return cachedAudio[word.id];
        } catch (error) {
            console.warn('Failed to cache recorded audio, falling back to TTS', error);
        }
    }

    cachedAudio[word.id] = {
        type: 'tts',
        text: word.audio?.text || word.french,
        cachedAt: Date.now()
    };
    saveAudioCache();
    return cachedAudio[word.id];
};

export const cacheVocabularyAudio = async (words = []) => {
    for (const word of words) {
        await cacheWordAudio(word);
    }
    return cachedAudio;
};

export const playWordAudio = async (word, options = {}) => {
    const { preferCache = true, offlineOnly = false, rate, pitch } = options;
    if (!word) return;

    let source = cachedAudio[word.id];
    if (!source && preferCache && !offlineOnly) {
        source = await cacheWordAudio(word);
    }

    if (source?.objectUrl) {
        try {
            await playAudioUrl(source.objectUrl);
            return;
        } catch (error) {
            console.warn('Cached audio failed to play, retrying with TTS', error);
        }
    }

    if (offlineOnly && source && source.type !== 'tts' && !source.objectUrl) return;

    return playExample(word.audio?.text || word.french, 'fr', { rate, pitch, offlineOnly });
};

export const getCachedAudio = () => cachedAudio;
export const clearAudioCache = () => {
    cachedAudio = {};
    saveAudioCache();
};

export const getOfflinePreference = () => {
    if (typeof window === 'undefined') return false;
    return legacySlot(OFFLINE_AUDIO_PREF_KEY, false).initial;
};

export const setOfflinePreference = (value) => {
    if (typeof window === 'undefined') return;
    legacySlot(OFFLINE_AUDIO_PREF_KEY, false).save(value);
};
