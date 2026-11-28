# 世界の食卓図鑑 毎日10皿追加 手順書

この手順書は、毎朝の予定タスクが「世界の食卓図鑑」に新しい料理を10皿追加するためのものです。
サイトはアーティファクト(slug `1c4d4ea3-85c9-49e4-b659-0c14904d7735`)で、ソース一式は同じアーティファクトの `build/` に入っています。
実行時は誰も見ていないので、質問せずに最後まで進め、終わったら結果を報告すること。

## 0. 準備

1. 作業フォルダ `/home/claude/wf` を作る(既にあれば空にする)。
2. `mcp__claude-artifacts__read_file` の `paths` で `build/` のファイルを取得し、`build/` を外した同じ相対パスで `/home/claude/wf/` に保存する。
   取得するのは次の20ファイル:
   `build/gen.js build/index.src.html build/data.json build/hist.json build/inl.json build/glossary.json build/glimg.json build/flags2.json build/flagcred.json build/imgs.json build/nav.inc.js build/nav.inc.css build/home.inc.js build/home.inc.css build/home.inc.html build/RUNBOOK.md build/tools/crop.py.txt build/tools/ingest.py.txt build/tools/publish_list.py.txt build/tools/fetch_src.txt`
   読み込んだファイルは `/tmp/claude-tool-results/...` に保存され、結果の `uri` で元のパスが分かるので、それぞれ正しい名前でコピーする。1回の読み込みは合計4MBまで。data.json が大きくなったら何回かに分けて読む。
   Pythonの3ファイルは `.py.txt` で保存されているので、`.txt` を外して `tools/crop.py` などの名前で置く。
3. `pip install pillow --break-system-packages` が必要なら入れる。
4. `cd /home/claude/wf && node gen.js out` が通ることを確認する。通らなければ中止して報告する。

## 1. 料理を10皿選ぶ

- `data.json` の `D` にある `id` と `n`(料理名)は掲載済み。同じ料理や、ほぼ同じ料理(呼び名違い)は選ばない。
- 6地域(asia, mideast, europe, africa, america, oceania)のうち、掲載数が少ない地域を優先し、1日の10皿が偏らないようにする。
- 現地で本当に食べられている、名前の知られた料理を選ぶ。日本で一般的でない料理や食材も歓迎。
- Wikimedia Commons に料理の写真がありそうなものを選ぶ。写真が見つからなければ別の料理に差し替える。

## 2. 1皿ごとにデータを書く(new/<id>.json)

### 新しい料理のデータ形式

```json
{
 "id": "khaomangai",            // 半角英小文字と数字のみ。掲載済みと重複しない
 "n": "カオマンガイ",             // 料理名(日本語)
 "c": "タイ",                    // 国名(複数国なら「・」でつなぐ)
 "r": "asia",                    // 地域: asia / mideast / europe / africa / america / oceania
 "sb": "東南アジア",              // 細かい地域。下の一覧から選ぶ
 "g": ["rice","meat"],           // ジャンル(1つ以上): noodle 麺 / rice ご飯もの / stew スープ・煮込み / dough 包む・粉もの・パン / meat 肉料理 / fish 魚介 / veg 豆・野菜 / sweet チーズ・甘いもの
 "s": 0,                          // 辛さ 0〜3
 "d": "料理の説明を1〜2文で。",
 "i": ["鶏肉","ジャスミン米","しょうが","タオチオ"],   // 主な材料のキーワード4〜6個
 "tm": "約1時間",                 // 調理時間の目安(「約30分」と書けば「30分で作れる皿」に載る)
 "sv": "4人分",
 "ing": ["グループ名", ["材料名","分量"], ["材料名","分量"], "グループ名", ["材料名","分量"]],
 "h": ["手順1", "手順2", "..."],  // 作り方 6〜9手順
 "bg": "段落1\n\n段落2\n\n段落3",  // 歴史・背景。空行区切りでちょうど3段落
 "flags": [["th","タイ"]],        // [ISO 3166-1 alpha-2 小文字, 国名]
 "flagcred": {},                  // 新しい国旗を足すときだけ {"xx":{"f":"Flag_of_X.svg","lic":"Public domain","art":"","n":"国名"}}
 "photo": {"f":"Commonsのファイル名(File:なし、空白は_)","lic":"CC BY-SA 4.0","art":"作者名"},
 "hist":  {"cap":"写真の説明(日本語)","f":"...","lic":"...","art":"..."},
 "inl1":  {"cap":"...","f":"...","lic":"...","art":"..."},
 "inl2":  {"cap":"...","f":"...","lic":"...","art":"..."}
}
```
(実際のJSONにはコメントを書かない)

細かい地域(sb)の一覧:
- asia: 東アジア / 東南アジア / 南アジア
- mideast: 中東 / 中央アジア / コーカサス
- europe: 西ヨーロッパ / 南ヨーロッパ / 東ヨーロッパ
- africa: 北アフリカ / 西アフリカ / 中部アフリカ / 東アフリカ / 南部アフリカ
- america: 北アメリカ / メキシコ・カリブ / 南アメリカ
- oceania: オーストラリア・NZ / 太平洋の島々

### 文章の決まり

