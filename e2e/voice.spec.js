import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { button } from './helpers';
import { enlargeText } from './reading';
import { clientEvents, installVoicePeer, voiceMessage } from './voice-peer';

const callUrl = '/game/voice-call?scene=bakery';
const invite = 'private-test-invitation-never-for-real-use';
const stats = page => page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_progress')));
const microphone = page => page.evaluate(() => window.voiceLab.input?.getAudioTracks()[0]?.readyState);
const event = type => ({ type });
const speech = [event('input_audio_buffer.speech_started'), event('input_audio_buffer.speech_stopped')];
const done = (output = [], status = 'completed') => ({ type: 'response.done', response: { status, output } });
const tool = (call_id, name, args) => ({ type: 'function_call', name, call_id, arguments: JSON.stringify(args) });
const reward = (id, sceneId, rewardCoins = 10) => tool(id, 'complete_scene_objective', { sceneId, rewardCoins });

test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('https://api.openai.com/**', route => route.abort());
});

async function setup(page, options = {}, url = callUrl) {
    await page.addInitScript(installVoicePeer, options);
    await page.goto(url);
}

async function begin(page) {
    await button(page, 'Live voice').click();
    await page.getByLabel('Private invitation').fill(invite);
    await button(page, 'Connect microphone').click();
}

async function connect(page) {
    await begin(page);
    await expect(button(page, 'End live call')).toBeVisible({ timeout: 9500 });
    await expect.poll(() => clientEvents(page, 'response.create')).toEqual([event('response.create')]);
}

async function accessible(page) {
    const report = await new AxeBuilder({ page }).include('.voice-session').analyze();
    expect(report.violations.map(item => [item.id, item.nodes.map(node => node.target)])).toEqual([]);
}

test('WebRTC negotiates an audio track and handles pace, captions, barge-in, mute and end', async ({ page }) => {
    await setup(page);
    const draft = page.getByLabel('Reply in French');
    await draft.fill('Je voudrais');
    await connect(page);
    expect(await page.evaluate(() => window.voiceLab.received)).toBe('audio');
    expect(await page.evaluate(() => window.voiceLab.constraints.video)).toBe(false);
    const requests = await page.evaluate(() => window.voiceLab.requests);
    expect(requests.map(item => item.method)).toEqual(['GET', 'POST', 'POST']);
    expect(requests[2].body).toMatchObject({ sceneId: 'bakery', thinkTime: 'patient', readingLevel: 'A1' });
    expect(requests[2].body.sdp).not.toContain('m=video');
    await page.getByLabel('Think time', { exact: true }).selectOption('native');
    await expect.poll(() => clientEvents(page, 'session.update')).toMatchObject([
        { session: { audio: { input: { turn_detection: { silence_duration_ms: 550, interrupt_response: true } } } } }
    ]);
    await voiceMessage(page, event('response.created'), event('output_audio_buffer.started'),
        { type: 'response.output_audio_transcript.delta', delta: 'Bonjour !' });
    await expect(page.locator('.voice-caption')).toHaveText('Bonjour !');
    await button(page, 'Interrupt').click();
    await expect.poll(() => clientEvents(page, 'response.cancel')).toHaveLength(1);
    await expect.poll(() => clientEvents(page, 'output_audio_buffer.clear')).toHaveLength(1);
    await voiceMessage(page, done([], 'cancelled'), ...speech, event('response.created'),
        { type: 'response.output_audio_transcript.done', transcript: 'Une baguette ?' }, done());
    await expect(page.locator('.voice-caption')).toHaveText('Une baguette ?');
    await button(page, 'Mute microphone').click();
    expect(await page.evaluate(() => window.voiceLab.input.getAudioTracks()[0].enabled)).toBe(false);
    await button(page, 'Unmute microphone').click();
    expect(await page.evaluate(() => window.voiceLab.input.getAudioTracks()[0].enabled)).toBe(true);
    await button(page, 'End live call').click();
    await expect.poll(() => microphone(page)).toBe('ended');
    await expect(draft).toHaveValue('Je voudrais');
    const saved = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]));
    expect(saved).not.toContain(invite);
    expect(saved).not.toContain('Une baguette ?');
    await page.reload();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_library_v1')).thinkTimeOverride)).toBe('native');
});

