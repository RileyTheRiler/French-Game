// A playable case in each of the four original French professional fields.
// In an array of alternatives the first suits the brief. The UI shuffles
// once per decision so opening the sound panel never moves a reply.
export const workplaceFrench = {
    business: {
        subject:'Demande de réunion',
        words:[
            ['Le devis','Voici le nouveau devis pour le festival.'],
            ['La réunion','La réunion commence à dix heures.'],
            ['Le délai','Quel est le délai de paiement ?'],
            ['Embaucher','Nous allons embaucher deux personnes.'],
            ['Licencier','Nous voulons éviter de licencier du personnel.']
        ],
        email:[
            ['Madame, Monsieur,','Salut tout le monde,'],
            ['Je souhaiterais vous rencontrer pour vous présenter le nouveau devis.', 'Je souhaiterais solliciter une entrevue avec vous.'],
            ['Seriez-vous disponibles mardi à dix heures ?', 'Seriez-vous disponibles mercredi à dix heures ?'],
            ['Cordialement,', 'À plus !']
        ],
        meeting:[
            ['Pourquoi demandez-vous une augmentation du budget ?',
                'Les coûts de production ont augmenté de quinze pour cent.',
                'Parce que nous avons besoin de plus d’argent.',
                'Les coûts de production ont augmenté de vingt pour cent.'],
            ['Pouvez-vous garantir une hausse des ventes de billets ?',
                'Nous prévoyons une hausse de vingt pour cent, mais nous ne pouvons pas la garantir.',
                'Oui, je vous garantis une hausse de vingt pour cent.',
                'Je pense que oui.']
        ],
        reply:'Merci. Je vais présenter ces chiffres au comité.'
    },
    tech: {
        subject:'Mise à jour de la page de réservation',
        words:[
            ['Le logiciel','Le logiciel affiche une date incorrecte.'],
            ['La mise à jour','La mise à jour est prévue pour mardi.'],
            ['Le bogue','Nous avons corrigé le bogue.'],
            ['Le clavier','Peut-on réserver avec le clavier ?'],
            ['Sauvegarder','Pensez à sauvegarder ce fichier.']
        ],
        email:[
            ['Bonjour à toute l’équipe,','Bonjour Sam,'],
            ['Sur les téléphones, la page de réservation affiche une date incorrecte.', 'Il y a un problème sur le site.'],
            ['Pouvez-vous tester la correction lundi ? Si tout va bien, nous la publierons mardi.', 'La mise à jour sera publiée mardi, même si les tests échouent.'],
            ['Merci pour votre aide. Bien à vous,', 'Répondez tout de suite !']
        ],
        meeting:[
            ['Quand pouvons-nous tester la correction ?',
                'Pouvez-vous la tester lundi sur un téléphone ?',
                'Testez-la mardi sur un téléphone.',
                'Testez-la lundi uniquement sur un ordinateur.'],
            ['Que ferons-nous si la date est encore incorrecte ?',
                'Nous reporterons la mise à jour et vérifierons à nouveau la date.',
                'Nous publierons quand même la mise à jour mardi.',
                'Nous changerons de salle.']
        ],
        reply:'Très bien. Je vous enverrai les résultats lundi.'
    },
    medical: {
        subject:'Changement de rendez-vous',
        words:[
            ['La douleur','La douleur a commencé hier.'],
            ['Le rendez-vous','Puis-je déplacer mon rendez-vous ?'],
            ['L’ordonnance','J’ai oublié mon ordonnance.'],
            ['La fièvre','Avez-vous de la fièvre ?'],
            ['Le traitement','J’ai une question sur mon traitement.']
        ],
        email:[
            ['Bonjour,','Coucou,'],
            ['Je ne pourrai pas venir à mon rendez-vous de jeudi.', 'Je vous confirme ma présence jeudi.'],
            ['Auriez-vous une place vendredi matin ?', 'Serait-il possible de venir vendredi après-midi ?'],
            ['Merci pour votre aide.', 'Répondez immédiatement.']
        ],
        meeting:[
            ['Il reste une place vendredi à neuf heures et une autre à midi. Laquelle préférez-vous ?',
                'Vendredi à neuf heures, s’il vous plaît.',
                'Je préfère le rendez-vous de midi.',
                'Je viendrai jeudi.'],
            ['Je garde aussi le rendez-vous de jeudi ?',
                'Non, annulez celui de jeudi. Je viendrai vendredi à neuf heures.',
                'Oui, gardez les deux rendez-vous.',
                'Non, annulez les deux rendez-vous.']
        ],
        reply:'C’est noté. À vendredi à neuf heures.'
    },
    legal: {
        subject:'Correction du contrat de location',
        words:[
            ['Le contrat','Je voudrais relire le contrat.'],
            ['La loi','Où puis-je consulter le texte de la loi ?'],
            ['L’avocat','L’avocat a reçu le document.'],
            ['Le tribunal','Le tribunal est près de la gare.'],
            ['Signer','J’aimerais lire le document avant de signer.']
        ],
        email:[
            ['Madame, Monsieur,','Salut !'],
            ['Le contrat devrait indiquer la grande salle et non la petite.', 'Il y a une erreur dans le contrat.'],
            ['Pourriez-vous nous envoyer une copie corrigée au plus tard mercredi ?', 'Pourriez-vous envoyer la nouvelle version vendredi ?'],
            ['Je vous remercie par avance. Cordialement,', 'Nous approuvons cette version. Bien à vous,']
        ],
        meeting:[
            ['Quelle salle dois-je indiquer dans le contrat ?',
                'La grande salle, s’il vous plaît.',
                'Nous avons réservé la petite salle.',
                'Combien coûte la location ?'],
            ['Pouvez-vous signer le contrat maintenant ?',
                'Nous souhaitons d’abord lire la version corrigée.',
                'Oui, je vais signer tout de suite.',
                'Nous annulons le festival.']
        ],
        reply:'D’accord. Vous recevrez la nouvelle version mercredi.'
    }
};
