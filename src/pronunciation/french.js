import readings from './fr.json' with { type: 'json' };
import { liaisonSound } from './tokenize.js';

// Spelling correspondences, in preference order. A multi-letter cluster
// may encode several phonemes (oi), or a silent grammatical suffix (ent).
const matches = {
    a: 'a|ɑ|ə', à: 'a', â: 'ɑ|a', e: 'ə|ɛ|e|a|', é: 'e|ɛ', è: 'ɛ|e', ê: 'ɛ|e', ë: 'ɛ|ə|e',
    i: 'i|j|ij', î: 'i', ï: 'i|j', y: 'i|j|ij', o: 'ɔ|o|ə', ô: 'o|ɔ', u: 'y|ɥ|u|œ|', û: 'y', ù: 'y', ü: 'y|ɥ',
    b: 'b|p|', c: 'k|s|g|', ç: 's', d: 'd|t|', f: 'f|', g: 'g|ʒ|', h: '', k: 'k', l: 'l|',
    m: 'm|', n: 'n|', p: 'p|', q: 'k', r: 'ʁ|', s: 's|z|', t: 't|s|', v: 'v', w: 'w|v',
    x: 'ks|gz|s|z|', z: 'z|', œ: 'œ|e|ɛ', æ: 'e',
    eau: 'o', au: 'o|ɔ', eu: 'ø|œ|y', eû: 'ø|y', œu: 'œ|ø', ou: 'u|w', où: 'u', oû: 'u',
    ai: 'ɛ|e|ə', aî: 'ɛ|e', ei: 'ɛ|e', oi: 'wa|ɔ', oî: 'wa', oin: 'wɛ̃', oy: 'waj|wa', ay: 'ɛj|ej|ei',
    ain: 'ɛ̃', aim: 'ɛ̃', ein: 'ɛ̃', an: 'ɑ̃', am: 'ɑ̃', en: 'ɑ̃|ɛ̃',
    em: 'ɑ̃', in: 'ɛ̃', im: 'ɛ̃', on: 'ɔ̃', om: 'ɔ̃', un: 'œ̃|ɛ̃', um: 'œ̃|ɛ̃|ɔm', yn: 'ɛ̃', ym: 'ɛ̃',
    ch: 'ʃ|k|tʃ', sch: 'ʃ', gn: 'ɲ|gn', ph: 'f', th: 't', qu: 'k|kw', gu: 'g', ge: 'ʒ',
    cc: 'k|ks', cqu: 'k', zz: 'z|dz', oo: 'u', j: 'ʒ|dʒ', ll: 'l|j', il: 'j', ill: 'j', ss: 's', sc: 's|sk', ck: 'k', sh: 'ʃ', ng: 'ŋ',
    er: 'e', ez: 'e', et: 'ɛ|e', ed: 'e', ent: '', es: '', aient: 'ɛ', ti: 'sj',
    ue: 'œ', oe: 'œ', oê: 'wa',
    oeu: 'œ|ø',
};
for (const letter of 'bdfgmnprtz') matches[letter + letter] = matches[letter];
const groups = Object.fromEntries(Object.entries(matches).map(([key, value]) => [key, value.split('|')]));
const preferred = {
    // Bookshop forms with silent endings and names absent from the source list.
    bleue:'blø', molle:'mɔl', jeanne:'ʒan', résolut:'ʁezɔly', discrète:'diskʁɛt',
    sculptrice:'skyltʁis', révèlent:'ʁevɛl', tuyaux:'tɥijo', tut:'ty', douarnenez:'dwaʁnəne',
    reçoit:'ʁəswa', canelés:'kanəle', révèle:'ʁevɛl', révélerais:'ʁeveləʁɛ', confierais:'kɔ̃fiʁɛ',
    // Lexique and the course voice use /o/. Keep the IPA Dict variant
    // in the explanation rather than changing every written o.
    bibliothèque:'biblijotɛk',
    // The river Seine has the same vowel as scène. The Orsay in the
    // museum name ends in /ɛ/. Match the photo vowels used in the album.
    surprise:'syʁpʁiz', seine:'sɛn', longe:'lɔ̃ʒ', sombre:'sɔ̃bʁ', voulais:'vulɛ',
    défilé:'defile', photo:'foto', photos:'foto',
    // The final s distinguishes maïs /mais/ from the conjunction mais /mɛ/.
    // Keep the two vowels on separate tiles, also in Noël.
    maïs:'mais',
    // Match the SIWIS model and Lexique 3.83. Keep the more open first
    // vowel from ipa-dict visible as an alternative in the panel.
    soleil:'solɛj', soleils:'solɛj',
    // In these future and conditional examples the e before r drops.
    publierons:'pybliʁɔ̃', vérifierons:'veʁifiʁɔ̃', justifierait:'ʒystifiʁɛ',
    // In the cluster + ions forms here, i represents a vowel and glide.
    devrions:'dəvʁijɔ̃', maintiendrions:'mɛ̃tjɛ̃dʁijɔ̃',
    // Common keyboard spelling without the œ ligature.
    oeil:'œj', oeillet:'œjɛ', pareille:'paʁɛj', pareilles:'paʁɛj',
    conclu:'kɔ̃kly', pèse:'pɛz',
    docteure:'dɔktœʁ', suffirait:'syfiʁɛ',
    hier: 'jɛʁ',
    augmentation:'ogmɑ̃tasjɔ̃', incorrecte:'ɛ̃kɔʁɛkt', recevrez:'ʁəsəvʁe', prévoyons:'pʁevwajɔ̃',
    alex: 'alɛks', sandwiches: 'sɑ̃dwitʃ',
    est: 'ɛ', bateau: 'bato', beau: 'bo', bonjour: 'bɔ̃ʒuʁ', fais: 'fɛ', fait: 'fɛ', fasse: 'fas', fasses: 'fas',
    peut: 'pø', veux: 'vø', peux: 'pø', ai: 'e', tu: 'ty', dans: 'dɑ̃', prix: 'pʁi', chez: 'ʃe',
    pays: 'pei', heureux: 'øʁø', assez: 'ase', salle: 'sal', déjà: 'deʒa',
    un: 'œ̃', femme: 'fam', lis: 'li', semaine: 'səmɛn', cheval: 'ʃəval', chemise: 'ʃəmiz',
    fenêtre: 'fənɛtʁ', ville: 'vil', fille: 'fij', monsieur: 'məsjø', messieurs: 'mesjø',
    // The verb is the most useful reading in a free lookup. The noun has
    // a different ending, described beside the tiles.
    ferment:'fɛʁm', couvent:'kuvɑ̃', œufs:'ø', oeuf:'œf', oeufs:'ø',
    boeuf:'bœf', boeufs:'bø', coeurs:'kœʁ', cœurs:'kœʁ', soeurs:'sœʁ',
    mesdames:'mɛdam',
    // The past participle, literary past and imperfect subjunctive of
    // avoir all keep /y/. Compare the spelling eû in jeûne.
    eue:'y', eues:'y', eus:'y', eut:'y', eûmes:'ym', eûtes:'yt', eurent:'yʁ',
    eusse:'ys', eusses:'ys', eussions:'ysjɔ̃', eussiez:'ysje', eussent:'ys',
    jeûne:'ʒøn', jeûnes:'ʒøn', jeûner:'ʒøne', jeûnent:'ʒøn',
    // Keep the stem vowel of appelle and enverra in the conditional.
    appelleraient:'apɛləʁɛ', rappelleraient:'ʁapɛləʁɛ',
    enverraient:'ɑ̃vɛʁɛ', renverraient:'ʁɑ̃vɛʁɛ', enverrez:'ɑ̃vɛʁe', enverrions:'ɑ̃vɛʁjɔ̃',
    envoyât:'ɑ̃vwaja', renvoyât:'ʁɑ̃vwaja',
    défaisaient:'defəzɛ', refaisaient:'ʁəfəzɛ', satisfaisaient:'satisfəzɛ', faisable:'fəzabl',
    procureuse:'pʁɔkyʁøz', procureuses:'pʁɔkyʁøz', superordinateur:'sypɛʁɔʁdinatœʁ',
    // A careful model with separate glides for y and i.
    voyions:'vwajjɔ̃', voyiez:'vwajje', croyions:'kʁwajjɔ̃', croyiez:'kʁwajje',
    envoyions:'ɑ̃vwajjɔ̃', envoyiez:'ɑ̃vwajje', prévoyions:'pʁevwajjɔ̃', prévoyiez:'pʁevwajje',
    six: 'sis', dix: 'dis', plus: 'ply', fils: 'fis', et: 'e', sept: 'sɛt', seconde: 'səgɔ̃d',
    hui: 'ɥi', aujourd: 'oʒuʁd', yeux: 'jø', oignon: 'ɔɲɔ̃', accueil: 'akœj', mille: 'mil', eux: 'ø',
    veut: 'vø', voulons: 'vulɔ̃', peuvent: 'pœv', as: 'a', ont: 'ɔ̃',
    suis: 'sɥi', où: 'u', que: 'kə', qui: 'ki', leur: 'lœʁ', heures: 'œʁ', eau: 'o',
    // Context in the regional and informal exchanges, including the
    // thank-you interjection cimer rather than the homographic verb.
    berlin:'bɛʁlɛ̃', poutine:'putin',
    tiguidou:'tigidu', natel:'natɛl', essencerie:'ɛsɑ̃sʁi', thiéboudiène:'tjebudjɛn',
    bissap:'bisap', cimer:'simɛʁ', keuf:'kœf', keufs:'kœf', relou:'ʁəlu', chanmé:'ʃɑ̃me',
    chelou:'ʃəlu', kiffer:'kife', kiffe:'kif', seum:'sœm',
    // Frequent inflected forms, names, and contextual defaults missing
    // or ambiguous in the compiled lexicon.
    sophie:'sɔfi', jacques:'ʒak', camille:'kamij', dupont:'dypɔ̃', antoine:'ɑ̃twan', moreau:'mɔʁo',
    incluent:'ɛ̃kly', recontacterons:'ʁəkɔ̃taktəʁɔ̃', montréal:'mɔ̃ʁeal',
    // Three illustrated conversations and six listening scripts.
    cuire:'kɥiʁ', oiseaux:'wazo', forment:'fɔʁm', découvrent:'dekuvʁ',
    tourner:'tuʁne', travaillent:'tʁavaj', lille:'lil', repart:'ʁəpaʁ', brillera:'bʁijəʁa',
    pleuvra:'pløvʁa', neigera:'nɛʒəʁa', privilégie:'pʁivileʒi', moderniser:'mɔdɛʁnize', bœuf:'bœf',
    buts:'byt', mène:'mɛn', bord:'bɔʁ', fleuve:'flœv', restaure:'ʁɛstɔʁ', anciennes:'ɑ̃sjɛn',
    scellée:'sele', visiteur:'vizitœʁ', découverte:'dekuvɛʁt', surprenante:'syʁpʁənɑ̃t',
    disparu:'dispaʁy', invité:'ɛ̃vite',
    // The earlier story, short texts and vocabulary examples.
    suffisent:'syfiz', esprit:'ɛspʁi', feux:'fø', jeux:'ʒø', cosette:'kozɛt', jean:'ʒɑ̃', valjean:'valʒɑ̃',
    marius:'maʁjys', noms:'nɔ̃', cités:'site', unesco:'ynɛsko', inscrit:'ɛ̃skʁi', culturel:'kyltyʁɛl',
    immatériel:'imateʁjɛl', inscrite:'ɛ̃skʁit', luxembourg:'lyksɑ̃buʁ', aidé:'ede', inconnue:'ɛ̃kɔny',
    attendait:'atɑ̃dɛ', régal:'ʁegal', nice:'nis', sucrer:'sykʁe',
    // Common French readings for dictation and the six regional visits.
    thomas:'tɔma', eiffel:'ɛfɛl', louvre:'luvʁ', élysées:'elize', bobo:'bobo', désigne:'deziɲ', nutella:'nytɛla',
    provence:'pʁɔvɑ̃s', marseille:'maʁsɛj', lavande:'lavɑ̃d', cagole:'kagɔl', insultant:'ɛ̃syltɑ̃', dégun:'degœ̃',
    noires:'nwaʁ', rouvrez:'ʁuvʁe', lentement:'lɑ̃tmɑ̃', boisson:'bwasɔ̃',
    bretagne:'bʁətaɲ', pointe:'pwɛ̃t', raz:'ʁa', alignements:'aliɲmɑ̃', carnac:'kaʁnak', malo:'malo',
    cathédrale:'katedʁal', quimper:'kɛ̃pɛʁ', fest:'fɛst', noz:'nɔz', kouign:'kwiɲ', amann:'aman',
    alsace:'alzas', strasbourg:'stʁazbuʁ', colmar:'kɔlmaʁ', kœnigsbourg:'kœnigsbuʁ', hopla:'ɔpla',
    partage:'paʁtaʒ', alsacien:'alzasjɛ̃', village:'vilaʒ', loire:'lwaʁ', orléans:'ɔʁleɑ̃', chambord:'ʃɑ̃bɔʁ',
    chenonceau:'ʃənɔ̃so', amboise:'ɑ̃bwaz', tuffeau:'tyfo', tatin:'tatɛ̃', cave:'kav', pilat:'pila',
    émilion:'emiljɔ̃', chocolatine:'ʃɔkɔlatin', chocolatines:'ʃɔkɔlatin', produits:'pʁɔdɥi', baignade:'bɛɲad',
    surveillée:'syʁvɛje', gratuit:'gʁatɥi', curriculum:'kyʁikylɔm', vitæ:'vite',
    // Words and inflections from the original timed challenges.
    régional:'ʁeʒjɔnal', panneau:'pano', ouvrez:'uvʁe', renseignements:'ʁɑ̃sɛɲəmɑ̃', quarante:'kaʁɑ̃t', chauffeur:'ʃofœʁ',
    renouveler:'ʁənuvəle', samu:'samy', devez:'dəve', déchargé:'deʃaʁʒe', vôtre:'votʁ',
    choisissez:'ʃwazise', avignon:'aviɲɔ̃', covoiturage:'kɔvwatyʁaʒ', durée:'dyʁe', réservez:'ʁezɛʁve',
    consulte:'kɔ̃sylt', voie:'vwa', monte:'mɔ̃t', directement:'diʁɛktəmɑ̃', composte:'kɔ̃pɔst',
    composté:'kɔ̃pɔste', termine:'tɛʁmin', valide:'valid', reconstituez:'ʁəkɔ̃stitɥe', faits:'fɛ',
    déclarations:'deklaʁasjɔ̃', témoins:'temwɛ̃', racontent:'ʁakɔ̃t', déclenchement:'deklɑ̃ʃəmɑ̃',
    relis:'ʁəli', brisée:'bʁize', événement:'evɛnmɑ̃', bris:'bʁi', sonnerie:'sɔnəʁi', reconstitué:'ʁəkɔ̃stitɥe',
    chronologie:'kʁɔnɔlɔʒi',
    france:'fʁɑ̃s', euro:'øʁo', euros:'øʁo', texte:'tɛkst', fera:'fəʁa', ferai:'fəʁe', feront:'fəʁɔ̃',
    enverra:'ɑ̃vɛʁa', enverrai:'ɑ̃vɛʁe', enverront:'ɑ̃vɛʁɔ̃', gourmet:'guʁmɛ', marketing:'maʁketiŋ', forum:'foʁɔm',
    rappellerai:'ʁapɛlʁe', tous:'tus', marc:'maʁk', semaines:'səmɛn',
    adam:'adɑ̃', aline:'alin', bienvenue:'bjɛ̃vəny', buttes:'byt', chaumont:'ʃomɔ̃',
    frites:'fʁit', hugo:'ygo', inès:'inɛs', luc:'lyk', nora:'nɔʁa', paul:'pɔl', recadrer:'ʁəkadʁe',
    naît:'nɛ', nait:'nɛ', ces:'se', chemin:'ʃəmɛ̃', quelques:'kɛlk', convient:'kɔ̃vjɛ̃',
    antérieures:'ɑ̃teʁjœʁ', clara:'klaʁa', contredisent:'kɔ̃tʁədiz', dépourvue:'depuʁvy', emma:'ɛma',
    fassent:'fas', fassiez:'fasje', fassions:'fasjɔ̃', financeur:'finɑ̃sœʁ', inclut:'ɛ̃kly', incomplète:'ɛ̃kɔ̃plɛt',
    internet:'ɛ̃tɛʁnɛt', lina:'lina', lou:'lu', lyon:'ljɔ̃', léa:'lea', autonomie:'otɔnɔmi', autrice:'otʁis',
    nette:'nɛt', nina:'nina', noé:'nɔe', pablo:'pablo', parce:'paʁs', plateforme:'platfɔʁm', publique:'pyblik', publiques:'pyblik', quelqu:'kɛlk',
    ranger:'ʁɑ̃ʒe', rejoignent:'ʁəʒwaɲ', réexamen:'ʁeɛgzamɛ̃', sam:'sam', suffit:'syfi', surtitrage:'syʁtitʁaʒ',
    coute:'kut', sure:'syʁ', sûre:'syʁ', sœurs:'sœʁ', tait:'tɛ', vaut:'vo', zoé:'zoe', divergent:'divɛʁʒ', souviennent:'suvjɛn',
    viennent:'vjɛn', tiennent:'tjɛn', reviennent:'ʁəvjɛn', vis:'vi', faisons:'fəzɔ̃', faisait:'fəzɛ',
    faisais:'fəzɛ', faisiez:'fəzje', faisions:'fəzjɔ̃', faisaient:'fəzɛ', faisant:'fəzɑ̃',
    françaises:'fʁɑ̃sɛz', tutoie:'tytwa',
    jolie:'ʒɔli', bel:'bɛl', vieil:'vjɛj', heureuse:'øʁøz', feras:'fəʁa', ferez:'fəʁe',
    aimerai:'ɛməʁe', finirai:'finiʁe', serai:'səʁe', aurai:'oʁe', aurons:'oʁɔ̃', auront:'oʁɔ̃', aurez:'oʁe',
    j: 'ʒ', l: 'l', m: 'm', n: 'n', t: 't', s: 's', d: 'd', c: 's', qu: 'k',
    jusqu: 'ʒysk', lorsqu: 'lɔʁsk', puisqu: 'pɥisk', presqu: 'pʁɛsk',
};

