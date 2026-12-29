"""Voice-specific synthesis input. The learner-facing IPA stays in spanish.js."""
import re

HIATUS = re.compile(r"ˈiʲ(?=[aeo])")
WRITTEN_HIATUS = re.compile(r"í[aeo]", re.IGNORECASE)
GLIDE = re.compile(r"([rlɾ])iʲ(?=[ˈˌ]?[aeoɛ])")
# After a liquid, this voice can also turn unstressed i into a stop.
# Lengthen the trill or l slightly before the glide. Keep a single tap.
BEFORE_GLIDE = {"r": "ɾrj", "l": "llj", "ɾ": "ɾj"}

# A longer lead-in and a sentence ending keep the initial and final
# consonants clear on short, isolated recordings. Repeated phone symbols
# adjust the duration in this voice model only.
ISOLATED = {
    # In bilingüe the stress falls on lin. The ü is the on-glide /w/.
    "bilingüe": ("bˌiliŋɡˈue", "bilˈiŋɡwe"),
    "la guitarra": ("la ɣitˈara", "la ɡitˈara"),
    "gira": ("xˈiɾa", "xxˈiɾa"),
    "giro": ("xˈiɾo", "xxˈiɾo"),
    "ley": ("lˈeɪ", "lˈei"),
    "la ley": ("la lˈeɪ", "la lˈei"),
    "litote": ("litˈote", "llitˈote"),
    "litotes": ("litˈotes", "llitˈotes"),
    "río": ("rˈio", "ɾrˈio"),
    "fríos": ("fɾˈios", "fɾˈiˌos"),
    "doctor": ("doktˈoɾ", "dokktˈoɾ"),
    "ganaría": ("ɡˌanaɾˈia", "ɡɣˌanaɾˈia"),
    "garantías": ("ɡˌaɾantˈias", "ɡɣˌaɾantˈias"),
    "gustaría": ("ɡˌustaɾˈia", "ɡɡˌustaɾˈia"),
    "gustarían": ("ɡˌustaɾˈian", "ɡɡˌustaɾˈian"),
    "propugnar": ("pɾˌopuɡnˈaɾ", "pɾˌopuɡɡnˈaɾ"),
    "intercambiar": ("ˌinteɾkambjˈaɾ", "ˌinteɾɾkambjˈaɾ"),
}
# A slight pitch rise at the end keeps the two vowels audible together.
# These are synthesis cues for the davefx voice. The same words in a
# complete sentence already have natural phrasing and keep their melody.
RISING_Y = {"hoy", "voy", "soy", "doy", "estoy", "muy", "el tiempo de hoy"}

# In the bakery order a longer carrier also keeps Una clear at the onset.
LONG_CUE = {"coro", "corro", "criterio", "habilidad", "una manzana y un bolillo, por favor."} | ISOLATED.keys()


def spanish_reading(text, phonemes, primary):
    """Return the model input and whether the longer carrier should be used."""
    # The x of Oaxaca is /x/, as in México. The borrowed word marketing
    # does not follow the usual written stress rule.
    value = "".join(phonemes).replace("ˌoaksˈaka", "ˌoaxˈaka").replace("maɾkˈetiŋ", "mˈaɾketiŋ")
    if not primary:
        return list(value), False

    # eSpeak adds a palatalisation marker between stressed /i/ and a
    # following open vowel. The davefx voice can render it as a consonant.
    # Preserve both vowels and their stress, as in vía and desafío.
    if WRITTEN_HIATUS.search(text):
        value = HIATUS.sub("ˈi", value)

    # A final i can have the same marker before the first vowel of
    # another word. The primary voice inserts a stop in mi osito and
    # aquí está. Keep the two words, stress and vowels, dropping just
    # the marker. Never change i to the glide in the following rule.
    value = value.replace("iʲ ", "i ")

    # In barrio, cliente and abrieron, i is a glide. The same spelling
    # adjustment would be wrong across a word boundary, as in mi amiga.
    glide = GLIDE.search(value)
    if glide:
        value = value.replace("ðɾiʲo", "ðɾio")  # vidrio
        value = GLIDE.sub(lambda m: BEFORE_GLIDE[m[1]], value)
    word = text.lower()
    if word in RISING_Y:
        return list(value + "?"), True
    # This voice can shorten the trill in corro to a tap or a stop.
    # Hold the trill for longer, preserving the single tap in coro.
    if re.search(r"\bcorro\b", word):
        value = value.replace("kˈoro", "kˈorro")
    long_cue = word in LONG_CUE or bool(word.isalpha() and (glide or WRITTEN_HIATUS.search(word)))
    if word in ISOLATED:
        original, adjusted = ISOLATED[word]
        if value == original:
            value = adjusted
    if long_cue and not value.endswith("."):
        value += "."
    return list(value), long_cue
