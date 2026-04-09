/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090909',
        ink: '#121212',
        platinum: '#d8d3ca',
        smoke: '#8d8b87',
        accent: '#b6a07a',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 10px 60px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 15% 20%, rgba(182,160,122,0.14), transparent 30%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 26%)",
      },
    },
  },
  plugins: [],
}
