import { sceneTrail } from '../growth/steps.js';

// Follow the current story scene. A learner may always step into another
// family member's role to practise a whole question or give directions.
export function gardenRole(profile) {
    if (profile.highest===0) return 'gesture';
    if (profile.highest===1) {
        const {current}=sceneTrail(profile);
        const scenes={hello:'bare',more:'pair','my-turn':'want'};
        if (scenes[current?.id]) return scenes[current.id];
    }
    return 'question';
}

export function storyRequest(words,role,id) {
    const name=words.name(id);
    switch(role) {
        case 'gesture':
            return {prompt:'Show Mum which toy you’re looking for. She can put your gesture into words.',
                button:'Show Mum the picture'};
        case 'bare':
            return {prompt:'Name what you want to find. Mum can help with the rest.',
                line:words.bare(id),button:'Name the '+name};
        case 'pair':
            return {prompt:'Ask where it went. Call Mum with two words.',
                line:words.callAsk,button:'Call Mum'};
        case 'want':
            return {prompt:'Tell Mum what you want so she can help you look for it.',
                line:words.want(id),button:'Ask for the '+name};
        default:
            return {prompt:'Ask Mum where she put the '+name+'. Try a whole question.',
                line:words.question(id),button:'Ask about the '+name};
    }
}
