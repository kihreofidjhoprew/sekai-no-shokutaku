#!/usr/bin/env python3
"""Pages CMS(app.pagescms.org)の設定ファイル .pages.yml を作る。
特集記事の「紹介する料理」の選択肢に、いま載っている全料理を入れる。
料理を追加したら作り直す(tools/ingest.py の最後で自動実行)。"""
import json, os
D = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'data.json'), encoding='utf-8'))['D']
q = lambda s: '"' + str(s).replace('\\', '\\\\').replace('"', '\\"') + '"'
vals = '\n'.join(f'            - {{ value: {d["id"]}, label: {q(d["n"] + "(" + d["c"] + ")")} }}' for d in sorted(D, key=lambda d: d['n']))
yml = f'''# Pages CMS の設定(tools/pagescms.py が自動で作ります。直接書きかえないでください)
media:
  - name: images
    label: 写真
    input: articles/img
    output: /articles/img
    extensions: [jpg, jpeg, png, webp]
    rename: safe

content:
  - name: articles
    label: 特集記事
    type: collection
    path: articles
    filename: "{{year}}-{{month}}-{{day}}-{{hour}}{{minute}}{{second}}.md"
    fields:
      - name: title
        label: タイトル
        type: string
        required: true
      - name: date
        label: 公開日
        type: date
        required: true
      - name: description
        label: ひとこと紹介(特集一覧と検索結果に出ます)
        type: text
      - name: cover
        label: 見出しの写真
        description: 記事のいちばん上に大きく出ます。横長の写真がおすすめです。
        type: image
        options:
          media: images
      - name: dishes
        label: 紹介する料理
        description: 記事の最後に、選んだ料理へのリンクが並びます。
        type: select
        options:
          multiple: true
          placeholder: 料理を選ぶ
          values:
{vals}
      - name: draft
        label: 下書き(オンのあいだはサイトに出ません)
        type: boolean
        default: false
      - name: body
        label: 本文
        type: rich-text
        options:
          media: images
'''
open(os.path.join(os.path.dirname(__file__), '..', '.pages.yml'), 'w', encoding='utf-8').write(yml)
print('.pages.yml を更新しました:', len(D), '皿')
