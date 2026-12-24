"""Đọc các câu mới bằng VieNeu-TTS (CPU). Nhận JSON {name, items:[{text, out}]} từ stdin."""
import json, os, sys
import numpy as np, soundfile as sf
from vieneu import Vieneu

req = json.load(sys.stdin)
tts = Vieneu()
kw = {"voice": req["name"]} if req.get("name") else {}
for q in req["items"]:
    a = np.asarray(tts.infer(q["text"], **kw), np.float32).reshape(-1)
    if not len(a) or np.abs(a).max() < 0.02:
        sys.exit("câu không ra tiếng: " + q["text"])
    tmp = q["out"] + ".tmp.wav"
    sf.write(tmp, a, tts.sample_rate)
    os.replace(tmp, q["out"])
    print(f"  {len(a) / tts.sample_rate:.1f} giây: {q['text']}", flush=True)
