import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { Prop } from '../world/Props';
import samples from './firstReports.json';

// Each row has the same denominator. The two flags overlap, so the counts
// belong on separate bars. They have no connection to the player's record.
function ReportRow({label,count,total}) {
    return <div className="kite-report-row">
        <dt>{label}</dt>
        <dd>
            <span className="kite-scale" aria-hidden="true"><span style={{width:100*count/total+'%'}}/></span>
            <strong>{count} of {total}</strong>
        </dd>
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
        <a href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/GROWTH.md#what-the-observations-support"
            target="_blank" rel="noreferrer">Wordbank data and sources <ExternalLink size={14} aria-hidden="true"/>
            <span className="kite-sr"> (opens in a new tab)</span>
        </a>
    </section>;
}
