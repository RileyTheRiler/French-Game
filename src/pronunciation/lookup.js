import listURL from './fr-lookup.json?url&no-inline';

// One same-origin request for all entries. No word, language profile,
// history or user input goes into the request. The PWA precaches the file.
let current;

async function loadEntries() {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),6000);
    try {
        const response=await fetch(listURL,{signal:controller.signal,credentials:'omit'});
        if (!response.ok) throw Error('The French lookup list could not be opened');
        const entries=await response.json();
        if (!entries || typeof entries!=='object' || Array.isArray(entries)) throw Error('Incomplete French lookup list');
        return entries;
    } finally {
        clearTimeout(timeout);
    }
}

export function frenchLookup() {
    current??=loadEntries().catch(()=>{
        // Keep the spelling estimate usable. A later word can retry.
        current=undefined;
        return null;
    });
    return current;
}
