import { World } from '../components/world.js';
import { drawSnake, wave } from '../components/snake.js';
import { drawApple } from '../components/apple.js';
import { fillStage } from '../components/stage.js';
import { mountSound } from '../components/sound.js';
import { mountVersion } from '../components/version.js';
import { readPalette, onThemeChange, detectTouch, isDark } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { paletteFor } from '../core/cosmetics.js';
import { profile } from '../core/profile.js';
import { mountAccount } from '../components/account.js';
import { mountGameMenu } from '../components/game-menu.js';
import { currentLook } from '../components/look.js';
import { initGamepadNav } from '../core/controls.js';

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(1);
  profile.init();
  mountAccount(document.getElementById('account'), './');
  mountGameMenu(document.querySelector('.home-nav'));
  mountSound(document.querySelector('.home-tools'), { first: true });
  mountVersion(document.querySelector('.credits-container'), { href: 'announcements/', inline: true });

  const bestEl = document.getElementById('home-best');
  const showStats = () => {
    const best = profile.bestScore;
    const { coins } = profile.state;
    bestEl.textContent = best > 0 || coins > 0 ? `Best ${best} · ${coins} coins` : '';
  };
  const badge = document.getElementById('quests-badge');
  const showBadge = () => {
    const ready = profile.readyQuests();
    badge.textContent = ready;
    badge.classList.toggle('hidden', ready === 0);
  };
  const friendsBadge = document.getElementById('friends-badge');
  let socialFetched = false;
  const showFriendsBadge = async () => {
    const { status, syncing } = profile.session;
    if (status !== 'in') {
      socialFetched = false;
      friendsBadge.classList.add('hidden');
      return;
    }
    if (syncing || socialFetched || !profile.social) return;
    socialFetched = true;
    try {
      const out = await profile.api('social');
      const waiting = out.incoming.length + out.gifts.length;
      friendsBadge.textContent = waiting;
      friendsBadge.classList.toggle('hidden', waiting === 0);
    } catch {
      socialFetched = false;
    }
  };
  profile.subscribe(showFriendsBadge);
  profile.subscribe(showStats);
  profile.subscribe(showBadge);
  profile.refreshQuests();
  showStats();
  showBadge();

  const canvas = document.getElementById('home-canvas');
  const ctx = canvas.getContext('2d');
  let look = currentLook();
  const world = new World(look.world);
  world.bindSky(mode => {
    document.documentElement.dataset.sky = mode;
  });
  world.setDark(isDark());
  let basePalette = readPalette();
  let palette = paletteFor(basePalette, look);
  let view;
  let time = 0;
  let last = performance.now();
  const SPEED = 90;
  const COUNT = 14;

  const resize = () => {
    view = fillStage(canvas);
  };

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    const cell = view.board.cell;
    const spacing = cell * 0.62;
    const span = view.viewW + COUNT * spacing + cell * 8;
    const headX = ((time * SPEED) % span) - cell * 2;
    const y = Math.max(view.viewH * 0.5, Math.min(view.viewH * 0.82, view.viewH - 130));
    const shape = wave({ x: headX, y, count: COUNT, spacing, amp: cell * 1.1, freq: 0.045, phase: headX });
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    world.draw(ctx, view, false);
    const ahead = headX + cell * 3.4;
    drawApple(ctx, ahead, y + Math.sin(ahead * 0.045) * cell * 1.1, cell, look.skin.rainbow ? paletteFor(basePalette, look, time) : palette, look.apple.shape, 1, time);
    drawSnake(ctx, shape.points, cell, look.skin.rainbow ? paletteFor(basePalette, look, time) : palette, { hat: look.hat, dir: shape.dir, time });
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  profile.subscribe(() => {
    const next = currentLook();
    if (JSON.stringify(next) === JSON.stringify(look)) return;
    look = next;
    world.setTheme(look.world);
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  onThemeChange(() => {
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
    world.setDark(isDark());
  });
  requestAnimationFrame(frame);

  for (const link of document.querySelectorAll('#play-btn, #shop-btn, #quests-btn, #board-btn, #friends-btn, #polls-btn, #announcements-btn')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
    link.addEventListener('touchstart', () => link.classList.add('hover'), { passive: true });
    link.addEventListener('touchend', () => link.classList.remove('hover'), { passive: true });
    link.addEventListener('touchcancel', () => link.classList.remove('hover'), { passive: true });
  }
});