import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8E8',
        sage: '#DCE5B5',
        pinky: '#F5B5CC',
        butter: '#FFD66B',
        skyblue: '#A9D5F5',
        coral: '#F47750',
        navy: '#25243A',
        royalblue: '#3569C7',
        // Semantic CSS-variable tokens for Day (ref2) & Night (ref1)
        desk: {
          DEFAULT: 'var(--bg-desk)',
          light: '#FFF8E8',
          dark: '#161033',
        },
        backdrop: 'var(--bg-backdrop)',
        paper: {
          DEFAULT: 'var(--bg-surface)',
          light: '#FFFDF7',
          dark: '#2B205E',
        },
        band: 'var(--bg-accent-band)',
        ink: {
          DEFAULT: 'var(--text-primary)',
          muted: 'var(--text-muted)',
        },
        star: 'var(--accent-star)',
        flame: 'var(--accent-primary)',
        ribbon: 'var(--accent-secondary)',
      },
      fontFamily: {
        hand: ['"Henny Penny"', 'cursive'],
        note: ['"Dela Gothic One"', 'sans-serif'],
        sans: ['"SVN-Gotham"', '"SVN Gotham"', '"Gotham"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 6px 20px -4px rgba(37, 36, 58, 0.12), 0 2px 6px -1px rgba(37, 36, 58, 0.06)',
        'paper-lg': '0 14px 32px -6px rgba(37, 36, 58, 0.16), 0 4px 10px -2px rgba(37, 36, 58, 0.08)',
        sticker: '2px 4px 0px var(--shadow-ink)',
        'sticker-dark': '2px 4px 0px rgba(0, 0, 0, 0.45)',
        folder: '0 -2px 10px rgba(37, 36, 58, 0.06), 0 10px 24px -6px rgba(37, 36, 58, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
