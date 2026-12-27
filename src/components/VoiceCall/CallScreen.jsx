import { Link } from 'react-router-dom';
import { PhoneOff } from 'lucide-react';
import Encounter from '../../learning/town/Encounter';
import SceneSelector from '../../learning/town/SceneSelector';
import '../../learning/lingolift.css';

export default function CallScreen({ scene, scenes, change, onComplete }) {
    return <main id="main-content" tabIndex={-1} className="ll-app town-call">
        <div className="ll-wrap ll-town">
            <div className="ll-row ll-spread town-menu" data-lens-control>
                <Link className="ll-btn" to="/french"><PhoneOff size={18}/> End call</Link>
                <SceneSelector scene={scene} scenes={scenes} change={change}/>
            </div>
            <Encounter key={scene.id} scene={scene} lang="fr" classic onComplete={onComplete}
                exit={<Link className="ll-btn secondary" to="/french" data-lens-control>French collection</Link>}/>
        </div>
    </main>;
}
