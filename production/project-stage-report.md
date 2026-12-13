# Project Stage Analysis

**Date**: 2026-12-13
**Stage**: Production（観測）／ Concept（project.yaml の設定値）
**Stage Confidence**: CONCERNS — 設定値（Concept）と観測（src に 41 ファイル・テスト 22 ファイル 331 件・公開済み 42 面）が一致しない。企画書と GDD が無いため Concept のまま据え置き、/adopt で文書を後付けする。

## Completeness Overview

| 領域 | 充足 | メモ |
|---|---|---|
| Design | 10% | game-concept・systems-index・GDD が無い。仕様は README とコードコメントにだけある（README は 30 面・W5 までの古い記述で、操作の表も逆） |
| Code | 90% | src/core は純粋なルールエンジン、ソルバー・面データ・CLI・UI が分かれている。`npm run verify` で全面の最短手数を検証できる |
| Architecture | 0% | ADR が無い。実質の決定（DOM+SVG、純粋コア、Worker で面生成、gh-pages 配信）はコードとコメントにある |
| Production | 5% | スプリント・エピックは無い。履歴は CM-番号のコミットで追える |
| Tests | 85% | Vitest 331 件（core / levels / solver / ui / cli） |

## Gaps Identified

1. 企画書（design/gdd/game-concept.md）が無い。
2. システム一覧と各システムの GDD が無い。
3. ADR が無い（後付けで足りる）。
4. ヒントがメインスレッドで同期探索している（W6 で数秒止まる可能性）— コードレビューで確認する。
5. README が実態とずれている（面数・操作）。ゲーム棚の面数表示（90面）も実態（42面＋毎日・むげん）とずれている。

## Recommended Next Steps

1. /adopt: 既存コードから game-concept・systems-index・システム GDD を後付けする。
2. /design-review・/code-review・/ux-review を回し、見つかった点を直す。
3. 公開（`npm run deploy`）とゲーム棚の更新。
