#!/usr/bin/env python3
"""既存の料理の「歴史と背景」を、見出しつき小話4本+写真5枚の形式(手本: stollen)に書き直す。

  python3 tools/rewrite.py list [work_out/rank.json]
      まだ書き直していない料理(bg が「## 」で始まらない)を表示する。
      rank.json(rank.php の JSON をそのまま保存したもの)があれば閲覧数の多い順に並べる。
  python3 tools/rewrite.py prep
      work_out/rewrite.json を読み、新しく取る写真の work_out/fetch_req.json を作り、
      流用する写真(keep1/keep2)を work_out/keep/ に退避する。
      続けて python3 tools/actions.py fetch work_out/fetch_req.json を実行する。
  python3 tools/rewrite.py apply
      取得結果(work_out/fetch.json)のライセンス情報を入れて inl.json と data.json を更新する。

work_out/rewrite.json の形:
[{"id": "stollen",
  "bg": "## 見出し1\\n本文…\\n\\n## 見出し2\\n本文…\\n\\n## 見出し3\\n本文…\\n\\n## 見出し4\\n本文…",
  "inl": [  # 小話1〜4の見出しの下に入る写真(4つ)
    {"f": "keep1", "cap": "…"},                # いまの inl1 を流用(cap を省くと元の説明のまま)
    {"f": "keep2"},                            # いまの inl2 を流用
    {"f": "stA-0-3", "cap": "…"},              # 検索候補の参照 <key>-<q>-<i>
    {"f": "File_name.jpg", "cap": "…", "fy": 0.3}]}]   # Commons のファイル名でもよい
"""
import json, os, re, shutil, sys

W = "work_out"
def art(a):
    a = re.sub(r"^No machine-readable author provided\.\s*", "", a or "")
    a = re.sub(r"\s*assumed \(based on copyright claims\)\.?$", "", a)
    a = re.sub(r"\s*\((talk|thảo luận|トーク)\)\S*", "", a)
    a = re.sub(r"^(Unknown author)+$", "作者不明", a.strip(), flags=re.I)
    m = re.match(r"The original uploader was (.+?) at .*Wikipedia", a)
    if m: a = m.group(1)
    a = a.strip()
    if not a or re.search(r"file history", a, re.I): return "Wikimedia Commons の投稿者"
    return a if len(a) <= 60 else a[:57] + "…"

cmd = sys.argv[1] if len(sys.argv) > 1 else ""
if cmd == "list":
    D = json.load(open("data.json", encoding="utf-8"))["D"]
    todo = [d for d in D if not d["bg"].startswith("## ")]
    rank = {}
    rp = sys.argv[2] if len(sys.argv) > 2 else f"{W}/rank.json"
    if os.path.exists(rp):
        for k, x in enumerate(json.load(open(rp, encoding="utf-8"))): rank[x["id"]] = (k, x.get("n"))
    todo.sort(key=lambda d: (rank.get(d["id"], (10**6,))[0], d.get("ad", "")))
    print(f"未対応 {len(todo)} 皿 / 全 {len(D)} 皿")
    for d in todo[:30]:
        print(d["id"], d["n"], d["c"], "閲覧:", rank.get(d["id"], (None, "-"))[1])
elif cmd == "prep":
    R = json.load(open(f"{W}/rewrite.json", encoding="utf-8"))
    S = json.load(open(f"{W}/search_all.json", encoding="utf-8")) if os.path.exists(f"{W}/search_all.json") else {}
    os.makedirs(f"{W}/keep", exist_ok=True)
    req = []
    for x in R:
        i = x["id"]; P = x["bg"].split("\n\n")
        assert len(P) == 4 and all(re.match(r"^## .+\n.+", p, re.S) for p in P), f"{i}: bg は「## 見出し」つき4段落"
        assert len(x["inl"]) == 4, f"{i}: inl は4つ"
        for n in (1, 2):
            if os.path.exists(f"img/inl/{i}-{n}.jpg"): shutil.copy(f"img/inl/{i}-{n}.jpg", f"{W}/keep/{i}-{n}.jpg")
        for n, p in enumerate(x["inl"], 1):
            f = p["f"]
            if f in ("keep1", "keep2"): continue
            m = re.match(r"^(.+)-(\d+)-(\d+)$", f)
            if m and f"{m.group(1)}-{m.group(2)}" in S:
                f = S[f"{m.group(1)}-{m.group(2)}"]["c"][int(m.group(3))]["f"]; p["f"] = f
            req.append({"f": f, "out": f"img/inl/{i}-{n}.jpg", "mode": "wide", "fx": p.get("fx", .5), "fy": p.get("fy", .5)})
    json.dump(R, open(f"{W}/rewrite.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(req, open(f"{W}/fetch_req.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(req), "files to fetch")
elif cmd == "apply":
    R = json.load(open(f"{W}/rewrite.json", encoding="utf-8"))
    F = {x["out"]: x for x in json.load(open(f"{W}/fetch.json", encoding="utf-8"))} if os.path.exists(f"{W}/fetch.json") else {}
    I = json.load(open("inl.json", encoding="utf-8")); old = dict(I)
    for x in R:
        i = x["id"]
        for n, p in enumerate(x["inl"], 1):
            if p["f"] in ("keep1", "keep2"):
                e = int(p["f"][-1]); shutil.copy(f"{W}/keep/{i}-{e}.jpg", f"img/inl/{i}-{n}.jpg")
                v = dict(old[f"{i}-{e}"])
                if p.get("cap"): v["cap"] = p["cap"]
            else:
                r = F[f"img/inl/{i}-{n}.jpg"]; assert r["f"] == p["f"], (i, n)
                v = {"cap": p["cap"], "f": r["f"], "lic": r["lic"], "art": art(r["art"])}
            if p.get("art"): v["art"] = p["art"]
            I[f"{i}-{n}"] = {k: v[k] for k in ("cap", "f", "lic", "art")}
    json.dump(I, open("inl.json", "w", encoding="utf-8"), ensure_ascii=False)
    BG = {x["id"]: x["bg"] for x in R}
    D = json.load(open("data.json", encoding="utf-8"))
    for d in D["D"]:
        if d["id"] in BG: d["bg"] = BG[d["id"]]; d["up"] = __import__("datetime").date.today().isoformat()
        for x in R:
            if x["id"] == d["id"]:
                for k in ("st", "sd", "x"):
                    if x.get(k): d[k] = x[k]
    json.dump(D, open("data.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for x in R:
        if not x.get("st"): print("警告: st(検索結果のタイトル用のひと言)がありません:", x["id"])
        for n in range(1, 5): print(f"{x['id']}-{n}", I[f"{x['id']}-{n}"]["cap"], "|", I[f"{x['id']}-{n}"]["art"])
else:
    print(__doc__)
