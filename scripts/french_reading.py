"""French synthesis input. The spelling guide is in src/pronunciation/french.js."""
import re


# The bundled French lexicon can switch to English for a French homograph
# (dos, rythme) or choose a different sense of a word. Correct the phoneme
# sequence, leaving the model's phrase breaks and surrounding words intact.
FR_SOUNDS = {
    # Festival relay. Keep the same everyday phrasing as the speaker
    # cards. The engine can append a second /z/ to chaises.
    "vudʁˈɛz œ̃ sɑ̃dw": "vudʁˈɛ œ̃ sɑ̃dw", "ʃˈɛzz ɑ̃ sˈɛʁkl": "ʃˈɛz ɑ̃ sˈɛʁkl",
    "pʁevwajˈez œ̃ ɡʁ": "pʁevwajˈe œ̃ ɡʁ",
    "ʃˈifʁz ɑ̃ pʁesiz": "ʃˈifʁ ɑ̃ pʁesiz", "pʁovizwˈaʁz imedjˈa": "pʁovizwˈaʁ imedjˈa",
    # The SIWIS voice learned the phonemizer's y+i input for ui.
    # An explicit glide here can make the u inaudible, as in s’épuise.
    # The writing studio uses French readings of football and the name
    # Hans. Avoid false links at clause breaks and before et.
    "mapˈɛl ˈɑ̃z e": "mapˈɛl ˈans e", "fˈʊtbɔːl": "futbˈol",
    "vakˈɑ̃sz ideˈal": "vakˈɑ̃s ideˈal", "iʁjˈevuz e puʁkw": "iʁjˈevu e puʁkw",
    "fotˈoz e de-": "fotˈo e de-", "pɛ̃tˈyʁz avˌɑ̃": "pɛ̃tˈyʁ avˌɑ̃",
    "pʁezɑ̃tˈevuz ɑ̃ fʁɑ̃sˈɛ": "pʁezɑ̃tˈevu ɑ̃ fʁɑ̃sˈɛ",
    # In the regional collection the phonemizer switches language for
    # thiéboudiène, reads cimer as a verb and over-links plural nouns.
    "θˌɪʲeɪbuːdˈaɪiːn": "tjebudjˈɛn", "simˈe puʁ lə- kad": "simˈɛʁ puʁ lə- kad",
    "pɛʁsˈɔnz ɛ̃skʁˈit": "pɛʁsˈɔn ɛ̃skʁˈit", "deɡˈœ̃n a la- fˈɛt": "deɡˈœ̃ a la- fˈɛt",
    "kˈatʁvˈɛ̃tnˈœ": "kˈatʁvˈɛ̃nˈœ", "nonˈɑ̃t": "nɔnˈɑ̃t", "esɑ̃sʁˈi": "ɛsɑ̃sʁˈi",
    "libiskˈy": "libiskˈys", "vudʁˈɛz yn bwasˈɔ̃": "vudʁˈɛ yn bwasˈɔ̃",
    # Match the word readings in the professional scenarios. The engine
    # sometimes inserts a link before et or between a subject and verb.
    "ʃˈifʁz o komitˈe": "ʃˈifʁ o komitˈe", "ˈœʁz e yn ˈotʁ": "ˈœʁ e yn ˈotʁ",
    "tˈɛstz eʃw": "tˈɛst eʃˈu", "bˈoɡ": "bˈɔɡ",
    "dəmɑ̃dˈevuz yn oɡm": "dəmɑ̃dˈevu yn oɡm",
    "oʁjˈevuz yn plˈas": "oʁjˈevu yn plˈas", "puʁjˈevuz ɑ̃vwajˈe": "puʁjˈevu ɑ̃vwajˈe",
    "pʁevwajˈɔ̃z yn": "pʁevwajˈɔ̃ yn", "veʁifiʁˈɔ̃z a nuvˈo": "veʁifiʁˈɔ̃ a nuvˈo",
    # There is no liaison between pont and et in the two sets of
    # directions. Use the everyday unlinked reading of resterons à.
    "pˈɔ̃t e ": "pˈɔ̃ e ", "ʁɛstʁˈɔ̃z a lɛ̃teʁjˈœʁ": "ʁɛstʁˈɔ̃ a lɛ̃teʁjˈœʁ",
    # Festival conversations use everyday pronunciation. Avoid an inserted
    # /z/ at the end of the noun phrase or in the friend's short message.
    "klˈez o kafˈe": "klˈe o kafˈe", "tatˈɑ̃z isˈi": "tatˈɑ̃ isˈi",
    "sˈiz ˈœʁz oʒuʁ": "sˈiz ˈœʁ oʒuʁ", "dwˈavt ɑ̃k": "dwˈav ɑ̃k",
    "vˈɛ̃ ˈœʁ": "vˈɛ̃t ˈœʁ", "vuz e maʁˈi": "vu e maʁˈi",
    # French readings of regional names. Some otherwise switch to English.
    "wˈɪnstʌb": "vinʃtˈub", "kˈuːaɪnamˈan": "kwˈiɲ amˈan", "kuʒɛlˈɔpf": "kuɡəlˈɔpf",
    "flaməkyˈɛʃ": "flamkˈœʃ", "baɛkəˈɔf": "bɛkəˈɔf", "ʃnˈap": "ʃnˈaps",
    "ˈokoəniɡzbˈuʁ": "ˈo kœniɡsbˈuʁ", "kɛ̃pˈe": "kɛ̃pˈɛʁ",
    "ʃˈɑ̃elizˈe": "ʃˈɑ̃z elizˈe", "sˈɛ̃emiljˈɔ̃": "sˈɛ̃t emiljˈɔ̃",
    "deɡˈœ̃n isˈi": "deɡˈœ̃ isˈi", "kanlˈez a la- bulɑ̃ʒʁˈi": "kanlˈe a la- bulɑ̃ʒʁˈi",
    "ɹˈɪθm": "ʁˈitm", "dˈɒs": "dˈo", "mˈɑːkɪtɪŋ": "maʁketˈiŋ", "dʒˈʊəɹi": "ʒyʁˈi",
    "stˈeɪkfʁˈit": "stˈɛkfʁˈit", "ˈiːmeɪl": "imˈɛl", "stɹˈɛs": "stʁˈɛs",
    "nunˈuʁ": "nunˈuʁs", "kɔ̃tʁəzˈɛn": "kɔ̃tʁəsˈɑ̃s",
    # Read the two food nouns as in the word guide. Keep the unlinked
    # everyday pronunciation of je prends un in each shopping example.
    "fʁˈom": "fʁɔmˈɑ̃", "pˈɔʁk": "pˈɔʁ", "pʁˈɑ̃z œ̃": "pʁˈɑ̃ œ̃",
    "emanˈɑ̃": "emˈan", "divɛʁʒˈɑ̃": "divˈɛʁʒ", "kɔmˌɑ̃ alˈe": "kɔmˌɑ̃t alˈe",
}
FR_SINGLE = {
    # The SIWIS voice uses a short y before a vowel for the /ɥ/ glide.
    # Its literal IPA glide token drops the rounding in isolated words.
    # Word models from La Librairie. In these texts « se fier » is the
    # verb and « décident » and « jouent » are third-person plurals.
    "décident": "desˈid", "jouent": "ʒˈu.", "tient-elle": "tjˈɛ̃tˈɛl", "menthe": "mˈɑ̃t",
    "fier": "fjˈe", "varierais": "vaʁjəʁˈɛ", "aiguilles": "eɡyˈij.",
    "construit": "kɔ̃stʁyˈi", "clients": "klijˈɑ̃", "oubliée": "ublijˈe", "appuie": "apyˈi",
    "s’éteignent": "setˈɛɲ", "habituée": "abityˈe", "cliente": "klijˈɑ̃t", "plié": "plijˈe",
    "juin": "ʒyˈɛ̃", "attribuait": "atʁibyˈɛ", "conduit": "kɔ̃dyˈi",
    "brioche": "bʁijˈɔʃ", "reproduire": "ʁəpʁɔdyˈiʁ", "brioches": "bʁijˈɔʃ",
    "tuyaux": "tyijˈo", "soigneusement": "swaɲøzmˈɑ̃", "quatrième": "katʁijˈɛm",
    "l’huile": "lyˈil", "cuillère": "kyijˈɛʁ", "suivre": "syˈivʁ", "suivant": "syivˈɑ̃",
    # Match the broad vowel and retained schwa chosen for these isolated
    # forms. In a sentence, another speaker may legitimately reduce them.
    "dessine": "desˈin", "dessin": "desˈɛ̃", "essaie": "esˈe", "tomate": "tɔmˈat",
    "descend": "desˈɑ̃", "pose": "pˈoz", "oh": "ˈo.", "immeuble": "imˈœbl",
    "rochers": "ʁɔʃˈe", "promener": "pʁɔmnˈe", "proposes-tu": "pʁɔpˈoztˈy",
    "bloquées": "blɔkˈe", "adorait": "adɔʁˈɛ", "presses": "pʁˈes", "pousserait": "pusəʁˈɛ",
    "résolut": "ʁezɔlˈy", "proposa": "pʁɔpozˈa", "mobile": "mɔbˈil", "protesté": "pʁɔtɛstˈe",
    "photographie": "fɔtɔɡʁafˈi", "corriger": "kɔʁiʒˈe", "appela": "apəlˈa",
    "preuve": "pʁˈœv", "progressivement": "pʁɔɡʁesivmˈɑ̃", "enregistre": "ɑ̃ʁəʒˈistʁ",
    "saisit": "sezˈi", "d’olive": "dɔlˈiv", "dessine-t-elle": "desˈintˈɛl",
    "violoniste": "vjɔlɔnˈist", "mélodie": "melɔdˈi", "pâtisseries": "patisʁˈi",
    "canelés": "kanəlˈe", "numéroterait": "nymeʁɔtəʁˈɛ", "croquant": "kʁɔkˈɑ̃",
    "évoqua": "evɔkˈa", "organiserais-tu": "ɔʁɡanizəʁˈɛtˈy", "goûterais": "ɡutəʁˈɛ",
    "origine": "ɔʁiʒˈin", "aimerais-tu": "ɛməʁˈɛtˈy", "chercherais": "ʃɛʁʃəʁˈɛ",
    "qu’aimerais-tu": "kɛməʁˈɛtˈy", "raconterais-tu": "ʁakɔ̃təʁˈɛtˈy",
    "commencerais": "kɔmɑ̃səʁˈɛ", "changerais-tu": "ʃɑ̃ʒəʁˈɛtˈy",
    "révélerais": "ʁeveləʁˈɛ", "éviterais-tu": "evitəʁˈɛtˈy",
    "laisserais": "lɛsəʁˈɛ", "immobile": "imɔbˈil",
    # The rehearsal contrasts the /z/ after elles with an unlinked
    # pronoun. Keep the optional, more formal verb link out of this line.
    "elles arrivent à midi.": "ɛlz aʁˈiv a midˈi.",
    # For comparisons, use the French reading of parking and spell
    # the initials of SVP. Leave the full request unchanged in speech.
    # Space and stress the names individually so SMS keeps all vowels.
    "parking": "paʁkˈiŋ", "svp": "ˈɛs vˈe pˈe.", "vtt": "vˈe tˈe tˈe.",
    "lgv": "ˈɛl ʒˈe vˈe.", "sms": "ˈɛs ˈɛm ˈɛs.", "gps": "ʒˈe pˈe ˈɛs.",
    # In this voice, keeping the schwa separate avoids a one-syllable
    # dehors. Give the isolated verb a sentence boundary as well.
    "dehors": "də- ˈɔʁ.", "attendent": "atˈɑ̃d.",
    "elle attend dehors.": "ɛl atˈɑ̃ də- ˈɔʁ.",
    "elles attendent dehors.": "ɛlz atˈɑ̃d də- ˈɔʁ.",
    # The word guide leads with the verb fermer and the noun couvent.
    "ferment": "fˈɛʁm", "couvent": "kuvˈɑ̃",
    "paysage": "peizˈaʒ", "dessinent": "desˈin",
    # The short clips need an explicit end boundary. Without this cue
    # the voice may add a final hiss or drop the /t/ in ouverte.
    "s’il te plaît": "sil tə- plˈɛ.",
    "est ouverte": "ɛt uvˈɛʁt.", "est au-dessus": "ɛt odəsˈy.",
    "est exclu": "ɛt ɛksklˈy.", "est exigée": "ɛt ɛɡziʒˈe.",
    "coute": "kˈut", "sure": "sˈyʁ",
    "hans": "ˈans",
    "cimer": "simˈɛʁ",
    # The isolated /y/ sometimes gains a stray final /s/ in this voice.
    # Keep it distinct from affirmative plus. The voiced lead-in of a word
    # pair also needs enough stress to avoid an extra initial consonant.
    "plus": "plˈyː.", "plu": "plˈyː.", "ne … plus": "nə plˈyː.",
    "à peine": "ˈa pˈɛn.", "est parti": "ˈɛ paʁtˈi.",
    "depuis que": "dəpyˈi kə.", "un pain de campagne": "œ̃ pˈɛ̃ dˌə kɑ̃pˈaɲ.",
    "à plus !": "a plˈys!", "en plus": "ɑ̃ plˈys", "un peu plus": "œ̃ pø plˈys",
    "dites-m’en plus": "dit mɑ̃ plˈys", "éclaire plus": "eklˈɛʁ plˈys",
    "plus être": "plyz ˈɛtʁ", "plus en": "plyz ˈɑ̃", "plus utile": "plyz ytˈil",
    "échouent": "eʃˈu",
    "steward": "stiwˈaʁd", "répétions": "ʁepetjˈɔ̃", "quignon": "kiɲˈɔ̃",
    "vitæ": "vitˈe", "curriculum vitæ": "kyʁikylˈɔm vitˈe", "révolution": "ʁevɔlysjˈɔ̃",
    # In short isolated clips the model can swallow /z/ after /ʁ/
    # or a nasal vowel. Lengthen it to match the complete utterances.
    "plusieurs arrêts": "plyzjˌœʁzz aʁˈɛ", "certains habitants": "sɛʁtˈɛ̃zz abitˈɑ̃",
    "on y": "ɔ̃n ˈi", "vous y": "vuz ˈi", "sans y": "sɑ̃z ˈi",
    "au": "ˈo", "aux": "ˈo", "ou": "ˈu", "rythme": "ʁˈitmə", "la": "lˈa",
    "as": "ˈa", "vis": "vˈi", "y": "ˈi", "fils": "fˈis", "pays": "peˈi",
    "quai": "kˈɛ", "ces": "sˈe", "mon": "mˈɔ̃", "tous": "tˈus",
    "peuvent": "pˈœv", "jeune": "ʒˈœn", "euh": "ˈø", "votre": "vˈɔtʁ",
    "rose": "ʁˈoz", "chose": "ʃˈoz", "notre": "nˈɔtʁ", "plaisir": "plezˈiʁ",
    "bol": "bˈɔl", "vol": "vˈɔl", "dessert": "desˈɛʁ", "presque": "pʁˈɛsk",
    "expérimentions": "ɛkspeʁimɑ̃tjˈɔ̃",
}


