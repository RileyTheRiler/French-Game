import { useCallback, useState } from 'react';

export function useConfetti() {
    const [options, setOptions] = useState(null);
    const triggerConfetti = useCallback((config = {}) => {
        if (document.body.classList.contains('reduced-motion') ||
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        setOptions(config);
    }, []);
    const onComplete = useCallback(() => setOptions(null), []);
    return { triggerConfetti, confettiProps: { ...options, active: options !== null, onComplete } };
}

// Preset confetti configurations
export const CONFETTI_PRESETS = {
    streak: {
        colors: ['#F97316', '#FB923C', '#FDBA74', '#FED7AA', '#FFEDD5'],
        particleCount: 60,
    },
    levelUp: {
        colors: ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE'],
        particleCount: 80,
    },
    goal: {
        colors: ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0', '#D1FAE5'],
        particleCount: 50,
    },
    achievement: {
        colors: ['#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A', '#FEF3C7'],
        particleCount: 70,
    },
};
