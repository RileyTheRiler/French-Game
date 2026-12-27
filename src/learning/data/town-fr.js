import { SCENARIOS } from '../../data/conversationScenarios.js';

// Glosses belong to the speaker's next line. Keep the original French
// collection as the single source of its dialogue and correction branches.
const glosses = {
    cafe_basic:{
        start:'Hello, what can I get you?', coffee_choice:'Black coffee or coffee with milk?',
        correction_polite:'A coffee? Could you clarify your order?', price:'That will be two euros, please.',
        leave_early:'Oh… goodbye?', end_success:'Thanks! Have a nice day.',
        end_rude:'The coffee costs two euros. Do you still want it?'
    },
    train_station:{
        start:'Hello, can I help you?', time:'Which departure? There’s a high-speed train at two.',
        correction_polite:'Hello… where would you like to go?', class:'First or second class?',
        first_class:'Here’s your first-class ticket. Have a good trip!',
        later_time:'There’s another train at four.',end_success:'Here’s your ticket. Have a good trip!'
    },
    bakery:{
        start:'Hello, what would you like?', correction_polite:'Would you like a baguette or a country loaf?',
        anything_else:'Very good! Anything else?', bread_only:'One euro twenty, please.',
        price:'That comes to three euros fifty.',end_success:'Thanks! Have a nice day!'
    },
    directions:{
        start:'Are you looking for something?',confused:'Sorry, what?',
        directions_given:'Go straight, then turn left.',distance:'No, it’s a five-minute walk.',
        end_success:'You’re welcome! Enjoy your visit!'
    },
    restaurant_dinner:{
        start:'Good evening! A table for how many people?',correction_greeting:'Of course. How many of you are there?',
        seated:'Follow me. Here’s the menu. Would you like an aperitif?',order_food:'Very good. What will you have?',
        dessert:'Excellent choice! And for dessert?',recommendation:'Our crème brûlée is excellent.',
        end_success:'Got it. Enjoy your meal!'
    },
    making_plans:{
        start:'Hi! What are you up to this weekend?',too_formal:'You’re using vous with me now? We’ve known each other forever!',
        suggestion:'We could go to the cinema or have a picnic.',location:'How about Buttes-Chaumont park? It’s lovely!',
        movie:'There’s a new French film that looks good!',time:'Does two on Saturday work for you?',
        reschedule:'No problem, Sunday works too!',end_success:'Kisses! See you soon!'
    },
    pharmacy:{
        start:'Hello! How can I help?', correction_polite:'Okay, but what exactly are your symptoms?',
        more_symptoms:'Do you have a fever or other symptoms?',
        fever_advice:'I suggest seeing a doctor. Would you like their number?',
        recommendation:'I can show you the thermometer section, if you like.',
        phone:'I’ll write down the clinic’s number. Get well soon!',
        price:'That’s five euros twenty. Get some rest!',end_success:'You’re welcome. Get well soon!'
    },
    apartment_viewing:{
        start:'Welcome! Are you looking for a flat?',correction_polite:'Of course. What type of place are you looking for?',
        show_apartment:'Here are the living room and open kitchen. The bedroom is over there.',
        rent:'The rent is nine hundred and fifty euros a month.',
        charges:'No, there’s an extra eighty euros for building charges, including water and heating.',
        neighborhood:'Yes, very quiet. The metro is five minutes away and there are shops everywhere.',
        move_in:'The apartment is available on the first of next month.',
        end_success:'Great! I’ll email you the paperwork. See you soon!',end_thinking:'Of course. Feel free to call me back!'
    }
};

const original = Object.fromEntries(SCENARIOS.map(scene=>[scene.id,
    Object.fromEntries(Object.entries(scene.nodes).map(([id,node])=>[id,[
        id==='start' ? scene.initialMessage : node.message, glosses[scene.id][id],
        ...(node.options??[]).map(option=>[option.text,option.nextNode,option.feedback])
    ]]))
]));

