import { createContext, useContext, useEffect, useRef } from 'react';

export const Pointing = createContext(null);

export function usePointing(term, dish) {
    const source = useContext(Pointing);
    const timer = useRef();
    useEffect(() => () => clearTimeout(timer.current), []);
    const item = source?.items.find(entry => entry.term === term && entry.dish === dish);
    if (!item || !source.enabled) return { bindings: {}, selected: false };
    const choose = () => {
        clearTimeout(timer.current);
        source.point(item);
    };
    return {
        selected: source.selected === item,
        bindings: {
            onPointerEnter(event) {
                if (event.pointerType === 'mouse') timer.current = setTimeout(choose, 230);
            },
            onPointerLeave() { clearTimeout(timer.current); },
            onFocusCapture: choose, onClickCapture: choose
        }
    };
}
