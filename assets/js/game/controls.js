export const ACTIONS = [
  { id: 'up', label: 'Up', hint: 'Steer up' },
  { id: 'down', label: 'Down', hint: 'Steer down' },
  { id: 'left', label: 'Left', hint: 'Steer left' },
  { id: 'right', label: 'Right', hint: 'Steer right' },
  { id: 'start', label: 'Start', hint: 'Start a run and restart' },
  { id: 'pause', label: 'Pause', hint: 'Pause or resume' }
];

export const TOUCH_SCHEMES = {
  play: [
    { key: 'swipe', label: 'Swipe' },
    { key: 'sides', label: 'Tap sides' }
  ]
};

export const DEFAULT_TOUCH = { play: 'swipe' };

export const TOUCH_ROWS = [{ mode: 'play', label: 'Steering', hint: 'How to steer on a touchscreen' }];

export const TOUCH_NOTE = 'Swipe: swipe anywhere in the direction you want to go. Tap sides: tap the left half of the screen to turn left and the right half to turn right.';

export const DEFAULT_KEYS = {
  up: ['ArrowUp', 'KeyW', ''],
  down: ['ArrowDown', 'KeyS', ''],
  left: ['ArrowLeft', 'KeyA', ''],
  right: ['ArrowRight', 'KeyD', ''],
  start: ['Space', '', ''],
  pause: ['KeyP', 'Escape', '']
};

export const DEFAULT_PAD = {
  up: [12, -1],
  down: [13, -1],
  left: [14, -1],
  right: [15, -1],
  start: [0, -1],
  pause: [9, -1]
};

const DEADZONE = 0.55;

export function stickActions(p) {
  const x = p.axes[0] || 0;
  const y = p.axes[1] || 0;
  if (Math.max(Math.abs(x), Math.abs(y)) < DEADZONE) return [];
  if (Math.abs(x) > Math.abs(y)) return [x < 0 ? 'left' : 'right'];
  return [y < 0 ? 'up' : 'down'];
}

export const PAD_NOTE = 'The left stick also steers. In menus the D-pad moves, A selects and B goes back.';