/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        /* ── Admin / Umbrella palette ── */
        'umbrella-bg': '#F8F8F8',
        'umbrella-bg-alt': '#F0F0F0',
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
        earth: '#78716C',
        ocean: '#1B6B5E',
        reef: '#2A9D8F',
        sage: '#52796F',
        wheat: '#D6CFC7',
        cream: '#F5F0EB',
      },
    },
  },
  plugins: [],
};
