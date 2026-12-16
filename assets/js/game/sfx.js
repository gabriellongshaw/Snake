export const MIN_GAP = { turn: 0.04, eat: 0.05 };

export function createEffects({ blip, bus, now }) {
  return {
    turn: () => blip(bus(), { type: 'triangle', from: 420, to: 520, dur: 0.05, vol: 0.12 }),
    eat: () => {
      blip(bus(), { from: 660, dur: 0.06, vol: 0.14 });
      blip(bus(), { from: 990, dur: 0.14, vol: 0.14, t: now() + 0.05 });
    }
  };
}