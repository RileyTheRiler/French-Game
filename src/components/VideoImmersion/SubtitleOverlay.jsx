import Words from '../../pronunciation/Words';
export default function SubtitleOverlay({ lang, turn, name, captions }) {
    return (
        <section aria-label="Current caption" className="scene-caption">
            <span className="scene-speaker">{name}</span>
            {captions === 'off' ? (
                <p>Captions are off</p>
            ) : (
                <>
                    {captions !== 'english' && (
                        <p className="scene-fr">
                            <Words lang={lang}>{turn.text}</Words>
                        </p>
                    )}
                    {captions !== lang && <p>{turn.english}</p>}
                </>
            )}
        </section>
    );
}
