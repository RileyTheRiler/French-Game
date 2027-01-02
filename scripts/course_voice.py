"""Generate French and Spanish teaching examples entirely offline. See docs/SPEECH.md."""
import json
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
from piper.config import PiperConfig
from piper.voice import PiperVoice

if __package__:
    from .french_reading import french_reading
    from .spanish_reading import spanish_reading
else:
    from french_reading import french_reading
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
    # A longer carrier also avoids a spurious consonant at the start
    # of attendent and keeps the vowel of ferment clear.
    if lang == "fr" and text.lower() in {
        "est ouverte", "est au-dessus", "est exclu", "est exigée", "attendent", "ferment", "habituée", "aiguilles"
    }:
        return True
    if not text.isalpha() or len(text) > 6:
        return False
    word = text.lower()
    if lang == "fr":
        return word[0] in "aàâæeéèêëiîïoôœuùûüyh" or word in {"rythme", "la"}
    return word[0] in "aeiouáéíóúh" or word == "y"
