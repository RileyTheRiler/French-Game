"""Render the speech catalog locally. See docs/SPEECH.md for provenance and commands."""
import argparse
import json
import hashlib
import time
from pathlib import Path
import numpy as np
import lameenc

parser = argparse.ArgumentParser()
parser.add_argument("path", type=Path, help="Local directory with the extracted models and catalogs")
parser.add_argument("language", choices=["fr", "es"])
parser.add_argument("--limit", type=int)
parser.add_argument("--pack", action="store_true")
args = parser.parse_args()
root, lang = args.path, args.language
cache = root / "clips" / ("es-davefx-latam-2" if lang == "es" else "fr-siwis-3")
cache.mkdir(exist_ok=True, parents=True)
lines = json.loads((root / (lang + ".json")).read_text())[:args.limit]
model_name = {"fr": "fr_FR-siwis-medium", "es": "es_ES-davefx-medium"}[lang]


def cache_path(text):
    return cache / (hashlib.sha256(text.encode()).hexdigest() + ".mp3")


def make_voice(model_dir):
    from course_voice import CourseVoice
    voice = CourseVoice(model_dir / (model_name + ".onnx"), lang)
    if lang == "fr":
        voice.verify_links(json.loads((root / "fr-links.json").read_text()))
    return voice.render


def render():
    generate = make_voice(root / ("vits-piper-" + model_name))
    start = time.time()
    for index, text in enumerate(lines):
        target = cache_path(text)
        if target.exists():
            continue
        samples, rate = generate(text)
        if not samples.size or not np.all(np.isfinite(samples)) or np.max(np.abs(samples)) < 0.01:
            print("Skipped empty clip",text,flush=True)
            continue
        indices = np.flatnonzero(np.abs(samples) > 0.006)
        samples = samples[max(0,indices[0]-int(0.08*rate)):indices[-1]+int(0.12*rate)]
        if len(samples) < 0.09*rate:
            print("Check short clip",text,len(samples)/rate,flush=True)
        peak = np.max(np.abs(samples))
        pcm = (samples * (30500 / peak)).astype("<i2")
        encoder = lameenc.Encoder()
        encoder.set_bit_rate(40)
        encoder.set_in_sample_rate(rate)
        encoder.set_channels(1)
        encoder.set_quality(2)
        target.write_bytes(encoder.encode(pcm.tobytes()) + encoder.flush())
        if index%100==0:
            print(lang,index,round(time.time()-start,2),round(len(samples)/rate,2),text[:34],flush=True)


def pack():
    out = Path("public") / "speech"
    out.mkdir(exist_ok=True, parents=True)
    lookup, blobs = {}, []
    core = 0
    for n, text in enumerate(lines):
        data = cache_path(text).read_bytes()
        if n == 80:  # eight nursery prompts, 24 listening texts and 48 model utterances
            core = len(blobs)
        if not blobs or n==80 or len(blobs[-1])+len(data)>512000:
            blobs.append(bytearray())
        lookup[text.lower()] = [len(blobs)-1,len(blobs[-1]),len(data)]
        blobs[-1].extend(data)
    names = []
    for blob in blobs:
        name = lang + "-" + hashlib.sha256(blob).hexdigest()[:12] + ".bin"
        names.append(name)
        (out / name).write_bytes(blob)
    index = {"files": names, "core": core or len(names), "bytes": sum(map(len,blobs)), "clips": lookup}
    (Path("src/learning/data") / (lang+"-speech.json")).write_text(
        json.dumps(index,ensure_ascii=False,indent=None,separators=(",",":"))+"\n")
    print(lang, len(lookup), "entries", len(blobs), "packs", sum(map(len,blobs)), "bytes")


if args.pack:
    pack()
else:
    render()
