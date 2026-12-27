import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { prosodyDrills } from '../../data/speechDrills';
import { GameLayout } from '../layout/GameLayout';
import Words from '../../pronunciation/Words';
import PracticeTake from './PracticeTake';

export default function ProsodyLab() {
    const [selected,setSelected]=useState(prosodyDrills[0]);
    const navigate=useNavigate();
    return <GameLayout title="Prosody & Rhythm Lab" onBack={()=>navigate('/french')}
        subtitle="Listen for the rise and fall of a French phrase.">
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            <div className="space-y-3">
                {prosodyDrills.map(drill =>
                    <button type="button" key={drill.id} aria-pressed={selected===drill}
                        className={'w-full text-left font-semibold p-4 rounded-2xl '+(selected===drill?
                            'bg-rose-100 text-rose-950':'bg-slate-800 text-slate-100 hover:bg-slate-700')}
                        onClick={()=>setSelected(drill)}>
                        <Words interactive={false}>{drill.text}</Words>
                    </button>)}
            </div>
            <div className="md:col-span-2 space-y-5 bg-slate-900 rounded-3xl p-5 md:p-8 text-white text-center">
                <h2 className="text-3xl font-bold"><Words>{selected.text}</Words></h2>
                <p className="text-rose-200 ipa text-lg">/{selected.phonetic}/</p>
                <p className="text-slate-200">{selected.note}</p>
                <PracticeTake text={selected.text} key={selected.id}/>
                <p className="text-slate-300 text-sm">The vertical bar separates groups of words. Listen once for the vowels, then again for how the groups connect.</p>
            </div>
        </div>
    </GameLayout>;
}