test('point at a pastry silently, ask for help, save a gap and complete once', async ({ page }) => {
    await setup(page);
    await connect(page);
    const initial = await stats(page);
    await button(page, 'un croissant').hover();
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toEqual([{
        type: 'conversation.item.create',
        item: { type: 'message', role: 'system', content: [{ type: 'input_text', text: 'User is pointing at: un croissant' }] }
    }]);
    await button(page, 'un croissant').click();
    await expect.poll(() => clientEvents(page, 'response.create')).toHaveLength(1);
    expect(await clientEvents(page, 'conversation.item.create')).toHaveLength(1);
    await voiceMessage(page, done([reward('early', 'bakery')]));
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toHaveLength(2);
    expect((await stats(page)).coins).toBe(initial.coins);
    const question = tool('gap', 'flag_vocabulary_gap', {
        term: 'à emporter', translation: 'to go', context: 'Je vais prendre ça à emporter.'
    });
    const output = [question, reward('unrelated', 'pharmacy'), reward('tampered', 'bakery', 5000), reward('ok', 'bakery')];
    await voiceMessage(page, ...speech, done(output), done(output), ...speech, done([reward('again', 'bakery')]));
    await expect(page.getByText('Conversation goal complete', { exact: false })).toBeVisible();
    await expect(page.locator('.voice-panel')).toContainText('à emporter');
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toHaveLength(7);
    const results = (await clientEvents(page, 'conversation.item.create')).slice(1).map(entry => JSON.parse(entry.item.output));
    expect(results.map(result => result.ok)).toEqual([false, true, false, false, true, true]);
    await button(page, 'End live call').click();
    await page.reload();
    await expect(page.locator('.voice-panel')).toContainText('10 shop coins earned');
    const final = await stats(page);
    expect(final).toMatchObject({ coins: initial.coins + 10, xp: initial.xp });
    expect(Object.keys(final.voiceObjectives)).toEqual(['bakery']);
    const cards = await page.evaluate(() => JSON.parse(localStorage.getItem('frenchApp_vocab')));
    const saved = cards.filter(entry => entry.french === 'à emporter');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
        english: 'to go', voiceExample: true, studyContext: 'Je vais prendre ça à emporter.', reviewHistory: []
    });
    expect(saved[0].srs.dueDate).toBeLessThanOrEqual(Date.now());
});

test('chapter discussion sends only the chapter ID and preferences, and releases a call on navigation', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('frenchApp_library_v1', JSON.stringify({
        readingLevel: 'B1', preferredGenres: ['mystery'], onboardingComplete: true, updatedAt: 1
    })));
    await setup(page, {}, '/game/voice-call?chapter=tasse-bleue');
    await connect(page);
    const sent = await page.evaluate(() => window.voiceLab.requests[2].body);
    expect(sent).toEqual({ sceneId: 'chapter-tasse-bleue', readingLevel: 'B1', thinkTime: 'conversational', sdp: expect.any(String) });
    await button(page, 'la tasse').focus();
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toMatchObject([
        { item: { content: [{ text: 'User is pointing at: la tasse' }] } }
    ]);
    await voiceMessage(page, ...speech, done([reward('chapter', sent.sceneId)]));
    await expect(page.locator('.voice-panel')).toContainText('Conversation goal complete');
    expect((await stats(page)).libraryChapters).toEqual({});
    await page.getByRole('link', { name: 'Back to chapter' }).click();
    await expect(page).toHaveURL(/librairie\/tasse-bleue$/);
    await expect.poll(() => microphone(page)).toBe('ended');
});

test('the Brittany market shares only curated dish or ingredient context and ends when leaving Cuisine', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 3600 })));
    await setup(page, {}, '/culture-map');
    await button(page, 'Visit Rennes').click();
    await button(page, 'Cuisine').click();
    await connect(page);
    expect(await page.evaluate(() => window.voiceLab.requests[2].body.sceneId)).toBe('market-brittany');
    await button(page, 'Listen to Kouign-amann').focus();
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toMatchObject([
        { item: { content: [{ text: 'User is pointing at: Kouign-amann (le beurre, le sucre, feuilleté)' }] } }
    ]);
    await page.locator('[data-pronounce="beurre"]').last().click();
    await expect(page.locator('.sound-heading')).toContainText('beurre');
    await expect.poll(() => clientEvents(page, 'conversation.item.create')).toMatchObject([
        expect.anything(), { item: { content: [{ text: 'User is pointing at: le beurre (Kouign-amann)' }] } }
    ]);
    await page.keyboard.press('Escape');
    await button(page, 'Culture').click();
    await expect.poll(() => microphone(page)).toBe('ended');
    expect((await stats(page)).regionReviewed).toEqual({});
});

