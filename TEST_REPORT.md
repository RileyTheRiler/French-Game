# Validation record

## 2026-12-27 · Input at 728e0a4

- Inventory of GitHub deployment history found 1,249 records. All 12 production attempts failed. 41 previews succeeded and 1,196 failed. GitHub exposed statuses. Vercel's private build logs were unavailable.
- Reproduced a production build failure with Node 20.20.2 and npm 10.9.11. Vite rejected a stray dependency array in ProgressContext.jsx at line 359. Nine files had committed conflict markers and SettingsModal.jsx contained a nested import.
- ESLint had 51 errors. Vitest ran 29 passing tests and failed to load five suites including a Playwright specification. One of three browser tests passed by checking the HTML title while React failed to mount.
- The first selective recovery build succeeded. Chromium rendered the onboarding checklist. Unit and browser harnesses still needed repairs.

## Recovery iteration 2

Node 20 and system Chromium via Playwright. All 47 existing unit and component tests and three repaired smoke tests passed. The first route sweep found an empty lazy import at /video-immersion. Redirected it to the existing VideoImmersionMode. Production compilation passed again. Lint and deeper route interactions remain under review.

## Recovery iteration 3

All 47 tests and 3 Playwright checks passed after the lifecycle repairs. ESLint reached zero errors with 299 warnings, largely unused variables and declaration order. An exploratory run exposed semantically invalid prompts from the legacy random generator. Add constraints and test the resulting exercise bank before release.

## Recovery iteration 4

The French generator tests pass across all 30 templates (86 variants), three-way cloze alternatives, tile reconstruction and 12 error corrections. Fixed an initial regression where a one-letter target matched inside another word and a trailing period prevented a correction.

## Word sounds and deployment

GitHub deployment 8880097345 reports a successful Vercel preview of recovery commit 5fa6296. The environment proxy returned CONNECT 403 for direct Vercel requests. The local production build passed. All 75 unit and component tests passed including 25 pronunciation tests. A keyboard test caught the old review card intercepting Enter and prompted an event handling correction.
Playwright then verified hover, click, Escape dismissal and Enter without flipping the active card.

## Learning model

Seven model tests passed for separate browser keys, preservation of old progress, placement, unique evidence, intervals and retries, mixed difficulty, and accent-aware feedback.

### World and course shell

- 82/82 Vitest tests, production build, ESLint on the new modules, and 9/9 Chromium checks passed. A first parallel build/test run hit the default 5-second visibility timeout loading the original French Falling Words on cold Vite. A standalone rerun passed with the same assertions.
- Tested the five-word transition to walking, returning home with arrow keys, B1 placement, bicycle travel, a saved delivery, Spanish switching and reload, incorrect answers and a malformed previous save.
- Manually inspected rendered Chromium screenshots of the room at 1320 and 390 px, street at 1300 px, conversation at 350 px, Falling Words at 375 px, and desktop library and pronunciation. Reduced the phone heading size and moved the toys up for character clearance.

### First two course bands

All 11 initial course checks passed for A1 and A2. These cover both story branches, unique model answers and distractors, a complete mission at every included level, recommendations, scheduling, and the full starting check. The checks confirm structure and reachability. They do not establish CEFR validity.

### All six bands

- 19/19 course tests passed. Per language, 24 situations × 20 activities yield 480 IDs. A set of 24 separate starting tasks and eight illustrated objects supplements these.
- Reviewed French and Spanish situations side by side, clarifying ambiguous corrections, alternatives, verb tenses, and regional terms. Upper bands include inference, qualified statements, mediation and literary language. This is internal editorial review only.

### Pronunciation coverage

Checked 1,849 unique lowercased French course forms and 1,818 Spanish forms from cards, starting tasks and errands. Added 35 French form corrections and fixed Spanish final y and -mente stress. A round-trip test checks contiguous spelling, a non-empty transcription and a tip for every mapped sound. 48 unit checks and four browser checks passed, including French liaison, Escape focus return and selecting a Spanish answer only after word inspection. These are broad teaching transcriptions, not an acoustic analysis.

### Independent browser checks

- 28/28 Playwright checks passed, one per activity and language, with French desktop and Spanish phone layouts. The due-date check submits an incorrect answer, checks the separate saved and mistakes lists, advances the browser clock, recalls the item and checks the one-day interval.
- 9/9 automated axe WCAG A/AA checks passed on the world, library, progress, sounds, check-in, mission preview, builder, dialogue and Falling Words entry screens. This does not establish full accessibility conformance.

### Audio and PWA

- All 2,632 French and 2,484 Spanish MP3 slices decoded with non-silent samples. Their aggregate durations are 52.72 and 65.03 minutes. These checks do not provide an independent native-speaker review. Three catalog tests check the packs, starter membership and letter-pattern comparisons.
- Five Playwright voice tests passed. Both languages played normal and slow examples without device TTS. Missing audio exposed a guided transcript. Simulated microphone denial and a local synthetic test stream covered the optional speaking path and track and object URL cleanup.
- Both production-preview PWA checks passed in Chromium with network and device speech disabled after installation. The shell, stored progress, language switch, lesson routes, core voices and the optional French download remained usable.
- The existing Vercel integration reported a successful bilingual preview for 7d77de2 (deployment 8880830211). Direct HTTP requests from this cloud workspace met a network-proxy 403.

### Original collection saves

136 unit and component checks passed. A production build and two additional browser cases passed. The browser cases exercise damaged progress, deck, vocabulary and audio keys, and a returning local account with a numeric word ID, an existing study deck and a previous score. The local account writes a stable copy once. The first run included an unrelated screen-reader alert region in the warning assertion. Scoping it to the actual collection warning fixed the test.

### Collection navigation

All eight smoke and collection checks passed. Scenarios included keyboard placement of an apple in Memory Palace, re-entry after recording a personal milestone, the neighbourhood baker’s chat and navigation to and from Falling Words at 360 px. An additional visual inspection caught a cut-off game header. The new layout wraps controls, keeps the input below the play area and fits the timer on one line. The first unit run after the phone adjustment exposed a missing media-query API in jsdom. The focus check now handles browsers without that API.

### First production deployment and CI repair

