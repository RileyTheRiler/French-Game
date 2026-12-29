import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { ProgressContext } from '../context/ProgressContext';
import SmartBreakModal from './SmartBreakModal';

const proto=HTMLDialogElement.prototype;
const original={showModal:proto.showModal,close:proto.close};
beforeEach(()=>{
    proto.showModal=function(){ this.open=true; };
    proto.close=function(){ this.open=false; };
});
afterEach(()=>{
    cleanup();
    Object.assign(proto,original);
});

function RouteName() {
    return <p>{useLocation().pathname}</p>;
}

function renderBreak(suggested=true) {
    const updateCognitiveState=vi.fn();
    const state={cognitiveStats:{smartBreakSuggested:suggested},updateCognitiveState};
    render(<MemoryRouter><ProgressContext.Provider value={state}>
        <SmartBreakModal/><RouteName/>
    </ProgressContext.Provider></MemoryRouter>);
    return updateCognitiveState;
}

it('stays out of practice unless the caller explicitly requests the dialog',()=>{
    const update=renderBreak(false);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(update).not.toHaveBeenCalled();
});

it.each(['Keep practising','Switch to listening','Escape'])('only dismisses the suggestion on %s',choice=>{
    const update=renderBreak();
    const dialog=screen.getByRole('dialog',{name:'Take a moment'});
    if(choice==='Escape') fireEvent(dialog,new Event('cancel'));
    else fireEvent.click(screen.getByRole('button',{name:choice}));
    expect(update.mock.calls).toEqual([[{smartBreakSuggested:false}]]);
    expect(screen.getByText(choice==='Switch to listening'?'/learn/podcast':'/')).toBeVisible();
});
