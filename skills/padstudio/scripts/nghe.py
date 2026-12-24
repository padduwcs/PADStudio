"""Chép lại lời để kiểm giọng đọc. Dùng: python nghe.py vi clips/*.wav (cần: pip install faster-whisper)."""
import subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=6)
for f in sys.argv[2:]:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    print(f, "->", " ".join(s.text.strip() for s in m.transcribe(np.frombuffer(raw, np.float32), language=sys.argv[1], beam_size=3)[0]), flush=True)
