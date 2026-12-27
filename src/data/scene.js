// Line numbers in the authoring tables start at one. A question points to
// the exact turn that supports its answer, so a retry can replay the clue.
export function scene({ cast, lines, checks, terms, ...details }) {
    const transcript = lines.map(([speaker, text, english, cue], i) => ({
        id: i + 1,
        speaker,
        text,
        english,
        cue
    }));
    const comprehensionQuestions = checks.map(([question, options, correctIndex, line, clue]) => ({
        question,
        options,
        correctIndex,
        correctAnswer: options[correctIndex],
        line,
        clue
    }));
    const vocabulary = terms.map(([text, english]) => ({ text, english }));
    return {
        lang: 'fr',
        ...details,
        cast,
        transcript,
        vocabulary,
        vocabularyHighlights: vocabulary.map((v) => v.text),
        comprehensionQuestions
    };
}

export function sceneLines(scenes) {
    return scenes.flatMap((item) => [
        item.titleLocal,
        ...item.transcript.map((turn) => turn.text),
        ...item.vocabularyHighlights,
        ...item.comprehensionQuestions.flatMap((q) => [q.question, ...q.options])
    ]);
}
