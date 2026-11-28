#!/usr/bin/env python3
"""GitHub Actions の Commons 検索・取得を、このリポジトリのクローンから呼び出す。
  python3 tools/actions.py search work_out/search_req.json
      -> work_out/search_all.json(これまでの検索結果に追記) と work_out/sheets/*.jpg
  python3 tools/actions.py fetch work_out/fetch_req.json
      -> 画像を img/... にコピーし、work_out/fetch.json にライセンス情報
"""
import json, os, shutil, subprocess, sys, time
R = "kihreofidjhoprew/sekai-no-shokutaku"
mode, req = sys.argv[1], sys.argv[2]
WT = "/tmp/wk"
def sh(c):
    r = subprocess.run(c, shell=True, text=True, capture_output=True)
    if r.returncode:
        sys.exit(f"失敗: {c}\n{r.stdout}\n{r.stderr}")
    return r.stdout.strip()
sh("git fetch -q --depth=1 origin +work:refs/remotes/origin/work")
if not os.path.exists(WT):
    sh(f"git worktree add -f --detach {WT} origin/work")
else:
    sh(f"git -C {WT} checkout -q -f --detach origin/work")
os.makedirs(f"{WT}/work", exist_ok=True)
shutil.copy(req, f"{WT}/work/{mode}_req.json")
sh(f"git -C {WT} add work && git -C {WT} -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m '{mode} request' --allow-empty")
sh(f"git -C {WT} -c push.negotiate=true push -q origin HEAD:work")
before = sh(f"gh run list -R {R} -w commons.yml -L 1 --json databaseId -q '.[0].databaseId' || true")
sh(f"gh workflow run commons.yml -R {R} --ref main -f mode={mode}")
rid = None
for _ in range(40):
    time.sleep(10)
    cur = sh(f"gh run list -R {R} -w commons.yml -L 1 --json databaseId -q '.[0].databaseId'")
    if cur and cur != before:
        rid = cur; break
if not rid: sys.exit("ワークフローが始まりませんでした")
for _ in range(90):
    st = sh(f"gh run view {rid} -R {R} --json status,conclusion -q '.status+\" \"+.conclusion'")
    if st.startswith("completed"): break
    time.sleep(15)
print("run", rid, st)
if "success" not in st:
    print(sh(f"gh run view {rid} -R {R} --log-failed | tail -40")); sys.exit(1)
sh("git fetch -q --depth=1 origin +work:refs/remotes/origin/work")
sh(f"git -C {WT} checkout -q -f --detach origin/work")
os.makedirs("work_out/sheets", exist_ok=True)
if mode == "search":
    allp = "work_out/search_all.json"
    A = json.load(open(allp, encoding="utf-8")) if os.path.exists(allp) else {}
    S = json.load(open(f"{WT}/work/search.json", encoding="utf-8"))
    A.update(S); json.dump(A, open(allp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for k in S:
        shutil.copy(f"{WT}/work/sheets/{k}.jpg", f"work_out/sheets/{k}.jpg")
        print(k, len(S[k]["c"]), S[k]["q"])
else:
    F = json.load(open(f"{WT}/work/fetch.json", encoding="utf-8"))
    for x in F:
        os.makedirs(os.path.dirname(x["out"]), exist_ok=True)
        shutil.copy(f"{WT}/{x['out']}", x["out"])
        print(x["out"], "|", x["lic"], "|", x["art"][:50])
    json.dump(F, open("work_out/fetch.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
