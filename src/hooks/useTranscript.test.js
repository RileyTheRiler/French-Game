import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useTranscript } from './useTranscript';
import useSpeechRecognition from './useSpeechRecognition';

vi.mock('../learning/courseAudio', () => ({stopExample:vi.fn()}));

let takes;
class Speech {
    constructor() { takes.push(this); }
    start = vi.fn();
    abort = vi.fn(() => this.onend?.());
    say(text,final=true) {
        this.onresult({results:[Object.assign([{transcript:text}], {isFinal:final})]});
    }
}

beforeEach(() => {
    vi.useFakeTimers();
    takes = [];
    vi.stubGlobal('SpeechRecognition',Speech);
});
afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

it('waits for an explicit request, then accepts just one final transcript', () => {
    const receive = vi.fn();
    const {result} = renderHook(() => useTranscript('es',receive));
    expect(takes).toHaveLength(0);
    act(() => {result.current.start(); result.current.start();});
    expect(takes).toHaveLength(1);
    const [take] = takes;
    expect(take).toMatchObject({lang:'es-MX',continuous:false,interimResults:false,maxAlternatives:1});
    act(() => take.say('tengo',false));
    expect(receive).not.toHaveBeenCalled();
    expect(result.current.listening).toBe(true);
    act(() => { take.say('  tengo sed '); take.say('algo más'); take.onend(); });
    expect(receive.mock.calls).toEqual([['tengo sed']]);
    expect(result.current).toMatchObject({problem:'',listening:false});
    expect(vi.getTimerCount()).toBe(0);
});

it('discards the previous prompt and locale even if the engine sends late events', () => {
    const receive = vi.fn();
    const {result,rerender,unmount} = renderHook(lang => useTranscript(lang,receive), {initialProps:'fr'});
    act(() => result.current.start());
    expect(takes[0].lang).toBe('fr-FR');
    rerender('es');
    expect(takes[0].abort).toHaveBeenCalledOnce();
    expect(result.current.listening).toBe(false);
    act(() => result.current.start());
    act(() => { takes[0].say('café'); takes[0].onerror(); });
    expect(result.current).toMatchObject({problem:'',listening:true});
    act(() => result.current.cancel());
    act(() => result.current.start());
    act(() => {takes[1].say('café');takes[1].onend();});
    expect(result.current.listening).toBe(true);
    unmount();
    takes[2].say('hola');
    expect(takes.map(t=>t.abort.mock.calls.length)).toEqual([1,1,1]);
    expect(receive).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
});

it.each(['timeout','cancel','unmount'])('can recover from %s even when abort throws',reason=>{
    const receive=vi.fn();
    const {result,unmount}=renderHook(()=>useTranscript('fr',receive));
    act(()=>result.current.start());
    takes[0].abort.mockImplementation(()=>{throw new Error('already ended');});
    if(reason==='timeout') act(()=>vi.advanceTimersByTime(15000));
    if(reason==='cancel') act(()=>result.current.cancel());
    if(reason==='unmount') unmount();
    expect(takes[0].abort).toHaveBeenCalledOnce();
    act(()=>takes[0].say('eau'));
    expect(receive).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
    if(reason==='unmount')return;
    expect(result.current.listening).toBe(false);
    expect(Boolean(result.current.problem)).toBe(reason==='timeout');
    act(()=>result.current.start());
    act(()=>takes[1].say('encore'));
    expect(receive.mock.calls).toEqual([['encore']]);
    expect(result.current.problem).toBe('');
});

it.each(['constructor','start','denied','no result','empty'])('offers a retry after %s',reason=>{
    if(reason==='constructor')vi.stubGlobal('SpeechRecognition',class{constructor(){throw Error('blocked');}});
    if(reason==='start')vi.stubGlobal('SpeechRecognition',class extends Speech{start=()=>{throw Error('busy');};});
    const receive=vi.fn();
    const {result}=renderHook(()=>useTranscript('fr',receive));
    act(()=>result.current.start());
    if(reason==='denied')act(()=>takes[0].onerror({error:'not-allowed'}));
    if(reason==='no result')act(()=>takes[0].onend());
    if(reason==='empty')act(()=>takes[0].say('  '));
    expect(result.current.problem).toContain('Dictation is unavailable');
    expect(result.current.listening).toBe(false);
    expect(receive).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
});

it('keeps explicit locales and the old reset and stop controls on the same implementation',()=>{
    vi.stubGlobal('SpeechRecognition',undefined);
    vi.stubGlobal('webkitSpeechRecognition',Speech);
    const {result}=renderHook(()=>useSpeechRecognition('fr-CA'));
    expect(takes).toHaveLength(0);
    act(()=>result.current.startListening());
    expect(takes[0].lang).toBe('fr-CA');
    act(()=>takes[0].say('oui'));
    expect(result.current.transcript).toBe('oui');
    act(()=>result.current.resetTranscript());
    act(()=>result.current.startListening());
    act(()=>result.current.stopListening());
    act(()=>takes[1].say('non'));
    expect(result.current).toMatchObject({transcript:'',isListening:false,error:null});
});

it('stops a limited browser engine and ignores the result it returns on stop',()=>{
    const receive=vi.fn();
    const {result}=renderHook(()=>useTranscript('es',receive));
    act(()=>result.current.start());
    takes[0].abort=undefined;
    takes[0].stop=vi.fn(()=>takes[0].say('agua'));
    act(()=>result.current.cancel());
    expect(takes[0].stop).toHaveBeenCalledOnce();
    expect(receive).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({problem:'',listening:false});
});
