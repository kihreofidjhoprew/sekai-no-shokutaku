# 既存の料理を毎晩5皿、小話形式に書き直す手順(無人実行用)

すでに載っている料理の「歴史と背景」を、シュトーレン(data.json の stollen)と同じ形に書き直す。
誰も見ていないので、質問せずに最後まで進める。レシピ・材料・説明文・料理写真は変えない(歴史と背景と本文中の写真だけ)。

## 1. 対象を5皿選ぶ
1. `cd /home/claude/world-food && git pull -q`
2. 閲覧数の順位を取る: クラウドブラウザ(mcp__remote-browser__browser_navigate)で `https://tabisurukitchen.com/rank.php?n=300` を開き、表示された JSON をそのまま `work_out/rank.json` に保存する(シェルからはこのサイトに届かない)。取れなければ rank.json なしで進める。
3. `python3 tools/rewrite.py list` で、まだ書き直していない料理を閲覧数の多い順に表示し、上から5皿選ぶ(資料や写真が足りない料理は飛ばしてよい。最低1皿)。

## 2. 調べて書く
各料理について、いまの bg(data.json)と写真の説明(hist.json, inl.json の `<id>-1`, `<id>-2`)を読み、次の形で書き直す。
- bg は**見出しつきの小話4本**。各段落は `## 見出し\n本文`、段落どうしは `\n\n` で区切る。本文は各280〜450字、です・ます調。
  - 1本目: 見出しは「〇〇ってどんな料理？」(お菓子なら「どんなお菓子？」)。材料と作り方の特徴、いつ・どこで・どう食べるか、名前の意味など基本の話。
  - 2〜4本目: 人の興味を引く小話。見出しは読みたくなる短いひと言(例「2万4,000人分！ 王さまの巨大シュトーレン」「経済危機の名前になったスープ」「大統領でさえ横入り？ 3時間待ちの名店」)。いまの bg の内容は活かしつつ、日本であまり知られていない話を優先する: 意外な数字、歴史上の人物や事件との関わり、戦争・移民・政治と暮らし、名前や法律・ルール、最近のニュース(年を書く)、科学のしくみなど。
- 事実は WebSearch(必要なら WebFetch)で確かめてから書く。英語や現地語の資料も探す。確かめられない話は使わないか「〜といわれる」「〜という説がある」と書く。年代・数字は資料で確かめたものだけ。他サイトの文章を写さず自分の言葉で書く。
- 戦争や災害などつらい話題は、事実を落ち着いて、人々への敬意をもって書く。

## 3. 写真
写真は5枚: 冒頭の hist(そのまま)と、小話1〜4の見出しのすぐ下に入る inl1〜inl4。
- いまの inl1/inl2 は、合う小話があれば `"keep1"` / `"keep2"` で流用する(cap を書き直してもよい)。足りない分は新しく探す(1皿2枚程度)。5枚すべて別の写真にする。
- 検索: `work_out/search_req.json` に `{"<英小文字のキー>": ["検索語", ...]}` を書き `python3 tools/actions.py search work_out/search_req.json`。キーは毎回新しい名前にする(同じキーは上書きされる)。候補一覧 `work_out/sheets/<key>-<n>.jpg` を Read で見て選び、説明は `work_out/search_all.json` で確かめる(撮影場所が違う写真に、違う場所の説明をつけない)。
- 写真の選び方は RUNBOOK_DAILY.md の「写真の選び方」と同じ(歴史上の人物の肖像画・古い写真は可。縦長は `fy` で調整)。

## 4. 反映
1. `work_out/rewrite.json` を書く(形式は `python3 tools/rewrite.py` の説明を参照)。
2. `python3 tools/rewrite.py prep` → `python3 tools/actions.py fetch work_out/fetch_req.json` → `python3 tools/rewrite.py apply`
3. 取得した写真を Pillow で縮小一覧にして Read で確認する(同じ写真の重複、切り抜きで主題が切れていないか)。問題があれば直して取り直す。作者名が「Unknown author」などで崩れていたら inl.json を直す。
4. 組み立て確認: `rm -rf /tmp/out /tmp/site && node gen.js /tmp/out https://tabisurukitchen.com && python3 tools/flatten.py /tmp/out /tmp/site https://tabisurukitchen.com` を実行し、各 `/tmp/site/<id>.html` に `<h3 class="tt">` が4つあることを確かめる。
5. コミットして push し、deploy.yml の完了を確認する(RUNBOOK_DAILY.md のコミット手順と同じ。`git add -A`)。

## 5. 報告
SendUserMessage で、書き直した料理名(国名つき)と各料理の小話のタイトル、まだ書き直していない残りの皿数を日本語で短く報告する。失敗した場合はどこで何が起きたかを報告する。
