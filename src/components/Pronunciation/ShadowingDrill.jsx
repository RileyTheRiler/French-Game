import { useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { getShadowingSession } from '../../data/shadowingData';
import Words from '../../pronunciation/Words';
import SoundManager from '../../utils/SoundManager';
import PracticeTake from './PracticeTake';

export default function ShadowingDrill({ onExit, onComplete }) {
    const [session] = useState(getShadowingSession);
    const [index,setIndex] = useState(0);
    const completed = useRef(false);
    const phrase = session[index];

    function advance() {
        if (completed.current) return;
        if (index===session.length-1) {
            completed.current=true;
            SoundManager.playLevelUp();
            onComplete(50);
        }
        setIndex(i=>i+1);
    }

    return <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center flex-wrap gap-3 mb-4">
            <Button variant="ghost" onClick={onExit}>Exit shadowing</Button>
            {phrase && <Badge>Phrase {index+1} of {session.length}</Badge>}
        </div>
        <Card className="space-y-5 bg-slate-900 text-white text-center">
            {phrase ? <>
                <Badge>{phrase.category} · {phrase.difficulty}</Badge>
                <h2 className="text-2xl md:text-4xl leading-tight font-bold"><Words>{phrase.french}</Words></h2>
                <p className="text-lg text-slate-300">{phrase.english}</p>
                <p>Listen to the phrase and repeat it immediately. Try to match its rhythm and pauses.</p>
                <PracticeTake key={phrase.id} text={phrase.french} onAdvance={advance}
                    nextLabel={index===session.length-1?'Finish shadowing':'Next phrase'}/>
            </> : <>
                <h2 className="text-3xl font-bold">Shadowing complete</h2>
                <p>Try one of the phrases again without looking at the words.</p>
                <Button className="mx-auto" onClick={onExit}>Back to coach</Button>
            </>}
        </Card>
    </div>;
}
