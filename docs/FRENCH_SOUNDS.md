# Checking the French sound guide

Open [Letters & sounds](https://french-game-beryl.vercel.app/sounds) in French. Under **Listen for the second c**, play *convainc* and *convaincre*. Inspect the second c in each word. It is silent in *convainc* and makes /k/ before the r of *convaincre*. Look up *gourmet* to see that **ou** makes one sound, /u/.

## What was compared

The app starts with [IPA Dict](https://github.com/open-dict-data/ipa-dict) and uses a set of course readings and spelling correspondences. We compared the [same analysis that appears on screen](../src/pronunciation/analyze.js) against the spelling and phonological transcription columns of [Lexique 3.83](http://www.lexique.org/), obtained from [pylexique 1.5.1](https://pypi.org/project/pylexique/1.5.1/). [New, Pallier, Brysbaert & Ferrand, 2004](https://doi.org/10.3758/BF03195598) describe an earlier edition of the database. We checked selected headwords in [Verbarium’s French dictionary](https://github.com/verbarium/french-dictionary/tree/97d24b8d0dfe415a401a36054a2170724c8ade12) as well. Dictionaries can share underlying sources, including Wiktionary.

The comparison uses unique lowercase forms from the French voice A clip keys. The first two columns compare the original 7,093 clips. The last includes 21 additional clips for [vocabulary alternatives](VOCABULARY.md). A repeated word contributes once. We keep apostrophes and hyphens inside words, normalize equivalent spellings for lookup and accept any of the reference readings for an exact match. A match can still be wrong for a particular meaning. For example, a dictionary can contain both the verb and compass direction *est*. The script checks neither connected speech nor recorded voices.

| Isolated forms | Before review | After review | With vocabulary alternatives |
| --- | ---: | ---: | ---: |
| Exact match to at least one transcription | 2,750 | 2,752 | 2,757 |
| Review differences grouped by the vowel rules below | 351 | 352 | 354 |
| Review other differences | 22 | 19 | 19 |
| No usable whole-form entry | 506 | 506 | 507 |
| **Total** | **3,629** | **3,629** | **3,637** |

The second row groups variants for review by ignoring schwa, grouping /e/ with /ɛ/, /o/ with /ɔ/, /ø/ with /œ/, /a/ with /ɑ/ and /ɛ̃/ with /œ̃/. These differences can change meaning. The procedure keeps oral and nasal vowels apart. A corrupt entry containing a date is excluded. Of the 507 unlisted entries in the vocabulary check, 413 contain apostrophes or hyphens, including *l’addition*. None of the counts measures accuracy.

## Decisions after listening and checking the context

| Example | What the learner sees or hears | Reason |
| --- | --- | --- |
| *gourmet* | /guʁmɛ/ with one group for **ou** | Lexique, both Verbarium headwords and the existing recording agreed. The old display had an extra /o/. |
| *enverrai*, *enverront* | /ɑ̃vɛʁe/, /ɑ̃vɛʁɔ̃/ | Both now use the same stem as *enverra* and the recorded models. The reference gives an open final vowel for *enverrai* and a doubled rhotic for *enverront*. Keep those differences visible for review. |
| *bretzel* | /bʁɛtsɛl/ | The Alsace recording and the Verbarium entry agree on /ts/. The Lexique entry has a voiced sequence. Regional judgments are still needed. |
| *marketing*, *steward* | /maʁketiŋ/, /stiwaʁd/ | Use the vowel /e/ and the final /d/ supported by both dictionaries. The first syllable of *steward* varies. Both recordings use the existing French voice with revised phonetic input. |
| *S*, *M*, *L* | /ɛs/, /ɛm/, /ɛl/ | The shop assistant lists clothing sizes. The reference includes single-consonant readings for *m* and *l*. The guide keeps those consonants inside *m’aide* and *l’ami*. |
| *Jean*, *Marc*, *Quimper* | The name or place used in the scene | The common noun *jean* refers to denim or jeans. *Jean Valjean* is a person. A person named Marc and the noun *marc* also require separate readings. |
| *convainc*, *convaincre* | /kɔ̃vɛ̃/, /kɔ̃vɛ̃kʁ/ | A correction meant for the verb form also removed /k/ from the infinitive in the voice generator. It now applies only at a word boundary. |
| *froment*, *porc*, *répétions* | /fʁɔmɑ̃/, /pɔʁ/, /ʁepetjɔ̃/ | The guide and reference supported the missing nasal vowel, silent final c and /t/ in the imperfect. The isolated takes were corrected along with the two article phrases. |
| *Je prends un…* | The everyday examples use no /z/ between the verb and article | The three shopping prompts now match the unlinked form in the panel. This is a choice of register for the recording. |

A synthetic voice can miss a sound even with the desired input. All thirteen new clips are included in [the listening protocol](VALIDATION.md). Isolated words and longer prompts are on separate forms. A blind listener can transcribe *porc* as *port* even when the audio is appropriate. Keep the listener’s answer and judge the sound separately from the spelling.

## Why soleil ends in /j/

The first-word guide included *soleil*. The audio ended in /ɛj/ but the old inspector assigned /ɛ/ to **ei** and /j/ to **l**. This suggested a misleading rule for learners. Separate **e** /ɛ/ from **il** /j/. In *bouteille* the corresponding groups are **e** /ɛ/, **ill** /j/ and silent **e**. The spelling alone does not settle every case.

| What to compare | What to listen for |
| --- | --- |
| *travail*, *travaille* | **il** and **ill** both make /j/. The noun and this verb form sound alike. |
| *fille*, *ville* | The **i** makes /i/ in both. The **ll** makes /j/ in the first, /l/ in the second. |
| *feuille*, *accueil* | **eu** and **ue** spell /œ/ here. Both are followed by /j/. Keep **ue** local to this pattern after c or g. |
| *ail*, *aile*, *fil*, *outil* | The first ends in /j/, the next two in /l/. The final l in *outil* is silent. |

We compared [the previous inspector](https://github.com/RileyTheRiler/French-Game/tree/480480f/src/pronunciation) and this one on the 3,735 distinct forms in the French recordings. All whole-word IPA strings and source classifications stayed the same. We inspected 38 changes in the groups and added notes on 60 forms. Against Lexique there were 2,830 identical strings, 363 vowel or schwa differences as defined above, 19 other differences and 523 forms without a usable entry.

We also checked the broader spelling family, including words someone might type. The [diagnostic](../scripts/check-french-glides.mjs) selects alphabetic forms with a, e, eu, ue, oe or ou followed by ill, or by word-final il or ils. The reference normalises œ to oe. We count each spelling once, accepting any listed reading. The 2,504 forms include many inflections of the same stems.

| Diagnostic on the same 2,504 forms | 480480f | Updated inspector |
| --- | ---: | ---: |
| Whole-word IPA matched | 38 | 1,693 |
| Labelled as estimates | 2,455 | 2,388 |
| Disagreed on whether /j/ occurs anywhere in the word | 2,299 | 0 |

We used these examples while developing the rule. They include exceptions such as *cocktail*. This is a regression check. It cannot locate /j/ in a word with multiple glides, verify the letter boundaries, assess other sounds, or tell us how a new speaker will pronounce a word. There are still 811 whole-word differences. The app marks estimates, keeps vocabulary lookups separate from scores and ships no Lexique records. Dictionary entries for additional lookups come from the licensed IPA Dict package. A dictionary entry does not guarantee a recorded model.

## What changes across a word boundary

Choose French on [Letters & sounds](https://french-game-beryl.vercel.app/sounds). Play *Sans sucre* and *Sans alcool*. Select *Sans* in each line, then compare **Listen** with **Word alone**. In the second line the panel attaches /z/ to the written s, so a learner can see where the consonant comes from. In speech the consonant runs into the following vowel.

| Example | Listen for |
| --- | --- |
| *sans sucre* | The s at the start of *sucre*. The last s in *sans* stays silent. |
| *sans alcool*, *dans une* | A /z/ that disappears when the first word stands alone. |
| *trois heures et demie* | /z/ before the mute h in *heures*. The word *heures* retains /ʁ/ before *et*, with no additional /z/. |
| *française et*, *baguette et* | The /z/ and /t/ are already present in the words alone. This is a different pattern from liaison. |
| *son intention*, *aucun engagement* | The nasal vowel remains. Listen for the following /n/. |
| *c’est urgent* | This course speaker uses a linking /t/. The choice can vary with the speaker and the level of formality. |

The [boundary list](../src/pronunciation/tokenize.js) and the audio builder use the same neighbours. We listened to the 49 new short examples and compared retakes with earlier recordings. The input check caught an alphabet reading of y in *sans y*. Listening caught a nearly inaudible *et* and a weak /z/ in two short combinations. Length cues in [the synthesis input](../scripts/french_reading.py) help this particular voice articulate the consonant. They do not prescribe a double consonant for learners.

In *publierons*, *vérifierons* and *justifierait*, the model goes straight from /i/ to /ʁ/. The spelling preserves a grey e. In *devrions* and *maintiendrions*, the i of the ending has two parts, /i/ and /j/. Lexique lists the former. The latter follows the cluster in related forms such as *obtiendrions*. Other readings appear as variants in the inspector.

The December 29 comparison uses the same 3,739 isolated forms before and after these five choices. Matches to Lexique went from 2,833 to 2,837, other differences from 19 to 15. Both runs gave 363 vowel differences and 524 unlisted forms. A reference match says nothing about the quality of a recording or a learner’s ability to hear an unfamiliar speaker. The [listening forms](VALIDATION.md) keep first hearings separate from spelling and context.

## Reproduce the comparison

Use an external working directory. The script reads two columns and keeps the reference out of the web app. It verifies the SHA-256 digest of the pinned data file. Downloading the wheel does not install or run the wrapper.

```sh
reference=$(mktemp -d)
python3 -m pip download --only-binary=:all: --no-deps pylexique==1.5.1 --dest "$reference"
python3 -m zipfile -e "$reference/pylexique-1.5.1-py3-none-any.whl" "$reference"
npm run check:french -- "$reference/pylexique/Lexique383/Lexique383.txt" --details
node scripts/check-french-glides.mjs "$reference/pylexique/Lexique383/Lexique383.txt"
```

| File | SHA-256 |
| --- | --- |
| Wheel | `41ae25154858101b376106d2bf24c21ff33df98623fe69e7d09256e7d4d8eebc` |
| Lexique383.txt | `fe2cb931f774d4c44abb92fa785a8425b74f668373012ad22e3980fb1bfea0de` |

For the Spanish comparison, see [Checking Spanish word stress](SPEECH.md#checking-spanish-word-stress). For what practice results can tell a learner, see [Learning evidence](LEARNING_EVIDENCE.md).

## The sun on the river

*Le soleil brille.* In the river walk, the **e** of *soleil* is /ɛ/. When checking this example we found a separate difference on the first vowel. Lexique 3.83 gives /solɛj/ for *soleil* and *soleils*. The primary voice takes /o/ there in *soleil* and in the line. The guide now puts /solɛj/ first for both spellings. It keeps /sɔlɛj/ from IPA Dict visible as an alternative. Neither reading changes the final /j/.

With the walk lines included, the comparison still covers 3,739 isolated forms. It returned 2,838 exact matches, 362 differences in the vowel group, 15 other differences and 524 without a usable entry. The plural has a guide reading but does not add a separate recorded key here. This compares the displayed transcription to a written source. The voice input and the sound a listener perceives can differ.

## Ask for an object

The [family requests](GROWTH.md#which-words-appear-on-the-same-checklist) add *vouloir* /vulwaʁ/ to the recorded headwords. The journal lets the learner inspect the **ou** and **oi** in *vouloir* alongside the **eu** of *veux*. Saying the first line of the request aloud is optional. There is no speech grade.

The same check with the new list has 3,740 forms and 2,839 exact matches. The 362 vowel differences, 15 other differences and 524 unlisted forms remain. A match for the infinitive says nothing about whether listeners recognise *veux* in the middle of a sentence.

## Two vowels in the market

In *Du maïs, mais sans sel, s’il te plaît.*, **maïs** /mais/ has two vowels and a final consonant. **Mais** /mɛ/ has one vowel and a silent **s** here. We formerly estimated *maïs* from spelling and lost the final /s/. The spelling guide now has a full entry. The comparison also asks about *Noël*. We split **oë** into two tiles so a reader can find each vowel.

In Lexique 3.83, *maïs*, *Noël* and *naïf* have two syllables. The first vowel in *Noël* differs. Lexique gives /o/ where our model uses /ɔ/. Both give **ë** its own /ɛ/. Listen for both vowels. Leave room for regional variation in the first one. In *naïveté*, a speaker can also make the middle schwa audible.

With the new headwords the comparison covers 3,742 forms. There are 2,841 exact matches, 362 vowel differences, 15 other differences and 524 unlisted forms. A caller who can say the word alone may still need to slow the request down to catch *sans sel*.

## Looking up another word

In [Letters & sounds](https://french-game-beryl.vercel.app/sounds), choose French and open **Try a tricky French spelling**. In *œuf* /œf/, the last letter is audible. In *œufs* /ø/, both final letters are silent and the vowel changes. Compare *dessinent* and *dansaient*. Enter *adoptent* and open **ent**. Next look up *souvent*. The spelling at the end is the same. The last three letters of the verb are silent. In the adverb, **en** represents /ɑ̃/ and the final **t** is silent.

The core guide handles the 13 recorded examples and frequent exceptions without an extra request. It describes other readings for forms such as *août*, *couvent* and *ferment*. Try *eurent* /yʁ/. In the past forms of *avoir*, **eu** and **eû** correspond to /y/. In *jeûne*, **eû** corresponds to /ø/. These are choices for teaching an isolated form. The app cannot identify every meaning from the spelling.

The optional list comes from the French file in [IPA Dict](https://github.com/open-dict-data/ipa-dict), version 1.0.3, under its [MIT licence](../public/ipa-dict-LICENSE.txt). An unrecognised word first gets a spelling estimate. If a known reading is available in the extra list, the panel uses it. The list is a single same-origin download, 1,240,748 bytes before transfer compression. The request contains no search term. A failed load leaves the estimate labelled and a later search can retry it. A different device voice or a new word outside the catalogue can sound different from the transcription.

### Rebuilding the list

The [selector](../scripts/french-lookup.mjs) rejects competing dictionary readings and requires a complete alignment of letters and sounds. It skips words already handled in the core guide. It selects forms that differ from the spelling estimate by more than a set of common vowel variants. The seven rows below follow the first matching rule, so a word is counted once.

| Spelling near a known difficulty | Extra forms |
| --- | ---: |
| Silent verb ending *ent* | 13,765 |
| Verb ending *aient* /ɛ/ | 9,579 |
| *eu* or *œu* | 6,432 |
| *ti* /sj/ | 4,677 |
| *ay*, *oy* or initial *y* /j/ | 2,099 |
| *cc* /ks/ or *sc* /s/ | 1,338 |
| *um* /ɔm/ or *oê* /wa/ | 172 |
| Total | 38,062 |

A reproducible check uses the same `reference` directory as [the Lexique comparison](#reproduce-the-comparison). The reader checks the checksum before parsing the dictionary as data. The `--check` option compares the generated file with the committed version. Use `--write` when intentionally rebuilding it.

```sh
npm pack ipa-dict@1.0.3 --ignore-scripts --pack-destination "$reference"
tar -xzf "$reference/ipa-dict-1.0.3.tgz" -C "$reference" package/lib/fr_FR.js
npm run dictionary:french -- "$reference/package/lib/fr_FR.js" --check
npm run check:french -- "$reference/pylexique/Lexique383/Lexique383.txt" --lookup --details
```

### What changed in the comparison

The following table compares the same 38,062 forms with and without the extra dictionary. This selection deliberately targets problems with the old spelling estimates. It includes rare inflections. It gives no estimate of accuracy on typical learner searches. Lexique helped us identify cases for editorial review. The additional file contains IPA Dict readings only.

| Compared with Lexique 3.83 | Estimate | Extra list |
| --- | ---: | ---: |
| Exact | 1 | 12,736 |
| Difference in the vowel group described above | 1 | 3,202 |
| Other difference to review | 16,100 | 164 |
| No entry in the reference | 21,960 | 21,960 |

Of the 16,102 that could be compared, the one exact match stayed exact. The reference does not settle every contrast, such as a glide versus a full vowel. A test that all 38,062 forms reconstruct the original spelling and IPA checks internal consistency. It cannot establish that a speaker would use that reading.

At the release of Backstage passes, the main French audio catalog contained 3,758 isolated forms. Lexique gives 2,857 exact matches, 362 differences in the vowel group and 15 other differences. Another 524 have no entry. The 16 additional isolated forms all matched. See [the review procedure](BACKSTAGE.md) for testing the audio without showing the spelling first.

## At the travel desk

Tap *louer* in a guest’s request. The **ou** makes a glide /w/ in /lwe/. Tap *loue* after opening the example reply. The same letters make the vowel /u/ in /lu/. Both readings agree with IPA Dict and Lexique. Some speakers can separate the vowels in careful speech. Compare the two complete utterances in [Travel desk](TRAVEL.md).

Try **um** in *album* and *forum*. For *forum* the guide follows the voice and Lexique with /foʁɔm/. It also shows /fɔʁɔm/ from IPA Dict. The [special spellings](../src/pronunciation/french.js) keep **tch** together in *match* and give the letters in *VTT*, *LGV* and *SVP* their French names.

Including the nine new recorded words takes the French comparison to 3,767 forms. There are 2,862 exact matches, 362 differences grouped by vowels, 15 other differences and 528 unlisted forms. The extra lookup list and its results above are unchanged. A match in an isolated form still leaves the sound and timing in a complete sentence to check.

## In the French collection

Try *Que vois-je à Paris ?* in the library. The full form *je* has /ʒə/ in isolation. In *vois-je* the model ends with the consonant /ʒ/, giving /vwaʒ/. In the letter, compare *tu me manques* and *tu me manques aussi*. This reading leaves the final **s** silent. In Pierre’s day, listen across the word boundaries of *dix heures* and *deux euros*. Both use /z/. The recorded *allons à* also has a linking /z/. These observations refer to the selected voices and phrases. A speaker may choose another reading for an optional link.

At this point the isolated-form comparison with Lexique covers 3,785 French forms. Of those, 2,876 match exactly, 360 differ in the vowel group above, 15 have other differences and 534 are unlisted. The comparison only checks the transcriptions. The 38,062-form supplementary lookup is unchanged. See [the listening check](FRENCH_STORIES.md) for recordings.

## Two places in a change of plan

After [Say what changed](EXCHANGE.md#say-what-changed), tap a place name in the example. The French recordings and the dictionary entries can differ. We chose one reading for the highlighted letters and added the other reading to the explanation.

| Place | What to look for | What else you may hear |
| --- | --- | --- |
| *bibliothèque* | The second **i** carries a short glide into **o**. The model uses /biblijotɛk/, consistent with Lexique. | IPA Dict gives /biblijɔtɛk/ with a more open vowel. |
| *boulangerie* | **ge** contributes /ʒ/ in /bulɑ̃ʒʁi/. The **r** comes next, as in the course voice and IPA Dict. | Lexique gives /bulɑ̃ʒəʁi/ with a short schwa before /ʁ/. |

We compared the 15 different written words in the French correction messages using the [same method](#what-was-compared) as above. Fourteen now match a Lexique reading exactly. *Boulangerie* is the one remaining difference. These are isolated words. A liaison in *pas à* is a separate decision about two words together. The comparison cannot establish which variant is more frequent or easier to understand.

## One ending in three settings

In [Letters & sounds](https://french-game-beryl.vercel.app/sounds), look up *six* in French. Choose **x**, then **Hear six three ways**. Cover the pronunciation column with a finger and listen. Which recording seems to end with a hiss? Which joins the next word? Which leaves the **x** silent? Try the same thing with *dix*.

| What are you doing? | Six | Ten | Sound of **x** in our examples |
| --- | --- | --- | --- |
| Counting | *six* | *dix* | /s/ |
| Giving the hour | *six heures* | *dix heures* | /z/ before the vowel sound of *heures* |
| Counting things | *six pommes* | *dix minutes* | Silent before /p/ or /m/ |

The symbols in the table describe the final letter. The recordings play the whole example. In [Lantern Night](EXCHANGE.md#lantern-night), the same number can change sound within the two models for card B. Try explaining the change yourself, then listen to the two orders. The final **x** in *mais à six* has /s/. The **x** in *à six heures* has /z/. The second pronunciation can depend on what follows, even when the number and spelling are identical.

### What supports the comparison?

[IPA Dict](https://github.com/open-dict-data/ipa-dict) lists /sis/, /siz/, /si/ and /dis/, /diz/, /di/ in the French data we used. [Lexique 3.83](https://www.lexique.org/) gives the standalone number readings /sis/ and /dis/. We checked the six course recordings against the highlighted endings. An isolated entry cannot decide which reading is appropriate in a sentence. These examples do not predict every compound, dialect, pause or careful emphasis. Independent listening checks are still needed.

The app used to list an isolated word’s variants before applying the effect of its neighbour. For example, a learner could see /siz/ as both the selected reading and an alternative. The [reader](../src/pronunciation/analyze.js) now checks the final sound first, including inside *quatre-vingt-dix ans*. The [regression checks](../src/pronunciation/otherReadings.test.js) also cover *huit*, *neuf*, *plus* and *tout*. The compass reading of *est* stays outside contractions like *c’est*.
