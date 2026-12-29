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
parser.add_argument("--pack-like", type=Path, help="Retain pack boundaries from an earlier catalog index")
parser.add_argument("--contrasts", action="store_true", help="Render the second voice for sound pairs and dialogue")
args = parser.parse_args()
if args.pack_like and not args.pack:
    parser.error("--pack-like requires --pack")
root, lang = args.path, args.language
if args.contrasts:
    model_name = {"fr": "fr_FR-upmc-medium", "es": "es_ES-sharvard-medium"}[lang]
    voice_cache = "es-sharvard-f-1" if lang == "es" else "fr-upmc-pierre-2"
else:
    model_name = {"fr": "fr_FR-siwis-medium", "es": "es_ES-davefx-medium"}[lang]
    voice_cache = "es-davefx-latam-3" if lang == "es" else "fr-siwis-3"
cache = root / "clips" / voice_cache
cache.mkdir(exist_ok=True, parents=True)
catalog = lang + ("-contrasts" if args.contrasts else "") + ".json"
lines = json.loads((root / catalog).read_text())[:args.limit]


def spoken_text(text):
    # The festival accepts both spellings of the same character's name.
    # Use one take so that eSpeak doesn't move the stress to the final e.
    if lang == "es" and text in {"Alex", "Me llamo Alex y vivo aquí."}:
        return text.replace("Alex", "Álex")
    return text


def cache_path(text):
    text = spoken_text(text)
    return cache / (hashlib.sha256(text.encode()).hexdigest() + ".mp3")


def make_voice(model_dir):
    from course_voice import CourseVoice
    speaker = {"fr": "pierre", "es": "F"}[lang] if args.contrasts else None
    voice = CourseVoice(model_dir / (model_name + ".onnx"), lang, speaker)
    if args.contrasts and lang == "es":
        voice.length_scale = 1.10
    if args.contrasts and lang == "fr":
        # Keep the short French syllables and their first consonants clear.
        default_prefix = voice.prefix
        def french_second(text):
            # The two longer lines need a different carrier and a little
            # more time to separate Pierre and thé from adjacent words.
            careful = text in {"Je m’appelle Pierre.", "Je préfère le thé au café."}
            voice.prefix = default_prefix if careful else voice.vowel_prefix
            voice.length_scale = 1.21 if careful else 1.17
            voice.lead = 0.016 if careful else 0.008
            return voice.render(text)
        return french_second
    if lang == "fr" and not args.contrasts:
        voice.verify_links(json.loads((root / "fr-links.json").read_text()))
    return voice.render


def render():
    generate = make_voice(root / ("vits-piper-" + model_name))
    start = time.time()
    for index, text in enumerate(lines):
        target = cache_path(text)
        if target.exists():
            continue
        samples, rate = generate(spoken_text(text))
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
    starts = set()
    existing = 0
    if args.pack_like:
        # A small re-recording near the beginning would otherwise shift
        # every subsequent pack. Keep later boundaries even when one
        # group grows enough to split. Start additions in a new pack so
        # devices that have the last pack can keep it through an update.
        previous = json.loads(args.pack_like.read_text())["clips"]
        if list(previous) != [line.lower() for line in lines[:len(previous)]]:
            parser.error("The previous catalog must be an exact prefix of the new one")
        existing = len(previous)
        starts = {n for n, (_, offset, _) in enumerate(previous.values()) if offset == 0}
        starts.add(existing)
    for n, text in enumerate(lines):
        data = cache_path(text).read_bytes()
        if n == 80 and not args.contrasts:  # eight nursery prompts, 24 listening texts and 48 model utterances
            core = len(blobs)
        # New groups target 512 kB. Reserve the small margin up to
        # 512 KiB for changing the duration of an existing recording.
        limit = 512 * 1024 if n < existing else 512000
        if not blobs or n in starts or (n==80 and not args.contrasts) or len(blobs[-1])+len(data)>limit:
            blobs.append(bytearray())
        lookup[text.lower()] = [len(blobs)-1,len(blobs[-1]),len(data)]
        blobs[-1].extend(data)
    names = []
    for blob in blobs:
        name = lang + "-" + hashlib.sha256(blob).hexdigest()[:12] + ".bin"
        names.append(name)
        (out / name).write_bytes(blob)
    index = {"files": names, "core": core or len(names), "bytes": sum(map(len,blobs)), "clips": lookup}
    filename = lang + "-speech.json"
    if args.contrasts:
        index["core"] = 0
        filename = catalog
    (Path("src/learning/data") / filename).write_text(
        json.dumps(index,ensure_ascii=False,indent=None,separators=(",",":"))+"\n")
    print(lang, len(lookup), "entries", len(blobs), "packs", sum(map(len,blobs)), "bytes")


if args.pack:
    pack()
else:
    render()
