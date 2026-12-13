import type { GameState, Pos } from '../core/types.ts';
import { solveFrom } from './search.ts';

/**
 * ヒント（最短手順の次の 1 枚）を探す。Web Worker で探し、画面を止めない。
 * Worker が使えない環境（テスト・古いブラウザ）ではその場で探し、done を同期で呼ぶ。
 * 戻り値は取り消し関数。探索中に盤が変わったら呼ぶ（Worker ごと止めるので、長い探索も残らない）。
 */
let worker: Worker | null | undefined;
let seq = 0;

function getWorker(): Worker | null {
  if (worker !== undefined) return worker;
  try {
    worker = typeof Worker === 'undefined'
      ? null
      : new Worker(new URL('./hint.worker.ts', import.meta.url), { type: 'module' });
  } catch {
    worker = null;
  }
  return worker;
}

export function requestHint(state: GameState, maxDepth: number, done: (first: Pos | null) => void): () => void {
  const w = getWorker();
  if (!w) {
    const sol = solveFrom(state, maxDepth);
    done(sol && sol.length > 0 ? sol[0]! : null);
    return () => {};
  }
  const id = ++seq;
  let settled = false;
  const onMsg = (ev: MessageEvent<{ id: number; first: Pos | null }>): void => {
    if (ev.data.id !== id) return;
    settled = true;
    w.removeEventListener('message', onMsg);
    done(ev.data.first);
  };
  const onError = (): void => {
    if (settled) return;
    settled = true;
    w.removeEventListener('message', onMsg);
    w.terminate();
    worker = undefined;
    done(null);
  };
  w.addEventListener('message', onMsg);
  w.addEventListener('error', onError, { once: true });
  w.postMessage({ id, state, maxDepth });
  return () => {
    if (settled) return;
    settled = true;
    w.removeEventListener('message', onMsg);
    w.removeEventListener('error', onError);
    // 走っている探索は割り込めないので、Worker ごと捨てて次は作り直す。
    w.terminate();
    worker = undefined;
  };
}
