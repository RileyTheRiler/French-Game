import { describe, it, expect } from 'vitest';
import { analyzeConversation, examples, phraseAdvice, topicCues } from './ConversationAnalyzer';
import { CONVERSATION_PROMPTS } from '../data/conversationPrompts';
import { freeChatLines, responseTemplates } from '../data/conversationReplies';
import { npcSystem } from '../systems/NPCSystem';

const play = (prompt,text,earlier=[])=>npcSystem.interactFreeForm(prompt.npcId,text,{
    prompt, turnCount:earlier.length, previousMessages:earlier.map(t=>({isUser:true,text:t}))
});
const byId = id=>CONVERSATION_PROMPTS.find(p=>p.id===id);

describe('Practising written French',()=>{
    for (const prompt of CONVERSATION_PROMPTS) {
        it('responds to suggested topics in '+prompt.title,async()=>{
            const replies=[];
            const inventory = new Set(freeChatLines());
            for(const topic of prompt.expectedTopics) {
                const phrase = examples[topic];
                expect(topicCues(phrase,prompt.expectedTopics),topic).toContain(topic);
                expect(phraseAdvice(phrase,prompt)).toEqual([]);
                const response = await play(prompt,phrase);
                expect(response.text).not.toBe(responseTemplates[prompt.id].default);
                expect(inventory.has(response.text),response.text).toBe(true);
                expect(response.topicsCovered).toContain(topic);
                expect(response.endConversation).toBe(topic==='farewell');
                replies.push({text:phrase,isUser:true});
            }
            const analysis = analyzeConversation(replies,prompt);
            expect(analysis.earnedXP).toBe(prompt.xpReward);
            expect(analysis.missing).toEqual([]);
            expect(analysis.tips).toEqual([]);
        });
    }

    it('responds to a polite order on the first turn and only signs off on farewell',async()=>{
        const cafe=byId('cafe_order');
        expect((await play(cafe,'Je voudrais un café, merci.')).text).toContain('Autre chose');
        expect((await play(cafe,'Combien coûte le café ?')).text).toContain('euros');
        expect((await play(cafe,'Je peux payer par carte ?')).text).toContain('carte');
        expect((await play(cafe,'Merci !')).endConversation).toBe(false);
        expect((await play(cafe,'Au revoir !')).endConversation).toBe(true);
        expect((await play(cafe,'Encore un café.',Array(9).fill('Un thé'))).endConversation).toBe(true);
    });

    it('asks only for missing reservation details and leaves no answers from a prior chat',async()=>{
        const reservation=byId('restaurant_reservation');
        const full='Je voudrais réserver une table pour quatre personnes ce soir à vingt heures.';
        expect((await play(reservation,full)).text).toContain('quel nom');
        expect((await play(reservation,'Au nom de Durand.',[full])).text).toContain('confirmée');
        expect((await play(reservation,'Je voudrais réserver.')).text).toContain('combien de personnes');
    });

    it('never ranks length, timing or unmatched wording as proficiency',()=>{
        const cafe=byId('cafe_order');
        const empty = analyzeConversation([{text:'Je voudrais un café',isUser:false}],cafe);
        const words = analyzeConversation([{text:'inconnu '.repeat(25),isUser:true,timestamp:900}],cafe);
        expect(words.earnedXP).toBe(0);
        expect(words.covered).toEqual(empty.covered);
        expect(words).not.toHaveProperty('accuracy');
        expect(words).not.toHaveProperty('fluency');
        expect(words).not.toHaveProperty('overallScore');
        expect(topicCues('À bientôt !',['farewell'])).toEqual(['farewell']);
        expect(topicCues('Un café.',['order'])).toEqual(['order']);
        expect(topicCues("Je ne suis pas d’accord.",['agreement','disagreement'])).toEqual(['disagreement']);
        expect(topicCues('Ce patronyme.',['name'])).toEqual([]);
    });

    it('offers targeted corrections, including accents, without treating register as an error',()=>{
        expect(phraseAdvice('La café, merci.')[0].suggestion).toBe('le café');
        expect(phraseAdvice('Je suis 23 ans.')[0].suggestion).toBe('J’ai 23 ans');
        expect(phraseAdvice('Je veux réussir.',byId('job_interview'))).toEqual([]);
        expect(phraseAdvice('Je veux un café.',byId('cafe_order'))[0].suggestion).toBe('je voudrais');
        expect(phraseAdvice('Une beau maison.')[0].suggestion).toBe('une belle maison');
        expect(phraseAdvice('Une belle maison, merci.')).toEqual([]);
        expect(phraseAdvice('Le café est chaud.')).toEqual([]);
    });
});
