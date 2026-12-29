import { Prop } from '../../src/learning/world/Props.jsx';
import { places } from './pages.mjs';
import Picture from './Picture.jsx';

function RoleBadge({role}) {
    return <svg viewBox="0 0 48 48" width="30" aria-hidden="true">{role==='Sun'?<>
        <circle cx="24" cy="24" r="12" fill="#ffbd43" stroke="currentColor" strokeWidth="3"/>
        <g stroke="currentColor" strokeLinecap="round" strokeWidth="3.6">
            {Array.from({length:8},(_,i)=><path key={i} d="M24 3v3" transform={`rotate(${45*i} 24 24)`}/>)}
        </g></>:<path fill="#bbb8ff" stroke="currentColor" strokeWidth="3" d="M29 4a20 20 0 1 0 14 28Q18 36 29 4Z"/>}</svg>;
}

function Listener({turn,other}) {
    const {english,number}=turn;
    const choices={...places,unsure:'Unsure'};
    return <form autoComplete="off" aria-label={`Turn ${number} · ${english} location`}>
        <table>
            <thead><tr><th scope="col">Where?</th><th scope="col">First</th><th scope="col">Final</th></tr></thead>
            <tbody>{Object.entries(choices).map(([key,label])=><tr key={key}>
                <th scope="row">{label}</th>
                {['First','Final'].map(stage=><td key={stage}><label>
                    <input type="radio" name={number+'-'+stage} value={key} aria-label={stage+' · '+label}/>
                </label></td>)}
            </tr>)}</tbody>
        </table>
        <label className="check"><input type="checkbox" name={number+'-asked'}/>I asked {other} for more detail</label>
        <button type="reset">Clear turn {number}</button>
    </form>;
}

function Turn({turn,sheet}) {
    const {lang,other,scene}=sheet;
    const ask=turn.action==='ask';
    return <section className={turn.action} aria-labelledby={'turn'+turn.number}>
        <div className="prompt">
            <h2 id={'turn'+turn.number}><span>{turn.number}</span>{ask?'Ask':'Tell'} {other}</h2>
            <div className="word"><Prop name={turn.item}/><p>
                <strong lang={lang}>{turn.label}</strong>
                <span>{turn.english}</span>
            </p></div>
            <p>{ask?'Ask where it is. Mark what you understand first. Check anything unclear, then mark your final choice.':
                turn.pause?<><b>First, name only the table or suitcase.</b> Wait for a question before giving the exact spot.</>:
                'Wait for the question. Describe the spot in your own words. Keep your picture hidden.'}</p>
        </div>
        {ask?<Listener turn={turn} other={other}/>:<Picture turn={turn} scene={scene}/>}
    </section>;
}

export default function Sheet({sheet,logo}) {
    const {role,id,lang,title,language,table}=sheet;
    return <main>
        <header>
            <div><p className="brand"><img alt="" height="25" width="23" src={logo}/> LingoLift <span>Lost &amp; found</span></p>
                <h1>{title}</h1></div>
            <div className={'identity '+role}><RoleBadge role={role}/><span>{id}<small>{language}</small></span></div>
        </header>
        <p className="intro">Help each other find four lost things. Use {language}. Keep your page private. Skip any turn.</p>
        <div className="terms">
            <span><b lang={lang}>{table}</b> <span>table</span></span>
            <span><b lang={lang}>{sheet.case}</b> <span>suitcase</span></span>
        </div>
        <div className="turns">
            {sheet.turns.map(turn=><Turn key={turn.number} turn={turn} sheet={sheet}/>)}
        </div>
        <footer><strong>After turn 4</strong> Compare your choices with your partner’s pictures. Which clue helped?
            <p>Your marks stay on this page. Close it to finish. You can also print a copy.</p>
        </footer>
    </main>;
}
