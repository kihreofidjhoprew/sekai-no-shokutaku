"""新しく載せる料理を選ぶ手がかりを出す(Search Console のデータから)。

使い方: python3 tools/ideas.py [件数]
  1) まだ料理ページがないのに、このサイトが検索結果に出ている検索語
     (= 実際に検索されていて、ページを作れば来てもらえそうな料理)
  2) 直近7日でその前の7日より表示回数が増えている検索語(載っている料理も含む)
gsc/queries.json と gsc/query_days.json は毎朝 gsc.yml が更新する。
"""
import json, re, sys, collections, unicodedata

N = int(sys.argv[1]) if len(sys.argv) > 1 else 25
D = json.load(open("data.json", encoding="utf-8"))["D"]
STOP = "レシピ 作り方 作りかた つくり方 料理 とは 本場 簡単 人気 由来 歴史 意味 材料 食べ方 発音 読み方 有名 名物 郷土料理 伝統料理 国民食 家庭料理 定番 食べ物 たべもの 献立 おすすめ 写真 画像 カロリー 世界 の 風 味 名前 何 なに 発祥 一覧 種類 英語 日本 お店 店 東京 大阪".split()

def norm(s):
    s = unicodedata.normalize("NFKC", s).lower()
    return re.sub(r"[\s・\-ー=〜~()（）「」、,]", "", s)

def kata(s):  # ひらがな→カタカナ
    return "".join(chr(ord(c) + 96) if "ぁ" <= c <= "ゖ" else c for c in s)

names = {}
for d in D:
    base = re.split(r"[(（]", d["n"])[0]
    keys = {base} | set(re.findall(r"[(（]([^)）]+)[)）]", d["n"]))
    keys |= {k for k in re.split(r"[・と]", base) if len(k) >= 3}
    for k in keys:
        k2 = norm(kata(k))
        if len(k2) >= 2:
            names[k2] = d["id"]

def known(q):
    nq = norm(kata(q))
    return any(k in nq for k in names)

def core(q):
    w = [x for x in q.split() if x not in STOP]
    return " ".join(w) if w else q

Q = json.load(open("gsc/queries.json", encoding="utf-8"))
agg = collections.defaultdict(lambda: {"imp": 0, "clk": 0, "pos": [], "pages": collections.Counter(), "qs": set()})
for r in Q["rows"]:
    if known(r["query"]):
        continue
    a = agg[core(r["query"])]
    a["imp"] += r["impressions"]; a["clk"] += r["clicks"]; a["pos"].append(r["position"])
    a["pages"][r["page"]] += r["impressions"]; a["qs"].add(r["query"])
print(f"■ まだページがない検索語({Q['from']}〜{Q['to']}、表示回数の多い順)")
for k, a in sorted(agg.items(), key=lambda kv: -kv[1]["imp"])[:N]:
    pg = ", ".join(p for p, _ in a["pages"].most_common(2))
    print(f"  {k}  表示{a['imp']} クリック{a['clk']} 順位{min(a['pos']):.0f}〜  (出たページ: {pg})")

QD = json.load(open("gsc/query_days.json", encoding="utf-8"))
days = sorted({r[1] for r in QD["rows"]})
if len(days) >= 8:
    last = set(days[-7:]); prev = set(days[-14:-7])
    cur = collections.Counter(); old = collections.Counter()
    for q, day, imp, clk in QD["rows"]:
        c = core(q)
        if day in last: cur[c] += imp
        elif day in prev: old[c] += imp
    rise = [(c, cur[c], old[c]) for c in cur if cur[c] >= 10 and cur[c] >= 2 * max(old[c], 1)]
    print(f"\n■ 直近7日で表示回数が増えた検索語(前の7日の2倍以上)")
    for c, a, b in sorted(rise, key=lambda x: -(x[1] - x[2]))[:N]:
        print(f"  {c}  {b} → {a}" + ("" if known(c) else "  ※まだページなし"))
