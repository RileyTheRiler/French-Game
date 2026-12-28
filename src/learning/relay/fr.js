export const relayFrench = {
    picnic: [
        {
            name:'Sandwiches', question:'Combien de sandwichs voulez-vous ?', meaning:'How many sandwiches would you like?',
            options:[
                {line:'Je voudrais un sandwich, s’il vous plaît.', label:'Un sandwich', goal:'Ask for one sandwich.'},
                {line:'Je voudrais deux sandwichs, s’il vous plaît.', label:'Deux sandwichs', goal:'Ask for two sandwiches.'}
            ]
        },
        {
            name:'Drink', question:'Et comme boisson ?', meaning:'And what would you like to drink?',
            options:[
                {line:'De l’eau, s’il vous plaît.', label:'Eau', goal:'Ask for water.'},
                {line:'Du jus de pomme, s’il vous plaît.', label:'Jus de pomme', goal:'Ask for apple juice.'}
            ]
        }
    ],
    dinner: [
        {
            name:'Guests', question:'Vous serez combien ?', meaning:'How many of you will there be?',
            options:[
                {line:'Nous serons quatre ce soir.', label:'Quatre places', goal:'There will be four people tonight.'},
                {line:'Il nous faut une table pour six.', label:'Six places', goal:'You need a table for six.'}
            ]
        },
        {
            name:'Seating', question:'Où voulez-vous vous installer ?', meaning:'Where would you like to sit?',
            options:[
                {line:'On préfère manger à l’intérieur.', label:'En salle', goal:'You would prefer to eat indoors.'},
                {line:'On aimerait dîner dehors, en terrasse.', label:'En terrasse', goal:'You would like to sit outside on the terrace.'}
            ]
        }
    ],
    pickup: [
        {
            name:'Pickup time', question:'À quelle heure faut-il venir les chercher ?', meaning:'What time should we pick them up?',
            options:[
                {line:'Finalement, ils seront prêts à trois heures de l’après-midi.', label:'Quinze heures', goal:'The musicians will be ready at three in the afternoon.'},
                {line:'Leur train a du retard. Venez les chercher à cinq heures de l’après-midi.', label:'Dix-sept heures', goal:'Their train is late. Collect them at five in the afternoon.'}
            ]
        },
        {
            name:'Meeting point', question:'Où attendront les musiciens ?', meaning:'Where will the musicians wait?',
            options:[
                {line:'Ils vous attendront devant la gare, près de la sortie principale.', label:'Devant la gare', goal:'Pick them up outside the main station exit.'},
                {line:'Ils ont décidé de vous retrouver sur la place de la mairie.', label:'Place de la mairie', goal:'Meet them in the square by the town hall.'}
            ]
        }
    ],
    venue: [
        {
            name:'Layout', question:'Comment faut-il disposer les chaises ?', meaning:'How should the chairs be arranged?',
            options:[
                {line:'Pour que tout le monde voie la scène de face, il nous faut des rangées de chaises.', label:'En rangées', goal:'Arrange chairs in rows so everyone faces the stage.'},
                {line:'Le public doit pouvoir se voir pendant le débat. Disposez les chaises en cercle.', label:'En cercle', goal:'Seat everyone in a circle so they can see one another.'}
            ]
        },
        {
            name:'Equipment', question:'De quel matériel avez-vous besoin ?', meaning:'What equipment do you need?',
            options:[
                {line:'Comme le film est sous-titré, prévoyez un grand écran au fond de la scène.', label:'Grand écran', goal:'The subtitled film needs a large screen.'},
                {line:'La pianiste accompagne les danseurs. Assurez-vous que le piano est bien accordé.', label:'Piano', goal:'The dancers need a pianist with a tuned piano.'}
            ]
        }
    ],
    vote: [
        {
            name:'Absentee vote', question:'Comment les absents pourront-ils voter ?', meaning:'How can people who are away vote?',
            options:[
                {line:'Les personnes qui ne pourront pas se déplacer enverront leur bulletin par la poste.', label:'Vote par correspondance', goal:'People who cannot attend will post their own ballots.'},
                {line:'Les absents pourront mandater une personne de confiance pour voter en leur nom.', label:'Vote par procuration', goal:'Absentees may appoint a trusted person to vote for them.'}
            ]
        },
        {
            name:'Release of results', question:'Quand rendra-t-on les chiffres publics ?', meaning:'When will the figures be released?',
            options:[
                {line:'Dès la fin du dépouillement, publiez les chiffres en précisant leur caractère provisoire.', label:'Résultats provisoires immédiats', goal:'Publish figures promptly after the count and mark them as provisional.'},
                {line:'Aucun chiffre ne doit filtrer tant que la commission n’a pas validé le décompte.', label:'Publication après validation', goal:'Withhold all figures until the committee approves the count.'}
            ]
        }
    ],
    curtain: [
        {
            name:'Last light', question:'Quelle transition souhaitez-vous pour la lumière ?', meaning:'What sort of lighting transition do you want?',
            options:[
                {line:'J’aimerais que la lumière s’épuise à petit feu, comme un souvenir qui s’efface.', label:'Fondu au noir', goal:'Let the light fade away like a memory, little by little.'},
                {line:'Coupez la lumière en plein geste, sans laisser au regard le temps de s’y faire.', label:'Noir instantané', goal:'Cut the lights in the middle of a gesture, without any transition.'}
            ]
        },
        {
            name:'Last sound', question:'Que doit-on entendre une fois la scène plongée dans le noir ?', meaning:'What should we hear once the stage is dark?',
            options:[
                {line:'Que rien, pas même un souffle en coulisses, ne vienne rompre le silence.', label:'Silence absolu', goal:'Leave the audience in complete silence.'},
                {line:'Il suffirait d’un frôlement de papier en coulisses pour suggérer que l’oiseau s’échappe.', label:'Froissement de papier', goal:'A soft paper rustle offstage should hint that the bird escapes.'}
            ]
        }
    ]
};
