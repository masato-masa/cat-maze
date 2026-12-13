# Adoption Plan — ねこめいろ（cat-maze）

> **Generated**: 2026-12-13
> **Project phase**: Production（公開済み、v0.1.0）
> **Engine**: Web（Vite 8.2.2 / TypeScript / DOM+CSS+SVG）
> **Template version**: Claude Code Game Studios 1.3.0
> **Mode**: rigor standard / automation autonomous

## Step 1: Fix blocking gaps

- [x] engine を設定する（project.yaml・technical-preferences.md・CLAUDE.md）
- [x] production/stage.txt を作る（Concept）
- [x] .gitignore を Game Studios の作業用ファイルに合わせる

## Step 2: Fix high-priority gaps

- [x] design/gdd/game-concept.md を既存の遊びから後付けする
- [x] design/gdd/systems-index.md を作る
- [x] 中心システムの GDD を後付けする（slide-and-walk / stages-and-stars / daily-and-endless / play-screen-ui）

## Step 3: Bootstrap infrastructure

- [ ] ADR の後付け（DOM+SVG 描画・純粋コア・Worker 生成・gh-pages 配信）— 次の大きな変更の前に /architecture-decision retrofit で行う
- [x] 既存テスト（Vitest）を Game Studios の test_root として認識（web-detect.sh）

## Step 4: Medium-priority gaps

- [x] README の面数・操作を実態に合わせる
- [x] ゲーム棚の面数表示を実態に合わせる

## Step 5: Optional improvements

- [ ] design/accessibility-requirements.md（アクセシビリティの目標段階）を決める
- [ ] design/ux/interaction-patterns.md を共通 UI（shared-ui）から起こす

## What to Expect from Existing Stories

ストーリーやエピックは無いので、移行で壊れるものは無い。CM-番号のコミット履歴がそのまま設計判断の記録として残る。

## Re-run

文書を足したら `/adopt` を再実行して残りを確認する。
