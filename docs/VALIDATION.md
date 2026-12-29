# Checking the speech and the learning claims

Three questions need different evidence. Software checks show whether the intended recording plays. Listeners can say whether they hear the intended word. A delayed task with a comparison group can test whether a practice activity helps learners communicate later. See the [software results](../TEST_REPORT.md), [recording decisions](SPEECH.md) and [research review](LEARNING_EVIDENCE.md).

No participant evaluations have been run for this release. The following materials support a future review. They use no hosted data collection.

## 1. Listen without seeing the intended word

Run `npm run review:voices` from the repository root with Node 20 or newer. The utility builds 14 local review folders with 412 clips in total under a new `listening-review-` directory and prints the path. It reads the same MP3 bytes the game uses. The command needs no service, API key, downloads or learner data. Keep the parent directory and `coordinator-key.tsv` with the coordinator. Distribute only the individual review folder with its credits after agreement to take part. Each rerun creates a fresh directory, so an earlier response sheet is left alone.

| Folder | Listening material | Role |
| --- | --- | --- |
| `fr-1` and `fr-2` | 56 short French prompts per form | One recording per word, with the other voice on the parallel form |
| `es-1` and `es-2` | 49 Spanish prompts per form | Same procedure, with the common “La palabra es…” lead-in |
| `fr-3` | 57 French recordings | 20 complete messages, 33 short phrases with *est*, three single-word controls and *s’épuise* |
| `fr-4` | 15 French words or letters | Isolated forms including the sizes and the second c in the two verb forms |
| `fr-5` | 16 French prompts | Longer prompts and phrases from the same lexical review |
| `es-3` | 24 Spanish recordings | Six words in isolation, 16 festival messages and two sentences containing a word from the first six |
| `es-4` | 20 Spanish words | Eight examples of a stressed i before a separate vowel, eight glides and four additional words |
| `es-5` | Six Spanish turns | Questions and replies from the three stops on the river trip |
| `fr-6` | 21 words | The first words of the connected examples, plus five verb forms |
| `fr-7` | 16 two-word phrases | Combinations with a link, a consonant already in the first word or no intervening consonant |
| `es-6` | 18 short words | Nine final y targets and nine controls |
| `es-7` | Nine phrases | The same nine targets within longer speech |

