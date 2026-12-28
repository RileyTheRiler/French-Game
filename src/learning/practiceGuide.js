// Each entry separates a published finding from a local design choice.
// Keep the longer review and the pilot proposal in docs/LEARNING_EVIDENCE.md.
export const practiceGuide = [
    {
        id:'retrieve', title:'Try before you look',
        lead:'Choosing a phrase and writing it from memory ask different things of you.',
        finding:'In a study of foreign-language word pairs, people who kept retrieving the answers remembered more a week later.',
        practice:'Try Word recall without a hint. If you get stuck, take the clue and try again later. Getting the same card right straight away can mean the answer is still fresh.',
        limit:'Even a perfect round can’t tell you if you could use the word in a conversation.',
        modes:['recall','falling','build','everyday'],
        link:'/practice/recall', action:'Try word recall',
        sources:[
            ['Karpicke & Roediger, 2008','https://doi.org/10.1126/science.1152408'],
            ['Pan & Rickard, 2018','https://doi.org/10.1037/bul0000151']
        ]
    },
    {
        id:'spacing', title:'Come back after a gap',
        lead:'A correction today and an answer tomorrow tell you different things.',
        finding:'A review of second-language studies found benefits from spreading practice out. The useful gap varies with the material and how long you want to remember it.',
        practice:'A missed practice card returns in ten minutes. Try it again when it comes due later. In Progress, “After a day” shows scheduled reviews with a gap of at least 24 hours on that card.',
        limit:'We chose those times for this game. You may have met the same words elsewhere in the meantime.',
        modes:['review'],
        link:'/practice/review', action:'Open spaced review',
        sources:[
            ['Kim & Webb, 2022','https://doi.org/10.1111/lang.12479'],
            ['Cepeda et al., 2006','https://doi.org/10.1037/0033-2909.132.3.354']
        ]
    },
    {
        id:'feedback', title:'Use a clue to revise',
        lead:'An explanation can help you decide what to change in your next reply.',
        finding:'Classroom research supports corrective feedback. In a separate chatbot study, some learners preferred help that let them repair an answer themselves.',
        practice:'In Grammar lessons, type a form before opening the choices. In Spelling in context, try the word, use a clue and revise it. Then pass the news on in your own words.',
        limit:'A gap has a target form. A message may have many valid replies. A keyboard slip can look like a spelling problem. The game can show a pattern without knowing why it happened.',
        modes:['grammar','verbs','fix'],
        link:'/lessons', action:'Try a grammar lesson',
        sources:[
            ['Lyster & Saito, 2010','https://doi.org/10.1017/S0272263109990520'],
            ['Bexte and colleagues, 2022','https://aclanthology.org/2022.lrec-1.73/'],
            ['Cahill and colleagues, 2021','https://aclanthology.org/2021.naacl-demos.14/'],
            ['Liang and colleagues, 2023','https://aclanthology.org/2023.bea-1.7/'],
            ['Norris & Ortega, 2000','https://doi.org/10.1111/0023-8333.00136']
        ]
    },
    {
        id:'relay', title:'Ask about the missing detail',
        lead:'A good follow-up question helps someone decide what to do next.',
        finding:'In a cooperative drawing game, people asked for clarification when instructions left room for different actions. Language researchers have also studied how learners clear up misunderstandings in spoken tasks.',
        practice:'Try Festival relay. If two trays have the right number of sandwiches, ask what the customer wants to drink. With a partner, listen and repeat the order back before choosing a tray.',
        limit:'A matching tray tells you the request was fulfilled. Either player could have helped. A new task with a different partner is a better check of what you can say on your own.',
        modes:['talk'],
        link:'/relay', action:'Play Festival relay',
        sources:[
            ['Madureira & Schlangen, 2023','https://aclanthology.org/2023.eacl-main.169/'],
            ['Zhang and colleagues, 2023','https://aclanthology.org/2023.bea-1.26/'],
            ['Coulange and colleagues, 2024','https://aclanthology.org/2024.lrec-main.27/']
        ]
    },
    {
        id:'reading', title:'Read for a reason',
        lead:'Try finding a detail, making a decision or working out what someone implies.',
        finding:'Readers often remember stories well. In a separate study of English readers, questions about implied meaning were challenging even when readers had different skill levels.',
        practice:'Choose a route in The Paper Bird and explain what changed. In Reading, open “Read again” for a different question about the same passage. Check the quoted clue.',
        limit:'Remembering the plot is one way to understand a story. Retelling it in your own words is a separate challenge.',
        modes:['read','story'],
        link:'/practice/read', action:'Try reading',
        sources:[
            ['Mar and colleagues, 2021','https://doi.org/10.3758/s13423-020-01853-1'],
            ['Vajjala & Lucic, 2019','https://aclanthology.org/W19-4437/']
        ]
    },
    {
        id:'voice', title:'Listen, then take a turn',
        lead:'Compare what you heard, what you read and how you would say it.',
        finding:'Studies of captioned video suggest that text can help learners follow speech. Pronunciation studies also examine practice with sound differences across words and speakers.',
        practice:'Try a scene without captions if you can. Turn them on to check a detail. Tap a word to see how its letters map to sounds. In sound practice, choose Mix voices to hear the contrast from two speakers. Record your own version and listen back.',
        limit:'A speech recogniser can guess the intended word despite a sound difference. Two synthetic voices give you a small sample. An unfamiliar listener is a better check of whether your message came across.',
        modes:['listen','speak'],
        link:'/scenes', action:'Choose a listening scene',
        sources:[
            ['Montero Perez and colleagues, 2013','https://doi.org/10.1016/j.system.2013.07.013'],
            ['Lee and colleagues, 2015','https://doi.org/10.1093/applin/amu040'],
            ['Uchihara and colleagues, 2025','https://doi.org/10.1017/S0272263125100879'],
            ['Robertson and colleagues, 2020','https://aclanthology.org/2020.lrec-1.815/'],
            ['Park, 2026','https://aclanthology.org/2026.bea-1.23/']
        ]
    },
    {
        id:'growth', title:'Grow up with the red kite',
        lead:'Your character can recognise a familiar object before asking for it.',
        finding:'Caregivers in Wordbank report which words children understand and which they say. These can differ, even at the same age. In one study of children’s stories, measures of word structure changed in opposite directions in the French and Spanish groups.',
        practice:'Try pointing to a picture, then asking for something. Later you can explain a decision, tell a friend what happened and retell it to someone else. Look back at examples from each scene in your journal.',
        limit:'These ages describe one story. They can’t tell you the age of a child with the same language skills. We chose the tasks and number of turns for the game.',
        modes:[],
        link:'/grow', action:'Open growth journal',
        sources:[
            ['Frank and colleagues, 2017','https://doi.org/10.1017/S0305000916000209'],
            ['Hržica and colleagues, 2022','https://aclanthology.org/2022.lrec-1.506/']
        ]
    },
    {
        id:'progress', title:'Know what your results mean',
        lead:'Your character grows as you play. Your practice band is yours to choose.',
        finding:'The Council of Europe describes language ability through things people can do. A person might follow a news story yet still struggle to book an appointment by phone.',
        practice:'Your next mix checks each activity separately. A simpler writing task and a listening challenge can appear together. Open “Why this card?” in the round or choose one level for all eight cards.',
        limit:'The character’s age belongs to the story. It says nothing about your developmental age. The check and the game can’t certify a CEFR level.',
        modes:['mixed'],
        link:'/progress', action:'Review my results',
        sources:[
            ['Council of Europe descriptors','https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors'],
            ['Settles & Meeder, 2016','https://aclanthology.org/P16-1174/']
        ]
    }
];

export function exampleMission(course,profile) {
    const choices = course.units.filter(unit=>unit.level===profile.level);
    const available = choices.filter(unit=>!profile.messages?.[unit.id]?.finished);
    return available.find(unit=>profile.completed[unit.id]) ?? available[0] ?? choices[0];
}
