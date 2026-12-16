export const COLS = 17;
export const ROWS = 17;

const TOP = 80;
const SIDE = 14;
const BOTTOM = 22;
const MAX_CELL = 44;
const MIN_CELL = 12;

export function fitStage(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = window.innerWidth;
  const ch = window.innerHeight;
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  const roomW = cw - SIDE * 2;
  const roomH = ch - TOP - BOTTOM;
  const cell = Math.floor(Math.max(MIN_CELL, Math.min(roomW / COLS, roomH / ROWS, MAX_CELL)));
  const w = cell * COLS;
  const h = cell * ROWS;
  return {
    viewW: cw,
    viewH: ch,
    pxScale: dpr,
    board: { x: Math.round((cw - w) / 2), y: Math.round(TOP + Math.max(0, (roomH - h) / 2)), w, h, cell }
  };
}

export function fillStage(canvas, cell = 34) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = window.innerWidth;
  const ch = window.innerHeight;
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  return { viewW: cw, viewH: ch, pxScale: dpr, board: { x: 0, y: 0, w: cw, h: ch, cell } };
}