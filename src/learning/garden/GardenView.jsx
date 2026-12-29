import { useState } from 'react';
import { Check, MapPin, Search } from 'lucide-react';
import { Prop } from '../world/Props';
import { Character } from '../world/Avatar';
import Resident from '../town/Resident';
import Orchard, { NearTree } from './Orchard';
import { locationNames, places } from './lines';
import { shownAt } from './game';

function Spot({place,state,send,name}) {
    const thing=shownAt(state,place);
    const where=locationNames[place];
    const picked=state.attempt===place;
    const chosen=state.phase==='direct' && state.spot===place;
    const correct=state.phase==='named' || state.phase==='found' || state.phase==='together';
    const action=state.phase==='point'?'point':
        state.phase==='search'&&!thing?'look':
        state.phase==='hide'?'hide':state.pointing?'show':null;
    const icon=thing?<Prop name={thing}/>:action==='hide' || action==='show'?<MapPin aria-hidden="true"/>:
        action==='look'?<Search aria-hidden="true"/>:null;
    const label=action==='point'?'Point to the '+name(thing):
        action==='look'?'Look '+where:action==='show'?'Point '+where:'Hide it '+where;
    const feedback=state.pointing?undefined:picked && correct?'match':picked?'miss':chosen?'chosen':undefined;
    const className='gd-spot gd-'+place;
    const content=<>{icon}{picked && correct && <span className="gd-tick"><Check aria-hidden="true"/></span>}</>;
    if(action) return <button type="button" className={className} data-do={action} data-picture={thing?true:undefined}
        data-result={feedback} aria-label={label} onClick={()=>send({type:action,place})}>
        {content}
    </button>;
    if(!thing && !picked) return null;
    return <span role="img" className={className} data-result={feedback}
        aria-label={(thing?name(thing):'Empty spot')+' '+where}>{content}</span>;
}

const stops={seat:17,below:43,tree:63};

// The youngest character points from the path. After the first walk the
// character can explore. Lina acts on the location in the learner's message.
export default function GardenView({game,send,words,hero,lang}) {
    const [moving,walk]=useState(false);
    const lina=['direct','together'].includes(game.phase);
    const visit=lina||hero.stage>0;
    const spot=visit&&!game.pointing ? game.attempt??(game.phase==='hide'?game.spot:null) : null;
    const x=stops[spot]??(lina?91:10);
    return <div className="gd-scene" role="group" aria-label="Garden by the bakery">
        <Orchard lang={lang}/>
        {places.map(place=><Spot key={place} place={place} state={game} send={send} name={words.name}/>)}
        {shownAt(game,'tree') && <NearTree/>}
        <div className="gd-walker" data-walking={moving} style={{left:x+'%'}}
            onTransitionRun={event=>{if(event.propertyName==='left') walk(true);}}
            onTransitionEnd={()=>walk(false)} onTransitionCancel={()=>walk(false)} aria-hidden="true">
            {lina?<Resident person={{index:5}} wave={game.phase==='together'}/>:
                <Character showBall={false} stage={hero.stage} fraction={hero.fraction} moving={moving} facing={x<52?1:-1}/>}
        </div>
    </div>;
}
