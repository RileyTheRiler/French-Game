import { workplaceFrench } from '../../data/professionalData.js';
import { workplaceSpanish } from './es.js';
import { briefs } from './briefs.js';
import { residentsAt } from '../data/residents.js';

function decision([label, purpose, ...responses], options) {
    return {
        label, purpose,
        choices: options.map((text,index) => ({ text, feedback:responses[index], fits:index === 0 }))
    };
}

function adapt(language, lang) {
    const people = residentsAt(lang);
    return briefs.map(brief => {
        const data = language[brief.id];
        return {
            ...brief,
            speaker: people.find(person => person.id === brief.person),
            subject: data.subject, reply: data.reply,
            words: data.words.map(([term,example],i) => ({term,example,meaning:brief.words[i]})),
            email: data.email.map((opts,i) => decision(brief.email[i],opts)),
            meeting: data.meeting.map(([line,...opts],i) => ({ ...decision(brief.meeting[i],opts), line }))
        };
    });
}

export const cases = { fr:adapt(workplaceFrench,'fr'), es:adapt(workplaceSpanish,'es') };

// Complete public phrases, with no learner responses or microphone input.
export function workplaceLines(lang) {
    return cases[lang].flatMap(({ subject, words, email, meeting, reply }) => [
        ...words.flatMap(({term,example})=>[term,example]),
        subject,
        ...email.flatMap(row=>row.choices.map(option=>option.text)),
        ...meeting.flatMap(row=>[row.line,...row.choices.map(option=>option.text)]),
        reply
    ]);
}
