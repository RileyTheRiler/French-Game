import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import FrenchPractice from './FrenchPractice';
import Lessons from '../learning/lessons/Lessons';

export default function GrammarLessonView({ advanced = false }) {
    const { addXP } = useProgress();
    function complete(answers) {
        if (!advanced) return addXP(50);
        const matched = answers.filter(item => item.match === 'correct').length;
        if (matched === answers.length) {
            confetti({ particleCount:100, spread:70, origin:{ y:0.6 }, disableForReducedMotion:true });
            addXP(100);
        } else if (matched) addXP(20 * matched);
    }
    return <FrenchPractice>
        <Lessons legacy={advanced ? 'advanced' : 'basic'} onComplete={complete}/>
    </FrenchPractice>;
}
