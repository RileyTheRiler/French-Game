import { Book, BookOpen, Briefcase, Globe, Layers, Map, MessageCircle, Mic, PenTool, Phone, Play, Sparkles, Star, Table, Target, Wand2, Zap } from 'lucide-react';

// Keep the route and icon together. Titles and descriptions live in both menu dictionaries.
export const activities = [
    { id: 'quartier', path: '/neighborhood', Icon: Map, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'falling_words', path: '/game/falling-words', Icon: Star, color: 'text-violet-400', stripe: 'border-l-violet-500' },
    { id: 'study_session', path: '/study-session', Icon: Book, color: 'text-pink-400', stripe: 'border-l-pink-500' },
    { id: 'daily_mix', path: '/game/daily-mix', Icon: Play, color: 'text-amber-400', stripe: 'border-l-amber-500' },
    { id: 'focus_training', path: '/focus', Icon: Target, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'custom_decks', path: '/decks', Icon: Layers, color: 'text-emerald-400', stripe: 'border-l-emerald-500' },
    { id: 'roleplay', path: '/game/conversation', Icon: MessageCircle, color: 'text-purple-400', stripe: 'border-l-purple-500' },
    { id: 'free_chat', path: '/game/free-chat', Icon: MessageCircle, color: 'text-fuchsia-400', stripe: 'border-l-fuchsia-500' },
    { id: 'story_mode', path: '/game/story', Icon: Book, color: 'text-emerald-400', stripe: 'border-l-emerald-500' },
    { id: 'branching_story_mode', path: '/game/branching-story', Icon: Map, color: 'text-orange-400', stripe: 'border-l-orange-500' },
    { id: 'reading_room', path: '/reading-room', Icon: BookOpen, color: 'text-blue-400', stripe: 'border-l-blue-500' },
    { id: 'listen_repeat_lab', path: '/listen-repeat-lab', Icon: Mic, color: 'text-rose-400', stripe: 'border-l-rose-500' },
    { id: 'cultural_deep_dive', path: '/cultural-deep-dive', Icon: Globe, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'lesson_creator', path: '/lesson-creator', Icon: Sparkles, color: 'text-amber-400', stripe: 'border-l-amber-500' },
    { id: 'sentence_builder', path: '/game/sentence-builder', Icon: PenTool, color: 'text-blue-400', stripe: 'border-l-blue-500' },
    { id: 'pronunciation', path: '/pronunciation', Icon: Mic, color: 'text-rose-400', stripe: 'border-l-rose-500' },
    { id: 'grammar', path: '/learn/grammar', Icon: BookOpen, color: 'text-cyan-400', stripe: 'border-l-cyan-500' },
    { id: 'grammar_deep_dive', path: '/grammar-deep-dive', Icon: Book, color: 'text-teal-400', stripe: 'border-l-teal-500' },
    { id: 'cloze', path: '/game/cloze', Icon: PenTool, color: 'text-teal-400', stripe: 'border-l-teal-500' },
    { id: 'error_spotting', path: '/game/error-spotting', Icon: Target, color: 'text-red-400', stripe: 'border-l-red-500' },
    { id: 'video_immersion', path: '/video-immersion', Icon: Play, color: 'text-rose-400', stripe: 'border-l-rose-500' },
    { id: 'dictation', path: '/game/dictation', Icon: PenTool, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'conjugation_blitz', path: '/game/conjugation-blitz', Icon: Zap, color: 'text-amber-400', stripe: 'border-l-amber-500' },
    { id: 'memory_match', path: '/game/memory-match', Icon: Sparkles, color: 'text-cyan-400', stripe: 'border-l-cyan-500' },
    { id: 'culture_quest', path: '/game/culture-quest', Icon: Globe, color: 'text-emerald-400', stripe: 'border-l-emerald-500' },
    { id: 'smart_import', path: '/smart-import', Icon: Wand2, color: 'text-fuchsia-400', stripe: 'border-l-fuchsia-500' },
    { id: 'voice_call', path: '/game/voice-call', Icon: Phone, color: 'text-green-400', stripe: 'border-l-green-500' },
    { id: 'culture_map', path: '/culture-map', Icon: Globe, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'survival_challenge', path: '/survival-challenge', Icon: Zap, color: 'text-red-400', stripe: 'border-l-red-500' },
    { id: 'media_center', path: '/media-center', Icon: Play, color: 'text-amber-400', stripe: 'border-l-amber-500' },
    { id: 'slang_explorer', path: '/real-world/slang', Icon: MessageCircle, color: 'text-fuchsia-400', stripe: 'border-l-fuchsia-500' },
    { id: 'professional_suite', path: '/real-world/professional', Icon: Briefcase, color: 'text-blue-400', stripe: 'border-l-blue-500' },
    { id: 'dialect_tours', path: '/real-world/dialects', Icon: Globe, color: 'text-amber-400', stripe: 'border-l-amber-500' },
    { id: 'podcast_mode', path: '/learn/podcast', Icon: Mic, color: 'text-indigo-400', stripe: 'border-l-indigo-500' },
    { id: 'visual_story_cards', path: '/learn/story-cards', Icon: Sparkles, color: 'text-pink-400', stripe: 'border-l-pink-500' },
    { id: 'writing_pad', path: '/learn/writing-pad', Icon: PenTool, color: 'text-emerald-400', stripe: 'border-l-emerald-500' },
    { id: 'pattern_drills', path: '/learn/pattern-drills', Icon: Table, color: 'text-blue-400', stripe: 'border-l-blue-500' },
    { id: 'prosody_lab', path: '/lab/prosody', Icon: Mic, color: 'text-rose-400', stripe: 'border-l-rose-500' },
    { id: 'sentence_blueprint', path: '/lab/sentence-blueprint', Icon: Layers, color: 'text-cyan-400', stripe: 'border-l-cyan-500' },
];

