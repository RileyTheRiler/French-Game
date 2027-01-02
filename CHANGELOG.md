# Changelog

## 27 December 2026 · Recovery and bilingual release

- Reconciled nine conflicted modules and two additional broken modules from an earlier successful preview.
- Kept the npm workflow and excluded generated development service workers from version control.
- Separated browser tests from Vitest discovery.
- Restored the video library, flashcard review controls and real-context tests. Fixed repeated review credits and a resetting clock in Falling Words.
- Fixed timer and review state in focus sessions, Daily Mix, conjugation and SRS. Moved computed values out of state synchronization effects.
- Replaced simulated audio scoring in Listen & Repeat with a local recorder, playback and self-check. Speech now respects the requested language.
- Constrained the French sentence builder, cloze and error games to solvable examples across all 30 original templates. Added generator tests for articles, punctuation and answer reconstruction.
- Added word-level IPA panels, letter groups, stress and silent-letter cues, sound tips, keyboard access, and slow/normal device speech. Bundled font files locally.
- Added eight illustrated first words, a seven-stage character, two neighbourhoods, keyboard and touch travel, and six delivery errands per language. Story progression is independent of free practice.
- Added a bilingual home, check-in, practice library, progress report and pronunciation study page. The shared player supports timed or untimed recall, speech comparison, two-turn dialogues, branched reading, grammar and writing. Original French routes remain available.
- Expanded the original bilingual curriculum to 24 situations and 480 cards per language. Each of six CEFR bands has four missions, with a starting check and an illustrative stage. Added coverage tests for card content, distractors, alternate responses, paths and goals.
- Added 5,116 offline-generated speech clips, normal and slow replay, comparison words for matching letter groups, a native install path, bilingual PWA assets, optional per-language downloads and network-disabled browser tests.
- Protected older French collection data against malformed values and stale tabs. Save results immediately, stop unnecessary local account writes, include study decks in exports and label the account demo clearly.
- Reconnected Memory Palace, personal milestones, the neighbourhood bakery and practice shortcuts. Fixed overlapping phone controls on the French menu and Falling Words. Return to the original collection or the bilingual world from the same navigation bar.
- Lead to newly unlocked locations after growth. Make all saved activities reachable.
- Restored Vercel Production on the main branch. Updated CI to use the runner’s Chrome and test both offline play and the deployed public game.

## The Paper Bird · linked chapters

- Authored a six-chapter adventure in French and Spanish with two meaningful paths per chapter. Added 30 reviewable tasks per language, 693 new speech clips and sound coverage tests.
- Connected the playroom, street and practice library to an illustrated story. Each decision changes an exchange, consequence, retelling and the next opening or final scene.
- Added a short phrase retrieval task, optional event ordering, local microphone replay and model retelling. A completed chapter contributes one situation to growth after four distinct independent successes.
- Added chapter, accessibility, offline and public release checks. Replaced the outdated French-only guide.

## Sound practice

- Added a listening game for seven sound contrasts in each language. Compare spellings after listening, play each word again or make a local recording. The Sounds lookup links a selected phoneme to a matching drill.
- Repaired the original French minimal-pair list and linked its drill to the same engine. Added model clips for the older pronunciation material. A speech-recognition service is optional and labelled separately from device-only recording.
- Repaired the older French pronunciation coach, shadowing, prosody and rhythm modes. Replaced elapsed button time and transcript-derived accent grades with real audio playback, optional dictation and an approximate audible duration. Preserved collection rewards separately.
- Fixed missing playback, phone control widths, repeated end rewards and a microphone remaining active after leaving a drill.
- Made street signs and story signs inspectable. Added sentence navigation with arrow keys and controls inside the pronunciation panel. Included the special /v/ in “neuf heures” and links in “les yeux” and “comment allez-vous”.

## Town conversations

- Added 12 residents per language, with 87 routes through French conversations and 78 through Spanish ones. Meet the baker as a toddler or the ticket agent as a teenager. Continue the play’s story at a design review, town meeting or rehearsal. All conversations are open in Practice.
- Added audio and an optional English meaning for the person’s line. Listen to possible replies, type a complete response, edit dictation, clarify misunderstandings and replay the exchange. Automatic audio is opt-in.
- Repaired all eight scenarios in the French call activity. Removed the countdown and automatic microphone requests. The call works with text alone. Legacy rewards are applied once per completed scenario visit.
- French question marks and other spaced punctuation stay with the preceding word on narrow lines.

## French text chats

- Preserved the eight scripted text chats, including character replies, time-delayed hints and difficulty settings. Prevented repeat submissions and delayed rewards after leaving. Unmatched text stays editable with suggested options.
- Updated nine free chat scenarios with topic-specific responses, a mobile vocabulary panel, synthesized models and inspectable words. A greeting, a drink order and a farewell now receive different responses from the first turn.
- Replaced letter grades and inferred fluency in the chat recap with detected topics, specific French suggestions, a transcript and example phrases. Kept the collection bonus separate from proficiency.
- Repaired old chat averages that could prevent the rest of the French collection from loading. New chat summaries omit typed messages.

## Town map and playroom

- Added maps for Bellevue and Villa Sol. Select one of seven landmarks to hear its name, look up its sounds, see nearby people and stories, or preview the next stage.
- Added travel along the illustrated streets. An errand’s destination clue stays with the character. People who prefer reduced motion arrive immediately. Leaving the map or switching languages cancels an unfinished trip.
- Kept the character’s current age when returning to familiar toys. Fixed a cropped toy on narrow phones and kept the travel action above mobile navigation.
- Adjusted the story chapter selector and route choices after an overflow check failed on WebKit. Added screen geometry to future failure reports.


## Starting checks, sounds and playthroughs

- Added an expandable answer review to each band in the starting check. Compare responses with spoken model sentences, read explanations and inspect the words in verb prompts. Corrected an ambiguous French participle question at C2 and clarified present-tense prompts in both languages.
- Made missed spellings inspectable. Feedback now points out the letters that need to change, including ñ in Spanish. French construction tiles keep punctuation with the last word.
- Updated French readings for *aujourd’hui*, compounds and names. Updated Spanish sc, xc, stress boundaries and the pronunciation of *Oaxaca*.
- Regenerated 3,880 French and 3,265 Spanish examples. The Spanish sound game presents both words in the same short phrase. Linked French examples use the same word boundaries as the pronunciation panel.
- Added a release audit from the playroom to Mentor, including every core card for each language. Extended public smoke coverage to the starting review. Kept text legible through the original collection’s page transitions.

