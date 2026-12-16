#!/usr/bin/env python3
"""料理バッチ(work_out/batch.json: 料理dictのリスト)を仕上げる。
写真の f には Commons のファイル名か、検索候補の参照 "<key>-<q>-<i>"(例 "stollen-0-11")を書く。
新しい国の国旗は "newflags": {"gr": "Flag_of_Greece.svg"} のように料理dictに書く。
  python3 tools/finalize.py prep   -> 参照を解決し work_out/fetch_req.json を作る
  python3 tools/finalize.py write  -> work_out/fetch.json のライセンス情報を入れて new/<id>.json を書く
"""
import datetime, json, re, sys
B = "work_out/batch.json"
D = json.load(open(B, encoding="utf-8"))
SLOTS0 = lambda i: [("photo", f"img/{i}.jpg", "square"), ("hist", f"img/hist/{i}.jpg", "wide"),
                   ("inl1", f"img/inl/{i}-1.jpg", "wide"), ("inl2", f"img/inl/{i}-2.jpg", "wide"),
                   ("inl3", f"img/inl/{i}-3.jpg", "wide"), ("inl4", f"img/inl/{i}-4.jpg", "wide")]
def art(a):
    a = re.sub(r"^No machine-readable author provided\.\s*", "", a)
    a = re.sub(r"\s*assumed \(based on copyright claims\)\.?$", "", a)
    m = re.match(r"The original uploader was (.+?) at .*Wikipedia", a)
    if m: a = m.group(1)
    m = re.match(r"This image was produced by me, ([^(.,]+)", a)
    if m: a = m.group(1)
    a = a.strip()
    if not a or re.search(r"file history", a, re.I):
        return "Wikimedia Commons の投稿者"
    return a if len(a) <= 60 else a[:57] + "…"
if sys.argv[1] == "prep":
    S = json.load(open("work_out/search_all.json", encoding="utf-8"))
    req = []
    for d in D:
        for k, out, mode in [x for x in SLOTS0(d["id"]) if x[0] in d]:
            f = d[k]["f"]
            m = re.match(r"^(.+)-(\d+)-(\d+)$", f)
            if m and f"{m.group(1)}-{m.group(2)}" in S:
                f = S[f"{m.group(1)}-{m.group(2)}"]["c"][int(m.group(3))]["f"]
                d[k]["f"] = f
            req.append({"f": f, "out": out, "mode": mode, "fx": d[k].get("fx", .5), "fy": d[k].get("fy", .5)})
        for c, f in d.get("newflags", {}).items():
            req.append({"f": f, "out": f"img/flags/{c}.png", "mode": "flag"})
    json.dump(D, open(B, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(req, open("work_out/fetch_req.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(req), "files")
else:
    R = {x["out"]: x for x in json.load(open("work_out/fetch.json", encoding="utf-8"))}
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d")
    for d in D:
        for k, out, _ in [x for x in SLOTS0(d["id"]) if x[0] in d]:
            r = R[out]; assert r["f"] == d[k]["f"], out
            d[k]["lic"] = r["lic"]; d[k]["art"] = art(r["art"])
            d[k].pop("fx", None); d[k].pop("fy", None)
        fc = {}
        for c, f in d.pop("newflags", {}).items():
            r = R[f"img/flags/{c}.png"]; fc[c] = {"f": f, "lic": r["lic"], "art": art(r["art"]) or "Wikimedia Commons"}
        d["flagcred"] = fc; d["ad"] = today
        json.dump(d, open(f"new/{d['id']}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("new/" + d["id"] + ".json")