test('call controls stay reachable beside a word guide and at the last dish on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await setup(page, {}, '/culture-map');
    await button(page, 'Visit Paris').click();
    await button(page, 'Cuisine').click();
    await connect(page);
    const dock = page.getByRole('group', { name: 'Call controls' });
    const word = page.locator('[data-pronounce="sucre"]').last();
    await word.evaluate(node => node.scrollIntoView({ block: 'center' }));
    await word.click();
    const guide = page.locator('.sound-popover');
    await expect(guide).toBeVisible();
    await expect(dock).toBeInViewport({ ratio: 1 });
    const rect = await guide.boundingBox();
    expect(rect.y + rect.height).toBeLessThan((await dock.boundingBox()).y);
    await button(page, 'Mute microphone').click();
    await expect(button(page, 'Unmute microphone')).toBeInViewport({ ratio: 1 });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const last = button(page, 'Mark reviewed Baguette');
    await expect(last).toBeInViewport({ ratio: 1 });
    const end = await last.boundingBox();
    expect(end.y + end.height).toBeLessThan((await dock.boundingBox()).y);
    await expect(dock).toBeInViewport({ ratio: 1 });
    await button(page, 'End live call').click();
    await expect(button(page, 'Live voice')).toBeFocused();
    await expect(button(page, 'Live voice')).toBeInViewport();
    await expect.poll(() => microphone(page)).toBe('ended');
});

test('the counter works with live mode disabled and keeps the original neighborhood chat', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await setup(page, { disabled: true }, '/neighborhood');
    await button(page, 'Boulangerie').click();
    await page.getByRole('link', { name: 'Order at the bakery counter' }).click();
    await expect(page).toHaveURL(/scene=bakery/);
    await button(page, 'un pain de campagne').click();
    await expect(page.locator('.counter-selection')).toContainText('country loaf');
    await button(page, 'Add to SRS').click();
    await expect(button(page, 'Due for review')).toBeVisible();
    await button(page, 'Live voice').click();
    await expect(page.locator('.voice-panel')).toContainText('Live voice is off');
    expect(await page.evaluate(() => window.voiceLab.microphones)).toBe(0);
    await button(page, 'Back to practice').click();
    await expect(button(page, 'Live voice')).toBeFocused();
    await expect(page.getByLabel('Reply in French')).toBeVisible();
    await accessible(page);
});

test('invalid invitations never open the microphone or reach the provider', async ({ page }) => {
    await setup(page, { invalid: true });
    await begin(page);
    await expect(page.locator('.voice-panel')).toContainText('invitation didn’t work');
    expect(await page.evaluate(() => [window.voiceLab.microphones, window.voiceLab.requests.length])).toEqual([0, 2]);
    await expect(page.getByLabel('Private invitation')).toHaveValue('');
    await expect(page.getByLabel('Reply in French')).toBeVisible();
});

test('denied permission leaves the original conversation playable', async ({ page }) => {
    await setup(page, { denied: true });
    await begin(page);
    await expect(page.locator('.voice-panel')).toContainText('microphone was unavailable');
    expect(await page.evaluate(() => window.voiceLab.requests.length)).toBe(2);
    await button(page, 'Back to practice').click();
    await page.getByLabel('Reply in French').fill('Une baguette, s’il vous plaît.');
    await button(page, 'Send').click();
    await expect(page.locator('.town-line')).toContainText('Autre chose');
});

test('a late permission grant cannot open a call after switching scenarios', async ({ page }) => {
    await setup(page, { pending: true });
    await begin(page);
    await expect.poll(() => page.evaluate(() => window.voiceLab.microphones)).toBe(1);
    await page.getByLabel('Choose a conversation').selectOption('directions');
    await expect(button(page, 'Live voice')).toBeVisible();
    await page.evaluate(() => window.voiceLab.grant());
    await expect.poll(() => microphone(page)).toBe('ended');
    expect(await page.evaluate(() => window.voiceLab.requests.length)).toBe(2);
});

