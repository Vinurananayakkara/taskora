/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        taskora: {
          navy: '#131B2B', slate: '#2F4A63', teal: '#5B91A3', mint: '#CFEAE0',
          background: '#FFFFFF', surface: '#F4F8F7', border: '#E1E9E8', muted: '#73818C',
        },
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] },
      boxShadow: { soft: '0 12px 40px rgba(19, 27, 43, 0.08)' },
      borderRadius: { '2xl': '1.25rem' },
    },
  },
  plugins: [],
};
