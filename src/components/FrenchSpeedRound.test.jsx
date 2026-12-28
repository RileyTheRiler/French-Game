import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import FrenchSpeedRound from './FrenchSpeedRound';
import { vocabularyList } from '../data/vocabulary';

afterEach(()=>{
    cleanup();
    vi.useRealTimers();
});

it('stops the clock immediately on pronunciation inspection even when React has not painted the pause state yet',()=>{
    vi.useFakeTimers({toFake:['setInterval','clearInterval','performance']});
    render(<FrenchSpeedRound vocabulary={vocabularyList.slice(0,4)} onComplete={vi.fn()}/>);
    fireEvent.click(screen.getByRole('button',{name:'Start speed round'}));
    act(()=>{vi.advanceTimersByTime(7000);});
    expect(screen.getByRole('timer')).toHaveTextContent('23s');
    // Simulate delayed paint while the pronunciation panel is opening.
    // Even a queued timer callback must honour the earlier pause.
    act(()=>{
        document.dispatchEvent(new Event('lingolift:inspect'));
        vi.advanceTimersByTime(40000);
    });
    expect(screen.getByRole('timer')).toHaveTextContent('23s');
    fireEvent.click(screen.getByRole('button',{name:'Resume'}));
    act(()=>{vi.advanceTimersByTime(22000);});
    expect(screen.getByRole('timer')).toHaveTextContent('1s');
    act(()=>{vi.advanceTimersByTime(1200);});
    expect(screen.getByText('Time’s up')).toBeVisible();
});
