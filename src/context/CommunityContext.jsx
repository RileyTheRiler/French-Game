import { createContext, useContext, useState, useEffect } from 'react';
import { isObject, legacySlot } from '../utils/legacyStorage';
import { useProgress } from './ProgressContext';
import { WRITING_PROMPTS, SAMPLE_SUBMISSIONS, COMMUNITY_XP } from '../data/communityWritings';

const CommunityContext = createContext();
const COMMUNITY_STORAGE_KEY = 'frenchApp_community';

function valid(data) {
    return isObject(data) && (data.myWritings == null || (Array.isArray(data.myWritings) &&
        data.myWritings.every(entry=>isObject(entry) && typeof entry.text==='string'))) &&
        (data.myCorrections == null || (Array.isArray(data.myCorrections) &&
        data.myCorrections.every(entry=>isObject(entry) && Array.isArray(entry.items)))) &&
        (data.communityStats == null || isObject(data.communityStats));
}

export function CommunityProvider({ children }) {
    const { addXP, unlockAchievement } = useProgress();
    const [store] = useState(() => legacySlot(COMMUNITY_STORAGE_KEY, {
        myWritings: [], myCorrections: [],
        communityStats: { writingsSubmitted: 0, correctionsGiven: 0, correctionsReceived: 0, helpfulVotes: 0 }
    }, {validate:valid}));
    const [myWritings, setMyWritings] = useState(store.initial.myWritings);
    const [myCorrections, setMyCorrections] = useState(store.initial.myCorrections);
    const [communityStats, setCommunityStats] = useState(store.initial.communityStats);
    const pendingWritings = SAMPLE_SUBMISSIONS.filter(row=>!myCorrections.some(note=>note.writingId===row.id));

    useEffect(() => {
        store.save({ ...store.initial, myWritings, myCorrections, communityStats });
    }, [store, myWritings, myCorrections, communityStats]);

    // Old entries may have a pending status or comments attributed to a
    // simulated reviewer. Keep them intact. Run today's checks on demand.
    function submitWriting(text, promptId) {
        const prompt = WRITING_PROMPTS.find(row=>row.id===promptId);
        if (!text.trim() || !prompt) return;
        const entry = {
            id:'my_writing_'+Date.now(), promptId, promptTitle:prompt.title,
            text, submittedAt:Date.now(), status:'saved', corrections:[]
        };
        setMyWritings(rows=>[entry,...rows]);
        setCommunityStats(prev=>({...prev, writingsSubmitted:prev.writingsSubmitted+1}));
        const count=communityStats.writingsSubmitted+1;
        if (count===1) unlockAchievement?.('first_writing');
        if (count===5) unlockAchievement?.('writing_star');
        addXP(count===1 ? COMMUNITY_XP.firstWritingSubmitted : COMMUNITY_XP.submitWriting);
        return entry;
    }

    function submitCorrection(writingId, items, comment) {
        if ((!items.length && !comment.trim()) || !SAMPLE_SUBMISSIONS.some(row=>row.id===writingId)) return;
        const note = {id:'correction_'+Date.now(), writingId, items, comment, submittedAt:Date.now()};
        setMyCorrections(rows=>[note,...rows]);
        setCommunityStats(prev=>({...prev,correctionsGiven:prev.correctionsGiven+1}));
        const count=communityStats.correctionsGiven+1;
        if (count===1) unlockAchievement?.('first_correction');
        if (count===10) unlockAchievement?.('corrections_10');
        addXP(count===1 ? COMMUNITY_XP.firstCorrectionGiven : COMMUNITY_XP.giveCorrection);
        return note;
    }

    const value = { myWritings, pendingWritings, myCorrections, communityStats, submitWriting, submitCorrection };
    return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>;
}

export function useCommunity() {
    const context = useContext(CommunityContext);
    if (!context) throw new Error('useCommunity requires a CommunityProvider');
    return context;
}
