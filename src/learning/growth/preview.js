import { growthScene } from './content.js';
import { moves, lineFor } from './moves.js';

// The same situation can draw attention to different words in each language.
// The examples are written for scenes, not milestones for real children.
// For the earliest moves, the voice is a caregiver and the child can act.
const examples={
    reach:[
        'Someone is asking about the ball. Can you find it?',
        ['ballon','The last word names the toy. You can answer by pointing.'],
        ['pelota','The last word names the toy. You can answer by pointing.']
    ],
    crawl:[
        'Someone wants you to come closer. Which word tells you where?',
        ['ici','The second word points to the speaker’s location.'],
        ['aquí','The last word points to the speaker’s location.']
    ],
    stand:[
        'Someone is inviting you to stand up. Listen for a one-word cue.',
        ['debout','This word can mean “standing” or be an invitation to get up.'],
        ['arriba','A word meaning “up” is enough to encourage the child here.']
    ],
    hello:[
        'Dad is by the bakery. Call him over with one word.',
        ['papa','The whole message is a name. Your voice helps make it a call.'],
        ['papá','Stress the second syllable to call Dad.']
    ],
    more:[
        'You spot your teddy. Tell Dad it’s yours.',
        ['mon','Put the word for “my” before the toy. This form goes with the masculine noun here.'],
        ['mi','Put the word for “my” before the name of the toy.']
    ],
    'my-turn':[
        'Lina has the ball. Tell her you want it.',
        ['je veux','Use a separate word for “I” before the verb.'],
        ['quiero','The verb ending tells Lina you mean “I”. You can include the subject for emphasis.']
    ],
    where:[
        'The ball has rolled away. Ask Lina where it is.',
        ['où','In this spoken question, “where” comes after the verb. The speaker names the ball at the end.'],
        ['dónde','“Where” opens the question. The next word asks about location.']
    ],
    why:[
        'There’s water on the path. Tell a friend why you’re jumping.',
        ['parce qu’il','The word for “because” loses its last vowel before the next word.'],
        ['porque','Link your action to its cause with one word meaning “because”.']
    ],
    yesterday:[
        'Tell Lina about two things you did when you packed the bread.',
        ['pris mis','Both past actions use a helping verb before the part that names the action.'],
        ['tomé guardé','The accented final syllables mark two completed actions by the speaker.']
    ],
    list:[
        'Say you’re bringing three apples to the picnic.',
        ['trois pommes','The number comes before the noun. Listen for the final letters you can see but can’t hear.'],
        ['tres manzanas','The number comes before the noun. Listen for the plural ending on the fruit.']
    ],
    directions:[
        'Tell your friend to cross the market, then follow the path.',
        ['traverse suis','Two commands, in the order your friend needs to follow them.'],
        ['cruza sigue','Two commands for one person you know well.']
    ],
    promise:[
        'Tell a friend what Lina said about waiting here.',
        ['attendrait','Lina was talking about the future. Reporting her words later changes “will” to “would”.'],
        ['esperaría','The ending tells the listener that the wait was still in the future when Lina spoke.']
    ],
    plans:[
        'Offer to go by bike if your friend wants to.',
        ['veux ira','A present condition comes first, then a plan for the future.'],
        ['quieres iremos','The present verb addresses your friend. The future verb includes both of you.']
    ],
    bargain:[
        'You live at opposite ends of town. Suggest meeting halfway.',
        ['pourrait','A word meaning “could” leaves room for your friend to suggest something else.'],
        ['podríamos','This form of “we could” invites a suggestion in return.']
    ],
    permission:[
        'Politely ask a ticket agent to reserve six seats for your group.',
        ['pourriez-vous','Putting the polite form for “you” after the verb makes a formal question here.'],
        ['podría','This polite request can address one ticket agent using the formal form of “you”.']
    ],
    studio:[
        'Explain that you’ll take the tram so everyone arrives together.',
        ['pour que','These words introduce a purpose. What follows uses the subjunctive.'],
        ['para que','These words introduce a purpose. The next verb is in the subjunctive.']
    ],
    pitch:[
        'Say you’ll travel together even if the tram is full.',
        ['même si','Give the possible obstacle first, then explain what you will still do.'],
        ['aunque esté','The subjunctive here leaves it open whether the tram will be full.']
    ],
    hearing:[
        'Check that the residents want to avoid the town centre.',
        ['si compris','Make room for a correction before you restate the residents’ concern.'],
        ['si entendí','Make room for a correction before you restate the residents’ concern.']
    ],
    agreement:[
        'Agree to the delivery on the condition that the street is clear.',
        ['condition soit','The condition introduces a subjunctive verb. Delivery still depends on the street.'],
        ['tal esté','The condition introduces a subjunctive verb. Delivery still depends on the street.']
    ],
    coach:[
        'Invite a newcomer to explore the garden with you. Leave the choice to them.',
        ['si veux','Open with “if you like”. The other person can decline.'],
        ['si quieres','Open with “if you like”. The other person can decline.']
    ],
    closing:[
        'Hand over the kite. Tell a younger friend it’s their turn to fly.',
        ['envol','Taking flight can also mean starting out on your own.'],
        ['alzar vuelo','The image of taking flight works for both the kite and the new learner.']
    ]
};

export function previewLine(lang,id) {
    // Use the scene's request and question as a pair, so the same toy
    // returns as the character starts to ask for information.
    const index=id==='my-turn'?2:id==='where'?1:null;
    let text,meaning;
    if (index===null) [text,meaning]=lineFor(id,lang);
    else ({answer:text,meaning}=growthScene(lang,id).turns[index]);
    const entry=examples[id];
    const [pattern,note]=entry[lang==='fr'?1:2];
    return {text,meaning,task:entry[0],focus:pattern.split(' '),note};
}

export const previewLines=lang=>moves.map(({id})=>previewLine(lang,id).text);