// Minimise rare correspondences, then the number of letter groups. Never
// invent a forced alignment if a spelling has no path to its dictionary IPA.
export function align(word, ipa) {
    const memo = new Map();
    function solve(i, j) {
        if (i === word.length) return j === ipa.length ? { cost: 0, parts: [] } : null;
        const key = i + ':' + j;
        if (memo.has(key)) return memo.get(key);
        let best = null;
        for (let length = Math.min(5, word.length - i); length; length--) {
            const letters = word.slice(i, i + length);
            // In accueil and orgueil, ue spells /œ/ before the glide.
            // Don't generalise that unusual reading to other sequences.
            if (letters==='ue' && (!/[cg]/u.test(word[i-1]??'') || !word.startsWith('il',i+2))) continue;
            if (letters==='oe' && !word.startsWith('il',i+2)) continue;
            const candidates = groups[letters];
            if (!candidates) continue;
            for (const [index, sound] of candidates.entries()) {
                if (!ipa.startsWith(sound, j)) continue;
                const tail = solve(i + length, j + sound.length);
                if (!tail) continue;
                let cost = 1 + index * 0.08 + tail.cost;
                // Prefer e + ill in bouteille. After a consonant, fille
                // needs both i /i/ and ll /j/, while ville ends in /il/.
                if (letters==='ll' && sound==='j' && /[ae]i$/u.test(word.slice(0,i))) cost += 1;
                if (!sound && i + length < word.length && !['h', 'e'].includes(letters)) cost += 4;
                if (!best || cost < best.cost) best = { cost, parts: [{ letters, sound }, ...tail.parts] };
            }
        }
        memo.set(key, best);
        return best;
    }
    return solve(0, 0)?.parts;
}

