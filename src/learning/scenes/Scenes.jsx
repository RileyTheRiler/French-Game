import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clapperboard, Play, RotateCcw } from 'lucide-react';
import { VIDEO_CONTENT } from '../../data/videoContent';
import { MEDIA_CLIPS } from '../../data/mediaClips';
import { escenas } from '../../data/scenesEs';
import { sceneReplies, sceneSteps } from '../data/sceneReplies';
import Stage from '../../components/VideoImmersion/Stage';
import MediaPlayer from '../../components/CultureMastery/MediaPlayer';
import { LensSwitch, Line, Listen } from '../Elements';
import { useLearner } from '../useLearner';
import { Options } from '../components/Input';
import { Rehearse } from '../story/Retell';
import { stopExample } from '../courseAudio';
import '../session.css';
import './scenes.css';

const library = { fr: [...VIDEO_CONTENT, ...MEDIA_CLIPS], es: escenas };
const previewCues = { studio: 'bird', route: 'fountain', kitchen: 'herb', news: 'sport' };
const groups = ['Beginner', 'Intermediate', 'Advanced'];
const sceneKey = (id) => 'scene:' + id;
const topic = (clip) => clip.titleEn || clip.title;

function Shelf({ clips }) {
    const { language, profile } = useLearner();
    return (
        <>
            <div className="ll-heading">
                <div>
                    <div className="ll-kicker">
                        <Clapperboard size={18} />
                        {language.name} practice
                    </div>
                    <h1>Listening scenes</h1>
                </div>
            </div>
            <p className="ll-subtle">
                Meet the speakers, follow the captions or turn them off. After a few questions, try a reply of your
                own.
            </p>
            {groups.map((group) => (
                <section className="ll-screen-row" key={group}>
                    <h2>{group}</h2>
                    <div className="ll-screen-grid">
                        {clips
                            .filter((clip) => clip.difficulty === group)
                            .map((clip) => {
                                const preview = clip.transcript.findIndex(
                                    (turn) => turn.cue === previewCues[clip.setting]
                                );
                                const done = Boolean(profile.completed[sceneKey(clip.id)]);
                                return (
                                    <article className="ll-panel" key={clip.id}>
                                        <Stage clip={clip} line={Math.max(1, preview)} />
                                        <div>
                                            <h3>
                                                <Line>{clip.titleLocal}</Line>
                                            </h3>
                                            <p className="ll-subtle">{topic(clip)}</p>
                                            <Link
                                                className="ll-link"
                                                to={'/scenes/' + clip.id}
                                                aria-label={'Open ' + topic(clip)}
                                            >
                                                {done ? (
                                                    <>
                                                        <Check size={18} /> Reviewed · Play again
                                                    </>
                                                ) : (
                                                    <>
                                                        <Play size={16} /> {clip.transcript.length} lines
                                                    </>
                                                )}
                                                <ArrowRight size={17} />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                    </div>
                </section>
            ))}
        </>
    );
}

function Question({ clip, index, advance }) {
    const [answer, setAnswer] = useState(null);
    const [retry, setRetry] = useState(false);
    const title = useRef(null);
    const feedback = useRef(null);
    const question = clip.comprehensionQuestions[index];
    const evidence = clip.transcript[question.line - 1];
    const correct = question.correctAnswer === answer;
    useEffect(() => {
        if (answer) feedback.current.focus();
        else {
            title.current.focus({ preventScroll: true });
            window.scrollTo(0, 0);
        }
        return () => stopExample();
    }, [answer]);
    return (
        <div className="ll-panel ll-scene-task">
            <span className="ll-label">
                Question {index + 1} of {clip.comprehensionQuestions.length}
            </span>
            <div className="ll-row ll-spread">
                <h2 tabIndex={-1} ref={title}>
                    <Line>{question.question}</Line>
                </h2>
                <Listen compact text={question.question} />
            </div>
            {!answer ? (
                <Options target options={question.options} submit={setAnswer} />
            ) : (
                <div className="ll-scene-feedback">
                    <h3 ref={feedback} tabIndex={-1}>
                        {correct ? 'You got it' : 'Listen for another clue'}
                    </h3>
                    <div className="ll-row">
                        <span>Your answer</span>
                        <strong>
                            <Line>{answer}</Line>
                        </strong>
                    </div>
                    {correct ? (
                        <>
                            <div className="ll-row">
                                <strong>
                                    <Line>{evidence.text}</Line>
                                </strong>
                                <Listen compact text={evidence.text} />
                            </div>
                            <p>{evidence.english}</p>
                            <button className="ll-btn" type="button" onClick={() => advance(!retry)}>
                                {index + 1 === clip.comprehensionQuestions.length
                                    ? 'Try it aloud'
                                    : 'Next question'}
                                <ArrowRight size={17} />
                            </button>
                        </>
                    ) : (
                        <>
                            <p>{question.clue}</p>
                            <div className="ll-row">
                                <Listen text={evidence.text} />
                                <Listen slow text={evidence.text} />
                            </div>
                            <button
                                type="button"
                                className="ll-btn"
                                onClick={() => {
                                    setRetry(true);
                                    setAnswer(null);
                                }}
                            >
                                <RotateCcw size={17} /> Try again
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

function Screening({ clip }) {
    const { lang, update } = useLearner();
    const [attempt, setAttempt] = useState(0);
    const [index, setIndex] = useState(-1);
    const [first, setFirst] = useState(0);
    const [model, meaning] = sceneReplies[lang][clip.id];
    const [nextPath, level, task] = sceneSteps[clip.id];
    const total = clip.comprehensionQuestions.length;
    const advance = (independent) => {
        const next = index + 1;
        if (independent) setFirst(first + 1);
        setIndex(next);
        if (next === total) {
            // Captions and translations are available throughout the film.
            // Keep this guided practice out of placement and proficiency data.
            update((p) => ({ ...p, completed: { ...p.completed, [sceneKey(clip.id)]: Date.now() } }));
        }
    };
    return (
        <>
            <h1 className="ll-screen-heading">{topic(clip)}</h1>
            {index === -1 ? (
                <MediaPlayer
                    clip={clip}
                    key={attempt}
                    onQuizStart={() => setIndex(0)}
                    retry={() => setAttempt(attempt + 1)}
                />
            ) : (
                <div className="ll-session ll-scene-check">
                    {index === total ? (
                        <div className="ll-panel ll-scene-task">
                            <p className="ll-label">
                                Guided practice · {first} of {total} on the first try
                            </p>
                            <Rehearse events={[model]} prompt={clip.retell} meaning={meaning} />
                            <Link className="ll-scene-next" to={nextPath}>
                                <span className="ll-label">Try it in town · {level}</span>
                                <strong>{task}</strong>
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/scenes" className="ll-link">
                                More scenes
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    ) : (
                        <Question key={index} clip={clip} index={index} advance={advance} />
                    )}
                    <button
                        className="ll-link"
                        type="button"
                        onClick={() => {
                            setIndex(-1);
                            setFirst(0);
                            stopExample();
                        }}
                    >
                        <RotateCcw size={16} /> Replay scene
                    </button>
                </div>
            )}
        </>
    );
}

export default function Scenes() {
    const { lang } = useLearner();
    const { id } = useParams();
    const clips = library[lang];
    const clip = clips.find((item) => item.id === id);
    if (id && !clip) return <Navigate replace to="/scenes" />;
    return (
        <div className="ll-screening" data-explicit-words>
            <div className="ll-row ll-spread ll-session-nav">
                <Link className="ll-link" to={clip ? '/scenes' : '/practice'}>
                    <ArrowLeft size={16} />
                    {clip ? 'All scenes' : 'Practice'}
                </Link>
                <LensSwitch />
            </div>
            {clip ? <Screening clip={clip} /> : <Shelf clips={clips} />}
        </div>
    );
}
