# 毎日3〜5皿追加の手順(無人実行用)

このリポジトリ(kihreofidjhoprew/sekai-no-shokutaku)の `main` に push すると、GitHub Actions がサイトを組み立てて、さくらのサーバーへ自動で公開する(deploy.yml)。
写真の検索・取得も GitHub Actions(commons.yml)で行う。ブラウザやユーザーの PC は使わない。
誰も見ていないので、質問せずに最後まで進める。既存の料理・写真は変更しない(追加だけ)。

## 0. 準備
```
cd <クローン先>            # git clone 済み、main ブランチ
git config user.name Claude; git config user.email noreply@anthropic.com
mkdir -p work_out
pip install --break-system-packages -q pillow 2>/dev/null || true
gh auth status || true      # gh が使えることを確認(使えなければ中止して報告)
```

## 1. 料理を5皿選ぶ(1日3〜5皿)
- 1日に追加するのは3〜5皿。量より質を優先し、ふだんは5皿を目指す。写真がそろわない料理は差し替え、どうしても無理なら3皿以上で公開してよい(2皿以下なら公開しない)。
- 1皿ずつ、事実(由来・年代・地名)と分量・手順の整合をていねいに確かめる。
- 掲載済み: `node -e 'const j=require("./data.json");console.log(j.D.map(d=>d.id+":"+d.n+":"+d.c+":"+d.r).join("\n"))'`
- 同じ料理(別名や表記ゆれも含む)は選ばない。
- 地域が偏らないようにする。料理の少ない地域・まだ載っていない国を優先し、1日のうち同じ地域は最大2皿。
- 地域キーとサブ地域(sb)は次のどれか(この表記そのまま):
  - asia: 東アジア / 東南アジア / 南アジア
  - mideast: 中東
  - centralasia: 中央アジア諸国 / コーカサス
  - europe: 北ヨーロッパ / 西ヨーロッパ / 南ヨーロッパ / 東ヨーロッパ
  - africa: 北アフリカ / 西アフリカ / 中部アフリカ / 東アフリカ / 南部アフリカ
  - namerica: 北アメリカ
  - camerica: メキシコ / 中米 / カリブ海
  - samerica: 南アメリカ
  - oceania: オーストラリア・NZ / 太平洋の島々
- 季節に合う料理(12月ならクリスマス・年末年始の料理など)を何皿か混ぜてもよい。
- 写真が集まりそうな、ある程度知られた料理を選ぶ(Commons に写真がないと差し替えになる)。

## 2. 写真を検索する(1回で全皿分。予備を1〜2皿含めてよい)
`work_out/search_req.json` を作る。キーは料理の id(英小文字のみ)、値は検索語4つ(英語か現地語):
1つ目=料理そのもの、2〜4つ目=歴史と背景に使う写真(その国の街並み・祭り・市場・材料・調理の様子など)。
```
{"moussaka": ["Moussaka", "Plaka Athens", "Aubergines market Greece", "Moussaka baking dish"], ...}
```
```
python3 tools/actions.py search work_out/search_req.json
```
結果: `work_out/search_all.json`(候補のファイル名・サイズ・ライセンス・説明)と `work_out/sheets/<id>-<0..3>.jpg`(番号付きの候補一覧画像)。
一覧画像を Read で見て、候補を選ぶ。足りなければ別の検索語で `search_req.json` を作り直して再度実行(結果は追記される)。

### 写真の選び方
- 1枚目(photo): その料理だとはっきり分かる写真。別の料理(たとえば普通のフレンチトースト)を代用しない。正方形に中央で切り抜かれる。
- 2枚目(hist)・3枚目(inl1)・4枚目(inl2): 本文の3段落に合う写真。16:9 に中央で切り抜かれる。4枚とも別の写真にする。
- 人物が主役の写真、子どもの顔が大きく写る写真、絵画・地図・図表・ロゴ・イラストは使わない。
- ライセンスは CC BY / CC BY-SA / CC0 / パブリックドメインのみ(検索側で NC・ND は除外済み)。
- 短い辺が小さい写真(800px 未満)は、ほかに無いときだけ使う。
- 写真が4枚そろわない料理は、別の料理に差し替える(差し替え分を検索し直す)。

