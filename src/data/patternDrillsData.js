// Pattern Drills data and utilities
// Structured grammar exercises for analytical learners

import { VERB_DATA, PRONOUNS, TENSES, verbForm } from './verbData.js';
import { shuffle } from '../learning/model.js';

// Noun-adjective agreement data
export const AGREEMENT_RULES = [
    {
        id: 'adj-gender',
        rule: 'Adjectives agree in gender with the noun they modify',
        description: 'Many feminine forms add e. Others change their ending, as in beau and belle.',
        examples: [
            { noun: 'le garçon', adjective: 'petit', result: 'le petit garçon' },
            { noun: 'la fille', adjective: 'petite', result: 'la petite fille' }
        ]
    },
    {
        id: 'adj-number',
        rule: 'Adjectives agree in number with the noun they modify',
        description: 'Many plurals add s. A masculine form that already ends in s or x keeps that spelling.',
        examples: [
            { noun: 'le chat', adjective: 'noir', result: 'le chat noir' },
            { noun: 'les chats', adjective: 'noirs', result: 'les chats noirs' }
        ]
    },
    {
        id: 'adj-position',
        rule: 'Most adjectives come after the noun',
        description: 'Some common short adjectives come before the noun. Placement can change their meaning.',
        examples: [
            { noun: 'une maison', adjective: 'grande', result: 'une grande maison' },
            { noun: 'un livre', adjective: 'intéressant', result: 'un livre intéressant' }
        ]
    }
];

// Common adjectives for agreement practice
export const ADJECTIVES = [
    { masculine: 'petit', feminine: 'petite', meaning: 'small' },
    { masculine: 'grand', feminine: 'grande', meaning: 'big/tall' },
    { masculine: 'nouveau', feminine: 'nouvelle', meaning: 'new' },
    { masculine: 'vieux', feminine: 'vieille', meaning: 'old' },
    { masculine: 'beau', feminine: 'belle', meaning: 'beautiful' },
    { masculine: 'bon', feminine: 'bonne', meaning: 'good' },
    { masculine: 'mauvais', feminine: 'mauvaise', meaning: 'bad' },
    { masculine: 'joli', feminine: 'jolie', meaning: 'pretty' },
    { masculine: 'heureux', feminine: 'heureuse', meaning: 'happy' },
    { masculine: 'premier', feminine: 'première', meaning: 'first' },
    { masculine: 'dernier', feminine: 'dernière', meaning: 'last' },
    { masculine: 'jeune', feminine: 'jeune', meaning: 'young' },
    { masculine: 'français', feminine: 'française', meaning: 'French' },
    { masculine: 'américain', feminine: 'américaine', meaning: 'American' },
    { masculine: 'intelligent', feminine: 'intelligente', meaning: 'intelligent' }
];

// Nouns for agreement practice
export const NOUNS_FOR_AGREEMENT = [
    { french: 'garçon', english: 'boy', gender: 'm', article: 'le' },
    { french: 'fille', english: 'girl', gender: 'f', article: 'la' },
    { french: 'homme', english: 'man', gender: 'm', article: "l'" },
    { french: 'femme', english: 'woman', gender: 'f', article: 'la' },
    { french: 'chat', english: 'cat', gender: 'm', article: 'le' },
    { french: 'chien', english: 'dog', gender: 'm', article: 'le' },
    { french: 'maison', english: 'house', gender: 'f', article: 'la' },
    { french: 'voiture', english: 'car', gender: 'f', article: 'la' },
    { french: 'livre', english: 'book', gender: 'm', article: 'le' },
    { french: 'table', english: 'table', gender: 'f', article: 'la' }
];

// Exercise types
export const DRILL_TYPES = {
    CONJUGATION_TABLE: 'conjugation_table',
    AGREEMENT_MATCHING: 'agreement_matching',
    PATTERN_COMPLETION: 'pattern_completion'
};

// Pair the adjectives with natural examples. Keep position, elision and
// masculine forms before vowels explicit so the answer teaches a whole phrase.
const pairings = [
    ['petit', 'garçon', 'fille'],
    ['grand', 'chien', 'maison'],
    ['nouveau', 'livre', 'voiture'],
    ['vieux', 'chien', 'table'],
    ['beau', 'livre', 'maison'],
    ['bon', 'livre', 'voiture'],
    ['mauvais', 'livre', 'voiture'],
    ['joli', 'chat', 'maison'],
    ['heureux', 'garçon', 'femme', true],
    ['premier', 'livre', 'maison'],
    ['dernier', 'livre', 'table'],
    ['jeune', 'homme', 'femme'],
    ['français', 'livre', 'voiture', true],
    ['américain', 'homme', 'femme', true],
    ['intelligent', 'chien', 'fille', true]
];

