import { expect, it } from 'vitest';
import { predictionWords } from '../learning/data/trySounds';
import { comparisons } from './comparisons';
import { markedReading, patternSets, spellingPattern } from './spellingPatterns';
import { predictionItems } from './predictions';

// The spellings here refer to the highlighted letter(s) in a word alone.
// They do not predict the final sound of six in front of a noun.
const matches={
    fr:{
        c:{café:['cour','sac'],merci:['ici','cinq']},
        e:{petit:['devant','demain','dehors'],merci:['soleil','sel','sept'],classe:['table','une']},
        g:{gare:['garçon','regarde','magasin'],genou:['manger','voyagera','allergie']},
        ll:{ville:['ballon','elle','quelle'],fille:['famille','billet','vanille']},
        ou:{rouge:['tout','pour'],oui:['jouer','louer','souhaitez']},
        s:{salut:['soir','sur'],maison:['oiseau','réserve','livraison'],vous:['dans','mais']},
        t:{tapis:['bateau','tram','toi'],lait:['chat','voit','peut']},
        x:{taxi:['explorer','texte'],exemple:['exactement','exemplaire'],dix:['six','soixante'],deux:['prix','veux','peux']}
    },
    es:{
        c:{casa:['calle','mercado'],cine:['gracias','centro']},
        g:{gato:['grande','guardé'],gente:['giro','recoger','elegir']},
        r:{rosa:['río','roja','razón'],pero:['hora','para','abre']},
        x:{México:['Oaxaca','mexicana'],conexión:['próximo','explorar','exactamente']},
        y:{yo:['ayuda','ya'],hoy:['hay','voy','soy']}
    }
};

for(const [lang,keys] of Object.entries(matches)){
    it(lang+' · covers each recording and matches each group to a single example',()=>{
        const all=[];
        expect(Object.keys(keys).sort()).toEqual(Object.keys(patternSets[lang]).sort());
        for(const [letters,expected] of Object.entries(keys)){
            const model=markedReading(Object.keys(expected)[0],lang,letters);
            const pattern=spellingPattern(lang,model);
            const items=predictionItems(lang,'',[],pattern);
            expect(items).toHaveLength(Object.values(expected).flat().length);
            for(const {target,meaning,match} of items){
                const {word,before,after}=target;
                expect(meaning.trim()).not.toBe('');
                expect(expected[match.word],word).toContain(word);
                expect(pattern.models.filter(m=>m.sound===target.sound)).toEqual([match]);
                expect(before+target.letters+after,word).toBe(word);
                expect(word.toLowerCase().split(letters),word).toHaveLength(2);
                expect(target.letters.toLowerCase()).toBe(letters);
                all.push(word);
            }
        }
        expect(all.sort()).toEqual(predictionWords(lang).map(e=>e.word).sort());
        expect(new Set(all).size).toBe(lang==='fr'?51:25);
    });
    it(lang+' · neither the source nor a visible same-sound example can give away a target',()=>{
        for(const [letters,answers] of Object.entries(keys)){
            for(const word of [...Object.keys(answers),...Object.values(answers).flat()]){
                const part=markedReading(word,lang,letters);
                const shown=comparisons(part,word,lang);
                const visible=[...shown.map(o=>o.word),word,...Object.keys(answers)].map(s=>s.toLowerCase());
                const items=predictionItems(lang,word.toUpperCase().normalize('NFD'),shown,spellingPattern(lang,part));
                for(const {target} of items) expect(visible,word).not.toContain(target.word.toLowerCase());
                expect(new Set(items.map(i=>i.target.sound)).size,word).toBeGreaterThanOrEqual(2);
                expect(items.some(i=>i.target.sound===part.sound),word).toBe(true);
            }
        }
    });
}
