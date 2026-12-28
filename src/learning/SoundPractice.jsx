import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Headphones } from 'lucide-react';
import ContrastGame from '../pronunciation/ContrastGame';
import { LensSwitch } from './Elements';
import { useLearner } from './useLearner';

export default function SoundPractice() {
    const {lang,language,inspect} = useLearner();
    const [params] = useSearchParams();
    return <div className="contrast-wrap">
        <div className="ll-row ll-spread">
            <Link to="/sounds" className="ll-link"><ChevronLeft size={18}/> Sounds</Link>
            <LensSwitch/>
        </div>
        <div className="ll-heading">
            <div>
                <span className="ll-kicker"><Headphones size={19}/> {language.name} listening</span>
                <h1>Hear the difference</h1>
                <p>{inspect ? 'Inspect each word, then switch off Word sounds to choose an answer.' :
                    'Listen to one word, choose what you heard and compare the two spellings.'}</p>
            </div>
        </div>
        <ContrastGame lang={lang} initial={params.get('focus')||''} mix={params.get('voices')==='mixed'}/>
    </div>;
}
