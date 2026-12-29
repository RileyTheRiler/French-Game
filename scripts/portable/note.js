'use strict';
const el = (id) => document.getElementById(id);
const page = el('view');
const game = 'https://french-game-beryl.vercel.app';
const dark = '#174e48',
    cream = '#fff9eb',
    hot = '#de6544',
    honey = '#ffbe48';
const icons = {
    lamps: `<rect x="2" y="2" width="76" height="76" rx="22" fill="#193d4b"/>
    <path d="M60 9a10 10 0 0 0 12 12A10 10 0 1 1 60 9M6 49h15v26H6z" fill="${cream}"/>
    <path d="M2 44 14 32l13 12v32H10Q2 69 2 56Zm47 12 16-15 13 9v8q0 18-20 20h-9Z" fill="#39827e"/>
    <path d="M9 44h15l-2-3-8-8Zm5 13h5v9h-5zm48 2h6v8h-6z" fill="${honey}"/>
    <path d="M14 11q29 32 55 22" fill="none" stroke="${cream}" stroke-width="1.7"/>
    <path d="M37 30h13v29H37z" fill="${hot}"/><rect x="32" y="32" width="23" height="24" rx="8" fill="${honey}"/>
    <rect x="39" y="32" width="9" height="24" rx="4.5" fill="${cream}"/><path d="M43 58v9" stroke="${honey}" stroke-width="3"/>`,
    sounds: `<rect x="2" y="2" width="76" height="76" rx="22" fill="#ffe3a0"/>
    <path d="M13 41v-3m9 12V29m9 31V19m9 30V30m9 27V22m9 26V31m9 12v-6" stroke="${dark}" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="31" cy="34" r="7" fill="${hot}" stroke="${cream}" stroke-width="2"/>`,
    story: `<rect x="2" y="2" width="76" height="76" rx="22" fill="#d2eddf"/>
    <path d="M37 45c-1 13 19 24 31 12" stroke="${dark}" stroke-width="2" fill="none"/>
    <path d="m49 52-7 7-2-9m21 7-2 11-8-8" fill="${hot}"/>
    <path d="M17 24 41 9l17 23-23 22Z" fill="${hot}"/>
    <path d="m17 24 22 4-4 26Zm24-15-2 19 19 4Z" fill="${honey}"/>
    <path d="m17 24 22 4 19 4M41 9l-2 19-4 26" fill="none" stroke="${cream}" stroke-width="1.9"/>
    <circle cx="15" cy="59" r="10" fill="${dark}"/><path d="M9 52a20 20 0 0 1 10 15M5 61q10-4 18-6" fill="none" stroke="${cream}" stroke-width="2"/>`
};
const language = { fr: 'French', es: 'Spanish' };
const scenes = {
    story: {
        title: 'A growing character',
        path: '/',
        link: 'Open the playroom',
        summary: 'Point to the ball, then ask for it. What does the character’s age mean?',
        steps: () => [
            'Find <b>Growing up</b> and select <b>Preview all ages</b>. Look for the ball at the first moment. Who is doing the talking?',
            'Choose <b>Hide the words</b>. Move the slider to moments 6 and 7. Try saying something for each situation before you show or play the example.',
            'Ask the player to explain what changed as the character grew. What do they think the character’s age tells them? Wait before discussing it.'
        ],
        fields: () => [
            [
                'move',
                'Could the player reach the later scenes?',
                ['Independently', 'With help', 'Couldn’t reach them']
            ],
            [
                'say',
                'Before the examples, what did they try?',
                [
                    'Both a request and a question',
                    'A request',
                    'A question',
                    'Neither',
                    'Examples already visible'
                ]
            ],
            [
                'age',
                'How did they explain the age?',
                [
                    'Part of the character’s story',
                    'An estimate of their own language age',
                    'Both ideas',
                    'Another explanation',
                    'Unsure'
                ]
            ]
        ]
    },
    sounds: {
        title: 'One letter in context',
        path: '/sounds',
        link: 'Open Letters & sounds',
        summary: 'Choose a letter and listen. Can the player use the pattern in another word?',
        steps: (fr) =>
            fr
                ? [
                      'Look up <i lang="fr">six</i>. Ask the player to find out how its final letter can sound. Give them time to explore first.',
                      'If they need help, select <b>x</b>, then <b>Hear six three ways</b>. Listen to the three examples. Return to the word search.',
                      'Ask how they would say <i lang="fr">dix</i>, <i lang="fr">dix heures</i> and <i lang="fr">dix minutes</i> before playing them. Now look up <i lang="fr">dix</i> and compare the endings.'
                  ]
                : [
                      'Look up <i lang="es">pingüino</i>. Ask the player to find out how the two letters <b>n</b> can sound. Give them time to explore first.',
                      'If they need help, use <b>Show the first n</b> and <b>Show the second n</b>. Listen to <i lang="es">cinco</i> and <i lang="es">noche</i>.',
                      'Ask which <b>n</b> in <i lang="es">nunca</i> might feel more like the one in <i lang="es">cinco</i>. Keep the first prediction. Then open <b>Which n in <i lang="es">nunca</i>?</b> and listen together.'
                  ],
        fields: (fr) => [
            [
                'find',
                'How did the player reach the comparison?',
                ['Independently', 'With help', 'Couldn’t reach it']
            ],
            [
                'hear',
                'What happened when they chose Listen?',
                ['Heard every example', 'Some were missing', 'Heard nothing', 'Didn’t try']
            ],
            [
                'pattern',
                fr ? 'Did they predict the three endings in dix?' : 'Which n did they pick in nunca?',
                fr
                    ? ['All three', 'One or two', 'Different endings', 'No prediction', 'Had heard these before']
                    : ['First n', 'Second n', 'Neither or both', 'No prediction', 'Had heard this before']
            ]
        ]
    },
    lamps: {
        title: 'Lantern Night',
        path: '/lantern-night',
        link: 'Open Lantern Night',
        summary: 'Two people, one screen. Can Sam work out a changed plan before asking for help?',
        steps: () => [
            'Pick two roles. Sam looks away. Lina opens the private card and says the new plan aloud in the chosen language, including the detail to rule out. Cover the plan.',
            'Sam writes the place and time they heard. Paper works. Set that answer aside, ask Lina to confirm and give the full answer again.',
            'Reveal the plan together. Compare each answer separately with the final plan. Keep their actual words private. Clear the in-game notes before you finish.'
        ],
        fields: () => {
            const plan = ['Both details', 'Only the place', 'Only the time', 'Neither', 'Unclear', 'No answer'];
            return [
                [
                    'private',
                    'Could Sam see a clue before the reveal?',
                    ['No clue noticed', 'A place or time', 'A hidden note', 'Unsure']
                ],
                ['first', 'What matched on Sam’s first try?', plan],
                ['after', 'What matched after the question?', plan],
                [
                    'old',
                    'Did Sam choose a detail Lina had ruled out?',
                    ['First try only', 'Second try only', 'Both times', 'Neither time', 'Unclear']
                ]
            ];
        }
    }
};

