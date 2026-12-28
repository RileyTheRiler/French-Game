import { useProgress } from '../../context/ProgressContext';
import Work from '../../learning/work/Work';
import FrenchPractice from '../FrenchPractice';

export default function ProfessionalSuite() {
    const { addXP } = useProgress();
    return <FrenchPractice>
        <Work legacy reward={points => { if (points > 0) addXP(points); }}/>
    </FrenchPractice>;
}
