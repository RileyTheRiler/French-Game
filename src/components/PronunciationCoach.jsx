import { useRef, useState } from 'react';
import { Award, Layers, Music, Repeat } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useVocabulary } from '../context/VocabularyContext';
import { useProgress } from '../context/ProgressContext';
import { vocabularyList } from '../data/vocabulary';
import { shuffle } from '../learning/model';
import Words from '../pronunciation/Words';
import SoundManager from '../utils/SoundManager';
import { calculateRewards } from '../utils/rewardSystem';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { GameLayout } from './layout/GameLayout';
import MouthShapeVisualizer from './Pronunciation/MouthShapeVisualizer';
import MinimalPairDrill from './Pronunciation/MinimalPairDrill';
import RhythmTrainer from './Pronunciation/RhythmTrainer';
import ShadowingDrill from './Pronunciation/ShadowingDrill';
import PracticeTake from './Pronunciation/PracticeTake';

const drills = [
    { id:'pairs', short:'Pairs', title:'Minimal Pairs', subtitle:'Distinguish similar sounds.', Icon:Layers, Game:MinimalPairDrill },
    { id:'rhythm', short:'Rhythm', title:'Rhythm Training', subtitle:'Use a beat guide and compare recordings.', Icon:Music, Game:RhythmTrainer },
    { id:'shadow', short:'Shadow', title:'Shadowing Practice', subtitle:'Listen and repeat a phrase right away.', Icon:Repeat, Game:ShadowingDrill }
];

function practiceWords(vocabulary, weak={}) {
    const pool = vocabulary.length ? vocabulary : vocabularyList;
    const priority = pool.filter(item=>weak[item.id]?.strength<80)
        .sort((a,b)=>weak[a.id].strength-weak[b.id].strength).slice(0,3);
    return [...priority, ...shuffle(pool.filter(word=>!priority.includes(word)))].slice(0,5);
}

export default function PronunciationCoach() {
    const navigate = useNavigate();
    const { vocabulary } = useVocabulary();
    const { addXP, addCoins, incrementStat, stats } = useProgress();
    const [words] = useState(()=>practiceWords(vocabulary,stats.weakWords));
    const [index,setIndex] = useState(0);
    const [matched,setMatched] = useState(0);
    const [reward,setReward] = useState(null);
    const [mode,setMode] = useState(null);
    const completed = useRef(false);
    const item = words[index];
    const last = index===words.length-1;
    const exit = ()=>navigate('/french');
    const back = ()=>setMode(null);
    const drill = drills.find(d=>d.id===mode);

    function advance({ matched: recognized }) {
        if (completed.current) return;
        const successes=matched+Number(recognized);
        setMatched(successes);
        if (!last) {
            setIndex(i=>i+1);
            return;
        }
        completed.current=true;
        const result=calculateRewards('pronunciation',{successes,total:words.length});
        setReward(result);
        incrementStat('pronunciationPractices',words.length);
        addXP(result.xp);
        addCoins(result.coins);
        SoundManager.playLevelUp();
    }

    if(drill) {
        const {title,subtitle,Game}=drill;
        return <GameLayout title={title} subtitle={subtitle} onBack={back}>
            <Game onComplete={xp=>{if(xp>0) addXP(xp);}} onExit={back}/>
        </GameLayout>;
    }

    if(reward) return <GameLayout title="Training Complete" onBack={exit}>
        <Card className="max-w-xl mx-auto text-center space-y-6">
            <Award size={60} className="text-indigo-300 mx-auto"/>
            <h2 className="font-bold text-3xl">Practice complete</h2>
            <p>Try using one of the {words.length} words in a full sentence.</p>
            <p className="text-slate-200">Collection rewards · {reward.xp} XP · {reward.coins} coins</p>
            <Button className="mx-auto" onClick={exit}>Return to collection</Button>
        </Card>
    </GameLayout>;

    return <GameLayout title="Pronunciation Coach" onBack={exit}
        subtitle="Listen, record and compare. Select a word for a sound guide."
        headerRight={<div className="flex flex-wrap w-full sm:w-auto justify-center gap-2">
            {drills.map(option=><Button key={option.id} variant="outline" size="sm"
                className="px-2.5 min-h-11 text-sm" onClick={()=>setMode(option.id)}>
                <option.Icon size={16} aria-hidden="true"/>{option.short}</Button>)}
        </div>}>
        <Card className="max-w-2xl mx-auto space-y-4 md:space-y-6 bg-slate-900 border-white/10 p-5 md:p-8 text-center text-white">
            <Badge>Word {index+1} of {words.length}</Badge>
            <h2 className="text-3xl md:text-5xl font-bold break-words"><Words>{item.french}</Words></h2>
            {item.ipa && <MouthShapeVisualizer ipa={item.ipa} size={64}/>}
            <p className="text-xl text-slate-200">{item.english}</p>
            <p className="text-sm text-slate-300">Tap a word above to see its letters and sounds.</p>
            <PracticeTake key={index} text={item.french} dictate onAdvance={advance}
                nextLabel={last?'Finish practice':'Next word'}/>
        </Card>
    </GameLayout>;
}
