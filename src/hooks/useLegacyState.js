import { useState, useEffect } from 'react';
import { legacySlot } from '../utils/legacyStorage';

// Each collection provider owns its keys for its lifetime.
export function useLegacyState(key, defaults, options) {
    const [slot] = useState(() => legacySlot(key, defaults, options));
    const [state, setState] = useState(slot.initial);
    useEffect(() => { slot.save(state); }, [slot, state]);
    return [state, setState];
}
