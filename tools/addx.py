"""掲載済みの料理に X 投稿用の書き出し(x)を追加する。サイトの表示は変わらない。

使い方: python3 tools/addx.py work_out/addx.json [--replace]
  addx.json = {"料理id": "書き出しの文章", ...}
- 既に x がある料理は上書きしない(--replace を付けたときだけ書き換える)
- 85〜100字・絵文字なし をチェックする
"""
import json, re, sys
add = json.load(open(sys.argv[1], encoding="utf-8"))
data = json.load(open("data.json", encoding="utf-8"))
by = {d["id"]: d for d in data["D"]}
emoji = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
n = 0
for i, x in add.items():
    x = x.strip()
    if i not in by: print("知らない料理id:", i); continue
    if by[i].get("x") and "--replace" not in sys.argv: print("既に書き出しあり(上書きしない):", i); continue
    L = len(x.replace("\n", ""))
    if not 80 <= L <= 100 or emoji.search(x):
        print(f"文字数か絵文字の問題で見送り: {i} ({L}字)"); continue
    by[i]["x"] = x; n += 1
json.dump(data, open("data.json", "w", encoding="utf-8"), ensure_ascii=False)
print("書き出しを追加:", n, "件 / X用の書き出しがある料理:", sum(1 for d in data["D"] if d.get("x")))
