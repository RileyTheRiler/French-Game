import { createContext, useContext } from 'react';

export const VocabularyContext = createContext();

export const useVocabulary = () => useContext(VocabularyContext);
