# Engineering and learning decisions

## 2026-12-27 · Recovery base

Keep the npm lockfile, Vite, React Router, existing French material and storage keys. On the original 557 remote branches, a scan of 1,296 reachable commits found 24 branch tips with no source parse or conflict errors. The successful preview at `421a51c9` retained the largest source tree among successful deployments, including the extended grammar drills, difficulty controls, ghost mode and custom decks. Size alone does not establish correctness. Use its eleven repaired modules and dictionary accessibility changes selectively, preserving main's security changes and inspecting the result in Chromium.

Keep Vitest and Playwright discovery separate. Generated PWA files belong in build output. Distribute the app using the existing Vercel Git integration and SPA fallback. Verify deployment statuses separately from local builds.

## French exercise integrity

The old generator sometimes chose unrelated nouns in place of adjectives and could recurse indefinitely if no usable vocabulary matched. Preserve all 30 sentence templates, constrain their slots to compatible bilingual phrases, and use one deliberately incorrect token in each error exercise. Keep review queues stable through state updates. Speech practice can offer a recording for self-comparison without inventing an acoustic score.

## Word sounds and learner growth

- Word forms use broad IPA. The French lexicon is a filtered copy of the France data in ipa-dict 1.0.3 by dohliam and contributors (MIT, see public/ipa-dict-LICENSE.txt). The letter alignment is computed in the browser. A spelling estimate is explicitly labelled when no pronunciation aligns. Spanish uses seseo and yeísmo with stress marked. A device voice can have a different regional accent.
- Ordinary learning text supports direct inspection. The Sounds switch lets inspection temporarily take precedence over a game action. Do not send learner text to a dictionary service. Recording is opt-in, temporary and local.
- An avatar’s age represents a fictional story and physical independence. It does not measure a person's developmental age. CEFR descriptors guide tasks. Answer history, self-reports, game rewards and starting estimates remain distinct.

## Evidence model

Save immediately after an answer to a separate browser key per target language. Keep the older French storage intact. Use the existing SM-2-style scheduler for independent successful recalls, bring errors back after ten minutes and guided attempts after thirty. The last 12 independent answers in a band inform mixed practice. A stretch requires at least nine distinct tasks across three skills with at least 85% accuracy. Fewer than half correct across at least five distinct tasks enables support. These are product heuristics, not validated cut scores.

A placement check samples each band in order with different tasks from the lesson bank. Display the result as a starting suggestion. A later check may change the practice band without removing earned access. In the story, five independent object recognitions unlock walking. For subsequent moves, require at least four distinct successes in each of two situations, including interaction and production in each. The final stage presents four situations as a capstone.

## Growth and movement

Age is a fictional character arc, not a cognitive model or an age estimate of a learner. Early pointing precedes requests, then everyday routines, plans, negotiation, register, and implied meaning. The street limits travel by the furthest unlocked stage. Free practice exposes all bands. Five distinct first words open the door. Later stages count situations with four different independent successes, including both a productive task and a conversation or story. Unlocks never regress. The starting check is an informal entry decision, not a CEFR certification. No real age or location is collected.

### Connected speech

The sound inspector uses a conservative list of common French liaison contexts, such as ‘les amis’ and ‘vous avez’, in adjacent, unpunctuated words. The linked example is played as a unit. Other words show an isolated reading and can have variants. The Spanish guide uses seseo and yeísmo, distinguishing stress and silent letters. It maps phonemes rather than every context-sensitive sound, such as a softened b between vowels.

## Release verification

Use the existing Vercel Git integration. A successful build on a preview branch does not by itself establish public access. Check the production deployment via GitHub for the exact commit and exercise the published app using a fresh mobile-size browser context. The production step runs only on pushes to the main repository’s main branch. The workflow token has read-only access and is removed before starting the browser. No third-party analytics or additional hosted service is needed.

## Narrative structure

Use a recurring object and friend across six short chapters. Follow a reading problem with a free choice, a consequence, a required reply and a later use of an earlier phrase. Keep the choice and optional retelling ungraded. Full evidence, uncertainty and the proposed transfer check are in [the narrative design note](docs/NARRATIVE.md).

The previous route travels with the “Next chapter” link. Choosing a chapter directly starts it without a prior path. A change of language never carries another language’s branch. In the last chapter the chosen path becomes an epilogue. Replaying both forks cannot replace the reading, construction or phrase retrieval requirement.

## Contrasting sounds

Choose only pairs whose teaching transcriptions differ in the stated phoneme or the location of stress. Play the word before offering a choice. Repeat with the spelling change marked after the response. Allow comparison with audio unavailable. The round gives immediate practice feedback and makes no placement decision. Device playback and local recording work independently of optional browser speech recognition. The latter may process audio online and a transcript can only be evidence about recognized words.

The original rhythm game counted the time between clicks. The updated version records audio, estimates a span from the first to the last audible frame and keeps internal pauses. The beat guide is evenly spaced for rehearsal. Loudness and duration cannot establish stress, rhythm quality or accent. The older coach keeps its collection rewards. It does not infer proficiency or grade individual speech sounds from the transcription.

## Town conversations

- Retain the original eight French scenarios as a shared source with one transition per response. Add an English gloss for each resident line. Localise places, transport and prices for Mexican Spanish. The most advanced scenarios return to the public event in *The Paper Bird*.
- A learner can confirm a prepared line or submit a complete equivalent phrase. Restrict automatic matching to the current turn and preserve negatives, quantities and destinations. Allow editing or clarification when the phrase falls outside the script.
- Practising a scripted conversation alone does not change the character's age or proficiency estimate. Keep the original collection rewards confined to the original collection.

## French text chat and historical data

The old chat calculated a letter grade and a fluency rating partly from text length. It added complete result objects to historical numeric averages. The updated game offers line-specific suggestions, detected topic cues, a transcript and a sample for a missing topic. The original bonus is tied to a collection activity. The bilingual placement model never uses it.

The free chat uses local, finite patterns. A phrase can be valid even when no pattern matches. Reuse the same cues for the reply and review views. Keep typed messages out of new history entries. Preserve the legacy counts, earned bonuses and correctly typed historical fields. For the two affected averages specifically, load null values as missing. Any other malformed save stays protected by the existing read and write safeguards.

## Moving through the town

Use the same seven places, access rules and delivery clues on the map and in the street. Exploring a sign is free. A visit changes the character’s location only on arrival and contributes no language evidence. The first five distinct recognitions unlock walking while the learner remains at home until they choose to leave. The age of a returning character follows the highest stage reached.

Roads drawn as SVG paths also provide travel distances. Interpolate across the actual curves in either direction. Respect reduced motion and cancel pending frames when leaving the map. Keep selection and travel separate so tapping a sign can show the surrounding language, including signs in areas that have yet to open.


## Feedback and audio quality

- Show the answer key after a learner has attempted all four tasks in a starting band. Keep the responses only in the active review. Reuse the normal word inspector and spoken examples. Applying a starting stage records the decision and the per-band results without counting the placement sample as practice.
- For a near miss, compare against the accepted wording whose letters match when accents are removed. Show the differing letters. Keep the original attempt in the review queue and count any successful retry separately. The distinction matters for pairs like Spanish *sí* and *si* or French *où* and *ou*.
- Keep synthetic speech generation out of the web application. Use the phonetic input, timings and credits described in [speech production](docs/SPEECH.md). Check for gaps at both the word and phrase level. During refresh, complete the selected language before retiring its older downloads. Never clear a second course or a progress key when refreshing audio.
- The optional full playthrough is a release test. It exercises every core card without a login, a starting check or preloaded progress. Keep the normal browser suite shorter so changes to individual activities receive timely feedback.

## French collection challenges

Use one pure transition for elapsed time, a hint and a wrong answer. A penalty that reaches zero ends play immediately. Pause while a learner listens, inspects a spelling or hides the page. Offer the same scenes without a clock. Keep the original French collection rewards and timed bests separate from the bilingual model.

Reveal only the visible side of each memory card. Rotate equally due words and avoid duplicate translations on a board. The old game called an undefined sound function before it could turn a missed pair over. The replacement uses existing effects and cancels its pending turn on exit.

The dictation check shares the course rules for accents and punctuation. A retry after seeing the model is guided practice. The regional collection preserves old best percentages. It does not guess which items were read when the only surviving data is a number.

## Regional map

The six destinations use public-domain [Natural Earth administrative boundaries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/) v4.1.0 distributed with QGIS. The view covers metropolitan France. Alsace represents the historic area covered by Bas-Rhin and Haut-Rhin. City markers link to separate controls so that two nearby places are both reachable by touch. The earlier freehand shape placed locks away from the destinations.

Run `python3 scripts/france-map.py /path/to/world_map.gpkg` with the GDAL Python bindings to regenerate `src/data/france-map.json` from the QGIS states_provinces layer. The normal build needs only the checked-in vector paths. No external tile service is used.

The French voice models one reading, with regional variation acknowledged. Breton greetings are explicitly labelled and paired with spoken French equivalents. Each destination illustrates four communicative goals such as asking about a lunch closure, requesting permission and asking about food.

## Spoken materials and independent controls

- The five French readers and the earlier branching stories keep their identifiers and unlock history. Comprehension feedback follows a submitted answer and waits for the learner to continue. A retry earns practice credit separately from first-attempt evidence.
- An audio control, a pronunciation lookup and a card flip must be usable independently. Both review queues now share one card face. Handwriting is self-checked against a guide. Typed equivalents check the spelling including accents.
- French study downloads contain complete MP3 clips for a single topic. A cache key includes the source pack digest, offset and length. Removing one download preserves the other topics and learner progress. A custom sentence may rely on a device voice. We show unavailability when neither a clip nor a device voice exists.
- The default JavaScript undefined-name check ignores JSX tags. The local lint rule checks tag references, including member expressions, without a new dependency. It caught a missing icon that only renders after a media quiz has been completed.

## Listening scenes

- The earlier players referenced nonexistent video files or advanced a timer without playable media. Reuse the script topics and lesson identifiers. Stage original illustrations in the browser and synchronize them to real playback. Use the original mystery *The music box* in the old trailer slot. Its plot connects to the paper bird, with no film clips or soundtrack.
- French and Spanish share a player, question structure and activity routes. The French collection keeps its own review history. Adapt speakers, places, food, prices and idioms to the Spanish situations. One synthesized voice per language reads all roles. Name and highlight the current speaker.
- Captions, translations and spoken clues can support the entire quiz. Record that a scene was reviewed in that language and show the first-attempt count. Keep this evidence separate from placement, independent recall and the growth trail. Offer an ungraded response before the model, followed by a conversation or another related task.
- Capture only the learner’s explicit request to record. Release the microphone and the temporary replay when leaving. A reader can reach the quiz, view the model and enter the town without recording anything.

## French conjugation practice

