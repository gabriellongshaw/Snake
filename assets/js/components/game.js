import { World } from './world.js';
import { Particles } from './particles.js';
import { fitStage, COLS, ROWS } from './stage.js';
import { drawSnake } from './snake.js';
import { drawApple } from './apple.js';
import { readPalette, isDark } from '../core/theme.js';
import { paletteFor } from '../core/cosmetics.js';
import { currentLook } from './look.js';
import { clamp } from '../core/utils.js';
import { audio } from '../core/audio.js';

const START_INTERVAL = 0.13;
const MIN_INTERVAL = 0.08;
const SPEEDUP = 0.0013;
const START_LENGTH = 3;
const MAX_QUEUE = 2;

export const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const same = (a, b) => a.x === b.x && a.y === b.y;
const opposite = (a, b) => a.x === -b.x && a.y === -b.y;

export class Game {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.hooks = hooks;
    this.best = hooks.best || 0;
    this.look = currentLook();
    this.world = new World(this.look.world);
    this.world.bindSky(mode => {
      document.documentElement.dataset.sky = mode;
    });
    this.world.setDark(isDark());
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
    this.particles = new Particles();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.time = 0;
    this.shake = 0;
    this.flash = 0;
    this.last = 0;
    this.state = 'ready';
    this.frame = this.frame.bind(this);
    this.resize();
    this.reset();
    requestAnimationFrame(t => {
      this.last = t;
      this.frame(t);
    });
  }

  resize() {
    this.view = fitStage(this.canvas);
  }

  setLook() {
    this.look = currentLook();
    this.world.setTheme(this.look.world);
    this.setPalette();
  }

  setPalette() {
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
    this.world.setDark(isDark());
  }

  reset() {
    const y = Math.floor(ROWS / 2);
    this.score = -1;
    this.turns = 0;
    this.shake = 0;
    this.flash = 0;
    this.acc = 0;
    this.interval = START_INTERVAL;
    this.dir = DIRS.right;
    this.queue = [];
    this.body = [];
    for (let i = 0; i < START_LENGTH; i++) this.body.push({ x: 4 - i, y });
    this.prev = this.body.map(c => ({ ...c }));
    this.alive = true;
    this.particles.clear();
    this.spawnApple();
    this.state = 'ready';
    this.emitScore(0);
  }

  start(name = 'right') {
    this.reset();
    const next = DIRS[name] || DIRS.right;
    if (!opposite(next, this.dir)) this.dir = next;
    this.state = 'playing';
    audio.sfx('turn');
  }

  pause() {
    if (this.state !== 'playing') return false;
    this.state = 'paused';
    return true;
  }

  resume() {
    if (this.state === 'paused') this.state = 'playing';
  }

  steer(name) {
    const next = DIRS[name];
    if (this.state !== 'playing' || !next) return;
    const base = this.queue.length ? this.queue[this.queue.length - 1] : this.dir;
    if (same(next, base) || opposite(next, base) || this.queue.length >= MAX_QUEUE) return;
    this.queue.push(next);
  }

  turn(side) {
    if (this.state !== 'playing') return;
    const base = this.queue.length ? this.queue[this.queue.length - 1] : this.dir;
    const next = side < 0 ? { x: base.y, y: -base.x } : { x: -base.y, y: base.x };
    if (this.queue.length >= MAX_QUEUE) return;
    this.queue.push(next);
  }

  spawnApple() {
    const taken = new Set(this.body.map(c => c.y * COLS + c.x));
    const free = [];
    for (let i = 0; i < COLS * ROWS; i++) if (!taken.has(i)) free.push(i);
    if (!free.length) {
      this.apple = null;
      return false;
    }
    const cell = free[Math.floor(Math.random() * free.length)];
    this.apple = { x: cell % COLS, y: Math.floor(cell / COLS) };
    this.appleAt = this.time;
    return true;
  }

  emitScore(value) {
    if (value === this.score) return;
    this.score = value;
    this.hooks.onScore(value);
  }

  center(cell) {
    const { x, y, cell: size } = this.view.board;
    return { x: x + (cell.x + 0.5) * size, y: y + (cell.y + 0.5) * size };
  }

  step() {
    const next = this.queue.shift();
    if (next) {
      this.dir = next;
      this.turns++;
      audio.sfx('turn');
    }
    const head = this.body[0];
    const nx = head.x + this.dir.x;
    const ny = head.y + this.dir.y;
    if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) {
      this.die();
      return;
    }
    const eating = !!this.apple && nx === this.apple.x && ny === this.apple.y;
    const limit = eating ? this.body.length : this.body.length - 1;
    for (let i = 0; i < limit; i++) {
      if (this.body[i].x === nx && this.body[i].y === ny) {
        this.die();
        return;
      }
    }
    this.prev = this.body.map(c => ({ ...c }));
    this.body.unshift({ x: nx, y: ny });
    if (!eating) {
      this.body.pop();
      return;
    }
    const at = this.center(this.apple);
    this.emitScore(this.score + 1);
    this.interval = clamp(START_INTERVAL - this.score * SPEEDUP, MIN_INTERVAL, START_INTERVAL);
    audio.sfx('eat');
    this.particles.emit(at.x, at.y, 10, { a0: 0, a1: Math.PI * 2, s0: 60, s1: 170, l0: 0.3, l1: 0.55, z0: 2, z1: 4, color: this.palette.hazard });
    if (!this.spawnApple()) this.die(true);
  }

  die(cleared = false) {
    if (this.state === 'over') return;
    this.state = 'over';
    this.alive = false;
    this.prev = this.body.map(c => ({ ...c }));
    if (!cleared) {
      audio.sfx('hit');
      this.shake = this.reducedMotion ? 0 : 1;
      this.flash = this.reducedMotion ? 0 : 1;
      const burst = { a0: 0, a1: Math.PI * 2, s0: 80, s1: 320, l0: 0.5, l1: 1, z0: 3, z1: 6, gravity: 700 };
      const at = this.center(this.body[0]);
      this.particles.emit(at.x, at.y, 18, { ...burst, color: this.palette.runner });
      this.particles.emit(at.x, at.y, 6, { ...burst, color: this.palette.scarf });
      try {
        navigator.vibrate?.(40);
      } catch {}
    }
    const isBest = this.score > this.best;
    if (isBest) this.best = this.score;
    this.hooks.onOver({ score: this.score, best: this.best, isBest, turns: this.turns });
  }

  points() {
    const { board } = this.view;
    const t = this.state === 'playing' ? clamp(this.acc / this.interval, 0, 1) : 1;
    const out = [];
    for (let i = this.body.length - 1; i >= 0; i--) {
      const to = this.body[i];
      const from = this.prev[i] || this.prev[this.prev.length - 1] || to;
      out.push({
        x: board.x + (from.x + (to.x - from.x) * t + 0.5) * board.cell,
        y: board.y + (from.y + (to.y - from.y) * t + 0.5) * board.cell
      });
    }
    return out;
  }

  frame(now) {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    if (this.state !== 'paused') {
      this.time += dt;
      if (this.state === 'playing') {
        this.acc += dt;
        while (this.acc >= this.interval && this.state === 'playing') {
          this.acc -= this.interval;
          this.step();
        }
      }
      this.particles.update(dt);
      this.shake = Math.max(0, this.shake - dt * 2.5);
      this.flash = Math.max(0, this.flash - dt * 4);
    }
    this.draw();
    requestAnimationFrame(this.frame);
  }

  draw() {
    const ctx = this.ctx;
    const view = this.view;
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    if (this.shake > 0) {
      ctx.translate((Math.random() - 0.5) * this.shake * 10, (Math.random() - 0.5) * this.shake * 10);
    }
    this.world.draw(ctx, view);
    const palette = this.look.skin.rainbow ? paletteFor(this.basePalette, this.look, this.time) : this.palette;
    const cell = view.board.cell;
    if (this.apple) {
      const at = this.center(this.apple);
      drawApple(ctx, at.x, at.y, cell, palette, this.look.apple.shape, clamp((this.time - this.appleAt) / 0.25, 0, 1), this.time);
    }
    drawSnake(ctx, this.points(), cell, palette, { hat: this.look.hat, alive: this.alive, dir: this.dir, time: this.time });
    this.particles.draw(ctx);
    if (this.flash > 0) {
      ctx.globalAlpha = this.flash * 0.4;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-30, -30, view.viewW + 60, view.viewH + 60);
      ctx.globalAlpha = 1;
    }
  }
}