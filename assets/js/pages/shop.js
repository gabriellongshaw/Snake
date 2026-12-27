import { profile } from '../core/profile.js';
import { SKINS, HATS, APPLES, WORLDS, DEFAULT_EQUIPPED, findItem, kindOf, paletteFor, resolveLook } from '../core/cosmetics.js';
import { World } from '../components/world.js';
import { drawSnake, wave } from '../components/snake.js';
import { drawApple } from '../components/apple.js';
import { mountAccount, signInFlow, showToast } from '../components/account.js';
import { mountSound } from '../components/sound.js';
import { readPalette, onThemeChange, detectTouch, isDark } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio, audio } from '../core/audio.js';
import { bump, setShown } from '../core/motion.js';
import { mountVersion } from '../components/version.js';
import { initGamepadNav } from '../core/controls.js';
import { scrollTabs } from '../core/scrolltabs.js';

const $ = id => document.getElementById(id);

const ITEMS = { skin: SKINS, hat: HATS, apple: APPLES, world: WORLDS };
const PREVIEW_W = 320;
const PREVIEW_H = 210;

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  profile.init();
  scrollTabs($('tabs'));
  initAudio(1);
  mountSound(document.querySelector('.shop-bar-right'), { first: true });
  mountAccount($('account'));
  mountVersion(document.querySelector('.shop-inner'), { href: '../announcements/' });

  let kind = 'skin';
  let base = readPalette();
  const sel = { ...profile.state.equipped };
  const thumbs = new Map();

  const lookOf = () => resolveLook(sel);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function fitCanvas(canvas, w, h) {
    const d = dpr();
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return ctx;
  }

  function drawSample(ctx, x, y, cell, look, time = 0, withHat = true, count = 7) {
    const shape = wave({ x: 0, y: 0, count, spacing: cell * 0.62, amp: cell * 0.8, freq: 0.19 });
    ctx.save();
    ctx.translate(x, y);
    drawSnake(ctx, shape.points, cell, paletteFor(base, look, time), { hat: withHat ? look.hat : 'hat:none', dir: shape.dir, time });
    ctx.restore();
  }

  function drawThumb(canvas, item) {
    const size = 88;
    const ctx = fitCanvas(canvas, size, size);
    const own = kindOf(item.id);
    const neutral = resolveLook(DEFAULT_EQUIPPED);
    ctx.clearRect(0, 0, size, size);
    if (own === 'skin') {
      drawSample(ctx, size * 0.66, size * 0.5, 26, { ...neutral, skin: item }, 0, false, 6);
    } else if (own === 'hat') {
      if (item.id === 'hat:none') {
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--meta-text');
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, 16, 0, Math.PI * 2);
        ctx.moveTo(size / 2 - 11, size / 2 + 11);
        ctx.lineTo(size / 2 + 11, size / 2 - 11);
        ctx.stroke();
      } else {
        drawSample(ctx, size * 0.5, size * 0.6, 34, { ...neutral, hat: item.id }, 0, true, 1);
      }
    } else if (own === 'apple') {
      drawApple(ctx, size / 2, size / 2, 54, paletteFor(base, { ...neutral, apple: item }), item.shape, 1, 0);
    } else {
      const world = new World(item);
      world.setDark(isDark());
      world.draw(ctx, { board: { x: 0, y: 0, w: size, h: size, cell: 22 }, viewW: size, viewH: size }, false);
    }
  }

  const preview = $('preview');
  let pctx = null;
  let pw = PREVIEW_W;
  const world = new World(lookOf().world);
  world.bindSky(mode => {
    preview.parentElement.dataset.sky = mode;
  });
  world.setDark(isDark());
  let time = 0;
  let last = performance.now();

  function sizePreview() {
    pw = Math.max(240, preview.clientWidth || PREVIEW_W);
    pctx = fitCanvas(preview, pw, PREVIEW_H);
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (pctx) {
      const look = lookOf();
      const cell = 28;
      world.draw(pctx, { board: { x: 0, y: 0, w: pw, h: PREVIEW_H, cell }, viewW: pw, viewH: PREVIEW_H }, false);
      const palette = paletteFor(base, look, time);
      const headX = pw * 0.5 + Math.sin(time * 1.2) * pw * 0.08;
      const shape = wave({ x: headX, y: PREVIEW_H * 0.52, count: 10, spacing: cell * 0.62, amp: cell * 0.55, freq: 0.1, phase: time * 30 });
      drawApple(pctx, pw * 0.78, PREVIEW_H * 0.5, cell, palette, look.apple.shape, 1, time);
      drawSnake(pctx, shape.points, cell, palette, { hat: look.hat, dir: shape.dir, time });
    }
    requestAnimationFrame(frame);
  }

  function renderGrid() {
    const grid = $('grid');
    grid.replaceChildren();
    thumbs.clear();
    ITEMS[kind].forEach((item, i) => {
      const card = document.createElement('button');
      card.className = 'item-card';
      card.style.setProperty('--n', i);
      card.dataset.id = item.id;
      const canvas = document.createElement('canvas');
      canvas.className = 'item-thumb';
      const name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'item-price';
      card.append(canvas, name, price);
      card.addEventListener('click', () => {
        card.blur();
        if (sel[kind] === item.id) return;
        sel[kind] = item.id;
        audio.sfx('click');
        if (kind === 'world') world.setTheme(findItem(item.id));
        renderState();
      });
      grid.appendChild(card);
      thumbs.set(item.id, { card, canvas, price, item });
      drawThumb(canvas, item);
    });
    renderState();
  }

  function renderState() {
    const owned = profile.state.owned;
    const equipped = profile.state.equipped;
    for (const { card, price, item } of thumbs.values()) {
      card.classList.toggle('selected', sel[kind] === item.id);
      const has = owned.includes(item.id);
      card.querySelector('.item-tag')?.remove();
      if (equipped[kind] === item.id) {
        const tag = document.createElement('span');
        tag.className = 'item-tag';
        tag.textContent = 'On';
        card.appendChild(tag);
      }
      price.replaceChildren();
      if (has) price.textContent = 'Owned';
      else {
        const dot = document.createElement('span');
        dot.className = 'coin-dot';
        price.append(dot, String(item.price));
      }
    }
    const item = findItem(sel[kind]);
    $('item-name').textContent = kind === 'world' ? findItem(sel.skin).name : item.name;
    $('item-world').textContent = findItem(sel.world).name;
    const btn = $('action-btn');
    const has = owned.includes(item.id);
    if (!profile.ready) {
      btn.textContent = has ? 'Equip' : `Buy · ${item.price}`;
      btn.disabled = true;
    } else if (equipped[kind] === item.id) {
      btn.textContent = 'Equipped';
      btn.disabled = true;
    } else if (has) {
      btn.textContent = 'Equip';
      btn.disabled = false;
    } else {
      btn.textContent = `Buy · ${item.price}`;
      btn.disabled = false;
    }
  }

  function renderChrome() {
    $('wallet').textContent = profile.state.coins;
    const { status } = profile.session;
    const note = $('note');
    let text = '';
    if (status === 'loading') text = '';
    else if (!profile.ready && !profile.session.syncing && (profile.session.error || status === 'unavailable')) text = 'Could not reach the shop. Check your connection.';
    else if (status === 'out') text = 'Playing as a guest. Sign in to keep your coins on any device.';
    setShown(note, !!text);
    if (text) $('note-text').textContent = text;
    $('note-signin').classList.toggle('hidden', !(profile.ready && status === 'out'));
    renderState();
  }

  $('action-btn').addEventListener('click', async e => {
    const btn = e.currentTarget;
    btn.blur();
    const item = findItem(sel[kind]);
    if (!item) return;
    if (!profile.state.owned.includes(item.id)) {
      btn.disabled = true;
      const result = await profile.buy(item.id);
      if (!result.ok) {
        showToast(result.reason === 'coins' ? 'Not enough coins yet.' : 'Could not buy that. Try again.');
        renderState();
        return;
      }
      audio.sfx('best');
      bump($('wallet').parentElement);
    }
    profile.equip(item.id);
    renderState();
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return;
      kind = tab.dataset.kind;
      const index = ['skin', 'hat', 'apple', 'world'].indexOf(kind);
      $('tabs').style.setProperty('--i', index);
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      renderGrid();
    });
  });

  $('note-signin').addEventListener('click', () => signInFlow());
  $('back-btn').addEventListener('click', () => navigateTo('../'));

  let equippedKey = JSON.stringify(profile.state.equipped);
  profile.subscribe(() => {
    const next = JSON.stringify(profile.state.equipped);
    if (next !== equippedKey) {
      equippedKey = next;
      Object.assign(sel, profile.state.equipped);
      world.setTheme(lookOf().world);
    }
    renderChrome();
  });

  onThemeChange(() => {
    base = readPalette();
    world.setDark(isDark());
    renderGrid();
  });
  window.addEventListener('resize', sizePreview);

  document.querySelectorAll('.leave-button').forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
  });

  sizePreview();
  renderGrid();
  renderChrome();
  requestAnimationFrame(frame);
});