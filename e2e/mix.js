import { courses } from '../src/learning/course';
import { initialProfile, record } from '../src/learning/model';

export function mixProfile(lang, now) {
    let p={...initialProfile(), level:'B1', keepLevel:true, highest:3, position:3};
    const items=kind=>courses[lang].bank.filter(c=>c.level==='B1' && c.kind===kind);
    for(const c of items('listen'))p=record(p,c,{correct:true},now);
    for(const [i,c] of items('fix').slice(0,3).entries())p=record(p,c,{correct:i===1},now);
    return p;
}

export async function seedMix(page,lang='fr',overrides={}){
    const profile={...mixProfile(lang,Date.now()),...overrides};
    await page.addInitScript(({lang,profile})=>{
        const key='lingolift.v1.'+lang;
        if(localStorage.getItem(key))return;
        localStorage.setItem(key,JSON.stringify(profile));
        localStorage.setItem('lingolift.language',lang);
    },{lang,profile});
    return profile;
}
