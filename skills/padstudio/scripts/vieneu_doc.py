"""Đọc các câu mới bằng VieNeu-TTS (CPU). Nhận JSON {items:[{text, out, name?, sample?}]} từ stdin."""
import json, os, sys
import numpy as np, soundfile as sf
from vieneu import Vieneu

req = json.load(sys.stdin)
tts = Vieneu()
own = {}
for q in req["items"]:
    voice = q.get("name")
    if q.get("sample"):
        voice = own.get(q["sample"])
        if not voice:
            voice = own[q["sample"]] = tts.add_voice(f"mau-{len(own)}", q["sample"])
    a = np.asarray(tts.infer(q["text"], **({"voice": voice} if voice else {})), np.float32).reshape(-1)
    if not len(a) or np.abs(a).max() < 0.02:
        sys.exit("câu không ra tiếng: " + q["text"])
    tmp = q["out"] + ".tmp.wav"
    sf.write(tmp, a, tts.sample_rate)
    os.replace(tmp, q["out"])
    print(f"  {len(a) / tts.sample_rate:.1f} giây, {q.get('name') or 'giọng mẫu' if voice else 'mặc định'}: {q['text']}", flush=True)
