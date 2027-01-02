import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookHeart, Check, LockKeyhole, MapPin, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useLibrary } from '../../context/LibraryPreferencesContext';
import { useProgress } from '../../context/ProgressContext';
import { genres, readingLevels } from '../../data/libraryPreferences';
import { getNextRegionToUnlock, getRegionById, getUnlockedRegions } from '../../data/regionData';
import Words from '../../pronunciation/Words';
import { filterBooks, openChapter, shelfFor } from '../../utils/libraryFilters';
import ShelfArt from '../Onboarding/ShelfArt';
import ChapterReader from './ChapterReader';
import './bookshop.css';

function Book({ chapter, read, search }) {
    const { id, title, region, genre, level, blurb, wordCount } = chapter;
    return <li>
        <Link className="book-tile" to={`/librairie/${id}${search}`}>
            <div className="book-jacket">
                <ShelfArt id={genre}/>
                {read && <span className="book-read"><Check size={16} aria-hidden="true"/>Read</span>}
            </div>
            <div className="book-description">
                <span className="book-place"><MapPin size={14} aria-hidden="true"/>{getRegionById(region).name}</span>
                <h2 lang="fr"><Words interactive={false}>{title}</Words></h2>
                <p>{blurb}</p>
                <span className="book-meta">{readingLevels.find(l => l.id === level).label} · {wordCount} words</span>
                <span className="book-open">{read ? 'Read again' : 'Read chapter'}<ArrowRight size={17} aria-hidden="true"/></span>
            </div>
        </Link>
    </li>;
}

function Filter({ label, all, options, value, change }) {
    return <label>{label}
        <select value={value} onChange={event => change(event.target.value)}>
            <option value="all">{all}</option>
            {options.map(option => <option key={option.id} value={option.id}>{option.label ?? option.name}</option>)}
        </select>
    </label>;
}

function Bookshop() {
    const { level, stats } = useProgress();
    const { libraryPreferences } = useLibrary();
    const { preferredGenres } = libraryPreferences;
    const [params, setParams] = useSearchParams();
    const [showFilters, setShowFilters] = useState(false);
    const unlocked = getUnlockedRegions(level);
    const next = getNextRegionToUnlock(level);
    const themes = preferredGenres.length > 1 ? [{ id: 'mine', label: 'My genres' }, ...genres] : genres;
    const defaults = shelfFor(libraryPreferences);
    const [filters, setFilters] = useState(() => {
        const initial = { ...defaults };
        for (const [name, options] of Object.entries({ level: readingLevels, genre: themes, region: unlocked })) {
            const value = params.get(name);
            if (value === 'all' || options.some(option => option.id === value)) initial[name] = value;
        }
        return initial;
    });
    // The router can defer its URL update. Commit the user's choices together
    // immediately so a second quick selection doesn't restore an earlier one.
    function show(selection) {
        setFilters(selection);
        setParams(selection, { replace: true });
    }
    const search = '?' + new URLSearchParams(filters);
    const change = name => value => show({ ...filters, [name]: value });
    const books = filterBooks(filters, preferredGenres, unlocked);

    return <>
        <div className="book-bar" data-lens-control="">
            <Link to="/neighborhood" className="lib-link"><ArrowLeft size={17} aria-hidden="true"/>Le Quartier</Link>
            <Link to="/reading-room" className="lib-link">Classic reading room<ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
        <header className="shop-title">
            <span className="lib-edition"><BookHeart size={20} aria-hidden="true"/>French short stories</span>
            <h1 lang="fr">La Librairie</h1>
            <p>Pick a story. Tap a word to hear it, explore its sounds or save it for review.</p>
        </header>
        <button type="button" className="lib-link shop-expand" aria-expanded={showFilters}
            aria-controls="shop-filters" data-lens-control="" onClick={() => setShowFilters(open => !open)}>
            <SlidersHorizontal size={17} aria-hidden="true"/>{showFilters ? 'Hide filters' : 'Filter stories'}
        </button>
        <div id="shop-filters" className="shop-filters" data-open={showFilters} data-lens-control="">
            <Filter label="Reading comfort" all="All reading levels" options={readingLevels}
                value={filters.level} change={change('level')}/>
            <Filter label="Genre" all="All genres" options={themes} value={filters.genre} change={change('genre')}/>
            <Filter label="Region" all="All unlocked regions" options={unlocked} value={filters.region} change={change('region')}/>
            <button type="button" className="lib-link" onClick={() => show(defaults)}>
                <RotateCcw size={16} aria-hidden="true"/>{libraryPreferences.onboardingComplete ? 'My picks' : 'Reset filters'}
            </button>
        </div>
        <div className="book-bar">
            <span role="status">{books.length === 1 ? '1 chapter' : `${books.length} chapters`}</span>
            <button className="lib-link" onClick={() => show({ level: 'all', genre: 'all', region: 'all' })} data-lens-control="">All unlocked stories</button>
        </div>
        {books.length > 0 ? <ul className="book-grid">
            {books.map(chapter => <Book key={chapter.id} chapter={chapter} search={search}
                read={!!stats.libraryChapters[chapter.id]}/>)}
        </ul> : <p className="book-empty">No stories match these choices yet. Try another genre or show all unlocked stories.</p>}
        {next && <footer className="book-more">
            <LockKeyhole size={18} aria-hidden="true"/>
            <span>Next stop · {next.name} at collection XP level {next.unlockLevel}</span>
            <Link className="lib-link" to="/culture-map">See France map <ArrowRight size={18} aria-hidden="true"/></Link>
        </footer>}
    </>;
}

export function ChapterUnavailable() {
    return <div className="book-empty">
        <h1>This chapter isn’t available yet</h1>
        <p>Choose an unlocked story from your French shelf.</p>
        <Link className="lib-link" to="/librairie"><ArrowLeft size={17} aria-hidden="true"/>La Librairie</Link>
    </div>;
}

export default function LaLibrairie() {
    const { chapterId } = useParams();
    const { level } = useProgress();
    const chapter = openChapter(chapterId, level);
    return <main className="bookshop" id="main-content" tabIndex={-1} data-explicit-words="">
        <div className="lib-paper book-frame">
            {!chapterId ? <Bookshop/> : chapter ? <ChapterReader key={chapter.id} chapter={chapter}/> : <ChapterUnavailable/>}
        </div>
    </main>;
}