const vowel = /[aàâeéèêëiïîoôœuùûüy]/;
const beforeGlide = { a:'a', e:'ɛ', eu:'œ', ue:'œ', œ:'œ', oe:'œ', ou:'u' };
function estimate(word) {
    const parts = [];
    for (let i = 0; i < word.length;) {
        const rest = word.slice(i);
        const next = rest[1] ?? '';
        // A final il or an intervocalic ill can form a glide with
        // the preceding vowel. The l in aile and poil is separate.
        const glide = rest.match(/^(ou|eu|ue|oe|œ|a|e)(ill|il(?=s?$))/u);
        // Leave the name Gail as a spelling estimate with /ɛl/.
        if (glide && word!=='gail' && (glide[1]!=='ue' || /[cg]/u.test(word[i-1]??''))) {
            parts.push({letters:glide[1],sound:beforeGlide[glide[1]]},{letters:glide[2],sound:'j'});
            i+=glide[0].length;
            continue;
        }
        let letters = rest[0];
        let sound = groups[letters]?.[0] ?? letters;
        const cluster = rest.match(/^(eau|œu|ou|au|ai[nm](?![aeiouy])|ein(?![aeiouy])|oin(?![aeiouy])|ai|ei|oi|qu|gu(?!eil)(?=[eiéèê])|ch|gn|ph|th|ss|ll|[aeiou][nm](?![aeiouyéèêœnm])|(?:ez|er|ent|es)$)/u)?.[0];
        if (cluster && groups[cluster]) {
            letters = cluster;
            sound = groups[cluster][0];
        } else if (i && /^[esxtdzp]$/.test(rest)) sound = '';
        else if (letters === 'c' && /[eiéèêy]/.test(next)) sound = 's';
        else if (letters === 'g' && /[eiéèêy]/.test(next)) sound = 'ʒ';
        else if (letters === 's' && vowel.test(word[i - 1] ?? '') && vowel.test(next)) sound = 'z';
        else if (letters === 'i' && vowel.test(next)) sound = 'j';
        else if (letters === 'u' && vowel.test(next)) sound = 'ɥ';
        else if (letters === 'e' && next && !vowel.test(next) && !vowel.test(rest[2] ?? '')) sound = 'ɛ';
        else if (next === letters && groups[letters + next]) letters += next;
        parts.push({ letters, sound });
        i += letters.length;
    }
    return parts;
}

