import { describe, expect, it } from 'vitest';
import { direction, objects, places, question } from './lines.js';
import { hearLocation, hearQuestion } from './messages.js';

for(const lang of ['fr','es']) describe(lang+' · talking about the garden',()=>{
    it('understands every authored line in its role',()=>{
        for(const thing of objects) {
            for(const style of [true,false]) {
                const prompt=question(lang,thing,style).text;
                expect(hearQuestion(lang,prompt,'book'),prompt).toBe(thing);
                for(const place of places) {
                    const text=direction(lang,thing,place,style).text;
                    expect(hearLocation(lang,text,thing),text).toEqual({place});
                }
            }
        }
    });

    const examples=lang==='fr'?[
        ['sous le banc','under'], ['Le ballon est derrière l’arbre.','behind'],
        ["Il est devant l'arbre.",'front'], ['SUR LE BANC !','on'],
        ['Non, pas sous le banc, sur le banc !','on'],
        ['Il est devant l’arbre, pas derrière l’arbre.','front'],
        ['Il n’est pas derrière l’arbre mais devant.','front'],
        ['Non, il est sous le banc !','under'],['Je le vois en dessous du banc','under'],
        ['Mets-le derrière l’arbre !','behind']
    ]:[
        ['Está debajo de la banca.','under'],['Detrás del árbol','behind'],['Atrás del árbol','behind'],
        ['Delante del arbol','front'], ['BAJO EL BANCO','under'],['En la banca','on'],
        ['Está frente al árbol.','front'],['Está enfrente del árbol.','front'],
        ['Sobre el banco','on'],['No, está debajo de la banca','under'],
        ['No está debajo de la banca, está encima de la banca.','on'],
        ['No está detrás del árbol sino delante.','front'],
        ['Está delante del árbol, no detrás del árbol.','front'],
        ['La pelota está abajo de la banca.','under'],['Ponla encima del banco','on']
    ];
    it.each(examples)('acts on a clear location · %s',(input,place)=>{
        expect(hearLocation(lang,input,'ball')).toEqual({place});
    });

    const unclear=lang==='fr'?[
        'sous','non','non sur le banc','Il est sous le banc ?','entre le banc et l’arbre','Je ne sais pas','pas sur le banc',
        'Le livre est sous le banc.','Il n’est pas sous le banc.','sur ou sous le banc','Sur le banc ou devant l’arbre ?',
        'pas devant l’arbre, devant l’arbre','Je ne pense pas qu’il soit sur le banc',
        'Il est presque sous le banc.','Non, il n’est pas sous le banc !','Devant l’arbre et derrière l’arbre.'
    ]:[
        'detrás','¿Está debajo de la banca?','Tal vez delante del árbol','No está debajo de la banca','No debajo de la banca','No, no está debajo de la banca',
        'No sé si está en la banca.','Está en la banca o detrás del árbol','sobre o debajo de la banca',
        'No detrás del árbol, detrás del árbol','El libro está debajo de la banca.', 'Entre el árbol y la banca',
        'Quiero la pelota debajo de la banca y el libro encima.','Al lado de la banca','¿Delante o detrás?'
    ];
    it.each(unclear)('leaves the sticker in hand · %s',input=>{
        expect(hearLocation(lang,input,'ball')).toHaveProperty('clarify');
    });

    it('can follow a short reply only once a landmark is shared',()=>{
        const [bench,tree,short]=lang==='fr'?['Le banc.','Près de l’arbre.','Dessous !']:['La banca.','El árbol','Abajo.'];
        expect(hearLocation(lang,bench,'apple')).toEqual({clarify:'bench'});
        expect(hearLocation(lang,tree,'apple')).toEqual({clarify:'tree'});
        expect(hearLocation(lang,short,'apple','bench')).toEqual({place:'under'});
        expect(hearLocation(lang,short,'apple','tree')).toHaveProperty('clarify');
    });

    const questions=lang==='fr'?[
        ['Le livre, il est où ?','book'], ["Ou est l'ours en peluche ?",'bear'],
        ['Où se trouve la balle ?','ball'],['Et la pomme ?','apple'],
        ['Tu sais où est le livre ?','book'],['Où est-elle ?','apple']
    ]:[
        ['¿Dónde está el balón?','ball'],['La pelota, ¿dónde está?','ball'],
        ['¿Y el oso de peluche?','bear'],['Donde quedo mi libro','book'],
        ['¿Sabes dónde está la manzana?','apple'],['¿Dónde está?','apple']
    ];
    it.each(questions)('identifies the requested sticker · %s',(line,thing)=>{
        expect(hearQuestion(lang,line,'apple')).toBe(thing);
    });

    it('asks again for a bare object, a list or a refusal',()=>{
        const lines=lang==='fr'?['la pomme','Je ne sais pas où est le livre.','Où est la pomme ou le livre ?']:
            ['la manzana','No sé dónde está el libro','¿Dónde está la manzana o la pelota?'];
        for(const line of lines) expect(hearQuestion(lang,line,'apple'),line).toBeUndefined();
    });
});
