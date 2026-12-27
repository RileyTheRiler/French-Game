import { useRef, useState } from 'react';
import { rhythmWords } from '../../data/speechDrills';
import { shuffle } from '../../learning/model';
import Words from '../../pronunciation/Words';
import SoundManager from '../../utils/SoundManager';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import PracticeTake from './PracticeTake';

export default function RhythmTrainer({ onComplete, onExit }) {
    const [words] = useState(()=>shuffle(rhythmWords).slice(0,6));
    const [index,setIndex]=useState(0);
    const completed=useRef(false);
    const item=words[index];
    const last=index===words.length-1;

    function advance() {
        if (completed.current) return;
        if (last) {
            completed.current=true;
            SoundManager.playLevelUp();
            onComplete(30);
        }
        setIndex(i=>i+1);
    }
    return <Card className="max-w-2xl mx-auto text-center bg-slate-900 text-white space-y-5">
        {item ? <>
            <Badge>Word {index+1} of {words.length}</Badge>
            <h2 className="font-bold text-3xl md:text-4xl break-words"><Words>{item.french}</Words></h2>
            <p className="text-slate-300">{item.english}</p>
            <PracticeTake key={index} text={item.french} rhythm={item.syllables} onAdvance={advance}
                nextLabel={last?'Finish rhythm practice':'Next word'}/>
        </> : <>
            <h2 className="text-3xl font-bold">Rhythm practice complete</h2>
            <p>Try linking the last syllable of each word to the rest of a phrase.</p>
            <Button className="mx-auto" onClick={onExit}>Back to coach</Button>
        </>}
    </Card>;
}