function agreement(adjectiveId, nounId, after = false, beforeVowel) {
    const noun = NOUNS_FOR_AGREEMENT.find((item) => item.french === nounId);
    const adjective = ADJECTIVES.find((item) => item.masculine === adjectiveId);
    const feminine = noun.gender === 'f';
    const form = feminine ? adjective.feminine : adjective.masculine;
    const correctAnswer = beforeVowel || form;
    const other = feminine ? adjective.masculine : adjective.feminine;
    const fullNoun = noun.article + (noun.article === "l'" ? '' : ' ') + noun.french;
    const article = feminine ? 'la' : 'le';
    const phrase = after ? fullNoun + ' ' + form : [article, correctAnswer, noun.french].join(' ');
    const reason = beforeVowel
        ? 'Homme begins with a silent h. Use ' + beforeVowel + ' before this masculine singular noun.'
        : other === form
          ? 'Jeune has the same singular spelling for either gender. The plural adds s.'
          : 'Use the ' + (feminine ? 'feminine' : 'masculine') + ' singular form ' + form + '.';
    return {
        type: DRILL_TYPES.AGREEMENT_MATCHING,
        noun: { ...noun, fullNoun: fullNoun.replace("'", '’') },
        adjective,
        correctAnswer,
        phrase: phrase.replace("'", '’'),
        options: beforeVowel ? [beforeVowel, form, other] : [form, other === form ? form + 's' : other],
        explanation:
            reason +
            (after ? ' Here the adjective follows the noun.' : ' Here the adjective comes before the noun.')
    };
}

export const agreementExamples = [
    ...pairings.flatMap(([adjective, masculine, feminine, after]) => [
        agreement(adjective, masculine, after),
        agreement(adjective, feminine, after)
    ]),
    agreement('beau', 'homme', false, 'bel'),
    agreement('vieux', 'homme', false, 'vieil'),
    agreement('nouveau', 'homme', false, 'nouvel')
];

export function agreementLines() {
    return agreementExamples.flatMap(({ noun, phrase, options }) => [noun.fullNoun, phrase, ...options]);
}

const tables = VERB_DATA.flatMap((verb) => TENSES.map((tense) => [verb, tense]));
const patterns = VERB_DATA.filter((verb) => verb.group === 1 || verb.group === 2).flatMap((verb) =>
    PRONOUNS.map((subject) => [verb, subject])
);
const choose = (values) => values[Math.floor(Math.random() * values.length)];

function table(verb, tense, count) {
    const blanks = new Set(shuffle(PRONOUNS).slice(0, Math.min(6, Math.max(1, count))));
    const cells = PRONOUNS.map((pronoun) => {
        const correctAnswer = verb.conjugations[tense.id][pronoun];
        return { pronoun, ...verbForm(pronoun, correctAnswer), correctAnswer, isBlank: blanks.has(pronoun) };
    });
    return {
        type: DRILL_TYPES.CONJUGATION_TABLE,
        verb: verb.infinitive,
        translation: verb.translation,
        tense: tense.id,
        tenseName: tense.label,
        cells,
        totalBlanks: blanks.size
    };
}

function pattern(verb, targetPronoun) {
    const conjugations = verb.conjugations.present;
    const correctAnswer = conjugations[targetPronoun];
    const alternatives = [...new Set(Object.values(conjugations))].filter((form) => form !== correctAnswer);
    return {
        type: DRILL_TYPES.PATTERN_COMPLETION,
        verb: verb.infinitive,
        translation: verb.translation,
        group: verb.group,
        tense: 'present',
        pattern: PRONOUNS.map((pronoun) => ({
            pronoun,
            ...verbForm(pronoun, conjugations[pronoun]),
            conjugation: conjugations[pronoun],
            isHidden: pronoun === targetPronoun
        })),
        targetPronoun,
        correctAnswer,
        options: shuffle([correctAnswer, ...shuffle(alternatives).slice(0, 2)]),
        hint:
            verb.group === 1
                ? 'For aimer, singular endings are e, es, e. The plural endings are ons, ez, ent.'
                : 'For finir, singular endings are is, is, it. Look for iss in the plural forms.'
    };
}

function matching(exercise) {
    return { ...exercise, options: shuffle(exercise.options) };
}
const blankCount = (difficulty) => Math.floor(difficulty / 15) + 1;

export function generateConjugationExercise(
    verbInfinitive = null,
    tense = null,
    blanksCount = null,
    difficulty = 25
) {
    const verb = verbInfinitive ? VERB_DATA.find((item) => item.infinitive === verbInfinitive) : choose(VERB_DATA);
    const time = tense ? TENSES.find((item) => item.id === tense) : choose(TENSES);
    return verb && time ? table(verb, time, blanksCount ?? blankCount(difficulty)) : null;
}
export function generateAgreementExercise() {
    return matching(choose(agreementExamples));
}
export function generatePatternCompletionExercise() {
    return pattern(...choose(patterns));
}

// Draw without replacement. Every three mixed tasks include one of each kind.
export function generateDrillSession(count = 10, difficulty = 25, kind = 'all') {
    const decks = {
        [DRILL_TYPES.CONJUGATION_TABLE]: {
            source: tables,
            create: ([verb, tense]) => table(verb, tense, blankCount(difficulty))
        },
        [DRILL_TYPES.AGREEMENT_MATCHING]: { source: agreementExamples, create: matching },
        [DRILL_TYPES.PATTERN_COMPLETION]: { source: patterns, create: ([verb, pronoun]) => pattern(verb, pronoun) }
    };
    const kinds = kind === 'all' ? shuffle(Object.keys(decks)) : [kind];
    return Array.from({ length: count }, (_, i) => {
        const deck = decks[kinds[i % kinds.length]];
        if (!deck.remaining?.length) deck.remaining = shuffle(deck.source);
        return deck.create(deck.remaining.pop());
    });
}

export default {
    AGREEMENT_RULES,
    ADJECTIVES,
    NOUNS_FOR_AGREEMENT,
    DRILL_TYPES,
    generateConjugationExercise,
    generateAgreementExercise,
    generatePatternCompletionExercise,
    generateDrillSession
};