# Avoid inserted consonants after verbs in the conversational grammar
# examples. Limit these readings to their actual context. The same sound
# sequences can represent required links in other phrases.
GRAMMAR_READINGS = {
    # The kite pickup. Keep the final /s/ of passes, omit extra /z/
    # after these verbs and the noun rendez-vous, and retain the links
    # in deux adresses and deux horaires.
    # Give the place vowel and the end of train enough time in this
    # voice to keep the boundary clear.
    "mon train arrive plus tôt. à quatre heures, au même endroit.": [("tʁˈɛ̃ aʁˈiv", "tʁˈɛ̃ː aʁˈiv")],
    "mon train arrive plus tard. à cinq heures, au même endroit.": [("tʁˈɛ̃ aʁˈiv", "tʁˈɛ̃ː aʁˈiv")],
    "je te le rapporte. on se retrouve où et à quelle heure ?": [("ʁətʁˈuv u e", "ʁətʁˈuv ˈu e")],
    "tu passes où ?": [("pˈasz ˈu", "pˈas ˈu")],
    "on a deux adresses différentes. je vais où ?": [("vˈɛz ˈu", "vˈɛ ˈu")],
    "il pleut ! rendez-vous au marché, à la même heure.": [("ʁɑ̃dˈevuz o", "ʁɑ̃dˈevu ˈo")],
    "le marché ferme. rendez-vous à la boulangerie, à la même heure.": [("ʁɑ̃dˈevuz a", "ʁɑ̃dˈevu a")],
    "j’ai ramené léo. ton cerf-volant rouge était dans ma voiture !": [("ʁamnˈe", "ʁamənˈe")],
    "ramené": [("ʁamnˈe", "ʁamənˈe")],
    # Pierre's conversations. Keep the n in on avait, the z in nous
    # attendent, dix heures and trois euros, and the ordinary verb stem
    # consonants. Avoid reading inflections as extra consonants.
    "moi, c’est lina. tu parles anglais ?": [("pˈaʁlz ɑ̃ɡl", "pˈaʁl ɑ̃ɡl")],
    "il est dix heures et demie. on avait rendez-vous à dix heures.": [
        ("ʁɑ̃dˈevuz a", "ʁɑ̃dˈevu a")],
    "un thé pour toi, alors. moi, j’aimerais un café.": [("ʒɛmʁˈɛz œ̃", "ʒɛmʁˈɛ œ̃")],
    "voilà, ça fait cinq euros en tout.": [("øʁˈoz ɑ̃", "øʁˈo ɑ̃")],
    "ils nous attendent à la bibliothèque, c’est ça ?": [("atˈɑ̃dt a", "atˈɑ̃d a")],
    "je vais au marché demain.": [("vˈɛz o", "vˈɛ o")],
    "demain, je vais à la bibliothèque.": [("vˈɛz a", "vˈɛ a")],
    # Luc's short stories use conversational readings. Omit optional links
    # consistently in the passage and excerpt. The z after manques is spurious.
    "tu me manques aussi.": [("mˈɑ̃kz os", "mˈɑ̃k os")],
    "triste mais heureux": [("mɛz øʁ", "mɛ øʁ")],
    "je suis triste parce que tu me manques. mais je suis aussi heureux.": [("syˌiz os", "syˌi os")],
    ("chère marie,\nje suis triste parce que tu me manques. mais je suis aussi heureux. "
     "nous sommes amis pour la vie. j'espère te voir bientôt.\nton ami, pierre"): [
        ("syˌiz os", "syˌi os"), ("sɔmz am", "sɔm am")],
    ("aujourd'hui, c'est samedi. je vais au marché. j'achète des pommes rouges. "
     "j'achète aussi du fromage. le fromage coûte cinq euros. merci, au revoir !"): [("vˈɛz o", "vˈɛ o")],
    ("je suis à la gare. le train arrive bientôt. j'ai mon billet et ma valise. "
     "le voyage dure deux heures. je regarde par la fenêtre. les champs sont verts et beaux."): [("syˌiz a", "syˌi a")],
    ("minou est un chat très curieux. il voit un papillon dans le jardin. le papillon est bleu. "
     "minou court après lui, mais il s'envole."): [("mɛz il", "mɛ il")],
    # Give the stop after saute enough time to be audible in this voice.
    "je saute parce qu’il y a de l’eau.": [("sˈot paʁs", "sˈot ppaʁs")],
    "je vais écrire un message avec le nom du téléphone utilisé.": [("vˈɛz ekʁ", "vˈɛ ekʁ")],
    "qu'est-ce que tu fais aujourd'hui ?": [("fˈɛz oʒuʁ", "fˈɛ oʒuʁ")],
    "retrouvons-nous à l’entrée du parc à sept heures.": [("nuz a lɑ̃", "nu a lɑ̃")],
    "où iriez-vous et pourquoi ?": [("iʁjˈevuz e", "iʁjˈevu e")],
    "je prends une pomme.": [("pʁˈɑ̃z yn", "pʁˈɑ̃ yn")],
    "je voudrais une pomme. la pomme est pour ma sœur.": [("vudʁˈɛz yn", "vudʁˈɛ yn")],
    "nous mangeons ici.": [("mɑ̃ʒˈɔ̃z", "mɑ̃ʒˈɔ̃")],
    "nous travaillons ensemble.": [("tʁavajˈɔ̃z", "tʁavajˈɔ̃")],
    "nous mangeons ensemble.": [("mɑ̃ʒˈɔ̃z", "mɑ̃ʒˈɔ̃")],
    "ils mangent ici.": [("mˈɑ̃ʒt", "mˈɑ̃ʒ")],
    "nous mangeons à huit heures. tu manges ici aussi ?": [("mɑ̃ʒˈɔ̃z", "mɑ̃ʒˈɔ̃"), ("mˈɑ̃ʒz", "mˈɑ̃ʒ")],
    "avez-vous un billet ?": [("avˈevuz œ̃", "avˈevu œ̃")],
}


