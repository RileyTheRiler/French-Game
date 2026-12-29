import first from './firstReports.json';
import later from './laterReports.json';
import preview from './previewReports.json';
import garden from '../garden/locationReports.json';

// These are group observations. Never feed an age, frequency or expected
// sentence length back into placement, unlocks or practice recommendations.
export function ageNote(lang,id) {
    const {reports:n,items:{ball}}=first[lang];
    const {reports:total,items:words}=later[lang];
    const {early,items,cues}=preview[lang];
    const fr=lang==='fr';
    const tally=(count,month)=>count[month]+' of '+total[month];
    const source=fr?'France French':'Mexican Spanish';
    function counts(finding,limit) {
        return {source,finding,limit};
    }
    function choice(finding) {
        return {finding,limit:'The age sets the scene. A person can use this language at many ages.'};
    }
    switch (id) {
    case 'reach':
        return counts(
            `At 12 months, ${ball.understood} of ${n} caregiver reports marked “ball” as understood. ${ball.said} also marked it as said.`,
            'A child can respond to someone before saying the word. We chose the movement for this story. The forms asked about words.');
    case 'crawl':
        return fr?choice('The speaker points to a place nearby and invites the baby over. We chose a familiar call that the baby can answer by moving closer.'):
            counts(
                `At 12 months, ${cues.here.understood} of ${n} reports marked “here” as understood and ${cues.here.said} marked it as said.`,
                'The invitation adds a verb. The checklist entry can’t tell us who would follow the whole instruction.');
    case 'stand':
        return fr?choice('The family uses a single word to encourage the baby. Pulling up is one possible response. The baby can join in without repeating the word.'):
            counts(
                `At 12 months, ${cues.up.understood} of ${n} reports marked “up” as understood and ${cues.up.said} marked it as said.`,
                'The forms asked about a word. They don’t tell us whether a baby could pull up to stand.');
    case 'hello':
        return counts(
            `At 12 months, ${early.understood} of ${n} reports marked “Dad” as understood and ${early.said} marked it as said. At 18 months, ${tally(items.dad.said,18)} marked it as said.`,
            (fr?'':'The younger checklist accepts two forms of the name. ')+'These are separate groups. We don’t know when a particular child first called Dad.');
    case 'more':
        return counts(
            `The teddy’s name was marked as said on ${tally(words.bear.said,18)} reports at 18 months and ${tally(words.bear.said,24)} at 24 months.`,
            'The groups differ. The counts cover the name of the toy. We added “my” to make it a two-word message.');
    case 'my-turn':
        return counts(
            `At 24 months, ${tally(words.ball.withVerb,24)} checklists marked both “ball” and “to want” as said. At 30 months, the figure was ${tally(words.ball.withVerb,30)}.`,
            'The words were reported separately. We wrote the request and chose how to express “I”.');
    case 'where':
        return counts(
            `At 30 months, ${tally(garden[lang].items.ball.withQuestion,30)} reports marked both “ball” and “where” as said.`,
            'That sample is younger than this character. Knowing both words leaves open how a child asks a question or puts the words in order.');
    case 'why':
        return fr?counts(
            `At 30 months, ${tally(items.why.withBecause,30)} reports marked both “why” and “because” as said.`,
            'A checklist can’t show how a child explains an event. Here the character uses a reason to explain a jump.'):
            counts(
                `At 30 months, ${tally(items.why.said,30)} reports marked the question “why” as said.`,
                'This checklist has no separate entry for the answer word “because”. The character uses that word to explain a jump.');
    case 'yesterday':
        return counts(
            `At 30 months, ${tally(items.and.withYesterday,30)} reports marked both “and” and “yesterday” as said.`,
            'Neither mark tells us whether a child can connect two past actions. The story uses “and” and two past verbs.');
    case 'list':
        return counts(
            `At 30 months, ${tally(words.apple.said,30)} reports already marked “apple” as said.`,
            'Buying the right number of apples adds a new responsibility. These forms measured the fruit name.');
    case 'directions':
        return counts(
            `At 30 months, ${tally(items.later.said,30)} reports marked a time word meaning “${fr?'after':'then'}” as said.`,
            'Here a friend has to follow two directions in the right order. We gave the character a map for the school years.');
    case 'promise':
        return choice('You can travel on your own in the neighbourhood now. Lina is waiting for someone else, so your friend needs you to pass on her promise.');
    case 'plans':
        return fr?counts(
            `At 30 months, ${tally(items.if.said,30)} reports already marked the connecting word “if” as said.`,
            'The form doesn’t tell us how children build conditions. Here friends can take the bikes out and decide together.'):
            choice('Being allowed out on a bicycle gives the character a new decision. Let your friend choose whether you ride together.');
    case 'bargain':
        return choice('Friends can now cross town on their own. Suggest a place that works for both of you, while leaving room for a different idea.');
    case 'permission':
        return choice('Travelling with friends puts you in charge of the tickets. The task changes because you’re speaking to an agent instead of a friend.');
    case 'studio':
    case 'pitch':
        return choice('The character can organise a team trip. Speak for the group and explain the choice, even when a plan may be difficult.');
    case 'hearing':
    case 'agreement':
        return choice('The festival now depends on your decisions. Check that you’ve understood other residents before agreeing to a delivery.');
    case 'coach':
    case 'closing':
        return choice('In the playroom, someone helped you try something new. Now it’s your turn to offer that help and let someone else lead.');
    default:
        throw new Error('The selected moment needs an age note');
    }
}