// Within a hyphenated form, the usual isolated word can lose a
// schwa or gain a linking consonant. Preserve the letter that supplies it.
function compoundForm(word, before, after, base) {
    if (after && /^(?:il|ils|elle|elles|on|être)$/.test(after) && /(?:t|.d)$/.test(word)) {
        if (base && !base.endsWith('t')) return base + 't';
    }
    if (before === 'e' && /^mails?$/.test(word)) return 'mɛl';
    if (word === 'champs' && after === 'élysées') return 'ʃɑ̃z';
    if (word === 'saint' && after === 'émilion') return 'sɛ̃t';
    if (word === 'sous' && after === 'entendu') return 'suz';
    if (word === 'puis' && after === 'je') return 'pɥi';
    if (word === 'je' && ['puis','dois','vois'].includes(before)) return 'ʒ';
    if (word === 'ce' && ['est','fût'].includes(before)) return 's';
    if (word === 'chef' && after === 'd') return 'ʃɛ';
    if (word === 'vingt' && before !== 'quatre' && /^(?:et|deux|trois|quatre|cinq|six|sept|huit|neuf)$/.test(after)) return 'vɛ̃t';
    if (word === 'dix' && ['huit', 'neuf'].includes(after)) return 'diz';
    if (word === 'dix' && after === 'sept') return 'di';
}

