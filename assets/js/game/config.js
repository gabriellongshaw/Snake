export const GAME = {
  id: 'snake',
  name: 'Snake',
  author: 'Gabriel Longshaw',

  title: 'Snake | Classic Snake Game',
  description: 'The classic snake game. Swipe or use the arrow keys, eat apples, grow longer, earn coins, unlock colours, hats, apples and boards, and climb the leaderboard.',
  manifestDescription: 'The classic snake game. Eat apples, earn coins, shop for colours, hats and boards, and climb the leaderboard.',
  keywords: 'Snake, snake game, classic snake, apple game, web game, browser game, Gabriel Longshaw',
  tagline: "Eat. Grow. Don't crash.",
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Snake/',
  preview: { width: 1200, height: 630, alt: 'Snake: a green snake chasing an apple across a checkered board with a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#f7fee7', dark: '#0f1a0a', accent: '#84cc16' },
  toast: {
    light: '--bg:#ffffff;--fg:#14230a;--meta:rgba(20,35,10,.7);--line:#d9efb5;--soft:#ecfccb;--soft-hover:#d9f99d;--accent:#4d7c0f;--on-accent:#ffffff;--shadow:0 10px 30px rgba(132,204,22,.22),0 2px 8px rgba(20,35,10,.08)',
    dark: '--bg:#172612;--fg:#ecfccb;--meta:rgba(236,252,203,.6);--line:#2c4a22;--soft:#1f3418;--soft-hover:#2a4521;--accent:#84cc16;--on-accent:#14230a;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://snake-delta-drab.vercel.app/api/game',
  origins: ['https://snake-delta-drab.vercel.app'],

  csp: { play: null },

  release: { repo: 'gabriellongshaw/Snake', tagPrefix: 'v' },

  copy: {
    players: 'players',
    lookDesc: 'Your snake colour, hat, apples and board',
    lookAria: 'Snake look',
    shopDescription: 'Customise your Snake with colours, hats, apples and boards.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};