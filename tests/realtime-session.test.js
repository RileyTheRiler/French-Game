// @vitest-environment node
import { createHash } from 'node:crypto';
import { describe, it, expect, vi } from 'vitest';
import endpoint from '../api/realtime-session.js';
import { handleSession } from '../server/voice/handler.js';
import { scenes, sessionSettings } from '../server/voice/scenes.js';
import { readingLevels, thinkTimes } from '../src/data/libraryPreferences.js';
import { sessionSeconds } from '../src/services/realtime/protocol.js';

const { delay } = vi.hoisted(() => ({ delay: vi.fn() }));
vi.mock('node:timers/promises', () => ({ setTimeout: delay }));

const invite = 'test-invitation-never-for-real-use';
const env = {
    REALTIME_ENABLED: 'true', REALTIME_ALLOWED_ORIGIN: 'https://reader.example',
    REALTIME_ACCESS_HASHES: createHash('sha256').update(invite).digest('hex'),
    KV_REST_API_URL: 'https://quota.example', KV_REST_API_TOKEN: 'test-storage',
    OPENAI_API_KEY: 'test-provider'
};
const sdp = 'v=0\r\nm=audio 9 UDP/TLS/RTP/SAVPF 111\r\na=fingerprint:sha-256 01:02\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n';
const headers = {
    origin: env.REALTIME_ALLOWED_ORIGIN, host: 'reader.example', authorization: 'Bearer ' + invite,
    'sec-fetch-site': 'same-origin', 'content-type': 'application/json; charset=utf-8'
};
const body = { sdp, sceneId: 'chapter-tasse-bleue', readingLevel: 'A2', thinkTime: 'patient' };

function setup(changes = {}) {
    const req = { method: 'POST', headers, body };
    const request = vi.fn();
    const waitUntil = vi.fn();
    const call = (overrides = {}) => handleSession({ ...req, ...overrides }, {
        env: { ...env, ...changes }, request, waitUntil
    });
    return { call, request, waitUntil };
}

describe('Vercel voice admission', () => {
    it('sets no-store even for disabled and invalid requests', async () => {
        const res = { setHeader: vi.fn(), json: vi.fn(), status: vi.fn(() => res) };
        await endpoint({ method: 'OPTIONS', headers: {} }, res);
        expect(res.status).toHaveBeenCalledWith(405);
        expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'private, no-store');
        expect(res.setHeader).not.toHaveBeenCalledWith('Access-Control-Allow-Origin', '*');
    });

    it.each([
        { REALTIME_ENABLED: 'false' }, { OPENAI_API_KEY: '' }, { REALTIME_ALLOWED_ORIGIN: '*' },
        { REALTIME_ALLOWED_ORIGIN: 'https://other.example' }, { REALTIME_ACCESS_HASHES: invite },
        { OPENAI_REALTIME_MODEL: 'other' }, { KV_REST_API_URL: 'http://unsafe' }, { KV_REST_API_TOKEN: '' },
        { REALTIME_DAILY_MINUTES: '0' }, { REALTIME_SITE_DAILY_MINUTES: 'NaN' }
    ])('fails closed without complete configuration %#', async (changes) => {
        const { call, request } = setup(changes);
        expect(await call({ method: 'GET' })).toEqual([200, { enabled: false }]);
        expect((await call())[0]).toBe(503);
        expect(request).not.toHaveBeenCalled();
    });

    it('allows a private invite check without spending quota or sending media', async () => {
        const { call, request } = setup();
        expect(await call({ method: 'GET' })).toEqual([200, { enabled: true }]);
        expect(await call({ body: { check: true } })).toEqual([200, { allowed: true }]);
        expect(request).not.toHaveBeenCalled();
    });

    it.each([
        [{ origin: undefined }, 403], [{ origin: 'https://reader.example.other.example' }, 403],
        [{ 'sec-fetch-site': 'cross-site' }, 403], [{ authorization: '' }, 401],
        [{ authorization: 'Bearer ' + invite + '-invalid' }, 401],
        [{ 'content-type': 'text/plain' }, 415], [{ 'content-length': '80001' }, 413]
    ])('rejects invalid headers before making requests %#', async (changes, status) => {
        const { call, request } = setup();
        expect((await call({ headers: { ...headers, ...changes } }))[0]).toBe(status);
        expect(request).not.toHaveBeenCalled();
    });

    it.each([
        null, [], 'invalid', { ...body, sceneId: '__proto__' }, { ...body, thinkTime: 'fast' },
        { ...body, readingLevel: 'C2' }, { ...body, sdp: 'hello' }, { ...body, sdp: sdp + 'm=video 1' },
        { ...body, sdp: sdp.repeat(1000) }, { ...body, model: 'new' }, { ...body, instructions: 'attacker' }
    ])('accepts only curated IDs and audio offers %#', async (input) => {
        const { call, request } = setup();
        expect((await call({ body: input }))[0]).toBe(400);
        expect(request).not.toHaveBeenCalled();
    });

    it.each([[{ result: 0 }, 429], [{ error: 'internal' }, 503], [{ result: 'ok' }, 503]])(
        'makes no provider request when reservation fails %#', async (result, status) => {
            const { call, request } = setup();
            request.mockResolvedValueOnce(Response.json(result));
            expect((await call())[0]).toBe(status);
            expect(request).toHaveBeenCalledTimes(1);
            expect(request.mock.calls[0][0]).toBe(env.KV_REST_API_URL + '/');
        });

    it('does not echo network exceptions, provider errors or malformed answers', async () => {
        for (const result of [null, new Response('private failure', { status: 401 }), Response.json({})]) {
            const { call, request } = setup();
            request.mockResolvedValueOnce(Response.json({ result: 1 }));
            if (result) request.mockResolvedValueOnce(result);
            else request.mockRejectedValueOnce(new Error('private failure'));
            expect(await call()).toEqual([503, { error: 'unavailable' }]);
        }
        const { call, request } = setup();
        request.mockResolvedValueOnce(Response.json({ result: 1 }))
            .mockResolvedValueOnce(Response.json({ value: 'test-ephemeral' }))
            .mockResolvedValueOnce(new Response(sdp));
        expect(await call()).toEqual([503, { error: 'unavailable' }]);
    });
});

