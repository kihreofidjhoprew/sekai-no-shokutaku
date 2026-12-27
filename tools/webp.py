"""公開用フォルダ(site)の画像を WebP に変換し、ページ内の参照を WebP に書き換える。

使い方: python3 tools/webp.py site
- *.jpg / *.png から同名の *.webp を作る(元の jpg/png も残す。SNSのシェア画像や X 投稿は jpg を使うため)
- html の中の「サイト内の画像への参照」だけを .webp に置き換える
  (https:// で始まる絶対URL=og:image・構造化データ、Wikimedia Commons のファイル名は変えない)
- 遅延読み込み: loading 指定のない <img> に loading="lazy" decoding="async" を付ける
  (料理ページの最初の大きな写真だけは、すぐ表示するために付けない)
"""
import os, re, sys
from PIL import Image

SITE = sys.argv[1]
names = set(os.listdir(SITE))

# 1) 変換(既にあって新しければ作り直さない)
# WEBP_CACHE を指定すると、元画像の中身(ハッシュ)ごとに変換結果を保存して使い回す
import hashlib, shutil
from concurrent.futures import ProcessPoolExecutor
CACHE = os.environ.get("WEBP_CACHE")
if CACHE:
    os.makedirs(CACHE, exist_ok=True)

def convert(f):
    src = os.path.join(SITE, f); dst = src[:-4] + ".webp"
    key = None
    if CACHE:
        key = os.path.join(CACHE, hashlib.sha1(open(src, "rb").read()).hexdigest() + (".l" if f.endswith(".png") else "") + ".webp")
        if os.path.exists(key):
            shutil.copyfile(key, dst)
            return 0
    im = Image.open(src)
    if f.endswith(".png"):
        im.convert("RGBA").save(dst, "WEBP", lossless=True, method=6)
    else:
        im.convert("RGB").save(dst, "WEBP", quality=80, method=6)
    if key:
        shutil.copyfile(dst, key)
    return 1

jobs = []
for f in sorted(names):
    if not f.endswith((".jpg", ".png")):
        continue
    src = os.path.join(SITE, f); dst = src[:-4] + ".webp"
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
        continue
    jobs.append(f)
import multiprocessing
with ProcessPoolExecutor(mp_context=multiprocessing.get_context("fork")) as ex:
    made = sum(ex.map(convert, jobs, chunksize=16))
print(f"WebP: 対象 {len(jobs)} 枚のうち新しく変換 {made} 枚(残りは保存済みを使用)")
webp = {f[:-5] for f in os.listdir(SITE) if f.endswith(".webp")}

# 2) 参照の書き換え
QUOTE = "\"'`(=, "
PREFIX = ("slide-", "inl-", "flag-", "gl-", "th-")
pat = re.compile(r"\.(jpg|png)(?=[\"'`\\)])")

def is_local(text, pos):
    # 直前の区切り文字までを「トークン」とみなす
    i = pos
    while i > 0 and text[i - 1] not in QUOTE and text[i - 1] != "\\":
        i -= 1
    tok = text[i:pos]
    if "://" in tok or "wikimedia" in tok or "%" in tok:
        return False
    head = text[max(0, i - 6):i]
    if re.search(r'"f"\s*:\s*\\?"?$', text[max(0, i - 12):i]) or '"f":' in head:
        return False  # Commons のファイル名
    if tok == "":  # '...'+id+'.jpg' のような連結の末尾
        return True
    if "${" in tok or "}" in tok:
        return True
    if tok.startswith(PREFIX):
        return True
    return re.fullmatch(r"[a-z0-9_-]+", tok) is not None and tok in webp

def rewrite(s):
    out, last, n = [], 0, 0
    for m in pat.finditer(s):
        if is_local(s, m.start()):
            out.append(s[last:m.start()]); out.append(".webp"); last = m.end(); n += 1
    out.append(s[last:])
    return "".join(out), n

def lazy(s):
    def rep(m):
        before = s[max(0, m.start() - 40):m.start()]
        if 'class="ph">' in before:  # 料理ページの最初の写真
            return '<img fetchpriority="high" '
        return '<img loading="lazy" decoding="async" '
    return re.sub(r"<img (?![^>]*loading=)(?![^>]*fetchpriority=)", rep, s)

# CSS の更新がすぐ反映されるよう、ファイルの中身に応じた ?v= を付ける
import hashlib
CSSV = {f: hashlib.md5(open(os.path.join(SITE, f), "rb").read()).hexdigest()[:8]
        for f in os.listdir(SITE) if f.endswith(".css")}
def cssver(s):
    return re.sub(r'href="([a-z0-9_-]+\.css)(?:\?v=[0-9a-f]+)?"', lambda m: f'href="{m.group(1)}?v={CSSV[m.group(1)]}"' if m.group(1) in CSSV else m.group(0), s)

total = 0
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"):
        continue
    p = os.path.join(SITE, f)
    s = open(p, encoding="utf-8").read()
    t, n = rewrite(s)
    t = lazy(t)
    t = cssver(t)
    if t != s:
        open(p, "w", encoding="utf-8").write(t)
    total += n
print(f"WebP 変換 {made} 枚 / 参照の書き換え {total} か所")
