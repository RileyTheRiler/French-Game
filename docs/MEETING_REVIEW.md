# Where would you go?

**For the organiser. Keep this page and the answer key separate from the listening folders.** These short forms check the clarity of the French and Spanish voices in [Say what changed](EXCHANGE.md#say-what-changed).

## Give one person one folder

1. Ask a willing fluent speaker who has not seen the activity to try six short messages. They can stop or skip anything. Keep names, recordings of people and other personal information out of the notes.
2. Give them **one** folder in their language. Use a different form with the next person. The six forms per language cover all 36 messages. People who have heard one version may anticipate the other.
3. They can open `listen.html` in a browser with sound, even offline. Adjust the volume to a comfortable level. The controls play synthetic voices from the game. The page records nothing. Use paper or a copy of `responses.tsv` in a spreadsheet.
4. Ask where and when they would meet this afternoon. Can they also tell which detail the speaker ruled out? Let them use any language. Accept “I’m not sure”. Give no choices, corrections or clues. Keep their first answer and a separate note of any change after a replay.
5. Only afterwards, ask which sounds were hard to make out and whether the phrasing sounded natural. Keep complaints about the recording, the wording and unfamiliar vocabulary separate. It is fine if they heard a different accent from the one they use.

## Read the answers

Match the version and code to `coordinator-key.tsv`. Compare the **place** and **time** independently. Mark each as understood, different, uncertain or skipped. Accept equivalent expressions such as “the train station” for “station” and “two” for “14:00” in this afternoon context. Record the rejected detail separately. Someone can understand where to go while missing what changed.

The key uses “accepted first” when the speaker gives the correct detail and then rules out another. “Rejected first” means the speaker rejects the wrong detail before giving the right one. Both versions start with the detail that stays the same. Each form has six different final plans, three changes of time, three of place and three examples of each word order. The two forms in each pair (1 and 2, 3 and 4, 5 and 6) cover the same situations with opposite wording in a different sequence. The market at five occurs in two errands. No one form repeats that plan.

A listener who goes to the wrong place after hearing the same wording as someone else may have noticed a real problem. Check the recording on another speaker, ask a new listener, and compare the transcript only after their first answer. In French, listen carefully to the short links in *pas à*, *pas au*, *mais à* and *mais au*. The speaker uses a linking /z/. Others may omit it. In Spanish, check whether *no* and *sino* and the two time expressions are distinct.

## What this can tell us

A consistent misunderstanding is a reason to examine a clip. A single response cannot establish a pattern. These messages repeat a small set of places and hours, so listeners can learn the alternatives. The forms do not measure a learner’s level, test every accent or show that the activity improves retention.

For a separate question about using a message after a delay, see the [book exchange follow-up](EXCHANGE.md#a-short-follow-up). Keep those participants and results separate from this audio check. See the [evidence guide](LEARNING_EVIDENCE.md) for the limits of the design.

## Rebuild locally

From a checkout with dependencies installed, run `node scripts/meeting-review.mjs` with a writable output directory as its argument. It creates a new folder there. Each form’s version depends on its ordered recordings. Keep the matching key when comparing notes between revisions.
