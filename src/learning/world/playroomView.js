// The mobile menu can take two rows at large text sizes. Read its real
// position after the DOM changes. Never delay a focus change by one frame.
function readingSpace() {
    const menu=document.querySelector('.ll-nav');
    return menu && getComputedStyle(menu).position==='fixed'
        ? menu.getBoundingClientRect().top : window.innerHeight;
}

export function fitsTogether(first, last) {
    return last.getBoundingClientRect().bottom - first.getBoundingClientRect().top <= readingSpace()-24;
}

// Keep the whole group if it fits. If the learner has very little height,
// make the current instruction or control visible before the rest.
export function reveal(primary, first=primary, last=primary) {
    if (!primary) return;
    const edge=readingSpace();
    const group=fitsTogether(first,last);
    const top=(group?first:primary).getBoundingClientRect().top;
    const bottom=(group?last:primary).getBoundingClientRect().bottom;
    if (top>=12 && bottom<=edge-12) return;
    const by=top<12 || bottom-top>edge-24 ? top-12 : bottom-edge+12;
    window.scrollBy({top:by, behavior:'instant'});
}

export function showPicture(room) {
    const prompt=room.querySelector('.ll-bubble');
    const label=prompt.querySelector('strong');
    const toy=room.querySelector('.ll-toy');
    if (fitsTogether(prompt,toy)) {
        toy.focus({preventScroll:true});
        reveal(toy,prompt,toy);
    } else {
        // A short landscape screen may only fit the word. The first
        // letter group still gives keyboard access to the rest of the line.
        label.querySelector('button')?.focus({preventScroll:true});
        reveal(label,prompt,label);
    }
}
