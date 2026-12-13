import { describe, it, expect } from 'vitest';
import { requestHint } from '../../src/solver/hint.ts';
import { newGame, slide } from '../../src/core/game.ts';
import { canSlide } from '../../src/core/slide.ts';
import { solvedHere } from '../../src/solver/search.ts';
import type { Pos } from '../../src/core/types.ts';
import { getLevel } from '../../src/levels/index.ts';

// テスト環境には Worker が無いので、requestHint はその場で探して同期で答える。
describe('requestHint', () => {
  it('最短手順の次の 1 枚を返す', () => {
    const s = newGame(getLevel('W1-1')!);
    let got: Pos | null | undefined;
    requestHint(s, 4, (p) => {
      got = p;
    });
    expect(got).toBeTruthy();
    expect(canSlide(s.board, got!)).toBe(true);
    // W1-1 は 1 手で解ける。ヒントの 1 枚を押せば、あとは歩くだけでクリアできる。
    expect(solvedHere(slide(s, got!))).toBe(true);
  });

  it('深さ内に解が無ければ null を返す', () => {
    const s = newGame(getLevel('W1-6')!);
    let got: unknown = 'not called';
    requestHint(s, 0, (p) => {
      got = p;
    });
    expect(got).toBeNull();
  });
});
