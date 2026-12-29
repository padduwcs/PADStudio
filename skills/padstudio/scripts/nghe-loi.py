"""Biết giây của từng chữ trong lời bài hát. Dùng: python nghe-loi.py viec.json, tệp là {song, lyrics, lang, from, to, out}.
Lời gốc là của người đưa vào; máy chỉ nghe để kiểm lời đó có đúng bài không, rồi dò thời điểm. Để máy tự chép lời hát thì nó sai và bịa cả câu."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer

SR, SPACELESS = 16000, ("ja", "zh", "th")
job = json.load(open(sys.argv[1], encoding="utf-8"))
lang, A = job["lang"], float(job.get("from") or 0)
r = subprocess.run(["ffmpeg", "-v", "error", "-i", job["song"], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True)
if r.returncode:
    sys.exit("không đọc được " + job["song"])
x = np.frombuffer(r.stdout, np.float32)
x = x[:int(float(job.get("to") or 1e6) * SR)]
END = len(x) / SR

letters = lambda s: re.sub(r"[\W_]", "", s)
def split(line):
    """Những chữ sẽ hiện lên hình; dấu câu đi theo chữ đứng trước. Tiếng không có dấu cách thì mỗi ký tự là một chữ."""
    if lang not in SPACELESS:
        return [w for w in line.split() if letters(w)]
    out = []
    for ch in line:
        if letters(ch) or unicodedata.combining(ch):
            if out and unicodedata.combining(ch): out[-1] += ch
            else: out.append(ch)
        elif out and not ch.isspace(): out[-1] += ch
    return out
bare = lambda s: "".join(c for c in unicodedata.normalize("NFD", letters(unicodedata.normalize("NFC", s)).lower().replace("đ", "d")) if not unicodedata.combining(c))

def load():
    """Máy nghe, và các chữ cấm nó viết: gặp nhạc dày nó hay chép cả đoạn thành "hãy subscribe..." rất tự tin; cấm chữ đó thì nó mới nghe ra lời thật."""
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=max(2, min(8, (os.cpu_count() or 4) // 2)))
    return m, [-1] + sorted({m.hf_tokenizer.encode(w, add_special_tokens=False).ids[0] for w in ("subscribe", " subscribe", "Subscribe", " Subscribe")})
# nghe không ra lời thì máy hay bịa câu quen trong video trên mạng
LOST = re.compile(r"subscribe|dang ky kenh|cam on cac ban|thanks for watching|video hap dan")

if not job.get("lyrics"):  # không có lời gốc: nghe từng đoạn 15-25 giây, cắt ở chỗ nhỏ tiếng nhất; nghe cả bài một lượt thì máy lạc và bịa
    (model, ban), a, rows = load(), A, []
    vol = np.array([np.sqrt((x[i:i + SR // 5] ** 2).mean()) for i in range(0, max(1, len(x) - SR // 5), SR // 10)])
    while a < END - 1:
        b = END if END - a < 25 else a + 15 + int(vol[int((a + 15) * 10):int((a + 25) * 10)].argmin()) / 10
        for s in model.transcribe(x[int(a * SR):int(b * SR)], language=lang, beam_size=5, condition_on_previous_text=False, suppress_tokens=ban)[0]:
            if s.text.strip() and not LOST.search(" ".join(bare(w) for w in s.text.split())):
                rows.append((a + s.start, s.text.strip()))
        a = b
    print("\n".join(f"{int(t // 60)}:{t % 60:04.1f}  {q}" for t, q in rows) or "không nghe ra câu hát nào")
    with open(job["out"], "w", encoding="utf-8") as f:
        f.write("# NHÁP do máy nghe, chưa ai đối chiếu\n" + "\n".join(q for _, q in rows) + "\n")
    sys.exit(0)

# bỏ tên đoạn và hợp âm trong ngoặc vuông, dòng ghi chú bắt đầu bằng #
raw = [unicodedata.normalize("NFC", re.sub(r"\s+", " ", re.sub(r"\[[^\]]*\]", " ", l)).strip()) for l in open(job["lyrics"], encoding="utf-8-sig") if not l.lstrip().startswith("#")]
L = [l for l in raw if split(l)]
if not L:
    sys.exit("tệp lời trống")
W = [split(l) for l in L]
model, ban = load()

# 1. nghe thô để kiểm lời và biết mỗi câu nằm khoảng nào
heard = []
for s in model.transcribe(x[int(A * SR):], language=lang, beam_size=2, condition_on_previous_text=False, word_timestamps=True, suppress_tokens=ban)[0]:
    for w in s.words:
        q = [bare(c) for c in split(w.word)]
        heard += [(c, A + w.start, A + w.end) for c in q if c]
own = [(bare(w), i) for i, l in enumerate(W) for w in l]
win, used = {}, set()
for i, j, n in difflib.SequenceMatcher(None, [q[0] for q in own], [q[0] for q in heard], autojunk=False).get_matching_blocks():
    for k in range(n):
        a, b = heard[j + k][1:]
        used.add(j + k)
        o = win.setdefault(own[i + k][1], [a, b, 0])
        o[0], o[1], o[2] = min(o[0], a), max(o[1], b), o[2] + 1
# một hai chữ quen trùng nhau ở giữa câu dài thì chưa phải là nghe thấy câu đó
win = {i: o for i, o in win.items() if o[2] >= min(2, len(W[i]))}
alike = lambda i, ws: difflib.SequenceMatcher(None, " ".join(map(bare, W[i])), " ".join(ws), autojunk=False).ratio()
def unused():
    """Những đoạn máy nghe được mà chưa thuộc câu nào: [từ, đến, các chữ]."""
    out, run = [], []
    for j in range(len(heard) + 1):
        free = j < len(heard) and j not in used
        if free and (not run or heard[j][1] - heard[run[-1]][2] < 1.5):
            run.append(j)
            continue
        if len(run) >= (8 if lang in SPACELESS else 5):
            out.append((heard[run[0]][1], heard[run[-1]][2], [heard[q][0] for q in run]))
        run = [j] if free else []
    return out
# bài hát lặp lại thì một câu có thể khớp nhầm sang lần sau: có đoạn giống nó đứng sớm hơn, ngay sau câu trước, thì lấy đoạn đó
for a, b, ws in unused():
    before = [i for i in win if win[i][0] < a]
    i = max(before, default=-1) + 1
    if i < len(L) and (i not in win or win[i][0] > b) and alike(i, ws) > .55:
        win[i] = [a, b, len(set(ws) & set(map(bare, W[i])))]
        used |= {j for j, q in enumerate(heard) if a <= q[1] < b}
for a, b in zip(sorted(win), sorted(win)[1:]):  # khoảng thô phải đi tới
    win[b][0] = max(win[b][0], win[a][0] + .4)
seen = sorted(win)
short = lambda s: s if len(s) < 60 else s[:56].rsplit(" ", 1)[0] + "..."
if not seen:
    print("KHÔNG KHỚP: không nhận ra câu nào của lời này trong bài hát")
    sys.exit(3)
inner = range(seen[0], seen[-1] + 1)
total = sum(len(W[i]) for i in inner)
rate = sum(win[i][2] for i in seen) / total
lost = []
for i in inner:  # câu máy không nghe ra nhưng giữa hai câu bên cạnh còn đủ chỗ: vẫn dò theo lời
    if i in win:
        continue
    p, n = max(q for q in win if q < i), min(q for q in win if q > i)
    need = [len(W[q]) for q in range(p + 1, n)]
    a, b = win[p][1], win[n][0]
    if .16 * sum(need) < b - a < max(4, 1.1 * sum(need)):  # khoảng hẹp quá hay rộng quá thì không đoán
        u, v = sum(need[:i - p - 1]) / sum(need), sum(need[:i - p]) / sum(need)
        win[i] = [a + (b - a) * u, a + (b - a) * v, 0]
    lost.append(i)
seen = sorted(win)

# 2. dò từng chữ theo lời, nhiều câu một lượt, chia nhóm ba kiểu rồi lấy giá trị giữa
tok = Tokenizer(model.hf_tokenizer, True, task="transcribe", language=lang)
def align(ws, a, b):
    fe = model.feature_extractor(x[int(a * SR):int(b * SR)])
    n = min(fe.shape[-1], 3000)
    fe = np.pad(fe[:, :3000], ((0, 0), (0, max(0, 3000 - fe.shape[-1]))))
    got = model.find_alignment(tok, [tok.encode(("" if lang in SPACELESS else " ") + ("" if lang in SPACELESS else " ").join(ws))], model.encode(fe), n)[0]
    # mỗi chữ cái biết giây của mình, nên máy tách chữ kiểu khác vẫn ghép lại đúng
    at = []
    for g in got:
        m = len(letters(g["word"]))
        at += [(float(g["start"]) + (float(g["end"]) - float(g["start"])) * k / m, float(g["start"]) + (float(g["end"]) - float(g["start"])) * (k + 1) / m) for k in range(m)]
    if len(at) != sum(len(letters(w)) for w in ws):
        return None
    out, p = [], 0
    for w in ws:
        m = len(letters(w))
        out.append((a + at[p][0], a + at[p + m - 1][1]))
        p += m
    return out
groups = set()
for lead in range(3):
    q, first = 0, True
    while q < len(seen):
        k = q
        while k + 1 < len(seen) and win[seen[k + 1]][1] + .6 - (win[seen[q]][0] - 1) < 27 and k - q < (2 + lead if first else 9):
            k += 1
        groups.add((q, k))
        first = False
        if k + 1 >= len(seen):
            break
        q = k if k > q else k + 1  # gối một câu
got = {}
for q, k in sorted(groups):
    a = max(A, win[seen[q]][0] - 1)
    after = win[seen[k + 1]][0] - .1 if k + 1 < len(seen) else END
    b = min(END, max(win[seen[k]][1] + .4, min(after, win[seen[k]][1] + 1.2)), a + 29.5)
    res = align([w for i in seen[q:k + 1] for w in W[i]], a, b)
    if not res:
        continue
    p = 0
    for i in seen[q:k + 1]:
        for z in range(len(W[i])):
            got.setdefault((i, z), []).append((*res[p + z], i == seen[q] and z == 0))
        p += len(W[i])

# 3. chữ đầu câu hay ôm cả khoảng lặng trước nó: tìm lúc giọng thật sự vào
frames = np.lib.stride_tricks.sliding_window_view(np.pad(x, (256, 256)), 512)[::160]
spec = np.concatenate([np.log1p(200 * np.abs(np.fft.rfft(frames[i:i + 4000] * np.hanning(512), axis=1)))[:, 8:110] for i in range(0, len(frames), 4000)])
flux = np.pad(np.maximum(0, spec[3:] - spec[:-3]).mean(1), (2, 1))
lines, doubt = [], []
for i in seen:
    if any((i, z) not in got for z in range(len(W[i]))):
        lost.append(i)
        continue
    ws = []
    for z, w in enumerate(W[i]):
        g = got[(i, z)]
        g = [q for q in g if not q[2]] or g
        s = [q[0] for q in g]
        ws.append([w, float(np.median(s)), float(np.median([q[1] for q in g]))])
        if max(s) - min(s) > .15:
            doubt.append((i, z))
    lines.append({"i": i, "text": L[i], "words": ws})
dur = float(np.median([w[2] - w[1] for l in lines for w in l["words"]]))
for l in lines:
    w = l["words"][0]
    if w[2] - w[1] > max(.6, 1.3 * dur):
        a, b = max(w[1], w[2] - 2.2 * dur), w[2] - .12
        q = np.arange(int(a * 100), int(b * 100))
        near = np.exp(-((q / 100 - (w[2] - dur)) / (.8 * dur)) ** 2)
        w[1] = max(float(q[(flux[q] * near).argmax()] / 100), w[2] - .65 * dur)
for p, n in zip([w for l in lines for w in l["words"]], [w for l in lines for w in l["words"]][1:]):  # không chữ nào lên trước chữ đứng trước
    n[1] = max(n[1], p[1] + .02)
    p[2] = max(p[1] + .02, min(p[2], n[1]))

# 4. báo: lời có đúng bài, đúng bản không
say = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"
print(f"nhận ra {100 * rate:.0f}% số chữ của lời, từ câu {seen[0] + 1} tới câu {seen[-1] + 1} trên {len(L)}")
wrong = rate < .5
if wrong:
    print("KHÔNG KHỚP: phần lớn lời không nghe thấy trong bài. Xem lại có đúng bài, đúng bản, đúng ngôn ngữ không; nhạc quá dày hoặc rap nhanh cũng gây ra điều này")
for a, b, ws in unused():
    if LOST.search(" ".join(ws)):
        print(f"KHÔNG RÕ: {say(a)}-{say(b)}, máy nghe không ra. Có hát ở đây mà lời chưa chép thì thêm vào")
        continue
    i = max(range(len(L)), key=lambda q: alike(q, ws))
    inside = any(l["words"][0][1] - .3 < (a + b) / 2 < l["words"][-1][2] + .3 for l in lines)
    # toàn những chữ của câu ngay cạnh: thường là chữ cuối ngân dài hay lặp nhẹ, không phải thiếu câu
    beside = "".join(bare(w) for l in lines for w, p, q in l["words"] if q > a - 1.5 and p < b + 1)
    if sum(w in beside for w in ws) >= .7 * len(ws) or difflib.SequenceMatcher(None, beside, "".join(ws), autojunk=False).ratio() > .55:
        print(f"CÓ THỂ NGÂN HOẶC LẶP: {say(a)}-{say(b)}, máy nghe (không dấu): \"{short(' '.join(ws))}\", đều là chữ của câu bên cạnh. Nghe thử rồi mới sửa lời")
        continue
    print(f"{'HÁT KHÁC LỜI' if inside else 'LỜI CÒN THIẾU'}: {say(a)}-{say(b)}, máy nghe (không dấu): \"{short(' '.join(ws))}\"" + (f', giống câu {i + 1} "{short(L[i])}": có thể hát lặp lại mà lời chưa chép ra' if not inside and alike(i, ws) > .6 else ""))
outside = [f"{a + 1}-{b}" if b - a > 1 else f"{b}" for a, b in ((0, seen[0]), (seen[-1] + 1, len(L))) if b > a]
if outside:
    print(f"KHÔNG CÓ TRONG ĐOẠN NÀY: câu {' và '.join(outside)}, không nghe thấy nên đã bỏ. Bản này có thể không hát, hoặc nằm ngoài đoạn đang nghe")
for i in sorted(set(lost)):
    t = next((l["words"][0][1] for l in lines if l["i"] == i), None)
    print(f'KHÔNG NGHE RA: câu {i + 1} "{short(L[i])}"' + (f", đã đặt ở {say(t)}, nghe lại chỗ này" if t is not None else ", đã bỏ"))
tiny = [(w, a) for l in lines for w, a, b in l["words"] if b - a < .03]
if tiny:
    print("NGẮN BẤT THƯỜNG: " + ", ".join(f'"{w}" {say(a)}' for w, a in tiny[:12]) + (f" và {len(tiny) - 12} chữ nữa" if len(tiny) > 12 else "") + ". Nghe lại; nếu vừa chép thêm một câu ở đây thì có thể ca sĩ không hát câu đó")
for l in lines:
    if any(q[1] - p[2] > 4 for p, q in zip(l["words"], l["words"][1:])) or l["words"][-1][2] - l["words"][0][1] > max(9, 1.2 * len(l["words"])):
        print(f'KÉO GIÃN: câu {l["i"] + 1} "{short(l["text"])}" trải quá dài, từ {say(l["words"][0][1])} tới {say(l["words"][-1][2])}, có thể đặt nhầm chỗ')
# cùng một câu hát hai lần thì các chữ phải cách nhau như nhau
same = {}
for l in lines:
    same.setdefault(" ".join(map(bare, W[l["i"]])), []).append(l)
off = []
for ls in same.values():
    for l in ls[1:]:
        d = np.array([w[1] for w in l["words"]]) - np.array([w[1] for w in ls[0]["words"]])
        off += [(abs(v), l, z) for z, v in enumerate(d - np.median(d))]
if off:
    print(f"câu hát lặp lại: các chữ rơi vào cùng chỗ, lệch thường gặp {np.median([q[0] for q in off]):.2f} giây" if np.median([q[0] for q in off]) < .08 else "NGHE LẠI: các câu hát lặp lại không khớp nhau, hoặc ca sĩ hát khác đi")
where = {l["i"]: l for l in lines}
if doubt:
    print("chưa chắc: " + ", ".join(f'"{W[i][z]}" {say(where[i]["words"][z][1])}' for i, z in doubt[:12] if i in where) + (f" và {len(doubt) - 12} chữ nữa" if len(doubt) > 12 else ""))
json.dump({"lang": lang, "lines": [{"text": l["text"], "words": [[w, round(a, 3), round(b, 3)] for w, a, b in l["words"]]} for l in lines]}, open(job["out"], "w", encoding="utf-8"), ensure_ascii=False)
sys.exit(2 if wrong else 0)
