import { createContext, useCallback, useContext, useLayoutEffect, useRef } from 'react';

export const Pointing = createContext(null);

// One pending hover per scene. A tap or a keyboard choice anywhere on the
// counter must cancel an older hover before it can change the conversation.
export function usePointingControls(scene, selected, enabled, select) {
    const pending = useRef(null);
    const cancel = useCallback(item => {
        if (item && pending.current?.item !== item) return;
        clearTimeout(pending.current?.timer);
        pending.current = null;
    }, []);
    useLayoutEffect(() => cancel, [cancel, enabled, scene.id]);

    function point(item) {
        cancel();
        select(item);
    }
    function hover(item) {
        if (pending.current?.item === item) return;
        cancel();
        if (selected !== item) pending.current = { item, timer: setTimeout(() => point(item), 230) };
    }
    return { selected, enabled, items: scene.items, point, hover, cancel };
}

export function usePointing(term, dish) {
    const source = useContext(Pointing);
    const item = source?.items.find(entry => entry.term === term && entry.dish === dish);
    if (!item || !source.enabled) return { bindings: {}, selected: false };
    const choose = () => source.point(item);
    return {
        selected: source.selected === item,
        bindings: {
            // Scrolling can move an ingredient under a stationary mouse and
            // dispatch pointerenter. Wait for actual movement over the item.
            onPointerMove(event) {
                if (event.pointerType === 'mouse') source.hover(item);
            },
            onPointerLeave() { source.cancel(item); },
            onFocusCapture: choose, onClickCapture: choose
        }
    };
}
