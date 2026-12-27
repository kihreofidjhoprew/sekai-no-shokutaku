#!/usr/bin/env python3
"""site/ をさくらの www へ FTPS で送る（前回から変わったファイルだけ）。
環境変数: FTP_SERVER, FTP_USERNAME, FTP_PASSWORD
使い方: python3 tools/deploy.py site www
"""
import hashlib, os, subprocess, sys, tempfile

local, remote = sys.argv[1], sys.argv[2]
MAN = ".deploy-manifest.txt"
host, user = os.environ["FTP_SERVER"], os.environ["FTP_USERNAME"]
os.environ["LFTP_PASSWORD"] = os.environ["FTP_PASSWORD"]

SET = ("set ftp:ssl-force true; set ftp:ssl-protect-data true; "
       "set ssl:verify-certificate yes; set net:max-retries 3; "
       "set net:reconnect-interval-base 5; set net:timeout 30; ")

def lftp(script):
    return subprocess.run(["lftp", "--env-password", "-u", user, host, "-e", SET + script + "; bye"],
                          capture_output=True, text=True)

def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        h.update(f.read())
    return h.hexdigest()

new = {n: sha(os.path.join(local, n)) for n in sorted(os.listdir(local))
       if os.path.isfile(os.path.join(local, n))}

tmp = tempfile.mkdtemp()
old = {}
r = lftp(f"get {remote}/{MAN} -o {tmp}/old.txt")
if r.returncode == 0 and os.path.exists(f"{tmp}/old.txt"):
    for line in open(f"{tmp}/old.txt", encoding="utf-8"):
        h, _, n = line.rstrip("\n").partition("  ")
        if n:
            old[n] = h
    print(f"前回の記録: {len(old)} ファイル")
else:
    print("前回の記録なし: すべて送ります")

todo = [n for n, h in new.items() if old.get(n) != h]
# 画像・CSS・JS を先に送り、HTML は最後に送る(新しいHTMLが古いJSを読み込んでしまわないように)
todo.sort(key=lambda n: n.endswith(".html"))
print(f"送るファイル: {len(todo)} / {len(new)}")

with open(f"{tmp}/{MAN}", "w", encoding="utf-8") as f:
    for n, h in new.items():
        f.write(f"{h}  {n}\n")

# 1本の接続でまとめて送る。PAR 本の接続を同時に使う。
# 画像・CSS・JS を全部送り終えてから HTML を送る。
from concurrent.futures import ThreadPoolExecutor
PAR = 4

def send(part):
    sc = os.path.join(tmp, f"put{id(part)}.lftp")
    with open(sc, "w", encoding="utf-8") as f:
        f.write(SET.replace("; ", "\n"))
        f.write(f"open --env-password -u {user} {host}\n")
        for n in part:
            f.write(f'put -O {remote} "{os.path.join(local, n)}"\n')
        f.write("bye\n")
    return subprocess.run(["lftp", "-f", sc], capture_output=True, text=True)

done = 0
for phase in ([n for n in todo if not n.endswith(".html")], [n for n in todo if n.endswith(".html")]):
    if not phase:
        continue
    parts = [phase[i::PAR] for i in range(PAR) if phase[i::PAR]]
    with ThreadPoolExecutor(len(parts)) as ex:
        for r in ex.map(send, parts):
            if r.returncode != 0:
                print(r.stdout[-2000:], r.stderr[-2000:])
                sys.exit("アップロードに失敗しました")
    done += len(phase)
    print(f"  {done}/{len(todo)} 完了")

# 今回の組み立てでなくなったファイル(消した記事など)をサーバーからも消す。
# 組み立ての失敗で大量に消えるのを防ぐため、50件を超えるときは消さない。
gone = [n for n in old if n not in new]
if gone and len(gone) <= 50:
    r = lftp("; ".join(f'rm -f "{remote}/{n}"' for n in gone))
    print(f"サーバーから消したファイル: {len(gone)} ({', '.join(gone[:10])})")
elif gone:
    print(f"なくなったファイルが {len(gone)} 件と多いので、念のため消しません")

r = lftp(f"put -O {remote} {tmp}/{MAN}")
if r.returncode != 0:
    print(r.stderr[-2000:])
    sys.exit("記録ファイルの保存に失敗しました")
print("公開完了")
