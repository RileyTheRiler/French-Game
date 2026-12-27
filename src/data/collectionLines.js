import { sceneLines } from './scene.js';
import { VIDEO_CONTENT } from './videoContent.js';
import { MEDIA_CLIPS } from './mediaClips.js';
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
