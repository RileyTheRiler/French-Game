# Optional live French conversation

The normal build needs no account or API. Guided dialogues, chapter prompts, playback and tap-to-review work with live voice off. Device dictation is optional. Some browsers send audio to a speech service for dictation.

During a live call, the microphone controls remain available while you scroll through the food menu. **Interrupt** stops the partner. **Mute** stops sending your voice. **End live call** returns to the guided activity. Leaving the page or switching tabs stops the microphone. The invitation is needed again for another call.

## Before enabling paid voice

Leave `REALTIME_ENABLED` off until an operator has authorized costs, selected appropriate privacy and consent terms for learners and verified the provider's current retention and billing policies. No paid resources are provisioned by this repository. A Vite-only or offline install cannot create live calls.

The Vercel Node function requires Node 22.12 or newer, support for 180-second functions and HTTPS. Use **server-only** environment variables in the intended environment. Never put secrets in Vite variables, commits, chat messages or URL parameters. Each deployment accepts just one exact origin. A preview is disabled unless configured separately.

| Variable | Value |
| --- | --- |
| `REALTIME_ENABLED` | Exactly `true` to opt in after testing. Default off. |
| `REALTIME_ALLOWED_ORIGIN` | Canonical HTTPS origin, with no trailing slash, e.g. `https://reader.example`. |
| `REALTIME_ACCESS_HASHES` | Comma-separated lowercase SHA-256 digests of independent, high-entropy private invites. |
| `OPENAI_API_KEY` | Server-only key from a project restricted to the required service. |
| `OPENAI_REALTIME_MODEL` | Optional. Defaults to `gpt-realtime`. Confirm the model supports WebRTC audio, server VAD, voice speed and tools. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | An operator-approved Redis REST origin and server credential supporting JSON command arrays and atomic `EVAL`. Use an isolated, non-evicting store. Without it, live calls remain off. |
| `REALTIME_DAILY_MINUTES` | Per invite, whole minutes, 2–60. Default 6. |
| `REALTIME_SITE_DAILY_MINUTES` | Combined across invitations, whole minutes, 2–300. Default 30. |

Generate a separate **random** 32-byte, base64url-encoded value in a password manager for each learner. Hash the exact value without a trailing newline using SHA-256. Keep only the lowercase hexadecimal digests in Vercel. Share an invite privately, revoke it by removing the digest and redeploying, and keep it out of analytics. Never substitute a human password, email, the local profile or demo sign-in. Redeploy after environment changes. Revoke the provider key in an emergency.

## What happens during a call

1. After an explicit request, `GET /api/realtime-session` reports only whether voice is configured. The app verifies the invitation via a same-origin JSON POST before requesting the microphone. No provider request is made for this check.
2. The browser sends the audio-only WebRTC offer with its scene ID, reading preference and pause length. Both POSTs require the invite in an authorization header. The server verifies all fields, builds the prompt from the authored content and reserves 120 seconds against both UTC-day budgets. A failed connection after reservation or an early hangup still uses one slot. Odd minutes cannot start a partial call. Quota keys contain a pseudonym and UTC date and expire after two days.
3. The server mints and redeems a 30-second OpenAI secret once. Only the SDP answer and the time limit return to the client. The browser sends live audio directly to OpenAI. There is no camera or screen access. Selected item labels and tool results travel via the WebRTC data channel.
4. The client closes the microphone and peer on exit. The server independently requests hangup after two minutes with one retry. A provider outage, dropped background work, a modified client or differences in token usage can affect actual costs. These limits **do not guarantee a monetary cap**. Use provider budgets, usage alerts and restrictive account limits. Check provider and function logs for unexpected calls or failed hangups. Disable voice before investigating an anomaly.

Keep requests, raw SDP, headers, invites, transcripts and model output out of logs. LingoLift does not persist live audio or full transcripts. Saved review entries contain a term, English gloss and short illustrative sentence. Review these as model suggestions. Shop rewards are local game state with no real-world value and never count as a placement test.

## Verification

Run `npm test -- tests/realtime-session.test.js` for the admission and provider contract tests. These use synthetic data and mocked HTTP. Check that the deployed GET returns JSON and `Cache-Control: private, no-store`, that missing or invalid invites do not grant access and that the public route falls back to guided play. With explicit spending approval, run a separate limited two-person trial on an authorized origin. Check interruptions, captions, model feedback, the provider call end and quota counters before expanding access.