- Vercel confirmed production deployment 8881228950 for `c441dfa`, replacing the broken main branch. 136/136 unit and component tests, 59/59 Playwright tests, 2/2 offline checks, ESLint with no errors and a production build passed locally. Opened 51 French route entries at 390 px after reconnecting the missing pages. This check covers entry, not every action in every older mode.
- GitHub run 52111284657 failed during the Playwright browser installation. Job logs were inaccessible from this workspace. Switched the workflow to the Chrome already on the Ubuntu 24.04 runner and updated the Node setup. [Run 52111503070](https://github.com/RileyTheRiler/French-Game/actions/runs/52111503070) passed all stages, including the offline tests.
- The cloud network blocks direct requests to Vercel. Added a production smoke check to the existing build workflow. It selects the deployment by Git SHA, checks the public manifest, plays a French turn, switches language, opens a Spanish pronunciation and plays a course recording. The same script passed locally against the built app at 375 × 812.

### Production address

Vercel marked 91b8d90 ready. The remote check of the generated deployment addresses failed. Once Vercel populated the GitHub homepage field, the check was pointed at the permanent project address instead. [Run 52112281140](https://github.com/RileyTheRiler/French-Game/actions/runs/52112281140) passed. Chrome confirmed the public [production game](https://french-game-beryl.vercel.app), commit marker for 83cf5bb, French first answer, switching to Spanish, pronunciation and the listening deep link with device speech disabled. Production deployment 8881346243.

### Linked chapters · content

142/142 tests passed after adding the story data, including both forks at every band, cue reuse, answer checking, scheduled review and the distinct-skill growth requirement. Corrected “publique” and the elision in “quelqu’un” after inspecting pronunciation coverage. All 2,990 French and 2,819 Spanish audio clips decoded with non-silent samples, totalling 62.19 and 76.83 minutes.

### Linked chapters · browser play

- 27/27 new Chromium tests passed. Both branches of all six chapters were played in French on desktop and Spanish at 375 px. Checked the chosen dialogue, consequence, written recall, event ordering, optional example, correct branch entering review, next opening and both C2 epilogues. Completed a chapter and a ten-task street mission to unlock the market in each language.
- The 320 px guided route included word inspection, hints, reveals, no independent award, replay and a chapter/language switch. An axe scan of the ending found no targeted WCAG A/AA violations.
- 142 unit/component tests passed. ESLint reported no errors and 295 warnings in older code. The production build, two offline PWA checks including an offline Spanish story route, and the updated release script against the built app on localhost passed.

### Advanced play

The A1 unlock scenarios passed again alongside two complete C1 to C2 journeys. Started with separate C1 checks, completed a ten-task mediation mission with a different path per language and played the council chapter. Confirmed the new-stage link, driving, going on foot, delivering the theatre invitation and visiting all seven locations. Inspected rendered screenshots at 320, 375, 390, 900 and 1280 px. Replaced truncated phone chapter names with the band and a labelled native picker.

### The Paper Bird · public verification

89/89 local Chromium tests passed on the branch. Vercel preview 8881611970 and production 8881622245 succeeded for `bd71a1f`. [Run 52114586401](https://github.com/RileyTheRiler/French-Game/actions/runs/52114586401) passed every stage. The public test included choosing the bridge in [the first story](https://french-game-beryl.vercel.app/story/A1) in Spanish and checking for the matching conversation.

### Sound contrasts

- 14/14 data tests check that each pair differs by exactly the intended phoneme or stress, retains the spelling and has one answer in the queue. All 3 speech inventory tests passed. Decoded 3,176 French and 2,853 Spanish clips including the classic 137-word list, 15 shadowing phrases, 22 rhythm words and 3 prosody lines.
- 3/3 new Chromium cases passed. Matched the actual audio blobs against the catalog byte ranges before answering a French /s/ vs /z/ round and a Spanish stress round. Inspected a word first and verified the highlighted spelling after choosing. With audio disabled, followed /y/ from the word inspector into a comparison round. The accessibility scan of the comparison and speaking controls passed.
- All 9 earlier pronunciation and speech browser cases passed. These tests use synthetic audio. A human should still check the clarity of individual contrasts, especially the regional distinction between /e/ and /ɛ/.

### Original French coach

158/158 unit and component tests passed after adding audible-span checks for quiet margins, internal pauses, silence and single clicks. The focused Chrome run passed 5/5 new coach tests and 5/5 existing speech tests. On the first run a broad canvas locator captured both the site background and the audio meter. The rerun targeted the audio meter and passed.

Exercised complete coach, pair, rhythm and shadowing rounds at 360 px. Tested missing recognition, denied permission, cancellation, microphone permission granted after navigation, a live track on exit, silent MediaRecorder playback, clearing a phrase and browser dictation success and failure. A targeted axe scan passed on the prosody lab. Recordings and recognition callbacks in these checks use synthetic input. No live speech recognition service was contacted.

### Inspecting words in context

The word inspector suite passed 14/14 checks over two consecutive runs. A test initially read the answer list before the asynchronous route had mounted. It now waits for a visible word. Verified next and previous from keyboard and buttons, Escape focus return, no accidental submission while examining an answer, and active street and story signs. The 163 unit/component tests passed, including five additional liaison examples. The French and Spanish pack audits decoded 3,184 and 2,853 non-silent clips. ESLint reported 275 warnings, no errors.

The build and two offline cases passed with added checks for contrasting French words and the original shadowing drill. The updated public verification script passed against the built app using Spanish story word navigation and a /ɾ/ versus /r/ listening round.

### Public sound practice release

Commit `363651a` passed 163/163 unit and component tests, 100/100 browser cases and 2/2 offline cases locally. Vercel completed preview 8881864668 and production 8881880321. [GitHub Actions 52116762580](https://github.com/RileyTheRiler/French-Game/actions/runs/52116762580) checked the commit on the public alias and verified French and Spanish gameplay, story word navigation and sound comparison in Chrome.

### Conversation content

All 28 town data tests passed, including reachability from the start, a terminating path for each reply and exact and alternate wording checks. All 28 course sound tests and 3 audio inventory tests passed. The speech audit decoded 3,548 French and 3,203 Spanish clips with audible content. The new French vocabulary includes pronounced abbreviations, borrowed words and names. The script checks coverage and signal levels. Independent native-speaker review is still needed for naturalness.

### Town, practice library and French calls

- 29/29 focused browser tests passed. Completed one path in every scene with French desktop and 360 px Spanish views. Tested repair, typing, 320 px width, switching languages, optional dictation, transcript editing, unsupported audio, collection rewards, keyboard word inspection and a return to town. Browser dictation used a test double. A subset of four accessibility scans passed including an advanced entry, the bakery, the call and the library.
- Local release check passed on the built app including a complete Spanish order at the bakery. Both offline checks passed, covering uncached dialogue text and downloaded audio for a French theatre rehearsal and the original restaurant call. Dialogue data tests reached 165 distinct paths through 172 resident lines across the two languages.
- All 191 unit and component checks passed. ESLint reported no errors and 269 warnings, concentrated in the legacy collection.

### Public town release

All 132 local browser cases passed for `7b2b3bc`. A separate sweep of 51 original routes with a 390 px viewport and external resources blocked detected no runtime errors or width overflows at entry. Vercel completed preview 8882131238 and production 8882151710. [GitHub Actions 52119078563](https://github.com/RileyTheRiler/French-Game/actions/runs/52119078563) checked the commit on the public alias and played the Spanish bakery order through to the end.

### Original French dialogue and free chat

- 21/21 Chromium cases passed. Completed all eight original scripted scenarios, tried each of nine free chat prompts and checked a correction, accent keys, a rapid double tap, backing out during a pending reply, and retrying without duplicate credit. Two targeted axe scans found no violations in the active chats.
- 13/13 chat unit cases passed across the nine sets of language cues, including early farewells, reservation follow-ups, preventive checks on spurious grades and targeted French wording suggestions.
- Nine missing word alignments surfaced on the first pronunciation run. Added readings and reran all 28 checks successfully, including those names and inflections. The three clip inventory checks passed. The audio audit decoded 3,873 French clips (82.12 minutes) and 3,203 Spanish clips (88.31 minutes).
- Older chat results could store null values for two computed averages. The 18 collection storage and progress tests passed, including recovery of this specific shape, preservation of unrelated and custom fields, and refusal to overwrite malformed data.

### Release check for French text chats

All 206 local unit and component tests and all 153 Chromium cases passed. ESLint reported zero errors and 253 warnings in the older collection. The production build, both offline PWA checks and built-site verification passed with the added French café order and review. The four additional tests on a Chromium phone profile passed using touch input. Firefox and WebKit browser downloads from the Playwright CDN returned HTTP 403 in this workspace. The existing CI workflow installs those engines on the hosted runner and exercises the same four built-app flows. Browser profiles emulate a screen size and input method. They do not substitute for a physical phone or real microphone.

### Public chat release and mobile story layout

Vercel marked preview 8882368482 and Production 8882384479 successful for `1983d5f`. The [hosted run](https://github.com/RileyTheRiler/French-Game/actions/runs/52120992343) verified the revision on the public address and completed the mobile Chrome playthrough. The new compatibility step then found horizontal overflow at the Spanish story fork on the WebKit phone profile. Eleven of twelve checks passed, including all four Firefox checks and listening on all three engines. Constrained the native chapter selector and gave the story reply and speaker separate columns. Added a failure message with the viewport, width and overhanging elements. All 29 Chromium story tests passed after these changes.

### Town maps and growth

- Three path and state tests and 23 focused browser cases passed. The latter included all seven Spanish destinations, checked a 320 px viewport, inspected “Boulangerie” without changing the selected pin, exercised an animated multi-stop return trip, delivered a ticket, cancelled travel during a language change and checked reduced motion. The map was included in the WCAG A and AA scans.
- A phone screenshot exposed an aspect-ratio problem that clipped the last playroom object. Constraining the playroom and measuring the travel button against the bottom bar corrected both hazards. Screenshots were inspected at 320, 390 and desktop widths.
- All 209 unit and component tests passed. ESLint reported zero errors and 253 warnings. The production build, two network-disabled PWA tests and all four local Chromium phone checks passed. The local release script played through the locked market in Spanish and returned to the playroom before checking the story, speech and conversations.
- A clean install from the current lockfile installed 596 packages with Node 20.20.2 and npm 10.9.11. All three startup smoke tests passed with the system Chromium executable.
- The full Chromium regression suite passed 158 of 158 cases on the development server. Hosted browser and public verification run after the production push.


### Public map and full playthroughs

- Vercel approved preview 8882631074 and Production 8882639546 for `37ab25c`. [GitHub Actions 52123088911](https://github.com/RileyTheRiler/French-Game/actions/runs/52123088911) verified the build on the public alias, including all 12 compatibility cases. The Spanish story fork now fits the WebKit phone viewport.
- An axe scan of the French voice call passed on retry. Text during the entrance animation briefly had insufficient contrast. Changed the transition to keep full opacity. The focused Chromium scan then passed seven times in a row.
- Two fresh-profile Chromium runs reached Mentor with no stage seeding or check-in. Each found five objects, played all 24 ten-question missions, travelled between places, completed the six deliveries and answered the rest of the course bank. The audit submitted 504 exercises per language, including repeated construction cards, and verified all 480 distinct core records. Spanish used a 360 px viewport. The test clicked the real audio controls for listening and used self-assessment for speaking.

### Starting checks, wording and pronunciation

- Tested all six bands in each language, first with correct responses, then sampled skips and incorrect replies. The review plays the full sentence, allows word inspection and saves no transcript. All 11 checks of the starting review and sound inspector passed, including keyboard focus and switching languages. Inspected French desktop and Spanish 320 px review screens.
- Tested all 108 construction prompts for word-only tiles and exact sentence reconstruction. Twelve French questions had a free-standing question mark. The new grouping preserves the space before it. Both 320 px spelling cases passed, including inspection of a missed form, the model, a retry and the recorded results.
- Compared French and Spanish phonetic readings against the speech front end. Listening checks covered the playroom, bakery, short vowels, French liaison, synthetic place names and sound contrasts. Corrections include the pronounced d in *aujourd’hui*, the x in *Oaxaca* and several French words where the voice switched to English. These are internal checks. Independent native-speaker and physical-device testing remain open.


### Refreshed course release candidate

- 231 unit and component tests passed. The build succeeded. ESLint reported zero errors and 253 existing warnings. A local audio audit decoded all 3,880 French and 3,265 Spanish clips, totalling 154.81 minutes. Every listed word and linked phrase had a clip. The phoneme input contained the expected boundary sound in all 132 French linking examples.
- All three offline scenarios passed. They included a French starting review and the Spanish sound game after a download interruption and resume. The original interruption test expected an alert. The accessible UI uses a status for the recoverable message, so the test now queries that status. The local release check and all four Chromium phone cases passed against the built game.
- The first Chromium run passed 163 of 165. A separate browser command to exit a bakery chat sometimes arrived after the reply was delivered. The revised test exits in the same browser task and advances the clock through the reply. It passed repeated checks.
- At 320 px the sound panel could overlap its trigger. An event trace confirmed that removing the panel sent another pointer event to the underlying word without any movement. The panel now stays closed until pointer movement or explicit selection. Both spelling tests verify dismissal past the hover delay. All six targeted correction, cancellation and keyboard cases passed. The hosted run checks the complete set again.

### First-frame contrast and keyboard update

- Vercel completed preview 8883519378 and production 8883533777 for `99cd6a8`. [CI run 52130549385](https://github.com/RileyTheRiler/French-Game/actions/runs/52130549385) caught two contrast failures during the simultaneous fades on the chat log and its first message. It also caught one first-attempt failure when a late focus change landed on a different toy after the player moved focus.
- Removed the fades on active messages and their containers. The nursery now moves focus synchronously with the new choices. The same automated accessibility rules and keyboard assertions are retained.
- The two chat scans and the keyboard regression passed five times each in Chromium, 15 of 15.

### Published keyboard and audio refresh

- [Run 52131948814](https://github.com/RileyTheRiler/French-Game/actions/runs/52131948814) passed for `bba403c`. The preview and production deployments were 8883685254 and 8883698822. CI verified the exact revision at the public alias, played both languages and checked the starting review, story, map, conversations and audio. All 165 Chromium tests and 12 compatibility cases passed. The three offline flows and the production build passed.
- The local long run on the refreshed course completed both unseeded profiles. It played 24 missions and six deliveries, submitted 504 exercises and covered 480 distinct core items per language. Each character started with the playroom, reached Mentor and switched to a new Baby in the other language. The long run used the course build before the keyboard and popover focus changes. It verifies functional reachability. Its scripted answers cannot establish learning outcomes.

### Original French challenges, reading and listening

- Reproduced a stuck zero on a penalty, a hidden sold-out train, an ambiguous chronology and a hint unrelated to the situation. Twelve state tests now cover all seven graphs, each option, every route back from a wrong turn, both train outcomes, stale actions, immediate timeouts and the two-hint limit. All seven untimed playthroughs passed. The first timed test queried two different status regions, so it now checks the game’s status. Both reruns of the timed, playback and accessibility cases passed, six of six.
- Before the Memory Match repair a screen reader exposed a hidden card as “no”. The browser logged `SoundManager.playClick is not a function` twice, and a missed pair stayed face up. Three model tests passed. Three browser checks passed, including six and eight pairs at 320 px, inspecting a revealed word, a miss, a full round, a replay, leaving before a pending flip and a WCAG scan.
- All 15 dictations now play and accept a typed answer with system speech disabled. A first run showed that choosing A1 when A1 was already selected could change the first sentence. The same selection is now ignored. The A1, caret and WCAG checks passed together on rerun. A2, B1 and the missing-audio fallback had passed on the first run.
- All nine regional checks passed, including food and phrase playback in every city, letter inspection, a keyboard round trip, a previous percentage without item history, avoiding duplicate credit, 320 px layouts and WCAG scans. Reviewed screenshots at 320 px and 1,366 px.
- Local audio audit decoded 4,506 French and 3,265 Spanish clips. All 50 sound coverage and spelling tests passed. Checked the synthesized timetable, names, regional nouns and several complete dictations by ear. Examples corrected include Quimper, Champs-Élysées and winstub. These are sample checks of French model readings. Independent editorial review of regional usage and accents remains open.
- 246 unit and component checks passed. ESLint reported 233 warnings and zero errors. The production build and service worker generated successfully.
- All three PWA checks and all five local Chromium phone compatibility flows passed, including the four repaired activities. The public release script initially matched card 1 to cards 10–12 as well. With an exact accessible name the complete local release rehearsal passed.

### Published challenges

- Vercel reported preview 8884133940 and production 8884146147 ready for `3e471d6`. [CI run 52135668146](https://github.com/RileyTheRiler/French-Game/actions/runs/52135668146) passed, including the exact revision at the public address, 246 unit and component checks, three offline flows and 15 compatibility checks. Of 193 Chromium checks, 191 passed first time and two passed on retry after low contrast was detected during the initial fade.
- Follow-up work removed the remaining header and chat vocabulary fades. The assertions and colour thresholds were retained.

### Spoken reading and review

- Nine reading data tests and 16 browser tests passed. The browser played the five graded readers, all 22 possible routes in earlier branching stories, all eight endings, checkpoint retries, glossary inspection and the contextual pronunciations of *dix*. A stationary cursor could previously open an unrelated word when a new passage appeared. Hover now requires pointer movement.
- The French listening data suite passed all 17 tests. It checks 14 topics, the mapping of picture cues, article terms, sentence playlists, example recordings and cache coverage. The 16 additional Chromium tests passed after repairs, including tracing and keyboard input for all 26 prompts, five articles, microphone denial, example audio, saved cards and a custom quiz. They run with system speech unavailable at 320 px.
- The first pass exposed a missing icon in custom lesson editing. A separate trace assertion had been selecting a decorative canvas as well as the writing pad. After targeting the named pad we verified actual ink, guide visibility, undo and replay. A learner-written phrase outside the catalog correctly showed the audio warning and another option remained playable.
- The new JSX check caught another missing icon when displaying completed Media Center quizzes. Inspection showed that all six media players were placeholders and the three video entries have no playable source. This remains the next repair.
- Decoded 5,033 French and 3,265 Spanish clips, 106.70 and 72.86 minutes respectively. All 68 speech, spelling and reading checks passed. Spot-checked contextual number endings, including *dix* alone, *dix minutes*, *dix heures*, *six heures* and *huit jours*. Native-speaker review remains open.

- After updating the review component test to require a hidden answer until reveal, all 281 tests in 25 files passed. ESLint reported 133 warnings and zero errors. Vite and the service worker built successfully.
- All four offline flows passed. In the new Numbers test, a language level change left the topic selector usable. After disconnecting and reloading, all ten words, ten examples and a tapped word played from the stored files. Removing the download preserved the nine graded reviews. The full French course test originally reached its final playback assertion at the 60-second deadline. The isolated run passed in 1.1 minutes. Only that multi-page check now has a 120-second allowance.

- All six Chromium phone flows passed against the production build, including reader captions, vocabulary help, quiz repair and card controls. The local release script verified the French and Spanish world, earlier games, narrated reader playback, glossary and interactive market story on port 4173. The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) performs the public revision and cross-browser checks.

### Published reader and collection release

- The [main workflow for a159caf](https://github.com/RileyTheRiler/French-Game/actions/runs/52142887472) passed after Vercel preview 8884994847 and production deployment 8885018016. The workflow checked the revision at the public URL and played both languages. It passed 281 unit and component tests, 225 Chromium browser tests without retries, four offline flows and 18 compatibility flows across iPhone 13 WebKit, Pixel 7 Chromium and desktop Firefox.

### Listening and speaking in town

- Both libraries use the nine original identifiers. Audio frame checks verified cue boundaries within 12 ms across 158 turns. All 50 comprehension questions identify a specific turn. All 18 optional replies have model recordings. The 18 suggested activities resolve to the advertised level in the appropriate course.
- Decoded and checked 5,346 French and 3,612 Spanish clips, about 194 minutes in total. Spot checks included the question about a chef’s grandmother, *bœuf bourguignon*, *con leche*, *cincuenta y cinco pesos* and *quédese con el cambio*. Recordings use synthesized voices. The checks cannot substitute for speaker review.
- The first legacy player sweep passed 12 of 15. Two short clips continued while the test tried to pause them. The other test used an ambiguous selector for playback speed. The three corrected checks passed, including word inspection, line replay, start and end seeking. The checks observe caption changes during playback.
- The first 22 course scene checks passed, including every quiz at 320 px, ungraded practice, spoken examples, a language change during playback, recovery from a miss and automated accessibility scans. Six targeted checks then passed after adding the follow-on links and keeping manual position when audio arrives late. The Spanish café flow continued from listening into a live choice in Nora’s dialogue. For local browser work on this host the assertion allowance was 20 seconds. CI uses the repository’s normal settings.
- All 304 unit and component tests passed across 26 suites. Lint reported 131 warnings and zero errors. The production build and service worker completed with 172 precache entries.
- All four offline browser tests passed against the production build. With the network and system voice turned off, the French café and Spanish museum scenes loaded and played from the saved packs. The Spanish pack test also simulated an interrupted download and a successful resume.

- All seven local phone checks passed and the local production smoke test succeeded. [Hosted run 52147547586](https://github.com/RileyTheRiler/French-Game/actions/runs/52147547586) confirmed the public release at `44e661c` after deployment. All 304 unit, 263 Chromium, four offline and 21 compatibility tests passed. The compatibility run used Firefox, iPhone WebKit emulation and Pixel Chrome emulation. Neither browser suite reported a retry.

### Conjugation Blitz and Pattern Drills

- Before repair the Enter key did not submit, verb table models were empty, the same form could occur twice in a list and every adjective was placed after its noun. Some difficulty settings could remove the answer from a list.
- All 76 targeted unit tests for the two games, speech packs and spelling passed. All 5,661 French clips and 3,612 Spanish clips decoded, about 199 minutes in total. Spot-checked *j’aime cette chanson*, *vous aimez cette chanson*, *nous faisions du pain le dimanche*, *le vieil homme* and several isolated forms.
- Eight Chromium tests passed at 320 px. They cover Enter, resubmitting a missed form, accent replacement, the timer during inspection and on expiry, ten mixed turns, all three drill modes, turning to hints and examples, using audio without device speech, and automated accessibility scans.

### Fill in the Blank, Spot the Error and Grammar Drill

- Found that the hint button disappeared without revealing the rule. Several drills allowed two defensible answers. The correction game separated punctuation from words and offered no keyboard controls. The short games could repeat a question or reload the page.
- Verified the catalog and pronunciation data against 5,869 French and 3,612 Spanish clips. All 9,481 decoded, about 203 minutes. Listened to *Vous allez bien ?*, *On se tutoie ?*, *Je le lui donne.*, *J’ai mangé une pomme.* and *Où est le musée ?*.
- All 70 focused tests passed, then the expanded generator suite passed 5/5. The checks include all 22 grammar prompts, two-part negation, 30 sentence patterns, five distinct prompts per round, attached punctuation and one target per correction.
- Three full Chromium rounds passed at 320 px. Exercised an incorrect answer, hint, corrected sentence, real MP3 playback with system speech unavailable, keyboard input, an explanation, difficulty, restart and axe scans. Nine attempts counted toward grammar category accuracy when one of ten questions used a hint.

### Sentence Builder

- The original free-form preference referenced a missing property. The page also started delayed redirects, used repeated clock intervals as elapsed time and split a question mark into a separate hint. Some article suggestions missed elision.
- All 19 targeted tests passed. The simulated clock covers the boundary on the last millisecond, a delayed callback, reloading the deck during Speed Run and replay. Checked all 86 sentences against the grammar checker and typing rules, plus *l’homme*, *l’école*, *l’hôtel* and singular *un an*.
- All four Chromium tests passed at 320 px. Finished a five-sentence round, preserved two drafts, played a model, corrected an article, switched back after three attempts and entered an accent. Checked the hint balance, pause during word inspection, resumption, expiry, reward and replay. Inspected screenshots of the tile and typing layouts. Axe scans on both passed.

### French practice build

- At `4743ed1` lint found 111 warnings and no errors. All 336 tests in 28 suites passed. The service worker precached 175 entries. All four offline tests, nine Chromium phone flows and the local release checks passed. Vercel preview 8886162560 built successfully.
- A separate code review found that SRS Review still tried to render an example object directly, and the shared completion screen omitted the supplied results. Held publication for the original review fixes below.

### Original spaced review and Daily Mix

- The old index associated 126 vocabulary entries with 2,187 sentence pairs through fragment matches. Exercising each pair produced a blank in only 133 pairs across 32 words. Replaced those guesses with 177 checked examples across all 137 entries. Verified that each extra line occurs in the original story or an accepted conversation turn.
- All 70 focused speech and context tests and 30 focused review and scheduling tests passed. The suites overlap on three context tests. The audio audit decoded 5,894 French and 3,612 Spanish clips, about 204 minutes.
- The first browser run caught an insufficient hover contrast ratio of 3.65 and a test depending on the insertion order of two due cards. Darkened the return control and gave each test card a distinct due date. Fixed the new-card sentinel that sorted unstudied words ahead of overdue ones.
- All four 320 px browser tests passed on rerun. The tests cover old string examples, bilingual examples, the miss path, a shorter interval after repeated errors, a revealed listening card, real audio, the optional clock, word inspection and completion. A round with one guided answer earned 110 XP. An independent round with one bonus match earned 135 XP. Both totals matched saved base rewards.

### Original French Falling Words

- Reproduced overlapping translations on a 320 px phone layout and inspected the same round with the new spacing. The game now measures the board, separates cards vertically and withholds duplicates.
- All 13 focused unit and component tests passed. They cover keyboard scoring, the time bonus, expiration, four heights, a change in height mid-round, a delayed frame, a previously hidden card, language variants, a single listening prompt and extra time for weak categories.
- The first browser run located the score inside the board even though it is in the header. Corrected the locator. All four 320 px browser checks passed. These cover typed accents, a long pause, hearing and inspecting a miss, elapsed time after changing modes, switching the previous score on while playing, replay, empty practice, and the alternate path to course words. The voice test injects recognition results and rejects a stale transcript after a replacement card appears. The tests check the running and finished round with axe.
- Manually inspected Chromium screenshots at 320 × 740 and 740 × 320. The modelled keyboard left 330, 368 or 405 px of visual height. In each case the active track and text field fit together. The full board height returned on blur. This check does not establish how real phones handle the keyboard or microphone.

### Combined practice build and B1 correction

- The combined build at `a8ed43e` passed all 351 tests across 31 files. ESLint returned zero errors and 92 warnings. The service worker built with 175 entries. All four offline checks and all ten Chromium phone flows passed, including the reveal, a sentence with a missing word, the pronunciation panel and the controls for pausing and finishing a round.
- Read 48 verb answers, 48 grammar answers and 48 corrected sentences in the form the two courses actually display. Also checked 24 completed placement prompts and the 40 additional lines from French stories and conversations. Found one faulty join. The B1 restaurant prompt used *Je* before *aimerais*. Changed the frame to *J’___*, added an explanation and replaced the recording. The card ID and expected answer stayed the same.
- Listened to the new *J’aimerais savoir si ce plat contient du lait*. The render changed only one French pack. The starter set stayed the same. The integrity check decoded 5,894 French and 3,612 Spanish clips. All 123 pack files are indexed. This is an internal language check. Independent editorial review remains open.
- All 89 targeted curriculum, pronunciation and recording checks passed. The new browser test opened the saved B1 card, entered *aimerais*, checked the full sentence, played a recording with the browser voice disabled, inspected the first sound and verified one independent answer. The release check now reaches the restaurant in a normal shuffled B1 verb round.

### Release candidate after the language check

- At `afe1f87` all 352 unit and component tests passed across 31 suites. The production build precached 175 entries. The local browser check used 21 direct navigations plus in-app links. It completed the four shuffled B1 French verbs, played the restaurant sentence and opened its first word in the pronunciation panel. The other checks include Spanish conversation, starting check results, the paper bird story, listening, guided grammar, writing, French review, the Falling Words pause screen and return to play. No uncaught page errors occurred.
- Confirmed that the server returned the same corrected pack as the file used for validation. The home page, verb workshop, A1 story, restaurant mission, café listening scene and French Falling Words accepted direct requests.
- All four offline browser checks passed again after replacing the recording. They covered installing the shell, using both starter voices and progress offline, downloading the additional recordings, resuming the interrupted Spanish download, and playing and removing a single French review topic.
- The [latest main run](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) records the final deployment result. The production step checks Vercel’s status and the public site’s `/release.json` against the workflow commit before repeating the playthrough. The browser compatibility step uses Chromium and WebKit phone settings and desktop Firefox.

### Phone controls and grammar contrast

- [Run 52157381611](https://github.com/RileyTheRiler/French-Game/actions/runs/52157381611) for `eb10714` passed lint and unit tests. Of the Chromium browser checks, 285 passed directly, one passed on retry and one failed. The later workflow steps were skipped. Vercel reported successful deployment 8886752948 independently.
- The 360 px phone test expected the obsolete name “Toggle Challenge mode”. It now checks the full visible area of both labels, switches to untimed play and back and verifies the clock in each mode. The intermittent grammar failure was a 3.71 to 1 contrast reading while text faded in. Kept the text opaque and respected reduced motion.
- On the new cloud computer the saved setup installed 596 packages with Node 20.20.2 and npm 10.9.11. Both targeted tests passed three consecutive times in system Chromium. Targeted lint passed.

## Review timing and response formats

Local checks passed for the 30 model and course tests and 8 additional timing, scoring and compatibility tests. Six focused Chromium scenarios passed in both languages, including the French desktop and 320 px Spanish review flows with expanded reporting details and automated WCAG checks. The browser clock advanced one day in the test. This verifies the calculation, with no evidence about a learner's memory from a simulated delay.

## French collection history and recommendations

[The hosted recovery run](https://github.com/RileyTheRiler/French-Game/actions/runs/52180574524) on `b1e4416` completed all steps, including the public production revision, offline play and 30 compatibility checks. The browser suite had 286 first-pass successes and one successful retry. The timed Survival test read the saved reward before the React effect that writes it. Polling for the saved result preserves both score bounds. The timed test and two SRS scenarios then passed three times each locally.

Both new collection report paths passed local Chromium and axe tests, including no prior history, a saved date on a Sunday, a prior self-rating, a real zero in the topic breakdown, a filtered practice session, a snoozed word and a 320 px viewport. The first run exposed a missing name on the toast dismiss button. Two grade mocks also needed the new response format. Fixed both issues and reran. All 368 unit and component tests passed. ESLint completed with 74 warnings, zero errors and no undefined references.

## 2026-12-27 · Festival replies

- 375 tests passed in 35 unit suites. ESLint reported 0 errors and 74 warnings. Vite built 180 precache entries and the local release check passed.
- 18 focused Chromium tests passed, including all 48 replies in sequence by chapter, narrow layouts, accessibility scans, revision, help and local separation of results. All 12 Chromium phone cases and four production offline cases passed.
- The 48 primary examples differ from the previously catalogued speech after normalisation. The answer lists cover 201 forms in total. This checks example novelty and matching, without scoring the meaning of arbitrary prose.
- Decoded all 9,943 clips (6,106 French and 3,837 Spanish) with the speech audit. Tested festival playback offline with device synthesis disabled. Decoding and coverage cannot evaluate the naturalness of the voices.

## 2026-12-27 · Reading for different purposes

- Both French and Spanish production-build journeys passed on the festival version at `ea4ab21` in 5.5 minutes total. [Preview](https://github.com/RileyTheRiler/French-Game/deployments) 8890098187 and production 8890146770 succeeded on Vercel.
- 384 unit tests in 37 suites passed. ESLint reported 0 errors and 74 warnings. New checks cover quotations, score grouping, unknown cards and punctuation with interactive and embedded words.
- 12 focused browser cases answered all 48 original reading questions and their follow-ups at widths from 320 to 1,080 px. They checked feedback, inspecting words, passage playback without speech synthesis, keyboard access, unchanged profiles and reconciled totals. Accessibility scans included both C2 follow-ups sampled by the tests.
- Inspected the result on phone and desktop layouts. Moved the response heading into view above mobile navigation and kept punctuation attached to pronunciation buttons. The second question stays outside the review queue.
- All 37 reading, pronunciation and message browser cases passed together after the mobile adjustments. These are software checks. A comprehension benefit from the extra question remains untested.

## 2026-12-27 · French collection goals and actual round counts

- 17 focused component tests passed. A save with a known null goal retained its XP, weekly minutes, CEFR choice and extra fields. A profile containing another malformed field remained unwritten.
- Nine focused Chromium cases passed, including all six French mission links with high XP and a previous Spanish profile. Tested the target selector, goals dialog, keyboard controls, settings save and reload, a 320 px accessibility scan, previous vocabulary history and Falling Words.
- The clock-controlled comparison ran three times. It measured travel over an equal time interval, checked the first-letter clue, and counted a catch followed by a drop. Both goal layouts fit at 320 and 1,200 px.

## 2026-12-27 · Reminder audit and level switch

- [Hosted run 52185560360](https://github.com/RileyTheRiler/French-Game/actions/runs/52185560360) for `ea4ab21` passed the production check and all 36 compatibility cases. The main browser suite had 308 first-pass successes and one success on retry. The narrow Spanish spelling case found level-switch text at 4.34:1 contrast while the button changed colour.
- Changed toggle colours together and verified the computed transition properties as well as running the accessibility scan. The French and Spanish spelling cases passed three consecutive runs each locally.
- 386 unit tests in 37 suites passed. Lint reported 0 errors and 72 warnings. All 12 goals, scheduling and French review browser checks passed. They included an untouched deck, a seen but unattempted word, a dated review and a future card.

## 2026-12-27 · In-game evidence guide

- 388 tests passed in 38 suites. Lint reported 0 errors and 72 warnings. The production build precached 188 entries. The local release playthrough, all four offline cases and all 12 Chromium phone cases passed.
- Two focused browser scenarios opened all six guidance topics by keyboard, checked every source destination, selected all six bands in each language and followed a link into a writing task. Accessibility scans passed with the sections open. Inspected 320, 780 and 1,330 px layouts.
- Tests verify the presence and consistency of links, the available guidance offline, lack of external requests before choosing a source, and unchanged practice results when reading the guide. Source destinations were not opened by these browser tests. See [the source audit](docs/LEARNING_EVIDENCE.md) for what was read directly.

- The [hosted run at 3890e07](https://github.com/RileyTheRiler/French-Game/actions/runs/52188463023) passed 327 browser scenarios, 36 compatibility checks and the public release playthrough on Vercel. The production deployment was 8890491999.

## 2026-12-27 · Word sounds in explanations

- Compared the plain text before and after annotating 432 examples. The 425 recorded fields per language were unchanged. The bilingual course test covers all 424 marked course examples. The original French chat has another eight. A separate dialog test played a word, closed the panel and returned to the correction.
- Decoded all 6,114 French and 3,852 Spanish clips. All 9,943 previously shipped recordings were byte-identical. The 23 additions cover missing examples. Decoding and checking available sound mappings do not test naturalness.
- 391 tests passed in 39 suites. ESLint reported 0 errors and 72 warnings. The production build precached 189 entries. The local release playthrough, 4 offline checks and 12 Chromium phone cases passed.
- 90 targeted Chromium scenarios passed across the town, story, conversation, pronunciation and note suites. Checks included a 320 px viewport, hover, keyboard use, Escape and focus, audio with device speech disabled, and a single guided response with no independent score.
- Both fresh-profile journeys passed on the production build in 6.6 minutes. They played through all 48 missions and companion writing tasks, every practice card, travel, deliveries and the two paths from Baby to Mentor.

## 2026-12-28 · Bilingual grammar lessons

- 408 tests passed in 40 suites. Lint had 0 errors and 71 warnings. The production build precached 195 assets. The release script exercised the Spanish accent correction and linked French subjunctive. Four offline and 13 Chromium phone tests passed.
- All 12 lesson walkthroughs passed. They exercised 36 sections, 38 questions, model playback with device speech disabled, 12 open-ended replies, draft revision, first-answer counts and the related missions. Four additional cases covered the two legacy routes, XP, a language switch, accessibility, revising a typed accent and using the sound lens without choosing an answer. The 16 checks passed again alongside all four explanation tests.
- 47 checks of the evidence guide, existing activity routes and accessibility passed. Reviewed 320, 375, 920, 1,260 and 1,280 px layouts. A cue could push a focused input below the mobile navigation. The revision now brings it back into view and the browser test checks its position.
- Verified all 9,966 existing recordings byte for byte and decoded the resulting 10,233 clips (6,244 French and 3,989 Spanish). Reviewed the spelling maps and the speech renderer’s phoneme output for new material. Corrected insertions after verbs in eight French examples and checked the /z/ in *qu’ils aient*. Naturalness and regional usage still need independent review.

## 2026-12-28 · At work and the sounds of plus

- 423 tests passed in 41 suites. ESLint reported 0 errors and 70 warnings. The production build precached 202 entries. Local release verification reached the clinic meeting. Four offline and 14 Chromium phone checks passed.
- 51 targeted browser cases passed across workplace exercises, grammar, sounds and collection reading. The workplace suite completed all eight assignments through the term cards, four-part email and two meeting turns, including retries. It checked the French collection reward, keyboard controls, layout at 320 px, access to the sound panel and automated accessibility checks.
- Tested simulated microphone access and refusal. Recordings were released when the turn ended or the language changed. This does not cover physical microphone quality or determine whether listeners can understand a recording.
- Checked all 10,233 existing clips byte for byte and decoded all 10,592 clips across 137 packs. Verified three contextual readings of *plus* against the text and the audio requests. Three related tests also passed again separately.
- [Hosted checks at 84661aa](https://github.com/RileyTheRiler/French-Game/actions/runs/52190346303) passed with 331 browser cases, 36 cross-browser checks and a successful public playthrough. Vercel production deployment `8890710998` succeeded.
- [Hosted checks at 7c2a522](https://github.com/RileyTheRiler/French-Game/actions/runs/52192173214) passed with 347 browser cases, 39 compatibility checks and the public playthrough including grammar lessons. Vercel production deployment `8890919288` succeeded.

## 2026-12-28 · Dialect tours and informal French

- 432 tests passed in 42 suites, with 0 lint errors and 68 warnings. New checks cover distinct options, sampling, accent and apostrophe search, separate treatment of six written abbreviations, spelling and voice coverage, and the final sound of seven compound number expressions.
- All 12 targeted browser cases passed after one test was updated to look for **Done** when the sound switch was active. Played all 39 exchanges with device speech disabled. Each group covered an incorrect answer, a stable retry, first-choice rewards, replay, and the return to a filtered word list without changing the learner’s language. Repeated the 11 workplace cases successfully after sharing their audio and access checks.
- Checked search, message expansion, unassisted selection, wrong answers, review and release of focus. Inspected layouts at 320, 375, 390, 1,200 and 1,230 px. Automated accessibility checks covered the two routes, shorthand and correction feedback.
- The production build precached 204 entries. The local release playthrough included the positive sense of *chanmé*. Four offline checks passed, including original French audio with the new Senegal exchange. All 15 Chromium phone checks passed.
- Compared 10,592 original clips byte for byte and decoded all 10,886 across 141 packs. The [lexical audit](docs/FRENCH_USAGE.md) records dictionary coverage and outstanding questions. Scripted inputs and playback do not establish accent authenticity or teaching effectiveness.
- [Hosted checks at 54e04b3](https://github.com/RileyTheRiler/French-Game/actions/runs/52194319645) passed with 359 browser cases, 42 compatibility checks and the public playthrough including the clinic scenario. Production deployment `8891158196` and preview `8891149351` succeeded.

## 28 December 2026 · French writing, exchanges and review

- [Public checks at 95c52b4](https://github.com/RileyTheRiler/French-Game/actions/runs/52196502442) matched the production revision. The two fresh bilingual journeys passed locally in 5.5 minutes. Hosted compatibility passed 45 cases. The main browser suite recorded 370 first passes and one retry-dependent pass. In two runs, the Falling Words geometry test showed overlapping prompts at 320 px. Tracked separately below.
- Checked all 13 rules against intended spans, valid alternatives and ambiguous contexts, including elision, singular ages and agreement. Lint had no errors and 54 warnings. All 440 tests in 43 suites passed. After adding age variants all eight writing tests passed again.
- The combined studio, workplace and goals run exposed a selection race in one of 32 cases. The original draft could send a late selection event after the writer had begun editing the revision. Synchronous keyboard selection, a focus check and deduplication fixed it. The regression with an explicitly delayed event passed five consecutive times.
- Checked all four writing prompts, the three sample texts, five exchanges, mock microphone cleanup, older history, a local rival and weekly game points. The mobile check found no draft marker in local storage or outgoing request URLs or bodies. Reviewed keyboard selection and automated accessibility checks on the modal at phone width.
- Compared 10,886 earlier recordings byte for byte and decoded all 11,083 clips across 144 packs. Production build precached 204 entries. The local release playthrough opened the writing room and revealed a suggested age correction. All four offline tests passed, including the recorded French prompt without network access. All 16 Chromium phone checks passed.
- A synthetic microphone and software assertions cannot verify the usefulness of feedback, speech quality or the ability of a listener to act on a reply.

## 28 December 2026 · Falling Words phone regression

- Reproduced overlaps on the local server in 11 of 25 unmodified 320 × 740 runs with reduced motion. In one rendered frame the element had 42.75% as its top position, an actual top offset of 0.047 px and a translation for a previous position. With the default transition removed, all 25 comparison runs kept the prompts apart.
- With the fix in the stylesheet, 16 runs each changing the viewport height six times passed. The original mobile check passed four times. A new test with extra prompt information checks actual coordinates within one pixel of intended positions and separation and containment. All five runs passed across seven heights. The legacy layout uses a real visual viewport listener for the keyboard. Emulation checks resize behaviour only.
- Lint had 0 errors and 54 warnings. All 440 tests in 43 suites, the production build, the local release playthrough, 4 offline checks and 16 Chromium phone checks passed again.
- The 32 combined browser cases covering all 17 writing room flows, workplace activities and goals passed on rerun.

## 28 December 2026 · Festival relay

- All 448 tests in 44 suites passed. Lint reported 0 errors and 54 warnings. The production build precached 208 entries. The local release playthrough interpreted a Spanish order, selected a question about the missing detail and packed the matching tray.
- The eight relay unit checks cover all combinations of bits of information, both opening orders, the neutral screen in each direction and the link from each round to an existing mission. Each opening fits two actions. Only one action satisfies both details. A new deal changes at least one.
- All 17 activity browser checks and both guide checks passed. Played the six scenes in each language individually and with simulated handovers. Checked a request for confirmation, a wrong choice, another attempt, hidden text, the optional question in the player’s own words, returns to the speaker card, role changes, sound inspection and the absence of an individual grade.
- Inspected the menu and game at widths from 320 to 1,140 px. The 320 px test checks keyboard control, word focus and automated accessibility on the menu, both roles, handoff, action board and result. Confirmed text fallback without audio, a mid-round language change and revocation of a simulated microphone recording.
- Checked all 120 authored French and Spanish lines against the pronunciation and recording indexes. Compared all 11,083 existing clips byte for byte and decoded all 11,315 clips in 148 packs. Manual phoneme review found extra consonants in *chaises en cercle* and *chiffres en précisant*. Corrected them before rendering. Physical devices, real pairs of speakers, comprehension and retention still need separate evaluation.
- Both fresh journeys on 1053575 passed in 3.0 minutes, including the 48 regular missions and all practice cards.
- All four offline tests passed, including a C2 relay recording played without showing the transcript. All 17 Chromium phone checks passed, including a Spanish order using a follow-up question.

## 2026-12-28 · The Paper Bird with reduced motion

- Vercel deployments 8891904653 and 8891918302 succeeded for `1053575`. The [main run](https://github.com/RileyTheRiler/French-Game/actions/runs/52200907668) failed on five French story checks and passed 384 other browser checks. A successful build alone missed the interaction failure.
- Reproduced the timeout locally. With the pointer stationary near the lower edge of **Next**, hovering changed the top of the control from 464.078 px to 463.078 px and back. The target moved every frame. After the change, 12 successive frames had the same position. The new regression checks position and pointer contact over eight frames before clicking.
- Repeated the lower-edge check, the first affected A1 path and both phone layout checks three times each. All 12 passed. Both full course journeys on `0b012cd` passed in 3.0 minutes.
- All 30 checks in `e2e/storybook.spec.js` passed in 1.7 minutes, including every route in both languages and the pointer regression.

## 2026-12-28 · The French word check

- A clean archive of `1a45043` passed the production build, four offline tests and all 17 Chromium phone checks. Vercel deployments 8892360911 and 8892369530 succeeded for preview and production.
- Before the repair, the ninth word redirected to the French menu. Reproduced at 320 px with three matches out of nine. The old record included 570 game points and a starting level of three. No answer review was visible.
- Lint finished with 0 errors and 51 warnings. All 456 unit and component tests in 45 files passed. The production build precached 211 entries and passed the local release script, including a pass, the visible correction and the next word. All four offline tests and all 18 Chromium phone checks passed.
- Checked all 137 words for availability of a sentence, a clip of the word and a clip of the sentence. Also checked the four choices, the topic sampling and overlapping glosses, preserving reward bounds and all eight shortcuts. No empirical difficulty calibration was attempted.
- All 13 browser checks for recognition, goals, history and smoke passed. The four new cases passed three more times with new random samples. A repeat had caught an ambiguous selector for *croissant*, which is a sound button and an English option. The choices now form a named group. Verified keyboard response, audio without browser speech, word inspection and focus, 320 px layout, automated accessibility, a pass, a different choice, typed recall, retakes, a legacy record and explicit goal changes.

## 2026-12-28 · French Focus Training

- Both full course journeys on `c35030c` passed in 3.1 minutes. Vercel preview 8892438317 succeeded.
- On the old build, the mobile menu advertised 10 minutes and the running clock started at 120 seconds. Found an unnamed listening control, missing explanations, a permanent loading state on an invalid mode and an unsupported claim about concentration.
- All 461 unit and component tests in 46 files passed. Lint finished with 0 errors and 51 warnings. Production precached 214 entries. The local release check played a word and made a choice without browser speech. All 4 offline checks and 19 Chromium phone checks passed. Both empty-profile journeys passed in 3.0 minutes.
- All six Focus browser cases passed, then passed three more times each. Tested the 10 grammar items in a set, a dozen listening decisions, a word shown before answering, an audio failure, a paused clock, final answer credit, untimed play, early finish, a one-meaning deck and an invalid URL. Checked the old point amounts independently from achievements, the separate review histories and the new summary controls. Tested keyboard, 320 px layout and automated accessibility.
- All 16 browser checks for shared review and sentence controls passed. Repeated the two Daily Mix cases three times. Verified at 320, 380 and 1,024 px by inspecting the rendered pages.

## 2026-12-28 · Timing at the word panel

- [Main workflow 52204825581](https://github.com/RileyTheRiler/French-Game/actions/runs/52204825581) on `1a45043` verified the live revision and passed 51 cross-browser checks. Chromium had 406 first passes and one retry in Daily Mix waiting for **Resume**. All story and phone layout cases passed.
- Ten ordinary local reruns did not reproduce the timeout. A controlled delayed-paint test did reproduce the expiry. After 7 seconds of a 30-second game, we opened the word panel and advanced the clock 40 seconds in the same batch. The old implementation finished the game. With the fix, 23 seconds remain. The test resumes and runs to the expected end.
- All 12 repeated browser checks passed. They exercised pausing, inspection, timing out and resuming in Daily Mix, Focus and Sentence Builder. The Daily Mix check now also verifies the remaining seconds after inspection.

## 2026-12-28 · Focus release and two voices

- The final Focus build at `e1e4ffd` precached 214 entries and passed four offline and 19 Chromium phone checks. [Hosted run 52207779025](https://github.com/RileyTheRiler/French-Game/actions/runs/52207779025) verified production revision `e1e4ffd` and passed all 417 Chromium exercises and 57 cross-browser checks. No retries were reported.
- Confirmed the source archive checksums against the model release. The second-voice packs add 478,817 bytes. All 11,420 clips decoded from 150 packs with `scripts/audit-speech.py`. The 11,315 original clips and their indexes are unchanged. Tests check the full pack hash and offsets, the prompt and the different MP3 data for each speaker. We listened to the new clips and restricted the closest French pairs to A questions. No independent panel has rated the audio.
- On the new build, lint had zero errors and 51 warnings. All 469 unit tests in 49 files passed. The PWA precached 216 entries. The production preview passed the release script, all four offline scenarios and 20 Chromium phone checks. This includes resuming an interrupted download and playing both languages’ second voices offline.
- All 19 sound and guide scenarios passed. Tests compare hashes of actual played recordings in both languages and cover a 320 px layout, keyboard access, axe scans, slow replay, speaker selection, word inspection and no-answer rounds. Blocking B left both choices disabled until an explicit switch. In the first fallback test the simulated device offered a plain object for a native voice. Chromium rejected it. Using the default voice path instead passed three standalone repetitions and the combined run.
- These checks show that the game delivers the selected material. They cannot establish perceptual learning, naturalness or communication with a new speaker.
- Both fresh journeys passed in 4.2 minutes. Each reached Mentor, completed 24 missions, wrote all festival replies and practised every course card. Speaking comparisons remained ungraded.

## 2026-12-28 · Spelling in context

- Vercel preview 8893041453 and production 8893051384 deployed the preceding two-voice release at `fd26671`. [Hosted run 52210652834](https://github.com/RileyTheRiler/French-Game/actions/runs/52210652834) verified that revision on the public alias and passed all 423 Chromium and 60 compatibility checks.
- Examined the 240 typed course cards per language, including alternatives. Added explicit support for two French spellings allowed by the 1990 recommendations. The first course scan identified missing IPA for *coute* and *sure*. After adding both words, 152 focused tests passed. Examples, article use, accents, indirect questions, liaison and phrase translations received an editorial check. Independent bilingual review remains open.
- Added 62 French clips and 22 Spanish clips. All 11,504 clips in 151 packs decoded. Compared every previously indexed clip with `fd26671`. The two intentional replacements were *s’épuise* and its sentence. No indexed recording went missing. Checked the 32 additional linked recordings of *est* by ear and selected clearer endings and onsets for four. Compared three renderings of French *ui*. These checks address model delivery, without measuring perceptual learning.
- All 478 unit tests in 50 files passed. Lint had no errors and 51 warnings. The local production preview passed the release script, including a Spanish spelling revision and word inspection. The PWA precached 220 entries. All four offline tests and 21 Chromium phone checks passed. Both clean, unseeded journeys reached Mentor, completed 48 missions and all festival replies and practised every course card in 4.4 minutes.
- All 25 local browser scenarios covering sounds, spelling, delayed evidence and the guide passed. This includes typing and hearing every new message, microphone cleanup, model comparisons, clearing a delayed card, narrow screens and switching languages without keeping a draft. The phone test exposed missing text spaces between comparison words. We fixed those spaces, then initialized the audio counter missing from that test. The language switch passed three consecutive runs as well as the combined run.

## 2026-12-28 · Independent review materials

- [Review instructions](docs/VALIDATION.md) cover six offline forms. Confirmed 283 embedded files, including 210 contrast recordings, 36 message lines, 33 linked readings of *est* and four controls or individual words. The 33 include the existing *est allé* clip and 32 newly added links.
- The tests compare the content digest of each embedded MP3 with the separate coordinator key, check different speaker assignments across forms and verify that the sheets are blank. All 481 unit checks in 51 test files passed. Lint recorded 51 warnings and no errors.
- Managed Chromium blocked direct file navigation. Two runs loaded the full HTML into an offline 320 px browser document. Every clip started, the pages fit and no HTTP requests occurred. We also served a single review folder over loopback, played an embedded clip offline and checked its local credits link. No participants or responses were simulated.

## 2026-12-28 · Spanish word stress

- Vercel preview 8893427080 and production 8893440774 served the preceding spelling release at `970c6b5`. All 481 tests passed for that revision. On a fresh archive of the commit, npm installed 596 packages and the build matched the workspace output except for the expected release marker. A one-off local check covered 324 layouts and 81 automated accessibility scans of that build.
- The [Mexican Spanish comparison](docs/SPEECH.md#checking-spanish-word-stress) initially found 2,539 entries for 2,615 course word forms. Among the missing words, both *picnic* and *pícnic* appeared in related activities. eSpeak produced final stress for *picnic* and initial stress for *pícnic*. It also gave *Alex* a different stress from *Álex* in the same festival introduction.
- After the correction there are 2,614 distinct forms with 2,539 reference entries. The checker flagged 75 missing words and 86 broad sound differences, including position-dependent nasals, s voicing, adjacent s sounds and glide notation. Only 397 words could be compared for explicit primary stress with the same vowel sequence. *Prácticamente* was the sole stress flag. The panel shows stress on both the base and the suffix. This comparison does not measure linguistic accuracy.
- Decoded all 11,503 clip entries in 151 packs. The three old unaccented picnic entries left the catalog. The two replacement sentences now use the existing *pícnic* word clip for inspection. Of all other keys, exactly two changed, the alternate name and the alternate introduction. Their audio now matches the accented forms byte for byte. Checked both new sentences, the isolated noun and both name variants by ear.
- All 490 unit and component tests in 52 files passed. Lint reported 51 warnings and no errors. The local production build precached 220 entries, passed the release script, all four offline scenarios and 21 Chromium phone checks. All 66 targeted browser cases passed. The two new phone cases passed three consecutive runs after correcting a test that dismissed the dialog before playback had started.
- Both fresh journeys passed in 4.2 minutes. Each started empty, completed all 24 missions and their festival messages, travelled through every world stage and practised the complete core card bank.

## 2026-12-28 · Repeatable layout and listening checks

- `npm run test:layouts` passed 165 fresh page entries in 4.9 minutes. The suite exercised 660 layouts at 320 × 736, 568 × 320, 768 × 1024 and 1440 × 920. It covered all 14 practice modes, both starting screens, the six story levels, the 24 resident conversations, all festival relay and spelling scenes, six grammar topics in each language and every workplace activity. It found no horizontal overflow above one pixel, missing controls, unnamed buttons, failed requests or uncaught exceptions. At the two extreme widths 330 axe scans returned no violations under the selected WCAG 2.0 and 2.1 A/AA tags. These results apply to the entry screens and selected browser settings.
- The updated production check passed locally at 375 × 812 without device speech. It compared the MP3 bytes for the town recording and isolated noun with the Spanish course packs. A separate assertion checks /ˈpiknik/ and the underlined í.
- The six listening forms now contain 291 recordings. Both offline browser runs started every MP3 at a 320 px viewport. Also served the new Spanish form alone on loopback, played an MP3 offline and opened the local credits. The written key has three initial and three final stress targets among the six isolated Spanish words. No listener data were collected.
- All 491 tests in 52 files passed with the revised listening protocol. ESLint reported 51 existing warnings and no errors.

## 2026-12-28 · Delivery and upgrade checks

- [Spelling release run 52214064569](https://github.com/RileyTheRiler/French-Game/actions/runs/52214064569) passed 438 Chromium cases, four offline scenarios, 63 compatibility cases and the public-site checks. The next release, `d589bc0`, reached Vercel preview 8893768556 and production 8893780029. An independent archive installed 596 packages, reproduced all built files except the intended release marker and passed the updated unit suite.
- Tested the service worker change from `970c6b5` to `d589bc0` on one local origin. Started with empty storage, made one real response in each language and primed the original town conversation. The earlier word panel showed /pikˈnik/ both online and offline. After updating and using the revised packs, it showed /ˈpiknik/ online and offline. All eight played MP3s matched the expected sentence or isolated noun for their revision. Both language profiles were byte-for-byte unchanged and each resumed at the next object without a network connection.

## 2026-12-28 · Keyboard access to word sounds

- Counted Tab presses from the focused reading heading to the first response at 375 × 720, using all eight C2 items in the original order presented by each build. Matched by item ID, passage text and word count. This checks navigation cost, with no learner performance inference.

| Language | Item | Words | Previous Tab presses | New Tab presses |
| --- | --- | ---: | ---: | ---: |
| French | voice | 44 | 47 | 4 |
| French | translate | 50 | 53 | 4 |
| French | reviewer | 53 | 56 | 4 |
| French | mentor | 54 | 57 | 4 |
| Spanish | voice | 44 | 47 | 4 |
| Spanish | translate | 53 | 56 | 4 |
| Spanish | reviewer | 43 | 46 | 4 |
| Spanish | mentor | 54 | 57 | 4 |

- A floating guide obstructed text and controls on small screens. In the first inline version, pressing Next after leaving the word panel could move the control from y=576 to y=516 while the pointer was down. A phone tap after a keyboard action also missed its target. The legend now remains in flow for the same phrase. Five successive restaurant rounds advanced on the first click and five mixed keyboard/touch tests passed on a fresh production build.
- Confirmed in Chromium’s accessibility tree that a generic toolbar name replaced the visible model as the French shadowing heading. The updated heading and toolbar both expose the text. A browser regression now checks the accessible name. This is separate from testing with a physical screen reader.
- Six Chromium checks passed three times each. These include navigating all the words at 320, 568 and 1280 px, returning from the sound panel to the exact word, pointer hover, the control moving on blur and the accessible heading. A focused passage also passed the selected axe checks.
- The 92 targeted browser cases and both unseeded journeys passed. A clean archive of `6c551df` installed with `npm ci`, passed 494 tests in 52 suites and built the same assets as the working copy apart from the configured revision marker. Lint reported 51 warnings and no errors. The local release check, four offline tests and all 22 Chromium phone cases passed.
- The production build passed 165 route cases across four viewports, including 330 automated accessibility scans. A service worker update from `970c6b5` to `6c551df` retained both language profiles and delivered the expected audio bytes online and offline. An initial local reload exceeded the time limit while other suites were running. The repeat completed.
- The preceding live release `d589bc0` passed the [hosted](https://github.com/RileyTheRiler/French-Game/actions/runs/52216938299) production check, unit tests, 440 Chromium cases and four offline cases. One of 63 compatibility cases failed twice. WebKit phone closed while locating the answer word right after selecting the slower playback rate. No native crash trace was available. Verification of this transition is a release priority.

## 28 December · Speed changes during a recording

- Repeated the same four taps on the mobile Chromium profile with device speech disabled. All five baseline runs started four players for voice B, voice A, slow A and the second voice in the word panel. All 25 new runs started three players, reusing A from time zero at 0.62/0.92 of the original speed. All four plays started in each run. These are engineering checks, independent of the listening identification task.
- Eight new unit cases cover replays, superseded starts, release callbacks, changes of word, language, speaker or cache mode, a rejected repeat and a device fallback. All 502 tests in 53 suites passed. Lint had no errors and 51 warnings.
- The local build, release script, 28 listening and keyboard browser cases, four offline cases and 22 Chromium phone cases passed. The compatibility test now requires two normal starts, a slow take that reaches its end, and a fourth start at normal speed in the word inspector.
- Both 2.8-minute journeys from a fresh learner through all 24 missions and every practice card in each language passed on the built app.

## 28 December · French lexical comparison and audio

- [Review details](docs/FRENCH_SOUNDS.md) cover 3,629 forms against the pinned Lexique 3.83 table. There were 2,752 exact reading matches, 352 differences grouped by vowel rules, 19 further differences and 506 unlisted forms after the edits. These are counts of dictionary comparisons.
- Compared model inputs before and after the edit, checked the 13 changed French recordings by ear and confirmed all 7,080 other French A recordings are byte-identical. All 11,503 entries in 151 speech packs passed decoding and signal checks. The eight review forms contain 322 entries. The Chromium test opened each unlabelled HTML page with networking disabled, verified every audio start and found no horizontal overflow at 320 pixels. Independent human judgments are outstanding.
- Revision `fda1f73` passed 519 unit and component tests in 54 suites, with no lint errors and 51 warnings. The 25 targeted browser cases, four offline tests and 22 Chromium phone cases passed. The local release check matched the exact recordings of both French verb forms, the Spanish picnic exchange and its noun.
- An archive of `fda1f73` installed with `npm ci`, built identical assets apart from the revision marker and reproduced the dictionary summary and review materials. Preview `8894359831` succeeded.
- Installed the former production build `d589bc0` locally, answered one real prompt per language, cached *convaincre* and inspected the starter audio for the pear order. Updated the service worker at the same origin to `fda1f73`. The two MP3s matched each version’s expected bytes online and offline. Both language profiles remained byte-identical and resumed at the next item without uncaught errors.

## 28 December · Follow-up on the French sound guide

- The [hosted check for `5373108`](https://github.com/RileyTheRiler/French-Game/actions/runs/52222564658) passed 445 Chromium tests. Two tests of slower replay failed at the same assertion, including on both retries in each language. The remaining hosted stages, including WebKit and the public marker, did not run. Vercel reported success on production `8894417187`. The earlier local sweep of 165 screens, with 330 automated accessibility scans, passed.
- Reproduced both failures in local Chromium with device speech disabled. Each test required the player from the first call to be paused, even when it was the same player actively handling the second call. The replacement waits for playback to advance before requesting a replay. It checks a starting position under 50 ms, the rate 0.62 / 0.92, a single active blob recording and silence on navigation. Both passed.

## 28 December · Vocabulary feedback and alternate answers

- Compared the bilingual inventories including the check-in and both story paths. The 566 entries in each language aligned by identifier, level and activity. Each of the 204 choice items per language had distinct options with one keyed choice. This structural check cannot rule out a second reasonable reading.
- Matched all 19 ACL Anthology links across the player guide and two research notes with the catalogue. Eighteen records included abstracts. We used the author manuscript for Settles and Meeder. An identifier match checks the citation, not the strength of the evidence.
- Reproduced six false rejections in `5373108` on a phone layout. Each previously set the record to revisit. All six now count as correct. [Examples, sources and limitations](docs/VOCABULARY.md).
- With the built `ce8cc4b` app, entered every listed alternative in uppercase using decomposed accents and a final period. On 320 and 375 px layouts all 17 French and 78 Spanish variants earned credit. The displayed answer, ordered alternatives, exact played MP3 digest and profile record agreed with the catalogue for every case. No extra misses or horizontal overflow appeared. These known forms are regression cases. They cannot establish accuracy on unseen translations.
- Decoded all 11,635 audio clips. The 132 additions preserve the earlier recordings byte for byte. Checked the five generated catalogues with and without the usage notes. They matched. [French reference results](docs/FRENCH_SOUNDS.md) cover 3,637 forms. The Spanish comparison covered 2,584 of 2,662 forms, with 91 broad transcription differences and one stress difference among 404 comparable forms. The remaining stress difference is the secondary stress of *prácticamente*.
- Lint reported no errors and 51 warnings. All 530 unit and component tests in 55 suites passed. The first wider exercise run found two inspectable copies of *sure* in a spelling correction. The test now specifically checks the one in the spelling note. All 63 focused browser tests, 22 Chromium phone checks and four offline tests passed.
- A clean archive of `ce8cc4b` installed with `npm ci` and generated identical assets except the release marker. Both dictionary checks and all eight listening forms reproduced. The local release test now plays both Spanish forms *una lítote* and *una litote* from the mission screen and checks their MP3s and stressed vowels. Updating the service worker from `d589bc0` retained both language profiles byte for byte. The inspected clips played with the expected digests online and offline.
- The French journey passed on the first run. On the first Spanish run, Chromium located the B1 start button but timed out after ten seconds waiting for it to be stable. A new Spanish journey with progress logging passed every mission, delivery and card in 3.4 minutes on the clean production build. Ten starts per B1 mission at 360 × 760 px split between clicks and taps all passed. Across six frames per start the target stayed still after font loading, its centre was unobscured and each first card appeared within 226 ms of the action. The original cause remains unconfirmed.

## 28 December · Checking independent translation review

- The screen sweep of `ce8cc4b` passed 165 entry points at four viewport sizes and 330 automated accessibility scans. Both full journeys passed together in 3.9 minutes after sharing the article cue with the review sheets. Neither course was given progress or an unlocked stage.
- A clean archive of `33bd3b2` passed `npm ci`, production build, generation of the two review kits and all 535 unit and component tests across 56 files. Lint reported no errors and 51 warnings. The 12 empty translation sheets reported 144 skipped items per language, with zero judged responses.
- Fed the reviewer utility uppercased, decomposed and punctuated examples of all 161 French and 222 Spanish accepted forms. All matched. Separately, deliberately inconsistent synthetic ratings produced two expected disagreements. Automated checks also cover missing prompts, mixed versions, a changed cue, invalid judgment labels, unsafe lengths, blank replies, no raw replies in the results and keeping the answer key separate. These checks use test fixtures and provide no human ratings.
- Tested the update from the `fda1f73` app to `33bd3b2` through an installed service worker. The original course rejected *una litote* after a real first response in each language. The updated course retained both profiles byte for byte before another attempt, accepted the new form in Revisit mistakes, kept the original miss for a later review and played the correct MP3. Comparing without scoring after going offline played the same recording and added one guided attempt. The French record was unchanged.

## 28 December · Public vocabulary release

Vercel shipped `f0538f3` to production in deployment `8894963418`. The [hosted workflow](https://github.com/RileyTheRiler/French-Game/actions/runs/52227348901) passed all 454 main browser cases and the mobile checks on the live release. Of 66 compatibility cases, 65 passed on the first attempt. WebKit phone reached the final language-switch and reload step in the first case, missed the Toddler heading within the timeout and passed on retry. The earlier audio replay assertion and WebKit contrast round passed.

A local run of all 454 cases passed without retries. Both full courses passed on the clean production build. The 13 usage notes contained 72 inspectable words and 269 spelling groups, including 13 silent groups. Separate mobile taps and desktop pointer checks passed. In one earlier mixed-input attempt the sound tip was unavailable. Repeating mixed inputs on the same form 40 times did not reproduce that failure.

## 28 December · Spanish vowels and the river trip

- In `babfed4`, compared 4,416 Spanish keys and the exact MP3 ranges before and after the pronunciation changes. Replaced 104 individual words and 207 longer clips. The remaining 4,105 were byte-identical. Listened through all 311 replacements and the six new lines of dialogue plus the new isolated word. Synthetic voices can still sound unnatural. Independent listener judgments remain open.
- In `d1cf101`, all previous keys and corrected bytes survived the seven additions. The decoder checked 11,642 entries in 153 packs across both languages and both voice settings. The [Mexican Spanish reference](docs/SPEECH.md#checking-spanish-word-stress) covered 2,585 of 2,663 word forms. It flagged 78 missing entries and 91 differences in the broad sound comparison. Of 404 comparable stress markings, one differed on the secondary stress of *prácticamente*. These counts describe the comparison. They cannot establish a pronunciation score.
- Five Python checks, lint with 0 errors and 51 warnings, 538 unit and component tests in 57 files, 22 targeted browser tests and the local release check passed. A clean archive installed 596 packages, reproduced the build assets apart from the revision marker, generated both review kits and passed the same 538 tests. Tested 348 embedded recordings in ten separate forms with offline playback in a browser document.
- Repeated 60 immediate language switches and reloads after growing from Baby to Toddler in French. Chromium phone emulation restored the correct heading and selected language every time. Both local records stayed byte-identical. This does not identify the cause of the earlier WebKit timeout. The compatibility check now examines the saved choice separately before checking the rendered stage.
- All four offline tests passed, including a failed download followed by a resume and playback of *barrio* and *¿Cómo llego al río?*. Upgraded an installed service worker from `33bd3b2` to `d1cf101` after a real answer in each language and a full Spanish download. Checked the MP3 bytes for *desafío* and a starter prompt before and after, online and offline. After saving the new audio, the cache had all 58 optional files and zero obsolete Spanish packs. It played the new town reply offline and the same two learner records reopened without a byte changing.
- All 23 Chromium phone compatibility cases passed, including the immediate reload and the new touch controls. Two unseeded journeys passed in 4.6 minutes. Each completed the 24 missions and the festival replies, grew the character to Mentor, travelled, delivered and practised every course card across A1–C2. The Vercel preview for `d1cf101` completed in deployment `8895483759`.
- In separate 320 px touch and 1,280 px pointer runs on the production build, opened all 44 word and syllable controls across three stops. For each run, 162 spelling groups matched the written forms, including the silent h of *hasta*. Verified the inspector, individual tips, exact MP3 digests and complete English support. No uncaught errors or learner entries were created.

## 28 December · Public release before the growth revision

Vercel shipped `acf025c` as `8895568743`. All 456 local browser tests passed without retries. The [hosted workflow](https://github.com/RileyTheRiler/French-Game/actions/runs/52232704422) passed 456 browser checks, 69 compatibility checks including the earlier WebKit reload, the offline tests and the mobile production verification. Local layout checks passed 165 entry points at four sizes and 330 automated accessibility scans.

## 28 December · Gradual development model

The first 41 targeted checks passed across growth, profiles, courses and The Paper Bird. They cover early recognition, the order of the 24 turns before school, practice in higher bands, repeated and assisted replies, malformed records and retention of older unlocks. The complete browser journey subsequently exercised the same cases with the new scenes.

- The four focused scene and sound suites passed 119 checks. The new dialogue includes 18 scenes and 72 prompts in each language. All 12,220 clips decoded. Compared every pre-existing main voice entry against its prior MP3 bytes. All 7,114 French and 4,423 Spanish entries matched. Spot-listened to early scenes, the kite questions and selected French words. This is a technical and editorial check, with external speaker review still open.

- Integration build at the first playable iteration passed 590 unit tests and the local release check. ESLint reported 51 inherited warnings, no errors. Thirteen browser checks for the world, map and placement passed, as did four checks combining both stories with local missions and five checks for the new controls. Both empty-profile journeys passed in 4 minutes, including all 144 kite turns, local missions, deliveries and practice cards. Checked 320 px on touch with reduced motion, normal motion on desktop, keyboard focus, a failed audio request, missing microphone, language changes and assisted replay.

- After reviewing the 12-, 18- and 24-month reports, changed the first five pictures, French pointing exchange and a Spanish reply. The optional Wordbank check passed for 16 receptive/expressive items at 12 months, 15 production items at 18 and 24 months and the Spanish combining flag at three ages. All 124 focused content and sound tests passed and the revised 12,219 clips decoded. Eight phone, sound and growth tests passed, including preservation of a chosen practice level after first steps.

## 28 December · Movement and connected speech

- Before revising speech, 600 tests in 62 files passed. ESLint reported 51 inherited warnings and zero errors. Seven browser checks passed for the park and evidence guide. Reviewed all 21 actions visually, including the kneeling, cycling and tram poses. Both journeys passed from a blank profile in 5.2 minutes. Four installed-app tests passed, including hearing and reopening a kite scene and hearing the park with both the network and device speech off. All 24 Chromium phone checks passed.
- Listened through all 42 park prompts. Compared 68 primary Spanish recordings at a boundary after *i* and 12 French recordings containing *parce*. A synthesis marker could generate an extra consonant in *mi osito* or *aquí está*. Compared the replacement takes, including the /p/ after *saute*, and checked the bakery order with two different lead-ins. Six Python renderer checks passed. Verified byte changes were confined to the 69 intended lines. Sixty of these replaced earlier material. With 645 new entries since `acf025c`, all 12,287 recordings decoded and 73 coverage checks passed. These checks do not certify naturalness, regional fit or age equivalence.

- Built both `acf025c` and the candidate. A local Chromium upgrade rehearsal started with a French toddler and two Spanish playroom turns, then saved both entire audio packs. The first run navigated again before awaiting the worker update and retained the old bundle. After awaiting the update, the new interface kept both profiles byte-for-byte, opened the bakery in French and offered water as the next Spanish picture. Saving the two new packs replaced obsolete files. SHA checks covered all 95 French and 64 Spanish primary packs. With network and speech synthesis disabled, resumed a French scene and reached the Spanish bakery. The new Spanish opening matched the expected MP3. All previous answer records were intact.

- At `d1c42f1`, Vercel preview `8909317388` succeeded. An archive installed from the lock file and produced a matching build apart from its revision file. The build, six Python checks, all 600 unit and component tests and the mobile release rehearsal passed. All 171 route checks passed at four widths with 342 automated accessibility scans.

- First picnic pass. Two tests exposed a rejected *5pm* and an invalid nullable profile returning null rather than a boolean. Updated recognition and validation. All 91 focused profile, message, course sound and pronunciation checks passed. Verified 7,437 French and 4,745 Spanish main recordings unchanged, then spot-checked the 59 additions by ear and decoded the full 12,346 clips. Candidate use of an unauthored reply never updates the practice history.

- With the picnic interface, 614 tests across 64 files passed, including both paths, changes to a plan and second-speaker repairs. Lint retained the earlier 51 warnings and zero errors. All 14 focused browser tests passed. They included both French and both Spanish endings, retries, keyboard, touch, word inspection, power to change a plan and verification of the full saved object. The revised mobile release check passed locally, including three exact Spanish picnic takes. Four installed-app tests passed with both languages’ follow-ups offline.

## 28 December · One word across the story

- The isolated `d1c42f1` archive passed 466/466 Chromium checks without retries. The first picnic preview at `fca7eb0` succeeded on Vercel as `8910050975`.
- Reproduced the five pinned Wordbank inputs and caregiver-report summary checks with `scripts/check-development.py --github`. Checked each checklist size and the reports with zero or over half marked for six language and age combinations. The samples cannot establish age equivalence.
- All 59 targeted growth checks passed. The journal waits for two encounters, distinguishes different activities, hides the later note and preserves a profile after replay. A check-in alone provides no fictional answer history. All 12 initial Chromium checks of the journal, earlier growth scenes and the picnic passed. Inspected full and partial histories at 1,350, 370 and 320 CSS pixels.

- Lint finished with 51 inherited warnings and zero errors. All 618 unit and component checks across 65 files passed. The build generated the worker and passed the mobile release rehearsal, including production-format audio checks. All seven picnic and word-history browser checks passed after the repair. On the 320-pixel phone, tried a full 180-character draft, replaced it with a phrase, composed the plan and later edited Sam’s correction by hand before adding another phrase. The two profiles remained separate.
- Rehearsed the upgrade again from `acf025c` with the final journal and picnic. Verified byte-identical profiles before new answers, digest checks on all 95 French and 64 Spanish main audio packs, and playback and progress with no network or device speech engine.

## 28 December · Public release with Lina’s picnic

At `94e0151` Vercel completed preview `8910287004` and production `8910306291`. The [hosted workflow](https://github.com/RileyTheRiler/French-Game/actions/runs/52353152633) passed. The browser summaries report 473 Chromium checks and 75 compatibility checks in Chromium, WebKit and Firefox. The live mobile check verified the production revision and played both courses, including exact recordings in the park and at the picnic.

The local archive installed with `npm ci` and reproduced the build apart from its revision marker. It passed 618 unit and component checks. Both course journeys passed from empty profiles, covering all 960 core cards, 48 missions and the delivery routes. All four offline tests, 173 route checks at four widths and 25 local Chromium phone checks passed. The suite included 346 automated accessibility scans across 320- and 1,440-pixel layouts.

## 28 December · Planning phrases and repairs

The first set of 64 extra French and Spanish examples combined 16 arrangements per language with both valid bookings. Of those, 44 prompted clarification in `94e0151`. For example, the limited grammar did not know *Je t’attends* and *Nos juntamos*. The first test run reproduced four failures across the two languages. After adding common phrases and parsing explicit contrasts, all 26 focused checks passed. The same 64 examples now reach the intended confirmation step. A separate set of 3,200 combinations of previously supported wording kept both details. All 4,000 generated ambiguity cases requested clarification. These are repeated combinations of templates. The counts measure checks on authored material, with no claim about coverage of spontaneous speech.

All seven focused browser scenarios passed, including 320-pixel touch input, word inspection and changes of plan. In the two new cases the learner types a complete arrangement, changes the booking, then rejects both possible values in a reply to Sam. The app asks for just the right time or place and preserves the draft for editing. A clear revision resolves the visit. The saved objects contain the venue and completion flag, with no learner text or extra practice result. All four installed-app tests passed with the revised French and Spanish plans and corrections offline. The focused lint check was clean.

## 28 December · Replies in production

At `8d68070` Vercel completed preview `8910947590` and production `8910980367`. The [main checks](https://github.com/RileyTheRiler/French-Game/actions/runs/52358467098) passed, including 475 Chromium browser tests, four offline scenarios and 75 compatibility tests across Chromium and WebKit phone settings and desktop Firefox. The public mobile check matched the release identifier and played the revised conversation, including the recordings. A clean archive reproduced the build, passed all 630 unit and component tests and matched the primary build byte for byte with the same revision marker. The local layout run passed all 173 route and language cases at four widths and included 346 automatic accessibility scans.

A local upgrade from `94e0151` kept unfinished pickups for the two different plans and progress in the French bakery and Spanish playroom. After the worker updated, both corrections worked offline. Only the settlement flag changed on each saved plan. A separate local run of all 473 browser checks on `94e0151` also passed.

## 28 December · Recognition and production of the first words

With the five pinned files, `scripts/check-development.py --github` matched all 16 journal entries to the named items at 12 months. It separately counted the rows with both flags and verified the six production counts for the ball at 18, 24 and 30 months. These are aggregate caregiver reports. They cannot establish an age for any particular sentence.

The first browser check of the return trip to the playroom timed out. Both the report and the answer used a button named “ball” during navigation. Named report controls separately and scoped the match to the first words game. The two short articles also had small touch targets, so made word controls in the chart at least 40 CSS pixels wide and high. Checked both languages at 320, 375, 568, 601, 768 and 1,360 CSS pixels, with the panel expanded. Six scans using axe at the smallest, landscape and largest sizes reported no violations of the selected rules.

All 21 focused browser scenarios passed after the repair. All 634 unit and component checks across 67 files passed. The build, release rehearsal and lint passed, with 51 inherited warnings. The rehearsal checked the apple in Spanish and book in French against both the expected counts and the recorded bytes. After a local upgrade from `8d68070`, all 16 recordings matched their checksums offline with device speech disabled. Each language’s saved data was byte-identical before and after the guide. Sam’s follow-up could still be completed in either language, and the two earlier journeys resumed with zero browser errors.

The revised local Chromium phone run passed all 26 checks. The new one taps the same book in both languages and opens its sounds before starting in the Spanish playroom. All five PWA checks passed. The starter installation played every picture label in both samples with no network or device speech engine.

## 28 December · First words in production

At `480480f` Vercel completed preview `8911544574` and production `8911563350`. The [main checks](https://github.com/RileyTheRiler/French-Game/actions/runs/52363274813) passed with 477 Chromium scenarios, five offline tests, 78 compatibility checks and the public mobile rehearsal. The release step verified the commit at the public address. Both local journeys passed, including 960 course cards and 48 missions. All 173 layout cases passed at four widths.

A local update from `8d68070` kept separate progress in the French bakery and Spanish playroom. With the browser offline and device speech disabled, all 16 picture labels played the expected clips. Neither profile changed while inspecting the reports. Both unfinished plans resumed. Completing each pickup changed only the corresponding completion flag.

## 28 December · French /j/ and /l/

The inspector for *soleil* assigned /j/ to **l**. The first 43 focused checks reproduced 34 differences in the groups, models or notes. After the repair all 44 checks passed, including a new case for *e-mail*, *emails* and exceptions. Seven more checks cover the six pairs, their recorded sentences and the two uses of *work*. All 685 unit and component tests across 69 files passed. Lint reported zero errors and 51 existing warnings.

- The [Lexique check](docs/FRENCH_SOUNDS.md#why-soleil-ends-in-j) compared the same 2,504 forms on both builds. A whole-word IPA match improved from 38 to 1,693. Many spellings share a stem and the material guided the changes. No claim about human speech follows from this.
- For 3,735 distinct French forms in the speech catalogue, 38 letter groupings and 60 sets of notes changed. Isolated IPA and source classifications remained identical. The French dictionary selection is reproducible with the pinned `ipa-dict@1.0.3` input. Both languages retained the same audio. I reviewed the twelve words and seven sentence clips by ear. This does not substitute for regional speaker review.
- The Spanish comparison covered 2,689 of 2,770 forms. There were 92 sound differences and one difference among 424 stress comparisons. The inspector explains the two stresses in *prácticamente*. See [speech decisions](docs/SPEECH.md).
- The first release rehearsal found two occurrences of *soleil* after the example opened. The test now selects the standalone word explicitly. The local release check passed, including audio byte comparisons for both words and the sentence.
- A local installation saved the French audio pack before upgrading from `480480f`. The word *soleil* changed from **s o l ei l** to **s o l e il**. With the connection and device voice off, all 19 clips in the exercise and the 16 picture labels matched the expected files. Both profiles stayed byte-identical while inspecting and playing. The two pickups could still be completed and earlier growth turns resumed with no browser errors.
- All 24 focused browser checks passed, including the French pair sequence, the Spanish vowel scenes, a missing audio device, hover, keyboard use and a 320-pixel touch viewport. In the production build, all six pairs with the example open fitted at widths of 320, 390, 568, 768, 922 and 1,360 pixels. Nine additional automated accessibility scans found no violations in the selected states. All five local offline scenarios and 27 Chromium phone checks passed.

## 28 December · French sound pairs in production

Revision `fc2b794` passed Vercel preview `8912179569` and production `8912204343`. The [hosted job](https://github.com/RileyTheRiler/French-Game/actions/runs/52368508043) passed 480 Chromium tests, the offline flows and 81 compatibility tests. It exercised the public build from the French playroom through Spanish and back. The French pair checks compared the recording digests for *soleil*, *bouteille* and *Le soleil est jaune.*

## 28 December · Comparing story replies

A player could type *Yo quiero agua*, receive credit and then see *Quiero agua.* labelled as their own line. We checked the list before and after the edit. The same 16 French and 26 Spanish alternatives remain usable in the same 33 turns. The new notes, matching and recordings all use the same examples. The earlier order of the speech catalogue is preserved, including three words that the French spelling activity uses from later batches.

- All 693 unit and component tests passed across 70 files. This includes matching alternative requests with different spacing, case, punctuation, apostrophes and combining accents. The 42 authored alternatives exercise known paths. They cannot establish how many replies by other people will work.
- The production build and local mobile verification passed. The Spanish path uses the normal playroom, reaches the request for water in **My turn** and checks exact audio for both wordings and the caregiver’s response.
- All 12,397 audio entries decoded and passed the level check. We listened to the 51 new clips and compared retakes. Five previously released clips were replaced and 12,236 primary recordings stayed byte-identical. Seven tests passed for the Spanish renderer. Both primary voices and the supplied speakers in the listening comparisons are synthetic.
- In the built game, all 42 alternatives were submitted and checked at six viewport sizes. The test matched 102 playbacks by file digest, checked word controls at 233 positions, compared both feedback paths with the saved story record and ran 11 automated accessibility scans. A screenshot revealed an incorrect stage announcement for a player who had chosen to start later.
- A browser regression reproduced **New stage · Mentor** when an existing Mentor visited the first request. The test passed once the story distinguished an earlier chapter from an actual stage change. All 11 focused tests passed, including a real transition from preschool to childhood, a replay, two languages, an accent retry, touch input and keyboard use. The mobile device test needed a more specific locator because both the playroom and childhood have review sections. After narrowing it to the relevant chapter, all 28 Chromium phone checks passed.
- All five installed-app tests passed. A separate local update rehearsal started from `fc2b794` with both audio downloads, a French greeting, two Spanish playroom turns and two different unfinished pickup plans. The new version fetched three French and five Spanish packs after **Save audio** and retired two and four respectively. Both saves stayed byte-identical. With the network and device speech off, all 16 picture labels and 19 French ending examples played the expected files. Each pickup changed only its completion flag. Both stories resumed and played the correct French and Spanish requests.
- These are engineering checks. [Reviewing the age fit and wording](docs/VALIDATION.md#reviewing-age-and-wording) still requires independent people familiar with the language variety and context.

## 2026-12-28 · Independent practice decisions

The previous production revision `c6da968` passed [run 52377099902](https://github.com/RileyTheRiler/French-Game/actions/runs/52377099902). Vercel reported a successful preview (8913172917) and production deployment (8913250991). The public check verified the served revision and exercised both languages.

- Six regression tests failed before the change. The model now passes 74 checks across five related suites. In the complete run, 723 unit and component tests passed across 71 files. ESLint found no errors and 51 existing warnings.
- Four new Chromium tests exercised both languages. The first browser run caught an old explanation appearing beside the next one. Giving the explanation a separate key fixed the issue. After answering, the test checks which reason remains.
- The production build and local release check passed. The release check now misses three separate B1 French corrections using the public controls. It follows the A2 suggestion and then chooses a B1-only round.
- All 29 Chromium phone checks and six installed-app checks passed. Seven states at six viewport sizes produced 42 clean layout checks on the build. Fourteen automated accessibility scans reported no violations for the tested rules. Screen reader use and physical devices still need people to check them.
- A separate upgrade rehearsal installed `c6da968` and saved both audio packs, two incomplete plans and three missed corrections per language. The first script expected a download button even though both packs were current. The corrected script confirmed zero replacements. Offline, a French B1 profile offered A2 corrections and Spanish B2 offered B1. Both one-level rounds opened without changing the saved profiles. Both plans could be completed. The playroom, French sound pairs and both versions of the request for water still played offline with no browser errors.

These tests show that the chosen practice rules run as intended. They cannot tell us whether an easier question at this point helps a learner transfer the pattern to a new task.

## 2026-12-29 · Mixed practice in production and two pages in the garden

Revision `9d81f86` passed [run 52410498518](https://github.com/RileyTheRiler/French-Game/actions/runs/52410498518). Vercel preview 8917272702 and production 8917319258 succeeded. Hosted checks covered 488 Chromium cases, six offline tests, a mobile visit to the served revision and 87 compatibility cases across Chromium and WebKit phones and Firefox desktop. On a clean local build, both course journeys passed all 48 missions and 960 cards. All 173 layout tests passed.

### Sticker book checks before publication

- 802 unit and component checks passed in 73 files. The 79 new checks exercise full messages and 203 pairs of shuffled pictures, among other cases. The first language run missed *Ponla encima del banco.* The fix handles that contraction without losing *de la banca*. A question, a bare rejection or an unsupported line leaves the sticker in hand. The examples are authored tests, so they cannot determine recall or precision for spontaneous replies.
- Four Chromium cases passed in French and Spanish on the development server. They cover editable drafts, keyboard controls, word inspection, comparing a misplaced sticker, the two roles, questions about a different object, an all-text path and language switching. A phone review found part of the portrait over the question. The portrait is now clipped and the short-screen layout keeps the answer field visible. Text view stays open across both pages.
- A separate screen check covered twelve states in each language at eleven sizes. It found no horizontal overflow or overlapping location buttons in 264 checks. The 48 automated scans at 320 and 1,280 pixels reported no violations for their selected accessibility rules. A real assistive technology user may find other issues.
- The production build and local release script passed, including recording comparisons for both pages and languages. All 30 Chromium phone tests and seven offline tests passed. The installed-app test compares bytes for each required sticker line, word and contextual clip before listening with the network and system voice disabled.
- The 24 new French and 16 new Spanish clips were auditioned in groups. The French bench contrasts were also checked at a slower speed. All 12,437 entries decoded. Byte comparison showed no changes to the pre-existing primary recordings. These are synthetic models awaiting independent speaker review.
- An offline rehearsal upgraded an installed copy of `9d81f86` with two existing histories, audio saves and unfinished picnic plans. One pack per language was replaced. Both languages could complete the sticker activity using the exact expected audio. The two profile strings were unchanged. Both picnic plans could still be completed and there were no browser errors.

The browser exercises use software-simulated phone viewports and inputs. They do not establish installation on physical devices, linguistic accuracy in every dialect or learning gains.

## 2026-12-29 · Sticker book in production

Revision `7c5ca0e` reached Vercel preview 8917736261 and production 8917800405. [Run 52414740709](https://github.com/RileyTheRiler/French-Game/actions/runs/52414740709) passed all 492 Chromium checks, seven offline checks and a mobile playthrough of the deployed revision. The compatibility job ended with 89 of 90 passing. WebKit phone stalled on the first slow sticker clue. Separate local tests passed all 175 layout cases and both full course journeys.

### Touch playback investigation

[Three repeated flows](https://github.com/RileyTheRiler/French-Game/actions/runs/52419301129) reproduced two stalls in nine trials on the previous WebKit. On the failing attempts, the audio load started and metadata never arrived. Adding a [virtual audio output](https://github.com/RileyTheRiler/French-Game/actions/runs/52419844154) did not prevent this. In separate builds, setting the speed on [metadata](https://github.com/RileyTheRiler/French-Game/actions/runs/52420552437) and on [playback](https://github.com/RileyTheRiler/French-Game/actions/runs/52421106930) still left stalls.

On the current Playwright WebKit 27.2 build, the original player passed [15 checks with event logging](https://github.com/RileyTheRiler/French-Game/actions/runs/52421245062). With recording diagnostics and retries off, [30 of 30 repetitions passed](https://github.com/RileyTheRiler/French-Game/actions/runs/52421685535). Each group of ten covered a different flow involving the sticker game, the two voices or the French word panel. The experiments ran on a QA branch. Only the dev dependency update is required for the new WebKit. This leaves older WebKit and actual phones unverified.

## 2026-12-29 · Inspecting words in context

- Built `8da0276` from an empty directory using `git archive` and `npm ci`. Compared the full output with the working build, excluding the revision marker. The outputs matched. Lint reported 51 warnings and zero errors. All 862 tests in 76 files and all 18 Python tests passed. The local release check played both languages and checked audio bytes in the built app.
- The [French reference check](docs/FRENCH_SOUNDS.md) counted 2,837 identical isolated forms, 363 vowel differences, 15 other differences and 524 forms absent from Lexique 3.83. The Spanish IPA Dict check covered 2,694 of 2,775 forms. It identified 92 differences in sounds and a stress difference for *prácticamente* among 424 comparable stress marks. The guide retains both stresses there. Differences warrant review, especially where an editorial convention can change meaning.
- Both Silabeador settings agreed with 709 displayed Spanish syllable divisions after four corrections involving sc and xc. The two settings disagreed for 28 of the 2,775 single-word entries. Those words receive no division. This is a comparison on the development data. It cannot estimate accuracy for new words.
- All 12,486 audio entries decoded. The primary voice changed for 39 French clips and nine Spanish clips. There were 49 new French clips. The other 7,473 French and 4,811 Spanish recordings and both sets of second-voice examples were byte-identical. A second pack run reproduced the index. Existing downloads could reuse 70 of 96 French and 59 of 65 Spanish primary files.
- A screen check covered 207 states across nine viewport sizes between 320 and 1,440 pixels. The 33 automated accessibility scans found no violations of the selected rules. The check looked at the inspector, tapped vowel groups, long words and the word panel inside example phrases. It cannot replace manual screen-reader testing.
- Checked all 412 synthetic examples in 14 standalone listening forms offline at 320 pixels. The four new forms separate isolated words from phrases. The print check covered all codes and empty first-response fields for the listening forms and 12 vocabulary forms. No listener results have been collected.
- The seven installed-app cases passed on Chromium. An upgrade from `7c5ca0e` installed one changed starter pack and refreshed 25 optional French and six optional Spanish files. An offline check compared the exact bytes for 22 selected examples. Both profiles and unfinished plans survived. The two sticker games, six French sound pairs, story comparisons, adaptive and fixed practice and both unfinished picnic plans worked offline without browser errors.

## 2026-12-29 · Pronunciation release in production

Revision `3c54acc` reached Vercel preview 8918785921 and production 8919073183. [Run 52425511673](https://github.com/RileyTheRiler/French-Game/actions/runs/52425511673) passed all 497 Chromium checks, seven offline checks, the public mobile playthrough and all 93 compatibility cases across Chromium phone, WebKit phone and Firefox desktop. The deployed revision and selected recording bytes matched the source. Local checks also passed all 175 layout cases and the two full journeys through 48 missions and 960 cards.

## 2026-12-29 · One phone and two players

- Unpacked the application at `68f5bc2` into a clean directory and installed from the lockfile. The build, 887 tests in 79 files and 18 Python speech tests passed. ESLint reported no errors and 51 inherited warnings. The release script checked the built app on a second local port, including the new partner exchange and exact recordings in French and Spanish.
- Nine targeted browser checks covered the two sticker games. The new checks exercised both roles, private clues, text view, audio, keyboard, changes of language, restarting and comparing without a guess. The exercise left the saved profiles unchanged. All 32 local Chromium phone and eight offline installation cases passed.
- Across both languages, checked 16 states at 11 viewport sizes from 320 to 1,440 pixels. The final 352 screen checks and 32 automated accessibility scans reported no issues under the selected rules. Earlier checks prompted a larger tap area and a keyboard shortcut to the numbered spots. A separate test script needed its locator updated for the new handoff.
- Generated [32 private sheets](docs/PARTNERS.md) in both HTML and PDF. Verified 160 offline layouts at five widths and 32 automated accessibility scans. Checked 64 illustrations, descriptions and the separate key, 640 initially empty radio controls, the independence of first and final responses and the reset. An early market picture clipped part of the bear. After correction each sheet fit on one A4 page. These are empty materials. No one has taken part in the exercise.

### Updating from an earlier installation

On one temporary loopback address, an earlier build saved a different activity level, scheduled correction and unfinished pickup per language and both downloads. The next build took control on the same origin. With network access and device speech disabled, the partner activity played the expected recordings. Completing Sam’s two requests changed only the corresponding pickup completion flags. The earlier records, scheduling data and other language were preserved.

The upgrade from `3c54acc` needed no new speech packs. Starting from `7c5ca0e` required 32 new packs and reused every unchanged download. The test rejected an attempt with identical application bundles. Earlier checks had two testing issues, loading two installations of Playwright at once and relying on a short fixed timeout during an update. The [repeatable check](scripts/verify-update.mjs) uses one installation and waits for the correct entry script. A separate offline run exercised both four-turn albums including a mix-up and a skipped guess, checked 22 recordings, and resumed both plans without browser errors.

Automated checks cannot judge a partner’s speech, establish a child’s developmental age, establish learning gains or replace physical phones and people using assistive technology.

### Course regression checks

All 501 local Chromium browser cases passed with two workers, no retries and a separate development port. All 177 route and language cases passed at 320 × 736, 568 × 320, 768 × 1,024 and 1,440 × 920, including 354 scans for selected accessibility rules. Both complete course journeys began with blank profiles, finished all 48 missions, travelled, delivered parcels and exercised all 960 core cards across A1–C2. The suites overlap. The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) separately verifies the deployed revision and plays on the public address.

### Partner release on the public site

Revision `ed79857` deployed to Vercel preview 8919563430 and production 8919608698. [Run 52430163777](https://github.com/RileyTheRiler/French-Game/actions/runs/52430163777) passed 501 Chromium tests, eight offline cases, the public mobile playthrough and all 96 compatibility cases across Chromium phone, WebKit phone and Firefox desktop. The installed update from `3c54acc` kept both profiles and used the saved speech packs.

## 2026-12-29 · Larger type and wider spacing

- The [four narrow-screen cases](e2e/text-size.spec.js) and [accent editing case](compatibility/play.spec.js) all failed on the previous production build (`ed79857`) and passed on the clean build of `ce41962`. On a 320-pixel viewport the old answer form reached 508 pixels and Check started at 368 pixels. On the revised screen Check starts at 29 pixels on the next line and the page fits. The chapter label, both first-word prompts and desktop header also failed independent checks on the old build.
- Tested the production build in Chromium on 40 starting routes in both languages with 14 combinations of viewport, text size and spacing. These included doubled root text, 1.5 line height, 2em paragraph margins, .12em letter spacing and .16em word spacing. All 1,120 screens passed the selected width and clipping checks. All 279 header combinations passed at 31 widths from 320 through 1,680 pixels. These counts describe screen states, not different activities.
- Checked all 16 first-word prompts at 12 sizes, tapped a toy for each, edited and submitted ten accented responses across five activities and changed chapters in both languages. Repeated the two-player game with both text overrides across 352 screens and 32 automated accessibility scans. No browser errors or violations of the tested rules were observed.
- A clean `npm ci` and build passed. Installing that build over `ed79857` on the same origin preserved both profiles, the scheduled reviews, unfinished plans and exact audio offline. No saved speech pack was fetched again.

### Word navigation and the private sheets

Moving from *un* to *oiseau* on a 320-pixel screen with doubled text and increased spacing reproduced a 51-pixel sideways scroll. The old panel also kept its vertical position, hiding the spelling and phoneme tiles. The new [touch test](compatibility/play.spec.js) failed on that build and passed with the fix. A focused pass across two C2 passages checked 128 panel states, including tall and wide screens and forward moves after scrolling. All sampled words started at the top with their headings visible. A separate check moved in both directions, selected a tile and closed the panel in both languages.

During concurrent browser runs, the single test rendering 32 printable sheets exceeded five seconds. Each sheet now runs independently. All 32 checks and the separate reset test passed under the same time limit.

### Conversation controls and narrow spelling fields

- Running the enlarged controls check beyond the 40 starting routes found three further cases at 320 pixels. The French directions and pharmacy scenes hid part of a choice and the audio buttons. The Spanish market hid part of the audio controls. The rest of the page fit in every case. The updated check also verifies that the listener can hear a reply without choosing it and then submit it in each scene.
- The first full browser run on the reading changes revealed a regression in spelling. The field's horizontal size had fallen to the width of its padding when it moved above **Check**. In three repeated attempts Chromium left the cursor before the o, producing *ùo*. Restoring the field width put the cursor after the o and produced *où* in twelve consecutive attempts. Both the original exercise and the touch test passed on the corrected version. The layout suite now measures typing space in addition to checking that fields are visible.

### Stacked answers in spelling and grammar

At 320 pixels with 200% text and extra spacing, **Check** extended 122 pixels beyond the edge. Five French and four Spanish spelling routes reproduced the problem. The grammar exercises need a separate check after the third explanation page. The two new touch tests failed on `1abe66c` and passed on `4dd674d`. They submit *où* in French and *Dónde* in Spanish and check the resulting message.

The same 288 form layouts changed from 36 failures to zero. The comparison covered twelve widths from 320 to 1,440 pixels, each language, three activities (spelling, articles and word recall) and four settings (default, enlarged text, increased spacing and both). The separate 708-screen sweep checked 177 language and route combinations in four settings. No oversized page, clipped control or collapsed answer field was detected in that pass.

### Reading release checks

- All 918 unit and component checks in 79 files and the 18 Python speech checks passed. ESLint reported zero errors and 51 warnings. The second full development run passed 505 Chromium tests with no retries, including the original spelling edit, before the final two style changes in spelling and grammar.
- On a clean build of `4dd674d` all 37 Chromium phone checks passed. A separate browser test on a local production server used the public verification script. It moved from *un* to *oiseau* and *pájaro*, selected **eau** and **j** and checked the actual audio bytes. The separate longer panel check found no scrolling or visibility problems in 128 states.
- On that build, with four other browser workers active, seven of eight offline tests passed. The Spanish case finished a download after a deliberate interruption, reached the end of **My turn** and hit its 60-second test limit during slow playback. The entire offline suite passed when rerun with less concurrent work and the same time limits. The Spanish test completed in 30.3 seconds. No app, data or timeout changes were made between these two runs.
- The update from `ed79857` kept both profiles and the saved speech packs. Both interrupted plans finished offline and the exact French and Spanish clues played. No speech packs needed to be fetched again.
- All 177 layout cases passed on the same build across four standard viewports and two with 200% text and custom spacing. That run included 354 automated accessibility scans. No unhandled browser error or HTTP failure was recorded. Phone profiles and automated scans cannot establish how an operating system keyboard, switch control or screen reader behaves on a physical phone.

### Updating with more than one tab open

Two runs of the previous upgrade check from `ed79857` to `b9903be` exceeded 45 seconds when repeatedly navigating a second tab during installation. Two intervening attempts passed. Further logging changed the timing and five runs passed. We then removed manual refreshes from the experiment. The first tab automatically opened the new version. The second tab, opened during installation, still had the old entry two minutes later.

In a separate reproduction we selected Practice in that tab as soon as the first tab had updated. The old script requested `Practice-Ct_Omxu2.js` and its dependencies. They returned 404, and the page no longer had a main region. This was an actual stale page even though the installation looked successful in the first tab. The new two-tab check failed against `b9903be`.

The replacement worker now waits for the last client to close. During development, one test read the worker too early. Playwright’s in-page predicate returned a promise immediately. Polling its resolved value fixed the timing check. With the same release code and no retries the check passed twice from `ed79857`. It also passed from `3c54acc` and `7c5ca0e`. The first two versions reused all saved speech packs. From `7c5ca0e`, 32 new packs were requested and all unchanged ones were reused.

The check leaves `¿Dónde está mi pelota?` unsent during the update. It verifies the draft before closing, opens Practice offline in a second tab and tests Progress after the original tab closes. The test closes both tabs and inspects the very first offline page on reopening. It must come from the new worker and use the new entry file. Both language profiles, recorded model bytes and interrupted picnic plans still have to pass. We make no promise that a draft survives closing its tab.

### A missing file without an offline installation

- Blocking the built Practice file with a 404 reproduced a failed dynamic import, an uncaught page error and no way back to the world. The new error boundary let the player return with the first French picture match intact. A reload after restoring the file opened Practice with the same profile.
- The first Falling Words test interrupted only the preload. Browser request records showed a second, successful request for the same module. Keeping it unavailable until the recovery message appeared tested both paths. Retrying with Enter after the file became available opened the original route with a working timer and pause button.
- Both cases passed three times each on a 320-pixel Chromium touch profile with enlarged and spaced text. The two new compatibility checks cover different application shells.
- The 918 unit and component tests in 79 files and all 18 speech input tests passed. Lint reported zero errors and the same 51 warnings.

### Final local checks after both fixes

A clean archive of `454e602` matched the local production build. All 39 Chromium phone cases and all eight installed-app tests passed on that build. The Spanish download interruption and recovery finished in 36.2 seconds. The first and last launch checks passed from both `ed79857` and `7c5ca0e`, with zero and 32 new pack requests respectively. Both plans finished offline after each upgrade. The release script passed against the local production server. An additional 128 word panel checks found no layout, scroll reset or browser errors.

### Public release of the reading and update fixes

Both Vercel deployments of `f69b542` succeeded. [Run 52447099134](https://github.com/RileyTheRiler/French-Game/actions/runs/52447099134) matched the public revision and completed the mobile production walk. GitHub reported 505 browser tests and 117 compatibility tests passed. The latter used 39 scenarios on Chromium and WebKit phone settings and desktop Firefox.

## 2026-12-29 · A picture, a phrase and a second checklist

### What the numbers describe

- Checked the [source tables](docs/GROWTH.md#one-word-on-two-checklists) against the pinned inputs with `scripts/check-development.py --github`. Eight nouns in each language have separate counts for understanding and speaking at 12 months, plus 48 production counts at 18, 24 and 30 months. For example, *pelota* appears in 100 of 126 reports at 24 months and 224 of 297 at 30 months. The denominators changed.
- **Correction on 29 December.** The description of the French grammar figures in this section has been withdrawn. The book’s summary contains the rows but the authors’ analysis excludes them. See the [source audit](docs/GROWTH.md#how-much-grammar-can-the-same-age-include). The vocabulary counts use a different source.
- The sixteen prompts reuse complete recordings, including *Le livre est sur la table.* and *¿Quieres una manzana?* Comparing the two generated speech catalogs gave identical ordered lists of 7,561 French and 4,820 Spanish main-voice entries. The original course and speech files did not change.

### Tests before the comparison fix

A Node test first failed to import a JSON fixture. A cold development run timed out in the French checklist, and an existing compatibility assertion found three extra counts in a closed panel. Corrected the import, removed the collapsed sample rows from the DOM and exercised all seven picture and checklist cases on the production build. A separate pass at enlarged sizes checked 576 display states. The original 510 Chromium cases passed on `7d4b1bf`. Both scripted language journeys completed the 48 missions and 960 core cards. The equivalent build at `4378ecb` passed 177 layout entries including 354 automated accessibility scans.

### Two different failures when comparing letter groups

1. At 375 × 810 the first letter of *Regarde* offered *bonjour*. Displaying the longer explanation shifted the panel 76.7 pixels and brought the silent **e** under the pointer. Its example *chaise* replaced *bonjour*. Before the fix all three tests in [sound-choice.spec.js](e2e/sound-choice.spec.js) failed, including the keyboard case in Spanish. With `cd95480` all three passed. In 21 further trials at seven widths from 320 to 1200 pixels the first **R** and *bonjour* stayed selected through playback. A separate check of 128 word and viewport states found no overflow or lost scroll resets.
2. With a fresh installation and system speech disabled, *bonjour* and *llamar* both showed “Audio unavailable” offline. The new comparison pack includes 202 additional words and six second-voice prompts. The other 18 comparison words already had starter clips. The pack and index add 660,308 bytes in two requests. Checked all comparison words and additional takes against their original MP3 bytes. Tried a missing index, truncation, invalid JSON and an older index with no matching key. The first cache fixture omitted the audio media type on previously installed MP3s. Corrected the response header in that fixture.

### After both fixes

A fresh archive at `2727c14` matched the app files used to retest the two failures. All 930 tests across 82 Vitest files passed. Eighteen Python speech tests passed. Lint reported zero errors and 51 existing warnings. The built game passed all 26 focused browser cases, 40 Chromium phone scenarios, 12 installed-app cases and the 128 reading checks. Both offline comparison tests included playback of a second speaker, *ton* and *La palabra es una.* The local production walk checked both new files byte for byte and played all four comparison words. Two upgrades from `f69b542` and `ed79857` each requested only the one new speech pack. Unsent text survived the background installation, both profiles survived the upgrade and both picnic plans finished offline.

The checks cover interface behaviour, recorded examples and software consistency. They cannot establish effectiveness or replace independent linguistic review, use with assistive technology or trials on physical phones.

### Public release of the picture and comparison fixes

The [main workflow at b030541](https://github.com/RileyTheRiler/French-Game/actions/runs/52452927013) passed all 513 browser checks and 120 compatibility cases. The public check read the revision and exercised both languages on Vercel. The preview and production deployments reported success.

## 2026-12-29 · Letter comparisons and four sound walks

### Cases caught before release

- Comparing the same written word after a change of capitalisation counted as a new example. The first tests reproduced this for Spanish, along with missing examples for a group with two sounds. The corrected search ignores case when checking for a duplicate and compares the complete pronunciation of each group. It preserves written accents.
- On the 390 × 844 screen opening a comparison could leave its last item below the visible part of the panel. Two browser tests reproduced it. The panel now reveals the set, and closing it leaves focus on the disclosure control. Another run through 128 rows of advanced reading found no lost positions or layout errors.
- The fixed navigation could cover a match on the first visit. Both language checks failed with the original layout. They now check which control would receive the tap before scrolling. At 320 pixels and double text size, text in four lines including *On prend le bateau ?* and *Es pequeña.* could overrun its box by up to 16 pixels. The first survey flagged five states. The next covered 768 states without a flagged overflow.

### Language and audio

- The comparison test visited 6,038 single-word forms including capitals and 37,659 groups. All 111,884 suggestions highlighted the indicated letters and matched the intended sound. Fourteen spoken groups in French and one in Spanish had no other example. These counts measure internal consistency.
- [Reference checks](docs/SPEECH.md) used broad readings. Of 3,739 French forms, 2,838 matched Lexique 3.83, 362 needed a vowel check, 15 had other differences and 524 had no entry. The *soleil* cards include both vowel models. IPA Dict 1.0.3 for Mexican Spanish covered 2,695 of 2,777 words. It flagged 92 sound differences and one stress difference across 424 comparable entries, *prácticamente*. The independent syllable split agreed with all 709 displayed hints. Twenty-eight disputed hints remain hidden. The figures include names, alternative pronunciations and different transcription conventions.
- Decoded all 12,521 speech clips including 105 in another voice. The two additional packs contain 19 French and 16 Spanish clips, leaving the 161 previous primary packs intact. The starter sample has 336 clips across both languages and voices, 1,151,049 bytes of audio and 19,743 bytes of index. Reviewed the new clips against the written words and lines. Audio checks cannot establish that a new listener understands a message.
- Two upgrades from `b030541` and `f69b542` each requested three new packs and fetched no previously saved packs again. The drafts, both profiles, old and new example recordings and partner turns worked after going offline.

### Local production build

A fresh checkout from the archive at `90b684b` passed 960 tests across 86 files, 18 Python tests and a local release check in both languages. Lint reported zero errors and 51 existing warnings. All 39 focused browser checks, 42 Chromium phone compatibility cases and 14 offline checks passed. The 179 route tests used the same app assets, four regular viewports and two with enlarged text. All 1,074 layout checks and 358 automated accessibility scans passed. The additional comparison panel check covered 165 states in both languages without a reported issue.

Two complete journeys finished all 48 missions and practised all 960 core cards. A repeat of the 768-state walk survey on the final client found no issues. The scripted journeys use known answers. The automated accessibility checks and phone profiles cannot stand in for people using assistive technology or testing physical devices.

The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) checks the final published revision. This build lists 533 browser checks and 126 compatibility cases. The production check opens a walk in each language and verifies the spelling comparison and audio against the release.

## 29 December · Two words on one checklist

Both Vercel deployments for the preceding `a9d39ea` succeeded. [Run 52460177812](https://github.com/RileyTheRiler/French-Game/actions/runs/52460177812) reported 533 Chromium passes and 126 compatibility passes. The [test job](https://github.com/RileyTheRiler/French-Game/actions/runs/52460177812/job/162286911068) checked the production revision, course, recordings and both sound walks. The new release adds a journal exercise and revises the evidence about early language.

### Checking the interpretation

We previously quoted French complexity counts from a book summary. We could reproduce the counts, but [the authors’ code](https://github.com/langcog/wordbank-book/blob/859392a25660f7253c5f4b9ec1f1efc3eb4409b7/013-grammar.Rmd#L23-L30) leaves France French out of this analysis. We withdrew those figures. The exclusion does not establish why the summary contained those entries. The [revised account](docs/GROWTH.md#which-words-appear-on-the-same-checklist) keeps the Spanish question on word combinations distinct from the word checklists.

- Recounted eight nouns in each language at 18, 24 and 30 months, restricting the denominator to reports where the word items under comparison have data. Compared each noun with the verb “to want” on the same checklist. Queried the original inputs again with independent SQLite joins on report ID. All 48 paired counts and denominators agreed. All eight French counts with *je* at 24 months also agreed.
- Example at 24 months · 35 of 193 French reports marked both *ballon* and *vouloir*. Of these, 12 also marked *je*. In Mexican Spanish 51 of 126 marked both *pelota* and *querer*. The separate word combination question had 79 positive answers out of 89. No joined individual records are distributed.
- Two tests exposed missing counts before the change. The two language-specific browser cases initially had no **Noun and verb** control. The checks now exercise the selection, hidden model, all eight requests in each language, audio, another picture, keyboard focus and unchanged learning profile. The examples belong to a story and the checklists cannot supply a sentence or a learner age.

### Pronunciation and upgrades

- Decoded all 12,535 primary and alternate speech clips. Both packs of seven additions preserve all 163 earlier primary packs and 12,416 positions. The new French file contains 34,610 bytes and the Spanish file 32,913. The installed app adds 20 separate starter clips. One of them, *quiero*, no longer needs room in the comparison pack. The preloaded speech files went from 4,404,330 to 4,493,605 bytes.
- Checked 6,040 written forms including capitals, 37,669 groups and 111,914 pronunciation comparisons. Fourteen French and one Spanish spoken groups had no comparison example. The two infinitives matched the reference readings. For 3,740 French words the check returned 2,839 exact matches, 362 vowel differences, 15 other differences and 524 unlisted forms. Of 2,778 Spanish words, 2,696 had entries. There were 92 differences in sound and one difference in 424 comparable stress positions. The same two syllabifications agreed with 709 displayed hints. See [speech](docs/SPEECH.md) for limits. Neither audio integrity nor dictionary matches demonstrate intelligibility.
- Rehearsed upgrades from both `a9d39ea` and `b030541`. Three and five new packs were requested respectively. The app kept both learning profiles, the draft and all existing recordings. Journal requests, comparisons, partner turns and both plans worked offline.

### Local production checks

A clean installation from the Git archive at `5ccc1e6` passed 965 tests across 87 files, 18 Python tests, all 38 focused browser checks, 42 Chromium phone checks and 14 offline checks. Lint reported 51 existing warnings and zero errors. The first local release check contacted the preceding preview on port 4173. It correctly rejected the mismatched audio index. Repeated the check on an isolated server after verifying the release marker. Both languages passed.

Two scripted journeys completed all 48 missions and practised 960 core cards. An additional journal survey covered 1,088 states at eight widths from 320 to 1,280 pixels with normal text, extra spacing, double text size and both together. Its first count assertion still expected 576 states. After counting the additional panels explicitly, the complete run reported no layout issues or browser errors.

All 179 entries in the course layout suite passed. These cover 1,074 page states and 358 automated accessibility scans. Browser profiles and scans do not replace testing on a physical phone, with a screen reader or with a speaker of the language. The scripted journeys use known answers. No learning trial or independent listening panel is included.

The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) checks the public release after promotion. The release script now opens the two word counts, plays the verb and request, checks the next picture and verifies that the first example has closed.

## 29 December · A changing order and an unexpected tap

### What the last release found

Revision `afa965e` reached Vercel preview 8923853733 and production 8923901577. [GitHub run 52466587971](https://github.com/RileyTheRiler/French-Game/actions/runs/52466587971) passed 535 Chromium checks and verified both languages on the public site. The compatibility step failed. There were 124 clean passes. The Spanish grammar test passed on retry. The festival draft test stayed blocked. In both failures the tap target was under a pronunciation panel for a word that the script had never selected.

- [Repeated both paths twelve times on WebKit](https://github.com/RileyTheRiler/French-Game/actions/runs/52471488286) with input logging on the two scripted prompts and a shorter tap timeout. Fifteen of 24 failed. The ten available input traces all showed a mouse move 108–125 ms after the button click at the same coordinates, with zero displacement. Six triggered *pies* after **Check draft**, four *cerrado* after **Next section**.
- Reproduced the problem deterministically in Chromium for a new word on a phone, the first letter tile under a touch and the same position on a device with a mouse and touch input. All three checks failed before the change. They now pass with ten existing checks for hover, keyboard inspection, letter controls, comparisons and selection inside an answer.
- [The same WebKit check](https://github.com/RileyTheRiler/French-Game/actions/runs/52472295370) passed all 24 runs after the change. The test did not dismiss a panel, force a click or turn off pronunciation. The logger was confined to the diagnostic branch.
- Ran [36 more WebKit phone checks](https://github.com/RileyTheRiler/French-Game/actions/runs/52472736797) on the combined market and input changes using the original tap helper, normal timeouts and no event logger or retries. The pharmacy, grammar and market paths each passed twelve times.

### The two spellings and the market

- Six of nine spelling checks failed before the patch. The panel used one group for both vowels in *Noël*, gave *maïs* an estimated reading and lacked explanations for other words. The new tests check the reading and the position of every letter, including silent **s** and spoken **s**. [French](docs/FRENCH_SOUNDS.md#two-vowels-in-the-market) and [Spanish](docs/SPEECH.md#hear-the-difference-in-linas-order) have separate reference notes.
- Initially, a repeated React key could leave two sets of pictures mounted on a message change. Reproduced in four tests. Each message now replaces its predecessor and exposes one transcript and four buttons. The Spanish *pingüino* appears in multiple activities. The browser check looks in the market comparison for the word used there.
- Tested all 16 changes of order across three states, eight screen sizes and four combinations of enlarged text and spacing. On a 320-pixel screen **Finalement,** ran three pixels past its container in four cases. Reproduced with a focused check. After the fix the survey at `9d8d5ae` reported zero layout or browser errors in all 1,536 states. Focus moves to the new message.
- The new primary packs hold 15 French clips in 129,956 bytes and 16 Spanish clips in 104,616 bytes. They preserve 165 primary packs and all 12,430 earlier positions. Decoded all 12,566 entries, including both alternate voices. Reviewed the new takes, adjusted the ending of *s’il te plaît*, the onset of *la guitarra* and the stress and glide in *bilingüe*. The comparison pack now contains 43 additional clips. The installed speech files grew from 4,493,605 to 4,765,489 bytes.
- The comparison tests cover 6,044 written forms including capitalization, 37,692 groups and 111,984 suggestions. Thirteen spoken groups in French and one in Spanish lack a suitable example. The dictionary comparison found 2,841 exact matches in 3,742 French forms and 2,698 entries in 2,780 Spanish forms. The two syllabification settings agreed on all 711 displayed splits. Regional differences, dictionary coverage and human intelligibility need separate review.

### Production build

A clean Git archive at `84ced20` passed 981 unit and component checks across 89 files, 20 Python checks, all 44 focused browser cases and 43 Chromium phone cases. There were 51 existing lint warnings and no errors. The production script played both market orders and verified the original French collection. The two course journeys completed all 48 missions and practised all 960 core cards using known replies.

After adding the touch fix we repeated the 1,536 market states with no overflow or browser errors. All 179 entries in the wider layout suite also passed, covering 1,074 reading states and 358 automated accessibility scans. All 15 offline checks passed. Upgrades over `afa965e` and `a9d39ea` requested three and five new packs respectively. Both profiles, an unfinished draft and the existing language audio survived. Both orders worked offline.

All three browser profiles in the compatibility suite run against a built app. A browser profile cannot stand in for a physical phone, assistive technology or an independent listener. Software tests do not measure how many requests people remember or how well a seller understands them.

## 2026-12-29 · Compare two Spanish consonants

### What changed in the guide

- The original broad reading used the same tip and examples for both **n** letters in *pingüino*. Twenty of the first 30 targeted checks failed. Both tiles still show /n/. The first now describes raising the back of the tongue before /g/. The second points to the ridge behind the top teeth.
- [An editorial pass](docs/SPEECH.md#two-positions-in-the-same-word) compared 1,484 positions in 1,206 of 2,780 Spanish single words to a pinned transcription list. The 42 differences fall into three groups. Plain **n** in 374 dental contexts is a separate category. These checks do not measure speech quality.
- The guide offers the direct comparison for 150 words, including 91 with **n**, 38 with **d**, 17 with **v**, three with **b** and one with **g**. Before moving the switch, it shifted in 47 of 60 comparisons across ten words. After the fix, all 120 views of those ten words and 1,480 views across the 150 words passed. The check uses both positions, two sizes of type, extra spacing with enlarged type and two to nine viewport sizes. It checks the position relative to the panel, overflow and control height.
- The full suggestion check covered 6,044 forms, 37,692 groups and 111,981 suggestions. Thirteen spoken groups in French and one in Spanish have no other example. Three Spanish positions now have two suitable examples instead of three. Cues compare the same underlying sound and the same positional variant.
- The starter download gained twelve example entries from existing speech packs. The two comparison files now take 1,460,198 and 22,975 bytes, up 43,560 in total. The service worker includes 4,809,049 bytes of speech files. All 12,566 existing clip entries retain their positions.

### What ran

The clean build at `aac6cb7` passed the production exercise and upgrades from `0c4c3ce` and `afa965e`. Previously saved audio was reused. Both language profiles, an open draft and offline market recordings survived. The first offline run passed 15 checks and failed the test that expected *chocolate* on opening Spanish. At `9ad989e` it checks the new starting word and searches for *chocolate* offline. The app files matched byte for byte except for the release stamp.

All 16 offline checks passed on that build, including the correct recordings for both **n** positions and *enviar*. All 50 focused browser checks, 44 Chromium phone checks and the two complete course journeys passed. The journeys used known answers for 48 missions and 960 cards. The unit and component suite passed 1,023 checks in 91 files. The Python suite passed 20 checks. Lint found no errors and 51 existing warnings.

The 179 layout entries on the built app passed across six reading settings, giving 1,074 views and 358 automated accessibility scans. These checks leave physical phones, screen readers, independent listeners and transfer to new situations open.

## 2026-12-29 · Public verification of the Spanish position guide

[Main at 7e11ee5](https://github.com/RileyTheRiler/French-Game/actions/runs/52480239382) passed 546 Chromium checks and 132 compatibility checks. Vercel reported success for preview 8925469448 and production 8925550617. The public smoke test matched the build marker and played both positions in *pingüino*. The previous release, [0c4c3ce](https://github.com/RileyTheRiler/French-Game/commit/0c4c3ce), had also passed the touch fix and both order changes.

## 2026-12-29 · Backstage passes and the French word guide

### Reproducing the readings

- [The French comparison](docs/FRENCH_SOUNDS.md#looking-up-another-word) reran on 3,758 course forms. All 16 additional isolated forms matched Lexique. In the optional list 12,736 of the 16,102 comparable forms matched exactly. One matched with the previous estimates. No exact matches were lost. Another 21,960 entries have no reference. The 3,202 vowel differences and 164 other differences remain editorial questions.
- Rebuilt the 38,062 additional forms from the pinned dictionary. Checked the IPA and spelling reconstructed from every tile. The separate guide for *avoir* includes 14 forms with /y/. The dictionary reports only one possible reading for each selected entry. That does not prove a single possible meaning.
- Compared 2,785 Spanish single words with the Mexican reference. Of the 2,703 with an entry, 92 had a sound difference and one of 424 comparable stress marks differed. The two syllable settings agreed with all 713 hints displayed. They disagreed on 28 words. The [position check](docs/SPEECH.md#two-positions-in-the-same-word) covered 1,486 cues including 376 dental positions without a separate mark in the reference.
- The example test checked 112,236 suggestions across 37,785 groups in 6,065 French and Spanish forms, including spellings with different capitalisation. Fourteen French and one Spanish spoken group had no matching example from another word.

### Audio, gameplay and independent review

- Decoded 12,613 clips across both voices. The 47 additions occupy two packs. In the main voices, 12,459 earlier clips remained byte-identical. Two isolated French words were replaced. The build’s comparison pack contains 458 recordings, 1,744,402 bytes plus a 27,000-byte index. The service worker lists 165 speech resources totalling 5,097,278 bytes.
- On a clean install of the source archive at `85865d0`, the build and mobile production exercise passed. Verified the exact recordings used for both desk counts, note alternatives, clarification and retry, and every extra French spelling button. Tested unavailable audio, language changes, silent play, keyboard selection and late or failed dictionary requests. All 45 Chromium phone tests and 18 offline cases passed.
- Upgraded from `7e11ee5` and `0c4c3ce` on a temporary local origin. Each upgrade requested five new packs and reused the existing saved ones. Both profiles and an open draft survived. The new French dictionary and rehearsals, earlier market orders and two private practice plans worked offline.
- Both scripted journeys finished all 48 missions and practised 960 cards with known answers. A focused sweep covered 1,746 rehearsal and spelling views, including both counts, narrow and landscape sizes, text at 200% and changed spacing. No browser errors, page overhang or undersized standalone targets were found in that sweep.
- At `316aeed`, the [new blind review](docs/BACKSTAGE.md) produced eight folders. Verified the blank sheets and private key, all 85 distinct clips including both retakes, 101 playback starts, 64 layouts and 16 automated accessibility checks without a network request. The 14 original forms and key rebuilt byte for byte. These are software checks. No independent listeners or learners took part.

All 60 focused checks ran against the built app with no retries. They cover the four rehearsal calls with both counts in both languages, word selection, delayed lookup, missing audio, keyboard navigation, touch, the sound walks and the market.

The route sweep passed all 181 entries in both languages across six reading settings, including 200% text with wider spacing. It covered 1,086 views with 362 automated accessibility scans. The suite cannot verify the experience of a screen reader user or how the installed app behaves on a physical phone.

The full test pass at `316aeed` ran 1,078 unit and component checks in 95 files, plus 23 Python speech checks. Lint reported zero errors and the same 51 warnings in the earlier collection. The check against `85865d0` rebuilt all 14 earlier listening forms, credits, blank sheets and key identically.

## 2026-12-29 · Backstage passes in production

Vercel reported successful preview and production deployments for `f07c012`. [GitHub run 52487292194](https://github.com/RileyTheRiler/French-Game/actions/runs/52487292194) passed. The hosted browser matched the public build to the commit and exercised the two languages. It ran 556 Chromium cases, 135 compatibility cases and 18 offline cases on the builds under test. These suites overlap.

## 2026-12-29 · Festival travel desk and comparison words

### Which spelling groups have an example?

- The first regression run failed 17 of 20 cases. The earlier browser offered no second word for 15 spoken groups in the single-word recordings. French letter names and the ends of borrowed words were among the gaps.
- The updated tests checked 3,287 French and 2,788 Spanish primary single-word keys made of letters. All 16,298 French and 19,228 Spanish spoken groups now have a recorded example in a different word. This check excludes 2,293 silent groups. It does not cover arbitrary text or the larger lookup dictionary.
- Counting capitalisations separately gives 6,086 forms and 37,852 non-separator groups. The tests checked the spelling, position and sound of 112,435 suggestions. In *TGV*, selecting **V** brings up *VTT*. The two consonants at the end of *sandwich* can be compared with the group **tch** in *match*.
- Of 3,767 French forms compared with Lexique 3.83, 2,862 matched directly, 362 needed vowel review, 15 had another difference and 528 lacked an entry. The guide now distinguishes **ou** in *louer* and *loue*. The separate 38,062-entry French lookup rebuilt unchanged.
- Of 2,788 Spanish single words, 2,705 had a reference in IPA Dict 1.0.3 for Mexican Spanish. There were 92 sound differences and one of 424 comparable stress marks differed. The two syllable checks differed on 28 words and agreed on all 713 displayed hints. Of 1,488 position cues in 1,210 words, 1,021 matched directly, 376 were dental variants without a separate reference mark, 43 differed, five did not align and 43 lacked an entry. These counts direct further review. They cannot establish a listener’s interpretation.

### What the browser and audio checks covered

- Decoded all 12,637 speech clips, including 15 new French and nine new Spanish clips. The 169 earlier primary speech packs remained byte-identical. Retakes addressed the reading of *parking* and individual French letter names. The voices are synthetic.
- Five of ten comparison-pack cases failed before separating the new speech. All ten passed afterwards. Verified 502 slices in the two files. The earlier 458 recordings remain in the same 1,744,402-byte file. The other 44 use a 270,231-byte addition. The service worker lists 166 speech resources totalling 5,370,126 bytes.
- A clean archive of `087850a` installed and built with 408 precache entries. The local production exercise passed. Upgrades from `f07c012` and `7e11ee5` requested five and ten new packs respectively. Neither fetched an earlier saved pack. Both profiles, an open draft and the existing offline tasks survived. The travel requests and comparison buttons played the expected audio on first use offline.
- All 46 phone, 19 offline and 65 focused browser cases passed. The two course journeys completed 48 missions and practised 960 cards with known answers. The route checks covered 183 entries across six reading settings, 1,098 views and 366 automated accessibility scans. An earlier travel sweep covered 1,728 views across nine sizes including a narrow phone, landscape, 200% text and altered spacing. No page overflow or browser errors were detected in that sweep.
- The ten [blind listener folders](docs/TRAVEL.md) from `f91b4a5` matched the blank sheets and private key. Verified 77 playback starts against their hashes, 69 distinct clips including all 24 new ones, 80 layouts and 20 automated accessibility scans offline. All 26 backstage files and 43 original listening files regenerated byte for byte. No human listening, learning or physical device trials were conducted.

At `ddd1993` all 1,111 unit and component checks in 97 files and 25 Python checks passed. Lint reported zero errors and 51 earlier warnings. The combined offline game built from `087850a` reproduced byte for byte. All 412 clips decoded and matched. With the HTML loaded into an offline browser, the run covered 16 guest paths, 16 rehearsal paths, 460 playback checks, 400 spelling groups and 68 views. Direct file navigation was unavailable in this browser.

## 2026-12-29 · Travel desk in production

[Run 52494542798](https://github.com/RileyTheRiler/French-Game/actions/runs/52494542798) verified `9aef78c` on the production alias with actual audio. Vercel deployments 8927265049 and 8927334598 succeeded. The hosted checks passed 560 Chromium cases on the first run and one on retry. All 138 compatibility and 19 offline cases passed. The retry involved Escape immediately after opening a pronunciation panel. Two local regressions caught that race. The handler now runs at layout time and also cancels a pending hover. All 11 targeted checks passed, plus 12 repeated cases.

## 2026-12-29 · The French collection

### What broke and what changed

- The older library presented six books with no playable retelling. The first content check failed 16 out of 17 cases, then six audio checks still needed new recordings. The final shelf, passage, question, hint, alternate answer and word-level checks exercise every book. A fresh profile could not reach the shelf from the level 3 menu gate. The corrected gate and the locked covers were checked independently.
- Large text clipped the navigation and answer controls. Two album checks caught tilted images and punctuation crossing a line boundary. A later pass found an enlarged button overlapping the edge after a pointer click. The grammar close control in Sentence Builder was down to 20 pixels at 200% text. It now reserves 44 pixels and the example wraps.
- A delayed transcript could catch a word after the game resumed and erase `caf` from the answer box. Six of eleven initial hook cases failed. All 12 final cases passed, including rejection, interim speech, timeout, late events, a throwing abort and fallback stop. The ten browser checks across the coach, town and Falling Words passed three more times each. The speech engines, permission replies and install events are browser test doubles.
- 13 helper checks verify that a transcript and measured durations never receive speech grades. All ten sound tips use recorded words containing the target. Three new lookup checks first failed on accents, duplicate counts and thresholds. Five tests now cover those cases and importing *sœur*, *où* and apostrophes.

### Voice, transcription and playback

- Compared with `9aef78c`, all 12,637 prior clip positions and all 175 earlier files are unchanged. French gains 107 course recordings and 18 Pierre recordings in four files totalling 1,257,390 bytes. The complete catalog has 12,762 clips. All decoded. The two voices have separate credits and downloads.
- The audio comparison included the new French takes, corrections to linking consonants, the name of the Seine, *d’Orsay* and *d’aujourd’hui*. Repeated the start of *Je m’appelle Pierre* and *Je préfère le thé au café* with different lead-ins. These are editorial checks using synthetic voices. There has been no independent listener trial.
- Isolated words now include 3,299 French and 2,788 Spanish lowercase keys containing only letters. Across 35,579 pronounced groups each has another recorded example. Excluded 2,302 silent groups. Counting capitalisations separately gives 37,914 groups and 112,619 suggestions. The [Lexique comparison](docs/FRENCH_SOUNDS.md#in-the-french-collection) reports 2,876 exact, 360 vowel differences, 15 other differences and 534 unlisted among 3,785 forms.
- The [new listening check](docs/FRENCH_STORIES.md) has 15 forms with 160 presentations and 152 distinct clips, including all 125 additions. The private key, blank sheets and embedded bytes agreed. Four offline Chromium tests started all 750 audio examples across 47 form folders at 320 pixels. They use the self-contained HTML in a blank document with networking off. They check playback starts and duration, leaving intelligibility for independent listeners.

### Clean source archive

- `4a6dec3` installed from the lockfile, built 411 precache entries and passed the mobile production exercise locally. Both upgrades kept a draft, both language profiles and all previous audio. Updating from `9aef78c` requested four files. Updating from `f07c012` requested nine. Played the new books, photo requests and dialogue voices offline after upgrading.
- All 49 emulated Chromium phone checks and all 22 offline checks passed. The library passed 666 layout checks and 74 automated accessibility scans. Both versions of the album passed 1,512 and 168, respectively. The three stops in Pierre’s day passed 1,044 and 98. These include nine viewport sizes, larger text and additional spacing. Automated checks cannot verify all aspects of keyboard or screen-reader use.

- On the same archive, 128 focused browser cases and both scripted journeys passed, covering 48 missions and 960 practice cards with known answers. The 183 route checks passed at six text and viewport settings per entry. These playthroughs verify access and completion. They cannot certify a level.

### Clicking after hover at 200% text

- During a second test in the offline edition, the pointer could no longer click *baguette*. A new test reproduced this in the main application. The preview covered 700 pixels of a 720-pixel viewport with the word in the middle. `92d167e` reserves space for the word while hovering. The click or Enter can still open a full-height dialog. The new case passed at four sizes, including 568 × 320, and all 34 related browser tests passed.
- A clean build of `92d167e` matched the targeted build except for the release marker and passed the local mobile production exercise. All 1,204 unit and component tests across 109 files and all 29 Python checks passed. The repository now requires zero lint warnings. The full run passed and the last panel and regression test files passed again individually.
- The single-file edition built from `92d167e` reproduced byte for byte. All 491 embedded MP3s decoded in offline Chromium. Both playthroughs completed all six books, the three conversations and both albums with 282 playback checks. We also checked 140 layouts, eight word playbacks, keyboard focus after Escape and 32 automated accessibility scans across the two runs. No remote requests or page errors. The browser loaded the HTML in a blank offline tab. The file manager on a physical phone remains untested.

## 2026-12-29 · French collection in production

- Vercel completed preview 8929437236 and production 8929514276 for `7d25a67`. [GitHub run 52512050861](https://github.com/RileyTheRiler/French-Game/actions/runs/52512050861) passed. It checked lint, 1,204 unit and component cases, 29 Python cases, the production build, 593 Chromium cases, 147 compatibility cases and 22 offline cases. The final job checked the public release marker and played the mobile scenario on the Vercel alias.

## 2026-12-29 · The playroom and family album

- Built `d0a67da` from an archive. A clean rebuild at `90e9a05` matched all production assets except the release marker. The latter adds the listening forms, their guide and tests, and corrects a browser test expectation. The local release exercise includes both roles and compares actual playback bytes with the selected lines.
- Changing roles before **Next picture** lost the last sticker. After fixing that, changing roles after picture four briefly produced a fifth turn. Both failures reproduced. Repeated changes during all four placements passed in both languages. A separate test still tried to ask a question on turn two. Mum already says who gets that picture. The test now checks the intended second turn. All 74 focused cases passed on rerun.
- At phone sizes the next action could end up beneath the navigation bar or off screen. Reproduced in four tests. The same four tests passed after allowing for the visible navigation, including child and adult turns. A separate layout run covered 880 views at 320–1280 CSS pixels, regular and enlarged text, and 64 automated accessibility scans. No reported overflow, collisions, scan findings or page errors. All 183 route cases passed at six settings each.
- 51 emulated Chromium phone cases and 23 offline cases passed. Updates from `7d25a67` and `9aef78c` kept both profiles, the writing draft and saved audio. Three and seven new files were requested respectively. No already installed speech packs were requested again.
- The new set has 39 synthetic clips. All 12 [listening forms](docs/PICTURE_BOOK.md) played their 54 samples offline and matched the key. The key covers the new clips plus isolated words. No human listening or transfer results yet.
- A single-file build from `90e9a05` reproduced byte for byte from its accompanying sources. All 356 embedded MP3 files decoded in offline Chromium. Four albums across the two languages passed 60 playback checks, including corrections and speaker changes. The child, bakery, garden, partner and journal paths passed 184 more, checking 71 word positions and 248 spelling groups in 16 examples. The 12 screen checks and 21 repeats of a letter and another example passed. The browser loaded the markup in a blank offline tab. Opening the file from a physical phone’s file manager remains untested.
- On `90e9a05`, 1,227 unit and component cases in 112 files and 29 Python cases passed. ESLint passed with zero warnings. Both full scripted journeys passed on the matching application assets, including 48 missions and 960 cards with known answers.

### 2026-12-29 · Contrast during disclosure

- Vercel completed preview 8930527804 and production 8930609823 for `4c444f4`. [Run 52520857379](https://github.com/RileyTheRiler/French-Game/actions/runs/52520857379) passed lint, 29 speech checks and the unit and component suite. The Chromium job passed 603 cases and failed two. The job did not get to the separate public-release exercise or the compatibility suite.
- In both languages the text of **Hide replies** had changed to teal while its dark button background was fading out over 170 milliseconds. The hosted scan reported a contrast ratio of 1.23 to 1 at that instant. A scan after the fade could miss it. The order button uses the same pattern.
- Added two tests for the first frame in a browser with motion enabled. Both failed on the old application because they detected a background transition. The fix extends the existing rule for pressed buttons to expanding buttons. Both the original accessibility scans and the two new tests remain enabled.
- Both first-frame checks passed after the change on the Vite development server. The new test file passed ESLint with zero warnings. The full hosted result is recorded separately after promotion.

## 2026-12-29 · A private reader and word recall

- On `013137c`, 1,249 unit and component tests in 113 files and 29 Python checks passed. Lint passed with zero warnings. Split hard captions on a separator without breaking an apostrophe, hyphenated word or emoji. The three failing pagination cases passed after the change.
- A reveal or correct answer could remove the focused control. Reproduced the loss in browser tests and restored focus to the comparison. Hovering a word leaves the pinned selection alone. A reader can start a gap directly from the sound card at 200% text in portrait and landscape.
- The first attempt to play a bakery passage using just the installed pack failed without a device voice. The new starter slice supplies both bakery examples and the missing word clips. It adds 14 recordings in 82,937 bytes. Later recordings including C2 were checked after saving a language and resuming a partial download.
- On `1cc38a2`, 186 route cases at six settings each, 84 focused browser cases, 53 emulated Chromium phone cases and 24 offline cases passed. A separate 760-view sweep of reading and importing included 70 accessibility scans with no reported issues. The two scripted journeys completed all 48 missions and 960 cards.
- On `8e240a1` after merging the colour fix, a fresh archive built and passed the production playthrough. Upgrades from `78020df` and `7d25a67` retained both language profiles, the writing draft and all the existing audio. They needed one and four new pack requests respectively. The revised bakery examples worked offline. Restoring a word left the profile alone.
- Repeated on `8e240a1` with the contrast change in place. All 93 focused Chromium cases, 24 offline cases, 53 Chromium phone cases, both full journeys and 186 route cases passed. The reading and importer sweep again covered 760 views and 70 WCAG A and AA scans. No browser errors or flagged controls. These are synthetic checks, without a live screen reader or human learning outcomes.

## 29 December 2026 · Picture book in production and a standalone reader

- The amended [picture-book release](https://github.com/RileyTheRiler/French-Game/actions/runs/52527117661) at `78020df` passed both new disclosure checks. Both Playwright summaries passed without retries, 607 Chromium cases and 153 browser compatibility cases. The offline step (23 cases), public production playthrough, build, unit and lint steps passed. Vercel recorded successful preview 8931131078 and production 8931386169.
- The clean reader release `07cfc65` matched the production assets from `8e240a1` except for the release marker. The clean archive and the release checkout ran the full mobile production scenario before promotion. Vercel reported success on preview 8931888214 and production 8932213046.
- Rebuilt a separate single-file reader from its source archive. Both files matched byte for byte. In offline Chromium it decoded 1,054 clips and checked the bytes of 96 actual plays across 48 passages. Each showed its intended text, question, answer and word recall. 1,421 word positions were selectable. Tested a made-up word on a page, in the word card and as an audio clue. Matching local voices worked in the browser simulation. Remote and wrong-language stubs were declined. No network traffic, storage reads or writes in the private-text check. The browser blocks file URLs by policy, so these exercises loaded the exact HTML into a blank tab.

## 29 December 2026 · Find a toy and change sides

- Rebuilt `2774dfc` from a clean archive. The full local production scenario played the outdoor search with touch in both languages and matched recorded audio. Lint passed with no warnings. 1,264 unit and component checks in 115 files and 30 Python checks passed. Three more checks for the new listening material passed at `4d33ba2`.
- Checked 648 possible searches, from the initial picture through a wrong direction, repair and role change. An accent cue originally gave the model without identifying which word needed attention. The regression test failed first. The revised cue worked in the 15 logic checks and the 14 focused interaction tests. Spanish *Esta bajo el banco* can send Lina to the right place while the card shows *está*.
- At narrow widths the bench controls could touch. A test reproduced the issue across eight phone sizes. It now requires four pixels between targets. Repeated the scene at ten sizes with regular and enlarged text. 600 views, 60 automated WCAG scans, zero reported layout or accessibility issues and no browser errors. Also passed 55 Chromium phone scenarios and all 25 offline cases, including the garden in both languages on a first visit.
- Updated saved installations from `07cfc65` and `78020df`. Both kept the writing draft, French and Spanish profiles and previously saved voice files. The new build requested three and four additional audio packs respectively. Ran both upgrades again with the new check. Searches and corrected directions worked offline in both languages after the update.
- The voice audit decoded 12,839 recordings. All 181 older pack files, their clip boundaries and existing keys were unchanged. The 38 new clips in two packs total 227,912 bytes. The fifth starter file includes reused recordings. All 86 presentations on the 22 [listening forms](docs/GARDEN.md) matched the key and played with the browser offline. A separate audit of 6,088 recorded single words found a comparison for each of the 35,581 pronounced letter groups.
- Recomputed the [garden vocabulary counts](docs/GROWTH.md#there-or-where) from pinned Wordbank data using `python3 scripts/check-development.py --github`. All six entries in each language had the same set of valid form IDs within a month. No raw form data is included. These are descriptive vocabulary counts. There are no measured learner outcomes or independent listening results.
- Re-ran lint, all 30 Python checks and all 1,267 unit and component checks across 116 files on `7659a28`. All passed. The release build passed 92 focused Chromium scenarios, 188 route checks at six layout settings each and the full French and Spanish journeys through the missions, travel, deliveries and practice cards.

## 29 December 2026 · Publication checks

- Vercel reported preview 8931888214 and production 8932213046 complete for `07cfc65`. [CI 52533656804](https://github.com/RileyTheRiler/French-Game/actions/runs/52533656804) passed. It included 637 Chromium scenarios, 159 compatibility cases and 24 offline cases. The public release check played the reader and compared the deployed revision and speech.
- Vercel reported preview 8932731315 and production 8933395915 complete for the garden at `205c5d5`. The wider [CI run](https://github.com/RileyTheRiler/French-Game/actions/runs/52542932300) was in progress at writing.

## 29 December 2026 · Get the red kite back

- Built `d4fd82b` from a clean git archive. Played the production release with touch in both languages. Sam can find the kite after either picnic ending or offer it on a direct visit. Covered a revised place and a revised time, a forgotten detail, a contradiction, a word the listener does not understand, accented spellings and a corrected final plan. A short reply can keep a detail Lina already has.
- A reply that supplied only one detail could leave keyboard focus behind the phone navigation at 200% text. Reproduced it, then passed all 17 chapter tests after adjusting the scroll target. The chapter passed 560 layout checks across ten sizes and 56 automated accessibility scans. No browser errors were logged. Also passed 57 Chromium phone cases, 190 route checks at six settings each and two full journeys including the cards and missions at A1–C2.
- With four local browser workers competing, four scenarios reached their time limits across the targeted and offline runs. They involved the French picture book, the French word reports, a full audio download and an interrupted Spanish download. Repeated both entire runs on the same build with two workers in total. All 109 targeted cases and all 26 offline cases passed with the same time limits and no test retries. This does not establish performance on slow phones.
- Upgrades from `205c5d5` and `07cfc65` kept both profiles, an existing draft, the unfinished picnic plans and saved voice packs. The new release requested three and six further packs respectively. Offline, each player could use the kite messages and still finish the earlier plan.
- 372 word occurrences in the kite material used checked sound mappings. Checked the French linking consonants and removed an extra sound before *où* in the synthetic questions. Decoded 12,895 clips. The 183 previous pack files and existing positions were unchanged. The two new packs hold 56 clips in 574,559 bytes. Every pronounced group in 6,102 individual words had a recorded comparison, covering 35,673 groups. All 90 presentations in 28 [listening forms](docs/KITE.md) matched the key and decoded. A successful decode gives no human judgement of naturalness or comprehension.
- Loaded the self-contained HTML in a blank offline browser page because direct local-file navigation was restricted. Checked 714 embedded recordings, 120 playbacks, 52 scene checks and 21 screen checks. No network requests or browser errors. Rebuilding from the separate source archive gave identical bytes. This does not check the operating system's file opener.
- At `5b84454`, with the listening tool, tests and guides added, lint passed without warnings, as did all 31 Python checks and 1,283 unit and component checks across 119 files. The release guide opened offline at seven widths with all 68 links accounted for. We still need people to test [how well the arrangement transfers to a new place](docs/KITE.md).

## 29 December 2026 · Garden in production

Vercel reported preview 8932731315 and production 8933395915 complete for `205c5d5`. [Run 52542932300](https://github.com/RileyTheRiler/French-Game/actions/runs/52542932300) passed 652 Chromium cases, 165 compatibility cases, 25 offline cases and the public playthrough. The production runner verified the deployed revision and selected recordings.

## 29 December 2026 · Preview all ages

- Checked the [inventory comparisons](docs/GROWTH.md#why-this-age) from pinned Wordbank data with `python3 scripts/check-development.py --github`. At 12 months the reports for Mexican Spanish *aquí* and *arriba* give different counts for production even though the number marked as understood is the same. At 30 months the inventory asks about *por qué* but has no equivalent entry for *porque*. We report the gap. Nothing here estimates a player’s developmental age.
- Fixed a duplicate React key which could leave old controls in the next scene. A separate check found five focus or visibility problems at large text sizes. All 56 focus checks passed after the fix. The new browser tests verify a single set of controls, moving and hiding the model, inspecting words, returning to the present and preserving both profiles.
- A sweep found decorated buttons extending beyond their boxes and punctuation outside one enlarged phrase. Corrected both and checked the space between buttons as well as the buttons themselves. On `ad9ce2e` the repeat passed all 920 combinations of screen, language and text size and 92 automated accessibility scans. Automation cannot confirm the experience of using a screen reader.
- At `c6a14a7` all 1,295 unit and component checks in 121 files and 31 Python checks passed. The follow-up changed styles and a browser regression case. Lint passed again without warnings. Built `ad9ce2e` from a clean archive with `npm ci` and the release identifier. Both complete journeys through A1–C2 passed, including every card in each language. All 128 focused browser scenarios, 59 Chromium phone cases, 27 offline cases and 190 routes at six layout settings passed.
- Ran the production playthrough and both upgrade paths. Updating from `f796470` and `205c5d5` retained both profiles, a draft, both unfinished picnic plans and previously saved speech. One and four new packs respectively were requested. Both languages could visit future ages while offline and continue from the same moment.
- The self-contained edition reproduced byte for byte from its build kit. Direct local-file navigation was restricted. In a blank offline browser page all 874 recordings decoded. The 42 models had 242 word occurrences and 935 letter groups, including 50 marked silent. 326 playbacks matched in the preview, plus 120 in other activities. The companion guide passed eight browser widths and printed to six tagged A4 pages. Neither test involved learners or a physical phone.

## 29 December 2026 · Kite in production

Vercel reported preview 8934000910 and production 8934422803 complete for `f796470`. [Run 52550980459](https://github.com/RileyTheRiler/French-Game/actions/runs/52550980459) passed 662 Chromium cases, 171 compatibility cases and the suite of 26 offline cases. The public playthrough confirmed the expected production release and selected audio.

## 29 December 2026 · Collect a book

- The new [exchange](docs/EXCHANGE.md) has eight combinations of plan and change for each language. We tried them with a scripted partner and with a simulated second player. Checks include passing the device, visible and hidden captions, an uncertain listener, an unexpected time, a conflicting destination and the next attempt. The initial plan remains visible separately from a repair.
- On `dac13f2` a written challenge set matched 72 of 120 expected outcomes. Fixes in `95dcdbe` covered who is waiting, reminders and explicit corrections. The same set then matched all 120 outcomes, including 36 requests for clarification. These are examples an author selected and used for debugging. Unseen learner messages still need evaluation.
- The 20 new recordings and 153 individual word occurrences were reviewed against the intended messages and reader. Offline additions used 98,611 and 97,697 bytes in the two languages. A fluent listener still needs to judge the clips and phrasing.
- Built `f165d00` from a clean Git archive. All 1,332 unit and component cases in 124 files and 31 Python cases passed. Lint passed without warnings. All 139 selected Chromium cases, 61 Chromium phone cases, 28 offline cases, 192 route checks and two A1–C2 course journeys passed. The exchange had 720 views across languages, text sizes and viewports, including 72 automated accessibility scans. No issues were flagged in the final sweep.
- The production playthrough and upgrades from `fd95cd2` and `f796470` passed. The new version requested three and four speech packs respectively. Both upgrades kept downloaded audio, both profiles, a draft and two unfinished picnic plans. Both languages worked offline after the upgrade.
- The individual partner kit gave 18 A4 pages. All 180 browser views and 34 recording checks passed. The standalone book game rebuilt byte for byte. All 906 MP3s decoded. The 16 cases covered 96 scenes and 48 exact recording checks, with 120 further playbacks in earlier scenes and 326 in the age preview. Local file navigation was restricted, so we loaded the documents into blank offline browser pages. This does not test mobile file handlers, physical phones or human listeners.

## 29 December 2026 · Preview all ages in production

Vercel reported preview 8935205356 and production 8935377602 complete for `fd95cd2`. [Run 52558605124](https://github.com/RileyTheRiler/French-Game/actions/runs/52558605124) passed 671 Chromium and 177 compatibility cases, the offline suite and the live mobile production check. The latter checked the release marker and selected audio. The accompanying design kit passed verification of 72 documents and 73 start-page links.

## 29 December 2026 · Collect a book in production

Vercel reported preview 8936074480 and production 8936274367 complete for `0823621`. [Run 52565745370](https://github.com/RileyTheRiler/French-Game/actions/runs/52565745370) passed 682 Chromium cases, 183 compatibility cases and the 28 offline cases. The public mobile playthrough confirmed the expected revision and checked selected recordings. The accompanying design kit passed verification of 76 files and 78 links on the start page.

## 29 December 2026 · Predict a sound

- On `5328459`, all 1,339 unit and component cases in 126 files, 31 Python checks and lint passed. The focused browser suite passed 36 cases. It opens comparisons from the word inspector and the sound key, uses the keyboard to try all 76 words across 13 spellings and checks the selected audio against the catalog. Moving the pointer to a speaker previews its letter groups silently. An explicit choice plays the recording.
- Both A1–C2 journeys practised every card. All 63 Chromium phone cases, 28 offline cases and 192 route checks across six display settings passed. A separate sweep covered 1,148 views, seven viewport sizes and 82 automated accessibility scans of the comparisons. It flagged no issues. This cannot establish screen reader usability.
- The local production playthrough and upgrades from `0823621` and `fd95cd2` passed. Both profiles, a draft, two open picnic plans and saved recordings survived. Three and six new audio packs were fetched respectively. No unchanged packs were requested again.
- The [reference comparison](docs/SPEECH.md#checking-the-words-on-the-prediction-cards) covered 70 French forms and 32 of 35 Spanish forms. Reviewed the unmarked French vowels and the notation of four Spanish glides separately. Replaced the single Spanish *giro* clip. All other primary Spanish recordings retained their bytes. The [listener checks](docs/SOUND_REVIEW.md) cover 105 words and 26 longer lines on 15 forms. All 131 recordings played in the blind forms, which passed 150 browser views and 15 automated scans.
- The [pilot](docs/LEARNING_EVIDENCE.md#a-test-of-prediction) uses the same examples and recordings in the two practice versions. Four runs played 96 clips. The 200 views, 32 scans and 12 print sheets passed. No volunteers have tried the pilot or judged the voices.
- The stand-alone edition rebuilt byte for byte. All 995 MP3s decoded. Checks included 244 playbacks across 50 new examples and 26 clue words, 48 in the book exchange, 120 in earlier scenes and 326 in the age preview. Direct local file navigation was restricted. Tests used blank browser pages with the network disabled. Mobile file handlers and physical devices remain untested.
- Opening the 79 distinct game destinations linked from the project guides revealed an unrelated problem with the original French menu. The shop count and past weekdays had low contrast. Menu cards could also receive focus during a long fade. The following accessibility work tracks those cases.

## 29 December 2026 · Find a French activity

- A clean install of `42bf7e7` built with 442 precache entries. Lint passed without warnings. All 1,342 unit and component tests across 127 files and all 31 Python checks passed.
- The original French menu had low contrast on the balance and weekdays. The long entrance animation allowed a button to receive focus while invisible. Five new browser cases check contrast, keyboard access, searching in both languages, opening activities as a beginner and large text. They are included in the 89 passing collection and related browser tests.
- Opened all 39 destinations twice, once with desktop keyboard navigation and once with touch at 360 pixels. Each search used the other language’s title with accents omitted. Checks waited for the activity to render, verified the route and checked that opening the activity created neither course profile. All 78 openings passed. A separate menu sweep covered seven sizes, both languages, enlarged text and extra spacing. The 112 views and 12 automatic accessibility scans raised no flags.
- Checked links and section references across 26 project guides. The first phone run captured 21 loading messages. Repeated the test while waiting for the activity to render. All 79 distinct game destinations loaded at the expected path without horizontal scrolling. Each received an automated accessibility scan. None raised a flag.
- The 63 Chromium phone and 28 installed app scenarios passed. The local production playthrough also passed. Upgrades from `0823621` and `fd95cd2` preserved both profiles, a draft, two unfinished picnic plans and downloaded audio. They requested three and six new speech packs respectively. Both languages then worked offline. Physical devices, mobile keyboards and assistive technology still need hands-on testing.
- In a separate three-scene sample drawn from the age preview, all 23 recordings decoded. The 33 exact playback checks included both languages, all six lines, 23 word occurrences and four interactions with the ball. The checks covered 75 letter groups, 119 views and 16 automated accessibility scans. All four printed destinations and six QR reads matched. A Python build from the 37-file source archive reproduced the same HTML byte for byte. Direct file navigation was restricted, so we used an offline browser document. This leaves mobile file handlers untested.

## 29 December 2026 · Read a tree and change the message

- The phone sweep of the 39 French activities caught a heading with 1.37 to 1 contrast on the sentence tree. Reproduced at 320 and 1,280 pixels. The first branch could scroll out of reach and the note about *de* never appeared. The new layout keeps the original words in reading order. The [six new browser cases](e2e/french-syntax.spec.js) passed at both widths or with the specified input method. An additional check covered 210 views, including double text size and extra spacing, and 54 automated accessibility scans. It found no layout, runtime or accessibility flags.
- A later sweep caught an intermittent problem in Free Conversation. Tested both original conversation menus at the first point where their choices could take focus. Both failed before removing the two fades. Both passed afterwards. On `9b9f17f` all 39 French destinations and all 80 distinct game destinations linked from 26 guides opened at phone width. Each set had an automated scan for every destination with no errors or flags. The two sets overlap. All 118 focused browser cases for the French collection and related activities passed.
- The audio build kept all 7,831 earlier primary French recordings and added six clips in one 46,889-byte file. The first run of the full unit suite on `ac85051` found one fixture that omitted the new comparison list. Extended it to check the actual installed bytes and the earlier pack boundaries. The 15 focused cases passed. A fresh install of `9b9f17f` produced 444 precache entries. All 1,347 unit and component tests across 128 files, all 31 Python checks and lint with zero warnings passed.
- The [same exercise](e2e/syntax.js) plays three models and three changed sentences. It checks the sound maps for *chat*, *viande*, *lui*, *chien*, *poisson* and *livre*. Keyboard tests verify the draft remains editable after opening the example, clears when leaving the turn and does not enter either storage area or change progress. The first visit after installation tested all 12 recordings with the network disabled.
- On `ac85051`, the local production playthrough and both upgrades passed. The installations from `0823621` and `fd95cd2` requested five and eight additional speech packs respectively. No previously saved pack was requested again. The two profiles, a draft and two unfinished picnic plans survived. The new French sentences and changed messages then played offline.
- All 64 Chromium phone cases passed. The full installed app suite passed 29 cases with a fresh production build. The last checks cover the kite, the age preview, the book exchange and the French diagram on first use offline. The audio checks use synthetic recordings. Physical phones, screen readers and independent listeners are still needed.

### Listening forms with larger type

- At 320 pixels with the font doubled and word and letter spacing increased, the French listening instructions extended beyond their column. Reproduced the problem in [a browser test](e2e/listening-forms.spec.js) of the shared template. All 15 sound review forms now pass. Checked 150 layouts, 15 automated accessibility scans, 15 A4 pages and playback of all 131 clips. Compared the generated files. The CSS changed on the 15 listening pages. The audio, instructions, codes and other 32 files were identical.
- A clean build from `69bbf75` matched every game and audio file in `9b9f17f` apart from the revision marker. All 1,347 unit and component cases, 31 Python checks, lint and nine focused Chromium cases passed. The suite now registers 712 browser tests, 192 compatibility tests and 29 installed app tests.
- Rehearsed [the French comparison](docs/LEARNING_EVIDENCE.md#how-to-try-the-comparison) in offline browser documents. Both lessons contained identical wording and audio. The display class and anonymous version code differed. Three role sheets and two first-hearing forms printed on one A4 page each. Verified 18 playbacks, 270 views, 54 automated accessibility scans and recovery when a clip cannot play. The forms showed no answer text and the documents made no network requests. Rebuilt all 22 files from the accompanying source and checked the PDFs separately. No volunteers took part. Direct local file navigation was restricted. Device file viewers, speech intelligibility and learning outcomes remain untested.

## 29 December 2026 · Say what changed

- The preceding release [92dc4c6](https://github.com/RileyTheRiler/French-Game/actions/runs/52588907777) passed the main workflow, including the Vercel production playthrough. Preview 8939088811 and production 8939202191 reported success. The run included 712 Chromium cases, 192 compatibility cases and 29 offline cases. Two separate local journeys used all 480 cards per language. All 192 local layout checks passed.
- Eight of the initial fourteen [arrangement cases](tests/complete-arrangements.test.js) failed before the parser change. A second pass reproduced six cases where parts of a phrase could be joined across a refusal. After the fix all 87 cases in eight focused files passed. These cover the picnic, kite and book handover, with both orders of the contrast, missing or contradictory details, earlier context, names and hours.
- Added 72 complete messages and four linked French pairs. Decoded 7,877 primary French clips, 4,997 primary Spanish clips and 123 second-voice clips. All 12,997 passed the automated audio check. Earlier primary recordings kept their bytes. We reviewed the new recordings and adjusted French links and the Spanish pause before *sino*. This was an internal review of synthetic speech.
- The first narrow screen check found four cases of punctuation overflowing beside *bibliothèque*. After fixing the wrapping, 48 focused views and eight automated accessibility scans passed. On the clean build at `26f1dee`, checked 224 views including double-sized text and extra word and letter spacing, with 32 automated scans and no flags. The 80 distinct destinations linked by the play guides opened at phone width and passed an automated scan each.
- That build passed lint, 1,368 unit and component tests, 32 Python checks, 30 browser cases for the three errands, 66 related regression cases, 64 Chromium phone cases and 29 installed app tests. Counts across runs and suites overlap.
- The first design of the [listening forms](docs/MEETING_REVIEW.md) could include two meetings at the market at five on one form. A test reproduced that repeat. With six versions per language there are six different final plans on each form. Rebuilt the 38 files and compared all 72 recordings to the release. Checked 120 views, 12 automated scans, 12 single-page A4 printouts and every playback in offline browser documents. No external requests or browser errors were observed.
- The French word review initially found 13 exact matches among 15 forms in Lexique 3.83. Two tests failed before the [vowel update](docs/FRENCH_SOUNDS.md#two-places-in-a-change-of-plan). All 165 focused cases passed afterwards. Fourteen forms then matched. Retained the spoken variant of *boulangerie* and explained the schwa. The Spanish check found no broad sound differences for the 16 forms and no stress difference for the two directly comparable forms. The checks use words in isolation. They do not rate the connected speech.
- A fresh install at `9c6d6eb` built with 448 precache entries. The speech assets and all five generated catalog files were identical to the earlier candidate. Lint, 1,371 unit and component tests in 130 files and 32 Python checks passed. Repeated the 30 browser cases, two first-visit offline checks and four focused Chromium phone cases successfully. The current suites list 714 browser cases, 192 compatibility cases and 29 installed app cases.
- The local production playthrough passed, including both orders of the correction. Upgrades from `92dc4c6` and `0823621` requested four and nine additional speech packs respectively. Previously saved packs stayed in place. A draft, both profiles and two unfinished plans survived. The linked pairs and both corrections played offline in the updated app.
- The standalone sample from the same revision reproduced byte for byte from the supplied source. Matched and decoded 1,072 embedded clips. All 16 book arrangements and the picnic and kite checks passed with 128 and 180 playbacks respectively. We loaded the HTML in a network-disabled browser document. Direct file navigation was unavailable. Physical phones, users of assistive technology, fluent listeners and a delayed exercise with learners are still needed.

## 29 December 2026 · Lantern Night

- The previous release [5f9a52b](https://github.com/RileyTheRiler/French-Game/actions/runs/52599962117) completed the main workflow. Vercel preview 8940435459 and production 8940552789 succeeded. The job played the production site and passed 714 browser cases, 29 offline cases and 192 compatibility cases. The separate local checks passed 192 layout cases and both complete curriculum journeys.
- [Eight different messages](src/learning/lantern/plans.test.js) cross two meeting places, two hours and two types of change. Each plan has two model sentences per language. Automated checks compared the displayed letters and word sounds with the planned readings and checked the clip bytes selected by the browser. We listened to the 32 new recordings and to the six examples of French **x**. The voices are synthetic.
- All 12,874 previous primary clips kept their bytes, pack names and offsets. The two new full-course packs add 217,467 bytes in French and 192,259 bytes in Spanish. The full [audio check](scripts/audit-speech.py) decoded all 13,029 clips, including 123 clips in a second voice.
- The spelling check of all clip keys including second voices found 26,962 French and 17,052 Spanish word occurrences. Every occurrence had a sound analysis. Each word could be reconstructed from its displayed letters. Every sound had a tip. The two [reference checks](docs/VALIDATION.md) found an exact isolated reading for each of the 13 French forms in the evening deliveries and question, and a broad sound match for each of the 14 Spanish forms. Only two allowed a direct comparison of the marked stress.
- Initially the test for entering from Practice matched every activity. We narrowed it to the Lantern Night link. The clean build at `04fc03c` passed 1,377 unit and component cases, 32 Python checks, 51 browser cases across four activities, 66 Chromium phone cases, 30 offline cases and two upgrades. It also passed lint and the production walkthrough locally.
- A screenshot of *six heures* exposed a misleading alternative. The guide correctly highlighted the **x** that links as /z/ but suggested the same reading under other pronunciations. We reproduced a related issue for 15 distinct word and ending combinations in the catalog. All 17 initial regression cases failed on the earlier code. They passed after using the final reading. A repeat scan found no such duplicates. The [new checks](src/pronunciation/otherReadings.test.js) include *en plus*, contractions and compound numbers.
- The first downloadable sample included the dialogue, individual words and immediate sound matches. A review of the optional spelling activities found other words in the comparison and prediction panels. We added those recordings to the download.

- The next clean build, `ccdc0a0`, includes **Hear six three ways** and **Hear dix three ways**. It passed lint, 1,397 unit and component checks in 132 files, 32 Python checks and 66 phone cases. The local production walkthrough verified both deliveries, the selected letter groups and the six comparison recordings. The first-install manifest has 453 entries.
- Upgrades from `5f9a52b` and `92dc4c6` requested three and seven new speech packs respectively. Neither fetched a previously saved pack. Both kept unfinished plans, used both learning languages for the new handoff without changing the profiles, played the new comparisons offline and finished both plans.
- The revised standalone download based on `ccdc0a0` reproduced byte for byte. All 231 embedded recordings decoded. Sixteen runs covered the eight cards in both languages, with 170 exact playback checks, 53 word inspections, 149 letter groups and six linked examples. The test observed no storage access or network requests. We checked 126 views and ran 56 automated accessibility scans. The two print pages matched the individual role sheets. Sam’s page had no candidate places or hours. The browser loaded the HTML in an offline blank document. File-manager behaviour remains untested.

- The same build passed 73 focused browser cases and all 30 installed-app cases. We reviewed 140 views of the handoff and sound comparisons with 60 automated accessibility scans. A separate walk through the guides reached 81 distinct in-app destinations. All 81 loaded and passed the automated scans.
- In a fresh offline context per language, a walkthrough visited every word in the two questions and 32 correction models. Across 16 rounds it checked 314 word occurrences, 872 letter groups and 346 audio plays, including the 32 comparisons with a word alone. Closing the guide returned focus at the end of all 34 lines. It found none of the private answers in the accessibility snapshots at 96 covered or cleared steps.

- The [repeatable walkthrough](scripts/verify-lantern.mjs) ran over identical game files. It includes a second visit to the question, 96 covered steps and 16 resets, with the same word, group and playback counts. The test compared both browser storage areas after each turn. Run `node scripts/verify-lantern.mjs` after `npm run build`. It checks agreement with the speech catalog and the letter guide. It cannot judge a speaker, test a screen reader’s announcements or establish a learning effect.
- See the [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) for the release build, public walkthrough and compatibility results.

## 29 December 2026 · An offline word and a new prediction

- A fresh install of `1e5cdcc` could show *nunca* without playing its recording. Both a keyboard walkthrough and a touch walkthrough stopped at that example. The new test failed with “Lesson audio not downloaded”. After the fix, 44 focused checks and a fresh installation confirmed the recording.
- In the clean build of `fa8612c` we compared the audio files byte by byte with `1e5cdcc`. The only addition to the starter was the existing 2,873-byte recording of *nunca*. Starter speech totals 9,333,019 bytes. All 12 comparison packs and the complete set of 13,029 clips stayed the same. The installation manifest has 454 entries.
- Lint, 1,398 unit and component checks in 132 files, 32 Python checks, 67 phone cases, 33 focused browser cases and 30 installed-app cases passed. The local production walkthrough covered both languages. Updating from `1e5cdcc` requested no new speech packs. Updating from `5f9a52b` requested three. Both updates installed *nunca* before optional audio, kept both profiles and allowed unfinished plans to be completed offline.
- Two offline walkthroughs tried the character preview, sound comparisons and Lantern Night in each language, reversing touch and keyboard input. Each checked six routes, four covered prompts and 37 exact playbacks. On the new Spanish question we checked 70 views, 70 playbacks, 30 word inspections, 30 automated accessibility scans and 104 keyboard focus positions. The guide walk opened and scanned 81 distinct destinations. No automated issues were flagged.
- These checks cover the recordings served and the paths a learner can take. They cannot judge how the voices sound to independent listeners, how a screen reader announces each change on a physical phone or what a learner retains.

- The [previous main run for `1e5cdcc`](https://github.com/RileyTheRiler/French-Game/actions/runs/52612787610) passed 736 end-to-end cases, the offline suite, the public walkthrough and 198 compatibility cases. The missed standalone word above is now exercised explicitly. See the [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) for the new revision.

## 29 December 2026 · Downloadable practice and observation

- Opening the direct link in the installed app initially failed the focus check. Waiting for the Progress page to finish its first focus and scroll pass fixed it. In the exported game, selecting the **x** in *six* after the Spanish *nunca* comparison sometimes left the button unselected. A touch trace showed the page moving between focus and click. Restricting the scroll anchoring change to the portable document kept the letter under the finger. The same language switch in the full app was stable.
- A clean install and build of `b920f97` passed lint, 1,400 unit and component tests in 133 files, 32 Python checks and 31 installed-app tests. The 455 installation entries exclude both HTML files. Both documents built identically with Node 20.20.2 and 24.22.3. All 364 speech files in the app were identical to those in `e0ea3ad`. The spelling check covered 44,014 word occurrences.
- The local release walkthrough matched both files served to their build output. Upgrades from `e0ea3ad` and `1e5cdcc` kept the French and Spanish profiles, finished both outstanding plans offline and fetched no new optional speech packs.
- In the portable player, all 469 distinct recordings matched the independent index and decoded. An offline walkthrough visited 21 growth moments per language, 16 partner cards, 32 examples and 32 visits to questions. It inspected 715 words and 2,209 letter groups and matched 439 plays to recording bytes. There were no remote requests, storage reads or runtime errors in this walkthrough.
- The same build passed 68 Chromium phone cases and 40 focused browser cases. The section passed 20 keyboard downloads with matching bytes, 30 focus checks and 20 automated accessibility scans across 50 views. All 82 distinct guide destinations loaded and passed a scan. The installed game cleared 16 partner turns and kept the answers covered in 96 checks.
- In the exported game, the letter held its position during seven taps at different widths, including after changing languages. There were 379 layout and interaction checks with 94 automated accessibility scans. The optional examples covered 842 letter tiles, 457 plays and 70 prediction words across 13 patterns. The six other words in the pool appeared as prompts or examples. All 76 had a matching spelling group and a recording.
- With the worksheet, we tested 424 choices across 88 prompts and 144 combinations of the two replies, including missing and uncertain answers. Twelve walkthroughs covered 200 views, 110 automated scans, test clipboard and fallback behaviour, clearing the sheet and one-page tagged print output.
- Most document checks load the saved HTML into a blank browser page with networking disabled. A separate local HTTP check exercised the Back button in Chromium. The two documents cleared private answers both on a fresh load and when restored from memory. Physical file managers, history in other browsers, assistive technology on real phones, voice judgements and delayed communication with a new partner still need independent checks.

- The [main run for `e0ea3ad`](https://github.com/RileyTheRiler/French-Game/actions/runs/52619776290) passed 738 end-to-end cases, the offline suite, the production walkthrough and 201 compatibility cases. The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) now checks the new downloads at the public address as well.

## 29 December 2026 · A game and a worksheet in separate tabs

- [Run 52627906336](https://github.com/RileyTheRiler/French-Game/actions/runs/52627906336) verified the public revision `23e795a`, both attachment names and both file bodies. All 740 end-to-end checks and the installation suite passed. Of 204 compatibility cases, 203 passed. WebKit twice timed out waiting for **Offline file** after the test replaced the game through `about:blank`.
- The [six-case comparison](https://github.com/RileyTheRiler/French-Game/actions/runs/52634068053) found four successful paths. Both failures used the intermediate blank document. The browser reported a script policy refusal. The worksheet had no radio buttons. Opening the worksheet by itself, through normal navigation or in a second tab allowed its script to run, with four radio buttons and the expected label.
- In `c3017d9` the compatibility test uses two tabs, checks startup errors and unexpected requests, verifies the selected radio button and checks both pages after switching focus. The production assets match the previous build, including the installed service worker. Both exports reproduce byte for byte with the same revision label. Local Chromium passed three repetitions.
- [Focused verification](https://github.com/RileyTheRiler/French-Game/actions/runs/52634487312) passed 27 cases with no retries. Three engines each ran three repetitions of three paths. One used separate tabs for the downloaded bytes. The other two opened real generated files in the hosted checkout with networking off, either in one tab or with the worksheet open first and a second tab for the game. The runner used phone settings for Chromium and WebKit, plus desktop Firefox. This leaves phone file managers, screen readers on real devices and independent listeners to check.

The clean build of `c3017d9` passed lint, the local production walkthrough and all 68 Chromium phone cases. The standard upgrade check reported “Use two different application builds” when given `23e795a`. The application entry and service worker files were identical. A separate check kept the installed page and worker, switched the server to the new release, downloaded both files on request and verified both new bodies. Neither entered the installation cache. The two language profiles and plans survived, and both plans finished offline. Actual upgrades from `e0ea3ad` and `1e5cdcc` passed the standard check with no new speech packs requested.

See the [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) for the public walkthrough and full browser suite on the revision with the corrected test.

## 2 January 2027 · French library setup

- Vitest passed 1,406 tests in 134 files. New tests cover the sixteen recommendation pairs, review timing, preference validation, merge precedence, independent think time, debounced changes, navigation flushes, malformed data and competing tabs.
- Chromium passed 51 existing checks across the collection, World, reading, keyboard, touch and smoke suites. All five setup checks passed against the local production build. These checks cover keyboard and phone input, 320 px at 200% text size, scoped axe scans, language isolation, old and new backups and invalid imports.
- One early simultaneous development run timed out on the route loading placeholder while the full unit suite and two other browser workers were running. Retested the same interaction on the build and in a separate run. No timeout or assertion was removed.
- Inspected the two illustrated screens at 390 and 1,366 CSS pixels and the Settings editor at 360. Vite generated 454 precache entries. This is local browser evidence, with no learner outcome or physical device claim.
- The separate development rerun passed all five setup checks. ESLint passed with zero warnings.

## 2 January 2027 · La Librairie

- All 21 chapters have 150–300 words, contextual glosses, a comprehension check and two discussion turns. Checked every level and genre combination and region lock, including direct links. 245 focused JavaScript tests and 33 Python speech tests passed.
- Checked all 1,239 distinct French words across the texts, recaps and discussions for sound coverage. Of 1,149 words found in Lexique, 1,051 matched an entry outright. Reviewed the differences, including vowel and schwa conventions. Lexicon coverage and spot listening cannot establish that every contextual reading, level or gloss is correct. Native-speaker and learner review is still needed.
- Decoded all 8,706 French clips. The 739 additions use 19 on-demand packs (8,957,813 bytes). The old byte ranges and filenames stayed unchanged. Retested whole-paragraph audio and switching to a single word.
- Passed 7 bookshop checks in development and all 12 onboarding and bookshop checks on the production build in Chromium. Includes saved words, duplicate and snooze handling, flashcard context, gated routes, discussion, mobile filters, keyboard input, scoped accessibility checks, 320 px at 200% text size and simulated editable dictation. No microphone or paid provider was used. Targeted lint and the build passed (460 precache entries).

## 2 January 2027 · Live voice

- The full suite passed 1,498 tests in 139 files before five additional call-lifecycle cases. All 30 focused client tests passed after adding those cases. The 36 server checks include invalid origin, invite and payload, unavailable quota storage, admission caps, short-lived secret exchange and hangup. Local Redis received 224 concurrent attempts. Three calls were reserved for the first invitation and 15 overall, matching both limits.
- All 51 browser checks across the existing town, collection, bookshop and regions passed. The 12 new Chromium checks use native SDP offer and answer generation, synthetic audio tracks and in-memory event delivery. They cover pointing, turn pace, barge-in, reward limits, review, guided drafts, access denial, late permission, navigation, scoped axe scans and enlarged phone text.
- The cloud browser’s managed policy supplied no direct network candidates for two local peers. A separate native WebRTC test on loopback with silent synthetic audio delivered frames both ways, exchanged pause, pointing and caption events and stopped the track on hangup. No microphone, paid provider or external conversation service was used. This does not establish model accuracy, comfort with pause lengths or production voice quality.
- Built 463 precache entries. No provider authorization, provider secret route or quota credential names were present in the browser JavaScript. The new installed-app case replayed a cached paragraph and kept a due word through a chapter discussion and bakery visit offline. The new Chromium phone compatibility case passed. The environment denied the Playwright browser download with HTTP 403. Firefox and WebKit checks are included in the repository’s hosted workflow.

## 2 January 2027 · Story meaning, pronunciation and controls

- The final 21 chapters contain 3,351 body words and 3,433 glossed words including titles. The glossary groups 123 distinct multiword expressions. The same phrase is scheduled whichever of its words is selected. Chapter review uses the selected occurrence even if the word repeats in the paragraph. On an existing *café* card, the passage can show “coffee shop” while the deck retains “coffee”.
- Sentence lengths were checked with the French sentence segmenter in Node 24 and the in-game tokenizer. The averages were 6.2 words on the first shelf, 8.1 on the second, 9.2 on the third and 12.1 on the fourth. This is a description of the sample. It cannot certify CEFR difficulty or comprehension.
- Compared words in the final chapter titles, texts, recaps, questions and model French replies with Lexique 3.83 using the repository’s comparison code. Among 1,236 written forms, 1,048 exact matches, 94 vowel or schwa variants, four further vowel differences (*ce*, *dehors*, *premier*, *première*) and 90 unlisted forms, including names, apostrophes and inversions. These are isolated-word checks. They do not measure connected speech or establish every contextual reading.
- Decoded all 13,876 MP3 clips with the speech audit. French has 8,740 primary and 74 alternate readings. Spanish has 5,013 primary and 49 alternate readings. All 34 Python sound checks passed. Listened to the added expressions and corrected several synthetic inputs. French gains 847 clips across 20 new packs of 9,434,666 bytes in total, requested on demand.
- Compared every main French clip against the prior release. 7,891 of 7,893 stayed byte-identical. The isolated *plu* and *plus* were corrected to /ply/. In the offline comparison set only the isolated *plus* changed. Pinned its pack and verified the other bytes. The old installation updated successfully from `eff51f3` to `0ef6f02` with the draft and both language profiles intact. Already-saved packs were reused.
- In Chromium the 100 selected production-build cases passed at `0ef6f02`, covering onboarding, bookshop, French collection reading, review, regions, sound inspection, town and voice. A separate small-phone test on the first build caught the new setup pushing the playroom offscreen. Two focused 320 × 640 touch checks then passed after `625f3ed`. They check both skip and completion, all three toy edges against navigation, recommendations and reload.
- While connected to a simulated partner, scrolled the Paris menu at 320 × 568, opened a word guide, muted the microphone, reached the last dish and ended the call. Matched the selected word to a card and checked the same story and bakery flow with voice disabled. The tests used no paid provider or physical microphone.
- Rebuilt at `cfff32e`. All 18 production-build tests for La Librairie, onboarding and the map passed. The deployment probe found the suggestions on a touch screen and verified the expected narration, a due card, a discussion reply and the bakery counter. The local function returned uncached JSON with live access off and denied anonymous admission. Checked the built JavaScript for server-only credential names and the provider’s client-secret endpoint. None were present.

## 2 January 2027 · Phone reading and release checks

- The combined local run passed 1,505 JavaScript tests across 140 files, 34 Python speech tests and lint. The 32 offline browser tests passed. The local release walkthrough played the French and Spanish activities, checked the two downloads and added the new French reading and discussion path. See the [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) for the corresponding public-site run.
- A 320 × 640 phone check at 200% root text size with wider spacing exposed a closing guillemet beyond the right edge in *La tasse bleue*. The paragraph containing *aujourd’hui ? »* used 341 px inside 278 px. Some model replies had just 135 px of text space beside the speaker button. The revised layout reserves space for the punctuation and moves speech below the button when needed.
- Rebuilt and passed all 21 [chapter checks](layouts/library.spec.js) in Chromium. Each exercise compared the displayed gloss data with the source, opened the longest word, scheduled it, finished the quiz and tried both discussion turns at the larger size. All 21 selected words and completion markers survived reload. The tests matched the bytes of 84 paragraphs, 42 spoken questions and 42 model replies during playback. These checks cover publishing and interaction. They cannot establish that a translation sounds natural or a learner understood it.
- A local WebRTC connection with synthetic media, the real admission handler, local Redis and a stand-in provider exchanged audio frames in both directions. Checked pointing, pause changes, captions, interruption, a single word and reward despite duplicate events, unchanged XP, local track cleanup and refusal at quota. After the client closed, the server sent its independent hangup to the stand-in at 120 seconds. No physical microphone or paid service was used.

## 2 January 2027 · Pointing and keyboard input

- All 69 Chromium phone compatibility cases passed. The original full development run at `c4c4c7a` passed 763 cases and failed the small-phone map check. At `b23e787` the rebuilt app passed all 32 focused browser cases covering the repaired map, onboarding, the bookshop and voice. The [main workflow](https://github.com/RileyTheRiler/French-Game/actions/workflows/ci.yml?query=branch%3Amain) runs the full suite on each release.
- In Paris, moving focus from *le jambon* to *le fromage* could silently select *saignant* when the menu scrolled. Logged pointer transitions at unchanged coordinates. The regression check reproduced the extra selection on the previous build. It passed in development and production builds after requiring mouse movement and cancelling pending hovers on explicit choices.
- On a local production build with a simulated partner, checked 35 scenes comprising eight calls, 21 chapter discussions and six markets. The 161 selections included three bakery items, 63 chapter expressions and 95 dishes and ingredients. The ordered lists matched, a pointer never prompted another reply, and each call closed its input track and data channel. These checks cover message delivery and lifecycle, not how a model interprets the words.
