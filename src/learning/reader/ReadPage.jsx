import { useLearner } from '../useLearner';
import Reader from './Reader';

export default function ReadPage() {
    const { course, profile }=useLearner();
    return <Reader course={course} level={profile.level}/>;
}
