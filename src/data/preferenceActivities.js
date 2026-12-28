// These are requested shortcuts. They do not filter out other activities
// or modify any of the performance-based suggestions in the practice plan.
const choices = [
    ['preferAudio',
        ['Listening and speaking','Listen and repeat','/listen-repeat-lab'],
        ['Reading and writing','French writing room','/french?studio=writing']],
    ['preferStructured',
        ['Guided steps','Grammar lessons','/learn/grammar'],
        ['Explore topics','French neighbourhood','/neighborhood']],
    ['preferPressure',
        ['Timed play','Falling Words','/game/falling-words'],
        ['Self-paced','Reading room','/reading-room']],
    ['preferGrammar',
        ['Grammar','Grammar drill','/game/grammar'],
        ['Vocabulary','Study session','/study-session']]
];

export function preferenceActivities(profile) {
    return choices.flatMap(([field,yes,no])=>{
        if(typeof profile?.[field]!=='boolean') return [];
        const [reason,title,to]=profile[field]?yes:no;
        return [{reason,title,to,field}];
    });
}
