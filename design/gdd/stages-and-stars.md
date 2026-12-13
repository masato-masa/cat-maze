# ステージと★

> **Status**: Retrofit 2026-12-13（実装: src/levels/w1〜w7.ts・index.ts、src/core/rules.ts の starsFor、src/ui/storage.ts）

## Overview

手作り 42 面を 7 つの世界に 6 面ずつ並べる。各面の手数で ★1〜3 を付け、ホームに合計（最大 126）を出す。

## Detailed Rules

| 世界 | 名前 | 教えること |
|---|---|---|
| W1 | うらにわ | 歩く・押す・足場ごと運ぶ |
| W2 | いしだたみ | 固定タイル・魚 |
| W3 | さかなつり | 魚を全部とる順番 |
| W4 | うごくおうち | ゴールが動く |
| W5 | やねのうえ | 総合 |
| W6 | 挑戦 | 9〜11 手の長い面 |
| W7 | のりつぎ | 運ばれて乗り継ぐ |

- 面は順に開く（前の面をクリアすると次が開く）。開発用の「全ステージ開放」はテスト用シートにだけある。
- 画面の見出しは「ステージ N」（通し番号）。面の名前とヒント文は画面に出さない（CLI と面データの注記用）。

## Formulas

`starsFor(moves) = 3 if moves ≤ optimalMoves; 2 if moves ≤ parMoves; else 1`

- 手作り面の `parMoves` は面ごとに設定（例 W1-1 は optimal 1 / par 3）。

## Edge Cases

- 同じ面を何度クリアしても★は最高値だけ残る。
- 記録を全部消す（テスト用シート）で★と開放状況が初期化される。

## Dependencies

- 盤のルール（slide-and-walk.md）。記録は localStorage（src/ui/storage.ts）。

## Acceptance Criteria

- [x] ★の合計の分母が 面数×3（=126）。
- [x] 最短手数ちょうどで ★3、par 以内で ★2、それ以上で ★1。
