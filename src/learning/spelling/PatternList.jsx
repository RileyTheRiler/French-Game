import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Line } from '../Elements';
import { useLearner } from '../useLearner';
import { spellingPatterns } from './patterns';
import { notes } from './notes';
import './patterns.css';

export default function PatternList() {
    const { course, profile, lang }=useLearner();
    const groups=spellingPatterns(course,profile);
    if(!groups.length) return null;
    return <section className="ll-panel sp-patterns">
        <h2>Spelling to revisit</h2>
        <p>These details came up in different words across your {lang==='fr'?'French':'Spanish'} practice. They could also come from a keyboard slip.</p>
        {groups.map(({name,key,cards,words})=>{
            const note=notes[lang].find(entry=>entry.focus===key);
            return <div key={key} className="sp-pattern">
                <h3>{name}</h3>
                <span>{cards} cards · {words.length} different words</span>
                <details>
                    <summary>See the model spellings</summary>
                    <div className="ll-row">{words.map(word=><Line key={word}>{word}</Line>)}</div>
                </details>
                <Link className="ll-link" to={'/spelling/'+note.id}>Try “{note.title}” <ArrowRight size={17}/></Link>
            </div>;
        })}
        <details>
            <summary>Why these words?</summary>
            <p>On at least two different cards your typed answers matched the letters of a model except for a mark. We group the model words by the spelling they need. The same word twice is only one word.</p>
            <p>We use the most recent spelling difference on each unresolved card across all levels. Hints and comparisons don’t count. An unaided correct answer a day or more after the previous attempt clears that card. Short spelling scenes are extra practice.</p>
            <Link className="ll-link" to="/practice/review">Open spaced review <ArrowRight size={17}/></Link>
        </details>
    </section>;
}
