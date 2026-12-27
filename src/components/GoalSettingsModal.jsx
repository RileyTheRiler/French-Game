import { useEffect, useRef, useState } from 'react';
import { stages } from '../learning/model';
import { X, Target, Settings } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { GOAL_PRESETS } from '../data/leagues';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

function GoalRange({label, min, max, step = 1, unit, value, onChange}) {
    return <label className="block space-y-3">
        <span className="flex flex-wrap justify-between gap-2 font-semibold">
            <span>{label}</span>
            <span className="text-blue-200">{value} {unit}</span>
        </span>
        <input aria-label={label} aria-valuetext={value+' '+unit} type="range"
            min={min} max={max} step={step} value={value}
            onChange={event=>onChange(Number(event.target.value))}
            className="w-full cursor-pointer accent-blue-400"/>
    </label>;
}

const GoalSettingsModal = ({ isOpen, onClose }) => {
    const {
        userGoals, updateUserGoals,
        difficultySettings, updateDifficultySettings,
        updateDailyXPGoal, dailyXPGoal,
        weeklyGoal, updateWeeklyGoal
    } = useProgress();

    const [localWeeklyGoal, setLocalWeeklyGoal] = useState(weeklyGoal?.sessionsPerWeek || 3);

    const [localGoals, setLocalGoals] = useState(userGoals);
    const [localDifficulty, setLocalDifficulty] = useState(difficultySettings);
    const [localDailyGoal, setLocalDailyGoal] = useState(dailyXPGoal || 50);
    const [activeTab, setActiveTab] = useState('goals'); // 'goals' or 'difficulty'
    const [selectedPreset, setSelectedPreset] = useState(null);

    const handleSave = () => {
        updateUserGoals(localGoals);
        updateDifficultySettings(localDifficulty);
        updateDailyXPGoal(localDailyGoal);
        updateWeeklyGoal(localWeeklyGoal);
        onClose();
    };

    const applyPreset = (preset) => {
        setSelectedPreset(preset.id);
        setLocalDailyGoal(preset.dailyXP);
        setLocalGoals(prev => ({
            ...prev,
            weeklyWords: preset.weeklyWords
        }));
    };

    const ref = useRef(null);
    useEffect(() => {
        if (!isOpen) return;
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <dialog ref={ref} aria-labelledby="goals-title" onCancel={onClose}
            className="m-auto w-[calc(100%_-_1rem)] max-w-2xl rounded-3xl bg-slate-950 text-white backdrop:bg-black/65 backdrop:backdrop-blur-sm">
            <Card className="overflow-hidden p-0 flex flex-col max-h-[88dvh]">
                <div className="flex items-center justify-between bg-white/5 px-4 py-3 sm:px-6">
                    <h2 id="goals-title" className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                        {activeTab === 'goals' ? <Target className="text-blue-400"/> : <Settings className="text-purple-400"/>}
                        {activeTab === 'goals' ? 'Learning Goals' : 'Difficulty Settings'}
                    </h2>
                    <Button variant="ghost" size="icon" aria-label="Close settings" onClick={onClose}><X size={21}/></Button>
                </div>
                <div className="flex border-b border-white/10">
                    {['goals','difficulty'].map(key=>
                        <button key={key} type="button" onClick={()=>setActiveTab(key)} aria-pressed={activeTab===key}
                            className={'flex-1 py-3 px-1 text-sm font-bold '+(activeTab===key ?
                                'bg-blue-500/20 text-blue-200 border-b-2 border-blue-400' : 'text-slate-300 hover:bg-white/5')}>
                            {key==='goals' ? 'Goals' : 'Game difficulty'}
                        </button>)}
                </div>
                <div key={activeTab} className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-6">
                    {activeTab === 'goals' ? <>
                        <fieldset>
                            <legend className="font-bold mb-1">Target CEFR level</legend>
                            <p className="text-sm text-slate-300 mb-3">Choose the French mission suggested in the collection. You can try any level.</p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                {stages.slice(1).map(({level,skill})=>(
                                    <button key={level} type="button" aria-pressed={localGoals.targetCEFR===level}
                                        onClick={()=>setLocalGoals(prev=>({...prev,targetCEFR:level}))}
                                        className={'rounded-xl border-2 text-left p-3 '+(localGoals.targetCEFR===level ?
                                            'border-blue-400 bg-blue-500/20' : 'border-white/10 hover:bg-white/5')}>
                                        <span className="block text-lg font-bold mb-1">{level}</span>
                                        <span className="block text-sm text-slate-200">{skill}</span>
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <fieldset>
                            <legend className="font-bold mb-1">Practice targets</legend>
                            <p className="text-sm text-slate-300 mb-3">Choose a preset or set your own goals. XP and days played describe activity only.</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {GOAL_PRESETS.map(preset=>(
                                    <button key={preset.id} type="button" aria-pressed={selectedPreset===preset.id}
                                        onClick={()=>applyPreset(preset)}
                                        className={'p-3 rounded-xl border-2 text-left '+(selectedPreset===preset.id ?
                                            'border-emerald-400 bg-emerald-500/20' : 'border-white/10 hover:bg-white/5')}>
                                        <span className="block font-bold mb-1">{preset.icon} {preset.name}</span>
                                        <span className="text-sm text-blue-200">{preset.dailyXP} XP/day · {preset.weeklyWords} words/week</span>
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <GoalRange label="Daily XP goal" min={10} max={300} step={5} value={localDailyGoal} unit="XP"
                            onChange={value=>{ setLocalDailyGoal(value); setSelectedPreset(null); }}/>
                        <GoalRange label="Weekly commitment" min={1} max={7} value={localWeeklyGoal}
                            unit={localWeeklyGoal===1?'day':'days'} onChange={setLocalWeeklyGoal}/>
                        <GoalRange label="Weekly XP target" min={100} max={5000} step={100} value={localGoals.weeklyXP} unit="XP"
                            onChange={weeklyXP=>setLocalGoals(prev=>({...prev,weeklyXP}))}/>
                        <GoalRange label="Weekly words target" min={5} max={300} step={5} value={localGoals.weeklyWords} unit="words"
                            onChange={weeklyWords=>{setSelectedPreset(null); setLocalGoals(prev=>({...prev,weeklyWords}));}}/>
                    </> : <>
                        <div>
                            <h3 className="font-bold mb-2">Falling Words</h3>
                            <p className="text-sm text-slate-300">Set the starting pace for the French game. Speed also changes with difficulty and your recent answers.</p>
                        </div>
                        <GoalRange label="Speed multiplier" min={0.5} max={2} step={0.1} value={localDifficulty.globalMultiplier} unit="×"
                            onChange={globalMultiplier=>setLocalDifficulty(prev=>({...prev,globalMultiplier}))}/>
                        <button type="button" role="switch" aria-checked={localDifficulty.showHints}
                            onClick={()=>setLocalDifficulty(prev=>({...prev,showHints:!prev.showHints}))}
                            className="flex items-center justify-between gap-4 w-full text-left p-4 rounded-xl bg-white/5 border border-white/10">
                            <span>
                                <span className="block font-bold mb-1">Show helper hints</span>
                                <span className="text-sm text-slate-300">Allow clues such as a first letter in easier rounds.</span>
                            </span>
                            <span className="font-bold text-blue-200">{localDifficulty.showHints?'On':'Off'}</span>
                        </button>
                    </>}
                </div>
                <div className="px-3 py-3 sm:px-6 flex justify-end gap-3 border-t border-white/10">
                    <Button variant="ghost" className="px-3" onClick={onClose}>Cancel</Button>
                    <Button variant="primary" className="px-3" onClick={handleSave}>Save Changes</Button>
                </div>
            </Card>
        </dialog>
    );
};

export default GoalSettingsModal;
