module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './admin.html',
    './success.html',
    './unsubscribe.html',
    './verify.html',
    './assets/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#070709',
        charcoal: '#0e0e12',
        surface: '#14141a',
        surfaceHover: '#1b1b24',
        gold: '#d4af37',
        goldLight: '#ebd075',
        champagne: '#e5d3a3',
        crimson: '#8b1e24',
        hudLine: 'rgba(212, 175, 55, 0.22)'
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: []
};
