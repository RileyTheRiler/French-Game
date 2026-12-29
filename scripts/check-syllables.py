"""Editorial check of the Spanish vowel hints. See docs/SPEECH.md.

This compares written syllable boundaries, without trying to decide
which realisations a speaker should use or how a learner performed.
"""
import json
import subprocess
from pathlib import Path

import silabeador


def main():
    query = r"""
        import { analyzeWord } from './src/pronunciation/analyze.js';
        import speech from './src/learning/data/es-speech.json' with { type: 'json' };
        const words=Object.keys(speech.clips).filter(w=>/^\p{L}+$/u.test(w));
        console.log(JSON.stringify(words.map(w=>[w, analyzeWord(w,'es').vowels?.syllables])));
    """
    result = subprocess.run(
        ["node", "--input-type=module", "-e", query],
        cwd=Path(__file__).resolve().parents[1], check=True, text=True, capture_output=True
    )
    words = json.loads(result.stdout)
    hints = variable = differences = 0
    for word, shown in words:
        regular, exceptions = (
            silabeador.Syllabification(word, exceptions=level, tl=True, multiword=False).syllables
            for level in (0, 1)
        )
        variable += regular != exceptions
        if shown:
            hints += 1
            if shown != regular or shown != exceptions:
                print("Review", word, "·".join(shown), "·".join(regular), "·".join(exceptions))
                differences += 1
    print(len(words), "course words,", variable, "reference disagreements,",
          hints, "hints,", differences, "hints to review")


if __name__ == "__main__":
    main()
