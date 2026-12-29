// A touch-only WebKit device can send a mouse pointermove when new text
// appears under the last tap. Check all inputs, including attached mice.
export function canPreview(event) {
    return event.pointerType === 'mouse' && !window.matchMedia?.('(any-hover: none)').matches;
}
