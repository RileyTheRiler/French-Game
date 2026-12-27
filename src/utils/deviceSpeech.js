let voices = [];

// Load voices asynchronously
if (typeof window !== 'undefined' && window.speechSynthesis) {
    const loadVoices = () => {
        voices = window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
}

export const speak = (text, lang = 'fr-FR', options = {}) => {
    if (typeof lang === 'number') {
        options = { rate: lang };
        lang = 'fr-FR';
    }
    if (typeof options === 'number') options = { rate: options };
    if (typeof lang === 'object') {
        options = lang;
        lang = options.lang || 'fr-FR';
    }

    // Check Global Audio Setting
    try {
        if (!options.explicit && localStorage.getItem('frenchApp_audio') === 'false') return;
    } catch { /* A blocked storage key should not prevent playback. */ }

    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    // Cancel currently speaking
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;

    // Find a specific voice if possible (prioritize Google or native quality)
    const prefix = lang.split('-')[0];
    const available = options.offlineOnly ? voices.filter(v => v.localService) : voices;
    const voice = available.find(v => v.lang.startsWith(prefix) && (v.name.includes('Google') || v.name.includes('Premium')));
    if (voice) utterance.voice = voice;

    // Never force a voice in a different language.
    if (!utterance.voice) {
        utterance.voice = available.find(v => v.lang.startsWith(prefix)) || null;
    }

    if (options.offlineOnly && !utterance.voice) return;
    utterance.rate = options.rate || 0.9; // Slightly slower for learning
    utterance.pitch = options.pitch || 1.0;

    utterance.onstart = options.onStart || null;
    utterance.onend = options.onEnd || null;
    utterance.onerror = options.onError || null;
    window.speechSynthesis.speak(utterance);
    return utterance;
};

export const warmVoiceCache = () => {
    if (voices.length === 0 && typeof window !== 'undefined' && window.speechSynthesis) {
        // Trigger a no-op utterance so voices are hydrated before offline use
        const utterance = new SpeechSynthesisUtterance('');
        utterance.volume = 0;
        window.speechSynthesis.speak(utterance);
    }
};
