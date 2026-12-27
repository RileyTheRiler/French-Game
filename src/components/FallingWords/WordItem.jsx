import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatRelativeTime } from '../../utils/time';

const WordItem = memo(({ text, x, y, isMatched, hint, hintDelay = 8, mastery, lastSeen }) => {
    const [elapsed, setElapsed] = useState(false);
    const showHint = hint && (hint.startsWith('[') || hintDelay === 0 || elapsed);
    const tooltip = `Lvl ${mastery || 1} • Last seen ${formatRelativeTime(lastSeen)}`;
    useEffect(() => {
        if (!hint || hintDelay === 0 || hint.startsWith('[')) return;
        const timer = setTimeout(() => setElapsed(true), hintDelay * 1000);
        return () => clearTimeout(timer);
    }, [hint, hintDelay]);

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`absolute w-max max-w-[90%] text-center break-words px-3 sm:px-6 py-2 sm:py-3 rounded-2xl font-black shadow-2xl backdrop-blur-md border border-white/20
                ${isMatched ? 'scale-150 opacity-0 bg-emerald-500 text-white' : 'bg-white/10 text-white'}
            `}
            style={{
                left: `${x}%`,
                top: `${y}%`,
                translate: `-${x}% -${Math.max(0, y)}%`,
                boxShadow: isMatched ? '0 0 30px rgba(16, 185, 129, 0.5)' : '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
            }}
            title={tooltip}
        >
            <span className="relative z-10 flex flex-col items-center">
                {/* Scholar Mode Metadata */}
                {showHint && hint && hint.startsWith('[') && (
                    <span className="text-[10px] uppercase tracking-widest text-indigo-300 mb-1 font-bold opacity-80">
                        {hint.replace(/[\[\]]/g, '')}
                    </span>
                )}
                <span className="text-base sm:text-xl">{text}</span>
            </span>

            {showHint && hint && !hint.startsWith('[') && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -top-3 -right-3 bg-yellow-400 text-slate-900 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-lg border-2 border-slate-900"
                >
                    {hint}
                </motion.div>
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl pointer-events-none" />
        </motion.div>
    );
});

export default WordItem;
