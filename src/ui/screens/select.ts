import { ALL_LEVELS } from '../../levels/index.ts';
import { openStageSheet } from '../shared/stage-list.ts';
import type { ScreenDeps } from './game.ts';
import { renderHomeScreen } from './home.ts';

/** ステージ選択はにゃんどくと同じポップアップ（shared-ui/stage-list.ts）。ホームの上に重ねて開く。 */
export function renderSelectScreen(root: HTMLElement, deps: ScreenDeps): () => void {
  const { store } = deps;
  const cleanupHome = renderHomeScreen(root, deps);
  const closeSheet = openStageSheet({
    items: ALL_LEVELS.map((l, i) => ({ id: l.id, no: i + 1, open: store.isUnlocked(l.id), cleared: store.isCleared(l.id) })),
    onPick: (id) => deps.go({ screen: 'play', levelId: id }),
    onClose: () => deps.go({ screen: 'home' }),
  });
  return () => {
    closeSheet();
    cleanupHome();
  };
}
