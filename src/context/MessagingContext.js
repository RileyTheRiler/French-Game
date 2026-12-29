import { createContext, useContext } from 'react';

export const MessagingContext = createContext();

export function useMessaging() {
    const context=useContext(MessagingContext);
    if (!context) throw new Error('useMessaging requires a MessagingProvider');
    return context;
}
