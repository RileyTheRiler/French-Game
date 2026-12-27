import { useState, useRef, useEffect } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Repeat1, ArrowRight, AudioLines } from 'lucide-react';
import Words from '../../pronunciation/Words';
import { clockTime } from '../../learning/sceneAudio';
import ExampleAudio from '../FrenchAudioButton';
import { Button } from '../ui/Button';
import SubtitleOverlay from '../VideoImmersion/SubtitleOverlay';
import useScenePlayer from '../VideoImmersion/useScenePlayer';
import Stage from '../VideoImmersion/Stage';
import '../VideoImmersion/scenes.css';

export default function MediaPlayer({ clip, onQuizStart, retry }) {
    const {
        audio,
        ready,
        problem,
        line,
        playing,
        speed,
        seconds,
        duration,
        seek,
        changeSpeed,
        goTo,
        play,
        toggle
    } = useScenePlayer(clip);
    const [captions, setCaptions] = useState('both');
    const title = useRef(null);
    useEffect(() => {
        title.current.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }, []);
    const { lang } = clip;
    const language = lang === 'es' ? 'Spanish' : 'French';
    const turn = clip.transcript[line];
    const controls = [
        ['Start over', RotateCcw, () => goTo(0), false],
        ['Previous line', SkipBack, () => goTo(line - 1), line === 0],
        [playing ? 'Pause scene' : 'Play scene', playing ? Pause : Play, toggle, !ready],
        ['Next line', SkipForward, () => goTo(line + 1), line === clip.transcript.length - 1],
        ['Replay this line', Repeat1, () => play(line), !ready]
    ];
    return (
        <div data-explicit-words className="scene-player">
            <h2 tabIndex={-1} ref={title} className="scene-title">
                <Words lang={lang}>{clip.titleLocal}</Words>
            </h2>
            <p className="scene-goal">{clip.goal}</p>
            <div className="scene-layout">
                <div>
                    <section className="scene-window" aria-label="Illustrated listening scene">
                        <audio preload="auto" ref={audio} />
                        <Stage clip={clip} line={line} playing={playing} />
                        <SubtitleOverlay
                            lang={lang}
                            turn={turn}
                            name={clip.cast[turn.speaker][0]}
                            captions={captions}
                        />
                        <div className="scene-controls">
                            <div className="scene-time">
                                <span>{clockTime(seconds)}</span>
                                <input
                                    type="range"
                                    min={0}
                                    max={duration}
                                    step={0.01}
                                    value={Math.min(duration, seconds)}
                                    aria-label="Scene position"
                                    aria-valuetext={clockTime(seconds) + ' of ' + clockTime(duration)}
                                    disabled={!ready}
                                    onChange={(e) => seek(Number(e.target.value))}
                                />
                                <span>{clockTime(duration)}</span>
                            </div>
                            <div className="scene-buttons">
                                {controls.map(([name, Icon, action, disabled], index) => (
                                    <button
                                        type="button"
                                        title={name}
                                        aria-label={name}
                                        key={index}
                                        disabled={disabled}
                                        onClick={action}
                                    >
                                        <Icon
                                            size={index === 2 ? 24 : 19}
                                            fill={index === 2 ? 'currentColor' : 'none'}
                                        />
                                    </button>
                                ))}
                            </div>
                            <div className="scene-prefs">
                                <label>
                                    Speed
                                    <select value={speed} onChange={(e) => changeSpeed(Number(e.target.value))}>
                                        {[0.6, 0.75, 1, 1.25, 1.5].map((rate) => (
                                            <option key={rate} value={rate}>
                                                {rate}×
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label>
                                    Captions
                                    <select value={captions} onChange={(e) => setCaptions(e.target.value)}>
                                        <option value="both">Bilingual</option>
                                        <option value={lang}>{language}</option>
                                        <option value="english">English</option>
                                        <option value="off">Off</option>
                                    </select>
                                </label>
                            </div>
                        </div>
                    </section>
                    {!ready &&
                        (problem ? (
                            <div role="status" className="scene-warning">
                                Audio unavailable. Use the arrows to read each line, or try again when connected.
                                <Button variant="outline" onClick={retry}>
                                    Retry audio
                                </Button>
                            </div>
                        ) : (
                            <p role="status" className="my-3">
                                Getting the recording ready…
                            </p>
                        ))}
                    <p className="scene-helper">
                        One synthetic voice reads the parts. Choose a {language} word to pause and inspect the
                        sounds.
                    </p>
                    <Button className="w-full" onClick={onQuizStart}>
                        Check understanding <ArrowRight size={17} />
                    </Button>
                </div>
                <aside className="scene-notes" aria-label="Listening notes">
                    <details>
                        <summary>
                            Transcript · {line + 1} of {clip.transcript.length}
                        </summary>
                        <ol>
                            {clip.transcript.map((part, i) => (
                                <li key={part.id} aria-current={i === line ? 'step' : undefined}>
                                    <button
                                        type="button"
                                        className="scene-replay"
                                        disabled={!ready}
                                        onClick={() => play(i)}
                                        aria-label={'Play line ' + (i + 1)}
                                    >
                                        <AudioLines size={17} /> {i + 1} · {clip.cast[part.speaker][0]}
                                    </button>
                                    <div className="scene-text">
                                        <Words lang={lang}>{part.text}</Words>
                                    </div>
                                    <p>{part.english}</p>
                                </li>
                            ))}
                        </ol>
                    </details>
                    <details>
                        <summary>Useful phrases</summary>
                        {clip.vocabulary.map((item) => (
                            <div key={item.text} className="scene-term">
                                <div>
                                    <strong>
                                        <Words lang={lang}>{item.text}</Words>
                                    </strong>
                                    <p>{item.english}</p>
                                </div>
                                <span onClickCapture={() => audio.current.pause()}>
                                    <ExampleAudio lang={lang} text={item.text} label={'Hear ' + item.text} />
                                </span>
                            </div>
                        ))}
                    </details>
                    <div className="scene-retell">
                        <h3>Try it aloud</h3>
                        <p>{clip.retell}</p>
                    </div>
                </aside>
            </div>
        </div>
    );
}
