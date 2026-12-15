#!/usr/bin/env python3
"""GitHub Actions 上で Wikimedia Commons を検索・取得する。
  search: work/search_req.json {"key":["query",...]} -> work/search.json と work/sheets/<key>-<n>.jpg(候補一覧画像)
  fetch : work/fetch_req.json [{"f":"File名","out":"img/x.jpg","mode":"square|wide","fx":0.5,"fy":0.5}]
          -> 切り抜いた画像を out に保存し、work/fetch.json にライセンス情報を書く
"""
import io, json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageFont

UA = "TabisuruKitchenBot/1.0 (https://tabisurukitchen.com/; github kihreofidjhoprew)"
API = "https://commons.wikimedia.org/w/api.php"
OK = re.compile(r"^(CC BY(-SA)? [0-9.]+( [A-Za-z]+)?|CC0( 1\.0)?|Public domain|PD.*)$", re.I)

def get(url, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))

def strip(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()

def info(titles):
    q = {"action": "query", "format": "json", "formatversion": "2", "titles": "|".join(titles),
         "prop": "imageinfo", "iiprop": "size|extmetadata|url", "iiurlwidth": "240",
         "iiextmetadatafilter": "LicenseShortName|Artist|ImageDescription"}
    return json.loads(get(API + "?" + urllib.parse.urlencode(q)))["query"]["pages"]

def search():
    req = json.load(open("work/search_req.json", encoding="utf-8"))
    out = {}
    os.makedirs("work/sheets", exist_ok=True)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
        small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13)
    except Exception:
        font = small = ImageFont.load_default()
    for key, queries in req.items():
        for qi, query in enumerate(queries):
            q = {"action": "query", "format": "json", "formatversion": "2", "generator": "search",
                 "gsrnamespace": "6", "gsrlimit": "30", "gsrsearch": query + " filetype:bitmap",
                 "prop": "imageinfo", "iiprop": "size|extmetadata|url", "iiurlwidth": "240",
                 "iiextmetadatafilter": "LicenseShortName|Artist|ImageDescription"}
            pages, cont = {}, {}
            tries = 0
            for _ in range(12):
                r = json.loads(get(API + "?" + urllib.parse.urlencode({**q, **cont})))
                if r.get("error", {}).get("code") == "cirrussearch-too-busy-error":
                    tries += 1
                    if tries <= 3:
                        time.sleep(8 * tries); continue
                    # 検索が混んでいるときは同名のカテゴリから探す
                    q = {k: v for k, v in q.items() if not k.startswith("gsr")}
                    q.update({"generator": "categorymembers", "gcmtitle": "Category:" + query,
                              "gcmtype": "file", "gcmlimit": "30"})
                    tries = -99; continue
                for pg in r.get("query", {}).get("pages", []):
                    cur = pages.setdefault(pg["pageid"], pg)
                    if pg.get("imageinfo") and not cur.get("imageinfo"):
                        cur["imageinfo"] = pg["imageinfo"]
                if not r.get("query"):
                    print("DEBUG", query, json.dumps({k: r[k] for k in r if k != "query"}, ensure_ascii=False)[:400])
                c = r.get("continue", {})
                if "iicontinue" not in c:
                    break
                cont = dict(c)
            pages = list(pages.values())
            pages.sort(key=lambda p: p.get("index", 99))
            cands = []
            for p in pages:
                ii = (p.get("imageinfo") or [{}])[0]
                md = ii.get("extmetadata", {})
                lic = strip(md.get("LicenseShortName", {}).get("value"))
                if not OK.match(lic) or "NC" in lic or "ND" in lic:
                    continue
                if min(ii.get("width", 0), ii.get("height", 0)) < 540:
                    continue
                cands.append({"f": p["title"][5:].replace(" ", "_"), "w": ii["width"], "h": ii["height"],
                              "lic": lic, "art": strip(md.get("Artist", {}).get("value"))[:80],
                              "desc": strip(md.get("ImageDescription", {}).get("value"))[:160],
                              "thumb": ii.get("thumburl")})
                if len(cands) >= 12:
                    break
            k = f"{key}-{qi}"
            out[k] = {"q": query, "c": [{x: c[x] for x in c if x != "thumb"} for c in cands]}
            TW, TH = 240, 200
            sheet = Image.new("RGB", (TW * 4 + 50, (TH + 26) * 3 + 10), "white")
            d = ImageDraw.Draw(sheet)
            for i, c in enumerate(cands):
                try:
                    im = Image.open(io.BytesIO(get(c["thumb"]))).convert("RGB")
                    im.thumbnail((TW, TH))
                except Exception:
                    continue
                x, y = 10 + (i % 4) * (TW + 10), 10 + (i // 4) * (TH + 26)
                sheet.paste(im, (x + (TW - im.width) // 2, y + (TH - im.height) // 2))
                d.rectangle((x, y, x + 34, y + 28), fill="red")
                d.text((x + 5, y + 2), str(i), fill="white", font=font)
                d.text((x, y + TH + 4), f'{c["w"]}x{c["h"]} {c["lic"]}'[:34], fill="black", font=small)
                time.sleep(0.2)
            sheet.save(f"work/sheets/{k}.jpg", quality=80)
            print(k, query, len(cands))
    json.dump(out, open("work/search.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def crop(im, mode, fx, fy):
    W, H = {"square": (600, 600), "wide": (960, 540)}[mode]
    w, h = im.size
    s = max(W / w, H / h)
    cw, ch = W / s, H / s
    l = min(max(0, fx * w - cw / 2), w - cw)
    t = min(max(0, fy * h - ch / 2), h - ch)
    return im.crop((round(l), round(t), round(l + cw), round(t + ch))).resize((W, H), Image.LANCZOS)

def fetch():
    req = json.load(open("work/fetch_req.json", encoding="utf-8"))
    res = []
    for r in req:
        url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(r["f"]) + "?width=1600"
        os.makedirs(os.path.dirname(r["out"]), exist_ok=True)
        if r["mode"] == "flag":
            im = Image.open(io.BytesIO(get(url.replace("width=1600", "width=480")))).convert("RGBA")
            im = im.resize((max(1, round(im.width * 72 / im.height)), 72), Image.LANCZOS)
            im.save(r["out"], optimize=True)
        else:
            im = Image.open(io.BytesIO(get(url))).convert("RGB")
            out = crop(im, r["mode"], r.get("fx", .5), r.get("fy", .5))
            out.save(r["out"], quality=82, optimize=True, progressive=True)
        p = info(["File:" + r["f"].replace("_", " ")])[0]
        md = (p.get("imageinfo") or [{}])[0].get("extmetadata", {})
        res.append({"out": r["out"], "f": r["f"], "lic": strip(md.get("LicenseShortName", {}).get("value")),
                    "art": strip(md.get("Artist", {}).get("value"))})
        print(r["out"], res[-1]["lic"], res[-1]["art"][:40])
        time.sleep(0.3)
    json.dump(res, open("work/fetch.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

{"search": search, "fetch": fetch}[sys.argv[1]]()
