import { useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { stopExample } from '../courseAudio';
import { Prop } from '../world/Props';
import samples from './firstReports.json';
import later from './laterReports.json';
import { familyRequest } from './requests';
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

function FamilyRequest({word,lang,next,heading}) {
    const [show,reveal]=useState(false);
    const {line,meaning,prompt,thing}=familyRequest(lang,word.object);
    const answer=useId();
    const cue=useId();
    return <div className="kite-request">
        <div className="kite-request-title">
            <Prop name={word.object}/>
            <h4 ref={heading} tabIndex={-1} aria-describedby={cue}>Ask for {thing}</h4>
        </div>
        <p id={cue}>{prompt} Try it in your own words first.</p>
        <button type="button" className="ll-btn secondary" aria-expanded={show} aria-controls={answer}
            onClick={()=>{stopExample();reveal(!show);}}>
            {show?'Hide request':'Show request'}
        </button>
        <div id={answer} hidden={!show}>
            {show && <div className="kite-request-model">
                <div className="ll-label">Game example</div>
                <div className="request-line"><Line>{line}</Line></div>
                <p>{meaning}</p>
                <div className="ll-row">
                    <Listen text={line}/>
                    <Listen text={line} slow/>
                </div>
                <p>{lang==='fr'?
                    <>Use <Line>je</Line> for “I”. The verb <Line>vouloir</Line> becomes <Line>veux</Line> here.</>:
                    <>The verb <Line>querer</Line> becomes <Line>quiero</Line>. The ending tells us who wants it.</>}
                </p>
                <p>That’s a direct way to answer someone you know. In a shop, you can ask more politely.</p>
            </div>}
        </div>
        <button type="button" className="ll-link" onClick={next}>Another picture <ArrowRight size={17} aria-hidden="true"/></button>
    </div>;
}

function LaterReports({word,lang,onNext}) {
    const [open,setOpen]=useState(false);
    const [together,setTogether]=useState(false);
    const heading=useRef(null);
    const id=useId();
    const {reports,items,want,combinations}=later[lang];
    const {said,withVerb,withJeAt24}=items[word.object];
    const counts=together?withVerb:said;

    function change(showBoth) {
        stopExample();
        setTogether(showBoth);
    }

    function next() {
        stopExample();
        onNext();
        requestAnimationFrame(()=>{
            heading.current?.focus({preventScroll:true});
            heading.current?.scrollIntoView({block:'start'});
        });
    }

    return <div className="kite-later">
        <button type="button" className="ll-link" aria-controls={id} aria-expanded={open}
            onClick={()=>{stopExample();setOpen(!open);}}>
            18 to 30 months <ChevronDown size={17} aria-hidden="true"/>
        </button>
        <div id={id} hidden={!open}>
            {open && <>
                <h4>Which words did children say?</h4>
                <p>Choose what to count on the later checklist. How many reports marked the noun? How many also marked the verb “to want”?</p>
                <div className="kite-counts" role="group" aria-label="Reports to count">
                    <button type="button" aria-pressed={!together} onClick={()=>change(false)}>Noun</button>
                    <button type="button" aria-pressed={together} onClick={()=>change(true)}>Noun and verb</button>
                </div>
                <div aria-live="polite" aria-atomic="true">
                    <div className="kite-sample-label">
                        <div><Line>{samples[lang].items[word.object].word}</Line> <span>· {word.meaning}</span></div>
                        {together && <div className="kite-verb">
                            <div><span>+</span> <Line>{want.word}</Line> <span>· to want</span></div>
                            <Listen text={want.word} compact/>
                        </div>}
                    </div>
                    <dl>
                        {Object.entries(reports).map(([age,total])=>
                            <ReportRow key={age} label={age+' months'} count={counts[age]} total={total}/>
                        )}
                    </dl>
                </div>
                <p>The groups change with age. These counts can’t tell us how one child grew.</p>
                {together && <div className="kite-grammar-note">
                    <h4>Did they say a sentence?</h4>
                    <p>The checklist asks about separate words. Even if both were marked, we don’t know whether the child said them together.</p>
                    {lang==='fr'?
                        <p>At 24 months, {withJeAt24} of these {withVerb[24]} reports also marked <Line>je</Line> (“I”). We wrote the example below for the game.</p>:
                        <p>In a separate sample at {combinations.month} months, {combinations.reported} of {combinations.reports} reports mentioned word combinations. That question didn’t tell us which words.</p>}
                </div>}
                <FamilyRequest key={word.object} word={word} lang={lang} heading={heading} next={next}/>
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
    function nextPicture() {
        const next=(course.first.indexOf(word)+1)%course.first.length;
        select(course.first[next].object);
    }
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
        <LaterReports word={word} lang={lang} onNext={nextPicture}/>
        <a href="https://github.com/RileyTheRiler/French-Game/blob/main/docs/GROWTH.md#what-the-observations-support"
            target="_blank" rel="noreferrer">Wordbank data and sources <ExternalLink size={14} aria-hidden="true"/>
            <span className="kite-sr"> (opens in a new tab)</span>
        </a>
    </section>;
}
