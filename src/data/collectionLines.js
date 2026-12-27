import { sceneLines } from './scene.js';
import { VIDEO_CONTENT } from './videoContent.js';
import { MEDIA_CLIPS } from './mediaClips.js';
import { GRAMMAR_DRILLS, GRAMMAR_TIPS, grammarExamples } from './grammar.js';
import { errorPuzzle, sentences } from '../systems/ExerciseGenerator.js';
import { corrections } from './frenchPhrases.js';
import { wordPattern } from '../pronunciation/tokenize.js';
import { ACCENT_CHARACTERS, TRACE_WORDS } from './tracing.js';
// Used by the offline generator and coverage checks. Keep the individual
// French activities lazy-loaded at runtime.
import { passageText } from './passage.js';
import { BRANCHING_STORIES } from './branchingStories.js';
import { GRADED_READERS, READER_CATEGORIES } from './gradedReaders.js';
import { CULTURE_ARTICLES } from './cultureData.js';
import { vocabularyList } from './vocabulary.js';

export function collectionLines() {
    return [
        ...vocabularyList.map((word) => word.example?.french),
        ...CULTURE_ARTICLES.flatMap((article) =>
            [...article.highlights, article.model].map((item) => item.french)
        ),
        ...GRADED_READERS.flatMap((book) => [
            book.title,
            passageText(book.content),
            ...book.comprehension.flatMap((quiz) => [quiz.question, ...quiz.options])
        ]),
        ...BRANCHING_STORIES.flatMap((story) => [
            story.title,
            ...Object.values(story.nodes).flatMap((node) => [
                node.title,
                node.question,
                ...(node.options ?? []),
                node.content && passageText(node.content),
                ...(node.choices ?? []).map((choice) => choice.text)
            ])
        ]),
        ...READER_CATEGORIES.map((category) => category.name),
        ...BRANCHING_STORIES.flatMap((story) =>
            Object.values(story.nodes)
                .map((node) => node.speaker)
                .filter((speaker) => speaker !== 'Narrator')
        )
    ].filter(Boolean);
}

export const immersionLines = () => sceneLines([...VIDEO_CONTENT, ...MEDIA_CLIPS]);

export function tracingLines() {
    return [...ACCENT_CHARACTERS.map((item) => item.example), ...TRACE_WORDS.map((item) => item.word)];
}

// Only complete, correct sentences are played as models. Individual terms
// from other choices can still be inspected. Never synthesize learner text.
const quotedTerms = text => [...text.matchAll(/“([^”]+)”/g)]
    .map(match=>match[1]).filter(word=>!word.endsWith('’'));

export function sentenceLines() {
    return [
        ...sentences.flatMap(item=>[item.french,...Object.values(item.words).map(slot=>slot.french)]),
        ...corrections.map(row=>errorPuzzle(row).correctSentence),
        ...GRAMMAR_DRILLS.flatMap(drill=>{
            const [model,,why]=grammarExamples[drill.id];
            return [model,...quotedTerms(why),...drill.options.flatMap(choice=>choice.match(wordPattern)||[])];
        }),
        ...GRAMMAR_TIPS.flatMap(tip=>[
            ...[tip.content,tip.whyItMatters,tip.memoryTrick,...tip.commonMistakes].flatMap(quotedTerms),
            ...tip.examples.flatMap(item=>[item.correct,...quotedTerms(item.reason)])
        ])
    ];
}
