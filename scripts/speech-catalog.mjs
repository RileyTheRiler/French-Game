// Generate a list of public course strings only. User input, private decks,
// microphone recordings and language records do not enter the speech pack.
import { soundedPlus, correctionLink, verbLink, relayLink, estLink, courseLink, beforeEt, phraseTokens, contextualEnding, liaisonSound, wordPattern } from '../src/pronunciation/tokenize.js';
import books from '../src/data/library/chapters.json' with { type: 'json' };
import { nextQuestion } from '../src/data/library/followUps.js';
import { librarySeeds } from '../src/data/librarySeeds.js';
import { counterItems } from '../src/data/voiceScenes.js';
import { orderLines } from '../src/learning/data/orders.js';
import { rehearsalLines } from '../src/learning/data/rehearsal.js';
import { travelLines } from '../src/learning/data/travel.js';
import { lookupModels } from '../src/learning/data/patterns.js';
import { requestLines } from '../src/learning/growth/requests.js';
import { pictureLines } from '../src/learning/growth/picturePhrases.js';
import { stickerLines } from '../src/learning/stickers/lines.js';
import { picnicLines } from '../src/learning/picnic/lines.js';
import { moveLines } from '../src/learning/growth/moves.js';
import { wordingLines } from '../src/learning/growth/wordings.js';
import { growthLines } from '../src/learning/growth/content.js';
import { riverStops } from '../src/learning/data/spanishVowels.js';
import { spellingLines } from '../src/learning/spelling/notes.js';
import { relayLines } from '../src/learning/relay/content.js';
import { blueprintLines } from '../src/data/sentenceBlueprints.js';
import { swapLines } from '../src/learning/exchange/lines.js';
import { lanternLines } from '../src/learning/lantern/plans.js';
import { correctionLines } from '../src/learning/picnic/corrections.js';
import { handoffLines } from '../src/learning/return/lines.js';
import { gardenLines } from '../src/learning/garden/lines.js';
import { familyLines } from '../src/learning/data/family.js';
import { pierreLines, pierreModels } from '../src/games/SentenceBuilder/scenarios.js';
import { albumLines } from '../src/data/album.js';
import { storyLines } from '../src/data/stories.js';
import { writingSpeech } from '../src/data/writingSpeech.js';
import { usageSpeech } from '../src/learning/usage/collections.js';
import { workplaceLines } from '../src/learning/work/content.js';
import { lessonBooks } from '../src/learning/lessons/library.js';
import { speechMaterials } from '../src/learning/lessons/content.js';
import { reviewLines } from '../src/data/reviewExamples.js';
import { agreementLines } from '../src/data/patternDrillsData.js';
import { verbLines } from '../src/data/verbData.js';
import { messageLines } from '../src/learning/messages/content.js';
import { replyLines } from '../src/learning/data/sceneReplies.js';
import { sceneLines } from "../src/data/scene.js";
import { escenas } from "../src/data/scenesEs.js";
import { collectionLines, tracingLines, immersionLines, sentenceLines } from '../src/data/collectionLines.js';
import { DICTATION_SENTENCES } from '../src/data/dictationSentences.js';
import { regionalLines } from '../src/data/regionData.js';
import { survivalLines } from '../src/data/survivalScenarios.js';
import { freeChatLines } from '../src/data/conversationReplies.js';
import { french } from '../src/learning/data/fr.js';
import { spanish } from '../src/learning/data/es.js';
import { firstWords } from '../src/learning/data/first.js';
import { placement } from '../src/learning/data/placement.js';
import { frenchJoinExamples, examples, starterExamples, catalogExamples, soundExamples } from '../src/learning/data/patterns.js';
import { recallNotes } from '../src/learning/data/recallNotes.js';
import { notePhrases } from '../src/learning/lessonNotes.js';
import { townFrench } from '../src/learning/data/town-fr.js';
import { townSpanish } from '../src/learning/data/town-es.js';
import { birdLines, birdChapters } from '../src/learning/data/bird.js';
import { townLines } from '../src/learning/data/town.js';
import { contrastWords, contrastPhrases, contrastRecordings } from '../src/learning/data/contrasts.js';
import { signs } from '../src/learning/data/signs.js';
import { SHADOWING_PHRASES } from '../src/data/shadowingData.js';
import { vocabularyList } from '../src/data/vocabulary.js';
import { prosodyDrills, rhythmWords } from '../src/data/speechDrills.js';
import { walkLines } from '../src/learning/data/soundWalks.js';
import { errands } from '../src/learning/data/errands.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sampleWords=JSON.parse(readFileSync(new URL('../src/learning/growth/firstReports.json',import.meta.url),'utf8'));

