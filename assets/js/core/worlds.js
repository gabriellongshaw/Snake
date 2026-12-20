const board = (id, name, price, day, night) => ({ id: `world:${id}`, name, price, day, night });

const tone = (a, b, bg, wall) => ({ a, b, bg, wall });

export const WORLDS = [
  board('meadow', 'Meadow', 0, tone('#c6ec9f', '#b9e38e', '#effbe0', '#7cb342'), tone('#1e3a1f', '#1a331b', '#0f1a0f', '#2f6b2f')),
  board('desert', 'Desert', 80, tone('#f6dba5', '#efd093', '#fff4de', '#d99a3c'), tone('#3b2c1c', '#34261a', '#18110b', '#a8742a')),
  board('supernova', 'Supernova', 80, tone('#f4ccc2', '#efbfb3', '#fcece8', '#c85c41'), tone('#3d211a', '#331b15', '#1a0d0a', '#9e442e')),
  board('ocean', 'Ocean', 100, tone('#bde6fb', '#addaf5', '#eaf8ff', '#3b9edb'), tone('#10304f', '#0d2945', '#07121f', '#2578b8')),
  board('ionstorm', 'Ion storm', 105, tone('#c2ecf4', '#b3e5ef', '#e8f9fc', '#41b1c8'), tone('#1a373d', '#152e33', '#0a171a', '#2e8b9e')),
  board('candy', 'Candy', 120, tone('#ffd3ea', '#ffc2e2', '#fff0f8', '#ec6fb3'), tone('#4a1f47', '#401a3d', '#1a0a19', '#c23f95')),
  board('slate', 'Slate', 120, tone('#e5e7eb', '#d9dce2', '#f6f7f9', '#64748b'), tone('#27303c', '#222a35', '#0e1218', '#475569')),
  board('emeraldrift', 'Emerald rift', 135, tone('#c2f4db', '#b3efd1', '#e8fcf2', '#41c885'), tone('#1a3d2b', '#153324', '#0a1a12', '#2e9e66')),
  board('lava', 'Lava', 140, tone('#ffd2c2', '#ffc3ae', '#fff0ea', '#ef6a3a'), tone('#3d1712', '#35130f', '#170806', '#c2410c')),
  board('arctic', 'Arctic', 160, tone('#e0f2ff', '#d3eafb', '#f4fbff', '#7cb9e8'), tone('#1c3550', '#18304a', '#0a1522', '#4b86bd')),
  board('cobaltreach', 'Cobalt reach', 175, tone('#c2d1f4', '#b3c5ef', '#e8eefc', '#416ac8'), tone('#1a243d', '#151e33', '#0a0f1a', '#2e509e')),
  board('twilight', 'Twilight', 200, tone('#e2d8ff', '#d6caf9', '#f5f1ff', '#8b6fe0'), tone('#241c4a', '#1f1842', '#0c0919', '#6d4fd0')),
  board('amberbelt', 'Amber belt', 230, tone('#f4e2c2', '#efd9b3', '#fcf5e8', '#c89741'), tone('#3d301a', '#332815', '#1a140a', '#9e752e')),
  board('violetgate', 'Violet gate', 300, tone('#dbc2f4', '#d1b3ef', '#f2e8fc', '#8541c8'), tone('#2b1a3d', '#241533', '#120a1a', '#662e9e'))
];