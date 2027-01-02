import { setTimeout as delay } from 'node:timers/promises';
import { sessionSeconds } from '../../src/services/realtime/protocol.js';

const endpoint = 'https://api.openai.com/v1/realtime/';

function post(url, token, body, request, headers = {}) {
    return request(endpoint + url, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
        headers: { Authorization: 'Bearer ' + token, ...headers }, body
    });
}

// A secret can create more than one session before it expires. Redeem it
// here once, sending only the SDP answer to the browser. Media then travels
// directly between the browser and the provider, never through this server.
export async function exchange(key, user, session, offer, request, waitUntil) {
    const secret = await post('client_secrets', key, JSON.stringify({
        expires_after: { anchor: 'created_at', seconds: 30 }, session
    }), request, { 'Content-Type': 'application/json', 'OpenAI-Safety-Identifier': user });
    if (!secret.ok) throw new Error('Voice session unavailable');
    const { value } = await secret.json();
    if (typeof value !== 'string' || !value) throw new Error('No session');
    const call = await post('calls', value, offer, request, {
        'Content-Type': 'application/sdp', Accept: 'application/sdp'
    });
    if (!call.ok) throw new Error('Connection refused');
    const path = call.headers.get('location') ?? '';
    const id = /\/calls\/([A-Za-z0-9_-]{1,160})\/?$/.exec(path)?.[1];
    if (!id) throw new Error('Missing call identifier');

    // Secret expiry does not end an active call. Give the server its own
    // hangup timer as well as terminating the peer locally in the browser.
    waitUntil(delay(sessionSeconds * 1000).then(async () => {
        for (let attempt = 0; attempt < 2; attempt++) {
            const response = await post('calls/' + id + '/hangup', key, undefined, request).catch(() => null);
            if (response?.ok || response?.status === 404) return;
        }
        console.warn('Real-time voice hangup was not acknowledged.');
    }));
    const answer = await call.text();
    if (!answer.startsWith('v=0') || !/^m=audio /m.test(answer)) throw new Error('Invalid answer');
    return answer;
}
