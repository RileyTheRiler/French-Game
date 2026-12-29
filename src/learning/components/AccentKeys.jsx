import './accentKeys.css';

const accents = {
    fr: 'éèêëàâçîïôùûüœ’',
    es: 'áéíóúñü¿¡'
};

export default function AccentKeys({ lang, insert, spaced=false }) {
    return <div className={spaced?'ll-accents ll-spaced':'ll-accents'} data-language={lang} role="group" aria-label="Accented characters">
        {[...accents[lang]].map(letter => <button type="button" lang={lang} key={letter}
            onPointerDown={e => e.preventDefault()} onClick={() => insert(letter)}>{letter}</button>)}
    </div>;
}
