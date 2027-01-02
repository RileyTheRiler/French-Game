import { thinkTimes } from '../../data/libraryPreferences.js';

export const sceneReward = 10;
export const sessionSeconds = 120;

export function turnDetection(thinkTime) {
    const pace = thinkTimes.find(option => option.id === thinkTime);
    if (!pace) throw new RangeError('Unknown think time');
    return {
        type: 'server_vad',
        silence_duration_ms: pace.silenceMs,
        prefix_padding_ms: 300,
        interrupt_response: true,
        create_response: true
    };
}

// Include only authored context. A pointer never sends a screen, arbitrary
// selected text or an instruction to start a new turn.
export function pointerText(item) {
    const details = item.related?.join(', ') || item.dish;
    return 'User is pointing at: ' + item.term + (details ? ' (' + details + ')' : '');
}
