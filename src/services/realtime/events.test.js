import { describe, expect, it, vi } from 'vitest';
import { voiceEvents } from './events';

const item = {
    type: 'function_call', name: 'flag_vocabulary_gap', call_id: 'word-id',
    arguments: JSON.stringify({ term: 'la tasse', translation: 'the cup', context: 'La tasse est vide.' })
};
const reply = (status = 'completed', output = [item]) => ({
    type: 'response.done', response: { status, output }
});

function setup() {
    const send = vi.fn();
    const update = vi.fn();
    const fail = vi.fn();
    const invoke = vi.fn(() => ({ ok: true, term: 'la tasse' }));
    const events = voiceEvents({ send, update, fail, invoke });
    const emit = event => events.receive(JSON.stringify(typeof event === 'string' ? { type: event } : event));
    const turn = () => {
        emit('input_audio_buffer.speech_started');
        emit('input_audio_buffer.speech_stopped');
        emit('response.created');
    };
    return { send, update, fail, invoke, events, emit, turn };
}

describe('WebRTC events', () => {
    it('never applies an opening, incomplete, duplicate, interrupted or malformed tool action', () => {
        const { events, emit, turn, invoke, send } = setup();
        events.receive('incomplete');
        events.receive(null);
        emit(reply());
        turn();
        emit({ ...item, type: 'response.function_call_arguments.done' });
        emit(reply('cancelled'));
        turn();
        emit(reply('incomplete'));
        turn();
        emit(reply('completed', [{ ...item, call_id: 'b', arguments: '{' }]));
        expect(invoke).not.toHaveBeenCalled();
        turn();
        const completed = reply('completed', [{ ...item, call_id: 'good' }]);
        emit(completed);
        emit(completed);
        expect(invoke).toHaveBeenCalledExactlyOnceWith(item.name, JSON.parse(item.arguments));
        expect(send).toHaveBeenLastCalledWith({ type: 'response.create', response: { tool_choice: 'none' } });
    });

    it('lets server VAD barge in naturally and ignores a cancelled response while speaking', () => {
        const { emit, send, invoke, update } = setup();
        emit('response.created');
        emit('output_audio_buffer.started');
        emit('input_audio_buffer.speech_started');
        emit(reply());
        expect(update).toHaveBeenLastCalledWith({ speaking: false, hearing: true });
        expect(send).not.toHaveBeenCalled();
        expect(invoke).not.toHaveBeenCalled();
    });

    it('makes a single silent pointer update and switches time without generating a response', () => {
        const { events, send } = setup();
        events.point({ term: 'pain de campagne' });
        events.point({ term: 'pain de campagne' });
        events.setPace('conversational');
        expect(send).toHaveBeenCalledTimes(2);
        expect(send.mock.calls[0][0].item.content[0]).toEqual({
            type: 'input_text', text: 'User is pointing at: pain de campagne'
        });
        expect(send.mock.calls[1][0].session.audio.input.turn_detection.silence_duration_ms).toBe(950);
    });

    it('bounds captions and never displays provider error text', () => {
        const { emit, update, fail } = setup();
        emit({ type: 'response.output_audio_transcript.delta', delta: 'a'.repeat(5000) });
        expect(update.mock.calls.at(-1)[0].caption).toHaveLength(1200);
        emit({ type: 'error', error: { code: 'response_cancel_not_active' } });
        expect(fail).not.toHaveBeenCalled();
        emit({ type: 'error', error: { code: 'other', message: 'Sensitive' } });
        expect(fail).toHaveBeenCalledExactlyOnceWith('service');
    });
});