The older Blitz input was outside its form, the timer could renew a turn after its deadline, and a zero-answer round reported a perfect game. Keep the timed game, its two-second bonus and the existing six verbs, three tenses and reward rate. Use one clock and pause it on inspection. Accept the requested verb form, the correct subject plus verb or the full model sentence. Review accents separately.

Pattern Drills now uses curated noun and adjective pairs. For example, *le vieil homme* needs a special form before a silent h. Each option must be distinct and the target must remain available at every difficulty. Keep the original three modes, mixed rounds and the difficulty setting for table blanks. Count guided results separately.

## French sentence practice

A learner may offer a good translation that differs from the wording in one exercise. Sentence Builder explains that it asks for the model wording. It accepts straight or curly apostrophes, normalized accents, case and punctuation variants. A missing accent gets a specific correction. When the wording differs, offer a model for comparison. Reserve a grammar explanation for a pattern the checker recognizes. Keep this exercise out of placement.

The previous typing branch read an obsolete difficulty flag. On a correct answer the old code started delayed transitions and could redirect someone who had already left. The revised turn keeps both drafts mounted in the same exercise state and discards them only on advancement. Untimed players choose when to move on. The timed round still starts at 60 seconds and adds five for a solution. Elapsed time is checked at submission. Word inspection or leaving the tab pauses the clock until the player chooses to resume.

The previous grammar tip cleared its own button without displaying the rule. Show the rule where requested and keep that response out of the category accuracy calculation. A worked example remains available after every answer. A first-try count in the cloze or correction games separates guided completion from independent responses. Existing collection rewards are separate from bilingual proficiency evidence.

## Returning words to context

A short string match linked *un* to unrelated words, and a string replacement could leave the answer visible. Bind a word to a checked sentence and to the exact text that fills its gap. The tests reconstruct every model and check the quoted story or conversation when the exercise identifies one. A good translation of a single phrase cannot establish broader proficiency. Keep the review grade on the relevant item.

Treat older text examples and newer bilingual examples as two supported formats. Prioritize overdue items before introducing new ones. Require a learner who misses a gap to see the complete sentence before scheduling the item for more practice. A guided listening reveal stays outside independent recall. Keep the existing collection’s rewards separate from the new world's stage requirements.

## Timing, legibility and speech in Falling Words

Measure the room on the track before adding a card. Leave space for a second line or a hint. Give more time to categories with recent misses or slower responses. Move trailing words offscreen if the available height shrinks and prevent them from overtaking slower words. Exclude the wait from response times. In listening mode, use one spoken prompt at a time. Pause while the tab is hidden and count only active time in the response history.

Explicitly separate observations. A keyboard or speech match can catch a word. A transcript alone gives no reliable acoustic rating. Dictation is optional and can use the browser’s speech service, so show a notice before starting it. Accept only words present when recording begins and still visible when the result arrives. Keep the learner’s draft on a mismatch. Model playback and typing remain available without a microphone.

## What an answer can tell us

Use a full 24 hours since the previous attempt on the same card as a simple reporting threshold. It is an engineering choice, with no claim that a day is optimal. A due card in **Spaced review** after this gap goes in a separate window of 100 results per language. Store only level, response format and result. Keep ungraded writing and help visible. Any appearance of the same words on another card is unobserved by this rule. Shorter scheduled checks still support practice.

Use at most one observation per card in the recent sample for each skill and for mixed difficulty. A quick retry can teach the correction and advance the story, but it cannot count as a fresh observation. Older saves have no record of which answers were due reviews, so do not infer historical delayed performance. Keep the former resolved status for existing items until a new miss. The review format matters because selecting an option, arranging words and producing text require different degrees of support.

## Limits of the original collection’s data

The former French dashboards translated inventory size into calendar dates for CEFR levels, treated each new word as 20% skill, mixed reaction speed into accuracy, and awarded a default consistency score. The collection has no learner validation or comparison group supporting any of those inferences. The calendar also missed the current week and could count word imports. Keep the calendar and topic chart, but base them on local dates and the share of words actually tried. A count of returns after 24 hours records activity regardless of correctness. Historical formats stay unclassified.

The only active consumer of the old recommendation service was the practice plan. It reported artificial learning styles from button clicks, ranked simulated speed and compared XP to an unspecified average. Replace those inferences and their unused tracking with category counts and make the suggested queue playable. Retain the original topic suggestions, flagged words, error analysis, milestones, quick links, and all stored data. The five-attempt minimum and 60% and 80% thresholds direct practice. They are product choices. Older topic data combines self-ratings with a timed game. Offer both listening and reading regardless of preference.

## 2026-12-27 · A reply in another situation

A familiar sentence can work as a clue without answering the new question. Every festival task changes the purpose, referent, relationship or constraints of a mission. Learners can compare the earlier phrase with a model and an alternative after making their own attempt. The resident’s follow-up belongs to the example exchange. We cannot infer the meaning of arbitrary text.

A normalised match records similarity to a listed answer. Missing accents get a second look, and other writing can be compared without declaring a failed communication. Keep the first category per task and the comparison flag locally. Store no draft or transcript. Exclude these categories from placement, adaptive difficulty and growth. Either task may be opened first, so these results alone cannot show transfer from the mission.

## 2026-12-27 · Reading for different purposes