# Each entry has an exact spelling AND a phoneme suffix. A blanket change
# from /z e/ or /t e/ would also silence part of française or baguette.
BEFORE_ET = {
    "frères": "fʁˈɛʁz",
    "cafés": "kafˈez", "annexes": "anˈɛksz", "heures": "ˈœʁz",
    "jours": "ʒˈuʁz", "conscients": "kɔ̃sjˈɑ̃z", "salaires": "salˈɛʁz",
    "mots": "mˈoz", "arrivent": "aʁˈivt", "minutes": "minˈytz",
    "chiffres": "ʃˈifʁz", "fois": "fwˈaz", "carottes": "kaʁˈɔtz",
    "bordeaux": "bɔʁdˈoz", "couleurs": "kulˈœʁz", "fruits": "fʁyˈiz",
    "crémeux": "kʁemˈøz", "degrés": "dəɡʁˈez", "lait": "lˈɛt",
    "verts": "vˈɛʁz", "pommes": "pˈɔmz",
}


# These dialogues use the informal, unlinked version after tu + verb.
# Leave the lexical /z/ in « organises » alone. SIWIS needs both of the
# phonemizer's z tokens to sustain the fricative before « un dîner ».
TU_VERBS = re.compile(
    r"\bty (abˈit|vwˈa|a|aʁˈiv|paʁ|ʁekypˈɛʁ|ʃˈɛʁʃ|vjˈɛ̃|dwˈa|tjˈɛ̃|"
    r"tʁˈuv|vˈa|ɛ|səʁˈa|avˈɛ|iʁˈa|alˈɛ|ɛɡzaʒˈɛʁ)z(?= )"
)