const editions = { site: 'Live site', file: 'Offline file' };
function blank() {
    return { lang: 'fr', edition: 'site', activity: '', screen: 1, answers: {}, erasing: false };
}
let state = blank();
function options(name, legend, items, selected) {
    const pairs = Array.isArray(items) ? items.map((text, j) => [String(j), text]) : Object.entries(items);
    if (name !== 'lang' && name !== 'edition') pairs.push(['skip', 'Leave blank']);
    return `<fieldset><legend>${legend}</legend><div class="row">${pairs
        .map(
            ([key, text]) =>
                `<label><input type="radio" autocomplete="off" name="${name}" value="${key}" ${selected === key ? 'checked' : ''}>${text}</label>`
        )
        .join('')}</div></fieldset>`;
}
function action(id, text, main = false) {
    return `<button type="button" data-action="${id}" ${main ? 'class="main"' : ''}>${text}</button>`;
}
function title(t, body) {
    const step = state.erasing
        ? 'Privacy'
        : `${state.screen} of 4 · ${state.screen === 1 ? 'Choose an activity' : language[state.lang] + ' · ' + scenes[state.activity].title}`;
    return `<div class="hint">${step}</div><h1 tabindex="-1">${t}</h1>${body}`;
}
function start() {
    return title(
        'What do you want to try?',
        `<p>Try one short scene and note what happened. Check that everyone agrees first.</p>
 ${options('lang', 'Language in the game', language, state.lang)}
 ${options('edition', 'Where will you play?', editions, state.edition)}
 <div class="stack">${Object.entries(scenes)
     .map(
         ([id, item]) => `<button type="button" class="pick" data-action="${id}">
 <span class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${icons[id]}</svg></span>
 <span><b>${item.title}</b><small>${item.summary}</small></span></button>`
     )
     .join('')}</div>
 <p class="small">The offline game is a separate download called Three short games. This sheet takes no names or recordings and sends nothing.</p>`
    );
}
function task() {
    const item = scenes[state.activity];
    const file = state.edition === 'file',
        fr = state.lang === 'fr';
    const gameName = {
        story: 'Follow the ball',
        sounds: fr ? 'Three ways to read x' : 'Which n is it?',
        lamps: 'Lantern Night'
    }[state.activity];
    const steps = item.steps(fr);
    if (file) {
        if (state.activity === 'story') {
            steps[0] = 'Look for the ball at the first moment. Who is doing the talking?';
            steps[1] =
                'Choose <b>Hide the words</b>. Try <b>6 · Ask</b> and <b>7 · Find</b>. Say something for each situation before you show or play the example.';
        }
        if (state.activity === 'sounds') {
            steps[0] = steps[0].replace('Look up', 'Start with');
            if (fr) {
                steps[1] = steps[1].replace(' Return to the word search.', '');
                steps[2] =
                    'Ask how they would say <i lang="fr">dix</i>, <i lang="fr">dix heures</i> and <i lang="fr">dix minutes</i> before playing them. Choose <b>Show dix</b>. Select the <b>x</b> and compare the endings.';
            }
        }
    }
    const online = `<p><a class="open" href="${game + item.path}" rel="noopener noreferrer" target="_blank">${item.link} <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20"><path d="M5 15 15 5M5 5h10v10" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg></a></p>`;
    const begin = file
        ? 'Open <b>LingoLift-three-games.html</b> in another tab. Choose <b>' +
          language[state.lang] +
          '</b>, then <b>' +
          gameName +
          '</b>.'
        : 'Choose <b>' + language[state.lang] + '</b> in the game too.';
    return title(
        'Try it once',
        `<p>${begin} If you’re observing, give the player time to try before helping. Keep these instructions private.</p>
 <div class="card"><ol>${steps.map((t) => `<li>${t}</li>`).join('')}</ol></div>
 ${file ? '' : online}
 <p class="small">${file ? 'Keep this sheet open.' : 'The live game opens in a new tab.'} Return here afterwards, even if you got stuck.</p>
 <nav>${action('next', 'Note what happened', true)}${action('choose', 'Change activity')}</nav>`
    );
}
function prompts() {
    return [
        ...scenes[state.activity].fields(state.lang === 'fr'),
        ['repeat', 'Was this an unfamiliar task?', ['First encounter', 'Tried before', 'Unsure']],
        ['device', 'Where did you play?', ['On a phone', 'On a tablet', 'On a computer', 'Another device']],
        [
            'method',
            'What did you use most?',
            ['Touch', 'Mouse or trackpad', 'Keyboard', 'Screen reader', 'Another method']
        ],
        [
            'problem',
            'What got in the way most?',
            [
                'Nothing noticed',
                'Couldn’t find a control',
                'Text or layout',
                'Audio or volume',
                'The instructions',
                'Unfamiliar language',
                'The game stopped',
                'Something else'
            ]
        ]
    ];
}
function notes() {
    return title(
        'What happened?',
        `<p>Use the first attempt, even if a later one went better. Skip anything you didn’t observe. You can change an answer before you finish.</p>
 ${prompts()
     .map(([id, t, values]) => options(id, t, values, state.answers[id]))
     .join('')}
 <nav>${action('review', 'Review notes', true)}${action('back', 'Back to task')}</nav>
 <p id="status" role="status"></p>`
    );
}

