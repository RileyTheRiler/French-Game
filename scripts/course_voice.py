"""Generate French and Spanish teaching examples entirely offline. See docs/SPEECH.md."""
import json
import re
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
from piper.config import PiperConfig
from piper.voice import PiperVoice

if __package__:
    from .spanish_reading import spanish_reading
else:
    from spanish_reading import spanish_reading


class CourseVoice:
    """Synthesize a teaching clip with the language and pace used in the course."""

    def __init__(self, model_path: Path, lang: str, speaker=None):
        ort.disable_telemetry_events()
        config = PiperConfig.from_dict(json.loads(Path(str(model_path) + ".json").read_text()))
        self.lang = lang
        self.speaker = None
        if config.num_speakers > 1:
            if speaker not in config.speaker_id_map:
                raise ValueError(f"Choose one of {list(config.speaker_id_map)}")
            self.speaker = config.speaker_id_map[speaker]
        config.espeak_voice = "es-419" if lang == "es" else "fr"
        self.length_scale = 1.12 if lang == "es" else 1.09
        self.lead = 0.026 if lang == "es" else 0.036
        self.rate = config.sample_rate

        # Very short utterances can lose their first sound at a cold start.
        # Give the speaker a short lead-in, then remove it. Expose the Piper
        # duration prediction in memory so the cut follows the actual pause
        # in each take. Model weights and files are left untouched.
        model = onnx.load(model_path)
        duration, = [n.output[0] for n in model.graph.node if n.op_type == "Ceil"]
        model.graph.output.append(
            onnx.helper.make_tensor_value_info(duration, onnx.TensorProto.FLOAT, [1, 1, None])
        )
        opts = ort.SessionOptions()
        opts.intra_op_num_threads = 1
        opts.inter_op_num_threads = 1
        session = ort.InferenceSession(
            model.SerializeToString(), sess_options=opts, providers=["CPUExecutionProvider"]
        )
        self.voice = PiperVoice(session=session, config=config)
        self.prefix = list("sˈi. " if lang == "es" else "wˈi. ")
        self.vowel_prefix = list("ˈɛsto ˈes. " if lang == "es" else "lə- mˈo. ")

    def _sentence(self, phonemes, short_vowel):
        # A longer carrier stabilises very short, vowel-initial utterances.
        prefix = self.vowel_prefix if short_vowel else self.prefix
        pace = self.length_scale
        if short_vowel:
            pace = 1.23 if self.lang == "es" and len(phonemes) <= 3 else 1.12
        # Exclude the end-of-utterance symbol, absent between cue and word.
        boundary = len(self.voice.phonemes_to_ids(prefix)) - 1
        unknown = set(phonemes).difference(self.voice.config.phoneme_id_map)
        if unknown:
            raise ValueError(f"Unknown {self.lang} phonemes: {unknown}")
        ids = self.voice.phonemes_to_ids(prefix + phonemes)
        inputs = {
            "input": np.array([ids], dtype=np.int64),
            "input_lengths": np.array([len(ids)], dtype=np.int64),
            "scales": np.array([0.4, pace, 0.32], dtype=np.float32),
        }
        if self.speaker is not None:
            inputs["sid"] = np.array([self.speaker], dtype=np.int64)
        audio, durations = self.voice.session.run(None, inputs)
        audio = audio.reshape(-1)
        frames = durations.reshape(-1).astype(int)
        if len(frames) != len(ids) or len(audio) != frames.sum() * 256:
            raise ValueError("Unexpected alignment in the speech model")
        first = max(0, int(frames[:boundary].sum() * 256 - self.rate * self.lead))
        samples = audio[first:].copy()
        ramp = min(len(samples), int(self.rate * 0.004))
        samples[:ramp] *= np.linspace(0, 1, ramp)
        return samples

    def verify_links(self, pairs):
        """Check phoneme input at every linked boundary in the French catalog."""
        for text, sound in pairs:
            first_sentence, = self.voice.phonemize(text)
            groups = "".join(french_reading(text, first_sentence)).split()
            if len(groups) < 2 or not (groups[0].endswith(sound) or groups[1].startswith(sound)):
                raise ValueError(f"Missing linking /{sound}/ in {text!r}: {groups}")

    def render(self, text):
        parts = []
        for sentence in self.voice.phonemize(text):
            if parts:
                parts.append(np.zeros(int(self.rate * 0.17), dtype=np.float32))
            long_cue = short_vowel_word(self.lang, text)
            if self.lang == "fr":
                sentence = french_reading(text, sentence)
            else:
                sentence, extend = spanish_reading(text, sentence, primary=self.speaker is None)
                long_cue = long_cue or extend
            parts.append(self._sentence(sentence, long_cue))
        if not parts:
            raise ValueError(f"No audio for {text}")
        return np.concatenate(parts), self.rate


def short_vowel_word(lang, text):
    if lang == "fr" and text.lower() in {"est ouverte", "est au-dessus", "est exclu", "est exigée"}:
        return True
    if not text.isalpha() or len(text) > 6:
        return False
    word = text.lower()
    if lang == "fr":
        return word[0] in "aàâæeéèêëiîïoôœuùûüyh" or word in {"rythme", "la"}
    return word[0] in "aeiouáéíóúh" or word == "y"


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
    # The short clips need an explicit end boundary. Without this cue
    # the voice may add a final hiss or drop the /t/ in ouverte.
    "est ouverte": "ɛt uvˈɛʁt.", "est au-dessus": "ɛt odəsˈy.",
    "est exclu": "ɛt ɛksklˈy.", "est exigée": "ɛt ɛɡziʒˈe.",
    "coute": "kˈut", "sure": "sˈyʁ",
    "hans": "ˈans",
    "cimer": "simˈɛʁ",
    "à plus !": "a plˈys!", "en plus": "ɑ̃ plˈys", "un peu plus": "œ̃ pø plˈys",
    "dites-m’en plus": "dit mɑ̃ plˈys", "éclaire plus": "eklˈɛʁ plˈys",
    "plus être": "plyz ˈɛtʁ", "plus en": "plyz ˈɑ̃", "plus utile": "plyz ytˈil",
    "échouent": "eʃˈu",
    "steward": "stiwˈaʁd", "répétions": "ʁepetjˈɔ̃", "quignon": "kiɲˈɔ̃",
    "vitæ": "vitˈe", "curriculum vitæ": "kyʁikylˈɔm vitˈe", "révolution": "ʁevɔlysjˈɔ̃",
    "on y": "ɔ̃n ˈi", "vous y": "vuz ˈi",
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


def french_reading(text, phonemes):
    if text.lower() in FR_SINGLE:
        return list(FR_SINGLE[text.lower()])
    value = "".join(phonemes)
    for source, target in GRAMMAR_READINGS.get(text.lower(), ()):
        value = value.replace(source, target)
    for source, target in FR_SOUNDS.items():
        value = value.replace(source, target)
    # The final c of convainc is silent. The infinitive convaincre
    # keeps both consonants in /kʁ/.
    value = re.sub(r"kɔ̃vˈɛ̃k(?=$|[ .,!?])", "kɔ̃vˈɛ̃", value)
    # A sentence-final plus can be affirmative or negative in this course.
    if text.lower().endswith("raz"):
        value = value.replace("ʁˈaz", "ʁˈa")
    if re.search(r"(en plus|un peu plus|éclaire plus|dites-m'en plus)\b", text, flags=re.I):
        value = re.sub(r"plˈy(?=[.,!])", "plˈys", value)
    return list(value)
