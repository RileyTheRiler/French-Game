# What counts as a vocabulary answer?

[Word recall](https://french-game-beryl.vercel.app/practice/recall) tests the vocabulary in each situation. Type an answer, including the requested article, and select **Check**. A listed form counts even if it differs from the term you studied. Use **Listen** to play the form you used. Expand **Also accepted** to hear the other forms and inspect their letters.

If you want to explore your own wording, choose **Compare without scoring**. This option is available before submitting. It leaves even a matching answer ungraded. The word can come back for practice. A comparison cannot earn a stage or clear a previous miss. During a scheduled review after a day, Progress records the comparison separately.

The 288 vocabulary cards have a finite list of answers. Across both languages, 65 of them currently accept at least one alternative. With **Check**, an unlisted answer goes back into practice. A miss means the learner did not supply a listed form on that attempt. It cannot establish that the submitted translation was impossible. We do not store the submitted text in the learner profile.

When the answer list changes, earlier results keep their original meaning. The profile stores a past miss, without a copy of the exact translation. Automatically reversing it could erase a different error. A new accepted reply earns credit. Another independent success after a full day can clear a past miss.

## Why check this?

A retrieval exercise needs a clear target. Feedback that declares a good alternative wrong can also distort the next recommendation. In a reproduction on the previous build, the six replies below were accepted by neither the scoring function nor the progress record. Each entered the list of items to revisit. These are selected test cases. They cannot estimate how many real answers an open translation exercise would reject.

| Situation | Prompt | Reply tested | Other forms on this card |
| --- | --- | --- | --- |
| French station | Train ticket | *le billet de train* | *le billet* |
| French pharmacy | Doctor | *le docteur* | *le médecin*, *la médecin*, *la docteure* |
| French interview | To face a challenge | *faire face à un défi* | *faire face à*, *affronter*, *affronter un défi* |
| Spanish station | Train ticket | *el boleto de tren* | Includes *el billete de tren* and *el pasaje de tren* |
| Spanish market | Basket | *la cesta* | *la canasta* |
| Spanish interview | To face a challenge | *hacer frente a un reto* | Includes *enfrentar un reto* and *enfrentarse a un desafío* |

All six now receive credit. For verb prompts, parentheses identify an example object, so *to face (a challenge)* can cue either the expression or one of its full examples. A wrong object such as “the train” in response to “train ticket” remains a miss. The directions cards distinguish going straight from turning right.

## Evidence for particular readings

These checks address word meaning and use. They do not measure whether someone can transfer a word into spontaneous conversation.

| Question | Evidence consulted | Decision |
| --- | --- | --- |
| Is the full train phrase appropriate? | The French dictionaries below list the ticket sense of *billet*. The Spanish dictionary and Apertium include the ticket senses of *boleto* and *billete*. A [Spanish sentence by Shishir](https://tatoeba.org/en/sentences/show/1520335) uses *billete de tren*. | Accept the full noun phrases and the short contextual forms. A ticket and a train remain different objects. |
| Can a learner use a different local word? | See the Spanish examples for [a basket, by arh](https://tatoeba.org/en/sentences/show/8980889), [a ticket office, by hayastan](https://tatoeba.org/en/sentences/show/2266316) and [a reliable source, by darinmex](https://tatoeba.org/en/sentences/show/720491). Entries for *boletería*, *ventanilla*, *cesta*, *billetera*, *planta*, *fiable* and *confiable* cover these senses or related cases. | Accept alternatives that fit this situation. Clarify the physical ticket window and the office in feedback. Regional preferences need further review. |
| Does *derecho* always refer to a right? | The adverb entry and [an example by marcelostockle](https://tatoeba.org/en/sentences/show/2010875) support a straight route. An [unrelated use](https://tatoeba.org/en/sentences/show/1142235) concerns a legal or moral right. | Accept *recto* and *derecho* in the straight-ahead exercise. Keep *a la derecha* for the turn. Show the difference only after the learner responds. |
| What about a verb with its object? | Compare *affronter*, *défi*, *recommander* and *prendre en compte* in the French lexicon with *hacer frente*, *enfrentar*, *reto*, *desafío*, *tomar en cuenta* and *invocar* in the Spanish lexicon. Examples by marcelostockle illustrate [a challenge](https://tatoeba.org/en/sentences/show/3216173) and [taking something into account](https://tatoeba.org/en/sentences/show/1181073). | Supply short forms and common constructions. For example, *faire face à* requires a preposition before an object and *affronter* takes one directly. The full alternatives are editorial choices. |
| Must the accent always be present? | The Spanish dictionary lists *lítote*, *litote*, *lítotes* and *litotes* as feminine nouns for the same figure of speech. French sources give *docteure* with the same pronunciation as *docteur*. | Accept the four Spanish variants on the rhetoric card, play their different stress patterns and keep spelling checks elsewhere. *El cafe* still needs the accent in *el café*. Accept both titles on the French doctor card. |

## Source trail and limits

- French lookups used [Nospiel’s French–English data](https://github.com/Nospiel-code/french-dictionary-data/tree/9c4d0f1bfce803e6ee47bd4e80f9ff71f40fcd8c) and [Verbarium’s French dictionary](https://github.com/verbarium/french-dictionary/tree/97d24b8d0dfe415a401a36054a2170724c8ade12).
- Spanish lookups used [Doozan’s pinned Spanish data](https://github.com/doozan/spanish_data/tree/4084694d2234e7a02608fac68c1447ae1d199929). The `es-en.data` file comes from Wiktionary and `sentences.tsv` from Tatoeba. Sentence links identify particular examples in that file. We also checked selected translations in [Apertium’s English–Spanish bilingual dictionary](https://github.com/apertium/apertium-eng-spa/tree/b29ae922acd04a7542b44e36e3084e76698b5775).
- Dictionary agreement can reflect shared material. Individual sentences demonstrate a use and say little about its frequency, register or prevalence in a region. No external dictionary, sentence collection, user draft or online scoring service is required by the app.
- A strong follow-up is [independent review](VALIDATION.md#vocabulary-review) with fresh replies. Separate a meaning error, an omitted article, an unlisted valid response and a spelling difference. Report false rejections and false acceptances by language and by prompt type, including examples without familiar wording. Keep this separate from [learning outcomes](LEARNING_EVIDENCE.md).
