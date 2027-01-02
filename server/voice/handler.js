import { readingLevels, thinkTimes } from '../../src/data/libraryPreferences.js';
import { sessionSeconds } from '../../src/services/realtime/protocol.js';
import { configuration, identity, reserve } from './access.js';
import { scenes, sessionSettings } from './scenes.js';
import { exchange } from './openai.js';

function validOffer(sdp) {
    if (typeof sdp !== 'string' || sdp.length > 65536 || !/^v=0\r?\n/.test(sdp)) return false;
    const types = [...sdp.matchAll(/^m=(\S+) /gm)].map(match => match[1]);
    return types.length === 2 && types.includes('audio') && types.includes('application') &&
        /^a=fingerprint:/m.test(sdp);
}

export async function handleSession(req, { env, waitUntil, request = fetch }) {
    const { method, headers } = req;
    if (method !== 'POST' && method !== 'GET') return [405, { error: 'method' }];
    const config = configuration(env);
    const enabled = !!config && headers.host === config.origin.host;
    if (method === 'GET') return [200, { enabled }];
    if (!enabled) return [503, { error: 'disabled' }];
    if (headers.origin !== config.origin.origin ||
        (headers['sec-fetch-site'] && headers['sec-fetch-site'] !== 'same-origin')) {
        return [403, { error: 'origin' }];
    }
    const user = identity(headers.authorization, config.hashes);
    if (!user) return [401, { error: 'invite' }];
    if (!/^application\/json(?:\s*;|$)/i.test(headers['content-type'] ?? '')) {
        return [415, { error: 'type' }];
    }
    if (Number(headers['content-length']) > 80000) return [413, { error: 'size' }];

    let body;
    try {
        body = req.body;
        if (typeof body === 'string') body = JSON.parse(body);
    } catch {
        return [400, { error: 'format' }];
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return [400, { error: 'format' }];
    // Check invitations before asking the learner to grant microphone access.
    if (body.check === true && Object.keys(body).length === 1) return [200, { allowed: true }];
    const scene = scenes.find(entry => entry.id === body.sceneId);
    const profile = readingLevels.find(item => item.id === body.readingLevel);
    if (Object.keys(body).length !== 4 || !scene || !profile || !validOffer(body.sdp) ||
        !thinkTimes.some(pace => pace.id === body.thinkTime)) return [400, { error: 'input' }];

    try {
        if (!await reserve(config, user, request)) return [429, { error: 'limit' }];
        const session = sessionSettings(scene, profile, body.thinkTime, config.model);
        const sdp = await exchange(config.key, user, session, body.sdp, request, waitUntil);
        return [200, { sdp, seconds: sessionSeconds }];
    } catch {
        // Provider errors can contain credential, microphone and network details.
        return [503, { error: 'unavailable' }];
    }
}
