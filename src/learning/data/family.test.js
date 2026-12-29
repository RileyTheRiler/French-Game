import { describe, expect, it } from 'vitest';
import { answerQuestion, family, familyLines, understandQuestion } from './family.js';

for (const lang of ['fr','es']) describe(lang+' · making the picture book', () => {
    const lines = family[lang];
    it('keeps every distinct question and response available to the audio builder', () => {
        const script = familyLines(lang);
        expect(script).toHaveLength(19);
        expect(script).toContain(lines.ask);
        for (const page of ['mum','baby']) {
            for (const learner of ['ask','me','mum','baby']) {
                const question = learner === 'ask' ? lines.ask : lines[learner].check;
                const intent = understandQuestion(lang, question);
                expect(intent).toEqual({ intent: learner, model: question, accented: false });
                const truth = learner === 'ask' ? 'answer' : learner === page ? 'yes' : 'no';
                const reply = answerQuestion(lang,page,intent.intent);
                expect(reply).toBe(lines[page][truth]);
                expect(script).toContain(reply);
            }
        }
    });

    it('never guesses a recipient from unsupported input', () => {
        for (const text of ['', 'constructor', '__proto__', '👋', 'pour qui pas pour qui', 'para quien o para mi']) {
            expect(understandQuestion(lang,text)).toBeNull();
        }
    });
});

it.each([
    ['fr', 'C’est pour toi, maman ?', 'mum', false],
    ['fr', "Est-ce que c'est pour le bébé ?", 'baby', false],
    ['fr', 'Pour qui, s’il te plaît ?', 'ask', false],
    ['fr', '  Pour  moi    ', 'me', false],
    ['fr', 'pour le bebe', 'baby', true],
    ['es', '¿para tí?', 'mum', true],
    ['es', '¿Para quién es?', 'ask', false],
    ['es', 'Para quien, por favor?', 'ask', true],
    ['es', '¿ES PARA TI, MAMÁ?', 'mum', false],
    ['es', 'para el bebe?', 'baby', true],
    ['es', '¿Para mí?', 'me', false],
    ['es', 'Para mi?', 'me', true]
])('understands %s · %s', (lang,text,intent,accented) => {
    expect(understandQuestion(lang,text)).toMatchObject({intent,accented});
});
