// The first question asks about the text. The second invites a personal
// response, with one example for comparison and no automatic correctness score.
const prompts = {
    A1: {
        cafe: ['Et toi, tu veux boire quoi ?', 'And you, what would you like to drink?', 'Je voudrais un verre d’eau, merci.', 'I’d like a glass of water, thank you.'],
        mystery: ['Et toi, tu as une clé ?', 'And you, do you have a key?', 'Oui, ma clé est bleue.', 'Yes, my key is blue.'],
        travel: ['Tu prends quoi pour un pique-nique ?', 'What do you take on a picnic?', 'Je prends du pain et des pommes.', 'I take bread and apples.'],
        fantasy: ['Et toi, tu aimes les chats ?', 'And you, do you like cats?', 'Oui, j’aime les petits chats.', 'Yes, I like little cats.']
    },
    A2: {
        cafe: ['Tu préfères manger seul ou avec des amis ?', 'Do you prefer eating alone or with friends?', 'Avec des amis, parce que j’aime discuter.', 'With friends, because I like chatting.'],
        mystery: ['Quel instrument aimerais-tu apprendre ?', 'Which instrument would you like to learn?', 'J’aimerais apprendre la guitare.', 'I’d like to learn the guitar.'],
        travel: ['Quel plat aimerais-tu partager avec ta famille ?', 'Which dish would you like to share with your family?', 'Je voudrais préparer une tarte aux pommes.', 'I’d like to make an apple tart.'],
        fantasy: ['Que vois-tu dans ton tableau préféré ?', 'What can you see in your favourite painting?', 'Je vois une rivière et deux maisons.', 'I see a river and two houses.']
    },
    B1: {
        cafe: ['Dans quel endroit aimes-tu travailler ?', 'What sort of place do you like to work in?', 'Je travaille mieux au calme, près d’une fenêtre.', 'I work better somewhere quiet, near a window.'],
        mystery: ['Comment pourrais-tu vérifier ton explication ?', 'How could you check your explanation?', 'Je chercherais une autre personne qui a vu la scène.', 'I’d look for someone else who saw the scene.'],
        travel: ['Qu’aimerais-tu apprendre à préparer ?', 'What would you like to learn to make?', 'J’aimerais apprendre à préparer une pâte légère.', 'I’d like to learn to make a light pastry.'],
        fantasy: ['Comment raconterais-tu cette aventure à un ami ?', 'How would you tell a friend about this adventure?', 'Je commencerais par le détail le plus étrange.', 'I’d start with the strangest detail.']
    },
    'B2+': {
        cafe: ['Dans quelles circonstances une aide peut-elle gêner ?', 'In what circumstances could help cause embarrassment?', 'Une aide trop visible risque de mettre la personne mal à l’aise.', 'Help that draws too much attention can make someone uncomfortable.'],
        mystery: ['Que changerais-tu au récit pour rendre le doute plus fort ?', 'How would you change the story to increase the uncertainty?', 'Je ne révélerais l’heure exacte qu’à la fin.', 'I’d only reveal the exact time at the end.'],
        travel: ['Comment éviterais-tu de tirer une conclusion trop hâtive ?', 'How would you avoid drawing a hasty conclusion?', 'Je varierais les conditions avant de me prononcer.', 'I’d vary the conditions before giving my opinion.'],
        fantasy: ['Quelle autre fin préserverait le mystère ?', 'What alternative ending would preserve the mystery?', 'Je laisserais les deux sœurs devant une horloge immobile.', 'I’d leave the two sisters in front of a motionless clock.']
    }
};

export function nextQuestion(chapter) {
    const [question, help, example, meaning] = prompts[chapter.level][chapter.genre];
    return { question, help, example, meaning };
}
