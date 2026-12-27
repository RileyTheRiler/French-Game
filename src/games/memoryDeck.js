import { shuffle } from '../learning/model';

// Prioritise difficult words, rotating equally due items instead of showing
// the same six forever. A translated word must have one possible partner.
export function memoryDeck(words, count = 6, random = Math.random) {
    const byPriority = shuffle(words, random).sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));
    const cards = [];
    const seen = new Set();
    const key = (value) => value.trim().normalize('NFC').toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ');
    for (const { french, english } of byPriority) {
        const fr = key(french),
            en = key(english);
        if (!fr || !en || seen.has(fr) || seen.has(en)) continue;
        const pair = cards.length / 2;
        cards.push({ pair, lang: 'fr', text: french.trim() }, { pair, lang: 'en', text: english.trim() });
        seen.add(fr);
        seen.add(en);
        if (cards.length === count * 2) break;
    }
    return shuffle(cards, random);
}

export function newBoard(cards) {
    return { cards, open: [], matches: [], turns: 0 };
}

export function flipCard(board, index) {
    const { open, matches, cards, turns } = board;
    const card = cards[index];
    if (!card || open.length === 2 || open.includes(index) || matches.includes(card.pair)) return board;
    if (!open.length) return { ...board, open: [index] };
    const match = cards[open[0]].pair === card.pair;
    return {
        cards,
        open: match ? [] : [...open, index],
        matches: match ? [...matches, card.pair] : matches,
        turns: turns + 1
    };
}
