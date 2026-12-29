import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DIFFICULTY_LEVELS } from './difficulty';

const DifficultyDial = ({ value, onChange, showLabels = true, compact = false }) => {
    const currentLevel = useMemo(() => {
        // Find the closest level
        return DIFFICULTY_LEVELS.reduce((prev, curr) =>
            Math.abs(curr.value - value) < Math.abs(prev.value - value) ? curr : prev
        );
    }, [value]);

    const handleChange = (e) => {
        onChange(parseInt(e.target.value));
    };

    // Calculate gradient position for the track fill
    const fillPercentage = value;

    return (
        <div className={`space-y-${compact ? '2' : '4'}`}>
            {/* Current Level Display */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${currentLevel.color} text-white`}>
                        <currentLevel.icon className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="font-bold text-lg">{currentLevel.label}</span>
                        {!compact && (
                            <p className="text-xs text-slate-400 max-w-[200px]">
                                {currentLevel.description}
                            </p>
                        )}
                    </div>
                </div>
                <span className="text-2xl font-mono font-bold text-slate-300">
                    {value}
                </span>
            </div>

            {/* Slider */}
            <div className="relative">
                {/* Track Background */}
                <div className="h-3 rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500 opacity-30" />

                {/* Track Fill */}
                <div className="absolute inset-y-0 left-0 rounded-full overflow-hidden">
                    <motion.div
                        className="h-3 bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
                        animate={{ width: `${fillPercentage}%` }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        style={{ minWidth: '12px' }}
                    />
                </div>

                {/* Actual Range Input */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={handleChange}
                    className="absolute inset-0 w-full h-3 opacity-0 cursor-pointer"
                    aria-label="Difficulty level"
                />

                {/* Custom Thumb */}
                <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-slate-300 pointer-events-none"
                    animate={{ left: `calc(${fillPercentage}% - 12px)` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
            </div>

            {/* Level Markers */}
            {showLabels && (
                <div className="flex justify-between text-xs text-slate-500 px-1">
                    {DIFFICULTY_LEVELS.map(level => (
                        <button
                            key={level.value}
                            onClick={() => onChange(level.value)}
                            className={`transition-colors hover:text-white ${Math.abs(level.value - value) < 13 ? 'text-slate-300 font-semibold' : ''
                                }`}
                        >
                            {level.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DifficultyDial;
