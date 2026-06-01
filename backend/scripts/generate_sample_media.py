#!/usr/bin/env python3
"""
Generate sample media files for local testing:
- samples/sample.wav (1s sine tone, 16kHz, 16-bit)
- samples/sample.jpg (simple RGB image)

Run from the project root or this script's directory. The script will create a
`samples/` directory next to itself.
"""
import math
import wave
import struct
from pathlib import Path

try:
    from PIL import Image
except Exception:
    Image = None


OUT_DIR = Path(__file__).resolve().parent / "samples"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def generate_wav(path: Path, duration_s=1.0, freq=220.0, rate=16000):
    n_samples = int(rate * duration_s)
    amplitude = 16000  # 16-bit
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        for i in range(n_samples):
            t = i / rate
            sample = amplitude * math.sin(2 * math.pi * freq * t)
            wf.writeframes(struct.pack('<h', int(sample)))


def generate_jpg(path: Path, size=(640, 480), color=(120, 200, 255)):
    if Image is None:
        raise RuntimeError("Pillow is required to generate sample image. Install pillow in your venv: pip install pillow")
    img = Image.new("RGB", size, color)
    img.save(str(path), format="JPEG", quality=85)


if __name__ == "__main__":
    wav_path = OUT_DIR / "sample.wav"
    jpg_path = OUT_DIR / "sample.jpg"
    print("Generating sample WAV:", wav_path)
    generate_wav(wav_path)
    print("Generating sample JPG:", jpg_path)
    try:
        generate_jpg(jpg_path)
    except RuntimeError as e:
        print(e)
        print("You can still use the WAV file for smoke-testing voice endpoints.")
    print("Done. Files written to:")
    print("  ", wav_path)
    print("  ", jpg_path)
