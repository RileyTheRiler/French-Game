import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StudySession from './StudySession';
import { VocabularyContext } from '../../context/VocabularyContext';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../context/ProgressContext', () => ({
    useProgress: () => ({ addXP: vi.fn(), addCoins: vi.fn(), updateDailyStat: vi.fn() })
}));
vi.mock('../../context/ToastContext', () => ({ useToast: () => ({ showToast: vi.fn() }) }));

// Mocks
vi.mock('../../utils/SoundManager', () => ({
    default: {
        playFlip: vi.fn(),
        playSuccess: vi.fn(),
        playFailure: vi.fn(),
    },
}));

vi.mock('../../utils/InteractionEffects', () => ({
    triggerShake: vi.fn(),
    triggerConfetti: vi.fn(),
}));

const mockVocabulary = {
    getDueWords: vi.fn(),
    markWordSeen: vi.fn(),
    updateWordProgress: vi.fn(),
    vocabulary: [
        { id: '1', french: 'Bonjour', english: 'Hello', cefr: 'A1', category: 'Greetings' },
        { id: '2', french: 'Chat', english: 'Cat', cefr: 'A1', category: 'Animals' }
    ],
    playWordAudio: vi.fn(),
    preloadAudioForWords: vi.fn(),
    CATEGORIES: { 'Greetings': { name: 'Greetings' }, 'Animals': { name: 'Animals' } }
};

const renderWithContext = (ui) => {
    return render(
        <VocabularyContext.Provider value={mockVocabulary}>
            <MemoryRouter>
                {ui}
            </MemoryRouter>
        </VocabularyContext.Provider>
    );
};

describe('StudySession', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    });

    afterEach(() => vi.restoreAllMocks());

    it('renders empty state when no due words', () => {
        mockVocabulary.getDueWords.mockReturnValue([]);
        renderWithContext(<StudySession />);

        expect(screen.getByText(/All Caught Up!/i)).toBeInTheDocument();
    });

    it('hides the translation and grading controls until the learner flips the card', () => {
        mockVocabulary.getDueWords.mockReturnValue([
            { id: '1', french: 'Bonjour', english: 'Hello', cefr: 'A1' }
        ]);
        renderWithContext(<StudySession />);

        expect(screen.getByText('Bonjour')).toBeInTheDocument();
        expect(screen.getByText('A1 · French')).toBeInTheDocument();
        expect(screen.queryByText('Hello')).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Good' })).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Reveal translation' }));
        expect(screen.getByText('Hello')).toBeVisible();
        fireEvent.click(screen.getByRole('button', { name: 'Hide translation' }));
        expect(screen.queryByText('Hello')).not.toBeInTheDocument();
    });

    it('flips card on click and shows controls', () => {
        mockVocabulary.getDueWords.mockReturnValue([
            { id: '1', french: 'Bonjour', english: 'Hello', cefr: 'A1' }
        ]);
        renderWithContext(<StudySession />);

        const card = screen.getByRole('button', { name: /Reveal translation/i });
        fireEvent.click(card);

        // Check if controls appear
        expect(screen.getByText('Good')).toBeInTheDocument();
        expect(screen.getByText('Again')).toBeInTheDocument();
    });

    it('handles grading and moves to next card', () => {
        mockVocabulary.getDueWords.mockReturnValue([
            { id: '1', french: 'Bonjour', english: 'Hello', cefr: 'A1' },
            { id: '2', french: 'Chat', english: 'Cat', cefr: 'A1' }
        ]);
        renderWithContext(<StudySession />);

        // Flip
        const card = screen.getByRole('button', { name: /Reveal translation/i });
        fireEvent.click(card);

        // Grade Good
        const goodButton = screen.getByText('Good');
        fireEvent.click(goodButton);

        expect(mockVocabulary.updateWordProgress).toHaveBeenCalledWith('1', 'good', { format: 'self' });

        // Should show next card
        expect(screen.getByText('Chat')).toBeInTheDocument();
    });
});
