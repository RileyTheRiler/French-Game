import { buildTiles } from '../../systems/ExerciseGenerator.js';

export function chapterDeck(stop) {
    return stop.turns.map(turn => ({
        ...buildTiles({
            id:'pierre-'+turn.id,
            french:turn.targetSentence,
            english:turn.translation,
            category:'conversation'
        }),
        turn
    }));
}

export function cluesFor(stop) {
    return stop.recall.evidence.map(id=>stop.turns.find(turn=>turn.id===id));
}
