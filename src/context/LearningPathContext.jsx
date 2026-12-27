import { createContext, useContext, useMemo } from 'react';
import { useProgress } from './ProgressContext';
import { useVocabulary } from './VocabularyContext';
import { computeSkillProfile, generateInsights } from '../services/AdaptiveLearningEngine';

const LearningPathContext = createContext();

export function LearningPathProvider({ children }) {
    const { categoryStats } = useProgress();
    const { vocabulary } = useVocabulary();
    const value = useMemo(()=>{
        const skillProfile = computeSkillProfile({categoryStats},vocabulary);
        const { totalWordsStudied, topics } = skillProfile;
        const milestones = [10,50,100,200].map(target=>({
            title:'Try '+target+' different words',
            target,
            current:Math.min(totalWordsStudied,target)
        }));
        milestones.push({ title:'Try three topics', current:Math.min(topics.length,3), target:3 });
        return { skillProfile, milestones, insights:generateInsights(skillProfile) };
    },[categoryStats,vocabulary]);
    return <LearningPathContext.Provider value={value}>{children}</LearningPathContext.Provider>;
}

export function useLearningPath() {
    const context = useContext(LearningPathContext);
    if (!context) throw new Error('useLearningPath must be used within a LearningPathProvider');
    return context;
}

export default LearningPathContext;
