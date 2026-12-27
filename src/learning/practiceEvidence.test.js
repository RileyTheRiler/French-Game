import { expect, it } from 'vitest';
import { adapt, DAY, initialProfile, needsWork, record, skillEvidence } from './model';
import { laterReviews, responseFormat, timingOf } from './practiceEvidence';
import { validProfile } from './storage';
import { courses } from './course';

const start = 1_800_000_000_000;
const minute = 60000;
const right = { correct: true };
const missed = { correct: false };
const guided = { assisted: true, reason: 'hint', correct: true };
const check = { ...right, review: true };
const card = (id, kind = 'recall', level = 'A1') => ({
    id, kind, level, unit: 'u', skill: ['vocabulary', 'grammar', 'writing'][id % 3]
});
const first = card(0);

it('reserves the day-later label for a known full gap, even if the device clock moves', () => {
    expect(timingOf(null, start)).toBe('first');
    expect(timingOf({}, start)).toBe('repeat');
    expect(timingOf({last:start+1}, start)).toBe('repeat');
    expect(timingOf({last:start}, start + DAY - 1)).toBe('repeat');
    expect(timingOf({last:start}, start + DAY)).toBe('later');
});

it('keeps rapid corrections in practice without erasing a mistake, crowding out other cards or suggesting a harder level', () => {
    let p = initialProfile();
    for (let n=0; n<9; n++) p = record(p, card(n), n<5 ? missed : right, start);
    for (let n=0; n<120; n++) p = record(p, card(n%9), right, start+minute);
    expect(p.recent).toHaveLength(9);
    expect(skillEvidence(p).find(r=>r.skill==='vocabulary')).toMatchObject({attempts:3,correct:1});
    expect(adapt(p)).toEqual({ level:'A1', support:true });
    expect(needsWork(p,[first])).toEqual([first]);
    for (let n=0; n<5; n++) p = record(p, card(n), check, start+minute+DAY);
    expect(skillEvidence(p).find(r=>r.skill==='vocabulary')).toMatchObject({attempts:3,correct:3});
    expect(adapt(p)).toEqual({ level:'A2', stretch:true });
    expect(needsWork(p,[first])).toEqual([]);
});

it('counts fresh evidence for a card once per skill and respects both sample limits', () => {
    let p = initialProfile();
    for (let n=0; n<102; n++) p = record(p, card(3*n), right, start);
    for (let n=0; n<102; n++) p = record(p, card(3*n), check, start+DAY);
    expect(p.recent).toHaveLength(100);
    expect(p.reviewChecks).toHaveLength(100);
    expect(skillEvidence(p)[0].attempts).toBe(12);
    expect(laterReviews(p)[0].correct).toBe(100);
    expect(validProfile(p)).toBe(true);
});

it('moves help to a near reminder without penalising the ease factor or advancing the review step', () => {
    const p = record(initialProfile(), first, right, start);
    const helped = record(p, first, guided, start+minute);
    expect(helped.records[0].srs).toEqual({ ...p.records[0].srs, dueDate:start+31*minute });
    expect(helped.recent).toEqual(p.recent);
    const early = record(helped, first, right, start+2*minute);
    expect(early.records[0].srs).toEqual(helped.records[0].srs);
    const sameDay = record(early, first, check, start+31*minute);
    expect(sameDay.records[0].srs).toEqual({ ...p.records[0].srs, dueDate:start+31*minute+DAY });
    expect(laterReviews(sameDay)).toEqual([]);
    const later = record(sameDay, first, check, start+31*minute+DAY);
    expect(later.records[0].srs.repetition).toBe(2);
    const error = record(later, first, missed, start+32*minute+DAY);
    expect(error.records[0].srs.repetition).toBe(0);
    expect(error.records[0].srs.ef).toBeLessThan(p.records[0].srs.ef);
    const hint = record(error, first, guided, start+33*minute+DAY);
    expect(hint.records[0].srs.dueDate).toBe(error.records[0].srs.dueDate);
});

it('excludes early, unscheduled and recently prompted attempts from the day-later report', () => {
    let p = record(initialProfile(), first, right, start);
    p = record(p, first, right, start+DAY);
    expect(laterReviews(p)).toEqual([]);
    p = record(p, first, check, start+2*DAY);
    expect(laterReviews(p)).toEqual([]);
    p = record(p, first, guided, start+7*DAY-minute);
    p = record(p, first, check, start+7*DAY);
    expect(laterReviews(p)).toEqual([]);
    p = record(p, first, check, start+8*DAY);
    expect(laterReviews(p)[0].correct).toBe(1);
});

it('reports format and help separately by level with no text or audio retained', () => {
    let p = initialProfile();
    const rows = [
        ['read',right], ['talk',missed], ['listen',guided], ['build',missed],
        ['recall',right], ['everyday',{ assisted:true,reason:'compare',input:'private draft' }],
        ['speak',guided], ['grammar',right,'B1']
    ];
    rows.forEach(([kind, result, level],id)=>{
        const example = card(id,kind,level);
        p = record(p,example,right,start);
        p = record(p,example,{ ...result,review:true },start+DAY);
    });
    expect(laterReviews(p)).toEqual([
        {format:'choice',correct:1,missed:1,guided:1,compare:0},
        {format:'tiles',correct:0,missed:1,guided:0,compare:0},
        {format:'written',correct:1,missed:0,guided:0,compare:1}
    ]);
    expect(laterReviews(p,'B1')).toEqual([{format:'choice',correct:1,missed:0,guided:0,compare:0}]);
    expect(laterReviews(p,'A2')).toEqual([]);
    expect(JSON.stringify(p)).not.toContain('private draft');
    expect(validProfile(p)).toBe(true);
    expect(validProfile({...p,reviewChecks:[{level:'A1',format:'written',outcome:'other'}]})).toBe(false);
    expect(validProfile({...p,reviewChecks:'invalid'})).toBe(false);
});

it('keeps a legacy save usable without manufacturing delayed reviews', () => {
    const p = record(initialProfile(), first, missed, start);
    delete p.records[0].revisit;
    delete p.recent[0].timing;
    p.recent.push({...p.recent[0]});
    expect(validProfile(p)).toBe(true);
    expect(skillEvidence(p)[0].attempts).toBe(1);
    expect(laterReviews(p)).toEqual([]);
    expect(needsWork(p,[first])).toEqual([first]);
    p.records[0].streak = 2;
    expect(needsWork(p,[first])).toEqual([]);
});

it('has a response format for every scored card in both courses', () => {
    for (const { reviewBank } of Object.values(courses)) {
        for (const { kind } of reviewBank) {
            if (kind==='speak') expect(responseFormat(kind)).toBeNull();
            else expect(responseFormat(kind),kind).toBeTruthy();
        }
    }
});
