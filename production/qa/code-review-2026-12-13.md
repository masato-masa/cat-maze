# Code Review — 2026-12-13

**対象**: src/ui/screens/game.ts、src/solver/search.ts、src/levels/loader.ts、src/styles/board.css・base.css
**Engine validation**: Web（lead-programmer の観点で手作業。専門エージェントは起動していない）
**実施**: /code-review の SKILL.md に沿って手作業

### Verdict: CHANGES REQUIRED → 修正後 APPROVED

## 見つかった点

1. **[重大・修正済み] ヒントの探索がメインスレッドで同期実行** — `solveFrom(current, optimal+3)` を押した瞬間に回していた。各面で 3〜7 手崩した状態から測った最悪値: W6-3 4.1 秒、W6-4 4.4 秒、W6-6 8.1 秒、W5-5 0.6 秒（開発機、スマホはさらに遅い）。その間はタップも音も止まる。
   - 修正: `src/solver/hint.ts` と `hint.worker.ts` を足し、むげんの面生成（loader.ts）と同じ作りで Web Worker に移した。Worker が無い環境ではその場で探すので既存テストはそのまま通る。
   - 盤を動かす・戻す・やり直す・画面を離れるで、走っている探索は Worker ごと止める（反復深化は途中で割り込めないため）。
2. **[中・修正済み] ヒントが見つからないときに何も起きない** — 同じ計測で 4 回中 1〜2 回 null（W3-6・W4-3・W5-1・W5-5・W7-4）。ボタンが壊れているように見える。やり直しボタンを揺らし、効果音と振動で知らせるようにした（reduced-motion では揺らさず枠を出す）。
3. **[軽微・修正済み] 操作案内の `<b>` と本文の間に空白が無い** — 「タップ / やじるし猫が歩く」とつながって読めた。
4. **[軽微・修正済み] 表記ゆれ** — クリアのカードだけ「ステージせんたく」。ホームと共通 UI の「ステージを選ぶ」に揃えた。

## テスト

- `npm test`: 23 ファイル 333 件 成功（ヒントの同期フォールバックのテスト 2 件を追加）
- `npm run verify`: 全 42 ステージ OK
- `npm run build`: 成功（hint.worker が別ファイルとして出力される）
