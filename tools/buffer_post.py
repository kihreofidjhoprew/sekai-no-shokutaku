#!/usr/bin/env python3
"""その日に追加した料理を Buffer 経由で X(@sekaishokutaku)に予約投稿する。
  python3 tools/buffer_post.py test   -> 1皿分を Buffer の「下書き」に入れて動作確認(投稿はしない)
  python3 tools/buffer_post.py daily  -> 今日(日本時間)追加した未投稿の料理を、最大10件(1日3〜5皿追加なので通常3〜5件)、7時前後から約90分(72〜108分のばらつき)おきに予約
環境変数: BUFFER_API_KEY
投稿済みの記録: x_posted.json {"料理id": "予約した日"}
"""
import datetime, json, os, sys, urllib.request

API = "https://api.buffer.com"
SITE = "https://tabisurukitchen.com"
KEY = os.environ.get("BUFFER_API_KEY", "").strip()
JST = datetime.timezone(datetime.timedelta(hours=9))
LOG = "x_posted.json"
MAX_PER_DAY = 10

def gql(query, variables=None):
    body = json.dumps({"query": query, "variables": variables or {}}).encode()
    req = urllib.request.Request(API, data=body, headers={
        "Authorization": "Bearer " + KEY, "Content-Type": "application/json",
        "User-Agent": "sekai-no-shokutaku/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            res = json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"Buffer API エラー HTTP {e.code}: {e.read()[:500]!r}")
    if res.get("errors"):
        sys.exit("Buffer API エラー: " + json.dumps(res["errors"], ensure_ascii=False)[:800])
    return res["data"]

def x_channel():
    orgs = gql("query { account { organizations { id name } } }")["account"]["organizations"]
    for o in orgs:
        chs = gql("query($o:OrganizationId!){ channels(input:{organizationId:$o}) { id name service isQueuePaused } }",
                  {"o": o["id"]})["channels"]
        for c in chs:
            if c["service"] in ("twitter", "x"):
                print("チャンネル:", c["name"], c["service"], "停止中" if c.get("isQueuePaused") else "")
                return c["id"]
    sys.exit("Buffer に X のチャンネルが見つかりません。Buffer で @sekaishokutaku を連携してください。")

def flag(code):
    if len(code) != 2: return ""
    return "".join(chr(0x1F1E6 + ord(ch) - 97) for ch in code.lower())

def wlen(s):  # X の文字数(全角は2、URLは23として数える)
    return sum(1 if ord(ch) < 0x1100 else 2 for ch in s)

import random
HOOKS = [
    "今日の世界の一皿は、{c}から。",
    "{c}の食卓をのぞいてみると、こんな一皿が。",
    "{c}の人にとっての「ふるさとの味」がこちら。",
]
def first_sentence(t):
    s = t.split("。")[0]
    return s + "。" if s else t

def text_for(d, flags):
    fl = flag(flags.get(d["id"], [["", ""]])[0][0])
    country = d["c"].split("(")[0].split("・")[0]
    marks = ("🌶️" * d.get("s", 0)) + ("☠️" if d.get("p") else "")
    hook = d.get("x") or random.Random(d["id"]).choice(HOOKS).format(c=country)
    hook = hook.replace("\n", "")  # 書き出しは改行せず一続きにする
    if not d.get("x"):
        if d.get("p"): hook = "⚠️下ごしらえを間違えると毒になる!? " + hook
        elif d.get("s", 0) >= 3: hook = "🔥汗が噴き出す激辛注意。" + hook
    url = f"{SITE}/{d['id']}.html"
    tag = "#" + country.replace(" ", "") + "料理"
    def build(h, extra):
        return (f"{h}\n\n{d['n']} ― {d['c']}{(' ' + marks) if marks else ''}\n"
                f"{extra}"
                f"\n{tag}")
    desc = "" if d.get("x") else first_sentence(d["d"]) + "\n"
    t = build(hook, desc)
    if wlen(t) > 280:
        t = build(hook, "")
    while wlen(t) > 280 and len(hook) > 10:
        hook = hook[:-2]; t = build(hook.rstrip("、。") + "…", "")
    return t

def create(channel, text, image, due=None, draft=False):
    inp = {"text": text, "channelId": channel, "schedulingType": "automatic",
           "assets": [{"image": {"url": image}}]}
    if draft:
        inp.update(mode="addToQueue", saveToDraft=True)
    else:
        inp.update(mode="customScheduled", dueAt=due)
    q = ("mutation($i:CreatePostInput!){ createPost(input:$i){ "
         "... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }")
    r = gql(q, {"i": inp})["createPost"]
    if "message" in r and "post" not in r:
        sys.exit("予約に失敗: " + r["message"])
    return r["post"]

def main():
    if not KEY:
        sys.exit("BUFFER_API_KEY が設定されていません")
    mode = sys.argv[1]
    data = json.load(open("data.json", encoding="utf-8"))
    D = data["D"]
    flags = json.load(open("flags2.json", encoding="utf-8"))
    log = json.load(open(LOG, encoding="utf-8")) if os.path.exists(LOG) else {}
    ch = x_channel()
    now = datetime.datetime.now(JST)
    if mode == "test":
        tid = sys.argv[2] if len(sys.argv) > 2 else None
        d = next(x for x in D if x["id"] == tid) if tid else sorted(D, key=lambda x: -x.get("no", 0))[0]
        t = text_for(d, flags)
        print(t, "\n文字数(X換算):", wlen(t))
        p = create(ch, t, f"{SITE}/{d['id']}.jpg", draft=True)
        print("下書きを作成しました:", p["id"])
        return
    if mode == "status":
        orgs = gql("query { account { organizations { id } } }")["account"]["organizations"]
        want = set(sys.argv[2].split(",")) if len(sys.argv) > 2 and sys.argv[2] else None
        for st in ("sent", "error", "scheduled"):
            q = ('query($o:OrganizationId!){ posts(first:20, input:{organizationId:$o, filter:{status:[%s], channelIds:["%s"]}})'
                 '{ edges { node { id text createdAt } } } }') % (st, ch)
            try:
                r = gql(q, {"o": orgs[0]["id"]})
            except SystemExit as e:
                print(st, "取得失敗", e); continue
            for e in r["posts"]["edges"]:
                n = e["node"]
                if want is None or n["id"] in want:
                    print(st, n["id"], n["text"].split("\n")[0][:40])
        return
    if mode == "delete":  # delete postid,postid,...  予約を取り消す
        for pid in sys.argv[2].split(","):
            r = gql("mutation($i:DeletePostInput!){ deletePost(input:$i){ __typename ... on MutationError { message } } }", {"i": {"id": pid}})
            print("削除:", pid, r["deletePost"])
        return
    if mode == "replace":  # replace 旧postid:料理id:HH:MM,...  旧予約を消して同じ時刻に作り直す
        for item in sys.argv[2].split(","):
            pid, i, hm = item.split(":", 2)
            hh, mm = map(int, hm.split(":"))
            r = gql("mutation($i:DeletePostInput!){ deletePost(input:$i){ __typename ... on MutationError { message } } }", {"i": {"id": pid}})
            print("削除:", i, r["deletePost"])
            d = next(x for x in D if x["id"] == i)
            s = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
            due = s.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
            p = create(ch, text_for(d, flags), f"{SITE}/{d['id']}.jpg", due=due)
            print("予約:", d["n"], s.strftime("%H:%M"), p["id"])
        return
    if mode == "custom":  # custom id1,id2,... HH:MM 間隔(分)
        ids = sys.argv[2].split(",")
        hh, mm = map(int, sys.argv[3].split(":")); step = int(sys.argv[4])
        start = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
        if start < now + datetime.timedelta(minutes=5):
            start = now + datetime.timedelta(minutes=5)
        for k, i in enumerate(ids):
            d = next(x for x in D if x["id"] == i)
            s = start + datetime.timedelta(minutes=step * k)
            due = s.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
            p = create(ch, text_for(d, flags), f"{SITE}/{d['id']}.jpg", due=due)
            log[i] = "custom-" + now.strftime("%Y-%m-%d")
            json.dump(log, open(LOG, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
            print("予約:", d["n"], s.strftime("%H:%M"), p["id"])
        return
    if mode == "trial":
        ids = sys.argv[2].split(",")
        for k, i in enumerate(ids):
            d = next(x for x in D if x["id"] == i)
            s = now + datetime.timedelta(minutes=5 + 10 * k)
            due = s.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
            p = create(ch, text_for(d, flags), f"{SITE}/{d['id']}.jpg", due=due)
            log[i] = "trial-" + now.strftime("%Y-%m-%d")
            print("予約:", d["n"], s.strftime("%H:%M"), p["id"])
        json.dump(log, open(LOG, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        return
    today = now.strftime("%Y-%m-%d")
    done_today = sum(1 for v in log.values() if v == today)
    cand = [d for d in sorted(D, key=lambda x: x.get("no", 0)) if d.get("ad") == today and d["id"] not in log]
    room = MAX_PER_DAY - done_today
    cand = cand[:max(0, room)]
    # 1日10件にそろえる: 足りない分は、まだXに出していない過去の料理(書き出し x があるもの)で埋める。
    # 今日の新しい料理が公開される前(朝の定時実行など)に埋めてしまわないよう、
    # 今日の料理が公開済みのとき、または12時を過ぎたときだけ埋める。
    has_new_today = any(d.get("ad") == today for d in D)
    if has_new_today or now.hour >= 12:
        fill = MAX_PER_DAY - done_today - len(cand)
        if fill > 0:
            pool = [d for d in D if log.get(d["id"]) == "skip" and d.get("x") and d.get("ad") != today]
            random.Random(today + "fill").shuffle(pool)
            if len(pool) < fill:
                # まだ出していない料理を使い切ったら、前回の投稿から28日以上たった料理を、古い順にもう一度出す
                old = (now - datetime.timedelta(days=28)).strftime("%Y-%m-%d")
                again = sorted([d for d in D if d.get("x") and d.get("ad") != today and d not in pool
                                and str(log.get(d["id"], ""))[:2] == "20" and log[d["id"]] <= old],
                               key=lambda d: (log[d["id"]], d["id"]))
                pool = pool + again
            cand = cand + pool[:fill]
            if len(pool) < fill:
                print("X用の書き出しがある過去の料理が足りず", fill - len(pool), "件埋められませんでした")
    if not cand:
        print("今日予約する料理はありません(済み", done_today, "件)")
        return
    # 見られやすい時間帯(朝の通勤・昼休み・夜)に寄せて予約する。毎日少しずつずらして機械的に見えないようにする。
    rnd = random.Random(today)
    PEAK = ["07:05", "07:48", "08:30", "12:08", "12:50", "18:35", "19:40", "20:35", "21:30", "22:22"]
    base = []
    for hm in PEAK:
        h, m = map(int, hm.split(":"))
        base.append(now.replace(hour=h, minute=m, second=0, microsecond=0)
                    + datetime.timedelta(minutes=rnd.randint(-7, 7), seconds=rnd.randint(0, 59)))
    earliest = now + datetime.timedelta(minutes=10)
    slots = [t for t in base[done_today:] if t >= earliest]
    # 時間帯の枠が足りないとき(昼過ぎに実行した日など)は、午後(13:30〜)のすき間に40分前後あけて足す
    t = max(earliest, now.replace(hour=13, minute=30, second=0, microsecond=0))
    while len(slots) < len(cand):
        t = t + datetime.timedelta(minutes=rnd.randint(36, 48), seconds=rnd.randint(0, 59))
        if t >= now.replace(hour=18, minute=0, second=0, microsecond=0):
            break
        slots.append(t)
    t = max(slots) if slots else earliest
    while len(slots) < len(cand):
        t = t + datetime.timedelta(minutes=rnd.randint(36, 48), seconds=rnd.randint(0, 59))
        slots.append(t)
    slots = sorted(slots)[:len(cand)]
    # 夜23時以降や翌日に回る予約は作らない(深夜の連投を防ぐ)
    limit = now.replace(hour=23, minute=0, second=0, microsecond=0)
    keep = [(d, s) for d, s in zip(cand, slots) if s <= limit]
    if len(keep) < len(cand):
        print("23時までに入らない", len(cand) - len(keep), "件は予約しません")
    for d, s in keep:
        due = s.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
        p = create(ch, text_for(d, flags), f"{SITE}/{d['id']}.jpg", due=due)
        log[d["id"]] = today
        json.dump(log, open(LOG, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        print("予約:", d["n"], s.strftime("%H:%M"), p["id"])

main()
