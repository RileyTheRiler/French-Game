import { env } from 'node:process';
import { waitUntil } from '@vercel/functions';
import { handleSession } from '../server/voice/handler.js';

export default async function realtimeSession(req, res) {
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('Allow', 'GET, POST');
    const [status, payload] = await handleSession(req, { env, waitUntil });
    res.status(status).json(payload);
}
