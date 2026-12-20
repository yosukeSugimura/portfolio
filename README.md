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

## 公開プロジェクト — Quality Architecture Lab

[Quality Architecture Lab](https://github.com/yosukeSugimura/quality-architecture-lab) は、架空のマルチテナントAPIを題材に Risk → Contract → Guarantee → Test Strategy → Evidence → Quality Gate → Merge Contract → Observability を実装・検証した個人プロジェクトです。勤務先のコード・仕様・データは使用せず、生成AIとの協働を通じて設計・実装・検証を行いました。

- 必須172項目（Static 1、Product 83、Safety 11、Gate 46、Reporting 31）、全11 Job成功。Phase 4時点の141項目は維持。
- 既存保証を適切なTest Layerへ配置し、実DBは隔離・所有確認・Cleanupを徹底。
- 全Job成功でもEvidence欠落ならFAIL。古いRevision、未検証、取消、失敗を通さないMerge Contractを実GitHubで検証。
- GitHub Rulesetによる最新Revisionの必須Check、PR経由、bypassなしの制御を適用。
- Quality Gateの判定を正本に、Job・Evidence・Guaranteeの状態を区別して表示するReport（Step Summary・HTML Dashboard）。GitHub ActionsのSummaryだけで日常の確認と失敗時の初期調査を始められる。AI向けには、仕様の参照先・失敗した責務・再検証の方法をまとめた構造化Evidence（ai-context.json）を同じReportから出す。失敗時は最初に調べる場所と、Evidenceから言える因果だけを示す。

[最終CI](https://github.com/yosukeSugimura/quality-architecture-lab/actions/runs/50656297541) · [Quality Observability](https://github.com/yosukeSugimura/quality-architecture-lab/blob/main/docs/phase5.md) · [Merge Contract](https://github.com/yosukeSugimura/quality-architecture-lab/blob/7c826c67e763b443323aa57a73314b2ed62d8d38/docs/phase4-d.md) · [Quality Audit](https://github.com/yosukeSugimura/quality-architecture-lab/blob/7c826c67e763b443323aa57a73314b2ed62d8d38/docs/quality-audit.md)

### Quality Dashboard（Snapshot）

[quality-dashboard/](quality-dashboard/) は、Labの実際のCI結果から再構成したSanitized Snapshotを、Labの `verification/report/snapshot.ts render` で生成した静的HTMLです。リアルタイムの状態ではありません。失敗例は検証用PRで意図的に起こしたものです。

本番運用・負荷・ProductのUI・悪意あるPRによる検証基盤改ざんへの完全な真正性保証はScope外です。

## 公開コード — 最小サンプル

[Quality Gateの独立サンプル](examples/) — 必須結果の欠落・失敗・重複などを判定する純粋関数と10ケースの検証例。勤務先のコードや内部仕様は含みません。

## Repository

サイト本体は外部ライブラリやビルド工程に依存しない静的HTMLです。公開コードのサンプルはNode.jsで実行できます。

```text
portfolio/
├── index.html
├── quality-dashboard/   # LabのSnapshotから生成したDashboard（4ページ）とSummaryの表示例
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
