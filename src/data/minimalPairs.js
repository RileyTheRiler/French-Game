// Broad French pronunciations, with the target sound in the same position.
// Skip invented examples and pairs that differ in two or more phonemes.
export const MINIMAL_PAIRS = [
    {
        id:'u_ou', sounds:['y','u'], title:'U and ou',
        description:'For /y/, keep your tongue forward and round your lips. For /u/, move your tongue back.',
        pairs:[
            ['tu','you','tout','all'],
            ['nu','bare','nous','we'],
            ['du','some','doux','soft'],
            ['rue','street','roue','wheel'],
            ['jus','juice','joue','cheek'],
            ['dessus','on top','dessous','underneath'],
            ['bu','drunk (past participle)','boue','mud'],
            ['sur','on','sourd','deaf']
        ]
    },
    {
        id:'s_z', sounds:['s','z'], title:'S and z',
        description:'Hold a finger against your throat. A /z/ makes it buzz. A /s/ lets air hiss through.',
        pairs:[
            ['poisson','fish','poison','poison'],
            ['coussin','cushion','cousin','cousin'],
            ['visser','to screw in','viser','to aim'],
            ['dessert','dessert','désert','desert']
        ]
    },
    {
        id:'an_on', sounds:['ɑ̃','ɔ̃'], title:'An and on',
        description:'Both vowels let air flow through your nose. Round your lips more for /ɔ̃/.',
        pairs:[
            ['vent','wind','vont','they go'],
            ['temps','time','ton','your'],
            ['sang','blood','son','sound'],
            ['blanc','white','blond','blond']
        ]
    },
    {
        id:'e_eh', sounds:['e','ɛ'], title:'É and è',
        description:'Open your jaw a little more for /ɛ/. Some accents merge these vowels at the end of a word.',
        pairs:[
            ['pré','meadow','prêt','ready'],
            ['été','summer','était','was'],
            ['nez','nose','naît','is born']
        ]
    },
    {
        id:'b_v', sounds:['b','v'], title:'B and v',
        description:'Press your lips together for /b/. For /v/, touch your lower lip to your upper teeth.',
        pairs:[
            ['bain','bath','vin','wine'],
            ['bas','low','va','goes'],
            ['bol','bowl','vol','flight']
        ]
    },
    {
        id:'s_ch', sounds:['s','ʃ'], title:'S and ch',
        description:'Keep your tongue close to your front teeth for /s/. Draw it back slightly and round your lips for /ʃ/.',
        pairs:[
            ['sous','under','chou','cabbage'],
            ['seau','bucket','chaud','hot'],
            ['cent','one hundred','chant','singing']
        ]
    },
    {
        id:'p_b', sounds:['p','b'], title:'P and b',
        description:'Both sounds start with your lips together. Feel your voice turn on earlier for /b/.',
        pairs:[
            ['pain','bread','bain','bath'],
            ['pas','step','bas','low'],
            ['peau','skin','beau','beautiful'],
            ['poule','hen','boule','ball']
        ]
    }
];
