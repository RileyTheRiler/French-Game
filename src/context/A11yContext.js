import { createContext, useContext } from 'react';

export const A11yContext = createContext(null);

export const useA11y = () => {
    const context = useContext(A11yContext);
    if (!context) {
        throw new Error('useA11y must be used within an A11yProvider');
    }
    return context;
};
