import {expect, it, vi} from 'vitest';
import {categoryClips} from './downloadManager';
import {slicePath} from '../learning/speechPacks';
import index from '../learning/data/fr-speech.json';

vi.mock('../data/vocabulary',()=>({
    getVocabularyByCategory:()=>[
        {french:'sans',example:{french:'Sans alcool'}},
        {french:'sans',example:{french:'Sans sucre'}},
        {french:'heures',example:{french:'Trois heures et demie.'}}
    ]
}));

it('includes both words, the complete line and every clip offered in the sound panel',async()=>{
    const names=['Sans alcool','Sans sucre','Trois heures et demie.','trois heures','heures et',
        'sans','alcool','sucre','trois','heures','et','demie'];
    const expected=names.map(name=>{
        const [pack,from,size]=index.clips[name.toLowerCase()];
        return slicePath(index.files[pack],from,size);
    });
    const clips=await categoryClips('time-and-drinks');
    expect(clips.map(clip=>clip.path).sort()).toEqual(expected.sort());
});
