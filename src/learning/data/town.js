import { withExamples } from '../lessonNotes.js';
import { residentsAt } from './residents.js';
import { townFrench } from './town-fr.js';
import { townSpanish } from './town-es.js';

function createTown(source, lang) {
    return residentsAt(lang).map(person=>{
        const nodes=Object.fromEntries(Object.entries(source[person.id]).map(([key,[line,meaning,...options]])=>[
            key,{ key,line,meaning, choices:options.map(([text,next,note])=>withExamples({text,next,note},'note')),
                done:!options.length, success:key!=='leave_early' }
        ]));
        return {...person,nodes};
    });
}

export const towns={fr:createTown(townFrench,'fr'),es:createTown(townSpanish,'es')};
export function townLines(lang) {
    return towns[lang].flatMap(scene=>[scene.name,...Object.values(scene.nodes).flatMap(node=>
        [node.line,...node.choices.map(item=>item.text)])]);
}
