import { expect, it } from 'vitest';
import { collectionActivity, localDateKey, practiceCalendar } from './analytics';

const day = 86400000;
const today = new Date(2026, 11, 27, 21, 30).getTime();
const categories = { food:{name:'Food'} };

it('shows zero practice on a new or imported deck, regardless of word level or addition date',()=>{
    const result = collectionActivity([{addedAt:today,category:'food',level:5},{level:1}],categories,today);
    expect(result).toMatchObject({total:2,attempts:0,touched:0,returned:0,formats:{}});
    expect(result.dates.size).toBe(0);
    expect(result.topics).toEqual([
        {subject:'Food',total:1,tried:0,percentage:0},
        {subject:'Imported',total:1,tried:0,percentage:0}
    ]);
});

it('counts actual practice days and gaps from dated attempts without assuming correctness or format',()=>{
    const older = {timestamp:today-day};
    const recent = {timestamp:today,format:'self',correct:false};
    const invalid = [null, {timestamp:'unknown'}, {}, {timestamp:today+1}, {timestamp:-1}];
    const words = [
        {category:'food',reviewHistory:[recent,older,...invalid]},
        {category:'food',lastPracticed:today-100,reviewHistory:[]},
        {reviewHistory:[recent,older,{timestamp:today-day/2,format:'choice'}]}
    ];
    const result = collectionActivity(words,categories,today);
    expect(result).toMatchObject({total:3,attempts:5,touched:3,returned:1,formats:{other:2,self:2,choice:1}});
    expect(result.dates.get('2026-12-27')).toBe(3);
    expect(result.topics[0]).toMatchObject({total:2,tried:2,percentage:100});
    expect(words[0].reviewHistory[0]).toEqual(recent);
});

it('always ends the calendar on the local date including Sundays and leap days',()=>{
    for (const date of [new Date(2024,1,29,0,1),new Date(today),new Date(2025,0,1,23,59)]) {
        const key = localDateKey(date);
        const grid = practiceCalendar(new Map([[key,7]]),date.getTime());
        expect(grid).toHaveLength(52);
        expect(grid.at(-1)).toHaveLength(date.getDay()+1);
        expect(grid.at(-1).at(-1)).toEqual({date:key,count:7,intensity:2});
        expect(new Set(grid.flat().map(cell=>cell.date)).size).toBe(grid.flat().length);
    }
});