// Also recognise the skill or situation when the card has a story title.
const topics = {
    quartier: 'conversation town ville',
    falling_words: 'vocabulary vocabulaire spelling orthographe',
    study_session: 'review flash cards rappel révision spaced repetition répétition espacée',
    daily_mix: 'mixed practice révision variée',
    roleplay: 'conversation dialogue speaking parler',
    free_chat: 'writing écriture dialogue',
    story_mode: 'reading listening lecture écoute bibliothèque library',
    branching_story_mode: 'stories reading histoire lecture',
    reading_room: 'stories histoires lecture',
    listen_repeat_lab: 'listening speaking écouter prononcer prononciation',
    sentence_builder: 'phrases Pierre syntax syntaxe',
    pronunciation: 'speaking phonetics phonétique sons rhythm rythme shadowing',
    cloze: 'word gap texte lacunaire',
    error_spotting: 'correction grammar grammaire',
    video_immersion: 'listening écoute dialogues',
    dictation: 'spelling listening writing orthographe écoute écriture',
    conjugation_blitz: 'grammar grammaire verbes',
    memory_match: 'vocabulary vocabulaire',
    culture_quest: 'photos listening écoute',
    voice_call: 'listening conversation oral téléphone',
    survival_challenge: 'situations travel voyage',
    media_center: 'listening écoute',
    slang_explorer: 'sms argot',
    professional_suite: 'work travail',
    dialect_tours: 'regions régions accents',
    podcast_mode: 'listening écoute podcast',
    visual_story_cards: 'vocabulaire flashcards',
    pattern_drills: 'verbs verbes',
    prosody_lab: 'listening speaking prononciation prosodie',
    sentence_blueprint: 'phrases syntax syntaxe grammaire'
};

function fold(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
        .replaceAll('œ', 'oe').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function buildActivityIndex(english, french) {
    return activities.map(activity => {
        const { id } = activity;
        const titles = [english[id].title, french[id].title].map(fold);
        const text = fold([id, ...titles, english[id].desc, french[id].desc, topics[id]].join(' '));
        return { activity, titles, text };
    });
}

export function findActivities(index, query) {
    const search = fold(query);
    if (!search) return query.trim() ? [] : activities;
    const terms = search.split(' ');
    const rank = ({ titles }) => {
        if (titles.includes(search)) return 0;
        if (titles.some(title => title.startsWith(search))) return 1;
        if (titles.some(title => terms.every(term => title.includes(term)))) return 2;
        return 3;
    };
    return index.filter(row => terms.every(term => row.text.includes(term)))
        .sort((a, b) => rank(a) - rank(b)).map(row => row.activity);
}
