#!/usr/bin/env python3
"""Search Console の検索パフォーマンスを取得して gsc/ に保存する。

認証は次のどちらか(GitHub Actions から環境変数で渡す):
  A) GSC_ACCESS_TOKEN   … Workload Identity 連携で得たアクセストークン
  B) GSC_CLIENT_ID / GSC_CLIENT_SECRET / GSC_REFRESH_TOKEN … OAuth のリフレッシュトークン
対象サイトは GSC_SITE(例: sc-domain:tabisurukitchen.com または https://tabisurukitchen.com/)。

保存するもの:
  gsc/daily/YYYY-MM-DD.json … その日のページ別・検索語別の数字(取得できた最新日)
  gsc/pages.json            … 直近28日の料理ページごとの表示回数・クリック・CTR・平均掲載順位と上位の検索語
  gsc/summary.json          … 直近28日・日別のサイト全体の合計
  gsc/queries.json          … 直近28日の検索語×ページ
  gsc/query_days.json       … 直近28日の検索語×日
  gsc/hourly.json           … 昨日と今日の1時間ごとのサイト全体の数字
数字は速報値(dataState=all)なので、2〜3日後に確定するまで少し変わることがある。
"""
import datetime as dt, json, os, sys, urllib.error, urllib.parse, urllib.request

API = "https://searchconsole.googleapis.com/webmasters/v3/sites/{}/searchAnalytics/query"
SITE = os.environ.get("GSC_SITE", "sc-domain:tabisurukitchen.com")
OUT = "gsc"


def token():
    t = os.environ.get("GSC_ACCESS_TOKEN")
    if t:
        return t
    cid, sec, rt = (os.environ.get(k) for k in ("GSC_CLIENT_ID", "GSC_CLIENT_SECRET", "GSC_REFRESH_TOKEN"))
    if not (cid and sec and rt):
        sys.exit("認証情報がありません(GSC_ACCESS_TOKEN か、GSC_CLIENT_ID/SECRET/REFRESH_TOKEN)")
    body = urllib.parse.urlencode({"client_id": cid, "client_secret": sec,
                                   "refresh_token": rt, "grant_type": "refresh_token"}).encode()
    with urllib.request.urlopen("https://oauth2.googleapis.com/token", body) as r:
        return json.load(r)["access_token"]


TOK = token()


def query(start, end, dims, limit=25000, state="all"):
    rows, start_row = [], 0
    while True:
        req = urllib.request.Request(
            API.format(urllib.parse.quote(SITE, safe="")),
            data=json.dumps({"startDate": start, "endDate": end, "dimensions": dims,
                             "rowLimit": limit, "startRow": start_row, "dataState": state}).encode(),
            headers={"Authorization": "Bearer " + TOK, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req) as r:
                got = json.load(r).get("rows", [])
        except urllib.error.HTTPError as e:
            try:
                lr = urllib.request.Request("https://searchconsole.googleapis.com/webmasters/v3/sites",
                                            headers={"Authorization": "Bearer " + TOK})
                print("このアカウントが見られるサイト:", json.load(urllib.request.urlopen(lr)).get("siteEntry", []))
            except Exception as e2:
                print("サイト一覧の取得にも失敗:", e2)
            sys.exit(f"Search Console API エラー {e.code}: {e.read().decode()[:500]}\n"
                     f"(サイト {SITE} にこのアカウントの権限があるか、GSC_SITE の書き方が合っているか確認してください)")
        rows += got
        if len(got) < limit:
            return rows
        start_row += limit


def r1(x):
    return round(x, 4)


JST = dt.timezone(dt.timedelta(hours=9))
today = dt.datetime.now(JST).date()
end = today - dt.timedelta(days=1)          # 速報値(dataState=all)を使い、昨日までを取る
start28 = end - dt.timedelta(days=27)
S, E = start28.isoformat(), end.isoformat()
os.makedirs(f"{OUT}/daily", exist_ok=True)

# 1) 日別のサイト全体
summ = [{"date": r["keys"][0], "clicks": r["clicks"], "impressions": r["impressions"],
         "ctr": r1(r["ctr"]), "position": r1(r["position"])} for r in query(S, E, ["date"])]
json.dump({"site": SITE, "from": S, "to": E, "days": summ}, open(f"{OUT}/summary.json", "w"),
          ensure_ascii=False, indent=1)

# 2) 最新日のページ×検索語
day = query(E, E, ["page", "query"])
json.dump({"date": E, "rows": [{"page": r["keys"][0], "query": r["keys"][1], "clicks": r["clicks"],
                                "impressions": r["impressions"], "ctr": r1(r["ctr"]),
                                "position": r1(r["position"])} for r in day]},
          open(f"{OUT}/daily/{E}.json", "w"), ensure_ascii=False, indent=0)

# 3) 直近28日のページ別と、ページごとの上位検索語
pages = {}
for r in query(S, E, ["page"]):
    pages[r["keys"][0]] = {"clicks": r["clicks"], "impressions": r["impressions"],
                           "ctr": r1(r["ctr"]), "position": r1(r["position"]), "queries": []}
for r in query(S, E, ["page", "query"]):
    p = pages.get(r["keys"][0])
    if p is not None:
        p["queries"].append([r["keys"][1], r["clicks"], r["impressions"], r1(r["position"])])
out = {}
for url, p in pages.items():
    p["queries"] = sorted(p["queries"], key=lambda q: -q[2])[:10]
    name = url.rstrip("/").rsplit("/", 1)[-1] or "index.html"
    out[name[:-5] if name.endswith(".html") else name] = {"url": url, **p}
json.dump({"site": SITE, "from": S, "to": E, "pages": dict(sorted(out.items(), key=lambda kv: -kv[1]["impressions"]))},
          open(f"{OUT}/pages.json", "w"), ensure_ascii=False, indent=1)

# 4) 直近2日の1時間ごとのサイト全体(速報。数字はあとで少し変わることがある)
# 検索語ごとの28日間の数字(どのページに出たか)と、日ごとの推移。新しく載せる料理を選ぶ手がかりにする(tools/ideas.py)
qp = query(S, E, ["query", "page"])
json.dump({"from": S, "to": E, "rows": [{"query": r["keys"][0], "page": r["keys"][1].rsplit("/", 1)[-1].replace(".html", ""),
           "clicks": r["clicks"], "impressions": r["impressions"], "position": r1(r["position"])} for r in qp]},
          open(f"{OUT}/queries.json", "w"), ensure_ascii=False, indent=0)
qd = query(S, E, ["query", "date"])
json.dump({"from": S, "to": E, "rows": [[r["keys"][0], r["keys"][1], r["impressions"], r["clicks"]] for r in qd]},
          open(f"{OUT}/query_days.json", "w"), ensure_ascii=False, separators=(",", ":"))
hr = query((today - dt.timedelta(days=1)).isoformat(), today.isoformat(), ["hour"], state="hourly_all")
json.dump({"site": SITE, "hours": [{"hour": r["keys"][0], "clicks": r["clicks"], "impressions": r["impressions"],
                                    "position": r1(r["position"])} for r in hr]},
          open(f"{OUT}/hourly.json", "w"), ensure_ascii=False, indent=1)

tc = sum(d["clicks"] for d in summ); ti = sum(d["impressions"] for d in summ)
print(f"{S}〜{E}: クリック {tc} / 表示 {ti} / ページ {len(out)} / 最新日の行 {len(day)}")
