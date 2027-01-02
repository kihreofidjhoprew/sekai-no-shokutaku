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

# すべてのページの一番下のメニュー(フッター)を同じものにそろえる
FOOT = """<footer class="sf"><style>
footer.sf{background:#2a211b;color:#e9dfd3;padding:40px 0 28px;margin-top:48px;font-size:15px;line-height:1.7}
footer.sf .wrap{display:block!important;max-width:1140px;margin:0 auto;padding:0 20px;box-sizing:border-box}
footer.sf a{color:#f3ebe1;text-decoration:none}
footer.sf a:hover{color:#fff;text-decoration:underline}
.sf-top{display:grid;grid-template-columns:1.3fr repeat(3,1fr);gap:28px}
.sf-brand .sf-logo{font-family:"Dela Gothic One",sans-serif;font-size:22px;color:#fff;display:inline-block;margin-bottom:8px}
.sf-brand p{margin:0;color:#c9bcad;font-size:14px}
.sf-col{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;flex-wrap:nowrap!important}
.sf-col b{display:block;color:#fff;font-size:14px;letter-spacing:.06em;margin-bottom:6px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.15)}
.sf-col a{display:flex!important;align-items:center;min-height:40px;padding:0!important;margin:0!important;font-size:15px}
.sf-bottom{margin-top:28px;padding-top:16px;border-top:1px solid rgba(255,255,255,.15);display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:space-between;color:#b3a594;font-size:13px}
.sf-bottom a{color:#d8ccbe}
footer.sf .slcr{color:#b3a594;font-size:12px;margin:14px 0 0}
@media(max-width:900px){.sf-top{grid-template-columns:1fr 1fr}.sf-brand{grid-column:1/-1}}
@media(max-width:520px){footer.sf{padding:32px 0 24px}.sf-top{gap:22px 16px}.sf-col a{min-height:44px}}
</style><div class="wrap">
<div class="sf-top">
<div class="sf-brand"><a class="sf-logo" href="index.html">旅するキッチン</a><p>知らない国の料理は、その土地への一番近い入口です。世界の料理を、本格レシピと歴史の小話で紹介しています。</p></div>
<nav class="sf-col" aria-label="料理を探す"><b>料理を探す</b><a href="list.html">料理一覧</a><a href="ranking.html">人気ランキング</a><a href="quick.html">30分で作れる料理</a><a href="glossary.html">食材・スパイス辞典</a></nav>
<nav class="sf-col" aria-label="特集"><b>特集</b>__FNAV__<a href="features.html">特集をすべて見る →</a></nav>
<nav class="sf-col" aria-label="このサイトについて"><b>このサイトについて</b><a href="about.html">運営者情報</a><a href="contact.html">お問い合わせ</a><a href="privacy.html">プライバシーポリシー</a><a href="disclaimer.html">免責事項</a><a href="credits.html">画像の著作権表示</a></nav>
</div>
__SLCR__<div class="sf-bottom"><span>© 旅するキッチン</span><a href="#top" onclick="scrollTo({top:0,behavior:'smooth'});return false">ページの先頭へ ↑</a></div>
</div></footer>"""
FRX = re.compile(r"<footer\b[^>]*>.*?</footer>", re.S)
import json as _json
_fp = os.path.join(src, "_fnav.json")
_fn = _json.load(open(_fp, encoding="utf-8")) if os.path.exists(_fp) else []
FOOT = FOOT.replace("__FNAV__", "".join('<a href="%s">%s</a>' % (x["h"], x["t"]) for x in _fn[:6]))
if os.path.exists(os.path.join(dst, "_fnav.json")):
    os.remove(os.path.join(dst, "_fnav.json"))

