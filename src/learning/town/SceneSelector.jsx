export default function SceneSelector({ scene, scenes, change }) {
    return <select className="town-select" aria-label="Choose a conversation"
        value={scene.id} onChange={e=>change(e.target.value)}>
        {scenes.map(person=><option key={person.id} value={person.id}>
            {person.level} · {person.title}
        </option>)}
    </select>;
}
