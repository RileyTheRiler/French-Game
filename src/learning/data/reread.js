// The first label describes the main task in fr.js and es.js. The second
// question is optional, follows feedback and never creates a scored attempt.
// Share the reasoning across languages but quote each actual passage.
export const reread = {
    bakery: {
        primary:'detail', follow:'apply',
        question:'It’s eight on Sunday morning. How long until you can buy bread?',
        answer:'One hour', other:['Two hours','The bakery is already open'],
        fr:'Le dimanche, elle ouvre à neuf heures.', es:'Los domingos abre a las nueve.',
        why:'The Sunday opening is at nine. The usual seven o’clock opening does not apply today.'
    },
    meet: {
        primary:'detail', follow:'combine',
        question:'What do the two city names tell us about Lina?',
        answer:'She lives in a different city from the one she comes from.',
        other:['She has homes in two cities.','She is about to leave her home city.'],
        fr:'Je viens de Lyon et j’habite à Tours.', es:'Soy de Puebla y vivo en Oaxaca.',
        why:'She mentions her city of origin first and her current home second. There’s no plan to move in her introduction.'
    },
    directions: {
        primary:'detail', follow:'apply',
        question:'If you draw the park on a map, which landmark belongs in front of it?',
        answer:'The school', other:['The café','The station'],
        fr:'Le parc est derrière l’école.', es:'El parque está detrás de la escuela.',
        why:'Reverse the relationship. If the park is behind the school, the school is in front of the park.'
    },
    time: {
        primary:'detail', follow:'infer',
        question:'Why might she turn down an invitation for Saturday?',
        answer:'She has work.', other:['She is leaving town.','She already has dinner plans.'],
        fr:'Samedi, je travaille.', es:'El sábado trabajo',
        why:'Work could get in the way on Saturday. The message gives no details about travel or dinner.'
    },
    market: {
        primary:'detail', follow:'apply',
        question:'You’re buying nine kilos. What is the least you can add to qualify for free delivery?',
        answer:'One kilo', other:['Two kilos','Nothing more'],
        fr:'À partir de dix kilos', es:'A partir de diez kilos',
        why:'Ten kilos is enough. Adding one kilo takes you exactly to the threshold.'
    },
    pharmacy: {
        primary:'detail', follow:'apply',
        question:'You want to go to the clinic in the morning. What should you do?',
        answer:'Book a visit first.', other:['Walk in without booking.','Look for a clinic that opens before noon.'],
        fr:'Consultations sur rendez-vous le matin.', es:'Por la mañana atendemos con cita.',
        why:'Morning visits are available by appointment. The walk-in hours come later.'
    },
    hotel: {
        primary:'detail', follow:'apply',
        question:'Your bus leaves at noon. Which plan follows the hotel’s instructions?',
        answer:'Leave the room at 10:30.', other:['Keep the room until noon.','Check out at 11:15.'],
        fr:'libérer votre chambre avant onze heures', es:'Deje la habitación antes de las once.',
        why:'The room must be free before eleven. The later deadline is for collecting luggage.'
    },
    return: {
        primary:'detail', follow:'apply',
        question:'You may exchange a full-price shirt tomorrow. What should you keep?',
        answer:'The tag', other:['The shop’s price list','The wrapping paper'],
        fr:'Merci de garder l’étiquette.', es:'Conserve la etiqueta.',
        why:'The shop asks for the label. The notice says nothing about the wrapping or a price list.'
    },
    train: {
        primary:'apply', follow:'detail',
        question:'Where does the notice direct you for other trains?',
        answer:'The ticket office', other:['The next platform','The dining car'],
        fr:'Pour les autres trains, passez au guichet.', es:'Para los demás trenes, acuda a la taquilla.',
        why:'The final sentence directs passengers to the ticket office for other services.'
    },
    plans: {
        primary:'apply', follow:'detail',
        question:'What happens to uncollected reservations shortly before the film?',
        answer:'The seats go back on sale.', other:['They are moved to a later show.','The cinema gives them away.'],
        fr:'sont remises en vente', es:'vuelven a ponerse a la venta',
        why:'The cinema offers the seats for sale again. The notice promises no replacement reservation.'
    },
    lost: {
        primary:'detail', follow:'apply',
        question:'The office received your lost bag four months ago. What does its policy tell you?',
        answer:'The stated holding period has passed.', other:['They must keep it for two more months.','You can no longer ask about it.'],
        fr:'Les objets non réclamés sont conservés pendant trois mois.', es:'Los objetos no reclamados se guardan durante tres meses.',
        why:'The office keeps unclaimed items for three months. You can still ask what happened to the bag.'
    },
    restaurant: {
        primary:'detail', follow:'apply',
        question:'You ate this dish last week and need to avoid nuts. What should you do today?',
        answer:'Check the current ingredients with the staff.', other:['Rely on last week’s recipe.','Order any dish marked with the leaf.'],
        fr:'Pour toute question concernant les allergènes, adressez-vous à notre équipe. Les recettes varient selon les arrivages.',
        es:'Si tiene dudas sobre alérgenos, pregunte al personal. Las recetas varían según los productos disponibles.',
        why:'Recipes change with the supplies available. The restaurant asks you to raise allergy questions with staff.'
    },
    project: {
        primary:'apply', follow:'detail',
        question:'Which delivery dependency does the estimate name?',
        answer:'Receipt of the final graphics', other:['An initial payment','Approval of a third revision'],
        fr:'La livraison dépend de la réception des éléments graphiques définitifs.',
        es:'La entrega dependerá de que se reciban los elementos gráficos definitivos.',
        why:'The final sentence ties delivery to the arrival of the finished graphics.'
    },
    debate: {
        primary:'combine', follow:'detail',
        question:'Who reports a drop in car traffic?',
        answer:'The shopkeepers', other:['Drivers passing through','The team renovating the street'],
        fr:'les commerçants font état d’une baisse du trafic automobile',
        es:'los comerciantes señalan que ha disminuido el tránsito de coches',
        why:'The shopkeepers report the change. The council comments on how to interpret it.'
    },
    housing: {
        primary:'infer', follow:'detail',
        question:'What evidence did the tenants send?',
        answer:'Dated photographs of damp marks', other:['A signed inspection report','An invoice for completed repairs'],
        fr:'des photos datées montrant des traces d’humidité', es:'fotos fechadas en las que se aprecian manchas de humedad',
        why:'The photos document the marks and when they were present. The inspection is still to come.'
    },
    interview: {
        primary:'detail', follow:'apply',
        question:'What would be a particularly useful way to rehearse the selection task?',
        answer:'Draft a memo when some information is missing.', other:['Give a spoken tour of a complete archive.','Prepare a detailed project budget.'],
        fr:'Les candidats retenus rédigeront une note à partir d’un dossier incomplet.',
        es:'Quienes pasen a la siguiente fase redactarán una nota a partir de un expediente incompleto.',
        why:'The final sentence specifies both the written task and the limits of the information available.'
    },
    council: {
        primary:'combine', follow:'detail',
        question:'Which access barrier does the commission want the report to mention?',
        answer:'Some households lacked internet access.', other:['The survey required a fee.','Only homeowners could participate.'],
        fr:'les ménages dépourvus d’accès à Internet ont été exclus de fait',
        es:'la exclusión de hecho de los hogares sin acceso a internet',
        why:'Households without internet access were effectively excluded. This does not explain every missing response.'
    },
    press: {
        primary:'combine', follow:'detail',
        question:'What continues to influence the arithmetic mean?',
        answer:'A handful of unusually lengthy cases', other:['A large number of identical processing times','The removal of exceptional cases'],
        fr:'quelques dossiers exceptionnellement longs continuent de peser sur la moyenne',
        es:'unos cuantos expedientes excepcionalmente largos siguen influyendo en la media',
        why:'A few long cases continue to affect the mean. This is why the choice of statistic matters.'
    },
    mediation: {
        primary:'apply', follow:'detail',
        question:'How long is the proposed trial?',
        answer:'Six weeks', other:['Six months','Until both sides publish their findings'],
        fr:'un essai de six semaines', es:'una prueba de seis semanas',
        why:'The duration appears at the start. The review meeting is a condition for releasing the data.'
    },
    grant: {
        primary:'combine', follow:'apply',
        question:'You have just received the acknowledgement. What can you tell your team?',
        answer:'We have proof of the submission date.', other:['We can start spending the grant.','The application passed its first assessment.'],
        fr:'L’accusé de réception atteste le dépôt du dossier à la date indiquée. Il ne saurait valoir promesse de financement.',
        es:'El acuse de recibo certifica la presentación del expediente en la fecha indicada. En ningún caso supone una promesa de financiación.',
        why:'The acknowledgement establishes when the application was filed. No decision on funding is implied.'
    },
    reviewer: {
        primary:'infer', follow:'detail',
        question:'What happened just before the doors opened?',
        answer:'The curtain came down.', other:['The curtain rose.','The director addressed the audience.'],
        fr:'le rideau à peine tombé, les portes se sont ouvertes',
        es:'apenas caído el telón, se abrieron las puertas',
        why:'The curtain had barely fallen when the doors opened. The proximity of those two events sets up the joke.'
    },
    translate: {
        primary:'infer', follow:'detail',
        question:'In the original, how much later does the audience discover the witness’s lie?',
        answer:'Two scenes later', other:['At the very next line','At the start of the second act'],
        fr:'deux scènes plus tard', es:'dos escenas más tarde',
        why:'The text specifies a gap of two scenes. The proposed translation would reveal the lie from the start.'
    },
    voice: {
        primary:'infer', follow:'detail',
        question:'How does the speaker describe the ink?',
        answer:'Faded blue', other:['Bright blue','Almost black'],
        fr:'ce bleu passé', es:'ese azul desvaído',
        why:'The phrase describes a faded shade of blue. The specificity of the colour makes the denial striking.'
    },
    mentor: {
        primary:'infer', follow:'detail',
        question:'What possible justification for cutting the pause is explicitly mentioned?',
        answer:'The pace of the scene', other:['The performer’s discomfort','The need for a clear ending'],
        fr:'fût-ce au nom du rythme', es:'aunque fuera en nombre del ritmo',
        why:'The writer anticipates an objection about pacing, then explains what the character would lose.'
    }
};
