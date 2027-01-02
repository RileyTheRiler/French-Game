// Use native offers, answers and silent audio tracks. Model data-channel
// delivery in memory so these checks also work in managed browsers without
// network candidates. Never request hardware or contact the provider.
export function installVoicePeer(options = {}) {
    const nativeFetch = window.fetch;
    const NativePeer = window.RTCPeerConnection;
    const lab = window.voiceLab = { requests: [], events: [], microphones: 0 };
    window.RTCPeerConnection = class extends NativePeer {
        createDataChannel(name) {
            super.createDataChannel(name);
            const { port1, port2 } = new MessageChannel();
            lab.channel = { send: value => port1.postMessage(value) };
            port1.onmessage = event => lab.events.push(JSON.parse(event.data));
            const client = lab.client = {
                readyState: 'connecting',
                send: value => port2.postMessage(value),
                close() {
                    client.readyState = 'closed';
                    port1.close();
                    port2.close();
                    lab.peer?.close();
                }
            };
            port2.onmessage = event => client.onmessage?.(event);
            return client;
        }

        async setRemoteDescription(description) {
            await super.setRemoteDescription(description);
            if (lab.client.readyState === 'closed') return;
            lab.client.readyState = 'open';
            lab.client.onopen();
        }
    };
    const silence = () => {
        lab.audio ??= new AudioContext();
        return lab.audio.createMediaStreamDestination().stream;
    };
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', {
        configurable: true, value: async constraints => {
            lab.microphones++;
            lab.constraints = constraints;
            if (options.denied) throw new DOMException('Denied', 'NotAllowedError');
            if (options.pending) await new Promise(resolve => { lab.grant = resolve; });
            lab.input = silence();
            return lab.input;
        }
    });
    function answer(data, status = 200) {
        return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
    }
    window.fetch = async (url, init) => {
        if (url !== '/api/realtime-session') return nativeFetch.call(window, url, init);
        const body = init.body && JSON.parse(init.body);
        lab.requests.push({ method: init.method ?? 'GET', body });
        if (!body) return answer({ enabled: !options.disabled });
        if (body.check) return options.invalid ? answer({}, 401) : answer({ allowed: true });
        if (options.quota) return answer({}, 429);
        const peer = lab.peer = new NativePeer({ iceServers: [] });
        peer.ontrack = event => { lab.received = event.track.kind; };
        await peer.setRemoteDescription({ type: 'offer', sdp: body.sdp });
        const stream = silence();
        peer.addTrack(stream.getAudioTracks()[0], stream);
        await peer.setLocalDescription(await peer.createAnswer());
        return answer({ seconds: 120, sdp: peer.localDescription.sdp });
    };
}

export async function voiceMessage(page, ...events) {
    await page.evaluate(messages => {
        for (const event of messages) window.voiceLab.channel.send(JSON.stringify(event));
    }, events);
}

export async function clientEvents(page, type) {
    return page.evaluate(kind => window.voiceLab.events.filter(event => event.type === kind), type);
}