export const townFrench = {
    ...original,
    market_bag:{
        start:['Bonjour ! Des pommes pour la tarte de Lina ?','Hello! Apples for Lina’s pie?',
            ['Oui, un kilo, s’il vous plaît.','variety'],
            ['Oui, j’en voudrais.','how_many','The seller needs a quantity. Use a weight or a number.']],
        how_many:['Vous en voulez combien ?','How many would you like?',
            ['Un kilo, s’il vous plaît.','variety']],
        variety:['Les vertes sont un peu acides. Les rouges sont plus sucrées.','The green ones are a little tart. The red ones are sweeter.',
            ['Je prends les rouges.','red'],['Les vertes, s’il vous plaît.','green']],
        red:['Très bien. Ça fait trois euros. Vous avez un sac ?','That comes to three euros. Do you have a bag?',
            ['Oui, merci. Voilà trois euros.','paid'],['Non, je peux en avoir un ?','bag']],
        green:['Très bien. Ça fait deux euros. Vous avez un sac ?','That comes to two euros. Do you have a bag?',
            ['Oui, merci. Voilà deux euros.','paid'],['Non, je peux en avoir un ?','bag']],
        bag:['Bien sûr, un sac en papier. Bonne journée !','Of course, a paper bag. Have a nice day!'],
        paid:['Merci ! Dites bonjour à Lina de ma part.','Thanks! Say hello to Lina for me.']
    },
    studio_rights:{
        start:['Je viens de terminer l’affiche de la pièce. On voit nettement le visage des enfants. On peut lancer l’impression ?',
            'I just finished the poster for the play. The children’s faces are clearly visible. Can we print it?',
            ['A-t-on obtenu l’accord des familles ?','permission'],['Attendons avant de lancer le tirage.','reason']],
        reason:['L’imprimeur ferme dans une heure. Qu’est-ce qui t’inquiète ?',
            'The printer closes in an hour. What are you worried about?',
            ['Les familles ont-elles autorisé la diffusion de la photo ?','permission']],
        permission:['Une famille n’a pas répondu. Si on attend, on risque de rater la première.',
            'One family hasn’t replied. If we wait, we risk missing opening night.',
            ['Remplaçons la photo par une silhouette en papier.','cutout'],
            ['On pourrait recadrer la photo pour ne montrer que les mains.','hands']],
        cutout:['Je peux reprendre le contour de l’oiseau. Et pour les couleurs ?',
            'I can use the outline of the bird. What about the colours?',
            ['Gardons le bleu de l’original pour que le public le reconnaisse.','blue']],
        hands:['On verrait les mains en train de plier la feuille. Ça te convient ?',
            'You’d see the hands folding the sheet. Would that work?',
            ['Oui, à condition qu’on ne puisse reconnaître personne.','crop']],
        blue:['C’est envoyé ! L’oiseau bleu sera sur toutes les affiches.','Sent! The blue bird will be on all the posters.'],
        crop:['J’ai vérifié le cadrage. Seul le geste reste visible.','I checked the crop. Only the gesture is still visible.']
    },
    last_bus:{
        start:['La première finit après le dernier bus. La mairie envisage une navette, mais refuse de s’engager pour toute la saison.',
            'Opening night ends after the last bus. The council is considering a shuttle but won’t commit for the whole season.',
            ['Et si nous expérimentions le service le soir de la première ?','trial'],
            ['Puis-je donc annoncer une navette pour toute la saison ?','limit','An option under discussion is still subject to approval.']],
        limit:['Ce serait aller un peu vite. Nous avons de quoi financer un seul trajet.',
            'That would be jumping the gun. We can fund a single trip.',
            ['Dans ce cas, limitons l’essai à la première.','trial']],
        trial:['À quels critères jugeriez-vous le succès de cet essai ?',
            'What criteria would you use to judge the success of this trial?',
            ['Je comparerais le nombre de passagers au nombre de places disponibles.','seats'],
            ['J’interrogerais aussi les personnes qui renoncent à venir, faute de transport.','absent']],
        seats:['Un bus à moitié vide peut pourtant rendre un service indispensable.',
            'Yet a half-empty bus can provide an essential service.',
            ['Complétons ces chiffres par des témoignages sur les autres moyens de rentrer.','numbers']],
        absent:['Comment recueillir leur avis si elles ne se rendent pas au théâtre ?',
            'How can we get their views if they don’t come to the theatre?',
            ['Les associations du quartier pourraient relayer un bref questionnaire.','voices']],
        numbers:['D’accord. Le bilan de l’essai réunira les chiffres et les témoignages.','Agreed. The trial report will include both figures and personal accounts.'],
        voices:['Je transmets votre proposition aux associations avant la séance du conseil.','I’ll send your proposal to the community groups before the council meeting.']
    },
    curtain:{
        start:['À la fin de la pièce, je dis que l’oiseau « retrouve enfin sa place ». Lina trouve que le mot « enfin » ferme une porte. Vous la suivez ?',
            'At the end, I say the bird “finally finds its place again.” Lina thinks “finally” closes a door. Do you see what she means?',
            ['« Enfin » laisse entendre qu’il aurait toujours dû rester là.','word'],
            ['Je crois qu’elle aimerait laisser au public le soin d’en décider.','audience']],
        word:['En supprimant cet adverbe, ne risque-t-on pas de perdre le soulagement du retour ?',
            'If we delete the adverb, might we lose the relief of coming home?',
            ['Confiez ce soulagement à un soupir, sans en faire le dernier mot.','breath']],
        audience:['Le public pourrait y voir une hésitation de ma part.',
            'The audience might see that as uncertainty on my part.',
            ['Faites de cette hésitation celle de l’oiseau, prêt à repartir.','gesture']],
        breath:['Un soupir, puis le noir ?','A sigh, then darkness?',
            ['Oui, mais laissez le temps à la salle de respirer avec vous.','silence']],
        gesture:['Et si je laissais dépasser une aile de la boîte ?','What if I let one wing stick out of the box?',
            ['Voilà qui suggérerait un départ sans pour autant le promettre.','wing']],
        silence:['Ce soir, toute la salle a retenu son souffle avant d’applaudir.','Tonight the whole audience held its breath before applauding.'],
        wing:['Une petite fille m’a demandé où l’oiseau irait demain. Je lui ai tendu la feuille.','A little girl asked me where the bird would go tomorrow. I handed her the sheet.']
    }
};
