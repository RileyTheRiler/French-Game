import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { conversationScene } from '../../data/voiceScenes';
import VoicePractice from './VoicePractice';
import Encounter from '../../learning/town/Encounter';
import SceneSelector from '../../learning/town/SceneSelector';
import '../../learning/lingolift.css';

export default function CallScreen({ scene, scenes, change, onComplete }) {
    return <main id="main-content" tabIndex={-1} className="ll-app town-call">
        <div className="ll-wrap ll-town">
            <div className="ll-row ll-spread town-menu" data-lens-control>
                <Link className="ll-btn secondary" to="/french"><ArrowLeft size={18} aria-hidden="true"/> Back to collection</Link>
                <SceneSelector scene={scene} scenes={scenes} change={change}/>
            </div>
            <VoicePractice key={scene.id} scene={conversationScene(scene)}>
                <Encounter scene={scene} lang="fr" classic onComplete={onComplete}
                    exit={<Link className="ll-btn secondary" to="/french" data-lens-control>French collection</Link>}/>
            </VoicePractice>
        </div>
    </main>;
}
