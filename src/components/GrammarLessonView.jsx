import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { Learner } from '../learning/useLearner';
import { languages } from '../learning/model';
import Lessons from '../learning/lessons/Lessons';

// The collection has its own progress store. Share only the read-only
// language information used by the word inspector, keyboard and voice.
const french = { lang:'fr', language:languages.fr };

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
    return <Learner.Provider value={french}>
        <main className="ll-app gl-collection" id="main-content" tabIndex="-1">
            <div className="ll-main ll-wrap">
                <Lessons legacy={advanced ? 'advanced' : 'basic'} onComplete={complete}/>
            </div>
        </main>
    </Learner.Provider>;
}
