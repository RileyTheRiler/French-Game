import { ArrowRight, Move, RotateCcw } from 'lucide-react';
import { Prop } from '../world/Props';
import { Line, Listen } from '../Elements';
import { numberFor, positionOf } from './game';
import { locationNames, objects } from './lines';
import { Message, SaySomething } from './Speech';

const titles={
    point:'What can Mum see?',
    named:'There it is!',
    ask:'Where did it go?',
    search:'Where did Mum put it?',
    found:'You found it!',
    hide:'Pick a hiding place',
    direct:'Guide Lina',
    together:'Together again'
};
const directions={
    point:'Play by the bakery. Listen or read, then point to the thing Mum names.',
    named:'You pointed. Now listen to how Mum puts the whole idea into words.',
    ask:'Mum has moved the three things. Ask her about the one you just found.',
    search:'Listen or read. Pick the place on the picture.',
    found:'Choose a different thing to hide for Lina.',
    hide:'Lina has her eyes closed. Tap a pin to hide it there.',
    direct:'Lina can’t see where you hid it. Answer her question.',
    together:'Lina followed your directions. Now switch roles and ask her the question.'
};

export function Prompt({game,heading}) {
    const {phase,attempt}=game;
    const repair=phase==='direct' && Boolean(attempt);
    return <>
        <div className="ll-label">Part {numberFor(phase)} of 3</div>
        <h2 ref={heading} tabIndex={-1}>{repair?'Lina tried that spot':titles[phase]}</h2>
        <p>{repair?'She couldn’t find it. Look at the picture, then guide her to a different place.':directions[phase]}</p>
    </>;
}

function PictureName({id,words}) {
    return <div className="gd-noun">
        <Prop name={id}/>
        <strong><Line>{words.noun(id)}</Line></strong>
        <Listen compact text={words.noun(id)}/>
    </div>;
}

export default function Round({game,send,words,hero,next}) {
    const {phase,target,visible,concealed,attempt,selected,spot}=game;
    const name=words.name(target);
    const report=(id,place,by='Mum')=><Message text={words.report(id,place)} by={by}
        meaning={'The '+words.name(id)+' is '+locationNames[place]+'.'}/>;
    switch(phase){
        case 'point':
            return <>
                <Message text={words.cue(target)} by="Mum" meaning={'Can you see the '+name+'?'} listenFirst/>
                {attempt && <div className="gd-repair" key={attempt}>
                    <p>That’s the {words.name(visible[attempt])}. Point to something else.</p>
                    <Message text={words.identify(visible[attempt])} by="Mum’s reply"
                        meaning={'It’s the '+words.name(visible[attempt])+'.'}/>
                </div>}
            </>;
        case 'named':
            return <>
                <Message text={words.point} by={hero.stage===0?'A word for your gesture':'You'} meaning="There!"/>
                {report(target,attempt)}
                <button className="ll-btn" type="button" onClick={()=>send({type:'hide-again'})}>
                    Let Mum hide it <ArrowRight size={18}/>
                </button>
            </>;
        case 'ask':
            return <>
                <PictureName id={target} words={words}/>
                <SaySomething game={game} send={send} words={words}/>
            </>;
        case 'search': {
            const goal=positionOf(concealed,target);
            return <>
                <PictureName id={target} words={words}/>
                <Message text={words.tell(goal)} by="Mum" meaning={locationNames[goal]} listenFirst/>
                {attempt && <div className="gd-repair" key={attempt}>
                    <p>That’s the {words.name(concealed[attempt])}. Try another spot.</p>
                    {report(concealed[attempt],attempt,'Mum’s reply')}
                </div>}
                <details><summary>Hear the question</summary>
                    <Message by="A longer question" text={words.question(target)} meaning={'Where is the '+name+'?'}/>
                </details>
            </>;
        }
        case 'found':
            return <>
                {report(target,attempt)}
                <div className="gd-pick">{objects.filter(id=>id!==target).map(id=>
                    <div key={id}>
                        <PictureName id={id} words={words}/>
                        <button type="button" className="ll-btn secondary" onClick={()=>send({type:'choose',object:id})}>
                            Take the {words.name(id)}
                        </button>
                    </div>)}
                </div>
            </>;
        case 'hide':
            return <><PictureName id={selected} words={words}/>
                <p className="gd-note">Choose the seat, the space under it or a place behind the tree.</p></>;
        case 'direct':
            return <>
                {attempt && <div key={attempt} className="gd-repair">
                    <Message text={words.empty} by="Lina" meaning={words.emptyMeaning}/>
                    <p>You sent her {locationNames[attempt]}.</p>
                    {game.spelling && <p>Check the accents in the model.</p>}
                    <div className="gd-last"><Line>{words.tell(attempt)}</Line><Listen compact text={words.tell(attempt)}/></div>
                </div>}
                <Message text={words.question(selected)} by={attempt?'Her question':'Lina'}
                    meaning={'Where’s the '+words.name(selected)+'?'}/>
                <SaySomething game={game} words={words} send={send}/>
                <button className="ll-link" type="button" onClick={()=>send({type:'move'})}>
                    <Move size={18}/>Choose a new place
                </button>
            </>;
        case 'together':
            return <>
                <Message text={words.found} by="Lina" meaning={words.foundMeaning}/>
                <p>Ask her about the {words.name(selected)}. Try a whole sentence before you open the example.</p>
                <details className="gd-again">
                    <summary>Hear both parts</summary>
                    <Message text={words.question(selected)} by="Your question"
                        meaning={'Where’s the '+words.name(selected)+'?'}/>
                    {report(selected,spot,'Lina’s reply')}
                </details>
                {game.spelling && <p>Check the accents in Lina’s reply.{words.lang==='es'?' They show which syllables are stressed.':''}</p>}
                <button className="ll-btn" type="button" onClick={next}><RotateCcw size={18}/>Play again</button>
            </>;
    }
}
