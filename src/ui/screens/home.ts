import { ALL_LEVELS } from '../../levels/index.ts';
import { DAILY_UNLOCK_AFTER, dailyId } from '../../levels/daily.ts';
import { endlessId } from '../../levels/endless.ts';
import { catSvg } from '../cat-sprite.ts';
import { iconGear, iconHelp } from '../icons.ts';
import { openDevSheet, openHelpSheet, openSettingsSheet } from '../sheets.ts';
import type { ScreenDeps } from './game.ts';

/**
 * タイトル画面。「つづきから」を主ボタンにする。
 *
 * 右上の ? と設定はプレイ画面と同じ位置に置く（タイトルから始めてもボタンが動かない）。
 * 「きろくをけす」も本番の導線からは外し、右下の「テスト用」の中へ移した。
 */
export function renderHomeScreen(root: HTMLElement, deps: ScreenDeps): () => void {
  const { store } = deps;

  const draw = (): void => {
    const total = store.totalStars();
    const started = total > 0;
    const today = dailyId();
    const dailyOpen = store.isCleared(DAILY_UNLOCK_AFTER);
    const dailyDone = store.isCleared(today);
    const days = store.dailyDays();
    const best = store.endlessBest();
    // まだ遊べない「きょうの めいろ」「むげん」は出さない（鍵つきの灰色ボタンは画面のノイズ）。
    const endlessNote = best > 0
        ? `${best} めんまでクリア`
        : 'めいろがどこまでも続く';
    const dailyNote = dailyDone
        ? `きょうはクリア! ${'★'.repeat(store.getStars(today))}`
        : '毎日違う迷路が出るよ';

    root.innerHTML = `
      <div class="app app-home home-screen">
        <div class="home-top">
          <button class="icon-btn help-btn" type="button" aria-label="遊びかた">${iconHelp()}</button>
          <button class="icon-btn settings-btn" type="button" aria-label="設定">${iconGear()}</button>
        </div>

        <div class="home">
          <div class="home-art">${catSvg()}</div>
          <h1 class="home-title">ねこめいろ</h1>

          <div class="home-buttons">
            <button class="home-btn primary resume-btn" type="button">
              ${started ? '続きから' : '始める'}
            </button>
            <button class="home-btn select-btn" type="button">ステージを選ぶ</button>
            ${dailyOpen ? `
            <button class="home-btn daily-btn${dailyDone ? ' done' : ''}" type="button">
              今日のめいろ
              <span class="home-btn-sub">${dailyNote}</span>
            </button>
            <button class="home-btn daily-btn endless-btn" type="button">
              むげん
              <span class="home-btn-sub">${endlessNote}</span>
            </button>
            ` : ''}
          </div>

          <p class="home-progress">★ ${total} / ${ALL_LEVELS.length * 3}${days > 0 ? ` ・ 今日のめいろ ${days} 日` : ''}</p>
        </div>

        <button class="dev-pill" type="button">テスト用</button>
      </div>`;
  };

  draw();

  // 描き直しは innerHTML の差し替えだけ。listener は root 自身に付いているので
  // 付け直さない（付け直すと二重に発火する）。
  const onClick = (ev: Event): void => {
    const t = ev.target as HTMLElement;
    if (t.closest('.resume-btn')) deps.go({ screen: 'play', levelId: store.firstUnclearedId() });
    else if (t.closest('.select-btn')) deps.go({ screen: 'select' });
    else if (t.closest('.endless-btn:not([disabled])')) deps.go({ screen: 'play', levelId: endlessId(store.endlessBest() + 1) });
    else if (t.closest('.daily-btn:not([disabled])')) deps.go({ screen: 'play', levelId: dailyId() });
    else if (t.closest('.help-btn')) openHelpSheet();
    else if (t.closest('.settings-btn')) openSettingsSheet();
    else if (t.closest('.dev-pill')) openDevSheet({ store, refresh: draw });
  };
  root.addEventListener('click', onClick);

  return () => root.removeEventListener('click', onClick);
}
