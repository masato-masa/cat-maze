# きょうの めいろ・むげん

> **Status**: Retrofit 2026-12-13（実装: src/levels/daily.ts・endless.ts・endless.worker.ts・loader.ts）

## Overview

W2-6 をクリアするとホームに 2 つのボタンが出る。「きょうの めいろ」は日付から 1 日 1 問、「むげん」は番号から順に無限に面を作る。

## Detailed Rules

- きょう: 手作り W3〜W5 を骨格にし、解いた形 → 反転 → 日付のシードでかき混ぜ。最短 5〜8 手のものだけ採る。ID は `D-YYYYMMDD`。
- むげん: 解けた盤を作ってからかき混ぜ、ソルバーで最短手数を測って段（tier）の範囲に入るものを採る。ID は `E-n`。重い段は Web Worker で作り、画面を止めない。

## Formulas

- `parMoves = optimalMoves + 2`（両モード共通）。
- むげんの段 `tierFor(n)`: 番号が進むほど盤が大きく最短手数が長い。

## Edge Cases

- 同じ日付・同じ番号からは必ず同じ盤（シードが日付・番号だけで決まる）。
- 生成が条件に合わないときは範囲を 1 広げ、最後はきょうの方式で必ず 1 面出す。

## Dependencies

- 盤のルール、ソルバー、ステージと★（★の計算）。

## Acceptance Criteria

- [x] 同じ ID から同じ layout が出る（tests/levels）。
- [x] 生成された面の optimalMoves がソルバーの結果と一致する。
