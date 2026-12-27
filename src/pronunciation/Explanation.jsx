import Words from './Words';

export default function Explanation({ item, lang, field = 'why' }) {
    if (!item.noteParts) return item[field];
    return <span lang="en">{item.noteParts.map((part,index) => index%2 ?
        <Words lang={lang} key={index}>{part}</Words> : part)}</span>;
}
