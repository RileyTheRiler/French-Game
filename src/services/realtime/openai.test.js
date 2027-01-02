import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createVoiceSession, voiceAvailable } from './openai';

function fakePeer() {
    const track = { stop: vi.fn(), enabled: true };
    const channel = { readyState: 'open', send: vi.fn(), close: vi.fn() };
    const peer = {
        createDataChannel: () => channel, addTrack: vi.fn(), close: vi.fn(),
        createOffer: () => Promise.resolve({ type: 'offer', sdp: 'test-offer' }),
        setLocalDescription: vi.fn(), setRemoteDescription: vi.fn()
    };
    vi.stubGlobal('RTCPeerConnection', class { constructor() { return peer; } });
    vi.stubGlobal('Audio', class {
        pause() {}
        play() { return Promise.reject(new Error('Autoplay blocked')); }
    });
    const input = { getTracks: () => [track], getAudioTracks: () => [track] };
    const getUserMedia = vi.fn().mockResolvedValue(input);
    vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } });
    const fetch = vi.fn()
        .mockResolvedValueOnce(Response.json({ allowed: true }))
        .mockResolvedValueOnce(Response.json({ seconds: 120, sdp: 'test-answer' }));
    vi.stubGlobal('fetch', fetch);
    const update = vi.fn(), onClose = vi.fn();
    const session = createVoiceSession({
        update, onClose, sceneId: 'bakery', readingLevel: 'A2', thinkTime: 'patient', invoke: vi.fn()
    });
    return { session, onClose, track, channel, peer, fetch, update, getUserMedia };
}

describe('private call lifecycle', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it('never interprets an app shell or disabled site as permission to connect', async () => {
        const fetch = vi.fn()
            .mockResolvedValueOnce(new Response('<html/>'))
            .mockResolvedValueOnce(Response.json({ enabled: false }))
            .mockResolvedValueOnce(Response.json({ enabled: true }));
        vi.stubGlobal('fetch', fetch);
        expect(await voiceAvailable()).toBeFalsy();
        expect(await voiceAvailable()).toBe(false);
        expect(await voiceAvailable()).toBe(true);
        expect(fetch).toHaveBeenLastCalledWith('/api/realtime-session',
            expect.objectContaining({ mode: 'same-origin', cache: 'no-store', redirect: 'error' }));
    });

    it('sends an invitation only to the same origin and disconnects once after two minutes', async () => {
        const { session, fetch, channel, track, peer, onClose } = fakePeer();
        await session.start('test-invite');
        await session.start('test-invite');
        expect(fetch).toHaveBeenCalledTimes(2);
        for (const [url, options] of fetch.mock.calls) {
            expect(url).toBe('/api/realtime-session');
            expect(options.headers.Authorization).toBe('Bearer test-invite');
            expect(options.body).not.toContain('test-invite');
            expect(options.redirect).toBe('error');
        }
        session.setPace('native');
        channel.onopen();
        expect(JSON.parse(channel.send.mock.calls[0][0]).session.audio.input.turn_detection.silence_duration_ms).toBe(550);
        await vi.advanceTimersByTimeAsync(119999);
        expect(onClose).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        session.close();
        channel.onerror();
        expect(track.stop).toHaveBeenCalledOnce();
        expect(onClose).toHaveBeenCalledExactlyOnceWith('finished');
        expect(peer.close).toHaveBeenCalledOnce();
        expect(channel.close).toHaveBeenCalledOnce();
    });

    it('ends a call that never opens the data channel even when the peer connects', async () => {
        const { session, peer, track, onClose } = fakePeer();
        await session.start('test');
        peer.connectionState = 'connected';
        peer.onconnectionstatechange();
        await vi.advanceTimersByTimeAsync(15000);
        expect(track.stop).toHaveBeenCalledOnce();
        expect(onClose).toHaveBeenCalledExactlyOnceWith('connection');
    });

    it('offers audio recovery and tolerates a brief network change, then stops on a lasting drop', async () => {
        const { session, channel, peer, update, onClose } = fakePeer();
        await session.start('test');
        channel.onopen();
        peer.ontrack({ track: { kind: 'audio' }, streams: [{}] });
        await vi.advanceTimersByTimeAsync(0);
        expect(update).toHaveBeenCalledWith({ blocked: true });
        peer.connectionState = 'disconnected';
        peer.onconnectionstatechange();
        await vi.advanceTimersByTimeAsync(2000);
        peer.connectionState = 'connected';
        peer.onconnectionstatechange();
        await vi.advanceTimersByTimeAsync(5000);
        expect(onClose).not.toHaveBeenCalled();
        peer.connectionState = 'disconnected';
        peer.onconnectionstatechange();
        await vi.advanceTimersByTimeAsync(4000);
        expect(onClose).toHaveBeenCalledExactlyOnceWith('connection');
    });

    it('releases a microphone granted after the permission timer has expired', async () => {
        const { session, track, getUserMedia, onClose, fetch } = fakePeer();
        let grant;
        getUserMedia.mockImplementation(() => new Promise(resolve => { grant = resolve; }));
        const starting = session.start('test');
        await vi.advanceTimersByTimeAsync(45001);
        expect(onClose).toHaveBeenCalledExactlyOnceWith('microphone');
        grant({ getTracks: () => [track] });
        await starting;
        expect(track.stop).toHaveBeenCalledOnce();
        expect(fetch).toHaveBeenCalledOnce();
    });
});
