import { sceneReward } from '../services/realtime/protocol';

// Keep the existing daily shop limits for both guided and live rewards.
export function creditCoins(stats, amount, now) {
    const today = new Date(now).toDateString();
    const daily = stats.dailyStats?.[today] ?? {};
    const earned = daily.coinsEarned || 0;
    const multiplier = earned >= 250 ? 0.1 : earned >= 100 ? 0.5 : 1;
    const credit = Math.ceil(amount * multiplier);
    return {
        ...stats, coins: (stats.coins || 0) + credit,
        dailyStats: { ...stats.dailyStats, [today]: { ...daily, coinsEarned: earned + credit } },
        updatedAt: now
    };
}

export function completeVoiceScene(stats, sceneId, now) {
    if (stats.voiceObjectives?.[sceneId]) return stats;
    const next = creditCoins(stats, sceneReward, now);
    return {
        ...next,
        voiceObjectives: {
            ...stats.voiceObjectives,
            [sceneId]: { completedAt: now, coins: next.coins - (stats.coins || 0) }
        }
    };
}
