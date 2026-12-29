import { useId, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { Prop } from '../world/Props';
import samples from './firstReports.json';
import later from './laterReports.json';
import PicturePhrase from './PicturePhrase';

// At 12 months the two flags overlap. Later, the sample size changes.
// Keep each denominator visible. No counts come from the player's record.
function ReportRow({label,count,total}) {
    return <div className="kite-report-row">
        <dt>{label}</dt>
        <dd>
            <span className="kite-scale" aria-hidden="true"><span style={{width:100*count/total+'%'}}/></span>
            <strong>{count} of {total}</strong>
        </dd>
    </div>;
}

function LaterReports({word,lang}) {
    const [open,setOpen]=useState(false);
    const id=useId();
    const {reports,items,grammar}=later[lang];
    const said=items[word.object].said;
    return <div className="kite-later">
        <button type="button" className="ll-link" aria-controls={id} aria-expanded={open}
            onClick={()=>setOpen(!open)}>
            18 to 30 months <ChevronDown size={17} aria-hidden="true"/>
        </button>
        <div id={id} hidden={!open}>
            {open && <>
                <h4>Saying the word</h4>
                <p>A second checklist asked which words children said. Each bar shows the share of reports marking the noun at that age.</p>
                <div aria-live="polite" aria-atomic="true">
                    <div className="kite-sample-label">
                        <div><Line>{samples[lang].items[word.object].word}</Line> <span>· {word.meaning}</span></div>
                    </div>
                    <dl>
                        {Object.entries(reports).map(([age,total])=>
                            <ReportRow key={age} label={age+' months'} count={said[age]} total={total}/>
                        )}
                    </dl>
                </div>
                <p>The groups change with age. These counts can’t tell us how one child grew.</p>
                <div className="kite-grammar-note">
                    <h4>Same age, different grammar</h4>
                    <p>In a separate sample at {grammar.month} months, caregivers compared {grammar.pairs} pairs of expressions.
                        Of {grammar.reports} reports, {grammar.none} marked none of the more complex options.
                        In {grammar.overHalf} reports, caregivers marked over half.</p>
                    <p>The checklist covers only some forms. A zero doesn’t mean a child has no grammar.</p>
                </div>
            </>}
        </div>
    </div>;
}

export default function FirstReports() {
    const {lang,course}=useLearner();
    const [selected,select]=useState('ball');
    const {items,reports}=samples[lang];
    const {understood,said}=items[selected];
    const word=course.first.find(w=>w.object===selected);
    return <section className="kite-reports" aria-labelledby="sample-heading">
        <div className="ll-label">Caregiver reports · {lang==='fr'?'France':'Mexico'} · 12 months</div>
        <h3 id="sample-heading">Why start by pointing?</h3>
        <p>You can understand a word before you can say it. Pick a picture to see what caregivers reported.</p>
        <div role="group" aria-label="Choose a playroom word" className="kite-sample-objects">
            {course.first.map(w=><button type="button" key={w.object} aria-label={'Reports for '+w.meaning} title={'Reports for '+w.meaning}
                aria-pressed={selected===w.object} onClick={()=>{stopExample(); select(w.object);}}>
                <Prop name={w.object}/>
            </button>)}
        </div>
        <div className="kite-sample-label">
            <div><Line>{word.answer}</Line> <span>· {word.meaning}</span></div>
            <Listen compact key={selected} text={word.answer}/>
        </div>
        <div aria-live="polite" aria-atomic="true">
            <span className="kite-sr">The word for {word.meaning}.</span>
            <dl>
                <ReportRow label="Understood" count={understood} total={reports}/>
                <ReportRow label="Also said" count={said} total={reports}/>
            </dl>
        </div>
        <p>These counts describe the noun. Everyone marked as saying it was also marked as understanding it. The checklists don’t tell us when a child could use it in a sentence.</p>
        <PicturePhrase key={selected} object={selected}/>
        <LaterReports word={word} lang={lang}/>
        <a href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/GROWTH.md#what-the-observations-support"
            target="_blank" rel="noreferrer">Wordbank data and sources <ExternalLink size={14} aria-hidden="true"/>
            <span className="kite-sr"> (opens in a new tab)</span>
        </a>
    </section>;
}
