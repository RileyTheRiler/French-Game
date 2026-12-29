import { babyActions, canVisitScene, characterAt, scenes, sceneTrail, stageScenes } from './steps.js';

// The first three utterances come from a caregiver. The child can act on
// them before saying a word. Later moves have a line for the player to try.
// The two glosses can differ across languages.
const lines={
    reach: ['Tu vois le ballon ?', 'Can you see the ball?', '¿Ves la pelota?', 'Can you see the ball?'],
    crawl: ['Viens ici !', 'Come here!', '¡Ven aquí!', 'Come here!'],
    stand: ['Debout !', 'Up you get!', '¡Arriba!', 'Up you get!'],
    hello: ['Papa !', 'Dad!', '¡Papá!', 'Dad!'],
    more: ['Mon nounours !', 'My teddy!', '¡Mi osito!', 'My teddy!'],
    'my-turn': ['À moi !', 'My turn!', '¡Me toca!', 'My turn!'],
    where: ['Je monte les marches.', 'I’m going up the steps.', 'Subo los escalones.', 'I’m going up the steps.'],
    why: ['Je saute parce qu’il y a de l’eau.', 'I’m jumping because there’s water.', 'Salto porque hay agua.', 'I’m jumping because there’s water.'],
    yesterday: ['J’ai pris mon sac et j’ai mis le pain dedans.', 'I took my bag and put the bread inside.', 'Tomé mi mochila y guardé el pan.', 'I took my backpack and packed the bread.'],
    list: ['J’apporte trois pommes pour le pique-nique.', 'I’m bringing three apples for the picnic.', 'Llevo tres manzanas para el día de campo.', 'I’m bringing three apples for the picnic.'],
    directions: ['Traverse le marché, puis suis le sentier.', 'Cross the market, then follow the path.', 'Cruza el mercado y luego sigue el camino.', 'Cross the market, then follow the path.'],
    promise: ['Lina a dit qu’elle nous attendrait ici.', 'Lina said she’d wait for us here.', 'Lina dijo que nos esperaría aquí.', 'Lina said she’d wait for us here.'],
    plans: ['Si tu veux, on ira à vélo.', 'If you like, we’ll go by bike.', 'Si quieres, iremos en bici.', 'If you like, we’ll go by bike.'],
    bargain: ['On pourrait se retrouver à mi-chemin.', 'We could meet halfway.', 'Podríamos vernos a mitad de camino.', 'We could meet halfway.'],
    permission: ['Pourriez-vous nous réserver six places ?', 'Could you reserve six seats for us?', '¿Nos podría reservar seis lugares?', 'Could you reserve six seats for us?'],
    studio: ['On prendra le tram pour que tout le monde arrive ensemble.', 'We’ll take the tram so everyone arrives together.', 'Tomaremos el tranvía para que todos lleguemos juntos.', 'We’ll take the tram so we all arrive together.'],
    pitch: ['Même si le tram est plein, on voyagera ensemble.', 'Even if the tram is full, we’ll travel together.', 'Aunque el tranvía esté lleno, viajaremos juntos.', 'Even if the tram is full, we’ll travel together.'],
    hearing: ['Si j’ai bien compris, vous souhaitez éviter le centre.', 'If I understand correctly, you want to avoid the town centre.', 'Si entendí bien, quieren evitar el centro.', 'If I understand correctly, you want to avoid the town centre.'],
    agreement: ['La livraison sera possible à condition que la rue soit libre.', 'Delivery will be possible provided the street is clear.', 'Podremos hacer la entrega con tal de que la calle esté libre.', 'We can make the delivery provided the street is clear.'],
    coach: ['Si tu veux, on peut explorer le jardin ensemble.', 'If you like, we can explore the garden together.', 'Si quieres, podemos explorar el jardín juntos.', 'If you like, we can explore the garden together.'],
    closing: ['À toi de prendre ton envol !', 'Your turn to spread your wings!', '¡Ahora te toca alzar el vuelo!', 'Now it’s your turn to take flight!']
};

const firstMoves=['reach','crawl','stand'].map((id,i)=>({
    id,action:babyActions[i*2],stage:0,age:'8–12 months',fraction:i*2/babyActions.length
}));

export const moves=[...firstMoves,...scenes.map(scene=>({
    ...scene,fraction:scene.index/stageScenes[scene.stage].length
}))];

export function accessibleMoves(profile) {
    const current=characterAt(profile);
    return moves.filter(move=>move.stage===0 ? current.stage>0 || move.fraction<=current.fraction :
        canVisitScene(profile,move));
}
export function lineFor(id,lang) {
    const [fr,meaningFr,es,meaningEs]=lines[id];
    return lang==='fr'?[fr,meaningFr]:[es,meaningEs];
}
export const moveLines=lang=>moves.map(({id})=>lineFor(id,lang)[0]);

export function previewIndex(profile,stage=profile.highest) {
    if(stage!==profile.highest) return moves.findIndex(move=>move.stage===stage);
    if(!stage) return moves.indexOf(accessibleMoves(profile).at(-1));
    const {current,list}=sceneTrail(profile);
    const id=(current??list.at(-1)).id;
    return moves.findIndex(move=>move.id===id);
}

export function previewAt(profile,index) {
    const current=previewIndex(profile);
    const move=moves[index];
    const now=characterAt(profile);
    const fraction=index===current?now.fraction:move.fraction;
    const status=index===current?'Your story now':index>current?'Look ahead':'Earlier in life';
    return {...move,fraction,status};
}
