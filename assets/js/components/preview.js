import { World } from './world.js';
import { drawSnake, wave } from './snake.js';
import { drawApple } from './apple.js';
import { paletteFor } from '../core/cosmetics.js';

export function createScene(theme, dark) {
  const world = new World(theme);
  world.setDark(dark);
  return world;
}

function setup(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

export function drawLook(canvas, base, look, { scene, time = 0 } = {}) {
  const view = setup(canvas);
  if (!view) return;
  const { ctx, w, h } = view;
  const cell = Math.max(14, Math.min(h / 6, 30));
  const palette = paletteFor(base, look, time);
  if (scene) scene.draw(ctx, { board: { x: 0, y: 0, w, h, cell }, viewW: w, viewH: h }, false);
  const shape = wave({ x: w * 0.6, y: h * 0.52, count: 9, spacing: cell * 0.62, amp: cell * 0.9, freq: 0.17, phase: 0 });
  drawApple(ctx, w * 0.84, h * 0.46, cell, palette, look.apple.shape, 1, time);
  drawSnake(ctx, shape.points, cell, palette, { hat: look.hat, dir: shape.dir, time });
}