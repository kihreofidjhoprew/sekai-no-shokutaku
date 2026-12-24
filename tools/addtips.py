"""掲載済みの料理に「代用できる材料(sub)」と「うまく作るコツ(tips)」を足す。

使い方:
  python3 tools/addtips.py list [N]        まだコツがない料理を、閲覧数の多い順に N 皿(既定5)表示
  python3 tools/addtips.py show id ...     その料理の材料と手順を表示(書く前の確認用)
  python3 tools/addtips.py apply work_out/tips.json
     tips.json = {"料理id": {"sub": [["材料名","代用のしかた","買える場所"], ...],
                             "tips": ["コツ1", "コツ2", ...]}, ...}
- sub は手に入りにくい材料だけ。日本のスーパーで買えるものしかない料理は [] でよい
- tips は2〜3行、1行80字以内。「作ってみた」など体験したふりの書き方はしない
- 書いた料理は更新日(up)を今日にする
"""
import json, sys, datetime

data = json.load(open("data.json", encoding="utf-8"))
by = {d["id"]: d for d in data["D"]}
cmd = sys.argv[1] if len(sys.argv) > 1 else "list"

if cmd == "list":
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    try:
        rank = [r["id"] for r in json.load(open("work_out/rank.json", encoding="utf-8"))]
    except Exception:
        rank = []
    order = [i for i in rank if i in by] + [d["id"] for d in data["D"] if d["id"] not in rank]
    todo = [i for i in order if "tips" not in by[i]]
    print(f"コツ未追加 {len(todo)} 皿 / 全 {len(data['D'])} 皿")
    for i in todo[:n]:
        print(i, by[i]["n"], by[i]["c"])
elif cmd == "show":
    for i in sys.argv[2:]:
        d = by[i]
        print("■", i, d["n"], d["c"])
        print("材料:", " / ".join(x if isinstance(x, str) else f"{x[0]} {x[1]}" for x in d["ing"]))
        for k, h in enumerate(d["h"], 1):
            print(f"{k}. {h}")
elif cmd == "apply":
    add = json.load(open(sys.argv[2], encoding="utf-8"))
    today = datetime.date.today().isoformat()
    n = 0
    for i, v in add.items():
        if i not in by:
            print("知らない料理id:", i); continue
        sub, tips = v.get("sub", []), v.get("tips", [])
        bad = [t for t in tips if len(t) > 80] + [s for s in sub if not (isinstance(s, list) and 2 <= len(s) <= 3)]
        if not 2 <= len(tips) <= 3 or bad:
            print("見送り(コツは2〜3行・80字以内、代用は[材料,代用,買える場所]):", i, bad); continue
        by[i]["sub"] = sub
        by[i]["tips"] = tips
        by[i]["up"] = today
        n += 1
    json.dump(data, open("data.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("コツを追加:", n, "皿 / コツがある料理:", sum(1 for d in data["D"] if "tips" in d), "皿")