const invalidVariants = new Set(['seine','euro','euros','texte','fera','ferai','feras','ferez','feront','enverra','enverrai','enverront','gourmet','marketing','rappellerai','marc','fassent','fassiez','fassions','souviennent','rejoignent','faisons','faisait','faisais','faisiez','faisions','faisaient','faisant']);

// In loanwords and initialisms a spelling may have a unique correspondence.
// Keep these localized to the word, without changing the general aligner.
const email = [['e','i'],['m','m'],['ai','ɛ'],['l','l']];
const match = [['m','m'],['a','a'],['tch','tʃ']];
const specialSpellings = {
    orsay: [['o','ɔ'],['r','ʁ'],['s','s'],['ay','ɛ']],
    match, matchs: [...match,['s','']],
    août: [['a',''],['oû','u'],['t','t']],
    aout: [['a',''],['ou','u'],['t','t']],
    sms: [['s','ɛs'],['m','ɛm'],['s','ɛs']],
    gps: [['g','ʒe'],['p','pe'],['s','ɛs']],
    hans: [['h',''],['a','a'],['n','n'],['s','s']],
    football: [['f','f'],['oo','u'],['t','t'],['b','b'],['a','o'],['ll','l']],
    hey: [['h',''],['ey','ɛ']],
    steward: [['s','s'],['t','t'],['e','i'],['w','w'],['a','a'],['r','ʁ'],['d','d']],
    bretzel: [['b','b'],['r','ʁ'],['e','ɛ'],['t','t'],['z','s'],['e','ɛ'],['l','l']],
    payez: [['p','p'],['a','e'],['y','j'],['ez','e']],
    ayons: [['a','ɛ'],['y','j'],['ons','ɔ̃']],
    ayez: [['a','ɛ'],['y','j'],['ez','e']],
    alcool: [['a','a'],['l','l'],['c','k'],['oo','ɔ'],['l','l']],
    moelle: [['m','m'],['oe','wa'],['ll','l'],['e','']],
    winstub: [['w','v'],['i','i'],['n','n'],['s','ʃ'],['t','t'],['u','u'],['b','b']],
    flammekueche: [['f','f'],['l','l'],['a','a'],['mm','m'],['e',''],['k','k'],['ue','œ'],['ch','ʃ'],['e','']],
    baeckeoffe: [['b','b'],['ae','ɛ'],['ck','k'],['e','ə'],['o','ɔ'],['ff','f'],['e','']],
    kougelhopf: [['k','k'],['ou','u'],['g','g'],['e','ə'],['l','l'],['h',''],['o','ɔ'],['p','p'],['f','f']],
    tgv: [['t','te'],['g','ʒe'],['v','ve']],
    vtt: [['v','ve'],['t','te'],['t','te']],
    lgv: [['l','ɛl'],['g','ʒe'],['v','ve']],
    svp: [['s','ɛs'],['v','ve'],['p','pe']],
    email, emails: [...email,['s','']],
    steak: [['s','s'],['t','t'],['ea','ɛ'],['k','k']],
    week: [['w','w'],['ee','i'],['k','k']],
    end: [['e','ɛ'],['n','n'],['d','d']]
};

