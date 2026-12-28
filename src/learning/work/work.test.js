import { expect, it } from 'vitest';
import { courses } from '../course';
import { normalize } from '../model';
import { cases, workplaceLines } from './content';
import { phraseTokens, soundedPlus } from '../../pronunciation/tokenize';
import { analyzeWord } from '../../pronunciation/analyze';
import fr from '../data/fr-speech.json';
import es from '../data/es-speech.json';

for (const [lang,jobs] of Object.entries(cases)) {
    const { clips } = lang==='fr' ? fr : es;
    it(lang+' has a distinct meeting and email for every workplace, with a related situation',()=>{
        expect(jobs.map(job=>job.id)).toEqual(['business','tech','medical','legal']);
        expect(new Set(jobs.map(job=>job.subject)).size).toBe(4);
        expect(new Set(jobs.map(job=>job.meeting[0].line)).size).toBe(4);
        for (const job of jobs) {
            expect(job.speaker.name).toBeTruthy();
            expect(courses[lang].units.some(unit=>unit.id===job.mission)).toBe(true);
            expect(job.words).toHaveLength(5);
            expect(job.words.every(word=>word.term && word.example && word.meaning)).toBe(true);
            expect(job.email).toHaveLength(4);
            expect(job.meeting).toHaveLength(2);
            for (const turn of [...job.email,...job.meeting]) {
                expect(turn.purpose.length).toBeGreaterThan(10);
                expect(turn.choices).toHaveLength(turn.line ? 3 : 2);
                expect(turn.choices.every(option=>option.feedback.length>=10)).toBe(true);
                expect(new Set(turn.choices.map(option=>normalize(option.text))).size).toBe(turn.choices.length);
                expect(turn.choices.filter(option=>option.fits)).toHaveLength(1);
            }
        }
    });
    it(lang+' records every model, alternative and linked form in all workplace cases',()=>{
        for (const line of [...workplaceLines(lang),...jobs.map(job=>job.speaker.name)]) {
            expect(clips[line.toLowerCase()],line).toBeDefined();
            for(const {word,next,phrase} of phraseTokens(line)) {
                const reading=analyzeWord(word,lang,next,phrase);
                expect(reading.approximate,word).toBe(false);
                expect(clips[word.toLowerCase()],word).toBeDefined();
                if (phrase) expect(clips[phrase.toLowerCase()]).toBeDefined();
                if (reading.link || reading.muted) {
                    const pair=(word+' '+next).toLowerCase();
                    expect(clips[pair],pair).toBeDefined();
                }
            }
        }
    });
}

it('keeps the dates, percentages and conditions in the accepted workplace responses',()=>{
    for (const [lang,jobs] of Object.entries(cases)) {
        const [business,tech,medical,legal] = jobs;
        const chosen = turn=>turn.choices.find(option=>option.fits).text;
        const phrases = job=>job.email.map(chosen).join(' ');
        const french = lang === 'fr';
        expect(chosen(business.meeting[0])).toContain(french?'quinze':'quince');
        expect(chosen(business.meeting[1])).toContain(french?'vingt':'veinte');
        expect(chosen(business.meeting[1])).toContain(french?'ne pouvons pas':'no podemos');
        expect(phrases(tech)).toMatch(french?/lundi.*Si .*mardi/:/lunes.*Si .*martes/);
        expect(phrases(medical)).toContain(french?'vendredi matin':'viernes por la mañana');
        expect(chosen(medical.meeting[1])).toContain(french?'vendredi à neuf heures':'viernes a las nueve');
        expect(phrases(legal)).toContain(french?'mercredi':'miércoles');
    }
});

it.each([
    ['À plus !','plys'],["Ah oui ? Dites-m'en plus !",'plys'],['C’est un peu plus.','plys'],
    ['Dix euros en plus.','plys'],['Puisqu’elle éclaire plus, achetons-la.','plys'],
    ['Je ne sais plus.','ply'],['Plus tôt.','ply'],['La plus petite','ply'],
    ['plus utile','plyz'],['plus en détail','plyz']
])('locates the sound of the final s in %s',(text,ipa)=>{
    const {word,next,phrase}=phraseTokens(text).find(token=>token.word.toLowerCase()==='plus');
    const reading=analyzeWord(word,'fr',next,phrase);
    expect(reading.ipa).toBe(ipa);
    expect(reading.parts.at(-1).letters).toBe('s');
    if(ipa==='plys') {
        expect(soundedPlus).toContain(phrase);
        expect(fr.clips[phrase.toLowerCase()]).toBeDefined();
    }
});
