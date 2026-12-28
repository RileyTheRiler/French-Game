// Examples are complete, playable phrases. ‹…› identifies words in mixed
// notes. Endings and unfinished stems stay in the explanatory text.
import { section, gap, task } from '../learning/lessons/content.js';

export const GRAMMAR_LESSONS = [
    {
        id: 'articles', level: 1, title: 'Articles',
        description: 'Introduce something, then point out the one you mean.',
        sections: [
            section('Which one?', 'When the listener knows which thing you mean, use a definite article. Learn it along with the noun. The plural form works for both genders.', [
                ['le livre', 'the book · masculine'],
                ['la maison', 'the house · feminine'],
                ['les livres', 'the books'],
                ['le café', 'the coffee'],
                ['la boulangerie', 'the bakery']
            ]),
            section('Before a vowel sound', 'In the singular, ‹le› or ‹la› shortens to l’ before a vowel or a silent h. This hides the gender. The h in ‹héros› is also silent, but blocks this shortening. French calls it an aspirated h.', [
                ['l’eau', 'the water · feminine'],
                ['l’hôtel', 'the hotel · masculine'],
                ['le héros', 'the hero'],
                ['les enfants', 'the children · listen for the link between words']
            ]),
            section('Introduce a new thing', 'Use ‹un› for a masculine noun, ‹une› for a feminine noun and often ‹des› for a plural. Compare the first mention of an apple and a later reference to that same apple.', [
                ['un chat', 'a cat'],
                ['une pomme', 'an apple'],
                ['des pommes', 'some apples'],
                ['Je prends une pomme.', 'I take an apple.'],
                ['La pomme est rouge.', 'The apple is red.']
            ])
        ],
        quiz: [
            gap('The cat is sleeping. Supply the definite article.', '___ chat dort.', 'Le', ['La','Les'], '‹Chat› is masculine and singular.'),
            gap('The house is small. Supply the definite article.', '___ maison est petite.', 'La', ['Le','Les'], '‹Maison› is feminine and singular.'),
            gap('Name the school using the definite article and ‹école›.', '___ ouvre à huit heures.', 'L’école', ['Une école','Les écoles'], 'The first sound of ‹école› is a vowel. Join the singular article to the noun with an apostrophe.')
        ],
        transfer: task('bakery','A friend is shopping for you. Ask for an apple, then say that the apple is for your sister.',
            'Je voudrais une pomme. La pomme est pour ma sœur.', 'I’d like an apple. The apple is for my sister.',
            'Does your first sentence introduce the apple? In the next one, ‹la pomme› points back to it. You could also use ‹elle›.')
    },
    {
        id: 'etre_avoir', level: 1, title: 'Being and having',
        description: 'Introduce yourself, tell your age and say how you feel.',
        sections: [
            section('Describe someone', 'Use ‹être› for identity, descriptions and location. The verb changes with the subject. Some endings in written adjectives also depend on whom you describe.', [
                ['Je suis content.', 'I’m happy.'],
                ['Tu es français.', 'You’re French.'],
                ['Elle est grande.', 'She’s tall.'],
                ['Nous sommes amis.', 'We’re friends.'],
                ['Vous êtes prêt.', 'You’re ready. · one man, formal'],
                ['Ils sont ici.', 'They’re here.']
            ]),
            section('What do you have?', 'Use ‹avoir› for possession and many everyday expressions. English sometimes uses “be” for the same idea. Both ‹être› and ‹avoir› also help form past tenses.', [
                ['J’ai un chat.', 'I have a cat.'],
                ['Tu as faim.', 'You’re hungry.'],
                ['Il a vingt ans.', 'He’s twenty.'],
                ['Nous avons le temps.', 'We have time.'],
                ['Vous avez raison.', 'You’re right.'],
                ['Elles ont des enfants.', 'They have children.']
            ]),
            section('Talk about how you feel', 'Use ‹avoir› with age, hunger, thirst and the sensation of heat or cold. Compare ‹je suis ici› for location.', [
                ['J’ai vingt-cinq ans.', 'I’m twenty-five.'],
                ['J’ai faim.', 'I’m hungry.'],
                ['J’ai soif.', 'I’m thirsty.'],
                ['J’ai chaud.', 'I’m hot.'],
                ['J’ai froid.', 'I’m cold.']
            ])
        ],
        quiz: [
            gap('We are here. Use the present of ‹être›.', 'Nous ___ ici.', 'sommes', ['sont','avons'], 'For a location with ‹nous›, use ‹nous sommes›.'),
            gap('She is twenty. Use the present of ‹avoir›.', 'Elle ___ vingt ans.', 'a', ['est','as'], 'French uses ‹avoir› to give someone’s age.'),
            gap('You are thirsty. Supply the present tense.', 'Vous ___ soif.', 'avez', ['êtes','ont'], 'Thirst is expressed with ‹avoir soif›. With ‹vous›, use ‹avez›.')
        ],
        transfer: task('meet','A friend is looking for you. Say you’re at the café and you’re hungry.',
            'Je suis au café et j’ai faim.', 'I’m at the café and I’m hungry.',
            'Check whether your reply gives both a location and a reason to eat. Notice how the verbs differ in ‹je suis› and ‹j’ai›.')
    },
    {
        id: 'er_verbs', level: 2, title: 'Regular -er verbs',
        description: 'Tell someone who is speaking, eating or working.',
        sections: [
            section('Listen for the subject', 'With a regular -er verb like ‹parler›, remove -er and add a present ending. In order, the endings are -e, -es, -e, -ons, -ez and -ent. Several sound alike. Listen to the pronouns.', [
                ['je parle', 'I speak'],
                ['tu parles', 'you speak · one familiar person'],
                ['elle parle', 'she speaks'],
                ['nous parlons', 'we speak'],
                ['vous parlez', 'you speak · formal or plural'],
                ['ils parlent', 'they speak']
            ]),
            section('Keep the soft sound', 'Some spellings change to keep the sound of the stem. In ‹manger› the g sounds like the middle of “measure”. Before -ons, an extra e preserves that sound. In ‹commencer› the c takes a cedilla.', [
                ['Je mange ici.', 'I eat here.'],
                ['Nous mangeons ici.', 'We eat here.'],
                ['Nous commençons demain.', 'We start tomorrow.']
            ]),
            section('An important exception', 'An infinitive ending in -er is a clue. Check the actual verb. ‹Aller› is irregular and many other verbs change their stem.', [
                ['Je travaille à la maison.', 'I work at home.'],
                ['Nous travaillons ensemble.', 'We work together.'],
                ['Je vais au marché.', 'I go to the market.'],
                ['Nous allons au marché.', 'We go to the market.']
            ])
        ],
        quiz: [
            gap('I eat at noon. Use ‹manger› in the present.', 'Je ___ à midi.', 'mange', ['manges','mangeons'], 'With ‹je› the ending is -e.'),
            gap('We eat together. Use ‹manger› in the present.', 'Nous ___ ensemble.', 'mangeons', ['mange','mangez'], 'Keep the e before -ons so the g in ‹mangeons› stays soft.'),
            gap('They eat here. Use ‹manger› in the present.', 'Ils ___ ici.', 'mangent', ['mange','mangeons'], 'The -ent in ‹mangent› is silent. The subject tells you which spelling to use.')
        ],
        transfer: task('restaurant','You’re making dinner plans for a group. Say that you all eat at eight and ask a friend if they eat here too.',
            'Nous mangeons à huit heures. Tu manges ici aussi ?', 'We eat at eight. Do you eat here too?',
            'Check the people and the time. The speaker goes from ‹nous mangeons› to ‹tu manges›. In casual speech ‹on mange› can also mean “we eat”.')
    },
    {
        id: 'questions', level: 2, title: 'Asking questions',
        description: 'Ask the time, check a detail and choose a register.',
        sections: [
            section('Use your voice', 'In conversation, you can often keep the word order of a statement and use intonation to ask a question. Listen to the two examples. The spelling changes only at the end.', [
                ['Tu parles français.', 'You speak French.'],
                ['Tu parles français ?', 'Do you speak French?']
            ]),
            section('Signal a question', 'Put ‹est-ce que› before a statement to form a yes-or-no question. In a more formal style, you can switch the verb and subject pronoun. Join the inverted pair with a hyphen.', [
                ['Est-ce que tu parles français ?', 'Do you speak French?'],
                ['Est-ce que vous avez l’heure ?', 'Do you have the time?'],
                ['Parlez-vous français ?', 'Do you speak French? · formal or plural'],
                ['Avez-vous des questions ?', 'Do you have any questions?']
            ]),
            section('Ask for the missing detail', 'Choose the information you need. ‹Quoi› often follows a verb or a preposition. At the start of many questions, you’ll hear ‹qu’est-ce que›.', [
                ['Qui ?', 'Who?'],
                ['Quoi ?', 'What?'],
                ['Où ?', 'Where?'],
                ['Quand ?', 'When?'],
                ['Pourquoi ?', 'Why?'],
                ['Comment ?', 'How?'],
                ['Combien ?', 'How much or how many?']
            ])
        ],
        quiz: [
            gap('Ask where the station is. Use one question word.', '___ est la gare ?', 'Où', ['Quand','Comment'], 'You need a location. ‹Où› is “where”. The accent distinguishes it from ‹ou›, meaning “or”.'),
            gap('Ask why the station is closed. Use one question word.', '___ est-ce que la gare est fermée ?', 'Pourquoi', ['Qui','Combien'], 'Ask for the reason with ‹pourquoi›.'),
            gap('Ask a formal yes-or-no question by inverting ‹vous avez›.', '___ un billet ?', 'Avez-vous', ['Vous avez','Est-ce que vous avez'], 'All three wordings can ask the question. Inversion puts the verb first and joins the pronoun with a hyphen.')
        ],
        transfer: task('directions','You’re new in town. Ask a passer-by where the market is and whether it is open today.',
            'Où est le marché ? Est-ce qu’il est ouvert aujourd’hui ?', 'Where is the market? Is it open today?',
            'Does your listener know to give a place and opening information? One question asks for a detail. The other can be answered with ‹oui› or ‹non›.')
    }
];

export const getLessonById = id => GRAMMAR_LESSONS.find(lesson => lesson.id === id);
export const getLessonsByLevel = level => GRAMMAR_LESSONS.filter(lesson => lesson.level <= level);
