import { createContext, useContext } from 'react';
import { defaultLibrary } from '../data/libraryPreferences';

// The app mounts this once above both routers. Individual activities can
// still be rendered without a profile, e.g. in isolated component tests.
const empty = {
    libraryPreferences: defaultLibrary, isNewReader: false, temporary: false,
    updateLibrary: () => {}, hydrateLibrary: () => {}
};
export const LibraryPreferencesContext = createContext(empty);
export const useLibrary = () => useContext(LibraryPreferencesContext);
