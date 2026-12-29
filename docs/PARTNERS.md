# Lost & found

**Can a partner act on a clue?** In the [garden](https://french-game-beryl.vercel.app/stickers/together), one player describes where a sticker belongs. The other chooses a spot. The follow-up uses two new scenes and four familiar objects. It lets the listener show what they understood before and after asking for more information.

## One screen in the garden

1. In [Practice](https://french-game-beryl.vercel.app/practice), pick a language. Choose **Play together** under Lina’s sticker book. Pick who plays Sun and who plays Moon. Use speech, sign or a written exchange. No microphone, name, connection to a second device or account is needed.
2. Sun asks about one sticker. Moon takes the screen. When Sun has looked away, Moon opens a private picture and gives a clue. A written version of the picture and a spoken example are available. Hide the picture before handing the screen back.
3. Sun tries a spot, repeats the clue as a question or asks for another clue. A mix-up can lead to another exchange. Anyone can compare the pictures without guessing.
4. Swap roles. The drawing and object change. Four pages make an album. The final list recalls moments such as asking again. It stays on the open page. No practice result, age or unlock changes.

The game can check a placement. It cannot hear or rate the conversation. Looking at another person’s screen, using an example, pointing or guessing can all produce the same placement. Play the [solo version](https://french-game-beryl.vercel.app/stickers) if a partner is unavailable.

## Private pages at the station or market

From a checkout with dependencies installed, run the following to produce self-contained HTML role sheets.

```sh
npm run review:pictures
```

For tagged A4 PDFs as well, use a Chromium installation available to Playwright. If you use system Chromium, point `CHROMIUM_PATH` to the executable first.

```sh
npm run review:pictures -- --pdf
```

Each invocation creates a new `partner-review-*` folder. Choose `fr` or `es`, then `station` or `market`. Give the two players one sheet each. For example, use `fr/station/Sun/Sun-A.html` and `fr/station/Moon/Moon-X.html`. Pick the letters independently. All 16 combinations of Sun and Moon work for the same language and setting. Keep `coordinator-only.tsv` private. HTML pages work offline on separate screens. Open them in a browser or print one PDF per person.

**To play**, take turns in order. Only Moon asks on turns 1 and 3. Only Sun asks on turns 2 and 4. The speaker knows the location. On one of Moon’s speaking turns, Moon names just the landmark first. Moon waits for a question before supplying the precise location. The learner receives no advance notice of which turn this is. Allow a pause and accept a choice of **Unsure**.

**To mark a response**, select **First** straight after the first description. Ask a follow-up if needed. Mark **Final** even if it stays the same. Record a request for detail separately. Leave a skipped turn blank. Compare the pages only after turn 4. Screen controls are local, editable and unscored. The page has no submission button, script, recorder, account or network dependency. A browser can retain form state in history. Clear the choices and close the page when sharing a device.

## A small playtest

The goal is to find unclear clues, accidental giveaways or ambiguous pictures. For example, can people recognise the difference between an object next to a suitcase and a partly hidden object behind it? Test drawings first. The speaker can select **Read this picture** in the HTML version for an English description. Record that support. Use an accessible alternative whenever a partner needs it.

- Agree on consent, safeguarding, withdrawal, deletion dates and access before collecting anything. Leave out names, recordings and private utterances. If nobody needs a record, play without one.
- Give the learner Sun and a proficient speaker Moon. Start with a fresh setting **before** garden practice. Try the unused setting about a week later with a new partner. Counterbalance which setting and which Moon prompt comes first across pairs. Keep communication method, instructions and available support comparable. Record the actual delay.
- On turns 1 and 3 the learner describes. Compare the partner’s initial and final choices with the learner’s picture. On turns 2 and 4 the learner listens. Check whether the learner asked for detail when the partner gave only the landmark. Keep that planned pause separate from spontaneous requests. Note if Moon departed from the instruction.
- The key gives the speaker’s language, setting, sheet ID, turn, item, place and planned pause. Match a listener to the **other person’s** sheet for that turn. Here, `on` and `under` describe the table. `front` and `behind` describe the suitcase. Report counts with the number observed. Keep skipped or withdrawn entries separate from attempts marked unsure. Keep languages and directions of communication separate too.

Noun labels, familiar objects and four location choices support the task. Correct choices can occur by chance. The order of items changes between settings. Repeating a setting can train an expectation about the second picture. Use another set of private materials for a later assessment. This exercise can illustrate adaptation to a new arrangement. It cannot establish a CEFR level, a typical age or the effect of the game on learning. The [evaluation plan](VALIDATION.md#3-test-a-learning-claim) describes a controlled comparison.
