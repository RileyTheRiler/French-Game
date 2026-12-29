import { act, cleanup, renderHook, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { A11yProvider } from './A11yProvider';
import { useA11y } from './A11yContext';
import { ProgressProvider } from './ProgressProvider';
import { useProgress } from './ProgressContext';
import { ToastContext } from './ToastContext';

const motion = '(prefers-reduced-motion: reduce)';
const contrast = '(prefers-contrast: more)';

function preference(matches) {
    const media = new EventTarget();
    media.matches = matches;
    media.set = next => {
        media.matches = next;
        act(()=>media.dispatchEvent(Object.assign(new Event('change'),{matches:next})));
    };
    return media;
}

function setup() {
    const device = { [motion]:preference(false), [contrast]:preference(false) };
    vi.stubGlobal('matchMedia', query => device[query] || preference(false));
    return device;
}

afterEach(()=>{
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
    localStorage.clear();
});

describe('French collection accessibility',()=>{
    it('combines motion preferences without writing the device setting to the profile',()=>{
        const device=setup();
        device[motion].matches=true;
        const {result,unmount}=renderHook(useProgress,{wrapper:({children})=>
            <ToastContext.Provider value={{showAchievement:vi.fn(),showSuccess:vi.fn()}}>
                <A11yProvider><ProgressProvider>{children}</ProgressProvider></A11yProvider>
            </ToastContext.Provider>});
        expect(document.body).toHaveClass('reduced-motion');
        expect(result.current.reducedMotion).toBe(false);
        act(()=>result.current.toggleReducedMotion());
        device[motion].set(false);
        expect(document.body).toHaveClass('reduced-motion');
        act(()=>result.current.toggleReducedMotion());
        expect(document.body).not.toHaveClass('reduced-motion');
        device[motion].set(true);
        device[contrast].set(true);
        act(()=>result.current.toggleReducedMotion());
        act(()=>result.current.toggleReducedMotion());
        expect(result.current.reducedMotion).toBe(false);
        expect(document.body).toHaveClass('reduced-motion','high-contrast');
        unmount();
        expect(document.body).not.toHaveClass('reduced-motion');
        expect(document.body).not.toHaveClass('high-contrast');
    });

    it('does not interrupt a later announcement or leave timers behind',()=>{
        setup();
        vi.useFakeTimers();
        const {result,unmount}=renderHook(useA11y,{wrapper:A11yProvider});
        act(()=>result.current.announce('First answer'));
        act(()=>vi.advanceTimersByTime(800));
        expect(screen.getByRole('status')).toHaveTextContent('First answer');
        act(()=>result.current.announce('Another round','assertive'));
        act(()=>vi.advanceTimersByTime(250));
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.getByRole('alert')).toHaveTextContent('Another round');
        unmount();
        expect(vi.getTimerCount()).toBe(0);
    });
});
