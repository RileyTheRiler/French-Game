import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Milestone } from 'lucide-react';
import { levels, place, stages } from './model';
import { placementCards } from './course';
import { useLearner } from './useLearner';
import { LensSwitch } from './Elements';
import { Character } from './world/Avatar';
import Exercise from './components/Exercise';
import CheckReview from './components/CheckReview';
import { stopExample } from './courseAudio';
import './session.css';

export default function CheckIn() {
    const { lang, language, profile, update } = useLearner();
    const [band, setBand] = useState(null);
    const [details, setDetails] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [reviews, setReviews] = useState([]);
    const heading = useRef(null);
    const navigate = useNavigate();
    const passed = details.filter((entry) => entry.passed);
    const stage = passed.reduce((n, r) => Math.max(n, r.band + 1), 0);
    const result = details.at(-1);
    const next = result ? result.band + (result.passed ? 1 : -1) : null;
    const more = result && !!levels[next] && !details.find((row) => row.band === next);
    const info = stages[stage];

    useEffect(() => {
        heading.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        return () => stopExample();
    }, [band, answers.length]);

    function finish(response) {
        const responses = [...answers, response];
        if (responses.length !== 4) {
            setAnswers(responses);
            return;
        }
        const score = responses.filter((item) => item.correct).length;
        const production = response.correct;
        setDetails([...details, { band, score, production, passed: score >= 3 && production }]);
        setReviews([{ band, responses }, ...reviews]);
        setAnswers([]);
        setBand(null);
    }

    function start() {
        update((p) => {
            const after = place(p, info.level, details);
            return { ...after, position: after.highest };
        });
        navigate('/');
    }

    return (
        <div className="ll-session">
            <div className="ll-row ll-spread ll-session-nav">
                <Link to="/" className="ll-link">
                    <ChevronLeft size={18} /> World
                </Link>
                <LensSwitch />
            </div>
            <div className="ll-panel ll-check">
                <span className="ll-kicker">
                    <Milestone size={17} /> {language.name} starting check
                </span>
                {band !== null ? (
                    <>
                        <h1 ref={heading} tabIndex={-1}>
                            {levels[band]} · {answers.length + 1} of 4
                        </h1>
                        <Exercise
                            key={band + '-' + answers.length}
                            original={placementCards(lang, band)[answers.length]}
                            finish={finish}
                        />
                    </>
                ) : !result ? (
                    <>
                        <h1 ref={heading} tabIndex={-1}>
                            Where shall we start?
                        </h1>
                        <p>
                            Choose a starting point. Try four tasks in reading, conversation, grammar and writing.
                            We’ll suggest another set if you’d like to narrow it down.
                        </p>
                        <div className="ll-check-list">
                            {levels.map((level, i) => (
                                <button key={level} type="button" className="ll-choice" onClick={() => setBand(i)}>
                                    <b>{level}</b>
                                    <span>{stages[i + 1].skill}</span>
                                    <ArrowRight size={19} />
                                </button>
                            ))}
                        </div>
                        <p className="ll-subtle">
                            New to {language.name}? <Link to="/">Start with first words</Link>. This short sample
                            helps choose a game stage. It can’t measure every aspect of proficiency.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 ref={heading} tabIndex={-1}>
                            {levels[result.band]} · {result.score} of 4 correct
                        </h1>
                        <p>
                            Three correct answers, including the written answer, open this stage.{' '}
                            {result.passed
                                ? 'You met both conditions.'
                                : !result.production
                                  ? 'Revisit the written form.'
                                  : 'Let’s build confidence with a more familiar situation.'}
                        </p>
                        <CheckReview reviews={reviews} />
                        {more && (
                            <button type="button" className="ll-btn" onClick={() => setBand(next)}>
                                Try {levels[next]} <ArrowRight size={18} />
                            </button>
                        )}
                        {(!more || stage > 0) && (
                            <div className="ll-placement">
                                <div className="ll-portrait">
                                    <Character portrait stage={Math.max(stage, profile.highest)} />
                                </div>
                                <div>
                                    <span className="ll-label">Suggested practice</span>
                                    <h2>{info.level}</h2>
                                    <p>
                                        {profile.highest > stage
                                            ? 'Your character keeps every unlocked place.'
                                            : info.name + ' · ' + info.freedom}
                                    </p>
                                </div>
                            </div>
                        )}
                        {(!more || stage > 0) && (
                            <button type="button" className="ll-btn secondary" onClick={start}>
                                Use this starting point <ArrowRight size={18} />
                            </button>
                        )}
                        <Link className="ll-link" to="/">
                            Leave without changing my profile
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}
