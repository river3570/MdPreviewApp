# マークダウンエディターアプリ

## 概要

リアルタイムでマークダウンを書いて、その場でプレビューできるエディターアプリです。  
どなたでもご自由にお使いいただければと思います。

- フロントエンドのみで完結（環境変数・DB不要）
- Next.js 15 / React 19 で構築

## 機能

- **リアルタイムプレビュー** — 入力と同時にプレビューへ反映
- **GitHub Flavored Markdown (GFM) 対応** — テーブル・チェックリスト・コードブロックなど
- **可変レイアウト** — 仕切りをドラッグしてエディター/プレビューの幅を自由に調整（20〜80%）
- **ダブルクリックリセット** — 仕切りをダブルクリックで50/50に戻す
- **スクロール同期** — エディターとプレビューのスクロール位置を比率で連動
- **オートセーブ** — 入力内容をブラウザの localStorage に1秒ごと自動保存
- **ダークモード対応** — システムの設定に自動追従

## 技術スタック

| カテゴリ             | ライブラリ                                  |
| -------------------- | ------------------------------------------- |
| フレームワーク       | Next.js 15 / React 19                       |
| スタイリング         | Tailwind CSS 4                              |
| エディター           | EasyMDE / react-simplemde-editor            |
| Markdownレンダリング | react-markdown / remark-gfm / remark-breaks |
| プレビュースタイル   | github-markdown-css                         |

## セットアップ

```bash
# ビルド＋コンテナ作成
docker compose up

# 停止（コンテナは残る）
docker compose stop
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

## 参考サイト

- [Next.jsでMarkdownエディタを実装してみよう](https://zenn.dev/milky/articles/markdown-content)
