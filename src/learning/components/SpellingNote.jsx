import { Line } from '../Elements';
import { spellingChanges } from '../model';
import { useLearner } from '../useLearner';

export default function SpellingNote({ response }) {
    const { lang } = useLearner();
    if (lang==='fr' && response.match==='correct') {
        const word=typeof response.input==='string' && response.input.toLowerCase().match(/\b(coute|sure)\b/u)?.[1];
        if ((word==='coute' && response.item.id==='bakery-everyday-1') ||
            (word==='sure' && response.item.id==='press-recall-5')) {
            return <p className="ll-subtle">
                The 1990 spelling recommendations also allow <Line>{word}</Line> in this expression.
            </p>;
        }
    }
    if (response.match !== 'accent') return null;
    const changes = spellingChanges(response.item, response.input);
    if (!changes.length) return null;
    const enye = lang === 'es' && changes.some(({from,to}) => [from,to].includes('ñ'));
    return <div className="ll-spelling">
        {changes.map(({ word, from, to }, index) => (
            <p key={index}>
                In <strong><Line>{word}</Line></strong>, change <b lang={lang}>{from}</b> to <b lang={lang}>{to}</b>.
            </p>
        ))}
        {enye && <p>Spanish <b lang="es">ñ</b> is a different letter from <b lang="es">n</b>.</p>}
    </div>;
}
