// Playable chapters of The Paper Bird. Each pair of routes converges at
// the same destination, with a different conversation and a different memory.
export const birdFrench = [
    {
        opening: ['À la boulangerie, tu trouves un oiseau en papier bleu. Sous son aile, tu lis un mot de Lina. « Je suis au parc. Viens vite ! »',
            'Where is Lina waiting?', 'In the park', 'At the bakery', 'At home',
            '‹Lina› wrote the note. ‹Je suis› tells you where she is.'],
        routes: [
            {
                action: 'Passer par le pont', gloss: 'Go over the bridge',
                reply: ['Sur le pont, un homme te dit bonjour. « Je peux t’aider ? »',
                    'Ask the man where the park is.', 'Où est le parc ?', 'Où est la boulangerie ?', 'Je suis dans le parc.',
                    '‹Où› asks for a place. ‹Le parc› is the destination.'],
                result: '« Après le pont, à gauche ! » Tu vois Lina sous un arbre.',
                memory: 'Je passe par le pont.',
                next: 'Sur la carte, Lina a dessiné le pont.',
            },
            {
                action: 'Traverser la place', gloss: 'Cross the square',
                reply: ['Sur la place, une fille te montre deux rues. « Tu vas où ? »',
                    'Tell her you are going to the park.', 'Je vais au parc.', 'Je viens du parc.', 'Je vais à la place.',
                    '‹Je vais› names a destination. ‹Je viens de› gives a starting point.'],
                result: '« C’est à droite ! » Tu vois Lina près des fleurs.',
                memory: 'Je traverse la place.',
                next: 'Sur la carte, Lina a dessiné la place.',
            }
        ],
        build: ['Tell Lina what you found. “I have a blue bird.”', 'J’ai un oiseau bleu.', 'The colour comes after ‹oiseau›.'],
        echo: ['Papa demande où tu es. « Je suis ___. »', 'Send Dad the two words from Lina’s note for “in the park”.', 'au parc', '‹À› and ‹le› become ‹au› before the masculine noun ‹parc›.'],
        close: 'Lina ouvre les ailes de l’oiseau. Il y a une carte du marché !',
        recap: ['Je trouve un oiseau bleu.', 'Lina me montre une carte.']
    },
    {
        opening: ['Au marché, la carte de Lina indique une étoile à côté du stand de fruits. À cet endroit, il n’y a plus que des caisses vides.',
            'What makes the star hard to follow?', 'The landmark has gone.', 'The map is blank.', 'Lina lost the map.',
            '‹Il n’y a plus que› signals what is left. The empty crates mark a change.'],
        routes: [
            {
                action: 'Interroger la fleuriste', gloss: 'Ask the florist',
                reply: ['La fleuriste range ses roses. « Le marchand est parti ce matin. Tu le cherches ? »',
                    'Find out where the seller went.', 'Oui, où est-il allé ?', 'Oui, quand est-il parti ?', 'Non, je cherche des roses.',
                    'The time is already known. Ask ‹où› to find the seller’s new location.'],
                result: 'Elle te montre le nouveau stand. Le marchand te donne une petite clé.',
                memory: 'La fleuriste me montre le nouveau stand.',
                next: 'La fleuriste a noué un ruban à la clé.',
            },
            {
                action: 'Regarder dans les caisses', gloss: 'Look inside the crates',
                reply: ['Une voisine arrive. « Tu veux emporter ces caisses ? »',
                    'Explain that you only want to look inside.', 'Je voudrais juste regarder dedans.', 'J’en prends deux.', 'Je voudrais les vendre.',
                    '‹Juste› limits the request. ‹Dedans› means inside.'],
                result: 'Au fond de la dernière caisse, une petite clé brille au soleil.',
                memory: 'Je trouve une clé dans une caisse.',
                next: 'Un morceau de bois de la caisse est resté accroché à la clé.',
            }
        ],
        build: ['Describe the clue to Lina. “There is a number on the key.”', 'Il y a un numéro sur la clé.', '‹Sur› gives the location on a surface.'],
        echo: ['Lina t’attend. « Retrouve-moi ___ kiosque. »', 'Use the map’s phrase for “next to the” before kiosque.', 'à côté du', '‹À côté de› contracts with ‹le› to form ‹à côté du›.'],
        close: 'Sur la clé, il y a un train et le numéro douze. La gare est de l’autre côté de la ville.',
        recap: ['Je cherche le stand de fruits.', 'La clé porte le numéro douze.']
    },
    {
        opening: ['Des années plus tard, la clé ouvre enfin la consigne douze de la gare. Tu lis un mot à Lina. « Pour arriver à temps à la répétition, prenez le train de midi. » Le tableau affiche « supprimé ».',
            'Why might you miss rehearsal?', 'The train was cancelled.', 'The locker cannot be opened.', 'The rehearsal was moved to noon.',
            '‹Supprimé› describes a cancelled service. The note gives a departure time, not a rehearsal time.'],
        routes: [
            {
                action: 'Demander un autre trajet', gloss: 'Ask for another route',
                reply: ['Au guichet, on te propose un car direct ou un autre train avec deux changements.',
                    'Ask which option gets there first.', 'Lequel arrive le plus tôt ?', 'Lequel coûte le moins cher ?', 'Lequel part le plus tard ?',
                    'Arrival time matters here. ‹Le plus tôt› asks for the earliest one.'],
                result: 'Le car est plus rapide. Pendant le trajet, Lina déplie le plan d’un théâtre miniature trouvé dans la consigne.',
                memory: 'Nous prenons un car direct.',
                next: 'Le billet de car sert maintenant de marque-page.',
            },
            {
                action: 'Proposer une répétition à distance', gloss: 'Suggest rehearsing remotely',
                reply: ['La metteuse en scène répond. « Toute la troupe est déjà là. Vous avez une solution ? »',
                    'Suggest starting by video while you are stuck.', 'Et si on commençait en vidéo ?', 'On vous attend à la gare.', 'Il faudrait tout annuler.',
                    '‹Et si› followed by the imperfect introduces a suggestion.'],
                result: 'La troupe se connecte. Devant la caméra, Lina déplie le plan d’un théâtre miniature trouvé dans la consigne.',
                memory: 'Nous répétons en vidéo depuis la gare.',
                next: 'La troupe a imprimé une image de votre appel vidéo.',
            }
        ],
        build: ['Tell the troupe what you found. “The plan was in the locker.”', 'Le plan était dans la consigne.', 'The imperfect describes where the plan was.'],
        echo: ['Tu rassures la troupe. « Nous avons commencé ___ pour tout essayer. »', 'Reuse the note’s two words for “in time”.', 'à temps', '‹À temps› means early enough for a purpose. ‹À l’heure› means on schedule.'],
        close: 'Sur le plan, un oiseau projette une ombre immense. Pour construire ce théâtre, il va falloir un atelier.',
        recap: ['Notre train est supprimé.', 'Nous découvrons un plan de théâtre.']
    },
    {
        opening: ['À l’atelier, le théâtre d’ombres prend forme. Lina accepte de prêter son projecteur à condition que le papier ne chauffe pas. Après dix minutes, le papier commence à brunir.',
            'What is now at risk?', 'You may lose permission to use the projector.', 'Lina has promised an extra lamp.', 'You have to make the paper darker.',
            'The loan depends on a condition. Browning paper suggests the condition is being broken.'],
        routes: [
            {
                action: 'Remplacer la lampe', gloss: 'Replace the lamp',
                reply: ['Le technicien hésite. « Cette lampe chauffe moins, mais je ne garantis pas la même luminosité. »',
                    'Acknowledge the trade-off and request a test.', 'Même si elle éclaire moins, essayons-la.', 'Puisqu’elle éclaire plus, achetons-la.', 'Vous garantissez donc le même résultat.',
                    '‹Même si› concedes a possible downside without treating it as certain.'],
                result: 'La nouvelle lampe ne chauffe presque pas. En rapprochant l’écran, vous obtenez une ombre nette.',
                memory: 'Nous testons une lampe moins chaude.',
                next: 'La fiche technique de la nouvelle lampe accompagne le dossier.',
            },
            {
                action: 'Repenser la scène', gloss: 'Rethink the stage',
                reply: ['Lina suggère de déplacer la lampe. « Si on l’éloignait du papier, que faudrait-il modifier ? »',
                    'Give a hypothetical consequence for the screen.', 'Il faudrait avancer l’écran.', 'On a déjà vendu l’écran.', 'Il fallait l’éteindre hier.',
                    'A condition in the imperfect invites a conditional consequence.'],
                result: 'Vous avancez l’écran et reculez la lampe. Le papier reste intact et l’ombre grandit.',
                memory: 'Nous changeons la position de l’écran.',
                next: 'Un croquis de la nouvelle scène accompagne le dossier.',
            }
        ],
        build: ['State what the test establishes. “The paper is no longer getting hot.”', 'Le papier ne chauffe plus.', '‹Ne… plus› marks the end of an earlier state.'],
        echo: ['Le directeur vous répond. « Je réserve la salle ___ vous confirmiez demain. »', 'Use Lina’s three-word condition, “provided that”.', 'à condition que', '‹À condition que› introduces a requirement and takes the subjunctive.'],
        close: 'La salle est disponible. Une dernière étape vous attend. Il faut convaincre la mairie de financer les séances gratuites.',
        recap: ['Le papier brunit devant la lampe.', 'Nous pouvons enfin présenter le projet à la mairie.']
    },
    {
        opening: ['La mairie approuve le principe de séances gratuites, sous réserve de la signature d’une convention. Un élu annonce déjà que le financement est acquis. Lina t’envoie le communiqué avant sa publication.',
            'What should you challenge in the announcement?', 'It presents conditional support as final funding.', 'It understates an unconditional guarantee.', 'It says admission will be free.',
            'Approval in principle leaves a condition outstanding. ‹Acquis› removes that uncertainty.'],
        routes: [
            {
                action: 'Proposer une rectification publique', gloss: 'Propose a public correction',
                reply: ['L’élu tient à ne pas donner l’impression d’un recul. « Comment nuancer sans désavouer le conseil ? »',
                    'Preserve the approval and name the remaining condition.', 'Le conseil a donné son accord de principe. La signature reste à obtenir.', 'Le conseil n’a jamais soutenu cette initiative.', 'La convention n’est qu’une formalité sans incidence.',
                    '‹Accord de principe› preserves the positive decision while identifying an outstanding step.'],
                result: 'Le communiqué est amendé. La troupe peut annoncer le projet sans engager de dépenses prématurées.',
                memory: 'Je demande une rectification du communiqué.',
                next: 'Dans le foyer, on a affiché le communiqué rectifié.',
            },
            {
                action: 'Réunir les signataires', gloss: 'Bring the signatories together',
                reply: ['La présidente veut avancer sans imposer de décision. « Que proposez-vous aux deux parties ? »',
                    'Invite them to resolve the open issues without presuming consent.', 'Examinons les derniers points avant toute signature.', 'Nous considérons votre silence comme un accord.', 'La convention a déjà été signée en votre nom.',
                    '‹Avant toute signature› leaves both parties free to decide.'],
                result: 'Les parties précisent les horaires. Le communiqué attendra la signature des deux responsables.',
                memory: 'Je réunis les signataires pour clarifier les horaires.',
                next: 'Dans le foyer, les horaires convenus figurent sur une affiche.',
            }
        ],
        build: ['Summarise the distinction. “The agreement remains conditional.”', 'L’accord reste conditionnel.', '‹Rester› preserves the current status without predicting the outcome.'],
        echo: ['La convention est signée. « La première aura lieu ___ l’autorisation des pompiers. »', 'Reuse the three-word reservation before the noun phrase, meaning “subject to”.', 'sous réserve de', '‹Sous réserve de› introduces a condition that has yet to be met.'],
        close: 'Les pompiers donnent leur feu vert. La première est confirmée. Lina te confie la dernière scène, encore vierge.',
        recap: ['Le financement est annoncé avant la signature.', 'Les autorisations arrivent et la première est confirmée.']
    },
    {
        opening: ['Le soir de la première, une jeune autrice te montre son dénouement. L’oiseau retourne à la boulangerie. « Une fin bien sage », souffle Lina. Elle n’exprime sa déception qu’à demi-mot.',
            'Which reading best captures Lina’s restraint?', 'She hints that the ending plays it safe.', 'She insists that a moral lesson is essential.', 'She doubts the bird could find the bakery.',
            'The evaluation of the ending and the understated delivery point to a veiled criticism.'],
        routes: [
            {
                action: 'Faire confiance au silence', gloss: 'Trust the silence',
                reply: ['L’autrice veut ajouter une voix qui expliquerait la dernière image. « Et si le public ne comprenait pas ? »',
                    'Invite her to let the audience make the connection.', 'Et si le silence laissait à chacun le soin de faire le lien ?', 'Précisons le sens de chaque geste dès le lever du rideau.', 'Ce malentendu justifierait la suppression de toute la scène.',
                    '‹Laisser à chacun le soin de› gives the audience interpretive agency.'],
                result: 'Sans un mot, l’oiseau dépose une feuille blanche devant un enfant. Une petite main se tend.',
                memory: 'Je propose de laisser parler le silence.',
                next: 'Le silence de la salle devient une invitation.',
            },
            {
                action: 'Détourner la première réplique', gloss: 'Give the opening line a new meaning',
                reply: ['L’autrice relit le premier billet. « Viens vite ! À qui pourrait-on adresser ces mots maintenant ? »',
                    'Turn the line into an invitation to the audience.', 'Que l’enfant se tourne vers la salle pour les prononcer.', 'Que le narrateur en précise le contexte historique.', 'Qu’on efface le billet pour éviter toute reprise.',
                    '‹La salle› refers here to the audience. Repeating the line changes who is invited.'],
                result: 'L’enfant se tourne vers le public. « Viens vite ! » Au premier rang, une main se lève.',
                memory: 'Je suggère de reprendre la première réplique devant le public.',
                next: 'L’invitation du premier billet s’adresse désormais à toute la salle.',
            }
        ],
        build: ['Give the writer your final note. “The ending belongs to the audience.”', 'La fin appartient au public.', '‹Appartenir à› shifts ownership of the interpretation.'],
        echo: ['Tu écris à Lina. « La pièce suggère ___ que chacun peut inventer la suite. »', 'Use the expression for “indirectly” from Lina’s reaction, including the preposition.', 'à demi-mot', '‹À demi-mot› suggests meaning without spelling it out.'],
        close: 'À la sortie, tu tends l’oiseau à une enfant. Elle le déplie, écrit un mot et le glisse sous l’aile. Demain, à la boulangerie, quelqu’un le trouvera.',
        recap: ['Lina trouve le dénouement trop sage.', 'Une enfant écrit le début d’une autre histoire.']
    }
];