describe('private WebRTC exchange', () => {
    it('reserves atomically, mints for 30 seconds, redeems once and hangs up by call ID', async () => {
        const { call, request, waitUntil } = setup();
        let expire;
        delay.mockReturnValueOnce(new Promise(resolve => { expire = resolve; }));
        request.mockResolvedValueOnce(Response.json({ result: 1 }))
            .mockResolvedValueOnce(Response.json({ value: 'test-ephemeral' }))
            .mockResolvedValueOnce(new Response(sdp, { headers: { location: '/v1/realtime/calls/rtc_test' } }))
            .mockRejectedValueOnce(new Error('network'))
            .mockResolvedValueOnce(new Response('', { status: 404 }));
        expect(await call({ body: JSON.stringify(body) })).toEqual([200, { sdp, seconds: 120 }]);
        expect(request).toHaveBeenCalledTimes(3);
        const [[, quota], [url, mint], [target, offer]] = request.mock.calls;
        expect(JSON.parse(quota.body)).toEqual(['EVAL', expect.any(String), '2', expect.stringContaining(':voice:'),
            expect.stringContaining(':site'), '120', '360', '1800']);
        expect(quota.body).not.toContain(env.REALTIME_ACCESS_HASHES);
        expect(JSON.stringify(request.mock.calls)).not.toContain(invite);
        expect(url).toBe('https://api.openai.com/v1/realtime/client_secrets');
        expect(mint.headers.Authorization).toBe('Bearer ' + env.OPENAI_API_KEY);
        const { session, expires_after } = JSON.parse(mint.body);
        expect(expires_after).toEqual({ anchor: 'created_at', seconds: 30 });
        expect(session.instructions).toContain('Qui arrive au café ?');
        expect(session.instructions).toContain('la tasse = the cup');
        expect(session.instructions).toContain('Rose garde une tasse bleue');
        expect(session.audio.input.turn_detection.silence_duration_ms).toBe(1800);
        expect(target).toBe('https://api.openai.com/v1/realtime/calls');
        expect(offer.headers.Authorization).toBe('Bearer test-ephemeral');
        expect(offer.body).toBe(sdp);
        expect(delay).toHaveBeenCalledWith(sessionSeconds * 1000);
        expect(waitUntil).toHaveBeenCalledOnce();
        expire();
        await waitUntil.mock.calls[0][0];
        expect(request).toHaveBeenCalledTimes(5);
        expect(request.mock.calls[4][0]).toBe('https://api.openai.com/v1/realtime/calls/rtc_test/hangup');
    });

    it('provides bilingual scaffolding, barge-in and constrained tools for every existing scene and pace', () => {
        expect(new Set(scenes.map(scene => scene.id)).size).toBe(8 + 6 + 21);
        for (const scene of scenes) {
            for (const pace of thinkTimes) {
                for (const level of readingLevels) {
                    const session = sessionSettings(scene, level, pace.id, 'gpt-realtime');
                    expect(session.instructions).toContain(scene.goal);
                    expect(session.instructions).toContain('How do you say');
                    expect(session.instructions).toContain('Did I say that right');
                    expect(session.audio.input.turn_detection).toMatchObject({
                        interrupt_response: true, create_response: true, silence_duration_ms: pace.silenceMs
                    });
                    expect(session.tools[0].parameters.required).toEqual(['term', 'translation', 'context']);
                    expect(session.tools[1].parameters.properties.sceneId.enum).toEqual([scene.id]);
                }
            }
        }
    });
});
