const drawings = {
    ball: <><circle r="39" fill="#f15843"/><path d="M-33-20Q-5-11 4 5Q19 17 36 13Q28 32 8 38Q13 21 1 9Q-14-2-39 2Q-39-11-33-20" fill="#ffdd77"/><path d="M-24 30Q-12 8 1 7Q17 2 21-32L5-39Q12-5-1 5Q-21 14-35 17" fill="#fdf3d8"/><ellipse cx="-12" cy="-26" rx="11" ry="5" fill="white" opacity=".5" transform="rotate(-20)"/></>,
    milk: <><path d="M-26-22L-13-39H14L26-22V39H-26Z" fill="#fff7df"/><path d="M-26-22H26L12-39H-13Z" fill="#4e9bc7"/><path d="M9-22L13-39L26-22V39H9" fill="#96cce0"/><path d="M-13-39V-46H13V-39" fill="#fdf2d5"/><path d="M-26-1H9V26H-26" fill="#448cb5"/><path d="M-8 3Q-25 21-8 22Q7 20-8 3" fill="white"/></>,
    apple: <><path d="M0-19C-21-40-43-18-33 10C-27 36-14 43 0 35C20 47 31 23 35 4C42-25 20-34 0-19" fill="#df4835"/><path d="M0-17Q-1-31 7-40" stroke="#65422c" strokeWidth="6" fill="none" strokeLinecap="round"/><path d="M2-29Q12-49 35-39Q26-21 2-29" fill="#338152"/><path d="M-18-12Q-25-8-23 4" stroke="#ffa274" strokeWidth="6" fill="none" strokeLinecap="round"/></>,
    book: <><path d="M-42-24Q-17-31 0-21Q20-32 42-24V34Q18 26 0 37Q-16 27-42 34Z" fill="#25536d"/><path d="M-38-31Q-17-34 0-26Q16-35 38-31V26Q18 20 0 30Q-17 22-38 26Z" fill="#fff6cf"/><path d="M0-26V30M-32-16H-8M10-16H32M-32-6H-11M10-6H29M-32 4H-8M10 4H32" stroke="#c19767" strokeWidth="3"/><path d="M17-32V-6L23-11L29-6V-33" fill="#e66d46"/></>,
    water: <><path d="M-30-34H30L24 40H-24Z" fill="#d9f8fc" stroke="white" strokeWidth="4" strokeLinejoin="round"/><path d="M-26-13Q-9-23 1-14T26-13L21 36H-21Z" fill="#40aeca"/><path d="M-19-17L-16 23" stroke="#fff" opacity=".8" strokeWidth="5" strokeLinecap="round"/><circle cx="8" cy="14" r="5" fill="#c8f7fa"/><circle cx="16" cy="3" r="3" fill="#c8f7fa"/></>,
    sun: <><g stroke="#ed8e33" strokeWidth="7" strokeLinecap="round">{Array.from({length:10},(_,i)=><path key={i} d="M0-34V-42" transform={`rotate(${i*36})`}/>)}</g><circle r="29" fill="#ffc544"/><path d="M-10 6Q0 19 10 6" fill="none" stroke="#984624" strokeWidth="4"/><circle cx="-10" cy="-6" r="3" fill="#693d27"/><circle cx="10" cy="-6" r="3" fill="#693d27"/></>,
    cat: <><path d="M7 33Q42 44 39 14" stroke="#c97836" strokeWidth="11" fill="none" strokeLinecap="round"/><ellipse cy="15" rx="21" ry="27" fill="#e99a43"/><path d="M-26-14L-27-40L-9-26Q0-29 11-25L26-39V-13Q28 8-1 10Q-29 8-26-14" fill="#f3ad51"/><path d="M-5-1Q0-8 5-1M-14-10H-8M8-10H14M-23-2L-34-4M23-2L34-4M-23 2L-34 5M23 2L34 5" stroke="#573324" strokeLinecap="round" strokeWidth="2.8"/><ellipse cy="26" rx="11" ry="14" fill="#ffe2ac"/></>,
    bear: <g fill="#ac6239"><ellipse cy="15" rx="24" ry="26"/>{[-1,1].map(dir=><g key={dir}><circle cx={20*dir} cy="-30" r="13"/><circle cx={dir*28} cy="12" r="10"/><ellipse cx={19*dir} cy="33" rx="14" ry="12"/><circle cx={dir*20} cy="-30" r="7" fill="#edb382"/></g>)}<circle cy="-13" r="26" fill="#cc824a"/><ellipse cy="-6" rx="14" ry="11" fill="#ffdfab"/><g fill="#34282a"><circle cx="-11" cy="-17" r="3"/><circle cx="11" cy="-17" r="3"/><ellipse cy="-9" rx="5" ry="3.5"/></g><path d="M0 8L-13 3V16L0 11L12 16V3Z" fill="#1f7f74"/></g>,
};
export function PropDrawing({ name }) {
    return drawings[name];
}

export function Prop({ name }) {
    return <svg aria-hidden="true" viewBox="-52 -52 104 104" className="prop"><PropDrawing name={name}/></svg>;
}
