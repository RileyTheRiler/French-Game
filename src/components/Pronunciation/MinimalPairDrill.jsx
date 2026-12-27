import ContrastGame from '../../pronunciation/ContrastGame';

export default function MinimalPairDrill({ onComplete }) {
    return <div className="ll-app sound-classic">
        <ContrastGame lang="fr" onComplete={matched=>onComplete(matched*20)}/>
    </div>;
}
