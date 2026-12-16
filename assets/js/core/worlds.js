const board = (id, name, price, day, night) => ({ id: `world:${id}`, name, price, day, night });

const tone = (a, b, bg, wall) => ({ a, b, bg, wall });

export const WORLDS = [
  board('meadow', 'Meadow', 0, tone('#c6ec9f', '#b9e38e', '#effbe0', '#7cb342'), tone('#1e3a1f', '#1a331b', '#0f1a0f', '#2f6b2f')),
  board('desert', 'Desert', 80, tone('#f6dba5', '#efd093', '#fff4de', '#d99a3c'), tone('#3b2c1c', '#34261a', '#18110b', '#a8742a')),
  board('ocean', 'Ocean', 100, tone('#bde6fb', '#addaf5', '#eaf8ff', '#3b9edb'), tone('#10304f', '#0d2945', '#07121f', '#2578b8')),
  board('candy', 'Candy', 120, tone('#ffd3ea', '#ffc2e2', '#fff0f8', '#ec6fb3'), tone('#4a1f47', '#401a3d', '#1a0a19', '#c23f95')),
  board('slate', 'Slate', 120, tone('#e5e7eb', '#d9dce2', '#f6f7f9', '#64748b'), tone('#27303c', '#222a35', '#0e1218', '#475569')),
  board('lava', 'Lava', 140, tone('#ffd2c2', '#ffc3ae', '#fff0ea', '#ef6a3a'), tone('#3d1712', '#35130f', '#170806', '#c2410c')),
  board('arctic', 'Arctic', 160, tone('#e0f2ff', '#d3eafb', '#f4fbff', '#7cb9e8'), tone('#1c3550', '#18304a', '#0a1522', '#4b86bd')),
  board('twilight', 'Twilight', 200, tone('#e2d8ff', '#d6caf9', '#f5f1ff', '#8b6fe0'), tone('#241c4a', '#1f1842', '#0c0919', '#6d4fd0'))
];