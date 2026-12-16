const leaf = (ctx, x, y, size, color) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x + size * 0.14, y, size * 0.17, size * 0.07, -0.5, 0, Math.PI * 2);
  ctx.fill();
};

const shine = (ctx, x, y, r, color) => {
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.6, -0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

const shapes = {
  apple(ctx, r, p) {
    ctx.fillStyle = p.hazard;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.62);
    ctx.bezierCurveTo(r * 0.5, -r * 1.02, r * 1.12, -r * 0.45, r * 0.92, r * 0.18);
    ctx.bezierCurveTo(r * 0.76, r * 0.82, r * 0.28, r * 1.02, 0, r * 0.84);
    ctx.bezierCurveTo(-r * 0.28, r * 1.02, -r * 0.76, r * 0.82, -r * 0.92, r * 0.18);
    ctx.bezierCurveTo(-r * 1.12, -r * 0.45, -r * 0.5, -r * 1.02, 0, -r * 0.62);
    ctx.fill();
    ctx.fillStyle = p.hazardDark;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.ellipse(r * 0.38, r * 0.35, r * 0.46, r * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    shine(ctx, -r * 0.42, -r * 0.22, r * 0.22, p.hazardLight);
    ctx.strokeStyle = p.hazardDark;
    ctx.lineWidth = Math.max(1.5, r * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.quadraticCurveTo(r * 0.04, -r * 0.92, r * 0.22, -r * 1.1);
    ctx.stroke();
    leaf(ctx, r * 0.12, -r * 0.98, r * 1.5, '#4ade80');
  },
  round(ctx, r, p) {
    ctx.fillStyle = p.hazard;
    ctx.beginPath();
    ctx.arc(0, r * 0.08, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.hazardDark;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.arc(r * 0.18, r * 0.26, r * 0.7, -0.3, Math.PI * 1.05);
    ctx.fill();
    ctx.globalAlpha = 1;
    shine(ctx, -r * 0.38, -r * 0.3, r * 0.24, p.hazardLight);
    ctx.fillStyle = p.hazardDark;
    ctx.beginPath();
    ctx.arc(0, -r * 0.78, r * 0.1, 0, Math.PI * 2);
    ctx.fill();
    leaf(ctx, r * 0.06, -r * 0.86, r * 1.4, '#4ade80');
  },
  cherry(ctx, r, p) {
    ctx.strokeStyle = '#4d7c0f';
    ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.42, r * 0.1);
    ctx.quadraticCurveTo(-r * 0.2, -r * 0.8, r * 0.18, -r * 1.02);
    ctx.moveTo(r * 0.44, r * 0.3);
    ctx.quadraticCurveTo(r * 0.36, -r * 0.6, r * 0.18, -r * 1.02);
    ctx.stroke();
    leaf(ctx, r * 0.2, -r * 1.0, r * 1.6, '#4ade80');
    for (const [cx, cy] of [[-r * 0.42, r * 0.36], [r * 0.44, r * 0.5]]) {
      ctx.fillStyle = p.hazard;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.hazardDark;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(cx + r * 0.1, cy + r * 0.12, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      shine(ctx, cx - r * 0.18, cy - r * 0.18, r * 0.14, p.hazardLight);
    }
  },
  star(ctx, r, p) {
    ctx.fillStyle = p.hazard;
    ctx.strokeStyle = p.hazardDark;
    ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const d = i % 2 ? r * 0.45 : r * 1.02;
      ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d + r * 0.06);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    shine(ctx, -r * 0.2, -r * 0.2, r * 0.18, p.hazardLight);
  },
  gem(ctx, r, p) {
    ctx.fillStyle = p.hazard;
    ctx.strokeStyle = p.hazardDark;
    ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.84, -r * 0.1);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.84, -r * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.hazardLight;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.84, -r * 0.1);
    ctx.lineTo(0, -r * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};

export function drawApple(ctx, x, y, size, palette, shape = 'apple', pop = 1, time = 0) {
  const r = size * 0.4;
  const bob = Math.sin(time * 4) * size * 0.03;
  const scale = pop < 1 ? 1 - Math.pow(1 - pop, 3) * 0.999 : 1 + Math.sin(time * 4) * 0.025;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);
  (shapes[shape] || shapes.apple)(ctx, r, palette);
  ctx.restore();
}