export function french(word, before, after, extra) {
    // Standalone clothing sizes are the letter names. The same letters
    // before an apostrophe are consonants, as in l’ami, m’aide and s’il.
    if (!before && !after && /^[lms]$/.test(word)) {
        return {parts:[{letters:word,sound:'ɛ'+word}],source:'French word form'};
    }
    if (word === 'e' && /^mails?$/.test(after)) {
        return {parts:[{letters:'e',sound:'i'}],source:'French word form'};
    }
    if (Object.hasOwn(specialSpellings,word)) {
        return { parts:specialSpellings[word].map(([letters,sound])=>({letters,sound})), source:'French word form' };
    }
    const variants = Object.hasOwn(readings, word) ? readings[word].split('|').map(s => s.replaceAll('ʼ', '')) : [];
    const preferredForm = Object.hasOwn(preferred, word) ? preferred[word] : '';
    const compound = compoundForm(word, before, after, preferredForm || variants[0]);
    const override = compound || preferredForm;
    const ipa = (override || variants[0])?.replaceAll('ʼ', '');
    const parts = ipa && word.length <= 50 ? align(word, ipa) : null;
    // A learner can look up a word outside the course. Consult the
    // optional larger list only after overrides and core entries.
    if (!parts && extra && Object.hasOwn(extra,word) && typeof extra[word]==='string' && word.length<=32) {
        const extended=align(word,extra[word]);
        if (extended) return {parts:extended,source:'French dictionary'};
    }
    if (!parts) return { parts: estimate(word), source: 'Spelling estimate', approximate: true };
    return { parts, source: override ? 'French word form' : 'French dictionary', variants: compound || invalidVariants.has(word) ? [] : variants.filter(v => v !== ipa) };
}

