# What a story contributes to LingoLift

**Design question** · What can a learner do with a phrase after the sentence that introduced it is gone?

A story gives the phrase a speaker, a purpose and a consequence. In *The Paper Bird*, a friend leaves a clue inside an origami bird. The learner reads it at a bakery, chooses how to reach the friend, has to ask someone for help, then recalls the clue to send a message. The final retelling asks what happened because of that choice. An optional model and audio support another attempt.

## Research and limits

| Evidence | Design decision | Limit |
| --- | --- | --- |
| [Mar, Li, Nguyen & Ta, 2021](https://doi.org/10.3758/s13423-020-01853-1) report an average advantage for narratives in memory and comprehension compared with expository texts. | Give each chapter a concrete goal, obstacle, response and resolution. Keep the paper bird and Lina recognizable through the years. | Remembering the plot and producing the language are different outcomes. The review spans general reading research. |
| [Xu et al., 2022](https://aclanthology.org/2022.acl-long.34/) collected expert-authored questions about 278 stories. The [published breakdown](https://github.com/uci-soe/FairytaleQAData/blob/main/img/breakdown_stats.png) distinguishes character, setting, action, feeling, cause, prediction and resolution, with both explicit and implicit questions. | Ask where, why, what is implied, and what might happen next. Require the learner to connect a route choice to its consequence. | This is a framework for designing questions about stories for children. It cannot establish a proficiency level or the effectiveness of a game. |
| [Brown, Waring & Donkaewbua, 2008](https://nflrc.hawaii.edu/rfl/October2008/brown/brown.html) studied incidental vocabulary learning from reading, reading while listening and listening to stories in a foreign language. They found limited acquisition of individual words, especially on recall measures. | Replay the whole passage, inspect a word, then retrieve a useful expression from the opening in a later scene. Bring attempted tasks back through review. | A correct plot question provides little evidence about independent vocabulary recall. |
| [Santhi Ponnusamy & Meurers, 2021](https://aclanthology.org/2021.bea-1.3/) organize vocabulary practice around a particular reading goal. [Pine et al., 2023](https://aclanthology.org/2023.bea-1.14/) describe an interactive read-along with individual word playback. | Connect chapters to local missions. Provide pronunciation help on the actual words a character uses. | These papers describe systems. They do not prove a gain for LingoLift. |
| [Karpicke & Roediger, 2008](https://doi.org/10.1126/science.1152408) studied retrieval of foreign-language word pairs. [Cepeda et al., 2006](https://doi.org/10.1037/0033-2909.132.3.354) synthesized distributed practice research. | Remove the original clue during retrieval. Keep guided answers separate from independent evidence. Revisit the expression after a delay. | The app’s particular intervals and stage requirements are design choices. |
| [de Jong & Perfetti, 2011](https://doi.org/10.1111/j.1467-9922.2010.00620.x) studied repeated speaking in a second language. | Ask learners to retell events aloud, listen to a model and try again. | A brief self-check does not establish spontaneous speaking ability. |

I inspected the ACL Anthology abstracts and the authors’ FairytaleQA repository and category table. The other journal links identify published background literature. Direct access to journal sites was unavailable in the build environment. This is a focused design review. No study here tested this particular game. All story text and artwork in the game are original.

## What players control

- The early world asks for pointing and movement. As the character grows, the same paper bird becomes a clue, a map, a travel problem, a design, a civic proposal and a piece of theatre.
- At a fork both actions are legitimate. The action changes who answers and what language is needed. Choosing a favourite route has no right answer.
- A useful response, a sentence built from parts and a phrase retrieved without the original clue provide different evidence. Taking a hint keeps the story moving. Retelling is optional.
- A chapter is self-contained so a returning learner can start at an appropriate stage. The same route is available through free practice. Real age, time spent and streaks play no role.

## From listening to action

- In the [café scene](https://french-game-beryl.vercel.app/scenes/cafe_order) the server explains that the pastries have just come out of the oven. A listener needs to identify the order and the price. One wrong answer points to the relevant spoken turn. Learners can turn off the translation or all captions.
- The next task changes the speaker. The learner orders something else, then decides whether to compare the recording with a model. In [Nora’s café](https://french-game-beryl.vercel.app/meet/cafe_basic), the learner is a customer who has to reply to a question. In Spanish, a coffee with milk changes both the amount to pay and the possible replies. In French, the learner has to clarify an incomplete order.
- The [music box mystery](https://french-game-beryl.vercel.app/scenes/movie_trailer) ends when a visitor brings a second paper bird to a museum. The learner predicts what the visitor says and what it changes. The model is one possible ending. The link back to *The Paper Bird* gives the same object a different purpose in a second story.

Each listening scene points to a related exchange, mission or story. Remembering a caption, interpreting a scene with visual support, producing a new line and adapting it to a different speaker all place different demands on the learner. The app marks the guided scene as reviewed without increasing its estimate of independent performance.

## How to evaluate it

In a future learner study, compare the same target phrases in connected and standalone tasks. Keep exposure count, audio access, support and response format similar. Counterbalance the order and separate French and Spanish results. Check immediate understanding, unaided production after a delay, and transfer to a new situation. Ask for a short explanation of how the choice changed the outcome. Collect feedback with consent. Completion and time-on-task alone would not settle the question.

## Growing up with the red kite

A second plot runs from the family bakery to a neighbourhood festival. Pointing, asking, explaining, retelling, negotiating and mentoring each change the purpose of the next exchange. A caregiver expands the earliest lines. Lina becomes a peer, organiser and collaborator. The last chapter asks for two descriptions of the same handover, first for a child who wants to fly a kite and then for the adults who helped.

Each chapter has four short turns. The final prompt changes the object, situation or audience and initially hides the response pieces. The [growth journal](../src/learning/growth/Journal.jsx) keeps examples available for retelling. The [research notes](GROWTH.md) distinguish age-linked observations from the fictional dating of the scenes. Earlier locations and the independent branches of The Paper Bird stay accessible.

The park lets the player connect an action to what they hear. A caregiver calls the baby over. A child makes a claim to the ball. A group decides which tram to take. Listen before choosing the meaning or read along. The actions are optional. A replay returns to an earlier moment without changing the present. The effect of acting out the story on later recall remains an open question.

## Lina’s picnic

The [concept brief](CONCEPT.md) proposes letting a message change who turns up. A separate AI reviewer suggested testing that mechanic early. That is a design suggestion. The first playable version is [Lina’s picnic](https://french-game-beryl.vercel.app/picnic). The player can enter at any age. They have the two bookings. Lina knows who’s coming and when a friend needs to leave. Both the four-seat library and the covered market are viable. One plan creates a food pickup and the other creates a lift home. What Sam misheard depends on the plan.

The [interpreter](../src/learning/picnic/plans.js) covers short time and place messages, either order, some introductions and a few regional alternatives. It must recognise the whole message before advancing. An unsupported response can be perfectly good French or Spanish. The player can try a short phrase, use pieces or change the booking before anyone travels. After a misunderstanding the first phrase button replaces an unchanged draft. Editing first keeps the new words. The program stores only the accepted place and whether the follow-up was settled. Neither a supported response nor an unrecognised one affects practice recommendations.

A successful exchange in this story can still draw on the cards, previous messages or answer pieces. An independent test would introduce another person and a different place and time, hide support, wait for a later day and judge whether both details got through. See [the study outline](CONCEPT.md#proposal--the-first-test-that-matters).

### Correcting what someone heard

After a trip to the market, Sam asks *¿Paso por la biblioteca?* A reply like *En el mercado, no en la biblioteca* fixes the pickup point. *No en la biblioteca, en el mercado* puts the rejection first. The same destination should emerge in either order. For the other ending, *À quatre heures, pas à cinq* fixes the time. A denial such as *Pas à cinq heures* leaves the time open. The game asks for a positive detail.

The [regression examples](../src/learning/picnic/replies.test.js) exercise both orders and reject mixed, incomplete and contradictory corrections. They are examples that we wrote and used during development. For an independent check, invite speakers who have not seen the accepted forms to propose arrangements and fix misunderstandings. Ask a second person what each message means before revealing the software’s interpretation. Separate a missed usable reply, an unsafe guess and a genuinely ambiguous message. Keep the results out of learner records.

## Lina’s sticker book

A child and Lina look for a ball in [Where did it go?](https://french-game-beryl.vercel.app/grow/where). In [the sticker book](https://french-game-beryl.vercel.app/stickers), four objects from the playroom turn up in two pictures of that garden. Anyone can play without completing the story first.

1. **Only you see the first picture.** Lina asks about one object. Two stickers share the bench. A reply that names just the bench invites a more specific question. *Sur ou sous le banc ?* or *¿Encima o debajo de la banca?*
2. **The reply changes the page.** Lina acts on a direction she understands. If the book lands where the teddy should go, compare your picture with hers and explain where to move the book. Her response is evidence of how this scripted listener interpreted a message.
3. **Only Lina sees the new picture.** All four stickers move. Ask about a different object. Lina answers a clear question about another object too. Place your sticker using the spoken clue or open its text. Then compare the two positions at the same landmark and try asking again aloud.

This draws on a real feature of collaborative tasks. [Madureira & Schlangen (2023)](https://aclanthology.org/2023.eacl-main.169/) documented how people ask for clarification in a drawing game. The sticker task borrows the need for information and the chance to repair a misunderstanding. Whether this improves later French or Spanish use is an open question. Repeating the game can also train a player to recognise the four locations.

When a second person is available, [Play together](https://french-game-beryl.vercel.app/stickers/together) passes the question to them. Moon looks at a drawing that Sun cannot see. Sun can check a clue before committing to a spot. The game hides the solution after an unsuccessful guess, so Moon still has something useful to say. Sun can also choose to see the picture and move on. The next page reverses the roles.

To try this away from the original garden, [Lost & found](PARTNERS.md) uses the same four objects with new landmarks at a market or station. The listener can preserve an initial interpretation even if the pair later resolve a misunderstanding. One missing detail gives the learner a reason to ask a follow-up question. Whether they can supply the detail to a different person after a delay is a separate question. No learner outcome has been measured yet.

## A clue in the sound of a word

In [Sound walks](SOUND_WALKS.md), a marked spelling leads to a word, then to a line a character could use. At the park, *six* has the same final sound as *dix* when both are spoken alone. The learner can try saying how many people are playing. A friend later asks how many drinks to bring. After two friends leave, the answer changes. Each walk ends with a different situation where the earlier alternative makes sense.

The listener needs the number of people. The spelling task alone cannot establish whether the player learned how to ask or reply. In a follow-up, change both the number and the requested item, put the written choices away and have a new listener set out the drinks. For a comparison, keep the words, time to respond, number of attempts, feedback and voices comparable across linked and independent prompts. Change which version comes first across participants. Record what the listener understood before and after any clarification.

## One change at the market

At the school fair Lina is minding a stall. She cannot leave it to collect a toy. In [Lina’s order](https://french-game-beryl.vercel.app/sounds), she sends a first message. *¿Me traes el pingüino rojo?* Then she changes her mind. *Mejor la guitarra.* The second line makes sense because of the first. The player has to carry the colour into a request for the seller. *La guitarra roja, por favor.* In another round only the colour changes. In French, Lina is keeping seats and wants a snack. A request between friends becomes a polite request to a seller.

This scene makes one prediction a designer can check. If someone has followed the change, a new listener should hear both the remembered detail and the new one in the final request. Compare performance when the second message repeats both details and when one is implicit. A miss could reflect vocabulary, memory, the illustration or the recording. Let players go back to the first message. See [the trial instructions](VALIDATION.md#one-change-at-the-market) and the [limits of evidence about stories](LEARNING_EVIDENCE.md#what-the-sources-support).

## Backstage passes

A ticket desk is a small setting with two people to answer to. Lina knows who is coming. Sam needs a written record. A single message at the start of each round changes what the player can reasonably do next.

1. **What do I know?** Listen to the message or open its text. A French recording saying *Elle danse ce soir* could also say *Elles dansent ce soir*. Even the transcript offers both spellings. A Spanish message saying *El ensayo es a mediodía* tells you when the rehearsal is. It leaves out the number of guests.
2. **What do I need to ask?** A guess cannot settle an ambiguous message. The learner can try a question aloud, reveal a model or ask Lina by pressing the button. The reply provides the missing number. This is scripted practice. The game has no way to tell how the learner phrased the question.
3. **What should I tell Sam?** Set aside one or two passes, speak the update and choose a written note. A mismatch leaves both notes available. The person receiving the note gives the spelling a purpose. In another call, the sound itself changes. Compare *Elle arrive* and *Elles arrivent*. In Spanish try *Espera afuera* and *Esperan afuera*.
4. **What else could it have meant?** Replay the notes and the individual verbs. Compare the end of the French verb in *Elles dansent souvent* with the end of the next word. Tap **ent** in the verb and **en** in the adverb. Can you predict which letters will be quiet?

[Madureira and Schlangen (2023)](https://aclanthology.org/2023.eacl-main.169/) analysed when people ask for clarification in a collaborative task. This scene draws on the observed use of a question to resolve uncertainty. There is no experimental result here about LingoLift’s effect. The first and third French calls use the same recording for one or two guests. A player could learn when to press **Ask how many** just by remembering the order. The [listening check and the library task](BACKSTAGE.md) separate recording quality, appropriate use of a question and transfer to a new situation. None of the rehearsals changes the avatar, placement or review dates.

## A journey to rehearsal

[Travel desk](https://french-game-beryl.vercel.app/sounds/travel) introduces four festival guests before the rehearsal. In French, Nora might say *J’ai déjà mon billet de TGV. Tu peux me louer un VTT ?* If you book a ticket, she still needs a bike. Another guest already has the bike and needs a ticket. In Spanish, a ride from the meeting to the campsite and a ride the other way have the same two places in them.

The guest may ask first or last. Across four messages, each goal occurs once in each position. Someone who always chooses the last object would answer two of four correctly. The guest list changes order on replay. The picture stays the same when the goal changes.

Once you choose a plan, tell the guest what you will do. Check a reply and compare the original words. Sam gets the list and the last prompt puts you in the guest’s role. The model uses a request heard earlier. It is supported practice even if the speaker does it from memory.

The character, setting and outcome give the request a purpose. Whether that helps someone reuse the construction is a [separate question for a delayed task](TRAVEL.md#a-separate-test-with-learners). The [listening check](TRAVEL.md#reading-the-responses) first asks if people can understand the voices without the game’s help.

## When both nouns appear

In [Lina’s album](FRENCH_STORIES.md), a photo is missing. The learner knows the two possible subjects. A useful message must settle which picture to send. Listen to *J’ai déjà la photo de la baguette. Envoie-moi celle du croissant.* Then compare the version asking for the baguette. Recognising *croissant* alone can lead to the wrong choice. The time expressions in the river scene give a second route to the same reasoning. A listener has to connect “today’s photo” to the river visited today.

Pierre’s café conversation relies on two pieces of information from different speakers. Lina orders coffee. The server gives both prices. Later the bill gives the total. A player can listen to the relevant lines again before deciding which amount Lina owes. The move from remembering a word to making a decision is deliberate. Whether a learner can use it elsewhere remains an empirical question.

One comparison would keep the pictures, wording, opportunities to respond and feedback constant. One group puts together an album for Lina. The other handles five unrelated photo requests. Later give both groups an unfamiliar shopping errand involving both an item already in a bag and the one still needed. Compare the first item selected and any clarification, blind to group. Keep enjoyment, recall of Lina and success on the errand separate.

## A change of speaker at home

The picture book has a problem that the picture itself cannot settle. The ball could belong to Mum or the baby. Sometimes Mum says where it goes. Sometimes the player asks. A wrong placement brings a correction and a chance to act again. The completed book is visible when Mum checks two pictures. The learner can point at the right one before answering.

> Mum said *Para mí*. Later she asks *¿Para quién es la pelota?* You’re talking **to her**. Can you tell her it’s hers?

Copying her first line gives the ball to the wrong person. The direction of the conversation gives *mí* and *ti* a purpose. Still, a player can choose the only plausible remaining page or guess from the illustration. In the [independent check](PICTURE_BOOK.md), try another object with a new speaker and keep the first question, first answer and actual recipient separate. We do not yet know what transfers.

## An empty bench

Mum sees a toy. She asks if you see it too. You point. She names its location and moves the toys while you look away. The old answer might still be right by chance. It gives you no reliable information about the new location.

Now you have a reason to ask. Mum gives you a short direction. You might find a different toy. She names what you found and where. When you succeed, take another toy and choose a hiding place. You now know something Lina needs. If you direct her under the bench while the toy is on it, she looks under it and reports back. Her next move depends on what you say next.

Try hearing the exchange again with the speakers reversed. On another day, [give directions about different objects](GARDEN.md#will-the-directions-work-somewhere-else). A listener can copy a sound without understanding why the bench was empty. Keep the action, the explanation and the later attempt separate.

## Who missed the first message?

A [picnic decision](https://french-game-beryl.vercel.app/picnic) determines how Sam finds the player’s lost kite. If he took Léo home, he finds it in his car. If he collected two portions, he finds it on that errand. This tells the player that a character had a life between scenes. Starting at [the kite](https://french-game-beryl.vercel.app/picnic/kite) also works.

The player and Sam agree on a meeting. Then the market closes, it rains or Sam’s train changes time. His message can use “the same place” or “the same time” because the player knows the original plan. Lina missed that conversation. Repeating Sam word for word would leave her short of one detail. She needs a destination and a time.

After the player replies, two calendar entries and a map make a misunderstanding visible. The player can change a detail. Where the friends meet determines whether they fly the kite in the garden or show it at the market. The next question for [a partner](KITE.md) is whether the learner can still convey the plan when neither the kite nor the town is present.

## Could someone else collect the book?

The player has already discovered why Lina needs more information than Sam. Now Alex leaves an update. The problem looks different, and the reader has to recognise the same responsibility. A friend is collecting the book and has heard neither message.

For the speaker, “the same place” is clear. For a friend whose only message is *Mejor a las dos, en el mismo lugar*, it leaves out a destination. Try the whole plan. Once a listener has a destination, a short update can be enough. See where the listener would go, decide what to change and compare both attempts. In paired play, let a person decide what they actually heard. In solo play, Noa can recognise only some wordings.

The book exchange has its own opening, including when you arrive from Practice. No picnic or kite completion is required. The short [partner check](EXCHANGE.md) deliberately removes the town’s destination choices. Use it with an unfamiliar plan after a delay if you want to find out whether the earlier story helped.
