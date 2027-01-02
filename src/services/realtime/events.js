import { pointerText, turnDetection } from './protocol';

const createItem = item => ({ type: 'conversation.item.create', item });

// Keep provider-specific event names out of React. Only completed responses
// can have effects. Argument deltas also arrive for interrupted answers.
export function voiceEvents({ send, update, invoke, fail }) {
    const calls = new Set();
    let turn = false;
    let active = false;
    let playing = false;
    let learnerTalking = false;
    let caption = '';
    let lastPointer = '';

    function tools(output) {
        if (!Array.isArray(output)) return;
        let answered = false;
        for (const item of output) {
            if (item?.type !== 'function_call' || typeof item.call_id !== 'string' ||
                !/^[\w-]{1,160}$/.test(item.call_id) || calls.has(item.call_id)) continue;
            calls.add(item.call_id);
            let result = { ok: false };
            if (turn && typeof item.arguments === 'string' && item.arguments.length <= 2048) {
                try {
                    result = invoke(item.name, JSON.parse(item.arguments));
                } catch {
                    // Ignore incomplete or invalid arguments. No model-supplied errors reach the UI.
                }
            }
            if (result.term) update({ review: result.term });
            send(createItem({
                type: 'function_call_output', call_id: item.call_id, output: JSON.stringify(result)
            }));
            answered = true;
        }
        if (answered && !learnerTalking) {
            send({ type: 'response.create', response: { tool_choice: 'none' } });
        }
    }

    function receive(raw) {
        if (typeof raw !== 'string' || raw.length > 250000) return;
        let event;
        try { event = JSON.parse(raw); } catch { return; }
        switch (event?.type) {
            case 'input_audio_buffer.speech_started':
                // WebRTC + server VAD clears interrupted playout automatically.
                learnerTalking = true;
                turn = true;
                playing = false;
                update({ speaking: false, hearing: true });
                break;
            case 'input_audio_buffer.speech_stopped':
                learnerTalking = false;
                update({ hearing: false });
                break;
            case 'response.created':
                active = true;
                caption = '';
                break;
            case 'output_audio_buffer.started':
                playing = true;
                update({ speaking: true });
                break;
            case 'output_audio_buffer.stopped':
            case 'output_audio_buffer.cleared':
                playing = false;
                update({ speaking: false });
                break;
            case 'response.output_audio_transcript.delta':
                if (typeof event.delta === 'string' && !learnerTalking) {
                    caption = (caption + event.delta).slice(0, 1200);
                    update({ caption, final: false });
                }
                break;
            case 'response.output_audio_transcript.done':
                if (typeof event.transcript === 'string' && !learnerTalking) {
                    update({ caption: event.transcript.slice(0, 1200), final: true });
                }
                break;
            case 'response.done':
                active = false;
                if (event.response?.status === 'failed') return fail('service');
                if (event.response?.status === 'completed' && !learnerTalking) {
                    tools(event.response.output);
                    turn = false;
                }
                break;
            case 'error':
                if (['response_cancel_not_active', 'conversation_already_has_active_response'].includes(event.error?.code)) break;
                fail('service');
                break;
        }
    }

    return {
        receive,
        interrupt() {
            if (active) send({ type: 'response.cancel' });
            if (playing) send({ type: 'output_audio_buffer.clear' });
            playing = false;
            update({ speaking: false });
        },
        point(item) {
            const text = pointerText(item);
            if (text === lastPointer) return;
            lastPointer = text;
            send(createItem({ type: 'message', role: 'system', content: [{ type: 'input_text', text }] }));
        },
        setPace(pace) {
            send({ type: 'session.update', session: {
                type: 'realtime', audio: { input: { turn_detection: turnDetection(pace) } }
            } });
        }
    };
}
