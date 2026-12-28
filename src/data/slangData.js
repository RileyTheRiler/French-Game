// “Standard” is one way of expressing the intended meaning here.
// A written short form has a separate spoken expansion, never automatic TTS.
export const SLANG_CATEGORIES = [
    { id:'verlan', title:'Verlan', description:'Sounds can change places and meanings can shift too.' },
    { id:'texting', title:'Text messages', description:'Read the shorthand. Listen to the full phrase.' },
    { id:'street', title:'Casual speech', description:'Compare what a friend might say with a less familiar way to put it.' },
    { id:'expressions', title:'Expressions', description:'Use the situation to work out what a friend means.' }
];

export const SLANG_DATA = [
    {
        id:'v1', category:'verlan', term:'Cimer', standard:'Merci', meaning:'thanks',
        scene:'You bring a friend a birthday present.',
        example:'Cimer pour le cadeau !',
        answer:'Merci pour le cadeau !',
        alternatives:['Je cherche un cadeau !', 'Garde le cadeau !'],
        note:'The friend is thanking you. Use the second version in a formal thank-you note.'
    },
    {
        id:'v2', category:'verlan', term:'Ouf', standard:'Fou', meaning:'crazy or incredible',
        scene:'You talk about a surprising film after the screening.',
        example:'Ce film est un truc de ouf !',
        answer:'Ce film est incroyable !',
        alternatives:['Ce film est trop long !', 'Ce film est ennuyeux !'],
        note:'The whole expression conveys amazement. As an exclamation on its own, the same sound can express relief, like “phew”.'
    },
    {
        id:'v3', category:'verlan', term:'Meuf', standard:'Femme', meaning:'woman or girlfriend',
        scene:'A friend tells you about a date with his partner.',
        example:'Je sors avec ma meuf ce soir.',
        answer:'Je sors avec ma petite amie ce soir.',
        alternatives:['Je sors avec ma sœur ce soir.', 'Je sors avec ma voisine ce soir.'],
        note:'In this context he means his girlfriend. The word can sound disrespectful, especially for someone you don’t know.'
    },
    {
        id:'v4', category:'verlan', term:'Un keuf', standard:'Un policier', meaning:'a cop',
        scene:'A passenger points to people by the road.',
        example:'Attention, il y a les keufs !',
        answer:'Attention, la police est là !',
        alternatives:['Attention, les pompiers sont là !', 'Attention, les journalistes sont là !'],
        note:'This is a very informal way to refer to police officers. It can sound hostile. Use the neutral term when asking for help.'
    },
    {
        id:'v5', category:'verlan', term:'Une teuf', standard:'Une fête', meaning:'a party',
        scene:'A classmate invites the group over on Saturday.',
        example:'Grosse teuf chez Paul samedi !',
        answer:'Paul organise une grande fête samedi.',
        alternatives:['Paul organise une réunion samedi.', 'Paul organise un déménagement samedi.'],
        note:'Expect a party at Paul’s place. This invitation is casual and leaves out the verb.'
    },
    {
        id:'v6', category:'verlan', term:'Relou', standard:'Agaçant', meaning:'annoying',
        scene:'A friend has told the same joke five times.',
        example:'Tu es vraiment relou avec cette blague.',
        answer:'Tu m’agaces avec cette blague.',
        alternatives:['Tu me fais rire avec cette blague.', 'Tu me rassures avec cette blague.'],
        note:'The listener is irritated. This is a blunt thing to say directly to someone.'
    },
    {
        id:'v7', category:'verlan', term:'Chanmé', standard:'Génial', meaning:'awesome',
        scene:'Two friends are looking at a new pair of trainers.',
        example:'Ses baskets sont chanmé !',
        answer:'Ses baskets sont super !',
        alternatives:['Ses baskets sont moches !', 'Ses baskets sont trop petites !'],
        note:'This is praise. Reversing the sound pattern can suggest where a word came from, but it does not always tell you what the speaker means.'
    },
    {
        id:'v8', category:'verlan', term:'Chelou', standard:'Bizarre', meaning:'weird or suspicious',
        scene:'A friend reads an unexpected request for money.',
        example:'Ce message est un peu chelou.',
        answer:'Ce message me paraît étrange.',
        alternatives:['Ce message me paraît clair.', 'Ce message me paraît rassurant.'],
        note:'The friend has doubts about this message. The word can describe something merely odd or something suspicious.'
    },
    {
        id:'t1', category:'texting', term:'MDR', standard:'Mort de rire', meaning:'laughing out loud',
        scene:'A friend reacts to your joke in a group chat.',
        example:'MDR, ta blague !', spoken:'Je suis mort de rire !',
        answer:'Ta blague me fait beaucoup rire !',
        alternatives:['Ta blague me fait peur !', 'Ta blague me fait de la peine !'],
        note:'The writer signals laughter. The audio gives one expansion. A female speaker might write the full adjective with an extra e.'
    },
    {
        id:'t2', category:'texting', term:'Slt', standard:'Salut', meaning:'hi, in this greeting',
        scene:'You get the first message of the day from a friend.',
        example:'Slt, ça va ?', spoken:'Salut, ça va ?',
        answer:'Bonjour, tu vas bien ?',
        alternatives:['Au revoir, à demain !', 'Merci, tu vas bien ?'],
        note:'This opens a chat. The full word can also be a farewell, so the question helps you choose.'
    },
    {
        id:'t3', category:'texting', term:'A+', standard:'À plus tard', meaning:'see you later',
        scene:'A friend needs to leave the chat.',
        example:'Je dois y aller, A+ !', spoken:'Je dois y aller. À plus tard !',
        answer:'On se reparle plus tard !',
        alternatives:['On se parle tout de suite !', 'Je ne veux plus te parler !'],
        note:'The plus sign stands for a word in this casual sign-off. The message leaves the time of the next conversation open.'
    },
    {
        id:'t4', category:'texting', term:'JPP', standard:'J’en peux plus', meaning:'I can’t take any more',
        scene:'Your friend has sent several funny videos. You are laughing.',
        example:'JPP de rire !', spoken:'J’en peux plus de rire !',
        answer:'Je ris tellement que je n’en peux plus !',
        alternatives:['Je ne comprends pas la vidéo.', 'Je ne trouve pas ça drôle.'],
        note:'The words after the initials explain why the writer feels overwhelmed. In another context, the same initials could express exhaustion.'
    },
    {
        id:'t5', category:'texting', term:'Tkt', standard:'T’inquiète pas', meaning:'don’t worry',
        scene:'You ask whether your friend needs help with the tickets.',
        example:'Tkt, je gère.', spoken:'T’inquiète pas, je gère.',
        answer:'Ne t’inquiète pas, je m’en occupe.',
        alternatives:['Dépêche-toi, je pars.', 'Aide-moi, je suis en retard.'],
        note:'Your friend is reassuring you. The more complete version brings back the two parts of the negative.'
    },
    {
        id:'t6', category:'texting', term:'OKLM', standard:'Au calme', meaning:'taking it easy',
        scene:'You ask a friend how the evening is going.',
        example:'Soirée OKLM à la maison.', spoken:'Soirée au calme à la maison.',
        answer:'Je passe une soirée tranquille chez moi.',
        alternatives:['Je passe une soirée agitée chez moi.', 'Je passe la soirée à travailler au bureau.'],
        note:'The letters suggest the sounds of the phrase. The writer describes a relaxed evening.'
    },
    {
        id:'s1', category:'street', term:'Le fric', standard:'L’argent', meaning:'money',
        scene:'A friend tells you about a successful sale.',
        example:'Il a gagné beaucoup de fric.',
        answer:'Il a gagné beaucoup d’argent.',
        alternatives:['Il a gagné beaucoup de temps.', 'Il a perdu beaucoup d’argent.'],
        note:'The friend is talking about earnings. Use the second version in a financial report.'
    },
    {
        id:'s2', category:'street', term:'Kiffer', standard:'Aimer beaucoup', meaning:'to really like',
        scene:'A friend reacts to a song at a concert.',
        example:'Je kiffe cette musique.',
        answer:'J’aime beaucoup cette musique.',
        alternatives:['Je déteste cette musique.', 'Je cherche cette musique.'],
        note:'The speaker enjoys the music. This verb fits an enthusiastic conversation with friends.'
    },
    {
        id:'s3', category:'street', term:'Vénère', standard:'En colère', meaning:'angry',
        scene:'A friend has just heard some news.',
        example:'Pourquoi tu es vénère ?',
        answer:'Pourquoi es-tu en colère ?',
        alternatives:['Pourquoi es-tu si content ?', 'Pourquoi es-tu si fatigué ?'],
        note:'The question is about anger. This word is also an example of verlan. The categories can overlap.'
    },
    {
        id:'s4', category:'street', term:'Un mec', standard:'Un homme', meaning:'a guy',
        scene:'You ask for a first impression of the new neighbour.',
        example:'C’est un mec sympa.',
        answer:'C’est un homme gentil.',
        alternatives:['C’est un homme désagréable.', 'C’est un homme inquiet.'],
        note:'This is a friendly description in casual conversation. For a formal introduction choose a more neutral noun.'
    },
    {
        id:'s5', category:'street', term:'Une bagnole', standard:'Une voiture', meaning:'a car',
        scene:'A friend points at a vehicle in a car park.',
        example:'Belle bagnole !',
        answer:'Quelle belle voiture !',
        alternatives:['Quel beau vélo !', 'Quel beau camion !'],
        note:'The speaker admires a car. The noun on its own tells you little about the condition of the car.'
    },
    {
        id:'s6', category:'street', term:'Bosser', standard:'Travailler', meaning:'to work',
        scene:'A classmate turns down a weekend invitation.',
        example:'Je dois bosser ce week-end.',
        answer:'Je dois travailler ce week-end.',
        alternatives:['Je dois voyager ce week-end.', 'Je dois déménager ce week-end.'],
        note:'The reason is work. A student can also use this word when talking about studying.'
    },
    {
        id:'s7', category:'street', term:'Bouffer', standard:'Manger', meaning:'to eat',
        scene:'A friend makes a suggestion at lunchtime.',
        example:'On va bouffer un truc ?',
        answer:'On va manger quelque chose ?',
        alternatives:['On va acheter quelque chose ?', 'On va regarder quelque chose ?'],
        note:'This is a very casual suggestion to get a bite to eat. The first verb can sound crude in a more formal setting.'
    },
    {
        id:'e1', category:'expressions', term:'Poser un lapin', standard:'Ne pas venir à un rendez-vous', meaning:'to stand someone up',
        scene:'A friend waited in a café for a date yesterday.',
        example:'Il m’a posé un lapin hier soir.',
        answer:'Il n’est pas venu à notre rendez-vous.',
        alternatives:['Il est venu avec un animal.', 'Il est arrivé en avance.'],
        note:'A rabbit appears in the literal wording. The complaint is that the other person failed to turn up.'
    },
    {
        id:'e2', category:'expressions', term:'Avoir le seum', standard:'Être dégoûté', meaning:'to feel gutted or frustrated',
        scene:'A friend tells you what just happened at the bus stop.',
        example:'J’ai raté mon bus, j’ai le seum.',
        answer:'Je suis dégoûté d’avoir raté mon bus.',
        alternatives:['Je suis soulagé d’avoir raté mon bus.', 'Je suis ravi d’avoir pris mon bus.'],
        note:'The speaker is frustrated about missing the bus. The strength of the feeling depends on the situation.'
    },
    {
        id:'e3', category:'expressions', term:'Raconter des salades', standard:'Mentir', meaning:'to tell lies',
        scene:'A friend doubts the story you just told.',
        example:'Arrête de raconter des salades !',
        answer:'Arrête de mentir !',
        alternatives:['Arrête de cuisiner !', 'Arrête de te plaindre !'],
        note:'The speaker doubts the truth of the story. This direct accusation may start an argument.'
    },
    {
        id:'e4', category:'expressions', term:'Ça marche', standard:'D’accord', meaning:'sounds good',
        scene:'A friend suggests meeting at eight this evening.',
        example:'Huit heures ? Ça marche !',
        answer:'D’accord pour huit heures !',
        alternatives:['Huit heures, c’est trop tôt !', 'On peut changer l’heure ?'],
        note:'The friend agrees to the time. In a conversation about a machine the same words could mean that it works.'
    }
];
