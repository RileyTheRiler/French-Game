import { useState } from 'react';
import { Image, List, ScanEye } from 'lucide-react';
import { Garden } from './Garden';
import { capitalise, objectLabel, placeLabel, places } from './lines';

export default function Poster({picture,showAll,attempt,choose,compare,caption,words,setWords,owner='Lina'}) {
    const [original,setOriginal]=useState(false);
    const different=compare&&!original;
    const {items,thing}=picture;
    const occupied=items[attempt];
    const describe=place=>'The '+objectLabel[items[place]]+' is '+placeLabel[place]+'.';
    const description=different?
        `Lina placed the ${objectLabel[thing]} ${placeLabel[attempt]}, next to the ${objectLabel[occupied]}.${places.filter(p=>p!==picture.place&&p!==attempt).map(p=>' '+describe(p)).join('')}`:
        showAll?places.map(describe).join(' '):attempt?
            `You put the ${objectLabel[thing]} ${placeLabel[attempt]}.`:'A garden with a bench and a tree. '+owner+' has the picture with the stickers.';
    return <div className="sb-paper">
        <Garden picture={picture} attempt={original?undefined:attempt} showAll={showAll}
            choose={choose} description={description}/>
        <div className="sb-caption">
            <span><Image size={17}/> {original?'Your picture':caption}</span>
            {compare && <button type="button" className="ll-link" onClick={()=>setOriginal(!original)}>
                <ScanEye size={17}/> {original?'See Lina’s page':'See your picture'}
            </button>}
            <button type="button" className="ll-link" aria-expanded={words} onClick={()=>setWords(!words)}>
                <List size={17}/> {words?'Hide text':'Text view'}
            </button>
        </div>
        {words && <div className="sb-text">
            {showAll && !different?<ul>{places.map(place=><li key={place}>
                The {objectLabel[items[place]]} is <strong>{placeLabel[place]}</strong>.
            </li>)}</ul>:<p>{description}</p>}
            {choose && <div role="group" aria-label="Choose a location in words">
                {places.map((place,i)=><button type="button" key={place} className="ll-btn secondary"
                    onClick={()=>choose(place)}>{i+1} · {capitalise(placeLabel[place])}</button>)}
            </div>}
        </div>}
    </div>;
}
