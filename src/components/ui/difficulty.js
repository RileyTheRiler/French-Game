import { Globe, User, GraduationCap, Rocket, Crown } from 'lucide-react';

export const DIFFICULTY_LEVELS = [
    {
        value: 0,
        label: 'Tourist',
        icon: Globe,
        description: 'Heavy hints, slow pace, English always visible',
        color: 'from-emerald-400 to-emerald-600'
    },
    {
        value: 25,
        label: 'Beginner',
        icon: User,
        description: 'Hints available, normal pace, translations on demand',
        color: 'from-green-400 to-lime-500'
    },
    {
        value: 50,
        label: 'Intermediate',
        icon: GraduationCap,
        description: 'Occasional hints, moderate pace, translations hidden',
        color: 'from-yellow-400 to-amber-500'
    },
    {
        value: 75,
        label: 'Advanced',
        icon: Rocket,
        description: 'Rare hints, fast pace, French-only mode',
        color: 'from-orange-400 to-red-500'
    },
    {
        value: 100,
        label: 'Native',
        icon: Crown,
        description: 'No hints, fast audio, idiomatic speech, no English',
        color: 'from-red-500 to-rose-600'
    }
];

// Helper function for components to apply difficulty settings
export const getDifficultyConfig = (globalDifficulty) => {
    const d = globalDifficulty ?? 25;

    return {
        // Hint system
        showHints: d < 75,
        hintDelay: Math.floor(d / 10), // 0-10 seconds

        // Translation visibility
        showTranslations: d < 50 ? 'always' : d < 75 ? 'on-demand' : 'never',

        // Audio settings
        audioSpeed: d < 25 ? 0.8 : d < 75 ? 1.0 : 1.2,
        repeatAudio: d < 50,

        // Input method
        preferFreeForm: d >= 50,

        // Timer adjustments (multiplier)
        timerMultiplier: d < 25 ? 1.5 : d < 75 ? 1.0 : 0.75,

        // Response options
        showAllOptions: d < 25,
        // A harder setting should not make a blind guess more likely to succeed.
        numOptions: d < 25 ? 2 : d < 50 ? 3 : 4,

        // Scaffolding
        showGrammarTips: d < 75,
        showWordBreakdown: d < 50,

        // Labels for display
        levelLabel: DIFFICULTY_LEVELS.find(l =>
            Math.abs(l.value - d) < 13
        )?.label || 'Intermediate',

        // Raw value
        raw: d
    };
};
