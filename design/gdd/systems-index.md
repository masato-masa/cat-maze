# Systems Index: ねこめいろ

> **Status**: Retrofit 2026-12-13
> **Source Concept**: design/gdd/game-concept.md

## Systems Enumeration

| # | System | Category | Priority | Status | Design Doc | Depends On |
|---|---|---|---|---|---|---|
| 1 | すべらせる・歩く（盤のルール） | Core | MVP | Implemented | design/gdd/slide-and-walk.md | — |
| 2 | ステージと★ | Progression | MVP | Implemented | design/gdd/stages-and-stars.md | 1 |
| 3 | きょうの めいろ・むげん | Content | Vertical Slice | Implemented | design/gdd/daily-and-endless.md | 1, 2 |
| 4 | プレイ画面と操作 | UI | MVP | Implemented | design/gdd/play-screen-ui.md | 1, 2 |
| 5 | ソルバー（検証・ヒント・生成） | Tooling | MVP | Implemented | slide-and-walk.md の Dependencies に記載 | 1 |
| 6 | 記録の保存（localStorage） | Persistence | MVP | Implemented | stages-and-stars.md に記載 | 2 |
| 7 | 音（録音の効果音・BGM） | Audio | Vertical Slice | Implemented | play-screen-ui.md に記載 | 4 |

## Dependency Map

ルール(1) → ソルバー(5) → 面データの検証・ヒント・毎日/むげんの生成(3)。ルール(1) → 画面(4)。ステージと★(2) → 記録(6)。

## Progress Tracker

| 区分 | 数 |
|---|---|
| システム | 7 |
| GDD あり | 4（retrofit） |
| 実装済み | 7 |
