/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Fraunces"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        /* ── Taste-skill design system ── */
        canvas: '#FAF8F5',
        surface: '#FFFFFF',
        ink: '#1C1917',
        charcoal: '#292524',
        steel: '#78716C',
        muted: '#A8A29E',
        sand: '#C2956A',
        'sand-light': '#E8D5C0',
        'sand-glow': 'rgba(194, 149, 106, 0.10)',
        earth: '#2D6A4F',
        'earth-light': '#D8F3DC',
        wheat: '#D6CFC7',
        cream: '#F5F0EB',

        /* ── Admin palette (kept for admin pages) ── */
        'umbrella-bg': '#F8F8F8',
        'umbrella-bg-alt': '#F0F0F0',
        'umbrella-dark': '#1A1A1A',
        'umbrella-accent': '#2D6A4F',
        'umbrella-accent-light': '#D8F3DC',
        'umbrella-text': '#1A1A1A',
        'umbrella-text-secondary': '#6B7280',
        'umbrella-text-light': '#9CA3AF',
        'umbrella-border': '#E5E7EB',
        'umbrella-warm': '#B08D57',
        'umbrella-warm-light': '#FDF6E3',

        /* ── About / Partners palette ── */
        ivory: '#FEFCF9',
        bark: '#1C1917',
        ocean: '#1B6B5E',
        reef: '#2A9D8F',
        sage: '#52796F',
      },
      borderRadius: {
        '3xl': '2rem',
        '2xl': '1.5rem',
        'xl': '1rem',
        'lg': '0.75rem',
      },
      keyframes: {
        'fade-up': {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'dune-shift-1': {
          '0%, 100%': { transform: 'translateX(-2%) scaleY(1)' },
          '50%': { transform: 'translateX(2%) scaleY(1.05)' },
        },
        'dune-shift-2': {
          '0%, 100%': { transform: 'translateX(3%) scaleY(1)' },
          '50%': { transform: 'translateX(-3%) scaleY(1.08)' },
        },
        'dune-shift-3': {
          '0%, 100%': { transform: 'translateX(-1%) scaleY(1)' },
          '50%': { transform: 'translateX(4%) scaleY(0.95)' },
        },
        'particle-float': {
          '0%': { opacity: '0', transform: 'translateY(0) scale(1)' },
          '20%': { opacity: '0.6' },
          '80%': { opacity: '0.3' },
          '100%': { opacity: '0', transform: 'translateY(-80px) scale(0.5)' },
        },
        'ticker-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ping-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        'live-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'scroll-pulse': {
          '0%, 100%': { opacity: '0.4', transform: 'scaleY(0.7)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        'cursor-blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'dune-1': 'dune-shift-1 20s ease-in-out infinite',
        'dune-2': 'dune-shift-2 25s ease-in-out infinite',
        'dune-3': 'dune-shift-3 18s ease-in-out infinite',
        'particle': 'particle-float 8s ease-in-out infinite',
        'ticker': 'ticker-scroll 40s linear infinite',
        'ping-ring': 'ping-ring 2s ease-out infinite',
        'live-blink': 'live-blink 2s ease-in-out infinite',
        'scroll-pulse': 'scroll-pulse 2s ease-in-out infinite',
        'cursor-blink': 'cursor-blink 1s steps(1) infinite',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring-heavy': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};
