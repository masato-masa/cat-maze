# ねこめいろ（Cat Maze）

**▶ あそぶ: https://masato-masa.github.io/cat-maze/**

盤面のタイルをスライドして迷路を作り替えながら、猫を歩かせておうちへ導く手数最適化パズル。

## このゲームの核

> **1回のスライドで「道が繋がる」と同時に「猫が目的地側へ運ばれる」— この一石二鳥の手を見つける瞬間。**

猫が乗っているタイルをスライドすると、猫は足場ごと運ばれる。
つまりスライドは道を作る手段であると同時に、猫の移動手段でもある。

プレイヤーは常に2つの問いを同時に抱える。

1. どう道を繋ぐか（空間パズル）
2. 自分はどこに立っておくか（自分もまた動かされる駒である）

## あそびかた

| 操作 | やること | 手数 |
|---|---|---|
| マスをタップ / 矢印キー・WASD | 猫がそのマスへ歩く | **0手** |
| タイルをスワイプ | そのタイルを穴の方向へスライド | **1手** |
| ヒント（電球） | 次に押す 1 枚が光る。崩しすぎて見つからないときは、やり直しボタンが揺れる | — |

- 盤面には「穴」が1つある。穴は猫が通れない壁であり、同時にスライドの自由度そのもの。
- 穴と同じ行・列のタイルは、まとめて穴の方向へ押せる。何枚動いても1手。
- 石（動かないタイル）を越えて押すことはできない。
- 魚がある面は、すべて集めてからおうちへ。
- 評価はスライド回数だけで決まる。★3 は理論上の最短手数ちょうど。
- Undo は無制限。使っても星は下がらない。

## ワールド

| ワールド | 主題 | ステージ数 |
|---|---|---|
| W1 うらにわ | 歩行とスライド、猫が運ばれること | 6 |
| W2 いしだたみ | 固定タイルが押せる範囲を切る | 6 |
| W3 さかなつり | 収集物とルートの順序 | 6 |
| W4 うごくおうち | ゴールもスライドできる | 6 |
| W5 やねのうえ | 総合 | 6 |
| W6 挑戦 | 9〜11 手の長い面 | 6 |
| W7 のりつぎ | 運ばれて乗り継ぐ | 6 |

全42ステージ（★合計 126）。すべてソルバーで最短手数を検証してある。

W2 の最後まで進むと、ホームに 2 つのモードが開く。

- **きょうの めいろ**: 日付から 1 日 1 問を作る（手作りの W3〜W5 を骨格に、日付のシードでかき混ぜる）
- **むげん**: 番号から面を作り続ける。進むほど盤が大きく手数が長くなる

## 開発

```bash
npm install
npm run dev       # 開発サーバ
npm test          # テスト
npm run build     # 型チェック + 本番ビルド
npm run verify    # 全ステージの最短手数をソルバーで検証
npm run play      # テキスト版で遊ぶ（ルールの手触り確認用）
```

`npm run play W3-4` のようにステージ ID を渡すとそこから始まる。

### 公開する

```bash
npm run deploy
```

本番ビルドして `dist/` を `gh-pages` ブランチへ push する。
GitHub Pages はそのブランチを公開する設定にしてある。
本番ビルドのときだけベースパスが `/cat-maze/` になる（開発サーバは `/` のまま）。

CI から自動デプロイしたい場合は `.github/workflows/` にワークフローを置けばよいが、
push するトークンに `workflow` スコープが要る。付与するには一度だけ次を実行する。

```bash
gh auth refresh -s workflow
```

### 構成

```
src/
  core/      純粋関数のルールエンジン。UI も乱数も時刻も知らない
  solver/    反復深化ソルバーと、ステージ検証 CLI
  levels/    全ステージの定義
  cli/       テキスト版プレイヤー
  ui/        DOM + CSS の画面。core を呼ぶだけ
```

ルールの実装は `core/` の1箇所にしかない。ソルバーも UI もそれをそのまま使う。
そのため「ソルバーだけが知っているルール」は存在しない。

### ステージを追加するには

1. `src/levels/wN.ts` に盤面を書く（`optimalMoves` は仮の値でよい）
2. `npm run verify` を走らせる
3. 宣言した手数と実際の最短手数が違えば `MISMATCH` が出るので、実際の値に直すか盤面を作り直す

`node --experimental-strip-types src/solver/cli.ts solve W3-4` で最短手順を確認できる。

## Claude Code Game Studios

2026-12-13 に [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) 1.3.0 を入れた（`.claude/`・`project.yaml`・`CLAUDE.md`）。
設定は Web / rigor standard / automation autonomous。既存の実装から後付けした設計文書は次のとおり。

- 企画: `design/gdd/game-concept.md`、システム一覧: `design/gdd/systems-index.md`
- システム仕様: `design/gdd/slide-and-walk.md`・`stages-and-stars.md`・`daily-and-endless.md`・`play-screen-ui.md`
- 現状分析と移行計画: `production/project-stage-report.md`・`docs/adoption-plan-2026-12-13.md`
- レビュー: `design/gdd/reviews/`・`design/ux/`・`production/qa/`

## ドキュメント

- 設計仕様書: `Obsidian:Projects/cat-maze/superpowers/specs/2026-09-05-cat-maze-design.md`
- 実装計画: `Obsidian:Projects/cat-maze/superpowers/plans/2026-09-05-cat-maze.md`

## ライセンスと流用元

UI の入力管理・localStorage の扱い・タイルのアニメーション描画・盤面の DOM 構造は
[2048](https://github.com/gabrielecirulli/2048)（MIT, Gabriele Cirulli）の実装を流用している。
タイルの方角ビットの持ち方とパイプの描き方は
[Simon Tatham's Portable Puzzle Collection](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/)（MIT）の `net.c` に倣った。

詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照。
