import { BookPlus, Check } from 'lucide-react';
import { useVocabulary } from '../../context/VocabularyContext';
import { readingTerm, reviewState } from '../../utils/reviewWords';

export default function ReviewWordAction({ word, gloss, context, offset, chapterId }) {
    const { scheduleWord, findReviewWord } = useVocabulary();
    const entry = readingTerm(word, gloss);
    const card = findReviewWord(entry.french);
    const state = reviewState(card, undefined, true);
    const saved = Boolean(state);
    const note = state === 'due' ? 'Due for review' : state === 'active' ? 'In review' : 'Snoozed';
    return <button type="button" className="lib-save" aria-disabled={!!saved}
        onClick={() => {
            if (!saved) scheduleWord({ ...entry, chapterId, context, offset });
        }}>
        {saved ? <Check size={18} aria-hidden="true"/> : <BookPlus size={18} aria-hidden="true"/>}
        <span aria-live="polite">{saved ? note : 'Add to SRS'}</span>
        {entry.french !== word && <span lang="fr">{entry.french}</span>}
    </button>;
}
