import { shuffle } from '../model.js';

// Include both people. Avoid a fixed two-per-page rule that would let
// counting give away the last request. The first turn always needs a question.
export function startBook(random = Math.random) {
    const people = ['mum','baby'];
    const choose = () => people[Math.floor(random() * people.length)];
    const recipients = shuffle([...people, choose(), choose()], random);
    const ask = [true, false, ...shuffle([true,false], random)];
    const pages = shuffle(people, random);
    return {
        plan: recipients.map((recipient, i) => ({ recipient, ask:ask[i] })),
        turns: pages.map(page => ({
            slot: shuffle([0,1,2,3],random).find(i => recipients[i] === page),
            choices: shuffle([...people,'me'],random)
        })),
        stickers: []
    };
}

// Keep this separate from both the learner record and the life stages.
// On repeated nursery visits even a single unsolved noun could otherwise
// recur, leaving two identical pictures with different correct answers.
export function unusedPictures(first, stickers) {
    return first.filter(item => !stickers.some(saved => saved.object === item.object));
}

export function addToBook(book, item) {
    const { plan, stickers } = book;
    const slot = plan[stickers.length];
    if (!slot || !unusedPictures([item],stickers).length) return book;
    return { ...book, stickers:[...stickers, { ...item, recipient:slot.recipient }] };
}
