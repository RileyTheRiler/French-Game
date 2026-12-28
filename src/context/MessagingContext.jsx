import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { isObject, legacySlot } from '../utils/legacyStorage';
import { useProgress } from './ProgressContext';
import { NATIVE_SPEAKERS } from '../data/nativeSpeakers';

const MessagingContext = createContext();
const MESSAGING_STORAGE_KEY = 'frenchApp_messaging';

function valid(data) {
    return isObject(data) && (data.conversations===undefined || (isObject(data.conversations) &&
        Object.values(data.conversations).every(rows=>Array.isArray(rows) &&
            rows.every(row=>isObject(row) && typeof row.text==='string')))) &&
        (data.connectedPartners===undefined || Array.isArray(data.connectedPartners)) &&
        (data.messagingStats===undefined || isObject(data.messagingStats));
}

export function MessagingProvider({ children }) {
    const { addXP,unlockAchievement } = useProgress();
    const [store] = useState(()=>legacySlot(MESSAGING_STORAGE_KEY, {
        conversations:{}, connectedPartners:[],
        messagingStats:{totalMessages:0,partnersConnected:0,conversationsStarted:0}
    },{validate:valid}));
    const [conversations,setConversations] = useState(store.initial.conversations);
    const [connectedPartners,setConnectedPartners] = useState(store.initial.connectedPartners);
    const [messagingStats,setMessagingStats] = useState(store.initial.messagingStats);

    useEffect(()=>{
        store.save({...store.initial,conversations,connectedPartners,messagingStats});
    },[store,conversations,connectedPartners,messagingStats]);

    const markAsRead=useCallback(partnerId=>{
        setConversations(prev=>{
            const rows=prev[partnerId];
            if (!rows?.some(row=>!row.read)) return prev;
            return {...prev,[partnerId]:rows.map(row=>({...row,read:true}))};
        });
    },[]);

    function connectWithPartner(partnerId) {
        if (connectedPartners.includes(partnerId) || !NATIVE_SPEAKERS.some(row=>row.id===partnerId)) return;
        setConnectedPartners(prev=>[...prev,partnerId]);
        setMessagingStats(prev=>({...prev,partnersConnected:prev.partnersConnected+1,conversationsStarted:prev.conversationsStarted+1}));
        if (!connectedPartners.length) {
            unlockAchievement?.('first_penpal');
            addXP(20);
        }
    }

    // Only an explicit save adds the pair to the local conversation.
    // No remote peer, typing simulation, automatic grade or delayed action.
    function saveReply(partnerId, prompt, reply) {
        const partner=NATIVE_SPEAKERS.find(row=>row.id===partnerId);
        if (!partner || !prompt || !reply.trim()) return;
        const timestamp=Date.now();
        const fields={ timestamp,read:true,source:'scene' };
        const pair=[
            {...fields,id:'prompt_'+timestamp,senderId:partnerId,senderName:partner.name,text:prompt},
            {...fields,id:'msg_'+timestamp,senderId:'user',senderName:'You',text:reply.trim()}
        ];
        setConversations(prev=>({...prev,[partnerId]:[...(prev[partnerId]||[]),...pair]}));
        setMessagingStats(prev=>({...prev,totalMessages:prev.totalMessages+1}));
        addXP(2);
        if (messagingStats.totalMessages===49) unlockAchievement?.('native_connection');
    }

    function getUnreadCount() {
        return Object.values(conversations).reduce((sum,rows)=>sum+rows.filter(row=>!row.read && row.senderId!=='user').length,0);
    }

    return <MessagingContext.Provider value={{
        conversations,connectedPartners,getUnreadCount,connectWithPartner,markAsRead,saveReply
    }}>{children}</MessagingContext.Provider>;
}

export function useMessaging() {
    const context=useContext(MessagingContext);
    if (!context) throw new Error('useMessaging requires a MessagingProvider');
    return context;
}
