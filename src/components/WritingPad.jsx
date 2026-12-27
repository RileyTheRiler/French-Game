import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Undo, Eraser, Eye, EyeOff, Check, RotateCcw } from 'lucide-react';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useProgress } from '../context/ProgressContext';
import { getDifficultyConfig } from './ui/DifficultyDial';
import { ACCENT_CHARACTERS, TRACE_WORDS } from '../data/tracing';
import FrenchAudioButton from './FrenchAudioButton';
import Words from '../pronunciation/Words';
import { stopExample } from '../learning/courseAudio';

const inks = { Black: '#172033', Blue: '#1652c7', Purple: '#792ecb', Green: '#006b49', Red: '#bf2430' };
const lines = [2, 4, 6, 8];
const SIZE = 900;

function point(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    return [((event.clientX - rect.left) * SIZE) / rect.width, ((event.clientY - rect.top) * SIZE) / rect.height];
}

function draw(ctx, stroke) {
    const { points, width, ink } = stroke;
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (points.length === 1) {
        ctx.arc(...points[0], width / 2, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.moveTo(...points[0]);
        for (const p of points.slice(1)) ctx.lineTo(...p);
        ctx.stroke();
    }
}

// Keep the guide behind the drawing. Undo and resizing use the original
// points, so switching a guide on or off never erases the learner's stroke.
function Trace({ target, guide, color, width, onComplete }) {
    const pad = useRef(null);
    const current = useRef(null);
    const [strokes, setStrokes] = useState([]);
    const [typed, setTyped] = useState('');
    useLayoutEffect(() => {
        const ctx = pad.current.getContext('2d');
        ctx.clearRect(0, 0, SIZE, SIZE);
        strokes.forEach((stroke) => draw(ctx, stroke));
    }, [strokes]);
    function start(event) {
        if (!event.isPrimary || event.button !== 0 || current.current) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        const stroke = { id: event.pointerId, ink: color, width: width * 3, points: [point(event)] };
        current.current = stroke;
        draw(pad.current.getContext('2d'), stroke);
    }
    function move(event) {
        const stroke = current.current;
        if (stroke?.id !== event.pointerId) return;
        const last = stroke.points.at(-1);
        const next = point(event);
        stroke.points.push(next);
        draw(pad.current.getContext('2d'), { ...stroke, points: [last, next] });
    }
    function finish(event) {
        const stroke = current.current;
        if (stroke?.id !== event.pointerId) return;
        current.current = null;
        setStrokes((previous) => [...previous, stroke]);
    }
    const matches = typed.normalize('NFC').trim().toLowerCase() === target.toLowerCase();
    return (
        <>
            <div className="relative bg-white rounded-2xl overflow-hidden">
                {guide && (
                    <div
                        className="absolute inset-0 grid place-items-center select-none text-indigo-300 font-serif"
                        aria-hidden="true"
                        style={{
                            fontSize:
                                target.length === 1
                                    ? 'min(48vw, 11rem)'
                                    : `min(${120 / target.length}vw, ${440 / target.length}px)`
                        }}
                    >
                        {target}
                    </div>
                )}
                <canvas
                    ref={pad}
                    width={SIZE}
                    height={SIZE}
                    className="relative block w-full aspect-square cursor-crosshair touch-none"
                    aria-label={'Draw ' + target + ' here or type it below'}
                    onPointerDown={start}
                    onPointerMove={move}
                    onPointerUp={finish}
                    onLostPointerCapture={finish}
                    onPointerCancel={finish}
                />
            </div>
            <div className="flex justify-center gap-2">
                <Button
                    variant="outline"
                    className="flex-1 min-h-11"
                    disabled={!strokes.length}
                    onClick={() => setStrokes(strokes.slice(0, -1))}
                >
                    <Undo size={17} /> Undo
                </Button>
                <Button
                    variant="outline"
                    className="flex-1 min-h-11"
                    disabled={!strokes.length}
                    onClick={() => setStrokes([])}
                >
                    <Eraser size={17} /> Clear
                </Button>
            </div>
            <details className="text-slate-200">
                <summary className="cursor-pointer py-2">Use a keyboard</summary>
                <input
                    aria-label="Type the example"
                    value={typed}
                    onChange={(event) => setTyped(event.target.value)}
                    lang="fr"
                    autoComplete="off"
                    spellCheck="false"
                    className="w-full rounded-xl py-2 px-3 bg-slate-800 text-white"
                />
                <span role="status">
                    {typed && (matches ? 'The spelling matches.' : 'Compare the letters and accents.')}
                </span>
            </details>
            <Button className="w-full" onClick={onComplete} disabled={!strokes.length && !matches}>
                <Check size={18} /> Done
            </Button>
        </>
    );
}

function WritingPad() {
    const navigate = useNavigate();
    const { addXP, incrementStat, globalDifficulty } = useProgress();
    const [showGuide, setShowGuide] = useState(() => getDifficultyConfig(globalDifficulty).showHints);
    const [color, setColor] = useState(inks.Black);
    const [width, setWidth] = useState(4);
    const [characters, setCharacters] = useState(true);
    const [index, setIndex] = useState(0);
    const items = characters ? ACCENT_CHARACTERS : TRACE_WORDS;
    const item = items[index];
    const text = characters ? item?.example : item?.word;
    const exit = () => navigate('/french');

    useEffect(() => {
        window.scrollTo(0, 0);
        return () => stopExample();
    }, [item]);
    function complete() {
        const last = index + 1 === items.length;
        addXP(last ? 12 : 2);
        if (last) incrementStat('writingPadSessions');
        setIndex(index + 1);
    }
    function choose(mode) {
        if (mode !== characters) {
            setCharacters(mode);
            setIndex(0);
        }
    }

    return (
        <GameLayout title="Writing Practice" subtitle="Try the accents, then trace a word" onBack={exit}>
            <div data-explicit-words className="mx-auto max-w-sm space-y-4 pb-20">
                <div className="flex gap-2">
                    <Button
                        className="flex-1 px-3"
                        variant={characters ? 'primary' : 'outline'}
                        aria-pressed={characters}
                        onClick={() => choose(true)}
                    >
                        Characters
                    </Button>
                    <Button
                        className="flex-1 px-3"
                        variant={!characters ? 'primary' : 'outline'}
                        aria-pressed={!characters}
                        onClick={() => choose(false)}
                    >
                        Words
                    </Button>
                </div>
                {item ? (
                    <>
                        <div className="flex gap-2 justify-between items-center">
                            <div>
                                <span role="status" className="text-sm text-slate-300">
                                    {index + 1} / {items.length}
                                </span>
                                {characters && (
                                    <p className="text-base text-white" lang="fr">
                                        <strong className="text-2xl">{item.char}</strong> · {item.name}
                                    </p>
                                )}
                                <h2 className="text-xl text-cyan-200 font-bold">
                                    <Words>{text}</Words>
                                </h2>
                                {!characters && (
                                    <p className="text-sm text-slate-300">
                                        {item.english} · {item.difficulty}
                                    </p>
                                )}
                            </div>
                            <FrenchAudioButton key={text} text={text} label="Listen to example" />
                            <Button
                                size="icon"
                                variant="outline"
                                className="shrink-0 w-11 h-11"
                                aria-label="Tracing guide"
                                aria-pressed={showGuide}
                                onClick={() => setShowGuide(!showGuide)}
                            >
                                {showGuide ? <Eye size={20} /> : <EyeOff size={20} />}
                            </Button>
                        </div>
                        <p className="text-sm text-slate-300">
                            Draw the {characters ? 'character' : 'word'} and compare it with the guide.
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-2">
                            <div className="flex gap-1" role="group" aria-label="Ink colour">
                                {Object.entries(inks).map(([name, value]) => (
                                    <button
                                        key={name}
                                        className="grid place-items-center w-9 h-9 border rounded-full text-white aria-pressed:ring-2 ring-white"
                                        aria-label={name}
                                        aria-pressed={value === color}
                                        style={{ backgroundColor: value }}
                                        onClick={() => setColor(value)}
                                    >
                                        {value === color && <Check size={16} />}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-1" role="group" aria-label="Stroke width">
                                {lines.map((size) => (
                                    <button
                                        key={size}
                                        aria-label={'Width ' + size}
                                        aria-pressed={size === width}
                                        className="w-9 h-9 grid place-items-center rounded-full bg-slate-800 aria-pressed:bg-indigo-600"
                                        onClick={() => setWidth(size)}
                                    >
                                        <span
                                            className="bg-white rounded-full"
                                            style={{ width: size * 2, height: size * 2 }}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <Trace
                            key={characters + '-' + index}
                            target={item.char || item.word}
                            guide={showGuide}
                            color={color}
                            width={width}
                            onComplete={complete}
                        />
                    </>
                ) : (
                    <Card initial={false} className="space-y-5">
                        <h2 className="text-2xl font-bold text-white">Practice complete</h2>
                        <p>
                            You practised {items.length} {characters ? 'characters' : 'words'}. Try them again with
                            the guide hidden.
                        </p>
                        <Button className="w-full" onClick={() => setIndex(0)}>
                            <RotateCcw size={16} /> Practice again
                        </Button>
                        <Button className="w-full" variant="outline" onClick={exit}>
                            Return to menu
                        </Button>
                    </Card>
                )}
            </div>
        </GameLayout>
    );
}
export default WritingPad;