## 3. 料理データを書く
`work_out/batch.json` に料理 dict のリストを書く(1皿の例は `new/done/stollen.json`、`new/done/tamales.json`)。
- 写真の `f` には、候補の参照 `"<id>-<検索番号>-<候補番号>"`(例 `"moussaka-0-3"`)か Commons のファイル名を書く。`cap` は日本語の短い説明(写真に写っているものを正確に)。切り抜き位置を変えたいときは `fx`, `fy`(0〜1、既定 0.5)。
- 新しい国(`flags2.json` に無い国コード)を使うときは、その料理に `"newflags": {"gr": "Flag_of_Greece.svg"}` を書く(国コードは ISO 3166-1 alpha-2 の小文字)。
- フィールド: id, n(料理名), c(国名。地方なら「イタリア(ミラノ)」), r, sb, g(noodle/rice/stew/dough/meat/fish/veg/sweet から1つ以上), s(辛さ 0〜3), d(説明 60〜100字), i(主な材料6つ), tm(調理時間), sv(分量), ing(材料。見出し文字列と ["材料名","分量"] を並べる), h(作り方 6〜9手順), bg(歴史と背景), flags([["国コード","国名"]]), photo/hist/inl1/inl2(各 {cap, f})。hist は1段落目、inl1 は2段落目、inl2 は3段落目に添える写真。photo の cap は不要。
- 下ごしらえを誤ると毒になる料理(ふぐ、生の赤いんげん豆、キャッサバの葉、山菜・野生きのこなど)は `"p": 1` と、注意書き `"pw"`(何が危険で、どうすれば安全に食べられるかを具体的に。素人が扱ってはいけないものはそう書き、レシピは処理済みの食材を使う方法にする)を書く。辛さの欄に ☠️ が付き、材料の上に赤い注意枠が出る。
- `"x"`: X(@sekaishokutaku)に自動投稿する冒頭の文章。85〜100字(長すぎると自動で切られるので100字を超えない)、改行は2つまで、絵文字は使わない。文豪の随筆のような、読ませる文体で書く: その料理が食べられる土地の情景(季節・光・音・匂い)から入り、短い文で言い切り、意外な事実や名前の由来を1つだけ織り込み、最後に余韻を残す(体言止めや「〜のである」も可)。説明文(d)の言い換えや「〜の料理です」で始めない。料理名・国名・リンク・ハッシュタグは自動で付くので書かない。実在の作家の文章や有名な一節を写したり、もじったりしない。例: 「ヒマラヤの谷に冬が来ると、家々の屋根は干した唐辛子で赤く染まる。\nこの国の人は、それを香辛料とは呼ばない。野菜と呼ぶのである。\n山ほどの唐辛子をチーズで煮込み、赤米と汗だくで頬張る。それが毎日の夕餉だ。」 / 「「当たれば死ぬ」。だから人はそれを鉄砲と呼び、それでもなお箸を伸ばした。\n皿の藍が透けるほど薄く引かれた白身に、浪花の冬が宿っている。」
- レシピは本場の作り方で、分量を具体的に。日本で手に入りにくい材料は代用品も書く。
- bg は3段落(`\n\n` 区切り)、各120〜250字。1段落目=その料理がある情景、2段落目=起源と歴史、3段落目=いまの食べられ方・地域差。他サイトの文章を写さず自分の言葉で書く。確かでない伝説や由来は「〜という説がある」「〜と言い伝えられる」と書き、断定しない。年代や数字は確かなものだけ。
- 文体は「です・ます」。漢字とかなのバランスは既存の料理に合わせる。

### 3b. 過去の料理に X 用の書き出しを足す(毎日7件)
X は1日10件投稿し、新しい料理で足りない分は過去の料理で埋める。そのため毎日、`x` が無い過去の料理を7件選んで書き出しを書く。
- 対象: `python3 -c "import json;print([d['id']+':'+d['n']+':'+d['c'] for d in json.load(open('data.json'))['D'] if not d.get('x')][:15])"`
- 料理ページの内容(data.json の d・bg)を読み、上の `"x"` と同じ決まり(85〜100字、改行2つまで、絵文字なし、文豪の随筆のような文体)で書く。
- `work_out/addx.json` に `{"料理id": "書き出し", ...}` と書き、`python3 tools/addx.py work_out/addx.json` で data.json に追加する(サイトの表示は変わらない)。見送りが出たら直して再実行。

## 4. 写真を取得して仕上げる
```
python3 tools/finalize.py prep                          # 参照を解決して work_out/fetch_req.json を作る
python3 tools/actions.py fetch work_out/fetch_req.json   # 画像を img/... に取得(ライセンス情報は work_out/fetch.json)
```
取得した画像を確認する(Pillow で縮小一覧を作って Read で見るなど)。切り抜きで料理が切れていれば `fx`/`fy` を直して、その画像だけ再取得してよい。
```
python3 tools/finalize.py write      # new/<id>.json を書く(クレジットと追加日を入れる)
python3 tools/ingest.py --dry        # 検証。エラーが出たら直す
python3 tools/ingest.py              # data.json などに取り込む
# (取り込んだ new/*.json は ingest.py が new/done/ に移す)
node gen.js /tmp/out https://sekainoshokutaku.sakura.ne.jp && python3 tools/flatten.py /tmp/out /tmp/site https://sekainoshokutaku.sakura.ne.jp
```
組み立てでエラーが出たら直す。直せない料理は取り込みから外す(git で data.json などを戻してから、その料理を除いて ingest し直す)。

## 5. 公開する
```
git add -A
git commit -m "料理をN皿追加(合計M皿)"     # 末尾に Co-Authored-By 行などセッションの指示どおりの署名
git -c push.negotiate=true push origin main
```
push 後、`gh run list -R kihreofidjhoprew/sekai-no-shokutaku -w deploy.yml -L 1` で公開の実行を確認し、完了まで待つ(`gh run view <id> --json status,conclusion`)。
失敗したら `gh run view <id> --log-failed` で原因を見て、直せるなら直して再 push、直せなければ報告する。
成功したら、追加した料理のページ(例 https://sekainoshokutaku.sakura.ne.jp/moussaka.html)を WebFetch で1つ開き、見出しと写真クレジットが出ていることを確認する。

## 6. 報告
SendUserMessage で、日本語で短く: 追加した料理名(国名つき)、合計皿数、差し替えた料理とその理由、うまくいかなかったこと。
