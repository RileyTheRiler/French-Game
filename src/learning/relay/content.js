// Both roles have a reason to speak. The first message leaves two possible
// actions. Asking for a different detail narrows that to one.
import { residentsAt } from '../data/residents.js';
import { relayFrench } from './fr.js';
import { relaySpanish } from './es.js';

export const stops = [
    {
        id:'picnic', level:'A1', resident:1, title:'The picnic order', place:'Café', action:'Pack a tray',
        setup:'The first guests have arrived. Someone is waiting at the picnic blanket. Which tray should leave the café?',
        task:'Order lunch for your group.', outcome:'Lunch makes it to the blanket before the music starts.',
        reflect:'How would you order the same drink with a different number of sandwiches?',
        mission:'bakery'
    },
    {
        id:'dinner', level:'A2', resident:5, title:'A table for the crew', place:'Restaurant', action:'Set a table',
        setup:'The crew needs a table before the rehearsal. The restaurant has space indoors and outside.',
        task:'Reserve a table for the crew.', outcome:'Everyone has a seat. The crew leaves together for rehearsal.',
        reflect:'One more person joins you. Ask for the same spot for the new group.',
        mission:'hotel'
    },
    {
        id:'pickup', level:'B1', resident:6, title:'The sound check', place:'Station', action:'Send the van',
        setup:'The musicians have changed their plans. The driver needs a new meeting point and a pickup time.',
        task:'Give the driver the latest arrangements.', outcome:'The van finds the musicians. There is still time to test the microphones.',
        reflect:'Explain that the meeting point is the same but the pickup will be an hour later.',
        mission:'train'
    },
    {
        id:'venue', level:'B2', resident:8, title:'Moving indoors', place:'Studio', action:'Book a room',
        setup:'Rain has forced a change of venue. Four spaces are free. The show needs a particular layout and one piece of equipment.',
        task:'Explain what the company needs for tonight’s performance.', outcome:'The floor plan goes to the crew and the equipment is waiting by the stage.',
        reflect:'Explain to a colleague why one of the other rooms would cause a problem.',
        mission:'project'
    },
    {
        id:'vote', level:'C1', resident:10, title:'A vote everyone can join', place:'City hall', action:'Publish a notice',
        setup:'Residents will choose a permanent venue. The clerk needs the agreed voting procedure and the rule for releasing results.',
        task:'Brief the clerk on both safeguards in the council’s decision.', outcome:'Residents get a clear notice about voting and when to expect the figures.',
        reflect:'Brief a resident in plain language. Keep the two conditions intact.',
        mission:'press'
    },
    {
        id:'curtain', level:'C2', resident:11, title:'The last beat', place:'Theatre', action:'Cue the ending',
        setup:'The Paper Bird is back on stage. The director has left two notes about the last instant before the curtain falls.',
        task:'Convey the director’s intentions to the stage manager without quoting the notes.', outcome:'The curtain falls. A paper wing peeks from the programme as the audience goes home.',
        reflect:'Argue for a different ending. What would it imply about the bird’s fate?',
        mission:'voice'
    }
];

export function scenesFor(lang) {
    const people=residentsAt(lang);
    const script=lang==='fr'?relayFrench:relaySpanish;
    return stops.map(scene=>({
        ...scene, person:people[scene.resident], details:script[scene.id]
    }));
}

export function relayLines(lang) {
    return scenesFor(lang).flatMap(scene=>scene.details.flatMap(detail=>[
        detail.question,...detail.options.flatMap(option=>[option.line, option.label])
    ]));
}
