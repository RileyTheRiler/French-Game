import { stopExample } from './courseAudio';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AudioLines, ChartNoAxesColumn, ChevronDown, Compass, Gamepad2 } from 'lucide-react';
import { useInstall } from './useInstall';
import { languages } from './model';
import { Learner, useLearner, useLearningState } from './useLearner';
import SoundLens from '../pronunciation/SoundLens';
import World from './world/World';
import ActivityBoundary from './ActivityBoundary';
import './lingolift.css';

const FrenchCollection = lazy(() => import('../App'));
const TownMap = lazy(() => import('./world/TownMap'));
const Meet = lazy(() => import('./town/Meet'));
const Practice = lazy(() => import('./Practice'));
const Messages = lazy(() => import('./messages/Messages'));
const Scenes = lazy(() => import('./scenes/Scenes'));
const Storybook = lazy(() => import('./story/Storybook'));
const Session = lazy(() => import('./Session'));
const Relay = lazy(() => import('./relay/Relay'));
const Spelling = lazy(() => import('./spelling/Spelling'));
const Work = lazy(() => import('./work/Work'));
const Lessons = lazy(() => import('./lessons/Lessons'));
const Guide = lazy(() => import('./Guide'));
const Progress = lazy(() => import('./Progress'));
const ReadPage = lazy(() => import('./reader/ReadPage'));
const SoundPractice = lazy(() => import('./SoundPractice'));
const SoundWalk = lazy(() => import('./SoundWalk'));
const Rehearsal = lazy(() => import('./Rehearsal'));
const Travel = lazy(() => import('./Travel'));
const Sounds = lazy(() => import('./Sounds'));
const Together = lazy(() => import('./stickers/Together.jsx'));
const Lantern = lazy(() => import('./lantern/Lantern'));
const BookExchange = lazy(() => import('./exchange/Exchange'));
const KiteReturn = lazy(() => import('./return/KiteReturn'));
const Garden = lazy(() => import('./garden/Garden'));
const StickerBook = lazy(() => import('./stickers/StickerBook'));
const Picnic = lazy(() => import('./picnic/Picnic'));
const GrowingUp = lazy(() => import('./growth/GrowingUp'));
const CheckIn = lazy(() => import('./CheckIn'));

function Header() {
    const { lang, language, changeLanguage } = useLearner();
    return <header className="ll-header"><div className="ll-wrap">
        <Link className="ll-brand" to="/" aria-label="LingoLift home">
            <img src="/lingolift.svg" width="39" height="43" alt=""/>LingoLift
        </Link>
        <nav className="ll-nav" aria-label="Main">
            <NavLink to="/" end><Compass/>World</NavLink>
            <NavLink to="/practice"><Gamepad2/>Practice</NavLink>
            <NavLink to="/sounds"><AudioLines/>Sounds</NavLink>
            <NavLink to="/progress"><ChartNoAxesColumn/>Progress</NavLink>
        </nav>
        <label className="ll-language">
            <span className={'ll-flag ' + lang} aria-hidden="true"/>
            <span>{language.name}</span><ChevronDown size={16}/>
            <select aria-label="Learning language" value={lang} onChange={e => changeLanguage(e.target.value)}>
                {Object.entries(languages).map(([key, value]) =>
                    <option value={key} key={key}>{value.name}</option>)}
            </select>
        </label>
    </div></header>;
}

function Layout({ installation }) {
    const state = useLearningState();
    const { lang, language, error, inspect, toggle } = state;
    const { pathname } = useLocation();
    const main = useRef(null);
    useEffect(() => {
        document.title = `LingoLift · Learn ${language.name} through play`;
        window.scrollTo(0, 0);
        main.current?.focus({ preventScroll: true });
        return () => stopExample();
    }, [pathname, language]);
    return <Learner.Provider value={{ ...state, installation }}>
        <div className="ll-app" data-inspect={inspect}>
            <a href="#main" className="ll-skip">Skip to activity</a>
            <Header />
            <SoundLens key={lang+pathname} lang={lang} enabled={inspect} onToggle={toggle}/>
            <main id="main" ref={main} tabIndex={-1} className="ll-main ll-wrap">
                {installation.offline && <p className="ll-warning" role="status">Offline · Your progress stays on this device. Saved audio is available.</p>}
                {error && <p className="ll-warning" role="alert">{error}</p>}
                <Suspense fallback={<p role="status">Opening {language.name}…</p>}>
                    <ActivityBoundary key={lang + pathname}>
                        <Outlet />
                    </ActivityBoundary>
                </Suspense>
            </main>
        </div>
    </Learner.Provider>;
}

export default function LingoLift() {
    const installation = useInstall();
    return <Suspense fallback={<p role="status">Opening LingoLift…</p>}>
        <Routes>
            <Route element={<Layout installation={installation}/>}>
                <Route index element={<World/>}/>
                <Route path="garden" element={<Garden/>}/>
                <Route path="stickers" element={<StickerBook/>}/>
                <Route path="stickers/together" element={<Together/>}/>
                <Route path="picnic" element={<Picnic/>}/>
                <Route path="lantern-night" element={<Lantern/>}/>
                <Route path="book-exchange" element={<BookExchange/>}/>
                <Route path="picnic/kite" element={<KiteReturn/>}/>
                <Route path="grow/:id?" element={<GrowingUp/>}/>
                <Route path="map" element={<TownMap/>}/>
                <Route path="meet/:id?" element={<Meet/>}/>
                <Route path="relay/:id?" element={<Relay/>}/>
                <Route path="messages/:id?" element={<Messages/>}/>
                <Route path="scenes/:id?" element={<Scenes/>}/>
                <Route path="story/:level?" element={<Storybook/>}/>
                <Route path="practice" element={<Practice/>}/>
                <Route path="practice/:mode" element={<Session/>}/>
                <Route path="mission/:unitId" element={<Session/>}/>
                <Route path="spelling/:id?" element={<Spelling/>}/>
                <Route path="work" element={<Work/>}/>
                <Route path="lessons" element={<Lessons/>}/>
                <Route path="evidence" element={<Guide/>}/>
                <Route path="progress" element={<Progress/>}/>
                <Route path="sounds/walk" element={<SoundWalk/>}/>
                <Route path="sounds/rehearsal" element={<Rehearsal/>}/>
                <Route path="sounds/travel" element={<Travel/>}/>
                <Route path="sounds/read" element={<ReadPage/>}/>
                <Route path="sounds/practice" element={<SoundPractice/>}/>
                <Route path="sounds" element={<Sounds/>}/>
                <Route path="check-in" element={<CheckIn/>}/>
            </Route>
            <Route path="*" element={<ActivityBoundary standalone><FrenchCollection installation={installation}/></ActivityBoundary>}/>
        </Routes>
    </Suspense>;
}