for (const [lang, units] of Object.entries({ fr:french, es:spanish })) {
    const phrases = new Set();
    const parts = new Set();
    const endings = new Set();
    const plusLinks = new Set();
    const compoundNumbers = new Set();
    const verbLinks = new Set();
    const relayLinks = new Set();
    const estLinks = new Set();
    const coursePairs = new Set();
    const correctionPairs = new Set();
    const add = (...items) => items.forEach(line => {
        if (!line) return;
        line = line.normalize('NFC').trim();
        if (!line.includes('___')) phrases.add(line);
        for (const token of line.match(wordPattern)??[]) parts.add(token);
    });
    firstWords(lang).forEach(word=>add(word.answer));
    units.forEach(u=>add(u.listen[0],...u.lines.map(line=>line[0])));
    for (const u of units) {
        u.words.forEach(([word])=>add(word));
        u.talk.forEach(turn=>add(turn[0],turn[2],turn[3],turn[4]));
        const [opening,...paths]=u.story;
        add(u.read[0],opening);
        paths.forEach(([action,scene])=>add(action,scene));
        add(u.fix[1],u.grammar[0].replace('___',u.grammar[2]),u.verb[0].replace('___',u.verb[2]));
        add(u.verb[1].split(' ')[0],u.verb[2],...u.grammar.slice(2,5));
        for (const token of u.fix[0].match(wordPattern)??[]) parts.add(token);
    }
    placement[lang].forEach(group=>group.forEach(({text,answer,distractors},i)=>{
        add(text); if (i>0) add(answer,...(distractors ?? []));
    }));
    errands.forEach(task=>add(...task[lang]));
    examples[lang].forEach(row=>add(row[2]));
    const unique = new Map();
    function appendBatch(extra = []) {
        if (lang==='fr') {
            // Add common liaison contexts as units for the pronunciation panel.
            for (const line of phrases) {
                for (const {word, next} of phraseTokens(line)) {
                    // Append the newer contextual readings at the end to
                    // avoid invalidating previously downloaded packs.
                    if (correctionLink(word,next)) correctionPairs.add(word+' '+next);
                    else if (courseLink(word,next) || beforeEt(word,next)) coursePairs.add(word+' '+next);
                    else if (estLink(word,next)) estLinks.add(word+' '+next);
                    else if (relayLink(word,next)) relayLinks.add(word+' '+next);
                    else if (verbLink(word,next)) verbLinks.add(word+' '+next);
                    else if (word.toLowerCase()==='plus' && liaisonSound(word, next)) plusLinks.add(word+' '+next);
                    else if (word.includes('-') && contextualEnding(word,next)) compoundNumbers.add(word+' '+next);
                    else if (contextualEnding(word, next)) endings.add(word+' '+next);
                    else if (liaisonSound(word, next)) parts.add(word + ' ' + next);
                }
            }
        }
        for (const text of [...phrases,...parts,...extra]) {
            if (!unique.has(text.toLowerCase())) unique.set(text.toLowerCase(),text);
        }
        phrases.clear();
        parts.clear();
    }
    appendBatch(starterExamples[lang]);
    // Append episodes last so existing speech packs keep their content hashes.
    add(...birdLines(lang));
    appendBatch();
    add(...contrastWords(lang),...signs[lang]);
    if (lang==='fr') {
        add(...[...vocabularyList,...SHADOWING_PHRASES,...rhythmWords].map(item=>item.french),
            ...prosodyDrills.map(item=>item.text));
    }
    appendBatch();
    if (lang==='fr') {
        add('mes yeux','neuf heures','neuf ans','comment allez-vous','quand il','quand est-ce','Bravo');
        appendBatch();
    }
    add(...townLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...freeChatLines());
        appendBatch();
    }
    // Complete the sentences in the optional starting-check review.
    for (const {text, answer, term} of placement[lang].flat()) {
        if (text.includes('___')) add(text.replace('___', answer));
        if (term) add(term);
    }
    appendBatch();
    add(...contrastPhrases(lang));
    appendBatch();
    if (lang==='fr') {
        add(...survivalLines());
        appendBatch();
        add(...DICTATION_SENTENCES.map(item=>item.text), ...regionalLines());
        appendBatch();
        add(...collectionLines());
        appendBatch();
        add(...endings);
        appendBatch();
        add(...tracingLines());
        appendBatch();
        add(...immersionLines());
        appendBatch();
        // Finish with every newly introduced contextual pronunciation.
        add(...endings);
        appendBatch();
    }
    if (lang==="es") {
        add(...sceneLines(escenas));
        appendBatch();
    }
    add(...replyLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings);
        appendBatch();
    }
    if (lang==='fr') {
        add(...verbLines(), ...agreementLines());
        appendBatch();
        add(...endings);
        appendBatch();
    }
    if (lang==='fr') {
        add(...sentenceLines());
        appendBatch();
        add(...endings);
        appendBatch();
        add(...reviewLines());
        appendBatch();
        add(...endings);
        appendBatch();
    }
    add(...messageLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings);
        appendBatch();
    }
    // Only the annotated words and their linked forms have a play button.
    // Avoid synthesizing English instructional text or unused fragments.
    const notes = notePhrases([units, birdChapters(lang), lang==='fr' ? townFrench : townSpanish]);
    function indexWords(phrase) {
        for (const {word,next} of phraseTokens(phrase)) {
            parts.add(word);
            if (lang==='fr' && (beforeEt(word,next) || contextualEnding(word,next) || liaisonSound(word,next))) {
                if (correctionLink(word,next)) correctionPairs.add(word+' '+next);
                else if (courseLink(word,next) || beforeEt(word,next)) coursePairs.add(word+' '+next);
                else if (estLink(word,next)) estLinks.add(word+' '+next);
                else if (relayLink(word,next)) relayLinks.add(word+' '+next);
                else if (verbLink(word,next)) verbLinks.add(word+' '+next);
                else parts.add(word+' '+next);
            }
        }
    }
    notes.forEach(indexWords);
    appendBatch();
    const lessons = speechMaterials(lessonBooks[lang]);
    add(...lessons.lines);
    lessons.terms.forEach(indexWords);
    appendBatch();
    if (lang==='fr') {
        add(...endings);
        appendBatch();
    }
    add(...workplaceLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings);
        appendBatch();
    }
    if (lang==='fr') {
        // New /z/ pairs come last even when their original sentence
        // belongs to an earlier batch. Preserve its offline pack address.
        add(...plusLinks, ...soundedPlus, 'plus tôt','plus utile');
        appendBatch();
        const usage = usageSpeech();
        add(...usage.lines);
        usage.fragments.forEach(indexWords);
        appendBatch();
        add(...endings,...compoundNumbers);
        appendBatch();
        const writing = writingSpeech();
        add(...writing.lines);
        writing.fragments.forEach(indexWords);
        appendBatch();
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks);
        appendBatch();
    }
    add(...relayLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks);
        appendBatch();
    }
    add(...spellingLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks, 'coute', 'sure');
        appendBatch();
    }
    // Vocabulary feedback can show the accepted wording alongside the
    // taught form. Add these last so earlier packs keep the same offsets.
    for (const unit of units) {
        unit.words.forEach(([, , ...alternatives])=>add(...alternatives));
    }
    appendBatch();
    add(...notePhrases(recallNotes[lang]));
    appendBatch();
    if (lang==='es') {
        for (const { pair, lines } of riverStops) {
            add(...pair.map(item => item.word), ...lines.map(([text]) => text));
        }
        appendBatch();
    }
    add(...growthLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks);
        appendBatch();
    }
    add(...moveLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks);
        appendBatch();
    }
    add(...picnicLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks);
        appendBatch();
    }
    appendBatch(catalogExamples[lang]);
    add(...wordingLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks);
        appendBatch();
    }
    add(...stickerLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks);
        appendBatch();
    }
    if (lang==='fr') {
        // Keep Sans sucre last with the other authored examples. It has
        // no liaison but can be played both ways like Sans alcool.
        add(...coursePairs, ...frenchJoinExamples.map(([line])=>line));
        appendBatch();
    }
    // The picture prompts reuse existing clips. Keep them in the catalog
    // even if the activity that introduced one of these lines changes.
    add(...pictureLines(lang), ...Object.values(sampleWords[lang].items).map(item=>item.word));
    appendBatch();
    add(...walkLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks,...coursePairs);
        appendBatch();
    }
    // Add the journal request models after the previous release's last batch.
    add(...requestLines(lang));
    appendBatch();
    add(...orderLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks,...coursePairs);
        appendBatch();
    }
    // Keep additions after the last released set of clips in both languages.
    add(...rehearsalLines(lang), ...lookupModels[lang]);
    appendBatch();
    appendBatch(soundExamples[lang]);
    add(...travelLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...storyLines());
        appendBatch();
        add(...albumLines());
        appendBatch();
        add(...pierreLines());
        appendBatch();
        add(...coursePairs);
        appendBatch();
    }
    add(...familyLines(lang));
    appendBatch();
    add(...gardenLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks,...coursePairs);
        appendBatch();
    }
    add(...handoffLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...endings,...compoundNumbers,...plusLinks,...verbLinks,...relayLinks,...estLinks,...coursePairs);
        appendBatch();
    }
    add(...swapLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...blueprintLines());
        appendBatch();
    }
    add(...correctionLines(lang));
    appendBatch();
    if (lang==='fr') {
        add(...correctionPairs);
        appendBatch();
    }
    add(...lanternLines(lang));
    appendBatch();
    if (lang === 'fr') {
        for (const book of books) {
            add(book.title, ...book.paragraphs.map(p => p.text), book.summary,
                book.discussion.question, book.discussion.example,
                ...(book.vocabulary ?? librarySeeds[book.level][book.genre]).map(([term]) => term));
        }
        add('tous les', 'tous ces');
        appendBatch();
        add(...endings, ...compoundNumbers, ...plusLinks, ...verbLinks, ...relayLinks, ...estLinks, ...coursePairs, ...correctionPairs);
        appendBatch();
        for (const book of books) {
            const followUp = nextQuestion(book);
            add(followUp.question, followUp.example);
        }
        appendBatch();
        add(...endings, ...compoundNumbers, ...plusLinks, ...verbLinks, ...relayLinks, ...estLinks, ...coursePairs, ...correctionPairs);
        appendBatch();
        // A saved expression becomes its own flashcard prompt. Keep the
        // spoken unit available even without a French device voice.
        for (const book of books) {
            for (const gloss of [book.titleGlosses, ...book.paragraphs.map(p => p.glosses)].flat()) {
                if (gloss.includes(' · ')) add(gloss.split(' · ')[0]);
            }
        }
        add(...counterItems.map(item => item.term));
        appendBatch();
        add(...endings, ...compoundNumbers, ...plusLinks, ...verbLinks, ...relayLinks, ...estLinks, ...coursePairs, ...correctionPairs);
        appendBatch();
    }
    const list = [...unique.values()];
    if (lang==='fr') {
        const links = [];
        for (const line of list) {
            const tokens = phraseTokens(line);
            if (tokens.length!==2) continue;
            const {word, next} = tokens[0];
            const link = liaisonSound(word, next);
            if (link) links.push([line, link]);
        }
        writeFileSync(join(process.argv[2], 'fr-links.json'), JSON.stringify(links,null,2));
    }
    writeFileSync(join(process.argv[2], lang+'.json'),JSON.stringify(list,null,2));
    const secondVoice = contrastRecordings(lang);
    if (lang === 'fr') secondVoice.push(...pierreModels());
    writeFileSync(join(process.argv[2], lang+'-contrasts.json'),JSON.stringify(secondVoice,null,2));
    console.log(lang,list.length,'clips');
}
