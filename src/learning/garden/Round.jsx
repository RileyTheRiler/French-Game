import { ArrowRight, Hand, Move, RotateCcw } from 'lucide-react';
import { Prop } from '../world/Props';
import { Line, Listen } from '../Elements';
import { numberFor, positionOf } from './game';
import { locationNames, objects } from './lines';
import { AccentFeedback, Message, SaySomething } from './Speech';
import { storyRequest } from './storyRole';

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

export function Prompt({game,hero,heading}) {
    const {phase,attempt}=game;
    const repair=phase==='direct' && Boolean(attempt);
    const early=hero.role!=='question';
    const note=phase==='ask'&&early?'Mum moved the toys. Play as your character or speak for a family member.':
        phase==='direct'&&early?'Lina has opened her eyes. Can you help her find the toy?':directions[phase];
    const title=game.pointing?'Point for Lina':repair?'Lina tried that spot':titles[phase];
    return <>
        <div className="ll-label">Part {numberFor(phase)} of 3</div>
        <h2 ref={heading} tabIndex={-1}>{title}</h2>
        <p>{game.pointing?'Touch the toy or another place. Lina will look where you point.':
            repair?'She couldn’t find it. Look at the picture, then guide her to a different place.':note}</p>
    </>;
}

function PictureName({id,words}) {
    return <div className="gd-noun">
        <Prop name={id}/>
        <strong><Line>{words.noun(id)}</Line></strong>
        <Listen compact text={words.noun(id)}/>
    </div>;
}

function FamilyTurn({words,game,send,hero}) {
    const asking=game.phase==='ask';
    const {line,button,prompt}=storyRequest(words,hero.role,game.target);
    return <>
        <div className="gd-family">
            <strong>{hero.name} · {hero.age}</strong>
            {asking?<>
                <p>{prompt}</p>
                {line && <div className="gd-last"><Line>{line}</Line><Listen compact text={line}/></div>}
                <button type="button" className="ll-btn" onClick={()=>send({type:'ask',guided:true})}>
                    {button} <ArrowRight size={18}/>
                </button>
            </>:<>
                <p>Point and Mum will tell Lina where to look.</p>
                <button type="button" className="ll-btn" aria-pressed={game.pointing} onClick={()=>send({type:'gesture'})}>
                    <Hand size={18}/>{game.pointing?'Stop pointing':'Point for Lina'}
                </button>
            </>}
        </div>
        <strong className="gd-other">Or speak for a family member</strong>
    </>;
}

export default function Round({game,send,words,hero,next}) {
    const {phase,target,visible,concealed,attempt,selected,spot}=game;
    const name=words.name(target);
    const early=hero.role!=='question';
    const speak=<>
        {early && <FamilyTurn words={words} game={game} hero={hero} send={send}/>}
        <SaySomething game={game} send={send} words={words}/>
    </>;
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
                <Message text={hero.role==='pair'?words.callPoint:words.point}
                    by={hero.stage===0?'A word for your gesture':'You'}
                    meaning={hero.role==='pair'?'There, Mum!':'There!'}/>
                {report(target,attempt)}
                <button className="ll-btn" type="button" onClick={()=>send({type:'hide-again'})}>
                    Let Mum hide it <ArrowRight size={18}/>
                </button>
            </>;
        case 'ask':
            return <>
                <PictureName id={target} words={words}/>
                {speak}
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
                    <p>{game.pointed?'You pointed ': 'You sent her '}{locationNames[attempt]}.</p>
                    {game.correction && <p><AccentFeedback words={game.correction}/></p>}
                    <div className="gd-last"><Line>{words.tell(attempt)}</Line><Listen compact text={words.tell(attempt)}/></div>
                </div>}
                <Message text={words.question(selected)} by={attempt?'Her question':'Lina'}
                    meaning={'Where’s the '+words.name(selected)+'?'}/>
                {speak}
                <button className="ll-link" type="button" onClick={()=>send({type:'move'})}>
                    <Move size={18}/>Choose a new place
                </button>
            </>;
        case 'together':
            return <>
                <Message text={words.found} by="Lina" meaning={words.foundMeaning}/>
                {game.pointed && report(selected,spot,'Mum explains your gesture')}
                <p>{early?'Now play another family member. ':''}Ask her about the {words.name(selected)}. Try a whole sentence before you open the example.</p>
                <details className="gd-again">
                    <summary>Hear both parts</summary>
                    <Message text={words.question(selected)} by="Your question"
                        meaning={'Where’s the '+words.name(selected)+'?'}/>
                    {report(selected,spot,'Lina’s reply')}
                </details>
                {game.correction && <p><AccentFeedback words={game.correction}/></p>}
                <button className="ll-btn" type="button" onClick={next}><RotateCcw size={18}/>Play again</button>
            </>;
    }
}
