import Words from '../../pronunciation/Words';
export default function SubtitleOverlay({ turn, name, captions }) {
    return (
        <section aria-label="Current caption" className="scene-caption">
            <span className="scene-speaker">{name}</span>
            {captions === 'off' ? (
                <p>Captions are off</p>
            ) : (
                <>
                    {captions !== 'english' && (
                        <p className="scene-fr">
                            <Words>{turn.french}</Words>
                        </p>
                    )}
                    {captions !== 'french' && <p>{turn.english}</p>}
                </>
            )}
        </section>
    );
}
