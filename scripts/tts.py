"""Speaks [text, filename] pairs from stdin with a Piper voice, as small MP3s."""
import glob
import json
import os
import subprocess
import sys
import tempfile

import sherpa_onnx
import soundfile

model, out = sys.argv[1], sys.argv[2]
tts = sherpa_onnx.OfflineTts(
    sherpa_onnx.OfflineTtsConfig(
        model=sherpa_onnx.OfflineTtsModelConfig(
            vits=sherpa_onnx.OfflineTtsVitsModelConfig(
                model=glob.glob(os.path.join(model, "*.onnx"))[0],
                tokens=os.path.join(model, "tokens.txt"),
                data_dir=os.path.join(model, "espeak-ng-data"),
            ),
            num_threads=2,
        )
    )
)

with tempfile.TemporaryDirectory() as tmp:
    for text, name in json.load(sys.stdin):
        audio = tts.generate(text, sid=0, speed=0.95)
        wav = os.path.join(tmp, "clip.wav")
        soundfile.write(wav, audio.samples, audio.sample_rate)
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", wav,
             "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "22050", "-ac", "1",
             "-b:a", "48k", os.path.join(out, name)],
            check=True,
        )
        print(f"{name} {len(audio.samples) / audio.sample_rate:.1f}s")
