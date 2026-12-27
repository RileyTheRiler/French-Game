import { useEffect, useState } from 'react';

// Capture the native invitation once at the application level. Learners
// can request installation from Progress, without interrupting a lesson.
export function useInstall() {
    const [event,setEvent]=useState(null);
    const [installed,setInstalled]=useState(()=>!!window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone===true);
    const [offline,setOffline]=useState(()=>navigator.onLine===false);
    useEffect(()=>{
        const offer = prompt => { prompt.preventDefault(); setEvent(prompt); };
        const done = () => { setEvent(null); setInstalled(true); };
        const network = () => setOffline(!navigator.onLine);
        window.addEventListener('beforeinstallprompt', offer);
        window.addEventListener('appinstalled', done);
        window.addEventListener('online', network);
        window.addEventListener('offline', network);
        return () => {
            window.removeEventListener('beforeinstallprompt', offer);
            window.removeEventListener('appinstalled', done);
            window.removeEventListener('online', network);
            window.removeEventListener('offline', network);
        };
    },[]);
    const install = event ? async () => {
        setEvent(null);
        await event.prompt();
        const choice = await event.userChoice;
        if (choice.outcome==='accepted') setInstalled(true);
    } : null;
    return { install, installed, offline };
}