# すべてのページの上のメニューを同じものにそろえる
GN_ITEMS = [("list.html", "料理一覧"), ("index.html#area", "地域"), ("ranking.html", "ランキング"), ("features.html", "特集"), ("quick.html", "30分"), ("glossary.html", "辞典")]
GN_CSS = """<style>
.gnav{display:flex;gap:clamp(14px,2.4vw,30px);align-items:flex-end;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
.gnav::-webkit-scrollbar{display:none}
header .gnav a,.gnav a{flex:none;display:inline-block!important;position:relative;padding:10px 0 9px!important;margin:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;font-size:15px!important;font-weight:700;letter-spacing:.04em;color:#3a2e26!important;text-decoration:none!important;white-space:nowrap}
header .gnav a::before,.gnav a::before{display:none!important}
header .gnav a::after,.gnav a::after{content:"";display:block!important;position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:2px;background:#b5432a;transform:scaleX(0);transition:transform .2s;opacity:1!important;width:auto!important}
.gnav a:hover{color:#b5432a!important}.gnav a:hover::after{transform:scaleX(1);opacity:.35!important}
.gnav a[aria-current=page]{color:#b5432a!important}.gnav a[aria-current=page]::after{transform:scaleX(1);opacity:1!important}
@media(max-width:760px){.gnav{margin-top:6px!important;justify-content:space-between;gap:12px}header .gnav a,.gnav a{font-size:14.5px!important;padding:10px 0 9px!important}}
</style>"""
def gn_html(name, tag):
    out = []
    for h, t in GN_ITEMS:
        cur = ' aria-current="page"' if (h == name) else ""
        out.append('<a href="%s"%s>%s</a>' % (h, cur, t))
    return '<%s class="gnav" aria-label="サイトメニュー">%s</%s>' % (tag, "".join(out), tag)
HRX = re.compile(r"<header\b[^>]*>.*?</header>", re.S)
for name in os.listdir(dst):
    if not name.endswith(".html") or name.startswith("google"):
        continue
    fp = os.path.join(dst, name)
    with open(fp, encoding="utf-8") as f:
        s = f.read()
    hm = HRX.search(s)
    if hm:
        hd = hm.group(0)
        if '<div class="links">' in hd:
            hd2 = re.sub(r'<div class="links">.*?</div>', gn_html(name, "div"), hd, count=1, flags=re.S)
        else:
            hd2 = re.sub(r"<nav\b[^>]*>.*?</nav>", gn_html(name, "nav"), hd, count=1, flags=re.S)
        s = s[:hm.start()] + hd2 + s[hm.end():]
        s = s.replace("</head>", GN_CSS + "</head>", 1)
    m = FRX.search(s)
    if not m:
        continue
    sl = re.search(r'<p class="slcr"[^>]*>.*?</p>', m.group(0), re.S)
    s = s[:m.start()] + FOOT.replace("__SLCR__", sl.group(0) if sl else "") + s[m.end():]
    with open(fp, "w", encoding="utf-8") as f:
        f.write(s)

# 検索結果(レシピのリッチリザルト)用に、料理写真を 4:3 と 16:9 に切り抜いた画像を作る
from PIL import Image as _Im
_RXC = os.environ.get("RX_CACHE", "")
for name in os.listdir(os.path.join(src, "img")):
    if not name.endswith(".jpg"):
        continue
    k = name[:-4]
    if not os.path.exists(os.path.join(dst, k + ".html")):
        continue
    srcp = os.path.join(src, "img", name)
    for tag, (rw, rh) in (("rx43", (4, 3)), ("rx169", (16, 9))):
        out = os.path.join(dst, "%s-%s.jpg" % (tag, k))
        if os.path.exists(out):
            continue
        im = _Im.open(srcp).convert("RGB")
        w, h = im.size
        nh = int(w * rh / rw)
        if nh <= h:
            top = int((h - nh) * 0.45)
            im = im.crop((0, top, w, top + nh))
        else:
            nw = int(h * rw / rh)
            left = (w - nw) // 2
            im = im.crop((left, 0, left + nw, h))
        im.save(out, "JPEG", quality=84, optimize=True, progressive=True)
