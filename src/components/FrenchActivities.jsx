import { useRef, useState } from 'react';
import { ArrowUp, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Badge } from './ui/Badge';
import { activities, buildActivityIndex, findActivities } from './collectionActivities';
import english from '../locales/en.json';
import french from '../locales/fr.json';

const index = buildActivityIndex(english.menu.items, french.menu.items);

export default function FrenchActivities({ search, onReturn, dueCount }) {
    const [query, setQuery] = useState('');
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const results = useRef(null);
    const matches = findActivities(index, query);

    function clear() {
        setQuery('');
        search.current.focus();
    }

    function handleKey(event) {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Escape' && query) {
            event.preventDefault();
            clear();
        } else if (event.key === 'Enter') {
            event.preventDefault();
            results.current.querySelector('button')?.focus();
        }
    }

    return <section id="collection-activities" aria-labelledby="activity-title"
        lang={i18n.resolvedLanguage} className="w-full min-w-0 [overflow-wrap:anywhere]">
        <header className="mb-6 max-w-2xl mx-auto">
            <div className="flex flex-wrap gap-x-4 items-center justify-between">
                <h2 id="activity-title" className="text-2xl font-bold text-white">{t('menu.finder.heading')}</h2>
                <button type="button" className="inline-flex items-center py-3 gap-1 text-sm text-indigo-200 underline underline-offset-4"
                    onClick={onReturn}>
                    <ArrowUp size={16} aria-hidden="true" />{t('menu.finder.back')}
                </button>
            </div>
            <label htmlFor="find-french" className="block mt-3 font-bold">{t('menu.finder.search')}</label>
            <div className="relative my-2">
                <Search size={18} className="absolute left-[12px] top-1/2 pointer-events-none -translate-y-1/2 text-indigo-300" aria-hidden="true" />
                <input type="text" role="searchbox" id="find-french" ref={search}
                    aria-describedby="find-french-help" aria-controls="activity-results"
                    value={query} placeholder={t('menu.finder.example')}
                    onChange={event => setQuery(event.target.value)} onKeyDown={handleKey}
                    spellCheck={false} autoComplete="off" enterKeyHint="search"
                    className="block w-full min-w-0 rounded-xl py-3 scroll-mt-[min(8.5rem,24dvh)] border border-slate-400 bg-slate-950 text-base text-white placeholder:text-slate-400" />
                {query && <button type="button" onClick={clear} aria-label={t('menu.finder.clear')}
                    title={t('menu.finder.clear')}
                    className="absolute right-[4px] top-1/2 -translate-y-1/2 inline-grid place-items-center rounded-lg text-indigo-200 hover:bg-indigo-900">
                    <X size={20} aria-hidden="true" />
                </button>}
            </div>
            <p id="find-french-help" className="text-sm text-slate-300">{t('menu.finder.hint')}</p>
            <p role="status" className="mt-3 text-indigo-200 font-semibold">
                {matches.length ? t('menu.finder.results', { count: matches.length, total: activities.length }) : t('menu.finder.none')}
            </p>
        </header>
        <div ref={results} id="activity-results" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-6">
            {matches.map(({ id, path, Icon, color, stripe }) => (
                <button key={id} type="button" onClick={() => navigate(path)}
                    className={`glass-panel group flex flex-col items-start text-left p-6 border-l-4 ${stripe} hover:bg-white/5 hover:shadow-xl focus-visible:outline-offset-4 scroll-mt-24`}>
                    <span className={`mb-4 rounded-xl p-3 bg-white/5 ${color}`}><Icon size={24} aria-hidden="true" /></span>
                    <h3 className="text-xl font-bold mb-2 text-slate-100 group-hover:text-white">
                        {t('menu.items.' + id + '.title')}
                        {id === 'study_session' && dueCount > 0 &&
                            <Badge variant="warning" className="ml-2">{t('menu.finder.due', { count: dueCount })}</Badge>}
                    </h3>
                    <p className="text-sm text-slate-300">{t('menu.items.' + id + '.desc')}</p>
                </button>
            ))}
        </div>
    </section>;
}
