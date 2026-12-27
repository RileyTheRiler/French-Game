# LingoLift speech

## What runs in the browser

The offline app includes the eight first-word prompts, 24 listening passages and 48 short speaking models per language. Together the starter packs are about 2.9 MB. The other clips are cached when played. On Sounds, Save audio keeps the selected language’s complete collection in browser storage. Clearing site data or storage eviction can remove these downloads.

The app chooses the clip by language and normalised text. The packs are concatenated complete MP3 files. Each index entry holds a pack number, starting byte and length. The browser slices a single MP3 into a temporary object URL, preserving pitch for the slower speed. Unlisted words and uncached material can fall back to browser speech synthesis. Browser speech services depend on the system, accent, and voice settings, and some may require a connection.

Local recording uses a short in-memory MediaRecorder stream. Stopping, cancelling, changing activities and leaving a recording exercise close the track. The app never sends these recordings to a server and never grades the learner by matching a waveform. Microphone access is optional. Recordings and learner-written answers are excluded from the generation catalog.

Optional browser dictation is a separate action. If available, the browser may use a remote speech service when the learner explicitly requests transcription. The result is displayed for comparison and is never treated as a precise assessment of individual sounds or spoken proficiency.

## Sources

[Speech credits](../public/speech-credits.txt) are shipped with the app. The SIWIS French dataset is credited under CC BY 4.0 and the Ald Spanish dataset is listed under the Unlicense in their supplied model cards. These clips are generated from original lessons. The model archives and tools are build aids and are not part of the deployed app.

Use the [sherpa-onnx speech model release](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models). SHA-256 values identify the archives used for this edition.

| Archive | SHA-256 |
| --- | --- |
| `vits-piper-fr_FR-siwis-medium.tar.bz2` | `375909aa30842b3a4efa10b1beb1d761af792960ae6873b4d53889f96c66195b` |
| `vits-piper-es_MX-ald-medium.tar.bz2` | `c60cf7bc853eb01a875fba0756523fecf9d9f46c763b19785d223fc981fb4fb6` |

## Refreshing audio after course edits

Routine builds use the checked-in audio. To update the catalog, set `VOICES` to a directory outside the repository holding the extracted model folders including their own espeak-ng data directories. Use a separate Python environment with NumPy, sherpa-onnx 1.12.40, lameenc 1.9.0 and miniaudio 1.61. From the repository root, run the following.

```sh
node scripts/speech-catalog.mjs "$VOICES"
for lang in fr es
do
  python scripts/render-speech.py "$VOICES" "$lang"
  python scripts/render-speech.py "$VOICES" "$lang" --pack
done
python scripts/audit-speech.py
npm test -- src/learning/speech.test.js
npm run build
npm run test:offline
```

The renderer caches takes by spoken string under `$VOICES/clips`. Use a new cache when changing a model or generation settings. The neural generator can vary between renders. Confirm the catalog and generated pack filenames agree, review unexpected durations, listen to any changed content, and retire superseded files only after validating new packs. Keep the first 80 entries in each catalog reserved for the starter material.

Decoded duration and non-silence checks guard against corrupt files. They cannot verify articulation, prosody or word sense. The IPA teaching model and a synthetic speaker may differ, especially on homographs, e caduc, liaison, proper names and loanwords.
