import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { ProgressProvider, useProgress } from './ProgressContext';
import { ToastContext } from './ToastContext';

// Mock ToastContext
const mockToast = {
    showAchievement: vi.fn(),
    showSuccess: vi.fn(),
    showError: vi.fn(),
    showInfo: vi.fn(),
};

const wrapper = ({ children }) => (
    <ToastContext.Provider value={mockToast}>
        <ProgressProvider>{children}</ProgressProvider>
    </ToastContext.Provider>
);

describe('ProgressContext', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        localStorage.clear();
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('initializes with default values', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });
        expect(result.current.stats.xp).toBe(0);
        expect(result.current.stats.coins).toBe(50);
    });

    it('retains new results after immediately leaving and re-entering an old collection', () => {
        localStorage.setItem('frenchApp_progress', JSON.stringify({ xp: 35, weeklyGoal: { sessions: 7 } }));
        const first = renderHook(() => useProgress(), { wrapper });
        act(() => first.result.current.addXP(15));
        first.unmount();
        const second = renderHook(() => useProgress(), { wrapper });
        expect(second.result.current.stats.xp).toBe(50);
        expect(second.result.current.stats.weeklyGoal).toMatchObject({ sessions: 7, sessionsThisWeek: [] });
        second.unmount();
    });

    it('adds XP correctly', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });

        act(() => {
            result.current.addXP(100);
        });

        expect(result.current.stats.xp).toBe(100);
    });

    it('doubles XP when double XP is active', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });

        act(() => {
            result.current.activateDoubleXP(15);
        });

        // Verify active
        expect(result.current.isDoubleXpActive()).toBe(true);

        act(() => {
            result.current.addXP(100);
        });

        expect(result.current.stats.xp).toBe(200);
    });

    it('adds coins correctly', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });

        act(() => {
            result.current.addCoins(50);
        });

        expect(result.current.stats.coins).toBe(100); // 50 initial + 50
    });

    it('spends coins if sufficient balance', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });

        let success;
        act(() => {
            success = result.current.spendCoins(30);
        });

        expect(success).toBe(true);
        expect(result.current.stats.coins).toBe(20);
    });

    it('fails to spend coins if insufficient balance', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });

        let success;
        act(() => {
            success = result.current.spendCoins(100);
        });

        expect(success).toBe(false);
        expect(result.current.stats.coins).toBe(50);
    });

    it('buying item updates inventory', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });
        const item = { id: 'potion', price: 20, type: 'consumable' };

        act(() => {
            result.current.buyItem(item);
        });

        expect(result.current.stats.coins).toBe(30);
        expect(result.current.stats.inventory['potion']).toBe(1);
    });
});
