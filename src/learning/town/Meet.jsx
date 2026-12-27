import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { LensSwitch } from '../Elements';
import { useLearner } from '../useLearner';
import { towns } from '../data/town';
import Encounter from './Encounter';
import SceneSelector from './SceneSelector';

export default function Meet() {
    const { lang, profile, inspect } = useLearner();
    const { id } = useParams();
    const navigate = useNavigate();
    const scenes = towns[lang];
    const scene = scenes.find(person=>person.id===id);
    if(!scene) {
        const at = scenes.find(person=>person.place===profile.position) ?? scenes[0];
        return <Navigate replace to={'/meet/'+at.id}/>;
    }
    return <div className="ll-town">
        <div className="ll-row ll-spread town-menu">
            <Link className="ll-link" to="/"><ArrowLeft size={17}/> World</Link>
            <SceneSelector scene={scene} scenes={scenes} change={key=>navigate('/meet/'+key)}/>
            <LensSwitch/>
        </div>
        {inspect && <p className="town-note" role="status">You’re inspecting words. Turn off word sounds to choose a reply.</p>}
        <Encounter key={lang+scene.id} scene={scene} lang={lang}
            exit={<Link className="ll-btn secondary" to="/"><MapPin size={18}/> Back to town</Link>}/>
    </div>;
}
