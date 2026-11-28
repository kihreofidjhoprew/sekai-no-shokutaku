# 世界の食卓図鑑

`main` に変更が入ると、GitHub Actions がサイトを組み立てて、さくらのレンタルサーバー（www）へ自動でアップロードします。

- 組み立て: `node gen.js out && python3 tools/flatten.py out site`
- 必要な Secrets: `FTP_SERVER` / `FTP_USERNAME` / `FTP_PASSWORD`
- 手動で再公開: Actions タブ →「さくらへ公開」→ Run workflow
