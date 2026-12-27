import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import FallingWordsGame from './FallingWordsGame';
import { VocabularyContext } from '../../context/VocabularyContext';
import { ProgressContext } from '../../context/ProgressContext';
import { MemoryRouter } from 'react-router-dom';
import '../../i18n';

// Mocks
vi.mock('../../utils/SoundManager', () => ({
    default: {
        init: vi.fn(),
        playMatch: vi.fn(),
        playMiss: vi.fn(),
        playGameOver: vi.fn(),
        playLevelUp: vi.fn(),
    },
}));

const mockVocabulary = {
    getPracticeQueue: () => mockVocabulary.getWeightedPracticeWords() || mockVocabulary.vocabulary,
    markWordSeen: vi.fn(),
    updateWordProgress: vi.fn(),
    getWeightedPracticeWords: vi.fn(),
    vocabulary: [
        { id: '1', french: 'Chat', english: 'Cat' },
        { id: '2', french: 'Chien', english: 'Dog' }
    ]
};

const mockProgress = {
    globalDifficulty: 50,
    setModeDifficulty: vi.fn(), recordCategoryPerformance: vi.fn(),
    addXP: vi.fn(), addCoins: vi.fn(), updateDailyStat: vi.fn(), incrementStat: vi.fn(),
    logWordAttempt: vi.fn(),
    difficultySettings: {
        globalMultiplier: 1.0,
        showHints: false
    }
};

const renderWithContext = (ui) => {
    return render(
        <ProgressContext.Provider value={mockProgress}>
            <VocabularyContext.Provider value={mockVocabulary}>
                <MemoryRouter>
                    {ui}
                </MemoryRouter>
            </VocabularyContext.Provider>
        </ProgressContext.Provider>
    );
};

describe('FallingWordsGame', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.clearAllMocks();
        // Mock requestAnimationFrame
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => setTimeout(() => cb(performance.now()), 16));
        vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(id => clearTimeout(id));
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it('renders game title and initial state', () => {
        mockVocabulary.getWeightedPracticeWords.mockReturnValue([
            { id: '1', french: 'Chat', english: 'Cat' }
        ]);
        renderWithContext(<FallingWordsGame />);

        expect(screen.getByText('Falling Words')).toBeInTheDocument();
        expect(screen.getByText('Score: 0')).toBeInTheDocument();
    });

    it('spawns words and handles correct input', async () => {
        mockVocabulary.getWeightedPracticeWords.mockReturnValue([
            { id: '1', french: 'Chat', english: 'Cat', translation: 'Cat' }
        ]);

        renderWithContext(<FallingWordsGame />);

        // Fast forward time to spawn a word
        act(() => {
            vi.advanceTimersByTime(3000);
        });

        // Check if word translation is on screen (game shows English translation as falling item?)
        // The code says: text={word.translation}
        // So we expect "Cat" to be on screen.
        expect(screen.getByText('Cat')).toBeInTheDocument();

        // Type the correct answer "Chat"
        const input = screen.getByPlaceholderText(/Type the French translation/i);
        fireEvent.change(input, { target: { value: 'Chat' } });

        // Score should update
        // Note: The game loop might need another tick to process the match if it was purely frame based, 
        // but handleInputChange checks immediately against activeWordsRef.

        // Wait for update
        expect(screen.getByText(/Score: [1-9]/)).toBeInTheDocument();
        expect(mockVocabulary.updateWordProgress).toHaveBeenCalledTimes(1);
        expect(mockVocabulary.updateWordProgress).toHaveBeenCalledWith('1', 'good', { format: 'game' });
        expect(input.value).toBe(''); // Input should clear
    });
    it('shows timer in default mode', () => {
        renderWithContext(<FallingWordsGame />);
        // 90 seconds = 1:30
        expect(screen.getByText('1:30')).toBeInTheDocument();
    });

    it('ends game when time runs out', async () => {
        renderWithContext(<FallingWordsGame />);

        // Advance past 90 seconds
        act(() => {
            vi.advanceTimersByTime(91000);
        });

        expect(screen.getByText("Time's Up!")).toBeInTheDocument();
    });

    it('adds time on correct answer', async () => {
        mockVocabulary.getWeightedPracticeWords.mockReturnValue([
            { id: '1', french: 'Chat', english: 'Cat', translation: 'Cat' }
        ]);

        renderWithContext(<FallingWordsGame />);

        // Advance 10 seconds (should be 1:20 / 80s left)
        act(() => {
            vi.advanceTimersByTime(10000);
        });

        // Initial check if we want, but hard to sync perfectly in test environment without more mocks.
        // Instead, just trigger correct answer and check if we see the +5s popup or if time didn't go down as much.

        const input = screen.getByPlaceholderText(/Type the French translation/i);
        fireEvent.change(input, { target: { value: 'Chat' } });

        // Check for +5s popup
        expect(screen.getByText('+5s')).toBeInTheDocument();
    });
});
