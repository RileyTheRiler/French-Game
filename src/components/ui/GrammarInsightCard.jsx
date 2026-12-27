import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Lightbulb, ChevronDown, ChevronUp, ExternalLink, BookOpen, AlertTriangle } from 'lucide-react';
import { FrenchTerms } from '../FrenchForm';
import Words from '../../pronunciation/Words';
import { Card } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';

/**
 * GrammarInsightCard
 * A reusable component for displaying explicit grammar explanations.
 * Shows the rule, why it matters, common mistakes, and links to deeper content.
 */
const GrammarInsightCard = ({
    tip,
    isCorrect = true,
    showDeepDiveLink = true,
    compact = false,
    onDeepDiveClick = null,
    className = ''
}) => {
    const [isExpanded, setIsExpanded] = useState(!compact);
    const reduced = useReducedMotion();

    if (!tip) return null;

    // Support both old format (just content) and new format (with whyItMatters, etc.)
    const Header = compact ? "button" : "div";

    return (
        <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className={className}
        >
            <Card initial={false} className={`
                p-2 sm:p-4 border-l-4
                ${isCorrect
                    ? 'border-l-emerald-500 bg-emerald-500/5'
                    : 'border-l-amber-500 bg-amber-500/5'
                }
            `}>
                {/* Header */}
                <Header
                    type={compact ? 'button' : undefined}
                    aria-expanded={compact ? isExpanded : undefined}
                    className={`sm:p-4 p-2 flex flex-wrap w-full text-left items-start justify-between gap-2 ${compact ? 'cursor-pointer' : ''}`}
                    onClick={compact ? () => setIsExpanded(!isExpanded) : undefined}
                >
                    <div className="flex items-start gap-2 min-w-0 flex-1">
                        <div className={`
                            p-2 rounded-xl shrink-0
                            ${isCorrect ? 'bg-emerald-500/20' : 'bg-amber-500/20'}
                        `}>
                            <Lightbulb
                                size={20}
                                className={isCorrect ? 'text-emerald-200' : 'text-amber-400'}
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Badge
                                    variant="outline"
                                    className={`text-xs ${isCorrect
                                        ? 'border-emerald-500/30 text-emerald-300'
                                        : 'border-amber-500/30 text-amber-300'
                                        }`}
                                >
                                    Grammar Insight
                                </Badge>
                            </div>
                            <h4 className="text-white font-bold break-words">{tip.title}</h4>
                        </div>
                    </div>

                    {compact && (isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />)}
                </Header>

                {/* Content */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={compact && !reduced ? { height: 0 } : false}
                            animate={{ height: 'auto' }}
                            exit={reduced ? undefined : { height: 0 }}
                            transition={{ duration: reduced ? 0 : 0.2 }}
                        >
                            <div className="px-4 pb-4 space-y-4">
                                {/* Main Rule */}
                                <div className="sm:pl-11">
                                    <p className="text-slate-300 leading-relaxed">
                                        <FrenchTerms text={tip.content || tip.shortTip} />
                                    </p>
                                </div>

                                {/* Extended Explanation (if available) */}
                                {tip.explanation && (
                                    <div className="sm:pl-11 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <p className="text-slate-300 text-sm whitespace-pre-line">
                                            <FrenchTerms text={tip.explanation} />
                                        </p>
                                    </div>
                                )}

                                {/* Why It Matters */}
                                {tip.whyItMatters && (
                                    <div className="sm:pl-11">
                                        <h5 className="text-sm font-bold text-indigo-300 mb-2 flex items-center gap-2">
                                            <BookOpen size={14} />
                                            Why This Matters
                                        </h5>
                                        <p className="text-slate-300 text-sm">
                                            <FrenchTerms text={tip.whyItMatters} />
                                        </p>
                                    </div>
                                )}

                                {/* Common Mistakes */}
                                {tip.commonMistakes && tip.commonMistakes.length > 0 && (
                                    <div className="sm:pl-11">
                                        <h5 className="text-sm font-bold text-red-300 mb-2 flex items-center gap-2">
                                            <AlertTriangle size={14} />
                                            Common Mistakes
                                        </h5>
                                        <ul className="space-y-1">
                                            {tip.commonMistakes.map((mistake, idx) => (
                                                <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                                                    <span className="text-red-200">✗</span>
                                                    <FrenchTerms text={mistake} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Examples */}
                                {tip.examples && tip.examples.length > 0 && (
                                    <div className="sm:pl-11 space-y-2">
                                        <h5 className="text-sm font-bold text-slate-300 mb-2">Examples</h5>
                                        {tip.examples.map((ex, idx) => (
                                            <div key={idx} className="flex items-center flex-wrap gap-2 text-sm">
                                                {ex.wrong && (
                                                    <span className="text-red-200 line-through"><Words>{ex.wrong}</Words></span>
                                                )}
                                                {ex.wrong && <span className="text-slate-300">→</span>}
                                                <span className="text-emerald-200 font-medium"><Words>{ex.correct}</Words></span>
                                                {ex.reason && (
                                                    <span className="text-slate-300">(<FrenchTerms text={ex.reason} />)</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Memory Trick */}
                                {tip.memoryTrick && (
                                    <div className="sm:pl-11 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                                        <h5 className="text-sm font-bold text-purple-300 mb-1">💡 Memory Trick</h5>
                                        <p className="text-purple-100 text-sm"><FrenchTerms text={tip.memoryTrick} /></p>
                                    </div>
                                )}

                                {/* Deep Dive Link */}
                                {showDeepDiveLink && (
                                    <div className="sm:pl-11 pt-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-indigo-200 hover:text-indigo-300 gap-2 px-0"
                                            onClick={onDeepDiveClick}
                                        >
                                            <ExternalLink size={14} />
                                            Learn More in Grammar Deep Dive
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Card>
        </motion.div>
    );
};

export default GrammarInsightCard;