def connected_speech(text, value):
    # The correction models use the optional link in pas à/au and
    # mais à/au. Attach the consonant to the following syllable to
    # keep /z/ distinct before a vowel in this voice.
    if text.lower().startswith(("à ", "au ")) and ", pas " in text.lower():
        value = value.replace("paz ", "pa z").replace("mɛz ", "mɛ z")
    for word in re.findall(r"\b(\w+)\s+et\b", text.lower()):
        ending = BEFORE_ET.get(word)
        if ending:
            value = re.sub(r"(?<!\S)" + re.escape(ending) + r"(?= [ˈˌ]?e(?:\s|$))", ending[:-1], value)
    # Two elisions in d’aujourd’hui can trigger an English guess. Keep
    # the same French ui as in aujourd’hui and the n in on était. In this
    # message the speaker doesn't use the optional t before au bord.
    if "d'aujourd'hui" in text.lower().replace("’", "'"):
        value = value.replace("dˈɔːdʒədhjˌuːi", "doʒuʁdyˈi")
    if text.lower().startswith("hier, on était au bord de la seine."):
        value = value.replace("ɔ̃n etˈɛt o bˈɔʁ", "ɔ̃n etˈɛ o bˈɔʁ")
    # The short possessive example already contains this link. In a
    # complete sentence the phonemizer can switch to the noun for "sound".
    value = value.replace("sˈɔ̃ ɛ̃tɑ̃sjˈɔ̃", "sˈɔ̃n ɛ̃tɑ̃sjˈɔ̃")
    value = TU_VERBS.sub(r"ty \1", value)
    # Keep two separate vowels audible in the short examples.
    if text.lower() == "tu as un billet.":
        value = value.replace("ty a œ̃", "tˌy ˈa œ̃")
    if text.lower() == "explorer les fruits et légumes":
        value = value.replace("fʁyˈi e leɡ", "fʁyˈi ˈe leɡ")
    if "tu lis un mot" in text.lower():
        value = value.replace("ty lˈiʲ œ̃", "ty lˈi ˈœ̃")
    # Here « bon » is a voucher (noun). Its n doesn't link to the verb.
    if text.lower().startswith("le bon est valable"):
        value = value.replace("bˈɔ̃n ɛ val", "bˈɔ̃ ˈɛ val").replace("mwˌa dɑ̃", "mwˈa dɑ̃")
    return value.replace("otoʁizasjˈɔ̃z aʁˈiv", "otoʁizasjˈɔ̃ aʁˈiv")


