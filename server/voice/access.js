import { createHash, timingSafeEqual } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { sessionSeconds } from '../../src/services/realtime/protocol.js';

function httpsOrigin(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && url.origin === value ? url : null;
    } catch {
        return null;
    }
}

export function configuration(env) {
    if (env.REALTIME_ENABLED !== 'true') return null;
    const origin = httpsOrigin(env.REALTIME_ALLOWED_ORIGIN);
    const kv = httpsOrigin(env.KV_REST_API_URL?.replace(/\/$/, ''));
    const hashes = env.REALTIME_ACCESS_HASHES?.split(',').map(digest => digest.trim());
    const model = env.OPENAI_REALTIME_MODEL || 'gpt-realtime';
    const daily = Number(env.REALTIME_DAILY_MINUTES ?? 6);
    const site = Number(env.REALTIME_SITE_DAILY_MINUTES ?? 30);
    if (!origin || !kv || !env.OPENAI_API_KEY?.trim() || !env.KV_REST_API_TOKEN?.trim() ||
        !hashes?.length || !hashes.every(digest => /^[a-f0-9]{64}$/.test(digest)) ||
        !/^gpt-realtime[a-z0-9.-]{0,40}$/.test(model) ||
        !Number.isInteger(daily) || !Number.isInteger(site) ||
        daily < sessionSeconds / 60 || daily > 60 || site < sessionSeconds / 60 || site > 300) return null;
    return {
        origin, kv, hashes, model, daily, site,
        key: env.OPENAI_API_KEY, token: env.KV_REST_API_TOKEN
    };
}

export function identity(authorization, hashes) {
    const match = /^Bearer ([\w-]{32,128})$/.exec(authorization ?? '');
    if (!match) return null;
    const digest = createHash('sha256').update(match[1]).digest();
    let allowed = false;
    for (const hash of hashes) {
        if (timingSafeEqual(digest, Buffer.from(hash, 'hex'))) allowed = true;
    }
    // A separate pseudonym is used for quota keys. Never forward the invite.
    return allowed ? createHash('sha256').update(digest).digest('hex') : null;
}

// A single, atomic reservation across all Vercel instances. Each connection
// reserves a whole call, even if the caller hangs up early or setup fails.
const reserveScript = `
local amount = tonumber(ARGV[1])
for i, key in ipairs(KEYS) do
    local used = tonumber(redis.call("GET", key) or "0")
    if used + amount > tonumber(ARGV[i + 1]) then return 0 end
end
for _, key in ipairs(KEYS) do
    redis.call("INCRBY", key, amount)
    redis.call("EXPIRE", key, 172800)
end
return 1`;

export async function reserve(config, user, request) {
    const date = new Date().toISOString().slice(0, 10);
    const prefix = 'lingolift:voice:{' + date + '}:';
    const response = await request(config.kv.href, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(3500),
        headers: { Authorization: 'Bearer ' + config.token, 'Content-Type': 'application/json' },
        body: JSON.stringify(['EVAL', reserveScript, '2', prefix + user, prefix + 'site',
            String(sessionSeconds), String(config.daily * 60), String(config.site * 60)])
    });
    if (!response.ok) throw new Error('Quota storage unavailable');
    const { result, error } = await response.json();
    if (error || (result !== 0 && result !== 1)) throw new Error('Quota check failed');
    return result === 1;
}
