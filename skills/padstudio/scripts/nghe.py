"""Nghe bản đã trộn rồi so với lời gốc. Dùng: python nghe.py vi viec.json, tệp là {mix, lines:[{id, text, file, from, to}]}; không có tệp thì chỉ tải mô hình."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np
from faster_whisper import WhisperModel

SPACELESS = ("ja", "zh", "th")
lang = sys.argv[1]
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=max(2, min(8, (os.cpu_count() or 4) // 2)))
if len(sys.argv) < 3:
    sys.exit()

ONE = "không một hai ba bốn năm sáu bảy tám chín".split()
def number(n):
    """Máy chép ghi 2013 cho "hai nghìn không trăm mười ba", nên đổi số về chữ trước khi so."""
    if n < 10: return ONE[n]
    if n < 100: return ("mười" if n < 20 else ONE[n // 10] + " mươi") + ("" if n % 10 == 0 else " " + ("lăm" if n % 10 == 5 else "mốt" if n % 10 == 1 and n > 20 else ONE[n % 10]))
    if n < 1000: return ONE[n // 100] + " trăm" + ("" if n % 100 == 0 else (" linh " if n % 100 < 10 else " ") + number(n % 100))
    for size, name in ((10**9, "tỷ"), (10**6, "triệu"), (1000, "nghìn")):
        if n >= size:
            r = n % size
            return number(n // size) + " " + name + ("" if r == 0 else " " + ("không trăm " + ("linh " if r < 10 else "") if r < 100 and size == 1000 else "") + number(r))

# cùng một thứ, hai cách viết: đưa cả lời gốc lẫn lời máy chép về một dạng
SAME = [(r"ki lô mét|kilômét|cây số|\bkm\b", " km "), (r"xăng ti mét|\bcm\b", " cm "), (r"mi li mét|milimét|\bmm\b", " mm "), (r"ki lô gam|\bkg\b", " kg "), (r"phần trăm|%", " % "), (r"\bngàn\b", "nghìn"), (r"\blẻ\b", "linh"), (r"\btư\b", "bốn"), (r"\btỉ\b", "tỷ"), (r"(?<=mươi )năm\b", "lăm")]

def words(s):
    s = unicodedata.normalize("NFC", re.sub(r"\[[^\]]*\]", " ", s).lower())
    if lang == "vi":
        s = re.sub(r"(?<=\w)[-–](?=\w)", " ", s)
        s = re.sub(r"(?<=\d)[.,](?=\d{3}(?!\d))", "", s)
        s = re.sub(r"(?<=\d)[.,](?=\d)", " phẩy ", s)
        s = re.sub(r"(?<=\d)m\b", " mét", s)
        s = re.sub(r"\d{1,12}", lambda m: " " + number(int(m[0])) + " ", s)
        for a, b in SAME:
            s = re.sub(a, b, s)
    w = re.findall(r"\w+|%", s)
    return list("".join(w)) if lang in SPACELESS else w

def bare(w):
    return "".join(c for c in unicodedata.normalize("NFD", w.replace("đ", "d")) if not unicodedata.combining(c))

def plain(w):
    """Bỏ dấu và gộp các âm đầu miền Bắc đọc như nhau (tr/ch, s/x, gi/r/d)."""
    w = bare(w)
    if lang != "vi":
        return w
    return re.sub(r"^(tr|ch)", "ch", re.sub(r"^(gi(?=[aeouy])|r)", "d", re.sub(r"^s", "x", w))).replace("y", "i")

def sound(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True)
    if r.returncode:
        sys.exit("không đọc được " + f)
    return np.frombuffer(r.stdout, np.float32)

# nghe không ra lời thì mô hình hay bịa câu quen trong video trên mạng
LOST = re.compile(r"subscribe|đăng ký kênh|cảm ơn các bạn đã|video hấp dẫn|thanks for watching")
VIET = re.compile(r"(ngh?|[ckt]h|[pg]h|gi|qu|tr|nh|[bcdghklmnpqrstvx])?[aeiouy]{1,3}(ng|nh|ch|[cmnpt])?|%|[ck]m|mm|kg")
def foreign(s):
    """Lời viết phiên âm ("quai phai", "ét ét đê") mà máy chép ra từ gốc (wifi, ssd) nghĩa là nó nghe đúng."""
    return lang == "vi" and any(not VIET.fullmatch(bare(w)) for w in s)

def hear(part):
    return words(" ".join(s.text for s in model.transcribe(part, language=lang, beam_size=3, condition_on_previous_text=False)[0]))

def compare(a, b):
    """Những cụm nghe khác: [(vị trí trong a, lời gốc, máy nghe, nặng hay nhẹ)]. Nặng là lệch từ hai chữ và nghe không gần giống."""
    m = difflib.SequenceMatcher(None, [plain(w) for w in a], [plain(w) for w in b], autojunk=False)
    j, out = "" if lang in SPACELESS else " ", []
    for t, i, k, l, n in m.get_opcodes():
        if t != "equal":
            near = difflib.SequenceMatcher(None, "".join(map(bare, a[i:k])), "".join(map(bare, b[l:n])), autojunk=False).ratio()
            if k > i and foreign(b[l:n]) and not LOST.search(j.join(b)):
                continue
            out.append((i, j.join(a[i:k]), j.join(b[l:n]), max(k - i, n - l) >= (4 if lang in SPACELESS else 2) and near < 0.5))
    return out

job = json.load(open(sys.argv[2], encoding="utf-8"))
mix = sound(job["mix"])
cut = lambda a, b: mix[int(max(0, a - 0.15) * 16000):int((b + 0.15) * 16000)]
short = lambda s: s if len(s) < 50 else s[:46].rsplit(" ", 1)[0] + "..."
def say(d):
    return "; ".join(f'không nghe ra "{short(x)}"' if x and LOST.search(y) else f'"{short(x)}" nghe thành "{short(y)}"' if x and y else f'mất "{short(x)}"' if x else f'thừa "{short(y)}"' for x, y in d)
lines = [q for q in job["lines"] if len(words(q["text"])) >= 3]  # câu một hai chữ thì máy hay đoán bừa
small, doubt, group = [], [], []

def flush():
    """Nghe một lượt nhiều câu liền nhau (dưới 28 giây) cho nhanh, rồi chia lỗi về từng câu."""
    if not group:
        return
    own = [(q, w) for q in group for w in words(q["text"])]
    for i, x, y, big in compare([w for _, w in own], hear(cut(group[0]["from"], group[-1]["to"]))):
        q = own[min(i, len(own) - 1)][0]
        if big and q not in doubt:
            doubt.append(q)
    group.clear()

for q in lines:
    if group and q["to"] - group[0]["from"] > 28:
        flush()
    group.append(q)
flush()
bad = 0
for q in doubt:
    # câu khả nghi thì nghe riêng lần nữa; vẫn sai thì nghe bản đọc chưa trộn để biết lỗi do giọng hay do nhạc
    text = words(q["text"])
    heavy = [(x, y) for _, x, y, big in compare(text, hear(cut(q["from"], q["to"]))) if big]
    if not heavy:
        continue
    clean = [(x, y) for _, x, y, big in compare(text, hear(sound(q["file"]))) if big]
    # giọng vùng miền, đọc nhanh, đọc nối thì máy chép ra chữ khác: người nghe vẫn hiểu, chỉ mất hẳn hay thừa chữ mới là lỗi
    gone = [(x, y) for x, y in clean if not x or len(y) < len(x) / 2 or LOST.search(y)]
    if clean and not gone:
        small.append(q["id"])
        continue
    bad += 1
    print(f'{"ĐỌC THIẾU HOẶC THỪA" if gone else "NHẠC CHE LỜI"}: {q["id"]}, {say(gone or heavy)}', flush=True)
if small:
    print(f'máy nghe hơi khác ở {", ".join(small)}: thường do giọng vùng miền hoặc đọc nối, không cần sửa')
print(f"máy nghe đủ lời {len(lines) - bad}/{len(lines)} câu")
sys.exit(2 if bad else 0)