- 他のサイトや本の文章を写さない。自分の言葉で書く。
- レシピは現地の伝統的な作り方に沿った本格的なもの。材料には必ず分量を書く。日本で手に入りにくい食材も使ってよい。
- 歴史・背景(bg)は、読みたくなる語り口で3段落(各段落150〜300字程度)。
  - 1段落目: 情景や意外な事実から入る短い導入。
  - 2段落目: 起源や歴史。
  - 3段落目: 今の食べられ方や広がり。
- 確かでない起源や伝説は「〜といわれます」「〜という説があります」と書き、断定しない。年号や数字は確信のあるものだけを書く。
- 実在の人物を中傷したり、民族や国をからかったりしない。
- 既存の料理(例: `data.json` の pho)の文体と長さに合わせる。

## 3. 写真を探す(クラウドブラウザ mcp__remote-browser__*)

作業環境のシェルからは Wikimedia に接続できない。写真はクラウドブラウザで取得する。

1皿につき4枚が必要:
- 料理の写真(photo): その料理そのもの。正方形 600x600 に切り抜く。
- 歴史・背景の写真(hist, inl1, inl2): bg の内容に合う場所・食材・道具・風景。横長 960x540 に切り抜く。
  - hist は1段落目、inl1 は2段落目、inl2 は3段落目に合うものにする。

### 探し方

1. 検索(結果が短く済む形):
   `https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=<英語の検索語>%20filetype:bitmap&prop=imageinfo&iiprop=size|extmetadata&iiextmetadatafilter=LicenseShortName|Artist`
   を `browser_navigate` で開くと、スナップショットにJSONが出る。
2. 使えるライセンスは `CC BY x.x` / `CC BY-SA x.x` / `CC0` / `Public domain` だけ。NC や ND が付くもの、GFDLだけのものは使わない。
3. 料理の写真は短い辺が600px以上、歴史・背景の写真は幅960px以上・横長のものを選ぶ。
4. 候補を見る: `https://commons.wikimedia.org/wiki/Special:FilePath/<ファイル名>?width=960` を `browser_navigate` で開く。結果に画像と `Image source: /tmp/claude-tool-results/....png` が出る。
5. 画像を見て判断する。次のものは使わない:
   - 人物が大きく写っているもの、人の顔が主役のもの
   - 説明と合わないもの
   - ロゴや看板が主役のもの
   - 地図や図表、絵画
6. 使う画像は切り抜いて保存する:
   - `python3 tools/crop.py <Image sourceのpng> img/<id>.jpg square`
   - `python3 tools/crop.py <png> img/hist/<id>.jpg wide`
   - `python3 tools/crop.py <png> img/inl/<id>-1.jpg wide`
   - `python3 tools/crop.py <png> img/inl/<id>-2.jpg wide`
   切り抜いた画像は Read で開いて、料理や被写体が切れていないか確認する。
7. 作者名(art)はHTMLタグを取り除いた表示名にする(例: `<a ...>Misaochan</a>` → `Misaochan`)。不明なら空文字。
8. 4枚とも別のファイルにする(同じ写真を2回使わない)。

### 新しい国の国旗

ユーザーの国旗素材(これまでの国旗と同じ出どころ)を使った国は `flagcred` に `{"<iso>":{"own":true}}` と書く。自動実行ではユーザーのPCに触れないので、下のCommonsの方法を使う。

`flags2.json` に出てこない国コードは国旗画像がない。
`https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_<国名英語>.svg?width=216` を開いて、`python3 tools/crop.py <png> img/flags/<iso>.png flag` で保存する。
JSONの `flagcred` に `{"<iso>":{"f":"Flag_of_<国名英語>.svg","lic":"Public domain","art":"","n":"<国名>"}}` を入れる。

## 4. 取り込みと生成

1. `python3 tools/ingest.py --dry` で検証する。エラーが出たら直す。
2. `python3 tools/ingest.py` で取り込む(new/*.json は new/done/ に移る)。
3. `rm -rf out && node gen.js out`
4. 確認: `/usr/bin/google-chrome` と playwright が使えれば、`out/index.html` を開いてエラーがないことと、新しい皿のページ `out/dishes/<id>.html` に歴史・背景の写真が3枚あることを確かめる。

## 5. 公開

1. `mcp__claude-artifacts__get_artifact` で今のバージョンを取得する。
2. `python3 tools/publish_list.py > /tmp/files.json` で公開ファイル一覧を作る。
3. `mcp__claude-artifacts__publish_files` に slug、取得した base_version、`mode: "patch"`、files(一覧の中身)を渡す。256件を超えたら分けて送る。2回目以降は前回の結果の version を base_version にする。
4. 公開後、`mcp__claude-artifacts__read_file` で `dishes/<新しいid>.html` を1つ読み、公開されていることを確かめる。

## 6. うまくいかないとき

- 写真が4枚そろわない料理は追加しない。別の料理に差し替える。どうしても10皿に届かなければ、そろった皿だけ公開する。
- クラウドブラウザが使えない、ソースが読めない、生成でエラーが直せないときは、何も公開せずに中止する。
- 公開済みの料理や写真を消したり書き換えたりしない。追加だけを行う。

## 7. 報告

最後に SendUserMessage で、追加した料理名(国名つき)と合計皿数を短く報告する。差し替えや中止があればその理由も書く。
