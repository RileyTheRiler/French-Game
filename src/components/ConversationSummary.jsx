import { useMemo } from 'react';
import { ArrowRight, Check, Lightbulb, MessageCircle, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { analyzeConversation, examples } from '../utils/ConversationAnalyzer';
import { GameLayout } from './layout/GameLayout';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import Words from '../pronunciation/Words';

// Open replies can express the same thing in countless ways. Show the
// actual exchange and next useful phrases for a learner to review.
export default function ConversationSummary({ messages, prompt, onComplete, onRetry }) {
    const navigate = useNavigate();
    const analysis = useMemo(() => analyzeConversation(messages, prompt), [messages, prompt]);
    const { covered, missing, tips, totalTurns, wordCount, earnedXP } = analysis;
    const models = (missing.length ? missing : covered).slice(0, 3);
    return (
        <GameLayout title="Conversation review" subtitle={prompt.title} onBack={() => navigate('/french')}>
            <div className="max-w-3xl mx-auto space-y-5 pb-12">
                <Card className="space-y-4 p-4 sm:p-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <MessageCircle size={20} />
                        {prompt.title}
                    </h2>
                    <p>{prompt.goal}</p>
                    <p className="text-slate-300 text-sm">
                        {totalTurns} {totalTurns === 1 ? 'reply' : 'replies'} · {wordCount} distinct{' '}
                        {wordCount === 1 ? 'word' : 'words'}
                    </p>
                    <h3 className="font-semibold text-teal-200">Topics spotted</h3>
                    {covered.length ? (
                        <ul className="flex flex-wrap gap-2">
                            {covered.map((topic) => (
                                <li
                                    key={topic}
                                    className="rounded-full py-1 px-3 bg-teal-900/50 text-teal-100 flex gap-1 items-center"
                                >
                                    <Check size={15} />
                                    {topic}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No expected keywords matched this time.</p>
                    )}
                    <p className="text-sm text-slate-300">
                        The game looks for familiar phrases and can miss other valid ways to say something. The
                        collection bonus reflects these matches. Your language level stays the same.
                    </p>
                </Card>
                {!!tips.length && (
                    <Card className="space-y-4 p-4 sm:p-6">
                        <h2 className="text-lg font-semibold text-amber-200 flex gap-2 items-center">
                            <Lightbulb size={19} /> Worth a second look
                        </h2>
                        {tips.map((tip) => (
                            <div key={tip.suggestion}>
                                <p>
                                    <Words>{tip.found}</Words> →{' '}
                                    <strong className="text-teal-200">
                                        <Words>{tip.suggestion}</Words>
                                    </strong>
                                </p>
                                <p className="text-sm text-slate-300">{tip.message}</p>
                            </div>
                        ))}
                    </Card>
                )}
                <Card className="space-y-4 p-4 sm:p-6">
                    <h2 className="text-lg font-semibold">
                        {missing.length ? 'Try one of these next time' : 'Say it another way'}
                    </h2>
                    {models.map((topic) => (
                        <div key={topic}>
                            <div className="text-sm text-indigo-200 capitalize">{topic}</div>
                            <p>
                                <Words>{examples[topic]}</Words>
                            </p>
                        </div>
                    ))}
                </Card>
                <details className="rounded-xl border border-white/10 p-4">
                    <summary className="cursor-pointer text-teal-200 font-semibold">Your conversation</summary>
                    <ol>
                        {messages
                            .filter((m) => !m.isSystem)
                            .map((m, i) => (
                                <li key={i} className="mt-3 [overflow-wrap:anywhere]">
                                    <strong className="text-sm text-slate-300">
                                        {m.isUser ? 'You' : prompt.npcName}
                                    </strong>
                                    <p>
                                        <Words>{m.text}</Words>
                                    </p>
                                </li>
                            ))}
                    </ol>
                </details>
                <div className="grid gap-3 sm:grid-cols-2" data-lens-control>
                    <Button onClick={onRetry} variant="outline">
                        <RotateCcw size={17} /> Practice again
                    </Button>
                    <Button onClick={() => onComplete(analysis)} variant="success">
                        {earnedXP ? 'Claim ' + earnedXP + ' XP' : 'Choose another conversation'}
                        <ArrowRight size={17} />
                    </Button>
                </div>
            </div>
        </GameLayout>
    );
}
