import { sessionSeconds } from './protocol';
import { voiceEvents } from './events';

const endpoint = '/api/realtime-session';
const options = { cache: 'no-store', credentials: 'omit', redirect: 'error', mode: 'same-origin' };

class VoiceProblem extends Error {}

export async function voiceAvailable(signal) {
    const response = await fetch(endpoint, { ...options, signal });
    return response.ok && response.headers.get('content-type')?.includes('application/json') &&
        (await response.json()).enabled === true;
}

async function submit(code, body, signal) {
    const response = await fetch(endpoint, {
        ...options, method: 'POST', signal, body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + code }
    });
    if (response.status === 401) throw new VoiceProblem('invite');
    if (response.status === 429) throw new VoiceProblem('limit');
    if (!response.ok) throw new VoiceProblem('service');
    return response.json();
}

function stop(stream) {
    for (const track of stream?.getTracks() ?? []) {
        track.onended = null;
        track.stop();
    }
}

export function createVoiceSession({ sceneId, readingLevel, thinkTime, update, invoke, onClose }) {
    const controller = new AbortController();
    const { signal } = controller;
    let peer, channel, input, speaker, timer, dropped, joining;
    let pace = thinkTime;
    let started = false;
    let joined = false;

    function close(problem = '') {
        if (signal.aborted) return;
        controller.abort();
        clearTimeout(timer);
        clearTimeout(dropped);
        clearTimeout(joining);
        stop(input);
        channel?.close();
        peer?.close();
        if (speaker) {
            speaker.pause();
            speaker.srcObject = null;
        }
        onClose(problem);
    }

    function send(event) {
        if (signal.aborted) return;
        try {
            if (channel.readyState !== 'open') return close('connection');
            channel.send(JSON.stringify(event));
        } catch { close('connection'); }
    }

    const events = voiceEvents({ send, update, invoke, fail: close });
    async function play() {
        try {
            await speaker.play();
            if (!signal.aborted) update({ blocked: false });
        } catch {
            if (!signal.aborted) update({ blocked: true });
        }
    }

    function link() {
        peer = new RTCPeerConnection();
        speaker = new Audio();
        speaker.autoplay = true;
        peer.ontrack = event => {
            if (signal.aborted || event.track.kind !== 'audio') return;
            speaker.srcObject = event.streams[0] ?? new MediaStream([event.track]);
            play();
        };
        peer.onconnectionstatechange = () => {
            clearTimeout(dropped);
            if (peer.connectionState === 'disconnected') {
                dropped = setTimeout(() => close('connection'), 4000);
            }
            if (['failed', 'closed'].includes(peer.connectionState)) close('connection');
        };
        channel = peer.createDataChannel('oai-events');
        channel.onclose = channel.onerror = () => close('connection');
        channel.onmessage = event => {
            if (!signal.aborted) events.receive(event.data);
        };
        channel.onopen = () => {
            if (signal.aborted || joined) return;
            joined = true;
            clearTimeout(joining);
            update({ phase: 'active' });
            if (pace !== thinkTime) events.setPace(pace);
            send({ type: 'response.create' });
        };
        for (const track of input.getAudioTracks()) {
            track.onended = () => close('microphone');
            peer.addTrack(track, input);
        }
    }

    async function start(code) {
        if (signal.aborted || started) return;
        started = true;
        let problem = 'connection';
        try {
            timer = setTimeout(() => close('connection'), 12000);
            const checked = await submit(code, { check: true }, signal);
            if (signal.aborted) return;
            if (checked.allowed !== true) return close('invite');
            clearTimeout(timer);
            timer = setTimeout(() => close('microphone'), 45000);
            problem = 'microphone';
            update({ phase: 'microphone' });
            input = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true }, video: false
            });
            // The learner can leave the scene while the permission prompt is open.
            if (signal.aborted) return stop(input);
            if (!input.getAudioTracks().length) return close('microphone');
            problem = 'connection';
            update({ phase: 'connecting' });
            clearTimeout(timer);
            timer = setTimeout(() => close('connection'), 26000);
            link();
            const offer = await peer.createOffer();
            if (signal.aborted) return;
            await peer.setLocalDescription(offer);
            if (signal.aborted) return;
            const answer = await submit(code, { sceneId, readingLevel, thinkTime, sdp: offer.sdp }, signal);
            if (signal.aborted) return;
            if (answer.seconds !== sessionSeconds || typeof answer.sdp !== 'string') return close('service');
            clearTimeout(timer);
            const endsAt = Date.now() + sessionSeconds * 1000;
            update({ endsAt });
            timer = setTimeout(() => close('finished'), sessionSeconds * 1000);
            joining = setTimeout(() => { if (!joined) close('connection'); }, 15000);
            await peer.setRemoteDescription({ type: 'answer', sdp: answer.sdp });
        } catch (error) {
            close(error instanceof VoiceProblem ? error.message : problem);
        }
    }

    return {
        start, close, play,
        mute(muted) {
            for (const track of input?.getAudioTracks() ?? []) track.enabled = !muted;
            update({ muted });
        },
        interrupt: events.interrupt,
        point(item) {
            if (joined && !signal.aborted) events.point(item);
        },
        setPace(value) {
            if (value === pace) return;
            pace = value;
            if (joined && !signal.aborted) events.setPace(pace);
        }
    };
}
