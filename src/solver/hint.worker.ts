// ヒントの探索を裏で回す。挑戦（W6）の面では手元のパソコンでも数秒かかり、画面が止まっていた。
import type { GameState } from '../core/types.ts';
import { solveFrom } from './search.ts';

self.onmessage = (ev: MessageEvent<{ id: number; state: GameState; maxDepth: number }>) => {
  const { id, state, maxDepth } = ev.data;
  const sol = solveFrom(state, maxDepth);
  self.postMessage({ id, first: sol && sol.length > 0 ? sol[0]! : null });
};
