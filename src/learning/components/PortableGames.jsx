import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, FileText } from 'lucide-react';
import { gamesFile, sheetFile, downloadPath } from '../portable';

export default function PortableGames({ offline }) {
    const box=useRef(null);
    const { hash }=useLocation();
    useEffect(()=>{
        if (hash!=='#offline-games') return;
        // Progress loads lazily. Wait for the page's initial focus and
        // scroll reset, even when this component was already in cache.
        const frame=requestAnimationFrame(()=>{
            box.current.focus({ preventScroll:true });
            box.current.scrollIntoView({ block:'start' });
        });
        return ()=>cancelAnimationFrame(frame);
    },[hash]);

    return <section ref={box} className="ll-panel ll-current ll-portable" id="offline-games" tabIndex={-1}
        aria-labelledby="portable-title">
        <h3 id="portable-title">Three short games</h3>
        <p>Take the ball story, a sound challenge and Lantern Night with you in one file.
            Choose French or Spanish when you open it in a browser.</p>
        <p className="ll-subtle">This copy saves no progress. To try a scene with someone, you can also
            save a separate sheet for private notes.</p>
        {offline ?
            <p role="status">Connect to download the files. Already saved them? Open them from your downloads.</p> :
            <div>
                <a className="ll-btn secondary" href={downloadPath(gamesFile)} download={gamesFile}>
                    <Download size={18} aria-hidden="true"/> Download games
                </a>
                <a className="ll-link" href={downloadPath(sheetFile)} download={sheetFile}>
                    <FileText size={18} aria-hidden="true"/> Get the optional sheet
                </a>
            </div>
        }
    </section>;
}
