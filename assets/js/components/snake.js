import { drawHat } from './hats.js';

export function drawSnake(ctx, points, cell, palette, { hat = 'hat:none', alive = true, dir = { x: 1, y: 0 }, time = 0 } = {}) {
  if (!points.length) return;
  const w = cell * 0.78;
  const head = points[points.length - 1];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const trace = () => {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    if (points.length === 1) ctx.lineTo(points[0].x + 0.01, points[0].y);
  };
  trace();
  ctx.strokeStyle = palette.runnerDark;
  ctx.lineWidth = w;
  ctx.stroke();
  trace();
  ctx.strokeStyle = palette.runner;
  ctx.lineWidth = w * 0.84;
  ctx.stroke();
  trace();
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = w * 0.34;
  ctx.stroke();
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = palette.runnerDark;
  for (let i = points.length - 3; i >= 0; i -= 2) {
    ctx.beginPath();
    ctx.arc(points[i].x, points[i].y, w * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.translate(head.x, head.y);
  ctx.rotate(Math.atan2(dir.y, dir.x));
  if (alive) {
    const flick = Math.max(0, Math.sin(time * 5.5));
    const reach = w * (0.42 + flick * 0.42);
    ctx.strokeStyle = palette.scarf;
    ctx.lineWidth = Math.max(1.5, w * 0.09);
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 0);
    ctx.lineTo(w * 0.5 + reach, 0);
    ctx.moveTo(w * 0.5 + reach, 0);
    ctx.lineTo(w * 0.5 + reach + w * 0.14, -w * 0.12);
    ctx.moveTo(w * 0.5 + reach, 0);
    ctx.lineTo(w * 0.5 + reach + w * 0.14, w * 0.12);
    ctx.stroke();
  }
  ctx.fillStyle = palette.runnerDark;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.64, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette.runner;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.56, 0, Math.PI * 2);
  ctx.fill();
  for (const side of [-1, 1]) {
    const ey = side * w * 0.27;
    if (alive) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(w * 0.16, ey, w * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = palette.visor;
      ctx.beginPath();
      ctx.arc(w * 0.22, ey, w * 0.1, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = palette.visor;
      ctx.lineWidth = Math.max(1.5, w * 0.08);
      const x = w * 0.16;
      const s = w * 0.1;
      ctx.beginPath();
      ctx.moveTo(x - s, ey - s);
      ctx.lineTo(x + s, ey + s);
      ctx.moveTo(x + s, ey - s);
      ctx.lineTo(x - s, ey + s);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (hat && hat !== 'hat:none') {
    const scale = (w * 1.12) / 36;
    ctx.save();
    ctx.translate(head.x, head.y - w * 0.04);
    ctx.scale(scale, scale);
    drawHat(ctx, hat);
    ctx.restore();
  }
}

export function wave({ x, y, count, spacing, amp, freq, phase = 0 }) {
  const points = [];
  for (let i = count - 1; i >= 0; i--) {
    const s = -i * spacing;
    points.push({ x: x + s, y: y + Math.sin((phase + s) * freq) * amp });
  }
  const slope = Math.cos(phase * freq) * amp * freq;
  const len = Math.hypot(1, slope);
  return { points, dir: { x: 1 / len, y: slope / len } };
}