## Keyboard and first-frame contrast

- Keep the two French chat logs at full contrast while opening the scene.
- Move keyboard focus as a new toy round is displayed so a delayed callback cannot change a learner’s choice.

## French collection repairs

- Repaired two ambiguous puzzles and the zero-second freeze in seven survival scenes. Added contextual hints, untimed practice, spoken choices and explanations on retry.
- Restored Memory Match after a wrong pair, protected hidden answers, enabled the existing eight-pair option and added an end-of-round review with audio.
- Restored all 15 dictations on browsers without a system voice. Learners can choose a set, replay slowly, see accent differences and retry.
- Replaced the old regional silhouettes with locally bundled geography, city buttons and previews. All six destinations now have spoken examples, usable food controls, English glosses and a practical exchange for each cultural topic.

## Reading, listening and pronunciation in the French collection

- Compared three readings of *dix* on Sounds, including the silent ending in *dix minutes* and /z/ in *dix heures*. The inspector can replay the isolated form alongside contextual speech.
- Restored all five readers and 22 possible paths through the earlier stories. Added read-aloud, tappable glossary entries, comprehension feedback, retry and optional translations.
- Added 527 clips across French passages, examples, linked words and writing prompts. Removed the external translation service from vocabulary audio. Study can cache one topic at a time.
- Separated listening, spelling and flipping on review cards. Corrected number and colour cues, let learners review phrases saved from cultural articles and repaired custom deck and quiz creation.
- Made sentence playlists play real examples. Listen & Repeat now stops cleanly and supports practice without microphone access. Tracing retains ink when toggling a guide and accepts keyboard input.
- Caught additional missing component imports before release. Removed first-frame fades on headers and chat vocabulary that occasionally obscured text during accessibility checks.

## Illustrated listening in both languages

