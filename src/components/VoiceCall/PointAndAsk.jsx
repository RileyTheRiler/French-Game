import { Hand, Store } from 'lucide-react';
import Words from '../../pronunciation/Words';
import ReviewWordAction from '../Library/ReviewWordAction';
import CounterArt from './CounterArt';
import { usePointing } from './pointing';

function PointButton({ item }) {
    const { bindings, selected } = usePointing(item.term);
    return <button type="button" lang="fr" aria-pressed={selected}
        className="counter-item" data-lens-control="" {...bindings}>
        {item.art && <CounterArt kind={item.art}/>}
        <span>{item.term}</span>
    </button>;
}

export default function PointAndAsk({ scene, selected, active }) {
    const bakery = scene.id === 'bakery';
    if (!bakery && !active) return null;
    const external = scene.id.startsWith('market-');
    if (!scene.items.length) return null;
    return <section className={'voice-counter' + (bakery ? ' voice-bakery' : '')}
        aria-label={bakery ? 'Bakery counter' : 'Point and ask'}>
        {bakery && <div className="counter-label">
            <Store size={20} aria-hidden="true"/>
            <span lang="fr">Boulangerie</span> · Paris
        </div>}
        <p className="counter-hint"><Hand aria-hidden="true" size={17}/>
            {active ? 'Point to ' + (external ? 'a dish or ingredient below' : 'a word') + ' and ask “How do you say this?”' :
                'Choose a loaf or pastry to see its meaning.'}
        </p>
        {!external && <div className="counter-items">
            {scene.items.map(item => <PointButton key={item.term} item={item}/>)}
        </div>}
        {selected && <div className="counter-selection">
            <span><Words>{selected.term}</Words> · {selected.meaning}</span>
            {!active && <ReviewWordAction word={selected.term} gloss={selected.meaning}/>}
        </div>}
    </section>;
}
