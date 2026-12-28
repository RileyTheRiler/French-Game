import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { speak } from '../utils/deviceSpeech';
import { hasActiveExample, playExample, stopExample } from './courseAudio';
import { readClip } from './speechPacks';

vi.mock('./speechPacks',()=>({
    SPEECH_CACHE:'speech',
    manifest:async()=>({files:['test'],clips:{desert:[0,0,1],dessert:[0,1,1]}}),
    readClip:vi.fn(async()=>new Blob(['audio']))
}));
vi.mock('../utils/deviceSpeech',()=>({speak:vi.fn(()=>false)}));

let players;
let play;
let revoke;

beforeEach(()=>{
    vi.clearAllMocks();
    players=[];
    play=vi.fn().mockResolvedValue(undefined);
    revoke=vi.fn();
    vi.stubGlobal('URL',class extends URL {
        static createObjectURL(){return 'blob:test/'+players.length;}
        static revokeObjectURL=revoke;
    });
    vi.stubGlobal('Audio',class {
        constructor(src) {
            this.src=src;
            this.duration=2;
            this.currentTime=0;
            this.play=play;
            this.pause=vi.fn();
            this.removeAttribute=vi.fn();
            players.push(this);
        }
    });
});

afterEach(()=>{
    stopExample();
    vi.unstubAllGlobals();
});

it('rewinds the current recording for a speed change and retires only its former callbacks',async()=>{
    const first={onStop:vi.fn(),onEnd:vi.fn()};
    const second={onStart:vi.fn(),onStop:vi.fn(),onEnd:vi.fn(),rate:.62};
    await playExample('dessert','fr',first);
    const player=players[0];
    const oldEnd=player.onended;
    player.currentTime=1.5;
    await playExample('dessert','fr',second);
    expect(players).toHaveLength(1);
    expect(readClip).toHaveBeenCalledTimes(1);
    expect(player.currentTime).toBe(0);
    expect(player.playbackRate).toBeCloseTo(.62/.92);
    expect(player.preservesPitch).toBe(true);
    expect(second.onStart).toHaveBeenCalledWith(2/player.playbackRate,'A');
    expect(play).toHaveBeenCalledTimes(2);
    expect(player.pause).not.toHaveBeenCalled();
    expect(revoke).not.toHaveBeenCalled();
    expect(first.onStop).toHaveBeenCalledTimes(1);
    oldEnd();
    expect(hasActiveExample()).toBe(true);
    expect(first.onEnd).not.toHaveBeenCalled();
    player.onended();
    expect(hasActiveExample()).toBe(false);
    expect(second.onEnd).toHaveBeenCalledTimes(1);
    expect(second.onStop).toHaveBeenCalledTimes(1);
    expect(player.pause).toHaveBeenCalledTimes(1);
    expect(player.onended).toBeNull();
    expect(revoke).toHaveBeenCalledExactlyOnceWith(player.src);
});

it.each([
    ['another word','desert','fr',{}],
    ['another language','dessert','es',{}],
    ['another model','dessert','fr',{secondVoice:true}],
    ['a cache-only request','dessert','fr',{offlineOnly:true}]
])('opens a fresh clip for %s',async(_,word,lang,options)=>{
    await playExample('dessert','fr');
    const onStart=vi.fn();
    await playExample(word,lang,{...options,onStart});
    expect(players).toHaveLength(2);
    expect(revoke).toHaveBeenCalledExactlyOnceWith(players[0].src);
    expect(onStart).toHaveBeenCalledWith(2,options.secondVoice?'B':'A');
});

it('ignores a pending start after the learner requests the word again',async()=>{
    let resume;
    play.mockImplementationOnce(()=>new Promise(resolve=>{resume=resolve;}));
    const onStart=vi.fn();
    const pending=playExample('dessert','fr',{onStart});
    await vi.waitFor(()=>expect(play).toHaveBeenCalledTimes(1));
    await playExample('dessert','fr',{rate:.62});
    resume();
    await pending;
    expect(players).toHaveLength(2);
    expect(revoke).toHaveBeenCalledExactlyOnceWith(players[0].src);
    expect(onStart).not.toHaveBeenCalled();
    expect(hasActiveExample()).toBe(true);
});

it('releases the recording exactly once if the repeat fails and never fakes a second voice',async()=>{
    await playExample('dessert','fr',{secondVoice:true});
    const onError=vi.fn();
    play.mockRejectedValueOnce(new Error('interrupted'));
    await playExample('dessert','fr',{secondVoice:true,rate:.62,onError});
    expect(onError).toHaveBeenCalledTimes(1);
    expect(speak).not.toHaveBeenCalled();
    expect(revoke).toHaveBeenCalledExactlyOnceWith(players[0].src);
    expect(hasActiveExample()).toBe(false);
});

it('discards the failed element before starting a device voice',async()=>{
    play.mockRejectedValueOnce(new Error('decoder unavailable'));
    speak.mockImplementationOnce((text,voice,options)=>{options.onStart();return true;});
    const onStart=vi.fn();
    await playExample('dessert','fr',{onStart});
    expect(onStart).toHaveBeenCalledWith(null,'device');
    expect(players[0].pause).toHaveBeenCalledTimes(1);
    expect(players[0].onended).toBeNull();
    await playExample('dessert','fr',{rate:.62});
    expect(players).toHaveLength(2);
    expect(revoke).toHaveBeenCalledExactlyOnceWith(players[0].src);
});
