# Which French fits here?

Try [Dialect tours](https://french-game-beryl.vercel.app/real-world/dialects?group=belgium) or [Slang & verlan](https://french-game-beryl.vercel.app/real-world/slang?group=texting). Both are optional parts of the French collection. The 39 short exchanges ask the learner to keep the speaker’s meaning while changing the wording. A cashier handing back money gives a different clue from a shopper making a request.

## What was checked

On 28 December 2026 we looked up the relevant headwords and senses in two downloadable references.

- **F** refers to [Verbarium’s French dictionary](https://github.com/verbarium/french-dictionary/tree/97d24b8d0dfe415a401a36054a2170724c8ade12). The `data/lemmas.csv.gz` file gives French definitions, parts of speech, IPA and some regional and register labels. For words with several senses we checked the definitions beyond the first one.
- **E** refers to [Nospiel’s French–English dictionary data](https://github.com/Nospiel-code/french-dictionary-data/tree/9c4d0f1bfce803e6ee47bd4e80f9ff71f40fcd8c). The `dictionary.jsonl` file gives translations and some alternate spellings and labels.

Both draw on Wiktionary. Shared origins limit how much agreement between these resources tells us. The game contains original situations, paraphrases and teaching notes. The table records the basis for the chosen senses. We have no representative survey of what people in a given place or age group say. The named places set the scene. The tone advice is an editorial judgment that needs feedback from speakers.

## Places

| Scene | Lookup | Why this answer fits |
| --- | --- | --- |
| Québec | F · *char* (noun), *magasiner*. E · *magasiner*, *tiguidou* | The speaker travels by car, goes shopping or approves of a plan. The noun also has other senses. |
| Marseille | F · *peuchère*, *fada*, *dégun* (indefinite pronoun). E · *peuchère*, *dégun* | The missed bus cues sympathy. The driver prompts a criticism of risk. In the party example nobody came. The noun reading of *dégun* can be insulting. |
| Belgium | F · *septante*, *nonante* (numerals). E · *s’il vous plaît* (phrase) | The first two mean 70 and 90. The cashier is handing something over. Without the gesture, the ordinary “please” reading would be plausible too. |
| Switzerland | F · *huitante* (numeral), *natel*. E · *huitante*, *natel* | 80 guests and a mobile phone. Avoid inferring uniform usage throughout a country or an age group. |
| Senegal | F · *essencerie*, *thiéboudiène*, *bissap*. E · *essencerie* | The first reference gives a broad African label for a place to buy fuel and a Senegalese label for a rice and fish dish. Ordering a glass points to the drink sense of *bissap*. These are stories set in Dakar, with no claim of exclusive use there. |

The old Senegal card asked learners to equate *Tu dures trop !* with being slow and described this as transitive usage. The sentence supplied no direct object. F records the sense of having been in a place a long time in parts of Africa. E gives the ordinary “last” sense. Neither lookup settles the earlier claim. We kept *durer* as an unscored comparison under **How we chose these examples**. That is a limit of our sources and leaves the original expression open for review.

## Messages between friends

| Group | Lookup | Why this answer fits |
| --- | --- | --- |
| Verlan | F · *cimer* (interjection), *ouf* (adjective), *meuf*, *keuf*, *teuf*, *relou*, *chanmé*, *chelou*. E · *meuf*, *chanmé* | Distinguish the thank-you from the unrelated verb *cimer*. A date supplies the girlfriend reading. A compliment about shoes needs a positive paraphrase. Reversing syllables alone would give a misleading answer. |
| Text messages | F · *mdr*, *slt*, *jpp*, *tkt*, *oklm*. E · *A+*, *à plus*, *MDR*, *JPP* | Show the code as typed. The expansion models one way to express the idea aloud. Speakers can also read initials as letters. A funny video explains one use of *JPP*, which can also signal exhaustion. |
| Casual speech | F · *fric*, *kiffer*, *vénère*, *mec*, *bagnole*, *bosser*, *bouffer*. E · *kiffer* | The concert suggests liking a song. A weekend invitation provides a reason to mention work. An informal word can sound blunt outside a familiar setting. |
| Expressions | E · *poser un lapin*, *avoir le seum*, *raconter des salades*, *ça marche*. F · *lapin*, *seum*, *salade* | Use the missed date, frustration, disbelief or agreement to choose the right reading. The meeting time makes agreement more likely than a comment on whether a device works. |

## What remains open

- The [voice](SPEECH.md) supplies a single synthetic model. It does not imitate people from the locations in these stories. We reviewed the letter mappings and synthesis inputs, including *thiéboudiène* and the /z/ in *quatre-vingts euros*. A regional pronunciation or a preferred spelling can differ.
- The result counts first selections from three options. An expansion or model opened before choosing has its own count. There is no proficiency estimate. A person can recognise the closest wording and still struggle to produce it.
- A practical check would ask speakers from several communities to paraphrase each message, rate familiarity and specify whom they would say it to. Keep valid alternatives. Revisit any question with two plausible answers. For a transfer test, change the recipient, supply a fresh scenario and have the learner respond without the options. See [the evaluation proposal](LEARNING_EVIDENCE.md).
