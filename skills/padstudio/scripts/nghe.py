"""Chép lại từng câu đã đọc rồi so với lời gốc. Dùng: python nghe.py vi cau.json, tệp là [{id, text, file}] (cần: pip install faster-whisper)."""
import difflib, json, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel

lang, lines = sys.argv[1:3]
model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
words = lambda s: re.findall(r"\w+", re.sub(r"\[[^\]]*\]", " ", s).lower())
plain = lambda w: "".join(c for c in unicodedata.normalize("NFD", w.replace("đ", "d")) if not unicodedata.combining(c)).replace("gi", "d")
for q in json.load(open(lines, encoding="utf-8")):
    if len(words(q["text"])) < 3 and lang not in ("ja", "zh", "th"):
        continue  # câu một hai chữ thì máy hay đoán bừa
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", q["file"], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    part = np.frombuffer(raw, np.float32)
    heard = " ".join(s.text.strip() for s in model.transcribe(part, language=lang, beam_size=3)[0])
    a, b = words(q["text"]), words(heard)
    if lang in ("ja", "zh", "th"):
        a, b = list("".join(a)), list("".join(b))
    # máy hay nhầm dấu và chữ gần âm, nên so phần không dấu và chỉ báo khi lệch nhiều
    m = difflib.SequenceMatcher(None, [plain(w) for w in a], [plain(w) for w in b], autojunk=False)
    off = 1 - m.ratio()
    diff = [f'"{" ".join(a[i:j])}" nghe thành "{" ".join(b[k:l])}"' for t, i, j, k, l in m.get_opcodes() if t != "equal"]
    print(("NGHE KHỚP: " if not diff else "GẦN KHỚP: " if off < 0.3 else "NGHE KHÁC: ") + q["id"] + ("" if not diff else ", " + "; ".join(diff)), flush=True)