[Vajjala and Lucic (2019)](https://aclanthology.org/W19-4437/) report that the kind of comprehension question mattered among more than 100 readers of English. A short passage can pose more than one challenge. Label each primary question by its main demand and let the learner take a second look for a different purpose. A missed detail and a missed implication now have distinct descriptions. A branching story and a chapter opening have a separate story category.

These labels are editorial. They have not been calibrated against a French or Spanish assessment. The second question follows feedback and shares the original passage, so it remains optional and unscored. Pull the progress breakdown from the existing window of results. An unknown older card stays in the total without a guessed label.

## 2026-12-27 · A target is a preference

The French collection had two independent keys for a target band. Its main menu compared a numerical XP rank to an ordinal CEFR band to recommend a generic drill. Keep XP for game rewards and suggest a specific mission chosen by the learner’s target. Prefer the saved goals dialog choice, fall back to the earlier menu field where necessary and keep both keys in sync. Opening the mission selects French. It grants no placement, progress or world stage.

The same dialog passed an object into a numeric weekly setting. This became `NaN`, persisted as `null` and prevented the profile from loading. Replace just that known null with the existing default. The unreadable-save guard still protects other malformed values.

## 2026-12-27 · Schedule practice without claiming calibrated predictions

The older French collection assumed a particular decay curve and an optimal time to review despite having no calibration data. Use the actual timetable and attempt history instead. A word with only a display timestamp has yet to receive a recorded answer. Keep game timing local to the game. A fast answer no longer lengthens the reminder because of its speed. The French concept queue uses earlier dates and repeated misses. The name of its stored object is kept for compatibility.

A longer interval can still reflect a self-rating. The game cannot make an unbiased estimate of independent retention from self-rated cards or an individual player’s return frequency.

## 2026-12-27 · Making the evidence inspectable

Link the findings, assumptions and proposed tests in [the evidence review](docs/LEARNING_EVIDENCE.md). Each in-game topic has a source, a limit and a concrete way to practise. Keep the guidance in the app for offline play and open external references only when selected. The guide uses the selected language and band and favours a mission with an unfinished follow-up. Opening a topic never adds a result to the profile.

A published learning principle, a plausible adaptation and a tested outcome are separate claims. A test checks source coverage for the player guide. It cannot establish the quality of the underlying literature, the completeness of the review or a learning effect. A formal study would require new prompts, independent raters, consent and a plan for interpreting mixed results.

## 2026-12-27 · Pronunciation inside explanations

Identify complete examples when authoring a mixed-language note. The reader can then pronounce the French *on* in “Use *on* on its own” without guessing a language for the second occurrence. Extract the example boundary before looking for a linked sound. Preserve the wording of prompts, transcripts and screen reader labels. Keep fragments such as endings in plain text where a sound in isolation would be misleading.

The sound panel shares the native dialog containing the correction. A modal dialog makes elements outside it inert. Escape returns focus to the selected word, leaving the correction in place. Opening Hint still makes the attempt guided. Looking up an example in the feedback cannot add another answer. This is an access and usability change. Its learning effect has not been measured.

## 2026-12-28 · Grammar as a communication tool

The original French lesson page printed Markdown tables as plain text, used badges as choices and displayed the answer on every item. The two advanced topics had working quizzes, but the topic cards required a mouse. The question *Penses-tu qu’il … ?* could take more than one defensible answer. Preserve that contrast as an explanation and score a wish with *Je veux qu’il …* instead. Restrict the regular -er pattern to appropriate verbs and show the exceptions.

Share the lesson reader, response field, options, spelling feedback, sound inspector and recordings across both languages. Keep both French collection routes and their reward schedules, with French as their display language regardless of the active bilingual profile. The six topics per language cover selected forms. They are not a complete grammar syllabus or CEFR assessment.

Show the model after an attempt, a choice or a deliberate reveal. Allow a revision after a typed mismatch. Count first submissions by response mode within this lesson only. Leave the final contextual reply open for comparison and keep the draft in memory. [The evidence review](docs/LEARNING_EVIDENCE.md) distinguishes research on focused instruction from our choice of sequence and number of attempts.

## 2026-12-28 · Give the speaker a reason to answer

The original technology email asked for more than one line from a group with room for one selection. Its finish condition could never be met. The healthcare and legal desks reused the general business email. All three used the business meeting. Keep the four original French sets of terms and give each desk a specific request, a four-part email and two conversational turns in each language.

Use a shared brief and independently worded French and Spanish examples. Judge a reply against the details supplied, such as a deadline, the recipient or whether a forecast is certain. An answer can be good French or Spanish and still fail to do what a colleague asked. Give that reason and time to try again. A learner may rehearse an answer before opening the alternatives. Recording is optional and temporary.

The result counts first selections in that exercise. Keep the French collection reward for finishing a correct email and for first choices matching the meeting brief, once per attempt. These rewards and any comparison with a model do not determine the bilingual profile, stage or practice level.

## 2026-12-28 · Check meaning in a particular situation

The previous quiz could reshuffle its distractors while displaying feedback. It also offered an etymological form as the meaning of *chanmé* in a compliment. Keep the two collection routes, regional groups, first-choice rewards and informal word list. Each new question gives a short scene, one example and three plausible paraphrases. Deal the filtered list without replacement and keep the text and options fixed until the learner moves on. Give a learner time to propose a reply before viewing the choices. Respect an explicit hint or reveal in the first-choice count.

[The lexical audit](docs/FRENCH_USAGE.md) ties the readings to two dictionary snapshots and explains their shared origin and limits. Keep *durer* as a comparison outside the scored questions. A dictionary entry supports a possible reading in French. Claims about frequency or a whole community need different evidence. Keep the synthetic voice label visible. For texting show the actual code and a playable expansion. Teach a spoken phrase separately from the writing convention.

## 2026-12-28 · Give the writer control over feedback

A character with a name, a city and a delayed response looked like a person grading the exercise. The replies were prewritten. The previous rule set also flagged legitimate answers such as *Je pense que oui* and treated an empty result as success. We removed the pretence of human review, kept the old characters, notes, samples and collections and gave each exchange a practical purpose. The reader’s task is the final check. The app cannot determine whether a new reader understood the message.

A local cue points to a specific span. The learner can revise first or ask for one possible form. Only authored examples receive a recording. The 13 rules are bounded by tests for likely errors and counterexamples. These cases are development examples and cannot tell us how often the advice is useful to other writers. The [evidence review](docs/LEARNING_EVIDENCE.md) describes the relevant evaluation method and the limits of applying it here.

Saving writing, sample annotations or a character reply is explicit. Newly checked drafts, suggestions and microphone clips are temporary. Earlier history stays readable. Legacy game points still recognise participation in the French collection. They do not change the bilingual progress record.

## 2026-12-28 · Reduced motion and time-based games

The 0.01 ms transition duration applied to every element under reduced motion created transitions even for properties normally changed immediately. During a delayed frame, computed top and translate could belong to different points in time. Word cards overlapped despite correct spacing in the game loop. Use `transition-property: none` for this preference, preserving the existing animation handling and the game’s timer and speed rules. Check actual positions at different heights as well as the game’s calculations.

## 28 December 2026 · A question that changes what you can do

In Festival relay, two details identify one of four actions. The opening message deliberately gives just one detail. Solo players can confirm it or ask about the missing one. Players sitting together use a cover screen to pass the device. They can ask their own question, repeat the order back or swap roles for a new request. There is no remote connection or record of who said what.

The [interaction research](docs/LEARNING_EVIDENCE.md) documents clarification in collaborative tasks and language-learning dialogues. The two-detail structure, cover screen and artwork are game design choices. A correct action is a shared outcome. It cannot provide an individual placement or speaking grade. The optional recording is for the follow-up task only.

The same challenge works with sound, text or both. Hiding text does not erase the fact that the detail was available. All six chapters stay open and a language switch clears the private card. We use authored illustrations to distinguish actions and provide the same options in written words for each language.

## 2026-12-28 · Stable targets

Keep clickable targets still on hover. Lifting a button by a pixel caused a loop when the pointer was near its lower edge, especially with instant reduced-motion changes. Feedback can use a shadow or colour without moving the hit area. Test actual pointer contact over consecutive frames. Forcing a click would miss the problem.

## 2026-12-28 · The scope of the French word check

Choosing the English meaning of nine words and producing French without options involve different tasks. Keep the four choices and the historic starter rewards for existing saves. Show each word, the meaning on this card, an example and help with sounds. Allow an explicit pass. Keep the first summary, let players replay the quiz and offer a written comparison of three forms. Seeing them moments beforehand limits what we can infer, so this step is ungraded.

Use nine distinct topics from the 14 in the deck, including emotions. Select alternatives within the topic while avoiding ambiguous sets. Grouping by topic is a design choice. Bounds on XP preserve historic behaviour and do not stand for item difficulty. The separate bilingual check is still available to anyone who wants help choosing a world stage.

Use requested formats as shortcuts in the French plan. Do not assign a type of learner. Keep the existing goal unless a player opts in to changing it. The [evidence review](docs/LEARNING_EVIDENCE.md) distinguishes the cited work on item difficulty from what we know about this deck.

## 2026-12-28 · Focus speaks only for the task

Retain the French Focus routes, sets, XP, completion history and two-minute sprint. Share the review question, word pair selection and timer with Daily Mix. Display the actual number of prompts and the end bonus before boosts. The previous labels promised activities the session did not contain, estimated 10 to 30 minutes from the mode name and claimed high concentration. None measured a learning outcome.

Require playback to start before taking a listening answer or let the player choose spelling support. Only an unassisted choice can update a word review. Increase the number of visible alternatives from two to three to four as the difficulty setting increases. The old order made a blind choice twice as likely to succeed at the highest setting. No grammar or timed choices alter word review dates. Inspecting a word or hiding the game pauses the sprint. Free practice uses twelve prompts without a clock.

## 2026-12-28 · The pause belongs to the clock

A paused display is not enough to prevent a queued timer callback. Clear the deadline synchronously on inspection, tab hiding or pause. Keep the remaining time until the player resumes. Send the inspection event before the sound dialog paints so that a timer or moving caption can stop in the same frame.

## 2026-12-28 · Variation in pronunciation practice

We chose a second voice for short contrast prompts as a modest way to practise hearing the same word from two speakers. A choice between two printed words can also be helped by spelling, inspection, a replay or a guess. Keep results within each round. Leave the adaptive queue, stage and language profile untouched. A learner may decline to answer. Reveal both sounds, then allow either voice. Do not rank the two speakers or call an answer a pronunciation assessment.

For ordinary four-pair sets, give each voice examples of both sounds. Shuffle button positions separately. Shuffle whole turns after assigning voices. Give mixed mode a second-voice example first on eligible sets. In French keep the closest-sounding B recordings for comparison, based on a listening check pending independent review. This is a product choice. The [evidence review](docs/LEARNING_EVIDENCE.md) and [recording notes](docs/SPEECH.md) explain the limits.

Keep the new audio in separate licensed, content-addressed packs. B never falls back to the device because the learner explicitly requested a different model. An unavailable A clip may use a labelled device voice. Identify the source when playback starts even when the browser has no duration yet.

## 2026-12-28 · Recurring spelling differences

A difference like *ou* for *où* is visible in an answer. Its cause could be a keyboard, an unfamiliar convention or the choice of a different word. Match only a known spelling or an accepted alternative after case, punctuation and mark normalization. Keep the model word and expected letter when only a mark differed on an independent typed card. Never store a draft for this feature. Leave unrelated wording out of the pattern list. Explicitly support the French 1990 alternatives for *coûte* and *de source sûre* without relaxing the check everywhere.

Progress groups the most recent mark differences on unresolved cards across levels within one language. Show a group only when it involves at least two words on at least two cards. The threshold limits single-card noise and has no diagnostic significance. Clear the card with the existing delayed-success rule. Do not infer errors from old saves. An optional four-message scene practises that contrast in another context. A clue, revision and comparison are visible to the player. None changes the review schedule or adds a proficiency claim.

We verified the speaker’s /t/ in additional phrases with *est*. The model sometimes drops a consonant or adds a hiss in a very short render. We listened to variants and used an explicit phrase boundary for four prompt clips. [Speech notes](docs/SPEECH.md) include the distinction between synthesis input and the IPA presented to a learner.

## 2026-12-28 · Review materials stay outside the app

Generate listening forms locally from checked-in clips. Each person can hear one version per word, with the opposite voice on the parallel form. Keep answer labels in a separate key and credit the recordings with each form. File order is reproducible. The HTML has no scripts or response collection. A restricted browser can serve one form on loopback. Keep the directory out of version control and the web build. Human judgments and learner data remain separate from software checks.

## 2026-12-28 · Check spellings against the actual voice

The word panel and the synthetic voice each apply stress rules. Both put the stress on the final syllable of unaccented *picnic*. That conflicted with *pícnic* in the bakery message. The town now models the same adapted spelling and accepts the old typed response. Two spellings in an introduction name the same character, so the renderer reuses the accented take for both. The exception applies to this character. We cannot infer a new user’s preferred pronunciation from a name.

Use [a pinned Spanish list](docs/SPEECH.md#checking-spanish-word-stress) to find candidates for review. Keep its narrow and regional transcriptions outside the app. Many entries have no stress mark, and both forms of the character’s name and both versions of the loanword were absent. Even complete agreement on the remaining words could not establish recording quality.

## 2026-12-28 · Check which file plays, then ask what the listener heard

A successful audio event cannot identify what played. The production check now compares the bytes delivered to the player with the checked-in sentence and word. Recognition of their sounds requires people. The Spanish review form presents six two-syllable words before sentences with contextual clues. The target pronunciation is kept out of the participant folder. A correct transcription can coexist with a misheard stress.

Run the wider layout checks as an optional release suite against the built site. Keep activity-specific keyboard and interaction tests alongside them. Automated scans only cover some barriers.

## 2026-12-28 · Give the passage one keyboard entry point

A learner answering an advanced reading needed to tab past every word of the question text. An automated accessibility scan did not flag this. We counted actual Tab presses on the same passages and followed focus with the arrow keys. This is a measure of interaction cost. It tells us nothing about comprehension gains.

Use a [toolbar with a single tab stop](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) for a series of independently inspectable words. Every button keeps its spelling and can be focused programmatically. The toolbar’s name is the spoken sentence, since a generic label can also become the accessible name of a surrounding heading. Use ordinary buttons for single words. Within an existing choice, word spans cannot steal focus or submit an answer. The separate inspection switch remains available.

An early floating shortcut reminder obscured parts of a passage. The in-flow version collapsed on blur and shifted a button 60 pixels between mouse press and release on a narrow phone layout. Keep the guide visible once keyboard focus has entered that phrase. It disappears when the phrase changes. Its labels are outside the copied passage text.

## Replaying a recording

An intermittent WebKit failure occurred during the transition from **Slowly** to the sound panel. The browser closed before a second tap could complete. The hosted trace did not identify a native cause. The local browser download was blocked by the cloud network. Our Chromium trace showed one unnecessary teardown and a second load of the same word and speaker on every immediate speed change.

Transfer a started recording to the next request only when its parameters match. Rewind, update speed and replace its completion handler. Older callbacks must not advance a turn. Release detached players without issuing another load. Continue testing interruptions as well as an uninterrupted slow recording. A passing run on a hosted engine cannot establish reliability on every iPhone.

## French dictionary differences and spoken examples

A transcription can be true of a different sense or a regional variety. Use [Lexique 3.83](docs/FRENCH_SOUNDS.md) to prioritize words for review. Keep an exact-match count separate from missing entries and from differences grouped by vowels. Do not rank learners or estimate recording accuracy from dictionary agreement.

Look up whole forms before drawing conclusions. A clothing size, an elided consonant, a name and a common noun may share letters but require different sounds. Limit an audio rewrite to the intended word boundary. One previous correction for *convainc* dropped /k/ inside *convaincre*.

Keep isolated and contextual examples on separate French review forms. Hearing an article or sentence first can supply a clue to the word. Each recording remains linked to its exact digest in the private key, even when two spellings are homophones.

## 2026-12-28 · Check the requested meaning

Translation prompts can have several good answers. The course tests a finite set for each prompt. Keep a taught form and explicitly list alternatives on that same card. Base them on the meaning, grammar and situation. A general synonym replacement would accept *derecho* for a right turn. The [lexical review](docs/VOCABULARY.md) gives examples of the decision in each language.

Identify whether the noun requires the article before the learner answers. Keep comparisons and usage examples hidden until after an attempt. A matching answer should play the matching model. Use the course text for recordings and word inspection so a private response cannot become a recording request. Keep unmatched drafts in the active exercise only.

Offer an explicit ungraded comparison while typing. A learner may want to check a regional expression, a circumlocution or the wording of a full phrase. Count the comparison as guided practice, including if it happens to match. An unlisted reply submitted for scoring can reappear for review. Avoid declaring all unlisted texts ungrammatical.

## 2026-12-28 · Verify the sound a learner requests

A test of slower listening assumed each call to play had a separate paused predecessor. Rewinding an active recording reuses the same player. Check the starting position, requested rate, playback progress, number of audible sources and cleanup on navigation. Check the pronunciation panel within the spelling note when the same spelling also appears in the answer.

## 2026-12-28 · Evaluate unfamiliar translations separately

Separate producing a reply from judging it. Use one term from each situation on a form and cover both single-answer and multiple-answer cards. Give raters the English prompt and the same article instruction as in the game. Keep model answers out of the forms and keep learner data out of the tool.

Record human decisions before running the course matcher. Separate genuinely incorrect replies, differences only in spelling marks, uncertainty, missing judgments and unanswered prompts. Keep the denominators for false acceptance and false rejection separate. A local summary can identify cases to review. It cannot supply an expert’s judgment or estimate retention.

Preserve prior attempts when updating the list. A record that identifies a miss cannot tell us whether the old answer was a newly accepted translation. Rewriting history from that record alone would be a guess.

## Spanish vowels in context

Treat the written word, broad IPA, synthesiser input and recording as four separate things to check. The Spanish recording of *desafío* could suggest a consonant between the final vowels even with the desired IPA in the inspector. Use a voice-specific input adjustment and a fresh cache version. Keep full words, spoken turns, glosses and the syllable examples together in [one data file](src/learning/data/spanishVowels.js).

In [A day by the river](docs/SPEECH.md#spanish-vowels-on-a-day-trip) the learner has a practical reason to listen at each stop. The short route, colours and illustration are design choices. Keep written support, word inspection and the English check available. Any of them could supply the answer, so the trip gives no listening grade, growth, XP or scheduled reviews. An independent listening review uses different forms for the isolated words and the contextual examples. The previous version’s local audio can be replaced with **Save audio** while preserving both learner records.

## Character development and town practice

Keep the existing seven district indices so earlier profiles, delivery routes and the optional starting check still work. Add a sequence of four-turn scenes within each district after the playroom. A character can revisit a younger chapter without losing mobility. Record only the completed prefix and which turns used support. Opening a later area through placement leaves earlier scenes unmarked.

Handle both the current character’s own story and the district’s independent town challenges to move on. Neither vocabulary drills at later course levels nor more time in the app can skip a sequence. Each update can open at most one district during play. The explicit starting check remains available. Age labels give the character a place in a story. They cannot diagnose development or convert a CEFR level into an age.

Keep the existing seven places, vehicles and course bands. Interpolate the drawn body across turns, reserving adult changes for styling and roles. Put a second option on successful check-ins so the player can adopt a practice band without jumping ahead. Show earlier dialogue in its original setting on replay and retain all current permissions. Keep only a completion count and the assisted indices, never typed text or a voice recording.

## Keep movement playable at every stage

Pair a voice and an action in [the park](https://french-game-beryl.vercel.app/grow/moves). The first three prompts are things a caregiver might say. The player can answer by reaching, crawling or pulling up. Later the character takes the speaking role. For cycling, the pedals set the foot position and a two-segment leg reaches each foot. With reduced motion the same outcome appears without travel. The character can try earlier actions without losing access to later ones.

Movement, reading support, listening comparisons and repeated attempts in the park carry no proficiency credit. The poses and ages describe this character. They cannot establish a typical sequence of motor milestones or a relationship between a person's mobility and language development.

## Keep the word boundary in the Spanish voice

On listening to *¡Mi osito!* we heard an extra consonant at the join. The same issue was audible in older *aquí está* recordings. Remove the model's palatalisation marker after a word-final *i* while keeping both vowels, their space and stress. Scope this to the main voice. Preserve the course transcription and second speaker. Use a longer carrier for *Una manzana y un bolillo, por favor.* and extend the /p/ in the French park line *Je saute parce qu’il y a de l’eau.* The adjustments affect synthesis input alone.

## Keep childhood and offer an early responsibility

An independent AI read the [pitch](docs/CONCEPT.md) without seeing our earlier reasoning or testing the software. Its most useful objection was that adults with beginner language skills can still be ready to organise something. Keep the user's gradual childhood. Make one independent role available from the start. In the proposed picnic, a player chooses a meeting point by communicating with Lina. Which detail a second speaker needs should depend on that message.

Keep the cost of the experiment small. Use authored dialogue, two viable plans, inspectable examples and a confirmation step. If an interpretation is uncertain, ask again without recording an error. Store only a confirmed choice and whether the follow-up is settled. Treat the critique as a product hypothesis. People still need to check the language, welcome, accessibility and learning outcome.

## Compare familiar words across ages

Ages group scenes in this character’s life. Even within an age and inventory the grammar reports vary considerably. [The sample checks](docs/GROWTH.md) led us to keep concrete examples of language in context instead of assigning a word count or sentence score to an age.

The journal looks up the original picture name or turn only after a learner has encountered it. It compares two or more examples of a familiar word. Hearing, choosing, building and reusing a phrase have separate labels. A player can try to recall a line before revealing it. No typed replies, recordings or extra achievement flags are needed.

## Keep the learner in control after a misunderstanding

When a message cannot be interpreted, leave it available to edit. Tell the learner that the next phrase button can replace the whole attempt. If they edit first, respect the change and append future phrases. Choosing a phrase on a full input must still work. Editing and guided replies share one confirmation step. The game saves neither version of the draft.

## Understand a correction as a pair

A written message can name a wrong place and a right one. Choosing either the first or the last place would send Sam to the wrong place for some perfectly clear corrections. In a follow-up, require two complete clauses, one negative and one positive, about two distinct alternatives of the same kind. A denial on its own does not indicate a destination. Mixed details, duplicate values, unanswered questions and other dates still need clarification. A new booking always requires the player’s confirmation.

Keep the interpreter local and narrow. Treat greetings and arrangements as whole phrases so a stray word cannot hide an unknown part of the message. New reply patterns change what the program understands. The story’s spoken text and saved data formats stay the same. The extra examples are development checks. A coverage estimate needs independent writers.

## Show how a word was chosen

A caregiver may mark a word as understood, spoken or both. The [checks on the 12-month samples](docs/GROWTH.md#one-word-on-two-checklists) show that for every picture item here the reports of speaking are a subset of the reports of understanding. Using separate bars on the same scale lets readers see that overlap. Both counts include denominators. A picture opens the sample for one language at a time because the two checklists and groups of respondents differ.

Keep this in the journal’s optional explanation of ages. Reuse the playroom images, speech and word inspector without calling the answer or progress functions. Later checklists report production for the noun. They cannot establish an age for asking a particular question. Leave those cross-sectional snapshots in the research notes. A line through the points would suggest we followed the same child.

## Keep the last sound separate from the last letter

A learner looking at the sun in the journal should see the same explanation after looking up *soleil*. Derive each final group from the inspector, skipping any silent ending. Keep the existing recordings, compare their word forms against a second dictionary and test the letter boundaries explicitly. The [reference comparison](docs/FRENCH_SOUNDS.md#why-soleil-ends-in-j) explains which of these checks a dictionary can support.

Give listeners a chance to hear both words first. A **Show words** option works immediately with no audio. Revealing the words, replaying them or choosing an answer changes no proficiency estimate. The six pairs have a fixed order and a single synthetic voice. A player can remember a pair, and a speaker can pronounce the words differently. Use sentences to show why the distinction matters. In *Je travaille à la maison*, the subject provides a clue that is absent from the isolated word.

## Give a valid alternative its own voice

In the red kite story, entering *Yo quiero agua* used to bring up *Quiero agua.* under **Your line**. The first request had succeeded, but the feedback made the extra pronoun look like an error. When a recognised alternative matches, display that authored form and explain the choice. Offer the other versions after the learner’s attempt. A model can be played with the device disconnected.

Use the same [table](src/learning/growth/wordings.js) for matching, examples, comparison notes and audio. Keep only the matching entry in the open turn. Discard the draft and retain the existing record format. A later review shows the whole set for that turn. It says nothing about which form the player chose. This distinguishes a limited answer key from the ability to communicate freely.

A first visit to an earlier chapter can record a new story turn. A replay of a completed scene cannot overwrite the first attempt. The entry stage determines whether the chapter was in the past. This matters when comparing how one word changed after a starting check. The story gives the character a history only as the player encounters it.

Append new audio after existing speech batches. A spelling exercise can reuse words from later lessons, so keep the initial example order stable. Correct the specific speaker’s timing in the renderer. The learner-facing word analysis stays independent of those adjustments.

## 2026-12-28 · Give each activity its own difficulty decision

A mixed total could turn four correct listening answers and six spelling misses into an easier listening exercise. Suggestions also treated sentence repair and multiple-choice grammar as interchangeable. Use the existing independent observations and recover the exact task from each card ID. Keep the broader skill totals in Progress. Those totals still answer a useful question about the range of practice.

A change in difficulty now needs evidence from the same activity. Offer at most one neighbouring band in either direction. A broader pattern can make room for an additional qualifying activity. Hold off on new challenges of that type while a missed harder example is still due for correction. A quick retry, use of help, self-assessment, the character’s age, elapsed play and attendance do not establish a new level.

The [Council of Europe’s descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors) give reasons to distinguish kinds of language use. They do not validate our task groupings, sample sizes or decision thresholds. The game suggests practice for separate activities. It cannot estimate an individual’s CEFR level from eight cards.

## 2026-12-28 · Let a listener act on a description

In the childhood story, Lina helps find a ball. Reuse that garden for a two-way picture task. A player can explain where an item goes and then ask for information that only Lina has. Place two stickers at the same landmark. Recognising the word “bench” by itself leaves two possible positions. Change the arrangement and the requested object on the second page.

The listener recognises a limited set of whole messages locally. A short reply can be enough when the pair has agreed on a landmark. A negative, two competing locations or an unfamiliar wording should prompt clarification. Preserve the draft in that case. Let a recognised direction move the sticker, even if it describes the wrong place. Keep the explanation and another try available.

A written answer, a spoken clue, a revealed phrase and a placement are different kinds of help and participation. None updates a profile. A player can enjoy this story at any age. The activity cannot establish developmental age, CEFR placement, unscripted conversation ability or later retention.

## 2026-12-29 · Pair a sound with the letters that produce it here

A word can have several readings. In *sans sucre* the last letter of *sans* stays silent. In *sans alcool* it links to the next word as /z/. Let the learner select that letter, hear the phrase at two speeds and replay the word on its own. Use an attested sequence for linked audio. Explain when a reading varies with register. Keep the word model useful when a phrase is missing or a device blocks playback.

In Spanish, mark stress separately from the line between syllables. The i in *dio* can be part of a glide while the accented í in *día* forms its own vowel sound. Use both in one word, *mediodía*. Check the proposed breaks against two settings of an external syllabifier. Omit a split when those settings disagree. Agreement with software still leaves regional variation, syllable boundaries in spontaneous speech and the comprehensibility of the spoken model open to human review.

Check generated speech inputs, inspector readings, actual audio and listener judgements separately. Preserve unrelated pack bytes so that people who have downloaded speech can update selectively. Use different [listening forms](docs/VALIDATION.md) for the same word alone and in a phrase to reduce the chance that one answer gives away the other.

## 2026-12-29 · Test touch playback on current WebKit

On the hosted WebKit 26.0 runner, some slow clips started loading and never reported metadata. Changing the timing of the speed setting failed to fix all affected flows. The standard player passed the repeated tests with Playwright 1.66.1 and WebKit 27.2. Keep the standard player and the new test dependency, retain the written clue and clear a previous audio warning after a successful retry. Keep physical iOS and Android in the manual test plan. The runner cannot establish the cause on a particular phone.

## 2026-12-29 · Let a real partner interpret a clue

A scripted character recognises a limited set of directions. Two people can ask their own questions and explain something in another way. Reuse the existing four objects, drawings, speech models and letter guide. Keep the solo route. A second player can join at any age on a single device.

Give the listener a real reason to ask. Only the speaker opens the drawing. Removing the picture on handoff also removes the English description and any example. A listener can check their understanding aloud before committing to a spot. A missed location leaves the answer hidden so that another clue can matter. Comparing the drawings without guessing is always possible. The [narrative notes](docs/NARRATIVE.md#linas-sticker-book) explain the link to research on clarification.

Each player asks twice and describes twice. Choose each new destination independently. Reorder the other three stickers to avoid identical pictures. The turn summary describes observed actions. It has no access to either person’s explanation. It cannot distinguish an unaided direction from a gesture, a tap on a model, an accidental disclosure or a lucky guess. Keep the summary on the page and leave profiles, recommendations, age and achievements unchanged.

## 2026-12-29 · Preserve the first interpretation in the follow-up

[Lost & found](docs/PARTNERS.md) gives a new partner a different setting. The station and market each have a table and a suitcase. Keep the noun labels available so players can concentrate on describing a relationship. Change who asks for each object between settings. Vary which direction begins with a missing detail. Allow a distinct unsure response and a blank for a skipped turn.

The sheets can be printed or displayed independently. Send each player only their own role. The generated HTML contains only that role’s two pictures, no answer to its listening turns and no scripts. The key stays with the facilitator. The observer compares first and final choices and records any requests for detail separately. This is a limited check on familiar words in a new arrangement. It cannot establish an effect on learning.

## 2026-12-29 · Check a real installed upgrade

A fresh offline visit alone cannot reveal a lost profile, a stale worker or a repeated download after a release. Keep [one optional check](scripts/verify-update.mjs) for two local production builds on the same origin. Populate the old version through its public controls. Wait until the installed page references the new bundle, compare both profile strings, look for redundant pack requests and play the installed game with the network and system voice disabled. Share the byte comparison with the public production check.

The script requires different application bundles. A build of the same code with only a different release marker would make the result uninformative. Use the previous published version and a candidate with application changes. An explicit migration of saved data may require a different equality check.

## 2026-12-29 · Make the controls follow the text

The width of an exercise depends on the space left by other content. A phone with increased text and a desktop with a sidebar can give the answer box similar amounts of room. Use the width of that space and the reader’s text size to decide when controls should stack. Let a long prompt determine the position of the toys. Keep the decorative title on the partner cover within the art and the actual page name in resizable text.

A page can fit from edge to edge while still hiding a word inside a picture. Check the speaker, prompt, toys, menu items and chapter label directly. Reproduce the reported problem using the previous release. Also try text enlargement together with the spacing overrides in [WCAG 2.2 text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html). These stress tests exercise specific interactions. They do not establish complete accessibility or substitute for testing the on-screen keyboard and assistive technology on real devices.

## 2026-12-29 · Start each word at its spelling

Readers often scroll to the bottom of the pronunciation panel to reach the next word. Keeping that position hides the new word and the sounds that explain it. Scroll back to the beginning when the reader changes the target word, including repeated occurrences of the same spelling. Keep the current scroll position when someone selects another sound in that word. This also preserves the audio, focus and timing behavior of the existing panel.

Render all 32 private sheets with one test for each sheet, identified by language, scene and role code. The previous single test did 32 renders and 32 HTML parses under one time limit. Independent cases retain that limit and the original checks for hidden answers and blank marks.

## 2026-12-29 · Check what fits inside a control

In a town conversation, listening is a separate action from choosing the reply. When there is too little room for both controls side by side, give the reply its own line and put **Listen** in the same group. Keep final punctuation with its word and allow the longest words to wrap within the choice.

A field can have a border, padding and a visible rectangle while leaving no room for text. Let the input fill its column. Check its usable width after removing the padding and try a real edit to **où**. Respect the actual cursor position when inserting a mark.

Use the same first page of *The Paper Bird* in local browser tests and the public playthrough. Follow *un* to the word for the bird. Check the sounds under **eau** and **j**. On deployment also verify the exact recordings for *oiseau* and *pájaro* against the local speech files.

### Stacked answers at higher text sizes

The shared answer form wraps when the field and button would compete for space. Two activities also stack the controls on narrow screens. Once the controls are in a column, allow that column to grow vertically and turn off wrapping. Otherwise, a browser can move the button into a new column outside the screen. Verify the position before tapping. A mobile browser can pan to a control during a tap.

## 2026-12-29 · Keep the same version through an open turn

An automatic takeover can catch a second tab between opening the old page and registering for the new worker’s events. That document still points at the old lesson files. Once activation removes the old cache, opening Practice can leave the page blank. A successful installation and one refreshed tab do not rule this out.

Use the normal service worker life cycle. Download the replacement in the background and leave it waiting until the last controlled client closes. Avoid calling `skipWaiting`, refreshing a player’s page or copying a second set of resources into a permanent cache. Explain the short delay in Progress. A long-lived window can defer updates. Closing the window discards unsent text as usual. The game does not store that draft.

Check two separate things in the [installed update test](scripts/verify-update.mjs). An older tab can finish a turn and a second one can open more activities with the network off. After both close, the very first offline launch uses the new entry file. Retain the profile, recording and pack checks across that boundary.

### A recovery path for unavailable activities

A page can be open across a deployment even in a browser where the offline worker is blocked. If the page requests a lesson file that is now missing, React can lose the whole screen. Give each activity its own error boundary. Leave the main navigation and learner state mounted. The older French collection has a separate shell and its own fallback. Offer a way home using the current document and an explicit reload of the failing address. The reload is useful after a connection returns because React remembers a failed import in the old document. Avoid a reload loop.

## 2026-12-29 · The player can say more than the character

Keep a picture match playable with a single tap. Put the invitation to use a phrase below the result. The example stays hidden until the player asks for it. Any player can try, skip or repeat it while the character points. The app cannot know what someone said or whether they tried. It awards no credit, changes no reminder and records no speech for this activity.

Show positive production marks and the size of each sample for the same nouns at 18, 24 and 30 months. Preserve the observed bars even if a share decreases. Match inventory items by picture and noun, checking the category of *eau*. Keep the 12-month understanding and production figures together. The second inventory has a different question. The grammar summary has its own sample, language-specific pairs and a separate denominator. No interpolation, age test or CEFR conversion uses these counts.

Reuse the recorded words and full lines. The later French checklist says *eau*. The opening picture uses *l’eau*. A listener needs both. Include every standalone noun, model and linked word needed for this short exchange in the starter download. Leave all earlier speech packs at their existing addresses.

## 2026-12-29 · Keep the letters and the listening example together

A reader may have to cross several letters to reach a spoken comparison. Previously, crossing a letter changed the answer. A resize could also move the next letter under a stationary pointer. On *Regarde* this changed the first example from *bonjour* to *chaise* before the learner could listen.

Use the position of the word and the viewport to place the pronunciation panel. Let extra content scroll within that space. Mouse movement and keyboard focus can preview a group. Selecting it holds the choice, exposes the pressed state and keeps its comparison words available as the reader moves. Selecting the group again clears the choice. A change of word starts fresh. A sound preview or a recording never counts as producing that sound.

### Giving the comparison buttons sound offline

After installing the game, a player could listen to the whole picture phrase, inspect a word and then hear nothing from its comparison buttons without a network or system voice. Those examples were scattered through optional course packs.

Use the same recorded clips. Reuse the 18 examples that are already in the starter files. Put 202 more words and six extra voice samples in one small binary file with an index. This adds two requests during installation. The existing slice names contain a digest of the original pack as well as the offset and length. Reusing them ensures a changed recording cannot accidentally match an old entry. A missing index or partial pack still allows a saved language download to play. Keep all remaining full-course and alternate voice downloads optional.

The offline test controls the device speech fallback and confirms the actual bytes heard. The public check verifies the hosted files separately, since that browser uses the public site without a worker.

## 2026-12-29 · Let the reader compare in both directions

The same sound can have different spellings. A single spelling can also change with context. Keep **Same sound** for the first question. Use **Compare x across words** and the other 12 spelling sets for the second. Keep the full group together, including /k/ and /s/ for a single x. Match a silent group by its letters. Normalise case and Unicode only for selection, so accents, proper names and displayed recordings stay intact.

Read every example with the same analyser used by the inspector. Do not force examples where there is no good match. Skip a liaison tile when the model would omit the next word. The group buttons play the whole recording. Timing boundaries for isolated phonemes would need a separate alignment and listening review.

## 2026-12-29 · A sound walk ends with a message

A listener might need a time, a place, a quantity or a description. Give the player that detail during the walk and a reason to recall it. Keep the meaning, phrase model, reply choices and earlier clue available on request. Change the problem after the reply, so the other choice can become a useful answer. The extra turn addresses the risk of treating a valid sentence as universally wrong.

Use every spelling with a different clue and a different answer in the second story. Reuse the selected sound key and word panel, including the letters that work together. Learners can see the answer, listen to every choice or guess. A click cannot establish what someone heard or said. Exclude the entire walk from placement, error history, review scheduling and avatar growth. Keep the current stop for each story in the mounted activity. A language change starts the other language with fresh turns.

### Audio through a version change

The four walks use clips spread across the course. Include just those lines, model words, alternates and the links needed by the inspector in the starter download. The combined comparison pack and index cost about 1.17 MB across two requests. Reuse installed clips wherever possible. The question about the next train already uses the first Spanish listening pack.

Start appended clips at a new pack boundary when rebuilding against an existing manifest. This leaves the last old file intact. Two new packs, totalling 183,636 bytes, hold the 35 new primary clips. An unchanged earlier recording should cost no additional download in the full-language collection. Test that separately from the shared starter file.

## 2026-12-29 · One checklist, two questions

**Decision.** Use the two flags on the same form to ask whether a caregiver reported both words. Use an authored line to try a request. Keep recognition, speech, combining words and the player’s reply distinct.

We checked the source analysis as well as the stored summary. The Wordbank book’s code [filters out the French (France) inventory](https://github.com/langcog/wordbank-book/blob/859392a25660f7253c5f4b9ec1f1efc3eb4409b7/013-grammar.Rmd#L23-L30) for the complexity analysis. We previously treated totals in that summary as evidence to show in the game. The extract still contains the rows. We cannot establish the authors’ reason for leaving them out. Remove the French figures from the interface and keep an explicit correction in [the research note](docs/GROWTH.md#how-much-grammar-can-the-same-age-include).

Use the same completed forms for each noun and verb within a month. Never multiply two separate percentages to estimate joint use. Match the form IDs in memory and publish only totals. Distinguish the Spanish combining-words question from the vocabulary form with a separate sample size. A check mark for *vouloir* cannot establish a particular inflection. Three ticks for *je*, *vouloir* and *ballon* cannot establish a phrase.

Present direct requests among family and friends. Make the choice concrete, for example by offering two stickers. Keep the reply hidden until requested, including after **Another picture**. Avoid recording a voluntary attempt in the practice or growth record. For a more polite example, switch to the milk picture and use **Try a phrase**. Physical abilities and story ages remain illustrations.

## 2026-12-29 · One change at a time

Lina orders an object with a detail. She changes one of the two. Telling the seller what to bring now requires something from each message. Vary which part changes, keep all four combinations available and let players replay or read the first line. A wrong picture gives a cue about which part to check. A player who gets both right can still have guessed or read. Trying the final line aloud is optional and private. The activity has no effect on review, placement or the character’s age.

Use different settings to bring out a useful language difference. In French the seller can hear *s’il vous plaît* where a friend used *s’il te plaît*. Changing toys in Spanish can also change the ending of *rojo* or *roja*. Include a colour that keeps its form. Keep the sound comparison available from the beginning, so someone can look up a word even if listening is difficult.

The same written mark can serve two purposes across languages. In these French words the two vowels have separate syllables. In Spanish **güi** and **güe** include a glide. Link every example to the existing word panel. Keep whole-word playback and mark silent letters explicitly. A [separate listener task](docs/VALIDATION.md#one-change-at-the-market) checks whether a request was understood.

### A tap can become a mouse event

WebKit sometimes reports a mouse move at the last tap position after a page changes. If a new word occupies that space, the learner gets an unexpected panel. Check whether any input can hover before previewing a word or a letter group. On a device with both kinds of input, remember where the touch ended. Ignore the mouse move at that position and clear the guard as soon as the coordinates change. Tapping and keyboard selection continue to work. A delay could block a real mouse movement, and a longer test timeout cannot move the panel out of the way.

## 2026-12-29 · Keep the phoneme and show what changes in the mouth

The two **n** letters in *pingüino* have the same phoneme. The first usually moves towards the place of the next consonant. Show the same /n/ on both tiles. When the learner picks a position, explain the mouth movement and show one possible pronunciation in brackets. Keep syllable breaks, spelling, stress, search and broad transcription independent of these cues. The [phonetic references](docs/SPEECH.md#two-positions-in-the-same-word) cover isolated words. We make no inference about a learner’s production.

For a selected consonant, match both its phoneme and its variant. If the example has two possible positions, highlight the one that fits. Keep fewer examples when the alternative would be a mismatch. Offer the direct switch only when the same letter occurs exactly twice with the same phoneme and contrasting tips. A learner can still inspect any tile in any other word. Keep the switch above the changing explanation so it stays under the pointer or finger.

The reference check compares an entire aligned word and reports the transcription at the selected position. We count unmarked dental contact, unaligned forms and unavailable entries separately. A difference may reflect transcription detail or actual variation. We need listeners to check intelligibility and independent learners to test the value of the cue.

## 2026-12-29 · Give the listener a reason to ask

A desk worker can reserve the wrong number of passes even after understanding every sound. The [rehearsal](docs/NARRATIVE.md#backstage-passes) distinguishes an ambiguous message from an incorrect answer. A shared recording accepts neither guess until Lina clarifies. The French transcript shows both possible spellings. The Spanish time announcement leaves the number open. With an audible clue the learner can act immediately or ask anyway. The next decision uses written number marking. Replaying one of the four situations changes no course credit, age, placement or schedule.

The rendered note and the source message have different jobs. For an ambiguous French message the first recording is identical for either count, including on a slow replay. The two desk notes have separate examples. We check both the clip used and the corresponding text. We keep a text route even without audio. Choosing to ask triggers a scripted reply, with no evaluation of speech.

Use [independent forms](docs/BACKSTAGE.md) to find out whether people interpret the audio that way. Keep one speaker’s first transcription, their judgement that both numbers fit and any reported uncertainty separate. The recording check, a correct note and an independent spoken request answer different questions.

## 2026-12-29 · Keep spelling lookup local

A trial with a broader set of dictionary entries displaced some readings that already matched the separate reference. Limit the optional file to full, unambiguous alignments in known spelling families. Take existing course entries and reviewed overrides first. The [comparison](docs/FRENCH_SOUNDS.md#what-changed-in-the-comparison) shows what happened on these deliberately selected forms. Words with a different meaning or pronunciation can still need context.

The app asks for one static file when it needs an extra French entry. This keeps a word out of the request and allows the installed app to use the same list offline. The spelling panel discards late results when the target changes. A failed request leaves an estimate and a later word can retry. Device speech is a separate service controlled by the browser or operating system. A transcription alone supplies no recorded performance.

## 2026-12-29 · Give the same information two jobs

When a message only names the correct picture, recognising one noun can be enough. In [Travel desk](docs/NARRATIVE.md#a-journey-to-rehearsal) a guest mentions two plans. One tells you what they already have or where they are leaving from. The other tells you what to arrange. Give each request one turn in each sentence position. Keep controls, picture order and scenery constant. Shuffle the four messages and retell them from a different role at the end.

The learner can hear a complete note at either speed or open the text. If the recording fails, the same decisions work through text. Keep the reply out of view until requested. These are unscored scenes. A selected picture tells us little about how a learner would speak to another person. Use the [new prompts](docs/TRAVEL.md#a-separate-test-with-learners) to investigate that question after a delay.

## 2026-12-29 · Preserve both the spelling and the recordings

Pair **tch** in French *match* with **ch** in *sandwich*. Each still shows /t/ and /ʃ/. Keep letter names intact in abbreviations. The spelling **V** in *TGV* stands for /ve/ when the letters are spoken. Explain the full polite phrase alongside the spelling of *SVP*. The selected pronunciation for a borrowed word belongs to that example and speaker. Use a local override for *camping* in Spanish, as for *marketing*. A nasal consonant in *pingüino* needs its own position cue.

A trial build grew the one offline comparison file to 2,014,633 bytes, close to Workbox’s 2 MiB default. Preserve the original file, offset map and reading order and append another indexed file. Keep each clip in one place. Check sizes at build time in the asset test and verify every file in the production playthrough. Confirm reuse on upgrade with the server log. If a pack is affected by an intentional recording correction, recheck its contents, digest and upgrade behaviour.

## 2026-12-29 · One day built from existing sentences

Keep the original 15 French targets and ids. They came from a second Sentence Builder implementation that couldn’t mount on a case-sensitive build. Reuse the active puzzle, typing check, pronunciation inspector and error explanations. Put the sentences into three connected situations. An English cue can narrow down the intended line. It can’t establish that a learner could invent it in a new conversation.

Let the listener compare Pierre’s voice with the course voice on the same words. Only Pierre changes speaker. Keep the 18 UPMC takes in a separate [attributed file](docs/SPEECH.md#two-voices-for-sound-contrasts) and keep the preceding 56 clips byte-for-byte. Never substitute a repeated first voice while presenting it as the second. A different synthetic voice provides variation. A successful choice on a screen still needs a transfer check with a new speaker.

Keep full phrases with each visible word. In the letter, *Tu me manques* tells Marie that Pierre misses her. Translating *me* as “I” in isolation would suggest the wrong general rule. Preserve each word’s own sound groups while giving the phrase’s meaning. Let learners close the passage and reopen it to check.

Preserve the French library’s two books at each collection level, but remove the menu gate that hid the level 1 shelf until level 3. Keep existing game rewards separate from bilingual placement and age. A voluntary change to the story, request or café order remains ungraded.

## 2026-12-29 · A transcript belongs to one attempt

Each use of browser dictation owns a new recognition object. Detach it before a pause, cancellation, timeout or language change can cause another callback. A final result can apply only to an object that is still on screen from the same take. In Falling Words, typing takes control back immediately. Provide a manual alternative and explain that browser recognition can send audio to a service.

A transcript match establishes a property of two strings. A duration ratio describes elapsed time. Neither measures pronunciation quality, intelligibility or rhythm. Remove the invented grades in the old comparison helper and retain practical sound tips linked to the course. Keep break suggestions optional. Missed answers and slow input alone cannot diagnose fatigue.

Separate context definitions from React provider components so that development refreshes can preserve component boundaries. Keep storage keys and saved shapes unchanged. Check both device motion preferences and the existing French setting. Require the existing lint rules to pass without warnings after repairing the outstanding findings.

## 2026-12-29 · Two ways into the same room

An adult beginner should be able to participate as an adult. Keep the original pointing game and let the player step into another role with one tap. The story child still grows. Their age has no bearing on whose turn it is to speak. Both roles see the same first pictures. Score a picture choice once. Replaying an answer, changing roles or finishing a page adds no evidence of ability.

Make the second conversation depend on the first. The album keeps the placements visible so recall of four unrelated positions is unnecessary. Mum asks about one picture per recipient. If she said *pour moi*, the player must change perspective to answer *pour toi*. Accept help and repairs. Unrecognised text remains open to revision. The built-in questions cover a small number of forms. Neither the picture choice nor the presence of a plausible question demonstrates productive control of pronouns.

Keep unfinished books and typed questions in the room. Leaving it starts a fresh book and preserves existing word records. Record the accepted placement immediately, even if the player changes roles before the next turn. A completed album on return always leads to the check.

Distribute the added lines as a third small starter file with both languages and the reused words. Keep old pack indices stable. Package the [listening forms](docs/PICTURE_BOOK.md) separately so that hearing an example in the game does not contaminate the first response.

## 2026-12-29 · Contrast while a control changes

A button may turn into a link after opening its panel. Text and background have to change in the same frame to keep contrast high. Extend the pressed-button rule to controls with expanded states. Preserve movement, border changes and reduced-motion settings. A slow animation or a delayed accessibility scan could hide the cause. Check for independent colour transitions as soon as a disclosure changes state.

## 2026-12-29 · Reading a message before resolving a word

Give readers a reason to read the whole message. In the course texts, ask for a detail or an inference and reveal one answer on demand. Reuse the same 48 texts, answer notes and recordings as the course. Keep a draft intact while trying a sample.

A preview should never change which word a reader is trying to learn. Pin a word or choose it explicitly from the list. Only the original text can settle which spelling occurred. A correct paraphrase may fail this comparison, so the result has no bearing on a profile. Hide all matches on this page while keeping *où* distinct from *ou* and *como* from *cómo*. See [the reasons and proposed test](docs/READER.md).

Put the common controls in the [reader](src/learning/reader). Let the restored French importer supply its own vocabulary and form. Confirm a new entry explicitly. Keep the text ephemeral, even in French. The privacy rule follows the passage into audio prompts, word previews, the pronunciation panel and the comparison after a reveal. Block fallback to an unverified or remote voice. The browser's local-service flag is the boundary we can enforce.

A recording can be present inside a saved pack yet inaccessible on first use if only other clips in that pack have been installed. Include the two bakery readings and the missing words in the starter manifest. Preserve old pack digests so an existing install only retrieves the new material.

## 29 December 2026 · Let the listener act on the direction

Take the same three toys to an outdoor scene. Clear the old layout before hiding them. The new layout is independent of the first, so pointing where the toy was can succeed by chance. At first a gesture is enough to get a response. A child with some words can name the object, call Mum, make a request or try a whole question. The family’s longer lines remain available throughout. This makes the avatar’s growth visible without telling adult beginners what they are capable of.

Follow the place in a recognised message even if it is the wrong one. An empty search gives the speaker a reason to clarify. Keep the original input in place for the revision. Offer a model separately. A missing accent on an otherwise clear message gets a spelling cue. Ambiguous directions, negation and mentions of another object can defeat a simple interpreter. In that case, ask for another message. No garden action changes age, a learning record or a level. [The partner exercise](docs/GARDEN.md) asks about a different location after a delay.

Use reported items on the same forms when describing two words. The [counts](docs/GROWTH.md#there-or-where) cannot establish when a child produced a question or a phrase. Keep the possessive as an optional model because grouped French forms and the Spanish pronoun *mí* cannot establish that particular determiner. Preserve the separate French and Spanish samples, keep only aggregates and link to the original studies.

Add one starter download containing the missing garden audio and leave the other four unchanged. Verify both languages on a fresh offline visit and after each of two older installations updates. The listening check separates a word someone recognises from a direction they can act on. Speaker quality and learning outcomes require independent evidence.

## One earlier decision and two calendars

A settled picnic already records the venue and whether the problem was resolved. Read only that information for this language. Give a new player a neutral opening. The new chapter neither writes a transcript nor changes the earlier ending. Starting it, finishing it or asking for a model leaves the learner’s practice and age alone.

The friend who changed the plan can leave out an unchanged detail. A second friend has no such background. This is why the player must communicate the whole arrangement. Keep the old plan behind a control, and show the friends’ calendars only after the player has drafted a reply. A marker represents where someone plans to go. They need not travel to the wrong part of town to reveal a misunderstanding.

Use the existing picnic interpreter with a separate venue list for this encounter. Keep a correctly understood time or place when the player supplies a replacement for the other. Unrecognised language keeps the draft available. Confirm the calendar before acting on it. A narrow interpreter can miss an appropriate sentence. Offer examples and a new try without judging the learner.

Release the new French and Spanish voices in separate files and build one more starter pack. Preserve all five installed comparison files. The [review forms](docs/KITE.md) keep the first and second message in order but separate hearings of isolated sounds from the follow-up story.

## A look ahead without a placement decision

The character can be an infant while the player is able to discuss a railway timetable. Show a sample of every stage from the first visit. Give the family the first three lines. Later, give the character a reason to speak and someone to address. Use the same ball first as an object to recognise, then as something to ask for, then as something to find. The recurring object gives players a way to compare the messages. The model, audio, movement and word inspector use existing course material.

Use the current fraction of the character’s growth when the preview reaches the present. Keep the selected moment and whether the words are hidden in the component. Previewing a formal request cannot unlock a trip or satisfy a practice target. Keep previously visited scenes available separately.

[The age notes](docs/GROWTH.md#why-this-age) use aggregate Wordbank data for a specific word or pair when it fits the situation. Where the data does not address a construction or an age, explain why the writer chose the scene. A mention on a form cannot establish a grammar milestone. Keep the counts out of the learner model. A word missing from an inventory has no sample there.

Give the movement and note different React keys so that each remounts once when the player changes moments. Retain the main slider, the cover preference and the button used. A changing title can displace the focused control when text is enlarged, so bring that control into view after the change.

## 29 December 2026 · Give the message a recipient

The independent critique asked whether a player could use a changed plan outside Lina’s picnic. We kept the original stories and made a short errand that a person can also try without knowing the game. An object, two messages and a real listener make “the same place” mean something different depending on who has seen which message. A changed arrangement can succeed or fail for reasons other than language. We kept it out of the placement, review and age calculations.

Each initial meeting admits two changes. No place implies a particular time. The pair version accepts a spoken message in the room or a written note. The listener takes responsibility for what they heard. The game removes the private side before each handover. It keeps only the pending written message until the listener makes their choice. It does not attempt to assess speech. The in-game listener sees choices. The optional [separate pages](docs/EXCHANGE.md) remove that cue and let the listener write an answer in any language. This checks information received rather than spelling.

Use the same reader for several activities, with greetings shared across town and local roles, landmarks and hours supplied by each story. Require an interpretation for the whole message. Do not convert *à la même heure* or *en el mismo lugar* to a value from the answer key. A repair keeps what the listener already knows and can supply a missing detail. Unclear messages call for clarification and stay out of the learner’s error history. A fluent partner may understand other valid replies. The [written examples](tests/meeting-cases.js) are regression tests. Estimating real coverage needs independent speakers and new examples.

## 2026-12-29 · Can you say a new word with those letters?

The existing inspector already describes a word and gives comparisons. Reuse its boundaries, readings and recordings. Predictions stay optional, after a deliberate expansion, without a voice request, countdown or saved score. The first attempt comes before the new example’s IPA. Play the selected model as well as the matching model after a mismatch. Mark the return to the original word above the earlier listening controls.

A round samples words without replacement. The word panel omits the source, models and visible suggestions. The walk’s **Sound key** excludes all 26 story clues. Both share the other 50 practice words. A trial set of 57 left some rounds with only one possible reading after the filtering. We added examples and now check the remaining contrasts explicitly. The sets are small and shuffled. Seeing a familiar word in another round is possible.

A choice here is recognition with support. People may have useful regional readings and can guess. We leave the skill model alone. Use the [study plan](docs/LEARNING_EVIDENCE.md#can-i-predict-a-sound-from-a-spelling) to ask what carries over to different words and speakers.

We changed one synthetic Spanish take. The original *giro* lost much of the initial fricative. Repeating the synthesizer’s /x/ input, as for *gira*, gave a clearer onset. The normal spelling, phoneme analysis and recording of *¿Dónde giro?* stay the same. The first starter comparison pack must change for this correction. Keep packs two through eight identical and add a small ninth for the remaining practice audio.

### Let people inspect the examples after a choice

A learner comparing *gare* with *genou* might also want to know what **ou** does. The first version only explained **g**. Show the full map on the answer card even when the exercise started inside another word’s dialog. This avoids opening a stack of popovers. Keep the letter group being compared visible and use the reader’s existing analysis. Pointer movement and keyboard focus expose the mapping silently. Only pressing a speaker plays a recording. Pressing a choice never starts the microphone.

The [dictionary check](docs/SPEECH.md#checking-the-words-on-the-prediction-cards) flagged two ways to represent the last sound of *hoy*. Keep the vowel convention used throughout the reader. Explain the glide on the answer card and mark stress with the same underline as the word inspector. A native-speaker review of the audio remains open.

## 29 December 2026 · Make practice easy to find

The original French menu placed most activities below the tips, goals and recommendations. In a 360-pixel-wide browser the page was more than 11,000 pixels tall. Waiting for the cards to appear could take nearly four seconds. The **Browse all 39 activities** button moves focus directly to the search field. Clearing the field restores the collection’s original order. The return button focuses the first quick link.

The list uses [one set of destinations](src/components/collectionActivities.js). French and English titles and descriptions both contribute to the local search. A title match comes before a match in the description. Accents still appear in the displayed French. A search can omit them. Changing course language and changing the menu labels remain separate decisions.

Daily Mix already opened directly from Quick start while its card appeared locked. The other three affected routes were also reachable directly. Removed the menu’s XP check for Daily Mix, Roleplay, Pronunciation Coach and Professional Suite. None of these choices changes story access, a practice band or the existing collection’s saved data. A learner should be able to ask for pronunciation practice on the first visit.

## 29 December 2026 · A sentence that fits on a phone

The original tree placed all its leaves on one wide row. Centering that row inside a small scrolling box could put the subject beyond the left edge. The note about *de* depended on a hover target that never exposed the text. The heading had a contrast of 1.37 to 1.

Keep all three original French sentences, their word order and the three branches of each diagram. Use nested lists. When the available space is narrow, place the branches one under another and connect them on the left. The purpose of a color is also written out. The note is permanent. Individual French words use the same [sound inspector](src/pronunciation/Words.jsx) as the rest of the collection.

Offer a new situation immediately after each diagram. Cover the model, let the player speak or write, then give a spoken example and a question about the form. The game stores no draft in either profile. There is no automated correctness judgement. A player might express a perfectly clear message with different words or order. The [learning notes](docs/LEARNING_EVIDENCE.md#can-a-diagram-help-someone-say-something-new) distinguish communicating a message from reproducing a particular form.

For both conversation menus, a staggered card wrapper and a second fade on the underlying button could leave choices transparent when they first accepted focus. Removed both fades on those lists. Leave animations that supply feedback during play alone.

### First visits and later listening

Players looking for a first game used to have to search a long list. Keep every destination, group the activities by purpose and lead with two choices. Someone can start with the child or go straight to a practical conversation.

Keep the volunteer listening forms usable without a connection, scripts or an account. At 320 pixels, enlarged type with extra spacing overflowed the header. Let long words and codes wrap. Limit padding at phone widths. Keep recording identifiers and the blinded audio identical to the earlier forms.

## 29 December 2026 · Understanding a whole correction

The three scripts used to understand a single contrast on a later turn, yet could miss an explicit correction inside a full message. Keep one [reader](src/learning/picnic/plans.js) with separate lists of people, places and hours for each errand. For a full correction, recognise the rejected phrase and parse each remaining segment completely. The other words must state both facts, including a different value of the right kind. Never infer a time by eliminating one possibility or reconstruct a phrase across a refusal. Keep the shorter follow-up for a listener who already has context.

[Say what changed](src/learning/picnic/CorrectionPractice.jsx) comes after the outcome. Give facts in English, invite a message and keep the recording hidden until requested. Reversing the order hides it again. Both controls stop playback. The listener’s actual route stays on the page and the example draws on the intended plan. No transcript of a learner’s attempt, speech capture or rating is needed. In pairs, only the shared review can open this prompt.

The [speaker](docs/SPEECH.md#listening-for-the-correction) uses /z/ in *pas à*, *pas au*, *mais à* and *mais au*. Highlight the written **s** in these contexts and offer the isolated word. Other speakers can omit the link. Keep all ten installed comparison packs stable. The extra download provides both full lines and connected speech without relying on a device voice.

The picnic and kite can both lead to the market at five. We changed the [listening design](docs/MEETING_REVIEW.md) after an automated check found duplicate final plans. Six recordings share this outcome, so the no-repeat rule calls for at least six forms per language. Each person receives only one. This reduces immediate priming and keeps the exercise short. The effects on learning and communication still need human study.

The [two place names](docs/FRENCH_SOUNDS.md#two-places-in-a-change-of-plan) illustrate how to handle more than one dictionary transcription. Use the vowel heard in this sample for the letter tiles. Put the other reading in a note. We adjusted *bibliothèque* and kept *boulangerie* as recorded. Neither difference justifies a new spelling rule across French.

## 29 December 2026 · Two people and a changed delivery

A listener could guess from the controls in the book exchange. Keep that supported activity, then offer a short [evening delivery](docs/EXCHANGE.md#lantern-night) with a free first response. An English card asks the speaker to find words. It also makes the activity depend on understanding the instructions. A partner can read the card privately to Lina. Mark that help if using this in a trial.

Cross both places and both times with the kind of change. Every combination occurs once in [the deck](src/learning/lantern/plans.js). After a random deal, changing the type of correction on the next play provides variety. It also makes the sequence predictable. Do not use repeated rounds, card codes or the same deck in a second language to claim independent transfer.

Reuse the correction builder and the sound inspector. Leave models hidden until after the pair has compared their answers. An optional paper response lets people play without entering text. The two notes stay in component state. The activity clears them on exit, on a language change and before a browser can put the page into the back/forward cache. No recording, grading, extra permission or account. The existing progress records need no migration.

Keep the previous eleven offline comparison files intact. A small twelfth file supplies the new models, the French noun *cinéma* and the linked *six heures*. Include both languages on first install so partners can switch without planning a download.

### Comparing a word with itself

While checking the French correction for card B, we saw /siz/ in two places. The heading correctly showed the pronunciation in *six heures*. The tip still treated that as an alternative. Choose alternatives after the final sound is known, including the last component of a compound. The [three-way number comparison](docs/FRENCH_SOUNDS.md#one-ending-in-three-settings) uses whole recorded phrases. Keep a different control for comparing **x** across isolated words. The prediction game still uses isolated examples only.

## 29 December 2026 · A different letter position

The two **n** letters of *pingüino* and *nunca* illustrate the same contrast in opposite orders. Ask the learner to predict which position in *nunca* can sound like the one in *cinco*. Keep the full target-word inspector behind a reveal. A learner can also open the comparison directly. Keep the symbol /n/ in the word guide. The brackets in a tip describe one common way to make the sound in that position.

A prediction can reflect the spelling, a remembered answer, chance or a listener’s experience of the sound. There is no microphone check or score for this task. Ask what the other person understood in a new message before making claims about communication.

The complete catalog already held the recording. A fresh offline installation had the spelling and tongue cues but lacked the clip. Put an identical MP3 at the path already used by topic downloads. This leaves the twelve installed comparison packs and the full language downloads intact. Check the slice on the new worker before refreshing optional audio. A cached full course can conceal missing starter files.

## 2026-12-29 · A file for practice and a separate file for observation

A learner can have the game on one device and want to try one scene on another. Build three small activities from the same scene, pronunciation and conversation components as the full game. Replace the network audio, routing and profile only inside the portable build. Embed the selected clips, fonts and notices. Include the build revision so someone can identify a copy that needs an update. The app and its service worker can update. An exported file stays as it was when downloaded.

Offer the files on request and exclude both from installation and the app’s navigation fallback. A service worker should never return the shell as the contents of a download. A direct link must work when the Progress page loads late or is already available. Check the bytes and suggested names, including on the public site.

Keep the observation sheet optional. A willing observer can note the first response, help and subsequent response without writing down anyone’s message, name or voice. The sheet makes no network requests while in use. Following an explicit link to the site opens the live game separately. One successful exchange cannot establish retention or a learner’s developmental age. Try a different plan with an unfamiliar partner later. See [the proposed comparison](docs/LEARNING_EVIDENCE.md#what-if-the-activity-suggests-the-answer).

## 2026-12-29 · Keep each downloaded document independent

Each file allows its own embedded script by hash. In the [WebKit comparison](https://github.com/RileyTheRiler/French-Game/actions/runs/52634068053), reusing a page through `about:blank` and injecting the second document left the first script policy in effect. The worksheet script was blocked. A new tab, a worksheet opened first and a normal document navigation all worked. Keep the script restrictions and use independent tabs in the main test. Check startup errors and external requests on both pages, then switch back and verify the language and the instructions.

The hosted [direct file check](https://github.com/RileyTheRiler/French-Game/blob/cef47e8/compatibility/portable-trail.spec.js) also opens the built HTML files by path in the runner’s clean checkout. It covers same-tab navigation as well as separate tabs. An actual phone’s file viewer can still behave differently.

## 2 January 2027 · French reading preferences

Keep a single French preference store above the bilingual and collection routes. The existing Sync provider consumes Vocabulary, so putting the state inside Sync alone would require a dependency cycle. Sync exposes the same data and includes it in the local profile copy and optional v1 backup field. Independent timestamps stop a later game score from overwriting a reading choice. A 600 ms write delay coalesces changes, with a final flush when the page is hidden. Reuse the collection save guard for unreadable or concurrently modified data. The existing “cloud” service stores a second local copy on this browser. It provides no server authentication.

Ask for reading comfort and themes on the French home screen. Keep the playroom and existing routes accessible while the learner decides. Returning learners can opt in from home or Settings. The four choices guide text selection and initial speaking pace. They never assign a tested CEFR level, unlock an age, complete the collection’s earlier onboarding checklist, change XP or schedule unseen words. The pace mapping is an adjustable design assumption. An explicit think-time choice takes priority until the learner selects Auto.

Use hand-authored sample words for all sixteen level and genre pairs. A recommendation is an invitation to explore. Selection alone provides no evidence of recall.

## 2 January 2027 · Read, recall and discuss

Use original short stories and explicit glosses aligned to the same tokenizer as the pronunciation panel. Present a question before the answer, then invite a personal response. Keep the recap optional so the reader can try to remember first. The evidence base for retrieval and distributed practice is stronger than the evidence for any specific genre, word count, quiz or reward. See [the existing validation plan](docs/VALIDATION.md) for a delayed test with matched vocabulary and new situations.

Use a separate read flag in French progress when the learner finds the answer. A selected reading band, a completed story and a comparison with an example do not show independent productive proficiency. The five map chapters follow the same XP access rule as the six destinations. Reading and discussing any Paris story remains open to beginners. Resolve chapter links and discussion context from the local catalog.

The new queue action reuses an existing exact or article-bearing noun card and otherwise inserts the selected French expression. No spelling simplification, accent folding or guessed conjugation. Store the chapter passage with a newly scheduled word. Respect snoozes, earlier attempts and future dates. Grade only in the existing review activities. Keep using the checked-in course audio and explicit Web Speech fallback. Browser dictation may send speech to a vendor. A text path is available on every device.

## 2 January 2027 · Voice, access and practice goals

- Reuse the eight conversations, 21 chapter seeds and six regional menus. The browser sends a scene ID. The server constructs each prompt from this catalog. Only a selected item and its authored context enter a pointing event. No camera, screenshots or screen capture.
- Keep guided typing, local recordings and optional browser dictation. A live call is a separate, explicit action. React Activity pauses the guided conversation without losing the learner’s place. Stop live capture on exit, backgrounding, loss of connection, provider errors or expiry.
- The existing local profile cannot authorize paid requests. Use high-entropy private invites, exact origin checks, atomic daily reservations and server and client timers. Mint a 30-second secret and redeem it server-side to prevent secret reuse. No OpenAI key or ephemeral token reaches the browser. The service stays off until authorized and configured. See [operator notes](docs/LIVE_VOICE.md).
- Treat speech feedback as a suggestion. The first pause timing and speed reflect a reading preference. The three silence settings are starting values to test with learners. They do not measure speaking ability.
- Only a completed response after speech can schedule a word or complete a goal. Prefer authored meanings, retain an illustrative example, cap additions and keep existing review history. Apply the shop’s daily limits once per objective. A chapter conversation cannot complete the comprehension check, unlock regions or change a placement.

## 2 January 2027 · Keep the selected meaning and the learner’s place

In *Lina va au café*, the goal is to recognise a coffee shop. A deck can already contain *café* for the drink. Keep one schedule and preserve the original translation. When a chapter first schedules this card, save the paragraph, the selected word’s character offset and the contextual meaning if needed. Use the sentence containing that occurrence on the front and label the two meanings on the back. A whole expression such as *en deux* stays together. The same spelling can still have other meanings. Opening a second sense while a card is already in review does not replace its example or reset its interval.

On a phone, keep the illustrated first visit and **Skip for now** easy to reach. After that, **Words** opens the suggestions on demand, leaving room for the playroom. On a live call, keep mute, interruption and hang-up visible when scrolling down to an ingredient. A word guide reserves that part of the screen. Leaving the activity stops the call. Ending live voice within the activity restores guided practice and its draft.

## 2 January 2027 · Reading at larger text sizes

French labels and sentences need room for punctuation as well as letters. Keep the word and its surrounding punctuation together, reserve the spacing before the closing guillemet and allow long words to wrap inside the line. In a narrow discussion, put the reply on its own line below the speaker button. Test each chapter because one longer word or example can expose clipping even when the page itself does not scroll sideways.

## 2 January 2027 · Pointing and keyboard focus

A menu can move under a stationary mouse when keyboard focus scrolls a new dish into view. A pointer entering an item during that scroll is not a reliable signal of intent. Start the hover delay only on mouse movement, share one timer across the scene and cancel it when someone clicks, taps or picks an item with the keyboard. Send only the authored label and its dish or ingredients. Pointing alone leaves the conversation waiting for the learner.
