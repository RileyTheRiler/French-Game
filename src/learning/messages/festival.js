// One new use for a phrase in each mission. A player can enter the festival
// through any mission, so each prompt includes enough context to stand alone.
// Speaker numbers refer to the regulars in data/residents.js.
export const chapters = {
    A1: 'The picnic',
    A2: 'A table for four',
    B1: 'Sound check',
    B2: 'A change of venue',
    C1: 'The town vote',
    C2: 'After the show'
};

export const festival = {
    bakery: {
        source:0, speaker:1, title:'Lunch for two',
        setting:'The town festival starts with a picnic. You stop at the café to pick up lunch.',
        opening:'What can I make you for the picnic?',
        goal:'Ask politely for two sandwiches.',
        reaction:'I’ll wrap them for you.'
    },
    meet: {
        source:0, speaker:7, title:'Join the team',
        setting:'You’re joining the festival volunteers. A new teammate saves you a seat.',
        opening:'What’s your name?',
        goal:'Introduce yourself as Alex and say you live here.',
        reaction:'Welcome to the team!'
    },
    directions: {
        source:0, speaker:2, title:'Follow the music',
        setting:'At the picnic, you can hear a guitar behind the trees. A neighbour waves you over.',
        opening:'Are you looking for something?',
        goal:'Ask where the stage is.',
        reaction:'Just behind the fountain.'
    },
    time: {
        source:1, speaker:7, title:'Before sunset',
        setting:'The music starts earlier than planned. You and a friend need a new meeting time.',
        opening:'When are we meeting?',
        goal:'Say you’ll meet today at six.',
        reaction:'Perfect, I’ll wait for you here.'
    },
    market: {
        source:0, speaker:3, title:'Soup for the crew',
        setting:'The festival cooks have sent you to the market for the evening meal.',
        opening:'What do you need for the soup?',
        goal:'Tell the seller you’ll take two kilos of tomatoes.',
        reaction:'Here you go. They’re very ripe.'
    },
    pharmacy: {
        source:0, speaker:7, title:'A long afternoon',
        setting:'You’ve spent hours carrying boxes to the festival kitchen. A friend sees you stop.',
        opening:'Do you want to sit down?',
        goal:'Say yes and explain that your feet hurt.',
        reaction:'I’ll bring you a chair.'
    },
    hotel: {
        source:0, speaker:5, title:'Dinner is ready',
        setting:'Your group arrives at a restaurant for dinner after volunteering.',
        opening:'Do you have a reservation?',
        goal:'Tell the server you have a reservation for four people.',
        reaction:'Your table is by the window.'
    },
    return: {
        source:1, speaker:8, title:'Costume fitting',
        setting:'A designer is fitting you for the festival parade. The hat keeps slipping over your eyes.',
        opening:'Does this hat fit you?',
        goal:'Ask politely if there’s a smaller size.',
        reaction:'Try this one instead.'
    },
    train: {
        source:1, speaker:6, title:'A ride home',
        setting:'You need to get home after the evening rehearsal. The ticket office is still open.',
        opening:'Are you travelling tonight?',
        goal:'Ask what time the last bus leaves.',
        reaction:'At eleven, from the square.'
    },
    plans: {
        source:1, speaker:11, title:'One more rehearsal',
        setting:'The cast needs one last run before the show. Your scene partner sends a message.',
        opening:'I can’t make it on Friday.',
        goal:'Suggest rehearsing on Saturday as a question.',
        reaction:'Saturday morning works for me.'
    },
    lost: {
        source:0, speaker:7, title:'Locked out',
        setting:'You get back from rehearsal and can’t open your front door. Suddenly you remember why.',
        opening:'What did you lose?',
        goal:'Explain that you left your keys at the café.',
        reaction:'I’ll call the café right away.'
    },
    restaurant: {
        source:1, speaker:8, title:'An empty sound booth',
        setting:'A speaker crackles during sound check. A technician is about to leave.',
        opening:'Is everything ready for the concert?',
        goal:'Politely ask the technician to check the microphones.',
        reaction:'I’ll test them one by one.'
    },
    project: {
        source:0, speaker:10, title:'Rain on the forecast',
        setting:'There’s a storm warning for opening night. The committee wants a recommendation.',
        opening:'The rain changes everything.',
        goal:'Suggest reviewing the safety plan without giving a direct order.',
        reaction:'I’ll call a meeting.'
    },
    debate: {
        source:1, speaker:10, title:'A shortcut across the river',
        setting:'The bridge could get the crowd to the new venue faster. Its inspection is still pending.',
        opening:'Shall we open the bridge tonight?',
        goal:'Point out that the strength of the bridge still needs checking.',
        reaction:'Let’s wait for the report.'
    },
    housing: {
        source:1, speaker:9, title:'A roof over the stage',
        setting:'The owner of a hall offers a dry venue. You need a paper trail for the festival committee.',
        opening:'I’ll book the hall for Saturday.',
        goal:'Formally request written confirmation of the booking.',
        reaction:'I’ll send you an email today.'
    },
    interview: {
        source:1, speaker:10, title:'A new role',
        setting:'Families will need help when the festival moves indoors. You want to clarify your duties before signing up.',
        opening:'We’re still looking for volunteers.',
        goal:'Ask whether the role involves supervising children.',
        reaction:'No, a separate team will do that.'
    },
    council: {
        source:1, speaker:10, title:'Who gets a say?',
        setting:'The town must choose a permanent festival venue. The council proposes a digital vote.',
        opening:'We can vote online.',
        goal:'Point out that the plan only works if everyone has internet access.',
        reaction:'We’ll also provide a paper ballot.'
    },
    press: {
        source:0, speaker:8, title:'Before the announcement',
        setting:'The poster team wants to print the outcome of the vote. The count is provisional.',
        opening:'Can we publish the results?',
        goal:'Say that the results still need to be confirmed.',
        reaction:'I’ll wait for the official count.'
    },
    mediation: {
        source:0, speaker:9, title:'The neighbours’ concerns',
        setting:'A resident speaks for the people living next to the proposed venue. You’re mediating.',
        opening:'The neighbours are worried about the noise.',
        goal:'Acknowledge that their concerns are legitimate while leaving room for a compromise.',
        reaction:'Let’s talk about the finishing time.'
    },
    grant: {
        source:1, speaker:10, title:'An incomplete file',
        setting:'The council returns your group’s grant application. You reply on behalf of the committee.',
        opening:'We’re missing a document.',
        goal:'Use a formal request in the first person plural to ask which document is missing.',
        reaction:'The letter from the owner.'
    },
    reviewer: {
        source:1, speaker:11, title:'A measured compliment',
        setting:'After the final performance, the lead actor asks for your verdict. You want to praise the ending without gushing.',
        opening:'So, what about the ending?',
        goal:'Suggest the ending has some charm by denying that it lacks charm.',
        reaction:'I’ll take that as a compliment.'
    },
    translate: {
        source:0, speaker:8, title:'A line out of context',
        setting:'The designer is adapting the festival poster for a radio spot. The illustration will disappear.',
        opening:'Is our slogan clear enough?',
        goal:'Explain that without the poster the slogan invites confusion.',
        reaction:'Let’s reword it for the radio.'
    },
    voice: {
        source:0, speaker:11, title:'Reading the silence',
        setting:'The audience was quiet after the performance. An actor interprets the silence as a verdict.',
        opening:'The audience hated the show, didn’t they?',
        goal:'Push back on the evidence for that claim without claiming the audience liked the show.',
        reaction:'You’re right. Silence can mean more than one thing.'
    },
    mentor: {
        source:1, speaker:11, title:'One last edit',
        setting:'The company is considering a revival next year. A younger actor wants to cut the closing speech entirely.',
        opening:'Shall we cut the last speech?',
        goal:'Tactfully suggest the speech would benefit from being shortened.',
        reaction:'I’ll keep the last sentence.'
    }
};
