import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { ProgressProvider } from './ProgressProvider';
import { useProgress } from './ProgressContext';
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

    it('recovers the old weekly goal dialog null without resetting practice data or a saved CEFR choice', () => {
        const saved={xp:572,targetCefr:'B2',weeklyGoal:{sessionsPerWeek:null,minutes:90,custom:true}};
        localStorage.setItem('frenchApp_progress',JSON.stringify(saved));
        const {result}=renderHook(()=>useProgress(),{wrapper});
        expect(result.current.stats.xp).toBe(572);
        expect(result.current.userGoals.targetCEFR).toBe('B2');
        expect(result.current.weeklyGoal).toMatchObject({sessionsPerWeek:3,minutes:90,custom:true});
        act(()=>result.current.updateWeeklyGoal({sessionsPerWeek:7}));
        expect(result.current.weeklyGoal.sessionsPerWeek).toBe(3);
        act(()=>result.current.updateWeeklyGoal(5));
        act(()=>result.current.updateUserGoals({targetCEFR:'C2'}));
        expect(result.current.stats.targetCefr).toBe('C2');
        act(()=>result.current.setTargetCefr('B1'));
        expect(result.current.userGoals.targetCEFR).toBe('B1');
        expect(JSON.parse(localStorage.getItem('frenchApp_progress'))).toMatchObject({
            xp:572,weeklyGoal:{sessionsPerWeek:5,minutes:90,custom:true},targetCefr:'B1',userGoals:{targetCEFR:'B1'}
        });
    });

    it('preserves unreadable saves when a weekly goal has a different error too',()=>{
        const raw=JSON.stringify({xp:57,weeklyGoal:{sessionsPerWeek:null,minutes:'a lot'}});
        localStorage.setItem('frenchApp_progress',raw);
        const {result}=renderHook(()=>useProgress(),{wrapper});
        act(()=>result.current.updateWeeklyGoal(4));
        expect(localStorage.getItem('frenchApp_progress')).toBe(raw);
    });

    it('initializes with default values', () => {
        const { result } = renderHook(() => useProgress(), { wrapper });
        expect(result.current.stats.xp).toBe(0);
        expect(result.current.stats.coins).toBe(50);
    });

    it('recovers a collection whose older free chat produced null score averages', () => {
        const progress = { xp:38, conversationStats:{ totalSessions:5, avgAccuracy:null, avgFluency:72 },
            conversationHistory:[{title:'At the café',timestamp:1}], badge:'old' };
        localStorage.setItem('frenchApp_progress', JSON.stringify(progress));
        const { result } = renderHook(() => useProgress(), { wrapper });
        expect(result.current.stats).toMatchObject({ xp:38, badge:'old',
            conversationStats:{ totalSessions:5, avgAccuracy:0, avgFluency:72 } });
        expect(result.current.validateProgress(progress).conversationStats).toEqual(result.current.stats.conversationStats);
        expect(progress.conversationStats.avgAccuracy).toBeNull();
        act(()=>result.current.addXP(2));
        expect(JSON.parse(localStorage.getItem('frenchApp_progress'))).toMatchObject({
            xp:40, conversationHistory:progress.conversationHistory, badge:'old' });
    });

    it('keeps an unrelated malformed collection protected even with a known chat problem', () => {
        const raw = JSON.stringify({ xp:55, conversationStats:{avgAccuracy:null,avgFluency:'unknown'} });
        localStorage.setItem('frenchApp_progress',raw);
        const { result } = renderHook(() => useProgress(), { wrapper });
        expect(result.current.stats.xp).toBe(0);
        act(()=>result.current.addXP(10));
        expect(localStorage.getItem('frenchApp_progress')).toBe(raw);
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
