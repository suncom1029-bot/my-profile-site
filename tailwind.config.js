/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        // ERP 테마 색상
        navy: {
          900: '#0a192f',
          800: '#112240',
          700: '#1a1a2e',
        },
        'data-blue': '#64b5f6',
        'data-cyan': '#00d4ff',
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(100, 181, 246, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 181, 246, 0.03) 1px, transparent 1px)',
        'dot-pattern': 'radial-gradient(circle, rgba(0, 212, 255, 0.05) 2px, transparent 2px)',
      },
      backgroundSize: {
        'grid': '50px 50px',
        'dots': '80px 80px',
      },
    },
  },
  plugins: [],
}
