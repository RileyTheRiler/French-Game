// Models for French rhythm and intonation practice. Slashes separate beats
// in the display only. The model audio always uses the complete word.
export const rhythmWords = [
    ['bon/jour', 'hello'], ['mer/ci', 'thank you'], ['par/don', 'sorry'],
    ['fro/mage', 'cheese'], ['ca/fé', 'coffee'], ['croi/ssant', 'croissant'],
    ['ba/guette', 'baguette'], ['pou/let', 'chicken'], ['pois/son', 'fish'],
    ['sa/lade', 'salad'], ['des/sert', 'dessert'], ['heu/reux', 'happy'],
    ['fa/ti/gué', 'tired'], ['ner/veux', 'nervous'], ['é/cou/ter', 'to listen'],
    ['é/crire', 'to write'], ['au/jour/d’hui', 'today'], ['de/main', 'tomorrow'],
    ['té/lé/phone', 'telephone'], ['or/di/na/teur', 'computer'],
    ['res/tau/rant','restaurant'], ['phar/ma/cie','pharmacy']
].map(([guide,english])=>({french:guide.replaceAll('/',''),english,syllables:guide.split('/') }));

export const prosodyDrills = [
    {
        id:'hello', text:'Bonjour, comment allez-vous ?',
        phonetic:'bɔ̃.ʒuʁ | kɔ.mɑ̃.ta.le.vu',
        note:'Pause after the greeting. Listen for the /t/ that joins comment to allez.'
    },
    {
        id:'bread', text:'Je voudrais une baguette, s’il vous plaît.',
        phonetic:'ʒə vu.dʁɛ yn ba.ɡɛt | sil vu plɛ',
        note:'Try two groups. Let the request flow to baguette, then add the polite ending.'
    },
    {
        id:'life', text:'C’est la vie !', phonetic:'sɛ la vi',
        note:'Try saying it with a light shrug. Let the last syllable carry your reaction.'
    }
];
