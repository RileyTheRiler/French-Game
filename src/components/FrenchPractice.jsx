import { Learner } from '../learning/useLearner';
import { languages } from '../learning/model';

// These collection routes have their own progress store. Share only the
// language information used by the word inspector, keyboard and voice.
const french = { lang:'fr', language:languages.fr };

export default function FrenchPractice({ children }) {
    return <Learner.Provider value={french}>
        <main className="ll-app gl-collection" id="main-content" tabIndex="-1">
            <div className="ll-main ll-wrap">{children}</div>
        </main>
    </Learner.Provider>;
}
