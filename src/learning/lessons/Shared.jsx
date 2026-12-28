import { useEffect, useRef } from 'react';
import { Line, Listen } from '../Elements';

export function StepTitle({ children }) {
    const heading = useRef(null);
    useEffect(() => {
        heading.current.focus({ preventScroll:true });
        window.scrollTo(0,0);
    },[]);
    return <h2 tabIndex="-1" ref={heading}>{children}</h2>;
}

export function ModelLine({ text, meaning }) {
    return <div className="gl-model">
        <div>
            <p><Line>{text}</Line></p>
            {meaning && <p className="ll-subtle">{meaning}</p>}
        </div>
        <Listen compact text={text}/>
    </div>;
}
