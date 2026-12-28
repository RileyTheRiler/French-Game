// Ages describe this particular character in a story. They are never inferred
// from a test score. The playroom and the six neighbourhoods keep their IDs.
export const turnsPerScene = 4;
const groups = [
    [],
    [
        ['hello','12–18 months','First words','Walk with family','Name a familiar person or thing.'],
        ['more','18–24 months','Two words together','Carry a toy','Ask for more or point out where something is.'],
        ['my-turn','2–3 years','My turn','Kick a ball','Use a verb to ask, refuse or take a turn.'],
        ['where','3–4 years','Where did it go?','Climb the steps','Ask a question and describe a place.'],
        ['why','4–5 years','A windy day','Hop over puddles','Explain a choice with a reason.'],
        ['yesterday','5–6 years','Tell it again','Pack a small bag','Connect two events in the past.']
    ],
    [
        ['list','6–8 years','At the fruit stand','Run to the stall','Follow a list and ask for the right quantity.'],
        ['directions','8–10 years','The kite route','Read a map','Give ordered directions with landmarks.'],
        ['promise','10–12 years','A promise to Lina','Lead the way','Report what someone said and what they meant.']
    ],
    [
        ['plans','12–14 years','Change of plan','Cycle with friends','Suggest another plan with a condition.'],
        ['bargain','14–16 years','Meet halfway','Cycle across town','Disagree tactfully and find a compromise.'],
        ['permission','16–18 years','The station square','Plan a group trip','Make the same request to a friend and an official.']
    ],
    [
        ['studio','Young adult','A space to build','Ride the tram','Explain constraints and negotiate a shared space.'],
        ['pitch','Young adult','Pitch the festival','Organise a team trip','Balance an objection against a proposed benefit.']
    ],
    [
        ['hearing','Adult','A public hearing','Drive across town','Acknowledge disagreement and restate concerns.'],
        ['agreement','Adult','A fair agreement','Coordinate a delivery','Set conditions and explain their consequences.']
    ],
    [
        ['coach','Mentor','The next kite maker','Explore freely','Interpret a reservation and encourage a newcomer.'],
        ['closing','Mentor','The last flight','Guide a new group','Adapt a metaphor to the audience.']
    ]
];

export const stageScenes = groups.map((group, stage) =>
    group.map(([id,age,title,action,skill],index)=>({id,age,title,action,skill,index,stage})));
export const scenes = stageScenes.flat();
const byId = new Map(scenes.map(scene=>[scene.id,scene]));
export const findScene = id => byId.get(id);
export const sceneCount = (profile,id) => profile.growing?.[id]?.done ?? 0;

// Records are optional on older profiles. Keep only the length of the
// completed prefix and which turns used support. No answers or recordings.
export function validGrowing(value) {
    if (value === undefined) return true;
    return value !== null && typeof value === 'object' && !Array.isArray(value) &&
        Object.entries(value).every(([id,row])=>byId.has(id) && row &&
            Number.isInteger(row.done) && row.done>=0 && row.done<=turnsPerScene &&
            Array.isArray(row.help) && new Set(row.help).size===row.help.length &&
            row.help.every(i=>Number.isInteger(i) && i>=0 && i<turnsPerScene && i<=row.done));
}

export function sceneTrail(profile,stage=profile.highest) {
    const list=stageScenes[stage];
    const current=list.find(scene=>sceneCount(profile,scene.id)<turnsPerScene);
    const finished=list.filter(scene=>sceneCount(profile,scene.id)===turnsPerScene).length;
    const actions=list.reduce((n,scene)=>n+sceneCount(profile,scene.id),0);
    return {list,current,finished,actions,goal:list.length*turnsPerScene};
}

export function canVisitScene(profile,scene) {
    if (!scene || scene.stage>profile.highest) return false;
    // A starting check can open a later area without marking any earlier
    // scene as solved. The earlier stories remain playable at any time.
    return scene.stage<profile.highest || sceneCount(profile,scene.id)===turnsPerScene ||
        sceneTrail(profile).current?.id===scene.id;
}

export function visitTurn(profile,id,index,correct,usedHelp=false) {
    const scene=findScene(id);
    if (!canVisitScene(profile,scene) || index!==sceneCount(profile,id) ||
        index>=turnsPerScene || typeof correct!=='boolean') return profile;
    const previous=profile.growing?.[id] ?? {done:0,help:[]};
    const help=(!correct || usedHelp) && !previous.help.includes(index)
        ? [...previous.help,index] : previous.help;
    if (!correct && previous.help===help) return profile;
    const row={done:index+Number(correct),help};
    return {...profile,growing:{...profile.growing,[id]:row}};
}

export const babyActions = ['Reach for a toy','Reach for a toy','Crawl','Crawl','Pull up to stand'];
export function characterAt(profile,stage=profile.highest) {
    if (!stage) {
        const words=Object.values(profile.records).filter(row=>row.kind==='point'&&row.solved).length;
        const index=Math.min(babyActions.length-1,words);
        return {stage,age:'Around 1 year',name:'Baby',action:babyActions[index],fraction:index/babyActions.length};
    }
    const {list,current,actions,goal}=sceneTrail(profile,stage);
    const {age,action,index}=current??list.at(-1);
    const name=stage===1 ? (index<3?'Toddler':'Preschooler') :
        ['','','Child','Teen','Young adult','Adult','Mentor'][stage];
    return {stage,age,action,name,fraction:actions/goal};
}
