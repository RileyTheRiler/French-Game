"""Optional local audio integrity check with miniaudio and NumPy."""
import json
import sys
from pathlib import Path
import numpy as np
import miniaudio

def audit(lang, suffix):
    catalog = json.loads(Path(f"src/learning/data/{lang}-{suffix}.json").read_text())
    blobs = [(Path("public/speech") / filename).read_bytes() for filename in catalog["files"]]
    seconds = []
    for text, (index, offset, size) in catalog["clips"].items():
        clip = blobs[index][offset:offset+size]
        audio = miniaudio.decode(clip, output_format=miniaudio.SampleFormat.FLOAT32, nchannels=1, sample_rate=22050)
        samples = np.asarray(audio.samples)
        duration = len(samples)/22050
        assert np.isfinite(samples).all() and len(samples)>0, text
        assert np.max(np.abs(samples))>.02 and np.sqrt(np.mean(samples**2))>.003, text
        if duration<.145 or duration>max(2.8,len(text)*.29):
            print("Check duration", round(duration,2),text[:60])
        seconds.append(duration)
    print(lang, suffix, len(seconds), "clips decoded,", round(sum(seconds)/60,2), "minutes of audio")

for language in sys.argv[1:] or ("fr", "es"):
    for pack_type in ("speech", "contrasts"):
        audit(language, pack_type)