function takeaway() {
    const a = state.answers;
    const attempted = scenes[state.activity].fields(state.lang === 'fr').some(([key]) => a[key] !== undefined);
    if (['1', '2'].includes(a.private))
        return 'Check the handoff first. Try a fictional card with paper notes. Which view, device or announcement gave away a clue? Keep that round separate from a first listening attempt.';
    if (a.problem === '6')
        return 'Note the last working step and try it again with an invented example. A game interruption leaves the language question open.';
    if (['1', '2'].includes(a.problem))
        return 'Start with the control that was hard to find or read. Try the same step at a larger text size. Check whether the label still fits and whether keyboard focus reaches it.';
    if (['1', '2'].includes(a.hear) || a.problem === '3')
        return 'Check audio before interpreting the answer. Try one known word on the same device and compare it with the example that was hard to hear.';
    if (a.problem === '4')
        return 'Ask the player to explain what they thought the task was. Compare that with the instruction before offering any hints.';
    if (!attempted)
        return 'The note describes the conditions only. Keep the outcome open. Check which part the player could try before they received help.';
    if (state.activity === 'story') {
        if (['1', '2'].includes(a.age))
            return 'The age belongs to a story character. It cannot tell a learner how old they sound. Check which part of the screen led to that interpretation before revising the explanation.';
        if (['1', '2'].includes(a.move))
            return 'See whether the player can find the slider and the next moment using their preferred controls. Check that the picture, prompt and speech belong to the same scene.';
        return 'Try another object after a gap. Can the player ask for it and ask where it is without seeing a model? The character follows a story. An age in that story cannot measure a person’s language level.';
    }
    if (state.activity === 'sounds') {
        if (['1', '2'].includes(a.find))
            return 'Check how the player explored the word before explaining the comparison. Could they tell that the letter groups were selectable?';
        return state.lang === 'fr'
            ? 'The examples for dix end with /s/ alone, /z/ before heures and a silent x before minutes. Try a different phrase later. Repeating an example immediately tells us little about retention.'
            : 'The second n in nunca comes before /k/, like the n in cinco. Listen for a sound like [ŋ] farther back in the mouth. The guide uses /n/ for the phoneme in each position. Try another word later.';
    }
    if (a.first === undefined || a.after === undefined || [a.first, a.after].some((v) => ['4', '5'].includes(v)))
        return 'Keep uncertain and missing responses separate. A new pair can try a fresh plan with no possible answers on display. A missing answer is not a wrong one.';
    if (a.first === '0' && a.after !== '0')
        return 'Compare the detail that changed. Did Lina change the message or did Sam interpret it differently? Keep both attempts.';
    if (a.first !== '0' && a.after === '0')
        return 'Both details matched after the question. More time, a repeat or a clearer message could each help. Try a new place and time a week later with an unfamiliar listener.';
    return 'Try a new place and time a week later with an unfamiliar listener. Keep their first answer separate from any correction. A pair can learn the eight cards quickly.';
}
function report() {
    const rows = prompts().filter(([id]) => state.answers[id] !== undefined);
    return [
        'LingoLift · One turn · ' + language[state.lang] + ' · ' + scenes[state.activity].title,
        ...rows.map(([id, t, values]) => t + ' ' + values[Number(state.answers[id])]),
        editions[state.edition] + '. One observation. Unmarked questions omitted. Guide @@VERSION@@.'
    ].join('\n');
}
function formatNote(target) {
    const lines = report().split('\n');
    const strong = (value, kind) => {
        const span = document.createElement('span');
        span.className = kind;
        span.textContent = value;
        target.append(span);
    };
    strong(lines[0], 'sheet');
    for (const item of lines.slice(1, -1)) {
        const split = item.indexOf('? ') + 2;
        target.append('\n' + item.slice(0, split));
        strong(item.slice(split), 'reply');
    }
    target.append('\n');
    strong(lines.at(-1), 'fine');
}
function review() {
    return title(
        'Your observation',
        `<p>This is one turn. Only marked answers appear in the note. Nothing has been sent.</p>
 <section class="card" aria-labelledby="notes"><h2 id="notes">What happened</h2><p id="result" tabindex="0"></p>
 <div class="row" id="tools">${action('copy', 'Copy note', true)}${action('print', 'Print note')}</div>
 <div role="status" id="status"></div>
 <p class="tip">Keep it on your device or, with everyone’s agreement, paste just the note into a development chat. There is no automatic submission.</p></section>
 <section class="advice"><h2>What to check next</h2><p>${takeaway()}</p></section>
 <nav>${action('edit', 'Edit answers')}${action('clear', 'Start fresh')}</nav>`
    );
}
function render(focus = true) {
    const empty = state.screen === 1;
    el('erase').hidden = empty || state.erasing;
    el('about').open = false;
    document.querySelectorAll('#progress i').forEach((bar, i) => bar.classList.toggle('done', i < state.screen));
    page.innerHTML = state.erasing
        ? title(
              'Clear this sheet?',
              `<p>The answers here will be lost. This leaves your clipboard, printouts and game unchanged.</p><nav>${action('stay', 'Keep working', true)}${action('erase', 'Yes, clear it')}</nav>`
          )
        : [start, task, notes, review][state.screen - 1]();
    if (el('result')) formatNote(el('result'));
    if (focus) {
        page.querySelector('h1').focus({ preventScroll: true });
        window.scrollTo(0, 0);
        if (page.querySelector('h1').getBoundingClientRect().bottom > innerHeight * 0.75)
            page.querySelector('h1').scrollIntoView();
    }
}
async function copy() {
    const field = el('result'),
        notice = el('status');
    try {
        await navigator.clipboard.writeText(field.textContent);
        notice.textContent = 'Copied to this device’s clipboard.';
    } catch {
        field.focus();
        const selection = getSelection();
        selection.removeAllRanges();
        const range = document.createRange();
        range.selectNodeContents(field);
        selection.addRange(range);
        notice.textContent = 'Use Copy on the selected note, or press Ctrl+C or ⌘C.';
    }
}
function handle(id) {
    if (id === 'copy') return copy();
    if (id === 'print') return window.print();
    if (id === 'clear') state.erasing = true;
    else if (id === 'stay') state.erasing = false;
    else if (id === 'erase') state = blank();
    else if (id === 'choose') {
        if (Object.keys(state.answers).length) state.erasing = true;
        else state = { ...blank(), lang: state.lang, edition: state.edition };
    } else if (Object.hasOwn(scenes, id)) {
        state.activity = id;
        state.screen = 2;
    } else if (id === 'review') {
        if (!Object.keys(state.answers).length) {
            el('status').textContent = 'Choose any one answer to make a note. You can leave the rest blank.';
            return;
        }
        state.screen = 4;
    } else if (id === 'back') state.screen = 2;
    else if (id === 'edit' || id === 'next') state.screen = 3;
    else return;
    render();
}
page.addEventListener('change', (event) => {
    const { name, value } = event.target;
    if (name === 'lang' || name === 'edition') {
        state[name] = value;
        return;
    }
    if (value === 'skip') delete state.answers[name];
    else state.answers[name] = value;
    if (el('status')) el('status').textContent = '';
});
page.addEventListener('click', (event) => {
    const choice = event.target.closest('button[data-action]');
    if (choice) handle(choice.dataset.action);
});
el('erase').onclick = () => handle('clear');
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.erasing) handle('stay');
});
window.addEventListener('pagehide', () => {
    state = blank();
    render(false);
});
render(false);