def french_reading(text, phonemes):
    if text.lower() in FR_SINGLE:
        return list(FR_SINGLE[text.lower()])
    value = "".join(phonemes)
    # Each travel note contains two sentences. Keep the initials clear
    # in either order, with the original question and statement pauses.
    if "VTT" in text and "TGV" in text:
        value = value.replace("vˌetˌetˈe", "vˈe tˈe tˈe").replace("tˌeʒˌevˈe", "tˈe ʒˈe vˈe")
    for source, target in GRAMMAR_READINGS.get(text.lower(), ()):
        value = value.replace(source, target)
    for source, target in FR_SOUNDS.items():
        value = value.replace(source, target)
    # Keep substitutions local to these words and sentences. The adjective
    # fier, the noun menthe, and the conjugated verb jouent can fool the voice.
    if "menthe" in text.lower():
        value = value.replace("mˈɛnð", "mˈɑ̃t")
    if "se fier" in text.lower():
        value = value.replace("sə- fjˈeʁ", "sə- fjˈe")
    if "jouent" in text.lower():
        value = re.sub(r"(?<!\S)ʒw(?= |$)", "ʒˈu", value)
    if "décident" in text.lower():
        value = value.replace("desidˈɑ̃", "desˈid")
    if "tient-elle" in text.lower():
        value = value.replace("tjˈɛ̃ɛl", "tjˈɛ̃tɛl")
    if "varierais" in text.lower():
        value = value.replace("vaʁiʁˈɛ", "vaʁjəʁˈɛ")
    if "s’éteignent" in text.lower():
        value = value.replace("setˈɛnj", "setˈɛɲ")
    # Nounours ends in one /s/ even before est. The voice can add a
    # spurious /z/ here and the spelling rule above supplies the /s/.
    value = re.sub(r"nunˈuʁs+z?(?= ɛ\b)", "nunˈuʁs", value)
    # The final c of convainc is silent. The infinitive convaincre
    # keeps both consonants in /kʁ/.
    value = re.sub(r"kɔ̃vˈɛ̃k(?=$|[ .,!?])", "kɔ̃vˈɛ̃", value)
    # A sentence-final plus can be affirmative or negative in this course.
    if text.lower().endswith("raz"):
        value = value.replace("ʁˈaz", "ʁˈa")
    if re.search(r"(en plus|un peu plus|éclaire plus|dites-m'en plus)\b", text, flags=re.I):
        value = re.sub(r"plˈy(?=[.,!])", "plˈys", value)
    return list(connected_speech(text, value))
