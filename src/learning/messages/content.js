import { frenchMessages } from './french.js';
import { spanishMessages } from './spanish.js';
import { festival } from './festival.js';
import { residentsAt } from '../data/residents.js';

export function messagesFor(course) {
    const people = residentsAt(course.lang);
    const messages = course.lang==='fr' ? frenchMessages : spanishMessages;
    return course.units.map(unit=>{
        const details = festival[unit.id];
        const [earlier, meaning] = unit.lines[details.source];
        return {
            id:unit.id, level:unit.level, mission:unit.title, earlier, meaning,
            person:people[details.speaker], ...details, ...messages[unit.id]
        };
    });
}

export function messageLines(lang) {
    const rows = lang==='fr' ? frenchMessages : spanishMessages;
    return Object.values(rows).flatMap(({line,answer,reply,also})=>[line,answer,reply,...also]);
}
