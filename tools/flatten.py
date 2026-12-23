#!/usr/bin/env python3
"""out/ (フォルダ構成) を、さくらのファイルマネージャー向けの平らな構成に並べ直す。
使い方: python3 tools/flatten.py out site
- dishes/*.html, img/*.jpg は同じ階層へ
- img/hist/<k>.jpg は slide-<k>.jpg へ（ページから参照されているものだけ）
- HTML/CSS/JS 内のパスも書き換える
"""
import os, re, shutil, sys

src, dst = sys.argv[1], sys.argv[2]
BASE = (sys.argv[3] if len(sys.argv) > 3 else "").rstrip("/")
if os.path.exists(dst):
    shutil.rmtree(dst)
os.makedirs(dst)

PRE = r"(?<=[\"'`(=])"
RULES = [
    (re.compile(PRE + r"(\.\./)?img/hist/"), "slide-"),
    (re.compile(PRE + r"(\.\./)?img/inl/"), "inl-"),
    (re.compile(PRE + r"(\.\./)?img/th/"), "th-"),
    (re.compile(PRE + r"(\.\./)?img/flags/"), "flag-"),
    (re.compile(PRE + r"(\.\./)?img/gl/"), "gl-"),
    (re.compile(PRE + r"(\.\./)?img/"), ""),
    (re.compile(PRE + r"(\.\./)?dishes/"), ""),
    (re.compile(r"\.\./(index|list|features|glossary|credits|christmas|newyear|slavery)\.html"), r"\1.html"),
    (re.compile(r"%2Fdishes%2F"), "%2F"),
]
if BASE:
    B = re.escape(BASE) + "/"
    RULES = [
        (re.compile("(?<=" + B + ")img/hist/"), "slide-"),
        (re.compile("(?<=" + B + ")img/inl/"), "inl-"),
        (re.compile("(?<=" + B + ")img/th/"), "th-"),
        (re.compile("(?<=" + B + ")img/flags/"), "flag-"),
        (re.compile("(?<=" + B + ")img/gl/"), "gl-"),
        (re.compile("(?<=" + B + ")img/"), ""),
        (re.compile("(?<=" + B + ")dishes/"), ""),
    ] + RULES
TEXT = (".html", ".css", ".js", ".xml", ".txt")

def rewrite(s):
    for rx, rep in RULES:
        s = rx.sub(rep, s)
    return s

def put(path, name):
    out = os.path.join(dst, name)
    if os.path.exists(out):
        sys.exit(f"名前が重複しています: {name}")
    if path.endswith(TEXT):
        with open(path, encoding="utf-8") as f:
            txt = rewrite(f.read())
        with open(out, "w", encoding="utf-8") as f:
            f.write(txt)
    else:
        shutil.copy2(path, out)

for name in os.listdir(src):
    p = os.path.join(src, name)
    if os.path.isfile(p):
        put(p, name)
for sub in ("dishes", "img"):
    d = os.path.join(src, sub)
    for name in sorted(os.listdir(d)):
        p = os.path.join(d, name)
        if os.path.isfile(p):
            put(p, name)

# 参照されている slide-/inl-/flag-/gl- の画像だけコピー
SUBS = {"slide-": "hist", "inl-": "inl", "flag-": "flags", "gl-": "gl", "th-": ""}
used = set()
for name in os.listdir(dst):
    if name.endswith(TEXT):
        with open(os.path.join(dst, name), encoding="utf-8") as f:
            used |= set(re.findall(r"(slide-|inl-|flag-|gl-|th-)([A-Za-z0-9_.-]+?\.(?:jpg|png))", f.read()))
for pre, fn in sorted(used):
    p = os.path.join(src, "img", SUBS[pre], fn) if SUBS[pre] else os.path.join(src, "img", fn)
    if not os.path.exists(p):
        sys.exit(f"画像がありません: {p}")
    if pre == "th-":
        # 関連料理の小さい画像(検索結果にほかの料理の写真が選ばれにくくする)
        try:
            from PIL import Image
            im = Image.open(p).convert("RGB")
            im.thumbnail((240, 240))
            im.save(os.path.join(dst, pre + fn), quality=80)
            continue
        except ImportError:
            pass
    shutil.copy2(p, os.path.join(dst, pre + fn))

# サイトのアイコン(検索結果やブラウザのタブに出る)
ICON = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons")
TAGS = ('<link rel="icon" href="/favicon.ico" sizes="48x48">'
        '<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">'
        '<link rel="apple-touch-icon" href="/apple-touch-icon.png">')
for fn in ("favicon.ico", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "og-home.jpg", "author.jpg"):
    shutil.copy2(os.path.join(ICON, fn), os.path.join(dst, fn))
for name in os.listdir(dst):
    if name.endswith(".html"):
        fp = os.path.join(dst, name)
        with open(fp, encoding="utf-8") as f:
            t = f.read()
        if 'rel="icon"' not in t and '<meta charset="utf-8">' in t:
            t = t.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + TAGS, 1)
            with open(fp, "w", encoding="utf-8") as f:
                f.write(t)

print(f"{len(os.listdir(dst))} files -> {dst}")
