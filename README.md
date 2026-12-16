# Yosuke Sugimura | Quality Architect / SET

**ソフトウェアを作る。その品質を支える仕組みも作る。**

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Website-176451?style=for-the-badge)](https://yosukesugimura.github.io/portfolio/)

## About

杉村 陽介 — Quality Architect / Software Engineer in Test

バックエンド開発の経験を基に、品質保証の責務境界、テスト戦略、CI/CD、失敗時の調査と復旧を含む品質基盤を設計・実装しています。

このポートフォリオでは、手動検証の自動化で成果を得た経験から、自動化そのものが生む作業への疑問を経て、品質保証の構造を設計する現在の考え方に至った経緯を紹介しています。

## 主な実績

- ClipLine：3〜4名のチームを率い、手動テスト400件以上をE2Eで自動化。回帰テストを8時間から1時間に短縮。
- Mico：複数プロダクトのE2E基盤を整備し、認証処理の共通化、失敗時の記録収集、実行範囲の制御を実装・運用。
- wevnal：結合テストの結果が存在しない場合もCIが異常を検知する仕組みを実装。

## 経験と思考の変遷

| 経験 | 取り組み | 視点の変化 |
| --- | --- | --- |
| Software Engineering | 業務システム・Web・ゲーム・バックエンド開発 | 機能を正しく実装する |
| ClipLine | API検証・E2E自動化・実行基盤 | 手動検証を自動化し、作業を減らす |
| Mico | E2E基盤・Evidence収集・認証基盤 | 自動化の実装・保守・調査が生む作業に疑問を持ち、検証方法を見直す |
| wevnal | Integration CI・Quality Gate・Failure Path | 必要な保証を適切な層へ配置し、不要な作業が生まれない構造を設計する |

自動化は目的ではなく、必要な品質を維持しながら無駄な作業を減らすための手段です。

## 品質設計の考え方

- **Risk & Contract** — 守るべき振る舞いと失敗条件を明確にする。
- **Test Strategy** — Static / Unit / Integration / E2Eから適切な保証レイヤーを選ぶ。
- **Evidence & Recovery** — 失敗の検知から調査・修復・再検証までを設計する。
- **Developer Experience** — 開発者自身が継続的に品質を維持できる仕組みを作る。

## 掲載内容

- 経歴と思考の変遷
- ClipLine / Mico / wevnalでの実践事例
- CIの合否判定とFailure Pathのインタラクティブな解説
- 現在の品質設計思想と技術発信

## 公開コード

[Quality Gateの独立サンプル](examples/) — 必須結果の欠落・失敗・重複などを判定する純粋関数と10ケースの検証例。勤務先のコードや内部仕様は含みません。

## Repository

サイト本体は外部ライブラリやビルド工程に依存しない静的HTMLです。公開コードのサンプルはNode.jsで実行できます。

```text
portfolio/
├── index.html
├── examples/
│   ├── quality-gate.mjs
│   └── README.md
└── README.md
```

ローカルでは `index.html` をブラウザで開くことで閲覧できます。公開先はGitHub Pages（`main` ブランチ）です。

## Links

- [Portfolio](https://yosukesugimura.github.io/portfolio/)
- [GitHub](https://github.com/yosukeSugimura)
- [Qiita](https://qiita.com/y0us91)
- [AI駆動開発のテストは、直すまでが仕事](https://qiita.com/y0us91/items/0d99ee357db7382a43b9)
