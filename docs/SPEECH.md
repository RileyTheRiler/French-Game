# LingoLift speech

In [Lantern Night](https://french-game-beryl.vercel.app/lantern-night), finish delivery B in French. Choose **Show a model** and compare *six heures* with the final *six* in the other order. Tap **six** in each line. Hear /siz/ before the vowel of *heures* and /sis/ at the end. In Spanish compare *a las seis* and *a las siete*. They both refer to a clock time. The partners supply the meaning of “this evening” from the conversation.

## What runs in the browser

The offline app includes the eight first-word prompts, 24 listening passages and 48 short speaking models per language. The two sets of core packs total 2,655,593 bytes. Including the extra clips, the twelve comparison packs and their index, the offline app installs 9,332,758 bytes of speech data before compression. The sticker book and **Try a phrase** include their lines, individual words and linked examples. [The build](../scripts/starter-speech.mjs) extracts the MP3s for those lines into the same paths used by topic downloads. These activities share clips. The 158 additional files total 673,156 bytes. The newest is a 2,873-byte copy of *nunca* from the complete Spanish catalog. An earlier install could show its letter guide without having the spoken example. Each language gained ten more starter files for [requests in the journal](GROWTH.md#which-words-appear-on-the-same-checklist). Seven are new recordings and three reuse recordings already in the complete catalog. The picture examples and isolated nouns added 54 files and 208,189 bytes. A tap on *eau* in the journal plays the noun alone. The playroom’s original *l’eau* still includes the article.

The starter download also includes [Our picture book](GROWTH.md#our-picture-book), [Travel desk](TRAVEL.md), [Backstage passes](NARRATIVE.md#backstage-passes), [Lina’s order](NARRATIVE.md#one-change-at-the-market), [the four sound walks](SOUND_WALKS.md) and 278 comparison entries from [the example lists](../src/learning/data/patterns.js), counting each language separately. Nineteen examples share an existing slice, including *quiero* in a request. The first three files hold 528 primary and 24 alternate recordings. These include the other 259 examples, the walk, market, travel and rehearsal dialogue, individual words, linked readings and the 13 tricky French spellings. The Spanish question about the next train already belongs to the first listening pack. The first file holds 458 clips in 1,744,924 bytes. We replaced the isolated Spanish *giro* to make the initial /x/ easier to hear. The whole question *¿Dónde giro?* keeps its original recording. The second adds 44 clips in 270,231 bytes. The third adds 50 clips in 239,407 bytes for the picture book. Eleven of these clips already existed elsewhere in the full course. The fourth adds 14 clips in 82,937 bytes, including the first [bakery readings](READER.md). The fifth adds 61 clips in 307,973 bytes for [Hide and seek](GARDEN.md). The sixth adds 135 clips in 841,916 bytes for [The missing kite](KITE.md). The seventh adds 134 clips in 675,380 bytes for [the story preview](GROWTH.md#why-this-age). It uses the existing recordings for complete lines, words, links and contrasts. The eighth adds 27 clips in 225,303 bytes for [the book exchange](EXCHANGE.md). Of these, 20 are new recordings. The other seven already had recordings in the larger catalog. The ninth adds 11 clips in 41,403 bytes for [spelling predictions](#predict-a-sound). The remaining 65 practice words already had starter audio. The tenth adds six full sentences and nine other clips in 73,270 bytes for [Sentence Architects](https://french-game-beryl.vercel.app/lab/sentence-blueprint). The eleventh adds 79 clips in 1,008,446 bytes for [Say what changed](EXCHANGE.md#say-what-changed). The twelfth adds 37 clips in 429,578 bytes for [Lantern Night](EXCHANGE.md#lantern-night). It includes 32 new models and five existing French recordings, *cinéma*, *six heures*, *six pommes*, *dix heures* and *dix minutes*. The sixth file was rebuilt for the corrected isolated reading of *plus*. The other eleven comparison packs are unchanged. A new install uses all twelve plus the 63,241-byte index. Keys include the original pack digest and clip boundaries. The [checks](../src/learning/comparisonAudio.test.js) compare each recording to the source files and exercise fallback to an existing language download. Other clips are cached when played.

Try *Regarde* in the playroom’s teddy bear example. Choose the first **R** for *bonjour*, then the final **e** for the silent ending of *chaise*. In Spanish, choose **M** in *Mira* to hear the same sound inside *llamar*. The comparison buttons play a word. The symbols above them show the individual sounds. Some words have **Second voice**. The French *ton* example plays alone. The Spanish *una* example has a lead-in, *La palabra es una.* These are model readings, and another speaker may sound different.

On Sounds, Save audio keeps the selected language’s complete collection in browser storage. A successful full download retires outdated audio files for that language. An interrupted download can resume. Clearing site data or storage eviction can remove these downloads.

The French collection also offers per-topic downloads. In [Study](https://french-game-beryl.vercel.app/study-session), select a specific topic and choose **Download for offline use**. Each of the 14 topics includes headwords, example sentences, words in the inspector and linked pronunciations where applicable. A topic download extracts only those clips from the source packs. Removing it leaves progress, starter packs, other topics and any separately cached full audio intact. Replacement clips must all arrive before an older topic is retired.

The catalog includes 8,793 French and 5,062 Spanish clips. Of these, 74 French and 49 Spanish clips use a second voice. The 212 files total 95,384,836 bytes before caching.

La Librairie and the bakery counter add 826 French clips in 19 on-demand packs, including chapter paragraphs, individual words, review expressions, recaps and two discussion turns per chapter. Of the original 7,893 main-voice clips, 7,891 are byte-identical. Two on-demand packs changed to correct the isolated recordings of *plu* and *plus* to /ply/. The comparison *en plus* keeps its /s/ and *plus utile* keeps its /z/. The core language packs are unchanged. The comparison download for *The missing kite* now includes the corrected *plus*. Some words have different isolated and connected forms, such as *tous* and *tous les*. The SIWIS voice needs a short /y/ input before a vowel to realise the /ɥ/ glide clearly. The displayed IPA follows the word, independent of the model’s input alphabet.

Earlier releases are described below.

 The [kite listening forms](KITE.md#can-people-hear-the-change) include all 56 new clips. We revised the French model to remove an extra /z/ in *Tu passes où ?* and *Je vais où ?* and checked the two readings of *rendez-vous* before a vowel. The 38 garden clips include the two calls to Mum, a contrast between being on and under a bench and the French fragment *l’ai*. The [garden listening forms](GARDEN.md#is-the-audio-understandable) include all 38 along with existing words and sentences used in the game. The picture book adds 19 French lines and 19 Spanish lines, plus the Spanish word *ti* in isolation. In *para mí* the pronoun has an accent. In *para ti* it has none. The [French collection](FRENCH_STORIES.md) adds 37 clips for the six stories, 39 for the album and 49 for the conversations. The last group includes all 18 of Pierre’s models in voice B. They can also be heard in the course voice. These voices are synthetic. Independent listeners have yet to check them.

The travel update added 15 French and nine Spanish clips. We listened to all 24 and repeated the recordings for five French initialisms after spacing the letter names. These synthetic voices need an independent listening check. The rehearsal and spelling guide added 30 French and 17 Spanish recordings. We replaced two French takes, *attendent* and *dehors*, after checking their onset and vowels. The [listener check](BACKSTAGE.md) includes both in words and phrases. The market added 15 French and 16 Spanish recordings. The growth journal added *vouloir* and *querer* plus six new requests for each language. Sound walks added 19 French and 16 Spanish clips. The kite story adds 577 new clips across its 36 language-specific scenes, including short replies, adult expansions and individual words. The park adds 68 clips for 21 moves in each language, including individual words and linked forms. Lina’s picnic adds 59 more clips. The sticker book adds 24 French and 16 Spanish clips. Short answers and questions have separate takes. Compare *Sur le banc.* with *Sous le banc.* and *¿Encima de la banca?* with *¿Debajo de la banca?* [Comparing story replies](GROWTH.md#two-ways-to-ask-for-the-same-thing) adds 51 clips covering 42 complete alternatives and nine individual words. The game plays the authored wording it understood, with no learner drafts in the recording catalogue. The same adult voice models each part. A story age does not change the voice or grade the player’s speech. Both languages have audio for the workplace terms, email phrases and meeting turns. These include the residents’ festival invitations, sample replies, accepted alternatives and follow-ups, plus complete grammar examples, corrections and reply models. In the French subjunctive lesson, compare *qu’ils parlent* and *qu’ils aient*. The second phrase has a /z/ at the word boundary. A learner’s draft is never synthesized for these packs. On [Sounds](https://french-game-beryl.vercel.app/sounds), open French and compare the last consonant of *dix* alone, before a consonant in *dix minutes* and before a vowel in *dix heures*. The letter stays the same while the realization changes from /s/ to silence to /z/. Compare *plus tôt* (silent), *À plus !* (/s/) and *plus utile* (/z/ here). The course marks a specific reading in these phrases. Meaning, register and the following word matter, so the app does not reduce every use of *plus* to a rule about the next letter. **Word alone** plays the dictionary form when the passage uses a linked or contextual pronunciation.

Festival relay includes recordings for both languages at each stop. The French examples connect *grand écran* with /t/ and *bien accordé* with /n/. Compare *six places* with the end of *une table pour six*. In *prêts à*, the chosen speaker makes an optional link. Different speakers or registers may omit it.

In the French writing room, question prompts, example replies, suggested forms and scripted partners have recordings. Whole drafts with deliberate mistakes are left unvoiced. Learner text is never sent for speech generation. The optional microphone control plays a local recording and clears it on leaving the task. Listen for connections in *je suis allé* and *c’était agréable*.

In the [regional and informal French activities](FRENCH_USAGE.md), chat codes are printed as written. Expand one to hear a possible spoken version. Listen to *quatre-vingt-dix ans* and *quatre-vingt-dix personnes* for the change at the end of the number. We reviewed the pronunciation inputs used by the renderer. The same voice is used for all of the stories. It does not imitate local accents.

When a hint or explanation mixes languages, authors mark complete French or Spanish examples with ‹…›. Only those words and the links within an example are indexed for speech. For example, the French pronoun *on* and the English preposition *on* can occur in the same explanation. Both still read as plain text in the transcript. The French word opens its spelling and sound breakdown. A fragment such as a verb ending has no invented standalone pronunciation.

The app chooses the clip by language and normalised text. The packs are concatenated complete MP3 files. Each index entry holds a pack number, starting byte and length. The browser slices a single MP3 into a temporary object URL, preserving pitch for the slower speed. Unlisted words and uncached material can fall back to browser speech synthesis. Browser speech services depend on the system, accent, and voice settings, and some may require a connection.

The [extra French dictionary](FRENCH_SOUNDS.md#looking-up-another-word) supplies transcriptions. It downloads as one static file without a search term. The browser caches it with the installed app. A new spelling can have a transcription even if a model recording is unavailable. A browser voice may read the spelling differently, particularly when a noun and verb share the same spelling.

## Listening for the correction

[Say what changed](EXCHANGE.md#say-what-changed) uses 18 pairs of messages per language. Both word orders include the place and time. Move to *pas* or *mais* in French. The final **s** supplies /z/ in the recorded pairs *pas à*, *pas au*, *mais à* and *mais au*. Choose **Word alone** to compare the ending without the link. These links vary by speaker and context. The guide applies the rule only to those four pairs with no intervening punctuation. In Spanish, compare *no* with *sino* before the replacement. The comma marks the contrast.

The update adds 72 complete messages and four French pairs. Three individual words already in the full catalog also enter the starter download. During audio review we regenerated the French models to make the linking consonant clearer, putting /z/ at the start of the next spoken syllable. The highlighted letter stays with its written word. Existing recordings keep their exact bytes. Use the [separate first-hearing check](MEETING_REVIEW.md) before showing a listener the script. A build check for a matching file cannot tell us how people hear it.

Tap *bibliothèque* or *boulangerie* for [two vowel choices](FRENCH_SOUNDS.md#two-places-in-a-change-of-plan) in the recordings. We checked *sino* as a conjunction after a negative in the [Spanish reference material](VOCABULARY.md#source-trail-and-limits). Try *no a las dos, sino a las tres*. The first time is ruled out and the second is the one to keep.

## Compare one spelling across words

Open [Letters & sounds](https://french-game-beryl.vercel.app/sounds). Select *taxi* in French or *México* in Spanish. Choose **x**, then **Compare x across words**. In the [sound walks](https://french-game-beryl.vercel.app/sounds/walk), **Sound key** includes all 13 sets. Cover the readings to try a prediction first. The recordings play whole words. The highlighted letters point to the sounds being compared. They do not indicate the precise start or end of an audio segment.

| Spelling | Compare | Listen for |
| --- | --- | --- |
| French **x** | *taxi*, *exemple*, *dix*, *deux* | /k/ followed by /s/, /g/ followed by /z/, /s/, then a silent ending when spoken alone |
| French **ll** | *ville*, *fille* | /l/ and /j/ even after the same vowel letter |
| French **ou** | *rouge*, *oui* | a vowel and a glide |
| Spanish **x** | *México*, *conexión* | /x/ and /k/ followed by /s/ in these examples |
| Spanish **r** | *rosa*, *pero* | an initial trill and a single tap between vowels |

[Spelling sets](../src/pronunciation/spellingPatterns.js) use the word inspector’s own grouping for every example. A linked French consonant can depend on the next word, so a liaison tile skips the comparison across isolated words. In *six heures*, the linked **x** can still open [a comparison of whole phrases](FRENCH_SOUNDS.md#one-ending-in-three-settings). The separate **Same sound** buttons search for the full sound sequence, including groups such as **oin** in *point*. They can also show another spelling. Silent groups need the same letters. The [coverage check](../src/pronunciation/comparison-coverage.test.js) checks where each highlight falls and whether its sound matches. It cannot validate the recording or decide which pronunciation a listener will prefer.

### Predict a sound

1. Look up *ville*. Choose **ll** and **Compare ll across words**. Listen to *ville* and *fille*. Say both. Do your tongue and lips move in the same way?
2. Select **Predict a sound**. Read the new word and its meaning. Say it before choosing an example. In *vanille* the marked letters sound like those in *fille*. In *ballon* they match *ville*. You might get different words.
3. After a choice, listen to the new word and the matching model. If you chose a different example you can listen to that too. The map initially shows every letter and sound in the new word. Hover over a speaker or move keyboard focus to it to see that example without playing it. Select it to hear the word. The marked group has a gold background. A crossed-out letter is silent. In Spanish the underlined vowel carries stress. Say the word again. Choose **Another word**, or close the exercise to return to the text.
4. In Spanish try *gato*. Its **g** differs from the one in *gente*. In *giro*, **g** before **i** also has the sound of Spanish **j**. Compare that with *grande*. Then try [using directions in a story](https://french-game-beryl.vercel.app/sounds/walk).

The [set of 76 words](../src/learning/data/trySounds.js) covers the eight French and five Spanish spellings in the inspector. The first 26 come from the sound walks. Each round leaves out the source, models and visible examples. Another word can have a different reading, especially in a phrase or another accent. The models are isolated words. A familiar example might come up in another round.

Matching an example is a guided choice. You can get one right by guessing. The game does not listen to you, diagnose an accent or change progress from this result. For a separate check, try a different word later without the models. Say it in a short message to someone who cannot see it. Ask what they understood before you show them the spelling.

To check these recordings without the text, create [private listening forms](SOUND_REVIEW.md) with `node scripts/sound-review.mjs /tmp`. Choose a different output folder if you prefer. The command prints the new folder path. It writes 15 independent sets for a listener and a separate key. No service is involved.

#### Checking the words on the prediction cards

We checked the 105 distinct words on 29 December 2026. The [listener key](SOUND_REVIEW.md) records the reading of each highlighted group in isolation. The post-answer map shows every group in the selected word. Only the marker from the current spelling is highlighted.

| Comparison | Finding | Editorial decision |
| --- | --- | --- |
| [Lexique 3.83](FRENCH_SOUNDS.md) | 67 of 70 whole-word IPA strings matched exactly. For *dehors* Lexique gives /døɔʁ/ and the app gives /dəɔʁ/. | Keep /ə/ as the model here. [Verbarium](FRENCH_SOUNDS.md) gives /də.ɔʁ/ for the adverb and the recording has the light first vowel. Accept other clear realisations. |
| Two further French vowels | Lexique has /ɛksploʁe/ and /swɛte/. The app uses /ɛksplɔʁe/ and /swete/. | The marked **x** in *explorer* and **ou** in *souhaitez* agree. We heard both recordings. Verbarium lists /swe.te/ for the infinitive *souhaiter*. We leave the unmarked vowels open for speaker review. |
| [Mexican Spanish reference](#checking-spanish-word-stress) | 32 of 35 words were present. Four differed after broad normalisation. *Hay*, *hoy*, *soy* and *voy* end in /j/ in this source and /i/ in our analysis. | Hear the end as a short glide in the same syllable. The map explains it next to **y**. The notation does not ask for two syllables. |
| Stress and coverage | Five forms had an explicit, directly comparable stress marker in both analyses. All five agreed. *Mexicana*, *México* and *Oaxaca* had no matching entry. | Avoid extending this count to the other words. Keep **x** as /x/ in these three examples. Verify the sounds and the stress with speakers. |

For a repeat check, take `soundForms(lang)` from [the review generator](../scripts/sound-review.mjs). Flatten the rows and take `row.word` where `row.role !== 'line'`. Pass the resulting list to `compareFrench` or `compareSpanish` with the pinned reference described in the linked notes. The two checks compare notation. Neither measures intelligibility.

### Can I hear it in another word?

Try **ch** in French *sandwich*. Play *match* to hear the same sequence in **tch**. Each group shows both /t/ and /ʃ/. In a three-letter name like *TGV*, a single letter can also stand for multiple sounds. Tap **V** for /v/ followed by /e/. The other examples include *VTT*, a mountain bike. For *SVP* we spell the message aloud. Use *s’il vous plaît* to make a polite request.

In Spanish, try **ng** in *camping* and *marketing*. In these two loanwords the model stresses the first syllable and uses a final /ŋ/. Other speakers may use /n/. This reading applies to the two spellings in the game. The two words are absent from the Mexican reference used below. In *pingüino* the spelling **n** represents /n/ and this position can sound like [ŋ]. The game keeps the two explanations distinct.

The current catalog has 3,306 French and 2,796 Spanish recorded forms made up of letters alone. In isolation all 35,673 pronounced groups have at least one other recorded example in the same language. The additional 2,308 silent groups only get a comparison where another word shares the same silent spelling. With capitalised examples checked separately the test examines 112,913 suggestions. The checks compare the positions, sounds and recordings selected by the app. A person still needs to judge the speech. Compound forms, phrase boundaries, arbitrary search terms and the extended dictionary are outside this count.

## Captioned listening

Each language has nine scenes with 79 spoken turns. They reuse the course recordings. Opening a scene loads the packs containing its lines. The player joins the complete takes into one temporary audio file so a phone user can play the whole dialogue with a single gesture. No speech engine, external video or music service is required. Each scene uses the course voice for all speakers. Speaker names, illustrations and the active speaker indicator distinguish the parts.

The files are tagless 40 kb/s MP3s. Each 5,000 bytes corresponds to a second. Tests walk the MP3 frames for all 158 turns to check that cue boundaries stay within 12 ms of the encoded positions. Captions follow the player clock at every speed. Play one line from the transcript to stop at the end of that turn. Choosing a word pauses the scene. Arrows and the transcript still work when the audio cannot load. Use **Save audio** on Sounds for the complete offline course.

## Recording

Local recording uses a short in-memory MediaRecorder stream. Stopping, cancelling, changing activities and leaving a recording exercise close the track. The app never sends these recordings to a server and never grades the learner by matching a waveform. Microphone access is optional. Recordings and learner-written answers are excluded from the generation catalog.

Optional browser dictation is a separate action. If available, the browser may use a remote speech service when the learner explicitly requests transcription. The result is displayed for comparison and is never treated as a precise assessment of individual sounds or spoken proficiency.

## Sources

[Speech credits](../public/speech-credits.txt) are shipped with the app. The SIWIS French dataset is credited under CC BY 4.0 and the davefx Spanish dataset is listed under CC0 in the supplied model cards. These clips are generated from original lessons. The model archives and tools are build aids and are not part of the deployed app.

Use the [sherpa-onnx speech model release](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models). SHA-256 values identify the archives used for this edition.

| Archive | SHA-256 |
| --- | --- |
| `vits-piper-fr_FR-siwis-medium.tar.bz2` | `375909aa30842b3a4efa10b1beb1d761af792960ae6873b4d53889f96c66195b` |
| `vits-piper-es_ES-davefx-medium.tar.bz2` | `a3f6beb54a9cb893279f72978a22f807a4d9fc9c7848157b524d5cc7b7f58b22` |
| `vits-piper-fr_FR-upmc-medium.tar.bz2` | `e9830a331a16f6cc5ef3116a287065e015d3495c3f56b974889a266da7f89a7f` |
| `vits-piper-es_ES-sharvard-medium.tar.bz2` | `b30a7a83df0518f0ee1c7039506648cade99f1f9b498fc49ed2ced2e2536bb5a` |

## Spelling scenes

The nine Festival notes scenes include 36 full messages, comparison words and spoken examples. The inspector connects the last t in *est* in 32 additional word pairs where the course voice makes the link, such as *est à*, *est ouvert* and *est au-dessus*. It keeps the s silent. Some speakers omit optional links. *Est huit* and *est onze* have no linking consonant.

During listening checks, a short phrase could lose a final consonant or gain a hiss. Four clips use a sentence ending and a longer lead-in. We also compared versions of the French *ui* in *fuite*, *traduit*, *je suis* and *s’épuise*. The SIWIS voice produced a clearer glide with its usual phonemizer input than with an explicit IPA glide. The teaching transcription retains /ɥ/. These were editorial comparisons, without an independent rating panel.

## Two voices for sound contrasts

[Mix voices](https://french-game-beryl.vercel.app/sounds/practice?voices=mixed) adds a second synthetic speaker to the sound exercise. In [A day with Pierre](FRENCH_STORIES.md), Pierre has his own voice and Lina and the server use the original French course voice. The same two speakers cover his 15 lines and three follow-up examples. The two French files and one Spanish file are cached on first use and included in a complete language download. Startup works without them. In the word inspector, **Second voice** is available for those forms in isolation. Linked words keep their contextual reading.

| Independent pack | Prompts | Speaker setting | Attribution and license for these recordings |
| --- | ---: | --- | --- |
| `fr-a3a22e7438f5.bin` | 56 | UPMC, pierre | [UPMC Pierre](https://github.com/marytts/upmc-pierre-data), [UPMC Jessica](https://github.com/marytts/upmc-jessica-data), ISIR, UPMC, 2013, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `fr-6cca3e2b1364.bin` | 18 | UPMC, pierre | [UPMC Pierre](https://github.com/marytts/upmc-pierre-data), [UPMC Jessica](https://github.com/marytts/upmc-jessica-data), ISIR, UPMC, 2013, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `es-fef5fc56e645.bin` | 49 | Sharvard, F | [Sharvard](https://datashare.ed.ac.uk/handle/10283/574), Aubanel, García Lecumberri and Cooke, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

Both voices use the same target words within a language. For short French words we rendered a lead-in, then cut at the model boundary to reduce clipping. Spanish keeps “La palabra es…” in both contrast recordings. We changed timing, phonetic input and encoding. See the [complete credits](../public/speech-credits.txt).

The French B vowels in *pré / prêt*, *nez / naît* and *blanc / blond* sounded close during editorial listening. All pairs in the é / è group and the white / blond pair keep A for the question. B remains available for ungraded comparison after the turn. This listening check cannot establish intelligibility for learners or a particular dialect. A speaker switch varies the examples without certifying that any sound can now be distinguished with a new human speaker.

## Pronunciation decisions

The Spanish lessons use Mexican locations and prices. Both speakers were trained in Spain. The renderer supplies Latin American Spanish phonemes with seseo and yeísmo via `es-419`. The resulting voice can still sound different from a speaker in Mexico. The Spanish listening pairs have the same short introduction, “La palabra es…”, to make the first sound of each target easier to hear. The regular Listen control in the sound panel plays that word on its own.

In the primary Spanish voice, eSpeak’s extra marker after a final *i* can sound like an inserted consonant before the next vowel. Compare *¡Mi osito!* in the park with *¡Aquí está!* by the bakery. The renderer removes that marker, retains the word boundary and keeps the stress marks. The second model uses its own settings. The test file `scripts/test_spanish_reading.py` checks the synthesis input without a speech model.

The French renderer supplies `fr` phonemes. Curated corrections cover loanwords and readings that otherwise switch to English. The course displays broad teaching IPA. An isolated word, its sound in connected speech and its regional variants can differ.

For both voices the renderer adds a short spoken lead-in to reduce clipped initial consonants. It reads the model’s predicted phoneme durations to remove that lead-in, leaves a small margin, and applies a short fade at the cut. The in-memory graph exposes the durations for these two models. Model weights and files stay unchanged.

## Checking French word forms

The [French reference comparison](FRENCH_SOUNDS.md) includes the data source, reproducible diagnostic and decisions on loanwords, names, verb forms and clothing sizes. To hear the effect of one correction, listen for /k/ in *convaincre* on [Letters & sounds](https://french-game-beryl.vercel.app/sounds). The isolated form and the story recording now keep the consonant. The c at the end of *convainc* is silent.

## Two ways to say the same thing

Only an authored alternative can appear as **Your wording**. The model comes from the same table as the permitted response. For example, the Spanish speaker recorded *Yo quiero agua.* and *Quiero agua.* separately. The game compares the words after normalising case, punctuation, spacing and apostrophes. No typed text goes into the audio files. The extra examples are part of the full language download.

While listening to the comparisons we heard a /t/ in *pont et*. A French speaker normally says /pɔ̃ e/ there. We corrected the two sets of directions in the game and used an unlinked reading of *resterons à*. The spelling guide groups **on** and marks the **t** in *pont* as silent. In Spanish, listen for a tap in *coro* and a trill in *corro*. We lengthened the trill in the primary voice model input, including *Corro porque llueve.* A longer lead-in for isolated *gira* makes the /x/ clearer. Timing cues are specific to this voice. They do not change the phonemes taught to the learner.

## Checking Spanish word stress

Open [Weekend plans](https://french-game-beryl.vercel.app/meet/making_plans) in Spanish and ask about a plan. Select *pícnic* in the suggestion. The first i is stressed, as in the [festival order](https://french-game-beryl.vercel.app/messages/bakery). Both i's sound like /i/, so checking vowel quality alone would miss a stress error. The old unaccented reply still advances the scene. The two accepted spellings for [the new neighbour](https://french-game-beryl.vercel.app/messages/meet), *Álex* and *Alex*, now point to one performance of the character's name. Other people can pronounce their names differently.

For an editorial comparison with [IPA Dict](https://github.com/open-dict-data/ipa-dict), use the [npm distribution](https://www.npmjs.com/package/ipa-dict/v/1.0.3) of the Mexican Spanish list. The checker reads six JSON blocks in the original file and verifies its SHA-256 digest before parsing. It never imports the downloaded JavaScript. No package install, reference files or changes to local learner data are needed in the app.

```sh
reference=$(mktemp -d)
npm pack ipa-dict@1.0.3 --ignore-scripts --pack-destination "$reference"
tar -xzf "$reference/ipa-dict-1.0.3.tgz" -C "$reference" package/lib/es_MX.js
npm run check:spanish -- "$reference/package/lib/es_MX.js" --details
```

The check uses words in the course speech catalog. It flags missing entries separately and compares broad transcriptions after simplifying some phonetic variants. A second check compares which vowel is stressed when both sources explicitly mark one primary stress and have the same vowel sequence. It cannot infer an unmarked stress, evaluate speech in context or tell which variety sounds more natural.

For example, *invitar* can have an m-like nasal before the sound written v. The panel groups this as the phoneme /n/. An s can sound voiced in *desde*. The inspector also shows two stresses in *prácticamente* where this list marks one. Inspect variants and listen to the actual model before making a change. The [listening protocol](VALIDATION.md) covers separate checks by proficient listeners.

## Two positions in the same word

Select Spanish in [Letters & sounds](https://french-game-beryl.vercel.app/sounds). On *pingüino*, choose **Show the first n**. Say *cinco*, then *pingüino*. Feel the back of your tongue rise before the following consonant. Choose **Show the second n**. Try *noche* and *pingüino* again. This time the front of your tongue can touch the ridge behind your teeth. Under the *pingüino* guide, open **Which n in nunca?** Try saying *nunca* (never) before inspecting it.

In *pingüino*, the **first n** comes before /g/. In *nunca*, the **second n** comes before /k/. In both positions, the back of the tongue can rise early. Try *cinco* for comparison. The other **n** in each word starts a syllable before a vowel, as at the start of *noche*. Use the speaker to play each word or the underlined text to inspect the spelling. Try both **n** letters in *nunca* with the inspector.

A first installation includes all four words. The game plays model words without measuring the learner’s speech. **Compare without choosing** opens the same examples. Closing the activity clears the choice.

The two **n** letters both represent /n/. Slashes mark a phoneme. Brackets show one possible way to make it in this position. The model works within a single word said after a pause. Surrounding words, speaking rate and accent can change the result. A final **d** can become especially weak or disappear. Listen to the whole word in a sentence too.

| Where to look | One possible sound | Try it |
| --- | --- | --- |
| **n** before /k/, /g/ or /x/ | [ŋ] | *cinco*, *tengo*, *naranja* |
| **n** before /b/, /p/ or /m/ | [m] | *enviar* has /b/ written with **v** |
| **n** before /f/ | [ɱ] | *confirmar*, *confianza* |
| **n** before /t/ or /d/ | [n̪] | *antes*, *tienda* |
| /b/, /d/ or /g/ after a vowel | [β], [ð] or [ɣ] | *bebé*, *dado*, *agua* |

The letters **b** and **v** can both represent /b/. The second consonant in *beber* and *vivir* can have a less complete lip closure than the first. The guide also allows a more open production of /b d g/ after other sounds except nasals. It keeps the stop for /d/ after /l/ as in *caldo*. We use the conventional short transcription [β ð ɣ] for a range of constrictions. A learner can say these sounds without producing strong friction.

See Joseph V. Casillas’s [nasal place table](https://github.com/jvcasillas/fonetica_fi_f2015/blob/3e56b7825df9d5d3c27a1aea883a03a039b5b88f/slides/11_nasales_laterales/index.Rmd#L281-L290) and [stop and open variants](https://github.com/jvcasillas/fonetica_fi_f2015/blob/3e56b7825df9d5d3c27a1aea883a03a039b5b88f/slides/09_obstruyentes_sonoras/index.Rmd#L388-L396) from the 2015 Instituto Franklin phonetics course. Compare the [Fonemas implementation](https://github.com/fsanzl/fonemas/blob/dfc86b2904dff2e8ccf64e6e8d231d66ceeb8f6b/fonemas/fonemas.py#L246-L262), which also treats the **n** before /m/ as labial. For a listening and transfer check, see [predict the next word](VALIDATION.md#predict-the-next-word).

Run `npm run check:positions -- "$reference/package/lib/es_MX.js" --details` after the [dictionary setup](#checking-spanish-word-stress). The comparison aligns the full segment sequence before comparing a specific position. It skips phrases. A matching phone elsewhere in the word cannot stand in for this one.

| Comparison with the pinned Mexican Spanish list | Positions |
| --- | ---: |
| Same transcription at this position | 1,021 |
| Plain n in the reference where we suggest dental contact | 376 |
| Other transcription | 43 |
| Word could not be aligned | 5 |
| No dictionary entry | 43 |
| **Total** | **1,488** |

These tips occur in 1,210 of the 2,788 single words in the Spanish speech catalog. The comparison button appears on 151 words with two occurrences of a letter for the same phoneme and two different tips. Every tile can still be selected separately.

Of the 43 different transcriptions, 24 use [m] before /f/, eleven retain [g] after /l/ and eight use [n] before /kl/ or /kɾ/. The narrower nasal description distinguishes using the lower lip and top teeth before /f/ from closing both lips before /b/. We retain the context cues as possibilities. The counts compare two written analyses. They provide no evidence about what a speaker actually produced, how a learner sounds or which cue will help them.

## Hear the difference in Lina’s order

Pick **Start order** on [Letters & sounds](https://french-game-beryl.vercel.app/sounds). Try to say *bilingüe* after comparing *pingüino* and *guitarra*. In Spanish **güi** and **güe** the **ü** represents a glide /w/. In **gui** and **gue** the **u** is silent. A French [tréma in these words](FRENCH_SOUNDS.md#two-vowels-in-the-market) does a different job.

The Mexican Spanish list distributed in IPA Dict 1.0.3 has /piŋgwino/, /gitara/ and /biliŋgwe/. The spelling guide marks stress and uses /n/ for the nasal that can sound like [ŋ] before /g/. The first synthetic reading of *bilingüe* gave the last written **ü** a stressed vowel. We changed the synthesis cue so the stress falls on the second **i** and the glide leads into **e**. Listen to the resulting clip independently before judging how easy it is to follow.

There are 2,705 entries for the current 2,788 Spanish recordings of single words. The dictionary comparison flags 92 differences in sound, one difference in the 424 comparable stress positions and 83 words with no entry. These are leads for a review. They cannot count pronunciation mistakes or establish what a listener understood.

## Spanish vowels on a day trip

Select Spanish on [Letters & sounds](https://french-game-beryl.vercel.app/sounds). In **A day by the river**, hear each word alone, then listen for a track number, a direction and a time. Tap a word or its syllables to match the letters to sounds. The dots show how to divide these six words in the model reading. A glide can occur inside a two-syllable word such as *viaje*. Counting the syllables in the whole word would miss the distinction.

| Stop | Stressed vowel followed by a separate vowel | Glide into the next vowel | Corresponding entries in the Mexican list |
| --- | --- | --- | --- |
| Station | *ví·a* /ˈbia/ | *via·je* /ˈbjaxe/ | /ˈbia/ and /bjaxe/ |
| Town | *rí·o* /ˈrio/ | *ba·rrio* /ˈbarjo/ | /ˈrio/ and /barjo/ |
| River | *dí·a* /ˈdia/ | *diez* /djes/ | /ˈdia/ and /djes/ |

All six entries were checked with the pinned file above. The source leaves the regular stress of *viaje* and *barrio* unmarked. The app marks it explicitly. Here /j/ is the glide in English *yes*, independent of the Spanish spelling **j** in *viaje*, which represents /x/ in this reading. These examples illustrate a pattern. Rate, speaker and word can affect the realisation of other vowel sequences.

The first Spanish voice sometimes inserted a d-like sound between vowels in *desafío* and *boletería*, even though both the inspector and the dictionary showed two vowels. The same voice blurred the glide after some consonants in *barrio* and *abrieron*. [The synthesis adjustment](../scripts/spanish_reading.py) removes an extra marker in the affected stressed sequences, keeps the glide in others and changes a few isolated takes. Repeated input symbols can adjust timing in this specific model. They never enter the learner’s transcription. Run `python3 -m unittest scripts.test_spanish_reading` without voice dependencies to check these input changes.

The [practice data](../src/learning/data/spanishVowels.js) and [listening review](VALIDATION.md) share the exact six recordings in context. The dialogue includes written support and optional English. Understanding it could depend on reading. Use separate listeners and fresh speech to investigate intelligibility and transfer.

## Adjacent vowels beyond the river trip

In Spanish, look up *mediodía*. The spelling line **me·dio·dí·a** uses dots between syllables. Select the first i to see which o shares its syllable. Select í to see the separate a. An underline still marks the stressed vowel. Final y in *hoy* contributes an i-like sound in the same syllable. The y that starts *yo* has a different role.

The [Spanish spelling model](../src/pronunciation/spanish.js) uses the same vowel groups for stress and the hint. The written break in *es·ce·na·rio* crosses the tile that represents a single /s/ in the selected accent. The guide avoids sequences of three adjacent vowels, intervening silent h, repeated vowels and particular variable words. It distinguishes a silent u in *queso* from ü in *pingüino*. The model can make mistakes on names, loanwords, compounds, and words a learner types outside the bank.

The following optional check uses [Silabeador 1.2.4.post1](https://pypi.org/project/silabeador/1.2.4.post1/) and its [published method](https://doi.org/10.5944/rhd.vol.8.2023.37830). It runs only during editorial review. In a separate Python environment with Node 20.20 or newer available, run these commands from the repository root.

```sh
python -m pip install --no-deps silabeador==1.2.4.post1
python scripts/check-syllables.py
```

For 2,788 single-word recordings, two settings of this tool differed on 28 words. We withheld the hint for these cases, including *cliente*, *enviar* and *construir*. Both settings agreed with all 713 displayed splits after the four corrections involving sc and xc. The comparison helped choose the examples and correct the rules. It is a regression check on the same material. It cannot establish which divisions listeners hear, the quality of an accent or an effect on learning.

For *hoy*, *voy*, *soy*, *doy*, *estoy*, *muy* and *El tiempo de hoy*, the primary voice could introduce a consonant near the end of a short clip. A longer lead-in and a small pitch rise made the end clearer during listening. We used a more distinct final vowel in *ley* and *la ley*. Longer examples such as *Voy al parque* kept the original phrasing. [Review the short and long clips separately](VALIDATION.md).

## Refreshing audio after course edits

Routine builds use the checked-in audio. To update the catalog, set `VOICES` to a directory outside the repository holding the extracted model folders, each with its matching `.onnx` and `.onnx.json` files. Use a separate Python 3.12 environment with piper-tts 1.3.0, onnx 1.19.1, onnxruntime 1.32.0, NumPy 2.5.5, ml_dtypes 0.5.4, lameenc 1.9.0 and miniaudio 1.61. From the repository root, run the following.

```sh
node scripts/speech-catalog.mjs "$VOICES"
for lang in fr es
do
  python scripts/render-speech.py "$VOICES" "$lang"
  python scripts/render-speech.py "$VOICES" "$lang" --pack --pack-like "src/learning/data/$lang-speech.json"
  python scripts/render-speech.py "$VOICES" "$lang" --contrasts
  python scripts/render-speech.py "$VOICES" "$lang" --contrasts --pack
done
python scripts/audit-speech.py
npm test -- src/learning/speech.test.js
npm run build
npm run test:offline
```

For an update with the old list intact at the start of the new catalog, `--pack-like` reads the old index before writing the replacement. It retains previous pack boundaries so one retake cannot shift the rest of the course. Appended clips start a new pack so that a device with a complete copy can keep the previous last file. The first 80 items stay in the starter set. New groups target 512,000 bytes, with a small allowance up to 512 KiB for existing groups. When deliberately building a new index without a predecessor, omit this flag. Compare old and new clip bytes before publishing and keep the previous release until the update rehearsal passes.

Run `python -m unittest scripts.test_french_reading scripts.test_spanish_reading` to check inputs to the two voices without installing the speech models. These checks run in CI as well.

The renderer caches takes by source string and voice version under `$VOICES/clips`. Use a new cache when changing a model or generation settings. Invalidate affected takes if you alter an override in `scripts/french_reading.py`, `scripts/spanish_reading.py` or `scripts/course_voice.py`. The neural generator can vary between renders. Confirm the catalog and generated pack filenames agree, review unexpected durations, listen to any changed content, and retire superseded files only after validating new packs. Keep the first 80 entries in each catalog reserved for the starter material.

Decoded duration and non-silence checks guard against corrupt files. They cannot verify articulation, prosody or word sense. The IPA teaching model and a synthetic speaker may differ, especially on homographs, e caduc, liaison, proper names and loanwords.
