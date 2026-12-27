import { it, expect } from 'vitest';
import { computeSkillProfile, generateInsights, getPersonalizedQueue } from './AdaptiveLearningEngine';

const now = 300000000;
const categoryStats = {
    food: { attempts:8, correct:4 },
    animals: { attempts:1, correct:1 },
    basics: { attempts:10, correct:9 },
    colors: { attempts:5, correct:0 },
    unknown: { attempts:0, correct:0 }
};

it('only suggests topics with enough recorded attempts, including real zeroes',()=>{
    const profile = computeSkillProfile({categoryStats},[],now);
    expect(profile.weakAreas).toEqual(['colors','food']);
    expect(profile.strongAreas).toEqual(['basics']);
    expect(profile.correct).toBe(14);
    expect(profile.attempts).toBe(24);
    expect(profile.topics.map(row=>row.category)).not.toContain('unknown');
    expect(profile.topics.find(row=>row.category==='food').rate).toEqual(0.5);
    expect(computeSkillProfile({categoryStats:{food:{attempts:1,correct:2}}},[],now).topics).toEqual([]);
});

it('does not convert speed, XP, streaks or empty histories to levels',()=>{
    const start = computeSkillProfile({},[],now);
    expect(start.topics).toEqual([]);
    expect(start).not.toHaveProperty('preferredDifficulty');
    expect(generateInsights(start)[0].title).toBe('Try a word');
    const boosted = {
        dailyStats:{x:{xp:500},y:{xp:500},z:{xp:800}},
        streak:400, xp:40000, categoryStats:{...categoryStats,food:{...categoryStats.food,totalResponseTime:2}}
    };
    expect(computeSkillProfile(boosted,[],now)).toEqual(computeSkillProfile({categoryStats},[],now));
});

it('lists due, new and future words once, prioritising recorded misses in focus topics and respecting snoozes',()=>{
    const words = [
        {id:1,category:'colors',lastPracticed:now-5,nextReview:now+5},
        {id:2,category:'food',lastPracticed:now-1,nextReview:now},
        {id:3,category:'animals'},
        {id:4,category:'basics',lastPracticed:now-100,nextReview:now-1},
        {id:5,category:'colors',snoozeUntil:now+5},
        {id:6,category:'food',lastPracticed:now-10,nextReview:now,lapses:1}
    ];
    const profile = computeSkillProfile({categoryStats},words,now);
    expect(profile.totalWordsStudied).toBe(4);
    expect(getPersonalizedQueue(profile,words,6,now).map(w=>w.id)).toEqual([6,2,4,3,1]);
    expect(getPersonalizedQueue(profile,words,1,now)).toEqual([words.at(-1)]);
    expect(words[0].id).toBe(1);
});