Open `listen.html` with a browser that allows local pages. If the browser restricts local files, serve only that single review folder. For example, within the folder run `python3 -m http.server 4181 --bind 127.0.0.1` and open [the local page](http://127.0.0.1:4181/listen.html). Stop the server after review. The page has no scripts, embedded answer key or remote resources. The audio plays from the page itself. Each version code identifies a specific ordered set of clips. Use the corresponding blank `responses.tsv` in a spreadsheet or take paper notes.

For [the French lexical review](FRENCH_SOUNDS.md), assign forms `fr-4` and `fr-5` to different listeners. A sentence may suggest an answer that would be hard to identify on its own. Several prompts on the longer form reuse the same expression. Account for that exposure when reviewing responses. Keep the lists private while recruiting listeners.

Assign the isolated words and phrases to different listeners within a language. For `fr-7`, ask listeners to transcribe the pair first, then note the sounds between the two relevant vowels in `heard_boundary`. The coordinator key gives the model's intended sequence, including consonants that already belong to a word. For example, *heures et* keeps /ʁ/ with no extra /z/. In *quelles alternatives*, listen for both /l/ and /z/. Record any other natural readings separately. Do not score a speaker's dialect as an error.

For `es-6`, use `heard_ending` to distinguish an unclear ending, an extra sound and a vowel that could be spelled more than one way. A listener who writes *oi* for *hoy* may have heard the expected sequence. Record what they wrote. Compare with the group hearing `es-7` after the first responses have been locked. A whole phrase can reveal the intended word despite a poor recording.

For the [Spanish vowel review](SPEECH.md#spanish-vowels-on-a-day-trip), assign `es-4` and `es-5` to different listeners. Collect a transcription before asking about possible problems. After that pass, record any extra sound between vowels or unclear glide in `audio_issue`. Keep the direction of the error, word, position and speaker variety. A listener can recognise the intended word despite an intrusive consonant. Report those cases separately. The six lines include the same words with more context. This is a pronunciation check. To evaluate the lesson itself, use unfamiliar words and another speaker.

### A message with missing information

Use [Backstage passes](BACKSTAGE.md) for a separate test of whether a listener can hear the number in a voice note. Run `npm run review:passes`. Keep the guide and key separate. Give one of the two four-message desk forms to each listener before showing the game or any spelling. A message can be perfectly clear and still fit either number. On the response sheet **E** records that judgement, **?** records uncertainty, and a blank means skipped. Each language has two further forms for checking isolated words and connected phrases. There are eight folders and 101 presentations in this set, covering 85 clips. They are separate from the 14 folders above.

A second group can try a task with an information gap at a new location. Preserve the first response before showing a model. Record whether the listener asked a useful question, understood the reply and gave the next person a usable message. Compare the first attempt with an unprompted attempt after a gap. Self-report, selecting an option and producing a new message are different observations.

### Listening protocol

1. Ask independent proficient listeners familiar with the intended language variety to use a quiet setting and a comfortable, fixed volume. Note the listening device and broad language variety where relevant, without collecting names. Keep reviewers unaware of the expected spelling, comparison word, model label and earlier reviews. They may hear that the speakers differ.
2. Assign one contrast form per person. Balance form assignments within each language variety where feasible. Collect multiple independent judgments for each form. A person who has heard both voices say the same words no longer supplies an independent first hearing. For context review use separate listeners or present those clips last.
3. For each clip, write what was heard, marking ambiguity or an inaudible response. Record that first judgment before replay. A second hearing can help identify clipping or an unexpected sound. Log any replay separately. Leave skipped items blank. Allow breaks.
4. Only after the judgments are fixed, compare with the coordinator key using both form version and item code. For Spanish contrast clips, check the last word. A homophone can give multiple defensible spellings. Accept equivalent sound forms and retain genuine ambiguity as its own category. For French *est*, listen for /t/ in the selected take. Other speakers may omit a link. For *pré / prêt* and similar regional mergers, distinguish a dialect difference from a corrupt recording.
5. Tabulate intended sound, competing sound, ambiguous, unclear and skipped counts for each item and speaker. Retain the denominators. A plausible competing reading warrants a second independent review. Remove a disputed example from scored prompts until the ambiguity is resolved. Check whether a fixed recording reinstates the intended opposition with new listeners. Avoid using pitch or file duration as a proxy for intelligibility.

For the first six items in `es-3`, collect the stronger syllable on first hearing in `first_stress`. The key has three initial and three final targets, in a fixed mixed order. Keep uncertain judgments separate from skipped items. Record what the listener heard even when the transcription is correct. Two of the words occur again in sentences. Those later responses include prior exposure and context. Count them separately. This small, selected set can identify specific clips to recheck. It cannot estimate a general stress recognition rate.

## 2. Check teaching content

A proficient reviewer in each language should see the situation, goal and register before the model. Ask them to supply a natural response, identify other plausible answers, and then compare the prompt, distractors, accepted forms, feedback, word breakdown and audio. For regional French, use a reviewer from the relevant community. A dictionary occurrence alone cannot show local frequency or social appropriateness.

For an item that is meant to have one correct choice, record a competing answer and the reading that makes it possible. If two choices work, change the situation or accept both. If the intent cannot be constrained fairly, keep the exercise for comparison. Sample unflagged and flagged writing. A review of flagged cases alone cannot measure missed problems. Log equivalent spellings separately from genuine errors and input-device problems.

Use the following examples to align reviewers before looking at unfamiliar items. These are calibration cases and cannot also be held-out assessments.

| Case | Expected decision | What would go wrong |
| --- | --- | --- |
| “Where is Lina?” in French | Accept *Où est Lina ?* | A listening clip alone cannot distinguish the spellings *où* and *ou*. |
| A French source described as reliable | Accept *de source sûre* and *de source sure* | Stripping accents everywhere also makes *sur* interchangeable with *sûr*. |
| “Your ticket” in Spanish | Accept *tu boleto* or *tu entrada* in an open request | An exact phrase list can miss a good synonym. A one-word gap with the noun already given has a narrower goal. |
| A question about when a show begins | Accept *Quisiera saber cuándo empieza la función.* | The indirect question keeps an accent despite the absence of question marks. |

### Vocabulary review

Run `npm run review:vocabulary` with Node 20 or newer. The new `vocabulary-review-` folder contains six French and six Spanish UTF-8 TSV files, plus a separate coordinator key. Each sheet samples one word from each of 24 situations. Together the sheets cover 144 cards per language, including cards with only one accepted form. The situation, English cue and article instruction come from the lesson. The file contains no audio or model-answer columns.

1. Choose the languages, varieties, participant pool, number of independent responses per item and decision rules in advance. Use the same consent and privacy safeguards as in the study below. Keep the key and checkout with the coordinator. Keep reviewer files local and out of version control.
2. Give the respondent one sheet in a language they know well. Ask them to fill only `reply` with the first natural answer they would give. Leave skipped items blank. Allow up to 320 characters on one line. Keep all original rows, columns and tabs. Treat cells as plain text, including when opening a returned sheet.
3. Give copies with the responses to independent proficient raters who do not know the app’s decisions. Have each use `judgment` to mark `valid`, `invalid` or `uncertain` for the requested meaning, article and spelling. Decide beforehand how to handle regional alternatives. Record disagreements, preserve the original ratings and use one adjudicated copy per respondent. Do not treat two judgments of the same reply as two responses.
4. After the judgments are fixed, run `npm run review:vocabulary -- --check path/to/completed.tsv` from the same checkout. Pass additional completed sheet paths for a combined table. The version covers the prompts, accepted forms and matching code. The utility checks these against the current course, then prints counts and disagreement codes. It does not print replies or write a profile.

For each language, divide the number of human-valid responses marked `accent` or `different` by all human-valid responses to estimate false rejections in that sample. Divide human-invalid responses accepted by all human-invalid responses to estimate false acceptances. A zero denominator gives no estimate. Report the counts, uncertainty and number of distinct raters and items. Keep uncertain judgments, missing ratings and skipped prompts separate. Review each disagreement in context. A set of natural replies may contain few invalid cases. Deliberate errors can probe a rule separately, but pooling them with spontaneous replies would change what the numbers mean.

Use a separate, unseen set when checking a revision. This process tests the [answer list](VOCABULARY.md). It cannot show whether learners will remember the words.

### Reviewing age and wording

Use a speaker who knows the local variety well and an educator familiar with development in that language. Review France French and Mexican Spanish separately. Use fictional examples. Avoid collecting personal stories or records about children. Decide on consent, storage and deletion before involving participants.

1. Withhold the suggested answers. Give the reviewer the setting, speaker and task. Ask for the shortest natural way they might respond and one alternative. Record when the English cue dictates an awkward response, too little context is given or several people might be speaking.
2. Show what the game asks the player to understand, select, build and use from memory. Ask reviewers to assess the **role in the story**. Does the example sound plausible for this character with this listener? Could it work as a repeated routine? Is it best kept as the other speaker’s model? Consider vocabulary, grammar, register, dialect and the opportunity to ask for help separately. An adult can use simpler language and a child more complex language.
3. Show the alternatives. Does the explanation fit both forms? When does the wording shift emphasis, politeness or meaning? Ask for a context where the difference matters. Try the unseen replies against the game after the reviewers have made their initial judgements. Count acceptable replies the game failed to recognise separately from accepted replies that conflict with the prompt.
4. Ask each reviewer for one concrete edit. Preserve disagreements about regional usage. Check a proposed age claim against independent data for that construction, variety and mode of communication. If only a word count or a handful of judgements is available, report that limitation. Avoid turning a fictional sequence into a developmental norm.

A separate learner test could compare hearing one model with hearing two forms and a note, keeping practice time constant. A week later, change the object, the listener and what they already know. Does the learner make the request clear, for example by naming the object when a pronoun would be ambiguous? Judge the communicative outcome before checking whether a particular form appeared.

### Two people and a fresh picture

The [partner guide](PARTNERS.md) describes a small usability exercise with a speaker, a listener and an unseen arrangement. Keep initial choices, later choices, requests for detail and skipped turns separate. Check image interpretation before treating a mix-up as a language issue. The speaker’s sheet is the reference for the listener’s choices. A follow-up question prompted by an intentionally incomplete direction has a different meaning from an unprompted one.

### What do the numbers mean?

Open [Growth journal](https://french-game-beryl.vercel.app/grow), choose **What do the ages mean?**, then **18 to 30 months** and **Noun and verb**. Ask without telling the participant what to look for.

1. “What did those families report? Can you give me an example of something you can’t tell from this screen?”
2. “Who wrote the line under Show request? Which part tells you who is asking?”
3. “What would you know about a player's French or Spanish if you saw their character had just had a birthday?”

Listen for the distinction between marking two words and hearing a sentence. Check whether the player thinks a birthday gives them a real age or a CEFR score. Record the wording that led them there, revise that wording, then try with a new reader. Keep this check of understanding separate from an assessment of speaking.

### One change at the market

After one turn in [Lina’s order](https://french-game-beryl.vercel.app/sounds), put the four illustrated options away. Have a partner give a new order, such as two green notebooks, then revise just the colour or the object. Use words familiar to the player. A second person, who did not hear the first exchange, is the seller. Have them write down what they would give the player before they ask any follow-up questions.

Record whether the seller recovered the changed detail and the unchanged one on the first attempt. Record a second answer after a clarification separately. Accept different understandable requests. Keep track of replays, reading, pointing, help with vocabulary and whether the original example was visible. Check these separately from agreement or the pronunciation of a particular word. No audio recording is needed.

Counterbalance which detail changes and whether the second message restates both details. Use comparable requests, speakers, pace and access to replay. This compares how hard the two kinds of message are. To ask about retention, give both groups the same unseen type of order after a delay, as in the plan below. To isolate a narrative effect, keep the amount that needs to be remembered equal in the two versions.

## 3. Test a learning claim

Start with **one** question. Does adapting a familiar request in a new message help a person make a different request a week later? The game currently records a form match and whether the activity was finished. Neither provides that answer.

- **Design.** After a common mission, randomly assign consenting learners to a new festival request or a repeat of the original request. Match production format, number of attempts, access to feedback, vocabulary exposure and available practice time. Balance baseline experience and language across groups. Prepare multiple item sets and counterbalance which situations are used in each condition. Keep assignment separate from grading.
- **Outcome.** Write new, private assessment prompts with educators. Give the same delayed communication task to both groups without hints. The recipient should have to act on a request containing an action and two specific details. Do not copy the existing answer bank. For example, a recipient who receives a quantity and a pickup place can choose between four plausible deliveries. Allow a response in the learner’s own words.
- **Scoring.** Two independent raters who do not know group assignment judge whether the action and both details can be recovered. Use 2 for an actionable request, 1 for a repairable ambiguity and 0 for an unmet goal. An omitted or withdrawn observation is missing. Report separate judgments and agreement before resolving disagreements. Keep grammar, register, spelling and recipient success distinct.
- **Timing.** A possible primary outcome is the fraction of delayed requests rated actionable at seven days. Predefine the allowed window, missing-data policy, smallest useful difference and sample-size rationale. Use separate items for any same-day or one-day checks to prevent the earlier check from rehearsing the primary test. Record incidental exposure if participants choose to disclose it.
- **Analysis.** Report unit counts, learner counts, raw proportions, the between-group difference, an uncertainty interval and attrition by group. Account for repeated observations per learner and per item. Report French and Spanish separately. Treat subgroup findings as exploratory unless the study was designed for them. A small pilot may support a usability change while leaving learning effects uncertain.

For narrative, compare a coherent sequence with the same vocabulary and production tasks presented in independent situations. For listening, compare matched practice with one or two speakers and test different words with unfamiliar speakers. Run one comparison at a time. Avoid changing story, exposure and feedback in a single contrast.

Before work with people, agree on consent, access, compensation where applicable, what will be kept, deletion dates and withdrawal. Use the appropriate ethics review for the setting. Do not collect names, raw drafts, voice recordings or details of minors through the game for this procedure. Keep any research data outside this repository. Publish aggregate findings, including inconclusive or null results, only with permission.

## Predict the next word

Give a proficient Spanish speaker the audio without the text, first at a normal rate. Try *pingüino*, *cinco*, *noche*, *enviar*, *confirmar*, *algo*, *conclusión* and *dado* in a different order each time. Ask what they heard before showing the transcript. Collect reports of clipped speech, background noise or an unexpected sound separately. A word can be intelligible even when the speaker uses a different degree of closure. Avoid giving a score for an allophone.

Then try the [two positions](SPEECH.md#two-positions-in-the-same-word) with a learner. Let them compare the two **n** letters in *pingüino*. Close the word. Show *nunca*. Ask which **n** will feel more like the end of English *sing*. For a learner who does not use English, ask where the back of their tongue will rise. Record the prediction before a hint or replay. **Which n in nunca?** under the *pingüino* guide makes this easy to rehearse. Keep a choice with the two positions marked separate from a spoken prediction with no markings. A learner can also open the comparison without choosing. If they used the guide, count this as practice and try a different word later. Ask them to tell a friend something they never do in a complete message. What did the friend understand?

After a gap, use *banco* and *mano* in new situations. Can a partner identify where the learner needs to go or which body part hurts? Record whether they heard the noun on the first try and whether a clarification helped. Keep the sound prediction, what the partner understood and a listener’s comment on pronunciation separate. These are proposed checks without participant results.
