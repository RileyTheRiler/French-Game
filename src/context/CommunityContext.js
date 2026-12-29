import { createContext, useContext } from 'react';

export const CommunityContext = createContext();

export function useCommunity() {
    const context = useContext(CommunityContext);
    if (!context) throw new Error('useCommunity requires a CommunityProvider');
    return context;
}
