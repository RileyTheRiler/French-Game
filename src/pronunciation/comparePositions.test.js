// @vitest-environment node
import { expect,it } from 'vitest';
import { comparePositions,reviewPositions } from '../../scripts/check-spanish-positions.mjs';

it.each([
    ['pingüino','/piŋgwino/',2,'ŋ','match'],
    ['enviar','/embjaɾ/',1,'m','match'],
    ['agua','/aɣwa/',1,'ɣ','match'],
    ['dado','/daðo/',2,'ð','match'],
    ['confirmar','/komfiɾmaɾ/',2,'ɱ','different'],
    ['conclusión','/konkluˈsjon/',2,'ŋ','different'],
    ['algo','/algo/',2,'ɣ','different'],
    ['antes','/antes/',1,'n̪','unmarked dental'],
    ['charlando','/tʃaɾlando/',5,'n̪','unmarked dental']
])('%s · compares a particular position, counting the affricate as one', (word,reading,index,variant,finding)=>{
    expect(comparePositions(word,[reading])).toEqual([expect.objectContaining({word,index,variant,finding})]);
});

it('requires a match at the second b and a comparable reading of the entire word',()=>{
    const withFirst='/βebeɾ/';
    const withSecond='/beˈβeɾ/';
    expect(comparePositions('beber',[withFirst])[0]).toMatchObject({index:2,phones:['b'],finding:'different'});
    expect(comparePositions('beber',[withFirst,withSecond,withSecond])[0]).toMatchObject({phones:['b','β'],finding:'match'});
    for(const other of ['/peβeɾ/','/beβe/','/beβeɾe/']){
        expect(comparePositions('beber',[other])[0]).toMatchObject({phones:[],finding:'unaligned'});
    }
    expect(comparePositions('beber')[0]).toMatchObject({phones:[],finding:'no entry'});
});

it('distinguishes words, phrases and positions and keeps missing data separate',()=>{
    const report=reviewPositions({'la bebida':1,bebida:1,sol:1,dado:1,beber:1},{bebida:['/beβiða/'],dado:['/dəðo/']});
    expect(report.words).toBe(4);
    expect(report.withVariants).toBe(3);
    expect(report.list.map(row=>row.finding)).toEqual(['match','match','unaligned','no entry']);
    expect(report.counts.β).toMatchObject({total:2,match:1,'no entry':1});
    expect(report.counts.ð).toMatchObject({total:2,match:1,unaligned:1});
});
