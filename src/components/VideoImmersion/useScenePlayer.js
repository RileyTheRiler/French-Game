import { useEffect, useRef, useState } from 'react';
import { lineAt, loadScene } from '../../learning/sceneAudio';
import { stopExample } from '../../learning/courseAudio';

// Seek just inside the take. A rounded currentTime in Firefox or WebKit
// can otherwise redisplay the previous caption at the exact boundary.
const cueStart = (cue) => (cue.start === 0 ? 0 : cue.start + 0.008);

export default function useScenePlayer(clip) {
    const audio = useRef(null);
    const limit = useRef(null);
    const requestedLine = useRef(0);
    const [cues, setCues] = useState([]);
    const [problem, setProblem] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [manualLine, setManualLine] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const ready = cues.length > 0 && !problem;
    const line = ready ? lineAt(cues, seconds) : manualLine;
    const duration = cues.at(-1)?.end || 0;

    useEffect(() => {
        const player = audio.current;
        let alive = true;
        let url;
        let frame;
        let lastTick = -1;

        function pause() {
            player.pause();
        }
        function update() {
            if (!alive) return;
            const stop = limit.current;
            if (stop && player.currentTime >= stop.end - 0.025) {
                pause();
                limit.current = null;
                player.currentTime = cueStart(stop);
            }
            const now = player.currentTime;
            if (player.paused || Math.abs(now - lastTick) >= 0.06) {
                setSeconds(now);
                lastTick = now;
            }
        }
        function animate() {
            if (player.paused || !alive) return;
            update();
            frame = requestAnimationFrame(animate);
        }
        function start() {
            setPlaying(true);
            cancelAnimationFrame(frame);
            animate();
        }
        function paused() {
            cancelAnimationFrame(frame);
            setPlaying(false);
            update();
        }
        function fail() {
            if (alive) setProblem(true);
        }

        loadScene(clip)
            .then(({ cues, audio: track }) => {
                if (!alive) return;
                url = URL.createObjectURL(track);
                player.onloadedmetadata = () => {
                    if (!alive) return;
                    // The arrows also work while the recording downloads.
                    // Keep the line the learner chose when playback becomes available.
                    const time = cueStart(cues[requestedLine.current]);
                    if (time) player.currentTime = time;
                    setSeconds(time);
                    setCues(cues);
                };
                player.src = url;
            })
            .catch(fail);
        player.onplay = start;
        player.onpause = paused;
        player.ontimeupdate = update;
        player.onended = paused;
        player.onerror = fail;
        document.addEventListener('lingolift:inspect', pause);
        return () => {
            alive = false;
            document.removeEventListener('lingolift:inspect', pause);
            cancelAnimationFrame(frame);
            player.onloadedmetadata = player.onplay = player.onpause = null;
            player.ontimeupdate = player.onended = player.onerror = null;
            player.pause();
            player.removeAttribute('src');
            player.load();
            if (url) URL.revokeObjectURL(url);
            stopExample();
        };
    }, [clip]);

    function seek(time) {
        if (!ready) return;
        limit.current = null;
        audio.current.currentTime = time;
        setSeconds(time);
    }

    function goTo(i) {
        stopExample();
        audio.current.pause();
        requestedLine.current = i;
        setManualLine(i);
        if (ready) seek(cueStart(cues[i]));
    }

    function play(i) {
        const player = audio.current;
        if (!ready) return;
        stopExample();
        if (i !== undefined) {
            seek(cueStart(cues[i]));
            limit.current = cues[i];
        } else if (player.ended || player.currentTime >= duration - 0.02) {
            seek(0);
        }
        player.playbackRate = speed;
        player.play().catch((error) => {
            if (error.name !== 'AbortError' && player.isConnected) setProblem(true);
        });
    }

    function toggle() {
        limit.current = null;
        if (audio.current.paused) play();
        else audio.current.pause();
    }
    function changeSpeed(rate) {
        audio.current.playbackRate = rate;
        setSpeed(rate);
    }

    return {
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
    };
}