test('quota refusal stops the microphone and the learner can resume', async ({ page }) => {
    await setup(page, { quota: true });
    await begin(page);
    await expect(page.locator('.voice-panel')).toContainText('allowance is used up');
    await expect.poll(() => microphone(page)).toBe('ended');
    await expect(page.getByLabel('Reply in French')).toBeVisible();
});

test('voice permission, bakery, active call and captions reflow at enlarged phone text sizes', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 760 });
    await setup(page);
    const fits = async () => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        expect(await page.locator('.voice-practice').evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    };
    await button(page, 'Live voice').click();
    await page.getByLabel('Private invitation').waitFor();
    await accessible(page);
    await enlargeText(page, '.voice-practice');
    await fits();
    await page.getByLabel('Private invitation').fill(invite);
    await button(page, 'Connect microphone').click();
    await expect(button(page, 'End live call')).toBeVisible();
    await voiceMessage(page, event('response.created'), event('output_audio_buffer.started'),
        { type: 'response.output_audio_transcript.done', transcript: 'Bonjour, vous voulez une baguette ?' });
    await expect(page.locator('.voice-caption')).toContainText('Bonjour');
    await expect(page.locator('.voice-dock')).toBeInViewport({ ratio: 1 });
    await fits();
    await accessible(page);
    await button(page, 'End live call').click();
    await fits();
});

test('leaving a tab and service errors stop both the input track and data channel', async ({ page }) => {
    await setup(page);
    await connect(page);
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    await expect.poll(() => microphone(page)).toBe('ended');
    await expect(page.locator('.voice-panel')).toContainText('left the page');
    expect(await page.evaluate(() => window.voiceLab.client.readyState)).toBe('closed');
    await button(page, 'Back to practice').click();
    await page.reload();
    await connect(page);
    await voiceMessage(page, { type: 'error', error: { code: 'session_expired', message: 'Sensitive error' } });
    await expect.poll(() => microphone(page)).toBe('ended');
    await expect(page.locator('.voice-panel')).toContainText('temporarily unavailable');
    await expect(page.locator('body')).not.toContainText('Sensitive error');
});

test('a French text roleplay opens the matching voice call and never starts a microphone automatically', async ({ page }) => {
    await setup(page, {}, '/game/conversation');
    await page.getByText('Buying a Ticket', { exact: true }).click();
    await page.getByRole('link', { name: 'Voice roleplay' }).click();
    await expect(page.getByLabel('Choose a conversation')).toHaveValue('train_station');
    expect(await page.evaluate(() => [window.voiceLab.requests.length, window.voiceLab.microphones])).toEqual([0, 0]);
});

test('a menu scrolling under a stationary mouse never replaces the keyboard selection', async ({ page }) => {
    await page.clock.install();
    await setup(page, {}, '/culture-map');
    await button(page, 'Visit Paris').click();
    await button(page, 'Cuisine').click();
    await connect(page);
    const points = async () => (await clientEvents(page, 'conversation.item.create'))
        .map(event => event.item.content[0].text);
    const ham = button(page, 'Listen to le jambon');
    const steak = button(page, 'Listen to saignant');
    const cheese = button(page, 'Listen to le fromage').first();
    const expected = ['User is pointing at: le jambon (Croque-monsieur)'];
    await ham.focus();
    await expect.poll(points).toEqual(expected);
    // Browser layout changes can dispatch pointerover without pointermove.
    await steak.dispatchEvent('pointerover', { pointerType: 'mouse' });
    await page.clock.fastForward(400);
    await cheese.focus();
    expected.push('User is pointing at: le fromage (Croque-monsieur)');
    await expect.poll(points).toEqual(expected);

    // A real movement can be followed by a more recent keyboard choice
    // before the hover delay expires. That choice should take precedence.
    await steak.dispatchEvent('pointermove', { pointerType: 'mouse' });
    await ham.focus();
    await page.clock.fastForward(400);
    await button(page, 'Listen to la béchamel').focus();
    await expect.poll(points).toEqual([...expected, expected[0], 'User is pointing at: la béchamel (Croque-monsieur)']);
    await button(page, 'End live call').click();
});