// Keep nasal vowels intact and show the spelling that supplies the link.
export function liaison(word, next, parts) {
    const sound = liaisonSound(word, next);
    if (!sound) return;
    const last = parts.at(-1);
    if (sound === 'v' || /(?:^|[-‐‑])(?:six|dix)$/i.test(word)) {
        last.sound = sound;
        last.sounds = [sound];
        last.link = true;
    } else if (last.letters.toLowerCase() === 'es' && !last.sound) {
        last.letters = last.letters[0];
        parts.push({ letters:word.at(-1), sound, sounds:[sound], link:true });
    } else {
        last.sound += sound;
        last.sounds = [...last.sounds, sound];
        last.link = true;
    }
    return { sound, next };
}

// The inspector already shows the current reading and explains any link
// to the next word. Give a reason to try the other endings. In a compound
// these readings apply to the component, not the whole number.
function endingExamples(form) {
    if (form==='six' || form==='dix') {
        const stem=form==='six'?'si':'di';
        return [
            [stem+'s','When counting, say /'+stem+'s/.'],
            [stem+'z','Before a vowel sound, the x can link as /z/, giving /'+stem+'z/.'],
            [stem,'Before a consonant, the x can fall silent, giving /'+stem+'/.']
        ];
    }
    if (form==='neuf') return [
        ['nœf','When counting, say /nœf/ with a final f sound.'],
        ['nœv','When giving the hour or an age in years, the f can link as /v/, giving /nœv/.']
    ];
    if (form==='huit') return [
        ['ɥit','When counting, say /ɥit/ with a final t sound.'],
        ['ɥi','Before a consonant, the t can fall silent, giving /ɥi/.']
    ];
    if (form==='tout') return [
        ['tu','On its own, say /tu/ with a silent final t.'],
        ['tut','The final t can link to a following vowel sound, giving /tut/.']
    ];
    if (form==='plus') return [
        ['ply','In a negative expression meaning “no longer”, you often hear /ply/.'],
        ['plys','At the end of a request for more, you may hear /plys/.'],
        ['plyz','Before an adjective starting with a vowel sound, the s can link as /z/, giving /plyz/.']
    ];
}

export function alternativeReadings(form,base,variants,shown) {
    const examples=endingExamples(form);
    if (examples) return examples.filter(([ipa])=>ipa!==shown).map(([,tip])=>tip).join(' ');
    const other=new Set([base,...variants]);
    other.delete(shown);
    if (!other.size) return '';
    const list=Array.from(other,ipa=>'/'+ipa+'/').join(', ');
    return other.size===1?'Another reading in context is '+list+'.':'Other readings in context include '+list+'.';
}