- Play nine [listening scenes](https://french-game-beryl.vercel.app/scenes) in French and nine in Spanish. The examples range from buying a pastry and asking for directions to interpreting a news report and predicting a mystery’s ending.
- Switch among bilingual, single-language and hidden captions. Slow the speaker down, replay a line or inspect a word to pause the scene. The arrows also work without audio.
- Listen for a clue after a miss and try again. Compare your own optional recording with a model reply and use the language in a related town exchange, mission or story.
- Restored the French collection’s Media Center and Video Immersion activities. Kept their identifiers and best results. Replaced missing film files and silent placeholders with local narration and original illustrations.

## French conjugation practice

- Reconnected Enter to the active Conjugation Blitz form. Added an untimed option, pause for word inspection, accent entry and a chance to practise missed forms. Added 108 complete examples with audio in three tenses.
- Restored the missing verb table cells and audio for the models. Removed duplicate distractors and corrected adjective placement and the choices before *homme*. Each mixed round covers all three drills without repeating the same exercise.
- Updated 315 French audio entries, including words, pronoun and verb combinations, sentence examples and the adjective phrases.

## French sentence practice

- Restored the missing hint and explained all 22 grammar answers using a complete French model, translation and rule. The category accuracy calculation skips guided turns.
- Made the fill-in and correction games playable by keyboard. Each round samples five different prompts, leaves time for corrections and plays the full sentence before the learner moves on.
- Restored typing in Sentence Builder. Learners can alternate between tiles and a draft, insert accents, review a short grammar lesson or ask for a model. Fixed lost hint tokens, incorrect article suggestions, repeated scoring and delayed navigation after leaving a game.
- Kept Speed Run and its five-second bonus. Reading a word's sounds or changing tabs pauses the clock.
- Added 208 French clips and checks for the spoken examples, spelling, hint use, replay and phone layouts.

## French review and Falling Words

- Fixed a crash when revealing a word with a bilingual example. Review accepts both old text examples and current bilingual examples. Learners can hear the word and the sentence, then inspect their spelling and sounds.
- Repaired the context index for 137 vocabulary items. The 177 examples include exact lines from the collection’s stories and conversations. Added 25 audio clips.
- Repaired overdue ordering, the shorter interval for repeated errors, the last turn of Daily Mix and missing results on the completion screen. Revealing the listening prompt marks it as guided.
- Separated the falling cards on phones. Added pause, a missed-word list with audio, a single spoken prompt with replay, and keyboard access to the end of a round. Fixes cover switching the timer, comparing a previous score mid-round and typing accents.
- Optional voice input can catch a French word if the browser transcribes it while that card is visible. The user can keep typing after a mismatch.

## B1 restaurant exchange

- Changed *Je aimerais* to *J’aimerais* in the completed sentence about milk in a dish. Replaced the spoken model and added a check for French elision. Tests now require audio for the completed grammar, verb and correction prompts in both courses.

## French accessibility follow-up

- Keep grammar explanations readable while their panel opens. Check both timer modes on a phone and the return to the bilingual game.

## Practice evidence

- Keep early retries from moving a bilingual card straight to a much longer interval. Leave misses in the revisit list until a correct answer after a full day. Hints generate a reminder without lowering the ease factor.
- Separate the results of choosing, arranging and typing on delayed reviews. Keep both guided attempts and alternative translations visible. Use different cards when suggesting difficulty, so rapid repeats cannot inflate the evidence.

- Replaced the French collection’s fluency dates, retention percentages, speed-based skill scores and learning-style labels with counts of attempts, practice preferences and targeted suggestions. Added a topic-specific flashcard route, kept snoozes and stopped early correct answers from lengthening the interval.
- Fixed the calendar’s missing current week and UTC date shift. Ignore word imports for practice counts. Added an accessible list of dates, an accessible name for the notification close button and direct navigation between reports.

## 27 December 2026 · Festival messages

- Added 24 original writing exchanges per language in six connected chapters. Each asks for a new use of a phrase from a mission, with a cue, a chance to revise and spoken examples.
- Added first-draft categories to Progress and kept unrecognised wording available for comparison. No text is saved.
- Added 437 audio clips and corresponding pronunciation support. Extended the mobile, offline and release checks to cover the new writing activity.

## 27 December 2026 · A second reading

- Added 48 optional follow-up questions supported by direct quotations, with passage playback and word inspection. Players can skip the second question without losing progress.
- Grouped the original reading answers by type in Progress. A different question on a familiar passage adds no extra score.
- Kept Spanish opening marks, closing punctuation and French punctuation spaces attached to their words on narrow screens.

## 27 December 2026 · French practice goals

- Connected both French target controls to the same saved preference and a mission at the chosen band. Retired the comparison of XP with CEFR levels.
- Repaired the weekly goal save and recovered the specific null value left behind by the earlier dialog. Added an accessible, keyboard-operable dialog with examples of what players can practise at each band.
- Connected speed and hint preferences to Falling Words. The desktop game shows catches and drops from the current round, including repeat drops. An empty round starts without an accuracy percentage.

## 27 December 2026 · Transparent reminders

- Counted untried French cards separately from previous attempts. Earlier due dates get priority. Daily Mix chooses examples from ready words without estimating a probability of recall.
- Removed the role of response speed in review dates, and the old recency bonus in selecting grammar to revisit. Preserved prior save fields.
- Changed light and dark colours together on toggles so that switching practice levels stays readable throughout.

## 27 December 2026 · Learning research for players

- Added [How practice works](https://french-game-beryl.vercel.app/evidence) to Progress and Practice. It pairs an actual mission with a new request at the selected band and gives sources and limitations for all 14 practice modes.
- Added a [learning evidence review](docs/LEARNING_EVIDENCE.md), a description of what each result represents, and a proposal for a controlled learner study. It introduces no telemetry.
- Added source coverage, keyboard, accessibility and offline checks. The release script opens a source entry and plays both reading questions on the production site.

## 27 December 2026 · Word sounds in hints and corrections

- Learners can inspect the French and Spanish examples inside explanations, including in the original French conversation dialog. English instructions stay in English.
- Added 23 recordings to the offline voice catalog. Existing recordings and the plain wording of the lesson notes are unchanged.
- Tested keyboard, pointer and touch-sized controls, a return to the correction with Escape and the distinction between guided and independent answers.

## 28 December 2026 · Grammar lessons in both languages

- Recovered the four introductory and two advanced French topics. Added six Spanish counterparts in [Grammar lessons](https://french-game-beryl.vercel.app/lessons). Switching languages opens the corresponding topic.
- Added 161 spoken examples, 38 questions with feedback and 12 open-ended messages. Previously displayed answers now require a response or a deliberate reveal.
- Repaired ambiguous questions, spelling guidance, regular verb exceptions, and the French link in *qu’ils aient*. Added 267 audio clips and preserved all previous recordings.
- The original French lesson URLs keep their rewards. The new in-lesson summary separates first answers typed before choices, attempts with choices and reveals.

## 2026-12-28 · At work

- Added [four workplaces](https://french-game-beryl.vercel.app/work) in French and Spanish. Find the missing detail in an email or reply to a colleague. Record and compare a response privately or skip recording altogether.
- Repaired the original French technology email and replaced the repeated meeting with separate business, technology, healthcare and legal exchanges. Removed automatic advancement and negative rewards.
- Added 359 speech clips across both languages. In French [Sounds](https://french-game-beryl.vercel.app/sounds), hear how *plus* changes in *plus tôt*, *À plus !* and *plus utile*.

## 2026-12-28 · French in context

- Restored [Dialect tours](https://french-game-beryl.vercel.app/real-world/dialects) and [Slang & verlan](https://french-game-beryl.vercel.app/real-world/slang). Search by meaning or word, explore 39 situations in nine groups and pass a message on in other words. Use the same options on a retry and decide when to move on.
- Clarified regional and register notes. Added the [dictionary checks](docs/FRENCH_USAGE.md). Text messages show the abbreviation and offer an expanded version with speech and interactive words.
- Added 294 French clips. Inspect the final consonants in *quatre-vingt-dix ans*, *quatre-vingt-dix personnes* and *quatre-vingt-neuf ans*. Corrected the synthetic readings of *thiéboudiène*, *cimer* and *hibiscus*.

## 28 December 2026 · French writing and scripted exchanges

- Reopened the French practice room with four writing tasks, three annotated samples and five fictional partners. Try an exchange, check a draft, revise it and compare with a model. Sample annotations support touch and keyboard selection.
- Replaced automatic praise and simulated reviewer delays with 13 optional, local language checks. Added spoken prompts and examples, a clear limit on feedback, a reader’s goal and a local recording option. Kept saved work and earlier conversations available.
- Labelled local game rivals, contacts and rankings as simulations. Weekly points now use the last seven days of recorded activity.

## 28 December 2026 · Phone play

- Fixed overlapping Falling Words prompts with reduced motion enabled. Added a screen resize test that checks each displayed position against its intended position.

## 28 December 2026 · Festival relay

- Added six illustrated situations in French and Spanish. Listen to a request and ask about a missing detail, or sit together and take turns with the speaker card. Choose a tray, set a table, send the van, book a room, publish a notice or cue the ending of The Paper Bird.
- Added a check for each part of the decision, a chance to clarify the request, an optional recorded follow-up and a link to a related written task. No speaking grade or session history is added.
- Extended the [practice guide](https://french-game-beryl.vercel.app/evidence) with research on clarification. Added 232 recordings and linked readings in French, including *grand écran* and *bien accordé*.

- Fixed a flicker that could make **Next** hard to use at the edge of a story button. Primary actions, choices and interactive cards keep their position on hover.

## 28 December 2026 · French vocabulary check and practice preferences

- Repaired the results screen after the ninth word. Added **I’m not sure**, examples with audio, a review of every answer and an optional written try for three words.
- Kept the original first reward and existing saves. Replays no longer change the record. The summary describes this sample without assigning a level.
- Shortcuts chosen in [practice preferences](https://french-game-beryl.vercel.app/profile-quiz) now open real exercises in [the French plan](https://french-game-beryl.vercel.app/learn). Weekly changes are optional. Both the preferences and [French word check](https://french-game-beryl.vercel.app/placement) can be reopened.

## 28 December 2026 · French Focus Training

- Repaired the three [Focus activities](https://french-game-beryl.vercel.app/focus). Review grammar with a spoken model or choose the meaning of a French recording. Ask for the spelling to continue if audio is unavailable.
- Added the untimed sprint, pausing for pronunciation help and a chance to revisit the missed words. Preserved original rewards and gave incomplete decks a link to another activity.
- Reused the correction and timing controls from Daily Mix. Corrected the order of the listening difficulty settings, separated spelling support from independent answers and made sentences starting with a blank work with the word inspector.

- Fixed a race in Daily Mix and Focus where the clock could run out after opening pronunciation help on a busy screen.

## 28 December 2026 · Compare two speakers

- Added 56 French and 49 Spanish clips in a second synthetic voice. Compare the same word after a turn, from the word inspector or in a mixed listening round.
- Added separate counts for questions answered and words compared. A missing recording offers an explicit alternative. The course downloads include the new audio, while the starter audio is unchanged.
- Listed the recording credits and documented the limits of comparing two speakers.

## 28 December 2026 · Spelling in context

- Added five French and four Spanish scenes. Try the word before a letter clue, repair it and pass on the four-message exchange orally. A recording is optional.
- Progress can suggest a scene for recurring spelling differences across distinct words. Older results stay intact. The optional card information contains only model words and expected letters.
- Accepted French *coute* and *de source sure* in their course contexts, added 32 more linked readings of *est* and corrected the voice in the two recordings of *s’épuise*.

## 28 December 2026 · Independent review materials

- Added six offline listening forms and a separate coordinator key. Run `npm run review:voices` to generate a fresh set. Added item review guidance, calibration examples and a proposed study of delayed communication.

## 28 December 2026 · Word stress in Spanish

- The friend in Weekend plans now suggests a *pícnic* with the same spelling, recording stress and underlined first vowel as the festival order. Returning players can still use the old spelling in a reply.
- The neighbours in the festival accept *Alex* and *Álex*. Both play the same character’s name with a stressed first syllable. The word panel explains why.
- Added a reproducible [Spanish pronunciation check](docs/SPEECH.md#checking-spanish-word-stress) for course editors. It reports missing entries, sound differences and stress differences separately.

## 28 December 2026 · Repeatable release checks

- The production check now plays a Spanish sentence and the word *pícnic* from its sound panel. It verifies both audio files and checks which vowel is underlined.
- The [review kit](docs/VALIDATION.md) asks listeners to locate stress in six Spanish words before hearing any full sentences. The separate key records the intended syllables.
- Added a test command for bilingual page layouts and accessibility at phone, tablet and desktop widths.

## 28 December 2026 · Keyboard reading

- Reach an entire phrase with one Tab stop in both languages and the French collection. Use the left and right arrows or Home and End to focus words. Enter opens pronunciation. Escape returns to the selected word, including one reached inside the panel.
- Passage controls show a shortcut guide after keyboard focus. The guide stays in place for that phrase when switching from keys to a mouse or touch. The reading focus appears once when it matches the mission title.
- Speech headings retain the complete target phrase in the browser accessibility tree. Answer choices are still single controls.

## 28 December 2026 · Slower playback

- Selecting **Slowly** while a recording plays restarts it from the beginning without reloading the same clip. A different word, speaker, language or cache requirement gets a fresh player.
- The compatibility check now waits for slow playback to finish and confirms that the next voice actually starts at normal speed.

## 28 December 2026 · French pronunciation review

- Compare the second c in *convainc* and *convaincre* on the Sounds page. Hear both forms and inspect the letters in each. Letter names used for clothing sizes now have their own readings.
- Corrected mappings for *gourmet*, *enverrai*, *enverront* and three loanwords. Regenerated thirteen French recordings including the verb pair’s infinitive, *froment*, *porc*, *répétions* and three shopping prompts.
- Added a reproducible [French dictionary comparison](docs/FRENCH_SOUNDS.md), two separate listening forms and a release check for the exact French verb recordings.

## 28 December 2026 · More ways to answer

- Added 46 accepted vocabulary replies across 25 cards. The game now recognises 95 alternatives alongside the 288 taught terms. Prompts make the article requirement clearer. You can compare your own translation without scoring it.
- After answering, listen to the wording you used and expand **Also accepted** to hear another option. Thirteen cards explain a distinction, including the difference between a right turn and going straight. Tap the examples to compare their sounds.
- Added 132 recordings, arranged the Spanish accent keys in two rows on narrow screens and published the [word choices and dictionary checks](docs/VOCABULARY.md).
- Updated playback tests to check that a slower replay rewinds and only one recording plays, including when a browser reuses a player.

## 28 December 2026 · Independent translation review

- Added 12 offline [vocabulary review sheets](docs/VALIDATION.md#vocabulary-review) and a separate key. The sheets use the same article cues as the game.
- Added a local comparison with the course’s answer checker. The report lists counts and item codes and keeps submitted translations out of the output. No responses have been collected.

## 28 December · Spanish sounds on a train trip

- Added **A day by the river** to Spanish [Letters & sounds](https://french-game-beryl.vercel.app/sounds). Tap the word or its syllables to compare *vía* with *viaje*, *río* with *barrio* and *día* with *diez*. Listen for directions and check the meaning at each stop.
- Revised 311 Spanish synthetic recordings and included six new dialogue lines and one new individual word. Save the updated Spanish audio again before a trip offline.
- Added separate word and dialogue forms to the [listening review](docs/VALIDATION.md). The release test compares the exact audio played for the six words and three replies with the packaged recordings.

## 28 December · Character milestones

- Added 18 four-turn scenes to the progression model. Town situations and a character’s own story have separate requirements. Future-band practice cannot trigger several promotions in a row.
- Kept previous unlocks intact and separated the record of support during a scene from independent practice results.

- Added the red kite story in France French and Mexican Spanish, with 72 turns in each language and 578 new speech clips. Reviewed the mappings for *club*, *conclu* and *pèse*.

- Added the growth journal and interactive life story. Return to earlier scenes, inspect spoken models and try a fresh line with typing or tiles. A player can keep the current character when accepting a practice recommendation. The character reaches, crawls and stands before walking, then changes a little after each turn.

- Refined the opening five objects separately by language and moved a less frequently reported word into the French caregiver’s line. Added [supporting observations](docs/GROWTH.md), a reproducible check and an in-game explanation. Keep an explicitly selected practice band through later changes of age.

- Added [Play in the park](https://french-game-beryl.vercel.app/grow/moves) with 21 actions and an optional listening game per language. Return to previous movements and compare what a caregiver and the growing character say. The park supports reduced motion, word inspection and downloaded speech.
- Recorded 68 additional clips for the park. Reworked 68 Spanish lines where the primary voice could insert a stop between words, including 60 earlier prompts, and clarified the /p/ in one French park line. Added tests for those Spanish boundaries, phone play, offline resumption and the exact speech played on the live site.

- Wrote the [game concept](docs/CONCEPT.md) for the movement build and requested an independent AI critique. Prioritised an early, age-independent conversation with consequences.

- Added [Lina’s picnic](https://french-game-beryl.vercel.app/picnic). Choose an indoor meeting by writing to a friend, confirm what she understood, then help Sam pick up food or a passenger. Both plans work from the first screen in French or Spanish. The outcome can be revisited without keeping the learner’s drafts.

- Added **How familiar words grow** in the growth journal. Follow water, a parent, the ball and the kite in examples the player has met. Listen again, inspect sounds and compare grammar. Documented six samples of variation in caregiver reports at the same age.

- Fixed guided replies after a misunderstanding in the picnic. A suggested phrase replaces the last unsuccessful wording. Editing it by hand first keeps the edit and adds the new phrase after it.

- Extended the picnic conversation to understand alternative wording such as *Retrouve-moi*, *Je t’attends*, *Nos juntamos* and *Podemos vernos*. Sam can now hear which detail you reject and which one you mean. Unresolved replies offer a more specific suggestion.

- Added a picture guide under **What do the ages mean?** in the growth journal. Hear each playroom word and see how many caregivers reported understanding and saying it. The guide keeps the character and the learner record unchanged. [Follow the ball across the two checklists](docs/GROWTH.md#one-word-on-two-checklists).

- Corrected the letter groups for /j/ in *soleil*, *bouteille*, *travaille* and related words. Extended French lookups and comparison words. Preserved the pronunciations used by existing audio.

- Added **Same last sound?** to French [Letters & sounds](https://french-game-beryl.vercel.app/sounds). Six pairs and seven sentence examples connect what you hear to what you read. Select a word for its full breakdown or reveal both spellings immediately. This activity leaves the language profiles alone.

## 28 December 2026 · Other ways to say it

- The red kite story now acknowledges 42 existing alternatives in 33 turns. Hear the wording you chose, compare it with the story model and look up any word. **Look back** offers the same comparisons without storing which reply you used.
- The story now explains the shortage of pears and Lina actually promises to bring the string before you report it. A later starting place no longer earns a duplicate “New stage” announcement while visiting an earlier scene.
- Added 51 recordings and replaced five. The directions keep the final consonant silent in *pont et*. Compare a Spanish tap in *coro* with the trill in *corro*. To take all the updated recordings offline, choose **Save audio** in Sounds in each language. Earlier progress stays on the device.

## 28 December 2026 · A separate challenge for each activity

- Daily mix can offer an easier correction and a harder listening question together. Practice and Progress show the counts behind these choices. Players can choose one level for the round.
- Open **Why this card?** to see which cards were already due, which give a second try and which draw on recent attempts. The explanation stays tied to the start of that round.
- Recommendations distinguish practising a correction from choosing a form. They also keep story questions separate from other reading.
- Reuse existing card histories for each language. The change leaves the selected level, the character’s age, the schedule and the save format in place.

## 29 December 2026 · Lina’s sticker book

- Revisit the garden from **Where did it go?** through Practice, the growth journal or the end of the scene. The two-page game is open at any age.
- Tell Lina where one of four familiar objects belongs. Compare her page with yours and correct a misunderstanding. Switch roles and use her clue to complete a new picture.
- Type a reply or edit a phrase. Listen, read or use a text description and keyboard controls. Compare the two positions at either landmark. In French, hear two ways to ask the same question.
- Added 40 recordings and included the lines and individual word clips in the offline installation. No additional account, saved drafts, microphone or change to a profile is needed.

## 29 December 2026 · Words alone and together

- Compare the same French word alone and in a phrase. In **Letters & sounds**, try *sans sucre*, *sans alcool* and *trois heures et demie*. The highlighted letter changes with its neighbour.
- Inspect silent e before r in *publierons*, *vérifierons* and *justifierait*, or the vowel and glide represented by one i in *devrions* and *maintiendrions*.
- See syllable divisions in 709 recorded Spanish words. Tap a vowel in *mediodía* to highlight its neighbour and see how the two sounds fit together.
- Added 49 short French recordings and replaced 39 French and nine Spanish clips. Existing full audio downloads can reuse 129 of the 161 primary packs. The four new listening review forms keep individual words separate from context.
- Lina’s sticker game clears the audio warning once a retry starts successfully. If playback is blocked, **Read clue** remains available.

## 29 December 2026 · Play together

- Open **Play together** from Practice or the sticker book. Two people can ask, describe, check a guess and give another clue across four fresh garden pictures in either language.
- A private drawing appears only after the player opens it. Hiding it removes the drawing, its description and the example. The listener can choose by text or picture, make a correction or compare without a guess.
- Text view, normal and slow speech, the pronunciation panel and keyboard controls work offline. The album summary sits on the open page. A new game starts with new pictures and leaves both learning profiles alone.
- [Lost & found](docs/PARTNERS.md) adds 32 separate role sheets for a station and a market. Mark an initial idea and final choice on paper or in an offline browser. The generator can also produce tagged A4 PDFs.

## 29 December 2026 · Enlarged text

- The main menu and practice levels can use two rows. The language name, mix size and level labels stay together.
- At narrow widths, **Check** or **Send** can move below the text field. Accent keys grow vertically with the text.
- The playroom leaves space for the full prompt and its speaker button above the toys. The partner cover, role descriptions and chapter selector adapt to the available space.
- When you scroll down to **Next** or **Previous**, the new word now opens at its spelling and pronunciation. On a small screen these buttons fit on separate rows.
- In conversations, the listening control stays beside or directly below the line it plays. The spelling exercise keeps a full-width answer field when the input and button are stacked.
- Correct a spelling or practise a grammar form with doubled text and extra spacing. On a narrow phone the button now stays in the same column as the answer.

## 29 December 2026 · Finish your turn before an update

- A downloaded update waits for all LingoLift tabs and app windows to close. You can finish writing or open another activity in the current version. Close the game after your turn and open it again to start the update.
- If an activity file cannot load, choose **Back to the world** or **Reload activity**. You can retry the original address in the older French collection too.

## 29 December 2026 · Try a phrase

- Once you have chosen a picture, try a short line in your own words. Listen to one possible answer at two speeds and explore its letter groups. All sixteen examples are available offline with the starter audio.
- Open the growth journal to try a phrase again or compare reports across four ages. Choose the noun beside the later samples to hear it on its own.
- Each language has its own 24-month grammar example. The checklists never set the stage or activity level.

## 29 December 2026 · Keep a sound selected

- Hover over a spelling group or focus it to preview the sound. Click, tap or press Enter to keep that group selected while moving to a comparison. Select another group to change it or select the same one again to clear.
- A longer pronunciation note can scroll inside the panel without moving the letters under the pointer. Each comparison button announces the whole word even when it highlights a few letters.
- After installation, hear every comparison word even without a system voice or a full language download. Try **R** in *Regarde* or **M** in *Mira*. The starter audio includes a second voice for six words from the opening activities.

## 29 December 2026 · One spelling, several sounds

- Select **x** in *taxi* or *México*. Choose **Compare x across words** and play each example. The new panel covers eight French and five Spanish spellings. It opens within the word panel and makes room for the last example on a phone.
- The letter tiles can now compare groups that carry several sounds, such as **oin** in *point*. Searching for *españa* or *méxico* no longer suggests the same word with different capitals. The reading for *soleil* puts the vowel in the recording first and keeps the other reading visible.
- Try [Sound walks](https://french-game-beryl.vercel.app/sounds/walk). Help Lina find a ball, plan a boat trip, get to a party or describe missing luggage. There are 26 short exchanges and four final messages. **Sound key** lets you check a different pattern without giving up your turn.
- The four walks include recordings, spelling help and a change of plan to try aloud. All work after installation. The game leaves your level and learning profile unchanged. [Try a new message with a listener](docs/SOUND_WALKS.md#try-a-new-message).

## 29 December 2026 · Asking for something at home

- Choose **Noun and verb** in the growth journal to count forms marking both the picture noun and the verb “to want”. All eight pictures in each language have a new prompt, a recorded model and a chance to change the request. A new picture hides the previous answer.
- Added fourteen recordings and reused four existing lines. Individual words, requests, normal speed and slower playback work with the starter download. The previous primary audio packs keep their addresses.
- Withdrew the French grammar comparison from the journal after checking the analysis code. The book excludes France French from that analysis. Kept the separate combining-words item in Mexican Spanish. The [source note](docs/GROWTH.md#how-much-grammar-can-the-same-age-include) describes the correction.

## 29 December 2026 · One change at the market

- Fixed a phone interaction where a new word under the last tap could open a pronunciation panel over the next action. You can still tap a word, move over it with a mouse or open it with a keyboard.
- [Lina’s order](https://french-game-beryl.vercel.app/sounds) gives you a message, four pictures and a change of plan. Pick up the right order and ask the seller for it. The first message is always available. You can slow either message down, read it or inspect the sounds.
- Try *maïs* and *mais*. The guide now shows both vowels and the final /s/ in *maïs*, and separate vowels in *Noël*. In Spanish compare the glide in *pingüino* with the silent **u** of *guitarra*. Try *bilingüe* next.
- Added 31 recordings. Both market scenes and word examples play offline after installation. Retrying an order leaves the learner profile alone.

## 29 December 2026 · Two sounds for one Spanish letter

- Compare the two **n** letters in *pingüino*, the two **v** letters in *vivir* or the two **b** letters in *bebé*. The highlighted letter shows which one to try next. Use touch, mouse or keyboard.
- Learn how the next consonant can change the way you say an **n**. Try a different degree of lip or tongue contact in *beber*, *dado* and *agua*. Each tip keeps the word’s broad transcription and offers examples of the same pronunciation pattern.
- Play twelve more of the existing Spanish recordings in the starter download. The new examples add 43,560 bytes across the two comparison files. No microphone, score or profile change is involved.

## 29 December 2026 · A message for the rehearsal desk

- [Backstage passes](https://french-game-beryl.vercel.app/sounds/rehearsal) lets you hear a message, ask how many people to expect, reserve the right passes and leave a note for Sam. Each of four calls in each language works by sound or text. Compare both versions at the end.
- [Letters & sounds](https://french-game-beryl.vercel.app/sounds) includes 13 recorded French spelling examples and 38,062 more dictionary forms. Try *août*, *œufs*, *crayon*, *album* or *eurent*. Search stays local. The dictionary file can be used after installation without a connection.
- Added 47 recordings across the two languages and replaced the isolated French *attendent* and *dehors*. The original 14 listening review forms still reproduce. Eight additional [rehearsal forms](docs/BACKSTAGE.md) keep the answer key separate.

## 2026-12-29 · From a booking to a request

- Open [Travel desk](https://french-game-beryl.vercel.app/sounds/travel) to book a ticket or a bicycle in French, or drive a guest to the right place in Spanish. The question may come first or last. Try confirming each plan and switch to the guest’s role.
- Choose a pronounced letter group in a recorded single word to hear it in another example. Try *TGV* and *VTT*, *match* and *sandwich*, or Spanish *marketing* and *camping*. Compare **ou** in French *louer* and *loue*.
- Added 24 speech clips. The offline update can reuse the earlier file of 458 comparison recordings. When one comparison file is unavailable the app can still use the other and any saved full audio.
- [A new listening review](docs/TRAVEL.md) asks for the requested action before supplying choices. Listeners can give the meaning in their own words and mark the other detail separately.

## 29 December 2026 · Six books, five photos and a day with Pierre

- Reopened the first two library books from the start of the French collection. Added six illustrated covers, recorded passages, phrase meanings, evidence for each answer and a chance to retell a changed detail.
- Added ten spoken photo requests across five illustrated stops. Ask Lina for the other picture and play again with the opposite requests. Kept the five original trivia questions with corrections, feedback and a replay.
- Connected 15 existing Sentence Builder lines to three conversations. Type or use tiles, compare the two speakers, act on a detail and try a new plan before hearing the model.
- Added 125 French recordings in four downloadable files and [15 listening forms](docs/FRENCH_STORIES.md). The full audio download reuses every file from the previous release.
- Stopped a cancelled dictation from clearing a typed answer or catching a word after pause. A new take now ignores interim results and old callbacks. Added a cancel control in Falling Words. The older text comparison helper no longer estimates pronunciation, rhythm or individual phonemes from a transcript.
- Repaired Escape during an opening pronunciation preview and kept the word available to click when the preview is tall. Kept accents, elisions and ligatures distinct during vocabulary lookup. Honoured reduced motion in the French menus and kept controls usable at larger text sizes.
- Kept the install offer available across routes and handled cancellation and already-used prompts. Updated collection providers and added a warning-free lint check to the build.

## 29 December 2026 · Our picture book

- Choose **Child** or **Grown-up** in the French or Spanish playroom. Find the same first words together. In the adult role, ask for missing information and decide where each picture belongs. Show Mum the right toy and answer two of her questions at the end.
- Compare *pour moi* with *pour toi*, or *para mí* with *para ti*. Try a spoken question, check a typed one or use an example. Listen at either speed, read the answer or open a word to explore its sounds.
- Change roles mid-book. A missing sticker and a repeated fifth picture after the last page were fixed. Phone players can reach the next action without the navigation bar covering it.
- Add 39 synthetic recordings without changing old file locations. Keep both roles playable offline and prepare six short [listening forms](docs/PICTURE_BOOK.md) per language.

### 29 December 2026 · Keep the replies readable

- Switch text and background together when showing or hiding picture-book replies and opening or closing Lina’s market order. Keyboard and touch actions stay the same.

## 29 December 2026 · Read a passage

- Open any of the 48 course readings or bring a short French or Spanish text to [Sounds](https://french-game-beryl.vercel.app/sounds/read). Inspect a word and cover it directly from the pronunciation card.
- Try to recover a word from context. Use a first letter, replay, accent key or reveal. Repeated spellings on the same page stay hidden together.
- Keep new passages in the tab. Pasted text uses cached audio or a browser voice identified as local. Reading still works without either.
- Use the same word controls in the French importer. Review matching senses before choosing whether to add a new entry.
- Hear the first bakery reading in each language after installing the game. Save the language audio for the other passages.

## 29 December 2026 · A garden by the bakery

- Play hide and seek in both languages. Mum moves the toys. Use a picture, a question or a short request to find out where yours went. Hide a different toy and watch Lina follow your directions. Change the words when she reaches the wrong place.
- See how your character takes part at different points in the story. Compare a noun or Mum with the words for “there” and “where” on matched forms from France and Mexico. The counts describe words people reported, never a learner’s age.
- Keep the controls apart on small screens. Hear the calls, clues, word sounds and corrections on a first offline visit. The [guide](docs/GARDEN.md) includes a partner activity and a way to check the model voices without seeing the script.

## 29 December 2026 · The missing kite

- The picnic has a second chapter. Where you ate changes how Sam finds the red kite. You can also start at [the message](https://french-game-beryl.vercel.app/picnic/kite) and play both variations without a picnic.
- Tell Sam where to meet and when. He changes one detail. Send the new plan to Lina, compare the two calendars and correct a misunderstanding. Inspect the spelling on the shop signs or in the messages.
- Added offline recordings and [listening tasks](docs/KITE.md) in French and Spanish. The phone view keeps the detail Sam understood in focus after a short answer.

## 29 December 2026 · Preview all ages

- On the home screen, preview 21 moments from reaching for a toy to helping a new kite maker. A slider and two buttons let you compare nearby moments or return to the present.
- Ask for the same ball and later ask where it went. Cover the words, watch the movement and try a line from memory, then hear it and inspect the spelling. Keep the preview available offline in both languages.
- Give the source and limits behind the early examples in **Why this age?**. Explain how changing responsibilities shaped later scenes. The first neighbourhood now reads **Early years** because it spans the toddler and preschool chapters.
- Keep keyboard focus above the phone bar at large text sizes. Replace the action and its explanatory note together on every move.

## 29 December 2026 · The book exchange

- Collect a book for a friend. Find the change in Alex’s second message and relay the full plan to Noa or a real partner. Try again with a different change.
- Turn the phone over to a partner without showing the clues. Say the message aloud or write a short note. Mark uncertain details and compare what changed before and after a clarification.
- Revisit the picnic or kite with more ways to say where someone is waiting. A correction can use “at the same time” without repeating the hour when both people already know it.
- The eight bookings in each language use two times and two places independently. All the story messages, questions and recordings work offline. The [partner kit](docs/EXCHANGE.md) also works on paper.

## 29 December 2026 · Predict a sound

- After comparing a spelling, say another word and choose a matching example. Hear the new word and the two examples side by side if you chose a different one.
- Open **Sound key** during a walk to try any of the 13 spellings. Its 50 practice words leave the story’s clues for later. The word inspector draws from all 76 words and leaves out examples it just showed.
- Improved the initial sound in the Spanish recording of *giro*. Added 11 existing voice clips to the starter download so all the new comparisons work offline.

### Full word maps

- Each answered card now shows all the letter groups for the word you just tried. The comparison speakers also switch the map. Use a pointer, a keyboard or a tap.
- Spanish maps underline the stressed vowel and explain the short ending of *hoy*. Silent letters are crossed out and labelled in both languages.
- Added 15 offline forms for [checking the recorded words and lines](docs/SOUND_REVIEW.md) with listeners who cannot see the answers.

## 29 December 2026 · Find a French activity

- Reach any of the 39 original French activities from **Browse all 39 activities**. Search across both sets of labels in English or French, with or without accents.
- Start Daily Mix, Roleplay, Pronunciation Coach and Professional Suite directly from the list on a new profile.
- Read the menu without waiting for each card to fade in. The shortcuts, goals and cards make room for enlarged text. The weekly plan distinguishes practice days from the separate number of sessions someone wants to plan.

## 29 December 2026 · Read a sentence tree

- In [Sentence Architects](https://french-game-beryl.vercel.app/lab/sentence-blueprint), see every word at phone width, hear the whole sentence and inspect its words. The French negation note is visible without hovering.
- Try a different message after each of the three diagrams. Ask for a word, listen to an example and cover it to edit your line. All six recordings work after installation.
- Choose any French conversation as soon as its button appears. Long labels wrap when the text is enlarged.

### Listening forms and guides

- Follow a first game from the playroom or start with Lina’s picnic. Find the related activities by topic in [the play guide](NOW.md).
- Read [the listening forms](docs/SOUND_REVIEW.md) with extra spacing on a narrow phone. The instructions and recording codes wrap to fit.

## 29 December 2026 · Say what changed

- Give a complete meeting plan and rule out an earlier place or time in one message. Try it with Lina, Sam or Noa. They can ask for clarification if the details conflict.
- After the picnic, kite or book exchange, tell a friend what changed. Uncover a model and replay it slowly. Try saying the same thing with the changed detail in the other order.
- Hear 72 full messages in French and Spanish after installing the game. Tap *pas* or *mais* before *à* or *au* in these lines to compare this speaker’s linking **s** with the word alone.
- [Try six voice notes](docs/MEETING_REVIEW.md) with a fluent listener. The speaker’s script and the meeting answers stay in a separate file.
- See why the recording uses /o/ in *bibliothèque* and goes straight from /ʒ/ to /ʁ/ in *boulangerie*. The word guide explains the other readings too.

## 29 December 2026 · Lantern Night

- Added [a two-person evening delivery](https://french-game-beryl.vercel.app/lantern-night) to Practice and the end of the book exchange. The listener can give two different answers, one before and one after asking a question. The pair can light the square or work out a misunderstanding together.
- Added eight plans, paper play, 32 spoken corrections and two ways to say the same plan. French and Spanish share the deck and have their own language models and sound examples.
- Kept the notes out of progress. Added checks for hidden information, language changes, keyboard and touch controls, word recordings, updates and a first visit offline.

### Hear the same number in a different setting

Select **x** in French *six* or *dix* to hear the number alone, in a clock time and before a consonant. The six recordings work offline. The word guide now chooses alternatives after applying the neighbouring word. This avoids offering the same reading twice in contexts such as *six heures*, *huit jours* and *quatre-vingt-dix ans*. It also keeps the compass reading of *est* out of *c’est*.

## 29 December 2026 · The other n

- Fixed a gap in [Letters & sounds](https://french-game-beryl.vercel.app/sounds). The Spanish guide could explain *nunca* without having the recording on a first offline visit. The first install now includes that word.
- In the *pingüino* guide, open **Which n in nunca?**. Try a position, or skip to the comparison. Play *noche*, *nunca* and *cinco* and use the underlined words to inspect their sounds. Try telling a friend one thing you never do.
- The choice stays in the open exercise. Closing it clears the choice. Reviewing either position leaves progress alone.

## 29 December 2026 · Three short games to take away

- On [Progress](https://french-game-beryl.vercel.app/progress#offline-games), save **Follow the ball**, a sound challenge and **Lantern Night** together in a single HTML file. Choose French or Spanish inside the file. Explore the letters, hear the words or try a line before revealing a model.
- To help someone observe a first attempt, save the optional worksheet separately. It uses preset choices and offers a local summary to copy, print or clear.
- Fixed two problems seen in testing. The direct link now brings the download section into view after the page loads. In the downloaded sound game, changing languages and selecting a letter no longer moves that letter during the tap.
- The installed app skips the downloads. Each release builds the files from source and checks the two attachments at the public address.

## 29 December 2026 · Using the worksheet beside the game

- Clarified how to keep the optional worksheet in a separate tab while someone plays. The compatibility check now switches back to the game, checks the language and returns to the selected instructions.
- Checked the actual files offline in three browser engines. Earlier downloads from `23e795a` have the same games, audio and worksheet. The files identify the revision they came from.

## 2 January 2027 · Choose a French shelf

- Added two illustrated reading and genre choices to French home and Settings. Existing learners can opt in. Spanish and both earlier placement workflows are unchanged.
- Added 48 themed introductions, a manual think-time override, and optional reading choices in French collection backups. The Settings dialog now scrolls and returns focus to the control that opened it.

## 2 January 2027 · La Librairie

- Open 21 original chapters from home or Le Quartier. The Paris collection covers all sixteen combinations. Each of the other five regions adds one story.
- Tap words for English help, spelling, IPA and audio. Save a term or an entire expression for review. Flashcards now rank due cards before choosing a short session, and a revealed answer can display the original passage.
- Try one comprehension question and two guided discussion prompts. An editable reply and optional dictation support practice without an account or paid voice service.
- Added 739 locally synthesized French clips, kept earlier packs intact and checked the sound guide for all 1,239 forms in the stories, prompts and models.

## 2 January 2027 · French voice practice

- Added an illustrated bakery counter, one-touch word review and a route from the original bakery chat. All eight phone conversations still work with typed replies. Chapter discussions and regional menus now offer the same optional live controls.
- Added live captions, interruption, mute, adjustable pause length and a silent pointer for pastries, chapter words, dishes and ingredients. The optional model can suggest vocabulary for spaced review and award a limited shop bonus for each new objective.
- Added a disabled-by-default Vercel function that validates invitations, reserves call time, exchanges a short-lived secret for a WebRTC answer and requests a hangup independently. See [live voice setup](docs/LIVE_VOICE.md).

## 2 January 2027 · Word meaning and small screens

- Review a story word in the exact sentence selected. Keep the existing translation, article, example and review schedule when the word matches a card. See [the worked example](docs/READER.md#from-a-story-to-a-conversation).
- Group French expressions such as *en deux*, *passer un entretien* and *se donnent la main* for word help and review. The final library and bakery audio includes 847 new clips. Corrected isolated *plu* and *plus* and the offline comparison for *plus*.
- Keep the playroom reachable after completing or skipping setup. Find suggestions under **Words** on a phone. Keep the end-call control accessible while browsing a market or inspecting a pronunciation.
- Keep the closing French quotation mark with its word at 200% text size. Let a reply take the full line when there is too little space beside the audio button.
- In voice practice, moving through the menu by keyboard now keeps the chosen ingredient even if a different row scrolls past the mouse. Tapping or focusing an item cancels any pending hover.
