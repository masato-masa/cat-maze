// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderSelectScreen } from '../../src/ui/screens/select.ts';
import { renderHomeScreen } from '../../src/ui/screens/home.ts';
import { dailyId } from '../../src/levels/daily.ts';
import { ProgressStore, mapKV } from '../../src/ui/storage.ts';
import { ALL_LEVELS } from '../../src/levels/index.ts';
import type { Route } from '../../src/ui/router.ts';

let store: ProgressStore;
let root: HTMLElement;
let went: Route | null;
const go = (r: Route): void => {
  went = r;
};

beforeEach(() => {
  store = new ProgressStore(mapKV(new Map()));
  root = document.createElement('div');
  went = null;
});

describe('ステージ選択画面（ポップアップ）', () => {
  const rows = (): NodeListOf<HTMLElement> => document.querySelectorAll<HTMLElement>('.stage-row');
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('最初は解放済みの 1 つ目だけを出す', () => {
    renderSelectScreen(root, { store, go });
    expect(rows()).toHaveLength(1);
    expect(rows()[0]!.dataset.stage).toBe('W1-1');
  });

  it('クリア済みのステージは肉球が付き、次の面が出る', () => {
    store.record('W1-1', 2, 4);
    renderSelectScreen(root, { store, go });
    expect(rows().length).toBeGreaterThanOrEqual(2);
    const first = [...rows()].find((r) => r.dataset.stage === 'W1-1')!;
    expect(first.dataset.cleared).toBe('true');
  });

  it('解放済みの行を押すとそのステージへ行く', () => {
    renderSelectScreen(root, { store, go });
    rows()[0]!.click();
    expect(went).toEqual({ screen: 'play', levelId: 'W1-1' });
  });

  it('とじるでホームへ行く', () => {
    renderSelectScreen(root, { store, go });
    (document.querySelector('.sheet-close') as HTMLElement).click();
    expect(went).toEqual({ screen: 'home' });
  });

  it('後始末するとポップアップが消える', () => {
    const cleanup = renderSelectScreen(root, { store, go });
    cleanup();
    expect(rows()).toHaveLength(0);
  });
});

describe('ホーム画面', () => {
  it('進捗が無ければ「始める」', () => {
    renderHomeScreen(root, { store, go });
    expect(root.querySelector('.resume-btn')!.textContent!.trim()).toBe('始める');
  });

  it('本番の導線に「遊び方」と「記録をけす」を置かない', () => {
    // ? はプレイ画面の右上へ、きろくをけすは右下の「テスト用」の中へ移した。
    renderHomeScreen(root, { store, go });
    expect(root.textContent).not.toContain('遊び方');
    expect(root.textContent).not.toContain('記録を消す');
    expect(root.querySelector('.dev-pill')).not.toBeNull();
  });

  it('進捗があれば「続きから」で続きのステージへ行く', () => {
    store.record('W1-1', 3, 1);
    renderHomeScreen(root, { store, go });
    expect(root.querySelector('.resume-btn')!.textContent!.trim()).toBe('続きから');
    (root.querySelector('.resume-btn') as HTMLElement).click();
    expect(went).toEqual({ screen: 'play', levelId: 'W1-2' });
  });

  it('今日のめいろ・むげんは W2 を終えるまで出さない', () => {
    renderHomeScreen(root, { store, go });
    expect(root.querySelector('.daily-btn')).toBeNull();
    expect(went).toBeNull();
  });

  it('W2 を終えると、今日のめいろへ行ける。クリアした日数が出る', () => {
    store.record('W2-6', 2, 9);
    store.record('D-20261031', 3, 5);
    renderHomeScreen(root, { store, go });
    (root.querySelector('.daily-btn') as HTMLElement).click();
    expect(went).toEqual({ screen: 'play', levelId: dailyId() });
    expect(root.querySelector('.home-progress')!.textContent).toContain('今日のめいろ 1 日');
    // 日替わりの星は本編の合計に入れない
    expect(root.querySelector('.home-progress')!.textContent).toContain(`★ 2 / `);
  });

  it('むげんは続きの番号から始まる', () => {
    store.record('W2-6', 2, 9);
    store.record('E-1', 3, 2);
    renderHomeScreen(root, { store, go });
    expect(root.querySelector('.endless-btn')!.textContent).toContain('1 めんまでクリア');
    (root.querySelector('.endless-btn') as HTMLElement).click();
    expect(went).toEqual({ screen: 'play', levelId: 'E-2' });
  });

  it('総獲得星数を出す', () => {
    store.record('W1-1', 3, 1);
    store.record('W1-2', 2, 3);
    renderHomeScreen(root, { store, go });
    expect(root.querySelector('.home-progress')!.textContent).toContain(
      `5 / ${ALL_LEVELS.length * 3}`,
    );
  });

  it('記録を消すは開発者メニューの中にあり、確認してから消す', () => {
    store.record('W1-1', 3, 1);
    renderHomeScreen(root, { store, go });
    (root.querySelector('.dev-pill') as HTMLElement).click();

    const clearBtn = (): HTMLElement => document.querySelector('.overlay .clear-all')!;
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
    clearBtn().click();
    expect(store.totalStars()).toBe(3);
    confirmSpy.mockReturnValue(true);
    clearBtn().click();
    expect(store.totalStars()).toBe(0);
    confirmSpy.mockRestore();

    document.querySelector<HTMLElement>('.overlay .sheet-close')!.click();
    expect(document.querySelector('.overlay')).toBeNull();
  });

  it('開発者メニューの全ステージ開放で、最後のステージまで解放される', () => {
    renderHomeScreen(root, { store, go });
    (root.querySelector('.dev-pill') as HTMLElement).click();
    document.querySelector<HTMLElement>('.overlay .unlock-all')!.click();

    const last = ALL_LEVELS[ALL_LEVELS.length - 1]!;
    expect(store.isUnlocked(last.id)).toBe(true);
    document.querySelector<HTMLElement>('.overlay .sheet-close')!.click();
  });
});
