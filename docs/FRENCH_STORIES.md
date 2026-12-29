# Three French stories you can take part in

**Playing for the first time?** Start in [Lina’s album](https://french-game-beryl.vercel.app/game/culture-quest). If you’re organising an independent listening check, give listeners their materials before showing them this page or the game. The examples below reveal answers.

## Help a friend

Lina describes two photos in French. Send the one she wants. In one message she already has the baguette. In the other she already has the croissant. Both messages name both foods. Try listening first or open the text and tap any word for the letter and sound groups.

A missed choice brings a clue. Listen again and see whether the clue changes your decision. Once you’ve sent the photo, ask Lina for the other one. Give it a try before revealing a possible way to say it. Play the other set for the opposite requests in all five scenes. The original multiple-choice culture quiz is still available.

## Follow one day

Play Pierre in [three conversations](https://french-game-beryl.vercel.app/game/sentence-builder/pierre). Build a line, listen to the two speakers and act on information from the conversation. Try typing a sentence after you’ve made it from tiles.

- At the station, what was the agreed time and what time is it now?
- In the café, which drink did Lina choose? How much will she pay if you split the bill by item?
- On the way to the library, where will Pierre and his sister both be tomorrow?

If you lose track, listen to just the lines that matter or read them. Then change one detail. Ask to meet at eleven, order two coffees or suggest the library for tomorrow. Pierre’s model uses masculine agreement where the speaker refers to himself. Other speakers can need a different ending.

## Read, close the book and retell

Open [La Bibliothèque](https://french-game-beryl.vercel.app/game/story). The shelf keeps the French collection’s original levels. Two books are available from the start, two at level 2 and two at level 3. These numbers control access within this collection. They don’t represent a language assessment.

Read a page, then try its question from memory. Use **Review passage** if you need it. After the answer, find the line that supports it and tell a slightly different story. In *La Lettre*, Pierre tells Marie *Tu me manques*. Tap *me* for the meaning of the whole expression, “I miss you”. How would Marie tell him she misses him too?

## What this tests

A photo choice gives evidence about understanding a particular request. The café question also requires remembering who ordered what. Seeing an English meaning, listening again and selecting a tile can all make those tasks easier. The collection keeps its existing game rewards. Speaking before a model is voluntary and ungraded. The game does not use these trials for placement, a speaking score or avatar growth. See [the learning evidence](LEARNING_EVIDENCE.md) and [narrative design](NARRATIVE.md) for the reasoning and the limits of those claims.

A useful follow-up after a delay is a new errand. One person has a bag with two items listed on a slip. They need their partner to bring one missing item and leave the one already in the bag. The partner first explains the request back. Compare the item, who needs it and whether clarification helped. Use familiar objects in a new combination and swap roles on a fresh slip. Record what happened on the first try separately from any repair. One successful exchange can’t establish general proficiency or the effect of a story.

## Listening check for the organiser

Use `node scripts/french-stories-review.mjs /tmp` after installing dependencies. The command creates a new folder with 15 forms, the private key and this guide. Each form contains `listen.html`, `responses.tsv` and `credits.txt`. Give a willing listener **one form folder only**, before they see any text, pictures or suggested answers. The page works offline. No response or identifying information goes to the app. The two French voices are synthetic. Keep the [attribution and licence](SPEECH.md#two-voices-for-sound-contrasts) with the materials.

| Form | What the listener does | What to look for |
| --- | --- | --- |
| `fr-photos-a` or `fr-photos-b` | Write which photo to send and which words helped. | Each form has five messages. The other form asks for the opposite photo each time. A remembered noun alone can be misleading. |
| `fr-talk-1` through `fr-talk-3` | Play the two or four lines in order. Write the first hearing beside each line. Answer the question on the last row before replay. | A plausible transcript with a different answer can point to a problem in the question or the inference. Check the named speakers. |
| `fr-voices-a` or `fr-voices-b` | Transcribe 18 sentences, including three changed plans. | Each form includes nine sentences per voice. A sentence heard in one voice on one form occurs in the other voice on the other form. Assign these to different people. |
| `fr-lines-1` through `fr-lines-6` | Transcribe short passages, replies and questions. | Look for dropped words, unclear referents, altered stress and breaks that change the meaning. |
| `fr-short-1` or `fr-short-2` | Transcribe individual words and short groups away from their contexts. | Note clipping, uncertainty and possible alternative spellings. |

For the café task, for example, tag “three euros” as the intended response. If someone hears the prices correctly and gives the total, ask how they understood the question. Keep the first answer intact. Accept accurate paraphrases and spellings the sound cannot disambiguate. Note any repair after replay separately. Avoid making a speech-quality judgment from another spelling alone.

Match each returned row by version and code. The key contains the intended wording, task answer where applicable, speaker setting and a checksum for each recording. The forms contain 160 presentations of 152 distinct recordings, including all 125 added for these activities. Multiple presentations reuse some audio. Keep them separate from independent listener counts. These are review materials. No listener outcomes are implied.
