import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Check, ArrowRight } from 'lucide-react';
import { CULTURE_ARTICLES } from '../data/cultureData';
import { passageGlosses } from '../data/passage';
import { useProgress } from '../context/ProgressContext';
import { useVocabulary } from '../context/VocabularyContext';
import { stopExample } from '../learning/courseAudio';
import Words from '../pronunciation/Words';
import FrenchAudioButton from './FrenchAudioButton';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { GameLayout } from './layout/GameLayout';
import SoundManager from '../utils/SoundManager';

const categories = ['All', ...new Set(CULTURE_ARTICLES.map((article) => article.category))];
const deckName = 'French culture';
const deckNote = 'Expressions from Cultural Deep Dives';
const normal = (text) => text.toLowerCase().replaceAll('’', "'");

function Term({ item }) {
    const glosses = passageGlosses([{ word: item.french, translation: item.english }]);
    return <Words glosses={glosses}>{item.french}</Words>;
}

function ArticleViewer({ article, onBack, onComplete }) {
    const navigate = useNavigate();
    const { customDecks, vocabulary, addCustomWord, createDeck, addWordToDeck } = useVocabulary();
    const deck = customDecks.find((d) => d.name === deckName && d.description === deckNote);
    const existing = (item) => vocabulary.find((w) => normal(w.french) === normal(item.french));
    const [reveal, setReveal] = useState(false);
    useEffect(() => {
        window.scrollTo(0, 0);
        return () => stopExample();
    }, []);

    function save(item) {
        const entry = existing(item) ?? addCustomWord({ ...item, category: 'culture' });
        if (deck) addWordToDeck(deck.id, entry.id);
        else createDeck(deckName, deckNote, [entry.id]);
    }

    function wordRow(item) {
        const saved = deck?.wordIds.includes(existing(item)?.id);
        return (
            <div key={item.french} className="flex gap-1 items-center py-3">
                <div className="flex-1 min-w-0">
                    <p className="font-semibold text-cyan-100">
                        <Term item={item} />
                    </p>
                    <p className="text-sm text-slate-300">{item.english}</p>
                </div>
                <FrenchAudioButton text={item.french} label={'Listen to ' + item.french} />
                <Button
                    variant="ghost"
                    size="icon"
                    className="w-11 h-11 text-cyan-200 disabled:opacity-100"
                    disabled={saved}
                    title={saved ? 'Saved to French culture' : 'Save to French culture'}
                    aria-label={saved ? 'Saved ' + item.french : 'Save ' + item.french}
                    onClick={() => save(item)}
                >
                    {saved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
                </Button>
            </div>
        );
    }

    return (
        <GameLayout title={article.title} subtitle={article.category} onBack={onBack}>
            <div data-explicit-words className="max-w-2xl mx-auto space-y-5 pb-24">
                <Card initial={false} className="p-4 sm:p-7 bg-slate-950/80">
                    <p className="text-sm text-slate-300 mb-4">
                        Choose a highlighted word for its meaning and sounds.
                    </p>
                    <p className="text-lg leading-loose text-slate-100">
                        {article.content.split('**').map((part, i) =>
                            i % 2 === 0 ? (
                                part
                            ) : (
                                <strong
                                    key={i}
                                    className="text-cyan-200 underline decoration-dotted underline-offset-4"
                                >
                                    <Term item={article.highlights.find((item) => item.french === part)} />
                                </strong>
                            )
                        )}
                    </p>
                </Card>
                <Card initial={false} className="p-4 sm:p-7 bg-slate-900">
                    <h2 className="font-bold text-cyan-200">Say it in French</h2>
                    <p className="text-white text-lg my-3">{article.task}</p>
                    {reveal ? (
                        wordRow(article.model)
                    ) : (
                        <Button variant="outline" onClick={() => setReveal(true)}>
                            Compare with an example
                        </Button>
                    )}
                </Card>
                <Card initial={false} className="p-4 sm:p-7 bg-slate-950/80">
                    <h2 className="text-xl text-white font-bold">Words from the article</h2>
                    <p className="text-sm text-slate-300 mt-1">
                        Bookmark a phrase to add it to your French culture deck.
                    </p>
                    <div className="divide-y divide-white/10">{article.highlights.map(wordRow)}</div>
                    {deck?.wordIds.length > 0 && (
                        <Button
                            className="w-full mt-3"
                            variant="outline"
                            onClick={() => navigate('/game/flashcards/' + deck.id)}
                        >
                            Review saved phrases ({deck.wordIds.length})
                        </Button>
                    )}
                </Card>
                <Button className="w-full" onClick={onComplete}>
                    Finish article <ArrowRight size={18} />
                </Button>
            </div>
        </GameLayout>
    );
}

export default function CulturalDeepDive() {
    const navigate = useNavigate();
    const { stats, updateStats, addXP } = useProgress();
    const [currentArticle, setCurrentArticle] = useState(null);
    const [filter, setFilter] = useState('All');
    const readArticles = stats.cultureArticlesRead || [];
    function complete() {
        if (!readArticles.includes(currentArticle.id)) {
            addXP(currentArticle.xpReward);
            updateStats({ cultureArticlesRead: [...readArticles, currentArticle.id] });
        }
        SoundManager.playSuccess();
        setCurrentArticle(null);
    }

    if (currentArticle)
        return (
            <ArticleViewer article={currentArticle} onBack={() => setCurrentArticle(null)} onComplete={complete} />
        );

    return (
        <GameLayout
            title="Cultural Deep Dives"
            subtitle="Words and customs in everyday France"
            onBack={() => navigate('/french')}
        >
            <div data-explicit-words className="space-y-5 pb-24 max-w-4xl mx-auto">
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            size="sm"
                            className="min-h-11"
                            variant={filter === cat ? 'primary' : 'outline'}
                            aria-pressed={filter === cat}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </Button>
                    ))}
                </div>
                <p className="text-sm text-slate-300">
                    {readArticles.length} of {CULTURE_ARTICLES.length} articles read
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                    {CULTURE_ARTICLES.filter((item) => filter === 'All' || item.category === filter).map(
                        (item) => (
                            <Card
                                initial={false}
                                className="p-4 sm:p-6 space-y-3 bg-slate-900/75 hover:border-cyan-200"
                                key={item.id}
                                onClick={() => setCurrentArticle(item)}
                            >
                                <span className="flex items-center gap-2 justify-between">
                                    <span aria-hidden="true" className="text-3xl">
                                        {item.image}
                                    </span>
                                    <Badge>{item.category}</Badge>
                                    {readArticles.includes(item.id) && (
                                        <Check className="text-green-200" aria-label="Read" />
                                    )}
                                </span>
                                <span className="block font-bold text-xl text-white">{item.title}</span>
                                <span className="block text-slate-300">{item.task}</span>
                            </Card>
                        )
                    )}
                </div>
            </div>
        </GameLayout>
    );
}
