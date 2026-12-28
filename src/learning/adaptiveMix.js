import { distinctEvidence, responseFormat, unresolved } from './practiceEvidence.js';

// Two activities can share a skill but ask for very different responses.
// Recover the activity from the actual card, including in older saves.
function activityRows(profile, bank) {
    const index = new Map(bank.map(card => [card.id, card]));
    const rows = new Map();
    for (const { id, correct } of distinctEvidence(profile, profile.level)) {
        const card = index.get(id);
        if (!card || card.level !== profile.level || !responseFormat(card.kind) || typeof correct !== 'boolean') continue;
        if (!rows.has(card.kind)) rows.set(card.kind, { kind:card.kind, units:new Set(), attempts:0, correct:0 });
        const row = rows.get(card.kind);
        if (row.attempts >= 12) continue;
        row.attempts++;
        row.correct += Number(correct);
        if (card.unit) row.units.add(card.unit);
    }
    return [...rows.values()].map(({units, ...row})=>({
        ...row, units:units.size, accuracy:row.correct/row.attempts
    }));
}

export function chooseActivities(profile, bank, levels, broad) {
    const rows = activityRows(profile, bank);
    const at = levels.indexOf(profile.level);
    const easier = levels[at-1], harder = levels[at+1];
    const available = (kind, level) => level && bank.some(c=>!c.episode && c.level===level && c.kind===kind);
    const focus = rows.filter(row=>row.attempts>=2 && row.accuracy<0.7 && available(row.kind,profile.level))
        .sort((a,b)=>a.accuracy-b.accuracy || b.attempts-a.attempts);
    // The thresholds ration a few optional practice slots. They do not place
    // the learner. A broad trend can only add one more qualifying activity.
    const support = focus.filter(r=>r.attempts>=3 && r.accuracy<0.5 && available(r.kind,easier))
        .slice(0,broad.support?2:1).map(row=>({...row, reason:'support', level:easier}));
    // A missed harder card already has a review. Resolve it before adding
    // another stretch of this kind. Help alone never counts as a miss.
    const pending = new Set(bank.filter(i=>i.level===harder && unresolved(profile.records[i.id])).map(i=>i.kind));
    const stretch = rows.filter(r=>r.attempts>=4 && r.units>=2 && r.accuracy>=0.85 &&
        !pending.has(r.kind) && available(r.kind,harder))
        .sort((a,b)=>b.accuracy-a.accuracy || b.attempts-a.attempts)
        .slice(0,broad.stretch?2:1).map(row=>({...row, reason:'stretch', level:harder}));
    return { base:profile.level, focus:focus[0], changes:[...support,...stretch] };
}

// Building and translating the same sentence would give away the second
// answer. Avoid those pairs when filling the round. Due cards have priority.
function promptKey(item) {
    return ['build','everyday'].includes(item.kind) ? 'line:'+item.answer : item.id;
}

export function planCards(profile, shuffled, overview, due, missed, fixed) {
    const { base, focus, changes } = overview;
    const included = item => !fixed || item.level===base;
    const steps = [];
    const seen = new Set(), prompts = new Set(), skills = new Set(), units = new Set();
    function take(item, reason, sample) {
        if (!item || seen.has(item.id) || steps.length>=8) return;
        steps.push({item,reason,sample});
        seen.add(item.id);
        prompts.add(promptKey(item));
        skills.add(item.skill);
        units.add(item.unit);
    }

    // Shuffle first to break ties. Reuse the least recently practised card
    // when a whole activity has been tried at the proposed band.
    const last = item => profile.records[item.id]?.last ?? -1;
    const pool = shuffled.filter(i=>!i.episode && i.kind!=='speak').sort((a,b)=>last(a)-last(b));
    const selected = pool.filter(i=>i.level===base);
    const ready = due.filter(included).slice(0,3);
    const adjustments = fixed ? [] : changes;
    if (ready.length) take(ready[0],'due');
    for (const sample of adjustments) {
        const options = pool.filter(i=>i.kind===sample.kind && i.level===sample.level);
        // If all four listening cards are due at the neighbour band, the
        // first scheduled one can already fulfil this part of the plan.
        if (steps.some(s=>options.includes(s.item))) continue;
        take(options.find(i=>!prompts.has(promptKey(i))) ?? options[0],sample.reason,sample);
    }
    for (const item of ready.slice(1)) take(item,'due');
    // Leave at least two spaces at the chosen level, even with a large
    // backlog of reviews and an adjustment in each direction.
    const retries = missed.filter(i=>included(i)&&!seen.has(i.id));
    for (const item of retries.slice(0,Math.min(2,6-steps.length))) take(item,'retry');

    if (focus && !adjustments.some(a=>a.kind===focus.kind) && !steps.some(s=>s.item.kind===focus.kind)) {
        const card = selected.find(i=>i.kind===focus.kind && !prompts.has(promptKey(i)));
        take(card,'focus',focus);
    }
    const fresh = selected.filter(i=>!profile.records[i.id]);
    const fill = (items, fits) => {
        for (const item of items) {
            if (steps.length===8) break;
            if (fits(item)) take(item,profile.records[item.id]?'return':'new');
        }
    };
    const distinct = i=>!prompts.has(promptKey(i));
    const differentSkill = i=>distinct(i)&&!skills.has(i.skill);
    // Prefer a variety of tasks and situations, without counting each
    // exposure to a familiar sentence as a new use of the language.
    fill(fresh, i=>differentSkill(i)&&!units.has(i.unit));
    fill(fresh, differentSkill);
    fill(selected, differentSkill);
    fill(fresh, distinct);
    fill(selected, distinct);
    fill(selected, ()=>true);
    return { base, fixed, steps };
}
