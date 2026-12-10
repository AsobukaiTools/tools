DAMA SHEET 配布・開発用ファイル一式
====================================

[構成]
  scoresheet-o.html    テンプレート（画面・動作のソース。技リストはデモ用のダミー。ビルド元はこれ）
  skills_sample.csv    技リストのサンプル。列は「レベル, No., 技名, 英語名」（4列目は空でも可）
  build.py             CSV を scoresheet-o.html に埋め込み、配布用ファイルを作る（Python 3 のみで動作）
  pwa/                 PWA 用の manifest.webmanifest / sw.js / icons/（アイコン差し替えはここ）
  CHECKLIST.md         公開後に毎回見る確認項目

[毎年の更新手順]
  1. skills_YYYY.csv を用意する（サンプルと同じ形式。文字コードは UTF-8 か Shift_JIS）
  2. scoresheet-o.html の先頭付近にある  const EDITION = "…";  を、その年の版名に書き換える
  3. ビルドする
       単体HTML:  python build.py skills_YYYY.csv -o dist/scoresheet_YYYY.html
       PWA一式 :  python build.py skills_YYYY.csv --pwa dist/pwa
     （両方を同時に指定してもよい。詳しくは python build.py -h）
     --pwa では index.html と、同一内容の scoresheet.html（ソース公開用）を出し、一致を確認する

[GitHub Pages で公開する場合]
  dist/pwa/ の中身を、リポジトリの docs/ フォルダなどに置いて公開する。
  利用者に案内するのは、公開URL（https://ユーザー名.github.io/リポジトリ名/）。
  アプリは起動時に最新を確認し、変更がなければ短い応答だけで済む。通信できないときは保存済みの版を表示する。

[注意]
  ・編集するのは scoresheet-o.html（テンプレート）。dist/ の出力（index.html / scoresheet.html など）は生成物なので、直接編集しない。
  ・ビルドした HTML の先頭には「GENERATED」のコメントが入る（生成物であることの目印）。
  ・自分のサイトで改造版を配る場合は、pwa/manifest.webmanifest の名前と pwa/icons/ の画像も差し替える。
