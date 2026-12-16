import { WORLDS } from '../core/worlds.js';
import { luminance, parseColor } from '../core/utils.js';

export class World {
  constructor(theme = WORLDS[0]) {
    this.dark = false;
    this.mode = null;
    this.onSky = null;
    this.setTheme(theme);
  }

  setTheme(theme) {
    this.theme = theme;
    this.apply();
  }

  setDark(dark) {
    this.dark = dark;
    this.apply();
  }

  bindSky(callback) {
    this.onSky = callback;
    this.mode = null;
    this.apply();
  }

  apply() {
    this.colors = this.dark ? this.theme.night : this.theme.day;
    const mode = luminance(parseColor(this.colors.bg)) > 0.5 ? 'light' : 'dark';
    if (mode !== this.mode) {
      this.mode = mode;
      if (this.onSky) this.onSky(mode);
    }
  }

  draw(ctx, view, framed = true) {
    const { board } = view;
    const c = this.colors;
    ctx.fillStyle = c.bg;
    ctx.fillRect(-40, -40, view.viewW + 80, view.viewH + 80);
    const { x, y, w, h, cell } = board;
    if (framed) {
      const edge = Math.max(3, cell * 0.28);
      ctx.fillStyle = c.wall;
      ctx.beginPath();
      ctx.roundRect(x - edge, y - edge, w + edge * 2, h + edge * 2, edge + 4);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 4);
      ctx.clip();
    }
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        ctx.fillStyle = (row + col) % 2 ? c.b : c.a;
        ctx.fillRect(x + col * cell, y + row * cell, cell + 0.5, cell + 0.5);
      }
    }
    if (framed) ctx.restore();
  }
}