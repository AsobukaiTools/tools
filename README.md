# 概要

[あそぶかい](https://sites.google.com/view/itoasobukai/linktree)で作成した、ブラウザ上でそのまま使えるツールをまとめたページです。  
インストール不要で、PC・スマートフォンのブラウザから利用できます。  
HTMLファイルをダウンロードし、直接開くとオフラインでも使用できます。  
制作は主にClaudeを使用して作成しています。


## ツール一覧

### 1. だまシート
- **ツールを開く:** [DAMA SHEET](./damasheet/)
- **概要:** 主にKWCを想定したスコアシート。ラウンドごとの得点集計、構成データのJSON保存・読込、結果の画像（PNG）出力ができます。

### 2. 競技タイマー
- **ツールを開く:** [カウントダウンタイマー](./CountdownTimer/カウントダウンタイマー.html)
- **概要:** カウントダウンタイマーです。開始前（タイマーイン）も設定可能です。

### 3. 検定シート
- **ツールを開く:** [検定シート](./kentei/index.html)
- **概要:** けん玉検定の練習やメモに使えるシートです。
※「けん玉検定」は、一般社団法人グローバルけん玉ネットワークの登録商標です

### 4. 試験シート
- **ツールを開く:** [試験シート](./shiken/index.html)
- **概要:** 協会の級位・準初段試験の練習やメモに使えるシートです。

## ソースファイル
### 1. だまシート
  - [HTMLファイル（index.html）](https://github.com/asobukaitools/tools/blob/main/damasheet/index.html)  
    トリックリスト組み込み版。
  - [HTMLファイル（scoresheet.html）](https://github.com/asobukaitools/tools/blob/main/damasheet/scoresheet.html)  
    index.html と同じですが、htmlファイルをダウンロードする人用に名前を「scoresheet」にしています。
  - [HTMLファイル（scoresheet-o.html）](https://github.com/asobukaitools/tools/blob/main/damasheet/sorce/scoresheet-o.html)  
    技リストを組み込む前のDAMA SHEETテンプレートファイル。
  - [技リスト組込みスクリプト（Python）](https://github.com/asobukaitools/tools/blob/main/damasheet/sorce/build.py)  
    毎年変わるトリックリストをscoresheetに組込むためのスクリプト。使い方はスクリプトの冒頭に書いてあります。
  - [技リスト(csv)](https://github.com/asobukaitools/tools/blob/main/damaesheet/skills.csv)  
    2026年度版

### 2. 競技タイマー
  - [HTMLファイル（カウントダウンタイマー.html）](https://github.com/asobukaitools/tools/blob/main/CountdownTimer/カウントダウンタイマー.html)

## ライセンス
- 改変・配布・商用利用ご自由に可能です。


## 免責事項
- こちらの利用で生じた一切の損害・問題は、当方では責任を負いません。
