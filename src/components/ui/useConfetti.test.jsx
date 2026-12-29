import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CONFETTI_PRESETS, useConfetti } from './useConfetti';

afterEach(() => {
    document.body.classList.remove('reduced-motion');
    vi.unstubAllGlobals();
});

it('does not start a full-screen effect under either reduced motion preference', () => {
    const { result } = renderHook(useConfetti);
    document.body.classList.add('reduced-motion');
    act(() => result.current.triggerConfetti(CONFETTI_PRESETS.goal));
    expect(result.current.confettiProps.active).toBe(false);
    document.body.classList.remove('reduced-motion');
    vi.stubGlobal('matchMedia', query => ({ matches: query === '(prefers-reduced-motion: reduce)' }));
    act(() => result.current.triggerConfetti(CONFETTI_PRESETS.goal));
    expect(result.current.confettiProps.active).toBe(false);
});

it('clears the last set of particles on completion', () => {
    const { result } = renderHook(useConfetti);
    act(() => result.current.triggerConfetti(CONFETTI_PRESETS.goal));
    expect(result.current.confettiProps).toMatchObject({ active: true, particleCount: 50 });
    act(() => result.current.confettiProps.onComplete());
    expect(result.current.confettiProps.active).toBe(false);
    expect(result.current.confettiProps.particleCount).toBeUndefined();
});
