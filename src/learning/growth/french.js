// France French. A speaker's longer line frames each short response.
// Vertical bars are movable meaning groups, never word or syllable boundaries.
export const frenchScenes = {
    hello: {
        setting: 'Mum takes you outside the bakery. A little orange visitor brushes past your feet.',
        speaker: 'Mum', pictures: true,
        focus: 'A single word can call someone, name a thing or ask for it. Mum adds the rest of the sentence.',
        cue: ['Tu vois le chat ?', 'Can you see the cat?', 'Who just walked past?', 'cat', 'bear', 'ball'],
        reply: ['Mum waves. Say hi.', 'Coucou !', 'Hi!', 'Non !', 'Là !'],
        build: ['Call for Mum.', 'Maman !', 'Mum!', 'Papa', 'Bébé'],
        transfer: ['Point to the glass and ask for water in one word.', 'Eau !', 'Water!', 'Lait', 'Chat'],
        close: ['Tu veux de l’eau ? Tiens !', 'You want some water? Here you go!']
    },
    more: {
        setting: 'You bring your teddy to the bakery window. Dad makes the little bear dance, then hides it.',
        speaker: 'Dad', pictures: true,
        focus: 'Combine a pointing word with the name of the person you’re calling. Dad can turn your gesture into a whole sentence.',
        cue: ['Regarde ton nounours !', 'Look at your teddy bear!', 'Who is dancing?', 'bear', 'cat', 'book'],
        reply: ['Ask Dad to do it again.', 'Encore, papa !', 'Again, Dad!', 'Non, papa !', 'Merci, papa !'],
        build: ['You spot the bear. Point it out to Mum. “There, Mum!”', 'Là,|maman !', 'There, Mum!', 'non'],
        transfer: ['Point it out to Dad now. “There, Dad!”', 'Là,|papa !', 'There, Dad!', 'merci'],
        close: ['Oui, ton nounours est là ! Tu le vois aussi ?', 'Yes, your teddy is there! Can you see him too?']
    },
    'my-turn': {
        setting: 'Lina kicks a ball to you. Her mum offers you a snack before the next game.',
        speaker: 'Lina’s mum', pictures: true,
        focus: 'Say who wants something, then the verb, then the thing. The little word before the noun changes with it.',
        cue: ['Tu veux la pomme ?', 'Do you want the apple?', 'Which snack is she offering?', 'apple', 'water', 'milk'],
        reply: ['Turn it down for now.', 'Pas maintenant !', 'Not now!', 'Oui, merci !', 'Encore une !'],
        build: ['Tell Lina “I want the ball.”', 'Je|veux|le ballon.', 'I want the ball.', 'donne'],
        transfer: ['After the game, say “I want the apple.”', 'Je|veux|la pomme.', 'I want the apple.', 'le ballon'],
        close: ['Tu veux la pomme rouge ? La voilà !', 'You want the red apple? Here it is!']
    },
    where: {
        setting: 'The ball bounces down the steps. You and Lina search the little garden.',
        speaker: 'Lina',
        focus: 'In everyday questions the question word can come after the verb. Use a short pronoun to pick up a familiar noun.',
        cue: ['Regarde sous le banc !', 'Look under the bench!', 'Where should you look?', 'Under the bench', 'On the bench', 'Behind the door'],
        reply: ['Ask where your ball is.', 'Il est où, mon ballon ?', 'Where’s my ball?', 'Il est à toi, ce ballon ?', 'Il est rouge, mon ballon ?'],
        build: ['You spot the ball. Say “It’s behind the tree.”', 'Il est|derrière|l’arbre.', 'It’s behind the tree.', 'sous'],
        transfer: ['Lina asks about the cat. Say “It’s under the bench.”', 'Il est|sous|le banc.', 'It’s under the bench.', 'devant'],
        close: ['Le chat est sous le banc et le ballon est derrière l’arbre !', 'The cat is under the bench and the ball is behind the tree!']
    },
    why: {
        setting: 'You hop over a puddle. A bright paper kite sails past the garden wall for the first time.',
        speaker: 'Lina',
        focus: 'Give a reason with a connector and a little sentence of its own. Listen for two different ways to talk about the weather.',
        cue: ['Pourquoi le cerf-volant monte ?', 'Why is the kite going up?', 'What is Lina asking about?', 'Why the kite rises', 'Where the kite landed', 'Who made the kite'],
        reply: ['Explain that the wind is blowing.', 'Parce qu’il y a du vent.', 'Because it’s windy.', 'Parce qu’il fait nuit.', 'Parce qu’il pleut.'],
        build: ['Say “I’m running because it’s raining.”', 'Je cours|parce qu’il|pleut.', 'I’m running because it’s raining.', 'fait beau'],
        transfer: ['The sun comes out. Say “I’m playing because the weather is nice.”', 'Je joue|parce qu’il|fait beau.', 'I’m playing because the weather is nice.', 'fait froid'],
        close: ['Il fait beau, alors on peut sortir le cerf-volant !', 'The weather is nice, so we can take the kite out!']
    },
    yesterday: {
        setting: 'You put a scrap of red paper in your bag. It reminds you of yesterday’s flight.',
        speaker: 'Dad',
        focus: 'Tell two things in order. Notice how the word for “I” joins the little helping verb in each completed action.',
        cue: ['Hier, qui a tenu le fil ?', 'Yesterday, who held the string?', 'What does Dad want to know?', 'Who held the string', 'Who cut the paper', 'Who packed the bag'],
        reply: ['Tell him Lina held it.', 'C’est Lina !', 'It was Lina!', 'C’est moi !', 'C’est maman !'],
        build: ['Tell him “I ran and then I slipped.”', 'J’ai couru|et puis|j’ai glissé.', 'I ran and then I slipped.', 'j’ai ri'],
        transfer: ['Tell the next bit. “I laughed and then I ran again.”', 'J’ai ri|et puis|j’ai recommencé à courir.', 'I laughed and then I ran again.', 'j’ai pleuré'],
        close: ['Tu as bien fait de recommencer. Le cerf-volant a décollé !', 'Good thing you tried again. The kite took off!']
    },
    list: {
        setting: 'You and Lina run to the fruit stand. She reads out the list for your small picnic.',
        speaker: 'Lina',
        focus: 'After a measure, link the food with a little word that shortens before a vowel. Use a polite request at the stall.',
        cue: ['Il nous faut trois pommes et deux poires.', 'We need three apples and two pears.', 'Which list did you hear?', 'Three apples and two pears', 'Two apples and three pears', 'Three apples and two oranges'],
        reply: ['Ask the vendor how much the pears cost.', 'Combien coûtent les poires ?', 'How much are the pears?', 'Vous avez des poires ?', 'Vous voulez des poires ?'],
        build: ['The whole club is coming! Ask for a kilo of apples. Begin “I’d like”.', 'Je voudrais|un kilo|de pommes.', 'I’d like a kilo of apples.', 'de poires'],
        transfer: ['There aren’t enough pears. Say “I’d like two kilos of oranges.”', 'Je voudrais|deux kilos|d’oranges.', 'I’d like two kilos of oranges.', 'de pommes'],
        close: ['On a de quoi partager avec tout le club !', 'We have enough to share with the whole club!']
    },
    directions: {
        setting: 'There is a map on the back of the picnic list. Lina needs to find the kite field.',
        speaker: 'Lina',
        focus: 'Give one friend short instructions. Put the landmark next to the action and use a time word to signal the next turn.',
        cue: ['Je suis devant la fontaine, près du marché.', 'I’m in front of the fountain, near the market.', 'Where is Lina waiting?', 'In front of the fountain', 'Across the bridge', 'Inside the market'],
        reply: ['Tell her to go straight ahead.', 'Va tout droit.', 'Go straight ahead.', 'Tourne à droite.', 'Reviens sur tes pas.'],
        build: ['“Cross the bridge, then turn left.”', 'Traverse|le pont,|puis tourne|à gauche.', 'Cross the bridge, then turn left.', 'à droite'],
        transfer: ['“Go past the school, then turn right.”', 'Passe devant|l’école,|puis tourne|à droite.', 'Go past the school, then turn right.', 'à gauche'],
        close: ['Je vois le terrain et ton cerf-volant rouge !', 'I can see the field and your red kite!']
    },
    promise: {
        setting: 'You lead the way home. The kite has a tear and a younger neighbour wants to borrow it.',
        speaker: 'Lina',
        focus: 'Report a promise made earlier. A future action viewed from the past often uses a conditional form.',
        cue: ['Je réparerai le cerf-volant avant de le prêter.', 'I’ll repair the kite before lending it.', 'What will happen first?', 'Lina will fix the kite', 'Lina will lend the kite', 'Lina will buy a kite'],
        reply: ['Explain to your younger neighbour what Lina means.', 'Il faut attendre un peu.', 'We need to wait a bit.', 'On peut le prendre tout de suite.', 'Elle refuse de le prêter.'],
        build: ['Report her plan. “Lina said she would fix the kite.”', 'Lina a dit|qu’elle|réparerait|le cerf-volant.', 'Lina said she would fix the kite.', 'prêterait'],
        transfer: ['Lina calls back, “I’ll bring the string too, I promise!” Tell your neighbour “She promised she would bring the string.”', 'Elle a promis|qu’elle|apporterait|le fil.', 'She promised she would bring the string.', 'couperait'],
        close: ['Comme promis, voici le fil et le cerf-volant !', 'As promised, here are the string and the kite!']
    },
    plans: {
        setting: 'A few years later, you and your friends cycle to the field. Thunder rumbles in the distance.',
        speaker: 'Lina',
        focus: 'For a realistic possibility, pair a present condition with a future result. Keep the future form in the result.',
        cue: ['Si on entend encore le tonnerre, on rentre.', 'If we hear thunder again, we’re going home.', 'What would send the group home?', 'More thunder', 'A flat tyre', 'Less wind'],
        reply: ['Suggest shelter in the library.', 'Et si on allait à la bibliothèque ?', 'How about going to the library?', 'On continue jusqu’au terrain ?', 'Et si on rentrait chez nous ?'],
        build: ['“If it rains, we’ll stay inside.” Start with the condition.', 'S’il pleut,|on|restera|à l’intérieur.', 'If it rains, we’ll stay inside.', 'ira'],
        transfer: ['“If the sky clears, we’ll go out again.” Start with the condition.', 'Si le ciel|se dégage,|on|ressortira.', 'If the sky clears, we’ll go out again.', 's’assombrit'],
        close: ['C’est décidé, on attendra la fin de l’orage ici.', 'It’s settled. We’ll wait out the storm here.']
    },
    bargain: {
        setting: 'Across town, the club has enough money for new paper or stronger string. The vote is tied.',
        speaker: 'Lina',
        focus: 'Acknowledge the other person’s point before making a different proposal. A conditional softens the suggestion.',
        cue: ['Le papier est joli, mais le fil risque de casser.', 'The paper is pretty, but the string might snap.', 'What worries Lina?', 'The string might break', 'The paper might tear', 'The vote might be late'],
        reply: ['Show you understand her concern.', 'Je vois ce qui t’inquiète.', 'I see what worries you.', 'Ça m’est égal.', 'Tu exagères encore.'],
        build: ['“You’re right, but we could reuse the paper.” Begin by agreeing.', 'Tu as raison,|mais on|pourrait|réutiliser le papier.', 'You’re right, but we could reuse the paper.', 'jeter le papier'],
        transfer: ['“I understand, but we could share the cost.” Begin with understanding.', 'Je comprends,|mais on|pourrait|partager les frais.', 'I understand, but we could share the cost.', 'doubler les frais'],
        close: ['Marché conclu ! On achète le fil ensemble et on garde le papier.', 'Deal! We’ll buy the string together and keep the paper.']
    },
    permission: {
        setting: 'You plan an exhibition in the station square. Ask a friend and then a town official for help.',
        speaker: 'Lina',
        focus: 'Use the familiar singular with your friend. Switch to the polite form with the official and keep the request indirect.',
        cue: ['Il faut demander une autorisation à la mairie.', 'We need to ask the town hall for permission.', 'Who can grant permission?', 'The town authorities', 'The kite club', 'The train driver'],
        reply: ['Ask a close friend informally for help.', 'Tu peux m’aider ?', 'Can you help me?', 'Pourriez-vous m’aider ?', 'Je peux t’aider ?'],
        build: ['Ask your friend “Could you confirm the date?” Use the familiar conditional.', 'Tu|pourrais|confirmer|la date ?', 'Could you confirm the date?', 'annuler'],
        transfer: ['Ask the official “Could you confirm the date?” Use polite inversion.', 'Pourriez-vous|confirmer|la date,|s’il vous plaît ?', 'Could you confirm the date, please?', 'déplacer'],
        close: ['La mairie a donné son accord pour samedi !', 'The town hall approved it for Saturday!']
    },
    studio: {
        setting: 'The first exhibition draws a crowd. Years later, you take the tram to a workshop that the club could share.',
        speaker: 'Workshop manager',
        focus: 'Make a request with a purpose. A change of subject after “so that” calls for the subjunctive here.',
        cue: ['La salle est libre le soir, sauf le jeudi.', 'The room is free in the evening, except on Thursdays.', 'Which slot is unavailable?', 'Thursday evening', 'Friday evening', 'Tuesday evening'],
        reply: ['Propose a different evening.', 'Le mardi soir vous conviendrait-il ?', 'Would Tuesday evening suit you?', 'On maintient le jeudi ?', 'Le matin serait-il possible ?'],
        build: ['“Let’s move the tables so the group can get in.” Put the plan first.', 'Déplaçons les tables|pour que|le groupe|puisse entrer.', 'Let’s move the tables so the group can get in.', 'puisse sortir'],
        transfer: ['“Let’s open the door so the children can see.” Put the plan first.', 'Ouvrons la porte|pour que|les enfants|puissent voir.', 'Let’s open the door so the children can see.', 'puissent dormir'],
        close: ['Très bien, je vous réserve la salle tous les mardis soirs.', 'All right, I’ll book the room for you every Tuesday evening.']
    },
    pitch: {
        setting: 'You pitch a kite festival to the neighbourhood council. A small trial could win their support.',
        speaker: 'Council member',
        focus: 'Use a concession to present a drawback without giving up the main proposal. Notice the subjunctive after the connector.',
        cue: ['Nous craignons surtout que le projet ne coûte trop cher.', 'Our main worry is that the project may cost too much.', 'What is the council worried about?', 'The budget', 'The dates', 'The weather'],
        reply: ['Offer a small trial before expanding.', 'Commençons par un essai à petite échelle.', 'Let’s start with a small trial.', 'Lançons tout dès demain.', 'Renonçons à toute présentation.'],
        build: ['“Although the budget is limited, we can run a trial.” Start with the concession.', 'Bien que|le budget|soit limité,|nous pouvons|faire un essai.', 'Although the budget is limited, we can run a trial.', 'soit illimité'],
        transfer: ['“Although the space is small, we can welcome two classes.” Start with the concession.', 'Bien que|l’espace|soit réduit,|nous pouvons|accueillir deux classes.', 'Although the space is small, we can welcome two classes.', 'refuser deux classes'],
        close: ['Un essai avec deux classes nous semble raisonnable.', 'A trial with two classes seems reasonable to us.']
    },
    hearing: {
        setting: 'The festival now fills the square. You drive across town for a hearing about its effect on neighbours.',
        speaker: 'Neighbour',
        focus: 'Check the scope of a complaint. A contrast can separate the activity someone welcomes from the effect they object to.',
        cue: ['Je tiens à la fête, mais le bruit tard le soir me pèse.', 'I care about the festival, but the late-night noise wears me down.', 'What does the neighbour want addressed?', 'Late noise', 'The existence of the festival', 'The price of entry'],
        reply: ['Check your interpretation before replying.', 'Si je vous suis bien, c’est une question d’horaires ?', 'If I understand you correctly, it’s a matter of timing?', 'Vous voulez donc supprimer la fête.', 'Pas question de revoir les horaires.'],
        build: ['“It’s the noise that bothers you, not the festival.” Emphasise the noise first.', 'C’est le bruit|qui vous|dérange,|pas la fête.', 'It’s the noise that bothers you, not the festival.', 'pas le prix'],
        transfer: ['“You want to change the timetable, not the route.” Emphasise the timetable first.', 'Ce sont les horaires|que vous|souhaitez modifier,|pas le parcours.', 'You want to change the timetable, not the route.', 'pas le contrat'],
        close: ['Exactement. Si tout se termine avant neuf heures, ça me va.', 'Exactly. If everything ends before nine, that works for me.']
    },
    agreement: {
        setting: 'The delivery team can clear the square early, provided the club agrees to a firm deadline.',
        speaker: 'Driver',
        focus: 'A formal proviso sets a limit on a commitment. Notice the verb form that follows the condition.',
        cue: ['Sans accès au quai, je ne peux rien garantir.', 'Without access to the loading bay, I can’t guarantee anything.', 'What is essential for the driver?', 'Access to the bay', 'Another driver', 'A larger van'],
        reply: ['Offer a concrete guarantee about access.', 'Le quai restera libre jusqu’à vingt heures.', 'The loading bay will stay clear until eight.', 'Il faudra peut-être patienter.', 'On fermera le quai dès midi.'],
        build: ['“We accept, provided the truck leaves before nine.” Begin with acceptance.', 'Nous acceptons|à condition que|le camion|parte|avant neuf heures.', 'We accept, provided the truck leaves before nine.', 'après neuf heures'],
        transfer: ['“We’ll sign, provided the street stays open.” Begin with the commitment.', 'Nous signerons|à condition que|la rue|reste ouverte.', 'We’ll sign, provided the street stays open.', 'reste barrée'],
        close: ['Dans ce cas, nous aurons libéré la place à temps.', 'In that case, we’ll have cleared the square in time.']
    },
    coach: {
        setting: 'You return to the workshop as a mentor. A newcomer folds a red sheet and quietly puts it aside.',
        speaker: 'Newcomer',
        focus: 'Read the hesitation behind the words. An invitation framed as a possibility can leave the other person free to decline.',
        cue: ['Je préfère regarder. Les autres ont déjà tellement d’expérience.', 'I’d rather watch. The others already have so much experience.', 'What might be holding them back?', 'Feeling less experienced', 'A dislike of red paper', 'A request to cancel the event'],
        reply: ['Acknowledge the feeling without pressing.', 'On peut prendre tout le temps qu’il faut.', 'We can take all the time we need.', 'Tout le monde te regarde.', 'Tu devrais déjà savoir faire ça.'],
        build: ['“If you feel like it, we could fold the paper together.” Start with the invitation.', 'Si ça te dit,|on pourrait|plier le papier|ensemble.', 'If you feel like it, we could fold the paper together.', 'chacun de son côté'],
        transfer: ['“If you prefer, we could try again tomorrow.” Begin with their preference.', 'Si tu préfères,|on pourrait|réessayer|demain.', 'If you prefer, we could try again tomorrow.', 'tout de suite'],
        close: ['Je veux bien essayer, si on le fait ensemble.', 'I’d like to try if we do it together.']
    },
    closing: {
        setting: 'A new red kite climbs above the bakery. A little child reaches for the string. Lina asks you to say a few words.',
        speaker: 'Lina',
        focus: 'Move from an image to a concrete invitation. A memorable expression can carry a second meaning for an older audience.',
        cue: ['À notre tour de passer le flambeau.', 'Our turn to pass the torch.', 'What is Lina suggesting?', 'Let the next group take the lead', 'Find a light for the evening', 'End the workshop for good'],
        reply: ['Offer the string in words a little child can follow.', 'Tiens, à toi de jouer !', 'Here you go, your turn!', 'À chacun ses responsabilités.', 'Le projet touche à sa fin.'],
        build: ['Tell the child “Hold the string and let it fly.” Give the two actions in order.', 'Tiens|le fil|et laisse-le|voler.', 'Hold the string and let it fly.', 'tomber'],
        transfer: ['Tell the mentors “It’s our turn to give them wings.” Start with whose turn it is.', 'À nous|de leur|donner|des ailes.', 'It’s our turn to give them wings.', 'des ordres'],
        close: ['Regarde, le petit cerf-volant rouge vole tout seul !', 'Look, the little red kite is flying on its own!']
    }
};
