import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Pause, Play, Timer, Zap } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ReviewChoices, ReviewNote, ReviewWord } from './FrenchReview';
import { distinctMeanings } from '../data/meaningChoices';
import { sprintResult } from '../data/focus';
import { makeSpeedQuestion } from '../utils/practiceQueue';
import { stopExample } from '../learning/courseAudio';
import SoundManager from '../utils/SoundManager';
import Words from '../pronunciation/Words';

// Daily Mix and Focus use the same clock. A word inspection is a pause,
// even when the learner uses a keyboard or leaves the tab to look it up.
export default function FrenchSpeedRound({ vocabulary, onComplete, focus=false }) {
    const [pool]=useState(()=>distinctMeanings(vocabulary));
    const [phase,setPhase]=useState('ready');
    const [untimed,setUntimed]=useState(false);
    const [time,setTime]=useState(focus?120000:30000);
    const [question,setQuestion]=useState(()=>makeSpeedQuestion(pool));
    const [answers,setAnswers]=useState([]);
    const deadline=useRef(null);
    const prompt=useRef(null);
    const result=sprintResult(answers,untimed);
    const previous=answers.at(-1);
    const paused=phase==='paused';

    const tick=useCallback((pause=false)=>{
        // Invalidate the deadline now. A timer may already be queued while
        // React is opening a word panel or rendering the paused controls.
        if(deadline.current===null) return;
        const remaining=Math.max(0,deadline.current-performance.now());
        if(!remaining||pause) {
            deadline.current=null;
            setPhase(remaining?'paused':'end');
        }
        setTime(t=>pause||Math.ceil(t/1000)!==Math.ceil(remaining/1000)?remaining:t);
    },[]);
    useLayoutEffect(()=>{
        if(phase!=='playing'||untimed) return;
        const inspect=()=>tick(true);
        const hidden=()=>{ if(document.hidden) inspect(); };
        const timer=setInterval(()=>tick(),200);
        document.addEventListener('lingolift:inspect',inspect);
        document.addEventListener('visibilitychange',hidden);
        return ()=>{
            clearInterval(timer);
            document.removeEventListener('lingolift:inspect',inspect);
            document.removeEventListener('visibilitychange',hidden);
        };
    },[phase,untimed,tick]);

    useLayoutEffect(()=>{
        if(phase==='playing') prompt.current?.focus({preventScroll:true});
    },[question,phase]);

    function play(withoutClock=false) {
        stopExample();
        setUntimed(withoutClock);
        deadline.current=withoutClock?null:performance.now()+time;
        setPhase('playing');
    }

    function choose(choice) {
        if(phase!=='playing'||(!untimed&&deadline.current===null)) return;
        if(!untimed&&performance.now()>=deadline.current) {
            tick();
            return;
        }
        const word=question.currentWord;
        const correct=choice===word.english;
        if(correct) SoundManager.playMatch();
        else SoundManager.playMiss();
        const next=[...answers,{word,correct}];
        setAnswers(next);
        if(!focus&&!correct) return;
        if(untimed&&next.length===12) setPhase('end');
        else setQuestion(makeSpeedQuestion(pool,word.id));
    }

    if(!question) return <ReviewNote>
        <h2 className="font-bold text-xl">Choose at least two different meanings</h2>
        <p>Try a larger deck for a matching game.</p>
        <Button onClick={()=>onComplete(result)}>Finish round</Button>
    </ReviewNote>;
    if(phase==='ready') return <Card initial={false} className="text-center space-y-4">
        <Zap size={38} aria-hidden="true" className="mx-auto text-amber-200"/>
        <h2 className="text-2xl font-bold">{focus?'Pick your pace':'Speed Round'}</h2>
        <p>Match French words to meanings for {focus?'two minutes':'30 seconds'}. Inspecting a word pauses the clock.</p>
        <Button className="w-full" onClick={()=>play()}>{focus?'Start sprint':'Start speed round'}</Button>
        {focus?<Button className="w-full" variant="outline" onClick={()=>play(true)}>12 prompts without a timer</Button>:
            <Button className="w-full" variant="outline" onClick={()=>onComplete(result)}>Finish without the timer</Button>}
        <p className="text-sm text-slate-300">Review missed words at the end. Matches earn game points and leave your review dates unchanged.</p>
    </Card>;
    if(phase==='end') return <ReviewNote>
        <h2 className="font-bold text-2xl">{untimed||time>0?'Round complete':'Time’s up'}</h2>
        <p>{result.matches} {result.matches===1?'match':'matches'} · {result.bonus} bonus XP</p>
        <p>{result.checked} choices in all. {result.revisit.length>0?'Try the missed words again at your own pace.':''}</p>
        <Button onClick={()=>onComplete(result)}>Finish round</Button>
        {!focus&&result.revisit.length>0&&<details>
            <summary className="py-3 cursor-pointer">Review missed words</summary>
            {result.revisit.map(({word})=><div key={word.id} className="grid gap-2 p-3 border-t border-slate-500">
                <ReviewWord word={word}/>
            </div>)}
        </details>}
    </ReviewNote>;

    return <Card initial={false} className="space-y-5" data-speed={question.currentWord.id}>
        <div className="flex flex-wrap gap-2 justify-between items-center">
            {untimed?<span>Word {answers.length+1} of 12</span>:
                <span className="inline-flex items-center gap-2" role="timer"><Timer size={18}/>{Math.ceil(time/1000)}s</span>}
            <span>{result.matches} {result.matches===1?'match':'matches'}</span>
            {!untimed&&<Button variant="outline" onClick={()=>{
                if(paused) play();
                else tick(true);
            }}>{paused?<><Play size={16}/>Resume</>:<><Pause size={16}/>Pause</>}</Button>}
        </div>
        <h2 ref={prompt} tabIndex={-1} className="text-2xl font-bold text-white break-words outline-none">
            <Words>{question.currentWord.french}</Words>
        </h2>
        {paused?<p>Clock paused. Resume to answer.</p>:<ReviewChoices options={question.options} choose={choose}/>}
        <div role="status" className="text-amber-100 break-words">
            {previous&&(previous.correct?'That matches.':!focus?'Try another meaning.':<>Last word · <Words>{previous.word.french}</Words> means {previous.word.english}.</>)}
        </div>
        {focus&&answers.length>0&&<Button variant="outline" onClick={()=>{deadline.current=null;setPhase('end');}}>Finish early</Button>}
    </Card>;
}
